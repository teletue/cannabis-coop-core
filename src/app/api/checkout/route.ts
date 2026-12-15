import { NextResponse } from 'next/server';
import { getCountryCompliance } from '@/lib/compliance';
import { query } from '@/lib/db';
import { getActiveGateway } from '@/lib/payments/router';
import { getCompliantProducts, type ShopProduct } from '@/lib/shopProducts';
import { getAttributionCookies } from '@/lib/tracker';

export const runtime = 'nodejs';

interface CheckoutItemInput {
  productId: string;
  quantity?: number;
}

interface CheckoutPayload {
  items?: CheckoutItemInput[];
  productId?: string;
  productName?: string;
  price?: number;
  currency?: string;
  email?: string;
  name?: string;
  shippingAddress?: {
    address?: string;
    postalCode?: string;
    city?: string;
    country?: string;
  };
  complianceAccepted?: boolean;
  gclid?: string;
  click_id?: string;
  utm_source?: string;
  affiliate_id?: string;
}

const ALLOWED_CURRENCIES = new Set(['DKK', 'EUR']);
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function normalizeQuantity(raw: unknown): number {
  const num = typeof raw === 'number' ? raw : Number(raw ?? 1);
  if (!Number.isFinite(num) || num < 1) return 1;
  return Math.min(99, Math.floor(num));
}

function generateOrderId(): string {
  // <= 20 chars so QuickPay v10 order_id constraints (4-20 chars) are always satisfied
  const ts = Date.now().toString(36);
  const rand = Math.random().toString(36).slice(2, 7);
  return `ord_${ts}_${rand}`;
}

/**
 * POST /api/checkout
 * Server-verified B2C checkout endpoint.
 *
 * Flow:
 * 1. Validate request & normalize requested items
 * 2. Verify country compliance and resolve authoritative prices from PostgreSQL `products`
 * 3. Upsert member + insert `'pending'` transaction BEFORE calling gateway.createPayment()
 * 4. Check gateway API key availability (handles USE_MOCK_DATA test-mode or 503 if keys missing)
 * 5. Create payment at active gateway and return { success, orderId, redirectUrl, gateway }
 */
export async function POST(request: Request) {
  let pendingOrderId: string | null = null;

  try {
    const body: CheckoutPayload = await request.json();
    const rawEmail = typeof body.email === 'string' ? body.email.trim().toLowerCase() : '';

    if (!rawEmail || !EMAIL_REGEX.test(rawEmail)) {
      return NextResponse.json(
        { error: 'Indtast venligst en gyldig e-mailadresse.' },
        { status: 400 }
      );
    }

    const rawCurrency =
      typeof body.currency === 'string' && body.currency.trim()
        ? body.currency.trim().toUpperCase()
        : 'DKK';
    if (!ALLOWED_CURRENCIES.has(rawCurrency)) {
      return NextResponse.json(
        { error: 'Ikke-understøttet valuta. Brug DKK eller EUR.' },
        { status: 400 }
      );
    }

    // Normalize items from either { items: [...] } or legacy { productId, ... }
    const requestedInputs: Array<{ productId: string; quantity: number }> = [];
    if (Array.isArray(body.items) && body.items.length > 0) {
      for (const entry of body.items) {
        const pid = typeof entry?.productId === 'string' ? entry.productId.trim() : '';
        if (!pid) {
          return NextResponse.json(
            { error: 'Ugyldigt produkt-ID i ordreoversigten.' },
            { status: 400 }
          );
        }
        requestedInputs.push({
          productId: pid,
          quantity: normalizeQuantity(entry.quantity),
        });
      }
    } else if (typeof body.productId === 'string' && body.productId.trim()) {
      requestedInputs.push({
        productId: body.productId.trim(),
        quantity: 1,
      });
    }

    if (requestedInputs.length === 0) {
      return NextResponse.json(
        { error: 'Kurven er tom. Vælg mindst ét produkt for at fortsætte.' },
        { status: 400 }
      );
    }

    // 1. Check regional compliance and load server-verified compliant products
    const countryCode = (request.headers.get('x-country-code') || 'DK').toUpperCase();
    const compliance = await getCountryCompliance(countryCode);
    if (compliance && !compliance.country_allowed) {
      return NextResponse.json(
        { error: `Bestilling er desværre ikke tilgængelig i din valgte region (${countryCode}).` },
        { status: 403 }
      );
    }

    const { products: compliantProducts } = await getCompliantProducts(countryCode);
    const productLookup = new Map<string, ShopProduct>();
    for (const product of compliantProducts) {
      productLookup.set(product.id.toLowerCase(), product);
      productLookup.set(product.shopify_product_id.toLowerCase(), product);
      productLookup.set(product.slug.toLowerCase(), product);
    }

    // Resolve and merge duplicate product lines using DB-authoritative prices
    const mergedItems = new Map<string, { product: ShopProduct; quantity: number }>();
    for (const input of requestedInputs) {
      const matched = productLookup.get(input.productId.toLowerCase());
      if (!matched) {
        return NextResponse.json(
          {
            error:
              'Et eller flere valgte produkter er ikke tilgængelige eller overstiger gældende THC-grænse.',
          },
          { status: 400 }
        );
      }

      const existing = mergedItems.get(matched.id);
      if (existing) {
        existing.quantity = Math.min(99, existing.quantity + input.quantity);
      } else {
        mergedItems.set(matched.id, { product: matched, quantity: input.quantity });
      }
    }

    const resolvedItems = Array.from(mergedItems.values());
    const totalAmount =
      Math.round(
        resolvedItems.reduce((sum, item) => sum + item.product.price * item.quantity, 0) * 100
      ) / 100;

    if (!Number.isFinite(totalAmount) || totalAmount <= 0) {
      return NextResponse.json(
        { error: 'Ordrebeløbet kunne ikke verificeres.' },
        { status: 400 }
      );
    }

    const summaryProductName =
      resolvedItems.length === 1 && resolvedItems[0].quantity === 1
        ? resolvedItems[0].product.name
        : resolvedItems
            .map((item) => `${item.quantity}x ${item.product.name}`)
            .join(', ')
            .slice(0, 250);

    const singleProductUuid = resolvedItems.length === 1 ? resolvedItems[0].product.id : null;

    // 2. Attribution cookies + body fallback
    const cookieAttribution = await getAttributionCookies();
    const gclid = cookieAttribution.gclid || body.gclid || null;
    const clickId = cookieAttribution.click_id || body.click_id || null;
    const utmSource = cookieAttribution.utm_source || body.utm_source || null;
    const affiliateId = cookieAttribution.affiliate_id || body.affiliate_id || null;

    // 3. Select active payment gateway and generate stable orderId
    const gateway = await getActiveGateway();
    const orderId = generateOrderId();
    pendingOrderId = orderId;

    // 4. Upsert member and insert 'pending' transaction BEFORE calling gateway.createPayment(...)
    const memberResult = await query(
      `INSERT INTO members (email, partner_level)
       VALUES ($1, 'medlem')
       ON CONFLICT (email) DO UPDATE SET email = EXCLUDED.email
       RETURNING id`,
      [rawEmail]
    );
    const memberId = memberResult.rows[0]?.id;
    if (!memberId) {
      throw new Error('Could not resolve member id for checkout');
    }

    await query(
      `INSERT INTO transactions
         (member_id, shopify_order_id, amount, points_generated, status, gclid, click_id, utm_source, affiliate_id, product_id)
       VALUES ($1, $2, $3, $4, 'pending', $5, $6, $7, $8, $9)`,
      [
        memberId,
        orderId,
        totalAmount,
        totalAmount,
        gclid,
        clickId,
        utmSource,
        affiliateId,
        singleProductUuid,
      ]
    );

    // 5. Verify gateway keys / handle test-mode or missing configuration cleanly
    const hasGatewayKey =
      gateway.name === 'mollie'
        ? Boolean(process.env.MOLLIE_API_KEY)
        : Boolean(process.env.QUICKPAY_API_KEY);
    const useMock = process.env.USE_MOCK_DATA === 'true';

    if (!hasGatewayKey) {
      if (useMock) {
        console.log(
          `[Checkout] Test-mode order ${orderId} created (${totalAmount} ${rawCurrency}) for ${rawEmail}`
        );
        return NextResponse.json({
          success: true,
          orderId,
          redirectUrl: `/checkout/success?order_id=${encodeURIComponent(orderId)}&test=1`,
          gateway: 'test-mode',
          totalAmount,
        });
      }

      await query(
        `UPDATE transactions
         SET status = 'failed', updated_at = NOW()
         WHERE shopify_order_id = $1 AND status = 'pending'`,
        [orderId]
      ).catch((err) => console.error('[Checkout] Failed to mark pending tx as failed:', err));

      return NextResponse.json(
        {
          error:
            'Betalingsgateway er klargjort, men mangler QUICKPAY_API_KEY / MOLLIE_API_KEY i miljøvariablerne.',
        },
        { status: 503 }
      );
    }

    // 6. Create real payment session with gateway adapter
    let redirectUrl: string;
    let gatewayPaymentId: string;
    try {
      const payment = await gateway.createPayment({
        id: orderId,
        amount: totalAmount,
        currency: rawCurrency,
        email: rawEmail,
        productName: summaryProductName,
      });
      redirectUrl = payment.redirectUrl;
      gatewayPaymentId = payment.gatewayPaymentId;
    } catch (gatewayError) {
      await query(
        `UPDATE transactions
         SET status = 'failed', updated_at = NOW()
         WHERE shopify_order_id = $1 AND status = 'pending'`,
        [orderId]
      ).catch((err) => console.error('[Checkout] Failed to mark pending tx as failed:', err));
      throw gatewayError;
    }

    console.log(
      `[Checkout] Order ${orderId} created via ${gateway.name} (payment: ${gatewayPaymentId}, amount: ${totalAmount} ${rawCurrency})`
    );
    if (gclid || affiliateId) {
      console.log('[Checkout] Attribution:', {
        gclid: gclid ?? 'none',
        affiliate_id: affiliateId ?? 'none',
        utm_source: utmSource ?? 'none',
      });
    }

    return NextResponse.json({
      success: true,
      orderId,
      redirectUrl,
      gateway: gateway.name,
      totalAmount,
    });
  } catch (error) {
    console.error('[Checkout] Error:', { orderId: pendingOrderId, error });
    return NextResponse.json(
      { error: 'Der opstod en fejl ved oprettelse af betalingen. Prøv venligst igen.' },
      { status: 500 }
    );
  }
}

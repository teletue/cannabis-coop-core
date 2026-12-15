import { NextResponse } from 'next/server';
import { after } from 'next/server';
import { query } from '@/lib/db';
import { getAdapterByName } from '@/lib/payments/router';

export const runtime = 'nodejs';

function detectGatewayName(request: Request, rawBody: string): string {
  const url = new URL(request.url);
  const explicit =
    request.headers.get('x-gateway') ?? url.searchParams.get('gateway');
  if (explicit) return explicit;

  if (request.headers.get('x-quickpay-checksum-sha256')) {
    return 'quickpay';
  }

  // Mollie sends application/x-www-form-urlencoded "id=tr_..." without HMAC header
  if (process.env.MOLLIE_API_KEY && /^id=tr_[A-Za-z0-9]+/.test(rawBody.trim())) {
    return 'mollie';
  }

  return 'quickpay';
}

/**
 * POST /api/webhooks/payment
 * Unified payment webhook handler for all gateway adapters.
 *
 * The gateway name is expected via the `x-gateway` header, the `gateway`
 * query parameter, or auto-detected from gateway-specific headers/payload:
 *   POST /api/webhooks/payment?gateway=quickpay
 *   POST /api/webhooks/payment?gateway=mollie
 *
 * Flow:
 * 1. Identify gateway
 * 2. Verify webhook signature (QuickPay HMAC / Mollie re-fetch)
 * 3. Parse payload -> orderId, amount, status
 * 4. On 'completed': update pre-inserted 'pending' transaction to 'completed' (idempotent)
 * 5. On 'failed': update pending transaction status to 'failed'
 */
export async function POST(request: Request) {
  const rawBody = await request.text();
  const gatewayName = detectGatewayName(request, rawBody);

  const adapter = getAdapterByName(gatewayName);
  if (!adapter) {
    console.error(`[PaymentWebhook] Unknown gateway: ${gatewayName}`);
    return NextResponse.json({ error: 'Unknown gateway' }, { status: 400 });
  }

  const signature =
    request.headers.get('x-quickpay-checksum-sha256') ??
    request.headers.get('x-mollie-signature') ??
    '';

  const valid = await adapter.verifyWebhook(rawBody, signature);
  if (!valid) {
    console.warn(`[PaymentWebhook] Invalid signature from ${gatewayName}`);
    return NextResponse.json({ error: 'Invalid signature' }, { status: 401 });
  }

  let payload: unknown;
  try {
    payload = JSON.parse(rawBody);
  } catch {
    payload = Object.fromEntries(new URLSearchParams(rawBody));
  }

  // Respond immediately; process DB work in background
  const response = NextResponse.json({ received: true });

  after(async () => {
    try {
      const { orderId, amount, status, gatewayPaymentId } =
        await adapter.parseWebhookPayload(payload);

      if (!orderId) {
        console.warn(`[PaymentWebhook] ${gatewayName} webhook missing orderId (paymentId: ${gatewayPaymentId ?? 'n/a'})`);
        return;
      }

      console.log(
        `[PaymentWebhook] ${gatewayName} -> order=${orderId} status=${status} amount=${amount}`
      );

      if (status === 'completed') {
        const updateRes = await query(
          `UPDATE transactions
           SET status = 'completed',
               updated_at = NOW()
           WHERE shopify_order_id = $1
             AND status != 'completed'
           RETURNING id, amount`,
          [orderId]
        );

        if (updateRes.rowCount && updateRes.rowCount > 0) {
          const expectedAmount = Number(updateRes.rows[0].amount);
          if (amount > 0 && Math.abs(expectedAmount - amount) > 0.5) {
            console.warn(
              `[PaymentWebhook] Amount mismatch for ${orderId}: DB=${expectedAmount}, gateway=${amount}`
            );
          }
          console.log(
            `[PaymentWebhook] Order ${orderId} marked completed (gateway: ${gatewayName}, paymentId: ${gatewayPaymentId ?? 'n/a'})`
          );
        } else {
          const existing = await query(
            `SELECT status FROM transactions WHERE shopify_order_id = $1 LIMIT 1`,
            [orderId]
          );
          if (existing.rows.length > 0 && existing.rows[0].status === 'completed') {
            console.log(`[PaymentWebhook] Order ${orderId} already completed (idempotent skip)`);
          } else {
            console.error(
              `[PaymentWebhook] Pending transaction not found for order ${orderId} (gateway: ${gatewayName})`
            );
          }
        }
      } else if (status === 'failed') {
        await query(
          `UPDATE transactions
           SET status = 'failed', updated_at = NOW()
           WHERE shopify_order_id = $1 AND status != 'completed'`,
          [orderId]
        );
        console.log(`[PaymentWebhook] Order ${orderId} marked failed`);
      }
    } catch (err) {
      console.error(`[PaymentWebhook] Background DB error for ${gatewayName}:`, err);
    }
  });

  return response;
}

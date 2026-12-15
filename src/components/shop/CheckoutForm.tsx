'use client';

import Link from 'next/link';
import { useEffect, useMemo, useRef, useState, type FormEvent } from 'react';
import { getTrackingData } from '@/components/ContentSensor';
import type { ShopProduct } from '@/lib/shopProducts';
import { useCart } from './CartContext';

interface CheckoutFormProps {
  catalogProducts: ShopProduct[];
  initialProduct?: ShopProduct | null;
  countryCode: string;
  thcThreshold: number;
}

export default function CheckoutForm({
  catalogProducts,
  initialProduct,
  countryCode,
  thcThreshold,
}: CheckoutFormProps) {
  const { items, isHydrated, addItem, updateQuantity, removeItem } = useCart();
  const initializedRef = useRef<string | null>(null);

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [postalCode, setPostalCode] = useState('');
  const [city, setCity] = useState('');
  const [complianceAccepted, setComplianceAccepted] = useState(false);

  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    if (!isHydrated || !initialProduct) return;
    if (initializedRef.current === initialProduct.id) return;
    initializedRef.current = initialProduct.id;

    const alreadyInCart = items.some((item) => item.productId === initialProduct.id);
    if (!alreadyInCart) {
      addItem(
        {
          productId: initialProduct.id,
          slug: initialProduct.slug,
          name: initialProduct.name,
          price: initialProduct.price,
          imageUrl: initialProduct.image_url,
          thcPercentage: initialProduct.thc_percentage,
          category: initialProduct.category,
        },
        1
      );
    }
  }, [isHydrated, initialProduct, items, addItem]);

  const catalogById = useMemo(() => {
    const map = new Map<string, ShopProduct>();
    for (const product of catalogProducts) {
      map.set(product.id, product);
      map.set(product.shopify_product_id, product);
      map.set(product.slug, product);
    }
    return map;
  }, [catalogProducts]);

  const resolvedItems = useMemo(() => {
    return items.map((item) => {
      const matched = catalogById.get(item.productId);
      const unitPrice = matched ? matched.price : item.price;
      return {
        ...item,
        matched,
        available: catalogProducts.length === 0 ? true : Boolean(matched),
        unitPrice,
        name: matched ? matched.name : item.name,
        slug: matched ? matched.slug : item.slug,
        imageUrl: matched ? matched.image_url : item.imageUrl,
        thcPercentage: matched ? matched.thc_percentage : item.thcPercentage,
        lineTotal: Math.round(unitPrice * item.quantity * 100) / 100,
      };
    });
  }, [items, catalogById, catalogProducts.length]);

  const unavailableItems = resolvedItems.filter((item) => !item.available);
  const availableItems = resolvedItems.filter((item) => item.available);

  const totalAmount = useMemo(() => {
    return (
      Math.round(availableItems.reduce((sum, item) => sum + item.lineTotal, 0) * 100) / 100
    );
  }, [availableItems]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrorMessage(null);

    if (availableItems.length === 0) {
      setErrorMessage('Din kurv indeholder ingen tilgængelige produkter.');
      return;
    }

    if (unavailableItems.length > 0) {
      setErrorMessage('Fjern venligst produkter, der ikke kan leveres i din region, før du fortsætter.');
      return;
    }

    const trimmedName = fullName.trim();
    const trimmedEmail = email.trim();
    const trimmedAddress = address.trim();
    const trimmedPostal = postalCode.trim();
    const trimmedCity = city.trim();

    if (!trimmedName || !trimmedEmail || !trimmedAddress || !trimmedPostal || !trimmedCity) {
      setErrorMessage('Udfyld venligst alle felter for navn, e-mail og leveringsadresse.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setErrorMessage('Indtast venligst en gyldig e-mailadresse.');
      return;
    }

    if (!complianceAccepted) {
      setErrorMessage('Bekræft venligst alders- og compliance-erklæringen for at fortsætte.');
      return;
    }

    setSubmitting(true);
    try {
      const tracking = getTrackingData();

      const response = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          items: availableItems.map((item) => ({
            productId: item.matched ? item.matched.id : item.productId,
            quantity: item.quantity,
          })),
          name: trimmedName,
          email: trimmedEmail,
          currency: 'DKK',
          shippingAddress: {
            address: trimmedAddress,
            postalCode: trimmedPostal,
            city: trimmedCity,
            country: countryCode,
          },
          complianceAccepted: true,
          gclid: tracking?.gclid,
          click_id: tracking?.click_id,
          utm_source: tracking?.utm_source,
          affiliate_id: tracking?.affiliate_id,
        }),
      });

      const data = (await response.json().catch(() => ({}))) as {
        error?: string;
        redirectUrl?: string;
      };

      if (!response.ok || !data.redirectUrl) {
        setErrorMessage(
          data.error || 'Betalingen kunne ikke oprettes. Prøv venligst igen om et øjeblik.'
        );
        setSubmitting(false);
        return;
      }

      window.location.assign(data.redirectUrl);
    } catch {
      setErrorMessage('Der opstod en netværksfejl under oprettelse af betalingen. Prøv igen.');
      setSubmitting(false);
    }
  }

  if (!isHydrated) {
    return (
      <div className="bg-white rounded-2xl border border-[#E2E8F0] p-10 text-center text-sm text-[#718096]">
        Indlæser din kurv…
      </div>
    );
  }

  if (resolvedItems.length === 0) {
    return (
      <div className="bg-white rounded-2xl border border-[#E2E8F0] p-12 text-center max-w-xl mx-auto">
        <h2 className="text-2xl font-light text-[#2D3748] mb-3">Din kurv er tom</h2>
        <p className="text-sm text-[#718096] leading-relaxed mb-8">
          Vælg et af vores laboratorietestede, EU-lovlige hampeprodukter i shoppen for at gå
          til kassen.
        </p>
        <Link
          href="/shop"
          className="inline-flex items-center justify-center px-6 py-3 rounded-md bg-[#2D3748] text-white text-sm font-medium hover:bg-[#4A5568] transition-colors"
        >
          Se produkter i shoppen →
        </Link>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      {/* Left: Buyer details & compliance form */}
      <form
        onSubmit={handleSubmit}
        noValidate
        className="lg:col-span-7 bg-white rounded-2xl border border-[#E2E8F0] p-6 md:p-8 space-y-6"
      >
        <div>
          <h2 className="text-xl font-light text-[#2D3748]">
            Leverings- og kontaktoplysninger
          </h2>
          <p className="text-xs text-[#718096] mt-1">
            Alle felter er påkrævet for sikker onlinebestilling og ordresporing.
          </p>
        </div>

        {errorMessage && (
          <div
            role="alert"
            className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
          >
            {errorMessage}
          </div>
        )}

        <div className="space-y-4">
          <div>
            <label
              htmlFor="checkout-name"
              className="block text-xs uppercase tracking-wider text-[#718096] font-medium mb-1.5"
            >
              Fulde navn
            </label>
            <input
              id="checkout-name"
              name="name"
              type="text"
              autoComplete="name"
              required
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="Anna Jensen"
              className="w-full rounded-md border border-[#E2E8F0] bg-[#FAF9F6] px-3.5 py-2.5 text-sm text-[#2D3748] placeholder:text-[#A0AEC0] focus:border-[#2D3748] focus:bg-white focus:outline-none transition-colors"
            />
          </div>

          <div>
            <label
              htmlFor="checkout-email"
              className="block text-xs uppercase tracking-wider text-[#718096] font-medium mb-1.5"
            >
              E-mailadresse
            </label>
            <input
              id="checkout-email"
              name="email"
              type="email"
              autoComplete="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="anna@eksempel.dk"
              className="w-full rounded-md border border-[#E2E8F0] bg-[#FAF9F6] px-3.5 py-2.5 text-sm text-[#2D3748] placeholder:text-[#A0AEC0] focus:border-[#2D3748] focus:bg-white focus:outline-none transition-colors"
            />
          </div>

          <div>
            <label
              htmlFor="checkout-address"
              className="block text-xs uppercase tracking-wider text-[#718096] font-medium mb-1.5"
            >
              Leveringsadresse
            </label>
            <input
              id="checkout-address"
              name="address"
              type="text"
              autoComplete="street-address"
              required
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="Eksempelgade 12, 2. tv"
              className="w-full rounded-md border border-[#E2E8F0] bg-[#FAF9F6] px-3.5 py-2.5 text-sm text-[#2D3748] placeholder:text-[#A0AEC0] focus:border-[#2D3748] focus:bg-white focus:outline-none transition-colors"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label
                htmlFor="checkout-postal"
                className="block text-xs uppercase tracking-wider text-[#718096] font-medium mb-1.5"
              >
                Postnr.
              </label>
              <input
                id="checkout-postal"
                name="postalCode"
                type="text"
                autoComplete="postal-code"
                required
                value={postalCode}
                onChange={(e) => setPostalCode(e.target.value)}
                placeholder="2100"
                className="w-full rounded-md border border-[#E2E8F0] bg-[#FAF9F6] px-3.5 py-2.5 text-sm text-[#2D3748] placeholder:text-[#A0AEC0] focus:border-[#2D3748] focus:bg-white focus:outline-none transition-colors"
              />
            </div>

            <div className="sm:col-span-2">
              <label
                htmlFor="checkout-city"
                className="block text-xs uppercase tracking-wider text-[#718096] font-medium mb-1.5"
              >
                By
              </label>
              <input
                id="checkout-city"
                name="city"
                type="text"
                autoComplete="address-level2"
                required
                value={city}
                onChange={(e) => setCity(e.target.value)}
                placeholder="København Ø"
                className="w-full rounded-md border border-[#E2E8F0] bg-[#FAF9F6] px-3.5 py-2.5 text-sm text-[#2D3748] placeholder:text-[#A0AEC0] focus:border-[#2D3748] focus:bg-white focus:outline-none transition-colors"
              />
            </div>
          </div>
        </div>

        {/* Compliance confirmation */}
        <div className="rounded-lg border border-[#E2E8F0] bg-[#FAF9F6] p-4">
          <label className="flex items-start gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={complianceAccepted}
              onChange={(e) => setComplianceAccepted(e.target.checked)}
              className="mt-0.5 h-4 w-4 rounded border-[#CBD5E0] accent-[#2D3748]"
            />
            <span className="text-xs text-[#4A5568] leading-relaxed">
              Jeg bekræfter, at jeg er fyldt 18 år, og at bestillingen foretages i henhold til
              gældende danske og europæiske regler for lovlige hampeprodukter (ikke et lægemiddel
              og uden medicinske anprisninger).
            </span>
          </label>
        </div>

        <div className="pt-2 space-y-3">
          <button
            type="submit"
            disabled={submitting || availableItems.length === 0 || unavailableItems.length > 0}
            className="w-full py-3.5 px-6 rounded-md bg-[#2D3748] text-white text-sm font-medium hover:bg-[#4A5568] disabled:opacity-50 disabled:cursor-not-allowed transition-colors cursor-pointer"
            data-sensor-id="checkout-submit"
          >
            {submitting
              ? 'Opretter sikker betaling…'
              : `Gå til betaling (${totalAmount.toLocaleString('da-DK')} kr.)`}
          </button>

          <p className="text-[11px] text-[#718096] text-center leading-relaxed">
            Du viderestilles til vores betalingsgateway for sikker kortbetaling. Pris og
            THC-grænse verificeres automatisk på serveren før betaling.
          </p>
        </div>
      </form>

      {/* Right: Cart summary */}
      <aside className="lg:col-span-5 bg-white rounded-2xl border border-[#E2E8F0] p-6 md:p-8 space-y-6">
        <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-4">
          <h2 className="text-xl font-light text-[#2D3748]">Ordreoversigt</h2>
          <Link
            href="/shop"
            className="text-xs text-[#718096] hover:text-[#2D3748] underline underline-offset-4"
          >
            Tilføj flere varer
          </Link>
        </div>

        <ul className="divide-y divide-[#E2E8F0]">
          {resolvedItems.map((item) => (
            <li key={item.productId} className="py-4 first:pt-0 last:pb-0">
              <div className="flex gap-4">
                <div className="w-16 h-16 rounded-md bg-[#F7F5F0] border border-[#E2E8F0] overflow-hidden shrink-0 flex items-center justify-center">
                  {item.imageUrl ? (
                    <img
                      src={item.imageUrl}
                      alt={item.name}
                      width={64}
                      height={64}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <span className="text-[10px] uppercase tracking-wider text-[#718096]">
                      Hamp
                    </span>
                  )}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      {item.slug ? (
                        <Link
                          href={`/shop/${item.slug}`}
                          className="text-sm font-medium text-[#2D3748] hover:text-[#6B8E6B] hover:underline"
                        >
                          {item.name}
                        </Link>
                      ) : (
                        <p className="text-sm font-medium text-[#2D3748]">{item.name}</p>
                      )}
                      {typeof item.thcPercentage === 'number' && (
                        <p className="text-[11px] text-[#718096] mt-0.5">
                          THC {item.thcPercentage}% · {item.unitPrice.toLocaleString('da-DK')} kr./stk.
                        </p>
                      )}
                    </div>
                    <p className="text-sm font-medium text-[#2D3748] whitespace-nowrap">
                      {item.lineTotal.toLocaleString('da-DK')} kr.
                    </p>
                  </div>

                  {!item.available && (
                    <p className="text-xs text-red-700 mt-1">
                      Ikke tilgængelig i region {countryCode} (THC-grænse overskredet eller
                      udgået).
                    </p>
                  )}

                  <div className="flex items-center justify-between mt-3">
                    <div className="inline-flex items-center border border-[#E2E8F0] rounded-md bg-[#FAF9F6]">
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.productId, item.quantity - 1)}
                        aria-label={`Mindsk antal af ${item.name}`}
                        className="px-2.5 py-1 text-xs text-[#2D3748] hover:bg-[#E2E8F0]/60 transition-colors cursor-pointer"
                      >
                        −
                      </button>
                      <span className="px-3 py-1 text-xs font-medium text-[#2D3748] tabular-nums">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                        aria-label={`Øg antal af ${item.name}`}
                        className="px-2.5 py-1 text-xs text-[#2D3748] hover:bg-[#E2E8F0]/60 transition-colors cursor-pointer"
                      >
                        +
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => removeItem(item.productId)}
                      className="text-xs text-[#718096] hover:text-red-700 transition-colors cursor-pointer"
                    >
                      Fjern
                    </button>
                  </div>
                </div>
              </div>
            </li>
          ))}
        </ul>

        <div className="border-t border-[#E2E8F0] pt-4 space-y-2 text-sm">
          <div className="flex justify-between text-[#718096]">
            <span>Valuta</span>
            <span>DKK</span>
          </div>
          <div className="flex justify-between text-base font-medium text-[#2D3748] pt-2 border-t border-[#E2E8F0]">
            <span>Samlet beløb (inkl. moms)</span>
            <span>{totalAmount.toLocaleString('da-DK')} kr.</span>
          </div>
        </div>

        <div className="rounded-lg bg-[#FAF9F6] border border-[#E2E8F0] px-4 py-3 flex items-center gap-2.5 text-xs text-[#718096]">
          <span className="w-2 h-2 rounded-full bg-[#9CAF88] shrink-0" />
          <span>
            Regulatorisk filter aktivt for {countryCode} (THC ≤ {thcThreshold}%)
          </span>
        </div>
      </aside>
    </div>
  );
}

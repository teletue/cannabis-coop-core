import type { Metadata } from 'next';
import { headers } from 'next/headers';
import Link from 'next/link';
import { CartProvider } from '@/components/shop/CartContext';
import CheckoutForm from '@/components/shop/CheckoutForm';
import { getCompliantProducts } from '@/lib/shopProducts';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Kasse — Afslut din bestilling | weeds.dk',
  description:
    'Sikker onlinebestilling af EU-lovlige, laboratorietestede hampeprodukter hos weeds.dk.',
  robots: { index: false, follow: false },
};

interface CheckoutPageProps {
  searchParams: Promise<{ product?: string; productId?: string }>;
}

export default async function CheckoutPage({ searchParams }: CheckoutPageProps) {
  const params = await searchParams;
  const headersList = await headers();
  const countryCode = headersList.get('x-country-code') || 'DK';

  const { products, thcThreshold } = await getCompliantProducts(countryCode);

  const requestedKey = (params.product || params.productId || '').trim().toLowerCase();
  const initialProduct = requestedKey
    ? products.find(
        (p) =>
          p.id.toLowerCase() === requestedKey ||
          p.shopify_product_id.toLowerCase() === requestedKey ||
          p.slug.toLowerCase() === requestedKey
      ) ?? null
    : null;

  return (
    <div className="min-h-screen py-12 px-6">
      <div className="max-w-5xl mx-auto">
        {/* Top Breadcrumb */}
        <nav
          aria-label="Brødkrumme"
          className="flex items-center gap-2 text-xs text-[#718096] uppercase tracking-wider mb-8"
        >
          <Link href="/" className="hover:text-[#2D3748] transition-colors">
            Hjem
          </Link>
          <span>/</span>
          <Link href="/shop" className="hover:text-[#2D3748] transition-colors">
            Shop
          </Link>
          <span>/</span>
          <span className="text-[#6B8E6B] font-medium">Kasse</span>
        </nav>

        <header className="mb-10">
          <h1 className="text-3xl md:text-4xl font-light text-[#2D3748] tracking-tight mb-2">
            Kasse
          </h1>
          <p className="text-sm text-[#718096]">
            Gennemgå din bestilling og indtast leveringsoplysninger for at fortsætte til betaling.
          </p>
        </header>

        <CartProvider>
          <CheckoutForm
            catalogProducts={products}
            initialProduct={initialProduct}
            countryCode={countryCode}
            thcThreshold={thcThreshold}
          />
        </CartProvider>
      </div>
    </div>
  );
}

import type { Metadata } from 'next';
import { headers } from 'next/headers';
import Link from 'next/link';
import ProductCard from '@/components/shop/ProductCard';
import { buildBreadcrumbSchema, canonicalUrl } from '@/lib/seo';
import {
  CATEGORY_LABELS_DA,
  getCompliantProducts,
  type ShopProduct,
} from '@/lib/shopProducts';

export const metadata: Metadata = {
  title: 'Shop — EU-lovlige hampeprodukter med laboratorieanalyse | weeds.dk',
  description:
    'Køb EU-lovlige, laboratorietestede hampeprodukter (olier, salver og ekstrakter) inden for gældende danske og europæiske THC-grænser hos weeds.dk.',
  alternates: {
    canonical: canonicalUrl('/shop'),
  },
  openGraph: {
    title: 'Shop — weeds.dk',
    description:
      'Laboratorietestede hampeprodukter med åbne batch-analyser hos weeds.dk.',
    url: canonicalUrl('/shop'),
    siteName: 'weeds.dk',
    locale: 'da_DK',
    type: 'website',
  },
};

export default async function ShopPage() {
  const headersList = await headers();
  const countryCode = headersList.get('x-country-code') || 'DK';

  const { products, thcThreshold } = await getCompliantProducts(countryCode);

  const productsByCategory = products.reduce((acc, product) => {
    if (!acc[product.category]) {
      acc[product.category] = [];
    }
    acc[product.category].push(product);
    return acc;
  }, {} as Record<string, ShopProduct[]>);

  const categoryOrder = ['oils', 'topicals', 'edibles', 'teas', 'aromatherapy', 'wellness'];
  const extraCategories = Object.keys(productsByCategory).filter(
    (c) => !categoryOrder.includes(c)
  );
  const allCategories = [...categoryOrder, ...extraCategories];

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    ...buildBreadcrumbSchema([
      { name: 'Hjem', path: '/' },
      { name: 'Shop', path: '/shop' },
    ]),
  };

  return (
    <div className="min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      {/* Header */}
      <header className="pt-10 pb-16 px-6 border-b border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto">
          <nav
            aria-label="Brødkrumme"
            className="flex items-center gap-2 text-xs text-[#718096] uppercase tracking-wider mb-8"
          >
            <Link href="/" className="hover:text-[#2D3748] transition-colors">
              Hjem
            </Link>
            <span>/</span>
            <span className="text-[#6B8E6B] font-medium">Shop</span>
          </nav>
        </div>

        <div className="text-center">
          <p className="text-[#718096] text-xs tracking-[0.3em] uppercase mb-4">
            weeds.dk — Shop
          </p>
          <h1 className="text-4xl md:text-5xl font-light text-[#2D3748] mb-4 tracking-tight">
            EU-lovlige, laboratorietestede hampeprodukter
          </h1>
          <p className="text-[#718096] text-lg max-w-2xl mx-auto font-light leading-relaxed">
            Etisk dyrkede hampeformuleringer med gennemsigtig oprindelse og uafhængige
            batch-analyser for cannabinoidindhold.
          </p>

          {/* Compliance Badge & Direct Information Gain */}
          <div className="mt-6 inline-flex items-center gap-2 px-4 py-2 bg-[#F7F5F0] rounded-full text-xs text-[#718096]">
            <span className="w-2 h-2 rounded-full bg-[#9CAF88]" />
            Regulatorisk filter aktivt for {countryCode} (THC ≤ {thcThreshold}%)
          </div>

          <div className="mt-6 flex flex-wrap justify-center gap-4 text-xs text-[#6B8E6B]">
            <Link href="/guides/brug" className="hover:text-[#2D3748] underline underline-offset-4">
              Læs doserings- og sikkerhedsguide →
            </Link>
            <Link href="/guides/indtag" className="hover:text-[#2D3748] underline underline-offset-4">
              Sammenlign indtagelsesformer og bærerolier →
            </Link>
          </div>
        </div>
      </header>

      {/* Products */}
      <section className="max-w-7xl mx-auto px-6 py-12">
        {products.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-[#718096] text-lg">
              Ingen produkter er tilgængelige i din valgte region ({countryCode}).
            </p>
            <p className="text-[#718096] text-sm mt-2">
              Kontakt redaktionen eller tjek tilbage senere.
            </p>
          </div>
        ) : (
          <div className="space-y-16">
            {allCategories.map((category) => {
              const categoryProducts = productsByCategory[category];
              if (!categoryProducts || categoryProducts.length === 0) return null;

              return (
                <section key={category}>
                  <h2 className="text-xs tracking-[0.2em] uppercase text-[#718096] mb-8 pb-2 border-b border-[#E2E8F0]">
                    {CATEGORY_LABELS_DA[category] || category}
                  </h2>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {categoryProducts.map((product) => (
                      <ProductCard key={product.id} product={product} />
                    ))}
                  </div>
                </section>
              );
            })}
          </div>
        )}
      </section>

      {/* Attribution & Compliance Notice */}
      <div className="max-w-7xl mx-auto px-6 pb-12">
        <p className="text-center text-xs text-[#718096]">
          Køb registreres til sikker onlinebestilling og ordresporing med 30 dages
          førsteparts-cookies ved samtykke. Produkterne er ikke lægemidler og markedsføres uden
          medicinske anprisninger.
        </p>
      </div>
    </div>
  );
}

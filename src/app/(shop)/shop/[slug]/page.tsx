import type { Metadata } from 'next';
import { headers } from 'next/headers';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import ProductPurchaseButton from '@/components/shop/ProductPurchaseButton';
import { buildBreadcrumbSchema, canonicalUrl } from '@/lib/seo';
import {
  CATEGORY_LABELS_DA,
  getCompliantProductBySlug,
} from '@/lib/shopProducts';

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const headersList = await headers();
  const countryCode = headersList.get('x-country-code') || 'DK';
  const { product } = await getCompliantProductBySlug(slug, countryCode);

  if (!product) {
    return {
      title: 'Produkt ikke fundet — weeds.dk',
      robots: { index: false, follow: false },
    };
  }

  const categoryLabel = CATEGORY_LABELS_DA[product.category] || product.category;

  return {
    title: `${product.name} (${categoryLabel}) — weeds.dk Shop`,
    description: `${product.description} Pris: ${product.price.toLocaleString('da-DK')} kr. Dokumenteret THC ≤ ${product.thc_percentage}% efter gældende EU-regler.`,
    alternates: {
      canonical: canonicalUrl(`/shop/${product.slug}`),
    },
    openGraph: {
      title: `${product.name} — weeds.dk`,
      description: product.description,
      url: canonicalUrl(`/shop/${product.slug}`),
      siteName: 'weeds.dk',
      locale: 'da_DK',
      type: 'website',
      ...(product.image_url ? { images: [product.image_url] } : {}),
    },
  };
}

export default async function ShopProductDetailPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const headersList = await headers();
  const countryCode = headersList.get('x-country-code') || 'DK';
  const { product, thcThreshold, related } = await getCompliantProductBySlug(slug, countryCode);

  if (!product) {
    notFound();
  }

  const categoryLabel = CATEGORY_LABELS_DA[product.category] || product.category;

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    ...buildBreadcrumbSchema([
      { name: 'Hjem', path: '/' },
      { name: 'Shop', path: '/shop' },
      { name: product.name, path: `/shop/${product.slug}` },
    ]),
  };

  return (
    <div className="min-h-screen py-12 px-6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <div className="max-w-5xl mx-auto">
        {/* Breadcrumb */}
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
          <span className="text-[#6B8E6B] font-medium">{product.name}</span>
        </nav>

        {/* Product Overview Grid */}
        <div className="bg-white rounded-2xl border border-[#E2E8F0] overflow-hidden shadow-sm grid grid-cols-1 md:grid-cols-12">
          <div className="md:col-span-5 bg-[#F7F5F0] aspect-square md:aspect-auto flex items-center justify-center">
            {product.image_url ? (
              <img
                src={product.image_url}
                alt={product.name}
                width={800}
                height={800}
                loading="eager"
                fetchPriority="high"
                className="w-full h-full object-cover"
              />
            ) : (
              <span className="text-xs uppercase tracking-widest text-[#6B8E6B]">
                {categoryLabel}
              </span>
            )}
          </div>

          <div className="md:col-span-7 p-8 md:p-10 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 mb-3 flex-wrap">
                <span className="text-[11px] uppercase tracking-widest px-2.5 py-0.5 rounded bg-[#E8EFE8] text-[#2A3426] font-semibold">
                  {categoryLabel}
                </span>
                <span className="text-[11px] px-2.5 py-0.5 rounded bg-[#FAF9F6] border border-[#E2E8F0] text-[#718096]">
                  THC {product.thc_percentage}% (grænse ≤ {thcThreshold}%)
                </span>
              </div>

              <h1 className="text-3xl md:text-4xl font-light text-[#2D3748] tracking-tight mb-4">
                {product.name}
              </h1>

              <p className="text-2xl font-light text-[#2D3748] mb-6">
                {product.price.toLocaleString('da-DK')} kr.
              </p>

              <p className="text-base text-[#4A5568] leading-relaxed mb-6">
                {product.description}
              </p>

              {/* Declarative Specification Table (GEO Mentioned-without-Cited closure) */}
              <div className="border-t border-[#E2E8F0] pt-5 mb-6">
                <h2 className="text-xs uppercase tracking-wider font-semibold text-[#718096] mb-3">
                  Produktspecifikationer &amp; regulatorisk kontrol
                </h2>
                <table className="w-full text-xs text-left border-collapse">
                  <tbody>
                    <tr className="border-b border-[#E2E8F0]">
                      <th className="py-2 pr-4 font-medium text-[#718096]">Kategori</th>
                      <td className="py-2 text-[#2D3748]">{categoryLabel}</td>
                    </tr>
                    <tr className="border-b border-[#E2E8F0]">
                      <th className="py-2 pr-4 font-medium text-[#718096]">THC-indhold</th>
                      <td className="py-2 text-[#2D3748]">
                        {product.thc_percentage}% (godkendt for region {countryCode} op til {thcThreshold}%)
                      </td>
                    </tr>
                    <tr className="border-b border-[#E2E8F0]">
                      <th className="py-2 pr-4 font-medium text-[#718096]">Reference-ID</th>
                      <td className="py-2 font-mono text-[#2D3748]">{product.shopify_product_id}</td>
                    </tr>
                    <tr>
                      <th className="py-2 pr-4 font-medium text-[#718096]">Kvalitetskontrol</th>
                      <td className="py-2 text-[#2D3748]">
                        Laboratorietestet batch (COA-dokumenteret cannabinoidprofil)
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            <div className="space-y-3">
              <ProductPurchaseButton
                productId={product.id}
                productName={product.name}
                price={product.price}
              />
              <p className="text-[11px] text-[#718096] leading-relaxed">
                Lovligt hampeprodukt i henhold til EU-standarder. Ikke et lægemiddel og ikke
                beregnet til diagnosticering eller behandling af sygdom.
              </p>
            </div>
          </div>
        </div>

        {/* Educational Guide Cross-Links */}
        <section className="mt-12 bg-white rounded-2xl border border-[#E2E8F0] p-6 md:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-lg font-medium text-[#2D3748] mb-1">
              Læs om ansvarlig brug og optagelse før valg
            </h2>
            <p className="text-xs text-[#718096]">
              Få objektiv gennemgang af milligram-titrering, bærerolier og CYP450-hensyn.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Link
              href="/guides/brug"
              className="text-xs px-4 py-2 bg-[#FAF9F6] border border-[#E2E8F0] rounded-lg text-[#2D3748] hover:border-[#2D3748] transition font-medium"
            >
              Guide: Dosering og sikkerhed →
            </Link>
            <Link
              href="/guides/indtag"
              className="text-xs px-4 py-2 bg-[#FAF9F6] border border-[#E2E8F0] rounded-lg text-[#2D3748] hover:border-[#2D3748] transition font-medium"
            >
              Guide: Indtagelsesformer →
            </Link>
          </div>
        </section>

        {/* Related Products */}
        {related.length > 0 && (
          <section className="mt-14">
            <h2 className="text-xl font-light text-[#2D3748] mb-6">
              Andre produkter i sortimentet
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {related.map((item) => (
                <article
                  key={item.id}
                  className="group relative bg-white rounded-xl border border-[#E2E8F0] p-5 flex flex-col justify-between hover:border-[#2D3748] transition-colors"
                >
                  <div>
                    <span className="text-[10px] uppercase tracking-wider text-[#6B8E6B] font-semibold">
                      {CATEGORY_LABELS_DA[item.category] || item.category}
                    </span>
                    <h3 className="text-base font-medium text-[#2D3748] mt-1 mb-2 group-hover:text-[#6B8E6B] transition-colors">
                      <Link href={`/shop/${item.slug}`} className="after:absolute after:inset-0">
                        {item.name}
                      </Link>
                    </h3>
                    <p className="text-xs text-[#718096] line-clamp-2 mb-4">{item.description}</p>
                  </div>
                  <p className="text-sm font-medium text-[#2D3748]">
                    {item.price.toLocaleString('da-DK')} kr.
                  </p>
                </article>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}

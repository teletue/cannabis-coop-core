import type { Metadata } from 'next';
import Link from 'next/link';
import { headers } from 'next/headers';
import { query } from '@/lib/db';
import Navigation from '@/components/layout/Navigation';
import Footer from '@/components/layout/Footer';
import { canonicalUrl } from '@/lib/seo';
import { CATEGORY_LABELS_DA, getCompliantProducts } from '@/lib/shopProducts';

export const metadata: Metadata = {
  title: 'weeds.dk — Dansk online shop for EU-lovlige hampeprodukter',
  description:
    'Køb laboratorietestede, EU-lovlige hampeprodukter i Danmark: olier, salver og ekstrakter inden for gældende THC-grænser — med åbne batch-analyser, nyheder og guides til ansvarlig brug.',
  alternates: {
    canonical: canonicalUrl('/'),
  },
  openGraph: {
    title: 'weeds.dk — Dansk online shop for EU-lovlige hampeprodukter',
    description:
      'Laboratorietestede olier, salver og ekstrakter inden for gældende EU-grænser for THC, suppleret af nyheder og objektive guides.',
    url: canonicalUrl('/'),
    siteName: 'weeds.dk',
    locale: 'da_DK',
    type: 'website',
  },
};

interface Article {
  slug: string;
  title: string;
  author: string;
  hero_image_url: string;
  tags: string[];
  published_at: string;
}

const SHOP_CATEGORY_SHOWCASE = [
  {
    key: 'oils',
    title: CATEGORY_LABELS_DA.oils,
    description: 'Sublinguale planteolier og hampeekstrakter med dokumenteret cannabinoidprofil.',
  },
  {
    key: 'topicals',
    title: CATEGORY_LABELS_DA.topicals,
    description: 'Topikale formuleringer til udvortes brug med batch-testet indhold.',
  },
  {
    key: 'teas',
    title: CATEGORY_LABELS_DA.teas,
    description: 'Botaniske blade og udtræk inden for gældende danske og europæiske grænseværdier.',
  },
  {
    key: 'wellness',
    title: CATEGORY_LABELS_DA.wellness,
    description: 'Udvalgte hampeprodukter med uafhængig laboratorieanalyse og fuld sporbarhed.',
  },
];

async function getLatestArticles(): Promise<Article[]> {
  try {
    const result = await query(
      `SELECT slug, title, author, hero_image_url, tags, published_at
       FROM journal_articles
       WHERE status = 'published'
       ORDER BY published_at DESC
       LIMIT 3`
    );
    return result.rows;
  } catch (error) {
    console.error('Failed to fetch articles:', error);
    return [];
  }
}

export default async function LandingPage() {
  const headersList = await headers();
  const countryCode = headersList.get('x-country-code') || 'DK';

  const [articles, { products, thcThreshold }] = await Promise.all([
    getLatestArticles(),
    getCompliantProducts(countryCode),
  ]);

  const featuredProducts = products.slice(0, 3);
  const showCategoryShowcase = featuredProducts.length < 3;

  return (
    <div className="min-h-screen bg-[#FAF9F6] font-sans flex flex-col">
      <Navigation />

      <main className="flex-1">
        {/* Hero Section (Shop-first) */}
        <section className="pt-24 pb-16 md:pt-28 md:pb-20 px-6">
          <div className="max-w-4xl mx-auto text-center">
            <p className="text-[#718096] text-xs tracking-[0.3em] uppercase mb-6">
              Dansk online shop · EU-lovlig hamp
            </p>
            <h1 className="text-4xl md:text-6xl font-light text-[#2D3748] mb-6 leading-tight tracking-tight">
              Dansk online shop for{' '}
              <span className="italic font-normal">EU-lovlige</span> hampeprodukter
            </h1>
            <p className="text-[#718096] text-lg md:text-xl max-w-2xl mx-auto leading-relaxed font-light">
              Laboratorietestede olier, salver og ekstrakter inden for gældende danske og
              europæiske THC-grænser (≤ {thcThreshold} %). Uden medicinske anprisninger — med
              dokumenterede batch-analyser og objektive guides.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mt-10">
              <Link
                href="/shop"
                className="px-8 py-3 bg-[#2D3748] text-white text-sm tracking-wide hover:bg-[#1a202c] transition-colors"
              >
                Se hele shoppen
              </Link>
              <Link
                href="/guides/brug"
                className="px-8 py-3 border border-[#2D3748] text-[#2D3748] text-sm tracking-wide hover:bg-[#2D3748] hover:text-white transition-colors"
              >
                Læs guide til ansvarlig brug
              </Link>
            </div>

            <div className="mt-8 inline-flex items-center gap-2 px-4 py-2 bg-white border border-[#E2E8F0] rounded-full text-xs text-[#718096]">
              <span className="w-2 h-2 rounded-full bg-[#9CAF88]" />
              Regulatorisk filter aktivt for {countryCode} (THC ≤ {thcThreshold} %)
            </div>
          </div>
        </section>

        {/* Featured Shop Products */}
        <section className="py-20 px-6 bg-white border-t border-[#E2E8F0]">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 gap-4">
              <div>
                <p className="text-[#718096] text-xs tracking-[0.2em] uppercase mb-2">
                  Shop · EU-compliant sortiment
                </p>
                <h2 className="text-2xl md:text-3xl font-light text-[#2D3748]">
                  Udvalgte produkter fra shoppen
                </h2>
              </div>
              <Link
                href="/shop"
                className="text-sm text-[#718096] hover:text-[#2D3748] transition-colors flex items-center gap-1 shrink-0"
              >
                Udforsk EU-lovlige hampeprodukter
                <span aria-hidden="true" className="text-lg">→</span>
              </Link>
            </div>

            {featuredProducts.length > 0 ? (
              <div
                className={
                  featuredProducts.length <= 2
                    ? 'grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto'
                    : 'grid grid-cols-1 md:grid-cols-3 gap-8'
                }
              >
                {featuredProducts.map((product, idx) => (
                  <article
                    key={product.id}
                    className="group relative bg-[#FAF9F6] border border-[#E2E8F0] p-5 hover:border-[#2D3748] transition-colors flex flex-col justify-between"
                  >
                    <div>
                      <div className="aspect-square bg-[#F7F5F0] overflow-hidden mb-4">
                        {product.image_url ? (
                          <img
                            src={product.image_url}
                            alt={product.name}
                            width={600}
                            height={600}
                            loading={idx === 0 ? 'eager' : 'lazy'}
                            fetchPriority={idx === 0 ? 'high' : undefined}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center">
                            <span className="text-xs text-[#6B8E6B] uppercase tracking-widest">
                              {CATEGORY_LABELS_DA[product.category] || product.category}
                            </span>
                          </div>
                        )}
                      </div>

                      <div className="flex items-center justify-between gap-2 mb-1">
                        <span className="text-[10px] tracking-wide uppercase text-[#718096]">
                          {CATEGORY_LABELS_DA[product.category] || product.category}
                        </span>
                        <span className="text-[10px] tracking-wide uppercase text-[#6B8E6B]">
                          THC {product.thc_percentage}%
                        </span>
                      </div>

                      <h3 className="text-lg font-medium text-[#2D3748] mb-2 group-hover:text-[#6B8E6B] transition-colors">
                        <Link
                          href={`/shop/${product.slug}`}
                          className="after:absolute after:inset-0"
                        >
                          {product.name}
                        </Link>
                      </h3>

                      <p className="text-sm text-[#718096] leading-relaxed line-clamp-2 mb-4">
                        {product.description}
                      </p>
                    </div>

                    <div className="flex items-center justify-between pt-3 border-t border-[#E2E8F0]">
                      <span className="text-lg font-light text-[#2D3748]">
                        {product.price.toLocaleString('da-DK')} kr.
                      </span>
                      <span className="text-xs font-medium text-[#2D3748]" aria-hidden="true">
                        Se produkt →
                      </span>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <p className="text-[#718096] text-sm mb-8">
                Udvalget tilpasses løbende gældende regler for {countryCode} (THC ≤ {thcThreshold} %).
                Se aktuelle kategorier i shoppen nedenfor.
              </p>
            )}

            {showCategoryShowcase && (
              <div
                className={
                  featuredProducts.length > 0 ? 'mt-12 pt-10 border-t border-[#E2E8F0]' : ''
                }
              >
                <p className="text-[#718096] text-xs tracking-[0.2em] uppercase mb-6">
                  Kategorier i shoppen
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  {SHOP_CATEGORY_SHOWCASE.map((cat) => (
                    <article
                      key={cat.key}
                      className="group relative bg-[#FAF9F6] border border-[#E2E8F0] p-6 hover:border-[#2D3748] transition-colors flex flex-col justify-between"
                    >
                      <div>
                        <span className="text-[10px] tracking-widest uppercase text-[#6B8E6B] font-semibold">
                          EU-lovlig kategori
                        </span>
                        <h3 className="text-base font-medium text-[#2D3748] mt-1 mb-2 group-hover:text-[#6B8E6B] transition-colors">
                          <Link href="/shop" className="after:absolute after:inset-0">
                            {cat.title}
                          </Link>
                        </h3>
                        <p className="text-xs text-[#718096] leading-relaxed">
                          {cat.description}
                        </p>
                      </div>
                      <span className="text-xs font-medium text-[#2D3748] mt-4" aria-hidden="true">
                        Gå til shoppen →
                      </span>
                    </article>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>

        {/* Latest News */}
        <section className="py-20 px-6 bg-[#FAF9F6] border-t border-[#E2E8F0]">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 gap-4">
              <div>
                <p className="text-[#718096] text-xs tracking-[0.2em] uppercase mb-2">
                  Nyheder &amp; regulering
                </p>
                <h2 className="text-2xl md:text-3xl font-light text-[#2D3748]">Seneste nyheder</h2>
              </div>
              <Link
                href="/nyheder"
                className="text-sm text-[#718096] hover:text-[#2D3748] transition-colors flex items-center gap-1 shrink-0"
              >
                Se alle nyheder
                <span aria-hidden="true" className="text-lg">→</span>
              </Link>
            </div>

            {articles.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-[#718096] mb-4">Ingen nyheder tilgængelige endnu.</p>
                <Link
                  href="/nyheder"
                  className="text-sm text-[#2D3748] underline underline-offset-4 hover:text-[#6B8E6B]"
                >
                  Besøg nyhedsoversigten →
                </Link>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {articles.map((article) => (
                  <article key={article.slug} className="group relative">
                    {/* Article Image (non-linked decorative thumbnail; headline carries the canonical link per SR-03) */}
                    <div className="aspect-[4/3] bg-[#F7F5F0] overflow-hidden mb-4">
                      {article.hero_image_url ? (
                        <img
                          src={article.hero_image_url}
                          alt={article.title}
                          width={800}
                          height={600}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          loading="lazy"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center">
                          <span className="text-xs uppercase tracking-widest text-[#6B8E6B]">
                            weeds.dk
                          </span>
                        </div>
                      )}
                    </div>

                    {/* Article Meta */}
                    <div className="flex items-center gap-2 mb-2">
                      {(article.tags || []).slice(0, 2).map((tag) => (
                        <span
                          key={tag}
                          className="text-[10px] tracking-wide uppercase text-[#718096] bg-[#F7F5F0] px-2 py-1"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <h3 className="text-lg font-medium text-[#2D3748] mb-2 group-hover:text-[#6B8E6B] transition-colors leading-snug">
                      <Link
                        href={`/nyheder/${article.slug}`}
                        className="after:absolute after:inset-0"
                      >
                        {article.title}
                      </Link>
                    </h3>
                    <p className="text-sm text-[#718096]">
                      Af {article.author} ·{' '}
                      {new Date(article.published_at).toLocaleDateString('da-DK', {
                        year: 'numeric',
                        month: 'short',
                        day: 'numeric',
                      })}
                    </p>
                  </article>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* Guides Strip */}
        <section className="py-16 px-6 bg-white border-t border-[#E2E8F0]">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-4">
              <div>
                <p className="text-[#718096] text-xs tracking-[0.2em] uppercase mb-2">
                  Viden før brug
                </p>
                <h2 className="text-2xl md:text-3xl font-light text-[#2D3748]">
                  Guides til ansvarlig brug
                </h2>
              </div>
              <Link
                href="/guides"
                className="text-sm text-[#718096] hover:text-[#2D3748] transition-colors flex items-center gap-1 shrink-0"
              >
                Se alle guides
                <span aria-hidden="true" className="text-lg">→</span>
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <article className="group relative bg-[#FAF9F6] border border-[#E2E8F0] p-6 hover:border-[#2D3748] transition-colors flex flex-col justify-between">
                <div>
                  <span className="text-[10px] tracking-widest uppercase text-[#6B8E6B] font-semibold">
                    Dosering &amp; sikkerhed
                  </span>
                  <h3 className="text-lg font-medium text-[#2D3748] mt-1 mb-2 group-hover:text-[#6B8E6B] transition-colors">
                    <Link href="/guides/brug" className="after:absolute after:inset-0">
                      Dosering, titrering og CYP450-hensyn
                    </Link>
                  </h3>
                  <p className="text-sm text-[#718096] leading-relaxed">
                    Objektiv gennemgang af protokollen &ldquo;start lavt, gå langsomt&rdquo;,
                    milligram-intervaller for CBD, CBG og CBN samt lægemiddelinteraktioner.
                  </p>
                </div>
                <span className="text-xs font-medium text-[#2D3748] mt-4" aria-hidden="true">
                  Læs guide om brug →
                </span>
              </article>

              <article className="group relative bg-[#FAF9F6] border border-[#E2E8F0] p-6 hover:border-[#2D3748] transition-colors flex flex-col justify-between">
                <div>
                  <span className="text-[10px] tracking-widest uppercase text-[#6B8E6B] font-semibold">
                    Indtag &amp; optagelse
                  </span>
                  <h3 className="text-lg font-medium text-[#2D3748] mt-1 mb-2 group-hover:text-[#6B8E6B] transition-colors">
                    <Link href="/guides/indtag" className="after:absolute after:inset-0">
                      Indtagelsesformer og biotilgængelighed
                    </Link>
                  </h3>
                  <p className="text-sm text-[#718096] leading-relaxed">
                    Sammenligning af sublingual olie, kapsler, topikale salver og bærerolier uden
                    forbrænding — så du kan vælge den rette form.
                  </p>
                </div>
                <span className="text-xs font-medium text-[#2D3748] mt-4" aria-hidden="true">
                  Læs guide om indtag →
                </span>
              </article>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

import type { Metadata } from 'next';
import Link from 'next/link';
import { headers } from 'next/headers';
import { query } from '@/lib/db';
import Navigation from '@/components/layout/Navigation';
import Footer from '@/components/layout/Footer';
import { canonicalUrl } from '@/lib/seo';
import { CATEGORY_LABELS_DA, getCompliantProducts } from '@/lib/shopProducts';

export const metadata: Metadata = {
  title: 'weeds.dk — Dansk vidensplatform om hamp, cannabinoider & regulering',
  description:
    'Evidensbaseret viden om CBD, CBG, CBN, dansk og europæisk cannabisregulering, doseringsguides samt laboratorietestede hampeprodukter i et andelskooperativ.',
  alternates: {
    canonical: canonicalUrl('/'),
  },
  openGraph: {
    title: 'weeds.dk — Nordisk fytokemi, guides & andelsshop',
    description:
      'Uafhængig dansk forskningsjournal, praktiske guides til dosering og indtag samt EU-lovlige hampeprodukter.',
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

  const [articles, { products }] = await Promise.all([
    getLatestArticles(),
    getCompliantProducts(countryCode),
  ]);

  const featuredProducts = products.slice(0, 2);

  return (
    <div className="min-h-screen bg-[#FAF9F6] font-sans flex flex-col">
      <Navigation />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="pt-28 pb-20 px-6">
          <div className="max-w-4xl mx-auto text-center">
            <p className="text-[#718096] text-xs tracking-[0.3em] uppercase mb-6">
              Nordisk fytokemi &amp; andelskooperativ
            </p>
            <h1 className="text-4xl md:text-6xl font-light text-[#2D3748] mb-6 leading-tight tracking-tight">
              Evidensbaseret viden om <span className="italic font-normal">hamp</span>, cannabinoider og regulering
            </h1>
            <p className="text-[#718096] text-lg md:text-xl max-w-2xl mx-auto leading-relaxed font-light">
              Faglige guides om dosering og biotilgængelighed, journalistik om dansk og europæisk
              lovgivning samt laboratorietestede hampeprodukter fra et medlemsstyret kooperativ.
            </p>

            {/* CTA Links */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mt-12">
              <Link
                href="/guides/brug"
                className="px-8 py-3 bg-[#2D3748] text-white text-sm tracking-wide hover:bg-[#1a202c] transition-colors"
              >
                Læs guide om dosering og sikkerhed
              </Link>
              <Link
                href="/shop"
                className="px-8 py-3 border border-[#2D3748] text-[#2D3748] text-sm tracking-wide hover:bg-[#2D3748] hover:text-white transition-colors"
              >
                Udforsk EU-lovlige hampeprodukter
              </Link>
            </div>
          </div>
        </section>

        {/* Featured Articles */}
        <section className="py-20 px-6 border-t border-[#E2E8F0]">
          <div className="max-w-7xl mx-auto">
            <div className="flex items-center justify-between mb-12 gap-4">
              <div>
                <p className="text-[#718096] text-xs tracking-[0.2em] uppercase mb-2">Fra journalen</p>
                <h2 className="text-2xl md:text-3xl font-light text-[#2D3748]">Seneste forskning og lovgivning</h2>
              </div>
              <Link
                href="/journal"
                className="text-sm text-[#718096] hover:text-[#2D3748] transition-colors flex items-center gap-1 shrink-0"
              >
                Se alle artikler i journalen
                <span aria-hidden="true" className="text-lg">→</span>
              </Link>
            </div>

            {articles.length === 0 ? (
              <p className="text-[#718096] text-center py-12">Ingen artikler tilgængelige endnu.</p>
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
                          <span className="text-xs uppercase tracking-widest text-[#6B8E6B]">weeds.dk</span>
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
                        href={`/journal/${article.slug}`}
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

        {/* Featured Products */}
        <section className="py-20 px-6 bg-white">
          <div className="max-w-7xl mx-auto">
            <div className="flex items-center justify-between mb-12 gap-4">
              <div>
                <p className="text-[#718096] text-xs tracking-[0.2em] uppercase mb-2">Fra shoppen</p>
                <h2 className="text-2xl md:text-3xl font-light text-[#2D3748]">Udvalgte hampeprodukter</h2>
              </div>
              <Link
                href="/shop"
                className="text-sm text-[#718096] hover:text-[#2D3748] transition-colors flex items-center gap-1 shrink-0"
              >
                Se hele sortimentet i shoppen
                <span aria-hidden="true" className="text-lg">→</span>
              </Link>
            </div>

            {featuredProducts.length === 0 ? (
              <p className="text-[#718096] text-center py-12">Ingen produkter tilgængelige i din region.</p>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                {featuredProducts.map((product) => (
                  <article key={product.id} className="group relative">
                    <div className="aspect-square bg-[#F7F5F0] overflow-hidden mb-4">
                      {product.image_url ? (
                        <img
                          src={product.image_url}
                          alt={product.name}
                          width={600}
                          height={600}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          loading="lazy"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center">
                          <span className="text-xs text-[#6B8E6B] uppercase tracking-wide">
                            {CATEGORY_LABELS_DA[product.category] || product.category}
                          </span>
                        </div>
                      )}
                    </div>

                    <div className="flex items-center justify-between gap-4">
                      <div>
                        <span className="text-[10px] tracking-wide uppercase text-[#718096]">
                          {CATEGORY_LABELS_DA[product.category] || product.category}
                        </span>
                        <h3 className="text-lg font-medium text-[#2D3748] mt-1 group-hover:text-[#6B8E6B] transition-colors">
                          <Link
                            href={`/shop/${product.slug}`}
                            className="after:absolute after:inset-0"
                          >
                            {product.name}
                          </Link>
                        </h3>
                      </div>
                      <span className="text-lg font-light text-[#2D3748] shrink-0">
                        {product.price.toLocaleString('da-DK')} kr.
                      </span>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* Footer CTA */}
        <section className="py-20 px-6 border-t border-[#E2E8F0]">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-2xl md:text-3xl font-light text-[#2D3748] mb-4">
              Medlemsstyret dansk andelskooperativ
            </h2>
            <p className="text-[#718096] max-w-xl mx-auto mb-8 leading-relaxed">
              Et fællesskab bygget på forskningsbaseret oplysning, åbne laboratorierapporter og
              demokratisk medindflydelse for medlemmer og leverandører.
            </p>
            <Link
              href="/historie/kriminalisering-1930-1961"
              className="inline-block px-8 py-3 bg-[#9CAF88] text-white text-sm tracking-wide hover:bg-[#8BA078] transition-colors"
            >
              Læs vores historiske og juridiske dossier (1930–1961)
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

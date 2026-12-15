import type { Metadata } from 'next';
import Link from 'next/link';
import JournalDesk from '@/components/journal/JournalDesk';
import {
  NYHEDER_CATEGORIES,
  filterArticlesByNyhederCategory,
  getPublishedArticles,
  type NyhederCategorySlug,
} from '@/lib/editorialCategories';
import { buildBreadcrumbSchema, canonicalUrl, SITE_URL } from '@/lib/seo';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Nyheder — Dansk & europæisk cannabispolitik, forskning & cannabinoider | weeds.dk',
  description:
    'Uafhængige nyheder, regulatoriske analyser og baggrundsartikler om dansk og europæisk cannabispolitik, samfund, forskning og cannabinoider.',
  alternates: {
    canonical: canonicalUrl('/nyheder'),
  },
  openGraph: {
    title: 'Nyheder — Politik, forskning & cannabinoider | weeds.dk',
    description:
      'Saglig, uafhængig journalistik om dansk og europæisk cannabisregulering, samfund, videnskab og cannabinoidforskning.',
    url: canonicalUrl('/nyheder'),
    siteName: 'weeds.dk',
    locale: 'da_DK',
    type: 'website',
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'CollectionPage',
      '@id': `${canonicalUrl('/nyheder')}#collection`,
      name: 'Nyheder — weeds.dk',
      description:
        'Uafhængige nyheder og baggrundsanalyser om cannabispolitik, samfund, forskning og cannabinoider.',
      inLanguage: 'da-DK',
      url: canonicalUrl('/nyheder'),
      isPartOf: { '@id': `${SITE_URL}/#website` },
      publisher: { '@id': `${SITE_URL}/#organization` },
    },
    buildBreadcrumbSchema([
      { name: 'Hjem', path: '/' },
      { name: 'Nyheder', path: '/nyheder' },
    ]),
  ],
};

export default async function NyhederIndexPage() {
  const articles = await getPublishedArticles();

  const categoryMatches = NYHEDER_CATEGORIES.reduce(
    (acc, cat) => {
      acc[cat.slug] = filterArticlesByNyhederCategory(articles, cat.slug).map((a) => a.slug);
      return acc;
    },
    {} as Record<NyhederCategorySlug, string[]>
  );

  return (
    <div className="min-h-screen pb-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Header */}
      <header className="py-12 md:py-16 px-6 border-b border-[#E2E8F0] bg-[#FAF9F6]">
        <div className="max-w-6xl mx-auto">
          {/* Top Breadcrumbs */}
          <nav
            aria-label="Brødkrumme"
            className="flex items-center gap-2 text-xs text-[#718096] uppercase tracking-wider mb-6"
          >
            <Link href="/" className="hover:text-[#2D3748] transition-colors">
              Hjem
            </Link>
            <span>/</span>
            <span className="text-[#6B8E6B] font-medium">Nyheder</span>
          </nav>

          <div className="text-center">
            <p className="text-[#6B8E6B] text-xs tracking-[0.3em] uppercase mb-3 font-semibold">
              weeds.dk — Nyhedsredaktion
            </p>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-light text-[#2D3748] tracking-tight font-serif mb-4 leading-tight">
              Cannabis-videnskab, EU-lovgivning og samfundsudvikling
            </h1>
            <p className="text-[#718096] text-base md:text-lg max-w-2xl mx-auto font-light leading-relaxed">
              Saglig, uafhængig dansk journalistik om lovgivning, samfund og kultur, klinisk
              forskning og cannabinoid-videnskab.
            </p>

            {/* Crawlable Category Navigation Links (matching Navigation dropdown order) */}
            <nav
              aria-label="Nyhedskategorier"
              className="mt-8 flex flex-wrap justify-center gap-2.5"
            >
              <Link
                href="/nyheder"
                aria-current="page"
                className="px-4 py-2 rounded-full bg-[#2D3748] text-white text-xs shadow-sm transition font-medium"
              >
                Alle nyheder
              </Link>
              {NYHEDER_CATEGORIES.map((cat) => (
                <Link
                  key={cat.slug}
                  href={`/nyheder/kategori/${cat.slug}`}
                  className="px-4 py-2 rounded-full bg-white border border-[#E2E8F0] text-xs text-[#2D3748] hover:border-[#2D3748] shadow-sm transition font-medium"
                >
                  {cat.label}
                </Link>
              ))}
              <Link
                href="/historie/kriminalisering-1930-1961"
                className="px-4 py-2 rounded-full bg-white border border-[#E2E8F0] text-xs text-[#2D3748] hover:border-[#2D3748] shadow-sm transition font-medium"
              >
                Historisk dossier
              </Link>
            </nav>
          </div>
        </div>
      </header>

      {/* Main Nyheder Desk (single <main> comes from (media)/layout.tsx per SR-01) */}
      <div className="max-w-6xl mx-auto px-6 py-12">
        <JournalDesk
          initialArticles={articles}
          categories={NYHEDER_CATEGORIES}
          categoryMatches={categoryMatches}
        />
      </div>
    </div>
  );
}

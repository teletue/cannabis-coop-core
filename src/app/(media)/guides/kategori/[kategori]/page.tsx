import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import {
  GUIDES_CATEGORIES,
  getGuideCategoryBySlug,
  getGuidesByCategory,
} from '@/lib/editorialCategories';
import { buildBreadcrumbSchema, canonicalUrl, SITE_URL } from '@/lib/seo';

export const dynamic = 'force-dynamic';

interface GuidesCategoryPageProps {
  params: Promise<{ kategori: string }>;
}

export async function generateMetadata({
  params,
}: GuidesCategoryPageProps): Promise<Metadata> {
  const { kategori } = await params;
  const cat = getGuideCategoryBySlug(kategori);

  if (!cat) {
    return {
      title: 'Guidekategori ikke fundet — weeds.dk',
      robots: { index: false, follow: false },
    };
  }

  return {
    title: cat.seoTitle,
    description: cat.metaDescription,
    alternates: {
      canonical: canonicalUrl(`/guides/kategori/${cat.slug}`),
    },
    openGraph: {
      title: `${cat.label} — Guides | weeds.dk`,
      description: cat.metaDescription,
      url: canonicalUrl(`/guides/kategori/${cat.slug}`),
      siteName: 'weeds.dk',
      locale: 'da_DK',
      type: 'website',
    },
  };
}

export default async function GuidesCategoryPage({ params }: GuidesCategoryPageProps) {
  const { kategori } = await params;
  const cat = getGuideCategoryBySlug(kategori);

  if (!cat) {
    notFound();
  }

  const guides = await getGuidesByCategory(cat.slug);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': `${canonicalUrl(`/guides/kategori/${cat.slug}`)}#collection`,
        name: `${cat.label} — Guides | weeds.dk`,
        description: cat.metaDescription,
        inLanguage: 'da-DK',
        url: canonicalUrl(`/guides/kategori/${cat.slug}`),
        isPartOf: { '@id': `${SITE_URL}/#website` },
        publisher: { '@id': `${SITE_URL}/#organization` },
      },
      buildBreadcrumbSchema([
        { name: 'Hjem', path: '/' },
        { name: 'Guides', path: '/guides' },
        { name: cat.label, path: `/guides/kategori/${cat.slug}` },
      ]),
    ],
  };

  return (
    <div className="min-h-screen pb-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Editorial Header */}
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
            <Link href="/guides" className="hover:text-[#2D3748] transition-colors">
              Guides
            </Link>
            <span>/</span>
            <span className="text-[#6B8E6B] font-medium">{cat.label}</span>
          </nav>

          <p className="text-[#6B8E6B] text-xs tracking-[0.3em] uppercase mb-3 font-semibold">
            weeds.dk — Guidekategori
          </p>
          <h1 className="text-4xl md:text-5xl font-light text-[#2D3748] tracking-tight font-serif mb-4 leading-tight">
            {cat.label}
          </h1>
          <p className="text-[#718096] text-base md:text-lg max-w-2xl font-light leading-relaxed">
            {cat.description}
          </p>

          {/* Descriptive Category Navigation Links */}
          <nav aria-label="Guidekategorier" className="mt-8 flex flex-wrap gap-2">
            <Link
              href="/guides"
              className="px-4 py-2 rounded-full bg-white border border-[#E2E8F0] text-xs text-[#718096] hover:text-[#2D3748] hover:border-[#CBD5E0] transition font-medium"
            >
              Alle guides
            </Link>
            {GUIDES_CATEGORIES.map((item) => {
              const isActive = item.slug === cat.slug;
              return (
                <Link
                  key={item.slug}
                  href={`/guides/kategori/${item.slug}`}
                  aria-current={isActive ? 'page' : undefined}
                  className={`px-4 py-2 rounded-full text-xs transition font-medium ${
                    isActive
                      ? 'bg-[#2D3748] text-white shadow-sm'
                      : 'bg-white border border-[#E2E8F0] text-[#718096] hover:text-[#2D3748] hover:border-[#CBD5E0]'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>
      </header>

      {/* Main Guides Content (single <main> comes from (media)/layout.tsx per SR-01) */}
      <div className="max-w-6xl mx-auto px-6 py-12 space-y-12">
        {/* Featured Core Pillar for this Category */}
        <article className="group bg-white rounded-2xl border border-[#E2E8F0] p-6 md:p-8 hover:shadow-md transition flex flex-col justify-between relative">
          <div>
            <span className="text-[10px] uppercase tracking-widest text-[#6B8E6B] font-semibold bg-[#E8EFE8] px-2.5 py-0.5 rounded-full inline-block mb-3">
              {cat.pillarBadge}
            </span>
            <h2 className="text-2xl md:text-3xl font-light text-[#2D3748] font-serif mb-3 group-hover:text-[#6B8E6B] transition-colors">
              <Link href={cat.pillarHref} className="after:absolute after:inset-0">
                {cat.pillarTitle}
              </Link>
            </h2>
            <p className="text-sm text-[#718096] max-w-2xl leading-relaxed">
              {cat.pillarSummary}
            </p>
          </div>
          <div className="mt-6 pt-4 border-t border-[#E2E8F0] text-xs font-medium text-[#2D3748] group-hover:text-[#6B8E6B] flex items-center justify-between">
            <span>{cat.pillarCta}</span>
            <span aria-hidden="true">→</span>
          </div>
        </article>

        {/* Tagged Guide Articles */}
        <section>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-medium text-[#2D3748] font-serif">
              Artikler og vejledninger ({guides.length})
            </h2>
            <Link
              href="/guides"
              className="text-xs text-[#6B8E6B] hover:text-[#2D3748] font-medium transition-colors"
            >
              Tilbage til alle guides →
            </Link>
          </div>

          {guides.length === 0 ? (
            <div className="text-center py-14 bg-white rounded-2xl border border-[#E2E8F0] p-8">
              <p className="text-[#718096] text-base mb-3">
                Yderligere guides under {cat.shortLabel} er på vej.
              </p>
              <Link
                href={cat.pillarHref}
                className="inline-block text-xs font-medium text-[#2D3748] underline hover:text-[#6B8E6B]"
              >
                Læs hovedguiden for {cat.shortLabel.toLowerCase()}
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {guides.map((guide, index) => (
                <article
                  key={guide.slug}
                  className="group bg-white rounded-xl border border-[#E2E8F0] overflow-hidden hover:shadow-md transition-shadow flex flex-col justify-between relative"
                >
                  <div>
                    <div className="aspect-video bg-[#F7F5F0] overflow-hidden relative">
                      {guide.hero_image_url ? (
                        <img
                          src={guide.hero_image_url}
                          alt={guide.title}
                          width={640}
                          height={360}
                          loading={index === 0 ? 'eager' : 'lazy'}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-xs tracking-[0.3em] text-[#9CAF88] uppercase">
                          {cat.shortLabel}
                        </div>
                      )}
                    </div>

                    <div className="p-5">
                      <h3 className="text-base font-medium text-[#2D3748] mb-2 leading-snug group-hover:text-[#6B8E6B] transition-colors">
                        <Link
                          href={`/nyheder/${guide.slug}`}
                          className="after:absolute after:inset-0"
                        >
                          {guide.title}
                        </Link>
                      </h3>
                      {guide.excerpt && (
                        <p className="text-xs text-[#718096] line-clamp-2 leading-relaxed">
                          {guide.excerpt}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="px-5 py-3 bg-[#FAF9F6] border-t border-[#E2E8F0] flex items-center justify-between text-xs text-[#718096]">
                    <span className="truncate max-w-[160px]">
                      {guide.author || 'weeds.dk'}
                    </span>
                    <span className="font-medium text-[#2D3748]" aria-hidden="true">
                      Læs guide →
                    </span>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}

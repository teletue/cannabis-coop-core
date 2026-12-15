import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import {
  NYHEDER_CATEGORIES,
  filterArticlesByNyhederCategory,
  getNyhederCategoryBySlug,
  getPublishedArticles,
} from '@/lib/editorialCategories';
import { buildBreadcrumbSchema, canonicalUrl, SITE_URL } from '@/lib/seo';

export const dynamic = 'force-dynamic';

interface NyhederCategoryPageProps {
  params: Promise<{ kategori: string }>;
}

export async function generateMetadata({
  params,
}: NyhederCategoryPageProps): Promise<Metadata> {
  const { kategori } = await params;
  const cat = getNyhederCategoryBySlug(kategori);

  if (!cat) {
    return {
      title: 'Kategori ikke fundet — weeds.dk',
      robots: { index: false, follow: false },
    };
  }

  return {
    title: cat.seoTitle,
    description: cat.metaDescription,
    alternates: {
      canonical: canonicalUrl(`/nyheder/kategori/${cat.slug}`),
    },
    openGraph: {
      title: `${cat.label} — Nyheder | weeds.dk`,
      description: cat.metaDescription,
      url: canonicalUrl(`/nyheder/kategori/${cat.slug}`),
      siteName: 'weeds.dk',
      locale: 'da_DK',
      type: 'website',
    },
  };
}

export default async function NyhederCategoryPage({ params }: NyhederCategoryPageProps) {
  const { kategori } = await params;
  const cat = getNyhederCategoryBySlug(kategori);

  if (!cat) {
    notFound();
  }

  const allArticles = await getPublishedArticles();
  const articles = filterArticlesByNyhederCategory(allArticles, cat.slug);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': `${canonicalUrl(`/nyheder/kategori/${cat.slug}`)}#collection`,
        name: `${cat.label} — Nyheder | weeds.dk`,
        description: cat.metaDescription,
        inLanguage: 'da-DK',
        url: canonicalUrl(`/nyheder/kategori/${cat.slug}`),
        isPartOf: { '@id': `${SITE_URL}/#website` },
        publisher: { '@id': `${SITE_URL}/#organization` },
      },
      buildBreadcrumbSchema([
        { name: 'Hjem', path: '/' },
        { name: 'Nyheder', path: '/nyheder' },
        { name: cat.label, path: `/nyheder/kategori/${cat.slug}` },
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
            <Link href="/nyheder" className="hover:text-[#2D3748] transition-colors">
              Nyheder
            </Link>
            <span>/</span>
            <span className="text-[#6B8E6B] font-medium">{cat.label}</span>
          </nav>

          <p className="text-[#6B8E6B] text-xs tracking-[0.3em] uppercase mb-3 font-semibold">
            weeds.dk — Nyhedskategori
          </p>
          <h1 className="text-4xl md:text-5xl font-light text-[#2D3748] tracking-tight font-serif mb-4 leading-tight">
            {cat.label}
          </h1>
          <p className="text-[#718096] text-base md:text-lg max-w-2xl font-light leading-relaxed">
            {cat.description}
          </p>

          {/* Descriptive Category Navigation Links */}
          <nav
            aria-label="Nyhedskategorier"
            className="mt-8 flex flex-wrap gap-2"
          >
            <Link
              href="/nyheder"
              className="px-4 py-2 rounded-full bg-white border border-[#E2E8F0] text-xs text-[#718096] hover:text-[#2D3748] hover:border-[#CBD5E0] transition font-medium"
            >
              Alle nyheder
            </Link>
            {NYHEDER_CATEGORIES.map((item) => {
              const isActive = item.slug === cat.slug;
              return (
                <Link
                  key={item.slug}
                  href={`/nyheder/kategori/${item.slug}`}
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
            <Link
              href="/historie/kriminalisering-1930-1961"
              className="px-4 py-2 rounded-full bg-white border border-[#E2E8F0] text-xs text-[#718096] hover:text-[#2D3748] hover:border-[#CBD5E0] transition font-medium"
            >
              Historisk dossier
            </Link>
          </nav>
        </div>
      </header>

      {/* Articles Grid (single <main> comes from (media)/layout.tsx per SR-01) */}
      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-medium text-[#2D3748] font-serif">
            Artikler i {cat.label} ({articles.length})
          </h2>
          <Link
            href="/nyheder"
            className="text-xs text-[#6B8E6B] hover:text-[#2D3748] font-medium transition-colors"
          >
            Se alle nyheder →
          </Link>
        </div>

        {articles.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-2xl border border-[#E2E8F0] p-8">
            <p className="text-[#718096] text-base mb-3">
              Der er endnu ingen publicerede artikler i kategorien {cat.label}.
            </p>
            <Link
              href="/nyheder"
              className="inline-block text-xs font-medium text-[#2D3748] underline hover:text-[#6B8E6B]"
            >
              Gå til alle nyheder
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {articles.map((article, index) => (
              <article
                key={article.slug}
                className="group bg-white rounded-xl border border-[#E2E8F0] overflow-hidden hover:shadow-md transition-shadow flex flex-col justify-between relative"
              >
                <div>
                  <div className="aspect-video bg-[#F7F5F0] overflow-hidden relative">
                    {article.hero_image_url ? (
                      <img
                        src={article.hero_image_url}
                        alt={article.title}
                        width={640}
                        height={360}
                        loading={index === 0 ? 'eager' : 'lazy'}
                        fetchPriority={index === 0 ? 'high' : undefined}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-xs tracking-widest text-[#9CAF88] uppercase">
                        weeds.dk
                      </div>
                    )}
                    {article.category && (
                      <div className="absolute top-3 left-3">
                        <span className="text-[10px] uppercase font-semibold px-2 py-0.5 rounded bg-white/90 backdrop-blur text-[#2D3748] shadow-sm">
                          {article.category}
                        </span>
                      </div>
                    )}
                  </div>

                  <div className="p-5">
                    <div className="flex items-center gap-2 mb-2 flex-wrap">
                      {(article.tags || []).slice(0, 2).map((tag) => (
                        <span
                          key={tag}
                          className="text-[10px] text-[#718096] bg-[#FAF9F6] px-2 py-0.5 rounded border border-[#E2E8F0]"
                        >
                          #{tag.replace(/^#/, '')}
                        </span>
                      ))}
                      <span className="text-[11px] text-[#A0AEC0] ml-auto">
                        {article.reading_time_minutes || 5} min
                      </span>
                    </div>

                    <h3 className="text-base font-medium text-[#2D3748] mb-2 leading-snug group-hover:text-[#6B8E6B] transition-colors">
                      <Link
                        href={`/nyheder/${article.slug}`}
                        className="after:absolute after:inset-0"
                      >
                        {article.title}
                      </Link>
                    </h3>

                    {article.excerpt && (
                      <p className="text-xs text-[#718096] line-clamp-2 leading-relaxed">
                        {article.excerpt}
                      </p>
                    )}
                  </div>
                </div>

                <div className="px-5 py-3 bg-[#FAF9F6] border-t border-[#E2E8F0] flex items-center justify-between text-xs text-[#718096]">
                  <span className="truncate max-w-[160px]">
                    {article.author || 'weeds.dk desk'}
                  </span>
                  <span className="font-medium text-[#2D3748]" aria-hidden="true">
                    Læs artikel →
                  </span>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

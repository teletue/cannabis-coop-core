import type { Metadata } from 'next';
import Link from 'next/link';
import { GUIDES_CATEGORIES, getGuidesByCategory } from '@/lib/editorialCategories';
import { buildBreadcrumbSchema, canonicalUrl, SITE_URL } from '@/lib/seo';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Guides til brug, dosering og indtagelse af hamp — weeds.dk',
  description:
    'Praktiske guides til brug og indtagelse af lovlige hampeprodukter: opbevaring, dosering, decarboxylering, vaporizer, røgfri alternativer og mere.',
  alternates: {
    canonical: canonicalUrl('/guides'),
  },
  openGraph: {
    title: 'Guides til brug og indtagelse af hamp — weeds.dk',
    description:
      'Rolige, faktabaserede guides til lovlige hampeprodukter, dosering, opbevaring og indtagelsesformer.',
    url: canonicalUrl('/guides'),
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
      '@id': `${canonicalUrl('/guides')}#collection`,
      name: 'Guides — weeds.dk',
      description:
        'Praktiske, faktabaserede guides til brug, dosering, opbevaring og indtagelse af lovlige hampeprodukter.',
      inLanguage: 'da-DK',
      url: canonicalUrl('/guides'),
      isPartOf: { '@id': `${SITE_URL}/#website` },
      publisher: { '@id': `${SITE_URL}/#organization` },
    },
    buildBreadcrumbSchema([
      { name: 'Hjem', path: '/' },
      { name: 'Guides', path: '/guides' },
    ]),
  ],
};

export default async function GuidesPage() {
  const sections = await Promise.all(
    GUIDES_CATEGORIES.map(async (cat) => ({
      ...cat,
      guides: await getGuidesByCategory(cat.slug),
    }))
  );

  return (
    <div className="min-h-screen pb-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Header */}
      <header className="py-12 md:py-16 px-6 border-b border-[#E2E8F0]">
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
            <span className="text-[#6B8E6B] font-medium">Guides</span>
          </nav>

          <div className="text-center">
            <p className="text-[#718096] text-xs tracking-[0.3em] uppercase mb-4">
              weeds.dk — Guides
            </p>
            <h1 className="text-4xl md:text-5xl font-light text-[#2D3748] mb-4 tracking-tight">
              Viden før brug
            </h1>
            <p className="text-[#718096] text-lg max-w-2xl mx-auto font-light leading-relaxed">
              Rolige, faktabaserede guides til lovlige hampeprodukter. Uden anprisninger, uden
              genveje.
            </p>

            {/* Descriptive Category & Pillar Links */}
            <nav
              aria-label="Guidekategorier"
              className="mt-8 flex flex-wrap justify-center gap-3 text-xs"
            >
              {GUIDES_CATEGORIES.map((cat) => (
                <Link
                  key={cat.slug}
                  href={`/guides/kategori/${cat.slug}`}
                  className="px-4 py-2 rounded-full bg-white border border-[#E2E8F0] text-[#2D3748] hover:border-[#2D3748] shadow-sm transition font-medium"
                >
                  {cat.label}
                </Link>
              ))}
            </nav>

            <nav
              aria-label="Hovedguides"
              className="mt-4 flex flex-wrap justify-center gap-6 text-sm"
            >
              <Link
                href="/guides/brug"
                className="text-[#6B8E6B] font-medium hover:text-[#2D3748] transition-colors"
              >
                Dosering og sikkerhed (/guides/brug) →
              </Link>
              <Link
                href="/guides/indtag"
                className="text-[#6B8E6B] font-medium hover:text-[#2D3748] transition-colors"
              >
                Indtagelsesformer og biotilgængelighed (/guides/indtag) →
              </Link>
            </nav>
          </div>
        </div>
      </header>

      {/* Featured Core Pillars Banner */}
      <section className="max-w-6xl mx-auto px-6 pt-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {GUIDES_CATEGORIES.map((cat) => (
            <article
              key={cat.slug}
              className="group bg-white rounded-2xl border border-[#E2E8F0] p-6 hover:shadow-md transition flex flex-col justify-between relative"
            >
              <div>
                <span className="text-[10px] uppercase tracking-widest text-[#6B8E6B] font-semibold bg-[#E8EFE8] px-2.5 py-0.5 rounded-full inline-block mb-3">
                  {cat.pillarBadge}
                </span>
                <h2 className="text-2xl font-light text-[#2D3748] font-serif mb-2 group-hover:text-[#6B8E6B] transition-colors">
                  <Link href={cat.pillarHref} className="after:absolute after:inset-0">
                    {cat.pillarTitle}
                  </Link>
                </h2>
                <p className="text-xs text-[#718096] leading-relaxed">{cat.pillarSummary}</p>
              </div>
              <div className="mt-6 pt-4 border-t border-[#E2E8F0] text-xs font-medium text-[#2D3748] group-hover:text-[#6B8E6B] flex items-center justify-between">
                <span>{cat.pillarCta}</span>
                <span aria-hidden="true">→</span>
              </div>
            </article>
          ))}
        </div>
      </section>

      {sections.map((section) => (
        <section
          key={section.tag}
          id={section.tag}
          className="max-w-6xl mx-auto px-6 py-12 border-b border-[#E2E8F0] last:border-b-0 scroll-mt-20"
        >
          <div className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <h2 className="text-3xl font-light text-[#2D3748] tracking-tight mb-2">
                {section.shortLabel}
              </h2>
              <p className="text-[#718096]">{section.description}</p>
            </div>
            <Link
              href={`/guides/kategori/${section.slug}`}
              className="text-xs font-medium text-[#6B8E6B] hover:text-[#2D3748] shrink-0 transition-colors"
            >
              Se kategorien {section.label} →
            </Link>
          </div>

          {section.guides.length === 0 ? (
            <p className="text-[#718096] py-8">Guides på vej.</p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {section.guides.map((guide) => (
                <article
                  key={guide.slug}
                  className="group bg-white rounded-lg border border-[#E2E8F0] overflow-hidden hover:shadow-md transition-shadow relative flex flex-col justify-between"
                >
                  <div>
                    <div className="aspect-video bg-[#F7F5F0] overflow-hidden">
                      {guide.hero_image_url ? (
                        <img
                          src={guide.hero_image_url}
                          alt={guide.title}
                          width={640}
                          height={360}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          loading="lazy"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center">
                          <span className="text-xs tracking-[0.3em] uppercase text-[#9CAF88]">
                            {section.shortLabel}
                          </span>
                        </div>
                      )}
                    </div>
                    <div className="p-5">
                      <h3 className="text-lg font-medium text-[#2D3748] group-hover:text-[#6B8E6B] transition-colors">
                        <Link
                          href={`/nyheder/${guide.slug}`}
                          className="after:absolute after:inset-0"
                        >
                          {guide.title}
                        </Link>
                      </h3>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      ))}
    </div>
  );
}

import type { Metadata } from 'next';
import Link from 'next/link';
import MethodComparisonMatrix from '@/components/guides/MethodComparisonMatrix';
import BioavailabilityExplainer from '@/components/guides/BioavailabilityExplainer';
import { buildBreadcrumbSchema, canonicalUrl, SITE_URL } from '@/lib/seo';

export const metadata: Metadata = {
  title: 'Hvordan optages CBD og cannabinoider bedst? Indtagelse & biotilgængelighed | weeds.dk',
  description:
    'Sammenligning af sublingual, oral, topikal og vaporiseret indtagelse af hamp: optagelseshastighed, leverens førstepassage, decarboxylering og bærerolier.',
  alternates: {
    canonical: canonicalUrl('/guides/indtag'),
  },
  openGraph: {
    title: 'Indtagelsesformer, farmakokinetik og biotilgængelighed — weeds.dk',
    description:
      'Hvordan adskiller sublinguale dråber, kapsler, salver og vaporisering sig i biotilgængelighed og virkningstid?',
    url: canonicalUrl('/guides/indtag'),
    siteName: 'weeds.dk',
    locale: 'da_DK',
    type: 'article',
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Article',
      '@id': `${SITE_URL}/guides/indtag#article`,
      headline: 'Hvordan optages CBD og cannabinoider bedst? Indtagelse og biotilgængelighed',
      description:
        'Farmakokinetisk sammenligning af sublinguale dråber, orale kapsler, topikale salver og vaporisering samt betydningen af MCT-olie og decarboxylering.',
      inLanguage: 'da-DK',
      url: canonicalUrl('/guides/indtag'),
      datePublished: '2026-11-26T12:00:00+01:00',
      dateModified: '2026-12-14T15:00:00+01:00',
      author: { '@type': 'Organization', name: 'weeds.dk', url: SITE_URL },
      publisher: { '@id': `${SITE_URL}/#organization` },
      isPartOf: { '@id': `${SITE_URL}/#website` },
    },
    buildBreadcrumbSchema([
      { name: 'Hjem', path: '/' },
      { name: 'Guides', path: '/guides' },
      { name: 'Indtagelsesformer', path: '/guides/indtag' },
    ]),
  ],
};

export default function GuidesIndtagPage() {
  return (
    <div className="min-h-screen pb-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Editorial Header */}
      <header className="py-16 md:py-20 px-6 border-b border-[#E2E8F0] bg-[#FAF9F6]">
        <div className="max-w-5xl mx-auto">
          {/* Breadcrumbs */}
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
            <span className="text-[#6B8E6B] font-medium">Indtagelsesformer</span>
          </nav>

          <span className="text-xs uppercase tracking-[0.25em] text-[#6B8E6B] font-semibold block mb-3">
            Molekylær farmakokinetik
          </span>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-light text-[#2D3748] tracking-tight font-serif mb-6 leading-tight">
            Hvordan optages CBD og cannabinoider bedst? Indtagelse og biotilgængelighed
          </h1>

          {/* 40-Word Direct Answer (GEO Phase 2.1) */}
          <p className="text-lg md:text-xl text-[#2D3748] max-w-3xl font-light leading-relaxed mb-6">
            Sublinguale dråber i MCT-olie optages typisk på 15–30 minutter med 15–35 %
            biotilgængelighed udenom leveren, mens orale kapsler har 6–15 % optagelse på 60–120
            minutter og vaporisering når 30–50 % på 1–3 minutter.
          </p>

          {/* Information Gain Fact Strip (GEO Phase 4.1) */}
          <div className="bg-white border border-[#E2E8F0] rounded-xl p-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs text-[#4A5568]">
            <div>
              <span className="block text-[10px] uppercase tracking-wider text-[#6B8E6B] font-semibold mb-1">
                Sublingualt (dråber)
              </span>
              <span className="font-medium text-[#2D3748]">15–30 min · 15–35 % optagelse</span>
            </div>
            <div>
              <span className="block text-[10px] uppercase tracking-wider text-[#6B8E6B] font-semibold mb-1">
                Oralt (kapsler / te)
              </span>
              <span className="font-medium text-[#2D3748]">60–120 min · 6–15 % (førstepassage)</span>
            </div>
            <div>
              <span className="block text-[10px] uppercase tracking-wider text-[#6B8E6B] font-semibold mb-1">
                Topikalt (salve / balm)
              </span>
              <span className="font-medium text-[#2D3748]">10–20 min · ≈ 0 % systemisk</span>
            </div>
            <div>
              <span className="block text-[10px] uppercase tracking-wider text-[#6B8E6B] font-semibold mb-1">
                Opdateret &amp; omfang
              </span>
              <span className="font-medium text-[#2D3748]">December 2026 · 4 metoder, 3 olier</span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content Sections (single <main> comes from (media)/layout.tsx per SR-01) */}
      <div className="max-w-5xl mx-auto px-6 py-12 space-y-12">
        {/* Method Comparison Matrix */}
        <section id="metoder">
          <MethodComparisonMatrix />
        </section>

        {/* Bioavailability Explainer */}
        <section id="biotilgaengelighed">
          <BioavailabilityExplainer />
        </section>
      </div>
    </div>
  );
}

import type { Metadata } from 'next';
import Link from 'next/link';
import TitrationLadder from '@/components/guides/TitrationLadder';
import DosingTable from '@/components/guides/DosingTable';
import SafetySection from '@/components/guides/SafetySection';
import { buildBreadcrumbSchema, canonicalUrl, SITE_URL } from '@/lib/seo';

export const metadata: Metadata = {
  title: 'Hvordan doseres CBD, CBG og hampeprodukter ansvarligt? | weeds.dk',
  description:
    'Objektiv guide til doseringsprotokollen "start lavt, gå langsomt", milligram-niveauer for CBD, CBG, CBN og THCA samt cytochrom P450-lægemiddelinteraktioner.',
  alternates: {
    canonical: canonicalUrl('/guides/brug'),
  },
  openGraph: {
    title: 'Hvordan doseres CBD og hampeprodukter ansvarligt? — weeds.dk',
    description:
      '4-trins titreringsstige, milligram-referencetabel og sikkerhed ved lægemiddelinteraktioner.',
    url: canonicalUrl('/guides/brug'),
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
      '@id': `${SITE_URL}/guides/brug#article`,
      headline: 'Hvordan doseres CBD, CBG og hampeprodukter ansvarligt?',
      description:
        'Evidensbaseret vejledning til gradvis titrering, milligram-intervaller for fytocannabinoider og cytochrom P450-enzymhensyn.',
      inLanguage: 'da-DK',
      url: canonicalUrl('/guides/brug'),
      datePublished: '2026-11-26T12:00:00+01:00',
      dateModified: '2026-12-14T15:00:00+01:00',
      author: { '@type': 'Organization', name: 'weeds.dk', url: SITE_URL },
      publisher: { '@id': `${SITE_URL}/#organization` },
      isPartOf: { '@id': `${SITE_URL}/#website` },
    },
    buildBreadcrumbSchema([
      { name: 'Hjem', path: '/' },
      { name: 'Guides', path: '/guides' },
      { name: 'Brug og sikkerhed', path: '/guides/brug' },
    ]),
  ],
};

export default function GuidesBrugPage() {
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
            <span className="text-[#6B8E6B] font-medium">Brug og sikkerhed</span>
          </nav>

          <span className="text-xs uppercase tracking-[0.25em] text-[#6B8E6B] font-semibold block mb-3">
            Klinisk præcision og harm reduction
          </span>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-light text-[#2D3748] tracking-tight font-serif mb-6 leading-tight">
            Hvordan doseres CBD, CBG og hampeprodukter ansvarligt?
          </h1>

          {/* 40-Word Direct Answer (GEO Phase 2.1) */}
          <p className="text-lg md:text-xl text-[#2D3748] max-w-3xl font-light leading-relaxed mb-6">
            Start med 5–10 mg aktiv cannabinoid dagligt (svarende til 1–2 dråber 10 % olie), og øg
            først med +5 mg hver tredje dag efter behov. Et typisk standardområde ligger på 20–40 mg
            dagligt, og medicinomsætning via CYP450 skal altid vurderes før opstart.
          </p>

          {/* Information Gain Fact Strip (GEO Phase 4.1) */}
          <div className="bg-white border border-[#E2E8F0] rounded-xl p-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs text-[#4A5568]">
            <div>
              <span className="block text-[10px] uppercase tracking-wider text-[#6B8E6B] font-semibold mb-1">
                Opstartsniveau
              </span>
              <span className="font-medium text-[#2D3748]">5–10 mg/dag i dag 1–3</span>
            </div>
            <div>
              <span className="block text-[10px] uppercase tracking-wider text-[#6B8E6B] font-semibold mb-1">
                Standardinterval (CBD)
              </span>
              <span className="font-medium text-[#2D3748]">20–40 mg dagligt (bifasisk kurve)</span>
            </div>
            <div>
              <span className="block text-[10px] uppercase tracking-wider text-[#6B8E6B] font-semibold mb-1">
                Enzymforbehold
              </span>
              <span className="font-medium text-[#2D3748]">CYP3A4 / CYP2C19 (2–3 t afstand)</span>
            </div>
            <div>
              <span className="block text-[10px] uppercase tracking-wider text-[#6B8E6B] font-semibold mb-1">
                Gennemgået &amp; opdateret
              </span>
              <span className="font-medium text-[#2D3748]">December 2026 · 4 cannabinoider</span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content Sections (single <main> comes from (media)/layout.tsx per SR-01) */}
      <div className="max-w-5xl mx-auto px-6 py-12 space-y-12">
        {/* Section 1: Titration Ladder */}
        <section id="titrering">
          <TitrationLadder />
        </section>

        {/* Section 2: Dosing Reference Table */}
        <section id="doseringstabel">
          <DosingTable />
        </section>

        {/* Section 3: Safety, CYP450 & Interactions */}
        <section id="sikkerhed">
          <SafetySection />
        </section>

        {/* Cooperative Transparency Bridge CTA (vogteren.md compliant) */}
        <section
          aria-label="Dokumenterede produkter og metode"
          className="bg-white border border-[#E2E8F0] rounded-2xl p-6 md:p-8 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-6"
        >
          <div className="max-w-xl">
            <span className="text-[10px] uppercase tracking-widest text-[#6B8E6B] font-semibold block mb-1">
              Batch-analyseret &amp; EU-compliant
            </span>
            <h2 className="text-xl md:text-2xl font-light text-[#2D3748] font-serif mb-2">
              Find laboratorietestede hampeprodukter med angivet mg/ml
            </h2>
            <p className="text-xs text-[#718096] leading-relaxed">
              Alle formuleringer i weeds.dk-shoppen er testet for cannabinoidprofil og overholder
              gældende danske og europæiske THC-grænser (≤ 0,3 %) uden ugodkendte anprisninger.
            </p>
          </div>
          <div className="shrink-0 flex flex-col sm:flex-row gap-3">
            <Link
              href="/shop"
              className="px-5 py-2.5 bg-[#2D3748] text-white text-xs font-medium rounded-lg hover:bg-[#4A5568] transition text-center"
            >
              Se EU-lovlige produkter i shoppen →
            </Link>
            <Link
              href="/guides/indtag"
              className="px-5 py-2.5 bg-[#FAF9F6] border border-[#E2E8F0] text-[#2D3748] text-xs font-medium rounded-lg hover:border-[#2D3748] transition text-center"
            >
              Sammenlign indtagelsesformer
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}

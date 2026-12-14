import type { Metadata } from 'next';
import Link from 'next/link';

export const dynamic = 'force-static';

export const metadata: Metadata = {
  title: 'Kriminaliseringen af cannabis (1930–1961) — historisk og juridisk dossier | weeds.dk',
  description:
    'Dokumentarisk og statutær analyse af forbudspolitikkens oprindelse: Fra det føderale bureaukrati under Harry Anslinger i USA til FN\'s Enkeltkonvention af 1961 og Danmarks ratificering.',
  alternates: {
    canonical: 'https://weeds.dk/historie/kriminalisering-1930-1961',
  },
  openGraph: {
    title: 'Kriminaliseringen af cannabis (1930–1961) — weeds.dk dossier',
    description:
      'Fra forbudstidens bureaukrati i USA til global traktatprohibition under FN. En statutær og institutionel gennemgang.',
    url: 'https://weeds.dk/historie/kriminalisering-1930-1961',
    siteName: 'weeds.dk',
    locale: 'da_DK',
    type: 'article',
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'ScholarlyArticle',
      '@id': 'https://weeds.dk/historie/kriminalisering-1930-1961#article',
      isPartOf: {
        '@type': 'WebSite',
        '@id': 'https://weeds.dk/#website',
        name: 'weeds.dk',
        url: 'https://weeds.dk',
      },
      headline:
        'Historisk og juridisk dossier: Kriminaliseringen af cannabis (1930–1961)',
      alternativeHeadline:
        'Fra det post-prohibitionelle føderale bureaukrati i USA til global traktatprohibition',
      inLanguage: 'da-DK',
      url: 'https://weeds.dk/historie/kriminalisering-1930-1961',
      datePublished: '2026-11-26T16:00:00+01:00',
      dateModified: '2026-11-26T16:00:00+01:00',
      author: {
        '@type': 'Organization',
        name: 'weeds.dk historisk og juridisk redaktion',
        url: 'https://weeds.dk/journal',
      },
      publisher: {
        '@type': 'Organization',
        name: 'weeds.dk',
        url: 'https://weeds.dk',
      },
      about: [
        { '@type': 'Thing', name: 'Cannabis sativa' },
        { '@type': 'Legislation', name: 'Marihuana Tax Act of 1937 (Pub. L. 75-238)' },
        { '@type': 'Legislation', name: 'Single Convention on Narcotic Drugs, 1961' },
        { '@type': 'Legislation', name: 'Lov nr. 169 af 24. maj 1955 om euforiserende stoffer' },
        { '@type': 'Person', name: 'Harry J. Anslinger' },
      ],
      isAccessibleForFree: true,
    },
    {
      '@type': 'BreadcrumbList',
      '@id': 'https://weeds.dk/historie/kriminalisering-1930-1961#breadcrumb',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Hjem',
          item: 'https://weeds.dk',
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Journal og historie',
          item: 'https://weeds.dk/journal',
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: 'Kriminaliseringen 1930–1961',
          item: 'https://weeds.dk/historie/kriminalisering-1930-1961',
        },
      ],
    },
  ],
};

const TOC_SECTIONS = [
  { id: 'section-00-overview', title: '00. Eksekutivt overblik' },
  { id: 'section-01-timeline', title: '01. Kronologisk tidslinje (13 milepæle)' },
  { id: 'section-02-fbn-pivot', title: '02. FBN\'s kursændring (1930–1934)' },
  { id: 'section-03-media-campaign', title: '03. »Gore Files« og pressekampagnen' },
  { id: 'section-04-tax-act-1937', title: '04. The Marihuana Tax Act of 1937' },
  { id: 'section-05-escalation', title: '05. LaGuardia-rapporten og straffeeskalering' },
  { id: 'section-06-un-1961', title: '06. FN\'s Enkeltkonvention af 1961' },
  { id: 'section-07-actors', title: '07. Institutionelle aktører og motiver' },
  { id: 'section-08-europe-denmark', title: '08. Retsvirkning i Danmark og Europa' },
  { id: 'section-09-citations', title: '09. Primære retskilder og arkivalier' },
];

export default function HistoricalDossierPage() {
  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#2D3748] pb-24">
      {/* Structured Data for GEO/SEO */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Breadcrumb Bar */}
      <div className="border-b border-[#E2E8F0] bg-white">
        <div className="max-w-7xl mx-auto px-6 py-3.5 flex items-center justify-between text-xs text-[#718096]">
          <nav className="flex items-center gap-2 uppercase tracking-wider">
            <Link href="/" className="hover:text-[#2D3748] transition">
              weeds.dk
            </Link>
            <span>/</span>
            <Link href="/journal" className="hover:text-[#2D3748] transition">
              Journal
            </Link>
            <span>/</span>
            <span className="text-[#6B8E6B] font-medium">Historisk dossier</span>
          </nav>
          <span className="hidden sm:inline-block font-mono text-[11px] text-[#A0AEC0]">
            Dossier-ID: cannabis-criminalization-1930-1961
          </span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Desktop Sticky Table of Contents (TOC) */}
          <aside className="hidden lg:block lg:col-span-3 sticky top-24 space-y-6">
            <div className="bg-white border border-[#E2E8F0] rounded-2xl p-5 shadow-sm">
              <span className="text-[10px] uppercase font-bold tracking-widest text-[#6B8E6B] block mb-2">
                Indholdsfortegnelse
              </span>
              <p className="text-xs font-serif font-light text-[#718096] mb-4 pb-3 border-b border-[#E2E8F0]">
                Navigér mellem dossierets 10 sektioner
              </p>
              <nav id="dossier-toc" className="space-y-1.5 text-xs">
                {TOC_SECTIONS.map((item) => (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    data-toc-target={item.id}
                    className="toc-link block py-1.5 px-2 rounded-lg text-[#718096] hover:text-[#2D3748] hover:bg-[#FAF9F6] transition-all leading-snug"
                  >
                    {item.title}
                  </a>
                ))}
              </nav>

              <div className="mt-6 pt-4 border-t border-[#E2E8F0] text-[11px] text-[#718096] space-y-2">
                <div className="flex items-center justify-between">
                  <span>Læsetid:</span>
                  <span className="font-medium text-[#2D3748]">ca. 18 minutter</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>Dokumenttype:</span>
                  <span className="font-medium text-[#2D3748]">Statutært dossier</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>Peer-reviewed kilder:</span>
                  <span className="font-medium text-[#2D3748]">9 retsakter</span>
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-[#FAF9F6] border border-[#E2E8F0] rounded-xl p-4 text-xs text-[#718096] space-y-3">
              <span className="block font-semibold text-[#2D3748] uppercase tracking-wider text-[10px]">
                Redaktionel standard
              </span>
              <p className="text-[11px] leading-relaxed">
                Teksten baserer sig udelukkende på primære lovtekster, kommissionsrapporter og
                historiske arkivalier.
              </p>
              <Link
                href="/journal"
                className="inline-block text-[#6B8E6B] hover:text-[#2D3748] font-medium"
              >
                ← Tilbage til videnskabsjournalen
              </Link>
            </div>
          </aside>

          {/* Main Long-Form Article Body */}
          <article className="lg:col-span-9 space-y-20 max-w-prose lg:max-w-none">
            {/* Mobile Collapsible TOC */}
            <div className="lg:hidden bg-white border border-[#E2E8F0] rounded-xl p-4 shadow-sm mb-6">
              <details className="group">
                <summary className="text-xs font-semibold uppercase tracking-wider text-[#2D3748] cursor-pointer flex items-center justify-between">
                  <span>Vis indholdsfortegnelse (10 sektioner)</span>
                  <span className="group-open:rotate-180 transition-transform">▼</span>
                </summary>
                <nav className="mt-3 pt-3 border-t border-[#E2E8F0] space-y-1.5 text-xs text-[#718096]">
                  {TOC_SECTIONS.map((item) => (
                    <a
                      key={item.id}
                      href={`#${item.id}`}
                      className="block py-1 hover:text-[#2D3748]"
                    >
                      {item.title}
                    </a>
                  ))}
                </nav>
              </details>
            </div>

            {/* SECTION 00: Overview & HeroBrief */}
            <section id="section-00-overview" className="scroll-mt-24 space-y-6">
              <div>
                <span className="text-xs uppercase tracking-[0.25em] text-[#6B8E6B] font-semibold block mb-3">
                  Statutær og institutionel analyse
                </span>
                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-light text-[#2D3748] tracking-tight font-serif leading-tight mb-4">
                  Kriminaliseringen af Cannabis (1930–1961)
                </h1>
                <p className="text-lg md:text-xl text-[#718096] font-serif font-light leading-relaxed">
                  Fra det post-prohibitionelle føderale bureaukrati i USA til global traktatprohibition
                  under FN.
                </p>
              </div>

              {/* Metadata Bar */}
              <div className="py-3 px-4 bg-white border border-[#E2E8F0] rounded-xl flex flex-wrap items-center justify-between gap-4 text-xs text-[#718096]">
                <div className="flex items-center gap-4 flex-wrap">
                  <span><strong>Periode:</strong> 1930 – 1961</span>
                  <span className="text-[#E2E8F0]">|</span>
                  <span><strong>Geografi:</strong> USA, FN &amp; Danmark</span>
                  <span className="text-[#E2E8F0]">|</span>
                  <span><strong>Emne:</strong> Retsvidenskab og narkotikapolitik</span>
                </div>
                <span className="bg-[#E8EFE8] text-[#2A3426] px-2.5 py-0.5 rounded-full font-medium">
                  Dokumentarisk tone
                </span>
              </div>

              {/* Executive Summary */}
              <div className="bg-white border-l-4 border-[#2D3748] p-6 sm:p-8 rounded-r-2xl border-y border-r border-[#E2E8F0] shadow-sm">
                <h2 className="text-xs uppercase tracking-widest font-semibold text-[#718096] mb-3">
                  Eksekutivt resumé
                </h2>
                <p className="text-base sm:text-lg text-[#2D3748] font-serif font-light leading-relaxed">
                  Mellem 1930 og 1961 gennemgik cannabis en transformation fra at være en perifert
                  reguleret botanisk råvare og et anerkendt farmakopé-ekstrakt til at blive et strengt
                  forbudt stof under både amerikansk føderal lovgivning og bindende internationale
                  traktater. Denne udvikling var hverken spontan eller drevet af en enkelt aktør; den
                  opstod gennem en sekvens af føderale skattestatutter, bureaukratisk ekspansion under
                  det amerikanske Finansministerium (Treasury Department), sensationspræget
                  massemediedækning og et vedvarende diplomatisk pres i efterkrigstidens FN.
                </p>
                <p className="text-sm text-[#4A5568] leading-relaxed mt-4 font-light">
                  Da FN&apos;s Enkeltkonvention om Narkotiske Midler (Single Convention on Narcotic Drugs)
                  trådte i kraft i december 1964, var en håndhævelsesmodel udformet i 1930&apos;ernes
                  Washington blevet kodificeret til en multilateral juridisk bundlinje, der fastlåste
                  retstilstanden i europæiske og nordiske jurisdiktioner — herunder Danmark.
                </p>
              </div>

              {/* Archival Photograph Container */}
              <figure className="bg-white border border-[#E2E8F0] rounded-2xl overflow-hidden shadow-sm">
                <div className="aspect-[16/9] bg-[#121312] relative overflow-hidden flex items-center justify-center">
                  <img
                    src="/images/articles/anslinger-senate-hearing.webp"
                    alt="Federal Bureau of Narcotics kommissær Harry J. Anslinger vidner foran Senatets Retsudvalg"
                    width={1200}
                    height={675}
                    className="w-full h-full object-cover opacity-90 hover:opacity-100 transition-opacity"
                    loading="eager"
                    fetchPriority="high"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent flex items-end p-6">
                    <span className="text-xs text-white/90 font-mono tracking-wide">
                      US National Archives / Records of the Drug Enforcement Administration (RG 170)
                    </span>
                  </div>
                </div>
                <figcaption className="p-4 sm:p-5 text-xs text-[#718096] bg-[#FAF9F6] border-t border-[#E2E8F0] leading-relaxed">
                  <strong>Arkivfoto:</strong> Federal Bureau of Narcotics (FBN) kommissær Harry J.
                  Anslinger vidner foran et underudvalg i det amerikanske Senats Retsudvalg flankeret af
                  bureauets sagsakter — et udtryk for den administrative autoritet og kongresmæssige
                  legitimitet, der gjorde ham i stand til at dominere amerikansk og international
                  narkotikapolitik fra 1930 og helt ind i 1960&apos;erne.
                </figcaption>
              </figure>
            </section>

            {/* SECTION 01: Chronological Timeline */}
            <section id="section-01-timeline" className="scroll-mt-24 space-y-6">
              <div className="border-b border-[#E2E8F0] pb-4">
                <span className="text-[11px] uppercase tracking-widest text-[#6B8E6B] font-semibold">
                  Historisk tidslinje
                </span>
                <h2 className="text-2xl sm:text-3xl font-light text-[#2D3748] tracking-tight font-serif mt-1">
                  13 retslige og institutionelle milepæle (1930–1964)
                </h2>
                <p className="text-sm text-[#718096] mt-1 font-light">
                  Fra oprettelsen af FBN til den danske ratificering af FN&apos;s Enkeltkonvention.
                </p>
              </div>

              {/* Interactive Filter Pills */}
              <div className="flex flex-wrap gap-2 text-xs">
                <button
                  type="button"
                  data-timeline-filter="all"
                  className="timeline-filter-btn px-3 py-1.5 rounded-full bg-[#2D3748] text-white font-medium shadow-sm transition"
                >
                  Alle (13)
                </button>
                <button
                  type="button"
                  data-timeline-filter="usa"
                  className="timeline-filter-btn px-3 py-1.5 rounded-full bg-white border border-[#E2E8F0] text-[#718096] hover:text-[#2D3748] transition"
                >
                  USA (8)
                </button>
                <button
                  type="button"
                  data-timeline-filter="un"
                  className="timeline-filter-btn px-3 py-1.5 rounded-full bg-white border border-[#E2E8F0] text-[#718096] hover:text-[#2D3748] transition"
                >
                  FN og globalt (3)
                </button>
                <button
                  type="button"
                  data-timeline-filter="denmark"
                  className="timeline-filter-btn px-3 py-1.5 rounded-full bg-white border border-[#E2E8F0] text-[#718096] hover:text-[#2D3748] transition"
                >
                  Danmark (2)
                </button>
              </div>

              {/* Semantic Timeline List */}
              <ol className="relative border-l-2 border-[#CBD5E0] ml-3 sm:ml-5 space-y-8 py-2">
                {/* 1 */}
                <li data-scope="usa" className="timeline-item ml-6 sm:ml-8 group">
                  <div className="absolute -left-[9px] mt-1.5 w-4 h-4 rounded-full bg-[#2D3748] border-4 border-white shadow-sm" />
                  <div className="bg-white border border-[#E2E8F0] rounded-xl p-5 shadow-sm group-hover:border-[#CBD5E0] transition">
                    <div className="flex items-center justify-between gap-2 mb-1.5 flex-wrap">
                      <span className="text-xs font-semibold uppercase tracking-wider text-[#6B8E6B]">
                        14. juni 1930
                      </span>
                      <span className="text-[10px] font-mono bg-[#FAF9F6] px-2 py-0.5 rounded border border-[#E2E8F0] text-[#718096]">
                        Pub. L. 71-357 (46 Stat. 585)
                      </span>
                    </div>
                    <h3 className="text-base font-semibold text-[#2D3748] mb-1">
                      Oprettelse af Federal Bureau of Narcotics (FBN)
                    </h3>
                    <p className="text-xs text-[#4A5568] leading-relaxed">
                      Kongressen vedtager Act of June 14, 1930, som opretter FBN som en selvstændig enhed
                      under det amerikanske Finansministerium (Treasury Department). Harry J. Anslinger
                      udpeges som bureauets første kommissær og bevarer posten uafbrudt indtil 1962.
                    </p>
                  </div>
                </li>

                {/* 2 */}
                <li data-scope="usa" className="timeline-item ml-6 sm:ml-8 group">
                  <div className="absolute -left-[9px] mt-1.5 w-4 h-4 rounded-full bg-[#2D3748] border-4 border-white shadow-sm" />
                  <div className="bg-white border border-[#E2E8F0] rounded-xl p-5 shadow-sm group-hover:border-[#CBD5E0] transition">
                    <div className="flex items-center justify-between gap-2 mb-1.5 flex-wrap">
                      <span className="text-xs font-semibold uppercase tracking-wider text-[#6B8E6B]">
                        Oktober 1932
                      </span>
                      <span className="text-[10px] font-mono bg-[#FAF9F6] px-2 py-0.5 rounded border border-[#E2E8F0] text-[#718096]">
                        Model-delstatslov
                      </span>
                    </div>
                    <h3 className="text-base font-semibold text-[#2D3748] mb-1">
                      Uniform State Narcotic Drug Act godkendes
                    </h3>
                    <p className="text-xs text-[#4A5568] leading-relaxed">
                      National Conference of Commissioners on Uniform State Laws godkender en modelstatut
                      udarbejdet med FBN-bistand. Som udtryk for Anslingers tidlige holdning om, at
                      cannabis hørte under delstaternes politimyndighed, optræder cannabis oprindeligt
                      kun som en valgfri bestemmelse.
                    </p>
                  </div>
                </li>

                {/* 3 */}
                <li data-scope="usa" className="timeline-item ml-6 sm:ml-8 group">
                  <div className="absolute -left-[9px] mt-1.5 w-4 h-4 rounded-full bg-[#2D3748] border-4 border-white shadow-sm" />
                  <div className="bg-white border border-[#E2E8F0] rounded-xl p-5 shadow-sm group-hover:border-[#CBD5E0] transition">
                    <div className="flex items-center justify-between gap-2 mb-1.5 flex-wrap">
                      <span className="text-xs font-semibold uppercase tracking-wider text-[#6B8E6B]">
                        5. december 1933
                      </span>
                      <span className="text-[10px] font-mono bg-[#FAF9F6] px-2 py-0.5 rounded border border-[#E2E8F0] text-[#718096]">
                        21st Amendment
                      </span>
                    </div>
                    <h3 className="text-base font-semibold text-[#2D3748] mb-1">
                      Ophævelse af det amerikanske alkoholforbud
                    </h3>
                    <p className="text-xs text-[#4A5568] leading-relaxed">
                      Ratificeringen af det 21. forfatningstillæg afslutter det føderale alkoholforbud.
                      Finansministeriets håndhævelsesapparat beskæres drastisk, hvilket intensiverer de
                      bureaukratiske incitamenter for at ekspandere narkotikaenhedens jurisdiktion.
                    </p>
                  </div>
                </li>

                {/* 4 */}
                <li data-scope="usa" className="timeline-item ml-6 sm:ml-8 group">
                  <div className="absolute -left-[9px] mt-1.5 w-4 h-4 rounded-full bg-[#2D3748] border-4 border-white shadow-sm" />
                  <div className="bg-white border border-[#E2E8F0] rounded-xl p-5 shadow-sm group-hover:border-[#CBD5E0] transition">
                    <div className="flex items-center justify-between gap-2 mb-1.5 flex-wrap">
                      <span className="text-xs font-semibold uppercase tracking-wider text-[#6B8E6B]">
                        1936
                      </span>
                      <span className="text-[10px] font-mono bg-[#FAF9F6] px-2 py-0.5 rounded border border-[#E2E8F0] text-[#718096]">
                        NBC-radiokampagnen
                      </span>
                    </div>
                    <h3 className="text-base font-semibold text-[#2D3748] mb-1">
                      FBN&apos;s offentlige kursskifte mod føderal kontrol
                    </h3>
                    <p className="text-xs text-[#4A5568] leading-relaxed">
                      Anslinger skifter markant holdning fra delstatsregulering til at kræve direkte føderal
                      indgriben. Han udsender advarsler via landsdækkende medier (f.eks. hans radiotale på
                      NBC den 24. februar 1936) og systematiserer bureauets såkaldte »Gore Files«.
                    </p>
                  </div>
                </li>

                {/* 5 */}
                <li data-scope="usa" className="timeline-item ml-6 sm:ml-8 group">
                  <div className="absolute -left-[9px] mt-1.5 w-4 h-4 rounded-full bg-[#2D3748] border-4 border-white shadow-sm" />
                  <div className="bg-white border border-[#E2E8F0] rounded-xl p-5 shadow-sm group-hover:border-[#CBD5E0] transition">
                    <div className="flex items-center justify-between gap-2 mb-1.5 flex-wrap">
                      <span className="text-xs font-semibold uppercase tracking-wider text-[#6B8E6B]">
                        27. april – 4. maj 1937
                      </span>
                      <span className="text-[10px] font-mono bg-[#FAF9F6] px-2 py-0.5 rounded border border-[#E2E8F0] text-[#718096]">
                        H.R. 6385 Hearings
                      </span>
                    </div>
                    <h3 className="text-base font-semibold text-[#2D3748] mb-1">
                      Kongreshøringer om Marihuana Tax Act
                    </h3>
                    <p className="text-xs text-[#4A5568] leading-relaxed">
                      House Ways and Means Committee gennemfører fem dages høringer. Den 4. maj vidner
                      Dr. William C. Woodward på vegne af American Medical Association (AMA) imod loven og
                      kritiserer det manglende videnskabelige grundlag og bureauets ensidige tillid til
                      avisartikler.
                    </p>
                  </div>
                </li>

                {/* 6 */}
                <li data-scope="usa" className="timeline-item ml-6 sm:ml-8 group">
                  <div className="absolute -left-[9px] mt-1.5 w-4 h-4 rounded-full bg-[#2D3748] border-4 border-white shadow-sm" />
                  <div className="bg-white border border-[#E2E8F0] rounded-xl p-5 shadow-sm group-hover:border-[#CBD5E0] transition">
                    <div className="flex items-center justify-between gap-2 mb-1.5 flex-wrap">
                      <span className="text-xs font-semibold uppercase tracking-wider text-[#6B8E6B]">
                        2. august 1937
                      </span>
                      <span className="text-[10px] font-mono bg-[#FAF9F6] px-2 py-0.5 rounded border border-[#E2E8F0] text-[#718096]">
                        Pub. L. 75-238 (50 Stat. 551)
                      </span>
                    </div>
                    <h3 className="text-base font-semibold text-[#2D3748] mb-1">
                      Vedtagelse af The Marihuana Tax Act of 1937
                    </h3>
                    <p className="text-xs text-[#4A5568] leading-relaxed">
                      Præsident Franklin D. Roosevelt underskriver H.R. 6906 som Pub. L. 75-238 med
                      ikrafttræden 1. oktober 1937. For at omgå det 10. forfatningstillæg udformes loven
                      ikke som et direkte forbud, men som en prohibitiv overdragelsesskat og
                      registreringspligt.
                    </p>
                  </div>
                </li>

                {/* 7 */}
                <li data-scope="usa" className="timeline-item ml-6 sm:ml-8 group">
                  <div className="absolute -left-[9px] mt-1.5 w-4 h-4 rounded-full bg-[#2D3748] border-4 border-white shadow-sm" />
                  <div className="bg-white border border-[#E2E8F0] rounded-xl p-5 shadow-sm group-hover:border-[#CBD5E0] transition">
                    <div className="flex items-center justify-between gap-2 mb-1.5 flex-wrap">
                      <span className="text-xs font-semibold uppercase tracking-wider text-[#6B8E6B]">
                        1944
                      </span>
                      <span className="text-[10px] font-mono bg-[#FAF9F6] px-2 py-0.5 rounded border border-[#E2E8F0] text-[#718096]">
                        NY Academy of Medicine
                      </span>
                    </div>
                    <h3 className="text-base font-semibold text-[#2D3748] mb-1">
                      Offentliggørelse af LaGuardia-rapporten
                    </h3>
                    <p className="text-xs text-[#4A5568] leading-relaxed">
                      Bestilt af New Yorks borgmester Fiorello LaGuardia konkluderer undersøgelsen{' '}
                      <em>The Marihuana Problem in the City of New York</em>, at cannabis ikke er fysisk
                      afhængighedsskabende, ikke fører til voldskriminalitet og ikke er udbredt blandt
                      skolebørn.
                    </p>
                  </div>
                </li>

                {/* 8 */}
                <li data-scope="un" className="timeline-item ml-6 sm:ml-8 group">
                  <div className="absolute -left-[9px] mt-1.5 w-4 h-4 rounded-full bg-[#2D3748] border-4 border-white shadow-sm" />
                  <div className="bg-white border border-[#E2E8F0] rounded-xl p-5 shadow-sm group-hover:border-[#CBD5E0] transition">
                    <div className="flex items-center justify-between gap-2 mb-1.5 flex-wrap">
                      <span className="text-xs font-semibold uppercase tracking-wider text-[#6B8E6B]">
                        Juni 1946
                      </span>
                      <span className="text-[10px] font-mono bg-[#FAF9F6] px-2 py-0.5 rounded border border-[#E2E8F0] text-[#718096]">
                        UN CND Representation
                      </span>
                    </div>
                    <h3 className="text-base font-semibold text-[#2D3748] mb-1">
                      Anslinger udnævnes til FN&apos;s Narkotikakommission (CND)
                    </h3>
                    <p className="text-xs text-[#4A5568] leading-relaxed">
                      Senatet godkender præsident Trumans nominering af Anslinger som USA&apos;s
                      repræsentant i FN&apos;s Commission on Narcotic Drugs — en diplomatisk post han
                      besidder helt frem til 1969, hvorved FBN opnår direkte global indflydelse.
                    </p>
                  </div>
                </li>

                {/* 9 */}
                <li data-scope="usa" className="timeline-item ml-6 sm:ml-8 group">
                  <div className="absolute -left-[9px] mt-1.5 w-4 h-4 rounded-full bg-[#2D3748] border-4 border-white shadow-sm" />
                  <div className="bg-white border border-[#E2E8F0] rounded-xl p-5 shadow-sm group-hover:border-[#CBD5E0] transition">
                    <div className="flex items-center justify-between gap-2 mb-1.5 flex-wrap">
                      <span className="text-xs font-semibold uppercase tracking-wider text-[#6B8E6B]">
                        2. november 1951
                      </span>
                      <span className="text-[10px] font-mono bg-[#FAF9F6] px-2 py-0.5 rounded border border-[#E2E8F0] text-[#718096]">
                        Pub. L. 82-255 (Boggs Act)
                      </span>
                    </div>
                    <h3 className="text-base font-semibold text-[#2D3748] mb-1">
                      Boggs Act indfører obligatoriske minimumsstraffe
                    </h3>
                    <p className="text-xs text-[#4A5568] leading-relaxed">
                      Pub. L. 82-255 sidestiller cannabis med opiater og kokain og indfører obligatoriske
                      fængselsstraffe (2–5 år for førstegangsbesiddelse uden mulighed for betinget dom).
                    </p>
                  </div>
                </li>

                {/* 10 */}
                <li data-scope="denmark" className="timeline-item ml-6 sm:ml-8 group">
                  <div className="absolute -left-[9px] mt-1.5 w-4 h-4 rounded-full bg-[#6B8E6B] border-4 border-white shadow-sm" />
                  <div className="bg-white border border-[#E2E8F0] rounded-xl p-5 shadow-sm group-hover:border-[#CBD5E0] transition">
                    <div className="flex items-center justify-between gap-2 mb-1.5 flex-wrap">
                      <span className="text-xs font-semibold uppercase tracking-wider text-[#6B8E6B]">
                        24. maj 1955
                      </span>
                      <span className="text-[10px] font-mono bg-[#FAF9F6] px-2 py-0.5 rounded border border-[#E2E8F0] text-[#718096]">
                        Lov nr. 169 (Danmark)
                      </span>
                    </div>
                    <h3 className="text-base font-semibold text-[#2D3748] mb-1">
                      Danmark vedtager lov om euforiserende stoffer
                    </h3>
                    <p className="text-xs text-[#4A5568] leading-relaxed">
                      Folketinget vedtager Lov nr. 169 af 24. maj 1955 om euforiserende stoffer.
                      Loven etablerer et centraliseret forbudssystem, der begrænser opførte euforiserende
                      stoffer strengt til medicinsk og videnskabelig anvendelse.
                    </p>
                  </div>
                </li>

                {/* 11 */}
                <li data-scope="usa" className="timeline-item ml-6 sm:ml-8 group">
                  <div className="absolute -left-[9px] mt-1.5 w-4 h-4 rounded-full bg-[#2D3748] border-4 border-white shadow-sm" />
                  <div className="bg-white border border-[#E2E8F0] rounded-xl p-5 shadow-sm group-hover:border-[#CBD5E0] transition">
                    <div className="flex items-center justify-between gap-2 mb-1.5 flex-wrap">
                      <span className="text-xs font-semibold uppercase tracking-wider text-[#6B8E6B]">
                        18. juli 1956
                      </span>
                      <span className="text-[10px] font-mono bg-[#FAF9F6] px-2 py-0.5 rounded border border-[#E2E8F0] text-[#718096]">
                        Pub. L. 84-728 (Narcotic Control Act)
                      </span>
                    </div>
                    <h3 className="text-base font-semibold text-[#2D3748] mb-1">
                      The Narcotic Control Act of 1956: Straffe op til 40 år
                    </h3>
                    <p className="text-xs text-[#4A5568] leading-relaxed">
                      Pub. L. 84-728 forhøjer strafferammerne for cannabis dramatisk: 10 til 40 års fængsel
                      og bøder op til $20.000 for gentagne overtrædelser med fuldstændig suspension af
                      prøveløsladelse og dommernes skøn.
                    </p>
                  </div>
                </li>

                {/* 12 */}
                <li data-scope="un" className="timeline-item ml-6 sm:ml-8 group">
                  <div className="absolute -left-[9px] mt-1.5 w-4 h-4 rounded-full bg-[#2D3748] border-4 border-white shadow-sm" />
                  <div className="bg-white border border-[#E2E8F0] rounded-xl p-5 shadow-sm group-hover:border-[#CBD5E0] transition">
                    <div className="flex items-center justify-between gap-2 mb-1.5 flex-wrap">
                      <span className="text-xs font-semibold uppercase tracking-wider text-[#6B8E6B]">
                        30. marts 1961
                      </span>
                      <span className="text-[10px] font-mono bg-[#FAF9F6] px-2 py-0.5 rounded border border-[#E2E8F0] text-[#718096]">
                        UNTS Reg. 7515
                      </span>
                    </div>
                    <h3 className="text-base font-semibold text-[#2D3748] mb-1">
                      Underskrivelse af FN&apos;s enkeltkonvention (Single Convention)
                    </h3>
                    <p className="text-xs text-[#4A5568] leading-relaxed">
                      Vedtaget på plenipotentiær-konferencen i New York konsoliderer traktaten tidligere
                      narkotikaaftaler og placerer cannabis i Schedule I og den strengeste Schedule IV
                      sammen med heroin, hvilket forpligter signatarstaterne til global kriminalisering.
                    </p>
                  </div>
                </li>

                {/* 13 */}
                <li data-scope="denmark" className="timeline-item ml-6 sm:ml-8 group">
                  <div className="absolute -left-[9px] mt-1.5 w-4 h-4 rounded-full bg-[#6B8E6B] border-4 border-white shadow-sm" />
                  <div className="bg-white border border-[#E2E8F0] rounded-xl p-5 shadow-sm group-hover:border-[#CBD5E0] transition">
                    <div className="flex items-center justify-between gap-2 mb-1.5 flex-wrap">
                      <span className="text-xs font-semibold uppercase tracking-wider text-[#6B8E6B]">
                        15. sep. – 13. dec. 1964
                      </span>
                      <span className="text-[10px] font-mono bg-[#FAF9F6] px-2 py-0.5 rounded border border-[#E2E8F0] text-[#718096]">
                        Bkg. nr. 73 af 1965
                      </span>
                    </div>
                    <h3 className="text-base font-semibold text-[#2D3748] mb-1">
                      Dansk ratificering og global ikrafttræden
                    </h3>
                    <p className="text-xs text-[#4A5568] leading-relaxed">
                      Efter kgl. resolution af 9. maj 1964 deponerer Danmark sit ratifikationsinstrument
                      hos FN den 15. september 1964. Enkeltkonventionen træder internationalt i kraft den
                      13. december 1964 og fastlåser dansk retspolitik under Lægemiddelstyrelsens lister.
                    </p>
                  </div>
                </li>
              </ol>
            </section>

            {/* SECTION 02: The FBN Pivot (1930–1934) */}
            <section id="section-02-fbn-pivot" className="scroll-mt-24 space-y-5">
              <div className="border-b border-[#E2E8F0] pb-3">
                <span className="text-[11px] uppercase tracking-widest text-[#6B8E6B] font-semibold">
                  Sektion 02 — Institutionel analyse
                </span>
                <h2 className="text-2xl sm:text-3xl font-light text-[#2D3748] tracking-tight font-serif mt-1">
                  Fra alkoholforbuddets ophør til bureaukratisk ekspansion (1930–1934)
                </h2>
              </div>

              <div className="space-y-4 text-sm sm:text-base text-[#4A5568] leading-relaxed font-light">
                <h3 className="text-lg font-medium text-[#2D3748] font-serif pt-2">
                  Den institutionelle fødsel af FBN
                </h3>
                <p>
                  Før 1930 blev den føderale narkotikahåndhævelse i USA administreret af Narcotics Division
                  under Finansministeriets Prohibition Unit. Enheden var præget af korruptionsskandaler,
                  lav professionalisme og bureaukratisk spredning i kølvandet på det 18. forfatningstillæg.
                  Gennem loven af 14. juni 1930 (<em>Act of June 14, 1930, ch. 488, 46 Stat. 585</em>)
                  udskilte Kongressen en uafhængig specialenhed: <strong>Federal Bureau of Narcotics (FBN)</strong>.
                </p>
                <p>
                  Finansminister Andrew W. Mellon udpegede sin slægtning Harry J. Anslinger — en tidligere
                  diplomatisk embedsmand og vicekommissær for forbudshåndhævelsen — til at lede det nye
                  bureau. Anslinger overtog ledelsen og holdt positionen som kommissær uafbrudt i over tre
                  årtier frem til 1962.
                </p>

                <h3 className="text-lg font-medium text-[#2D3748] font-serif pt-4">
                  Mandatproblemet og delstatslige forbud
                </h3>
                <p>
                  I populærhistoriske gengivelser hævdes det ofte, at Anslingers fokus på cannabis var en
                  umiddelbar overlevelsesmanøvre, der blev iværksat i det øjeblik alkoholforbuddet faldt med
                  det 21. forfatningstillæg i 1933. Kildekritisk arkivforskning (David Musto, H. Wayne Morgan)
                  afslører imidlertid et mere sammensat mønster:
                </p>

                <ul className="space-y-3 pl-4 border-l-2 border-[#E2E8F0] my-4 text-sm">
                  <li>
                    <strong className="text-[#2D3748]">Eksisterende regionale forbud:</strong> Mere end to
                    dusin amerikanske delstater — særligt i det sydvestlige og vestlige USA — havde allerede
                    vedtaget lokale cannabisforbud i 1910&apos;erne og 1920&apos;erne. Disse love var
                    overvejende drevet af regionale sociale spændinger i relation til mexicansk
                    arbejdskraftindvandring efter den mexicanske revolution, snarere end et føderalt direktiv.
                  </li>
                  <li>
                    <strong className="text-[#2D3748]">FBN&apos;s oprindelige tilbageholdenhed:</strong> I
                    bureauets første år (1930–1933) afviste Anslinger offentligt gentagne opfordringer til
                    at lade FBN overtage cannabis-håndhævelsen. Han argumenterede for, at bureauets budget
                    og mandskab ikke rakte til at patruljere et vidt udbredt landbrugsukrudt, og at
                    stoffet forfatningsretligt hørte under de enkelte delstaters politimyndighed.
                  </li>
                  <li>
                    <strong className="text-[#2D3748]">The Uniform State Narcotic Drug Act (1932):</strong>{' '}
                    For at harmonisere delstaternes lovgivning uden at overskride det føderale mandat,
                    støttede FBN udarbejdelsen af denne modelstatut. I 1932-udgaven var cannabis-forbuddet
                    indskrevet som en <em>valgfri klausul</em>. Først da guvernører og politiledere i
                    sydvestlige stater intensiverede presset på Washington — og da ophævelsen af
                    alkoholforbuddet skærpede den interne budgetkonkurrence i Finansministeriet — skiftede
                    Anslinger strategi og indledte arbejdet for føderal enekompetence.
                  </li>
                </ul>
              </div>
            </section>

            {/* SECTION 03: The Media Campaign & Gore Files (1934–1937) */}
            <section id="section-03-media-campaign" className="scroll-mt-24 space-y-5">
              <div className="border-b border-[#E2E8F0] pb-3">
                <span className="text-[11px] uppercase tracking-widest text-[#6B8E6B] font-semibold">
                  Sektion 03 — Massemedier og propaganda
                </span>
                <h2 className="text-2xl sm:text-3xl font-light text-[#2D3748] tracking-tight font-serif mt-1">
                  »Gore Files« og den offentlige kampagne (1934–1937)
                </h2>
              </div>

              <div className="space-y-4 text-sm sm:text-base text-[#4A5568] leading-relaxed font-light">
                <p>
                  I årene 1935–1936 iværksatte FBN en koordineret mediestrategi designet til at omdefinere
                  cannabis fra et lokalt ordensproblem til en akut trussel mod nationens sikkerhed og
                  ungdom. Anslingers kontor oprettede en intern sagsmappe — i bureauets korridorer kendt
                  som <strong>»Gore Files«</strong> — bestående af uverificerede avisudklip, anekdotiske
                  politirapporter og makabre beretninger om drab, voldelige overfald og akut psykose, som
                  blev tilskrevet marihuanarus.
                </p>
                <p>
                  Bureauet distribuerede disse historier via landsdækkende radiotaler, foredrag i
                  borgerforeninger og artikler i populærmagasiner. Kulminationen kom i juli 1937, hvor
                  Anslinger var medforfatter på artiklen <em>»Marihuana: Assassin of Youth«</em> i det
                  millionoplagte <em>The American Magazine</em>. Her blev Victor Licata-drabene fra Tampa,
                  Florida (1933) fremhævet som det ultimative bevis på, at planten fremkaldte uafvendeligt
                  morderisk vanvid — til trods for, at psykiatriske arkiver dokumenterede svære
                  arvelige sindslidelser i familien, som var uafhængige af rusmidler.
                </p>

                {/* Historiographical Callout Note */}
                <aside className="bg-white border-l-4 border-[#6B8E6B] p-6 rounded-r-xl border-y border-r border-[#E2E8F0] shadow-sm my-6">
                  <span className="text-xs uppercase font-bold tracking-wider text-[#6B8E6B] block mb-1.5">
                    Historiografisk vurdering: Konspirationsteori vs. arkivfakta
                  </span>
                  <p className="text-xs sm:text-sm text-[#4A5568] leading-relaxed font-light">
                    I modkulturel litteratur fra 1970&apos;erne og frem (f.eks. Jack Herers <em>The Emperor
                    Wears No Clothes</em>) anføres det hyppigt, at forbuddet i 1937 var resultatet af en
                    hemmelig sammensværgelse mellem avismagnaten William Randolph Hearst (for at beskytte
                    træmasse-skove til avispapir), industrigiganten DuPont (for at beskytte syntetisk
                    nylon-patenter mod hampefibre) og Harry Anslinger.
                  </p>
                  <p className="text-xs sm:text-sm text-[#4A5568] leading-relaxed font-light mt-2.5">
                    Moderne kildekritisk historieforskning (herunder professor David Musto, John C.
                    McWilliams og H. Wayne Morgan) har imidlertid gennemgået FBN&apos;s, Kongressens og
                    DuPonts samlede arkiver uden at finde ét eneste dokumentarisk bevis på en sådan
                    industriel sammensværgelse. Arkivalierne viser i stedet, at lovgivningen blev drevet af
                    <strong> klassisk bureaukratisk imperiebygning</strong>, ægte ideologisk
                    afholdsretorik, institutionaliseret fremmedhad mod minoriteter og massivt politisk pres
                    fra de sydvestlige delstaters anklagemyndigheder.
                  </p>
                </aside>
              </div>
            </section>

            {/* SECTION 04: The Marihuana Tax Act of 1937 */}
            <section id="section-04-tax-act-1937" className="scroll-mt-24 space-y-5">
              <div className="border-b border-[#E2E8F0] pb-3">
                <span className="text-[11px] uppercase tracking-widest text-[#6B8E6B] font-semibold">
                  Sektion 04 — Forfatningsretlig analyse
                </span>
                <h2 className="text-2xl sm:text-3xl font-light text-[#2D3748] tracking-tight font-serif mt-1">
                  The Marihuana Tax Act of 1937 (Pub. L. 75-238)
                </h2>
              </div>

              <div className="space-y-4 text-sm sm:text-base text-[#4A5568] leading-relaxed font-light">
                <h3 className="text-lg font-medium text-[#2D3748] font-serif pt-2">
                  Forfatningsmæssig omgåelse via skattebeføjelsen
                </h3>
                <p>
                  I foråret 1937 var den amerikanske Højesterets praksis stadig bundet af en restriktiv
                  fortolkning af det 10. forfatningstillæg: Den føderale regering havde ingen generel
                  politimyndighed over intern delstatslig produktion, landbrug eller personlig sundhed.
                  Finansministeriets chefjurist Herman Oliphant omgik denne forfatningsmæssige barriere
                  ved at udforme lovforslaget (H.R. 6385) efter samme model som <em>Harrison Narcotics Tax
                  Act af 1914</em> og <em>National Firearms Act af 1934</em> (stadfæstet af Højesteret i{' '}
                  <em>Sonzinsky v. United States</em> i marts 1937).
                </p>
                <p>
                  I stedet for et formelt forbud opbyggede <em>The Marihuana Tax Act of 1937</em> (Pub. L.
                  75-238, 50 Stat. 551) et prohibitivt skattesystem:
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-4">
                  <div className="bg-white border border-[#E2E8F0] rounded-xl p-4 text-xs">
                    <span className="font-semibold text-[#2D3748] block mb-1">
                      1. Erhvervsregistreringsskat
                    </span>
                    <p className="text-[#718096]">
                      Årlig afgift på importører, fabrikanter, læger og apotekere, ledsaget af ekstremt
                      omfattende bogføringskrav over enhver mængde.
                    </p>
                  </div>
                  <div className="bg-white border border-[#E2E8F0] rounded-xl p-4 text-xs">
                    <span className="font-semibold text-[#2D3748] block mb-1">
                      2. Prohibitive overdragelsesstempler
                    </span>
                    <p className="text-[#718096]">
                      En afgift på $1 pr. ounce for registrerede medicinske overdragelser, men en
                      ødelæggende strafafgift på $100 pr. ounce for uregistrerede købere.
                    </p>
                  </div>
                </div>

                <p>
                  Da Finansministeriet i praksis nægtede at udstede overdragelsesstempler til ikkemedicinske
                  købere — og selve ansøgningen om et stempel afslørede køberen over for delstatslige
                  forbudslove — fungerede loven som et de facto forbud. (Denne indbyggede inkrimineringsfælde
                  førte 32 år senere til, at den amerikanske Højesteret erklærede loven forfatningsstridig i
                  den skelsættende dom <em>Leary v. United States</em>, 1969, under det 5. forfatningstillæg).
                </p>

                <h3 className="text-lg font-medium text-[#2D3748] font-serif pt-4">
                  AMA&apos;s modstand: Dr. William C. Woodward (4. maj 1937)
                </h3>
                <p>
                  Den eneste substantielle institutionelle opposition under kongreshøringerne i House
                  Ways and Means Committee kom den 4. maj 1937 fra <strong>Dr. William C. Woodward</strong>,
                  lovgivningskonsulent for American Medical Association (AMA). Woodward rejste tre
                  grundlæggende kritikpunkter:
                </p>

                <ol className="list-decimal pl-5 space-y-2 text-sm text-[#4A5568]">
                  <li>
                    <strong>Mangel på videnskabelig dokumentation:</strong> Han kritiserede udvalget for at
                    basere lovgivning på sensationshungrende avisudklip frem for kontrollerede
                    farmakologiske og epidemiologiske undersøgelser.
                  </li>
                  <li>
                    <strong>Terminologisk vildledning:</strong> Han påpegede, at brugen af det folkelige
                    slangudtryk »marihuana« slørede, at loven i realiteten kriminaliserede <em>Cannabis
                    sativa</em> — en etableret lægeplante, der havde været optaget i US Pharmacopoeia i
                    årtier.
                  </li>
                  <li>
                    <strong>Bureaukratisk overgreb på lægestanden:</strong> Det tunge registreringsapparat
                    ville afskrække praktiserende læger fra at ordinere legitime medicinske ekstrakter.
                  </li>
                </ol>

                <p className="text-xs text-[#718096] bg-[#FAF9F6] p-4 rounded-xl border border-[#E2E8F0] mt-4">
                  Udvalgets medlemmer mødte Woodward med åbenlys fjendtlighed og affærdigede hans
                  videnskabelige kritik. Efter overfladiske justeringer for at friholde fuglefrø- og
                  tovværksindustrien (modne stilke og steriliserede frø) blev loven underskrevet af præsident
                  Roosevelt den 2. august 1937. (Under Anden Verdenskrig vendte regeringen midlertidigt på en
                  tallerken og opfordrede amerikanske landmænd til massedyrkning gennem programmet{' '}
                  <em>»Hemp for Victory«</em>, da de japanske styrker klippede forsyningslinjerne for manilahamp).
                </p>
              </div>
            </section>

            {/* SECTION 05: Scientific Pushback & Institutional Escalation (1938–1956) */}
            <section id="section-05-escalation" className="scroll-mt-24 space-y-5">
              <div className="border-b border-[#E2E8F0] pb-3">
                <span className="text-[11px] uppercase tracking-widest text-[#6B8E6B] font-semibold">
                  Sektion 05 — Videnskabelig modstand og straffeeskalering
                </span>
                <h2 className="text-2xl sm:text-3xl font-light text-[#2D3748] tracking-tight font-serif mt-1">
                  LaGuardia-rapporten (1944) og Minimumsstraffene i 1950&apos;erne
                </h2>
              </div>

              <div className="space-y-4 text-sm sm:text-base text-[#4A5568] leading-relaxed font-light">
                <h3 className="text-lg font-medium text-[#2D3748] font-serif pt-2">
                  LaGuardia-komiteens konklusioner (1944)
                </h3>
                <p>
                  Bekymret over FBN&apos;s alarmerende meldinger nedsatte New Yorks borgmester Fiorello
                  LaGuardia i 1938 en uafhængig videnskabelig kommission under New York Academy of Medicine.
                  Efter fem års grundige sociologiske, kliniske og farmakologiske undersøgelser udkom
                  rapporten <em>The Marihuana Problem in the City of New York</em> i 1944. Resultaterne var
                  entydige:
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs my-3">
                  <div className="bg-white p-3.5 rounded-lg border border-[#E2E8F0]">
                    <span className="text-[#6B8E6B] font-bold block mb-1">Fysiologisk afhængighed</span>
                    Cannabis forårsager ikke fysisk afhængighed eller abstinenser svarende til opiater.
                  </div>
                  <div className="bg-white p-3.5 rounded-lg border border-[#E2E8F0]">
                    <span className="text-[#6B8E6B] font-bold block mb-1">Voldskriminalitet</span>
                    Der findes ingen kausal sammenhæng mellem hashrygning og grov vold eller mord.
                  </div>
                  <div className="bg-white p-3.5 rounded-lg border border-[#E2E8F0]">
                    <span className="text-[#6B8E6B] font-bold block mb-1">Ungdomsforfald</span>
                    Brugen var ikke udbredt blandt skoleelever og førte ikke til ungdomskriminalitet.
                  </div>
                  <div className="bg-white p-3.5 rounded-lg border border-[#E2E8F0]">
                    <span className="text-[#6B8E6B] font-bold block mb-1">Mental sundhed</span>
                    Påstande om udbredt cannabis-udløst sindssyge var uden empirisk belæg.
                  </div>
                </div>

                <p>
                  Anslinger reagerede prompte med en voldsom miskrediteringskampagne. FBN sikrede sig opbakning
                  i lægestandens ledelse, og i 1945 bragte <em>Journal of the American Medical Association (JAMA)</em>{' '}
                  en leder, der distancerede sig fra LaGuardia-rapporten til fordel for politimyndighedernes
                  synspunkter. Rapporten blev lagt på is indtil 1972, hvor præsident Nixons Shafer-kommission nåede
                  præcis samme konklusioner.
                </p>

                <h3 className="text-lg font-medium text-[#2D3748] font-serif pt-4">
                  Den kolde krig og obligatoriske minimumsstraffe (1951–1956)
                </h3>
                <p>
                  I 1950&apos;ernes antikommunistiske klima koblede FBN narkotikabekæmpelse sammen med
                  national sikkerhed. Da voldsteorien havde mistet troværdighed, skiftede bureauet over til
                  <strong>»springbræt-teorien« (gateway hypothesis)</strong>: at cannabis uundgåeligt
                  ledte forbrugeren mod intravenøs heroinmisbrug. Dette resulterede i to drakoniske
                  straffelove:
                </p>

                <ul className="space-y-3 pl-4 border-l-2 border-[#E2E8F0] my-4 text-sm">
                  <li>
                    <strong>Boggs Act of 1951 (Pub. L. 82-255):</strong> Sidestillede cannabis med hårde
                    narkotika og indførte obligatoriske fængselsstraffe for første gang: 2–5 år for
                    førstegangstilfælde, 5–10 år for andengangstilfælde og 10–20 år for tredjegangsforbrydelser.
                  </li>
                  <li>
                    <strong>Narcotic Control Act of 1956 (Pub. L. 84-728):</strong> Fjernede enhver mulighed
                    for betinget dom og prøveløsladelse for gentagne forseelser og hævede straffen til 10–40 års
                    fængsel. Mellem 1949 og 1957 mere end tredobledes gennemsnitsstraffene i det amerikanske
                    føderale fængselssystem.
                  </li>
                </ul>
              </div>
            </section>

            {/* SECTION 06: The 1961 UN Single Convention */}
            <section id="section-06-un-1961" className="scroll-mt-24 space-y-5">
              <div className="border-b border-[#E2E8F0] pb-3">
                <span className="text-[11px] uppercase tracking-widest text-[#6B8E6B] font-semibold">
                  Sektion 06 — Multilateral traktatret
                </span>
                <h2 className="text-2xl sm:text-3xl font-light text-[#2D3748] tracking-tight font-serif mt-1">
                  Internationaliseringen og FN&apos;s Enkeltkonvention af 1961
                </h2>
              </div>

              <div className="space-y-4 text-sm sm:text-base text-[#4A5568] leading-relaxed font-light">
                <p>
                  Før Anden Verdenskrig fokuserede internationale aftaler (Genève-konventionen af 1925,
                  begrænsningskonventionen af 1931) primært på kontrol med grænseoverskridende råvarehandel og
                  fabrikation. Ingen af dem pålagde medlemsstaterne et universelt forbud mod traditionel
                  indenlandsk anvendelse.
                </p>
                <p>
                  I juni 1946 blev Anslinger godkendt som USA&apos;s repræsentant i FN&apos;s Commission on
                  Narcotic Drugs (CND). Gennem 15 års intensivt diplomatisk lobbyarbejde udnyttede den
                  amerikanske delegation efterkrigstidens økonomiske og geopolitiske dominans til at samle ni
                  fragmenterede aftaler i én altomfattende prohibitionistisk traktat: <strong>Single
                  Convention on Narcotic Drugs, 1961 (UN Treaty Reg. No. 7515)</strong>.
                </p>

                <h3 className="text-lg font-medium text-[#2D3748] font-serif pt-2">
                  Traktatens retslige arkitektur
                </h3>

                <div className="space-y-3 my-4">
                  <div className="bg-white border border-[#E2E8F0] rounded-xl p-5">
                    <span className="text-xs font-semibold text-[#2D3748] block mb-1">
                      Artikel 4: Begrænsning til medicinske og videnskabelige formål
                    </span>
                    <p className="text-xs text-[#718096] leading-relaxed">
                      Forpligter alle underskrivende stater til udelukkende at tillade produktion, fremstilling,
                      eksport, import, distribution, handel med, anvendelse og besiddelse af kontrollerede
                      stoffer til medicinske og videnskabelige formål.
                    </p>
                  </div>

                  <div className="bg-white border border-[#E2E8F0] rounded-xl p-5">
                    <span className="text-xs font-semibold text-[#2D3748] block mb-1">
                      Dobbeltklassificering i Schedule I og Schedule IV
                    </span>
                    <p className="text-xs text-[#718096] leading-relaxed">
                      Cannabis og cannabisharpiks blev indplaceret i Schedule I og samtidig i Schedule IV — den
                      mest restriktive kategori, der er forbeholdt stoffer uden anerkendt medicinsk værdi og med
                      ekstremt misbrugspotentiale, side om side med heroin.
                    </p>
                  </div>

                  <div className="bg-white border border-[#E2E8F0] rounded-xl p-5">
                    <span className="text-xs font-semibold text-[#2D3748] block mb-1">
                      Artikel 28 og 2(9): Industrihamp og definitionsproblemet
                    </span>
                    <p className="text-xs text-[#718096] leading-relaxed">
                      Traktaten undtager eksplicit dyrkning til industrielle formål (fibre og frø) eller
                      havebrug. Men fordi traktaten definerede cannabis som »de blomstrende eller frugtbærende
                      toppe«, skabte det årtiers retlig usikkerhed for europæiske hampelandmænd.
                    </p>
                  </div>

                  <div className="bg-white border border-[#E2E8F0] rounded-xl p-5">
                    <span className="text-xs font-semibold text-[#2D3748] block mb-1">
                      Artikel 49: Tvangsnedlæggelse af botanisk tradition
                    </span>
                    <p className="text-xs text-[#718096] leading-relaxed">
                      For at overvinde modstand fra lande med århundredgamle traditioner (f.eks. Indien) gav
                      traktaten midlertidige overgangsordninger: Ikke-medicinsk traditionel brug skulle
                      udryddes inden for maksimalt 25 år.
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* SECTION 07: Key Institutional Actors & Documented Motives */}
            <section id="section-07-actors" className="scroll-mt-24 space-y-5">
              <div className="border-b border-[#E2E8F0] pb-3">
                <span className="text-[11px] uppercase tracking-widest text-[#6B8E6B] font-semibold">
                  Sektion 07 — Aktøranalyse
                </span>
                <h2 className="text-2xl sm:text-3xl font-light text-[#2D3748] tracking-tight font-serif mt-1">
                  Institutionelle aktører og dokumenterede motiver
                </h2>
              </div>

              {/* Responsive Table Wrapper */}
              <div className="overflow-x-auto bg-white border border-[#E2E8F0] rounded-2xl shadow-sm">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="bg-[#FAF9F6] border-b border-[#E2E8F0] text-[#2D3748] font-serif">
                      <th className="py-3.5 px-4 font-semibold w-1/4">Institution / aktør</th>
                      <th className="py-3.5 px-3 font-semibold w-1/6">Aktiv periode</th>
                      <th className="py-3.5 px-4 font-semibold w-1/3">Dokumenteret institutionelt formål</th>
                      <th className="py-3.5 px-4 font-semibold">Primær mekanisme og indflydelse</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E2E8F0] text-[#4A5568]">
                    <tr className="hover:bg-[#FAF9F6]/50 transition">
                      <td className="py-3.5 px-4 font-medium text-[#2D3748]">
                        Federal Bureau of Narcotics (FBN) / Harry J. Anslinger
                      </td>
                      <td className="py-3.5 px-3 font-mono text-[11px]">1930–1962 (FBN); 1946–1969 (FN)</td>
                      <td className="py-3.5 px-4">
                        Udvidelse og beskyttelse af føderal jurisdiktion; centralisering af den globale
                        narkotikakontrol under en politimæssig ramme.
                      </td>
                      <td className="py-3.5 px-4">
                        Lovudkast til skattelovgivning, »Gore File«-propaganda, kongreshøringer og
                        diplomatisk lederskab i FN&apos;s CND.
                      </td>
                    </tr>
                    <tr className="hover:bg-[#FAF9F6]/50 transition">
                      <td className="py-3.5 px-4 font-medium text-[#2D3748]">
                        American Medical Association (AMA)
                      </td>
                      <td className="py-3.5 px-3 font-mono text-[11px]">1937 (opposition); 1945 (tilpasning)</td>
                      <td className="py-3.5 px-4">
                        Oprindelig forsvar af lægers ordinationsfrihed og videnskabelige standarder (Dr.
                        Woodward); senere tilpasning til den føderale forbudsdoktrin.
                      </td>
                      <td className="py-3.5 px-4">
                        Vidneudsagn den 4. maj 1937; redaktionel gatekeeping via JAMA-ledere mod
                        LaGuardia-rapporten.
                      </td>
                    </tr>
                    <tr className="hover:bg-[#FAF9F6]/50 transition">
                      <td className="py-3.5 px-4 font-medium text-[#2D3748]">
                        Hearst-syndikatet &amp; Den Gule Presse
                      </td>
                      <td className="py-3.5 px-3 font-mono text-[11px]">1934–1937</td>
                      <td className="py-3.5 px-4">
                        Oplagsvækst gennem moralsk panik; forstærkning af racistiske narrativer mod
                        minoriteter og immigranter.
                      </td>
                      <td className="py-3.5 px-4">
                        Syndikerede lederartikler, sensationsprægede kriminalhistorier og ukritisk
                        videreformidling af FBN-pressemeddelelser.
                      </td>
                    </tr>
                    <tr className="hover:bg-[#FAF9F6]/50 transition">
                      <td className="py-3.5 px-4 font-medium text-[#2D3748]">
                        Borgmester Fiorello LaGuardia &amp; NY Academy of Medicine
                      </td>
                      <td className="py-3.5 px-3 font-mono text-[11px]">1938–1944</td>
                      <td className="py-3.5 px-4">
                        Empirisk evaluering af cannabisforbrug for at afværge omkostningsfulde,
                        ineffektive politiindsatser baseret på moralsk panik.
                      </td>
                      <td className="py-3.5 px-4">
                        Tværfaglig klinisk, sociologisk og farmakologisk rapport (<em>The Marihuana Problem in
                        the City of New York</em>, 1944).
                      </td>
                    </tr>
                    <tr className="hover:bg-[#FAF9F6]/50 transition">
                      <td className="py-3.5 px-4 font-medium text-[#2D3748]">
                        Den Amerikanske Kongres (Ways &amp; Means; Judiciary)
                      </td>
                      <td className="py-3.5 px-3 font-mono text-[11px]">1937–1956</td>
                      <td className="py-3.5 px-4">
                        Omgåelse af forfatningsmæssige begrænsninger i 1937; signalering af hårdhed mod
                        kriminalitet og subversion under Den Kolde Krig.
                      </td>
                      <td className="py-3.5 px-4">
                        Fiskale skattelove (1937) efterfulgt af drakoniske obligatoriske minimumsstraffe
                        (Boggs Act 1951, Narcotic Control Act 1956).
                      </td>
                    </tr>
                    <tr className="hover:bg-[#FAF9F6]/50 transition">
                      <td className="py-3.5 px-4 font-medium text-[#2D3748]">
                        Folkeforbundet &amp; FN&apos;s Narkotikakommission (CND)
                      </td>
                      <td className="py-3.5 px-3 font-mono text-[11px]">1925–1961</td>
                      <td className="py-3.5 px-4">
                        Konsolidering af spredte handelsaftaler til ét globalt, bindende håndhævelsesregime.
                      </td>
                      <td className="py-3.5 px-4">
                        Multilaterale traktatforhandlinger, global planlægning (Schedules) og national
                        indberetningspligt.
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>

            {/* SECTION 08: Regional Impact (Denmark & Europe) */}
            <section id="section-08-europe-denmark" className="scroll-mt-24 space-y-5">
              <div className="border-b border-[#E2E8F0] pb-3">
                <span className="text-[11px] uppercase tracking-widest text-[#6B8E6B] font-semibold">
                  Sektion 08 — Nordisk retsstilling
                </span>
                <h2 className="text-2xl sm:text-3xl font-light text-[#2D3748] tracking-tight font-serif mt-1">
                  Retsvirkning i Danmark og Vesteuropa
                </h2>
              </div>

              <div className="space-y-4 text-sm sm:text-base text-[#4A5568] leading-relaxed font-light">
                <p>
                  Enkeltkonventionen af 1961 forvandlede national narkotikapolitik i Vesteuropa og Norden
                  fra pragmatisk apoteker- og sundhedslovgivning til et globalt harmoniseret strafferetligt
                  regime, forankret i ufravigelige folkeretlige forpligtelser.
                </p>

                <h3 className="text-lg font-medium text-[#2D3748] font-serif pt-2">
                  Danmarks lovmæssige forløb
                </h3>
                <ul className="space-y-3 pl-4 border-l-2 border-[#E2E8F0] my-4 text-sm">
                  <li>
                    <strong className="text-[#2D3748]">Forudgående fundament (1955):</strong> Før 1961
                    havde Danmark allerede samlet sine regler i <em>Lov nr. 169 af 24. maj 1955 om
                    euforiserende stoffer</em>. Loven etablerede en forbudsramme, der afskar uautoriseret
                    besiddelse og begrænsede opførte stoffer til medicin og videnskab.
                  </li>
                  <li>
                    <strong className="text-[#2D3748]">Traktatratificering (1964):</strong> Danmark
                    underskrev Enkeltkonventionen den 30. marts 1961, ratificerede den ved Kongelig
                    Resolution af 9. maj 1964 og deponerede ratifikationsinstrumentet hos FN den 15. september
                    1964. Konventionen trådte i kraft den 13. december 1964 og blev kundgjort i Danmark via{' '}
                    <em>Bekendtgørelse nr. 73 af 1965 (Lovtidende C)</em>.
                  </li>
                  <li>
                    <strong className="text-[#2D3748]">Administrativ låsning under Lægemiddelstyrelsen:</strong>{' '}
                    Overholdelsen blev udmøntet via <em>Bekendtgørelse om euforiserende stoffer</em> (Liste A–E).
                    Ved at binde Danmark til Artikel 4 og Schedule I/IV blev det umuligt for et almindeligt
                    folketingsflertal at legalisere cannabis til nydelsesbrug uden formelt at opsige eller tage
                    forbehold for FN-traktaten.
                  </li>
                  <li>
                    <strong className="text-[#2D3748]">Strafferetlig optrapning i 1969:</strong> Da
                    ungdomsoprøret og hashbruget voksede sidst i 1960&apos;erne, ansporede traktatens
                    forpligtelser til drakoniske straffestramninger. Danmark indførte i 1969{' '}
                    <strong>Straffelovens § 191</strong> med fængsel i op til 6 år (senere hævet til 10 og 16
                    år) for grov narkotikakriminalitet.
                  </li>
                  <li>
                    <strong className="text-[#2D3748]">Konsekvenser for industrihamp og CBD i dag:</strong> De
                    uklare traktatdefinitioner af hampeplantens plantedele har skabt årtiers juridiske
                    gråzoner i EU og Danmark, hvor industrihamp længe var underlagt unødig mistanke og
                    høje bureaukratiske barrierer under grænsen på 0,2% THC.
                  </li>
                </ul>
              </div>
            </section>

            {/* SECTION 09: Primary Document & Archival Citations */}
            <section id="section-09-citations" className="scroll-mt-24 space-y-5">
              <div className="border-b border-[#E2E8F0] pb-3">
                <span className="text-[11px] uppercase tracking-widest text-[#6B8E6B] font-semibold">
                  Sektion 09 — Bibliografi og kildeapparat
                </span>
                <h2 className="text-2xl sm:text-3xl font-light text-[#2D3748] tracking-tight font-serif mt-1">
                  Primære Retskilder og Arkivalier
                </h2>
              </div>

              <div className="bg-white border border-[#E2E8F0] rounded-2xl p-6 shadow-sm">
                <ol className="space-y-4 text-xs text-[#4A5568] divide-y divide-[#E2E8F0]/70 font-mono">
                  <li className="pt-3 first:pt-0">
                    <strong className="text-[#2D3748] font-sans block mb-0.5 text-xs">
                      1. Act of June 14, 1930 (Creation of the FBN)
                    </strong>
                    Pub. L. 71-357, ch. 488, 46 Stat. 585. Codified prior to 1970 repeal. Established the
                    Federal Bureau of Narcotics in the US Department of the Treasury.
                  </li>
                  <li className="pt-3">
                    <strong className="text-[#2D3748] font-sans block mb-0.5 text-xs">
                      2. US House Ways and Means Committee Hearings (1937)
                    </strong>
                    Taxation of Marihuana: Hearings on H.R. 6385 Before the Committee on Ways and Means, 75th
                    Congress, 1st Session (April 27, 28, 29, 30, and May 4, 1937), including Statement of Dr.
                    William C. Woodward, Legislative Counsel, American Medical Association (pp. 87–124).
                  </li>
                  <li className="pt-3">
                    <strong className="text-[#2D3748] font-sans block mb-0.5 text-xs">
                      3. Marihuana Tax Act of 1937
                    </strong>
                    Pub. L. 75-238, 50 Stat. 551 (enacted August 2, 1937; effective October 1, 1937; House Report
                    No. 792 on H.R. 6906). Codified in Internal Revenue Code of 1954, Chapter 39, Subchapter A;
                    invalidated in Leary v. United States, 395 U.S. 6 (1969).
                  </li>
                  <li className="pt-3">
                    <strong className="text-[#2D3748] font-sans block mb-0.5 text-xs">
                      4. LaGuardia Committee Report (1944)
                    </strong>
                    Mayor&apos;s Committee on Marihuana, New York Academy of Medicine, <em>The Marihuana Problem in the
                    City of New York: Sociological, Medical, Psychological and Pharmacological Studies</em>{' '}
                    (Lancaster, PA: Jaques Cattell Press, 1944).
                  </li>
                  <li className="pt-3">
                    <strong className="text-[#2D3748] font-sans block mb-0.5 text-xs">
                      5. Boggs Act of 1951
                    </strong>
                    Pub. L. 82-255, 65 Stat. 767 (enacted November 2, 1951; mandatory minimum sentencing for
                    narcotics and marihuana offenses).
                  </li>
                  <li className="pt-3">
                    <strong className="text-[#2D3748] font-sans block mb-0.5 text-xs">
                      6. Narcotic Control Act of 1956
                    </strong>
                    Pub. L. 84-728, 70 Stat. 567 (H.R. 11619, amending Internal Revenue Code of 1954 §§ 4744 and
                    7237 and the Narcotic Drugs Import and Export Act).
                  </li>
                  <li className="pt-3">
                    <strong className="text-[#2D3748] font-sans block mb-0.5 text-xs">
                      7. United Nations Single Convention on Narcotic Drugs, 1961
                    </strong>
                    Signed at New York, March 30, 1961; entered into force December 13, 1964; UN Treaty Series,
                    Registration No. 7515 (Articles 2, 4, 28, 49; Schedules I &amp; IV).
                  </li>
                  <li className="pt-3">
                    <strong className="text-[#2D3748] font-sans block mb-0.5 text-xs">
                      8. UN Commission on Narcotic Drugs (CND) Official Records
                    </strong>
                    Report of the Fourth Special Session (16–27 February 1976), confirming Harry J. Anslinger&apos;s
                    tenure as US Representative to CND (1946–1969) and Chair of the 12th session.
                  </li>
                  <li className="pt-3">
                    <strong className="text-[#2D3748] font-sans block mb-0.5 text-xs">
                      9. Danske statutære og traktatpromulgeringsakter
                    </strong>
                    Lov nr. 169 af 24. maj 1955 om euforiserende stoffer; Bekendtgørelse nr. 73 af 1965 (LTC) om
                    Danmarks ratifikation af Enkeltkonventionen af 1961 (deponeringsdato: 15. september 1964);
                    Bekendtgørelse om euforiserende stoffer (Retsinformation, Liste A–E).
                  </li>
                </ol>
              </div>
            </section>
          </article>
        </div>
      </div>

      {/* Vanilla JS for TOC Active Highlighting & Timeline Filtering */}
      <script
        dangerouslySetInnerHTML={{
          __html: `
            (function() {
              // 1. IntersectionObserver for Sticky TOC Highlighting
              if ('IntersectionObserver' in window) {
                var observer = new IntersectionObserver(function(entries) {
                  entries.forEach(function(entry) {
                    if (entry.isIntersecting) {
                      var id = entry.target.id;
                      var links = document.querySelectorAll('#dossier-toc .toc-link');
                      links.forEach(function(link) {
                        if (link.getAttribute('data-toc-target') === id) {
                          link.classList.add('bg-[#E8EFE8]', 'text-[#2A3426]', 'font-semibold', 'border-l-2', 'border-[#2A3426]');
                          link.classList.remove('text-[#718096]');
                        } else {
                          link.classList.remove('bg-[#E8EFE8]', 'text-[#2A3426]', 'font-semibold', 'border-l-2', 'border-[#2A3426]');
                          link.classList.add('text-[#718096]');
                        }
                      });
                    }
                  });
                }, { rootMargin: '-20% 0px -70% 0px' });

                var sections = document.querySelectorAll('article > section');
                sections.forEach(function(s) { observer.observe(s); });
              }

              // 2. Timeline filter logic (progressive enhancement)
              var filterBtns = document.querySelectorAll('.timeline-filter-btn');
              var timelineItems = document.querySelectorAll('.timeline-item');
              filterBtns.forEach(function(btn) {
                btn.addEventListener('click', function() {
                  var filter = btn.getAttribute('data-timeline-filter');
                  filterBtns.forEach(function(b) {
                    b.classList.remove('bg-[#2D3748]', 'text-white', 'font-medium', 'shadow-sm');
                    b.classList.add('bg-white', 'text-[#718096]', 'border', 'border-[#E2E8F0]');
                  });
                  btn.classList.add('bg-[#2D3748]', 'text-white', 'font-medium', 'shadow-sm');
                  btn.classList.remove('bg-white', 'text-[#718096]');

                  timelineItems.forEach(function(item) {
                    var scope = item.getAttribute('data-scope');
                    if (filter === 'all' || scope === filter) {
                      item.style.display = 'block';
                    } else {
                      item.style.display = 'none';
                    }
                  });
                });
              });
            })();
          `,
        }}
      />
    </div>
  );
}

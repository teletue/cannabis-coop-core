import type { Metadata } from 'next';
import Link from 'next/link';
import TitrationLadder from '@/components/guides/TitrationLadder';
import DosingTable from '@/components/guides/DosingTable';
import SafetySection from '@/components/guides/SafetySection';

export const metadata: Metadata = {
  title: 'Ansvarlig Anvendelse: Dosering, Sikkerhed og Egenomsorg — weeds.dk',
  description:
    'Omfattende guide til doseringsprotokoller, titrering, cytochrom P450 interaktioner og sikker anvendelse af lovlige hampe- og cannabinoidprodukter.',
};

export default function GuidesBrugPage() {
  return (
    <div className="min-h-screen pb-20">
      {/* Editorial Header */}
      <header className="py-16 md:py-20 px-6 border-b border-[#E2E8F0] bg-[#FAF9F6]">
        <div className="max-w-5xl mx-auto">
          {/* Breadcrumbs */}
          <nav className="flex items-center gap-2 text-xs text-[#718096] uppercase tracking-wider mb-6">
            <Link href="/" className="hover:text-[#2D3748] transition-colors">
              Hjem
            </Link>
            <span>/</span>
            <Link href="/guides" className="hover:text-[#2D3748] transition-colors">
              Guides
            </Link>
            <span>/</span>
            <span className="text-[#6B8E6B] font-medium">Brug &amp; Sikkerhed</span>
          </nav>

          <span className="text-xs uppercase tracking-[0.25em] text-[#6B8E6B] font-semibold block mb-3">
            Klinisk Præcision &amp; Ansvarlighed
          </span>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-light text-[#2D3748] tracking-tight font-serif mb-6 leading-tight">
            Ansvarlig Anvendelse: Dosering, Sikkerhed og Egenomsorg
          </h1>

          <p className="text-lg md:text-xl text-[#4A5568] max-w-3xl font-light leading-relaxed">
            En objektiv og videnskabeligt forankret gennemgang af kroppens respons på fytocannabinoider.
            Lær at navigere i titrering, mikrodosering og lægemiddelinteraktioner med udgangspunkt i det
            endocannabinoide systems fysiologi.
          </p>

          <div className="mt-8 pt-6 border-t border-[#E2E8F0] flex flex-wrap items-center gap-6 text-xs text-[#718096]">
            <span><strong>Fagligt fokus:</strong> Homøostase &amp; Harm Reduction</span>
            <span><strong>Målgruppe:</strong> Modent sundhedsorienteret publikum (30–65 år)</span>
            <span><strong>Opdateret:</strong> November 2026</span>
          </div>
        </div>
      </header>

      {/* Main Content Sections */}
      <main className="max-w-5xl mx-auto px-6 py-12 space-y-12">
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
      </main>
    </div>
  );
}

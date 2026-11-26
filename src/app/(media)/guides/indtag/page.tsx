import type { Metadata } from 'next';
import Link from 'next/link';
import MethodComparisonMatrix from '@/components/guides/MethodComparisonMatrix';
import BioavailabilityExplainer from '@/components/guides/BioavailabilityExplainer';

export const metadata: Metadata = {
  title: 'Indtagelsesformer, Farmakokinetik & Biotilgængelighed — weeds.dk',
  description:
    'Lær hvordan sublingual, oral, topikal og inhaleret indtagelse adskiller sig i optagelseshastighed, leverpassage og biotilgængelighed.',
};

export default function GuidesIndtagPage() {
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
            <span className="text-[#6B8E6B] font-medium">Indtagelsesformer</span>
          </nav>

          <span className="text-xs uppercase tracking-[0.25em] text-[#6B8E6B] font-semibold block mb-3">
            Molekylær Farmakokinetik
          </span>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-light text-[#2D3748] tracking-tight font-serif mb-6 leading-tight">
            Indtagelsesformer, Farmakokinetik og Biotilgængelighed
          </h1>

          <p className="text-lg md:text-xl text-[#4A5568] max-w-3xl font-light leading-relaxed">
            Hvor hurtigt virker det, og hvor meget når reelt frem til kroppens receptorer? En
            systematisk sammenligning af sublinguale dråber, orale kapsler, topikale salver og
            skånsom vaporisering.
          </p>

          <div className="mt-8 pt-6 border-t border-[#E2E8F0] flex flex-wrap items-center gap-6 text-xs text-[#718096]">
            <span><strong>Fokus:</strong> Administrationsveje &amp; Lipidbærere</span>
            <span><strong>Compliance:</strong> Evidensbaseret uden anprisninger</span>
            <span><strong>Videnskabeligt grundlag:</strong> Farmakokinetisk litteratur</span>
          </div>
        </div>
      </header>

      {/* Main Content Sections */}
      <main className="max-w-5xl mx-auto px-6 py-12 space-y-12">
        {/* Method Comparison Matrix */}
        <section id="metoder">
          <MethodComparisonMatrix />
        </section>

        {/* Bioavailability Explainer */}
        <section id="biotilgaengelighed">
          <BioavailabilityExplainer />
        </section>
      </main>
    </div>
  );
}

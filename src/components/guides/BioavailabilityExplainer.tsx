import Link from 'next/link';
import type { BioavailabilityComparison } from '@/types/guides';

const CARRIERS: BioavailabilityComparison[] = [
  {
    carrier: 'MCT-kokosolie (C8/C10)',
    lipidType: 'Mellemlange fedtsyrer (Triglycerider)',
    absorptionRate: 'Hurtig absorption; danner hurtigt miceller i tarmen',
    stability: 'Ekstrem høj oxidativ stabilitet og lang holdbarhed',
    useCase: 'Den gyldne industristandard til sublinguale dråber og kapsler.',
  },
  {
    carrier: 'Koldpresset Hampefrøolie',
    lipidType: 'Langkædede flerumættede fedtsyrer (Omega-3 & 6)',
    absorptionRate: 'Middel absorption; kræver galdesalte for enzymatisk nedbrydning',
    stability: 'Følsom over for ilt, lys og varme (skal opbevares køligt)',
    useCase: 'Autentisk urtesmag og synergistisk næringsprofil direkte fra hampefrøet.',
  },
  {
    carrier: 'Olivenolie (Ekstra jomfru)',
    lipidType: 'Enkeltumættede fedtsyrer (Oliesyre)',
    absorptionRate: 'Moderat; god fedtopløselighed for fedtopløselige vitaminer',
    stability: 'Høj stabilitet mod oxidering',
    useCase: 'Traditionel bærerolie i europæiske galeniske tinkturer.',
  },
];

export default function BioavailabilityExplainer() {
  return (
    <div className="bg-white rounded-2xl border border-[#E2E8F0] p-6 md:p-8 shadow-sm space-y-8">
      <div>
        <span className="text-[11px] uppercase tracking-widest text-[#6B8E6B] font-semibold">
          Molekylær Biologi &amp; Kemi
        </span>
        <h2 className="text-2xl md:text-3xl font-light text-[#2D3748] tracking-tight font-serif mt-1">
          Hvorfor Fedtstoffer Er Afgørende for Cannabinoid-optagelse
        </h2>
        <p className="text-sm text-[#718096] max-w-2xl mt-2 leading-relaxed">
          Cannabinoider er hydrofobe (vandskyende) og lipofile (fedtelskende) molekyler. Uden lipider
          udskilles størstedelen af stoffet uabsorberet gennem fordøjelseskanalen.
        </p>
      </div>

      {/* 3 Pillars of Bioavailability */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-[#FAF9F6] border border-[#E2E8F0] rounded-xl p-5">
          <div className="w-8 h-8 rounded-lg bg-[#2D3748] text-white flex items-center justify-center text-xs font-bold mb-3">
            01
          </div>
          <h3 className="text-sm font-semibold text-[#2D3748] mb-2">Lipidabsorption &amp; Miceller</h3>
          <p className="text-xs text-[#4A5568] leading-relaxed">
            I fordøjelsen binder fedtstoffer til galdesalte og danner mikroskopiske miceller. Disse
            miceller transporterer de fedtopløselige cannabinoider gennem tarmvæggens vandige
            slimlag og ind i lymfesystemet.
          </p>
        </div>

        <div className="bg-[#FAF9F6] border border-[#E2E8F0] rounded-xl p-5">
          <div className="w-8 h-8 rounded-lg bg-[#6B8E6B] text-white flex items-center justify-center text-xs font-bold mb-3">
            02
          </div>
          <h3 className="text-sm font-semibold text-[#2D3748] mb-2">Decarboxylering</h3>
          <p className="text-xs text-[#4A5568] leading-relaxed">
            I den levende plante findes stofferne som inaktive syreformer (CBDA, THCA, CBGA). Ved
            kontrolleret opvarmning (110–120°C) spaltes en carboxylgruppe (COOH) fra som CO₂, hvorved
            de neutrale, receptoraktive former (CBD, THC, CBG) dannes.
          </p>
        </div>

        <div className="bg-[#FAF9F6] border border-[#E2E8F0] rounded-xl p-5">
          <div className="w-8 h-8 rounded-lg bg-[#2A3426] text-white flex items-center justify-center text-xs font-bold mb-3">
            03
          </div>
          <h3 className="text-sm font-semibold text-[#2D3748] mb-2">Entourage-effekten</h3>
          <p className="text-xs text-[#4A5568] leading-relaxed">
            Fuldspektret ekstrakt indeholder naturlige terpener (myrcen, caryophyllen, pinen) og
            flavonoider. Disse sekundære plantestoffer kan forbedre permeabiliteten af cellemembraner
            og modulere receptorbindingen synergistisk.
          </p>
        </div>
      </div>

      {/* Carrier Oils Comparison */}
      <div>
        <h3 className="text-base font-semibold text-[#2D3748] mb-4">
          Bæreroliers Betydning for Opløselighed og Stabilitet
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {CARRIERS.map((c) => (
            <div key={c.carrier} className="border border-[#E2E8F0] rounded-xl p-4 bg-white text-xs">
              <span className="text-[10px] uppercase font-bold text-[#6B8E6B]">{c.lipidType}</span>
              <h4 className="text-sm font-semibold text-[#2D3748] mt-1 mb-2">{c.carrier}</h4>
              <p className="text-[#4A5568] mb-2 leading-relaxed">
                <strong>Optagelse:</strong> {c.absorptionRate}
              </p>
              <p className="text-[#718096] mb-3">
                <strong>Stabilitet:</strong> {c.stability}
              </p>
              <div className="pt-2 border-t border-[#E2E8F0] text-[11px] text-[#2D3748] font-medium">
                {c.useCase}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Bridge CTA */}
      <div className="pt-4 border-t border-[#E2E8F0] flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="text-xs text-[#718096]">
          Vil du læse den praktiske doserings- og sikkerhedsprotokol?
        </div>
        <div className="flex items-center gap-3">
          <Link
            href="/guides/brug"
            className="text-xs px-4 py-2 bg-[#2D3748] text-white rounded-lg hover:bg-[#4A5568] transition font-medium"
          >
            Se Dosering &amp; Sikkerhed (/guides/brug) →
          </Link>
          <Link
            href="/journal"
            className="text-xs px-4 py-2 bg-white border border-[#E2E8F0] text-[#2D3748] rounded-lg hover:bg-[#FAF9F6] transition font-medium"
          >
            Gå til Videnskabsjournalen →
          </Link>
        </div>
      </div>
    </div>
  );
}

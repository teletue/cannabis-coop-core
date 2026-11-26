import Link from 'next/link';

export default function SafetySection() {
  return (
    <div className="bg-white rounded-2xl border border-[#E2E8F0] p-6 md:p-8 shadow-sm space-y-8">
      <div>
        <span className="text-[11px] uppercase tracking-widest text-[#6B8E6B] font-semibold">
          Sikkerhed, Forholdsregler &amp; Fysiologi
        </span>
        <h2 className="text-2xl md:text-3xl font-light text-[#2D3748] tracking-tight font-serif mt-1">
          Lægemiddelinteraktioner &amp; Cytochrom P450
        </h2>
        <p className="text-sm text-[#718096] max-w-2xl mt-2 leading-relaxed">
          Cannabinoider er generelt veltolererede i den fysiologiske litteratur, men de omsættes via de
          samme enzymatiske veje i leveren som over 60% af konventionel receptpligtig medicin.
        </p>
      </div>

      {/* CYP450 Mechanism Card */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-[#FAF9F6] border border-[#E2E8F0] rounded-xl p-5">
          <div className="flex items-center gap-2 mb-3">
            <span className="w-2.5 h-2.5 rounded-full bg-amber-500"></span>
            <h3 className="text-sm font-semibold text-[#2D3748]">
              CYP3A4 og CYP2C19 enzym-hæmning
            </h3>
          </div>
          <p className="text-xs text-[#4A5568] leading-relaxed mb-3">
            CBD og andre cannabinoider kan midlertidigt hæmme aktiviteten af cytochrom P450-enzymerne.
            Dette svarer til den velkendte <em>&quot;grapefrugt-effekt&quot;</em>: Hvis enzymet er optaget af at
            nedbryde CBD, kan visse lægemidler forblive i blodbanen i længere tid eller i højere
            koncentrationer.
          </p>
          <div className="text-[11px] text-[#718096] bg-white p-3 rounded border border-[#E2E8F0]">
            <strong>Særlig opmærksomhed ved:</strong> Blodfortyndende medicin (f.eks. Warfarin/Marevan),
            antiepileptika, betablokkere og immundæmpende præparater. Konsultér altid egen læge før
            samtidig brug.
          </div>
        </div>

        <div className="bg-[#FAF9F6] border border-[#E2E8F0] rounded-xl p-5">
          <div className="flex items-center gap-2 mb-3">
            <span className="w-2.5 h-2.5 rounded-full bg-[#6B8E6B]"></span>
            <h3 className="text-sm font-semibold text-[#2D3748]">Kontraindikationer &amp; Forsigtighed</h3>
          </div>
          <ul className="text-xs text-[#4A5568] space-y-2 mb-3">
            <li className="flex items-start gap-2">
              <span className="text-[#6B8E6B] font-bold">―</span>
              <span>
                <strong>Graviditet og amning:</strong> Cannabinoider passerer moderkagen og udskilles i
                modermælk. Brug frarådes af forsigtighedshensyn.
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-[#6B8E6B] font-bold">―</span>
              <span>
                <strong>Svær hjerte-kar-sygdom:</strong> Visse cannabinoider kan give et forbigående fald
                i blodtryk eller let stigning i puls under opstart.
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-[#6B8E6B] font-bold">―</span>
              <span>
                <strong>Tidsmæssig forskydning:</strong> Indtag som hovedregel cannabinoider med mindst 2–3
                timers mellemrum fra receptpligtig medicin for at minimere enzymkonkurrence.
              </span>
            </li>
          </ul>
        </div>
      </div>

      {/* Discomfort Protocol (Harm Reduction) */}
      <div className="bg-[#FAF9F6] border border-[#E2E8F0] rounded-xl p-6">
        <h3 className="text-sm font-semibold text-[#2D3748] mb-2 flex items-center gap-2">
          <span>Protokol ved ubehag eller for høj dosering (Harm Reduction)</span>
        </h3>
        <p className="text-xs text-[#718096] mb-4">
          Ikke-berusende cannabinoider som CBD, CBG og CBN har ingen dødelig toksicitetsgrænse, men et
          for hurtigt indtag kan give forbigående døsighed, mundtørhed eller let svimmelhed.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 text-xs">
          <div className="bg-white p-3 rounded-lg border border-[#E2E8F0]">
            <span className="block font-semibold text-[#2D3748] mb-1">1. Ro &amp; Tryghed</span>
            <span className="text-[#718096]">
              Virkningen klinger naturligt af inden for få timer. Sæt dig behageligt og hvil.
            </span>
          </div>

          <div className="bg-white p-3 rounded-lg border border-[#E2E8F0]">
            <span className="block font-semibold text-[#2D3748] mb-1">2. Hydrering</span>
            <span className="text-[#718096]">
              Drik et stort glas vand eller urtete for at modvirke spytkirtlernes forbigående tørhed.
            </span>
          </div>

          <div className="bg-white p-3 rounded-lg border border-[#E2E8F0]">
            <span className="block font-semibold text-[#2D3748] mb-1">3. Sort Peber &amp; Terpener</span>
            <span className="text-[#718096]">
              Duft til eller tyg let på sorte peberkorn. Terpenen beta-caryophyllen modulerer CB2-receptorerne beroligende.
            </span>
          </div>

          <div className="bg-white p-3 rounded-lg border border-[#E2E8F0]">
            <span className="block font-semibold text-[#2D3748] mb-1">4. Justér Baseline</span>
            <span className="text-[#718096]">
              Halvér din næste dosis og vend tilbage til dit forrige trin på titreringsstigen.
            </span>
          </div>
        </div>
      </div>

      {/* Cross links */}
      <div className="pt-4 border-t border-[#E2E8F0] flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="text-xs text-[#718096]">
          Vil du vide mere om hvordan forskellige indtagelsesveje påvirker optagelsen?
        </div>
        <div className="flex items-center gap-3">
          <Link
            href="/guides/indtag"
            className="text-xs px-4 py-2 bg-[#2D3748] text-white rounded-lg hover:bg-[#4A5568] transition font-medium"
          >
            Se Indtag &amp; Biotilgængelighed →
          </Link>
          <Link
            href="/shop"
            className="text-xs px-4 py-2 bg-white border border-[#E2E8F0] text-[#2D3748] rounded-lg hover:bg-[#FAF9F6] transition font-medium"
          >
            Se Laboratorietestede Produkter (COA) ↗
          </Link>
        </div>
      </div>
    </div>
  );
}

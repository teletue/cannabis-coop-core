'use client';

import { useState } from 'react';
import type { TitrationStep } from '@/types/guides';

const STEPS: TitrationStep[] = [
  {
    step: 1,
    phase: 'Introduktion & Baseline',
    days: 'Dag 1 – 3',
    dosingInstruction: 'Mikrodosis: 5 – 10 mg dagligt (svarende til 1–2 dråber standard 10% olie)',
    focus: 'Individuel receptorfølsomhed og tolerance-etablering',
    recommendation:
      'Indtag om aftenen for at observere kroppens umiddelbare respons. Hold en fast baseline uden at ændre andre livsstilsvaner.',
  },
  {
    step: 2,
    phase: 'Gradvis Titrering',
    days: 'Dag 4 – 7',
    dosingInstruction: 'Juster med +5 mg hver 3. dag ved behov for øget fysiologisk respons',
    focus: 'Monitorering af døgnrytme og cirkadisk balance',
    recommendation:
      'Fordel dosen på to daglige administrationer (f.eks. morgen og aften). Før en kort logbog over velvære, energiniveau og søvnkvalitet.',
  },
  {
    step: 3,
    phase: 'Terapeutisk Vindue',
    days: 'Dag 8 – 14',
    dosingInstruction: 'Mætningspunkt: Typisk 20 – 40 mg dagligt for fuldspektret CBD/CBG',
    focus: 'Identifikation af den laveste effektive dosis',
    recommendation:
      'Cannabinoider udviser en bifasisk kurve: Højere doser giver ikke nødvendigvis højere effekt. Når du oplever stabil balance, fastholdes niveauet.',
  },
  {
    step: 4,
    phase: 'Vedligeholdelse & Receptorgenstart',
    days: 'Uge 3+',
    dosingInstruction: 'Stabil vedligeholdelsesdosis med indlagte pause-dage',
    focus: 'Forebyggelse af tolerance-opbygning i CB1/CB2 receptorerne',
    recommendation:
      'Overvej 1–2 dages pause hver 4.–6. uge for at lade kroppens endocannabinoide tone nulstille sine receptorpopulationer.',
  },
];

export default function TitrationLadder() {
  const [activeStep, setActiveStep] = useState<number>(1);

  return (
    <div className="bg-white rounded-2xl border border-[#E2E8F0] p-6 md:p-8 shadow-sm">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 pb-6 border-b border-[#E2E8F0]">
        <div>
          <span className="text-[11px] uppercase tracking-widest text-[#6B8E6B] font-semibold">
            Titreringstrin &amp; Fremgangsmåde
          </span>
          <h2 className="text-2xl md:text-3xl font-light text-[#2D3748] tracking-tight font-serif mt-1">
            &quot;Start Lavt, Gå Langsomt&quot; Protokollen
          </h2>
          <p className="text-sm text-[#718096] max-w-xl mt-2 leading-relaxed">
            Kroppens endocannabinoide system er unikt fra person til person. Følg denne 4-trins stige
            for at identificere dit optimale fysiologiske respons uden unødigt overforbrug.
          </p>
        </div>
        <div className="shrink-0 bg-[#FAF9F6] border border-[#E2E8F0] px-4 py-2.5 rounded-xl text-xs text-[#2D3748]">
          <span className="block font-semibold">Bifasisk respons:</span>
          <span className="text-[#718096]">Mindre er ofte mere effektivt end for meget</span>
        </div>
      </div>

      {/* Visual Ladder Steps */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {STEPS.map((s) => {
          const isSelected = activeStep === s.step;
          return (
            <button
              key={s.step}
              type="button"
              onClick={() => setActiveStep(s.step)}
              className={`text-left p-4 rounded-xl border transition-all duration-200 relative flex flex-col justify-between ${
                isSelected
                  ? 'border-[#2D3748] bg-[#FAF9F6] shadow-sm ring-1 ring-[#2D3748]'
                  : 'border-[#E2E8F0] bg-white hover:border-[#CBD5E0] hover:bg-[#FDFCFB]'
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span
                    className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-semibold ${
                      isSelected ? 'bg-[#2D3748] text-white' : 'bg-[#E2E8F0] text-[#4A5568]'
                    }`}
                  >
                    0{s.step}
                  </span>
                  <span className="text-[11px] font-medium text-[#718096] bg-white px-2 py-0.5 rounded border border-[#E2E8F0]">
                    {s.days}
                  </span>
                </div>
                <h3 className="text-sm font-semibold text-[#2D3748] mb-1">{s.phase}</h3>
                <p className="text-xs text-[#718096] line-clamp-2">{s.focus}</p>
              </div>

              <div className="mt-4 pt-3 border-t border-[#E2E8F0]/70 flex items-center justify-between text-[11px]">
                <span className="text-[#6B8E6B] font-medium">Læs detaljer</span>
                <span className="text-[#2D3748]">{isSelected ? '● Aktiv' : '○ Vælg'}</span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Active Step Detail Card */}
      {(() => {
        const current = STEPS.find((s) => s.step === activeStep) || STEPS[0];
        return (
          <div className="bg-[#FAF9F6] border border-[#E2E8F0] rounded-xl p-6 transition-all">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 mb-4 border-b border-[#E2E8F0]">
              <div className="flex items-center gap-3">
                <span className="text-xs uppercase tracking-wider font-semibold px-2.5 py-1 rounded bg-[#2D3748] text-white">
                  Trin {current.step}: {current.phase}
                </span>
                <span className="text-xs text-[#718096] font-medium">Tidsramme: {current.days}</span>
              </div>
              <span className="text-xs text-[#6B8E6B] font-medium bg-[#E8EFE8] px-3 py-1 rounded-full">
                {current.focus}
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="text-xs uppercase font-semibold text-[#718096] tracking-wide mb-1.5">
                  Anbefalet Doseringsretningslinje
                </h4>
                <p className="text-base font-medium text-[#2D3748] leading-snug">
                  {current.dosingInstruction}
                </p>
              </div>
              <div>
                <h4 className="text-xs uppercase font-semibold text-[#718096] tracking-wide mb-1.5">
                  Praktisk råd og observation
                </h4>
                <p className="text-sm text-[#4A5568] leading-relaxed font-light">
                  {current.recommendation}
                </p>
              </div>
            </div>
          </div>
        );
      })()}
    </div>
  );
}

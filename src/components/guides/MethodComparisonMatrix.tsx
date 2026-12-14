'use client';

import { useState } from 'react';
import type { ConsumptionMethod } from '@/types/guides';

const METHODS: ConsumptionMethod[] = [
  {
    id: 'sublingual',
    name: 'Sublingualt (dråber og tinkturer)',
    subtitle: 'Under tungen via slimhindernes kapillærer',
    onsetTime: '15 – 30 minutter',
    bioavailability: '15 – 35 %',
    duration: '4 – 6 timer',
    firstPassMetabolism: false,
    systemicAbsorption: true,
    idealFor: 'Stabil hverdagsbalance, præcis titrering og hurtig indsættende homøostase.',
    physiologicalMechanism:
      'Aktive molekyler optages direkte i venerne under tungen (sublinguale kapillærnet) og ledes udenom mave-tarm-kanalen direkte til kredsløbet.',
    carrierRelevance: 'MCT-kokosolie forbedrer permeabiliteten og stabiliteten.',
  },
  {
    id: 'oralt',
    name: 'Oralt (kapsler, olie i mad eller te)',
    subtitle: 'Gennem mavesæk og tyndtarm',
    onsetTime: '60 – 120 minutter',
    bioavailability: '6 – 15 %',
    duration: '6 – 10 timer',
    firstPassMetabolism: true,
    systemicAbsorption: true,
    idealFor: 'Langtidsvirkende nat- eller dagsprofil, diskret indtag uden smag af rå hamp.',
    physiologicalMechanism:
      'Nedbrydes i tarmen og passerer leveren (hepatisk førstepassage). En del af stoffet metaboliseres (glukuronideres) før det når det perifere kredsløb.',
    carrierRelevance: 'Fedtholdigt måltid øger biotilgængeligheden med op til 3-4 gange.',
  },
  {
    id: 'topikalt',
    name: 'Topikalt (salver, balms og olier)',
    subtitle: 'Direkte på hud, muskler og led',
    onsetTime: '10 – 20 minutter',
    bioavailability: 'Lokaliseret (≈ 0% systemisk)',
    duration: '3 – 5 timer',
    firstPassMetabolism: false,
    systemicAbsorption: false,
    idealFor: 'Målrettet lokal pleje, ømme led, tør hud og restitution uden påvirkning af blodbanen.',
    physiologicalMechanism:
      'Binder lokalt til CB2-, TRPV1- og epidermale receptorer i hudens overflade uden at passere blod-hjerne-barrieren eller belaste leveren.',
    carrierRelevance: 'Bivoks, sheasmør og terpener øger hudbarriere-gennemtrængningen.',
  },
  {
    id: 'inhalation',
    name: 'Inhalation (vaporisering af urt)',
    subtitle: 'Via alveoler i lungerne (under 210°C)',
    onsetTime: '1 – 3 minutter',
    bioavailability: '30 – 50 %',
    duration: '2 – 4 timer',
    firstPassMetabolism: false,
    systemicAbsorption: true,
    idealFor: 'Akut behov for ro, umiddelbar terpenoplevelse uden forbrændingsrøg.',
    physiologicalMechanism:
      'Fordampede molekyler absorberes øjeblikkeligt i lungernes kapillærer og når blodkredsløbet inden for få sekunder.',
    carrierRelevance: 'Ren plantemateriale uden tilsætningsstoffer eller e-væsker.',
  },
];

export default function MethodComparisonMatrix() {
  const [selectedMethod, setSelectedMethod] = useState<string>('sublingual');

  const current = METHODS.find((m) => m.id === selectedMethod) || METHODS[0];

  return (
    <div className="bg-white rounded-2xl border border-[#E2E8F0] p-6 md:p-8 shadow-sm">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 pb-6 border-b border-[#E2E8F0]">
        <div>
          <span className="text-[11px] uppercase tracking-widest text-[#6B8E6B] font-semibold">
            Farmakokinetik og administrationsveje
          </span>
          <h2 className="text-2xl md:text-3xl font-light text-[#2D3748] tracking-tight font-serif mt-1">
            Sammenligning af indtagelsesmetoder
          </h2>
          <p className="text-sm text-[#718096] max-w-xl mt-2 leading-relaxed">
            Måden, du indtager hamp på, bestemmer hvor meget af stoffet der reelt når dit kredsløb
            (biotilgængelighed), hvornår effekten indtræder, og hvor længe den varer.
          </p>
        </div>
      </div>

      {/* Semantic SSR Comparison Table for all 4 methods (SR-09 + Matti Phase 2.2) */}
      <div className="overflow-x-auto mb-8 border border-[#E2E8F0] rounded-xl">
        <table className="w-full text-left text-xs border-collapse bg-white">
          <thead>
            <tr className="bg-[#FAF9F6] border-b border-[#E2E8F0] text-[#718096] uppercase tracking-wider text-[10px]">
              <th className="py-3 px-4 font-semibold">Indtagelsesform</th>
              <th className="py-3 px-4 font-semibold">Indtræden</th>
              <th className="py-3 px-4 font-semibold">Biotilgængelighed</th>
              <th className="py-3 px-4 font-semibold">Varighed</th>
              <th className="py-3 px-4 font-semibold">Førstepassage (lever)</th>
              <th className="py-3 px-4 font-semibold">Velegnet til</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E2E8F0]">
            {METHODS.map((m) => (
              <tr key={m.id} className="hover:bg-[#FAF9F6]/60 transition-colors">
                <td className="py-3 px-4 font-semibold text-[#2D3748]">{m.name}</td>
                <td className="py-3 px-4 text-[#2D3748] whitespace-nowrap">{m.onsetTime}</td>
                <td className="py-3 px-4 font-medium text-[#2A3426] whitespace-nowrap">
                  {m.bioavailability}
                </td>
                <td className="py-3 px-4 text-[#4A5568] whitespace-nowrap">{m.duration}</td>
                <td className="py-3 px-4 text-[#4A5568]">
                  {m.firstPassMetabolism ? 'Ja (metaboliseres i leveren)' : 'Nej (udenom leveren)'}
                </td>
                <td className="py-3 px-4 text-[#718096]">{m.idealFor}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Interactive Tabs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-8">
        {METHODS.map((m) => {
          const isSelected = selectedMethod === m.id;
          return (
            <button
              key={m.id}
              type="button"
              onClick={() => setSelectedMethod(m.id)}
              className={`p-4 rounded-xl border text-left transition flex flex-col justify-between ${
                isSelected
                  ? 'border-[#2D3748] bg-[#FAF9F6] shadow-sm ring-1 ring-[#2D3748]'
                  : 'border-[#E2E8F0] bg-white hover:border-[#CBD5E0]'
              }`}
            >
              <div>
                <span className="text-[10px] uppercase tracking-wider font-semibold text-[#6B8E6B]">
                  {m.onsetTime}
                </span>
                <h3 className="text-sm font-semibold text-[#2D3748] mt-1 leading-snug">{m.name}</h3>
                <p className="text-xs text-[#718096] mt-1 line-clamp-1">{m.subtitle}</p>
              </div>

              <div className="mt-4 pt-2 border-t border-[#E2E8F0] flex items-center justify-between text-xs">
                <span className="text-[#718096]">Optagelse:</span>
                <span className="font-semibold text-[#2D3748]">{m.bioavailability}</span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Detailed Card for Selected Method */}
      <div className="bg-[#FAF9F6] border border-[#E2E8F0] rounded-xl p-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pb-4 mb-6 border-b border-[#E2E8F0]">
          <div>
            <span className="text-xs uppercase font-semibold text-[#6B8E6B] tracking-wider">
              Valgt metode:
            </span>
            <h3 className="text-xl font-medium text-[#2D3748] font-serif">{current.name}</h3>
          </div>
          <div className="flex flex-wrap gap-2 text-xs">
            <span className="bg-white border border-[#E2E8F0] px-3 py-1 rounded-full text-[#2D3748]">
              <strong>Indtræden:</strong> {current.onsetTime}
            </span>
            <span className="bg-white border border-[#E2E8F0] px-3 py-1 rounded-full text-[#2D3748]">
              <strong>Varighed:</strong> {current.duration}
            </span>
            <span className="bg-[#E8EFE8] text-[#2A3426] px-3 py-1 rounded-full font-medium">
              Biotilgængelighed: {current.bioavailability}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs text-[#4A5568]">
          <div className="space-y-4">
            <div>
              <h4 className="font-semibold text-[#2D3748] uppercase tracking-wide text-[11px] mb-1">
                Fysiologisk mekanisme
              </h4>
              <p className="leading-relaxed">{current.physiologicalMechanism}</p>
            </div>
            <div>
              <h4 className="font-semibold text-[#2D3748] uppercase tracking-wide text-[11px] mb-1">
                Førstepassage i leveren
              </h4>
              <p className="leading-relaxed">
                {current.firstPassMetabolism ? (
                  <span className="text-amber-800">
                    <strong>Ja:</strong> Molekylerne nedbrydes delvist af leverens enzymer, hvilket
                    reducerer biotilgængeligheden, men forlænger halveringstiden i kroppen.
                  </span>
                ) : (
                  <span className="text-[#4A6B4A]">
                    <strong>Nej (eller minimal):</strong> Optagelsen sker direkte uden om leverens
                    førstepassage, hvilket giver hurtigere respons og bevarer det oprindelige
                    cannabinoidforhold.
                  </span>
                )}
              </p>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <h4 className="font-semibold text-[#2D3748] uppercase tracking-wide text-[11px] mb-1">
                Primær anvendelse
              </h4>
              <p className="leading-relaxed">{current.idealFor}</p>
            </div>
            <div>
              <h4 className="font-semibold text-[#2D3748] uppercase tracking-wide text-[11px] mb-1">
                Bærerolier og formulering
              </h4>
              <p className="leading-relaxed">{current.carrierRelevance}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

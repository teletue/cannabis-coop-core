'use client';

import { useState } from 'react';
import type { DosingTier, CannabinoidType } from '@/types/guides';

const TIERS: DosingTier[] = [
  {
    cannabinoid: 'CBD',
    fullName: 'Cannabidiol',
    receptorTarget: 'Allosterisk modulator af CB1, 5-HT1A (serotonin), TRPV1',
    microDose: '5 – 15 mg / dag',
    standardDose: '20 – 40 mg / dag',
    highTier: '50 – 100 mg / dag',
    onsetWindow: '15 – 30 min (sublingualt) / 60 – 90 min (kapsler)',
    duration: '4 – 8 timer',
    notes:
      'Ikke-berusende. Bruges bredt til generel homøostase, restitution og balance i hverdagen.',
  },
  {
    cannabinoid: 'CBG',
    fullName: 'Cannabigerol (Moder-cannabinoiden)',
    receptorTarget: 'Partiel agonist på CB1 og CB2, alfa-2 adrenerge receptorer',
    microDose: '5 – 10 mg / dag',
    standardDose: '15 – 30 mg / dag',
    highTier: '40 – 60 mg / dag',
    onsetWindow: '15 – 30 min (sublingualt)',
    duration: '4 – 6 timer',
    notes:
      'Gunstig for mental klarhed og fokus. Opleves af mange som mere opkvikkende i dagslys sammenlignet med CBD.',
  },
  {
    cannabinoid: 'CBN',
    fullName: 'Cannabinol (Oxideret fytocannabinoid)',
    receptorTarget: 'Svag CB1 affinitet, primær binding på perifere CB2 receptorer',
    microDose: '2 – 5 mg / aften',
    standardDose: '5 – 15 mg / aften',
    highTier: '20 – 30 mg / aften',
    onsetWindow: '30 – 45 min før sengetid',
    duration: '6 – 8 timer',
    notes:
      'Dannes naturligt når THC nedbrydes via ilt og lys. Bruges overvejende i aftentimerne i kombination med terpener som myrcen.',
  },
  {
    cannabinoid: 'THCA',
    fullName: 'Tetrahydrocannabinolsyre (Rå syreform)',
    receptorTarget: 'TRPM8, PPAR-gamma agonisme; binder IKKE berusende på CB1',
    microDose: '5 – 15 mg / dag',
    standardDose: '15 – 35 mg / dag',
    highTier: '40 – 80 mg / dag',
    onsetWindow: '30 – 60 min',
    duration: '5 – 7 timer',
    notes:
      'Den rå, u-opvarmede forløber for THC. Besidder ingen euforiserende egenskaber så længe den ikke opvarmes over decarboxyleringspunktet.',
  },
];

export default function DosingTable() {
  const [selectedCannabinoid, setSelectedCannabinoid] = useState<CannabinoidType | 'ALL'>('ALL');
  const [dropsConcentration, setDropsConcentration] = useState<number>(10); // 10% = ca. 4 mg/dråbe
  const [targetMg, setTargetMg] = useState<number>(20);

  // Estimator: Standard 10 ml flaske har ca. 250 dråber.
  // 5% = 500 mg = ~2 mg pr. dråbe
  // 10% = 1000 mg = ~4 mg pr. dråbe
  // 15% = 1500 mg = ~6 mg pr. dråbe
  // 20% = 2000 mg = ~8 mg pr. dråbe
  const mgPerDrop = (dropsConcentration / 100) * 40; // 1 dråbe er ca. 0.04 ml -> 40 mg pr ml ved 100%
  const calculatedDrops = Math.max(1, Math.round(targetMg / mgPerDrop));

  const filtered =
    selectedCannabinoid === 'ALL'
      ? TIERS
      : TIERS.filter((t) => t.cannabinoid === selectedCannabinoid);

  return (
    <div className="bg-white rounded-2xl border border-[#E2E8F0] p-6 md:p-8 shadow-sm">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
        <div>
          <span className="text-[11px] uppercase tracking-widest text-[#6B8E6B] font-semibold">
            Reference og doseringstrin
          </span>
          <h2 className="text-2xl md:text-3xl font-light text-[#2D3748] tracking-tight font-serif mt-1">
            Milligram-referencetabel for fytocannabinoider
          </h2>
          <p className="text-sm text-[#718096] max-w-xl mt-2 leading-relaxed">
            Sammenlign standarddoseringsspænd for sekundære og primære cannabinoider. Dosis beregnes
            altid i milligram (mg) rent stof — ikke i antal dråber alene.
          </p>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => setSelectedCannabinoid('ALL')}
            className={`text-xs px-3 py-1.5 rounded-full transition font-medium ${
              selectedCannabinoid === 'ALL'
                ? 'bg-[#2D3748] text-white'
                : 'bg-[#FAF9F6] border border-[#E2E8F0] text-[#718096] hover:text-[#2D3748]'
            }`}
          >
            Alle
          </button>
          {TIERS.map((t) => (
            <button
              key={t.cannabinoid}
              type="button"
              onClick={() => setSelectedCannabinoid(t.cannabinoid)}
              className={`text-xs px-3 py-1.5 rounded-full transition font-medium ${
                selectedCannabinoid === t.cannabinoid
                  ? 'bg-[#2D3748] text-white'
                  : 'bg-[#FAF9F6] border border-[#E2E8F0] text-[#718096] hover:text-[#2D3748]'
              }`}
            >
              {t.cannabinoid}
            </button>
          ))}
        </div>
      </div>

      {/* Semantic HTML Comparison Table (Matti Phase 2.2 + SR-09 SSR Parity) */}
      <div className="overflow-x-auto mb-8 border border-[#E2E8F0] rounded-xl">
        <table className="w-full text-left text-xs border-collapse bg-white">
          <thead>
            <tr className="bg-[#FAF9F6] border-b border-[#E2E8F0] text-[#718096] uppercase tracking-wider text-[10px]">
              <th className="py-3 px-4 font-semibold">Cannabinoid</th>
              <th className="py-3 px-4 font-semibold">Mikrodosis</th>
              <th className="py-3 px-4 font-semibold">Standarddosis</th>
              <th className="py-3 px-4 font-semibold">Højt niveau</th>
              <th className="py-3 px-4 font-semibold">Virketid</th>
              <th className="py-3 px-4 font-semibold">Receptorprofil</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E2E8F0]">
            {filtered.map((item) => (
              <tr key={item.cannabinoid} className="hover:bg-[#FAF9F6]/60 transition-colors">
                <td className="py-3 px-4 font-semibold text-[#2D3748]">
                  {item.cannabinoid}{' '}
                  <span className="font-normal text-[#718096]">({item.fullName})</span>
                </td>
                <td className="py-3 px-4 text-[#2D3748] whitespace-nowrap">{item.microDose}</td>
                <td className="py-3 px-4 font-semibold text-[#2A3426] whitespace-nowrap">
                  {item.standardDose}
                </td>
                <td className="py-3 px-4 text-[#2D3748] whitespace-nowrap">{item.highTier}</td>
                <td className="py-3 px-4 text-[#4A5568] whitespace-nowrap">{item.duration}</td>
                <td className="py-3 px-4 text-[#718096]">{item.receptorTarget}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Interactive Micro-Calculator */}
      <div className="bg-[#FAF9F6] border border-[#E2E8F0] rounded-xl p-6">
        <h3 className="text-sm font-semibold text-[#2D3748] mb-1 flex items-center gap-2">
          <span>Olieberegner: fra milligram (mg) til dråber</span>
        </h3>
        <p className="text-xs text-[#718096] mb-4">
          Vælg styrken på din olie (% CBD/CBG) og dit ønskede mg-mål for at estimere antallet af dråber.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-end">
          <div>
            <label className="block text-[11px] font-semibold text-[#718096] uppercase mb-1.5">
              Oliestyrke i %
            </label>
            <select
              value={dropsConcentration}
              onChange={(e) => setDropsConcentration(Number(e.target.value))}
              className="w-full text-xs px-3 py-2 border border-[#E2E8F0] rounded-lg bg-white text-[#2D3748] focus:outline-none focus:border-[#2D3748]"
            >
              <option value={5}>5% olie (ca. 2 mg pr. dråbe)</option>
              <option value={10}>10% standard (ca. 4 mg pr. dråbe)</option>
              <option value={15}>15% olie (ca. 6 mg pr. dråbe)</option>
              <option value={20}>20% koncentrat (ca. 8 mg pr. dråbe)</option>
            </select>
          </div>

          <div>
            <label className="block text-[11px] font-semibold text-[#718096] uppercase mb-1.5">
              Mål: {targetMg} mg aktiv cannabinoid
            </label>
            <input
              type="range"
              min={5}
              max={60}
              step={5}
              value={targetMg}
              onChange={(e) => setTargetMg(Number(e.target.value))}
              className="w-full accent-[#2D3748]"
            />
            <div className="flex justify-between text-[10px] text-[#A0AEC0] mt-1">
              <span>5 mg</span>
              <span>30 mg</span>
              <span>60 mg</span>
            </div>
          </div>

          <div className="bg-white border border-[#E2E8F0] p-3 rounded-lg text-center">
            <span className="block text-[10px] uppercase tracking-wider text-[#718096]">
              Estimeret dosering
            </span>
            <span className="text-xl font-bold text-[#2D3748]">
              {calculatedDrops} {calculatedDrops === 1 ? 'dråbe' : 'dråber'}
            </span>
            <span className="block text-[10px] text-[#6B8E6B] font-medium mt-0.5">
              ≈ {(calculatedDrops * mgPerDrop).toFixed(0)} mg aktiv (ca. {mgPerDrop.toFixed(1)} mg/dråbe)
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export type CannabinoidType = 'CBD' | 'CBG' | 'CBN' | 'THCA';

export interface DosingTier {
  cannabinoid: CannabinoidType;
  fullName: string;
  receptorTarget: string;
  microDose: string; // e.g. "5 - 15 mg"
  standardDose: string; // e.g. "20 - 40 mg"
  highTier: string; // e.g. "50 - 100 mg"
  onsetWindow: string; // e.g. "15 - 45 min"
  duration: string; // e.g. "4 - 8 timer"
  notes: string;
}

export interface TitrationStep {
  step: number;
  phase: string;
  days: string;
  dosingInstruction: string;
  focus: string;
  recommendation: string;
}

export interface ConsumptionMethod {
  id: 'sublingual' | 'oralt' | 'topikalt' | 'inhalation';
  name: string;
  subtitle: string;
  onsetTime: string;
  bioavailability: string;
  duration: string;
  firstPassMetabolism: boolean;
  systemicAbsorption: boolean;
  idealFor: string;
  physiologicalMechanism: string;
  carrierRelevance: string;
}

export interface BioavailabilityComparison {
  carrier: string;
  lipidType: string;
  absorptionRate: string;
  stability: string;
  useCase: string;
}

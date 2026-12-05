export type SlideSectionId =
  | 'vision'
  | 'foundation'
  | 'strategy'
  | 'campus'
  | 'impact'
  | 'partnership';

export interface SlideSectionMeta {
  id: SlideSectionId;
  label: string;
  startSlide: number;
}

export interface InvestmentLineItem {
  id: string;
  category: string;
  phase: 'Phase 1' | 'Phase 2' | 'Phase 3' | 'Phase 4' | 'Cross-Phase';
  fundingStream: boolean;
  amountLsl: number | null;
  amountUsd?: number | null;
  benchmarkNote: string;
}

export interface KpiMetricItem {
  id: string;
  label: string;
  unit: string;
  targetValue: string;
  benchmarkRange: string;
  status: 'to_be_confirmed' | 'confirmed_target';
  notes: string;
}

export interface PresentationEditableState {
  investmentLines: InvestmentLineItem[];
  kpis: KpiMetricItem[];
  institutionContact: string;
  proposalDate: string;
  practicalPhotoMain?: string;
  practicalPhotoSecondary?: string;
}

export interface SlideDefinition {
  number: number;
  section: SlideSectionId;
  kicker: string;
  headline: string;
  centralMessage: string;
  theme: 'navy' | 'light' | 'photo-dark';
  speakerNotes: {
    talkingPoints: string[];
    assumptionsAndEvidence: string[];
    afreximbankRelevance: string;
  };
}

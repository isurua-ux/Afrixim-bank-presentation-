import type {
  InvestmentLineItem,
  KpiMetricItem,
  PresentationEditableState,
} from '../data/presentationTypes';

export const STORAGE_KEY = 'qiotaa_afreximbank_deck_state_v1';

export const DEFAULT_INVESTMENT_LINES: InvestmentLineItem[] = [
  {
    id: 'land_site',
    category: 'Land & Site Development',
    phase: 'Phase 1',
    fundingStream: true,
    amountLsl: null,
    benchmarkNote: 'Utilities, grading, perimeter security, internal roads (Ha Tetsane / Maseru site)',
  },
  {
    id: 'campus_construction',
    category: 'Campus Construction & Academic Infrastructure',
    phase: 'Phase 1',
    fundingStream: true,
    amountLsl: null,
    benchmarkNote: 'Academic & Administration Centre, lecture halls, library & digital learning core',
  },
  {
    id: 'manufacturing_training',
    category: 'Apparel Manufacturing Training Facilities',
    phase: 'Phase 2',
    fundingStream: true,
    amountLsl: null,
    benchmarkNote: 'Pilot industrial production floor, cutting tables, finishing & QA lines',
  },
  {
    id: 'machinery_equipment',
    category: 'Sewing Machinery & Technical Equipment',
    phase: 'Phase 2',
    fundingStream: true,
    amountLsl: null,
    benchmarkNote: 'Industrial lockstitch, overlock, specialised automation & IE work-study rigs',
  },
  {
    id: 'digital_labs',
    category: 'Digital Technology & 3D Garment Laboratories',
    phase: 'Phase 2',
    fundingStream: true,
    amountLsl: null,
    benchmarkNote: 'CAD/CAM plotters, Browzwear VStitcher workstations & smart analytics suite',
  },
  {
    id: 'textile_testing',
    category: 'Textile Testing & Quality Assurance Laboratory',
    phase: 'Phase 2',
    fundingStream: true,
    amountLsl: null,
    benchmarkNote: 'Tensile strength, colourfastness, shrinkage & fabric inspection equipment',
  },
  {
    id: 'student_accommodation',
    category: 'Student Accommodation & International Centre',
    phase: 'Phase 3',
    fundingStream: true,
    amountLsl: null,
    benchmarkNote: 'Regional residential blocks, dining hall, student commons & international office',
  },
  {
    id: 'academic_institutional',
    category: 'Academic Curriculum & Institutional Development',
    phase: 'Cross-Phase',
    fundingStream: true,
    amountLsl: null,
    benchmarkNote: 'Accreditation alignment, faculty recruitment, governance & international partnerships',
  },
  {
    id: 'scholarships',
    category: 'Regional & Needs-Based Student Scholarships',
    phase: 'Cross-Phase',
    fundingStream: true,
    amountLsl: null,
    benchmarkNote: 'Targeted merit & female-participation bursaries across SADC & AfCFTA corridors',
  },
  {
    id: 'working_capital',
    category: 'Initial Working Capital & Operations Reserve',
    phase: 'Cross-Phase',
    fundingStream: true,
    amountLsl: null,
    benchmarkNote: 'Launch staffing, consumables, maintenance reserve & ramp-up liquidity buffer',
  },
];

export const DEFAULT_KPIS: KpiMetricItem[] = [
  {
    id: 'annual_enrolment',
    label: 'Annual Student Enrolment',
    unit: 'students / yr',
    targetValue: '',
    benchmarkRange: 'Benchmark: 350–600 by Yr 5 (subject to campus phase)',
    status: 'to_be_confirmed',
    notes: 'Scaled progressively across Phases 1–3 residential and commuter capacity.',
  },
  {
    id: 'total_graduates',
    label: 'Cumulative 5-Year Graduates',
    unit: 'graduates',
    targetValue: '',
    benchmarkRange: 'Benchmark: 1,200–2,000 by 2030',
    status: 'to_be_confirmed',
    notes: 'Includes Certificate, Diploma, and executive industry upskilling cohorts.',
  },
  {
    id: 'female_participation',
    label: 'Female Student Participation',
    unit: '% share',
    targetValue: '',
    benchmarkRange: 'Benchmark: >= 60% target share',
    status: 'to_be_confirmed',
    notes: 'Reflects textile workforce demographics and leadership advancement goals.',
  },
  {
    id: 'international_enrolment',
    label: 'International Student Share',
    unit: '% of cohort',
    targetValue: '',
    benchmarkRange: 'Benchmark: 25%–35% by Yr 5',
    status: 'to_be_confirmed',
    notes: 'Contingent on Phase 3 student accommodation & visa facilitation.',
  },
  {
    id: 'countries_represented',
    label: 'African Countries Represented',
    unit: 'nations',
    targetValue: '',
    benchmarkRange: 'Benchmark: 8–12 SADC & AfCFTA states',
    status: 'to_be_confirmed',
    notes: 'Anchored in SADC priority markets expanding continentally.',
  },
  {
    id: 'industry_partnerships',
    label: 'Active Industry Partnerships',
    unit: 'partners',
    targetValue: '',
    benchmarkRange: 'Benchmark: 20–35 manufacturers & tech firms',
    status: 'to_be_confirmed',
    notes: 'Includes Duty Free Sourcing ecosystem and regional apparel factories.',
  },
  {
    id: 'graduate_employment',
    label: 'Graduate Employment / Placement Rate',
    unit: '% within 6 mo',
    targetValue: '',
    benchmarkRange: 'Benchmark: >= 80% verified placement',
    status: 'to_be_confirmed',
    notes: 'Tracked via audited graduate tracer surveys within 6 months of completion.',
  },
  {
    id: 'scholarship_recipients',
    label: 'Scholarship Recipients Supported',
    unit: 'scholars',
    targetValue: '',
    benchmarkRange: 'Benchmark: 20%–30% of total intake',
    status: 'to_be_confirmed',
    notes: 'Funded via development partner grants and corporate sponsorships.',
  },
  {
    id: 'training_programmes',
    label: 'Accredited & Technical Programmes',
    unit: 'programmes',
    targetValue: '',
    benchmarkRange: '6 active · 8–12 planned by Yr 5',
    status: 'to_be_confirmed',
    notes: 'Starts from QIOTAA’s 6 active certificate and diploma programmes.',
  },
  {
    id: 'industry_placements',
    label: 'Annual Practical Industry Placements',
    unit: 'placements / yr',
    targetValue: '',
    benchmarkRange: 'Benchmark: 100% of diploma & advanced learners',
    status: 'to_be_confirmed',
    notes: 'Embedded live factory rotations across Maseru and regional hubs.',
  },
];

export function resolveLineAmountLsl(line: Pick<InvestmentLineItem, 'amountLsl' | 'amountUsd'>): number | null {
  const candidate = line.amountLsl ?? line.amountUsd ?? null;
  if (typeof candidate !== 'number' || !Number.isFinite(candidate) || candidate === 0) {
    return null;
  }
  return candidate;
}

export function normalizeInvestmentLines(lines: InvestmentLineItem[]): InvestmentLineItem[] {
  return lines.map((line) => ({
    ...line,
    amountLsl: resolveLineAmountLsl(line),
  }));
}

export function createDefaultEditableState(): PresentationEditableState {
  return {
    investmentLines: DEFAULT_INVESTMENT_LINES.map((item) => ({ ...item })),
    kpis: DEFAULT_KPIS.map((item) => ({ ...item })),
    institutionContact: 'Ha Tetsane, Block 14B, Maseru, Lesotho',
    proposalDate: 'December 2026',
  };
}

export interface InvestmentSummary {
  totalConfirmedLsl: number;
  confirmedCount: number;
  totalLines: number;
  isFullyQuantified: boolean;
  allocations: Array<{
    id: string;
    category: string;
    amountLsl: number | null;
    sharePercent: number | null;
  }>;
  phaseTotals: Record<string, number>;
}

export function calculateInvestmentSummary(
  lines: InvestmentLineItem[]
): InvestmentSummary {
  let totalConfirmedLsl = 0;
  let confirmedCount = 0;
  const phaseTotals: Record<string, number> = {};

  for (const line of lines) {
    const amount = resolveLineAmountLsl(line);
    if (amount !== null) {
      totalConfirmedLsl += amount;
      confirmedCount += 1;
      phaseTotals[line.phase] = (phaseTotals[line.phase] ?? 0) + amount;
    }
  }

  const allocations = lines.map((line) => {
    const amount = resolveLineAmountLsl(line);
    const sharePercent =
      amount !== null && amount > 0 && totalConfirmedLsl > 0
        ? Math.round((amount / totalConfirmedLsl) * 1000) / 10
        : null;
    return {
      id: line.id,
      category: line.category,
      amountLsl: amount,
      sharePercent,
    };
  });

  return {
    totalConfirmedLsl,
    confirmedCount,
    totalLines: lines.length,
    isFullyQuantified: lines.length > 0 && confirmedCount === lines.length,
    allocations,
    phaseTotals,
  };
}

function formatMillionsDigits(amount: number): string | null {
  const abs = Math.abs(amount);
  if (abs < 1_000_000) {
    return null;
  }
  const inMillions = abs / 1_000_000;
  const roundedTwoDecimals = Math.round(inMillions * 100) / 100;
  if (Math.abs(roundedTwoDecimals * 1_000_000 - abs) > 1) {
    return null;
  }
  const formatted = Number.isInteger(roundedTwoDecimals)
    ? String(roundedTwoDecimals)
    : String(roundedTwoDecimals);
  return `${amount < 0 ? '-' : ''}${formatted}M`;
}

export function formatLslFull(amount: number): string {
  const sign = amount < 0 ? '-' : '';
  const absFormatted = new Intl.NumberFormat('en-US', {
    maximumFractionDigits: 0,
  }).format(Math.abs(amount));
  return `LSL ${sign}${absFormatted}`;
}

export function formatLslOrPlaceholder(
  amount: number | null,
  placeholderText = 'TO BE DETERMINED'
): string {
  if (typeof amount !== 'number' || !Number.isFinite(amount) || amount === 0) {
    return placeholderText;
  }
  const millions = formatMillionsDigits(amount);
  if (millions !== null) {
    return `LSL ${millions}`;
  }
  return formatLslFull(amount);
}

export function formatLslForInput(amount: number | null): string {
  if (typeof amount !== 'number' || !Number.isFinite(amount) || amount === 0) {
    return '';
  }
  const millions = formatMillionsDigits(amount);
  if (millions !== null) {
    return millions;
  }
  return String(Math.round(amount));
}

export function parseLslInput(raw: string): number | null {
  const trimmed = raw.trim();
  if (!trimmed) {
    return null;
  }

  let normalized = trimmed
    .replace(/lsl/gi, '')
    .replace(/\$/g, '')
    .replace(/,/g, '')
    .trim();

  if (!normalized) {
    return null;
  }

  let sign = 1;
  if (normalized.startsWith('-')) {
    sign = -1;
    normalized = normalized.slice(1).trim();
  } else if (normalized.startsWith('+')) {
    normalized = normalized.slice(1).trim();
  }

  const match = normalized.match(
    /^(\d+(?:\.\d+)?)\s*(millions?|m|billions?|b|thousands?|k)?$/i
  );
  if (!match) {
    return null;
  }

  const base = Number(match[1]);
  if (!Number.isFinite(base) || base === 0) {
    return null;
  }

  const suffix = (match[2] ?? '').toLowerCase();
  let multiplier = 1;
  if (suffix.startsWith('m')) {
    multiplier = 1_000_000;
  } else if (suffix.startsWith('b')) {
    multiplier = 1_000_000_000;
  } else if (suffix.startsWith('k') || suffix.startsWith('t')) {
    multiplier = 1_000;
  }

  const result = Math.round(sign * base * multiplier);
  if (!Number.isFinite(result) || result === 0) {
    return null;
  }
  return result;
}

export function countPopulatedKpis(kpis: KpiMetricItem[]): number {
  return kpis.filter((kpi) => kpi.targetValue.trim().length > 0).length;
}

export function clampSlideIndex(index: number, totalSlides: number): number {
  if (totalSlides <= 0) return 0;
  if (!Number.isFinite(index)) return 0;
  return Math.min(Math.max(Math.trunc(index), 0), totalSlides - 1);
}

import React, { useState } from 'react';
import {
  Award,
  Briefcase,
  Building2,
  Cpu,
  Factory,
  Globe2,
  GraduationCap,
  Handshake,
  Home,
  Landmark,
  Layers,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Users,
} from 'lucide-react';
import type { PresentationEditableState } from '../../data/presentationTypes';
import { PRESENTATION_IMAGES } from '../../data/slidesData';
import {
  calculateInvestmentSummary,
  formatLslOrPlaceholder,
  resolveLineAmountLsl,
} from '../../utils/financialModel';
import { AfricaMapVisual } from '../AfricaMapVisual';
import { CampusMasterPlanVisual, SustainabilityModelDiagram } from '../SlideVisuals';
import { assetUrl } from '../../utils/assetUrl';

interface Slides13to25Props {
  slideNumber: number;
  editableState: PresentationEditableState;
  isPresenting: boolean;
  onOpenEditor: (focusTab: 'investment' | 'kpis' | 'photos') => void;
}

const ROADMAP_YEARS = [
  {
    year: '2026',
    phase: 'Year 1 · Foundation',
    tag: 'Institutional Strengthening',
    items: [
      'Strengthen institutional capacity & academic governance',
      'Expand existing certificate & diploma programmes',
      'Develop domestic & international academic partnerships',
      'Strengthen practical factory-floor training modules',
      'Upgrade interim learning infrastructure at Ha Tetsane',
      'Establish audited performance & graduate tracking systems',
    ],
  },
  {
    year: '2027',
    phase: 'Year 2 · Expansion',
    tag: 'Technical & Regional Readiness',
    items: [
      'Introduce additional specialised apparel qualifications',
      'Expand technical sewing, CAD & quality laboratories',
      'Scale student enrolment capacity sustainably',
      'Launch advanced digital & 3D apparel technology training',
      'Broaden employer & factory industry partnerships',
      'Initiate targeted SADC regional student recruitment',
    ],
  },
  {
    year: '2028',
    phase: 'Year 3 · Campus Development',
    tag: 'Conditional on Financing',
    items: [
      'Develop main Maseru campus infrastructure (subject to financing)',
      'Establish modern apparel manufacturing training factory',
      'Commission digital 3D apparel & testing laboratories',
      'Construct on-campus student accommodation blocks',
      'Strengthen cross-border SADC & continental recruitment',
    ],
  },
  {
    year: '2029',
    phase: 'Year 4 · Regional Recognition',
    tag: 'Southern African Hub',
    items: [
      'Expand Southern African student intake across SADC corridors',
      'Introduce advanced industrial engineering & management tracks',
      'Deepen international university & tech-partner alliances',
      'Build regional factory-training & consultancy networks',
      'Strengthen verified graduate employment pathways',
    ],
  },
  {
    year: '2030',
    phase: 'Year 5 · Continental Ambition',
    tag: 'Centre of Excellence',
    items: [
      'Establish QIOTAA as a recognised African Centre of Excellence',
      'Serve student cohorts from multiple African nations',
      'Expand global technology & research collaborations',
      'Drive applied apparel industry research & SME incubation',
      'Achieve diversified long-term operational sustainability',
    ],
  },
];

export const Slides13to25: React.FC<Slides13to25Props> = ({
  slideNumber,
  editableState,
  isPresenting,
  onOpenEditor,
}) => {
  const [selectedYearIdx, setSelectedYearIdx] = useState<number>(0);

  const investmentSummary = calculateInvestmentSummary(editableState.investmentLines);

  switch (slideNumber) {
    case 13: {
      const activeYear = ROADMAP_YEARS[selectedYearIdx] ?? ROADMAP_YEARS[0];
      const progressPct = ((selectedYearIdx + 1) / ROADMAP_YEARS.length) * 100;
      const yearColors = ['#0284C7', '#059669', '#A80F14', '#D97706', '#C69B3D'];

      return (
        <div className="flex flex-col justify-between h-full gap-4">
          {/* Interactive 5-stage timeline bar */}
          <div className="bg-white border border-slate-200 border-t-4 border-t-[#A80F14] rounded-xl p-4 shadow-md">
            <div className="relative h-2 bg-slate-100 rounded-full mb-3.5 overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-[#0284C7] via-[#A80F14] to-[#C69B3D] transition-all duration-300"
                style={{ width: `${progressPct}%` }}
              />
            </div>

            <div className="grid grid-cols-5 gap-2.5">
              {ROADMAP_YEARS.map((yr, idx) => {
                const isSelected = idx === selectedYearIdx;
                return (
                  <button
                    key={yr.year}
                    type="button"
                    onClick={() => setSelectedYearIdx(idx)}
                    style={{
                      borderTopWidth: '3px',
                      borderTopColor: yearColors[idx],
                    }}
                    className={`text-left rounded-lg p-3 border transition-all ${
                      isSelected
                        ? 'bg-[#061E44] border-[#061E44] text-white shadow-md'
                        : 'bg-slate-50 border-slate-200 text-[#061E44] hover:bg-slate-100'
                    }`}
                  >
                    <p
                      className={`font-mono-tabular text-xs font-bold ${
                        isSelected ? 'text-[#FDE68A]' : 'text-[#A80F14]'
                      }`}
                    >
                      {yr.year}
                    </p>
                    <p className="text-xs font-bold mt-0.5 leading-tight">{yr.phase}</p>
                    <p className={`text-[10px] mt-1 ${isSelected ? 'text-slate-300' : 'text-slate-500'}`}>
                      {yr.tag}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-12 gap-4 flex-1 min-h-0">
            <div className="col-span-12 md:col-span-5 bg-white text-[#061E44] border-t-4 border-t-[#C69B3D] rounded-xl p-5 flex flex-col justify-between shadow-lg">
              <div>
                <p className="text-[11px] font-mono-tabular uppercase tracking-wider text-[#A80F14] font-semibold">
                  Selected Milestone Horizon · {activeYear.year}
                </p>
                <h3 className="font-display font-bold text-2xl text-[#061E44] mt-1">
                  {activeYear.phase}
                </h3>
                <p className="text-xs font-semibold text-[#0284C7] mt-0.5">{activeYear.tag}</p>

                {/* 5-Year Progressive Capacity Ramp-Up Chart */}
                <div className="mt-3 bg-slate-50 border border-slate-200 rounded-lg p-3">
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <p className="text-[9px] font-mono-tabular uppercase tracking-wider text-slate-500 font-semibold">
                      Institutional Capacity Ramp-Up (2026–2030)
                    </p>
                    <span className="text-[9px] font-mono-tabular font-semibold text-[#059669]">
                      5-Stage Growth ↗
                    </span>
                  </div>

                  <div className="relative h-20 pt-2">
                    {/* Subtle horizontal reference gridlines */}
                    <div className="absolute inset-x-0 top-2 bottom-0 flex flex-col justify-between pointer-events-none">
                      <div className="border-t border-dashed border-slate-200" />
                      <div className="border-t border-dashed border-slate-200" />
                      <div className="border-t border-slate-300" />
                    </div>

                    {/* Dedicated bar track (no sibling text inside bars so flex-shrink never flattens taller years) */}
                    <div className="relative z-10 grid grid-cols-5 gap-2.5 h-full items-end px-1">
                      {ROADMAP_YEARS.map((yr, idx) => {
                        const barHeights = ['20%', '36%', '56%', '78%', '100%'];
                        const active = idx === selectedYearIdx;
                        return (
                          <button
                            key={yr.year}
                            type="button"
                            onClick={() => setSelectedYearIdx(idx)}
                            aria-label={`Select ${yr.year} (${yr.phase})`}
                            aria-pressed={active}
                            className="h-full flex items-end justify-center group cursor-pointer focus:outline-none"
                          >
                            <div
                              className={`w-full rounded-t-md transition-all duration-300 relative ${
                                active ? 'ring-2 ring-[#061E44]/25 shadow-sm' : 'group-hover:opacity-85'
                              }`}
                              style={{
                                height: barHeights[idx],
                                backgroundColor: yearColors[idx],
                                opacity: active ? 1 : 0.6,
                              }}
                            >
                              <span
                                className="absolute -top-3.5 left-1/2 -translate-x-1/2 text-[8px] font-mono-tabular font-bold whitespace-nowrap"
                                style={{ color: active ? '#061E44' : '#64748B' }}
                              >
                                S{idx + 1}
                              </span>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Separate X-Axis Year & Milestone Row */}
                  <div className="grid grid-cols-5 gap-2.5 px-1 mt-1.5">
                    {ROADMAP_YEARS.map((yr, idx) => {
                      const stageShort = ['Core', 'Ready', 'Campus', 'SADC', 'Hub'];
                      const active = idx === selectedYearIdx;
                      return (
                        <div key={`axis-${yr.year}`} className="text-center">
                          <span
                            className={`block text-[10px] font-mono-tabular font-bold ${
                              active ? 'text-[#061E44]' : 'text-slate-600'
                            }`}
                          >
                            {yr.year}
                          </span>
                          <span className="block text-[8px] font-mono-tabular uppercase tracking-wide text-slate-400">
                            {stageShort[idx]}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
              <p className="text-[11px] text-slate-600 leading-relaxed border-t border-slate-200 pt-2.5">
                Sequenced governance: Years 1–2 consolidate institutional readiness and feasibility before Year 3 capital construction (subject to financing).
              </p>
            </div>

            <div className="col-span-12 md:col-span-7 bg-white text-[#061E44] border border-slate-200 rounded-xl p-5 flex flex-col justify-center shadow-lg">
              <p className="text-[11px] font-mono-tabular uppercase tracking-wider text-[#059669] font-semibold mb-3">
                Key Strategic Deliverables ({activeYear.year})
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {activeYear.items.map((item, idx) => (
                  <div
                    key={item}
                    className="bg-slate-50 border border-slate-200 border-l-4 rounded-lg p-3 flex items-start gap-2.5"
                    style={{ borderLeftColor: yearColors[selectedYearIdx] }}
                  >
                    <span
                      className="text-[11px] font-mono-tabular font-bold shrink-0"
                      style={{ color: yearColors[selectedYearIdx] }}
                    >
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span className="text-xs font-medium text-[#061E44] leading-snug">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      );
    }

    case 14:
      return <CampusMasterPlanVisual />;

    case 15:
      return (
        <div className="grid grid-cols-12 gap-5 h-full items-stretch">
          <div className="col-span-12 md:col-span-8 grid grid-cols-2 gap-3 content-stretch">
            {[
              {
                phase: 'Phase 01',
                title: 'Core Infrastructure',
                items: [
                  'Academic lecture & studio buildings',
                  'Administration & governance centre',
                  'Essential foundation training laboratories',
                  'Site utilities, power & campus roads',
                ],
                riskNote: 'Establishes accredited campus core',
              },
              {
                phase: 'Phase 02',
                title: 'Technical Excellence',
                items: [
                  'Apparel manufacturing training factory',
                  'Industrial sewing & floor-mgmt labs',
                  'CAD & 3D digital apparel laboratories',
                  'Textile testing & QA metrology lab',
                ],
                riskNote: 'Unlocks B2B corporate training revenue',
              },
              {
                phase: 'Phase 03',
                title: 'International Student Facilities',
                items: [
                  'On-campus student accommodation blocks',
                  'International student welcome centre',
                  'Library & digital learning commons',
                  'Student dining, sports & recreation',
                ],
                riskNote: 'Enables SADC cross-border intake',
              },
              {
                phase: 'Phase 04',
                title: 'Innovation & Regional Expansion',
                items: [
                  'Smart manufacturing & AI laboratories',
                  'Applied apparel industry research centre',
                  'SME business incubation centre',
                  'Conference & industry summit hub',
                ],
                riskNote: 'Cements continental centre of excellence',
              },
            ].map((p) => (
              <div
                key={p.phase}
                className="bg-white border border-slate-200 rounded-xl p-4 flex flex-col justify-between"
              >
                <div>
                  <p className="text-[10px] font-mono-tabular uppercase tracking-wider text-[#C69B3D] font-semibold">
                    {p.phase}
                  </p>
                  <h3 className="font-display font-bold text-base text-[#09172E] mt-0.5">
                    {p.title}
                  </h3>
                  <ul className="mt-2.5 space-y-1.5">
                    {p.items.map((item) => (
                      <li key={item} className="text-xs text-slate-700 leading-snug">
                        · {item}
                      </li>
                    ))}
                  </ul>
                </div>
                <p className="text-[11px] font-medium text-[#3B82C4] pt-2.5 mt-2 border-t border-slate-100">
                  {p.riskNote}
                </p>
              </div>
            ))}
          </div>

          <div className="col-span-12 md:col-span-4 flex flex-col gap-3">
            <div className="relative flex-1 rounded-xl overflow-hidden border border-slate-200">
              <img
                src={PRESENTATION_IMAGES.accommodationQuad}
                alt="Proposed Phase 3 student accommodation and international student commons"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#061022]/85 via-transparent to-transparent" />
              <div className="absolute bottom-3 left-3 right-3 text-white">
                <p className="text-[10px] font-mono-tabular uppercase tracking-wider text-[#D9B35F]">
                  Proposed Residence Concept
                </p>
                <p className="text-xs mt-0.5">Phase 3 residential commons for regional cohorts</p>
              </div>
            </div>
            <div className="bg-[#09172E] text-white rounded-xl p-4">
              <p className="text-[11px] font-mono-tabular uppercase tracking-wider text-[#D9B35F]">
                Phased Risk Mitigation
              </p>
              <p className="text-xs text-slate-200 mt-1.5 leading-relaxed">
                Modular capital tranches match physical build-out to verified enrolment and industry absorption, preventing idle capacity.
              </p>
            </div>
          </div>
        </div>
      );

    case 16:
      return (
        <div className="grid grid-cols-12 gap-5 h-full items-stretch min-h-0">
          <div className="col-span-12 md:col-span-7 h-full min-h-0">
            <AfricaMapVisual mode="recruitment" />
          </div>

          <div className="col-span-12 md:col-span-5 flex flex-col gap-2.5 min-h-0 h-full">
            <div className="bg-white text-[#061E44] border-t-4 border-t-[#A80F14] rounded-xl p-3.5 shadow-md shrink-0">
              <p className="text-[10px] font-mono-tabular uppercase tracking-wider text-[#A80F14] font-semibold">
                Priority SADC &amp; Continental Catchment
              </p>
              <div className="grid grid-cols-2 gap-x-3 gap-y-0.5 mt-1.5 text-[11px]">
                {[
                  { label: '01 · Lesotho (Host)', badge: 'text-[#A80F14] font-bold' },
                  { label: '02 · South Africa', badge: 'text-[#061E44] font-medium' },
                  { label: '03 · Botswana', badge: 'text-[#061E44] font-medium' },
                  { label: '04 · Eswatini', badge: 'text-[#061E44] font-medium' },
                  { label: '05 · Namibia', badge: 'text-[#061E44] font-medium' },
                  { label: '06 · Zimbabwe', badge: 'text-[#061E44] font-medium' },
                  { label: '07 · Zambia', badge: 'text-[#061E44] font-medium' },
                  { label: '08 · Malawi', badge: 'text-[#061E44] font-medium' },
                  { label: '09 · Mozambique', badge: 'text-[#061E44] font-medium' },
                  { label: '10 · Wider AfCFTA', badge: 'text-[#059669] font-semibold' },
                ].map((c) => (
                  <p key={c.label} className={`py-0.5 border-b border-slate-100 ${c.badge}`}>
                    {c.label}
                  </p>
                ))}
              </div>
            </div>

            <div className="bg-white text-[#061E44] border-t-4 border-t-[#C69B3D] rounded-xl p-3.5 flex-1 min-h-0 flex flex-col justify-between shadow-md">
              <p className="text-[10px] font-mono-tabular uppercase tracking-wider text-[#B4882D] font-semibold mb-1.5 shrink-0">
                7 Pillars of Regional Student Attraction
              </p>
              <div className="grid grid-cols-1 gap-1 flex-1 min-h-0 content-between">
                {[
                  { text: 'Targeted regional recruitment across SADC', Icon: Globe2, color: 'text-[#0284C7] bg-sky-50' },
                  { text: 'Merit & partner-backed scholarships', Icon: Award, color: 'text-[#B4882D] bg-amber-50' },
                  { text: 'Safe on-campus student accommodation', Icon: Home, color: 'text-[#059669] bg-emerald-50' },
                  { text: 'Industry-aligned accredited qualifications', Icon: GraduationCap, color: 'text-[#A80F14] bg-red-50' },
                  { text: 'Live factory floor industrial experience', Icon: Factory, color: 'text-[#A80F14] bg-red-50' },
                  { text: 'Structured employer career placement', Icon: Briefcase, color: 'text-[#059669] bg-emerald-50' },
                  { text: 'International university & tech alliances', Icon: Handshake, color: 'text-[#0284C7] bg-sky-50' },
                ].map((pillar) => {
                  const Icon = pillar.Icon;
                  return (
                    <div
                      key={pillar.text}
                      className="bg-slate-50 border border-slate-200 rounded-md px-2.5 py-1 flex items-center gap-2 text-[11px] text-[#061E44] font-medium"
                    >
                      <div className={`w-5 h-5 rounded flex items-center justify-center shrink-0 ${pillar.color}`}>
                        <Icon className="w-3 h-3" />
                      </div>
                      <span className="truncate">{pillar.text}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      );

    case 17:
      return (
        <div className="flex flex-col justify-between h-full gap-4">
          <div className="grid grid-cols-5 gap-3 flex-1 items-stretch">
            {[
              {
                num: '01',
                title: 'Skills',
                detail: 'Develop technically competent technicians, engineers, and merchandisers.',
                top: 'border-t-[#0284C7]',
                iconBg: 'bg-sky-50 text-[#0284C7]',
                Icon: GraduationCap,
              },
              {
                num: '02',
                title: 'Employment',
                detail: 'Create direct career pathways into formal export apparel factories.',
                top: 'border-t-[#059669]',
                iconBg: 'bg-emerald-50 text-[#059669]',
                Icon: Briefcase,
              },
              {
                num: '03',
                title: 'Productivity',
                detail: 'Lift line efficiency, SMV adherence, and first-pass quality yields.',
                top: 'border-t-[#A80F14]',
                iconBg: 'bg-red-50 text-[#A80F14]',
                Icon: TrendingUp,
              },
              {
                num: '04',
                title: 'Entrepreneurship',
                detail: 'Incubate graduates launching garment SMEs, sampling units, and brands.',
                top: 'border-t-[#C69B3D]',
                iconBg: 'bg-amber-50 text-[#B4882D]',
                Icon: Sparkles,
              },
              {
                num: '05',
                title: 'Regional Dev.',
                detail: 'Strengthen SADC and continental textile-to-garment value chains.',
                top: 'border-t-[#061E44]',
                iconBg: 'bg-slate-100 text-[#061E44]',
                Icon: Globe2,
              },
            ].map((card) => {
              const Icon = card.Icon;
              return (
                <div
                  key={card.title}
                  className={`bg-white border border-slate-200 border-t-4 ${card.top} rounded-xl p-4 flex flex-col justify-between shadow-sm`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-mono-tabular font-bold text-slate-400">
                        {card.num}
                      </span>
                      <div className={`w-9 h-9 rounded-lg flex items-center justify-center ${card.iconBg}`}>
                        <Icon className="w-4 h-4" />
                      </div>
                    </div>
                    <h3 className="font-display font-bold text-lg text-[#061E44] mt-3">
                      {card.title}
                    </h3>
                  </div>
                  <p className="text-xs text-slate-600 mt-3 leading-relaxed border-t border-slate-100 pt-3">
                    {card.detail}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="bg-white border border-slate-200 border-l-4 border-l-[#A80F14] rounded-xl p-4 shadow-sm">
            <p className="text-[11px] font-mono-tabular uppercase tracking-wider text-[#A80F14] font-semibold mb-2.5">
              Industrial Transformation Value Chain
            </p>
            <div className="grid grid-cols-6 gap-2 items-center">
              {[
                { label: 'Education', bg: 'bg-[#061E44] text-white' },
                { label: 'Technical Skills', bg: 'bg-[#0284C7] text-white' },
                { label: 'Formal Employment', bg: 'bg-[#059669] text-white' },
                { label: 'Factory Productivity', bg: 'bg-[#C69B3D] text-[#04132E]' },
                { label: 'Export Competitiveness', bg: 'bg-[#A80F14] text-white' },
                { label: 'Economic Development', bg: 'bg-gradient-to-r from-[#A80F14] to-[#C69B3D] text-white' },
              ].map((step, idx) => (
                <div
                  key={step.label}
                  className={`${step.bg} rounded-lg px-2.5 py-3 text-center shadow-sm`}
                >
                  <p className="text-[10px] font-mono-tabular opacity-80">STEP 0{idx + 1}</p>
                  <p className="text-xs font-bold mt-0.5 leading-tight">{step.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      );

    case 18: {
      const kpiVisualMeta: Record<
        string,
        {
          benchmarkFigure: string;
          horizonNote: string;
          topAccent: string;
          iconTint: string;
          Icon: React.ComponentType<{ className?: string }>;
        }
      > = {
        annual_enrolment: {
          benchmarkFigure: '350–600',
          horizonNote: 'Yr 5 campus capacity',
          topAccent: '#A80F14',
          iconTint: 'text-[#FCA5A5] bg-[#A80F14]/20',
          Icon: Users,
        },
        total_graduates: {
          benchmarkFigure: '1,200–2,000',
          horizonNote: 'Cumulative by 2030',
          topAccent: '#D9B35F',
          iconTint: 'text-[#FDE68A] bg-[#C69B3D]/20',
          Icon: GraduationCap,
        },
        female_participation: {
          benchmarkFigure: '≥ 60%',
          horizonNote: 'Target cohort share',
          topAccent: '#10B981',
          iconTint: 'text-[#6EE7B7] bg-[#059669]/20',
          Icon: ShieldCheck,
        },
        international_enrolment: {
          benchmarkFigure: '25%–35%',
          horizonNote: 'SADC & continental mix',
          topAccent: '#38BDF8',
          iconTint: 'text-[#7DD3FC] bg-[#0284C7]/20',
          Icon: Globe2,
        },
        countries_represented: {
          benchmarkFigure: '8–12',
          horizonNote: 'SADC & AfCFTA states',
          topAccent: '#D9B35F',
          iconTint: 'text-[#FDE68A] bg-[#C69B3D]/20',
          Icon: Landmark,
        },
        industry_partnerships: {
          benchmarkFigure: '20–35',
          horizonNote: 'Manufacturers & tech firms',
          topAccent: '#38BDF8',
          iconTint: 'text-[#7DD3FC] bg-[#0284C7]/20',
          Icon: Handshake,
        },
        graduate_employment: {
          benchmarkFigure: '≥ 80%',
          horizonNote: 'Audited 6-month tracer',
          topAccent: '#10B981',
          iconTint: 'text-[#6EE7B7] bg-[#059669]/20',
          Icon: Briefcase,
        },
        scholarship_recipients: {
          benchmarkFigure: '20%–30%',
          horizonNote: 'Bursary-funded intake',
          topAccent: '#D9B35F',
          iconTint: 'text-[#FDE68A] bg-[#C69B3D]/20',
          Icon: Award,
        },
        training_programmes: {
          benchmarkFigure: '6 → 12',
          horizonNote: '6 active · up to 12 Yr 5',
          topAccent: '#A80F14',
          iconTint: 'text-[#FCA5A5] bg-[#A80F14]/20',
          Icon: Cpu,
        },
        industry_placements: {
          benchmarkFigure: '100%',
          horizonNote: 'Live factory rotations',
          topAccent: '#38BDF8',
          iconTint: 'text-[#7DD3FC] bg-[#0284C7]/20',
          Icon: Factory,
        },
      };

      return (
        <div className="h-full flex flex-col justify-between">
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3.5 flex-1 content-stretch">
            {editableState.kpis.map((kpi, idx) => {
              const hasTarget = kpi.targetValue.trim().length > 0;
              const meta = kpiVisualMeta[kpi.id] ?? {
                benchmarkFigure: 'TBD',
                horizonNote: kpi.benchmarkRange,
                topAccent: '#D9B35F',
                iconTint: 'text-[#FDE68A] bg-[#C69B3D]/20',
                Icon: TrendingUp,
              };
              const Icon = meta.Icon;
              const cardClasses = `text-left rounded-xl p-4 flex flex-col justify-between border transition-all duration-200 ${
                hasTarget
                  ? 'bg-gradient-to-b from-[#132D58] to-[#0B1D3B] border-[#D9B35F]/65 shadow-lg'
                  : 'bg-gradient-to-b from-[#10264C] to-[#091833] border-white/15 shadow-md'
              } ${
                !isPresenting
                  ? 'hover:border-[#D9B35F] hover:from-[#163466] hover:to-[#0D2144] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D9B35F]'
                  : ''
              }`;

              const cardBody = (
                <>
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[10px] font-mono-tabular uppercase tracking-wider text-[#93C5FD] font-semibold truncate">
                        {String(idx + 1).padStart(2, '0')} · {kpi.unit}
                      </span>
                      <div
                        className={`w-7 h-7 rounded-md flex items-center justify-center shrink-0 ${meta.iconTint}`}
                      >
                        <Icon className="w-3.5 h-3.5" />
                      </div>
                    </div>
                    <h3 className="font-display font-bold text-[14.5px] text-white leading-snug mt-2.5">
                      {kpi.label}
                    </h3>
                  </div>

                  <div className="my-3">
                    {hasTarget ? (
                      <>
                        <p className="font-display font-bold text-[28px] leading-none tracking-tight text-[#FDE68A] font-mono-tabular">
                          {kpi.targetValue}
                        </p>
                        <p className="text-[10px] font-mono-tabular uppercase tracking-wider text-emerald-300 font-semibold mt-2">
                          Confirmed Target
                        </p>
                      </>
                    ) : (
                      <>
                        <p className="font-display font-bold text-[26px] leading-none tracking-tight text-white font-mono-tabular">
                          {meta.benchmarkFigure}
                        </p>
                        <p className="text-[10px] font-mono-tabular uppercase tracking-wider text-[#D9B35F] font-semibold mt-2">
                          Benchmark · Target TBD
                        </p>
                      </>
                    )}
                  </div>

                  <div className="border-t border-white/12 pt-2.5">
                    <p className="text-[11px] text-slate-300 leading-snug">
                      {hasTarget ? kpi.benchmarkRange : meta.horizonNote}
                    </p>
                  </div>
                </>
              );

              if (!isPresenting) {
                return (
                  <button
                    key={kpi.id}
                    type="button"
                    onClick={() => onOpenEditor('kpis')}
                    aria-label={`Edit KPI target for ${kpi.label}`}
                    style={{ borderTopWidth: '3px', borderTopColor: meta.topAccent }}
                    className={cardClasses}
                  >
                    {cardBody}
                  </button>
                );
              }

              return (
                <div
                  key={kpi.id}
                  style={{ borderTopWidth: '3px', borderTopColor: meta.topAccent }}
                  className={cardClasses}
                >
                  {cardBody}
                </div>
              );
            })}
          </div>
        </div>
      );
    }

    case 19:
      return <SustainabilityModelDiagram />;

    case 20:
      return (
        <div className="flex flex-col justify-between h-full gap-3">
          <div className="flex items-center justify-between gap-4 bg-gradient-to-r from-[#061E44] via-[#132B54] to-[#A80F14] text-white rounded-xl px-4 py-2.5 shadow-sm">
            <div className="flex items-center gap-6">
              <div>
                <p className="text-[10px] font-mono-tabular uppercase tracking-wider text-[#FDE68A]">
                  Quantified Capital Lines
                </p>
                <p className="text-sm font-mono-tabular font-semibold">
                  {investmentSummary.confirmedCount} / {investmentSummary.totalLines} Costed
                </p>
              </div>
              <div>
                <p className="text-[10px] font-mono-tabular uppercase tracking-wider text-[#FDE68A]">
                  Total Confirmed Investment
                </p>
                <p className="text-sm font-mono-tabular font-semibold">
                  {investmentSummary.confirmedCount > 0
                    ? `${formatLslOrPlaceholder(investmentSummary.totalConfirmedLsl)}${
                        investmentSummary.isFullyQuantified ? '' : ' (Partial)'
                      }`
                    : 'TO BE DETERMINED'}
                </p>
              </div>
            </div>
            {!isPresenting && (
              <button
                type="button"
                onClick={() => onOpenEditor('investment')}
                className="px-3.5 py-1.5 text-xs font-semibold bg-[#C69B3D] text-[#04132E] rounded-md hover:bg-[#D9B35F] transition-colors shrink-0"
              >
                Edit Investment Figures
              </button>
            )}
          </div>

          <div className="grid grid-cols-12 gap-4 flex-1 min-h-0">
            <div className="col-span-12 md:col-span-7 bg-white border border-slate-200 rounded-xl p-3.5 overflow-hidden flex flex-col justify-between shadow-sm">
              <div className="grid grid-cols-1 gap-1.5">
                {editableState.investmentLines.map((line, i) => {
                  const alloc = investmentSummary.allocations[i];
                  const lineAmount = resolveLineAmountLsl(line);
                  return (
                    <div
                      key={line.id}
                      className="flex items-center justify-between gap-2 text-xs py-1.5 border-b border-slate-100 last:border-b-0"
                    >
                      <div className="flex items-center gap-2 min-w-0">
                        <span className="font-mono-tabular text-[10px] text-[#A80F14] font-semibold">
                          {String(i + 1).padStart(2, '0')}
                        </span>
                        <span className="font-medium text-[#061E44] truncate">{line.category}</span>
                      </div>
                      <div className="flex items-center gap-3 shrink-0 font-mono-tabular text-[11px]">
                        <span className="text-slate-500">{line.phase}</span>
                        <span
                          className={
                            lineAmount !== null
                              ? 'font-semibold text-[#061E44]'
                              : 'text-[#B4882D] font-medium'
                          }
                        >
                          {formatLslOrPlaceholder(lineAmount)}
                        </span>
                        {investmentSummary.allocations.some((a) => a.sharePercent !== null) && (
                          <span className="text-[#059669] font-semibold w-11 text-right">
                            {alloc?.sharePercent !== null ? `${alloc.sharePercent}%` : '—'}
                          </span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="col-span-12 md:col-span-5 bg-white border border-slate-200 border-t-4 border-t-[#C69B3D] rounded-xl p-4 flex flex-col justify-between shadow-sm">
              <div>
                <p className="text-[11px] font-mono-tabular uppercase tracking-wider text-[#A80F14] font-semibold">
                  Capital Allocation Visual
                </p>
                <p className="text-xs text-slate-600 mt-1">
                  Allocation percentages update live once independent QS &amp; equipment quotations are entered.
                </p>

                <div className="mt-4 space-y-2.5">
                  {editableState.investmentLines.slice(0, 6).map((line, idx) => {
                    const share = investmentSummary.allocations[idx]?.sharePercent;
                    const barColors = ['#A80F14', '#C69B3D', '#0284C7', '#059669', '#D97706', '#061E44'];
                    return (
                      <div key={line.id}>
                        <div className="flex justify-between text-[11px] text-slate-700 mb-1">
                          <span className="truncate pr-2 font-medium">{line.category}</span>
                          <span className="font-mono-tabular shrink-0 font-semibold">
                            {share !== null ? `${share}%` : 'TBD'}
                          </span>
                        </div>
                        <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                          <div
                            className="h-full rounded-full transition-all duration-300"
                            style={{
                              width: `${share !== null ? share : 0}%`,
                              backgroundColor: barColors[idx % barColors.length],
                            }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <p className="text-[11px] text-slate-500 pt-3 border-t border-slate-200">
                Strict Governance: Unverified CapEx lines remain marked TO BE DETERMINED pending joint technical feasibility.
              </p>
            </div>
          </div>
        </div>
      );

    case 21:
      return (
        <div className="grid grid-cols-12 gap-5 h-full items-stretch">
          <div className="col-span-12 md:col-span-8 grid grid-cols-2 gap-3 content-stretch">
            {[
              { n: '01', title: 'African Industrialisation', desc: 'Builds the supervisory and engineering base needed to scale factory output.', border: 'border-l-[#A80F14]', iconBg: 'bg-red-50 text-[#A80F14]', Icon: Factory },
              { n: '02', title: 'Manufacturing Development', desc: 'Complements hard-asset factory loans with operational line productivity.', border: 'border-l-[#C69B3D]', iconBg: 'bg-amber-50 text-[#B4882D]', Icon: TrendingUp },
              { n: '03', title: 'Intra-African Trade', desc: 'Connects African cotton, textiles, and apparel production across borders.', border: 'border-l-[#0284C7]', iconBg: 'bg-sky-50 text-[#0284C7]', Icon: Globe2 },
              { n: '04', title: 'Export Competitiveness', desc: 'Lifts quality, compliance, and 3D speed-to-market for global buyers.', border: 'border-l-[#059669]', iconBg: 'bg-emerald-50 text-[#059669]', Icon: Award },
              { n: '05', title: 'Human Capital Development', desc: 'Establishes enduring institutional training infrastructure in Africa.', border: 'border-l-[#A80F14]', iconBg: 'bg-red-50 text-[#A80F14]', Icon: GraduationCap },
              { n: '06', title: 'Youth & Women Employment', desc: 'Targets formal skilled careers and supervisory mobility for youth.', border: 'border-l-[#059669]', iconBg: 'bg-emerald-50 text-[#059669]', Icon: Users },
              { n: '07', title: 'Regional Integration', desc: 'Draws cohorts from SADC and wider AfCFTA member states into Lesotho.', border: 'border-l-[#0284C7]', iconBg: 'bg-sky-50 text-[#0284C7]', Icon: Handshake },
              { n: '08', title: 'Industrial Ecosystems', desc: 'Anchors R&D, testing labs, and SME incubation alongside active plants.', border: 'border-l-[#C69B3D]', iconBg: 'bg-amber-50 text-[#B4882D]', Icon: Cpu },
            ].map((item) => {
              const Icon = item.Icon;
              return (
                <div
                  key={item.n}
                  className={`bg-white text-[#061E44] border border-slate-200 border-l-4 ${item.border} rounded-xl p-3.5 flex items-start gap-3 shadow-md`}
                >
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 mt-0.5 ${item.iconBg}`}>
                    <Icon className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5">
                      <span className="text-[10px] font-mono-tabular font-bold text-slate-400">{item.n}</span>
                      <h3 className="text-xs font-bold text-[#061E44]">{item.title}</h3>
                    </div>
                    <p className="text-[11px] text-slate-600 mt-1 leading-snug">{item.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="col-span-12 md:col-span-4 bg-white text-[#061E44] border-t-4 border-t-[#A80F14] rounded-xl p-5 flex flex-col justify-between shadow-lg">
            <div>
              <p className="text-[11px] font-mono-tabular uppercase tracking-wider text-[#A80F14] font-semibold">
                The Complementary Capital Thesis
              </p>
              <h3 className="font-display font-bold text-xl text-[#061E44] mt-1.5 leading-snug">
                Physical Capacity Requires Human Capability
              </h3>
              <p className="text-xs text-slate-600 mt-2.5 leading-relaxed">
                Industrial parks and textile machinery only achieve optimal utilisation and debt-service resilience when backed by trained technicians, industrial engineers, and apparel merchandisers.
              </p>

              {/* Mandate Multiplier Visual */}
              <div className="mt-4 bg-slate-50 border border-slate-200 rounded-lg p-3">
                <svg viewBox="0 0 260 90" className="w-full h-20" aria-hidden="true">
                  <rect x="6" y="10" width="110" height="32" rx="6" fill="#061E44" />
                  <text x="61" y="25" textAnchor="middle" fill="#FDE68A" fontSize="8" fontWeight="700">DFI HARD CAPEX</text>
                  <text x="61" y="35" textAnchor="middle" fill="#CBD5E1" fontSize="6.5">Mills &amp; Industrial Parks</text>
                  <rect x="144" y="10" width="110" height="32" rx="6" fill="#A80F14" />
                  <text x="199" y="25" textAnchor="middle" fill="#FFFFFF" fontSize="8" fontWeight="700">QIOTAA TALENT</text>
                  <text x="199" y="35" textAnchor="middle" fill="#FECACA" fontSize="6.5">Supervisors &amp; Engineers</text>
                  <text x="130" y="30" textAnchor="middle" fill="#B4882D" fontSize="14" fontWeight="700">+</text>
                  <line x1="61" y1="42" x2="130" y2="56" stroke="#C69B3D" strokeWidth="1.5" />
                  <line x1="199" y1="42" x2="130" y2="56" stroke="#C69B3D" strokeWidth="1.5" />
                  <rect x="20" y="56" width="220" height="28" rx="6" fill="#059669" />
                  <text x="130" y="73" textAnchor="middle" fill="#FFFFFF" fontSize="8" fontWeight="700" letterSpacing="0.5">
                    COMPETITIVE EXPORT UTILISATION
                  </text>
                </svg>
              </div>
            </div>

            <div className="bg-amber-50 border border-amber-200 rounded-lg p-3 text-[11px] text-slate-700 leading-relaxed">
              <strong className="text-[#A80F14] block mb-0.5">Proposal Disclosure</strong>
              Presented strictly as an alignment proposal for Afreximbank evaluation; does not imply prior commitment.
            </div>
          </div>
        </div>
      );

    case 22:
      return (
        <div className="grid grid-cols-12 gap-5 h-full items-stretch">
          <div className="col-span-12 md:col-span-7 flex flex-col justify-between gap-2">
            <p className="text-[11px] font-mono-tabular uppercase tracking-wider text-[#A80F14] font-semibold">
              Proposed Five-Party Ecosystem Governance
            </p>
            {[
              {
                role: 'Afreximbank',
                tag: 'Potential Strategic Financing Partner',
                desc: 'Project preparation guidance, long-term development financing, and continental institutional stature.',
                highlight: true,
                iconBg: 'bg-[#C69B3D] text-[#04132E]',
                Icon: Landmark,
              },
              {
                role: 'QIOTAA',
                tag: 'Institutional Development & Operations',
                desc: 'Campus delivery, academic governance, industry-linked curricula, and measurable KPI reporting.',
                border: 'border-l-[#A80F14]',
                iconBg: 'bg-red-50 text-[#A80F14]',
                Icon: GraduationCap,
              },
              {
                role: 'Government & Education Stakeholders',
                tag: 'Enabling Environment & Accreditation',
                desc: 'National qualification alignment, SLITA cooperation, land/regulatory facilitation, and student visas.',
                border: 'border-l-[#059669]',
                iconBg: 'bg-emerald-50 text-[#059669]',
                Icon: ShieldCheck,
              },
              {
                role: 'Industry Partners',
                tag: 'Duty Free Sourcing & Regional Manufacturers',
                desc: 'Live factory training floors, industrial placements, technical mentorship, and graduate absorption.',
                border: 'border-l-[#0284C7]',
                iconBg: 'bg-sky-50 text-[#0284C7]',
                Icon: Factory,
              },
              {
                role: 'International Partners',
                tag: 'Global Knowledge & Technology Transfer',
                desc: '3D CAD platforms (e.g., proposed Browzwear integration), visiting faculty, and research linkages.',
                border: 'border-l-[#C69B3D]',
                iconBg: 'bg-amber-50 text-[#B4882D]',
                Icon: Globe2,
              },
            ].map((node) => {
              const Icon = node.Icon;
              return (
                <div
                  key={node.role}
                  className={`rounded-xl px-4 py-2.5 border flex items-center gap-3.5 shadow-sm ${
                    node.highlight
                      ? 'bg-gradient-to-r from-[#061E44] to-[#0E2B5C] text-white border-[#C69B3D]'
                      : `bg-white text-[#061E44] border-slate-200 border-l-4 ${node.border}`
                  }`}
                >
                  <div className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${node.iconBg}`}>
                    <Icon className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <h3 className="text-xs font-bold">{node.role}</h3>
                      <span
                        className={`text-[10px] font-mono-tabular ${
                          node.highlight ? 'text-[#FDE68A]' : 'text-[#A80F14] font-semibold'
                        }`}
                      >
                        · {node.tag}
                      </span>
                    </div>
                    <p
                      className={`text-[11px] mt-0.5 leading-snug ${
                        node.highlight ? 'text-slate-200' : 'text-slate-600'
                      }`}
                    >
                      {node.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="col-span-12 md:col-span-5 bg-white border border-slate-200 border-t-4 border-t-[#C69B3D] rounded-xl p-5 flex flex-col justify-between shadow-sm">
            <div>
              <p className="text-[11px] font-mono-tabular uppercase tracking-wider text-[#B4882D] font-semibold">
                Indicative Structuring Options for Discussion
              </p>
              <h3 className="font-display font-bold text-lg text-[#061E44] mt-1">
                Flexible Financing Mechanisms
              </h3>
              <div className="mt-3 space-y-2">
                {[
                  { text: 'Project Financing (ring-fenced campus cash flows)', color: 'bg-[#A80F14]' },
                  { text: 'Long-Term Infrastructure Financing', color: 'bg-[#0284C7]' },
                  { text: 'Development Financing (aligned to AfCFTA skills)', color: 'bg-[#059669]' },
                  { text: 'Blended Financing (concessional + commercial tranches)', color: 'bg-[#C69B3D]' },
                  { text: 'Strategic Institutional Partnership', color: 'bg-[#061E44]' },
                  { text: 'Co-Financing with Regional & Global DFIs', color: 'bg-[#059669]' },
                ].map((opt, idx) => (
                  <div
                    key={opt.text}
                    className="bg-slate-50 border border-slate-200 rounded-lg px-3 py-2.5 flex items-center gap-2.5 text-xs text-[#061E44] font-medium"
                  >
                    <span className={`w-6 h-5 rounded flex items-center justify-center font-mono-tabular text-[10px] text-white font-bold shrink-0 ${opt.color}`}>
                      0{idx + 1}
                    </span>
                    <span>{opt.text}</span>
                  </div>
                ))}
              </div>
            </div>
            <p className="text-[11px] text-slate-500 pt-3 border-t border-slate-200">
              All structures are proposed as exploratory options subject to Afreximbank credit appraisal.
            </p>
          </div>
        </div>
      );

    case 23: {
      const requestLines = editableState.investmentLines;
      const lineColors = ['#A80F14', '#C69B3D', '#0284C7', '#059669', '#D97706', '#A80F14', '#0284C7', '#059669', '#C69B3D', '#061E44'];

      return (
        <div className="grid grid-cols-12 gap-5 h-full items-stretch">
          <div className="col-span-12 md:col-span-7 bg-white text-[#061E44] border-t-4 border-t-[#A80F14] rounded-xl p-4 flex flex-col justify-between shadow-lg">
            <div>
              <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-slate-200">
                <div>
                  <p className="text-[11px] font-mono-tabular uppercase tracking-wider text-[#A80F14] font-semibold">
                    Formal Financing Proposal Categories ({investmentSummary.confirmedCount}/{investmentSummary.totalLines} Costed)
                  </p>
                  <p className="text-xs text-slate-600 mt-0.5">
                    QIOTAA seeks Afreximbank&apos;s strategic financial partnership across all 10 capital categories.
                  </p>
                </div>
                {!isPresenting && (
                  <button
                    type="button"
                    onClick={() => onOpenEditor('investment')}
                    className="px-3 py-1.5 text-[11px] font-semibold bg-[#A80F14] text-white rounded-md hover:bg-[#C4161C] transition-colors shrink-0"
                  >
                    Edit Amounts
                  </button>
                )}
              </div>

              <div className="mt-2.5 space-y-1.5">
                {requestLines.map((line, idx) => {
                  const lineAmount = resolveLineAmountLsl(line);
                  return (
                    <div
                      key={line.id}
                      className="flex items-center justify-between gap-3 py-1.5 px-3 bg-slate-50 border border-slate-200 border-l-4 rounded-lg text-xs"
                      style={{ borderLeftColor: lineColors[idx % lineColors.length] }}
                    >
                      <div className="flex items-center gap-2 min-w-0">
                        <span className="font-mono-tabular text-[10px] text-[#A80F14] font-semibold shrink-0">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <span className="font-semibold text-[#061E44] truncate">{line.category}</span>
                      </div>
                      <span
                        className={`font-mono-tabular shrink-0 ${
                          lineAmount !== null ? 'font-bold text-[#061E44]' : 'font-semibold text-[#B4882D]'
                        }`}
                      >
                        {formatLslOrPlaceholder(lineAmount)}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="mt-2.5 bg-gradient-to-r from-[#061E44] to-[#A80F14] text-white rounded-lg px-4 py-2.5 flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider">
                Total Investment Requirement
              </span>
              <span className="font-mono-tabular font-bold text-base text-[#FDE68A]">
                {investmentSummary.confirmedCount > 0
                  ? `${formatLslOrPlaceholder(investmentSummary.totalConfirmedLsl)}${
                      investmentSummary.isFullyQuantified ? '' : ' (Partial)'
                    }`
                  : 'TO BE DETERMINED'}
              </span>
            </div>
          </div>

          <div className="col-span-12 md:col-span-5 flex flex-col justify-between gap-3">
            <div className="bg-white text-[#061E44] border-t-4 border-t-[#C69B3D] rounded-xl p-5 flex-1 shadow-lg">
              <p className="text-[11px] font-mono-tabular uppercase tracking-wider text-[#B4882D] font-semibold">
                Immediate Engagement Request
              </p>
              <ul className="mt-3 space-y-2.5 text-xs">
                {[
                  { n: '01', text: 'Formal strategic engagement with Afreximbank teams', badge: 'bg-[#A80F14] text-white' },
                  { n: '02', text: 'Joint technical & feasibility assessment', badge: 'bg-[#0284C7] text-white' },
                  { n: '03', text: 'Guidance on optimal DFI financing instruments', badge: 'bg-[#C69B3D] text-[#04132E]' },
                  { n: '04', text: 'Support in structuring blended / co-financed capital', badge: 'bg-[#059669] text-white' },
                  { n: '05', text: 'Consideration of long-term institutional partnership', badge: 'bg-[#061E44] text-[#FDE68A]' },
                ].map((req) => (
                  <li
                    key={req.n}
                    className="bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 flex items-center gap-2.5"
                  >
                    <span className={`w-6 h-6 rounded-full flex items-center justify-center font-mono-tabular text-[10px] font-bold shrink-0 ${req.badge}`}>
                      {req.n}
                    </span>
                    <span className="font-medium text-[#061E44]">{req.text}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-gradient-to-r from-[#059669] to-[#061E44] border border-emerald-400/30 rounded-xl p-4 shadow-md">
              <div className="flex items-center gap-2">
                <Building2 className="w-4 h-4 text-[#FDE68A]" />
                <p className="text-[11px] font-mono-tabular uppercase tracking-wider text-[#FDE68A] font-semibold">
                  Governance &amp; Accountability Covenant
                </p>
              </div>
              <p className="text-xs text-white mt-1 leading-relaxed">
                Committed to phased milestone disbursements, independent financial auditing, and transparent graduate employment verification.
              </p>
            </div>
          </div>
        </div>
      );
    }

    case 24:
      return (
        <div className="grid grid-cols-12 gap-5 h-full items-stretch">
          <div className="col-span-12 md:col-span-6 relative rounded-xl overflow-hidden border border-slate-200 shadow-lg">
            <img
              src={PRESENTATION_IMAGES.africanStudents}
              alt="QIOTAA pan-African apparel students walking along the Maseru campus colonnade"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-top"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#061022]/90 via-transparent to-transparent" />
            <div className="absolute bottom-4 left-4 right-4 text-white">
              <p className="text-[11px] font-mono-tabular uppercase tracking-wider text-[#D9B35F]">
                QIOTAA 2031 &amp; Beyond
              </p>
              <p className="text-sm font-semibold mt-1">
                A Pan-African Cohort Learning, Innovating &amp; Leading Together in Maseru
              </p>
            </div>
          </div>

          <div className="col-span-12 md:col-span-6 flex flex-col justify-between">
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-4">
              <p className="text-[11px] font-mono-tabular uppercase tracking-wider text-[#0F2447]">
                The Ultimate Institutional Ambition
              </p>
              <p className="text-xs text-slate-700 mt-1.5 leading-relaxed">
                By 2031 and beyond, QIOTAA stands as Africa&apos;s premier centre of excellence for textile and apparel education, technology, and industrial skills development.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-2 mt-3 flex-1 content-stretch">
              {[
                'Develop the next generation of African apparel leaders',
                'Supply manufacturers with immediately productive talent',
                'Attract ambitious students from across the continent',
                'Mainstream 3D digital & smart manufacturing technologies',
                'Catalyse apparel SME entrepreneurship and innovation',
                'Strengthen regional Southern & continental export competitiveness',
                'Deliver lasting African industrial transformation',
              ].map((outcome, idx) => (
                <div
                  key={outcome}
                  className="bg-white border border-slate-200 rounded-lg px-3.5 py-2 flex items-center gap-3 text-xs text-[#09172E]"
                >
                  <span className="font-mono-tabular text-[11px] font-semibold text-[#C69B3D]">
                    0{idx + 1}
                  </span>
                  <span className="font-medium">{outcome}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      );

    case 25:
      return (
        <div className="relative w-full h-full flex flex-col justify-between p-10 overflow-hidden">
          <img
            src={PRESENTATION_IMAGES.campusAerial}
            alt="Full-screen visual of the proposed QIOTAA Maseru Campus"
            referrerPolicy="no-referrer"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-[#04132E]/82" />

          <div className="relative z-10 flex items-center justify-between border-b border-white/15 pb-4">
            <div className="flex items-center gap-3">
              <div className="bg-white/95 rounded-lg px-2.5 py-1.5 shadow">
                <img
                  src={assetUrl('/assets/qiotaa-logo.png')}
                  alt="QIOTAA Official Logo"
                  className="h-10 w-auto object-contain"
                />
              </div>
              <p className="text-xs font-mono-tabular uppercase tracking-[0.16em] text-[#D9B35F]">
                Closing Statement · QIOTAA × Afreximbank
              </p>
            </div>
            <p className="text-xs font-mono-tabular text-slate-300">
              {editableState.institutionContact}
            </p>
          </div>

          <div className="relative z-10 max-w-4xl my-auto">
            <h2 className="font-display font-bold text-[38px] leading-[1.1] text-white">
              The Future of African Apparel Begins With the People We Empower Today.
            </h2>
            <div className="mt-5 space-y-2.5 text-sm text-slate-200 max-w-3xl leading-relaxed">
              <p>
                Our ambition is bigger than building an educational institution. We want to build a place where African talent meets world-class knowledge, where education connects directly with industry, and where the next generation of apparel leaders is developed.
              </p>
              <p>
                We believe Lesotho can become a destination for African apparel education. With the right strategic partnership, QIOTAA can build the human-capital foundation for a stronger, more competitive, and more connected African apparel industry.
              </p>
            </div>
            <p className="font-display font-bold text-xl tracking-wide text-[#D9B35F] mt-6">
              LET&apos;S BUILD AFRICA&apos;S APPAREL FUTURE TOGETHER.
            </p>
          </div>

          <div className="relative z-10 flex items-center justify-between border-t border-white/15 pt-4 text-xs text-slate-300">
            <span className="font-semibold text-white">
              QIOTAA – Quantum Institute of Textile and Apparel
            </span>
            <span className="font-mono-tabular text-[#93C5FD]">
              {editableState.proposalDate} · Strategic Investment Proposal
            </span>
          </div>
        </div>
      );

    default:
      return null;
  }
};

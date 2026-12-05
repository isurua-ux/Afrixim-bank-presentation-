import React from 'react';
import {
  Activity,
  Award,
  BookOpenCheck,
  Box,
  Briefcase,
  Compass,
  Cpu,
  Crown,
  Factory,
  FileCode2,
  Gauge,
  Globe2,
  Layers,
  Network,
  PenTool,
  ScanLine,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Users,
  Wifi,
  Workflow,
  Wrench,
} from 'lucide-react';
import type { PresentationEditableState } from '../../data/presentationTypes';
import { PRESENTATION_IMAGES } from '../../data/slidesData';
import { AfricaMapVisual } from '../AfricaMapVisual';
import { IndustryEcosystemDiagram } from '../SlideVisuals';
import { assetUrl } from '../../utils/assetUrl';

interface SlideBodyProps {
  slideNumber: number;
  editableState: PresentationEditableState;
  isPresenting: boolean;
  onOpenEditor: (focusTab: 'investment' | 'kpis' | 'photos') => void;
}

export const Slides01to12: React.FC<SlideBodyProps> = ({
  slideNumber,
  editableState,
  isPresenting,
  onOpenEditor,
}) => {
  switch (slideNumber) {
    case 1:
      return (
        <div className="relative w-full h-full flex flex-col justify-between p-10 overflow-hidden">
          <img
            src={PRESENTATION_IMAGES.campusAerial}
            alt="Proposed QIOTAA Maseru Campus Architectural Concept"
            referrerPolicy="no-referrer"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#061022]/95 via-[#061022]/78 to-[#061022]/35" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#061022]/90 via-transparent to-[#061022]/55" />

          <div className="relative z-10 flex items-center justify-between border-b border-white/15 pb-4">
            <div className="flex items-center gap-4">
              <div className="bg-white/95 rounded-xl px-3 py-2 shadow-lg border border-white/30">
                <img
                  src={assetUrl('/assets/qiotaa-logo.png')}
                  alt="QIOTAA - Quantum Institute of Textile and Apparel Logo"
                  className="h-14 w-auto object-contain"
                />
              </div>
              <div className="hidden sm:block border-l border-white/20 pl-4">
                <p className="text-xs font-semibold text-white">
                  Quantum Institute of Textile and Apparel
                </p>
                <p className="text-[11px] font-mono-tabular text-[#D9B35F] mt-0.5">
                  Transforming Apparel Education. Empowering Industries. Connecting Africa.
                </p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-xs font-semibold text-white">Strategic Investment Proposal</p>
              <p className="text-[11px] font-mono-tabular text-[#93C5FD]">
                Prepared for African Export-Import Bank (Afreximbank)
              </p>
            </div>
          </div>

          <div className="relative z-10 max-w-3xl my-auto py-4">
            <p className="text-xs font-mono-tabular uppercase tracking-[0.2em] text-[#D9B35F] mb-3">
              Maseru, Kingdom of Lesotho · Continental Workforce Infrastructure
            </p>
            <h1 className="font-display font-bold text-[42px] leading-[1.08] tracking-tight text-white">
              Building Africa&apos;s Next Generation of Apparel Industry Leaders.
            </h1>
            <p className="text-lg text-slate-200 mt-4 font-normal max-w-2xl leading-relaxed">
              Transforming Apparel Education. Empowering Industries. Connecting Africa.
            </p>
          </div>

          <div className="relative z-10 grid grid-cols-3 gap-6 border-t border-white/15 pt-4">
            <div>
              <p className="text-[11px] font-mono-tabular uppercase tracking-wider text-[#D9B35F]">
                Institutional Base
              </p>
              <p className="text-xs text-slate-100 mt-1">
                Ha Tetsane, Block 14B, Maseru · Duty Free Sourcing Ecosystem
              </p>
            </div>
            <div>
              <p className="text-[11px] font-mono-tabular uppercase tracking-wider text-[#D9B35F]">
                Strategic Horizon
              </p>
              <p className="text-xs text-slate-100 mt-1">
                Five-Year Campus &amp; Regional Expansion Plan (2026–2030)
              </p>
            </div>
            <div>
              <p className="text-[11px] font-mono-tabular uppercase tracking-wider text-[#D9B35F]">
                Partnership Mandate
              </p>
              <p className="text-xs text-slate-100 mt-1">
                Afreximbank Strategic Financing &amp; Industrial Development Alignment
              </p>
            </div>
          </div>
        </div>
      );

    case 2:
      return (
        <div className="grid grid-cols-12 gap-5 h-full items-stretch">
          <div className="col-span-12 md:col-span-5 flex flex-col justify-between gap-3">
            <div className="bg-white text-[#061E44] border-t-4 border-t-[#A80F14] rounded-xl p-4 shadow-lg">
              <div className="flex items-center justify-between gap-2">
                <p className="text-[11px] font-mono-tabular uppercase tracking-wider text-[#A80F14] font-semibold">
                  The Continental Thesis
                </p>
                <span className="px-2 py-0.5 rounded bg-amber-50 text-[#B4882D] text-[10px] font-mono-tabular font-semibold border border-amber-200">
                  AFCFTA MANDATE
                </span>
              </div>
              <p className="text-xs text-slate-700 mt-2 leading-relaxed font-medium">
                Africa possesses raw cotton, industrial ambition, and preferential trade frameworks—yet lacks a dedicated continental academy developing the technical leaders required to compete globally.
              </p>
            </div>

            <div className="flex-1 flex flex-col justify-between gap-2.5">
              {[
                {
                  num: '01',
                  title: 'Continental Talent Magnet',
                  text: 'Develops production managers, industrial engineers, merchandisers, and entrepreneurs across SADC and Africa.',
                  accent: 'border-l-[#A80F14]',
                  iconBg: 'bg-red-50 text-[#A80F14]',
                  Icon: Globe2,
                },
                {
                  num: '02',
                  title: 'Lesotho as the Practical Starting Point',
                  text: "Built atop Maseru's active export garment cluster so students train alongside real production floors from day one.",
                  accent: 'border-l-[#C69B3D]',
                  iconBg: 'bg-amber-50 text-[#B4882D]',
                  Icon: Factory,
                },
                {
                  num: '03',
                  title: 'Pan-African Value Chain Catalyst',
                  text: 'Connects cotton-producing, textile-weaving, and garment-assembling nations under the AfCFTA industrial agenda.',
                  accent: 'border-l-[#059669]',
                  iconBg: 'bg-emerald-50 text-[#059669]',
                  Icon: Network,
                },
              ].map((card) => {
                const Icon = card.Icon;
                return (
                  <div
                    key={card.num}
                    className={`bg-white text-[#061E44] border border-slate-200 border-l-4 ${card.accent} rounded-xl p-3.5 flex items-start gap-3 shadow-md flex-1`}
                  >
                    <div className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${card.iconBg}`}>
                      <Icon className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-[#061E44]">
                        <span className="font-mono-tabular text-slate-400 mr-1.5">{card.num}</span>
                        {card.title}
                      </p>
                      <p className="text-[11px] text-slate-600 mt-1 leading-relaxed">{card.text}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="col-span-12 md:col-span-7 h-full">
            <AfricaMapVisual mode="continental" />
          </div>
        </div>
      );

    case 3:
      return (
        <div className="flex flex-col justify-between h-full gap-4">
          <div className="grid grid-cols-12 gap-5 items-stretch flex-1 min-h-0">
            <div className="col-span-12 md:col-span-7 flex flex-col justify-between gap-3 h-full">
              <div className="grid grid-cols-2 gap-3 h-full">
                <div className="bg-[#09172E] text-white rounded-xl p-4 flex flex-col justify-between">
                  <p className="text-[11px] font-mono-tabular uppercase tracking-wider text-[#D9B35F]">
                    Intra-African Trade (2024)
                  </p>
                  <p className="font-display font-bold text-3xl tabular-nums mt-2">$206.6B</p>
                  <p className="text-xs text-slate-300 mt-1">
                    +5.4% annual growth; 37 AfCFTA state parties operationalising preferential trade
                  </p>
                  <p className="text-[10px] font-mono-tabular text-[#93C5FD] mt-2">
                    Source: Afreximbank Africa in Figures (2025)
                  </p>
                </div>

                <div className="bg-white border border-slate-200 rounded-xl p-4 flex flex-col justify-between">
                  <p className="text-[11px] font-mono-tabular uppercase tracking-wider text-[#0F2447]">
                    Value-Add Gap in Cotton &amp; Apparel
                  </p>
                  <p className="font-display font-bold text-3xl text-[#09172E] tabular-nums mt-2">
                    ~6% <span className="text-base font-normal text-slate-500">vs</span> &lt;2%
                  </p>
                  <p className="text-xs text-slate-600 mt-1">
                    Africa produces ~6% of global raw cotton yet holds &lt;2% of processing &amp; 1–2% of apparel exports
                  </p>
                  <p className="text-[10px] font-mono-tabular text-slate-500 mt-2">
                    Source: UNIDO / WTO / ACET (2024)
                  </p>
                </div>

                <div className="bg-white border border-slate-200 rounded-xl p-4 flex flex-col justify-between">
                  <p className="text-[11px] font-mono-tabular uppercase tracking-wider text-[#0F2447]">
                    Regional Job Creation Potential
                  </p>
                  <p className="font-display font-bold text-3xl text-[#09172E] tabular-nums mt-2">~500,000</p>
                  <p className="text-xs text-slate-600 mt-1">
                    Direct jobs unlockable via local cotton-to-clothing processing, led by youth &amp; women
                  </p>
                  <p className="text-[10px] font-mono-tabular text-slate-500 mt-2">
                    Source: UNIDO / ILO / ITC Baseline Study (June 2024)
                  </p>
                </div>

                <div className="bg-white border border-slate-200 rounded-xl p-4 flex flex-col justify-between">
                  <p className="text-[11px] font-mono-tabular uppercase tracking-wider text-[#0F2447]">
                    Lesotho Export Anchor
                  </p>
                  <p className="font-display font-bold text-3xl text-[#09172E] tabular-nums mt-2">
                    $490M–$500M
                  </p>
                  <p className="text-xs text-slate-600 mt-1">
                    Annual textile/apparel exports &amp; 30,000–45,000 formal jobs; targeting &gt;$1B by 2033
                  </p>
                  <p className="text-[10px] font-mono-tabular text-slate-500 mt-2">
                    Source: U.S. ITA / OEC / Lesotho Strategy (2024–2025)
                  </p>
                </div>
              </div>
            </div>

            <div className="col-span-12 md:col-span-5 bg-slate-50 border border-slate-200 rounded-xl p-5 flex flex-col justify-between">
              <div>
                <p className="text-[11px] font-mono-tabular uppercase tracking-wider text-[#0F2447]">
                  Why AfCFTA Changes the Equation
                </p>
                <h3 className="font-display font-semibold text-lg text-[#09172E] mt-1">
                  From Raw Commodity Export to Integrated Regional Manufacturing
                </h3>

                {/* Visual comparative chart */}
                <div className="mt-4 space-y-3">
                  <div>
                    <div className="flex justify-between text-xs font-medium text-slate-700 mb-1">
                      <span>Global Raw Cotton Share (Africa)</span>
                      <span className="font-mono-tabular">~6.0%</span>
                    </div>
                    <div className="h-2.5 bg-slate-200 rounded-full overflow-hidden">
                      <div className="h-full bg-[#061E44] rounded-full" style={{ width: '60%' }} />
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-xs font-medium text-slate-700 mb-1">
                      <span>Global Textile &amp; Apparel Export Share</span>
                      <span className="font-mono-tabular">1.0% – 2.0%</span>
                    </div>
                    <div className="h-2.5 bg-slate-200 rounded-full overflow-hidden">
                      <div className="h-full bg-[#A80F14] rounded-full" style={{ width: '18%' }} />
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-xs font-medium text-slate-700 mb-1">
                      <span>Harmonised Textile &amp; Leather Standards (ARSO / Afreximbank)</span>
                      <span className="font-mono-tabular">168 standards (2025)</span>
                    </div>
                    <div className="h-2.5 bg-slate-200 rounded-full overflow-hidden">
                      <div className="h-full bg-[#3B82C4] rounded-full" style={{ width: '84%' }} />
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-200 space-y-1.5 text-xs text-slate-700">
                <p>
                  <strong className="text-[#09172E]">Domestic Demand:</strong> Africa&apos;s textile market reached ~$82.1B in 2024 (Verified Market Research), yet billions are lost to finished garment imports.
                </p>
                <p>
                  <strong className="text-[#09172E]">Missing Catalyst:</strong> Standards, finance, and trade corridors exist—competitive skilled technical leaders do not.
                </p>
              </div>
            </div>
          </div>
        </div>
      );

    case 4:
      return (
        <div className="grid grid-cols-12 gap-5 h-full items-stretch">
          <div className="col-span-12 md:col-span-7 flex flex-col justify-between gap-3">
            <div className="grid grid-cols-2 gap-2.5 flex-1 content-stretch">
              {[
                { n: '01', tag: 'CRITICAL', title: 'Production Leadership Deficit', text: 'Acute shortage of trained line supervisors and floor managers.', border: 'border-l-[#A80F14]', iconBg: 'bg-red-50 text-[#A80F14]', tagColor: 'text-[#A80F14]', Icon: Users },
                { n: '02', tag: 'CURRICULUM', title: 'Limited Specialised Training', text: 'Few technical programmes tailored to industrial garment flows.', border: 'border-l-[#C69B3D]', iconBg: 'bg-amber-50 text-[#B4882D]', tagColor: 'text-[#B4882D]', Icon: BookOpenCheck },
                { n: '03', tag: 'PRODUCTIVITY', title: 'Industrial Engineering Gaps', text: 'Weakness in SMV work measurement, line balancing, and lean setups.', border: 'border-l-[#A80F14]', iconBg: 'bg-red-50 text-[#A80F14]', tagColor: 'text-[#A80F14]', Icon: Gauge },
                { n: '04', tag: 'TECH GAP', title: 'Low Digital & 3D Adoption', text: 'Limited access to 3D CAD, virtual prototyping, and digital tech packs.', border: 'border-l-[#0284C7]', iconBg: 'bg-sky-50 text-[#0284C7]', tagColor: 'text-[#0284C7]', Icon: Box },
                { n: '05', tag: 'MARGINS', title: 'Merchandising Shortage', text: 'Scarcity of costing, buyer communication, and critical-path talent.', border: 'border-l-[#C69B3D]', iconBg: 'bg-amber-50 text-[#B4882D]', tagColor: 'text-[#B4882D]', Icon: TrendingUp },
                { n: '06', tag: 'READINESS', title: 'Minimal Factory Exposure', text: 'Academic graduates lack hands-on commercial plant readiness.', border: 'border-l-[#059669]', iconBg: 'bg-emerald-50 text-[#059669]', tagColor: 'text-[#059669]', Icon: Factory },
                { n: '07', tag: 'GOVERNANCE', title: 'Modern Management Gaps', text: 'Need for data-driven quality assurance, AQL metrics, and international buyer compliance leadership.', border: 'border-l-[#059669]', iconBg: 'bg-emerald-50 text-[#059669]', tagColor: 'text-[#059669]', Icon: ShieldCheck },
              ].map((gap) => {
                const Icon = gap.Icon;
                return (
                  <div
                    key={gap.n}
                    className={`bg-white text-[#061E44] border border-slate-200 border-l-4 ${gap.border} rounded-xl p-3 flex items-start gap-2.5 shadow-sm ${
                      gap.n === '07' ? 'col-span-2' : ''
                    }`}
                  >
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 mt-0.5 ${gap.iconBg}`}>
                      <Icon className="w-4 h-4" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="text-xs font-bold text-[#061E44] truncate">{gap.title}</h3>
                        <span className={`text-[9px] font-mono-tabular font-semibold uppercase shrink-0 ${gap.tagColor}`}>
                          {gap.tag}
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-600 mt-0.5 leading-snug">{gap.text}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="bg-gradient-to-r from-[#A80F14] via-[#8E111E] to-[#0B1D3B] border border-[#FDE68A]/40 rounded-xl px-4 py-3 flex items-center justify-between gap-4 shadow-md">
              <div>
                <p className="text-[10px] font-mono-tabular uppercase tracking-wider text-[#FDE68A] font-semibold">
                  Operational Impact on Factories
                </p>
                <p className="text-xs text-white mt-0.5 font-medium">
                  Lower line efficiency · Higher defect &amp; rework rates · Missed FOB margins · Weakened export competitiveness
                </p>
              </div>
              <Award className="w-6 h-6 text-[#FDE68A] shrink-0" />
            </div>
          </div>

          <div className="col-span-12 md:col-span-5 relative rounded-xl overflow-hidden border border-white/15">
            <img
              src={PRESENTATION_IMAGES.practicalCuttingFloor}
              alt="QIOTAA trainees and supervisors on garment cutting and marker table"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#061022]/90 via-[#061022]/20 to-transparent" />
            <div className="absolute bottom-4 left-4 right-4">
              <p className="text-[11px] font-mono-tabular uppercase tracking-wider text-[#D9B35F]">
                From CMT to Full-Package FOB
              </p>
              <p className="text-xs text-white mt-1 leading-relaxed">
                Bridging cutting-room, middle-management, and industrial engineering gaps enables African factories to capture higher margins.
              </p>
            </div>
          </div>
        </div>
      );

    case 5:
      return (
        <div className="grid grid-cols-12 gap-6 h-full items-stretch">
          <div className="col-span-12 md:col-span-6 flex flex-col justify-between">
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 flex items-start justify-between gap-4">
              <div>
                <p className="text-[11px] font-mono-tabular uppercase tracking-wider text-[#A80F14] font-semibold">
                  Institutional Profile
                </p>
                <h3 className="font-display font-bold text-2xl text-[#061E44] mt-1">
                  Quantum Institute of Textile and Apparel (QIOTAA)
                </h3>
                <p className="text-xs font-medium text-[#3B82C4] mt-1">
                  Ha Tetsane, Block 14B · Maseru, Kingdom of Lesotho
                </p>
                <p className="text-xs text-slate-600 mt-3 leading-relaxed">
                  Established within the Duty Free Sourcing Group ecosystem, QIOTAA is purpose-built to eliminate the divide between classroom instruction and modern export apparel manufacturing.
                </p>
              </div>
              <img
                src={assetUrl('/assets/qiotaa-logo.png')}
                alt="QIOTAA Official Crest Logo"
                className="w-24 h-auto object-contain shrink-0"
              />
            </div>

            <div className="grid grid-cols-2 gap-3 mt-3">
              {[
                { title: 'Industry Originated', body: 'Developed around live factory productivity, quality, and buyer specifications.' },
                { title: 'Stakeholder Aligned', body: 'Supported through engagement with Lesotho stakeholders and SLITA.' },
                { title: 'Education-to-Employment', body: 'Structured pathways converting trainees into factory-ready specialists.' },
                { title: 'Ecosystem Architecture', body: 'Connecting manufacturing plants, digital software, and regional youth.' },
              ].map((item) => (
                <div key={item.title} className="bg-white border border-slate-200 rounded-lg p-3.5">
                  <p className="text-xs font-semibold text-[#061E44]">{item.title}</p>
                  <p className="text-[11px] text-slate-600 mt-1 leading-snug">{item.body}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="col-span-12 md:col-span-6 relative rounded-xl overflow-hidden border border-slate-200">
            <img
              src={editableState.practicalPhotoSecondary || PRESENTATION_IMAGES.practicalGsmTesting}
              alt="QIOTAA instructor demonstrating circular GSM fabric cutter and digital precision scale to trainees"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-top"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#04132E]/90 via-[#04132E]/15 to-transparent" />
            <div className="absolute bottom-4 left-4 right-4 text-white">
              <p className="text-[11px] font-mono-tabular uppercase tracking-wider text-[#D9B35F]">
                Maseru Industrial &amp; QA Practical Lab
              </p>
              <p className="text-xs text-slate-100 mt-1">
                Trainees mastering fabric GSM metrology, quality tolerances, and production specifications inside Lesotho&apos;s apparel cluster.
              </p>
            </div>
          </div>
        </div>
      );

    case 6:
      return (
        <div className="grid grid-cols-12 gap-5 h-full items-stretch">
          <div className="col-span-12 md:col-span-7 flex flex-col justify-between gap-3">
            <div className="bg-white border border-slate-200 rounded-xl p-3.5 shadow-sm">
              <div className="flex items-center justify-between border-b border-slate-100 pb-2 mb-2.5">
                <div className="flex items-center gap-2.5">
                  <img
                    src={assetUrl('/assets/qiotaa-crest.png')}
                    alt="QIOTAA Crest"
                    className="w-6 h-6 object-contain"
                  />
                  <p className="text-xs font-semibold text-[#061E44]">
                    Confirmed Foundation &amp; Active Curriculum Programmes
                  </p>
                </div>
                <span className="text-[11px] font-mono-tabular text-[#A80F14] font-semibold">
                  6 ACTIVE PROGRAMMES
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {[
                  {
                    name: 'Certificate in Apparel Merchandising Management',
                    border: 'border-l-[#A80F14]',
                    tagColor: 'text-[#A80F14]',
                  },
                  {
                    name: 'Certificate in Pattern Making, Grading & Style Development',
                    border: 'border-l-[#C69B3D]',
                    tagColor: 'text-[#B4882D]',
                  },
                  {
                    name: 'Certificate in Apparel Sewing & Floor Management',
                    border: 'border-l-[#0284C7]',
                    tagColor: 'text-[#0284C7]',
                  },
                  {
                    name: 'Diploma in Apparel Merchandising Management',
                    border: 'border-l-[#059669]',
                    tagColor: 'text-[#059669]',
                  },
                  {
                    name: 'Certificate of Quality Assurance',
                    border: 'border-l-[#A80F14]',
                    tagColor: 'text-[#A80F14]',
                  },
                  {
                    name: 'Certificate of Industrial Engineering',
                    border: 'border-l-[#0284C7]',
                    tagColor: 'text-[#0284C7]',
                  },
                ].map((prog, i) => (
                  <div
                    key={prog.name}
                    className={`bg-slate-50 border border-slate-200 border-l-4 ${prog.border} rounded-lg px-3 py-2.5`}
                  >
                    <p className={`text-[10px] font-mono-tabular font-semibold ${prog.tagColor}`}>
                      PROGRAMME 0{i + 1}
                    </p>
                    <p className="text-xs font-semibold text-[#061E44] mt-0.5 leading-snug">
                      {prog.name}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-3.5">
                <p className="text-[10px] font-mono-tabular uppercase tracking-wider text-[#061E44]">
                  Operational Assets &amp; Engagement
                </p>
                <ul className="mt-2 space-y-1.5 text-xs text-slate-700">
                  <li>· Active institutional development &amp; student learning facilities</li>
                  <li>· Collaboration with SLITA &amp; Lesotho industry stakeholders</li>
                  <li>· Practical apparel training &amp; ongoing curriculum design</li>
                </ul>
              </div>
              <div className="bg-[#061E44] text-white border border-[#1E3762] rounded-xl p-3.5">
                <p className="text-[10px] font-mono-tabular uppercase tracking-wider text-[#D9B35F]">
                  Proposed / In Discussion (Not Yet Finalised)
                </p>
                <p className="text-xs font-semibold text-white mt-1.5">
                  Browzwear Academic Partnership Discussions
                </p>
                <p className="text-[11px] text-slate-300 mt-1 leading-relaxed">
                  Proposed curriculum integration of VStitcher 3D, Digital Tech Pack, and Stylezone collaboration workflows.
                </p>
              </div>
            </div>
          </div>

          <div className="col-span-12 md:col-span-5 flex flex-col gap-2.5 h-full min-h-0">
            <div className="relative flex-1 min-h-0 rounded-xl overflow-hidden border border-slate-200">
              <img
                src={editableState.practicalPhotoMain || PRESENTATION_IMAGES.practicalSewingLab}
                alt="QIOTAA practical industrial sewing machine session with current batch trainees"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-top"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#04132E]/90 via-transparent to-[#04132E]/20" />
              {!isPresenting && (
                <div className="absolute top-3 right-3">
                  <button
                    type="button"
                    onClick={() => onOpenEditor('photos')}
                    className="px-3 py-1.5 rounded-md text-[11px] font-semibold bg-white/95 text-[#061E44] hover:bg-white shadow transition-colors"
                  >
                    Upload Batch Photos
                  </button>
                </div>
              )}
              <div className="absolute bottom-3 left-3.5 right-3.5 text-white">
                <p className="text-[10px] font-mono-tabular uppercase tracking-wider text-[#D9B35F]">
                  Active Cohorts · Practical Sewing &amp; Floor Operations
                </p>
                <p className="text-xs text-slate-100 mt-0.5 leading-snug">
                  {editableState.practicalPhotoMain
                    ? 'Displaying uploaded QIOTAA batch practical training photography.'
                    : 'Confirmed batch training separated transparently from proposed campus expansion.'}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2.5 h-28 shrink-0">
              {[
                {
                  src: PRESENTATION_IMAGES.practicalPatternDrafting,
                  alt: 'QIOTAA trainees drafting and grading garment patterns',
                  label: 'Pattern Grading',
                },
                {
                  src: PRESENTATION_IMAGES.practicalGsmTesting,
                  alt: 'QIOTAA textile GSM fabric testing laboratory session',
                  label: 'GSM Lab Testing',
                },
                {
                  src: PRESENTATION_IMAGES.practicalIdBriefing,
                  alt: 'QIOTAA student holding official student ID card and lanyard',
                  label: 'Student Cohorts',
                },
              ].map((thumb) => (
                <div
                  key={thumb.label}
                  className="relative rounded-lg overflow-hidden border border-slate-200 bg-slate-100"
                >
                  <img
                    src={thumb.src}
                    alt={thumb.alt}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-top"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#04132E]/85 via-transparent to-transparent" />
                  <p className="absolute bottom-1.5 left-2 right-2 text-[10px] font-medium text-white truncate">
                    {thumb.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      );

    case 7:
      return <IndustryEcosystemDiagram />;

    case 8:
      return (
        <div className="flex flex-col justify-between h-full gap-4">
          <div className="grid grid-cols-12 gap-4">
            <div className="col-span-12 md:col-span-5 bg-gradient-to-br from-[#A80F14] to-[#730A0F] text-white rounded-xl p-5 flex flex-col justify-between shadow-md">
              <p className="text-[11px] font-mono-tabular uppercase tracking-wider text-[#FDE68A] font-semibold">
                Institutional Vision
              </p>
              <p className="font-display font-semibold text-lg leading-snug mt-2">
                To become Africa&apos;s leading centre of excellence for textile and apparel education, technology, innovation and industrial skills development.
              </p>
            </div>
            <div className="col-span-12 md:col-span-7 bg-white border border-slate-200 border-t-4 border-t-[#C69B3D] rounded-xl p-5 flex flex-col justify-between shadow-sm">
              <p className="text-[11px] font-mono-tabular uppercase tracking-wider text-[#B4882D] font-semibold">
                Institutional Mission
              </p>
              <p className="text-sm text-slate-700 leading-relaxed mt-2">
                To empower African talent through internationally relevant education, practical industrial training, advanced technology and strong industry partnerships—creating a skilled workforce that drives sustainable apparel manufacturing and economic development.
              </p>
            </div>
          </div>

          <div className="flex-1 flex flex-col justify-center">
            <p className="text-[11px] font-mono-tabular uppercase tracking-wider text-[#061E44] font-semibold mb-2.5">
              Seven Strategic Pillars
            </p>
            <div className="grid grid-cols-7 gap-2.5 h-full max-h-[210px]">
              {[
                { num: '01', title: 'World-Class Professionals', detail: 'Technical & leadership talent', top: 'border-t-[#A80F14]', numColor: 'text-[#A80F14]' },
                { num: '02', title: 'Bridge Education & Industry', detail: 'Live production alignment', top: 'border-t-[#0284C7]', numColor: 'text-[#0284C7]' },
                { num: '03', title: 'Advanced Apparel Tech', detail: '3D CAD, AI & analytics', top: 'border-t-[#059669]', numColor: 'text-[#059669]' },
                { num: '04', title: 'African Competitiveness', detail: 'Quality, efficiency & FOB', top: 'border-t-[#C69B3D]', numColor: 'text-[#B4882D]' },
                { num: '05', title: 'Jobs & Entrepreneurship', detail: 'Careers & SME ventures', top: 'border-t-[#A80F14]', numColor: 'text-[#A80F14]' },
                { num: '06', title: 'Global Partnerships', detail: 'Academic & tech transfer', top: 'border-t-[#0284C7]', numColor: 'text-[#0284C7]' },
                { num: '07', title: 'Lesotho Regional Hub', detail: 'African study destination', top: 'border-t-[#059669]', numColor: 'text-[#059669]' },
              ].map((pillar) => (
                <div
                  key={pillar.num}
                  className={`bg-white border border-slate-200 border-t-4 ${pillar.top} rounded-xl p-3 flex flex-col justify-between shadow-sm`}
                >
                  <div>
                    <span className={`text-xs font-mono-tabular font-bold ${pillar.numColor}`}>
                      {pillar.num}
                    </span>
                    <h4 className="text-xs font-bold text-[#061E44] mt-2 leading-snug">
                      {pillar.title}
                    </h4>
                  </div>
                  <p className="text-[11px] text-slate-600 pt-2 border-t border-slate-100 leading-tight">
                    {pillar.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      );

    case 9:
      return (
        <div className="flex flex-col justify-between h-full gap-4">
          <div className="grid grid-cols-4 gap-3.5 flex-1 items-stretch">
            {[
              {
                stage: 'Stage 01',
                title: 'Foundation',
                role: 'Entry Technician Readiness',
                skills: [
                  'Industrial sewing fundamentals',
                  'Garment construction accuracy',
                  'Apparel materials & machinery',
                  'Workplace safety & factory discipline',
                ],
                topBar: 'border-t-[#0284C7]',
                badge: 'bg-sky-50 text-[#0284C7]',
                arrow: 'text-[#0284C7]',
                Icon: Compass,
              },
              {
                stage: 'Stage 02',
                title: 'Professional',
                role: 'Specialist & Floor Control',
                skills: [
                  'Apparel merchandising management',
                  'Pattern making & size grading',
                  'Industrial sewing & floor management',
                  'Quality control & production planning',
                ],
                topBar: 'border-t-[#A80F14]',
                badge: 'bg-red-50 text-[#A80F14]',
                arrow: 'text-[#A80F14]',
                Icon: Wrench,
              },
              {
                stage: 'Stage 03',
                title: 'Advanced',
                role: 'Engineering & Digital Systems',
                skills: [
                  'Production & operations management',
                  'Industrial engineering (SMV / Lean)',
                  'Digital garment development & 3D CAD',
                  'Apparel supply chain management',
                ],
                topBar: 'border-t-[#059669]',
                badge: 'bg-emerald-50 text-[#059669]',
                arrow: 'text-[#059669]',
                Icon: Cpu,
              },
              {
                stage: 'Stage 04',
                title: 'Leadership',
                role: 'Executive & Enterprise Scale',
                skills: [
                  'Multi-line factory management',
                  'Manufacturing entrepreneurship',
                  'Industrial process innovation',
                  'Strategic export & buyer leadership',
                ],
                topBar: 'border-t-[#C69B3D]',
                badge: 'bg-amber-50 text-[#B4882D]',
                arrow: 'text-[#B4882D]',
                Icon: Crown,
              },
            ].map((tier, idx) => {
              const Icon = tier.Icon;
              return (
                <div
                  key={tier.stage}
                  className={`bg-white text-[#061E44] border border-slate-200 border-t-4 ${tier.topBar} rounded-xl p-4 flex flex-col justify-between shadow-lg`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-mono-tabular font-bold uppercase ${tier.badge}`}>
                        {tier.stage}
                      </span>
                      <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${tier.badge}`}>
                        <Icon className="w-4 h-4" />
                      </div>
                    </div>
                    <h3 className="font-display font-bold text-xl text-[#061E44] mt-2">{tier.title}</h3>
                    <p className={`text-xs font-semibold mt-0.5 ${tier.arrow}`}>{tier.role}</p>

                    <ul className="mt-3.5 space-y-2 border-t border-slate-100 pt-3">
                      {tier.skills.map((s) => (
                        <li key={s} className="text-xs text-slate-700 leading-snug flex items-start gap-2">
                          <span className={`font-mono-tabular font-bold ${tier.arrow}`}>→</span>
                          <span>{s}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Step Elevation Graphic */}
                  <div className="mt-3 pt-2.5 border-t border-slate-100">
                    <div className="flex items-center justify-between text-[10px] font-mono-tabular text-slate-500 mb-1">
                      <span>COMPETENCY LEVEL</span>
                      <span>0{idx + 1}/04</span>
                    </div>
                    <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
                      <div
                        className="h-full rounded-full"
                        style={{
                          width: `${(idx + 1) * 25}%`,
                          backgroundColor:
                            idx === 0 ? '#0284C7' : idx === 1 ? '#A80F14' : idx === 2 ? '#059669' : '#C69B3D',
                        }}
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="bg-gradient-to-r from-[#A80F14] via-[#061E44] to-[#059669] border border-[#C69B3D]/50 rounded-xl px-5 py-3 flex items-center justify-between text-xs text-white shadow">
            <span className="font-medium">
              Progressive Stackable Pathways: Certificate → Diploma → Advanced Engineering → Factory Leadership
            </span>
            <span className="font-mono-tabular font-semibold text-[#FDE68A]">Industry-Verified Competency</span>
          </div>
        </div>
      );

    case 10:
      return (
        <div className="grid grid-cols-12 gap-5 h-full items-stretch">
          <div className="col-span-12 md:col-span-5 relative rounded-xl overflow-hidden border border-white/15 shadow-lg">
            <img
              src={PRESENTATION_IMAGES.digital3dLab}
              alt="QIOTAA pan-African technologists inside the Maseru 3D digital garment development laboratory"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-top"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#061022]/90 via-transparent to-[#061022]/25" />
            <div className="absolute top-3 left-3 bg-[#A80F14]/90 px-2.5 py-1 rounded text-[10px] font-mono-tabular uppercase tracking-wider text-white font-semibold">
              Industry 4.0 Stack
            </div>
            <div className="absolute bottom-4 left-4 right-4">
              <p className="text-[11px] font-mono-tabular uppercase tracking-wider text-[#FDE68A]">
                Proposed Phase 2 Digital Innovation Lab
              </p>
              <p className="text-xs text-white mt-1 leading-relaxed">
                Equipping African technologists with global 3D prototyping and digital manufacturing intelligence.
              </p>
            </div>
          </div>

          <div className="col-span-12 md:col-span-7 grid grid-cols-2 gap-2.5 content-stretch">
            {[
              { name: '3D Garment Design', detail: 'True-to-life virtual drape & fit validation', border: 'border-l-[#0284C7]', iconBg: 'bg-sky-50 text-[#0284C7]', Icon: Box },
              { name: 'Digital Pattern Making', detail: 'High-accuracy CAD nesting & marker yield', border: 'border-l-[#0284C7]', iconBg: 'bg-sky-50 text-[#0284C7]', Icon: PenTool },
              { name: 'Browzwear VStitcher', detail: 'Proposed integration via academic partnership', border: 'border-l-[#A80F14]', iconBg: 'bg-red-50 text-[#A80F14]', Icon: Layers },
              { name: 'Digital Technical Packs', detail: 'Cloud BOMs, tolerances & buyer specs', border: 'border-l-[#C69B3D]', iconBg: 'bg-amber-50 text-[#B4882D]', Icon: FileCode2 },
              { name: 'AI-Supported Development', detail: 'Demand-led style iteration & costing', border: 'border-l-[#059669]', iconBg: 'bg-emerald-50 text-[#059669]', Icon: Sparkles },
              { name: 'Smart Manufacturing', detail: 'Connected line monitoring & IoT stations', border: 'border-l-[#059669]', iconBg: 'bg-emerald-50 text-[#059669]', Icon: Wifi },
              { name: 'Production Analytics', detail: 'Real-time bottleneck & WIP visibility', border: 'border-l-[#C69B3D]', iconBg: 'bg-amber-50 text-[#B4882D]', Icon: Activity },
              { name: 'Industrial Automation', detail: 'Auto-spreaders, cutters & semi-auto units', border: 'border-l-[#A80F14]', iconBg: 'bg-red-50 text-[#A80F14]', Icon: Cpu },
              { name: 'Quality Mgmt Systems', detail: 'Digital inline AQL defect capture', border: 'border-l-[#059669]', iconBg: 'bg-emerald-50 text-[#059669]', Icon: ScanLine },
              { name: 'Digital Mfg Solutions', detail: 'End-to-end paperless factory workflows', border: 'border-l-[#0284C7]', iconBg: 'bg-sky-50 text-[#0284C7]', Icon: Workflow },
            ].map((tech, idx) => {
              const Icon = tech.Icon;
              return (
                <div
                  key={tech.name}
                  className={`bg-white text-[#061E44] border border-slate-200 border-l-4 ${tech.border} rounded-xl p-3 flex items-center gap-3 shadow-md`}
                >
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${tech.iconBg}`}>
                    <Icon className="w-4 h-4" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-xs font-bold text-[#061E44] truncate">{tech.name}</p>
                      <span className="text-[10px] font-mono-tabular text-slate-400">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-600 mt-0.5 leading-snug">{tech.detail}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      );

    case 11:
      return (
        <div className="grid grid-cols-12 gap-5 h-full items-stretch">
          <div className="col-span-12 md:col-span-7 grid grid-cols-2 gap-3 content-stretch">
            {[
              {
                category: 'International Technology Companies',
                status: 'Active Discussions · Proposed',
                detail: 'CAD, 3D garment simulation, PLM, and factory analytics providers.',
              },
              {
                category: 'Universities & Technical Institutes',
                status: 'Prospective Alliances',
                detail: 'Joint accreditation, faculty exchange, and curriculum benchmarking.',
              },
              {
                category: 'Apparel Manufacturing Companies',
                status: 'Anchor Ecosystem + Expansion',
                detail: 'Duty Free Sourcing ecosystem plus regional export manufacturers.',
              },
              {
                category: 'Industry Associations',
                status: 'Prospective Alliances',
                detail: 'National & SADC textile chambers aligning skills standards.',
              },
              {
                category: 'Research Institutions',
                status: 'Prospective Alliances',
                detail: 'Sustainable fibres, cotton processing, and productivity research.',
              },
              {
                category: 'International Development Orgs',
                status: 'Engagement Pipeline',
                detail: 'DFIs, UN agencies, and trade facilitation partners supporting scholarships.',
              },
            ].map((p) => (
              <div key={p.category} className="bg-white border border-slate-200 rounded-xl p-4 flex flex-col justify-between">
                <div>
                  <p className="text-[10px] font-mono-tabular uppercase tracking-wider text-[#3B82C4]">
                    {p.status}
                  </p>
                  <h3 className="text-sm font-semibold text-[#09172E] mt-1">{p.category}</h3>
                </div>
                <p className="text-xs text-slate-600 mt-2 leading-relaxed">{p.detail}</p>
              </div>
            ))}
          </div>

          <div className="col-span-12 md:col-span-5 bg-[#09172E] text-white rounded-xl p-5 flex flex-col justify-between">
            <div>
              <p className="text-[11px] font-mono-tabular uppercase tracking-wider text-[#D9B35F]">
                Spotlight · Active Partnership Discussion
              </p>
              <h3 className="font-display font-bold text-2xl mt-2">
                Browzwear Academic Integration (Proposed)
              </h3>
              <p className="text-xs text-slate-300 mt-3 leading-relaxed">
                QIOTAA is engaged in academic partnership discussions with Browzwear to embed global 3D fashion software directly into Lesotho student curricula—subject to formal agreement and lab rollout.
              </p>

              <div className="mt-4 space-y-2 border-t border-white/15 pt-4">
                <div className="flex justify-between text-xs">
                  <span className="text-[#D9B35F] font-semibold">VStitcher</span>
                  <span className="text-slate-300">3D garment prototyping &amp; fit</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-[#D9B35F] font-semibold">Tech Pack</span>
                  <span className="text-slate-300">Digital factory-ready specifications</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-[#D9B35F] font-semibold">Stylezone</span>
                  <span className="text-slate-300">Global buyer collaboration workflow</span>
                </div>
              </div>
            </div>

            <p className="text-[11px] text-slate-400 border-t border-white/10 pt-3">
              Transfers international best practices directly into African classrooms without requiring students to study overseas.
            </p>
          </div>
        </div>
      );

    case 12:
      return (
        <div className="grid grid-cols-12 gap-5 h-full items-stretch">
          <div className="col-span-12 md:col-span-6 grid grid-cols-1 gap-2 content-stretch">
            {[
              { n: '01', title: 'Established Apparel Ecosystem', desc: 'Active export garment factories & 30,000–45,000 formal industry workers.' },
              { n: '02', title: 'Strategic Southern African Location', desc: 'Central SADC geography suited for regional student and faculty mobility.' },
              { n: '03', title: 'Proximity to South African Markets', desc: 'Direct overland corridor to major Southern African retail & logistics hubs.' },
              { n: '04', title: 'Regional Cooperation Platform', desc: 'Strong institutional alignment across SADC & SACU industrial policy.' },
              { n: '05', title: 'International Student Appeal', desc: 'Safe, focused, affordable campus scale ideal for cross-border learners.' },
              { n: '06', title: 'Training-to-Employment Link', desc: 'Immediate factory floor placements in Maseru and Maputsoe clusters.' },
              { n: '07', title: 'National Industrial Ambition', desc: 'Aligned with Lesotho strategy targeting >$1B apparel exports by 2033.' },
            ].map((item) => (
              <div
                key={item.n}
                className="bg-slate-50 border border-slate-200 rounded-lg px-3.5 py-2 flex items-center gap-3"
              >
                <span className="text-xs font-mono-tabular font-semibold text-[#C69B3D] shrink-0">
                  {item.n}
                </span>
                <div>
                  <span className="text-xs font-semibold text-[#09172E]">{item.title}</span>
                  <span className="text-xs text-slate-600"> — {item.desc}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="col-span-12 md:col-span-6 relative rounded-xl overflow-hidden border border-slate-200">
            <img
              src={PRESENTATION_IMAGES.practicalCohortBriefing}
              alt="QIOTAA faculty briefing active Maseru apparel cohort in modern training studio"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-top"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#061022]/88 via-[#061022]/15 to-transparent" />
            <div className="absolute bottom-4 left-4 right-4 text-white">
              <p className="text-[11px] font-mono-tabular uppercase tracking-wider text-[#D9B35F]">
                Maseru, Kingdom of Lesotho · Active Cohorts
              </p>
              <p className="text-xs text-slate-100 mt-1">
                A dedicated apparel education hub where African youth gain hands-on factory readiness and technical supervision skills.
              </p>
            </div>
          </div>
        </div>
      );

    default:
      return null;
  }
};

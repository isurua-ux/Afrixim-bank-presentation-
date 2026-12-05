import React, { useState } from 'react';
import {
  Award,
  BarChart3,
  Briefcase,
  Building2,
  CheckCircle2,
  Cpu,
  FlaskConical,
  Globe,
  GraduationCap,
  Handshake,
  Landmark,
  Layers,
  RefreshCw,
  Scissors,
  Shirt,
  Sliders,
  Sparkles,
  Truck,
} from 'lucide-react';
import { PRESENTATION_IMAGES } from '../data/slidesData';
import { assetUrl } from '../utils/assetUrl';

/* Slide 7: Industry-Education Ecosystem (10 disciplines connected to Duty Free Sourcing manufacturing) */
export const IndustryEcosystemDiagram: React.FC = () => {
  const disciplines = [
    { id: '01', name: 'Apparel Manufacturing', desc: 'Live factory line operations', cluster: 'Production', border: 'border-l-[#A80F14]', iconBg: 'bg-red-50 text-[#A80F14]', Icon: Shirt },
    { id: '02', name: 'Production Management', desc: 'Line balancing & throughput', cluster: 'Production', border: 'border-l-[#A80F14]', iconBg: 'bg-red-50 text-[#A80F14]', Icon: Sliders },
    { id: '03', name: 'Industrial Engineering', desc: 'SMV work study & lean flow', cluster: 'Engineering', border: 'border-l-[#C69B3D]', iconBg: 'bg-amber-50 text-[#B4882D]', Icon: BarChart3 },
    { id: '04', name: 'Quality Assurance', desc: 'AQL & buyer compliance', cluster: 'Quality', border: 'border-l-[#059669]', iconBg: 'bg-emerald-50 text-[#059669]', Icon: CheckCircle2 },
    { id: '05', name: 'Apparel Merchandising', desc: 'Costing & buyer execution', cluster: 'Commercial', border: 'border-l-[#C69B3D]', iconBg: 'bg-amber-50 text-[#B4882D]', Icon: Briefcase },
    { id: '06', name: 'Product Development', desc: 'Tech packs & sample lifecycle', cluster: 'Design', border: 'border-l-[#0284C7]', iconBg: 'bg-sky-50 text-[#0284C7]', Icon: Layers },
    { id: '07', name: 'Pattern Making', desc: 'Grading, fit & marker efficiency', cluster: 'Design', border: 'border-l-[#0284C7]', iconBg: 'bg-sky-50 text-[#0284C7]', Icon: Scissors },
    { id: '08', name: 'Supply Chain Mgmt', desc: 'Sourcing, trims & logistics', cluster: 'Commercial', border: 'border-l-[#C69B3D]', iconBg: 'bg-amber-50 text-[#B4882D]', Icon: Truck },
    { id: '09', name: 'Manufacturing Tech', desc: '3D CAD & smart automation', cluster: 'Digital', border: 'border-l-[#059669]', iconBg: 'bg-emerald-50 text-[#059669]', Icon: Cpu },
    { id: '10', name: 'Business Management', desc: 'Factory finance & leadership', cluster: 'Leadership', border: 'border-l-[#A80F14]', iconBg: 'bg-red-50 text-[#A80F14]', Icon: Sparkles },
  ];

  return (
    <div className="grid grid-cols-12 gap-4 items-stretch h-full">
      <div className="col-span-12 md:col-span-4 bg-white text-[#061E44] border-t-4 border-t-[#A80F14] rounded-xl p-5 flex flex-col justify-between shadow-lg">
        <div>
          <div className="flex items-center justify-between gap-2">
            <span className="text-[10px] font-mono-tabular uppercase tracking-wider text-[#A80F14] font-semibold">
              Dual-Core Advantage
            </span>
            <img src={assetUrl('/assets/qiotaa-crest.png')} alt="QIOTAA Crest" className="w-6 h-6 object-contain" />
          </div>
          <h3 className="font-display text-lg font-bold text-[#061E44] mt-1.5 leading-snug">
            Duty Free Sourcing Manufacturing Ecosystem
          </h3>
          <p className="text-xs text-slate-600 mt-2 leading-relaxed">
            QIOTAA embeds academic instruction inside real export apparel workflows—eliminating the gap between classroom theory and factory floor productivity.
          </p>

          {/* Compact Visual Hub-to-Floor Diagram */}
          <div className="mt-3.5 bg-slate-50 border border-slate-200 rounded-lg p-3">
            <svg viewBox="0 0 280 78" className="w-full h-16" aria-hidden="true">
              <line x1="56" y1="39" x2="140" y2="39" stroke="#A80F14" strokeWidth="2" strokeDasharray="4 3" />
              <line x1="140" y1="39" x2="224" y2="39" stroke="#059669" strokeWidth="2" strokeDasharray="4 3" />
              <rect x="6" y="16" width="74" height="46" rx="8" fill="#061E44" />
              <text x="43" y="36" textAnchor="middle" fill="#FDE68A" fontSize="8" fontWeight="700">QIOTAA</text>
              <text x="43" y="49" textAnchor="middle" fill="#E2E8F0" fontSize="7">CLASSROOM</text>
              <circle cx="140" cy="39" r="22" fill="#A80F14" />
              <text x="140" y="37" textAnchor="middle" fill="#FFFFFF" fontSize="7.5" fontWeight="700">LIVE</text>
              <text x="140" y="47" textAnchor="middle" fill="#FDE68A" fontSize="6.5">ROTATION</text>
              <rect x="200" y="16" width="74" height="46" rx="8" fill="#059669" />
              <text x="237" y="36" textAnchor="middle" fill="#FFFFFF" fontSize="8" fontWeight="700">EXPORT</text>
              <text x="237" y="49" textAnchor="middle" fill="#ECFDF5" fontSize="7">FACTORY</text>
            </svg>
          </div>
        </div>

        <div className="mt-3 pt-3 border-t border-slate-200 space-y-2">
          <div className="flex items-start gap-2">
            <span className="text-xs font-mono-tabular font-bold text-[#A80F14]">01</span>
            <p className="text-[11px] text-slate-700">Curricula co-designed from active factory bottlenecks</p>
          </div>
          <div className="flex items-start gap-2">
            <span className="text-xs font-mono-tabular font-bold text-[#C69B3D]">02</span>
            <p className="text-[11px] text-slate-700">Structured industrial rotations on live production lines</p>
          </div>
          <div className="flex items-start gap-2">
            <span className="text-xs font-mono-tabular font-bold text-[#059669]">03</span>
            <p className="text-[11px] text-slate-700">Direct employer absorption pathways for top graduates</p>
          </div>
        </div>
      </div>

      <div className="col-span-12 md:col-span-8 grid grid-cols-2 gap-2.5 content-stretch">
        {disciplines.map((d) => {
          const IconComponent = d.Icon;
          return (
            <div
              key={d.id}
              className={`bg-white border border-slate-200 border-l-4 ${d.border} rounded-xl px-3.5 py-2.5 flex items-center justify-between gap-3 shadow-sm`}
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${d.iconBg}`}>
                  <IconComponent className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-bold text-[#061E44] truncate">{d.name}</p>
                  <p className="text-[11px] text-slate-600 truncate">{d.desc}</p>
                </div>
              </div>
              <div className="text-right shrink-0">
                <span className="text-[10px] font-mono-tabular font-semibold text-slate-400 block">
                  {d.id}
                </span>
                <span className="text-[9px] font-mono-tabular uppercase tracking-wider text-slate-500">
                  {d.cluster}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

/* Slide 14: Interactive Campus Master Plan with 15 Proposed Facilities */
interface CampusPolygon {
  points: string;
}

interface CampusZoneDefinition {
  id: 'academic' | 'manufacturing' | 'residential';
  code: 'A' | 'B' | 'C';
  shortLabel: string;
  label: string;
  accentHex: string;
  strokeLightHex: string;
  badgeBgClass: string;
  borderAccentClass: string;
  calloutPos: { x: number; y: number; align: 'start' | 'middle' | 'end' };
  pinPos: { left: string; top: string };
  polygons: CampusPolygon[];
  facilities: string[];
}

const CAMPUS_ZONES: CampusZoneDefinition[] = [
  {
    id: 'academic',
    code: 'A',
    shortLabel: 'Academic & Admin Core',
    label: 'Zone A · Academic & Administration Core',
    accentHex: '#D97706',
    strokeLightHex: '#FDE68A',
    badgeBgClass: 'bg-amber-500 text-[#04132E]',
    borderAccentClass: 'border-l-[#D97706]',
    calloutPos: { x: 1110, y: 444, align: 'middle' },
    pinPos: { left: '72%', top: '61%' },
    polygons: [
      // Right foreground white courtyard Academic & Administration headquarters
      { points: '934,470 1288,470 1400,565 1396,696 984,696 934,585' },
      // Mid-right modern green-roof digital learning & collaboration wing
      { points: '1102,346 1300,346 1396,422 1384,505 1172,505 1102,422' },
    ],
    facilities: [
      'Academic and Administration Centre',
      'Library and Digital Learning Centre',
      'Conference and Industry Collaboration Centre',
      'Business Incubation and Entrepreneurship Centre',
    ],
  },
  {
    id: 'manufacturing',
    code: 'B',
    shortLabel: 'Manufacturing & Labs',
    label: 'Zone B · Live Manufacturing & Technical Labs',
    accentHex: '#DC2626',
    strokeLightHex: '#FCA5A5',
    badgeBgClass: 'bg-[#A80F14] text-white',
    borderAccentClass: 'border-l-[#A80F14]',
    calloutPos: { x: 478, y: 438, align: 'middle' },
    pinPos: { left: '29%', top: '60%' },
    polygons: [
      // Front-left twin industrial training factory halls & central glass atrium
      { points: '292,468 656,468 588,694 442,694 415,638 355,638 308,690 198,684 198,555' },
      // Mid-left apparel sewing, testing & innovation hall
      { points: '310,432 465,338 528,338 528,422 384,492 310,492' },
    ],
    facilities: [
      'Apparel Manufacturing Training Centre',
      'Industrial Sewing Laboratories',
      'Pattern Making and CAD Centre',
      '3D Digital Apparel Technology Centre',
      'Textile Testing Laboratory',
      'Industrial Engineering Laboratory',
      'Smart Manufacturing Innovation Centre',
    ],
  },
  {
    id: 'residential',
    code: 'C',
    shortLabel: 'Student Campus Life',
    label: 'Zone C · International Student Campus Life',
    accentHex: '#059669',
    strokeLightHex: '#6EE7B7',
    badgeBgClass: 'bg-emerald-600 text-white',
    borderAccentClass: 'border-l-[#059669]',
    calloutPos: { x: 800, y: 186, align: 'middle' },
    pinPos: { left: '50%', top: '34%' },
    polygons: [
      // Upper student accommodation, dining commons & rear sports recreation fields
      { points: '430,214 1170,214 1152,398 832,398 832,315 772,315 772,398 466,398' },
    ],
    facilities: [
      'Student Accommodation',
      'International Student Centre',
      'Student Dining and Common Areas',
      'Sports and Recreation Facilities',
    ],
  },
];

export const CampusMasterPlanVisual: React.FC = () => {
  const [activeZoneId, setActiveZoneId] = useState<CampusZoneDefinition['id']>('manufacturing');
  const activeZone = CAMPUS_ZONES.find((z) => z.id === activeZoneId) ?? CAMPUS_ZONES[0];

  return (
    <div className="grid grid-cols-12 gap-4 h-full items-stretch min-h-0">
      <div className="col-span-12 md:col-span-7 relative rounded-xl overflow-hidden border border-white/20 bg-[#0A1830] shadow-xl">
        <img
          src={PRESENTATION_IMAGES.campusAerial}
          alt="Proposed QIOTAA Maseru Campus Aerial Architectural Concept"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center"
        />

        {/* Subtle edge legibility gradients without muddying active buildings */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#041024]/90 via-transparent to-[#041024]/55 pointer-events-none" />

        {/* Architectural Zone Spotlight Mask + Interactive SVG Outlines (pixel-matched 16:9 slice) */}
        <svg
          viewBox="0 0 1600 900"
          preserveAspectRatio="xMidYMid slice"
          className="absolute inset-0 w-full h-full pointer-events-none"
          aria-hidden="true"
        >
          <defs>
            <mask id="campus-zone-spotlight-mask">
              <rect x="0" y="0" width="1600" height="900" fill="white" />
              {activeZone.polygons.map((poly, idx) => (
                <polygon key={`cut-${idx}`} points={poly.points} fill="black" />
              ))}
            </mask>
            <filter id="zone-glow" x="-15%" y="-15%" width="130%" height="130%">
              <feGaussianBlur stdDeviation="7" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Dim non-selected campus grounds so the active zone pops dramatically */}
          <rect
            x="0"
            y="0"
            width="1600"
            height="900"
            fill="rgba(4, 15, 36, 0.44)"
            mask="url(#campus-zone-spotlight-mask)"
          />

          {/* Faint reference outlines for non-selected zones */}
          {CAMPUS_ZONES.filter((z) => z.id !== activeZone.id).map((zone) => (
            <g key={`inactive-${zone.id}`} opacity={0.5}>
              {zone.polygons.map((poly, idx) => (
                <polygon
                  key={`inactive-poly-${idx}`}
                  points={poly.points}
                  fill="rgba(255,255,255,0.03)"
                  stroke="rgba(255,255,255,0.55)"
                  strokeWidth="2.5"
                  strokeDasharray="10 8"
                  strokeLinejoin="round"
                />
              ))}
            </g>
          ))}

          {/* Highlighted architectural glow + crisp solid perimeter for selected zone */}
          <g key={`active-${activeZone.id}`} filter="url(#zone-glow)">
            {activeZone.polygons.map((poly, idx) => (
              <React.Fragment key={`active-poly-${idx}`}>
                <polygon
                  points={poly.points}
                  fill={activeZone.accentHex}
                  fillOpacity="0.16"
                  stroke={activeZone.accentHex}
                  strokeWidth="8"
                  strokeLinejoin="round"
                  strokeOpacity="0.65"
                />
                <polygon
                  points={poly.points}
                  fill="none"
                  stroke={activeZone.strokeLightHex}
                  strokeWidth="3.5"
                  strokeLinejoin="round"
                />
              </React.Fragment>
            ))}
          </g>

          {/* Architectural SVG callout label anchored over the highlighted zone */}
          <g transform={`translate(${activeZone.calloutPos.x}, ${activeZone.calloutPos.y})`}>
            <rect
              x="-168"
              y="-20"
              width="336"
              height="36"
              rx="6"
              fill="#04132E"
              fillOpacity="0.94"
              stroke={activeZone.strokeLightHex}
              strokeWidth="2.2"
            />
            <text
              x="0"
              y="-1"
              textAnchor="middle"
              dominantBaseline="middle"
              fill={activeZone.strokeLightHex}
              fontSize="15.5"
              fontWeight="700"
              letterSpacing="0.9"
            >
              {`ZONE ${activeZone.code} · ${activeZone.shortLabel.toUpperCase()}`}
            </text>
          </g>
        </svg>

        {/* Interactive Pin Buttons on the Campus Map */}
        {CAMPUS_ZONES.map((zone) => {
          const isActive = zone.id === activeZoneId;
          return (
            <button
              key={`pin-${zone.id}`}
              type="button"
              onClick={() => setActiveZoneId(zone.id)}
              aria-label={`Highlight ${zone.label}`}
              aria-pressed={isActive}
              style={{ left: zone.pinPos.left, top: zone.pinPos.top }}
              className={`absolute -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full font-mono-tabular text-xs font-bold flex items-center justify-center transition-all duration-200 border-2 shadow-lg cursor-pointer ${
                isActive
                  ? `${zone.badgeBgClass} border-white scale-110 ring-4 ring-white/35`
                  : 'bg-[#04132E]/85 text-white border-white/70 hover:scale-110 hover:bg-[#061E44]'
              }`}
            >
              {zone.code}
            </button>
          );
        })}

        <div className="absolute top-3 left-3 bg-[#A80F14]/92 backdrop-blur-sm border border-[#FDE68A]/50 px-3 py-1.5 rounded-md pointer-events-none">
          <p className="text-[11px] font-mono-tabular uppercase tracking-wider text-white font-semibold">
            Proposed Campus Concept · Subject to Financing
          </p>
        </div>

        <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between gap-4 pointer-events-none">
          <div>
            <p className="text-xs font-semibold text-white">
              Maseru Integrated Apparel Campus · Highlighting Zone {activeZone.code}
            </p>
            <p className="text-[11px] text-slate-200">
              {activeZone.shortLabel} ({activeZone.facilities.length} facilities) — select any zone to spotlight precinct
            </p>
          </div>
          <div className="hidden sm:flex items-center gap-2 bg-[#04132E]/85 border border-white/20 rounded-md px-2.5 py-1 text-[10px] font-mono-tabular text-slate-200 shrink-0">
            <span className="flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-[#D97706]" />A
            </span>
            <span className="flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-[#DC2626]" />B
            </span>
            <span className="flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-[#059669]" />C
            </span>
          </div>
        </div>
      </div>

      <div className="col-span-12 md:col-span-5 bg-white text-[#061E44] border-t-4 border-t-[#C69B3D] rounded-xl p-4 flex flex-col justify-between shadow-lg">
        <div>
          <p className="text-[11px] font-mono-tabular uppercase tracking-wider text-[#A80F14] font-semibold mb-2">
            Explore Campus Precincts
          </p>
          <div className="flex flex-col gap-1.5">
            {CAMPUS_ZONES.map((zone) => {
              const isActive = zone.id === activeZoneId;
              return (
                <button
                  key={zone.id}
                  type="button"
                  onClick={() => setActiveZoneId(zone.id)}
                  aria-pressed={isActive}
                  className={`text-left px-3 py-2 rounded-lg text-xs font-semibold transition-all border flex items-center justify-between gap-2 ${
                    isActive
                      ? 'bg-[#061E44] border-[#C69B3D] text-white shadow-sm'
                      : `bg-slate-50 border-slate-200 border-l-4 ${zone.borderAccentClass} text-[#061E44] hover:bg-slate-100`
                  }`}
                >
                  <span className="flex items-center gap-2 min-w-0">
                    <span
                      className={`w-5 h-5 rounded-full text-[10px] font-mono-tabular font-bold flex items-center justify-center shrink-0 ${
                        isActive ? zone.badgeBgClass : 'bg-slate-200 text-[#061E44]'
                      }`}
                    >
                      {zone.code}
                    </span>
                    <span className="truncate">{zone.label}</span>
                  </span>
                  <span
                    className={`text-[10px] font-mono-tabular shrink-0 ${
                      isActive ? 'text-[#FDE68A]' : 'text-slate-400'
                    }`}
                  >
                    {zone.facilities.length}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-3 pt-3 border-t border-slate-200 flex-1 flex flex-col justify-center">
          <div className="flex items-center justify-between gap-2 mb-2">
            <p className="text-[11px] uppercase tracking-wider font-mono-tabular text-[#059669] font-semibold">
              Included Facilities ({activeZone.facilities.length})
            </p>
            <span className={`px-2 py-0.5 rounded text-[10px] font-mono-tabular font-bold ${activeZone.badgeBgClass}`}>
              Zone {activeZone.code}
            </span>
          </div>
          <ul className="space-y-1.5">
            {activeZone.facilities.map((facility, idx) => (
              <li key={facility} className="flex items-start gap-2 text-xs text-slate-700 font-medium">
                <span className="font-mono-tabular text-[11px] font-bold text-[#A80F14] shrink-0">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <span>{facility}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

/* Slide 19: Financial Sustainability & Reinvestment Flywheel */
export const SustainabilityModelDiagram: React.FC = () => {
  const streams = [
    { name: 'Tuition & Programme Fees', cat: 'Academic', color: 'border-l-[#0284C7] bg-sky-50/40', Icon: GraduationCap, iconColor: 'text-[#0284C7]' },
    { name: 'Government-Supported Programmes', cat: 'Public', color: 'border-l-[#059669] bg-emerald-50/40', Icon: Landmark, iconColor: 'text-[#059669]' },
    { name: 'Industry-Sponsored Training', cat: 'Employer', color: 'border-l-[#A80F14] bg-red-50/40', Icon: Building2, iconColor: 'text-[#A80F14]' },
    { name: 'Corporate Upskilling Contracts', cat: 'B2B', color: 'border-l-[#A80F14] bg-red-50/40', Icon: Briefcase, iconColor: 'text-[#A80F14]' },
    { name: 'International Student Cohorts', cat: 'SADC / AfCFTA', color: 'border-l-[#0284C7] bg-sky-50/40', Icon: Globe, iconColor: 'text-[#0284C7]' },
    { name: 'Testing, Research & Consultancy', cat: 'Lab Commercial', color: 'border-l-[#C69B3D] bg-amber-50/40', Icon: FlaskConical, iconColor: 'text-[#B4882D]' },
    { name: 'Development Partner Support', cat: 'DFI / Donor', color: 'border-l-[#059669] bg-emerald-50/40', Icon: Handshake, iconColor: 'text-[#059669]' },
    { name: 'Scholarships & Institutional Grants', cat: 'Bursaries', color: 'border-l-[#C69B3D] bg-amber-50/40', Icon: Award, iconColor: 'text-[#B4882D]' },
    { name: 'Industry Technology Partnerships', cat: 'Tech Transfer', color: 'border-l-[#0284C7] bg-sky-50/40', Icon: Cpu, iconColor: 'text-[#0284C7]' },
  ];

  const cycleSteps = [
    { step: '01', title: 'Capital Investment', detail: 'Phased campus & lab build-out', color: 'bg-[#A80F14] text-white' },
    { step: '02', title: 'Training Capacity', detail: 'Accredited programmes & factory lines', color: 'bg-[#0284C7] text-white' },
    { step: '03', title: 'Multi-Stream Enrolment', detail: 'Domestic, regional & corporate cohorts', color: 'bg-[#C69B3D] text-[#04132E]' },
    { step: '04', title: 'Diversified Revenue', detail: 'Tuition, B2B training & testing labs', color: 'bg-[#059669] text-white' },
    { step: '05', title: 'Reinvestment', detail: 'Equipment upgrades & bursary funds', color: 'bg-[#061E44] text-[#FDE68A]' },
  ];

  return (
    <div className="grid grid-cols-12 gap-4 h-full items-stretch">
      <div className="col-span-12 md:col-span-6 bg-white text-[#061E44] border-t-4 border-t-[#A80F14] rounded-xl p-4 flex flex-col justify-between shadow-lg">
        <div>
          <div className="flex items-center justify-between gap-2">
            <p className="text-[11px] font-mono-tabular uppercase tracking-wider text-[#A80F14] font-semibold">
              9 Diversified Revenue Pillars
            </p>
            <div className="flex items-center gap-2 text-[9px] font-mono-tabular text-slate-500">
              <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-[#0284C7]" />Tuition</span>
              <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-[#A80F14]" />B2B</span>
              <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-[#059669]" />Grants</span>
            </div>
          </div>
          <p className="text-xs text-slate-600 mt-1 mb-2.5">
            Engineered to prevent single-source dependency across tuition, industry contracts, and institutional grants.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
            {streams.map((stream) => {
              const Icon = stream.Icon;
              return (
                <div
                  key={stream.name}
                  className={`border border-slate-200 border-l-4 ${stream.color} rounded-md px-2.5 py-2 flex items-center gap-2`}
                >
                  <Icon className={`w-3.5 h-3.5 shrink-0 ${stream.iconColor}`} />
                  <div className="min-w-0">
                    <span className="text-[11px] font-semibold text-[#061E44] block leading-tight truncate">
                      {stream.name}
                    </span>
                    <span className="text-[9px] font-mono-tabular text-slate-500 uppercase">
                      {stream.cat}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
        <p className="text-[10px] text-slate-500 mt-2 pt-2 border-t border-slate-200">
          Note: Audited 5-year pro-forma revenue schedules will accompany formal technical feasibility.
        </p>
      </div>

      <div className="col-span-12 md:col-span-6 bg-white text-[#061E44] border-t-4 border-t-[#C69B3D] rounded-xl p-4 flex flex-col justify-between shadow-lg">
        <div className="flex items-center justify-between gap-2">
          <div>
            <p className="text-[11px] font-mono-tabular uppercase tracking-wider text-[#B4882D] font-semibold">
              Capital-to-Sustainability Flywheel
            </p>
            <p className="text-xs text-slate-600 mt-0.5">
              Linking Afreximbank infrastructure financing directly to recurring operational cash generation.
            </p>
          </div>
          <div className="w-9 h-9 rounded-full bg-amber-50 border border-[#C69B3D]/50 flex items-center justify-center shrink-0">
            <RefreshCw className="w-4 h-4 text-[#B4882D]" />
          </div>
        </div>

        <div className="space-y-2 my-auto py-2">
          {cycleSteps.map((item) => (
            <div key={item.step} className="flex items-center gap-2.5">
              <div className={`w-8 h-8 rounded-lg flex items-center justify-center font-mono-tabular text-xs font-bold shrink-0 ${item.color}`}>
                {item.step}
              </div>
              <div className="flex-1 bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 flex items-center justify-between gap-2">
                <span className="text-xs font-bold text-[#061E44]">{item.title}</span>
                <span className="text-[11px] text-slate-600">{item.detail}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-[#061E44] text-white rounded-lg px-3.5 py-2.5 flex items-center justify-between gap-3">
          <p className="text-[11px] text-[#FDE68A] font-medium">
            Commercial training &amp; lab testing surpluses support scholarship continuity and debt service.
          </p>
        </div>
      </div>
    </div>
  );
};

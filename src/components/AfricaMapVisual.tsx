import React, { useState } from 'react';

interface CorridorNode {
  id: string;
  iso: string;
  country: string;
  city: string;
  x: number;
  y: number;
  labelX: number;
  labelY: number;
  anchor: 'start' | 'end' | 'middle';
  tier: 'hub' | 'sadc' | 'continental';
  tierLabel: string;
  sectorBase: string;
  qiotaaRole: string;
  corridorFocus: string;
}

const CORRIDORS: CorridorNode[] = [
  {
    id: 'lesotho',
    iso: 'LSO',
    country: 'Lesotho',
    city: 'Maseru (QIOTAA Hub)',
    x: 289,
    y: 380,
    labelX: 334,
    labelY: 398,
    anchor: 'start',
    tier: 'hub',
    tierLabel: 'Continental Anchor Hub',
    sectorBase: '$490M–$500M exports · 30k–45k workers',
    qiotaaRole: 'Ha Tetsane campus & live factory ecosystem',
    corridorFocus: 'Targeting >$1B apparel exports by 2033',
  },
  {
    id: 'south-africa',
    iso: 'ZAF',
    country: 'South Africa',
    city: 'Johannesburg / Durban',
    x: 274,
    y: 373,
    labelX: 236,
    labelY: 414,
    anchor: 'end',
    tier: 'sadc',
    tierLabel: 'SADC Primary Corridor',
    sectorBase: 'Largest regional apparel retail & buyer hub',
    qiotaaRole: 'Direct overland buyer & supply chain link',
    corridorFocus: 'Merchandising, QA & planning leaders',
  },
  {
    id: 'eswatini',
    iso: 'SWZ',
    country: 'Eswatini',
    city: 'Mbabane / Matsapha',
    x: 308,
    y: 365,
    labelX: 344,
    labelY: 370,
    anchor: 'start',
    tier: 'sadc',
    tierLabel: 'SADC Primary Corridor',
    sectorBase: 'Active SADC garment manufacturing cluster',
    qiotaaRole: 'Cross-border technical & supervisor upskilling',
    corridorFocus: 'Industrial engineering & lean line flow',
  },
  {
    id: 'botswana',
    iso: 'BWA',
    country: 'Botswana',
    city: 'Gaborone',
    x: 270,
    y: 350,
    labelX: 256,
    labelY: 344,
    anchor: 'end',
    tier: 'sadc',
    tierLabel: 'SADC Recruitment Corridor',
    sectorBase: 'SACU textile assembly & regional trade base',
    qiotaaRole: 'Priority SADC student cohort recruitment',
    corridorFocus: 'Floor supervision & pattern grading',
  },
  {
    id: 'namibia',
    iso: 'NAM',
    country: 'Namibia',
    city: 'Windhoek / Walvis Bay',
    x: 232,
    y: 344,
    labelX: 218,
    labelY: 346,
    anchor: 'end',
    tier: 'sadc',
    tierLabel: 'SADC Recruitment Corridor',
    sectorBase: 'Atlantic port corridor & SACU partner',
    qiotaaRole: 'Western SADC regional learner catchment',
    corridorFocus: 'Apparel supply chain & factory leadership',
  },
  {
    id: 'zimbabwe',
    iso: 'ZWE',
    country: 'Zimbabwe',
    city: 'Harare / Bulawayo',
    x: 302,
    y: 326,
    labelX: 302,
    labelY: 314,
    anchor: 'middle',
    tier: 'sadc',
    tierLabel: 'SADC Value-Chain Corridor',
    sectorBase: 'Cotton cultivation & textile milling base',
    qiotaaRole: 'Cotton-to-clothing technical talent pipeline',
    corridorFocus: 'Textile testing, CAD & production control',
  },
  {
    id: 'mozambique',
    iso: 'MOZ',
    country: 'Mozambique',
    city: 'Maputo / Beira',
    x: 322,
    y: 346,
    labelX: 346,
    labelY: 344,
    anchor: 'start',
    tier: 'sadc',
    tierLabel: 'SADC Maritime Corridor',
    sectorBase: 'Indian Ocean port access & raw cotton',
    qiotaaRole: 'Eastern SADC logistics & skills exchange',
    corridorFocus: 'Export compliance & operations management',
  },
  {
    id: 'zambia',
    iso: 'ZMB',
    country: 'Zambia',
    city: 'Lusaka / Chipata',
    x: 288,
    y: 301,
    labelX: 274,
    labelY: 298,
    anchor: 'end',
    tier: 'sadc',
    tierLabel: 'SADC Cotton Belt',
    sectorBase: 'Major SADC cotton & ginning cluster',
    qiotaaRole: 'Upstream fibre-to-garment cohort linkage',
    corridorFocus: 'Quality metrology & merchandising skills',
  },
  {
    id: 'malawi',
    iso: 'MWI',
    country: 'Malawi',
    city: 'Lilongwe / Blantyre',
    x: 324,
    y: 298,
    labelX: 336,
    labelY: 298,
    anchor: 'start',
    tier: 'sadc',
    tierLabel: 'SADC Recruitment Corridor',
    sectorBase: 'Cotton-to-apparel processing expansion',
    qiotaaRole: 'SADC scholarship & cohort intake bridge',
    corridorFocus: 'Garment construction & line supervision',
  },
  {
    id: 'kenya',
    iso: 'KEN',
    country: 'Kenya',
    city: 'Nairobi / Mombasa',
    x: 347,
    y: 233,
    labelX: 360,
    labelY: 234,
    anchor: 'start',
    tier: 'continental',
    tierLabel: 'AfCFTA East Africa Hub',
    sectorBase: 'Leading East African EPZ apparel exporter',
    qiotaaRole: 'Pan-African 3D CAD & faculty exchange',
    corridorFocus: 'Digital tech packs & buyer speed-to-market',
  },
  {
    id: 'nigeria',
    iso: 'NGA',
    country: 'Nigeria',
    city: 'Lagos / Kano',
    x: 165,
    y: 193,
    labelX: 152,
    labelY: 190,
    anchor: 'end',
    tier: 'continental',
    tierLabel: 'AfCFTA West Africa Hub',
    sectorBase: 'Largest West African textile & cotton demand',
    qiotaaRole: 'AfCFTA cotton-to-garment leadership corridor',
    corridorFocus: 'Apparel SMEs & plant entrepreneurship',
  },
  {
    id: 'egypt',
    iso: 'EGY',
    country: 'Egypt',
    city: 'Cairo / Alexandria',
    x: 302,
    y: 68,
    labelX: 315,
    labelY: 66,
    anchor: 'start',
    tier: 'continental',
    tierLabel: 'Afreximbank HQ Corridor',
    sectorBase: 'Afreximbank HQ & vertically integrated mills',
    qiotaaRole: 'Strategic DFI finance & textile tech link',
    corridorFocus: 'Continental R&D & benchmark excellence',
  },
];

interface AfricaMapVisualProps {
  mode: 'continental' | 'recruitment';
}

export const AfricaMapVisual: React.FC<AfricaMapVisualProps> = ({ mode }) => {
  const [selectedId, setSelectedId] = useState<string>('lesotho');

  const visibleNodes =
    mode === 'continental'
      ? CORRIDORS
      : CORRIDORS.filter(
          (c) => c.tier === 'hub' || c.tier === 'sadc' || c.id === 'kenya' || c.id === 'nigeria'
        );

  const selected = visibleNodes.find((c) => c.id === selectedId) ?? visibleNodes[0];
  const hub = CORRIDORS[0];

  return (
    <div className="relative w-full h-full flex flex-col justify-between bg-gradient-to-br from-[#07152D] via-[#061E44] to-[#041129] border border-[#234173] rounded-xl p-3.5 overflow-hidden">
      {/* Top Header */}
      <div className="flex items-center justify-between gap-2 pb-2 border-b border-white/10 shrink-0">
        <div className="flex items-center gap-2 min-w-0">
          <span className="w-2 h-2 rounded-full bg-[#C4161C] ring-2 ring-[#FDE68A]/60 shrink-0" />
          <p className="text-[11px] font-mono-tabular uppercase tracking-wider text-[#D9B35F] truncate">
            {mode === 'continental'
              ? 'Continental Apparel & Trade Network · 12 Corridors'
              : 'SADC & AfCFTA Student Catchment · Country Specs'}
          </p>
        </div>
        <div className="flex items-center gap-3 text-[10px] font-mono-tabular text-slate-300 shrink-0">
          <span className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-[#C4161C] border border-[#FDE68A] inline-block" />
            Hub
          </span>
          <span className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-[#60A5FA] inline-block" />
            SADC
          </span>
          <span className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-[#D9B35F] inline-block" />
            AfCFTA
          </span>
        </div>
      </div>

      {/* Main Split: Enhanced SVG Map (Left) + Country Specification & Selector (Right) */}
      <div className="grid grid-cols-12 gap-3 flex-1 min-h-0 pt-2.5 items-stretch">
        {/* Geographic Cartography Map */}
        <div className="col-span-12 sm:col-span-7 relative rounded-lg bg-[#041026]/85 border border-[#1B345E] flex items-center justify-center overflow-hidden p-1.5">
          <svg
            viewBox="42 18 395 415"
            className="w-full h-full max-h-[385px]"
            role="img"
            aria-label="Interactive map of Africa highlighting Lesotho and QIOTAA country corridor specifications"
          >
            <defs>
              <radialGradient id="hubGlow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#C4161C" stopOpacity="0.55" />
                <stop offset="50%" stopColor="#D9B35F" stopOpacity="0.24" />
                <stop offset="100%" stopColor="#061E44" stopOpacity="0" />
              </radialGradient>
              <radialGradient id="sadcHalo" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#3B82C4" stopOpacity="0.22" />
                <stop offset="100%" stopColor="#3B82C4" stopOpacity="0" />
              </radialGradient>
              <linearGradient id="africaLand" x1="15%" y1="5%" x2="85%" y2="95%">
                <stop offset="0%" stopColor="#163566" />
                <stop offset="55%" stopColor="#10274D" />
                <stop offset="100%" stopColor="#0A1A38" />
              </linearGradient>
              <filter id="nodeGlow" x="-40%" y="-40%" width="180%" height="180%">
                <feGaussianBlur stdDeviation="2.5" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* Cartographic Ocean Graticule */}
            <g stroke="#163059" strokeWidth="0.6" strokeDasharray="2 4">
              <line x1="48" y1="103" x2="430" y2="103" />
              <line x1="48" y1="227" x2="430" y2="227" />
              <line x1="48" y1="350" x2="430" y2="350" />
              <line x1="148" y1="22" x2="148" y2="425" />
              <line x1="250" y1="22" x2="250" y2="425" />
              <line x1="352" y1="22" x2="352" y2="425" />
            </g>
            <text x="52" y="222" fill="#2D528C" fontSize="7.5" fontFamily="IBM Plex Mono, monospace">
              0° EQUATOR
            </text>
            <text x="52" y="346" fill="#2D528C" fontSize="7.5" fontFamily="IBM Plex Mono, monospace">
              23.5° S CAPRICORN
            </text>

            {/* Precision Geographically Accurate Africa Vector Silhouette */}
            <path
              d="M 118,40 L 142,36 L 163,34 L 198,32 L 214,48 L 240,66 L 274,64 L 302,64 L 315,70 L 328,96 L 339,124 L 356,148 L 370,166 L 411,165 L 402,188 L 380,216 L 352,248 L 349,262 L 356,282 L 348,308 L 326,330 L 315,363 L 307,383 L 279,404 L 250,409 L 242,404 L 234,376 L 222,346 L 218,306 L 215,273 L 200,245 L 196,225 L 198,206 L 182,194 L 165,193 L 127,199 L 108,204 L 88,192 L 77,177 L 58,150 L 66,132 L 60,117 L 78,86 L 109,51 Z"
              fill="url(#africaLand)"
              stroke="#3B6CB7"
              strokeWidth="1.6"
              strokeLinejoin="round"
            />

            {/* Madagascar */}
            <path
              d="M 401,290 L 408,308 L 396,342 L 380,360 L 371,346 L 374,322 L 388,298 Z"
              fill="#112A54"
              stroke="#3B6CB7"
              strokeWidth="1.3"
              strokeLinejoin="round"
            />

            {/* Lake Victoria subtle geographic detail */}
            <ellipse cx="316" cy="233" rx="6" ry="7.5" fill="#06152E" stroke="#2D528C" strokeWidth="0.7" />

            {/* SADC Priority Cluster Halo */}
            <circle cx="282" cy="346" r="88" fill="url(#sadcHalo)" />
            <circle
              cx="282"
              cy="346"
              r="88"
              fill="none"
              stroke="#3B82C4"
              strokeOpacity="0.32"
              strokeWidth="1"
              strokeDasharray="3 3"
            />
            <text x="200" y="268" fill="#60A5FA" fillOpacity="0.75" fontSize="8" fontFamily="IBM Plex Mono, monospace">
              SADC CORRIDOR ZONE
            </text>

            {/* Animated Trade & Student Flow Arcs from Maseru, Lesotho */}
            {visibleNodes
              .filter((n) => n.id !== 'lesotho')
              .map((node) => {
                const bendX = (hub.x + node.x) / 2 + (node.x < hub.x ? -26 : 22);
                const bendY = (hub.y + node.y) / 2 - (node.tier === 'continental' ? 28 : 16);
                const isSelected = selected.id === node.id;
                return (
                  <g key={`arc-${node.id}`}>
                    {isSelected && (
                      <path
                        d={`M ${hub.x},${hub.y} Q ${bendX},${bendY} ${node.x},${node.y}`}
                        fill="none"
                        stroke="#FDE68A"
                        strokeWidth="4.2"
                        strokeOpacity="0.22"
                      />
                    )}
                    <path
                      d={`M ${hub.x},${hub.y} Q ${bendX},${bendY} ${node.x},${node.y}`}
                      fill="none"
                      stroke={
                        isSelected
                          ? '#FDE68A'
                          : node.tier === 'sadc'
                            ? '#60A5FA'
                            : '#C69B3D'
                      }
                      strokeWidth={isSelected ? '2.2' : '1.15'}
                      strokeOpacity={isSelected ? '0.98' : '0.45'}
                      className="animate-route-flow"
                    />
                  </g>
                );
              })}

            {/* Hub Pulse Glow */}
            <circle cx={hub.x} cy={hub.y} r="32" fill="url(#hubGlow)" />

            {/* Country Markers + Leader Labels */}
            {visibleNodes.map((node) => {
              const isHub = node.tier === 'hub';
              const isSelected = selected.id === node.id;
              return (
                <g
                  key={node.id}
                  className="cursor-pointer"
                  onClick={() => setSelectedId(node.id)}
                  role="button"
                  tabIndex={0}
                  aria-label={`${node.country} (${node.iso}) - ${node.city}`}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setSelectedId(node.id);
                    }
                  }}
                >
                  {/* Leader line to non-overlapping label */}
                  <line
                    x1={node.x}
                    y1={node.y}
                    x2={node.labelX}
                    y2={node.labelY - 2}
                    stroke={isSelected || isHub ? '#FDE68A' : '#3B6CB7'}
                    strokeOpacity={isSelected || isHub ? 0.85 : 0.45}
                    strokeWidth={isSelected || isHub ? 1.1 : 0.7}
                  />

                  {/* Selection ring */}
                  {isSelected && (
                    <circle
                      cx={node.x}
                      cy={node.y}
                      r={isHub ? 12 : 9.5}
                      fill="none"
                      stroke="#FDE68A"
                      strokeWidth="1.4"
                      strokeOpacity="0.9"
                    />
                  )}

                  {/* Main Dot */}
                  <circle
                    cx={node.x}
                    cy={node.y}
                    r={isHub ? 7 : isSelected ? 5.8 : 4}
                    fill={
                      isHub
                        ? '#C4161C'
                        : isSelected
                          ? '#FDE68A'
                          : node.tier === 'sadc'
                            ? '#60A5FA'
                            : '#D9B35F'
                    }
                    stroke={isHub || isSelected ? '#FFFFFF' : '#041026'}
                    strokeWidth={isHub || isSelected ? '1.6' : '1.2'}
                    filter={isSelected || isHub ? 'url(#nodeGlow)' : undefined}
                  />

                  {/* Label Pill / ISO Text */}
                  <text
                    x={node.labelX}
                    y={node.labelY}
                    textAnchor={node.anchor}
                    fill={isHub ? '#FDE68A' : isSelected ? '#FFFFFF' : '#CBD5E1'}
                    fontSize={isHub ? '9.5' : isSelected ? '9' : '8'}
                    fontWeight={isHub || isSelected ? '700' : '600'}
                    fontFamily="IBM Plex Mono, monospace"
                  >
                    {isHub ? 'LESOTHO · HUB' : isSelected ? `${node.iso} · ${node.country.toUpperCase()}` : node.iso}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Country Specification Spotlight + Interactive Directory (Right) */}
        <div className="col-span-12 sm:col-span-5 flex flex-col justify-between gap-2.5 min-h-0">
          {/* Active Country Specification Highlight Card */}
          <div className="bg-[#041026]/95 border border-[#C69B3D]/70 rounded-lg p-3 shadow-lg flex flex-col justify-between">
            <div className="flex items-start justify-between gap-2 pb-2 border-b border-white/10">
              <div className="min-w-0">
                <p className="text-[10px] font-mono-tabular uppercase tracking-wider text-[#D9B35F]">
                  {selected.tierLabel}
                </p>
                <h4 className="font-display font-bold text-base text-white leading-tight mt-0.5 truncate">
                  {selected.country}
                </h4>
                <p className="text-[11px] text-[#93C5FD] truncate">{selected.city}</p>
              </div>
              <span className="px-2 py-0.5 rounded bg-[#A80F14] border border-white/20 font-mono-tabular text-[10px] font-bold text-white shrink-0">
                {selected.iso}
              </span>
            </div>

            <div className="mt-2.5 space-y-2 text-[11px]">
              <div>
                <p className="text-[9px] font-mono-tabular uppercase tracking-wider text-slate-400">
                  Industrial &amp; Trade Base
                </p>
                <p className="text-slate-100 font-medium leading-snug mt-0.5">
                  {selected.sectorBase}
                </p>
              </div>
              <div>
                <p className="text-[9px] font-mono-tabular uppercase tracking-wider text-slate-400">
                  QIOTAA Strategic Role
                </p>
                <p className="text-slate-100 font-medium leading-snug mt-0.5">
                  {selected.qiotaaRole}
                </p>
              </div>
              <div>
                <p className="text-[9px] font-mono-tabular uppercase tracking-wider text-slate-400">
                  Target Talent &amp; Impact
                </p>
                <p className="text-[#FDE68A] font-medium leading-snug mt-0.5">
                  {selected.corridorFocus}
                </p>
              </div>
            </div>
          </div>

          {/* Clickable Country Specification Selector */}
          <div className="flex-1 flex flex-col justify-end min-h-0">
            <p className="text-[9px] font-mono-tabular uppercase tracking-wider text-[#93C5FD] mb-1.5">
              Highlight Country Specification
            </p>
            <div className="grid grid-cols-2 gap-1.5">
              {visibleNodes.map((node) => {
                const isSelected = selected.id === node.id;
                const isHub = node.tier === 'hub';
                return (
                  <button
                    key={node.id}
                    type="button"
                    onClick={() => setSelectedId(node.id)}
                    className={`text-left px-2 py-1.5 rounded-md border transition-colors flex items-center justify-between gap-1.5 ${
                      isSelected
                        ? isHub
                          ? 'bg-[#A80F14] border-[#FDE68A] text-white'
                          : 'bg-[#142E5A] border-[#D9B35F] text-white'
                        : 'bg-[#091A38] border-[#1B345E] text-slate-300 hover:text-white hover:border-[#3B82C4]'
                    }`}
                  >
                    <span className="text-[11px] font-medium truncate">{node.country}</span>
                    <span
                      className={`text-[9px] font-mono-tabular shrink-0 ${
                        isSelected ? 'text-[#FDE68A]' : 'text-slate-400'
                      }`}
                    >
                      {node.iso}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

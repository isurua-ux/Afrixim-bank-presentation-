import React from 'react';
import { Volume2, X } from 'lucide-react';
import type { SlideDefinition } from '../data/presentationTypes';

interface SpeakerNotesDrawerProps {
  isOpen: boolean;
  slide: SlideDefinition;
  fullSpokenScript?: string;
  isNarratingCurrent?: boolean;
  onPlayNarration?: () => void;
  onClose: () => void;
}

export const SpeakerNotesDrawer: React.FC<SpeakerNotesDrawerProps> = ({
  isOpen,
  slide,
  fullSpokenScript,
  isNarratingCurrent,
  onPlayNarration,
  onClose,
}) => {
  if (!isOpen) return null;

  return (
    <aside
      aria-label="Presenter Speaker Notes"
      className="w-full md:w-96 shrink-0 bg-[#08152B] border-l border-[#1E3762] flex flex-col h-full overflow-hidden no-print"
    >
      <div className="flex items-center justify-between px-5 py-3.5 border-b border-[#1E3762]">
        <div>
          <p className="text-[10px] font-mono-tabular uppercase tracking-wider text-[#D9B35F]">
            Speaker Notes · Slide {String(slide.number).padStart(2, '0')}
          </p>
          <p className="text-xs font-semibold text-white mt-0.5 truncate max-w-[260px]">
            {slide.headline}
          </p>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close speaker notes"
          className="p-1.5 rounded-md text-slate-300 hover:text-white hover:bg-white/10 transition-colors"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      <div className="p-5 overflow-y-auto space-y-5 text-xs">
        {onPlayNarration && (
          <div className="bg-[#0D2142] border border-[#C69B3D]/45 rounded-lg p-3.5 space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[10px] font-mono-tabular uppercase tracking-wider text-[#D9B35F] font-semibold">
                Human Presenter Voiceover
              </span>
              <button
                type="button"
                onClick={onPlayNarration}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-md text-[11px] font-semibold bg-[#A80F14] hover:bg-[#C4161C] text-white transition-colors"
              >
                <Volume2 className="w-3.5 h-3.5" />
                <span>{isNarratingCurrent ? 'Pause Voice' : 'Narrate Slide'}</span>
              </button>
            </div>
            {fullSpokenScript && (
              <p className="text-[11px] text-slate-200 leading-relaxed">
                {fullSpokenScript}
              </p>
            )}
          </div>
        )}

        <div>
          <h3 className="text-[11px] font-mono-tabular uppercase tracking-wider text-[#93C5FD] mb-2">
            Executive Talking Points
          </h3>
          <ul className="space-y-2.5 text-slate-200 leading-relaxed">
            {slide.speakerNotes.talkingPoints.map((pt, i) => (
              <li key={i} className="flex items-start gap-2">
                <span className="font-mono-tabular text-[#D9B35F] shrink-0">0{i + 1}</span>
                <span>{pt}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="pt-4 border-t border-[#1E3762]">
          <h3 className="text-[11px] font-mono-tabular uppercase tracking-wider text-[#93C5FD] mb-2">
            Assumptions, Sources &amp; Disclosures
          </h3>
          <ul className="space-y-2 text-slate-300 leading-relaxed">
            {slide.speakerNotes.assumptionsAndEvidence.map((item, i) => (
              <li key={i}>· {item}</li>
            ))}
          </ul>
        </div>

        <div className="bg-[#0D2142] border border-[#24406F] rounded-lg p-3.5">
          <p className="text-[10px] font-mono-tabular uppercase tracking-wider text-[#D9B35F] mb-1">
            Afreximbank Investment Alignment
          </p>
          <p className="text-slate-100 leading-relaxed">{slide.speakerNotes.afreximbankRelevance}</p>
        </div>
      </div>
    </aside>
  );
};

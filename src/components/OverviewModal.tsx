import React, { useState } from 'react';
import { X } from 'lucide-react';
import type { SlideDefinition, SlideSectionId } from '../data/presentationTypes';
import { SLIDE_SECTIONS } from '../data/slidesData';

interface OverviewModalProps {
  isOpen: boolean;
  slides: SlideDefinition[];
  currentSlideNumber: number;
  onSelectSlide: (slideNumber: number) => void;
  onClose: () => void;
}

export const OverviewModal: React.FC<OverviewModalProps> = ({
  isOpen,
  slides,
  currentSlideNumber,
  onSelectSlide,
  onClose,
}) => {
  const [sectionFilter, setSectionFilter] = useState<'all' | SlideSectionId>('all');

  if (!isOpen) return null;

  const filteredSlides =
    sectionFilter === 'all'
      ? slides
      : slides.filter((s) => s.section === sectionFilter);

  return (
    <div
      className="fixed inset-0 z-50 bg-[#061022]/90 backdrop-blur-sm flex items-center justify-center p-4 md:p-8"
      role="dialog"
      aria-modal="true"
      aria-label="Presentation Slide Overview"
    >
      <div className="bg-[#0B1B36] border border-[#223C69] rounded-2xl w-full max-w-6xl max-h-[88vh] flex flex-col overflow-hidden shadow-2xl">
        <div className="flex items-center justify-between gap-4 px-6 py-4 border-b border-[#1D355E]">
          <div>
            <h2 className="font-display font-bold text-lg text-white">
              Deck Overview · 25 Strategic Slides
            </h2>
            <p className="text-xs text-slate-300 mt-0.5">
              Select any slide to jump directly or filter by investment narrative chapter.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close overview"
            className="p-2 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex items-center gap-1.5 px-6 py-3 border-b border-[#1D355E] overflow-x-auto">
          <button
            type="button"
            onClick={() => setSectionFilter('all')}
            className={`px-3 py-1.5 rounded-md text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
              sectionFilter === 'all'
                ? 'bg-[#C69B3D] text-[#061022]'
                : 'text-slate-300 hover:text-white hover:bg-white/10'
            }`}
          >
            All 25 Slides
          </button>
          {SLIDE_SECTIONS.map((sec) => (
            <button
              key={sec.id}
              type="button"
              onClick={() => setSectionFilter(sec.id)}
              className={`px-3 py-1.5 rounded-md text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                sectionFilter === sec.id
                  ? 'bg-[#C69B3D] text-[#061022]'
                  : 'text-slate-300 hover:text-white hover:bg-white/10'
              }`}
            >
              {sec.label}
            </button>
          ))}
        </div>

        <div className="p-6 overflow-y-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {filteredSlides.map((s) => {
            const isCurrent = s.number === currentSlideNumber;
            return (
              <button
                key={s.number}
                type="button"
                onClick={() => {
                  onSelectSlide(s.number);
                  onClose();
                }}
                className={`text-left rounded-xl p-4 border transition-colors flex flex-col justify-between min-h-[132px] ${
                  isCurrent
                    ? 'bg-[#132B54] border-[#C69B3D]'
                    : 'bg-[#08152B] border-[#1D355E] hover:border-[#3B82C4]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono-tabular text-xs font-semibold text-[#D9B35F]">
                      Slide {String(s.number).padStart(2, '0')}
                    </span>
                    <span className="text-[10px] font-mono-tabular text-slate-400 uppercase">
                      {s.theme === 'light' ? 'Light' : 'Navy'}
                    </span>
                  </div>
                  <p className="text-xs font-semibold text-white mt-2 leading-snug line-clamp-2">
                    {s.headline}
                  </p>
                </div>
                <p className="text-[11px] text-slate-400 mt-2 line-clamp-2 leading-tight">
                  {s.centralMessage}
                </p>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

import React, { useEffect, useRef, useState } from 'react';
import type { PresentationEditableState, SlideDefinition } from '../data/presentationTypes';
import { Slides01to12 } from './slides/Slides01to12';
import { Slides13to25 } from './slides/Slides13to25';
import { assetUrl } from '../utils/assetUrl';

interface SlideRendererProps {
  slide: SlideDefinition;
  totalSlides: number;
  editableState: PresentationEditableState;
  isPresenting: boolean;
  onOpenEditor: (focusTab: 'investment' | 'kpis' | 'photos') => void;
}

const VIRTUAL_WIDTH = 1280;
const VIRTUAL_HEIGHT = 720;

export const SlideRenderer: React.FC<SlideRendererProps> = ({
  slide,
  totalSlides,
  editableState,
  isPresenting,
  onOpenEditor,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState<number>(1);
  const [isMobile, setIsMobile] = useState<boolean>(false);

  useEffect(() => {
    const updateScale = () => {
      const mobile = window.innerWidth < 768;
      setIsMobile(mobile);
      if (!containerRef.current || mobile) return;
      const rect = containerRef.current.getBoundingClientRect();
      const scaleX = rect.width / VIRTUAL_WIDTH;
      const scaleY = rect.height / VIRTUAL_HEIGHT;
      setScale(Math.min(scaleX, scaleY, 1.45));
    };

    updateScale();
    const observer = new ResizeObserver(updateScale);
    if (containerRef.current) {
      observer.observe(containerRef.current);
    }
    window.addEventListener('resize', updateScale);
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', updateScale);
    };
  }, [isPresenting]);

  const isFullBleed = slide.number === 1 || slide.number === 25;
  const isLight = slide.theme === 'light';

  const bgClass = isFullBleed
    ? 'bg-[#04132E] text-white'
    : isLight
      ? 'bg-gradient-to-br from-[#FFFFFF] via-[#F8FAFC] to-[#F1F5F9] text-[#061E44]'
      : 'bg-gradient-to-br from-[#0A1933] via-[#0E2244] to-[#08152C] text-white';

  const slideInner = isFullBleed ? (
    slide.number <= 12 ? (
      <Slides01to12
        slideNumber={slide.number}
        editableState={editableState}
        isPresenting={isPresenting}
        onOpenEditor={onOpenEditor}
      />
    ) : (
      <Slides13to25
        slideNumber={slide.number}
        editableState={editableState}
        isPresenting={isPresenting}
        onOpenEditor={onOpenEditor}
      />
    )
  ) : (
    <div className="relative w-full h-full flex flex-col justify-between px-8 py-6 md:px-10 md:py-7 overflow-hidden">
      {/* Crisp QIOTAA Tricolour Top Accent Rule */}
      <div
        aria-hidden="true"
        className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#A80F14] via-[#C69B3D] to-[#3B82C4]"
      />

      {/* Subtle Textile Warp-and-Weft Corner Motif */}
      <svg
        aria-hidden="true"
        className={`pointer-events-none absolute -right-12 -top-12 w-72 h-72 ${
          isLight ? 'opacity-[0.045] text-[#061E44]' : 'opacity-[0.07] text-[#C69B3D]'
        }`}
        viewBox="0 0 200 200"
        fill="none"
      >
        {Array.from({ length: 10 }).map((_, idx) => (
          <React.Fragment key={idx}>
            <line
              x1={idx * 20}
              y1="0"
              x2={idx * 20}
              y2="200"
              stroke="currentColor"
              strokeWidth="1"
              strokeDasharray="6 4"
            />
            <line
              x1="0"
              y1={idx * 20}
              x2="200"
              y2={idx * 20}
              stroke="currentColor"
              strokeWidth="1"
              strokeDasharray="10 4"
            />
          </React.Fragment>
        ))}
        <circle cx="100" cy="100" r="68" stroke="#A80F14" strokeWidth="1.5" />
      </svg>

      {/* Header Zone */}
      <div
        className={`relative z-10 flex items-end justify-between gap-6 pb-3.5 border-b ${
          isLight ? 'border-slate-200' : 'border-white/15'
        }`}
      >
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <span
              className={`w-1.5 h-3.5 rounded-sm shrink-0 ${
                isLight ? 'bg-[#A80F14]' : 'bg-[#C69B3D]'
              }`}
            />
            <p
              className={`text-xs font-mono-tabular tracking-wide ${
                isLight ? 'text-[#A80F14] font-semibold' : 'text-[#FDE68A]'
              }`}
            >
              {slide.kicker}
            </p>
          </div>
          <h2
            className={`font-display font-bold text-2xl md:text-[28px] leading-[1.12] tracking-tight mt-1 ${
              isLight ? 'text-[#061E44]' : 'text-white'
            }`}
          >
            {slide.headline}
          </h2>
        </div>

        <div className="hidden md:block text-right shrink-0 max-w-xs">
          <p className={`text-xs leading-snug ${isLight ? 'text-slate-600' : 'text-slate-200'}`}>
            {slide.centralMessage}
          </p>
        </div>
      </div>

      {/* Main Content Zone */}
      <div className="flex-1 min-h-0 py-4">
        {slide.number <= 12 ? (
          <Slides01to12
            slideNumber={slide.number}
            editableState={editableState}
            isPresenting={isPresenting}
            onOpenEditor={onOpenEditor}
          />
        ) : (
          <Slides13to25
            slideNumber={slide.number}
            editableState={editableState}
            isPresenting={isPresenting}
            onOpenEditor={onOpenEditor}
          />
        )}
      </div>

      {/* Quiet Slide Footer */}
      <div
        className={`flex items-center justify-between pt-2.5 border-t text-[11px] ${
          isLight ? 'border-slate-200 text-slate-500' : 'border-white/15 text-slate-400'
        }`}
      >
        <div className="flex items-center gap-2">
          <img
            src={assetUrl('/assets/qiotaa-crest.png')}
            alt="QIOTAA Crest"
            className={`w-4 h-4 object-contain ${isLight ? '' : 'bg-white rounded-sm p-[1px]'}`}
          />
          <span className={`font-semibold ${isLight ? 'text-[#A80F14]' : 'text-slate-200'}`}>
            QIOTAA
          </span>
          <span aria-hidden="true">·</span>
          <span>Strategic Investment Proposal to Afreximbank</span>
        </div>
        <span className="font-mono-tabular">
          {String(slide.number).padStart(2, '0')} / {totalSlides}
        </span>
      </div>
    </div>
  );

  if (isMobile) {
    return (
      <div className="w-full px-3 py-3 overflow-y-auto" data-testid="slide-stage-mobile">
        <div className={`rounded-xl overflow-hidden border border-white/15 shadow-2xl ${bgClass}`}>
          {!isFullBleed && (
            <div className="px-4 pt-3 text-xs text-slate-400 border-b border-white/10 pb-2">
              {slide.centralMessage}
            </div>
          )}
          {slideInner}
        </div>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className="w-full h-full flex items-center justify-center p-4 overflow-hidden"
      data-testid="slide-stage"
    >
      <div
        style={{
          width: `${VIRTUAL_WIDTH * scale}px`,
          height: `${VIRTUAL_HEIGHT * scale}px`,
        }}
        className="relative shrink-0"
      >
        <div
          style={{
            width: `${VIRTUAL_WIDTH}px`,
            height: `${VIRTUAL_HEIGHT}px`,
            transform: `scale(${scale})`,
            transformOrigin: 'top left',
          }}
          className={`rounded-xl overflow-hidden shadow-2xl border ${
            isLight ? 'border-slate-200' : 'border-white/15'
          } ${bgClass}`}
        >
          <div key={slide.number} className="w-full h-full animate-slide-enter">
            {slideInner}
          </div>
        </div>
      </div>
    </div>
  );
};

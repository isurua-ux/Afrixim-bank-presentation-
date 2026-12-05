import { useCallback, useEffect, useState } from 'react';
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Download,
  FileText,
  LayoutGrid,
  Maximize2,
  Minimize2,
  Play,
  Printer,
  Volume2,
} from 'lucide-react';
import type { PresentationEditableState } from './data/presentationTypes';
import { SLIDES, SLIDE_SECTIONS } from './data/slidesData';
import {
  STORAGE_KEY,
  clampSlideIndex,
  createDefaultEditableState,
  normalizeInvestmentLines,
} from './utils/financialModel';
import { SlideRenderer } from './components/SlideRenderer';
import { OverviewModal } from './components/OverviewModal';
import { SpeakerNotesDrawer } from './components/SpeakerNotesDrawer';
import { PlaceholderEditorModal } from './components/PlaceholderEditorModal';
import { VoiceoverPresenterBar } from './components/VoiceoverPresenterBar';
import { useVoiceoverPresenter } from './hooks/useVoiceoverPresenter';
import {
  assetUrl,
  injectStateIntoStandaloneHtml,
  type StandaloneGlobals,
} from './utils/assetUrl';

function loadEditableState(): PresentationEditableState {
  const defaults = createDefaultEditableState();
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<PresentationEditableState>;
      return {
        investmentLines: Array.isArray(parsed.investmentLines)
          ? normalizeInvestmentLines(parsed.investmentLines)
          : defaults.investmentLines,
        kpis: Array.isArray(parsed.kpis) ? parsed.kpis : defaults.kpis,
        institutionContact: parsed.institutionContact ?? defaults.institutionContact,
        proposalDate: parsed.proposalDate ?? defaults.proposalDate,
        practicalPhotoMain: parsed.practicalPhotoMain,
        practicalPhotoSecondary: parsed.practicalPhotoSecondary,
      };
    }
    const injected = (window as unknown as StandaloneGlobals).__QIOTAA_INITIAL_STATE__;
    if (injected) {
      return {
        investmentLines: Array.isArray(injected.investmentLines)
          ? normalizeInvestmentLines(injected.investmentLines)
          : defaults.investmentLines,
        kpis: Array.isArray(injected.kpis) ? injected.kpis : defaults.kpis,
        institutionContact: injected.institutionContact ?? defaults.institutionContact,
        proposalDate: injected.proposalDate ?? defaults.proposalDate,
        practicalPhotoMain: injected.practicalPhotoMain,
        practicalPhotoSecondary: injected.practicalPhotoSecondary,
      };
    }
    return defaults;
  } catch {
    return defaults;
  }
}

function getInitialSlideIndex(): number {
  try {
    const params = new URLSearchParams(window.location.search);
    const slideParam = params.get('slide');
    if (slideParam) {
      const parsed = Number.parseInt(slideParam, 10);
      if (!Number.isNaN(parsed)) {
        return clampSlideIndex(parsed - 1, SLIDES.length);
      }
    }
  } catch {
    // ignore URL errors
  }
  return 0;
}

function getInitialPresentingMode(): boolean {
  try {
    const params = new URLSearchParams(window.location.search);
    return params.get('present') === '1';
  } catch {
    return false;
  }
}

export default function App() {
  const [slideIndex, setSlideIndex] = useState<number>(getInitialSlideIndex);
  const [notesOpen, setNotesOpen] = useState<boolean>(false);
  const [overviewOpen, setOverviewOpen] = useState<boolean>(false);
  const [isPresenting, setIsPresenting] = useState<boolean>(getInitialPresentingMode);
  const [editorState, setEditorState] = useState<{
    open: boolean;
    tab: 'investment' | 'kpis' | 'photos';
  }>({ open: false, tab: 'investment' });
  const [editableData, setEditableData] = useState<PresentationEditableState>(loadEditableState);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
  const [downloadStatus, setDownloadStatus] = useState<'idle' | 'downloading' | 'done'>('idle');

  const currentSlide = SLIDES[slideIndex] ?? SLIDES[0];

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(editableData));
    } catch {
      // ignore storage errors
    }
  }, [editableData]);

  const goToSlideNumber = useCallback((num: number) => {
    setSlideIndex(clampSlideIndex(num - 1, SLIDES.length));
  }, []);

  const nextSlide = useCallback(() => {
    setSlideIndex((prev) => clampSlideIndex(prev + 1, SLIDES.length));
  }, []);

  const prevSlide = useCallback(() => {
    setSlideIndex((prev) => clampSlideIndex(prev - 1, SLIDES.length));
  }, []);

  const voicePresenter = useVoiceoverPresenter({
    slideNumber: currentSlide.number,
    totalSlides: SLIDES.length,
    editableState: editableData,
    onAdvanceSlide: nextSlide,
  });

  const handleDownloadHtml = useCallback(async () => {
    if (downloadStatus === 'downloading') return;
    setDownloadStatus('downloading');
    try {
      let templateHtml = '';
      if (window.location.protocol === 'file:') {
        const clone = document.documentElement.cloneNode(true) as HTMLElement;
        const rootNode = clone.querySelector('#root');
        if (rootNode) {
          rootNode.innerHTML = '';
        }
        templateHtml = `<!doctype html>\n${clone.outerHTML}`;
      } else {
        const response = await fetch('/qiotaa-presentation.html');
        if (!response.ok) {
          throw new Error(`Failed to fetch standalone presentation (${response.status})`);
        }
        templateHtml = await response.text();
      }

      const finalHtml = injectStateIntoStandaloneHtml(templateHtml, editableData);
      const blob = new Blob([finalHtml], { type: 'text/html;charset=utf-8' });
      const blobUrl = URL.createObjectURL(blob);
      const anchor = document.createElement('a');
      anchor.href = blobUrl;
      anchor.download = 'QIOTAA-Afreximbank-Presentation.html';
      document.body.appendChild(anchor);
      anchor.click();
      anchor.remove();
      window.setTimeout(() => URL.revokeObjectURL(blobUrl), 1500);
      setDownloadStatus('done');
      window.setTimeout(() => setDownloadStatus('idle'), 2500);
    } catch {
      setDownloadStatus('idle');
    }
  }, [downloadStatus, editableData]);

  const enterPresentationMode = useCallback(() => {
    setNotesOpen(false);
    setOverviewOpen(false);
    setEditorState((prev) => ({ ...prev, open: false }));
    setIsPresenting(true);
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.().catch(() => {});
    }
  }, []);

  const exitPresentationMode = useCallback(() => {
    setIsPresenting(false);
    if (document.fullscreenElement) {
      document.exitFullscreen?.().catch(() => {});
    }
  }, []);

  const toggleFullscreen = useCallback(() => {
    if (!document.fullscreenElement && !isPresenting) {
      enterPresentationMode();
    } else {
      exitPresentationMode();
    }
  }, [isPresenting, enterPresentationMode, exitPresentationMode]);

  useEffect(() => {
    const onFullscreenChange = () => {
      const fs = Boolean(document.fullscreenElement);
      setIsFullscreen(fs);
      if (!fs && isPresenting) {
        setIsPresenting(false);
      }
    };
    document.addEventListener('fullscreenchange', onFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', onFullscreenChange);
  }, [isPresenting]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable)
      ) {
        return;
      }

      if (e.key === 'Escape') {
        setOverviewOpen(false);
        setEditorState((prev) => ({ ...prev, open: false }));
        if (isPresenting) {
          setIsPresenting(false);
        }
        return;
      }

      if (overviewOpen || editorState.open) return;

      if (e.key === 'ArrowRight' || e.key === 'PageDown' || e.key === ' ') {
        e.preventDefault();
        nextSlide();
      } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
        e.preventDefault();
        prevSlide();
      } else if (e.key === 'Home') {
        e.preventDefault();
        setSlideIndex(0);
      } else if (e.key === 'End') {
        e.preventDefault();
        setSlideIndex(SLIDES.length - 1);
      } else if (e.key.toLowerCase() === 'p') {
        if (isPresenting) {
          exitPresentationMode();
        } else {
          enterPresentationMode();
        }
      } else if (e.key.toLowerCase() === 'n' && !isPresenting) {
        setNotesOpen((prev) => !prev);
      } else if (e.key.toLowerCase() === 'g' && !isPresenting) {
        setOverviewOpen((prev) => !prev);
      } else if (e.key.toLowerCase() === 'f') {
        toggleFullscreen();
      } else if (e.key.toLowerCase() === 'v') {
        if (voicePresenter.isBarOpen) {
          voicePresenter.closeBar();
        } else {
          voicePresenter.playCurrentSlide();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [
    nextSlide,
    prevSlide,
    overviewOpen,
    editorState.open,
    isPresenting,
    enterPresentationMode,
    exitPresentationMode,
    toggleFullscreen,
    voicePresenter,
  ]);

  const progressPercentage = ((slideIndex + 1) / SLIDES.length) * 100;

  return (
    <div
      data-presenting={isPresenting ? 'true' : 'false'}
      className="h-screen w-screen flex flex-col bg-[#04132E] text-slate-100 overflow-hidden relative"
    >
      {/* Subtle hover-revealed exit trigger when presenting (no visible chrome by default) */}
      {isPresenting && (
        <div className="fixed top-3 right-3 z-40 opacity-0 hover:opacity-100 focus-within:opacity-100 transition-opacity duration-200 no-print">
          <button
            type="button"
            onClick={exitPresentationMode}
            className="px-3 py-1.5 rounded-md text-xs font-medium bg-[#061E44]/90 border border-white/20 text-white shadow-lg"
          >
            Exit Presentation (Esc)
          </button>
        </div>
      )}

      {/* Strict 3-Zone Top Bar (hidden while presenting) */}
      {!isPresenting && (
        <header className="flex items-center justify-between gap-8 px-5 py-3 border-b border-[#1A3158] bg-[#061E44] shrink-0 no-print">
          {/* Zone 1: Single-line Brand Wordmark */}
          <a
            href="#slide-1"
            onClick={(e) => {
              e.preventDefault();
              goToSlideNumber(1);
            }}
            className="flex items-center gap-2.5 font-display font-bold text-base tracking-tight text-white whitespace-nowrap shrink-0"
          >
            <img
              src={assetUrl('/assets/qiotaa-crest.png')}
              alt="QIOTAA Crest"
              className="w-6 h-6 object-contain bg-white rounded p-[1px]"
            />
            <span>QIOTAA</span>
          </a>

          {/* Zone 2: Concise Chapter Navigation Links */}
          <nav
            aria-label="Presentation Chapters"
            className="hidden lg:flex items-center gap-6 text-xs font-medium text-slate-300"
          >
            {SLIDE_SECTIONS.map((sec) => {
              const isActive = currentSlide.section === sec.id;
              return (
                <button
                  key={sec.id}
                  type="button"
                  onClick={() => goToSlideNumber(sec.startSlide)}
                  className={`whitespace-nowrap shrink-0 transition-colors pb-0.5 border-b ${
                    isActive
                      ? 'text-[#D9B35F] border-[#A80F14]'
                      : 'border-transparent hover:text-white'
                  }`}
                >
                  {sec.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: 1 Primary Action */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={() => setEditorState({ open: true, tab: 'investment' })}
              className="px-4 py-2 text-xs font-semibold text-white bg-[#A80F14] rounded-lg hover:bg-[#C4161C] transition-colors whitespace-nowrap shrink-0"
            >
              Edit Figures
            </button>
          </div>
        </header>
      )}

      {/* Main Stage + Optional Speaker Notes Drawer (notes hidden while presenting) */}
      <main className="flex-1 min-h-0 flex overflow-hidden">
        <div className="flex-1 min-w-0 h-full flex flex-col overflow-hidden">
          <SlideRenderer
            slide={currentSlide}
            totalSlides={SLIDES.length}
            editableState={editableData}
            isPresenting={isPresenting}
            onOpenEditor={(tab) => setEditorState({ open: true, tab })}
          />
        </div>

        {!isPresenting && (
          <SpeakerNotesDrawer
            isOpen={notesOpen}
            slide={currentSlide}
            fullSpokenScript={voicePresenter.currentScript}
            isNarratingCurrent={voicePresenter.status === 'playing'}
            onPlayNarration={voicePresenter.togglePlayPause}
            onClose={() => setNotesOpen(false)}
          />
        )}
      </main>

      {/* Voice Presenter Studio Bar (both docked view and subtle fullscreen overlay) */}
      <VoiceoverPresenterBar
        presenter={voicePresenter}
        slideNumber={currentSlide.number}
        totalSlides={SLIDES.length}
        isPresenting={isPresenting}
        onEnterPresentWithVoice={() => {
          enterPresentationMode();
          if (voicePresenter.status !== 'playing' && voicePresenter.status !== 'loading') {
            voicePresenter.playCurrentSlide();
          }
        }}
      />

      {/* Presentation Progress Bar & Bottom Control Dock (hidden while presenting) */}
      {!isPresenting && (
        <>
          <div className="h-0.5 w-full bg-[#102344] shrink-0 no-print">
            <div
              className="h-full bg-[#C69B3D] transition-all duration-200"
              style={{ width: `${progressPercentage}%` }}
            />
          </div>

          <footer className="flex items-center justify-between gap-4 px-5 py-2.5 bg-[#061E44] border-t border-[#1A3158] shrink-0 no-print">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={prevSlide}
                disabled={slideIndex === 0}
                aria-label="Previous slide"
                className="flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-medium bg-[#0E203F] border border-[#1E3864] text-slate-200 hover:text-white disabled:opacity-40 disabled:pointer-events-none transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
                <span className="hidden sm:inline">Prev</span>
              </button>

              <span className="font-mono-tabular text-xs text-slate-300 px-2 whitespace-nowrap">
                Slide {String(currentSlide.number).padStart(2, '0')} / {SLIDES.length}
              </span>

              <button
                type="button"
                onClick={nextSlide}
                disabled={slideIndex === SLIDES.length - 1}
                aria-label="Next slide"
                className="flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-medium bg-[#0E203F] border border-[#1E3864] text-slate-200 hover:text-white disabled:opacity-40 disabled:pointer-events-none transition-colors"
              >
                <span className="hidden sm:inline">Next</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            <p className="hidden md:block text-[11px] text-slate-400 truncate">
              {currentSlide.headline}
            </p>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => {
                  if (voicePresenter.isBarOpen) {
                    voicePresenter.togglePlayPause();
                  } else {
                    voicePresenter.playCurrentSlide();
                  }
                }}
                aria-pressed={voicePresenter.isBarOpen}
                className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold border transition-colors whitespace-nowrap ${
                  voicePresenter.isBarOpen
                    ? 'bg-[#A80F14] border-[#FDE68A]/50 text-white shadow'
                    : 'bg-[#10264C] border-[#C69B3D]/70 text-[#FDE68A] hover:bg-[#173566]'
                }`}
              >
                <Volume2 className="w-3.5 h-3.5" />
                <span>
                  {voicePresenter.status === 'playing'
                    ? 'Voice Active'
                    : 'Voice Presenter'}
                </span>
              </button>

              <button
                type="button"
                onClick={enterPresentationMode}
                className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-[#C69B3D] text-[#04132E] hover:bg-[#D9B35F] transition-colors whitespace-nowrap"
              >
                <Play className="w-3.5 h-3.5" />
                <span>Present</span>
              </button>

              <button
                type="button"
                onClick={() => setNotesOpen((prev) => !prev)}
                aria-expanded={notesOpen}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors whitespace-nowrap ${
                  notesOpen
                    ? 'bg-[#132B54] border-[#C69B3D] text-white'
                    : 'bg-[#0E203F] border-[#1E3864] text-slate-200 hover:text-white'
                }`}
              >
                <FileText className="w-3.5 h-3.5" />
                <span>Speaker Notes</span>
              </button>

              <button
                type="button"
                onClick={() => setOverviewOpen(true)}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-[#0E203F] border border-[#1E3864] text-slate-200 hover:text-white transition-colors whitespace-nowrap"
              >
                <LayoutGrid className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">All Slides</span>
              </button>

              <button
                type="button"
                onClick={handleDownloadHtml}
                disabled={downloadStatus === 'downloading'}
                aria-label="Download offline HTML presentation"
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-[#0E203F] border border-[#1E3864] text-slate-200 hover:text-white hover:border-[#C69B3D] disabled:opacity-60 transition-colors whitespace-nowrap"
              >
                {downloadStatus === 'done' ? (
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                ) : (
                  <Download className="w-3.5 h-3.5 text-[#D9B35F]" />
                )}
                <span>
                  {downloadStatus === 'downloading'
                    ? 'Preparing...'
                    : downloadStatus === 'done'
                      ? 'Downloaded'
                      : 'Download HTML'}
                </span>
              </button>

              <button
                type="button"
                onClick={() => window.print()}
                aria-label="Print current slide"
                className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-[#0E203F] border border-[#1E3864] text-slate-200 hover:text-white transition-colors whitespace-nowrap"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>Print</span>
              </button>

              <button
                type="button"
                onClick={toggleFullscreen}
                aria-label={isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen'}
                className="p-1.5 rounded-lg bg-[#0E203F] border border-[#1E3864] text-slate-200 hover:text-white transition-colors"
              >
                {isFullscreen ? (
                  <Minimize2 className="w-4 h-4" />
                ) : (
                  <Maximize2 className="w-4 h-4" />
                )}
              </button>
            </div>
          </footer>
        </>
      )}

      {!isPresenting && (
        <>
          <OverviewModal
            isOpen={overviewOpen}
            slides={SLIDES}
            currentSlideNumber={currentSlide.number}
            onSelectSlide={goToSlideNumber}
            onClose={() => setOverviewOpen(false)}
          />

          <PlaceholderEditorModal
            isOpen={editorState.open}
            initialTab={editorState.tab}
            state={editableData}
            onUpdateState={setEditableData}
            onResetDefaults={() => setEditableData(createDefaultEditableState())}
            onClose={() => setEditorState((prev) => ({ ...prev, open: false }))}
          />
        </>
      )}
    </div>
  );
}

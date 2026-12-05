import React from 'react';
import {
  AlertCircle,
  Captions,
  Info,
  Loader2,
  Mic,
  Pause,
  Play,
  RotateCcw,
  SkipForward,
  Volume2,
  X,
} from 'lucide-react';
import {
  PRESENTER_VOICE_PERSONAS,
  getVoicePersona,
  type PresenterVoiceId,
} from '../utils/voiceoverScripts';
import type {
  UseVoiceoverPresenterResult,
  VoiceEngineMode,
} from '../hooks/useVoiceoverPresenter';

interface VoiceoverPresenterBarProps {
  presenter: UseVoiceoverPresenterResult;
  slideNumber: number;
  totalSlides: number;
  isPresenting: boolean;
  onEnterPresentWithVoice: () => void;
}

function formatSeconds(sec: number): string {
  if (!Number.isFinite(sec) || sec < 0) return '0:00';
  const whole = Math.floor(sec);
  const mins = Math.floor(whole / 60);
  const rem = whole % 60;
  return `${mins}:${String(rem).padStart(2, '0')}`;
}

export const VoiceoverPresenterBar: React.FC<VoiceoverPresenterBarProps> = ({
  presenter,
  slideNumber,
  totalSlides,
  isPresenting,
  onEnterPresentWithVoice,
}) => {
  if (!presenter.isBarOpen) return null;

  const isPlaying = presenter.status === 'playing';
  const isLoading = presenter.status === 'loading';
  const isError = presenter.status === 'error';
  const progressMax = presenter.duration > 0 ? presenter.duration : 1;

  const keepVisibleInFullscreen =
    presenter.showCaptions ||
    isLoading ||
    isError ||
    Boolean(presenter.quotaNotice) ||
    presenter.status === 'paused';

  return (
    <div
      aria-label="Voice Presenter Studio Controls"
      className={`no-print z-40 transition-all duration-200 ${
        isPresenting
          ? `fixed bottom-3 left-1/2 -translate-x-1/2 w-[min(96vw,1080px)] ${
              keepVisibleInFullscreen
                ? 'opacity-95'
                : 'opacity-15 hover:opacity-100 focus-within:opacity-100'
            }`
          : 'bg-[#071836] border-t border-[#1E3864] px-5 py-2.5 shrink-0'
      }`}
    >
      {/* Optional Live Captions / Presenter Script Panel */}
      {presenter.showCaptions && (
        <div
          className={`${
            isPresenting
              ? 'mb-2 rounded-xl shadow-2xl max-w-4xl mx-auto'
              : 'mb-2.5 rounded-xl max-w-6xl mx-auto'
          } bg-[#041026]/95 border border-[#C69B3D]/60 px-4 py-2.5 text-left backdrop-blur-md`}
        >
          <div className="flex items-center justify-between gap-3 mb-1">
            <div className="flex items-center gap-2">
              <Mic className="w-3.5 h-3.5 text-[#D9B35F]" />
              <span className="text-[10px] font-mono-tabular uppercase tracking-wider text-[#D9B35F] font-semibold">
                Live Presenter Narration · Slide{' '}
                {String(slideNumber).padStart(2, '0')} / {totalSlides}
              </span>
              {presenter.isUsingDeviceVoice && (
                <span className="text-[10px] font-mono-tabular text-sky-300">
                  · Device Voice ({getVoicePersona(presenter.voiceId).gender === 'female' ? 'Female' : 'Male'})
                </span>
              )}
            </div>
            <button
              type="button"
              onClick={() => presenter.setShowCaptions(false)}
              aria-label="Hide narration script"
              className="text-slate-400 hover:text-white p-0.5 rounded"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
          <p className="text-xs text-slate-100 leading-relaxed max-h-20 overflow-y-auto pr-1">
            {presenter.currentScript}
          </p>
        </div>
      )}

      {/* Quota Fallback Notice (non-blocking, presentation continues smoothly) */}
      {presenter.quotaNotice && (
        <div
          role="status"
          className={`${
            isPresenting ? 'mb-2 rounded-xl' : 'mb-2 rounded-lg max-w-7xl mx-auto'
          } bg-[#3D2B07]/95 border border-[#D9B35F]/55 px-3.5 py-2 flex items-center justify-between gap-3 text-xs text-[#FEF3C7]`}
        >
          <div className="flex items-center gap-2 min-w-0">
            <Info className="w-4 h-4 text-[#FDE68A] shrink-0" />
            <span className="truncate">{presenter.quotaNotice}</span>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => presenter.setVoiceEngine('studio')}
              className="px-2.5 py-1 rounded bg-[#D9B35F]/20 hover:bg-[#D9B35F]/30 border border-[#D9B35F]/50 text-[#FDE68A] font-semibold text-[11px] transition-colors"
            >
              Retry Studio
            </button>
            <button
              type="button"
              onClick={presenter.dismissQuotaNotice}
              aria-label="Dismiss quota notice"
              className="p-0.5 rounded text-[#FDE68A]/80 hover:text-white"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

      {/* Blocking Error Notice (for non-quota errors) */}
      {isError && presenter.errorMessage && (
        <div
          role="alert"
          className={`${
            isPresenting ? 'mb-2 rounded-xl' : 'mb-2 rounded-lg max-w-6xl mx-auto'
          } bg-[#5C0D12]/95 border border-red-400/50 px-3.5 py-2 flex items-center justify-between gap-3 text-xs text-red-100`}
        >
          <div className="flex items-center gap-2 min-w-0">
            <AlertCircle className="w-4 h-4 text-red-300 shrink-0" />
            <span className="truncate">{presenter.errorMessage}</span>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            {!presenter.isOfflineBrowserVoice && (
              <button
                type="button"
                onClick={() => presenter.setVoiceEngine('device')}
                className="px-2.5 py-1 rounded bg-white/15 hover:bg-white/25 text-white font-semibold text-[11px] transition-colors"
              >
                Use Device Voice
              </button>
            )}
            <button
              type="button"
              onClick={presenter.playCurrentSlide}
              className="px-2.5 py-1 rounded bg-white/15 hover:bg-white/25 text-white font-semibold text-[11px] transition-colors"
            >
              Retry
            </button>
          </div>
        </div>
      )}

      {/* Main Studio Bar */}
      <div
        className={`${
          isPresenting
            ? 'bg-[#061A3D]/95 border border-[#C69B3D]/55 rounded-xl px-4 py-2 shadow-2xl backdrop-blur-md'
            : 'max-w-7xl mx-auto'
        } flex flex-wrap lg:flex-nowrap items-center justify-between gap-3`}
      >
        {/* Left: Play/Pause, Replay, Equalizer & Label */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={presenter.togglePlayPause}
            aria-label={isPlaying ? 'Pause narration' : 'Play slide narration'}
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-[#A80F14] hover:bg-[#C4161C] text-white shadow transition-colors whitespace-nowrap"
          >
            {isLoading ? (
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
            ) : isPlaying ? (
              <Pause className="w-3.5 h-3.5" />
            ) : (
              <Play className="w-3.5 h-3.5" />
            )}
            <span>
              {isLoading
                ? 'Preparing Voice...'
                : isPlaying
                  ? 'Pause'
                  : presenter.status === 'paused'
                    ? 'Resume'
                    : 'Speak Slide'}
            </span>
          </button>

          <button
            type="button"
            onClick={presenter.replayCurrentSlide}
            disabled={isLoading}
            aria-label="Replay current slide narration"
            title="Replay slide"
            className="p-1.5 rounded-lg bg-[#0E2247] border border-[#244174] text-slate-200 hover:text-white hover:border-[#C69B3D] disabled:opacity-40 transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>

          {/* Animated Sound Bars when Speaking */}
          <div className="hidden sm:flex items-center gap-2 pl-1">
            <div
              className="flex items-end gap-0.5 h-4 w-5 justify-center"
              aria-hidden="true"
            >
              {[0.55, 0.95, 0.7, 0.85].map((scale, i) => (
                <span
                  key={i}
                  className={`w-1 rounded-full transition-all duration-200 ${
                    isPlaying ? 'bg-[#D9B35F] animate-pulse' : 'bg-slate-600'
                  }`}
                  style={{
                    height: isPlaying ? `${Math.round(scale * 16)}px` : '4px',
                    animationDelay: `${i * 120}ms`,
                  }}
                />
              ))}
            </div>
            <span className="text-[11px] font-mono-tabular text-slate-300 whitespace-nowrap">
              {isLoading
                ? 'Synthesising voice...'
                : isPlaying
                  ? `Narrating Slide ${String(slideNumber).padStart(2, '0')}`
                  : presenter.status === 'paused'
                    ? 'Paused'
                    : 'Ready'}
            </span>
          </div>
        </div>

        {/* Center: Audio Timeline Scrubber */}
        <div className="flex items-center gap-2.5 flex-1 min-w-[160px] max-w-xs">
          <Volume2 className="w-3.5 h-3.5 text-[#D9B35F] shrink-0" />
          <input
            type="range"
            min={0}
            max={progressMax}
            step={0.25}
            value={Math.min(presenter.currentTime, progressMax)}
            onChange={(e) => presenter.seekTo(Number(e.target.value))}
            disabled={presenter.duration <= 0 || presenter.isUsingDeviceVoice}
            aria-label="Narration playback position"
            className="w-full accent-[#D9B35F] h-1.5 bg-[#122952] rounded-lg cursor-pointer disabled:cursor-default"
          />
          <span className="text-[10px] font-mono-tabular text-slate-300 whitespace-nowrap shrink-0">
            {formatSeconds(presenter.currentTime)} /{' '}
            {formatSeconds(presenter.duration)}
          </span>
        </div>

        {/* Right: Engine Mode, Voice Persona, Speed, Auto-Advance, Script, Fullscreen Present, Close */}
        <div className="flex items-center gap-2 flex-wrap">
          {!presenter.isOfflineBrowserVoice && (
            <label className="flex items-center text-[11px] text-slate-300">
              <span className="sr-only">Voice Engine</span>
              <select
                aria-label="Select voice engine mode"
                value={presenter.voiceEngine}
                onChange={(e) =>
                  presenter.setVoiceEngine(e.target.value as VoiceEngineMode)
                }
                className="bg-[#0E2247] border border-[#244174] text-slate-100 text-[11px] rounded-lg px-2 py-1.5 focus:outline-none focus:border-[#D9B35F]"
              >
                <option value="studio">Studio Voice</option>
                <option value="device">Device Voice (Unlimited)</option>
              </select>
            </label>
          )}

          <label className="flex items-center gap-1.5 text-[11px] text-slate-300">
            <span className="sr-only">Presenter Voice</span>
            <select
              aria-label="Select presenter voice"
              value={presenter.voiceId}
              onChange={(e) =>
                presenter.setVoiceId(e.target.value as PresenterVoiceId)
              }
              className="bg-[#0E2247] border border-[#244174] text-slate-100 text-[11px] rounded-lg px-2.5 py-1.5 focus:outline-none focus:border-[#D9B35F]"
            >
              <optgroup label="Male Presenters">
                {PRESENTER_VOICE_PERSONAS.filter((p) => p.gender === 'male').map(
                  (persona) => (
                    <option key={persona.id} value={persona.id}>
                      {persona.label}
                    </option>
                  )
                )}
              </optgroup>
              <optgroup label="Female Presenters">
                {PRESENTER_VOICE_PERSONAS.filter(
                  (p) => p.gender === 'female'
                ).map((persona) => (
                  <option key={persona.id} value={persona.id}>
                    {persona.label}
                  </option>
                ))}
              </optgroup>
            </select>
          </label>

          <button
            type="button"
            onClick={() => {
              const speeds = [0.95, 1.0, 1.1];
              const idx = speeds.indexOf(presenter.playbackRate);
              presenter.setPlaybackRate(speeds[(idx + 1) % speeds.length]);
            }}
            aria-label="Cycle playback speed"
            className="px-2.5 py-1.5 rounded-lg text-[11px] font-mono-tabular font-semibold bg-[#0E2247] border border-[#244174] text-slate-200 hover:text-white hover:border-[#D9B35F] transition-colors"
          >
            {presenter.playbackRate.toFixed(2).replace(/\.00$/, '.0')}x
          </button>

          <button
            type="button"
            onClick={() => presenter.setAutoAdvance(!presenter.autoAdvance)}
            aria-pressed={presenter.autoAdvance}
            title="Automatically advance through all 25 slides as narration completes"
            className={`flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[11px] font-medium border transition-colors whitespace-nowrap ${
              presenter.autoAdvance
                ? 'bg-[#059669]/20 border-[#10B981] text-emerald-200'
                : 'bg-[#0E2247] border-[#244174] text-slate-300 hover:text-white'
            }`}
          >
            <SkipForward className="w-3 h-3" />
            <span>Auto 1→25</span>
          </button>

          <button
            type="button"
            onClick={() => presenter.setShowCaptions(!presenter.showCaptions)}
            aria-pressed={presenter.showCaptions}
            className={`flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[11px] font-medium border transition-colors whitespace-nowrap ${
              presenter.showCaptions
                ? 'bg-[#C69B3D]/20 border-[#D9B35F] text-[#FDE68A]'
                : 'bg-[#0E2247] border-[#244174] text-slate-200 hover:text-white'
            }`}
          >
            <Captions className="w-3.5 h-3.5" />
            <span>Script</span>
          </button>

          {!isPresenting && (
            <button
              type="button"
              onClick={onEnterPresentWithVoice}
              className="hidden md:flex items-center gap-1 px-3 py-1.5 rounded-lg text-[11px] font-semibold bg-[#C69B3D] text-[#04132E] hover:bg-[#D9B35F] transition-colors whitespace-nowrap"
            >
              <Play className="w-3 h-3" />
              <span>Full-Screen Narrate</span>
            </button>
          )}

          <button
            type="button"
            onClick={presenter.closeBar}
            aria-label="Close voice presenter controls"
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

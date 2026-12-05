import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { PresentationEditableState } from '../data/presentationTypes';
import {
  buildSlideVoiceoverScript,
  getVoicePersona,
  type PresenterVoiceId,
} from '../utils/voiceoverScripts';

interface UseVoiceoverPresenterOptions {
  slideNumber: number;
  totalSlides: number;
  editableState: PresentationEditableState;
  onAdvanceSlide: () => void;
}

export type VoiceEngineMode = 'studio' | 'device';

export interface UseVoiceoverPresenterResult {
  isBarOpen: boolean;
  openBar: () => void;
  closeBar: () => void;
  voiceId: PresenterVoiceId;
  setVoiceId: (id: PresenterVoiceId) => void;
  voiceEngine: VoiceEngineMode;
  setVoiceEngine: (mode: VoiceEngineMode) => void;
  playbackRate: number;
  setPlaybackRate: (rate: number) => void;
  autoAdvance: boolean;
  setAutoAdvance: (enabled: boolean) => void;
  showCaptions: boolean;
  setShowCaptions: (show: boolean) => void;
  status: 'idle' | 'loading' | 'playing' | 'paused' | 'error';
  errorMessage: string | null;
  quotaNotice: string | null;
  dismissQuotaNotice: () => void;
  currentTime: number;
  duration: number;
  currentScript: string;
  isOfflineBrowserVoice: boolean;
  isUsingDeviceVoice: boolean;
  togglePlayPause: () => void;
  playCurrentSlide: () => void;
  replayCurrentSlide: () => void;
  stopPlayback: () => void;
  seekTo: (seconds: number) => void;
}

const BROWSER_CACHE_NAME = 'qiotaa-voiceover-wav-v1';

function hashText(input: string): string {
  let hash = 2166136261;
  for (let i = 0; i < input.length; i += 1) {
    hash ^= input.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return (hash >>> 0).toString(36);
}

function base64ToWavBlob(base64: string, mimeType: string): Blob {
  const binary = window.atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) {
    bytes[i] = binary.charCodeAt(i);
  }
  return new Blob([bytes], { type: mimeType || 'audio/wav' });
}

async function readPersistentWavBlobUrl(cacheKey: string): Promise<string | null> {
  try {
    if (typeof window === 'undefined' || !('caches' in window)) return null;
    const cache = await window.caches.open(BROWSER_CACHE_NAME);
    const match = await cache.match(`/__qiotaa_tts/${cacheKey}`);
    if (!match) return null;
    const blob = await match.blob();
    if (blob.size < 44) return null;
    return URL.createObjectURL(blob);
  } catch {
    return null;
  }
}

async function writePersistentWavBlob(cacheKey: string, blob: Blob): Promise<void> {
  try {
    if (typeof window === 'undefined' || !('caches' in window)) return;
    const cache = await window.caches.open(BROWSER_CACHE_NAME);
    await cache.put(
      `/__qiotaa_tts/${cacheKey}`,
      new Response(blob, {
        headers: { 'Content-Type': blob.type || 'audio/wav' },
      })
    );
  } catch {
    // Ignore Cache Storage quota errors cleanly
  }
}

export function useVoiceoverPresenter({
  slideNumber,
  totalSlides,
  editableState,
  onAdvanceSlide,
}: UseVoiceoverPresenterOptions): UseVoiceoverPresenterResult {
  const isOfflineProtocol =
    typeof window !== 'undefined' && window.location.protocol === 'file:';

  const [isBarOpen, setIsBarOpen] = useState<boolean>(false);
  const [voiceId, setVoiceIdState] = useState<PresenterVoiceId>('Charon');
  const [voiceEngine, setVoiceEngineState] = useState<VoiceEngineMode>(
    isOfflineProtocol ? 'device' : 'studio'
  );
  const [playbackRate, setPlaybackRateState] = useState<number>(1.0);
  const [autoAdvance, setAutoAdvance] = useState<boolean>(true);
  const [showCaptions, setShowCaptions] = useState<boolean>(false);
  const [status, setStatus] = useState<
    'idle' | 'loading' | 'playing' | 'paused' | 'error'
  >('idle');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [quotaNotice, setQuotaNotice] = useState<string | null>(null);
  const [currentTime, setCurrentTime] = useState<number>(0);
  const [duration, setDuration] = useState<number>(0);

  const currentScript = useMemo(
    () => buildSlideVoiceoverScript(slideNumber, editableState),
    [slideNumber, editableState]
  );

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const blobCacheRef = useRef<Map<string, string>>(new Map());
  const pendingFetchesRef = useRef<Map<string, Promise<string>>>(new Map());
  const requestSeqRef = useRef<number>(0);
  const autoAdvanceTimerRef = useRef<number | null>(null);
  const shouldPlayOnSlideChangeRef = useRef<boolean>(false);
  const speechTickerRef = useRef<number | null>(null);

  const autoAdvanceRef = useRef(autoAdvance);
  autoAdvanceRef.current = autoAdvance;

  const slideNumberRef = useRef(slideNumber);
  slideNumberRef.current = slideNumber;

  const totalSlidesRef = useRef(totalSlides);
  totalSlidesRef.current = totalSlides;

  const playbackRateRef = useRef(playbackRate);
  playbackRateRef.current = playbackRate;

  const voiceEngineRef = useRef(voiceEngine);
  voiceEngineRef.current = voiceEngine;

  const onAdvanceSlideRef = useRef(onAdvanceSlide);
  onAdvanceSlideRef.current = onAdvanceSlide;

  const clearTimers = useCallback(() => {
    if (autoAdvanceTimerRef.current !== null) {
      window.clearTimeout(autoAdvanceTimerRef.current);
      autoAdvanceTimerRef.current = null;
    }
    if (speechTickerRef.current !== null) {
      window.clearInterval(speechTickerRef.current);
      speechTickerRef.current = null;
    }
  }, []);

  const stopAudioElement = useCallback(() => {
    clearTimers();
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  }, [clearTimers]);

  const fetchOrGetAudioUrl = useCallback(
    async (targetSlide: number, targetVoice: PresenterVoiceId): Promise<string> => {
      const script = buildSlideVoiceoverScript(targetSlide, editableState);
      const key = `${targetVoice}:${targetSlide}:${hashText(script)}`;

      const cachedUrl = blobCacheRef.current.get(key);
      if (cachedUrl) {
        return cachedUrl;
      }

      const persistentUrl = await readPersistentWavBlobUrl(key);
      if (persistentUrl) {
        blobCacheRef.current.set(key, persistentUrl);
        return persistentUrl;
      }

      const existingPromise = pendingFetchesRef.current.get(key);
      if (existingPromise) {
        return existingPromise;
      }

      const promise = (async () => {
        const res = await fetch('/api/voiceover', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            slideNumber: targetSlide,
            voiceName: targetVoice,
            script,
          }),
        });

        const payload = (await res.json().catch(() => ({}))) as {
          ok?: boolean;
          audioBase64?: string;
          mimeType?: string;
          error?: string;
          code?: string;
        };

        if (!res.ok || payload.ok === false || !payload.audioBase64) {
          const err = new Error(
            payload.error ||
              `Voiceover synthesis failed with status ${res.status}.`
          ) as Error & { status?: number; code?: string };
          err.status = res.status;
          err.code = payload.code;
          throw err;
        }

        const blob = base64ToWavBlob(
          payload.audioBase64,
          payload.mimeType || 'audio/wav'
        );
        void writePersistentWavBlob(key, blob);
        const blobUrl = URL.createObjectURL(blob);

        if (blobCacheRef.current.size >= 30) {
          const oldest = blobCacheRef.current.entries().next().value;
          if (oldest) {
            URL.revokeObjectURL(oldest[1]);
            blobCacheRef.current.delete(oldest[0]);
          }
        }
        blobCacheRef.current.set(key, blobUrl);
        return blobUrl;
      })();

      pendingFetchesRef.current.set(key, promise);
      try {
        return await promise;
      } finally {
        pendingFetchesRef.current.delete(key);
      }
    },
    [editableState]
  );

  const scheduleNextSlideIfAuto = useCallback(() => {
    if (
      autoAdvanceRef.current &&
      slideNumberRef.current < totalSlidesRef.current
    ) {
      shouldPlayOnSlideChangeRef.current = true;
      autoAdvanceTimerRef.current = window.setTimeout(() => {
        onAdvanceSlideRef.current();
      }, 850);
    } else {
      shouldPlayOnSlideChangeRef.current = false;
      setStatus('idle');
    }
  }, []);

  const playWithSpeechSynthesis = useCallback(
    (script: string, targetVoice: PresenterVoiceId, seq: number) => {
      if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
        setShowCaptions(true);
        setStatus('error');
        setErrorMessage(
          'Browser speech synthesis is unavailable in this environment.'
        );
        return;
      }

      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(script);
      const persona = getVoicePersona(targetVoice);
      const voices = window.speechSynthesis.getVoices();
      const englishVoices = voices.filter((v) => v.lang.startsWith('en'));

      if (persona.gender === 'female') {
        const femaleMatches = englishVoices.filter((v) =>
          /female|samantha|victoria|karen|serena|moira|tessa|fiona|zira|hazel|susan|jenny|aria|sonia|libby|natasha|ava|allison|kate|emma|clara|joanna/i.test(
            v.name
          )
        );
        const femaleIdx = targetVoice === 'Zephyr' ? 1 : 0;
        const chosen =
          femaleMatches[femaleIdx] ||
          femaleMatches[0] ||
          englishVoices[1] ||
          englishVoices[0] ||
          null;
        if (chosen) utterance.voice = chosen;
        utterance.pitch = targetVoice === 'Zephyr' ? 1.08 : 1.02;
      } else {
        const maleMatches = englishVoices.filter((v) =>
          /male|daniel|george|ryan|arthur|alex|david|guy|oliver|william|mark|james|thomas|rishi/i.test(
            v.name
          )
        );
        const maleIdx =
          targetVoice === 'Fenrir' ? 1 : targetVoice === 'Puck' ? 2 : 0;
        const chosen =
          maleMatches[maleIdx] ||
          maleMatches[0] ||
          englishVoices[0] ||
          null;
        if (chosen) utterance.voice = chosen;
        utterance.pitch = targetVoice === 'Puck' ? 0.98 : 0.92;
      }

      utterance.rate = playbackRateRef.current;

      const words = script.trim().split(/\s+/).length;
      const estDuration = Math.max(
        8,
        Math.round(words / 2.4 / playbackRateRef.current)
      );
      setDuration(estDuration);
      setCurrentTime(0);

      const startedAt = Date.now();
      speechTickerRef.current = window.setInterval(() => {
        if (requestSeqRef.current !== seq) return;
        const elapsed = (Date.now() - startedAt) / 1000;
        setCurrentTime(Math.min(elapsed, estDuration));
      }, 250);

      utterance.onend = () => {
        clearTimers();
        if (requestSeqRef.current !== seq) return;
        setCurrentTime(estDuration);
        scheduleNextSlideIfAuto();
      };

      utterance.onerror = (ev) => {
        clearTimers();
        if (requestSeqRef.current !== seq) return;
        if (ev.error === 'synthesis-unavailable' || ev.error === 'audio-hardware') {
          setShowCaptions(true);
        }
        setStatus('idle');
      };

      setStatus('playing');
      window.speechSynthesis.speak(utterance);
    },
    [clearTimers, scheduleNextSlideIfAuto]
  );

  const playSlideInternal = useCallback(
    async (
      targetSlide: number,
      targetVoice: PresenterVoiceId,
      targetEngine: VoiceEngineMode = voiceEngineRef.current
    ) => {
      const seq = requestSeqRef.current + 1;
      requestSeqRef.current = seq;
      stopAudioElement();
      setIsBarOpen(true);
      setErrorMessage(null);
      setCurrentTime(0);
      setDuration(0);

      if (isOfflineProtocol || targetEngine === 'device') {
        const script = buildSlideVoiceoverScript(targetSlide, editableState);
        playWithSpeechSynthesis(script, targetVoice, seq);
        return;
      }

      setStatus('loading');
      try {
        const blobUrl = await fetchOrGetAudioUrl(targetSlide, targetVoice);
        if (requestSeqRef.current !== seq) return;

        let audio = audioRef.current;
        if (!audio) {
          audio = new Audio();
          audioRef.current = audio;
        }

        audio.onloadedmetadata = () => {
          if (requestSeqRef.current !== seq) return;
          setDuration(Number.isFinite(audio!.duration) ? audio!.duration : 0);
        };
        audio.ontimeupdate = () => {
          if (requestSeqRef.current !== seq) return;
          setCurrentTime(audio!.currentTime);
          if (Number.isFinite(audio!.duration) && audio!.duration > 0) {
            setDuration(audio!.duration);
          }
        };
        audio.onended = () => {
          if (requestSeqRef.current !== seq) return;
          scheduleNextSlideIfAuto();
        };
        audio.onerror = () => {
          if (requestSeqRef.current !== seq) return;
          setStatus('error');
          setErrorMessage('Audio playback failed. Please click Play to retry.');
        };

        audio.src = blobUrl;
        audio.playbackRate = playbackRateRef.current;
        await audio.play();
        if (requestSeqRef.current !== seq) return;

        setQuotaNotice(null);
        setStatus('playing');
      } catch (err) {
        if (requestSeqRef.current !== seq) return;
        const errStatus = (err as { status?: number })?.status;
        const errCode = (err as { code?: string })?.code;

        if (errStatus === 429 || errCode === 'QUOTA_EXHAUSTED') {
          // Daily free-tier studio quota exhausted: inform clearly and keep presenting smoothly with device voice
          setVoiceEngineState('device');
          setQuotaNotice(
            'Studio voice daily free-tier limit (10/day) reached. Select a billing-enabled API key in Settings > Secrets for full studio voice—continuing seamlessly with your device voice.'
          );
          const script = buildSlideVoiceoverScript(targetSlide, editableState);
          playWithSpeechSynthesis(script, targetVoice, seq);
          return;
        }

        shouldPlayOnSlideChangeRef.current = false;
        setStatus('error');
        setErrorMessage(
          err instanceof Error
            ? err.message
            : 'Unable to play voiceover narration.'
        );
      }
    },
    [
      editableState,
      fetchOrGetAudioUrl,
      isOfflineProtocol,
      playWithSpeechSynthesis,
      scheduleNextSlideIfAuto,
      stopAudioElement,
    ]
  );

  const playCurrentSlide = useCallback(() => {
    playSlideInternal(slideNumber, voiceId, voiceEngine);
  }, [playSlideInternal, slideNumber, voiceEngine, voiceId]);

  const togglePlayPause = useCallback(() => {
    setIsBarOpen(true);
    if (status === 'loading') return;

    const usingDevice = isOfflineProtocol || voiceEngine === 'device';
    if (
      usingDevice &&
      typeof window !== 'undefined' &&
      'speechSynthesis' in window
    ) {
      if (status === 'playing') {
        window.speechSynthesis.pause();
        clearTimers();
        setStatus('paused');
        return;
      }
      if (status === 'paused') {
        window.speechSynthesis.resume();
        setStatus('playing');
        return;
      }
      playSlideInternal(slideNumber, voiceId, voiceEngine);
      return;
    }

    const audio = audioRef.current;
    if (status === 'playing' && audio) {
      audio.pause();
      clearTimers();
      setStatus('paused');
      return;
    }

    if (status === 'paused' && audio && audio.src) {
      audio.playbackRate = playbackRateRef.current;
      audio
        .play()
        .then(() => setStatus('playing'))
        .catch(() => playSlideInternal(slideNumber, voiceId, voiceEngine));
      return;
    }

    playSlideInternal(slideNumber, voiceId, voiceEngine);
  }, [
    clearTimers,
    isOfflineProtocol,
    playSlideInternal,
    slideNumber,
    status,
    voiceEngine,
    voiceId,
  ]);

  const replayCurrentSlide = useCallback(() => {
    const audio = audioRef.current;
    if (
      !isOfflineProtocol &&
      voiceEngine === 'studio' &&
      audio &&
      audio.src &&
      status !== 'error'
    ) {
      clearTimers();
      audio.currentTime = 0;
      audio.playbackRate = playbackRateRef.current;
      audio
        .play()
        .then(() => setStatus('playing'))
        .catch(() => playSlideInternal(slideNumber, voiceId, voiceEngine));
      return;
    }
    playSlideInternal(slideNumber, voiceId, voiceEngine);
  }, [
    clearTimers,
    isOfflineProtocol,
    playSlideInternal,
    slideNumber,
    status,
    voiceEngine,
    voiceId,
  ]);

  const stopPlayback = useCallback(() => {
    requestSeqRef.current += 1;
    shouldPlayOnSlideChangeRef.current = false;
    stopAudioElement();
    setStatus('idle');
    setCurrentTime(0);
  }, [stopAudioElement]);

  const seekTo = useCallback(
    (seconds: number) => {
      if (isOfflineProtocol || voiceEngine === 'device') return;
      const audio = audioRef.current;
      if (!audio || !Number.isFinite(audio.duration) || audio.duration <= 0) {
        return;
      }
      const clamped = Math.min(Math.max(seconds, 0), audio.duration);
      audio.currentTime = clamped;
      setCurrentTime(clamped);
    },
    [isOfflineProtocol, voiceEngine]
  );

  const setVoiceId = useCallback(
    (nextVoice: PresenterVoiceId) => {
      const normalized = getVoicePersona(nextVoice).id;
      setVoiceIdState(normalized);
      if (status === 'playing' || status === 'loading') {
        playSlideInternal(slideNumberRef.current, normalized, voiceEngineRef.current);
      } else {
        stopPlayback();
      }
    },
    [playSlideInternal, status, stopPlayback]
  );

  const setVoiceEngine = useCallback(
    (nextEngine: VoiceEngineMode) => {
      const resolved = isOfflineProtocol ? 'device' : nextEngine;
      setVoiceEngineState(resolved);
      if (resolved === 'studio') {
        setQuotaNotice(null);
      }
      if (status === 'playing' || status === 'loading') {
        playSlideInternal(slideNumberRef.current, voiceId, resolved);
      } else {
        stopPlayback();
      }
    },
    [isOfflineProtocol, playSlideInternal, status, stopPlayback, voiceId]
  );

  const setPlaybackRate = useCallback((rate: number) => {
    setPlaybackRateState(rate);
    if (audioRef.current) {
      audioRef.current.playbackRate = rate;
    }
  }, []);

  const prevSlideRef = useRef<number>(slideNumber);
  useEffect(() => {
    if (prevSlideRef.current === slideNumber) return;
    const wasPlaying =
      status === 'playing' ||
      status === 'loading' ||
      shouldPlayOnSlideChangeRef.current;
    prevSlideRef.current = slideNumber;

    if (shouldPlayOnSlideChangeRef.current || (wasPlaying && isBarOpen)) {
      shouldPlayOnSlideChangeRef.current = false;
      playSlideInternal(slideNumber, voiceId, voiceEngine);
    } else {
      stopPlayback();
      setDuration(0);
      setErrorMessage(null);
    }
  }, [
    isBarOpen,
    playSlideInternal,
    slideNumber,
    status,
    stopPlayback,
    voiceEngine,
    voiceId,
  ]);

  useEffect(() => {
    const cache = blobCacheRef.current;
    return () => {
      stopAudioElement();
      for (const url of cache.values()) {
        URL.revokeObjectURL(url);
      }
      cache.clear();
    };
  }, [stopAudioElement]);

  return {
    isBarOpen,
    openBar: () => setIsBarOpen(true),
    closeBar: () => {
      stopPlayback();
      setIsBarOpen(false);
    },
    voiceId,
    setVoiceId,
    voiceEngine,
    setVoiceEngine,
    playbackRate,
    setPlaybackRate,
    autoAdvance,
    setAutoAdvance,
    showCaptions,
    setShowCaptions,
    status,
    errorMessage,
    quotaNotice,
    dismissQuotaNotice: () => setQuotaNotice(null),
    currentTime,
    duration,
    currentScript,
    isOfflineBrowserVoice: isOfflineProtocol,
    isUsingDeviceVoice: isOfflineProtocol || voiceEngine === 'device',
    togglePlayPause,
    playCurrentSlide,
    replayCurrentSlide,
    stopPlayback,
    seekTo,
  };
}

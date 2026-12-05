import 'dotenv/config';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express, { type Request, type Response } from 'express';
import { GoogleGenAI } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

type PresenterVoiceId = 'Charon' | 'Fenrir' | 'Puck' | 'Kore' | 'Zephyr';

interface VoiceoverCacheEntry {
  mimeType: string;
  audioBase64: string;
  voiceName: PresenterVoiceId;
}

interface VoiceoverRequestBody {
  script?: unknown;
  slideNumber?: unknown;
  voiceName?: unknown;
}

const PRONUNCIATION_NOTE =
  'Always pronounce "Qiotaa" smoothly as a single spoken word ("qiotaa"), never spelling out individual letters.';

const VOICE_STYLE_BY_ID: Record<PresenterVoiceId, string> = {
  Charon:
    `Speak as an authoritative, warm, articulate African executive director presenting a strategic boardroom proposal in person. Use natural conversational pacing, clear pauses at punctuation, warm emphasis on key figures, and confident human inflection—never rushed or robotic. ${PRONUNCIATION_NOTE}`,
  Fenrir:
    `Speak as a seasoned senior industrial strategist addressing development bank executives. Calm, steady, deeply credible male voice with measured cadence, crisp articulation of numbers, and poised warmth. ${PRONUNCIATION_NOTE}`,
  Puck:
    `Speak as an energetic, engaging male keynote presenter pitching a transformative continental education initiative. Expressive, clear, approachable, and dynamic human delivery. ${PRONUNCIATION_NOTE}`,
  Kore:
    `Speak as an authoritative, warm, poised female executive director presenting to development bank leadership. Clear articulation, natural conversational rhythm, confident human inflection, and crisp delivery of figures. ${PRONUNCIATION_NOTE}`,
  Zephyr:
    `Speak as an articulate, engaging, bright female strategic advisor presenting an African industrial education vision. Warm, natural, expressive human delivery with thoughtful pauses. ${PRONUNCIATION_NOTE}`,
};

const rawGeminiKey = process.env.GEMINI_API_KEY?.trim() ?? '';
const hasValidGeminiKey =
  rawGeminiKey.length > 0 && rawGeminiKey !== 'MY_GEMINI_API_KEY';

// Module-scope Gemini TTS client configured with v1beta for speechConfig & speechMetadata support
export const ttsAi = hasValidGeminiKey
  ? new GoogleGenAI({
      apiKey: rawGeminiKey,
      apiVersion: 'v1beta',
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    })
  : null;

const MAX_CACHE_ENTRIES = 75;
const DISK_CACHE_DIR = path.resolve(__dirname, '.voiceover-cache');
const audioCache = new Map<string, VoiceoverCacheEntry>();
const inFlightSynthesis = new Map<string, Promise<VoiceoverCacheEntry>>();

// Cooldown timestamp to avoid repeatedly hammering Gemini after a daily Free Tier 429
let quotaCooldownUntilMs = 0;

function isAllowedVoice(value: unknown): value is PresenterVoiceId {
  return (
    value === 'Charon' ||
    value === 'Fenrir' ||
    value === 'Puck' ||
    value === 'Kore' ||
    value === 'Zephyr'
  );
}

function cacheSet(key: string, entry: VoiceoverCacheEntry): void {
  if (audioCache.has(key)) {
    audioCache.delete(key);
  } else if (audioCache.size >= MAX_CACHE_ENTRIES) {
    const oldestKey = audioCache.keys().next().value;
    if (typeof oldestKey === 'string') {
      audioCache.delete(oldestKey);
    }
  }
  audioCache.set(key, entry);
}

function readDiskCache(
  safeFileStem: string,
  voiceName: PresenterVoiceId
): VoiceoverCacheEntry | null {
  try {
    const filePath = path.join(DISK_CACHE_DIR, `${safeFileStem}.wav`);
    if (!fs.existsSync(filePath)) return null;
    const buffer = fs.readFileSync(filePath);
    if (buffer.length < 44) return null;
    return {
      mimeType: 'audio/wav',
      audioBase64: buffer.toString('base64'),
      voiceName,
    };
  } catch {
    return null;
  }
}

function writeDiskCache(safeFileStem: string, base64Audio: string): void {
  try {
    fs.mkdirSync(DISK_CACHE_DIR, { recursive: true });
    const filePath = path.join(DISK_CACHE_DIR, `${safeFileStem}.wav`);
    fs.writeFileSync(filePath, Buffer.from(base64Audio, 'base64'));
  } catch {
    // Non-fatal if container filesystem is read-only
  }
}

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function getHttpStatusFromError(err: unknown): number | null {
  if (typeof err === 'object' && err !== null) {
    const candidate = (err as { status?: unknown; code?: unknown }).status;
    if (typeof candidate === 'number') return candidate;
    const code = (err as { code?: unknown }).code;
    if (typeof code === 'number') return code;
  }
  return null;
}

function isDailyQuotaExhaustedError(err: unknown): boolean {
  const status = getHttpStatusFromError(err);
  const msg = err instanceof Error ? err.message : String(err ?? '');
  if (status === 429 || /RESOURCE_EXHAUSTED|quota exceeded/i.test(msg)) {
    if (
      /PerDay|FreeTier|requests per day|GenerateRequestsPerDay/i.test(msg)
    ) {
      return true;
    }
  }
  return false;
}

function formatCleanSynthesisError(err: unknown): {
  status: number;
  code: string;
  message: string;
} {
  const status = getHttpStatusFromError(err) ?? 502;
  const rawMsg =
    err instanceof Error ? err.message : 'Unable to generate speech audio.';

  if (status === 429 || /RESOURCE_EXHAUSTED|quota exceeded/i.test(rawMsg)) {
    const isDaily = isDailyQuotaExhaustedError(err);
    return {
      status: 429,
      code: 'QUOTA_EXHAUSTED',
      message: isDaily
        ? 'Daily studio voice quota reached on the free Gemini API tier (10 requests/day). Select a billing-enabled API key in Settings > Secrets for higher studio voice limits.'
        : 'Voice synthesis rate limit reached temporarily. Please wait a moment and try again.',
    };
  }

  if (status === 400 || status === 403 || /API_KEY_INVALID|PERMISSION_DENIED/i.test(rawMsg)) {
    return {
      status,
      code: 'API_KEY_ERROR',
      message:
        'Gemini API key could not authorize voice synthesis. Please verify GEMINI_API_KEY in Settings > Secrets.',
    };
  }

  return {
    status: status >= 400 && status < 600 ? status : 502,
    code: 'TTS_ERROR',
    message: rawMsg.length > 260 ? `${rawMsg.slice(0, 260)}...` : rawMsg,
  };
}

async function synthesizeGeminiSpeech(
  script: string,
  voiceName: PresenterVoiceId
): Promise<VoiceoverCacheEntry> {
  if (!ttsAi) {
    const err = new Error(
      'Server Gemini API key is missing. Configure GEMINI_API_KEY in Settings > Secrets to enable studio voice narration.'
    ) as Error & { status?: number };
    err.status = 503;
    throw err;
  }

  if (Date.now() < quotaCooldownUntilMs) {
    const err = new Error(
      'Daily studio voice quota reached on the free Gemini API tier (GenerateRequestsPerDayPerProjectPerModel-FreeTier).'
    ) as Error & { status?: number };
    err.status = 429;
    throw err;
  }

  const styleDirection = VOICE_STYLE_BY_ID[voiceName];
  const maxAttempts = 2;
  let lastError: unknown;

  for (let attempt = 1; attempt <= maxAttempts; attempt += 1) {
    try {
      const response = await ttsAi.models.generateContent({
        model: 'gemini-3.8-flash-lite-tts',
        contents: [
          {
            role: 'user',
            parts: [
              {
                text: script,
                speechMetadata: {
                  style: styleDirection,
                },
              },
            ],
          },
        ],
        config: {
          responseModalities: ['AUDIO'],
          speechConfig: {
            voiceConfig: {
              prebuiltVoiceConfig: {
                voiceName,
              },
            },
          },
        },
      });

      const part = response.candidates?.[0]?.content?.parts?.[0];
      const base64Audio = part?.inlineData?.data;
      const mimeType = part?.inlineData?.mimeType || 'audio/wav';

      if (!base64Audio || typeof base64Audio !== 'string') {
        throw new Error('Gemini TTS returned an empty audio payload.');
      }

      quotaCooldownUntilMs = 0;
      return {
        mimeType,
        audioBase64: base64Audio,
        voiceName,
      };
    } catch (err) {
      lastError = err;
      if (isDailyQuotaExhaustedError(err)) {
        // Daily quota won't reset in milliseconds—do NOT retry or burn more quota
        quotaCooldownUntilMs = Date.now() + 5 * 60 * 1000;
        break;
      }
      const status = getHttpStatusFromError(err);
      const isTransient =
        (status !== null && status >= 500) || status === 429;
      if (!isTransient || attempt === maxAttempts) {
        break;
      }
      await sleep(600);
    }
  }

  throw lastError instanceof Error
    ? lastError
    : new Error('Unable to generate speech from Gemini TTS.');
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '64kb' }));

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({
      ok: true,
      ttsConfigured: Boolean(ttsAi),
      ttsQuotaCooldown: Date.now() < quotaCooldownUntilMs,
      model: 'gemini-3.8-flash-lite-tts',
    });
  });

  app.post('/api/voiceover', async (req: Request, res: Response) => {
    const body = (req.body ?? {}) as VoiceoverRequestBody;
    const rawScript = typeof body.script === 'string' ? body.script.trim() : '';
    if (!rawScript) {
      res.status(400).json({ error: 'Narration script text is required.' });
      return;
    }
    if (rawScript.length > 4500) {
      res
        .status(400)
        .json({ error: 'Narration script exceeds maximum length (4500 chars).' });
      return;
    }

    const voiceName: PresenterVoiceId = isAllowedVoice(body.voiceName)
      ? body.voiceName
      : 'Charon';

    const scriptHash = crypto
      .createHash('sha256')
      .update(rawScript)
      .digest('hex');
    const cacheKey = `${voiceName}:${scriptHash}`;
    const diskFileStem = `${voiceName}_${scriptHash}`;

    const cached = audioCache.get(cacheKey);
    if (cached) {
      cacheSet(cacheKey, cached);
      res.json({
        ...cached,
        cached: true,
      });
      return;
    }

    const diskCached = readDiskCache(diskFileStem, voiceName);
    if (diskCached) {
      cacheSet(cacheKey, diskCached);
      res.json({
        ...diskCached,
        cached: true,
      });
      return;
    }

    try {
      let pending = inFlightSynthesis.get(cacheKey);
      if (!pending) {
        pending = synthesizeGeminiSpeech(rawScript, voiceName);
        inFlightSynthesis.set(cacheKey, pending);
      }

      const result = await pending;
      cacheSet(cacheKey, result);
      writeDiskCache(diskFileStem, result.audioBase64);
      res.json({
        ...result,
        cached: false,
      });
    } catch (err) {
      const formatted = formatCleanSynthesisError(err);
      if (formatted.code === 'QUOTA_EXHAUSTED') {
        console.info(`[voiceover] ${formatted.code}: ${formatted.message}`);
        res.status(200).json({
          ok: false,
          error: formatted.message,
          code: formatted.code,
        });
        return;
      }
      console.warn(
        `[voiceover] ${formatted.code} (${formatted.status}): ${formatted.message}`
      );
      res.status(formatted.status).json({
        error: formatted.message,
        code: formatted.code,
      });
    } finally {
      inFlightSynthesis.delete(cacheKey);
    }
  });

  const isProduction = process.env.NODE_ENV === 'production';
  const distDir = path.resolve(__dirname, 'dist');

  if (isProduction && fs.existsSync(distDir)) {
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  } else {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  const port = Number(process.env.PORT || 3000);
  app.listen(port, '0.0.0.0', () => {
    console.log(
      `[qiotaa-server] Listening on http://0.0.0.0:${port} (TTS ${
        ttsAi ? 'ready' : 'awaiting GEMINI_API_KEY'
      })`
    );
  });
}

startServer().catch((err) => {
  console.error('[qiotaa-server] Fatal startup error:', err);
  process.exit(1);
});

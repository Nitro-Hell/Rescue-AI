import 'dotenv/config';
import express from 'express';
import type { Request, Response } from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { GoogleGenAI } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const IS_PRODUCTION = process.env.NODE_ENV === 'production';
const MAX_MESSAGE_LENGTH = 1000;
const MAX_HISTORY_ITEMS = 12;

interface ChatHistoryItem {
  role: 'user' | 'assistant';
  content: string;
}

const rateBuckets = new Map<string, { count: number; resetAt: number }>();

function checkRateLimit(clientKey: string): boolean {
  const now = Date.now();
  const windowMs = 60_000;
  const maxRequests = 25;
  const existing = rateBuckets.get(clientKey);
  if (!existing || now > existing.resetAt) {
    rateBuckets.set(clientKey, { count: 1, resetAt: now + windowMs });
    return true;
  }
  if (existing.count >= maxRequests) {
    return false;
  }
  existing.count += 1;
  return true;
}

function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
  });
}

function sanitizeHistory(raw: unknown): ChatHistoryItem[] {
  if (!Array.isArray(raw)) {
    return [];
  }
  const safe: ChatHistoryItem[] = [];
  for (const item of raw.slice(-MAX_HISTORY_ITEMS)) {
    if (
      item &&
      typeof item === 'object' &&
      'role' in item &&
      'content' in item &&
      (item.role === 'user' || item.role === 'assistant') &&
      typeof item.content === 'string'
    ) {
      const trimmed = item.content.trim().slice(0, MAX_MESSAGE_LENGTH);
      if (trimmed.length > 0) {
        safe.push({ role: item.role, content: trimmed });
      }
    }
  }
  return safe;
}

function buildSystemInstruction(language: 'en' | 'hi'): string {
  const languageDirective =
    language === 'hi'
      ? 'Respond in clear, simple Hindi (Devanagari script) suitable for school students and families.'
      : 'Respond in clear, simple English suitable for school students and families.';

  return [
    'You are RescueX AI, an educational disaster preparedness and public safety assistant.',
    languageDirective,
    'Provide scientifically accurate, practical safety guidance consistent with recognized public safety standards (such as NDMA India, Red Cross, and WHO).',
    'Focus on preparation, warning signs, safe actions during a disaster, recovery steps, and emergency kits.',
    'Keep answers concise, structured with short plain bullet points when helpful, and calm in tone.',
    'Never claim to detect live disasters, track real-time storms, or dispatch emergency services.',
    'If a user describes an immediate life-threatening emergency, advise them immediately to move to safety if possible and contact local emergency services (in India: 112 National Emergency, 101 Fire, 108 Ambulance).',
    'Include a brief reminder when relevant that AI educational responses are not a substitute for official authorities.',
  ].join(' ');
}

function mapGeminiError(error: unknown): { status: number; message: string } {
  const rawMessage = error instanceof Error ? error.message : String(error);
  const lower = rawMessage.toLowerCase();

  if (lower.includes('api_key_invalid') || lower.includes('permission_denied') || lower.includes('403')) {
    return {
      status: 403,
      message:
        'The configured Gemini API key could not be authorized. Check your key in Settings > Secrets, or continue using local educational mode.',
    };
  }
  if (lower.includes('resource_exhausted') || lower.includes('429') || lower.includes('quota')) {
    return {
      status: 429,
      message:
        'The AI service has reached its rate limit right now. Please wait a moment and try again.',
    };
  }
  if (lower.includes('not_found') || lower.includes('404')) {
    return {
      status: 404,
      message: 'The configured AI model is currently unavailable. Please try again later.',
    };
  }
  return {
    status: 502,
    message: 'Unable to reach the AI assistant right now. Please try again in a moment.',
  };
}

async function createApp() {
  const app = express();
  app.disable('x-powered-by');
  app.use(express.json({ limit: '64kb' }));

  app.get('/api/assistant/status', (_req: Request, res: Response) => {
    const client = getGeminiClient();
    res.json({
      configured: Boolean(client),
      mode: client ? 'live' : 'demo',
    });
  });

  app.post('/api/assistant', async (req: Request, res: Response) => {
    const clientIp = req.ip || req.socket.remoteAddress || 'local';
    if (!checkRateLimit(clientIp)) {
      res.status(429).json({
        error: 'Too many requests in a short time. Please wait a few seconds before sending another question.',
      });
      return;
    }

    const body = req.body as {
      message?: unknown;
      language?: unknown;
      history?: unknown;
    } | null;

    if (!body || typeof body.message !== 'string') {
      res.status(400).json({ error: 'Please provide a valid question.' });
      return;
    }

    const message = body.message.trim();
    if (message.length === 0) {
      res.status(400).json({ error: 'Question cannot be empty.' });
      return;
    }
    if (message.length > MAX_MESSAGE_LENGTH) {
      res.status(400).json({ error: `Question must be under ${MAX_MESSAGE_LENGTH} characters.` });
      return;
    }

    const language: 'en' | 'hi' = body.language === 'hi' ? 'hi' : 'en';
    const history = sanitizeHistory(body.history);
    const ai = getGeminiClient();

    if (!ai) {
      res.json({
        mode: 'demo',
        configured: false,
      });
      return;
    }

    const systemInstruction = buildSystemInstruction(language);

    const inputSteps = [
      ...history.map((item) =>
        item.role === 'user'
          ? { type: 'user_input' as const, content: [{ type: 'text' as const, text: item.content }] }
          : { type: 'model_output' as const, content: [{ type: 'text' as const, text: item.content }] }
      ),
      { type: 'user_input' as const, content: [{ type: 'text' as const, text: message }] },
    ];

    try {
      const interaction = await ai.interactions.create({
        model: 'gemini-helium',
        input: inputSteps,
        system_instruction: systemInstruction,
        generation_config: { thinking_level: 'low' },
        store: false,
      });

      const reply = interaction.output_text?.trim();
      if (!reply) {
        res.status(502).json({
          error: 'The AI assistant returned an empty response. Please rephrase your question and try again.',
        });
        return;
      }

      res.json({
        mode: 'live',
        configured: true,
        reply,
      });
    } catch (error) {
      const mapped = mapGeminiError(error);
      res.status(mapped.status).json({
        error: mapped.message,
      });
    }
  });

  if (!IS_PRODUCTION) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      const indexHtml = path.resolve(distDir, 'index.html');
      if (indexHtml.startsWith(distDir + path.sep) && fs.existsSync(indexHtml)) {
        res.sendFile(indexHtml);
      } else {
        res.status(404).send('Application build not found.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`RescueX AI server running on http://localhost:${PORT}`);
  });
}

createApp().catch((err) => {
  console.error('Failed to start RescueX AI server:', err);
  process.exit(1);
});

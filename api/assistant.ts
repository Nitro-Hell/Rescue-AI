import { GoogleGenAI } from '@google/genai';

const MAX_MESSAGE_LENGTH = 1000;
const MAX_HISTORY_ITEMS = 12;

interface ChatHistoryItem {
  role: 'user' | 'assistant';
  content: string;
}

interface ServerlessRequest {
  method?: string;
  body?: unknown;
}

interface ServerlessResponse {
  status: (code: number) => ServerlessResponse;
  json: (body: unknown) => void;
  setHeader: (name: string, value: string) => void;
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
        'The configured Gemini API key could not be authorized. Check your environment variable on the host, or continue using local educational mode.',
    };
  }
  if (lower.includes('resource_exhausted') || lower.includes('429') || lower.includes('quota')) {
    return {
      status: 429,
      message: 'The AI service has reached its rate limit right now. Please wait a moment and try again.',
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

export default async function handler(req: ServerlessRequest, res: ServerlessResponse) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    res.status(405).json({ error: 'Method not allowed' });
    return;
  }

  let parsedBody = req.body as { message?: unknown; language?: unknown; history?: unknown } | null;
  if (typeof parsedBody === 'string') {
    try {
      parsedBody = JSON.parse(parsedBody) as { message?: unknown; language?: unknown; history?: unknown };
    } catch {
      res.status(400).json({ error: 'Invalid JSON request body.' });
      return;
    }
  }

  if (!parsedBody || typeof parsedBody.message !== 'string') {
    res.status(400).json({ error: 'Please provide a valid question.' });
    return;
  }

  const message = parsedBody.message.trim();
  if (message.length === 0) {
    res.status(400).json({ error: 'Question cannot be empty.' });
    return;
  }
  if (message.length > MAX_MESSAGE_LENGTH) {
    res.status(400).json({ error: `Question must be under ${MAX_MESSAGE_LENGTH} characters.` });
    return;
  }

  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    res.status(200).json({
      mode: 'demo',
      configured: false,
    });
    return;
  }

  const language: 'en' | 'hi' = parsedBody.language === 'hi' ? 'hi' : 'en';
  const history = sanitizeHistory(parsedBody.history);

  const ai = new GoogleGenAI({
    apiKey,
    httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
  });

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
      system_instruction: buildSystemInstruction(language),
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

    res.status(200).json({
      mode: 'live',
      configured: true,
      reply,
    });
  } catch (error) {
    const mapped = mapGeminiError(error);
    res.status(mapped.status).json({ error: mapped.message });
  }
}

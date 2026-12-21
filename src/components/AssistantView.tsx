import { useEffect, useRef, useState } from 'react';
import {
  AlertTriangle,
  Bot,
  Loader2,
  Send,
  Trash2,
  User,
  Info,
} from 'lucide-react';
import type { AssistantMessage, Language } from '../types';
import type { UIStrings } from '../data/translations';
import { getLocalDemoReply } from '../data/faqAssistant';

interface AssistantViewProps {
  t: UIStrings;
  language: Language;
  queuedPrompt: string | null;
  onConsumeQueuedPrompt: () => void;
}

export function AssistantView({
  t,
  language,
  queuedPrompt,
  onConsumeQueuedPrompt,
}: AssistantViewProps) {
  const [serverMode, setServerMode] = useState<'checking' | 'live' | 'demo'>('checking');
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<AssistantMessage[]>([
    {
      id: 'welcome',
      role: 'assistant',
      content: t.assistant.welcomeMessage,
      timestamp: '',
    },
  ]);

  const bottomRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setMessages((prev) =>
      prev.length === 1 && prev[0].id === 'welcome'
        ? [{ ...prev[0], content: t.assistant.welcomeMessage }]
        : prev
    );
  }, [t.assistant.welcomeMessage]);

  useEffect(() => {
    let active = true;
    fetch('/api/assistant/status')
      .then((res) => (res.ok ? res.json() : { configured: false }))
      .then((data: { configured?: boolean }) => {
        if (!active) return;
        setServerMode(data.configured ? 'live' : 'demo');
      })
      .catch(() => {
        if (!active) return;
        setServerMode('demo');
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, [messages, loading]);

  const sendMessage = async (rawText: string) => {
    const question = rawText.trim();
    if (!question || loading) return;

    const userMsg: AssistantMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      content: question,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    const historyPayload = messages
      .filter((m) => m.id !== 'welcome' && !m.isError)
      .slice(-10)
      .map((m) => ({ role: m.role, content: m.content }));

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    try {
      const response = await fetch('/api/assistant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: question,
          language,
          history: historyPayload,
        }),
      });

      const data = (await response.json().catch(() => ({}))) as {
        mode?: string;
        configured?: boolean;
        reply?: string;
        error?: string;
      };

      if (!response.ok) {
        setMessages((prev) => [
          ...prev,
          {
            id: `e-${Date.now()}`,
            role: 'assistant',
            content: data.error || t.assistant.retry,
            isError: true,
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          },
        ]);
        return;
      }

      if (data.mode === 'demo' || data.configured === false) {
        setServerMode('demo');
        const demoReply = getLocalDemoReply(question, language);
        setMessages((prev) => [
          ...prev,
          {
            id: `a-${Date.now()}`,
            role: 'assistant',
            content: demoReply,
            source: 'demo',
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          },
        ]);
        return;
      }

      if (data.reply) {
        setServerMode('live');
        setMessages((prev) => [
          ...prev,
          {
            id: `a-${Date.now()}`,
            role: 'assistant',
            content: data.reply!,
            source: 'live',
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          },
        ]);
      } else {
        setMessages((prev) => [
          ...prev,
          {
            id: `e-${Date.now()}`,
            role: 'assistant',
            content: t.assistant.retry,
            isError: true,
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          },
        ]);
      }
    } catch {
      // Network error while calling server API: report honestly and do not silently fake a live response
      setMessages((prev) => [
        ...prev,
        {
          id: `e-${Date.now()}`,
          role: 'assistant',
          content:
            language === 'hi'
              ? 'सर्वर से संपर्क नहीं हो पाया। कृपया नेटवर्क जांचें और पुनः प्रयास करें।'
              : 'Could not reach the assistant server. Please check your connection and try again.',
          isError: true,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (queuedPrompt && serverMode !== 'checking') {
      const prompt = queuedPrompt;
      onConsumeQueuedPrompt();
      void sendMessage(prompt);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [queuedPrompt, serverMode]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void sendMessage(input);
  };

  const handleClear = () => {
    setMessages([
      {
        id: 'welcome',
        role: 'assistant',
        content: t.assistant.welcomeMessage,
        timestamp: '',
      },
    ]);
  };

  return (
    <div className="space-y-6 rx-animate-in">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[var(--rx-text)]">
            {t.assistant.title}
          </h1>
          <p className="mt-1.5 text-sm sm:text-base text-[var(--rx-text-muted)] max-w-2xl">
            {t.assistant.subtitle}
          </p>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-xs font-medium text-[var(--rx-text-muted)] whitespace-nowrap">
            {serverMode === 'live'
              ? t.assistant.modeLive
              : serverMode === 'demo'
              ? t.assistant.modeDemo
              : t.assistant.modeChecking}
          </span>
          <button
            type="button"
            onClick={handleClear}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--rx-border-strong)] px-3 py-1.5 text-xs font-semibold text-[var(--rx-text)] hover:bg-[var(--rx-blue-soft)] transition-colors whitespace-nowrap rx-focus cursor-pointer"
          >
            <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
            {t.assistant.clearChat}
          </button>
        </div>
      </div>

      {/* Mandatory Safety Notice */}
      <div className="rx-surface-subtle rounded-xl p-4 flex items-start gap-3">
        <AlertTriangle className="w-4 h-4 text-[var(--rx-amber)] shrink-0 mt-0.5" aria-hidden="true" />
        <p className="text-xs sm:text-sm leading-relaxed text-[var(--rx-text-muted)]">
          {t.assistant.disclaimer}
        </p>
      </div>

      {serverMode === 'demo' && (
        <div className="rx-surface-subtle rounded-xl p-3.5 flex items-start gap-3 border-[var(--rx-border-strong)]">
          <Info className="w-4 h-4 text-[var(--rx-blue)] shrink-0 mt-0.5" aria-hidden="true" />
          <p className="text-xs leading-relaxed text-[var(--rx-text)]">
            {t.assistant.demoNote}
          </p>
        </div>
      )}

      {/* Main Split: Chat Panel + Suggested Questions */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <section className="lg:col-span-8 rx-surface rounded-2xl flex flex-col h-[540px] sm:h-[580px] overflow-hidden">
          <div className="flex-1 overflow-y-auto p-5 space-y-5">
            {messages.map((msg) => {
              const isUser = msg.role === 'user';
              return (
                <div
                  key={msg.id}
                  className={`flex items-start gap-3 ${isUser ? 'justify-end' : 'justify-start'}`}
                >
                  {!isUser && (
                    <div
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${
                        msg.isError
                          ? 'bg-[var(--rx-red-soft)] text-[var(--rx-red)]'
                          : 'bg-[var(--rx-blue-soft)] text-[var(--rx-blue)]'
                      }`}
                    >
                      {msg.isError ? (
                        <AlertTriangle className="w-4 h-4" aria-hidden="true" />
                      ) : (
                        <Bot className="w-4 h-4" aria-hidden="true" />
                      )}
                    </div>
                  )}

                  <div
                    className={`max-w-[82%] rounded-2xl px-4 py-3 text-sm leading-relaxed whitespace-pre-line ${
                      isUser
                        ? 'bg-[#38BDF8] text-[#080D18] font-medium'
                        : msg.isError
                        ? 'bg-[var(--rx-red-soft)] text-[var(--rx-text)] border border-[var(--rx-border)]'
                        : 'bg-[var(--rx-card-subtle)] text-[var(--rx-text)] border border-[var(--rx-border)]'
                    }`}
                  >
                    {msg.content}
                    {(msg.source || msg.timestamp) && (
                      <div
                        className={`mt-2 text-[11px] flex items-center gap-1.5 ${
                          isUser ? 'text-[#080D18]/75' : 'text-[var(--rx-text-muted)]'
                        }`}
                      >
                        {msg.source && (
                          <span>
                            {msg.source === 'live' ? t.assistant.modeLive : t.assistant.modeDemo}
                          </span>
                        )}
                        {msg.source && msg.timestamp && <span aria-hidden="true">·</span>}
                        {msg.timestamp && <span className="font-mono tabular-nums">{msg.timestamp}</span>}
                      </div>
                    )}
                  </div>

                  {isUser && (
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[var(--rx-bg-elevated)] text-[var(--rx-text)]">
                      <User className="w-4 h-4" aria-hidden="true" />
                    </div>
                  )}
                </div>
              );
            })}

            {loading && (
              <div className="flex items-center gap-3 text-xs text-[var(--rx-text-muted)]">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--rx-blue-soft)] text-[var(--rx-blue)]">
                  <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                </div>
                <span>{t.assistant.thinking}</span>
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          <form
            onSubmit={handleSubmit}
            className="border-t border-[var(--rx-border)] p-4 bg-[var(--rx-card)] flex items-center gap-3"
          >
            <label htmlFor="assistant-input" className="sr-only">
              {t.assistant.placeholder}
            </label>
            <input
              id="assistant-input"
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={t.assistant.placeholder}
              maxLength={1000}
              disabled={loading}
              className="flex-1 rounded-xl border border-[var(--rx-border)] bg-[var(--rx-card-subtle)] px-4 py-2.5 text-sm text-[var(--rx-text)] placeholder:text-[var(--rx-text-muted)] rx-focus"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="inline-flex items-center gap-2 rounded-xl bg-[#FF4655] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#e53948] disabled:opacity-50 transition-colors whitespace-nowrap shrink-0 rx-focus cursor-pointer"
            >
              <Send className="w-4 h-4" aria-hidden="true" />
              <span className="hidden sm:inline">{t.assistant.send}</span>
            </button>
          </form>
        </section>

        <aside className="lg:col-span-4 rx-surface rounded-2xl p-5">
          <h2 className="font-display text-base font-semibold text-[var(--rx-text)] pb-3 border-b border-[var(--rx-border)]">
            {t.assistant.suggestedHeading}
          </h2>
          <div className="mt-4 flex flex-col gap-2.5">
            {t.assistant.suggestedQuestions.map((q) => (
              <button
                key={q}
                type="button"
                disabled={loading}
                onClick={() => void sendMessage(q)}
                className="text-left rounded-xl border border-[var(--rx-border)] px-3.5 py-2.5 text-xs sm:text-sm leading-snug text-[var(--rx-text)] hover:border-[var(--rx-border-strong)] hover:bg-[var(--rx-blue-soft)]/50 transition-colors disabled:opacity-50 rx-focus cursor-pointer"
              >
                {q}
              </button>
            ))}
          </div>
        </aside>
      </div>
    </div>
  );
}

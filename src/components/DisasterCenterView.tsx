import { useState, useEffect } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  MessageSquare,
  PlayCircle,
  ShieldAlert,
} from 'lucide-react';
import type { AppView, DisasterId, Language } from '../types';
import type { UIStrings } from '../data/translations';
import { DISASTERS } from '../data/disasters';
import { DisasterIcon, DisasterVisual } from './DisasterVisual';

type InfoTab = 'whatIs' | 'warningSigns' | 'before' | 'during' | 'after' | 'mistakes';

interface DisasterCenterViewProps {
  t: UIStrings;
  language: Language;
  selectedDisasterId: DisasterId;
  onSelectDisaster: (id: DisasterId) => void;
  onAskAI: (prompt: string) => void;
  onNavigate: (view: AppView) => void;
}

export function DisasterCenterView({
  t,
  language,
  selectedDisasterId,
  onSelectDisaster,
  onAskAI,
  onNavigate,
}: DisasterCenterViewProps) {
  const [activeTab, setActiveTab] = useState<InfoTab>('whatIs');

  useEffect(() => {
    setActiveTab('whatIs');
  }, [selectedDisasterId]);

  const current = DISASTERS.find((d) => d.id === selectedDisasterId) ?? DISASTERS[0];

  const tabs: { key: InfoTab; label: string }[] = [
    { key: 'whatIs', label: t.disasters.tabs.whatIs },
    { key: 'warningSigns', label: t.disasters.tabs.warningSigns },
    { key: 'before', label: t.disasters.tabs.before },
    { key: 'during', label: t.disasters.tabs.during },
    { key: 'after', label: t.disasters.tabs.after },
    { key: 'mistakes', label: t.disasters.tabs.mistakes },
  ];

  const canSimulate = ['earthquake', 'flood', 'cyclone', 'wildfire'].includes(current.id);

  return (
    <div className="space-y-8 rx-animate-in">
      <div>
        <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[var(--rx-text)]">
          {t.disasters.title}
        </h1>
        <p className="mt-1.5 text-sm sm:text-base text-[var(--rx-text-muted)] max-w-2xl">
          {t.disasters.subtitle}
        </p>
      </div>

      {/* Interactive Hazard Selector */}
      <div
        role="tablist"
        aria-label="Disaster categories"
        className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5"
      >
        {DISASTERS.map((d) => {
          const active = d.id === current.id;
          return (
            <button
              key={d.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => onSelectDisaster(d.id)}
              className={`flex items-center gap-2 rounded-xl px-3.5 py-2.5 text-xs font-semibold transition-colors whitespace-nowrap rx-focus cursor-pointer border ${
                active
                  ? 'bg-[#38BDF8] text-[#080D18] border-[#38BDF8]'
                  : 'bg-[var(--rx-card)] text-[var(--rx-text)] border-[var(--rx-border)] hover:border-[var(--rx-border-strong)]'
              }`}
            >
              <DisasterIcon id={d.id} className="w-4 h-4 shrink-0" />
              <span className="truncate">{d.title[language]}</span>
            </button>
          );
        })}
      </div>

      {/* Selected Disaster Detail Card */}
      <article className="rx-surface rounded-2xl overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-5">
            <DisasterVisual
              id={current.id}
              imagePath={current.imagePath}
              alt={current.imageAlt[language]}
              className="h-60 lg:h-full w-full"
            />
          </div>
          <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="text-xs text-[var(--rx-blue)] font-medium">
                {current.categoryLabel[language]} <span aria-hidden="true" className="text-[var(--rx-text-muted)] mx-1">·</span>{' '}
                <span className="text-[var(--rx-text-muted)]">{t.common.educationalOnly}</span>
              </div>
              <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-[var(--rx-text)]">
                {current.title[language]}
              </h2>
              <p className="mt-2 text-sm sm:text-base leading-relaxed text-[var(--rx-text-muted)]">
                {current.shortDesc[language]}
              </p>

              <div className="mt-5 pt-4 border-t border-[var(--rx-border)]">
                <div className="text-xs font-medium text-[var(--rx-text-muted)]">
                  {t.disasters.keyReminderLabel}
                </div>
                <div className="mt-1 text-base font-semibold text-[var(--rx-text)]">
                  {current.primaryAction[language]}
                </div>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() =>
                  onAskAI(
                    language === 'hi'
                      ? `${current.title.hi} के दौरान सबसे महत्वपूर्ण सुरक्षा कदम क्या हैं?`
                      : `What are the most important safety steps during ${current.title.en.toLowerCase()}?`
                  )
                }
                className="inline-flex items-center gap-2 rounded-lg bg-[#38BDF8] px-4 py-2 text-xs font-semibold text-[#080D18] hover:bg-[#5ecbfa] transition-colors whitespace-nowrap rx-focus cursor-pointer"
              >
                <MessageSquare className="w-4 h-4" aria-hidden="true" />
                {t.disasters.askAssistantCta}
              </button>
              {canSimulate && (
                <button
                  type="button"
                  onClick={() => onNavigate('simulator')}
                  className="inline-flex items-center gap-2 rounded-lg border border-[var(--rx-border-strong)] px-4 py-2 text-xs font-semibold text-[var(--rx-text)] hover:bg-[var(--rx-blue-soft)] transition-colors whitespace-nowrap rx-focus cursor-pointer"
                >
                  <PlayCircle className="w-4 h-4" aria-hidden="true" />
                  {t.disasters.trySimulatorCta}
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Sub-Section Segmented Tabs */}
        <div className="border-t border-[var(--rx-border)] px-4 sm:px-8 pt-4 overflow-x-auto">
          <div role="tablist" aria-label="Safety guidance sections" className="flex items-center gap-2 min-w-max pb-4">
            {tabs.map((tab) => {
              const active = activeTab === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveTab(tab.key)}
                  className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 rx-focus cursor-pointer ${
                    active
                      ? 'bg-[var(--rx-blue-soft)] text-[var(--rx-blue)] border border-[var(--rx-border-strong)]'
                      : 'text-[var(--rx-text-muted)] hover:text-[var(--rx-text)] border border-transparent'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Tab Body */}
        <div className="border-t border-[var(--rx-border)] p-6 sm:p-8 bg-[var(--rx-card-subtle)]">
          {activeTab === 'whatIs' && (
            <div className="max-w-3xl">
              <h3 className="font-display text-lg font-semibold text-[var(--rx-text)]">
                {t.disasters.tabs.whatIs}
              </h3>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-[var(--rx-text-muted)]">
                {current.whatIs[language]}
              </p>
            </div>
          )}

          {activeTab !== 'whatIs' && (
            <div>
              <h3 className="font-display text-lg font-semibold text-[var(--rx-text)] mb-4">
                {tabs.find((tab) => tab.key === activeTab)?.label}
              </h3>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {current[activeTab][language].map((point, idx) => (
                  <li
                    key={idx}
                    className="rx-surface rounded-xl p-4 flex items-start gap-3 text-sm leading-relaxed text-[var(--rx-text)]"
                  >
                    {activeTab === 'mistakes' ? (
                      <AlertTriangle className="w-4 h-4 text-[var(--rx-red)] shrink-0 mt-1" aria-hidden="true" />
                    ) : activeTab === 'warningSigns' ? (
                      <ShieldAlert className="w-4 h-4 text-[var(--rx-amber)] shrink-0 mt-1" aria-hidden="true" />
                    ) : (
                      <CheckCircle2 className="w-4 h-4 text-[var(--rx-green)] shrink-0 mt-1" aria-hidden="true" />
                    )}
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </article>
    </div>
  );
}

import {
  ArrowRight,
  BookOpen,
  CheckSquare,
  HelpCircle,
  MessageSquare,
  PhoneCall,
  PlayCircle,
  ShieldCheck,
  Square,
  Info,
} from 'lucide-react';
import type { AppView, DisasterId, Language } from '../types';
import type { UIStrings } from '../data/translations';
import { DISASTERS } from '../data/disasters';
import { CHECKLIST_ITEMS } from '../data/guides';
import { DisasterIcon } from './DisasterVisual';

interface DashboardViewProps {
  t: UIStrings;
  language: Language;
  checkedIds: string[];
  onToggleCheck: (id: string) => void;
  bestQuizScore: number | null;
  completedScenarios: string[];
  onNavigate: (view: AppView, disasterId?: DisasterId) => void;
}

export function DashboardView({
  t,
  language,
  checkedIds,
  onToggleCheck,
  bestQuizScore,
  completedScenarios,
  onNavigate,
}: DashboardViewProps) {
  const totalItems = CHECKLIST_ITEMS.length;
  const completedCount = CHECKLIST_ITEMS.filter((item) => checkedIds.includes(item.id)).length;
  const score = totalItems > 0 ? Math.round((completedCount / totalItems) * 100) : 0;

  const scoreStatus =
    score >= 75 ? t.dashboard.scoreReady : score >= 35 ? t.dashboard.scoreBuilding : t.dashboard.scoreStart;

  const scoreColorClass =
    score >= 75 ? 'text-[var(--rx-green)]' : score >= 35 ? 'text-[var(--rx-blue)]' : 'text-[var(--rx-amber)]';

  const barColorClass =
    score >= 75 ? 'bg-[#22C55E]' : score >= 35 ? 'bg-[#38BDF8]' : 'bg-[#F59E0B]';

  const quickPrepItems = CHECKLIST_ITEMS.filter((item) => item.group === 'preparedness');

  return (
    <div className="space-y-8 rx-animate-in">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[var(--rx-text)]">
            {t.dashboard.title}
          </h1>
          <p className="mt-1.5 text-sm sm:text-base text-[var(--rx-text-muted)] max-w-2xl">
            {t.dashboard.subtitle}
          </p>
        </div>
        <button
          type="button"
          onClick={() => onNavigate('assistant')}
          className="inline-flex items-center gap-2 rounded-lg bg-[#38BDF8] px-4 py-2.5 text-xs font-semibold text-[#080D18] hover:bg-[#5ecbfa] transition-colors whitespace-nowrap shrink-0 rx-focus cursor-pointer"
        >
          <MessageSquare className="w-4 h-4" aria-hidden="true" />
          {t.nav.assistant}
        </button>
      </div>

      {/* Clear Educational Disclaimer */}
      <div className="rx-surface-subtle rounded-xl p-4 flex items-start gap-3">
        <Info className="w-4 h-4 text-[var(--rx-blue)] shrink-0 mt-0.5" aria-hidden="true" />
        <p className="text-xs sm:text-sm leading-relaxed text-[var(--rx-text-muted)]">
          {t.dashboard.disclaimerBanner}
        </p>
      </div>

      {/* Score & Overview Metrics */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-5 rx-surface rounded-2xl p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-3">
              <span className="text-xs font-semibold text-[var(--rx-text-muted)]">
                {t.dashboard.scoreLabel}
              </span>
              <span className={`text-xs font-semibold ${scoreColorClass}`}>
                {scoreStatus}
              </span>
            </div>
            <div className="mt-3 flex items-baseline gap-2">
              <span className={`font-mono tabular-nums text-5xl font-semibold ${scoreColorClass}`}>
                {score}
              </span>
              <span className="text-sm text-[var(--rx-text-muted)]">{t.dashboard.scoreUnit}</span>
            </div>
            <div className="mt-4 h-2.5 w-full rounded-full bg-[var(--rx-bg-elevated)] overflow-hidden">
              <div
                className={`h-full rounded-full transition-all duration-300 ${barColorClass}`}
                style={{ width: `${score}%` }}
              />
            </div>
          </div>
          <p className="mt-4 text-xs leading-relaxed text-[var(--rx-text-muted)]">
            {t.dashboard.scoreHint}
          </p>
        </div>

        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div className="rx-surface rounded-2xl p-5 flex flex-col justify-between">
            <ShieldCheck className="w-5 h-5 text-[var(--rx-green)]" aria-hidden="true" />
            <div className="mt-4">
              <div className="font-mono tabular-nums text-3xl font-semibold text-[var(--rx-text)]">
                {completedCount}/{totalItems}
              </div>
              <div className="mt-1 text-xs font-medium text-[var(--rx-text-muted)]">
                {t.dashboard.checklistCompleted}
              </div>
            </div>
          </div>

          <div className="rx-surface rounded-2xl p-5 flex flex-col justify-between">
            <HelpCircle className="w-5 h-5 text-[var(--rx-blue)]" aria-hidden="true" />
            <div className="mt-4">
              <div className="font-mono tabular-nums text-3xl font-semibold text-[var(--rx-text)]">
                {bestQuizScore !== null ? `${bestQuizScore}/10` : '—'}
              </div>
              <div className="mt-1 text-xs font-medium text-[var(--rx-text-muted)]">
                {t.dashboard.quizBestLabel}
              </div>
            </div>
          </div>

          <div className="rx-surface rounded-2xl p-5 flex flex-col justify-between">
            <PlayCircle className="w-5 h-5 text-[var(--rx-red)]" aria-hidden="true" />
            <div className="mt-4">
              <div className="font-mono tabular-nums text-3xl font-semibold text-[var(--rx-text)]">
                {completedScenarios.length}/4
              </div>
              <div className="mt-1 text-xs font-medium text-[var(--rx-text-muted)]">
                {t.dashboard.scenariosDoneLabel}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Split: Interactive Checklist + Educational Briefs */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Preparedness Checklist */}
        <section className="lg:col-span-7 rx-surface rounded-2xl p-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[var(--rx-border)]">
            <div>
              <h2 className="font-display text-lg font-semibold text-[var(--rx-text)]">
                {t.dashboard.checklistHeading}
              </h2>
              <p className="mt-1 text-xs text-[var(--rx-text-muted)]">
                {t.dashboard.checklistSubtitle}
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('guides')}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--rx-blue)] hover:underline whitespace-nowrap shrink-0 rx-focus rounded cursor-pointer"
            >
              {t.dashboard.viewAllGuides}
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>

          <ul className="mt-4 divide-y divide-[var(--rx-border)]">
            {quickPrepItems.map((item) => {
              const checked = checkedIds.includes(item.id);
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => onToggleCheck(item.id)}
                    aria-pressed={checked}
                    className="w-full py-3.5 flex items-start gap-3 text-left hover:bg-[var(--rx-blue-soft)]/40 rounded-lg px-2 transition-colors rx-focus cursor-pointer"
                  >
                    {checked ? (
                      <CheckSquare className="w-5 h-5 text-[var(--rx-green)] shrink-0 mt-0.5" aria-hidden="true" />
                    ) : (
                      <Square className="w-5 h-5 text-[var(--rx-text-muted)] shrink-0 mt-0.5" aria-hidden="true" />
                    )}
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className={`text-sm font-medium ${
                            checked ? 'line-through text-[var(--rx-text-muted)]' : 'text-[var(--rx-text)]'
                          }`}
                        >
                          {item.label[language]}
                        </span>
                        <span aria-hidden="true" className="text-[var(--rx-text-muted)] text-xs">·</span>
                        <span className="text-xs text-[var(--rx-text-muted)]">
                          {item.priority === 'essential' ? t.common.essential : t.common.recommended}
                        </span>
                      </div>
                      <p className="mt-0.5 text-xs text-[var(--rx-text-muted)] leading-relaxed">
                        {item.detail[language]}
                      </p>
                    </div>
                  </button>
                </li>
              );
            })}
          </ul>
        </section>

        {/* Right Column: Sample Safety Updates + Quick Access */}
        <div className="lg:col-span-5 space-y-6">
          <section className="rx-surface rounded-2xl p-6">
            <div className="flex items-baseline justify-between gap-2 pb-4 border-b border-[var(--rx-border)]">
              <h2 className="font-display text-lg font-semibold text-[var(--rx-text)]">
                {t.dashboard.updatesHeading}
              </h2>
              <span className="text-xs text-[var(--rx-text-muted)]">
                {t.dashboard.updatesBadge}
              </span>
            </div>
            <div className="mt-4 space-y-4">
              {t.dashboard.updates.map((upd) => (
                <article key={upd.title} className="pb-4 border-b border-[var(--rx-border)] last:border-b-0 last:pb-0">
                  <div className="text-xs text-[var(--rx-blue)]">
                    {upd.category} <span aria-hidden="true" className="text-[var(--rx-text-muted)] mx-1">·</span>{' '}
                    <span className="text-[var(--rx-text-muted)]">{upd.date}</span>
                  </div>
                  <h3 className="mt-1 text-sm font-semibold text-[var(--rx-text)]">
                    {upd.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--rx-text-muted)]">
                    {upd.summary}
                  </p>
                </article>
              ))}
            </div>
          </section>

          <section className="rx-surface rounded-2xl p-6">
            <h2 className="font-display text-lg font-semibold text-[var(--rx-text)] pb-4 border-b border-[var(--rx-border)]">
              {t.dashboard.quickAccessHeading}
            </h2>
            <div className="mt-4 grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => onNavigate('guides')}
                className="flex items-center gap-2.5 rounded-xl border border-[var(--rx-border)] p-3 text-left text-xs font-semibold text-[var(--rx-text)] hover:border-[var(--rx-border-strong)] hover:bg-[var(--rx-blue-soft)]/50 transition-colors rx-focus cursor-pointer"
              >
                <BookOpen className="w-4 h-4 text-[var(--rx-blue)] shrink-0" aria-hidden="true" />
                <span className="truncate">{t.nav.guides}</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate('simulator')}
                className="flex items-center gap-2.5 rounded-xl border border-[var(--rx-border)] p-3 text-left text-xs font-semibold text-[var(--rx-text)] hover:border-[var(--rx-border-strong)] hover:bg-[var(--rx-blue-soft)]/50 transition-colors rx-focus cursor-pointer"
              >
                <PlayCircle className="w-4 h-4 text-[var(--rx-red)] shrink-0" aria-hidden="true" />
                <span className="truncate">{t.nav.simulator}</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate('quiz')}
                className="flex items-center gap-2.5 rounded-xl border border-[var(--rx-border)] p-3 text-left text-xs font-semibold text-[var(--rx-text)] hover:border-[var(--rx-border-strong)] hover:bg-[var(--rx-blue-soft)]/50 transition-colors rx-focus cursor-pointer"
              >
                <HelpCircle className="w-4 h-4 text-[var(--rx-green)] shrink-0" aria-hidden="true" />
                <span className="truncate">{t.nav.quiz}</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate('contacts')}
                className="flex items-center gap-2.5 rounded-xl border border-[var(--rx-border)] p-3 text-left text-xs font-semibold text-[var(--rx-text)] hover:border-[var(--rx-border-strong)] hover:bg-[var(--rx-blue-soft)]/50 transition-colors rx-focus cursor-pointer"
              >
                <PhoneCall className="w-4 h-4 text-[var(--rx-amber)] shrink-0" aria-hidden="true" />
                <span className="truncate">{t.nav.contacts}</span>
              </button>
            </div>
          </section>
        </div>
      </div>

      {/* Disaster Category Cards */}
      <section>
        <div className="flex items-center justify-between gap-4 mb-4">
          <h2 className="font-display text-lg font-semibold text-[var(--rx-text)]">
            {t.dashboard.categoriesHeading}
          </h2>
          <button
            type="button"
            onClick={() => onNavigate('disasters')}
            className="text-xs font-semibold text-[var(--rx-blue)] hover:underline whitespace-nowrap shrink-0 rx-focus rounded cursor-pointer"
          >
            {t.nav.disasters}
          </button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {DISASTERS.map((d) => (
            <button
              key={d.id}
              type="button"
              onClick={() => onNavigate('disasters', d.id)}
              className="group text-left rx-surface rounded-xl p-4 hover:border-[var(--rx-border-strong)] transition-colors flex items-start gap-3.5 rx-focus cursor-pointer"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[var(--rx-blue-soft)] text-[var(--rx-blue)]">
                <DisasterIcon id={d.id} className="w-5 h-5" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-display text-sm font-semibold text-[var(--rx-text)] truncate">
                    {d.title[language]}
                  </h3>
                  <ArrowRight className="w-3.5 h-3.5 text-[var(--rx-text-muted)] shrink-0 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </div>
                <p className="mt-1 text-xs text-[var(--rx-text-muted)] line-clamp-2">
                  {d.primaryAction[language]}
                </p>
              </div>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}

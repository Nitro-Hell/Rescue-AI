import { useState } from 'react';
import {
  CheckSquare,
  Phone,
  RotateCcw,
  Square,
  Users,
  Route,
  Info,
} from 'lucide-react';
import type { Language } from '../types';
import type { UIStrings } from '../data/translations';
import {
  CHECKLIST_ITEMS,
  EVACUATION_PRINCIPLES,
  FAMILY_PLAN_STEPS,
  INDIA_EMERGENCY_CONTACTS,
} from '../data/guides';

interface SafetyGuidesViewProps {
  t: UIStrings;
  language: Language;
  checkedIds: string[];
  onToggleCheck: (id: string) => void;
  onResetChecklist: () => void;
}

export function SafetyGuidesView({
  t,
  language,
  checkedIds,
  onToggleCheck,
  onResetChecklist,
}: SafetyGuidesViewProps) {
  const [resetNotice, setResetNotice] = useState(false);

  const prepItems = CHECKLIST_ITEMS.filter((i) => i.group === 'preparedness');
  const kitItems = CHECKLIST_ITEMS.filter((i) => i.group === 'kit');

  const prepDone = prepItems.filter((i) => checkedIds.includes(i.id)).length;
  const kitDone = kitItems.filter((i) => checkedIds.includes(i.id)).length;

  const handleReset = () => {
    onResetChecklist();
    setResetNotice(true);
    window.setTimeout(() => setResetNotice(false), 3500);
  };

  return (
    <div className="space-y-8 rx-animate-in">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[var(--rx-text)]">
            {t.guides.title}
          </h1>
          <p className="mt-1.5 text-sm sm:text-base text-[var(--rx-text-muted)] max-w-2xl">
            {t.guides.subtitle}
          </p>
        </div>
        <button
          type="button"
          onClick={handleReset}
          className="inline-flex items-center gap-2 rounded-lg border border-[var(--rx-border-strong)] px-3.5 py-2 text-xs font-semibold text-[var(--rx-text)] hover:bg-[var(--rx-red-soft)] transition-colors whitespace-nowrap shrink-0 rx-focus cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
          {t.guides.resetChecklist}
        </button>
      </div>

      {resetNotice && (
        <div role="status" className="rx-surface-subtle rounded-xl p-3.5 text-xs font-medium text-[var(--rx-green)]">
          {t.guides.resetConfirm}
        </div>
      )}

      {/* Dual Checklists */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {(
          [
            { title: t.guides.preparednessHeading, items: prepItems, done: prepDone },
            { title: t.guides.kitHeading, items: kitItems, done: kitDone },
          ] as const
        ).map((group) => (
          <section key={group.title} className="rx-surface rounded-2xl p-6">
            <div className="flex items-baseline justify-between gap-3 pb-4 border-b border-[var(--rx-border)]">
              <h2 className="font-display text-lg font-semibold text-[var(--rx-text)]">
                {group.title}
              </h2>
              <span className="font-mono tabular-nums text-xs font-semibold text-[var(--rx-blue)]">
                {group.done}/{group.items.length}
              </span>
            </div>
            <ul className="mt-3 divide-y divide-[var(--rx-border)]">
              {group.items.map((item) => {
                const checked = checkedIds.includes(item.id);
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => onToggleCheck(item.id)}
                      aria-pressed={checked}
                      className="w-full py-3 flex items-start gap-3 text-left hover:bg-[var(--rx-blue-soft)]/40 px-2 rounded-lg transition-colors rx-focus cursor-pointer"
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
                          <span aria-hidden="true" className="text-xs text-[var(--rx-text-muted)]">·</span>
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
        ))}
      </div>

      {/* Family Communication Plan */}
      <section className="rx-surface rounded-2xl p-6">
        <div className="flex items-start gap-3 pb-4 border-b border-[var(--rx-border)]">
          <Users className="w-5 h-5 text-[var(--rx-blue)] shrink-0 mt-0.5" aria-hidden="true" />
          <div>
            <h2 className="font-display text-lg font-semibold text-[var(--rx-text)]">
              {t.guides.familyPlanHeading}
            </h2>
            <p className="mt-1 text-xs text-[var(--rx-text-muted)]">
              {t.guides.familyPlanSubtitle}
            </p>
          </div>
        </div>
        <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-5">
          {FAMILY_PLAN_STEPS.map((step) => (
            <div key={step.title.en} className="pt-3 border-t border-[var(--rx-border)]">
              <h3 className="text-sm font-semibold text-[var(--rx-text)]">
                {step.title[language]}
              </h3>
              <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-[var(--rx-text-muted)]">
                {step.detail[language]}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Safe Evacuation Principles */}
      <section className="rx-surface rounded-2xl p-6">
        <div className="flex items-start gap-3 pb-4 border-b border-[var(--rx-border)]">
          <Route className="w-5 h-5 text-[var(--rx-green)] shrink-0 mt-0.5" aria-hidden="true" />
          <div>
            <h2 className="font-display text-lg font-semibold text-[var(--rx-text)]">
              {t.guides.evacuationHeading}
            </h2>
            <p className="mt-1 text-xs text-[var(--rx-text-muted)]">
              {t.guides.evacuationSubtitle}
            </p>
          </div>
        </div>
        <ol className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-4">
          {EVACUATION_PRINCIPLES[language].map((rule, idx) => (
            <li key={idx} className="flex items-start gap-3 text-sm leading-relaxed text-[var(--rx-text)]">
              <span className="font-mono tabular-nums text-xs font-semibold text-[var(--rx-blue)] mt-1 shrink-0">
                0{idx + 1}.
              </span>
              <span>{rule}</span>
            </li>
          ))}
        </ol>
      </section>

      {/* Emergency Contacts Strip */}
      <section className="rx-surface rounded-2xl p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-[var(--rx-border)]">
          <h2 className="font-display text-lg font-semibold text-[var(--rx-text)]">
            {t.guides.emergencyBannerHeading}
          </h2>
          <span className="inline-flex items-center gap-1.5 text-xs text-[var(--rx-text-muted)]">
            <Info className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            {t.common.educationalOnly}
          </span>
        </div>
        <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-4">
          {INDIA_EMERGENCY_CONTACTS.map((c) => (
            <a
              key={c.id}
              href={`tel:${c.number}`}
              className="group rounded-xl border border-[var(--rx-border)] p-4 flex items-center justify-between gap-4 hover:border-[var(--rx-border-strong)] hover:bg-[var(--rx-red-soft)]/30 transition-colors rx-focus"
            >
              <div>
                <div className="font-mono tabular-nums text-2xl font-semibold text-[var(--rx-red)]">
                  {c.number}
                </div>
                <div className="text-xs font-medium text-[var(--rx-text)] mt-0.5">
                  {c.title[language]}
                </div>
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--rx-text)] shrink-0">
                <Phone className="w-4 h-4 text-[var(--rx-red)]" aria-hidden="true" />
                {t.guides.tapToCall}
              </span>
            </a>
          ))}
        </div>
        <p className="mt-4 text-xs leading-relaxed text-[var(--rx-text-muted)]">
          {t.guides.emergencyBannerNote}
        </p>
      </section>
    </div>
  );
}

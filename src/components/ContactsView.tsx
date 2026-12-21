import { Phone, ShieldAlert, CheckCircle2, Landmark } from 'lucide-react';
import type { Language } from '../types';
import type { UIStrings } from '../data/translations';
import { CALLER_REMINDERS, INDIA_EMERGENCY_CONTACTS } from '../data/guides';

interface ContactsViewProps {
  t: UIStrings;
  language: Language;
}

export function ContactsView({ t, language }: ContactsViewProps) {
  return (
    <div className="space-y-8 rx-animate-in">
      <div>
        <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[var(--rx-text)]">
          {t.contacts.title}
        </h1>
        <p className="mt-1.5 text-sm sm:text-base text-[var(--rx-text-muted)] max-w-2xl">
          {t.contacts.subtitle}
        </p>
      </div>

      {/* Explicit non-dispatch warning */}
      <div className="rx-surface-subtle rounded-xl p-4 flex items-start gap-3">
        <ShieldAlert className="w-5 h-5 text-[var(--rx-red)] shrink-0 mt-0.5" aria-hidden="true" />
        <p className="text-xs sm:text-sm leading-relaxed text-[var(--rx-text)]">
          {t.contacts.notDispatchWarning}
        </p>
      </div>

      {/* Primary India Emergency Numbers */}
      <section>
        <div className="mb-4">
          <h2 className="font-display text-xl font-semibold text-[var(--rx-text)]">
            {t.contacts.indiaHeading}
          </h2>
          <p className="mt-1 text-xs sm:text-sm text-[var(--rx-text-muted)]">
            {t.contacts.indiaSubnote}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {INDIA_EMERGENCY_CONTACTS.map((contact) => {
            const accentColor =
              contact.accent === 'red'
                ? 'text-[var(--rx-red)]'
                : contact.accent === 'amber'
                ? 'text-[var(--rx-amber)]'
                : 'text-[var(--rx-blue)]';

            const btnBg =
              contact.accent === 'red'
                ? 'bg-[#FF4655] hover:bg-[#e53948] text-white'
                : contact.accent === 'amber'
                ? 'bg-[#F59E0B] hover:bg-[#d98806] text-[#080D18]'
                : 'bg-[#38BDF8] hover:bg-[#5ecbfa] text-[#080D18]';

            return (
              <div key={contact.id} className="rx-surface rounded-2xl p-6 flex flex-col justify-between">
                <div>
                  <div className={`font-mono tabular-nums text-5xl font-semibold ${accentColor}`}>
                    {contact.number}
                  </div>
                  <h3 className="mt-3 font-display text-lg font-semibold text-[var(--rx-text)]">
                    {contact.title[language]}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--rx-text-muted)]">
                    {contact.description[language]}
                  </p>
                  <p className="mt-3 pt-3 border-t border-[var(--rx-border)] text-xs leading-relaxed text-[var(--rx-text-muted)]">
                    {contact.whenToCall[language]}
                  </p>
                </div>

                <a
                  href={`tel:${contact.number}`}
                  className={`mt-6 inline-flex w-full items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold transition-colors rx-focus ${btnBg}`}
                >
                  <Phone className="w-4 h-4" aria-hidden="true" />
                  {t.contacts.callNow} {contact.number}
                </a>
              </div>
            );
          })}
        </div>
      </section>

      {/* Reminders & Local Authority Guidance */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <section className="lg:col-span-7 rx-surface rounded-2xl p-6">
          <h2 className="font-display text-lg font-semibold text-[var(--rx-text)] pb-4 border-b border-[var(--rx-border)]">
            {t.contacts.remindersHeading}
          </h2>
          <ul className="mt-4 space-y-3">
            {CALLER_REMINDERS[language].map((item, idx) => (
              <li key={idx} className="flex items-start gap-3 text-sm leading-relaxed text-[var(--rx-text)]">
                <CheckCircle2 className="w-4 h-4 text-[var(--rx-green)] shrink-0 mt-1" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="lg:col-span-5 rx-surface rounded-2xl p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2.5 pb-4 border-b border-[var(--rx-border)]">
              <Landmark className="w-5 h-5 text-[var(--rx-blue)] shrink-0" aria-hidden="true" />
              <h2 className="font-display text-lg font-semibold text-[var(--rx-text)]">
                {t.contacts.authorityHeading}
              </h2>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-[var(--rx-text-muted)]">
              {t.contacts.authorityBody}
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}

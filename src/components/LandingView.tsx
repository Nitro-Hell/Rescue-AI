import { ArrowRight, ShieldAlert, Menu, X } from 'lucide-react';
import { useState } from 'react';
import type { AppView, DisasterId, Language, ThemeMode } from '../types';
import type { UIStrings } from '../data/translations';
import { DISASTERS } from '../data/disasters';
import { DisasterVisual, DisasterIcon } from './DisasterVisual';
import { ParticleBackground } from './ParticleBackground';

interface LandingViewProps {
  t: UIStrings;
  language: Language;
  theme: ThemeMode;
  onNavigate: (view: AppView, disasterId?: DisasterId) => void;
}

export function LandingView({ t, language, theme, onNavigate }: LandingViewProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNav = (view: AppView, disasterId?: DisasterId) => {
    setMobileMenuOpen(false);
    onNavigate(view, disasterId);
  };

  return (
    <div className="relative min-h-screen bg-[var(--rx-bg)] text-[var(--rx-text)] overflow-x-hidden">
      <ParticleBackground theme={theme} />

      {/* Top Navigation Bar — clean 3-zone contract */}
      <header className="sticky top-0 z-40 rx-surface-glass border-x-0 border-t-0">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-8 px-6 py-4">
          {/* Zone 1: Single-element Brand Wordmark */}
          <button
            type="button"
            onClick={() => handleNav('landing')}
            className="font-display text-lg font-bold tracking-tight text-[var(--rx-text)] whitespace-nowrap shrink-0 rx-focus rounded-md cursor-pointer"
          >
            RescueX <span className="text-[var(--rx-red)]">AI</span>
          </button>

          {/* Zone 2: 5 concise single-line text nav links */}
          <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-6 text-sm font-medium text-[var(--rx-text-muted)]">
            <button
              type="button"
              onClick={() => handleNav('disasters')}
              className="hover:text-[var(--rx-text)] transition-colors whitespace-nowrap shrink-0 rx-focus rounded cursor-pointer"
            >
              {t.nav.disasters}
            </button>
            <button
              type="button"
              onClick={() => handleNav('guides')}
              className="hover:text-[var(--rx-text)] transition-colors whitespace-nowrap shrink-0 rx-focus rounded cursor-pointer"
            >
              {t.nav.guides}
            </button>
            <button
              type="button"
              onClick={() => handleNav('simulator')}
              className="hover:text-[var(--rx-text)] transition-colors whitespace-nowrap shrink-0 rx-focus rounded cursor-pointer"
            >
              {t.nav.simulator}
            </button>
            <button
              type="button"
              onClick={() => handleNav('quiz')}
              className="hover:text-[var(--rx-text)] transition-colors whitespace-nowrap shrink-0 rx-focus rounded cursor-pointer"
            >
              {t.nav.quiz}
            </button>
            <button
              type="button"
              onClick={() => handleNav('contacts')}
              className="hover:text-[var(--rx-text)] transition-colors whitespace-nowrap shrink-0 rx-focus rounded cursor-pointer"
            >
              {t.nav.contacts}
            </button>
          </nav>

          {/* Zone 3: 1 Primary CTA */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => handleNav('dashboard')}
              className="hidden sm:inline-flex items-center gap-2 rounded-lg bg-[#FF4655] px-4 py-2 text-xs font-semibold text-white hover:bg-[#e53948] transition-colors whitespace-nowrap shrink-0 rx-focus cursor-pointer"
            >
              {t.nav.openDashboard}
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label={mobileMenuOpen ? t.nav.close : t.nav.menu}
              aria-expanded={mobileMenuOpen}
              className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--rx-border)] text-[var(--rx-text)] rx-focus cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <nav
            aria-label="Mobile navigation"
            className="md:hidden border-t border-[var(--rx-border)] bg-[var(--rx-card)] px-6 py-4 flex flex-col gap-2"
          >
            {(
              [
                ['dashboard', t.nav.dashboard],
                ['disasters', t.nav.disasters],
                ['guides', t.nav.guides],
                ['assistant', t.nav.assistant],
                ['simulator', t.nav.simulator],
                ['quiz', t.nav.quiz],
                ['contacts', t.nav.contacts],
                ['cover', t.nav.cover],
                ['settings', t.nav.settings],
              ] as [AppView, string][]
            ).map(([view, label]) => (
              <button
                key={view}
                type="button"
                onClick={() => handleNav(view)}
                className="text-left py-2.5 px-3 rounded-lg text-sm font-medium text-[var(--rx-text)] hover:bg-[var(--rx-blue-soft)] transition-colors rx-focus"
              >
                {label}
              </button>
            ))}
          </nav>
        )}
      </header>

      <main className="relative z-10">
        {/* Hero Section */}
        <section className="mx-auto max-w-7xl px-6 pt-12 pb-16 lg:pt-16 lg:pb-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center">
              <p className="text-xs font-semibold tracking-wider text-[var(--rx-blue)] mb-4">
                {t.landing.eyebrow} <span aria-hidden="true" className="mx-1.5 text-[var(--rx-text-muted)]">·</span>{' '}
                <span className="text-[var(--rx-text-muted)] font-normal">{t.tagline}</span>
              </p>

              <h1 className="font-display text-[clamp(2.35rem,4.4vw,3.75rem)] font-bold leading-[1.08] tracking-tight text-[var(--rx-text)] max-w-xl">
                {t.landing.headline}
              </h1>

              <p className="mt-5 text-base lg:text-lg leading-relaxed text-[var(--rx-text-muted)] max-w-xl">
                {t.landing.subtitle}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => handleNav('dashboard')}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#FF4655] px-6 py-3 text-sm font-semibold text-white hover:bg-[#e53948] transition-colors whitespace-nowrap shrink-0 rx-focus cursor-pointer"
                >
                  {t.landing.primaryCta}
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => handleNav('guides')}
                  className="inline-flex items-center gap-2 rounded-lg border border-[var(--rx-border-strong)] px-6 py-3 text-sm font-semibold text-[var(--rx-text)] hover:bg-[var(--rx-blue-soft)] transition-colors whitespace-nowrap shrink-0 rx-focus cursor-pointer"
                >
                  {t.landing.secondaryCta}
                </button>
              </div>

              <div className="mt-8 flex items-center gap-2 text-xs text-[var(--rx-text-muted)]">
                <ShieldAlert className="w-4 h-4 text-[var(--rx-blue)] shrink-0" aria-hidden="true" />
                <span>{t.landing.footerSafetyReminder}</span>
              </div>
            </div>

            {/* Hero Futuristic Visual */}
            <div className="lg:col-span-6 flex flex-col">
              <figure className="rx-surface rounded-2xl overflow-hidden flex flex-col flex-1">
                <div className="relative flex-1 min-h-[280px] sm:min-h-[340px] bg-[#080D18]">
                  <img
                    src="/src/assets/images/hero_command_center_1797849651874.jpg"
                    alt="Conceptual futuristic disaster preparedness command center with topographic elevation map"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080d18]/70 via-transparent to-[#080d18]/20"
                  />
                </div>
                <figcaption className="px-5 py-3 text-xs text-[var(--rx-text-muted)] border-t border-[var(--rx-border)] bg-[var(--rx-card)]">
                  {t.landing.heroImageCaption}
                </figcaption>
              </figure>
            </div>
          </div>

          {/* Full-width 4-column Illustrative Snapshot Strip */}
          <div className="mt-14 pt-10 border-t border-[var(--rx-border)]">
            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-6">
              <h2 className="font-display text-lg font-semibold text-[var(--rx-text)]">
                {t.landing.statsTitle}
              </h2>
              <p className="text-xs text-[var(--rx-text-muted)]">
                {t.landing.statsDisclaimer}
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {t.landing.stats.map((stat) => (
                <div key={stat.label} className="rx-surface rounded-xl p-5">
                  <div className="font-mono tabular-nums text-3xl font-semibold text-[var(--rx-blue)]">
                    {stat.value}
                  </div>
                  <div className="mt-1.5 text-sm font-semibold text-[var(--rx-text)]">
                    {stat.label}
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--rx-text-muted)]">
                    {stat.context}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Featured Disaster Categories */}
        <section className="mx-auto max-w-7xl px-6 py-14 border-t border-[var(--rx-border)]">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <h2 className="font-display text-2xl lg:text-3xl font-bold tracking-tight text-[var(--rx-text)]">
                {t.landing.categoriesTitle}
              </h2>
              <p className="mt-2 text-sm lg:text-base text-[var(--rx-text-muted)] max-w-2xl">
                {t.landing.categoriesSubtitle}
              </p>
            </div>
            <button
              type="button"
              onClick={() => handleNav('disasters')}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--rx-blue)] hover:underline whitespace-nowrap shrink-0 rx-focus rounded cursor-pointer"
            >
              {t.nav.disasters}
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {DISASTERS.map((d) => (
              <button
                key={d.id}
                type="button"
                onClick={() => handleNav('disasters', d.id)}
                className="group text-left rx-surface rounded-2xl overflow-hidden flex flex-col hover:border-[var(--rx-border-strong)] transition-colors rx-focus cursor-pointer"
              >
                <DisasterVisual
                  id={d.id}
                  imagePath={d.imagePath}
                  alt={d.imageAlt[language]}
                  className="aspect-[4/3] w-full"
                />
                <div className="p-5 flex-1 flex flex-col">
                  <div className="flex items-center gap-2 text-xs text-[var(--rx-text-muted)]">
                    <DisasterIcon id={d.id} className="w-3.5 h-3.5 text-[var(--rx-blue)]" />
                    <span>{d.categoryLabel[language]}</span>
                  </div>
                  <h3 className="mt-2 font-display text-lg font-semibold text-[var(--rx-text)]">
                    {d.title[language]}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[var(--rx-text-muted)] flex-1">
                    {d.shortDesc[language]}
                  </p>
                  <div className="mt-4 flex items-center justify-between text-xs font-semibold text-[var(--rx-blue)]">
                    <span>{t.landing.learnMore}</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </div>
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* How It Works / Editorial 3-Step Flow */}
        <section className="mx-auto max-w-7xl px-6 py-14 border-t border-[var(--rx-border)]">
          <div className="mb-10">
            <h2 className="font-display text-2xl lg:text-3xl font-bold tracking-tight text-[var(--rx-text)]">
              {t.landing.workflowTitle}
            </h2>
            <p className="mt-2 text-sm lg:text-base text-[var(--rx-text-muted)]">
              {t.landing.workflowSubtitle}
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {t.landing.workflowSteps.map((step) => (
              <div key={step.index} className="pt-5 border-t border-[var(--rx-border-strong)]">
                <div className="font-mono text-sm font-medium text-[var(--rx-blue)]">
                  {step.index}
                </div>
                <h3 className="mt-3 font-display text-lg font-semibold text-[var(--rx-text)]">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--rx-text-muted)]">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* Quiet Footer */}
      <footer className="relative z-10 border-t border-[var(--rx-border)] bg-[var(--rx-card-subtle)]">
        <div className="mx-auto max-w-7xl px-6 py-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="max-w-2xl">
            <div className="font-display text-base font-bold text-[var(--rx-text)]">
              {t.landing.footerCredits}
            </div>
            <p className="mt-2 text-xs leading-relaxed text-[var(--rx-text-muted)]">
              {t.landing.footerNote}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-5 text-xs font-medium text-[var(--rx-text-muted)]">
            <button type="button" onClick={() => handleNav('dashboard')} className="hover:text-[var(--rx-text)] cursor-pointer">
              {t.nav.dashboard}
            </button>
            <button type="button" onClick={() => handleNav('cover')} className="hover:text-[var(--rx-text)] cursor-pointer">
              {t.nav.cover}
            </button>
            <button type="button" onClick={() => handleNav('assistant')} className="hover:text-[var(--rx-text)] cursor-pointer">
              {t.nav.assistant}
            </button>
            <button type="button" onClick={() => handleNav('contacts')} className="hover:text-[var(--rx-text)] cursor-pointer">
              {t.nav.contacts}
            </button>
            <button type="button" onClick={() => handleNav('settings')} className="hover:text-[var(--rx-text)] cursor-pointer">
              {t.nav.settings}
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}

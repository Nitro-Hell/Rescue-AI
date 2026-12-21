import { useState } from 'react';
import {
  CheckCircle2,
  Globe,
  Moon,
  Sun,
  Trash2,
  Type,
} from 'lucide-react';
import type { Language, TextSize, ThemeMode } from '../types';
import type { UIStrings } from '../data/translations';

interface SettingsViewProps {
  t: UIStrings;
  theme: ThemeMode;
  onChangeTheme: (mode: ThemeMode) => void;
  language: Language;
  onChangeLanguage: (lang: Language) => void;
  textSize: TextSize;
  onChangeTextSize: (size: TextSize) => void;
  onClearAllData: () => void;
}

export function SettingsView({
  t,
  theme,
  onChangeTheme,
  language,
  onChangeLanguage,
  textSize,
  onChangeTextSize,
  onClearAllData,
}: SettingsViewProps) {
  const [cleared, setCleared] = useState(false);

  const handleClear = () => {
    onClearAllData();
    setCleared(true);
    window.setTimeout(() => setCleared(false), 4000);
  };

  return (
    <div className="max-w-3xl space-y-6 rx-animate-in">
      <div>
        <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[var(--rx-text)]">
          {t.settings.title}
        </h1>
        <p className="mt-1.5 text-sm sm:text-base text-[var(--rx-text-muted)]">
          {t.settings.subtitle}
        </p>
      </div>

      {/* Theme */}
      <section className="rx-surface rounded-2xl p-6 space-y-4">
        <div className="flex items-start gap-3">
          {theme === 'dark' ? (
            <Moon className="w-5 h-5 text-[var(--rx-blue)] shrink-0 mt-0.5" aria-hidden="true" />
          ) : (
            <Sun className="w-5 h-5 text-[var(--rx-amber)] shrink-0 mt-0.5" aria-hidden="true" />
          )}
          <div>
            <h2 className="font-display text-lg font-semibold text-[var(--rx-text)]">
              {t.settings.appearanceHeading}
            </h2>
            <p className="mt-1 text-xs sm:text-sm text-[var(--rx-text-muted)]">
              {t.settings.appearanceDesc}
            </p>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3 max-w-sm">
          <button
            type="button"
            onClick={() => onChangeTheme('dark')}
            aria-pressed={theme === 'dark'}
            className={`flex items-center justify-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-semibold transition-colors rx-focus cursor-pointer ${
              theme === 'dark'
                ? 'bg-[#38BDF8] text-[#080D18] border-[#38BDF8]'
                : 'border-[var(--rx-border)] text-[var(--rx-text)] hover:border-[var(--rx-border-strong)]'
            }`}
          >
            <Moon className="w-4 h-4" aria-hidden="true" />
            {t.settings.darkMode}
          </button>
          <button
            type="button"
            onClick={() => onChangeTheme('light')}
            aria-pressed={theme === 'light'}
            className={`flex items-center justify-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-semibold transition-colors rx-focus cursor-pointer ${
              theme === 'light'
                ? 'bg-[#38BDF8] text-[#080D18] border-[#38BDF8]'
                : 'border-[var(--rx-border)] text-[var(--rx-text)] hover:border-[var(--rx-border-strong)]'
            }`}
          >
            <Sun className="w-4 h-4" aria-hidden="true" />
            {t.settings.lightMode}
          </button>
        </div>
      </section>

      {/* Language */}
      <section className="rx-surface rounded-2xl p-6 space-y-4">
        <div className="flex items-start gap-3">
          <Globe className="w-5 h-5 text-[var(--rx-blue)] shrink-0 mt-0.5" aria-hidden="true" />
          <div>
            <h2 className="font-display text-lg font-semibold text-[var(--rx-text)]">
              {t.settings.languageHeading}
            </h2>
            <p className="mt-1 text-xs sm:text-sm text-[var(--rx-text-muted)]">
              {t.settings.languageDesc}
            </p>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3 max-w-sm">
          <button
            type="button"
            onClick={() => onChangeLanguage('en')}
            aria-pressed={language === 'en'}
            className={`rounded-xl border px-4 py-2.5 text-sm font-semibold transition-colors rx-focus cursor-pointer ${
              language === 'en'
                ? 'bg-[#38BDF8] text-[#080D18] border-[#38BDF8]'
                : 'border-[var(--rx-border)] text-[var(--rx-text)] hover:border-[var(--rx-border-strong)]'
            }`}
          >
            {t.settings.english}
          </button>
          <button
            type="button"
            onClick={() => onChangeLanguage('hi')}
            aria-pressed={language === 'hi'}
            className={`rounded-xl border px-4 py-2.5 text-sm font-semibold transition-colors rx-focus cursor-pointer ${
              language === 'hi'
                ? 'bg-[#38BDF8] text-[#080D18] border-[#38BDF8]'
                : 'border-[var(--rx-border)] text-[var(--rx-text)] hover:border-[var(--rx-border-strong)]'
            }`}
          >
            {t.settings.hindi}
          </button>
        </div>
      </section>

      {/* Text Size */}
      <section className="rx-surface rounded-2xl p-6 space-y-4">
        <div className="flex items-start gap-3">
          <Type className="w-5 h-5 text-[var(--rx-blue)] shrink-0 mt-0.5" aria-hidden="true" />
          <div>
            <h2 className="font-display text-lg font-semibold text-[var(--rx-text)]">
              {t.settings.textSizeHeading}
            </h2>
            <p className="mt-1 text-xs sm:text-sm text-[var(--rx-text-muted)]">
              {t.settings.textSizeDesc}
            </p>
          </div>
        </div>
        <div className="grid grid-cols-3 gap-3 max-w-md">
          {(
            [
              ['compact', t.settings.sizeCompact],
              ['default', t.settings.sizeDefault],
              ['large', t.settings.sizeLarge],
            ] as [TextSize, string][]
          ).map(([size, label]) => (
            <button
              key={size}
              type="button"
              onClick={() => onChangeTextSize(size)}
              aria-pressed={textSize === size}
              className={`rounded-xl border px-4 py-2.5 text-sm font-semibold transition-colors rx-focus cursor-pointer ${
                textSize === size
                  ? 'bg-[#38BDF8] text-[#080D18] border-[#38BDF8]'
                  : 'border-[var(--rx-border)] text-[var(--rx-text)] hover:border-[var(--rx-border-strong)]'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </section>

      {/* Accessibility Info */}
      <section className="rx-surface rounded-2xl p-6 space-y-3">
        <h2 className="font-display text-lg font-semibold text-[var(--rx-text)]">
          {t.settings.accessibilityHeading}
        </h2>
        <ul className="space-y-2.5">
          {t.settings.accessibilityPoints.map((pt, idx) => (
            <li key={idx} className="flex items-start gap-2.5 text-sm text-[var(--rx-text-muted)]">
              <CheckCircle2 className="w-4 h-4 text-[var(--rx-green)] shrink-0 mt-0.5" aria-hidden="true" />
              <span>{pt}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Local Storage Reset */}
      <section className="rx-surface rounded-2xl p-6 space-y-4">
        <div>
          <h2 className="font-display text-lg font-semibold text-[var(--rx-text)]">
            {t.settings.dataHeading}
          </h2>
          <p className="mt-1 text-xs sm:text-sm text-[var(--rx-text-muted)]">
            {t.settings.dataDesc}
          </p>
        </div>
        <button
          type="button"
          onClick={handleClear}
          className="inline-flex items-center gap-2 rounded-lg border border-[#FF4655]/50 px-4 py-2.5 text-xs font-semibold text-[var(--rx-red)] hover:bg-[var(--rx-red-soft)] transition-colors rx-focus cursor-pointer"
        >
          <Trash2 className="w-4 h-4" aria-hidden="true" />
          {t.settings.resetAllData}
        </button>
        {cleared && (
          <p role="status" className="text-xs font-medium text-[var(--rx-green)]">
            {t.settings.dataClearedMessage}
          </p>
        )}
      </section>
    </div>
  );
}

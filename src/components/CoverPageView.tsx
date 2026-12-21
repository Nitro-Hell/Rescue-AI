import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  FileText,
  Monitor,
  Moon,
  Printer,
  RotateCcw,
  Sun,
} from 'lucide-react';
import type { AppView, Language } from '../types';
import { useLocalStorage } from '../hooks/useLocalStorage';

interface CoverDetails {
  projectSubtitle: string;
  studentName: string;
  classAndRoll: string;
  schoolName: string;
  subject: string;
  session: string;
}

const DEFAULT_DETAILS: Record<Language, CoverDetails> = {
  en: {
    projectSubtitle: 'Intelligent Disaster Management & Emergency Preparedness Platform',
    studentName: '',
    classAndRoll: '',
    schoolName: '',
    subject: 'Artificial Intelligence Project',
    session: '2026 – 2027',
  },
  hi: {
    projectSubtitle: 'बुद्धिमान आपदा प्रबंधन एवं आपातकालीन तैयारी मंच',
    studentName: '',
    classAndRoll: '',
    schoolName: '',
    subject: 'कृत्रिम बुद्धिमत्ता (AI) परियोजना',
    session: '2026 – 2027',
  },
};

interface CoverPageViewProps {
  language: Language;
  onChangeLanguage: (lang: Language) => void;
  onNavigate: (view: AppView) => void;
}

export function CoverPageView({
  language,
  onChangeLanguage,
  onNavigate,
}: CoverPageViewProps) {
  const [format, setFormat] = useState<'a4' | 'slide'>('a4');
  const [edition, setEdition] = useState<'dark' | 'light'>('dark');
  const [artFailed, setArtFailed] = useState(false);
  const [details, setDetails] = useLocalStorage<CoverDetails>(
    'rescuex_cover_details',
    DEFAULT_DETAILS[language]
  );

  useEffect(() => {
    document.body.classList.toggle('rx-print-light', edition === 'light');
    return () => {
      document.body.classList.remove('rx-print-light');
    };
  }, [edition]);

  const isDark = edition === 'dark';
  const copy =
    language === 'hi'
      ? {
          back: 'होम पर लौटें',
          openApp: 'डैशबोर्ड खोलें',
          controlsTitle: 'कवर पेज कस्टमाइज़ करें',
          controlsDesc: 'अपना नाम, कक्षा, स्कूल और शिक्षक का नाम भरकर सीधे प्रिंट या PDF सेव करें।',
          formatLabel: 'पेज लेआउट',
          a4: 'A4 रिपोर्ट कवर',
          slide: '16:9 प्रेजेंटेशन',
          themeLabel: 'कवर थीम',
          darkEdition: 'डार्क कमांड',
          lightEdition: 'व्हाइट प्रिंट',
          subjectLabel: 'विषय / शीर्षक',
          subtitleLabel: 'उपशीर्षक',
          studentLabel: 'प्रस्तुतकर्ता (छात्र का नाम)',
          studentPh: 'अपना पूरा नाम लिखें',
          classLabel: 'कक्षा / रोल नंबर',
          classPh: 'उदाहरण: कक्षा XII · रोल 14',
          schoolLabel: 'विद्यालय / संस्थान का नाम',
          schoolPh: 'अपने स्कूल या कॉलेज का नाम',
          sessionLabel: 'शैक्षणिक सत्र',
          printBtn: 'प्रिंट / PDF सेव करें',
          resetBtn: 'रीसेट करें',
          submittedBy: 'प्रस्तुतकर्ता',
          academicSession: 'शैक्षणिक सत्र',
          tagline: 'तैयारी। प्रतिक्रिया। पुनर्वास।',
          footerMeta: 'शैक्षिक जागरूकता परियोजना · भारत हेल्पलाइन: 112 · 101 · 108',
          emptyName: 'छात्र का नाम जोड़ें',
          emptySchool: 'विद्यालय का नाम जोड़ें',
        }
      : {
          back: 'Back to Home',
          openApp: 'Open Dashboard',
          controlsTitle: 'Customize Cover Page',
          controlsDesc: 'Enter your name, class, school, and session details, then print or save as PDF.',
          formatLabel: 'Page Format',
          a4: 'A4 Report Cover',
          slide: '16:9 Slide Cover',
          themeLabel: 'Cover Edition',
          darkEdition: 'Dark Command',
          lightEdition: 'White Print',
          subjectLabel: 'Subject / Header Line',
          subtitleLabel: 'Project Subtitle',
          studentLabel: 'Submitted By (Student Name)',
          studentPh: 'Enter your full name',
          classLabel: 'Class / Roll No.',
          classPh: 'e.g. Class XII · Roll 14',
          schoolLabel: 'School / Institution',
          schoolPh: 'Enter your school or college name',
          sessionLabel: 'Academic Session',
          printBtn: 'Print / Save PDF',
          resetBtn: 'Reset Fields',
          submittedBy: 'Submitted By',
          academicSession: 'Academic Session',
          tagline: 'Prepare. Respond. Recover.',
          footerMeta: 'Educational Public Safety Project · India Helplines: 112 · 101 · 108',
          emptyName: 'Add Student Name',
          emptySchool: 'Add School / Institution',
        };

  const updateField = <K extends keyof CoverDetails>(key: K, value: CoverDetails[K]) => {
    setDetails((prev) => ({ ...prev, [key]: value }));
  };

  const handleReset = () => {
    setDetails(DEFAULT_DETAILS[language]);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-[var(--rx-bg)] text-[var(--rx-text)] print:bg-transparent">
      {/* Top Studio Bar (Hidden when printing) */}
      <header className="sticky top-0 z-30 rx-surface-glass border-x-0 border-t-0 print:hidden">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3.5">
          <div className="flex items-center gap-4 min-w-0">
            <button
              type="button"
              onClick={() => onNavigate('landing')}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--rx-text-muted)] hover:text-[var(--rx-text)] transition-colors whitespace-nowrap shrink-0 rx-focus rounded cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              {copy.back}
            </button>
            <span aria-hidden="true" className="text-[var(--rx-border-strong)]">|</span>
            <span className="font-display text-sm font-bold text-[var(--rx-text)] whitespace-nowrap truncate">
              RescueX <span className="text-[var(--rx-red)]">AI</span>
            </span>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => onChangeLanguage(language === 'en' ? 'hi' : 'en')}
              className="rounded-lg border border-[var(--rx-border)] px-3 py-1.5 text-xs font-semibold text-[var(--rx-text)] hover:border-[var(--rx-border-strong)] transition-colors whitespace-nowrap rx-focus cursor-pointer"
            >
              {language === 'en' ? 'हिन्दी' : 'English'}
            </button>
            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#FF4655] px-4 py-1.5 text-xs font-semibold text-white hover:bg-[#e53948] transition-colors whitespace-nowrap rx-focus cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{copy.printBtn}</span>
            </button>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-5 py-8 grid grid-cols-1 xl:grid-cols-12 gap-8 items-start print:block print:max-w-none print:p-0">
        {/* Left Customization Sidebar (Hidden when printing) */}
        <aside className="xl:col-span-4 rx-surface rounded-2xl p-6 space-y-5 print:hidden">
          <div className="flex items-start justify-between gap-3 pb-4 border-b border-[var(--rx-border)]">
            <div>
              <h2 className="font-display text-lg font-semibold text-[var(--rx-text)]">
                {copy.controlsTitle}
              </h2>
              <p className="mt-1 text-xs leading-relaxed text-[var(--rx-text-muted)]">
                {copy.controlsDesc}
              </p>
            </div>
            <button
              type="button"
              onClick={handleReset}
              title={copy.resetBtn}
              className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[var(--rx-border)] text-[var(--rx-text-muted)] hover:text-[var(--rx-text)] hover:border-[var(--rx-border-strong)] transition-colors rx-focus cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>

          {/* Format Toggle */}
          <div className="space-y-2">
            <span className="text-xs font-semibold text-[var(--rx-text-muted)] block">
              {copy.formatLabel}
            </span>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setFormat('a4')}
                aria-pressed={format === 'a4'}
                className={`inline-flex items-center justify-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-semibold transition-colors rx-focus cursor-pointer ${
                  format === 'a4'
                    ? 'bg-[#38BDF8] text-[#080D18] border-[#38BDF8]'
                    : 'border-[var(--rx-border)] text-[var(--rx-text)] hover:border-[var(--rx-border-strong)]'
                }`}
              >
                <FileText className="w-3.5 h-3.5" aria-hidden="true" />
                {copy.a4}
              </button>
              <button
                type="button"
                onClick={() => setFormat('slide')}
                aria-pressed={format === 'slide'}
                className={`inline-flex items-center justify-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-semibold transition-colors rx-focus cursor-pointer ${
                  format === 'slide'
                    ? 'bg-[#38BDF8] text-[#080D18] border-[#38BDF8]'
                    : 'border-[var(--rx-border)] text-[var(--rx-text)] hover:border-[var(--rx-border-strong)]'
                }`}
              >
                <Monitor className="w-3.5 h-3.5" aria-hidden="true" />
                {copy.slide}
              </button>
            </div>
          </div>

          {/* Edition Toggle */}
          <div className="space-y-2">
            <span className="text-xs font-semibold text-[var(--rx-text-muted)] block">
              {copy.themeLabel}
            </span>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setEdition('dark')}
                aria-pressed={edition === 'dark'}
                className={`inline-flex items-center justify-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-semibold transition-colors rx-focus cursor-pointer ${
                  edition === 'dark'
                    ? 'bg-[#38BDF8] text-[#080D18] border-[#38BDF8]'
                    : 'border-[var(--rx-border)] text-[var(--rx-text)] hover:border-[var(--rx-border-strong)]'
                }`}
              >
                <Moon className="w-3.5 h-3.5" aria-hidden="true" />
                {copy.darkEdition}
              </button>
              <button
                type="button"
                onClick={() => setEdition('light')}
                aria-pressed={edition === 'light'}
                className={`inline-flex items-center justify-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-semibold transition-colors rx-focus cursor-pointer ${
                  edition === 'light'
                    ? 'bg-[#38BDF8] text-[#080D18] border-[#38BDF8]'
                    : 'border-[var(--rx-border)] text-[var(--rx-text)] hover:border-[var(--rx-border-strong)]'
                }`}
              >
                <Sun className="w-3.5 h-3.5" aria-hidden="true" />
                {copy.lightEdition}
              </button>
            </div>
          </div>

          {/* Editable Text Inputs */}
          <div className="space-y-3.5 pt-2 border-t border-[var(--rx-border)]">
            <label className="block space-y-1">
              <span className="text-xs font-medium text-[var(--rx-text-muted)]">{copy.subjectLabel}</span>
              <input
                type="text"
                value={details.subject}
                onChange={(e) => updateField('subject', e.target.value)}
                maxLength={80}
                className="w-full rounded-lg border border-[var(--rx-border)] bg-[var(--rx-card-subtle)] px-3 py-2 text-sm text-[var(--rx-text)] rx-focus"
              />
            </label>

            <label className="block space-y-1">
              <span className="text-xs font-medium text-[var(--rx-text-muted)]">{copy.subtitleLabel}</span>
              <input
                type="text"
                value={details.projectSubtitle}
                onChange={(e) => updateField('projectSubtitle', e.target.value)}
                maxLength={120}
                className="w-full rounded-lg border border-[var(--rx-border)] bg-[var(--rx-card-subtle)] px-3 py-2 text-sm text-[var(--rx-text)] rx-focus"
              />
            </label>

            <label className="block space-y-1">
              <span className="text-xs font-medium text-[var(--rx-text-muted)]">{copy.studentLabel}</span>
              <input
                type="text"
                value={details.studentName}
                onChange={(e) => updateField('studentName', e.target.value)}
                placeholder={copy.studentPh}
                maxLength={60}
                className="w-full rounded-lg border border-[var(--rx-border)] bg-[var(--rx-card-subtle)] px-3 py-2 text-sm text-[var(--rx-text)] placeholder:text-[var(--rx-text-muted)]/70 rx-focus"
              />
            </label>

            <label className="block space-y-1">
              <span className="text-xs font-medium text-[var(--rx-text-muted)]">{copy.classLabel}</span>
              <input
                type="text"
                value={details.classAndRoll}
                onChange={(e) => updateField('classAndRoll', e.target.value)}
                placeholder={copy.classPh}
                maxLength={50}
                className="w-full rounded-lg border border-[var(--rx-border)] bg-[var(--rx-card-subtle)] px-3 py-2 text-sm text-[var(--rx-text)] placeholder:text-[var(--rx-text-muted)]/70 rx-focus"
              />
            </label>

            <label className="block space-y-1">
              <span className="text-xs font-medium text-[var(--rx-text-muted)]">{copy.schoolLabel}</span>
              <input
                type="text"
                value={details.schoolName}
                onChange={(e) => updateField('schoolName', e.target.value)}
                placeholder={copy.schoolPh}
                maxLength={90}
                className="w-full rounded-lg border border-[var(--rx-border)] bg-[var(--rx-card-subtle)] px-3 py-2 text-sm text-[var(--rx-text)] placeholder:text-[var(--rx-text-muted)]/70 rx-focus"
              />
            </label>

            <label className="block space-y-1">
              <span className="text-xs font-medium text-[var(--rx-text-muted)]">{copy.sessionLabel}</span>
              <input
                type="text"
                value={details.session}
                onChange={(e) => updateField('session', e.target.value)}
                maxLength={24}
                className="w-full rounded-lg border border-[var(--rx-border)] bg-[var(--rx-card-subtle)] px-3 py-2 text-sm text-[var(--rx-text)] rx-focus"
              />
            </label>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('dashboard')}
            className="w-full inline-flex items-center justify-center gap-2 rounded-lg border border-[var(--rx-border-strong)] px-4 py-2.5 text-xs font-semibold text-[var(--rx-text)] hover:bg-[var(--rx-blue-soft)] transition-colors rx-focus cursor-pointer"
          >
            {copy.openApp}
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </aside>

        {/* Live Cover Page Preview Canvas */}
        <section className="xl:col-span-8 flex justify-center print:block print:w-full">
          <div
            className={`relative w-full overflow-hidden rounded-2xl border shadow-2xl print:rounded-none print:border-0 print:shadow-none ${
              format === 'a4'
                ? 'max-w-[680px] aspect-[1/1.414] print:max-w-none print:w-screen print:h-screen print:aspect-auto'
                : 'max-w-full aspect-[16/9] print:max-w-none print:w-screen print:h-screen print:aspect-auto'
            } ${
              isDark
                ? 'bg-[#080D18] text-[#F8FAFC] border-[#38BDF8]/25'
                : 'bg-[#FFFFFF] text-[#0F172A] border-slate-300'
            }`}
          >
            {/* Subtle Ambient Radial Backlight */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background: isDark
                  ? 'radial-gradient(circle at 50% 48%, rgba(56, 189, 248, 0.14) 0%, rgba(255, 70, 85, 0.06) 42%, rgba(8, 13, 24, 0) 72%)'
                  : 'radial-gradient(circle at 50% 48%, rgba(2, 132, 199, 0.08) 0%, rgba(220, 38, 38, 0.04) 40%, rgba(255, 255, 255, 0) 72%)',
              }}
            />

            {/* Hairline architectural frame */}
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute inset-5 sm:inset-7 border ${
                isDark ? 'border-[#38BDF8]/20' : 'border-slate-300/80'
              }`}
            />

            {/* Subtle corner ticks */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-5 left-5 sm:top-7 sm:left-7 w-6 h-6 border-t-2 border-l-2 border-[#FF4655]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-5 right-5 sm:top-7 sm:right-7 w-6 h-6 border-t-2 border-r-2 border-[#38BDF8]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-5 left-5 sm:bottom-7 sm:left-7 w-6 h-6 border-b-2 border-l-2 border-[#38BDF8]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-5 right-5 sm:bottom-7 sm:right-7 w-6 h-6 border-b-2 border-r-2 border-[#FF4655]"
            />

            {/* Layout Content */}
            {format === 'a4' ? (
              <div className="relative z-10 h-full flex flex-col justify-between p-10 sm:p-14 text-center">
                {/* Top Header */}
                <div className="space-y-4">
                  <p
                    className={`text-[11px] sm:text-xs font-semibold tracking-[0.2em] uppercase ${
                      isDark ? 'text-[#38BDF8]' : 'text-[#0284C7]'
                    }`}
                  >
                    {details.subject || DEFAULT_DETAILS[language].subject}
                  </p>
                  <div
                    className={`mx-auto h-px w-20 ${isDark ? 'bg-slate-700' : 'bg-slate-300'}`}
                    aria-hidden="true"
                  />
                  <h1 className="font-display text-5xl sm:text-6xl font-bold tracking-tight leading-none">
                    RescueX{' '}
                    <span className={isDark ? 'text-[#FF4655]' : 'text-[#DC2626]'}>AI</span>
                  </h1>
                  <p
                    className={`font-display text-sm sm:text-base font-medium tracking-wide ${
                      isDark ? 'text-[#F8FAFC]/90' : 'text-slate-800'
                    }`}
                  >
                    {copy.tagline}
                  </p>
                  <p
                    className={`mx-auto max-w-md text-xs sm:text-sm leading-relaxed ${
                      isDark ? 'text-[#94A3B8]' : 'text-slate-600'
                    }`}
                  >
                    {details.projectSubtitle || DEFAULT_DETAILS[language].projectSubtitle}
                  </p>
                </div>

                {/* Centered Shield Artwork */}
                <div className="my-4 flex-1 min-h-0 flex items-center justify-center">
                  {!artFailed ? (
                    <div
                      className={`relative h-full max-h-[380px] aspect-[3/4] rounded-2xl overflow-hidden ${
                        isDark ? 'bg-[#080D18]' : 'bg-[#080D18] shadow-xl'
                      }`}
                    >
                      <img
                        src="/src/assets/images/rescuex_cover_artwork_1797853482069.jpg"
                        alt="RescueX AI geometric glass shield surrounding a glowing globe"
                        referrerPolicy="no-referrer"
                        onError={() => setArtFailed(true)}
                        className="h-full w-full object-cover"
                      />
                      {isDark && (
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0"
                          style={{
                            boxShadow: 'inset 0 0 55px 22px #080D18',
                          }}
                        />
                      )}
                    </div>
                  ) : (
                    <div className="h-56 w-44 rounded-2xl bg-[#111A2B] border border-[#38BDF8]/30 flex items-center justify-center text-sm text-[#38BDF8]">
                      RescueX AI
                    </div>
                  )}
                </div>

                {/* Bottom Attribution Block */}
                <div className="space-y-5">
                  <div
                    className={`h-px w-full ${isDark ? 'bg-slate-800' : 'bg-slate-200'}`}
                    aria-hidden="true"
                  />
                  <div className="grid grid-cols-2 gap-6 text-left">
                    <div>
                      <div
                        className={`text-[10px] font-semibold tracking-wider uppercase ${
                          isDark ? 'text-[#38BDF8]' : 'text-[#0284C7]'
                        }`}
                      >
                        {copy.submittedBy}
                      </div>
                      <div className="mt-1 text-xs sm:text-sm font-semibold truncate">
                        {details.studentName || copy.emptyName}
                      </div>
                      {details.classAndRoll && (
                        <div className={`text-[11px] truncate ${isDark ? 'text-[#94A3B8]' : 'text-slate-500'}`}>
                          {details.classAndRoll}
                        </div>
                      )}
                      <div className={`text-[11px] truncate ${isDark ? 'text-[#94A3B8]' : 'text-slate-500'}`}>
                        {details.schoolName || copy.emptySchool}
                      </div>
                    </div>

                    <div className="text-right">
                      <div
                        className={`text-[10px] font-semibold tracking-wider uppercase ${
                          isDark ? 'text-[#38BDF8]' : 'text-[#0284C7]'
                        }`}
                      >
                        {copy.academicSession}
                      </div>
                      <div className="mt-1 font-mono tabular-nums text-xs sm:text-sm font-semibold">
                        {details.session || '2026 – 2027'}
                      </div>
                    </div>
                  </div>
                  <p className={`text-[10px] tracking-wide ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>
                    {copy.footerMeta}
                  </p>
                </div>
              </div>
            ) : (
              /* 16:9 Presentation Slide Layout */
              <div className="relative z-10 h-full grid grid-cols-12 items-stretch p-10 sm:p-14 gap-8">
                <div className="col-span-7 flex flex-col justify-between text-left">
                  <div className="space-y-4">
                    <p
                      className={`text-xs font-semibold tracking-[0.2em] uppercase ${
                        isDark ? 'text-[#38BDF8]' : 'text-[#0284C7]'
                      }`}
                    >
                      {details.subject || DEFAULT_DETAILS[language].subject}
                    </p>
                    <h1 className="font-display text-5xl sm:text-6xl font-bold tracking-tight leading-none">
                      RescueX{' '}
                      <span className={isDark ? 'text-[#FF4655]' : 'text-[#DC2626]'}>AI</span>
                    </h1>
                    <p
                      className={`font-display text-lg font-medium ${
                        isDark ? 'text-[#F8FAFC]/90' : 'text-slate-800'
                      }`}
                    >
                      {copy.tagline}
                    </p>
                    <p
                      className={`max-w-lg text-sm leading-relaxed ${
                        isDark ? 'text-[#94A3B8]' : 'text-slate-600'
                      }`}
                    >
                      {details.projectSubtitle || DEFAULT_DETAILS[language].projectSubtitle}
                    </p>
                  </div>

                  <div className="space-y-4">
                    <div
                      className={`h-px w-full ${isDark ? 'bg-slate-800' : 'bg-slate-200'}`}
                      aria-hidden="true"
                    />
                    <div className="grid grid-cols-2 gap-6">
                      <div>
                        <div className={`text-[10px] font-semibold uppercase tracking-wider ${isDark ? 'text-[#38BDF8]' : 'text-[#0284C7]'}`}>
                          {copy.submittedBy}
                        </div>
                        <div className="mt-1 text-xs font-semibold truncate">
                          {details.studentName || copy.emptyName}
                        </div>
                        {details.classAndRoll && (
                          <div className={`text-[11px] truncate ${isDark ? 'text-[#94A3B8]' : 'text-slate-500'}`}>
                            {details.classAndRoll}
                          </div>
                        )}
                        <div className={`text-[11px] truncate ${isDark ? 'text-[#94A3B8]' : 'text-slate-500'}`}>
                          {details.schoolName || copy.emptySchool}
                        </div>
                      </div>
                      <div className="text-right">
                        <div className={`text-[10px] font-semibold uppercase tracking-wider ${isDark ? 'text-[#38BDF8]' : 'text-[#0284C7]'}`}>
                          {copy.academicSession}
                        </div>
                        <div className="mt-1 font-mono tabular-nums text-xs font-semibold">
                          {details.session || '2026 – 2027'}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="col-span-5 flex items-center justify-center">
                  <div className="relative h-full max-h-[380px] aspect-[3/4] rounded-2xl overflow-hidden bg-[#080D18]">
                    <img
                      src="/src/assets/images/rescuex_cover_artwork_1797853482069.jpg"
                      alt="RescueX AI geometric glass shield surrounding a glowing globe"
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover"
                    />
                    {isDark && (
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0"
                        style={{
                          boxShadow: 'inset 0 0 48px 18px #080D18',
                        }}
                      />
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}

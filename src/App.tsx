import { useEffect, useState } from 'react';
import {
  BookOpen,
  FileImage,
  Globe,
  HelpCircle,
  Home,
  LayoutDashboard,
  Menu,
  MessageSquare,
  Moon,
  PhoneCall,
  PlayCircle,
  Settings,
  Shield,
  Sun,
  X,
} from 'lucide-react';
import type {
  AppView,
  DisasterId,
  Language,
  TextSize,
  ThemeMode,
} from './types';
import { STRINGS } from './data/translations';
import { useLocalStorage } from './hooks/useLocalStorage';
import { LandingView } from './components/LandingView';
import { CoverPageView } from './components/CoverPageView';
import { DashboardView } from './components/DashboardView';
import { DisasterCenterView } from './components/DisasterCenterView';
import { SafetyGuidesView } from './components/SafetyGuidesView';
import { AssistantView } from './components/AssistantView';
import { SimulatorView } from './components/SimulatorView';
import { ContactsView } from './components/ContactsView';
import { QuizView } from './components/QuizView';
import { SettingsView } from './components/SettingsView';

const VALID_VIEWS: AppView[] = [
  'landing',
  'cover',
  'dashboard',
  'disasters',
  'guides',
  'assistant',
  'simulator',
  'contacts',
  'quiz',
  'settings',
];

function parseHashView(): AppView {
  const raw = window.location.hash.replace(/^#\/?/, '').trim().toLowerCase();
  if (VALID_VIEWS.includes(raw as AppView)) {
    return raw as AppView;
  }
  return 'landing';
}

export default function App() {
  const [view, setView] = useState<AppView>(() => parseHashView());
  const [selectedDisasterId, setSelectedDisasterId] = useState<DisasterId>('earthquake');
  const [queuedPrompt, setQueuedPrompt] = useState<string | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const [theme, setTheme] = useLocalStorage<ThemeMode>('rescuex_theme', 'dark');
  const [language, setLanguage] = useLocalStorage<Language>('rescuex_lang', 'en');
  const [textSize, setTextSize] = useLocalStorage<TextSize>('rescuex_text_size', 'default');
  const [checkedIds, setCheckedIds] = useLocalStorage<string[]>('rescuex_checklist', []);
  const [bestQuizScore, setBestQuizScore] = useLocalStorage<number | null>('rescuex_quiz_best', null);
  const [completedScenarios, setCompletedScenarios] = useLocalStorage<string[]>(
    'rescuex_scenarios_done',
    []
  );

  const t = STRINGS[language];

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
  }, [theme]);

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  useEffect(() => {
    document.documentElement.dataset.textSize = textSize;
  }, [textSize]);

  useEffect(() => {
    const onHashChange = () => {
      setView(parseHashView());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = (nextView: AppView, disasterId?: DisasterId) => {
    if (disasterId) {
      setSelectedDisasterId(disasterId);
    }
    setSidebarOpen(false);
    setView(nextView);
    const nextHash = nextView === 'landing' ? '#/' : `#/${nextView}`;
    if (window.location.hash !== nextHash) {
      window.location.hash = nextHash;
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleAskAI = (prompt: string) => {
    setQueuedPrompt(prompt);
    navigate('assistant');
  };

  const toggleCheck = (id: string) => {
    setCheckedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleRecordQuizScore = (score: number, total: number) => {
    const normalized = total === 10 ? score : Math.round((score / total) * 10);
    setBestQuizScore((prev) => (prev === null || normalized > prev ? normalized : prev));
  };

  const handleCompleteScenario = (scenarioId: string) => {
    setCompletedScenarios((prev) =>
      prev.includes(scenarioId) ? prev : [...prev, scenarioId]
    );
  };

  const handleClearAllData = () => {
    setCheckedIds([]);
    setBestQuizScore(null);
    setCompletedScenarios([]);
  };

  if (view === 'landing') {
    return (
      <LandingView
        t={t}
        language={language}
        theme={theme}
        onNavigate={navigate}
      />
    );
  }

  if (view === 'cover') {
    return (
      <CoverPageView
        language={language}
        onChangeLanguage={setLanguage}
        onNavigate={navigate}
      />
    );
  }

  const navItems: { id: AppView; label: string; icon: typeof LayoutDashboard }[] = [
    { id: 'dashboard', label: t.nav.dashboard, icon: LayoutDashboard },
    { id: 'disasters', label: t.nav.disasters, icon: Shield },
    { id: 'guides', label: t.nav.guides, icon: BookOpen },
    { id: 'assistant', label: t.nav.assistant, icon: MessageSquare },
    { id: 'simulator', label: t.nav.simulator, icon: PlayCircle },
    { id: 'contacts', label: t.nav.contacts, icon: PhoneCall },
    { id: 'quiz', label: t.nav.quiz, icon: HelpCircle },
    { id: 'cover', label: t.nav.cover, icon: FileImage },
    { id: 'settings', label: t.nav.settings, icon: Settings },
  ];

  const activeLabel = navItems.find((n) => n.id === view)?.label ?? t.nav.dashboard;

  return (
    <div className="min-h-screen bg-[var(--rx-bg)] text-[var(--rx-text)] flex flex-col lg:flex-row">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex lg:w-64 lg:shrink-0 lg:flex-col lg:sticky lg:top-0 lg:h-screen bg-[var(--rx-card)] border-r border-[var(--rx-border)]">
        <div className="px-6 py-5 border-b border-[var(--rx-border)]">
          <button
            type="button"
            onClick={() => navigate('landing')}
            className="font-display text-lg font-bold tracking-tight text-[var(--rx-text)] whitespace-nowrap rx-focus rounded cursor-pointer"
          >
            RescueX <span className="text-[var(--rx-red)]">AI</span>
          </button>
          <p className="mt-1 text-xs text-[var(--rx-text-muted)]">{t.tagline}</p>
        </div>

        <nav aria-label="Workspace navigation" className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = view === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => navigate(item.id)}
                aria-current={active ? 'page' : undefined}
                className={`w-full flex items-center gap-3 rounded-lg px-3.5 py-2.5 text-sm font-medium transition-colors whitespace-nowrap rx-focus cursor-pointer ${
                  active
                    ? 'bg-[var(--rx-blue-soft)] text-[var(--rx-blue)] font-semibold'
                    : 'text-[var(--rx-text-muted)] hover:text-[var(--rx-text)] hover:bg-[var(--rx-bg-elevated)]/50'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span className="truncate">{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="p-4 border-t border-[var(--rx-border)] space-y-2.5">
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => setLanguage((l) => (l === 'en' ? 'hi' : 'en'))}
              className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-[var(--rx-border)] px-2.5 py-2 text-xs font-semibold text-[var(--rx-text)] hover:border-[var(--rx-border-strong)] transition-colors rx-focus cursor-pointer"
              aria-label="Toggle language"
            >
              <Globe className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{language === 'en' ? 'हिन्दी' : 'English'}</span>
            </button>
            <button
              type="button"
              onClick={() => setTheme((m) => (m === 'dark' ? 'light' : 'dark'))}
              className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-[var(--rx-border)] px-2.5 py-2 text-xs font-semibold text-[var(--rx-text)] hover:border-[var(--rx-border-strong)] transition-colors rx-focus cursor-pointer"
              aria-label="Toggle color theme"
            >
              {theme === 'dark' ? (
                <>
                  <Sun className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>Light</span>
                </>
              ) : (
                <>
                  <Moon className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>Dark</span>
                </>
              )}
            </button>
          </div>
          <button
            type="button"
            onClick={() => navigate('landing')}
            className="w-full flex items-center justify-center gap-2 rounded-lg py-2 text-xs font-medium text-[var(--rx-text-muted)] hover:text-[var(--rx-text)] transition-colors rx-focus cursor-pointer"
          >
            <Home className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{t.nav.home}</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Compact Top Bar */}
        <header className="sticky top-0 z-30 rx-surface-glass border-x-0 border-t-0">
          <div className="px-4 sm:px-8 py-3.5 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3 min-w-0">
              <button
                type="button"
                onClick={() => setSidebarOpen((v) => !v)}
                aria-label={sidebarOpen ? t.nav.close : t.nav.menu}
                aria-expanded={sidebarOpen}
                className="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--rx-border)] text-[var(--rx-text)] rx-focus shrink-0 cursor-pointer"
              >
                {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
              <div className="flex items-center gap-2 text-sm min-w-0">
                <button
                  type="button"
                  onClick={() => navigate('landing')}
                  className="lg:hidden font-display font-bold text-[var(--rx-text)] whitespace-nowrap shrink-0 cursor-pointer"
                >
                  RescueX <span className="text-[var(--rx-red)]">AI</span>
                </button>
                <span className="hidden lg:inline text-[var(--rx-text-muted)] whitespace-nowrap">
                  RescueX AI
                </span>
                <span aria-hidden="true" className="text-[var(--rx-text-muted)]">/</span>
                <span className="font-semibold text-[var(--rx-text)] truncate">{activeLabel}</span>
              </div>
            </div>

            <a
              href="tel:112"
              className="inline-flex items-center gap-2 rounded-lg bg-[#FF4655] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#e53948] transition-colors whitespace-nowrap shrink-0 rx-focus"
            >
              <PhoneCall className="w-3.5 h-3.5" aria-hidden="true" />
              <span>112</span>
            </a>
          </div>

          {/* Mobile Drawer */}
          {sidebarOpen && (
            <nav
              aria-label="Mobile workspace navigation"
              className="lg:hidden border-t border-[var(--rx-border)] bg-[var(--rx-card)] px-4 py-4 space-y-1 max-h-[75vh] overflow-y-auto"
            >
              {navItems.map((item) => {
                const Icon = item.icon;
                const active = view === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => navigate(item.id)}
                    className={`w-full flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors rx-focus ${
                      active
                        ? 'bg-[var(--rx-blue-soft)] text-[var(--rx-blue)] font-semibold'
                        : 'text-[var(--rx-text)] hover:bg-[var(--rx-bg-elevated)]/50'
                    }`}
                  >
                    <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
              <div className="pt-3 mt-3 border-t border-[var(--rx-border)] grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setLanguage((l) => (l === 'en' ? 'hi' : 'en'))}
                  className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-[var(--rx-border)] px-3 py-2 text-xs font-semibold text-[var(--rx-text)]"
                >
                  <Globe className="w-3.5 h-3.5" aria-hidden="true" />
                  {language === 'en' ? 'हिन्दी' : 'English'}
                </button>
                <button
                  type="button"
                  onClick={() => setTheme((m) => (m === 'dark' ? 'light' : 'dark'))}
                  className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-[var(--rx-border)] px-3 py-2 text-xs font-semibold text-[var(--rx-text)]"
                >
                  {theme === 'dark' ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
                  {theme === 'dark' ? t.settings.lightMode : t.settings.darkMode}
                </button>
              </div>
              <button
                type="button"
                onClick={() => navigate('landing')}
                className="w-full flex items-center justify-center gap-2 rounded-lg py-2 text-xs font-medium text-[var(--rx-text-muted)]"
              >
                <Home className="w-3.5 h-3.5" aria-hidden="true" />
                {t.nav.home}
              </button>
            </nav>
          )}
        </header>

        <main className="flex-1 px-4 sm:px-8 py-8 max-w-6xl w-full mx-auto">
          {view === 'dashboard' && (
            <DashboardView
              t={t}
              language={language}
              checkedIds={checkedIds}
              onToggleCheck={toggleCheck}
              bestQuizScore={bestQuizScore}
              completedScenarios={completedScenarios}
              onNavigate={navigate}
            />
          )}
          {view === 'disasters' && (
            <DisasterCenterView
              t={t}
              language={language}
              selectedDisasterId={selectedDisasterId}
              onSelectDisaster={setSelectedDisasterId}
              onAskAI={handleAskAI}
              onNavigate={navigate}
            />
          )}
          {view === 'guides' && (
            <SafetyGuidesView
              t={t}
              language={language}
              checkedIds={checkedIds}
              onToggleCheck={toggleCheck}
              onResetChecklist={() => setCheckedIds([])}
            />
          )}
          {view === 'assistant' && (
            <AssistantView
              t={t}
              language={language}
              queuedPrompt={queuedPrompt}
              onConsumeQueuedPrompt={() => setQueuedPrompt(null)}
            />
          )}
          {view === 'simulator' && (
            <SimulatorView
              t={t}
              language={language}
              completedScenarios={completedScenarios}
              onCompleteScenario={handleCompleteScenario}
            />
          )}
          {view === 'contacts' && <ContactsView t={t} language={language} />}
          {view === 'quiz' && (
            <QuizView
              t={t}
              language={language}
              bestQuizScore={bestQuizScore}
              onRecordScore={handleRecordQuizScore}
            />
          )}
          {view === 'settings' && (
            <SettingsView
              t={t}
              theme={theme}
              onChangeTheme={setTheme}
              language={language}
              onChangeLanguage={setLanguage}
              textSize={textSize}
              onChangeTextSize={setTextSize}
              onClearAllData={handleClearAllData}
            />
          )}
        </main>

        <footer className="border-t border-[var(--rx-border)] px-4 sm:px-8 py-5 text-xs text-[var(--rx-text-muted)] flex flex-col sm:flex-row sm:items-center justify-between gap-2 max-w-6xl w-full mx-auto">
          <span>{t.landing.footerCredits}</span>
          <span>{t.landing.footerSafetyReminder}</span>
        </footer>
      </div>
    </div>
  );
}

export type AppView =
  | 'landing'
  | 'cover'
  | 'dashboard'
  | 'disasters'
  | 'guides'
  | 'assistant'
  | 'simulator'
  | 'contacts'
  | 'quiz'
  | 'settings';

export type Language = 'en' | 'hi';
export type ThemeMode = 'dark' | 'light';
export type TextSize = 'compact' | 'default' | 'large';

export interface BilingualText {
  en: string;
  hi: string;
}

export interface BilingualList {
  en: string[];
  hi: string[];
}

export type DisasterId =
  | 'earthquake'
  | 'flood'
  | 'cyclone'
  | 'landslide'
  | 'wildfire'
  | 'heatwave';

export interface DisasterGuide {
  id: DisasterId;
  title: BilingualText;
  shortDesc: BilingualText;
  categoryLabel: BilingualText;
  primaryAction: BilingualText;
  imagePath: string | null;
  imageAlt: BilingualText;
  accent: 'red' | 'blue' | 'amber';
  whatIs: BilingualText;
  warningSigns: BilingualList;
  before: BilingualList;
  during: BilingualList;
  after: BilingualList;
  mistakes: BilingualList;
}

export interface ChecklistItem {
  id: string;
  group: 'preparedness' | 'kit';
  label: BilingualText;
  detail: BilingualText;
  priority: 'essential' | 'recommended';
}

export interface SimulatorChoice {
  id: string;
  text: BilingualText;
  points: number;
  outcome: 'safe' | 'partial' | 'risky';
  explanation: BilingualText;
}

export interface SimulatorStep {
  id: string;
  situation: BilingualText;
  prompt: BilingualText;
  choices: SimulatorChoice[];
}

export interface SimulatorScenario {
  id: 'earthquake' | 'flood' | 'cyclone' | 'fire';
  title: BilingualText;
  subtitle: BilingualText;
  duration: BilingualText;
  difficulty: 'beginner' | 'intermediate';
  steps: SimulatorStep[];
}

export interface QuizQuestion {
  id: string;
  difficulty: 'beginner' | 'intermediate';
  topic: DisasterId | 'general';
  question: BilingualText;
  options: BilingualList;
  correctIndex: number;
  explanation: BilingualText;
}

export interface AssistantMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  source?: 'live' | 'demo';
  timestamp: string;
  isError?: boolean;
}

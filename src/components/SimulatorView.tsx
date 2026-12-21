import { useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Info,
  RotateCcw,
  ShieldAlert,
} from 'lucide-react';
import type { Language, SimulatorScenario } from '../types';
import type { UIStrings } from '../data/translations';
import { SIMULATOR_SCENARIOS } from '../data/simulator';

interface SimulatorViewProps {
  t: UIStrings;
  language: Language;
  completedScenarios: string[];
  onCompleteScenario: (scenarioId: string) => void;
}

export function SimulatorView({
  t,
  language,
  completedScenarios,
  onCompleteScenario,
}: SimulatorViewProps) {
  const [activeScenario, setActiveScenario] = useState<SimulatorScenario | null>(null);
  const [stepIndex, setStepIndex] = useState(0);
  const [selectedChoiceId, setSelectedChoiceId] = useState<string | null>(null);
  const [totalScore, setTotalScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const startScenario = (scenario: SimulatorScenario) => {
    setActiveScenario(scenario);
    setStepIndex(0);
    setSelectedChoiceId(null);
    setTotalScore(0);
    setFinished(false);
  };

  if (!activeScenario) {
    return (
      <div className="space-y-8 rx-animate-in">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[var(--rx-text)]">
            {t.simulator.title}
          </h1>
          <p className="mt-1.5 text-sm sm:text-base text-[var(--rx-text-muted)] max-w-2xl">
            {t.simulator.subtitle}
          </p>
        </div>

        <div className="rx-surface-subtle rounded-xl p-4 flex items-start gap-3">
          <Info className="w-4 h-4 text-[var(--rx-blue)] shrink-0 mt-0.5" aria-hidden="true" />
          <p className="text-xs sm:text-sm leading-relaxed text-[var(--rx-text)]">
            {t.simulator.fictionalBanner}
          </p>
        </div>

        <div>
          <h2 className="font-display text-lg font-semibold text-[var(--rx-text)] mb-4">
            {t.simulator.chooseScenario}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {SIMULATOR_SCENARIOS.map((sc) => {
              const isDone = completedScenarios.includes(sc.id);
              return (
                <div key={sc.id} className="rx-surface rounded-2xl p-6 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs text-[var(--rx-text-muted)]">
                      <span>
                        {sc.difficulty === 'beginner' ? t.quiz.beginnerLabel : t.quiz.intermediateLabel}
                        <span aria-hidden="true" className="mx-1.5">·</span>
                        {sc.duration[language]}
                      </span>
                      {isDone && (
                        <span className="inline-flex items-center gap-1 text-[var(--rx-green)] font-semibold">
                          <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                          {t.simulator.completedLabel}
                        </span>
                      )}
                    </div>
                    <h3 className="mt-2 font-display text-xl font-semibold text-[var(--rx-text)]">
                      {sc.title[language]}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--rx-text-muted)]">
                      {sc.subtitle[language]}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => startScenario(sc)}
                    className="mt-6 inline-flex items-center justify-center gap-2 rounded-lg bg-[#FF4655] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#e53948] transition-colors rx-focus cursor-pointer"
                  >
                    {t.simulator.startScenario}
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  const maxScore = activeScenario.steps.length * 10;
  const currentStep = activeScenario.steps[stepIndex];
  const chosenChoice = currentStep.choices.find((c) => c.id === selectedChoiceId) ?? null;

  const handleChoose = (choiceId: string, points: number) => {
    if (selectedChoiceId) return;
    setSelectedChoiceId(choiceId);
    setTotalScore((prev) => prev + points);
  };

  const handleAdvance = () => {
    if (stepIndex + 1 < activeScenario.steps.length) {
      setStepIndex((i) => i + 1);
      setSelectedChoiceId(null);
    } else {
      setFinished(true);
      onCompleteScenario(activeScenario.id);
    }
  };

  if (finished) {
    const percent = Math.round((totalScore / maxScore) * 100);
    const feedback =
      percent >= 85
        ? language === 'hi'
          ? 'उत्कृष्ट निर्णय! आपने इस काल्पनिक अभ्यास में अधिकांश सुरक्षित कदम सही चुने।'
          : 'Strong preparedness decisions! You consistently prioritized life safety and recognized guidance.'
        : percent >= 50
        ? language === 'hi'
          ? 'अच्छा प्रयास। कुछ निर्णयों में अधिक सुरक्षित विकल्प उपलब्ध थे—नीचे से फिर अभ्यास करें।'
          : 'Good progress. A few choices carried avoidable risks—replay to reinforce the safest sequence.'
        : language === 'hi'
        ? 'इस विषय की सुरक्षा गाइड दोबारा पढ़ें और यह अभ्यास फिर से करें।'
        : 'Review the safety guide for this hazard and replay to practice lower-risk choices.';

    return (
      <div className="max-w-2xl mx-auto rx-surface rounded-2xl p-8 text-center space-y-6 rx-animate-in">
        <div className="text-xs font-medium text-[var(--rx-blue)]">
          {activeScenario.title[language]} <span aria-hidden="true" className="mx-1">·</span> {t.common.educationalOnly}
        </div>
        <h2 className="font-display text-3xl font-bold text-[var(--rx-text)]">
          {t.simulator.completeHeading}
        </h2>
        <div className="font-mono tabular-nums text-5xl font-semibold text-[var(--rx-green)]">
          {totalScore}/{maxScore}
        </div>
        <p className="text-sm sm:text-base leading-relaxed text-[var(--rx-text-muted)]">
          {feedback}
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
          <button
            type="button"
            onClick={() => startScenario(activeScenario)}
            className="inline-flex items-center gap-2 rounded-lg bg-[#38BDF8] px-5 py-2.5 text-sm font-semibold text-[#080D18] hover:bg-[#5ecbfa] transition-colors rx-focus cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" aria-hidden="true" />
            {t.simulator.restart}
          </button>
          <button
            type="button"
            onClick={() => setActiveScenario(null)}
            className="inline-flex items-center gap-2 rounded-lg border border-[var(--rx-border-strong)] px-5 py-2.5 text-sm font-semibold text-[var(--rx-text)] hover:bg-[var(--rx-blue-soft)] transition-colors rx-focus cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            {t.simulator.backToScenarios}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto space-y-6 rx-animate-in">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => setActiveScenario(null)}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--rx-text-muted)] hover:text-[var(--rx-text)] rx-focus rounded cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          {t.simulator.backToScenarios}
        </button>
        <div className="text-xs font-mono tabular-nums text-[var(--rx-text-muted)]">
          {t.simulator.stepOf} {stepIndex + 1}/{activeScenario.steps.length}
          <span aria-hidden="true" className="mx-2">·</span>
          {t.simulator.scoreLabel}: <span className="text-[var(--rx-blue)] font-semibold">{totalScore}</span>
        </div>
      </div>

      <div className="rx-surface-subtle rounded-xl p-3.5 text-xs text-[var(--rx-text-muted)]">
        {t.simulator.fictionalBanner}
      </div>

      <article className="rx-surface rounded-2xl p-6 sm:p-8 space-y-6">
        <div>
          <div className="text-xs font-medium text-[var(--rx-blue)]">
            {activeScenario.title[language]}
          </div>
          <p className="mt-3 text-base sm:text-lg leading-relaxed text-[var(--rx-text)]">
            {currentStep.situation[language]}
          </p>
          <h2 className="mt-4 font-display text-lg font-semibold text-[var(--rx-text)]">
            {currentStep.prompt[language]}
          </h2>
        </div>

        <div className="space-y-3">
          {currentStep.choices.map((choice) => {
            const isSelected = selectedChoiceId === choice.id;
            const locked = Boolean(selectedChoiceId);

            let styleClass =
              'border-[var(--rx-border)] bg-[var(--rx-card-subtle)] hover:border-[var(--rx-border-strong)]';
            if (isSelected) {
              styleClass =
                choice.outcome === 'safe'
                  ? 'border-[#22C55E] bg-[var(--rx-green-soft)]'
                  : choice.outcome === 'partial'
                  ? 'border-[#F59E0B] bg-[var(--rx-amber-soft)]'
                  : 'border-[#FF4655] bg-[var(--rx-red-soft)]';
            }

            return (
              <button
                key={choice.id}
                type="button"
                disabled={locked}
                onClick={() => handleChoose(choice.id, choice.points)}
                className={`w-full text-left rounded-xl border p-4 text-sm leading-relaxed text-[var(--rx-text)] transition-colors rx-focus ${
                  locked ? 'cursor-default' : 'cursor-pointer'
                } ${styleClass} ${locked && !isSelected ? 'opacity-65' : ''}`}
              >
                {choice.text[language]}
              </button>
            );
          })}
        </div>

        {chosenChoice && (
          <div className="pt-5 border-t border-[var(--rx-border)] space-y-4">
            <div className="flex items-start gap-3">
              {chosenChoice.outcome === 'safe' ? (
                <CheckCircle2 className="w-5 h-5 text-[var(--rx-green)] shrink-0 mt-0.5" aria-hidden="true" />
              ) : chosenChoice.outcome === 'partial' ? (
                <AlertTriangle className="w-5 h-5 text-[var(--rx-amber)] shrink-0 mt-0.5" aria-hidden="true" />
              ) : (
                <ShieldAlert className="w-5 h-5 text-[var(--rx-red)] shrink-0 mt-0.5" aria-hidden="true" />
              )}
              <div>
                <div className="text-sm font-semibold text-[var(--rx-text)]">
                  {chosenChoice.outcome === 'safe'
                    ? t.simulator.outcomeSafe
                    : chosenChoice.outcome === 'partial'
                    ? t.simulator.outcomePartial
                    : t.simulator.outcomeRisky}
                  <span aria-hidden="true" className="mx-2 text-[var(--rx-text-muted)]">·</span>
                  <span className="font-mono tabular-nums text-xs text-[var(--rx-blue)]">
                    +{chosenChoice.points} pts
                  </span>
                </div>
                <p className="mt-1.5 text-sm leading-relaxed text-[var(--rx-text-muted)]">
                  {chosenChoice.explanation[language]}
                </p>
              </div>
            </div>

            <div className="flex justify-end">
              <button
                type="button"
                onClick={handleAdvance}
                className="inline-flex items-center gap-2 rounded-lg bg-[#38BDF8] px-5 py-2.5 text-sm font-semibold text-[#080D18] hover:bg-[#5ecbfa] transition-colors rx-focus cursor-pointer"
              >
                {stepIndex + 1 < activeScenario.steps.length
                  ? t.simulator.nextStep
                  : t.simulator.viewResults}
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        )}
      </article>
    </div>
  );
}

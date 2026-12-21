import { useMemo, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import type { Language } from '../types';
import type { UIStrings } from '../data/translations';
import { QUIZ_QUESTIONS } from '../data/quiz';

type DifficultyFilter = 'all' | 'beginner' | 'intermediate';

interface QuizViewProps {
  t: UIStrings;
  language: Language;
  bestQuizScore: number | null;
  onRecordScore: (score: number, total: number) => void;
}

export function QuizView({ t, language, bestQuizScore, onRecordScore }: QuizViewProps) {
  const [filter, setFilter] = useState<DifficultyFilter>('all');
  const [index, setIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const questions = useMemo(() => {
    if (filter === 'all') return QUIZ_QUESTIONS;
    return QUIZ_QUESTIONS.filter((q) => q.difficulty === filter);
  }, [filter]);

  const current = questions[index];

  const resetQuiz = (nextFilter: DifficultyFilter = filter) => {
    setFilter(nextFilter);
    setIndex(0);
    setSelectedOption(null);
    setScore(0);
    setFinished(false);
  };

  const handleSelect = (optIndex: number) => {
    if (selectedOption !== null) return;
    setSelectedOption(optIndex);
    if (optIndex === current.correctIndex) {
      setScore((s) => s + 1);
    }
  };

  const handleNext = () => {
    if (index + 1 < questions.length) {
      setIndex((i) => i + 1);
      setSelectedOption(null);
    } else {
      setFinished(true);
      onRecordScore(score, questions.length);
    }
  };

  return (
    <div className="space-y-8 rx-animate-in">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[var(--rx-text)]">
            {t.quiz.title}
          </h1>
          <p className="mt-1.5 text-sm sm:text-base text-[var(--rx-text-muted)] max-w-2xl">
            {t.quiz.subtitle}
          </p>
        </div>
        {bestQuizScore !== null && (
          <div className="text-xs font-medium text-[var(--rx-text-muted)] whitespace-nowrap">
            {t.quiz.bestScore}:{' '}
            <span className="font-mono tabular-nums font-semibold text-[var(--rx-green)]">
              {bestQuizScore}/10
            </span>
          </div>
        )}
      </div>

      {/* Segmented Difficulty Filter */}
      <div className="inline-flex flex-wrap items-center gap-1.5 p-1 rounded-xl bg-[var(--rx-card)] border border-[var(--rx-border)]">
        {(
          [
            ['all', t.quiz.filterAll],
            ['beginner', t.quiz.filterBeginner],
            ['intermediate', t.quiz.filterIntermediate],
          ] as [DifficultyFilter, string][]
        ).map(([key, label]) => (
          <button
            key={key}
            type="button"
            onClick={() => resetQuiz(key)}
            className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap rx-focus cursor-pointer ${
              filter === key
                ? 'bg-[#38BDF8] text-[#080D18]'
                : 'text-[var(--rx-text-muted)] hover:text-[var(--rx-text)]'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {finished ? (
        <div className="max-w-2xl mx-auto rx-surface rounded-2xl p-8 text-center space-y-6">
          <h2 className="font-display text-3xl font-bold text-[var(--rx-text)]">
            {t.quiz.resultsHeading}
          </h2>
          <div className="font-mono tabular-nums text-5xl font-semibold text-[var(--rx-blue)]">
            {score}/{questions.length}
          </div>
          <div className="text-sm text-[var(--rx-text-muted)]">
            {Math.round((score / questions.length) * 100)}%
            {bestQuizScore !== null && filter === 'all' && (
              <>
                <span aria-hidden="true" className="mx-2">·</span>
                {t.quiz.bestScore}:{' '}
                <span className="font-mono tabular-nums text-[var(--rx-green)] font-semibold">
                  {Math.max(bestQuizScore, score)}/10
                </span>
              </>
            )}
          </div>
          <div className="pt-2">
            <button
              type="button"
              onClick={() => resetQuiz(filter)}
              className="inline-flex items-center gap-2 rounded-lg bg-[#FF4655] px-6 py-3 text-sm font-semibold text-white hover:bg-[#e53948] transition-colors rx-focus cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
              {t.quiz.restart}
            </button>
          </div>
        </div>
      ) : (
        <article className="max-w-3xl rx-surface rounded-2xl p-6 sm:p-8 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--rx-text-muted)]">
            <span>
              {t.quiz.questionOf}{' '}
              <span className="font-mono tabular-nums text-[var(--rx-text)] font-semibold">
                {index + 1}/{questions.length}
              </span>
              <span aria-hidden="true" className="mx-2">·</span>
              {current.difficulty === 'beginner' ? t.quiz.beginnerLabel : t.quiz.intermediateLabel}
            </span>
            <span>
              {t.quiz.score}:{' '}
              <span className="font-mono tabular-nums font-semibold text-[var(--rx-blue)]">
                {score}
              </span>
            </span>
          </div>

          <h2 className="font-display text-lg sm:text-xl font-semibold leading-snug text-[var(--rx-text)]">
            {current.question[language]}
          </h2>

          <div className="space-y-3">
            {current.options[language].map((opt, optIdx) => {
              const answered = selectedOption !== null;
              const isSelected = selectedOption === optIdx;
              const isCorrect = optIdx === current.correctIndex;

              let styleClass =
                'border-[var(--rx-border)] bg-[var(--rx-card-subtle)] hover:border-[var(--rx-border-strong)]';
              if (answered) {
                if (isCorrect) {
                  styleClass = 'border-[#22C55E] bg-[var(--rx-green-soft)]';
                } else if (isSelected && !isCorrect) {
                  styleClass = 'border-[#FF4655] bg-[var(--rx-red-soft)]';
                } else {
                  styleClass = 'border-[var(--rx-border)] bg-[var(--rx-card-subtle)] opacity-60';
                }
              }

              return (
                <button
                  key={optIdx}
                  type="button"
                  disabled={answered}
                  onClick={() => handleSelect(optIdx)}
                  className={`w-full text-left rounded-xl border p-4 text-sm text-[var(--rx-text)] flex items-center justify-between gap-3 transition-colors rx-focus ${
                    answered ? 'cursor-default' : 'cursor-pointer'
                  } ${styleClass}`}
                >
                  <span>{opt}</span>
                  {answered && isCorrect && (
                    <CheckCircle2 className="w-5 h-5 text-[var(--rx-green)] shrink-0" aria-hidden="true" />
                  )}
                  {answered && isSelected && !isCorrect && (
                    <XCircle className="w-5 h-5 text-[var(--rx-red)] shrink-0" aria-hidden="true" />
                  )}
                </button>
              );
            })}
          </div>

          {selectedOption !== null && (
            <div className="pt-5 border-t border-[var(--rx-border)] space-y-4">
              <div>
                <div
                  className={`text-sm font-semibold ${
                    selectedOption === current.correctIndex
                      ? 'text-[var(--rx-green)]'
                      : 'text-[var(--rx-red)]'
                  }`}
                >
                  {selectedOption === current.correctIndex
                    ? t.quiz.correctLabel
                    : t.quiz.incorrectLabel}
                  <span aria-hidden="true" className="mx-2 text-[var(--rx-text-muted)]">·</span>
                  <span className="text-[var(--rx-text)]">{t.quiz.explanationHeading}</span>
                </div>
                <p className="mt-1.5 text-sm leading-relaxed text-[var(--rx-text-muted)]">
                  {current.explanation[language]}
                </p>
              </div>
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={handleNext}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#38BDF8] px-5 py-2.5 text-sm font-semibold text-[#080D18] hover:bg-[#5ecbfa] transition-colors rx-focus cursor-pointer"
                >
                  {index + 1 < questions.length ? t.quiz.next : t.quiz.finish}
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          )}
        </article>
      )}
    </div>
  );
}

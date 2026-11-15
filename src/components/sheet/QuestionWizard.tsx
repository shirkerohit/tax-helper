'use client';

import { useState } from 'react';
import type { SheetQuestion, SheetQuestionOption } from './sheet-graph';
import { sheetQuestions } from './sheet-graph';

function QOption({
  option,
  selected,
  multi,
  onToggle,
}: {
  option: SheetQuestionOption;
  selected: boolean;
  multi: boolean;
  onToggle: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-pressed={selected}
      className={`rounded-xl border bg-white px-4 py-3 text-left shadow-sm transition-all hover:-translate-y-px hover:border-blue-300 hover:shadow-md ${
        selected
          ? 'border-blue-600 bg-blue-50 ring-2 ring-blue-200'
          : 'border-gray-200'
      } ${multi ? 'w-full' : 'flex-1'}`}
    >
      <div className="flex items-center gap-3">
        <span
          className={`inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full border text-[10px] font-bold ${
            selected
              ? 'border-blue-600 bg-blue-600 text-white'
              : 'border-gray-300 bg-white text-transparent'
          }`}
          aria-hidden="true"
        >
          ✓
        </span>
        <span
          className={`text-sm font-semibold ${
            selected ? 'text-blue-900' : 'text-gray-800'
          }`}
        >
          {option.label}
        </span>
      </div>
    </button>
  );
}

export function QuestionWizard({
  answers,
  setAnswer,
  onComplete,
}: {
  answers: Record<string, unknown>;
  setAnswer: (questionId: string, value: unknown) => void;
  onComplete: () => void;
}) {
  const [index, setIndex] = useState(0);
  const question: SheetQuestion = sheetQuestions[index];
  const multi = Boolean(question.multi);
  const value = answers[question.id];
  const selectedValues: unknown[] = Array.isArray(value)
    ? value
    : value !== undefined && !multi
      ? [value]
      : [];

  const hasAnswer = selectedValues.length > 0;

  const setValue = (next: unknown) => {
    setAnswer(question.id, next);
  };

  const toggle = (optionId: string) => {
    if (multi) {
      const has = selectedValues.includes(optionId);
      const next = has
        ? selectedValues.filter((v) => v !== optionId)
        : [...selectedValues, optionId];
      setValue(next);
      return;
    }
    setValue(optionId);
  };

  const advance = () => {
    if (index >= sheetQuestions.length - 1) {
      onComplete();
      return;
    }
    setIndex((i) => i + 1);
  };

  const back = () => setIndex((i) => Math.max(0, i - 1));

  const isLast = index === sheetQuestions.length - 1;

  return (
    <div className="rounded-2xl border border-blue-200 bg-white p-5 shadow-sm sm:p-6">
      <div className="flex items-center justify-between gap-3">
        <div className="text-xs font-semibold uppercase tracking-wide text-blue-700">
          Question {index + 1} of {sheetQuestions.length}
        </div>
        {index > 0 && (
          <button
            type="button"
            onClick={back}
            className="rounded-lg px-2.5 py-1 text-xs font-semibold text-gray-500 hover:bg-gray-100"
          >
            ← Back
          </button>
        )}
      </div>

      <h2 className="mt-3 text-xl font-bold leading-snug text-gray-900 sm:text-2xl">
        {question.question}
      </h2>
      {question.help && (
        <p className="mt-1.5 text-sm text-gray-500">{question.help}</p>
      )}

      <div className={`mt-5 grid gap-2.5 ${multi ? '' : 'sm:grid-cols-2'}`}>
        {question.options.map((option) => (
          <QOption
            key={option.id}
            option={option}
            selected={selectedValues.includes(option.id)}
            multi={multi}
            onToggle={() => toggle(option.id)}
          />
        ))}
      </div>

      <div className="mt-5 flex items-center justify-between gap-3">
        <p className="text-xs text-gray-400">
          {multi
            ? selectedValues.length > 0
              ? `${selectedValues.length} selected`
              : 'Pick any that apply'
            : hasAnswer
              ? 'Selected'
              : 'Pick one'}
        </p>
        <button
          type="button"
          onClick={advance}
          disabled={!hasAnswer}
          className={`rounded-full px-5 py-2 text-sm font-semibold transition-colors ${
            hasAnswer
              ? 'bg-blue-600 text-white hover:bg-blue-700'
              : 'cursor-not-allowed bg-gray-100 text-gray-400'
          }`}
        >
          {isLast ? 'See my sheet' : 'Next'}
        </button>
      </div>
    </div>
  );
}
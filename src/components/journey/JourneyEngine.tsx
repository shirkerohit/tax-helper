"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import JourneyStepper from "./JourneyStepper";
import JourneyContextBanner, { type ContextChip } from "./JourneyContextBanner";
import JourneyTransition from "./JourneyTransition";
import { clearAllTaxHelperStorage } from "../../lib/storage";

export interface JourneyContext {
  stepIndex: number;
  isFirst: boolean;
  isLast: boolean;
  answers: Record<string, unknown>;
  setAnswer: (key: string, value: unknown) => void;
  next: () => void;
  back: () => void;
  goTo: (index: number) => void;
  reset: () => void;
}

export interface JourneyStepDefinition {
  id: string;
  label: string;
  chapterTitle: string;
  render: (ctx: JourneyContext) => React.ReactNode;
}

export interface JourneyDefinition {
  id: string;
  title: string;
  description: string;
  steps: JourneyStepDefinition[];
  chips?: (answers: Record<string, unknown>) => ContextChip[];
}

function storageKey(id: string) {
  return `tax-helper:journey:${id}`;
}

function loadStoredAnswers(id: string): Record<string, unknown> {
  try {
    const raw = localStorage.getItem(storageKey(id));
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch {
    return {};
  }
}

function clampIndex(raw: number, totalSteps: number) {
  if (!Number.isInteger(raw)) return 0;
  return Math.min(Math.max(raw, 1), totalSteps) - 1;
}

export default function JourneyEngine({
  journey,
  stepper = "horizontal",
}: {
  journey: JourneyDefinition;
  stepper?: "horizontal" | "vertical";
}) {
  const searchParams = useSearchParams();
  const router = useRouter();

  const totalSteps = journey.steps.length;
  const stepParam = Number(searchParams?.get("step"));
  const index = clampIndex(stepParam, totalSteps);

  const [answerState, setAnswerState] = useState<Record<string, unknown>>({});
  const [hydrated, setHydrated] = useState(false);

  // Load persisted answers after mount so the first client render matches SSR.
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- mount hydration from localStorage (external system sync)
    setAnswerState(loadStoredAnswers(journey.id));
    setHydrated(true);
  }, [journey.id]);

  const [direction, setDirection] = useState<"forward" | "back">("forward");
  const prevIndexRef = useRef(index);

  const navigate = useCallback(
    (target: number) => {
      const clamped = Math.min(Math.max(target, 0), totalSteps - 1);
      if (clamped === index) return;
      router.replace(`?step=${clamped + 1}`);
    },
    [index, router, totalSteps]
  );

  useEffect(() => {
    if (index !== prevIndexRef.current) {
      setDirection(index > prevIndexRef.current ? "forward" : "back");
      prevIndexRef.current = index;
    }
  }, [index]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(storageKey(journey.id), JSON.stringify(answerState));
    } catch {
      // localStorage unavailable (SSR/privacy mode) - silently ignore.
    }
  }, [answerState, journey.id, hydrated]);

  const next = useCallback(() => navigate(index + 1), [navigate, index]);
  const back = useCallback(() => navigate(index - 1), [navigate, index]);
  const goTo = useCallback((target: number) => navigate(target), [navigate]);

  const setAnswer = useCallback((key: string, value: unknown) => {
    setAnswerState((prev) => ({ ...prev, [key]: value }));
  }, []);

  const reset = useCallback(() => {
    // Global wipe: restarting one journey must not leave stale answers
    // (sheet, checklist, ITR, reconcile) showing up anywhere else.
    clearAllTaxHelperStorage();
    setAnswerState({});
    navigate(0);
  }, [navigate]);

  const ctx: JourneyContext = {
    stepIndex: index,
    isFirst: index === 0,
    isLast: index === totalSteps - 1,
    answers: answerState,
    setAnswer,
    next,
    back,
    goTo,
    reset,
  };

  const step = journey.steps[index];
  const chips = journey.chips ? journey.chips(answerState) : [];

  const stepperEl = (
    <JourneyStepper
      steps={journey.steps.map((s) => ({ id: s.id, label: s.label }))}
      currentIndex={index}
      goTo={goTo}
      variant={stepper}
    />
  );

  const bannerEl =
    chips.length > 0 ? (
      <div className="mt-6">
        <p className="mb-2 text-xs font-medium uppercase tracking-wide text-gray-400">
          Your context
        </p>
        <JourneyContextBanner chips={chips} />
      </div>
    ) : null;

  const stageEl = (
    <div className="mt-8">
      <h2 className="text-2xl font-bold tracking-tight text-gray-900">
        {step.chapterTitle}
      </h2>
      <div className="mt-6">
        <JourneyTransition
          direction={direction}
          stepKey={`${journey.id}:${step.id}`}
        >
          {step.render(ctx)}
        </JourneyTransition>
      </div>
    </div>
  );

  const navEl = (
    <div className="mt-10 flex items-center justify-between border-t border-gray-200 pt-6">
      <button
        type="button"
        onClick={back}
        disabled={ctx.isFirst}
        className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium text-gray-600 transition-colors hover:bg-gray-100 hover:text-gray-900 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-transparent"
      >
        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
        </svg>
        Back
      </button>

      <span className="text-xs font-medium text-gray-400">
        Step {index + 1} of {totalSteps}
      </span>

      {!ctx.isLast ? (
        <button
          type="button"
          onClick={next}
          className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white shadow-sm transition-colors hover:bg-blue-700"
        >
          Next
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
          </svg>
        </button>
      ) : (
        <button
          type="button"
          onClick={reset}
          title="Clear everything saved on this device and start over"
          className="rounded-lg px-3 py-2 text-xs font-semibold text-gray-400 transition-colors hover:bg-gray-100 hover:text-gray-700"
        >
          Start over
        </button>
      )}
    </div>
  );

  return (
    <div
      className={`mx-auto w-full flex-1 px-4 py-8 sm:px-6 sm:py-12 ${
        stepper === "vertical" ? "max-w-4xl" : "max-w-2xl"
      }`}
    >
      <div className="mb-8 text-center">
        <h1 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
          {journey.title}
        </h1>
        <p className="mx-auto mt-2 max-w-lg leading-relaxed text-gray-500">
          {journey.description}
        </p>
      </div>

      {stepper === "vertical" ? (
        <div className="md:grid md:grid-cols-[220px_1fr] md:gap-10">
          <div>
            <div className="md:pr-4 md:sticky md:top-8">{stepperEl}</div>
          </div>
          <div className="md:min-w-0">
            {bannerEl}
            {stageEl}
            {navEl}
          </div>
        </div>
      ) : (
        <>
          {stepperEl}
          {bannerEl}
          {stageEl}
          {navEl}
        </>
      )}
    </div>
  );
}

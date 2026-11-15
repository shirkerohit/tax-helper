"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import {
  Card,
  Button,
  Badge,
  Progress,
  SourceReference,
} from "@/components/ui";
import {
  itrQuestions,
  decideItrForm,
  itrDisclaimer,
} from "@/data/tax-years/2026-27/itr";

const STORAGE_KEY = "tax-helper:itr-answers";
const TOTAL_QUESTIONS = itrQuestions.length;

let cachedRaw = "";
let cachedResult: Record<string, unknown> = {};

function readStorage(): Record<string, unknown> {
  const raw = localStorage.getItem(STORAGE_KEY) ?? "";
  if (raw !== cachedRaw) {
    cachedRaw = raw;
    try {
      const parsed = JSON.parse(raw) as unknown;
      cachedResult =
        parsed && typeof parsed === "object" && !Array.isArray(parsed)
          ? (parsed as Record<string, unknown>)
          : {};
    } catch {
      cachedResult = {};
    }
  }
  return cachedResult;
}

const businessOptions = [
  { value: "none", label: "No business or professional income" },
  { value: "normal", label: "Yes, I have business / professional income" },
  { value: "presumptive", label: "I use the presumptive scheme (44AD / 44ADA / 44AE)" },
];

export default function ItrWizard() {
  const [answers, setAnswers] = useState<Record<string, unknown>>({});
  const [phase, setPhase] = useState<"questions" | "result">("questions");

  // Adopt persisted answers after mount so the first client render matches SSR.
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- mount hydration from localStorage (external system sync)
    setAnswers(readStorage());
  }, []);

  const toggleAnswer = useCallback((id: string, value: unknown) => {
    setAnswers((prev) => {
      const next = { ...prev, [id]: value };
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        /* storage full or unavailable */
      }
      window.dispatchEvent(new StorageEvent("storage", { key: STORAGE_KEY }));
      return next;
    });
  }, []);

  const answeredCount = itrQuestions.filter((q) => {
    const value = answers[q.id];
    return value !== undefined && value !== null;
  }).length;

  const canSubmit = answers.salaried !== undefined && answers.business !== undefined;

  const decision = useMemo(() => decideItrForm(answers), [answers]);

  const persistRecipe = useCallback((values: Record<string, unknown>) => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(values));
    } catch {
      /* storage full or unavailable */
    }
    window.dispatchEvent(new StorageEvent("storage", { key: STORAGE_KEY }));
  }, []);

  const submit = useCallback(() => {
    persistRecipe(answers);
    setPhase("result");
  }, [answers, persistRecipe]);

  const editAnswers = useCallback(() => {
    setPhase("questions");
  }, []);

  const resetAll = useCallback(() => {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      /* storage full or unavailable */
    }
    window.dispatchEvent(new StorageEvent("storage", { key: STORAGE_KEY }));
    setAnswers({});
    setPhase("questions");
  }, []);

  if (phase === "result") {
    return (
      <div className="space-y-6">
        <div className="flex flex-col items-start gap-3 rounded-2xl border border-blue-100 bg-gradient-to-br from-blue-50 to-purple-50 p-6">
          <Badge variant="info">Your result</Badge>
          <h2 className="text-2xl font-bold text-gray-900">
            Your likely return:{" "}
            <span className="text-blue-700">{decision.formId}</span>
          </h2>
          <p className="text-sm leading-relaxed text-gray-600">
            {decision.form.whenToUse}
          </p>
        </div>

        <Card>
          <h3 className="text-sm font-semibold text-gray-900">Why?</h3>
          <ul className="mt-3 space-y-2.5">
            {decision.reasons.map((reason, i) => (
              <li
                key={i}
                className="flex items-start gap-2.5 text-sm leading-relaxed text-gray-600"
              >
                <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-blue-500" />
                {reason}
              </li>
            ))}
          </ul>
        </Card>

        {decision.form.note && (
          <Card className="bg-gray-50/60">
            <p className="text-sm leading-relaxed text-gray-600">
              {decision.form.note}
            </p>
          </Card>
        )}

        {decision.changes.length > 0 && (
          <div>
            <h3 className="mb-3 text-sm font-semibold text-gray-900">
              What would change this?
            </h3>
            <div className="space-y-2.5">
              {decision.changes.map((change, i) => (
                <div
                  key={i}
                  className="flex flex-col gap-1.5 rounded-2xl border border-gray-200 bg-white p-4 shadow-sm sm:flex-row sm:items-center sm:gap-3"
                >
                  <p className="flex-1 text-sm text-gray-700">{change.condition}</p>
                  <span className="inline-flex items-center gap-1.5 text-sm font-medium text-blue-700">
                    <svg
                      className="h-4 w-4 text-gray-400"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M13 7l5 5m0 0l-5 5m5-5H6"
                      />
                    </svg>
                    ITR-{change.goesTo.replace("ITR-", "")}
                  </span>
                  <span className="text-xs text-gray-500">({change.why})</span>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="rounded-2xl border border-amber-100 bg-amber-50/60 p-5">
          <p className="text-sm leading-relaxed text-amber-800">{itrDisclaimer}</p>
        </div>

        <SourceReference
          organization={decision.form.source.organization}
          url={decision.form.source.url}
          title={decision.form.source.title}
          verifiedOn={decision.form.source.verifiedOn}
        />

        <div className="flex flex-col gap-2.5 sm:flex-row">
          <Button variant="secondary" onClick={editAnswers}>
            Edit my answers
          </Button>
          <Button variant="ghost" onClick={resetAll}>
            Start over
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="space-y-3">
        <div className="flex items-center justify-between text-sm text-gray-500">
          <span>
            Answered {answeredCount} of {TOTAL_QUESTIONS}
          </span>
        </div>
        <Progress value={answeredCount} max={TOTAL_QUESTIONS} />
      </div>

      <div className="space-y-3">
        {itrQuestions.map((q) => {
          const value = answers[q.id];
          const isBusiness = q.id === "business";

          return (
            <Card key={q.id}>
              <p className="text-sm font-medium text-gray-900">{q.label}</p>
              {q.hint && (
                <p className="mt-1 text-xs text-gray-500">{q.hint}</p>
              )}
              {isBusiness ? (
                <div className="mt-3 space-y-2">
                  {businessOptions.map((opt) => {
                    const selected = value === opt.value;
                    return (
                      <button
                        key={opt.value}
                        type="button"
                        aria-pressed={selected}
                        onClick={() => toggleAnswer("business", opt.value)}
                        className={`w-full rounded-xl border px-4 py-2.5 text-left text-sm transition-colors ${
                          selected
                            ? "border-blue-600 bg-blue-50 text-blue-700"
                            : "border-gray-200 bg-white text-gray-700 hover:border-blue-300 hover:text-blue-600"
                        }`}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>
              ) : (
                <div className="mt-3 flex gap-2">
                  <button
                    type="button"
                    aria-pressed={value === true}
                    onClick={() => toggleAnswer(q.id, true)}
                    className={`flex-1 rounded-xl border px-4 py-2.5 text-sm transition-colors ${
                      value === true
                        ? "border-blue-600 bg-blue-50 text-blue-700"
                        : "border-gray-200 bg-white text-gray-700 hover:border-blue-300 hover:text-blue-600"
                    }`}
                  >
                    Yes
                  </button>
                  <button
                    type="button"
                    aria-pressed={value === false}
                    onClick={() => toggleAnswer(q.id, false)}
                    className={`flex-1 rounded-xl border px-4 py-2.5 text-sm transition-colors ${
                      value === false
                        ? "border-blue-600 bg-blue-50 text-blue-700"
                        : "border-gray-200 bg-white text-gray-700 hover:border-blue-300 hover:text-blue-600"
                    }`}
                  >
                    No
                  </button>
                </div>
              )}
            </Card>
          );
        })}
      </div>

      <Button
        onClick={submit}
        disabled={!canSubmit}
        size="lg"
        className="w-full"
      >
        Show my likely return
      </Button>
    </div>
  );
}

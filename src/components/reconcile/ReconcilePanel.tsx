"use client";

import { useCallback, useSyncExternalStore } from "react";
import Link from "next/link";
import { Card, Badge, Progress } from "@/components/ui";
import WhyDifferent from "./WhyDifferent";
import { reconcileItems, reconcileExplainer } from "@/data/tax-years/2026-27/reconcile";
import { documents } from "@/data/tax-years/2026-27/documents";

const STORAGE_KEY = "tax-helper:reconcile-checklist";

let cachedRaw = "";
let cachedResult: string[] = [];

function readStorage(): string[] {
  const raw = localStorage.getItem(STORAGE_KEY) ?? "";
  if (raw !== cachedRaw) {
    cachedRaw = raw;
    try {
      const parsed = JSON.parse(raw) as unknown;
      cachedResult = Array.isArray(parsed) ? (parsed as string[]) : [];
    } catch {
      cachedResult = [];
    }
  }
  return cachedResult;
}

function subscribe(callback: () => void) {
  const handler = (e: StorageEvent) => {
    if (e.key === STORAGE_KEY) callback();
  };
  window.addEventListener("storage", handler);
  return () => window.removeEventListener("storage", handler);
}

function getSnapshot(): string[] {
  return readStorage();
}

function getServerSnapshot(): string[] {
  return [];
}

const DIFFERENCE_PATTERN_MAP: Record<string, string | undefined> = {
  "tds-differs": "form16-tds-vs-26as",
  "taxable-salary-vs-bank-credit": "form16-salary-vs-bank-credit",
};

const CATEGORY_META: Record<string, { label: string; badgeVariant: "success" | "warning" | "default" }> = {
  matches: { label: "Matches", badgeVariant: "success" },
  differences: { label: "Differences to check", badgeVariant: "warning" },
  missing: { label: "Missing information", badgeVariant: "default" },
};

const CATEGORY_ORDER = ["matches", "differences", "missing"];

const docTitleMap = new Map(documents.map((d) => [d.id, d.title]));

export default function ReconcilePanel() {
  const checked = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const checkedIds = new Set(checked);

  const toggle = useCallback((id: string) => {
    const current = readStorage();
    const next = current.includes(id)
      ? current.filter((s) => s !== id)
      : [...current, id];
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      /* storage full or unavailable */
    }
    window.dispatchEvent(new StorageEvent("storage", { key: STORAGE_KEY }));
  }, []);

  const total = reconcileItems.length;
  const completedCount = checkedIds.size;
  const progress = total > 0 ? (completedCount / total) * 100 : 0;

  const grouped = CATEGORY_ORDER.map((cat) => ({
    ...CATEGORY_META[cat],
    items: reconcileItems.filter((item) => item.category === cat),
  })).filter((g) => g.items.length > 0);

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
        <p className="text-sm leading-relaxed text-gray-600">
          {reconcileExplainer}
        </p>
      </div>

      <div className="space-y-3">
        <div className="flex items-center justify-between text-sm text-gray-500">
          <span>
            {completedCount} of {total} checked
          </span>
          <span>{Math.round(progress)}%</span>
        </div>
        <Progress value={completedCount} max={total} />
      </div>

      <div className="space-y-8">
        {grouped.map((group) => (
          <div key={group.label}>
            <div className="mb-3 flex items-center gap-3">
              <h2 className="text-lg font-semibold text-gray-900">
                {group.label}
              </h2>
              <Badge variant={group.badgeVariant}>
                {group.items.length}
              </Badge>
            </div>

            <div className="space-y-3">
              {group.items.map((item) => {
                const isChecked = checkedIds.has(item.id);

                return (
                  <Card key={item.id} padding="sm">
                    <div className="flex items-start gap-4">
                      <button
                        type="button"
                        onClick={() => toggle(item.id)}
                        aria-label={`Mark "${item.title}" as ${isChecked ? "incomplete" : "complete"}`}
                        aria-pressed={isChecked}
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-bold transition-colors ${
                          isChecked
                            ? "bg-blue-600 text-white"
                            : "border-2 border-gray-300 bg-white text-gray-500 hover:border-blue-400 hover:text-blue-600"
                        }`}
                      >
                        {isChecked ? (
                          <svg
                            className="h-4 w-4"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                            strokeWidth={2.5}
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              d="M5 13l4 4L19 7"
                            />
                          </svg>
                        ) : (
                          <span className="sr-only">Check</span>
                        )}
                      </button>

                      <div className="min-w-0 flex-1 space-y-1.5">
                        <p
                          className={`text-base font-semibold ${
                            isChecked ? "text-gray-400" : "text-gray-900"
                          }`}
                        >
                          {item.title}
                        </p>

                        <p className="text-sm leading-relaxed text-gray-600">
                          {item.whatToCheck}
                        </p>

                        <p className="text-sm text-gray-500">
                          {item.howToCheck}
                        </p>

                        {item.ifOk && (
                          <div className="rounded-lg border border-emerald-100 bg-emerald-50 p-3">
                            <p className="text-sm leading-relaxed text-emerald-800">
                              {item.ifOk}
                            </p>
                          </div>
                        )}

                        {item.ifDifferent && (
                          <div className="rounded-lg border border-gray-100 bg-gray-50 p-3">
                            <p className="text-sm leading-relaxed text-gray-600">
                              {item.ifDifferent}
                            </p>
                          </div>
                        )}

                        {item.category === "differences" &&
                          item.id &&
                          DIFFERENCE_PATTERN_MAP[item.id] && (
                          <div className="mt-2">
                            <WhyDifferent
                              patternId={DIFFERENCE_PATTERN_MAP[item.id]}
                              size="md"
                            />
                          </div>
                        )}

                        {item.sources.length > 0 && (
                          <div className="flex flex-wrap gap-2 pt-1">
                            {item.sources.map((srcId) => (
                              <Link
                                key={srcId}
                                href={`/documents#${srcId}`}
                                className="text-xs font-medium text-gray-500 underline underline-offset-2 transition-colors hover:text-blue-600"
                              >
                                {docTitleMap.get(srcId) ?? srcId}
                              </Link>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  </Card>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
        <h3 className="text-sm font-semibold text-gray-900">Next</h3>
        <div className="mt-3 flex flex-col gap-2.5 sm:flex-row">
          <Link
            href="/prepare"
            className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-sm shadow-blue-200 transition-all hover:bg-blue-700 hover:shadow-md"
          >
            Prepare to file checklist
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </Link>
          <Link
            href="/itr"
            className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-gray-300 bg-white px-5 py-3 text-sm font-semibold text-gray-700 transition-all hover:bg-gray-50"
          >
            Which ITR form?
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </Link>
        </div>
      </div>
    </div>
  );
}

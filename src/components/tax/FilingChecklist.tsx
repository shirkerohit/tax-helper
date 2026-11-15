"use client";

import { useCallback, useEffect, useRef, useSyncExternalStore } from "react";
import Link from "next/link";
import { Progress } from "@/components/ui";

interface ChecklistStep {
    id: string;
    number: number;
    title: string;
    description: string;
    link?: string;
}

interface FilingChecklistProps {
    steps: ChecklistStep[];
}

const STORAGE_KEY = "tax-helper:prepare-checklist";

let cachedRaw = "";
let cachedResult: string[] = [];
const cachedServerSnapshot: string[] = [];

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
    return cachedServerSnapshot;
}

/** Deterministic confetti (no Math.random) so SSR and client agree. */
const CONFETTI = Array.from({ length: 28 }, (_, i) => ({
    left: (i * 37 + 11) % 100,
    delay: (i % 7) * 0.12,
    duration: 2.2 + ((i * 13) % 9) / 10,
    drift: ((i % 5) - 2) * 40,
    size: 6 + (i % 3) * 3,
    color: ["#f59e0b", "#10b981", "#3b82f6", "#ec4899", "#8b5cf6"][i % 5],
    round: i % 3 === 0,
}));

function Celebration({ onReset }: { onReset: () => void }) {
    return (
        <div className="relative overflow-hidden rounded-2xl border-2 border-emerald-300 bg-gradient-to-br from-emerald-50 via-white to-amber-50 p-6 text-center shadow-sm">
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
            >
                {CONFETTI.map((piece, i) => (
                    <span
                        key={i}
                        className="absolute top-0 animate-confetti"
                        style={{
                            left: `${piece.left}%`,
                            width: piece.size,
                            height: piece.size * 1.6,
                            backgroundColor: piece.color,
                            borderRadius: piece.round ? "9999px" : "2px",
                            animationDelay: `${piece.delay}s`,
                            animationDuration: `${piece.duration}s`,
                            ["--drift" as string]: `${piece.drift}px`,
                        }}
                    />
                ))}
            </div>

            <div className="relative">
                <span className="text-4xl" role="img" aria-label="party popper">
                    🎉
                </span>
                <h2 className="mt-2 text-xl font-extrabold text-emerald-900">
                    That&apos;s the whole list - you&apos;re filing-ready.
                </h2>
                <p className="mx-auto mt-1 max-w-md text-sm leading-relaxed text-emerald-800">
                    Every preparation step is done. Do one last AIS check, then
                    file on the Income Tax portal before the deadline.
                </p>
                <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
                    <a
                        href="https://www.incometax.gov.in"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-emerald-700"
                    >
                        Open the e-filing portal
                        <svg
                            viewBox="0 0 20 20"
                            className="h-4 w-4"
                            fill="currentColor"
                        >
                            <path d="M11 3a1 1 0 100 2h2.586l-6.293 6.293a1 1 0 101.414 1.414L15 6.414V9a1 1 0 102 0V3h-6Z" />
                            <path d="M5 5a1 1 0 00-1 1v9a1 1 0 001 1h9a1 1 0 001-1v-3a1 1 0 10-2 0v2H6V6h2a1 1 0 000-2H5Z" />
                        </svg>
                    </a>
                    <button
                        type="button"
                        onClick={onReset}
                        className="rounded-xl border border-emerald-300 bg-white px-4 py-2.5 text-sm font-semibold text-emerald-800 transition-colors hover:bg-emerald-50"
                    >
                        Reset checklist
                    </button>
                </div>
            </div>
        </div>
    );
}

export default function FilingChecklist({ steps }: FilingChecklistProps) {
    const checked = useSyncExternalStore(
        subscribe,
        getSnapshot,
        getServerSnapshot,
    );
    const checkedIds = new Set(checked);
    const celebrationRef = useRef<HTMLDivElement | null>(null);
    // Only auto-scroll when the user ticks the final box, never on page load
    // where the store flips from its empty server snapshot to saved progress.
    const userToggled = useRef(false);

    const write = useCallback((next: string[]) => {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
        } catch {
            /* storage full or unavailable */
        }
        window.dispatchEvent(new StorageEvent("storage", { key: STORAGE_KEY }));
    }, []);

    const toggle = useCallback(
        (id: string) => {
            const current = readStorage();
            const next = current.includes(id)
                ? current.filter((s) => s !== id)
                : [...current, id];
            userToggled.current = true;
            write(next);
        },
        [write],
    );

    const total = steps.length;
    const completedCount = steps.filter((s) => checkedIds.has(s.id)).length;
    const progress = total > 0 ? (completedCount / total) * 100 : 0;
    const allDone = total > 0 && completedCount === total;

    // Bring the celebration into view the moment the last box is ticked.
    useEffect(() => {
        if (allDone && userToggled.current) {
            userToggled.current = false;
            celebrationRef.current?.scrollIntoView({
                behavior: "smooth",
                block: "center",
            });
        }
    }, [allDone]);

    return (
        <div className="space-y-6">
            {allDone && (
                <div ref={celebrationRef}>
                    <Celebration onReset={() => write([])} />
                </div>
            )}

            <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
                <div className="flex items-center justify-between text-sm">
                    <span className="font-semibold text-gray-900">
                        {completedCount} of {total} steps done
                    </span>
                    <span className="font-semibold tabular-nums text-blue-700">
                        {Math.round(progress)}%
                    </span>
                </div>
                <div className="mt-2.5">
                    <Progress value={completedCount} max={total} />
                </div>
                <p className="mt-2 text-xs text-gray-500">
                    {allDone
                        ? "All done - check the party above 🎉"
                        : "Tick each box as you finish that step. Progress is saved on this device."}
                </p>
            </div>

            <ol className="grid gap-3 sm:grid-cols-2">
                {steps.map((step) => {
                    const isChecked = checkedIds.has(step.id);

                    return (
                        <li key={step.id}>
                            <div
                                onClick={() => toggle(step.id)}
                                className={`flex h-full cursor-pointer items-start gap-3 rounded-xl border-2 p-4 transition-all ${
                                    isChecked
                                        ? "border-emerald-300 bg-emerald-50/60"
                                        : "border-gray-200 bg-white hover:border-blue-300 hover:shadow-sm"
                                }`}
                            >
                                <button
                                    type="button"
                                    role="checkbox"
                                    aria-checked={isChecked}
                                    aria-label={`Mark "${step.title}" as ${isChecked ? "not done" : "done"}`}
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        toggle(step.id);
                                    }}
                                    className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md border-2 transition-all ${
                                        isChecked
                                            ? "border-emerald-500 bg-emerald-500 text-white"
                                            : "border-gray-300 bg-white hover:border-blue-500 hover:bg-blue-50"
                                    }`}
                                >
                                    <svg
                                        viewBox="0 0 20 20"
                                        className={`h-4 w-4 transition-opacity ${
                                            isChecked
                                                ? "opacity-100"
                                                : "opacity-0"
                                        }`}
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth={3}
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            d="M4 10.5l4 4 8-9"
                                        />
                                    </svg>
                                </button>

                                <div className="min-w-0 flex-1">
                                    <div className="flex items-baseline gap-2">
                                        <span className="text-[11px] font-bold uppercase tracking-wide text-gray-400">
                                            Step {step.number}
                                        </span>
                                        {isChecked && (
                                            <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-emerald-700">
                                                Done
                                            </span>
                                        )}
                                    </div>

                                    {step.link ? (
                                        <Link
                                            href={step.link}
                                            onClick={(e) => e.stopPropagation()}
                                            className={`group mt-0.5 block text-base font-semibold hover:text-blue-600 hover:underline ${
                                                isChecked
                                                    ? "text-gray-400 line-through"
                                                    : "text-gray-900"
                                            }`}
                                        >
                                            {step.title}
                                            <svg
                                                className="ml-1.5 inline h-3.5 w-3.5 opacity-0 transition-opacity group-hover:opacity-100"
                                                fill="none"
                                                viewBox="0 0 24 24"
                                                stroke="currentColor"
                                                strokeWidth={2}
                                            >
                                                <path
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25"
                                                />
                                            </svg>
                                        </Link>
                                    ) : (
                                        <p
                                            className={`mt-0.5 text-base font-semibold ${
                                                isChecked
                                                    ? "text-gray-400 line-through"
                                                    : "text-gray-900"
                                            }`}
                                        >
                                            {step.title}
                                        </p>
                                    )}

                                    <p
                                        className={`mt-1 text-sm leading-relaxed transition-colors ${
                                            isChecked
                                                ? "text-gray-400"
                                                : "text-gray-600"
                                        }`}
                                    >
                                        {step.description}
                                    </p>
                                </div>
                            </div>
                        </li>
                    );
                })}
            </ol>
        </div>
    );
}

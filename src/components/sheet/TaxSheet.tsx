"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { TaxSheetProvider, useTaxSheet } from "./TaxSheetContext";
import { clearAllTaxHelperStorage } from "../../lib/storage";
import { LandingGate } from "./LandingGate";
import { QuestionWizard } from "./QuestionWizard";
import { ContextIndicator } from "./ContextIndicator";
import { CompletionSummary } from "./CompletionSummary";
import { QuickTools } from "./QuickTools";
import { SheetNodeCard } from "./SheetNode";
import { RegimePayoff } from "./RegimePayoff";
import { Inspector } from "./Inspector";
import {
    areaTitle,
    flowOrder,
    nodeById,
    nodesByArea,
    type SheetNode,
} from "./sheet-graph";

function SheetBody() {
    const { browse, answers, setAnswer, clearAnswers, selectedId, selectNode } =
        useTaxSheet();
    const router = useRouter();
    const [wizardOpen, setWizardOpen] = useState(!browse);
    const [query, setQuery] = useState("");

    const showWizard = wizardOpen && !browse;

    const matchesQuery = (node: SheetNode) => {
        if (query === "") return true;
        const q = query.toLowerCase();
        return (
            node.label.toLowerCase().includes(q) ||
            (node.section ?? "").toLowerCase().includes(q) ||
            node.plain.toLowerCase().includes(q) ||
            node.area.toLowerCase().includes(q)
        );
    };

    const visibleAreas = useMemo(
        () => flowOrder.filter((area) => nodesByArea(area).some(matchesQuery)),
        // eslint-disable-next-line react-hooks/exhaustive-deps
        [query, answers],
    );

    const selected = selectedId ? nodeById(selectedId) : null;

    const restart = () => {
        clearAnswers();
        clearAllTaxHelperStorage();
        setQuery("");
        router.replace("/?reset=1");
    };

    return (
        <main className="w-full flex-1 bg-gray-50 text-gray-900">
            <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
                <div className="flex flex-col-reverse gap-6 lg:flex-row">
                    <aside className="w-full shrink-0 space-y-4 lg:w-64">
                        {!browse && !showWizard && (
                            <ContextIndicator
                                onEdit={() => setWizardOpen(true)}
                            />
                        )}
                    </aside>

                    <section className="min-w-0 flex-1">
                        {showWizard ? (
                            <QuestionWizard
                                answers={answers}
                                setAnswer={setAnswer}
                                onComplete={() => setWizardOpen(false)}
                            />
                        ) : browse ? (
                            <p className="rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-500">
                                You are browsing the full sheet. All topics are
                                shown; tap a card for its detail and the linked
                                government source.
                            </p>
                        ) : (
                            <CompletionSummary
                                onEdit={() => setWizardOpen(true)}
                                onReset={restart}
                            />
                        )}

                        <div className="mt-8 space-y-8">
                            <div className="relative">
                                <input
                                    type="search"
                                    value={query}
                                    onChange={(e) => setQuery(e.target.value)}
                                    placeholder="Filter the sheet - try “rent”, “80C”, “Form 16”…"
                                    aria-label="Filter the sheet"
                                    className="w-full rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm shadow-sm placeholder:text-gray-400 focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-100"
                                />
                                {query !== "" && (
                                    <button
                                        type="button"
                                        onClick={() => setQuery("")}
                                        aria-label="Clear filter"
                                        className="absolute right-2 top-1/2 -translate-y-1/2 rounded-lg px-2 py-1 text-xs font-semibold text-gray-400 hover:bg-gray-100 hover:text-gray-700"
                                    >
                                        Clear
                                    </button>
                                )}
                            </div>
                            {!browse && (
                                <ol className="rounded-2xl border border-blue-100 bg-white p-4 shadow-sm sm:p-5">
                                    <li className="text-xs font-semibold uppercase tracking-widest text-blue-700">
                                        Your story so far
                                    </li>
                                    {[
                                        {
                                            n: "1",
                                            t: "Money came in - where from?",
                                            a: "Your money",
                                        },
                                        {
                                            n: "2",
                                            t: "Some of it can shrink your tax",
                                            a: "Reduce your tax",
                                        },
                                        {
                                            n: "3",
                                            t: "Papers that prove it",
                                            a: "Your papers",
                                        },
                                        {
                                            n: "4",
                                            t: "The tax itself, in one number",
                                            a: "Your tax",
                                        },
                                        {
                                            n: "5",
                                            t: "Do the numbers agree? Then file calmly.",
                                            a: "Check",
                                        },
                                    ].map((s) => (
                                        <li
                                            key={s.n}
                                            className="mt-2 flex items-baseline gap-3 text-sm"
                                        >
                                            <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-blue-600 text-[11px] font-bold text-white">
                                                {s.n}
                                            </span>
                                            <span className="font-semibold text-gray-800">
                                                {s.t}
                                            </span>
                                            <span className="text-gray-400">
                                                · {s.a}
                                            </span>
                                        </li>
                                    ))}
                                </ol>
                            )}
                            {!browse && !showWizard && <RegimePayoff />}
                            {visibleAreas.map((area) => {
                                const nodes =
                                    nodesByArea(area).filter(matchesQuery);
                                if (!nodes.length) return null;
                                return (
                                    <section
                                        key={area}
                                        id={areaTitle[area]
                                            .toLowerCase()
                                            .replace(/\s+/g, "-")}
                                        aria-labelledby={`area-${area}`}
                                        className="scroll-mt-24"
                                    >
                                        <div className="flex items-baseline gap-2 border-b border-gray-200 pb-1.5">
                                            <h2
                                                id={`area-${area}`}
                                                className="text-sm font-bold uppercase tracking-wide text-gray-600"
                                            >
                                                {areaTitle[area]}
                                            </h2>
                                            <span className="text-[11px] text-gray-400">
                                                {nodes.length}
                                            </span>
                                        </div>
                                        <div className="mt-3 grid gap-2.5 sm:grid-cols-2 xl:grid-cols-3">
                                            {nodes.map((node) => (
                                                <SheetNodeCard
                                                    key={node.id}
                                                    node={node}
                                                />
                                            ))}
                                        </div>
                                        {area === "income" && (
                                            <p className="mt-3 text-sm text-gray-500">
                                                Money in? Now the key question -{" "}
                                                <Link
                                                    href="/regime"
                                                    className="font-semibold text-blue-700 hover:underline"
                                                >
                                                    old or new regime →
                                                </Link>
                                            </p>
                                        )}
                                        {area === "deductions" && (
                                            <p className="mt-3 text-sm text-gray-500">
                                                Savings picked? Check{" "}
                                                <Link
                                                    href="/documents"
                                                    className="font-semibold text-blue-700 hover:underline"
                                                >
                                                    which papers prove them →
                                                </Link>
                                            </p>
                                        )}
                                        {area === "documents" && (
                                            <p className="mt-3 text-sm text-gray-500">
                                                Papers gathered?{" "}
                                                <Link
                                                    href="/reconcile"
                                                    className="font-semibold text-blue-700 hover:underline"
                                                >
                                                    Make the numbers agree →
                                                </Link>
                                            </p>
                                        )}
                                        {area === "reconcile" && (
                                            <p className="mt-3 text-sm text-gray-500">
                                                Numbers match?{" "}
                                                <Link
                                                    href="/prepare"
                                                    className="font-semibold text-blue-700 hover:underline"
                                                >
                                                    See if you’re ready to file
                                                    →
                                                </Link>
                                            </p>
                                        )}
                                    </section>
                                );
                            })}
                            {query !== "" && visibleAreas.length === 0 && (
                                <p className="rounded-xl border border-dashed border-gray-300 bg-white p-6 text-center text-sm text-gray-500">
                                    No results for &ldquo;{query}&rdquo;. Try
                                    another word.
                                </p>
                            )}
                            <details className="rounded-2xl border border-gray-200 bg-white p-4">
                                <summary className="cursor-pointer text-sm font-bold text-gray-700">
                                    Tools, when you need them
                                </summary>
                                <div className="mt-3">
                                    <QuickTools />
                                </div>
                            </details>
                        </div>
                    </section>
                </div>
            </div>

            {selected && (
                <Inspector
                    node={selected}
                    onClose={() => selectNode(null)}
                    onOpen={(id) => selectNode(id)}
                />
            )}
        </main>
    );
}

export function TaxSheet() {
    const router = useRouter();
    const searchParams = useSearchParams();
    // Gate URL-driven branching on mount: SSR prerenders the gate, and the
    // first client render must match it to avoid a hydration mismatch.
    const [mounted, setMounted] = useState(false);
    useEffect(() => {
        // eslint-disable-next-line react-hooks/set-state-in-effect -- mount gate so URL-driven branch matches SSR
        setMounted(true);
    }, []);
    const begin = mounted && searchParams.get("begin") === "1";
    const browse = mounted && searchParams.get("browse") === "1";
    const reset = searchParams.get("reset") === "1";

    useEffect(() => {
        if (reset) clearAllTaxHelperStorage();
    }, [reset]);

    if (begin) {
        return (
            <TaxSheetProvider browse={browse}>
                <SheetBody />
            </TaxSheetProvider>
        );
    }

    return (
        <LandingGate
            onBegin={(anchor?: string) => {
                clearAllTaxHelperStorage();
                router.replace(`/?begin=1${anchor ? `#${anchor}` : ""}`);
                if (anchor) {
                    requestAnimationFrame(() => {
                        document
                            .getElementById(anchor)
                            ?.scrollIntoView({
                                behavior: "smooth",
                                block: "start",
                            });
                    });
                }
            }}
            onBrowse={() => {
                clearAllTaxHelperStorage();
                router.replace("/?begin=1&browse=1");
            }}
        />
    );
}

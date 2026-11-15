"use client";

import {
    flowOrder,
    areaTitle,
    sheetQuestions,
    nodesByArea,
} from "./sheet-graph";
import { useTaxSheet } from "./TaxSheetContext";
import StickyNote from "../ui/StickyNote";

function labelFor(questionId: string, id: string): string | undefined {
    const q = sheetQuestions.find((x) => x.id === questionId);
    if (!q) return undefined;
    return q.options.find((o) => o.id === id)?.label;
}

export function CompletionSummary({
    onEdit,
    onReset,
}: {
    onEdit: () => void;
    onReset: () => void;
}) {
    const { answers, isRelevant } = useTaxSheet();

    const answered: { question: string; values: string[] }[] = sheetQuestions
        .map((q) => {
            const raw = answers[q.id];
            const ids: string[] = Array.isArray(raw)
                ? raw
                : typeof raw === "string" && raw
                  ? [raw]
                  : [];
            return {
                question: q.question,
                values: ids
                    .map((id) => labelFor(q.id, id) ?? id)
                    .filter(Boolean),
            };
        })
        .filter((a) => a.values.length > 0);

    const revealedAreas = flowOrder.filter((area) =>
        nodesByArea(area).some((n) => isRelevant(n)),
    );

    return (
        <div className="rounded-2xl border border-emerald-200 bg-emerald-50/60 p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                    <h2 className="text-lg font-bold text-emerald-900">
                        Your tax sheet is ready
                    </h2>
                    <p className="mt-1 text-sm text-emerald-800">
                        Here is what we figured out. Everything below is built
                        from your answers. Tap any card to see its source.
                    </p>
                    <StickyNote
                        title="A map, not the filing"
                        tone="emerald"
                        className="mt-3"
                    >
                        Ready sheet ≠ ready return. If AIS or 26AS shows income
                        your sheet doesn&apos;t know about, close that gap first
                        - then walk the chapters below in order.
                    </StickyNote>
                </div>
                <div className="flex gap-2">
                    <button
                        type="button"
                        onClick={onEdit}
                        className="rounded-full border border-emerald-300 bg-white px-4 py-2 text-sm font-semibold text-emerald-800 hover:bg-emerald-100"
                    >
                        Change answers
                    </button>
                    <button
                        type="button"
                        onClick={onReset}
                        className="rounded-full border border-emerald-300 bg-white px-4 py-2 text-sm font-semibold text-emerald-800 hover:bg-emerald-100"
                    >
                        Start over
                    </button>
                </div>
            </div>

            <div className="mt-4 flex flex-wrap gap-1.5">
                {answered.map((a) => (
                    <span
                        key={a.question}
                        className="inline-flex items-center gap-1.5 rounded-full bg-white px-2.5 py-1 text-xs font-medium text-emerald-900 ring-1 ring-emerald-200"
                    >
                        <span className="text-emerald-600">✓</span>
                        {a.values.join(", ")}
                    </span>
                ))}
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-1.5 border-t border-emerald-200/70 pt-3">
                <span className="text-xs font-semibold uppercase tracking-wide text-emerald-700">
                    Added to your sheet
                </span>
                {revealedAreas.map((area) => (
                    <span
                        key={area}
                        className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-1 text-xs font-medium text-emerald-800"
                    >
                        {areaTitle[area]}
                    </span>
                ))}
            </div>
        </div>
    );
}

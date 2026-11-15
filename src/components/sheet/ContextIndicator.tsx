'use client';

import { sheetQuestions } from './sheet-graph';
import { useTaxSheet } from './TaxSheetContext';

export function ContextIndicator({ onEdit }: { onEdit: () => void }) {
  const { answers } = useTaxSheet();

  const chips: string[] = [];
  for (const q of sheetQuestions) {
    const raw = answers[q.id];
    if (raw === undefined) continue;
    const selected: string[] = Array.isArray(raw)
      ? raw
      : typeof raw === 'string' && raw.length > 0
        ? [raw]
        : [];
    for (const id of selected) {
      const option = q.options.find((o) => o.id === id);
      if (option) chips.push(option.label);
    }
  }

  return (
    <div className="flex items-start justify-between gap-3 rounded-2xl border border-gray-200 bg-white p-4 shadow-sm">
      <div className="min-w-0">
        <div className="text-[11px] font-semibold uppercase tracking-wide text-gray-400">
          Your tax sheet
        </div>
        {chips.length === 0 ? (
          <p className="mt-1 text-sm text-gray-500">
            Nothing answered yet.
          </p>
        ) : (
          <div className="mt-2 flex flex-wrap gap-1.5">
            {chips.map((chip) => (
              <span
                key={chip}
                className="inline-flex items-center gap-1 rounded-full bg-blue-50 px-2.5 py-1 text-xs font-medium text-blue-800 ring-1 ring-blue-100"
              >
                {chip}
              </span>
            ))}
          </div>
        )}
      </div>
      <button
        type="button"
        onClick={onEdit}
        className="shrink-0 rounded-full px-3.5 py-1.5 text-sm font-semibold text-blue-700 hover:bg-blue-50"
      >
        Edit
      </button>
    </div>
  );
}
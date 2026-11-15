'use client';

import type { SheetNode } from './sheet-graph';
import { useTaxSheet } from './TaxSheetContext';

const areaTint: Record<string, string> = {
  income: 'icon-chip-blue',
  deductions: 'icon-chip-violet',
  documents: 'icon-chip-amber',
  figures: 'icon-chip-blue',
  reconcile: 'icon-chip-amber',
};

export function SheetNodeCard({ node }: { node: SheetNode }) {
  const { isRelevant, selectNode, explored, answers } = useTaxSheet();
  const relevant = isRelevant(node);
  const seen = explored.has(node.id);
  const anyOf = node.context?.anyOf ?? [];
  const branch = anyOf[0];
  const answer = branch ? answers[branch.questionId] : undefined;

  const dimmed = !relevant;
  const hidden = !relevant && !seen;

  if (hidden) return null;

  return (
    <button
      type="button"
      onClick={() => selectNode(node.id)}
      className={`group w-full rounded-xl border bg-white p-3 text-left shadow-sm transition-all ${
        dimmed
          ? 'border-gray-100 opacity-45 hover:opacity-70'
          : 'border-gray-200 hover:-translate-y-px hover:border-blue-300 hover:shadow-md'
      }`}
      aria-pressed={!dimmed && seen}
    >
      <div className="flex items-center gap-2">
        <span className={`inline-flex h-6 w-6 items-center justify-center rounded-md ${areaTint[node.area] ?? 'bg-gray-100'}`}>
          <span className="text-[10px] font-bold text-gray-800">
            {node.area.slice(0, 1).toUpperCase()}
          </span>
        </span>
        <div className="min-w-0 flex-1">
          <div className="truncate text-sm font-semibold text-gray-900">
            {node.label}
          </div>
          {node.section && (
            <div className="font-mono text-[11px] text-gray-400">
              {node.section}
            </div>
          )}
        </div>
        {node.source && (
          <span
            className="h-1.5 w-1.5 shrink-0 rounded-full"
            style={{
              background:
                node.source.confidence === 'verified'
                  ? '#10b981'
                  : node.source.confidence === 'likely'
                    ? '#9ca3af'
                    : '#f59e0b',
            }}
            title={
              node.source.verifiedOn
                ? `Verified on ${node.source.verifiedOn}`
                : node.source.organization
            }
          />
        )}
      </div>
      {node.amount !== undefined && (
        <div className="mt-2 text-lg font-extrabold text-gray-900">
          {typeof node.amount === 'string'
            ? node.amount
            : new Intl.NumberFormat('en-IN').format(node.amount)}
        </div>
      )}
      {answer !== undefined && (
        <span className="mt-2 inline-block rounded-full bg-gray-100 px-2 py-0.5 text-[11px] font-medium text-gray-600">
          You: {Array.isArray(answer) ? answer.join(', ') : String(answer)}
        </span>
      )}
    </button>
  );
}
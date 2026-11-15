'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import SourceReference from '../ui/SourceReference';
import type { SheetNode } from './sheet-graph';
import { nodeById, areaTitle } from './sheet-graph';

export function Inspector({
  node,
  onClose,
  onOpen,
}: {
  node: SheetNode;
  onClose: () => void;
  onOpen: (id: string) => void;
}) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-[60] flex justify-end" role="dialog" aria-modal="true" aria-label={node.label}>
      <button
        type="button"
        aria-label="Close inspector"
        onClick={onClose}
        className="absolute inset-0 bg-gray-900/30 backdrop-blur-sm"
      />
      <aside className="relative z-10 flex h-full w-full max-w-md flex-col overflow-y-auto border-l border-gray-200 bg-white shadow-xl">
        <div className="flex items-start justify-between gap-3 border-b border-gray-200 px-5 py-4">
          <div>
            <div className="text-[11px] font-semibold uppercase tracking-wide text-gray-400">
              {areaTitle[node.area] ?? node.area}
              {node.section ? ` / ${node.section}` : ''}
            </div>
            <h2 className="mt-1 text-lg font-bold leading-snug text-gray-900">
              {node.label}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1 text-gray-400 hover:bg-gray-100 hover:text-gray-700"
            aria-label="Close"
          >
            <svg viewBox="0 0 20 20" className="h-5 w-5" fill="currentColor">
              <path d="M6.28 5.22a.75.75 0 0 0-1.06 1.06L8.94 10l-3.72 3.72a.75.75 0 1 0 1.06 1.06L10 11.06l3.72 3.72a.75.75 0 1 0 1.06-1.06L11.06 10l3.72-3.72a.75.75 0 0 0-1.06-1.06L10 8.94 6.28 5.22Z" />
            </svg>
          </button>
        </div>

        <div className="flex-1 space-y-6 px-5 py-5">
          <p className="text-sm leading-relaxed text-gray-700">
            {node.plain || 'No summary yet.'}
          </p>

          {typeof node.amount === 'number' && (
            <div className="rounded-xl border border-gray-200 bg-gray-50 px-4 py-3">
              <div className="text-xs font-semibold text-gray-400">Limit / amount</div>
              <div className="mt-0.5 text-2xl font-extrabold text-gray-900">
                {typeof Intl !== 'undefined'
                  ? new Intl.NumberFormat('en-IN').format(node.amount)
                  : String(node.amount)}
              </div>
            </div>
          )}
          {typeof node.amount === 'string' && (
            <div className="rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm font-semibold text-gray-800">
              {node.amount}
            </div>
          )}

          {node.links.length > 0 && (
            <div>
              <div className="text-xs font-semibold uppercase tracking-wide text-gray-400">
                Related
              </div>
              <div className="mt-2 space-y-1">
                {node.links.map((id) => {
                  const target = nodeById(id);
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => onOpen(id)}
                      className="block w-full rounded-lg px-2 py-1.5 text-left text-sm text-blue-700 hover:bg-blue-50"
                    >
                      {target ? target.label : id}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {node.journeyHref && (
            <Link
              href={node.journeyHref}
              className="inline-flex items-center gap-1 text-sm font-semibold text-blue-700 hover:underline"
            >
              Learn more
              <svg viewBox="0 0 20 20" className="h-4 w-4" fill="currentColor">
                <path
                  fillRule="evenodd"
                  d="M3 10a.75.75 0 0 1 .75-.75h10.19l-2.72-2.72a.75.75 0 1 1 1.06-1.06l4 4a.75.75 0 0 1 0 1.06l-4 4a.75.75 0 1 1-1.06-1.06l2.72-2.72H3.75A.75.75 0 0 1 3 10Z"
                  clipRule="evenodd"
                />
              </svg>
            </Link>
          )}

          {node.source && node.source.url && node.source.organization && (
            <SourceReference
              organization={node.source.organization}
              url={node.source.url}
              verifiedOn={node.source.verifiedOn}
              title={node.source.title ?? undefined}
            />
          )}
        </div>
      </aside>
    </div>
  );
}
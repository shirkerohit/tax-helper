"use client";

import { useState } from "react";
import { Button, Progress } from "@/components/ui";
import { DocumentField, DocumentCompare, DocumentRead } from "@/data/tax-years/2026-27/types";

interface DocumentReadGuideProps {
  document: {
    title: string;
    reads?: DocumentRead[];
    fields: DocumentField[];
    compareAgainst: DocumentCompare[];
  };
}

export default function DocumentReadGuide({ document }: DocumentReadGuideProps) {
  const [sectionIndex, setSectionIndex] = useState(0);

  if (!document.reads || document.reads.length === 0) {
    return null;
  }

  const reads = document.reads;
  const isFinished = sectionIndex >= reads.length;
  const current = isFinished ? null : reads[sectionIndex];

  const next = () => {
    if (sectionIndex < reads.length) {
      setSectionIndex(sectionIndex + 1);
    }
  };

  const restart = () => {
    setSectionIndex(0);
  };

  const firstFieldWithCompare = document.fields.find(
    (field) => field.compareAgainst && field.compareAgainst.length > 0
  );

  const checks = [
    ...document.compareAgainst.map(
      (compare) => `Make sure your ${compare.target} matches ${compare.with}`
    ),
    ...(firstFieldWithCompare
      ? [
          `Check ${firstFieldWithCompare.label} against ${(
            firstFieldWithCompare.compareAgainst ?? []
          ).join(" and ")}`,
        ]
      : document.compareAgainst.length > 1
        ? [`Confirm your ${document.compareAgainst[1].target} lines up with ${document.compareAgainst[1].with}`]
        : []),
  ].slice(0, 4);

  if (isFinished) {
    return (
      <div className="rounded-xl border border-blue-100 bg-blue-50/50 p-4">
        <p className="text-sm font-medium text-gray-900">
          You have read your {document.title}
        </p>
        <div className="mt-3">
          <p className="text-xs font-medium uppercase tracking-wide text-gray-500">
            Check these things
          </p>
          <ul className="mt-2 space-y-2">
            {checks.map((check) => (
              <li
                key={check}
                className="flex items-start gap-2 text-sm text-gray-700"
              >
                <svg
                  className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
                {check}
              </li>
            ))}
          </ul>
        </div>
        <Button variant="ghost" size="sm" onClick={restart}>
          Read again
        </Button>
      </div>
    );
  }

  if (!current) {
    return null;
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-3">
        <p className="text-sm font-medium text-gray-900">
          Let&apos;s read your {document.title}
        </p>
        <span className="shrink-0 text-xs text-gray-500">
          Section {sectionIndex + 1} of {reads.length}
        </span>
      </div>

      <Progress value={sectionIndex + 1} max={reads.length} />

      <div className="rounded-xl border border-gray-100 bg-gray-50/50 p-4">
        <h5 className="text-sm font-semibold text-gray-900">
          {current.heading}
        </h5>
        <p className="mt-1.5 text-sm leading-relaxed text-gray-700">
          {current.body}
        </p>
        <div className="mt-3 rounded-lg border border-blue-100 bg-blue-50 p-3">
          <p className="text-sm text-blue-900">{current.highlight}</p>
        </div>
      </div>

      <Button onClick={next}>
        {sectionIndex === reads.length - 1 ? "Finish" : "Next section"}
      </Button>
    </div>
  );
}

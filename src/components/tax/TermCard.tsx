"use client";

import { useState } from "react";
import { Card, Badge, SourceReference } from "@/components/ui";

interface TermCardProps {
  term: {
    id: string;
    title: string;
    simpleExplanation: string;
    whyItMatters: string;
    appliesTo: string[];
    whereWillYouSeeIt: string;
    whatShouldYouDo: string;
    category: string;
    applicableTaxPeriod: string;
    limits?: {
      maxAmount?: number;
      conditions?: string[];
    };
    comparisonId?: string;
    source: {
      organization: string;
      url: string;
      verifiedOn: string;
    };
  };
  comparison?: { id: string; title: string };
  isExpanded?: boolean;
  onToggle?: () => void;
}

const categoryBadgeVariant: Record<
  string,
  "success" | "info" | "warning" | "default"
> = {
  fundamentals: "info",
  relief: "success",
  collection: "warning",
  documents: "warning",
  income: "info",
  administration: "default",
};

const categoryLabel: Record<string, string> = {
  fundamentals: "Fundamentals",
  relief: "Deductions & Relief",
  collection: "Tax Collection",
  documents: "Documents",
  income: "Income",
  administration: "Filing & Administration",
};

export default function TermCard({
  term,
  comparison,
  isExpanded,
  onToggle,
}: TermCardProps) {
  const [internalExpanded, setInternalExpanded] = useState(false);
  const expanded = isExpanded ?? internalExpanded;
  const toggle = onToggle ?? (() => setInternalExpanded(!internalExpanded));

  const badgeVariant = categoryBadgeVariant[term.category] ?? "default";

  return (
    <Card
      variant={expanded ? "highlighted" : "default"}
      padding="sm"
      className="transition-all"
    >
      <button
        type="button"
        onClick={toggle}
        aria-expanded={expanded}
        aria-controls={`term-content-${term.id}`}
        className="flex w-full items-start gap-4 p-1 text-left focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-inset sm:p-2"
      >
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="text-base font-semibold text-gray-900">
              {term.title}
            </h3>
            <Badge variant={badgeVariant}>
              {categoryLabel[term.category] ?? term.category}
            </Badge>
          </div>
          <p className="mt-1.5 line-clamp-2 text-sm text-gray-600">
            {term.simpleExplanation}
          </p>
        </div>
        <svg
          className={`mt-1 h-5 w-5 shrink-0 text-gray-400 transition-transform ${
            expanded ? "rotate-180" : ""
          }`}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M19 9l-7 7-7-7"
          />
        </svg>
      </button>

      {expanded && (
        <div
          id={`term-content-${term.id}`}
          role="region"
          aria-label={`Details for ${term.title}`}
          className="space-y-4 border-t border-gray-100 px-1 pb-1 pt-4 sm:px-2 sm:pt-4"
        >
          <div>
            <h4 className="text-sm font-medium text-gray-900">
              In simple words
            </h4>
            <p className="mt-1 text-sm leading-relaxed text-gray-700">
              {term.simpleExplanation}
            </p>
          </div>

          <div>
            <h4 className="text-sm font-medium text-gray-900">
              Why it matters to you
            </h4>
            <p className="mt-1 text-sm leading-relaxed text-gray-700">
              {term.whyItMatters}
            </p>
          </div>

          <div>
            <h4 className="text-sm font-medium text-gray-900">
              Does it apply to me?
            </h4>
            <ul className="mt-1 space-y-1">
              {term.appliesTo.map((person) => (
                <li
                  key={person}
                  className="flex items-center gap-2 text-sm text-gray-700"
                >
                  <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-gray-400" />
                  {person}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-medium text-gray-900">
              Where will I see it?
            </h4>
            <p className="mt-1 text-sm leading-relaxed text-gray-700">
              {term.whereWillYouSeeIt}
            </p>
          </div>

          <div>
            <h4 className="text-sm font-medium text-gray-900">
              What should I do?
            </h4>
            <p className="mt-1 text-sm leading-relaxed text-gray-700">
              {term.whatShouldYouDo}
            </p>
          </div>

          <div>
            <h4 className="text-sm font-medium text-gray-900">
              Applicable tax period
            </h4>
            <p className="mt-1 text-sm leading-relaxed text-gray-700">
              {term.applicableTaxPeriod}
            </p>
          </div>

          {term.limits && (
            <div>
              <h4 className="text-sm font-medium text-gray-900">
                Limits &amp; Conditions
              </h4>
              {term.limits.maxAmount !== undefined && (
                <p className="mt-1 text-sm text-gray-700">
                  Maximum amount: ₹
                  {term.limits.maxAmount.toLocaleString("en-IN")}
                </p>
              )}
              {term.limits.conditions && (
                <ul className="mt-1 space-y-1">
                  {term.limits.conditions.map((condition) => (
                    <li
                      key={condition}
                      className="flex items-start gap-2 text-sm text-gray-700"
                    >
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gray-400" />
                      {condition}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}

          {comparison && (
            <a
              href={`#${comparison.id}`}
              className="inline-flex items-center gap-1.5 rounded-lg border border-blue-200 bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700 transition-colors hover:bg-blue-100"
            >
              Compare: {comparison.title}
            </a>
          )}

          <SourceReference
            organization={term.source.organization}
            url={term.source.url}
            verifiedOn={term.source.verifiedOn}
          />
        </div>
      )}
    </Card>
  );
}
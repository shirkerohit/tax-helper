"use client";

import Accordion from "@/components/ui/Accordion";
import SourceReference from "@/components/ui/SourceReference";
import {
  differencePatternById,
  defaultDifferencePattern,
} from "@/data/tax-years/2026-27/reconcile";

interface WhyDifferentProps {
  patternId?: string;
  size?: "md" | "lg";
}

export default function WhyDifferent({ patternId, size = "md" }: WhyDifferentProps) {
  const dPattern = patternId
    ? differencePatternById(patternId) ?? defaultDifferencePattern
    : defaultDifferencePattern;

  const title =
    size === "lg"
      ? `Why is this different? ${dPattern.title}`
      : dPattern.title;

  return (
    <Accordion title={title} defaultOpen={!dPattern.needsVerification}>
      <div className="space-y-4">
        {dPattern.symptoms.length > 0 && (
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">
              Symptoms
            </p>
            <ul className="mt-1.5 space-y-1">
              {dPattern.symptoms.map((s, i) => (
                <li
                  key={i}
                  className="flex items-start gap-2 text-sm leading-relaxed text-gray-600"
                >
                  <span className="mt-2 h-1 w-1 flex-shrink-0 rounded-full bg-gray-400" />
                  {s}
                </li>
              ))}
            </ul>
          </div>
        )}

        {dPattern.likelyExplanations.length > 0 && (
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">
              Likely explanations
            </p>
            <ul className="mt-1.5 space-y-1.5">
              {dPattern.likelyExplanations.map((e, i) => (
                <li
                  key={i}
                  className="flex items-start gap-2 text-sm leading-relaxed text-gray-600"
                >
                  <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-blue-500" />
                  {e}
                </li>
              ))}
            </ul>
          </div>
        )}

        {dPattern.nextAction && (
          <div className="rounded-xl border-l-4 border-blue-600 bg-blue-50 p-4">
            <p className="text-xs font-semibold uppercase tracking-wide text-blue-700">
              What to do next
            </p>
            <p className="mt-1.5 text-sm leading-relaxed text-blue-900">
              {dPattern.nextAction}
            </p>
          </div>
        )}

        {(dPattern.needsVerification || patternId === undefined) && (
          <div className="rounded-xl border border-amber-200 bg-amber-50 p-4">
            <p className="text-sm font-semibold text-amber-900">
              Verification required
            </p>
            <p className="mt-1.5 text-sm leading-relaxed text-amber-800">
              We need more information to determine why these values differ.
              Keep both documents and verify before filing.
            </p>
          </div>
        )}

        {dPattern.source && (
          <SourceReference
            organization={dPattern.source.organization}
            url={dPattern.source.url}
            title={dPattern.source.title}
            verifiedOn={dPattern.source.verifiedOn}
          />
        )}
      </div>
    </Accordion>
  );
}

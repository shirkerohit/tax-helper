import { Badge } from "@/components/ui";
import { DocumentCompare } from "@/data/tax-years/2026-27/types";

interface CompareTargetsProps {
  compareAgainst: DocumentCompare[];
}

export default function CompareTargets({ compareAgainst }: CompareTargetsProps) {
  return (
    <ul className="space-y-3">
      {compareAgainst.map((compare) => (
        <li
          key={`${compare.with}-${compare.target}`}
          className="rounded-lg border border-gray-100 bg-gray-50/50 p-3"
        >
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-medium text-gray-500">
              Compare with
            </span>
            <Badge variant="info" className="capitalize">
              {compare.with}
            </Badge>
            <span className="text-sm font-medium text-gray-900">
              on {compare.target}
            </span>
          </div>
          <p className="mt-2 text-sm text-gray-700">{compare.howToCompare}</p>
          <p className="mt-1 text-xs text-gray-500">Why it matters: {compare.whyItMatters}</p>
        </li>
      ))}
    </ul>
  );
}

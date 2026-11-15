"use client";

export interface ContextChip {
  label: string;
  value: string;
  tint?: "blue" | "emerald" | "amber" | "gray";
}

interface JourneyContextBannerProps {
  chips: ContextChip[];
}

const tintClasses: Record<string, string> = {
  blue: "bg-blue-50 text-blue-700 border-blue-100",
  emerald: "bg-emerald-50 text-emerald-700 border-emerald-100",
  amber: "bg-amber-50 text-amber-700 border-amber-100",
  gray: "bg-gray-100 text-gray-600 border-gray-200",
};

export default function JourneyContextBanner({ chips }: JourneyContextBannerProps) {
  if (!chips.length) return null;

  return (
    <div className="flex flex-wrap gap-2">
      {chips.map((chip) => (
        <span
          key={chip.label}
          className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium ${
            tintClasses[chip.tint ?? "gray"]
          }`}
        >
          <span className="opacity-60">{chip.label}: </span>
          <span className="ml-1 font-semibold">{chip.value}</span>
        </span>
      ))}
    </div>
  );
}

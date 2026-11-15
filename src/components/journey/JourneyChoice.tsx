"use client";

import { CheckIcon } from "./icons";

interface JourneyChoiceProps {
  question: string;
  description?: string;
  choices: Array<{
    id: string;
    label: string;
    description?: string;
    icon?: React.ReactNode;
  }>;
  selected?: string | string[];
  multiple?: boolean;
  onSelect: (id: string | string[]) => void;
}

export default function JourneyChoice({
  question,
  description,
  choices,
  selected,
  multiple = false,
  onSelect,
}: JourneyChoiceProps) {
  const isSelected = (id: string) => {
    if (multiple && Array.isArray(selected)) {
      return selected.includes(id);
    }
    return selected === id;
  };

  const handleClick = (id: string) => {
    if (multiple && Array.isArray(selected)) {
      if (selected.includes(id)) {
        onSelect(selected.filter((s) => s !== id));
      } else {
        onSelect([...selected, id]);
      }
    } else {
      onSelect(id);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-xl font-semibold tracking-tight text-gray-900 sm:text-2xl">
          {question}
        </h3>
        {description && (
          <p className="mt-2 leading-relaxed text-gray-500">{description}</p>
        )}
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        {choices.map((choice) => (
          <button
            key={choice.id}
            type="button"
            onClick={() => handleClick(choice.id)}
            aria-pressed={isSelected(choice.id)}
            className={`flex items-center gap-3 rounded-xl border p-4 text-left transition-all duration-200 ${
              isSelected(choice.id)
                ? "border-blue-600 bg-blue-50/60 shadow-sm shadow-blue-100"
                : "border-gray-200 bg-white hover:border-gray-300 hover:shadow-sm hover:shadow-gray-100"
            }`}
          >
            {choice.icon && (
              <div
                className={`flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full ${
                  isSelected(choice.id)
                    ? "bg-blue-100 text-blue-600"
                    : "bg-gray-50 text-gray-400"
                }`}
              >
                {choice.icon}
              </div>
            )}
            <div className="min-w-0 flex-1">
              <div
                className={`font-medium ${
                  isSelected(choice.id) ? "text-blue-900" : "text-gray-900"
                }`}
              >
                {choice.label}
              </div>
              {choice.description && (
                <div className="mt-0.5 text-sm leading-relaxed text-gray-500">
                  {choice.description}
                </div>
              )}
            </div>

            <div className="flex-shrink-0">
              <div
                className={`flex h-5 w-5 items-center justify-center rounded-full border-2 transition-all ${
                  isSelected(choice.id)
                    ? "border-blue-600 bg-blue-600"
                    : "border-gray-300"
                } ${multiple ? "rounded-md" : ""}`}
              >
                {isSelected(choice.id) && (
                  <CheckIcon className="h-3 w-3 text-white" />
                )}
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}

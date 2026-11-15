"use client";

import { CheckIcon } from "./icons";

interface JourneyStepperProps {
  steps: Array<{ id: string; label: string }>;
  currentIndex: number;
  goTo: (index: number) => void;
  variant?: "horizontal" | "vertical";
}

export default function JourneyStepper({
  steps,
  currentIndex,
  goTo,
  variant = "horizontal",
}: JourneyStepperProps) {
  if (variant === "vertical") {
    return (
      <>
        <p className="text-xs font-medium text-gray-400 md:hidden">
          Step {currentIndex + 1} of {steps.length}: {steps[currentIndex].label}
        </p>
        <nav aria-label="Journey progress" className="hidden md:block">
          <ol>
            {steps.map((step, i) => {
              const isCompleted = i < currentIndex;
              const isCurrent = i === currentIndex;
              const isClickable = i <= currentIndex;

              return (
                <li key={step.id} className="relative pb-4 last:pb-0">
                  {i < steps.length - 1 && (
                    <span
                      aria-hidden="true"
                      className={`absolute left-[15px] top-9 h-[calc(100%-3.5rem)] w-0.5 ${
                        isCompleted || isCurrent ? "bg-blue-600" : "bg-gray-200"
                      }`}
                    />
                  )}
                  <button
                    type="button"
                    disabled={!isClickable}
                    aria-label={`${step.label}${isCurrent ? " (current step)" : isCompleted ? " (completed)" : ""}`}
                    aria-current={isCurrent ? "step" : undefined}
                    onClick={() => isClickable && goTo(i)}
                    className="group flex w-full items-start gap-3 rounded-lg p-1 text-left"
                  >
                    <span
                      className={`relative z-10 flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full text-xs font-semibold transition-all duration-200 ${
                        isCompleted
                          ? "bg-blue-600 text-white"
                          : isCurrent
                            ? "bg-white ring-2 ring-blue-600 text-blue-600"
                            : "bg-gray-100 text-gray-400"
                      } ${isClickable ? "cursor-pointer group-hover:scale-110" : "cursor-default"}`}
                    >
                      {isCompleted ? <CheckIcon className="h-4 w-4" /> : i + 1}
                    </span>
                    <span
                      className={`min-w-0 flex-1 pt-1.5 text-sm font-medium ${
                        isCurrent
                          ? "text-blue-600"
                          : isCompleted
                            ? "text-gray-700"
                            : "text-gray-400"
                      }`}
                    >
                      {step.label}
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>
        </nav>
      </>
    );
  }

  return (
    <nav aria-label="Journey progress" className="w-full">
      <div className="flex items-center justify-between">
        {steps.map((step, i) => {
          const isCompleted = i < currentIndex;
          const isCurrent = i === currentIndex;
          const isClickable = i <= currentIndex;

          return (
            <button
              key={step.id}
              type="button"
              disabled={!isClickable}
              aria-label={`${step.label}${isCurrent ? " (current step)" : isCompleted ? " (completed)" : ""}`}
              aria-current={isCurrent ? "step" : undefined}
              onClick={() => isClickable && goTo(i)}
              className="group flex flex-1 flex-col items-center gap-2"
            >
              <div className="flex w-full items-center">
                {i > 0 && (
                  <div
                    className={`h-0.5 flex-1 transition-colors duration-300 ${
                      isCompleted || isCurrent ? "bg-blue-600" : "bg-gray-200"
                    }`}
                  />
                )}
                <div
                  className={`relative flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full text-xs font-semibold transition-all duration-200 ${
                    isCompleted
                      ? "bg-blue-600 text-white"
                      : isCurrent
                        ? "bg-white ring-2 ring-blue-600 text-blue-600"
                        : "bg-gray-100 text-gray-400"
                  } ${isClickable ? "cursor-pointer group-hover:scale-110" : "cursor-default"}`}
                >
                  {isCompleted ? <CheckIcon className="h-4 w-4" /> : i + 1}
                </div>
                {i < steps.length - 1 && (
                  <div
                    className={`h-0.5 flex-1 transition-colors duration-300 ${
                      isCompleted ? "bg-blue-600" : "bg-gray-200"
                    }`}
                  />
                )}
              </div>
              <span
                className={`hidden text-xs font-medium sm:block ${
                  isCurrent ? "text-blue-600" : isCompleted ? "text-gray-600" : "text-gray-400"
                } ${isClickable ? "cursor-pointer" : ""}`}
              >
                {step.label}
              </span>
            </button>
          );
        })}
      </div>
      <p className="mt-3 text-center text-xs text-gray-400 sm:hidden">
        Step {currentIndex + 1} of {steps.length}
      </p>
    </nav>
  );
}
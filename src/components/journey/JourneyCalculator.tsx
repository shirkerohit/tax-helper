"use client";

import { useEffect, useState } from "react";

interface JourneyCalculatorProps {
  title: string;
  description?: string;
  inputs: Array<{
    id: string;
    label: string;
    type: "number" | "select";
    placeholder?: string;
    options?: Array<{ value: string; label: string }>;
  }>;
  onCalculate: (values: Record<string, number | string>) => {
    label: string;
    value: string;
    highlight?: boolean;
  }[];
}

export default function JourneyCalculator({
  title,
  description,
  inputs,
  onCalculate,
}: JourneyCalculatorProps) {
  const [values, setValues] = useState<Record<string, number | string>>({});
  const [results, setResults] = useState<
    { label: string; value: string; highlight?: boolean }[] | null
  >(null);

  const handleChange = (
    id: string,
    value: string,
    type: "number" | "select"
  ) => {
    setValues((prev) => ({
      ...prev,
      [id]: type === "number" ? (value === "" ? "" : Number(value)) : value,
    }));
  };

  // Auto-calculate when values change (debounced)
  useEffect(() => {
    const hasValues = inputs.some((input) => {
      const val = values[input.id];
      return val !== undefined && val !== "";
    });
    if (hasValues) {
      const timer = setTimeout(() => {
        const calculatedResults = onCalculate(values);
        setResults(calculatedResults);
      }, 300);
      return () => clearTimeout(timer);
    }
  }, [values, inputs, onCalculate]);

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-xl font-semibold tracking-tight text-gray-900 sm:text-2xl">
          {title}
        </h3>
        {description && (
          <p className="mt-2 leading-relaxed text-gray-500">{description}</p>
        )}
      </div>

      <div className="space-y-4">
        {inputs.map((input) => (
          <div key={input.id}>
            <label
              htmlFor={input.id}
              className="mb-1.5 block text-sm font-medium text-gray-700"
            >
              {input.label}
            </label>
            {input.type === "number" ? (
              <input
                type="number"
                id={input.id}
                placeholder={input.placeholder}
                value={values[input.id] ?? ""}
                onChange={(e) =>
                  handleChange(input.id, e.target.value, "number")
                }
                className="block w-full rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-gray-900 shadow-sm transition-colors placeholder:text-gray-400 hover:border-gray-300 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
              />
            ) : (
              <select
                id={input.id}
                value={values[input.id] ?? ""}
                onChange={(e) =>
                  handleChange(input.id, e.target.value, "select")
                }
                className="block w-full rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-gray-900 shadow-sm transition-colors hover:border-gray-300 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
              >
                <option value="">{input.placeholder ?? "Select..."}</option>
                {input.options?.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            )}
          </div>
        ))}
      </div>

      {results && results.length > 0 && (
        <div className="animate-fade-in overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
          <div className="border-b border-gray-100 bg-gray-50 px-5 py-3 sm:px-6">
            <h4 className="text-xs font-semibold uppercase tracking-wide text-gray-500">
              Results
            </h4>
          </div>
          <div className="divide-y divide-gray-100">
            {results.map((result, index) => (
              <div
                key={index}
                className={`flex items-center justify-between px-5 py-3.5 sm:px-6 ${
                  result.highlight ? "bg-emerald-50/60" : ""
                }`}
              >
                <span className="text-sm text-gray-600">{result.label}</span>
                <span
                  className={`font-semibold ${
                    result.highlight ? "text-emerald-700" : "text-gray-900"
                  }`}
                >
                  {result.value}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
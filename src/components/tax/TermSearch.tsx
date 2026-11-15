"use client";

import { useState, useCallback } from "react";

interface TermSearchTerm {
  id: string;
  title: string;
  simpleExplanation: string;
  category: string;
}

interface TermSearchProps {
  terms: TermSearchTerm[];
  onFilter: (filtered: Array<{ id: string; title: string }>) => void;
}

const categories = [
  { id: "all", label: "All" },
  { id: "fundamentals", label: "Fundamentals" },
  { id: "relief", label: "Deductions & Relief" },
  { id: "collection", label: "Tax Collection" },
  { id: "documents", label: "Documents" },
  { id: "income", label: "Income" },
  { id: "administration", label: "Filing & Admin" },
];

function matchTerm(
  term: TermSearchTerm,
  query: string,
  category: string,
): boolean {
  const matchesCategory = category === "all" || term.category === category;
  const lowerQuery = query.toLowerCase().trim();
  const matchesQuery =
    lowerQuery === "" ||
    term.title.toLowerCase().includes(lowerQuery) ||
    term.simpleExplanation.toLowerCase().includes(lowerQuery);
  return matchesCategory && matchesQuery;
}

export default function TermSearch({ terms, onFilter }: TermSearchProps) {
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");

  const notifyFilter = useCallback(
    (q: string, cat: string) => {
      const result = terms.filter((term) => matchTerm(term, q, cat));
      onFilter(result.map(({ id, title }) => ({ id, title })));
    },
    [terms, onFilter],
  );

  const handleQueryChange = (value: string) => {
    setQuery(value);
    notifyFilter(value, selectedCategory);
  };

  const handleCategoryChange = (category: string) => {
    setSelectedCategory(category);
    notifyFilter(query, category);
  };

  return (
    <div className="space-y-4">
      <div className="relative">
        <svg
          className="pointer-events-none absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z"
          />
        </svg>
        <input
          type="text"
          value={query}
          onChange={(e) => handleQueryChange(e.target.value)}
          placeholder="Search tax terms..."
          aria-label="Search tax terms"
          className="w-full rounded-xl border border-gray-200 bg-white py-3 pl-10 pr-4 text-sm text-gray-900 shadow-sm transition-colors placeholder:text-gray-400 focus:border-blue-300 focus:outline-none focus:ring-2 focus:ring-blue-100"
        />
      </div>

      <div className="flex flex-wrap gap-2">
        {categories.map((cat) => (
          <button
            key={cat.id}
            type="button"
            onClick={() => handleCategoryChange(cat.id)}
            className={`rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors ${
              selectedCategory === cat.id
                ? "bg-blue-600 text-white"
                : "border border-gray-200 bg-white text-gray-700 hover:bg-gray-50"
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>
    </div>
  );
}

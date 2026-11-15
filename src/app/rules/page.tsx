"use client";

import { useState, useCallback } from "react";
import PageContainer from "@/components/layout/PageContainer";
import TermSearch from "@/components/tax/TermSearch";
import TermCard from "@/components/tax/TermCard";
import StickyNote from "@/components/ui/StickyNote";
import { terminology } from "@/data/tax-years/2026-27/terminology";
import { termComparisons } from "@/data/tax-years/2026-27/comparisons";

const comparisonById = new Map(termComparisons.map((c) => [c.id, c]));

function ComparisonCard({
    comparison,
}: {
    comparison: (typeof termComparisons)[number];
}) {
    return (
        <div
            id={comparison.id}
            className="scroll-mt-6 rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:p-6"
        >
            <h3 className="text-lg font-semibold text-gray-900">
                {comparison.title}
            </h3>
            <div className="mt-4 overflow-x-auto">
                <table className="w-full min-w-[560px] border-collapse text-sm">
                    <thead>
                        <tr>
                            <th className="bg-gray-50 px-3 py-2 text-left text-xs font-semibold uppercase tracking-wide text-gray-500">
                                What&apos;s the difference?
                            </th>
                            {comparison.columns.map((col) => (
                                <th
                                    key={col}
                                    className="bg-gray-50 px-3 py-2 text-left text-xs font-semibold text-gray-800"
                                >
                                    {col}
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {comparison.rows.map((row) => (
                            <tr
                                key={row.heading}
                                className="border-t border-gray-100"
                            >
                                <td className="px-3 py-2.5 align-top text-xs font-medium text-gray-500">
                                    {row.heading}
                                </td>
                                {row.values.map((value, i) => (
                                    <td
                                        key={i}
                                        className="px-3 py-2.5 align-top leading-relaxed text-gray-700"
                                    >
                                        {value}
                                    </td>
                                ))}
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
            <div className="mt-4 rounded-xl bg-blue-50/70 px-4 py-3">
                <p className="text-sm leading-relaxed text-blue-900">
                    <span className="font-semibold">The short version: </span>
                    {comparison.conclusion}
                </p>
            </div>
            <p className="mt-3 text-xs text-gray-500">
                Official source:{" "}
                <a
                    href={comparison.source.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-blue-600 underline underline-offset-2"
                >
                    {comparison.source.organization}
                </a>
            </p>
        </div>
    );
}

export default function RulesPage() {
    const [filteredIds, setFilteredIds] = useState<string[]>(
        terminology.map((t) => t.id),
    );

    const handleFilter = useCallback(
        (filtered: Array<{ id: string; title: string }>) => {
            setFilteredIds(filtered.map((f) => f.id));
        },
        [],
    );

    const filteredTerms = terminology.filter((t) => filteredIds.includes(t.id));

    return (
        <PageContainer>
            <div className="mb-8">
                <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl">
                    Tax Rules & Terms
                </h1>
                <p className="mt-2 max-w-2xl text-gray-600">
                    Look up any tax rule or term you come across. Simple
                    explanations, where you will meet each term, and what to do
                    about it.
                </p>
            </div>

            <div className="space-y-10">
                <section>
                    <div className="space-y-6">
                        <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
                            <h2 className="text-base font-semibold text-gray-900">
                                A quick note on tax periods
                            </h2>
                            <p className="mt-2 text-sm leading-relaxed text-gray-700">
                                You earn income in a{" "}
                                <strong>Financial Year</strong> (FY), such as FY
                                2025-26 (1 April 2025 to 31 March 2026). That
                                income is assessed in the following{" "}
                                <strong>Assessment Year</strong> (AY), so FY
                                2025-26 income is filed in AY 2026-27 under the
                                Income-tax Act, 1961. From the period starting 1
                                April 2026, the new Income-tax Act, 2025 renames
                                this to the <strong>Tax Year</strong> (TY), so
                                you will increasingly see TY 2026-27 instead of
                                AY 2026-27 in new forms and notices. This site
                                is built for AY 2026-27 and keeps the two
                                regimes separate in its data.
                            </p>
                        </div>

                        <StickyNote title="Picking the year on the portal?">
                            Choose the year your income is{" "}
                            <strong>assessed</strong> in, not earned in. Salary
                            from Apr 2025–Mar 2026 goes under AY 2026-27 (new
                            label: TY 2026-27) - selecting FY 2025-26 there
                            files you into the wrong year.
                        </StickyNote>

                        <TermSearch
                            terms={terminology}
                            onFilter={handleFilter}
                        />

                        <div className="space-y-3">
                            {filteredTerms.length > 0 ? (
                                filteredTerms.map((term) => {
                                    const comparison = term.comparisonId
                                        ? comparisonById.get(term.comparisonId)
                                        : undefined;
                                    return (
                                        <TermCard
                                            key={term.id}
                                            term={term}
                                            comparison={
                                                comparison
                                                    ? {
                                                          id: comparison.id,
                                                          title: comparison.title,
                                                      }
                                                    : undefined
                                            }
                                        />
                                    );
                                })
                            ) : (
                                <div className="rounded-xl border border-gray-200 bg-white p-8 text-center shadow-sm">
                                    <p className="text-gray-500">
                                        No terms found matching your search. Try
                                        different keywords or clear the filters.
                                    </p>
                                </div>
                            )}
                        </div>
                    </div>
                </section>

                <section>
                    <div className="mb-4">
                        <h2 className="text-xl font-bold text-gray-900">
                            What&apos;s the difference?
                        </h2>
                        <p className="mt-1 text-sm text-gray-600">
                            Terms that are easily confused, compared side by
                            side.
                        </p>
                    </div>
                    <div className="space-y-4">
                        {termComparisons.map((comparison) => (
                            <ComparisonCard
                                key={comparison.id}
                                comparison={comparison}
                            />
                        ))}
                    </div>
                </section>
            </div>
        </PageContainer>
    );
}

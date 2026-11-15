"use client";

import { Suspense } from "react";
import Link from "next/link";
import {
    JourneyEngine,
    JourneyChoice,
    JourneyCalculator,
} from "@/components/journey";
import type { JourneyDefinition } from "@/components/journey";
import RegimeComparison from "@/components/tax/RegimeComparison";
import StickyNote from "@/components/ui/StickyNote";
import { calculateTax } from "@/lib/tax-engine";
import { ay2026_27 } from "@/data/tax-years/2026-27/tax-config";
import { deductions } from "@/data/tax-years/2026-27/deductions";
import { incomeTaxSlabsSource } from "@/data/tax-years/2026-27/sources";

const deductionChoices = deductions.map((d) => ({
    id: d.id,
    label: `Section ${d.sectionNumber}`,
    description: d.title.split(" under ")[0],
}));

function formatCurrency(amount: number): string {
    return new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: "INR",
        maximumFractionDigits: 0,
    }).format(amount);
}

function getIncome(answers: Record<string, unknown>): number {
    return Number(answers.income) || 0;
}

function getSelectedDeductionIds(answers: Record<string, unknown>): string[] {
    const value = answers.deductions;
    return Array.isArray(value) ? (value as string[]) : [];
}

function getResults(answers: Record<string, unknown>) {
    const annualIncome = getIncome(answers);
    const selectedDeductions =
        answers.claimsDeductions === "yes"
            ? getSelectedDeductionIds(answers)
            : [];

    const totalDeductions = selectedDeductions.reduce((sum, id) => {
        const deduction = deductions.find((d) => d.id === id);
        return sum + (deduction?.maxLimit ?? 0);
    }, 0);

    const oldRegime = calculateTax({
        taxConfig: ay2026_27,
        regime: "old",
        grossIncome: annualIncome,
        salaried: true,
        deductions: totalDeductions,
    });
    const newRegime = calculateTax({
        taxConfig: ay2026_27,
        regime: "new",
        grossIncome: annualIncome,
        salaried: true,
    });

    const recommendation =
        oldRegime.grossTaxLiability <= newRegime.grossTaxLiability
            ? ("old" as const)
            : ("new" as const);
    const savings = Math.abs(
        oldRegime.grossTaxLiability - newRegime.grossTaxLiability,
    );

    return {
        oldRegime,
        newRegime,
        recommendation,
        savings,
        annualIncome,
    };
}

function SourceFooter({
    source,
}: {
    source: {
        organization: string;
        url: string;
        verifiedOn: string;
        title?: string;
    };
}) {
    return (
        <div className="rounded-xl border border-gray-100 bg-gray-50 p-4">
            <p className="text-xs text-gray-500">
                Source:{" "}
                <a
                    href={source.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-gray-700 underline underline-offset-2 hover:text-blue-600"
                >
                    {source.organization}
                </a>{" "}
                - {source.title}
            </p>
        </div>
    );
}

function RecommendedSummary({ answers }: { answers: Record<string, unknown> }) {
    const results = getResults(answers);
    const selectedIds =
        answers.claimsDeductions === "yes"
            ? getSelectedDeductionIds(answers)
            : [];
    const chosen = deductions.filter((d) => selectedIds.includes(d.id));
    const label = results.recommendation === "old" ? "Old" : "New";
    const recommended =
        results.recommendation === "old"
            ? results.oldRegime
            : results.newRegime;
    const rebateWipesTax =
        results.recommendation === "new" &&
        recommended.rebate > 0 &&
        recommended.grossTaxLiability === 0;

    return (
        <div className="space-y-6">
            <div className="space-y-4">
                <p className="leading-relaxed text-gray-600">
                    Based on your annual income of{" "}
                    <span className="font-semibold tabular-nums text-gray-900">
                        {formatCurrency(getIncome(answers))}
                    </span>
                    , the{" "}
                    <span className="font-semibold text-gray-900">
                        {label} Tax Regime
                    </span>{" "}
                    is likely better for you. Choosing it would save you about{" "}
                    <span className="font-semibold tabular-nums text-emerald-700">
                        {formatCurrency(results.savings)}
                    </span>{" "}
                    in estimated tax liability, including cess and surcharge.
                </p>

                {rebateWipesTax && (
                    <div className="rounded-2xl border-l-4 border-emerald-500 bg-emerald-50 p-5">
                        <p className="text-sm leading-relaxed text-emerald-900">
                            Under the applicable new-regime rules, your total
                            income is within the ₹12 lakh 87A rebate threshold,
                            so the calculated tax is reduced to zero.
                        </p>
                    </div>
                )}
            </div>

            <div className="rounded-2xl border border-emerald-100 bg-emerald-50/60 p-5">
                <h3 className="text-sm font-semibold text-emerald-900">
                    In practice: how to choose your regime
                </h3>
                <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-emerald-900/90">
                    <li className="flex items-start gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-emerald-500" />
                        The <strong>New Regime is the default</strong> for
                        salaried individuals.
                    </li>
                    <li className="flex items-start gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-emerald-500" />
                        To pick the <strong>Old Regime</strong>, file{" "}
                        <strong>Form 10-IEA</strong> before the due date of
                        filing your return.
                    </li>
                </ul>
            </div>

            <StickyNote title="Regime resets every year!">
                Silence means <strong>new regime</strong> - the default applies
                afresh each year, so decide again next year. No business income?
                Just pick it in the ITR. Business income? File{" "}
                <strong>Form 10-IEA before the due date</strong>, or you stay in
                new for that year.
            </StickyNote>

            {chosen.length > 0 && (
                <div className="rounded-2xl border border-gray-200 bg-white p-5">
                    <h4 className="text-sm font-semibold text-gray-900">
                        Deductions factored into this comparison
                    </h4>
                    <div className="mt-3 flex flex-wrap gap-2">
                        {chosen.map((d) => (
                            <span
                                key={d.id}
                                className="inline-flex items-center rounded-full border border-gray-200 bg-gray-50 px-3 py-1 text-xs font-medium text-gray-700"
                            >
                                Section {d.sectionNumber}
                            </span>
                        ))}
                    </div>
                </div>
            )}

            <SourceFooter source={incomeTaxSlabsSource} />

            <div className="flex flex-col gap-2.5 sm:flex-row">
                <Link
                    href="/prepare"
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-sm shadow-blue-200 transition-all hover:bg-blue-700 hover:shadow-md"
                >
                    Continue to Prepare to File
                    <svg
                        className="h-4 w-4"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={2}
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M13 7l5 5m0 0l-5 5m5-5H6"
                        />
                    </svg>
                </Link>
            </div>
        </div>
    );
}

const journey: JourneyDefinition = {
    id: "regime",
    title: "Old vs New Tax Regime",
    description:
        "A guided comparison to find out which tax regime saves you more money.",
    steps: [
        {
            id: "intro",
            label: "Intro",
            chapterTitle: "Two regimes, one choice",
            render: () => (
                <div className="space-y-6">
                    <p className="leading-relaxed text-gray-600">
                        India has two income tax regimes you can choose from
                        each year. They differ in how your income is taxed and
                        which deductions you can claim.
                    </p>
                    <div className="space-y-3">
                        <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
                            <h4 className="text-sm font-semibold text-gray-900">
                                New Tax Regime
                            </h4>
                            <p className="mt-1.5 text-sm leading-relaxed text-gray-600">
                                The <strong>default</strong> option. Lower slab
                                rates with the standard deduction, but only a
                                few specific deductions survive (such as
                                employer NPS under 80CCD(2) and Agniveer
                                contributions under 80CCH) - most others (80C,
                                80D, HRA) are not available.
                            </p>
                        </div>
                        <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
                            <h4 className="text-sm font-semibold text-gray-900">
                                Old Tax Regime
                            </h4>
                            <p className="mt-1.5 text-sm leading-relaxed text-gray-600">
                                Higher slab rates, but you can claim a range of
                                deductions and exemptions (80C, 80D, HRA, NPS,
                                and more).
                            </p>
                        </div>
                    </div>
                    <SourceFooter source={incomeTaxSlabsSource} />
                </div>
            ),
        },
        {
            id: "income",
            label: "Income",
            chapterTitle: "Your annual income",
            render: (ctx) => (
                <div className="space-y-6">
                    <JourneyCalculator
                        title="What&apos;s your gross annual income?"
                        description="Enter your total income before any deductions (salary, interest, rental, capital gains, etc.)."
                        inputs={[
                            {
                                id: "income",
                                label: "Annual Income (₹)",
                                type: "number",
                                placeholder: "e.g. 1200000",
                            },
                        ]}
                        onCalculate={(values) => {
                            ctx.setAnswer("income", Number(values.income) || 0);
                            const income = Number(values.income) || 0;
                            return [
                                {
                                    label: "Annual Income",
                                    value: formatCurrency(income),
                                    highlight: true,
                                },
                            ];
                        }}
                    />
                </div>
            ),
        },
        {
            id: "deductions-choice",
            label: "Deductions?",
            chapterTitle: "Do you claim deductions?",
            render: (ctx) => {
                const selected = ctx.answers.claimsDeductions as
                    string | undefined;
                return (
                    <JourneyChoice
                        question="Do you invest or pay for things that qualify for deductions?"
                        description="Think of Section 80C investments (PPF, ELSS, EPF, LIC), health insurance under 80D, NPS under 80CCD(1B), or HRA exemption."
                        choices={[
                            {
                                id: "yes",
                                label: "Yes, I claim deductions",
                                description:
                                    "I invest or pay for items that reduce my taxable income.",
                            },
                            {
                                id: "no",
                                label: "No, I don't",
                                description:
                                    "I don't have any qualifying investments or expenses.",
                            },
                        ]}
                        selected={selected}
                        onSelect={(id) => {
                            const value = Array.isArray(id) ? id[0] : id;
                            ctx.setAnswer("claimsDeductions", value);
                        }}
                    />
                );
            },
        },
        {
            id: "deductions",
            label: "Claims",
            chapterTitle: "Your deductions",
            render: (ctx) => {
                const claims = ctx.answers.claimsDeductions;

                if (claims !== "yes") {
                    return (
                        <div className="space-y-6">
                            <div className="space-y-4">
                                <p className="leading-relaxed text-gray-600">
                                    Under the <strong>New Regime</strong>, only
                                    the standard deduction (₹75,000) applies.
                                    You won&apos;t be claiming 80C, 80D, HRA, or
                                    NPS deductions.
                                </p>
                                <div className="rounded-2xl border-l-4 border-emerald-500 bg-emerald-50 p-5">
                                    <p className="text-sm leading-relaxed text-emerald-900">
                                        Without deductions, the{" "}
                                        <strong>New Regime likely wins</strong>{" "}
                                        for most incomes because of its lower
                                        slab rates. We&apos;ll still run the
                                        numbers to confirm.
                                    </p>
                                </div>
                            </div>
                            <SourceFooter source={incomeTaxSlabsSource} />
                        </div>
                    );
                }

                return (
                    <div className="space-y-6">
                        <JourneyChoice
                            question="Select the deductions you claim"
                            description="Choose all the deductions you are eligible for under the Old Regime. We'll use their maximum limits for the estimate."
                            choices={deductionChoices}
                            selected={getSelectedDeductionIds(ctx.answers)}
                            multiple
                            onSelect={(ids) => {
                                const value = Array.isArray(ids) ? ids : [ids];
                                ctx.setAnswer("deductions", value);
                            }}
                        />
                        <div className="space-y-3">
                            {deductions.map((d) => (
                                <a
                                    key={d.id}
                                    className="block rounded-xl border border-gray-100 bg-gray-50 p-4"
                                    href={d.source.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    <p className="text-sm text-gray-700">
                                        <span className="font-medium text-gray-900">
                                            Section {d.sectionNumber}
                                        </span>{" "}
                                        - {d.title} (
                                        {formatCurrency(d.maxLimit)})
                                        {d.maxLimit > 0 ? " max" : ""}
                                    </p>
                                    <p className="mt-0.5 text-xs text-gray-500">
                                        {d.source.organization}
                                    </p>
                                </a>
                            ))}
                        </div>
                    </div>
                );
            },
        },
        {
            id: "comparison",
            label: "Compare",
            chapterTitle: "Your comparison",
            render: (ctx) => {
                const results = getResults(ctx.answers);
                return (
                    <div className="space-y-6">
                        <RegimeComparison {...results} />
                        <div className="rounded-2xl border border-amber-100 bg-amber-50/60 p-5">
                            <h4 className="text-sm font-semibold text-amber-900">
                                However...
                            </h4>
                            <p className="mt-1.5 text-sm leading-relaxed text-amber-800">
                                This is an estimate. The best choice depends on
                                your <strong>actual</strong> deductions and your
                                specific situation. For instance, HRA is based
                                on rent paid and city, not a flat limit, so your
                                savings could differ. Check the official slab
                                rates before deciding.
                            </p>
                        </div>
                        <SourceFooter source={incomeTaxSlabsSource} />
                    </div>
                );
            },
        },
        {
            id: "recommendation",
            label: "Result",
            chapterTitle: "Your recommendation",
            render: (ctx) => <RecommendedSummary answers={ctx.answers} />,
        },
    ],
    chips: (answers) => {
        const income = getIncome(answers);
        const selectedCount =
            answers.claimsDeductions === "yes"
                ? getSelectedDeductionIds(answers).length
                : 0;
        const chips: Array<{
            label: string;
            value: string;
            tint: "blue" | "emerald" | "amber" | "gray";
        }> = [];
        if (income > 0) {
            chips.push({
                label: "Income",
                value: formatCurrency(income),
                tint: "blue",
            });
        }
        if (selectedCount > 0) {
            chips.push({
                label: "Deductions",
                value: `${selectedCount} selected`,
                tint: "gray",
            });
        }
        const results = getResults(answers);
        if (results.savings > 0 || income > 0) {
            chips.push({
                label: "Recommended",
                value: `${results.recommendation === "old" ? "Old" : "New"} Regime`,
                tint: "emerald",
            });
        }
        return chips;
    },
};

export default function RegimePage() {
    return (
        <Suspense fallback={null}>
            <JourneyEngine journey={journey} />
        </Suspense>
    );
}

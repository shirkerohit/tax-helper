"use client";

import { JourneyEngine, type JourneyDefinition } from "@/components/journey";
import { Suspense } from "react";
import Link from "next/link";
import JourneyChoice from "@/components/journey/JourneyChoice";
import JourneyInfo from "@/components/journey/JourneyInfo";
import { incomeSources } from "@/data/tax-years/2026-27/income";
import { useState } from "react";

function SummaryRow({ label, value }: { label: string; value: string }) {
    return (
        <div className="flex items-center justify-between gap-4 rounded-lg bg-white p-3 border border-gray-100">
            <span className="text-sm text-gray-500">{label}</span>
            <span className="text-sm font-medium text-gray-900 text-right max-w-[60%] truncate">
                {value}
            </span>
        </div>
    );
}

const IT_SOURCE = {
    organization: "Income Tax Department",
    url: "https://www.incometax.gov.in",
    verifiedOn: "2026-09-05",
};

const DEDUCTIONS_80C_SOURCE = {
    organization: "Income Tax Department",
    url: "https://www.incometaxindia.gov.in/w/section-80c-63",
    verifiedOn: "2026-09-05",
};

const DEDUCTIONS_80CCD_SOURCE = {
    organization: "Income Tax Department",
    url: "https://www.incometaxindia.gov.in/w/section-80ccd-20",
    verifiedOn: "2026-09-05",
};

const DEDUCTIONS_80D_SOURCE = {
    organization: "Income Tax Department",
    url: "https://www.incometaxindia.gov.in/w/section-80d",
    verifiedOn: "2026-09-05",
};

const HRA_SOURCE = {
    organization: "Income Tax Department",
    url: "https://www.incometaxindia.gov.in/w/schedule_10_13a",
    verifiedOn: "2026-09-05",
};

const REGIME_SOURCE = {
    organization: "Income Tax Department",
    url: "https://www.incometax.gov.in/iec/foportal/help/individual/return-applicable-1",
    verifiedOn: "2026-09-05",
};

const userTypeChoices = [
    {
        id: "salaried",
        label: "Salaried Employee",
        description: "You receive a regular salary from an employer",
        icon: (
            <svg
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={1.5}
            >
                <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M20.25 14.15v4.25c0 1.094-.787 2.036-1.872 2.18-2.087.277-4.216.42-6.378.42s-4.291-.143-6.378-.42c-1.085-.144-1.872-1.086-1.872-2.18v-4.25m16.5 0a2.18 2.18 0 00.75-1.661V8.706c0-1.081-.768-2.015-1.837-2.175a48.114 48.114 0 00-3.413-.387m4.5 8.006c-.194.165-.42.295-.673.38A23.978 23.978 0 0112 15.75c-2.648 0-5.195-.429-7.577-1.22a2.016 2.016 0 01-.673-.38m0 0A2.18 2.18 0 013 12.489V8.706c0-1.081.768-2.015 1.837-2.175a48.111 48.111 0 013.413-.387m7.5 0V5.25A2.25 2.25 0 0013.5 3h-3a2.25 2.25 0 00-2.25 2.25v.894m7.5 0a48.667 48.667 0 00-7.5 0"
                />
            </svg>
        ),
    },
    {
        id: "self-employed",
        label: "Self-Employed / Freelancer",
        description: "You work for yourself or run a business",
        icon: (
            <svg
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={1.5}
            >
                <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0112 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 013 12c0-1.605.42-3.113 1.157-4.418"
                />
            </svg>
        ),
    },
    {
        id: "student",
        label: "Student",
        description: "You are a student with no regular income",
        icon: (
            <svg
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={1.5}
            >
                <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M4.26 10.147a60.436 60.436 0 00-.491 6.347A48.627 48.627 0 0112 20.904a48.627 48.627 0 018.232-4.41 60.46 60.46 0 00-.491-6.347m-15.482 0a50.57 50.57 0 00-2.658-.813A59.905 59.905 0 0112 3.493a59.902 59.902 0 0110.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.697 50.697 0 0112 13.489a50.702 50.702 0 017.74-3.342"
                />
            </svg>
        ),
    },
    {
        id: "other",
        label: "Other Income",
        description:
            "You have income from investments, property, or other sources",
        icon: (
            <svg
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={1.5}
            >
                <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 6v12m-3-2.818l.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
            </svg>
        ),
    },
];

function incomeStoryForType(type: string) {
    switch (type) {
        case "salaried":
            return {
                title: "What makes up your salary?",
                content: [
                    {
                        type: "text" as const,
                        value: "Your salary slip lists several components - each with different tax rules. Understanding them helps you know what's taxable and what can be exempted.",
                    },
                    {
                        type: "list" as const,
                        value: "Key salary components:",
                        items: [
                            "Basic Salary - the fixed part of your pay, typically 40-50% of CTC. Fully taxable.",
                            "HRA (House Rent Allowance) - partially exempt if you pay rent.",
                            "Special Allowance - fully taxable unless a specific exemption applies.",
                            "Medical Allowance - taxable unless reimbursed against actual bills.",
                            "Transport Allowance - exempt for disabled persons (₹3,200/month), otherwise taxable.",
                        ],
                    },
                    {
                        type: "highlight" as const,
                        value: "CTC (Cost to Company) is NOT your take-home pay. It includes employer PF, gratuity, insurance, and other benefits on top of what hits your bank account.",
                    },
                    {
                        type: "sticky" as const,
                        stickyTitle: "Your offer letter lied (politely)",
                        value: "Tax applies to your salary components, not the CTC headline. When anyone asks your 'income' for tax, start from the components above - never the CTC.",
                    },
                ],
                source: IT_SOURCE,
            };
        case "self-employed":
            return {
                title: "Business or professional income",
                content: [
                    {
                        type: "text" as const,
                        value: "If you work for yourself, your income is taxed under 'Profits and Gains of Business or Profession'. The good news: you can deduct legitimate business expenses from your income.",
                    },
                    {
                        type: "list" as const,
                        value: "Deductible business expenses include:",
                        items: [
                            "Office rent, electricity, and internet used for work",
                            "Professional fees, software subscriptions, and tools",
                            "Travel expenses for business purposes",
                            "Depreciation on assets like laptops, furniture, and vehicles",
                        ],
                    },
                    {
                        type: "note" as const,
                        value: "Keep proper books of accounts and retain receipts. The Income Tax Department may ask for evidence if your return is selected for scrutiny.",
                    },
                ],
                source: IT_SOURCE,
            };
        case "student":
            return {
                title: "Income as a student",
                content: [
                    {
                        type: "text" as const,
                        value: "Even without a full-time job, you may have income that needs to be reported - or that qualifies you for a TDS refund.",
                    },
                    {
                        type: "list" as const,
                        value: "Income sources that may apply to you:",
                        items: [
                            "Interest from savings account or fixed deposits",
                            "Freelance or internship stipend income",
                            "Capital gains from mutual funds or stocks",
                            "Taxable scholarships (some are exempt)",
                        ],
                    },
                    {
                        type: "highlight" as const,
                        value: "If your total income is below ₹2,50,000 but TDS was deducted on your interest, filing an ITR lets you claim a full refund of that TDS.",
                    },
                ],
                source: IT_SOURCE,
            };
        default:
            return {
                title: "Income from other sources",
                content: [
                    {
                        type: "text" as const,
                        value: "Income from investments, rental property, or other non-salary sources is taxed under specific heads. Each has its own set of rules and exemptions.",
                    },
                    {
                        type: "list" as const,
                        value: "Common income heads:",
                        items: [
                            "Income from House Property - rental income with deductions for municipal taxes and 30% standard deduction",
                            "Capital Gains - profits from selling assets like property, stocks, or mutual funds",
                            "Income from Other Sources - interest, dividends, gifts, and miscellaneous income",
                        ],
                    },
                ],
                source: IT_SOURCE,
            };
    }
}

function tdsContentForType(type: string) {
    switch (type) {
        case "salaried":
            return {
                title: "TDS - tax before it reaches you",
                content: [
                    {
                        type: "text" as const,
                        value: "Your employer estimates your annual tax liability and deducts a portion from each month's salary. This is TDS - Tax Deducted at Source.",
                    },
                    {
                        type: "text" as const,
                        value: "They deposit this amount with the government on your behalf and issue Form 16 as proof. If too much TDS is deducted, you can claim a refund when you file your return.",
                    },
                    {
                        type: "example" as const,
                        value: "If your annual tax liability is ₹60,000 and your employer deducts ₹5,000/month as TDS, you've already paid ₹60,000 by year-end - no extra tax due at filing.",
                    },
                    {
                        type: "sticky" as const,
                        stickyTitle: "TDS is a prepayment, not the bill",
                        value: "Your employer guessed your tax, not settled it. File the return to settle up - too much deducted comes back as a refund, too little means you pay the balance.",
                    },
                ],
                source: IT_SOURCE,
            };
        case "self-employed":
            return {
                title: "TDS on your receipts",
                content: [
                    {
                        type: "text" as const,
                        value: "When a client or company pays you, they may deduct TDS before transferring the balance. This is common for freelance and professional payments.",
                    },
                    {
                        type: "list" as const,
                        value: "Key things to know:",
                        items: [
                            "TDS rate for professionals is typically 10% under Section 194J",
                            "TDS for contractors is typically 1-2% under Section 194C",
                            "You can see all TDS deducted on you in your Form 26AS / AIS",
                            "Claim credit for this TDS when filing your return",
                        ],
                    },
                    {
                        type: "note" as const,
                        value: "If your total income is below the taxable limit, you can submit Form 13 to your clients to get a lower or nil TDS deduction certificate.",
                    },
                ],
                source: IT_SOURCE,
            };
        case "student":
            return {
                title: "TDS on your interest income",
                content: [
                    {
                        type: "text" as const,
                        value: "Banks deduct TDS on interest earned from savings accounts and fixed deposits when the interest exceeds ₹40,000 in a year (₹50,000 for senior citizens).",
                    },
                    {
                        type: "highlight" as const,
                        value: "Even if your total income is below the taxable limit of ₹2,50,000, the TDS has already been deducted. Filing an ITR is the only way to get it refunded.",
                    },
                    {
                        type: "example" as const,
                        value: "Your bank deducted ₹3,000 TDS on ₹50,000 interest. If your total income is below ₹2,50,000, filing an ITR will refund the full ₹3,000 to your bank account.",
                    },
                ],
                source: IT_SOURCE,
            };
        default:
            return {
                title: "TDS on your income",
                content: [
                    {
                        type: "text" as const,
                        value: "TDS (Tax Deducted at Source) is a system where the payer deducts tax before making a payment. You can see all TDS deducted on you in Form 26AS.",
                    },
                    {
                        type: "text" as const,
                        value: "When filing your return, you claim credit for all TDS deducted. If excess TDS was deducted, you receive a refund.",
                    },
                ],
                source: IT_SOURCE,
            };
    }
}

function deductionsTitleForType(type: string) {
    switch (type) {
        case "salaried":
            return "Deductions available to you";
        case "self-employed":
            return "Deductions you can claim";
        case "student":
            return "Deductions relevant to you";
        default:
            return "Common tax deductions";
    }
}

function ExtraIncomeStep({
    selected,
    onChange,
}: {
    selected: string[];
    onChange: (ids: string[]) => void;
}) {
    const [expanded, setExpanded] = useState<string | null>(null);

    const toggle = (id: string) => {
        if (id === "none") {
            onChange([]);
            return;
        }
        const next = selected.includes(id)
            ? selected.filter((s) => s !== id)
            : [...selected, id];
        onChange(next);
    };

    const labelItems: Array<{
        label: string;
        key:
            | "whatYouNeed"
            | "whereToGetIt"
            | "reportToLookFor"
            | "howItAffectsTax"
            | "itrNote";
    }> = [
        { label: "What you need", key: "whatYouNeed" },
        { label: "Where to get it", key: "whereToGetIt" },
        { label: "Document to look for", key: "reportToLookFor" },
        { label: "How it affects your tax", key: "howItAffectsTax" },
        { label: "Return form note", key: "itrNote" },
    ];

    return (
        <div className="space-y-6">
            <div>
                <h3 className="text-xl font-semibold tracking-tight text-gray-900 sm:text-2xl">
                    Apart from your regular income, did you earn anything else
                    this year?
                </h3>
                <p className="mt-2 leading-relaxed text-gray-500">
                    Select all that apply. Each one is reported and taxed a
                    little differently. You can learn what each needs as you go.
                </p>
            </div>

            <div className="space-y-3">
                {incomeSources.map((source) => {
                    const isSelected = selected.includes(source.id);
                    const isExpanded = expanded === source.id;
                    return (
                        <div
                            key={source.id}
                            className={`overflow-hidden rounded-xl border transition-all duration-200 ${
                                isSelected && isExpanded
                                    ? "border-blue-200 bg-white shadow-sm shadow-blue-100"
                                    : isSelected
                                      ? "border-blue-200 bg-blue-50/40"
                                      : "border-gray-200 bg-white hover:border-gray-300"
                            }`}
                        >
                            <button
                                type="button"
                                onClick={() => toggle(source.id)}
                                aria-pressed={isSelected}
                                className="flex w-full items-center gap-3 p-4 text-left"
                            >
                                <span
                                    className={`flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-md border-2 transition-all ${
                                        isSelected
                                            ? "border-blue-600 bg-blue-600"
                                            : "border-gray-300"
                                    }`}
                                >
                                    {isSelected && (
                                        <svg
                                            className="h-3 w-3 text-white"
                                            fill="none"
                                            viewBox="0 0 24 24"
                                            stroke="currentColor"
                                            strokeWidth={3}
                                        >
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                d="M5 13l4 4L19 7"
                                            />
                                        </svg>
                                    )}
                                </span>
                                <span className="min-w-0 flex-1">
                                    <span
                                        className={`block font-medium ${
                                            isSelected
                                                ? "text-blue-900"
                                                : "text-gray-900"
                                        }`}
                                    >
                                        {source.label}
                                    </span>
                                    <span className="mt-0.5 block text-sm leading-relaxed text-gray-500">
                                        {source.shortNote}
                                    </span>
                                </span>
                                <svg
                                    className={`h-4 w-4 flex-shrink-0 text-gray-400 transition-transform duration-200 ${
                                        isExpanded ? "rotate-180" : ""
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

                            {isSelected && (
                                <div className="border-t border-gray-100 px-4 pb-4 pt-1">
                                    <button
                                        type="button"
                                        onClick={() =>
                                            setExpanded(
                                                isExpanded ? null : source.id,
                                            )
                                        }
                                        className="mb-1 text-xs font-semibold text-blue-600 hover:text-blue-700"
                                    >
                                        {isExpanded
                                            ? "Hide details"
                                            : "What do I need? Show details"}
                                    </button>
                                    {isExpanded && (
                                        <div className="space-y-3">
                                            {labelItems.map(
                                                ({ label, key }) => {
                                                    const value = source[key];
                                                    if (!value) return null;
                                                    return (
                                                        <div key={key}>
                                                            <p className="text-xs font-semibold uppercase tracking-wide text-gray-400">
                                                                {label}
                                                            </p>
                                                            <p className="mt-0.5 text-sm leading-relaxed text-gray-600">
                                                                {value}
                                                            </p>
                                                        </div>
                                                    );
                                                },
                                            )}
                                        </div>
                                    )}
                                </div>
                            )}
                        </div>
                    );
                })}

                <button
                    type="button"
                    onClick={() => toggle("none")}
                    aria-pressed={selected.length === 0}
                    className="flex w-full items-center gap-3 rounded-xl border border-gray-200 bg-white p-4 text-left transition-all duration-200 hover:border-gray-300"
                >
                    <span
                        className={`flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full border-2 transition-all ${
                            selected.length === 0
                                ? "border-blue-600 bg-blue-600"
                                : "border-gray-300"
                        }`}
                    >
                        {selected.length === 0 && (
                            <svg
                                className="h-3 w-3 text-white"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                                strokeWidth={3}
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    d="M5 13l4 4L19 7"
                                />
                            </svg>
                        )}
                    </span>
                    <span className="font-medium text-gray-900">
                        None of these
                    </span>
                </button>
            </div>
        </div>
    );
}

const journey: JourneyDefinition = {
    id: "understand",
    title: "Understand My Tax",
    description: "A guided story through the basics of Indian income tax.",
    chips: (answers) => {
        const chips: Array<{
            label: string;
            value: string;
            tint: "blue" | "emerald" | "amber" | "gray";
        }> = [];
        const userType = answers.userType as string | undefined;
        if (userType) {
            const labelMap: Record<string, string> = {
                salaried: "Salaried employee",
                "self-employed": "Self-employed",
                student: "Student",
                other: "Other income",
            };
            chips.push({
                label: "Your type",
                value: labelMap[userType] ?? userType,
                tint: "blue",
            });
        }
        if (answers.deductionInterest) {
            chips.push({
                label: "Interest",
                value: "Deductions",
                tint: "emerald",
            });
        }
        const extraIncome = answers.extraIncome as string[] | undefined;
        if (extraIncome && extraIncome.length > 0) {
            chips.push({
                label: "Other income",
                value: `${extraIncome.length} ${extraIncome.length === 1 ? "source" : "sources"}`,
                tint: "amber",
            });
        }
        return chips;
    },
    steps: [
        {
            id: "welcome",
            label: "Welcome",
            chapterTitle: "Welcome",
            render: () => (
                <JourneyInfo
                    title="Let's understand your taxes"
                    content={[
                        {
                            type: "text" as const,
                            value: "In the next few minutes, we'll walk through the tax concepts that matter to you - one idea at a time.",
                        },
                        {
                            type: "list" as const,
                            value: "Here's what we'll cover:",
                            items: [
                                "What your income looks like from a tax perspective",
                                "How TDS works and why it matters",
                                "Deductions that can reduce your tax bill",
                                "Whether the new or old regime is right for you",
                            ],
                        },
                    ]}
                />
            ),
        },

        {
            id: "who-are-you",
            label: "Your profile",
            chapterTitle: "Let's personalise this",
            render: (ctx) => {
                const selected = (ctx.answers.userType as string) ?? undefined;
                return (
                    <JourneyChoice
                        question="Which of these best describes you?"
                        description="This tailors the journey so you only see what's relevant to you."
                        choices={userTypeChoices}
                        selected={selected}
                        onSelect={(id) => {
                            const val = Array.isArray(id) ? id[0] : id;
                            ctx.setAnswer("userType", val);
                        }}
                    />
                );
            },
        },

        {
            id: "income-story",
            label: "Your income",
            chapterTitle: "Your income",
            render: (ctx) => {
                const userType = (ctx.answers.userType as string) ?? "salaried";
                const data = incomeStoryForType(userType);
                return (
                    <JourneyInfo
                        title={data.title}
                        content={data.content}
                        source={data.source}
                    />
                );
            },
        },

        {
            id: "extra-income",
            label: "Other income",
            chapterTitle: "Apart from your regular income",
            render: (ctx) => {
                const selected =
                    (ctx.answers.extraIncome as string[] | undefined) ?? [];
                return (
                    <ExtraIncomeStep
                        selected={selected}
                        onChange={(ids) => ctx.setAnswer("extraIncome", ids)}
                    />
                );
            },
        },

        {
            id: "tds",
            label: "TDS",
            chapterTitle: "TDS (tax deducted at source)",
            render: (ctx) => {
                const userType = (ctx.answers.userType as string) ?? "salaried";
                const data = tdsContentForType(userType);
                return (
                    <JourneyInfo
                        title={data.title}
                        content={data.content}
                        source={data.source}
                    />
                );
            },
        },

        {
            id: "deductions",
            label: "Deductions",
            chapterTitle: "Deductions that reduce your tax",
            render: (ctx) => {
                const userType = (ctx.answers.userType as string) ?? "salaried";
                const title = deductionsTitleForType(userType);

                const sections = [
                    {
                        number: "80C",
                        title: "Section 80C",
                        explanation:
                            "Invest up to ₹1,50,000 per year in PPF, ELSS, LIC, EPF, NSC, or home loan principal - and deduct the full amount from your taxable income.",
                        limit: "Up to ₹1,50,000",
                        source: DEDUCTIONS_80C_SOURCE,
                    },
                    {
                        number: "80CCD(1B)",
                        title: "Section 80CCD(1B)",
                        explanation:
                            "Contribute to NPS and get an additional ₹50,000 deduction - over and above the ₹1.5 lakh 80C limit.",
                        limit: "Up to ₹50,000",
                        source: DEDUCTIONS_80CCD_SOURCE,
                    },
                    {
                        number: "80D",
                        title: "Section 80D",
                        explanation:
                            "Pay health insurance premiums for yourself, your family, and your parents - and deduct up to ₹25,000 (₹50,000 for senior citizens).",
                        limit: "Up to ₹50,000",
                        source: DEDUCTIONS_80D_SOURCE,
                    },
                ];

                if (userType === "salaried") {
                    sections.push({
                        number: "HRA",
                        title: "HRA Exemption",
                        explanation:
                            "If you pay rent and receive HRA, a portion of it is exempt from tax. The exemption is the minimum of actual HRA, 50% of salary (metro) or 40% (non-metro), or rent paid minus 10% of salary.",
                        limit: "Varies",
                        source: HRA_SOURCE,
                    });
                }

                return (
                    <div className="space-y-6">
                        <JourneyInfo
                            title={title}
                            content={[
                                {
                                    type: "list" as const,
                                    value: "Key deductions you should know:",
                                    items: sections.map(
                                        (s) =>
                                            `${s.title} - ${s.explanation} ${s.limit !== "Varies" ? `(${s.limit})` : ""}`,
                                    ),
                                },
                                ...(userType === "student"
                                    ? [
                                          {
                                              type: "note" as const,
                                              value: "As a student, the most relevant deduction is Section 80C on PPF or ELSS if you invest, and a TDS refund if your income is below ₹2,50,000.",
                                          },
                                      ]
                                    : []),
                                {
                                    type: "highlight" as const,
                                    value: "Under the new tax regime (the default for most taxpayers), most of these deductions are NOT available. You must opt for the old regime to claim them.",
                                },
                                {
                                    type: "sticky" as const,
                                    stickyTitle:
                                        "Bought ELSS 'for tax saving'?",
                                    value: "It only saves tax in the old regime. If you never opted out of the default new regime, that deduction silently does nothing - check your regime before counting on it.",
                                },
                            ]}
                            source={sections[0].source}
                        />
                        <div className="space-y-3">
                            <p className="text-sm font-medium text-gray-700">
                                Deduction details:
                            </p>
                            {sections.map((s) => (
                                <div
                                    key={s.number}
                                    className="rounded-xl border border-gray-100 bg-gray-50 p-4"
                                >
                                    <div className="flex items-start justify-between gap-4">
                                        <div className="min-w-0 flex-1">
                                            <p className="font-medium text-gray-900">
                                                {s.title}
                                            </p>
                                            <p className="mt-1 text-sm leading-relaxed text-gray-600">
                                                {s.explanation}
                                            </p>
                                        </div>
                                        <span className="flex-shrink-0 rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
                                            {s.limit}
                                        </span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                );
            },
        },

        {
            id: "regime",
            label: "Regime",
            chapterTitle: "Old vs New regime",
            render: () => (
                <JourneyInfo
                    title="New Regime is now the default"
                    content={[
                        {
                            type: "text" as const,
                            value: "The new tax regime is the default for most taxpayers. You are placed under it unless you specifically opt for the old regime.",
                        },
                        {
                            type: "highlight" as const,
                            value: "Old regime lets you claim deductions like 80C, 80D, HRA, and more. New regime offers lower tax rates but removes most deductions.",
                        },
                        {
                            type: "text" as const,
                            value: "The right choice depends on your total deductions. If your deductions are significant, the old regime may save you more.",
                        },
                    ]}
                    source={REGIME_SOURCE}
                />
            ),
        },

        {
            id: "summary",
            label: "Summary",
            chapterTitle: "You're all set",
            render: (ctx) => {
                const answers = ctx.answers;
                const userType = (answers.userType as string) ?? "salaried";
                const extraIncome = (answers.extraIncome as string[] | undefined) ?? [];
                const tdsDetails = (answers.tdsDetails as string[] | undefined) ?? [];
                const deductions = (answers.deductions as string[] | undefined) ?? [];
                const regimeNote = answers.regimeNote as string | undefined;

                const hasExtraIncome = extraIncome.length > 0 && !extraIncome.includes("none");
                const hasTDS = tdsDetails.length > 0;
                const hasDeductions = deductions.length > 0;

                return (
                    <div className="space-y-8">
                        <div className="rounded-2xl border border-emerald-100 bg-emerald-50 p-6">
                            <p className="mt-2 leading-relaxed text-emerald-700">
                                You now understand how your regular income and
                                any other income are taxed, what TDS means,
                                which deductions you can claim, and how the old
                                and new regimes differ. Here are your next
                                steps.
                            </p>
                        </div>

                        <div className="space-y-3">
                            <p className="text-sm font-medium text-gray-700">
                                Your journey summary:
                            </p>
                            <div className="space-y-2">
                                <SummaryRow
                                    label="Your profile"
                                    value={userType.charAt(0).toUpperCase() + userType.slice(1)}
                                />
                                {hasExtraIncome && (
                                    <SummaryRow
                                        label="Other income sources"
                                        value={
                                            extraIncome
                                                .filter((id) => id !== "none")
                                                .map((id) => {
                                                    const map: Record<string, string> = {
                                                        interest: "Interest income",
                                                        rental: "Rental income",
                                                        "capital-gains": "Capital gains",
                                                        freelance: "Freelance/Consulting",
                                                        other: "Other",
                                                    };
                                                    return map[id] ?? id;
                                                })
                                                .join(", ") || "None"
                                        }
                                    />
                                )}
                                {hasTDS && (
                                    <SummaryRow
                                        label="TDS details reviewed"
                                        value={
                                            tdsDetails
                                                .map((id) => {
                                                    const map: Record<string, string> = {
                                                        "form-16": "Form 16",
                                                        "form-16a": "Form 16A",
                                                        "form-26as": "Form 26AS",
                                                        ais: "AIS",
                                                    };
                                                    return map[id] ?? id;
                                                })
                                                .join(", ")
                                        }
                                    />
                                )}
                                {hasDeductions && (
                                    <SummaryRow
                                        label="Deductions to claim"
                                        value={
                                            deductions
                                                .map((id) => {
                                                    const map: Record<string, string> = {
                                                        "80c": "Section 80C",
                                                        "80d": "Section 80D",
                                                        "80ccd1b": "80CCD(1B) NPS",
                                                        hra: "HRA exemption",
                                                        "24b": "Home loan 24(b)",
                                                        "80g": "Donations 80G",
                                                    };
                                                    return map[id] ?? id.toUpperCase();
                                                })
                                                .join(", ")
                                        }
                                    />
                                )}
                                {regimeNote && (
                                    <SummaryRow
                                        label="Regime preference"
                                        value={regimeNote === "old" ? "Old regime" : "New regime"}
                                    />
                                )}
                            </div>
                        </div>

                        <div className="space-y-3">
                            <p className="text-sm font-medium text-gray-700">
                                Next steps:
                            </p>
                            {[
                                {
                                    href: "/documents",
                                    title: "Gather your documents",
                                    description:
                                        "Form 16, AIS, Form 26AS, salary slips - know what you need before filing.",
                                },
                                {
                                    href: "/prepare",
                                    title: "Prepare to file",
                                    description:
                                        "Step-by-step guidance on getting your return ready.",
                                },
                                {
                                    href: "/regime",
                                    title: "Compare regimes",
                                    description:
                                        "See which regime saves you more based on your actual deductions.",
                                },
                            ].map((cta) => (
                                <Link
                                    key={cta.href}
                                    href={cta.href}
                                    className="group block rounded-xl border border-gray-200 bg-white p-5 transition-all hover:border-blue-200 hover:shadow-sm hover:shadow-blue-50"
                                >
                                    <div className="flex items-center justify-between gap-4">
                                        <div className="min-w-0 flex-1">
                                            <p className="font-medium text-gray-900 group-hover:text-blue-700">
                                                {cta.title}
                                            </p>
                                            <p className="mt-0.5 text-sm leading-relaxed text-gray-500">
                                                {cta.description}
                                            </p>
                                        </div>
                                        <svg
                                            className="h-5 w-5 flex-shrink-0 text-gray-300 transition-colors group-hover:text-blue-500"
                                            fill="none"
                                            viewBox="0 0 24 24"
                                            stroke="currentColor"
                                            strokeWidth={2}
                                        >
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                d="M9 5l7 7-7 7"
                                            />
                                        </svg>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </div>
                );
            },
        },
    ],
};

export default function UnderstandJourney() {
    return (
        <Suspense fallback={null}>
            <JourneyEngine journey={journey} stepper="vertical" />
        </Suspense>
    );
}

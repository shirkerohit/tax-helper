"use client";

import { useState } from "react";
import { Badge, SourceReference } from "@/components/ui";
import FieldMapping from "@/components/documents/FieldMapping";
import CompareTargets from "@/components/documents/CompareTargets";
import DocumentReadGuide from "@/components/documents/DocumentReadGuide";
import { TaxDocumentV2 } from "@/data/tax-years/2026-27/types";

interface DocumentCardProps {
    document: TaxDocumentV2;
    isExpanded?: boolean;
    /** Position in the list, shown as a number chip. */
    index?: number;
}

const documentTypeLabels: Record<string, string> = {
    "form-16": "TDS Certificate",
    "form-16a": "TDS Certificate",
    ais: "Information Statement",
    tis: "Information Summary",
    "form-26as": "Tax Credit Statement",
    "salary-slip": "Salary Document",
    "interest-certificate": "Bank Certificate",
    "capital-gains-statement": "Broker Statement",
    "investment-proofs": "Your Proofs",
    "home-loan-interest-certificate": "Lender Certificate",
    "rent-records": "Your Records",
};

// One-line role so each card scans differently at a glance.
const documentTaglines: Record<string, string> = {
    "form-16": "Your employer's proof of salary paid and tax deducted",
    "form-16a": "TDS proof for non-salary payouts - freelance, fees, interest",
    ais: "The government's full record of your money trail",
    tis: "AIS boiled down to category-wise totals",
    "form-26as": "Your tax-credit ledger - tax deposited in your name",
    "salary-slip": "Monthly breakup behind your Form 16 numbers",
    "interest-certificate": "Your bank's yearly interest and TDS summary",
    "capital-gains-statement": "Your broker's buy–sell profit record",
    "investment-proofs": "Receipts that unlock old-regime deductions",
    "home-loan-interest-certificate": "Your lender's interest-paid certificate",
    "rent-records": "Rent proof for HRA and related claims",
};

interface AccordionSectionProps {
    title: string;
    children: React.ReactNode;
    isOpen: boolean;
    onToggle: () => void;
}

function AccordionSection({
    title,
    children,
    isOpen,
    onToggle,
}: AccordionSectionProps) {
    return (
        <div className="border-b border-gray-100 last:border-b-0">
            <button
                type="button"
                onClick={onToggle}
                className="flex w-full items-center justify-between py-3 text-left transition-colors hover:bg-gray-50"
            >
                <span className="text-sm font-medium text-gray-900">
                    {title}
                </span>
                <svg
                    className={`h-4 w-4 shrink-0 text-gray-400 transition-transform ${
                        isOpen ? "rotate-180" : ""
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
            {isOpen && (
                <div className="pb-3 text-sm leading-relaxed text-gray-600">
                    {children}
                </div>
            )}
        </div>
    );
}

export default function DocumentCard({
    document,
    isExpanded = false,
    index = 0,
}: DocumentCardProps) {
    const [openSections, setOpenSections] = useState<Record<string, boolean>>({
        whatIsIt: isExpanded,
        whatToCheck: isExpanded,
        compare: isExpanded,
        whatIfMissing: isExpanded,
        whatIfMismatch: isExpanded,
        read: isExpanded,
    });

    const toggleSection = (key: string) => {
        setOpenSections((prev) => ({ ...prev, [key]: !prev[key] }));
    };

    const badgeLabel = documentTypeLabels[document.id] ?? "Document";
    const tagline = documentTaglines[document.id];

    return (
        <div className="rounded-2xl border border-gray-200 bg-white shadow-sm transition-all hover:shadow-md">
            <div className="border-b border-gray-100 px-5 py-4 sm:px-6">
                <div className="mb-2 flex items-center gap-2">
                    <span
                        aria-hidden="true"
                        className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-gray-900 text-[11px] font-bold text-white"
                    >
                        {String(index + 1).padStart(2, "0")}
                    </span>
                    <Badge variant="info">{badgeLabel}</Badge>
                </div>
                <h3 className="text-lg font-semibold text-gray-900">
                    {document.title}
                </h3>
                {tagline && (
                    <p className="mt-0.5 text-sm font-medium text-blue-700">
                        {tagline}
                    </p>
                )}
                {document.provider && (
                    <p className="mt-1 text-xs text-gray-400">
                        From: {document.provider.name}
                    </p>
                )}
            </div>

            <div className="px-5 sm:px-6">
                <AccordionSection
                    title="What is it?"
                    isOpen={openSections.whatIsIt}
                    onToggle={() => toggleSection("whatIsIt")}
                >
                    <p>{document.whatIsIt}</p>
                    <div className="mt-3 rounded-xl border border-blue-100 bg-blue-50 p-3.5">
                        <div className="flex items-start gap-2.5">
                            <svg
                                className="mt-0.5 h-4 w-4 shrink-0 text-blue-500"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                                strokeWidth={2}
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    d="M13.828 10.172a4 4 0 010 5.657l-4 4a4 4 0 01-5.657-5.657l1.172-1.172M10.172 13.828a4 4 0 010-5.657l4-4a4 4 0 015.657 5.657l-1.172 1.172"
                                />
                            </svg>
                            <div>
                                <p className="text-xs font-semibold text-blue-700">
                                    Where to get it
                                </p>
                                <p className="mt-0.5 text-sm text-blue-900">
                                    {document.whereToLook}
                                </p>
                            </div>
                        </div>
                    </div>
                </AccordionSection>

                <AccordionSection
                    title="What to check"
                    isOpen={openSections.whatToCheck}
                    onToggle={() => toggleSection("whatToCheck")}
                >
                    <FieldMapping fields={document.fields} />
                </AccordionSection>

                <AccordionSection
                    title="Compare it against"
                    isOpen={openSections.compare}
                    onToggle={() => toggleSection("compare")}
                >
                    <CompareTargets compareAgainst={document.compareAgainst} />
                </AccordionSection>

                <AccordionSection
                    title="What if it is missing?"
                    isOpen={openSections.whatIfMissing}
                    onToggle={() => toggleSection("whatIfMissing")}
                >
                    {document.whatIfMissing}
                </AccordionSection>

                <AccordionSection
                    title="What if it doesn't match?"
                    isOpen={openSections.whatIfMismatch}
                    onToggle={() => toggleSection("whatIfMismatch")}
                >
                    <p>{document.whatIfMismatch}</p>
                    <p className="mt-2 text-xs font-medium text-amber-600">
                        Needs to be checked before you file.
                    </p>
                </AccordionSection>

                {document.reads && document.reads.length > 0 && (
                    <AccordionSection
                        title={`Read your ${document.title}`}
                        isOpen={openSections.read}
                        onToggle={() => toggleSection("read")}
                    >
                        <DocumentReadGuide
                            document={{
                                title: document.title,
                                reads: document.reads,
                                fields: document.fields,
                                compareAgainst: document.compareAgainst,
                            }}
                        />
                    </AccordionSection>
                )}
            </div>

            <div className="mx-5 mb-4 sm:mx-6">
                {document.provider && (
                    <div className="mb-2 rounded-xl border border-gray-200/80 bg-gray-50 px-3.5 py-3">
                        <p className="text-xs font-semibold text-gray-700">
                            Who provides it
                        </p>
                        <p className="mt-0.5 text-xs text-gray-500">
                            {document.provider.name}
                        </p>
                        {document.provider.how && (
                            <p className="mt-1 text-xs text-gray-500">
                                {document.provider.how}
                            </p>
                        )}
                    </div>
                )}
                <SourceReference
                    organization={document.source.organization}
                    url={document.source.url}
                    title={document.source.title}
                    verifiedOn={document.source.verifiedOn}
                />
            </div>
        </div>
    );
}

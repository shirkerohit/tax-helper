import type { Metadata } from "next";
import PageContainer from "@/components/layout/PageContainer";
import FilingChecklist from "@/components/tax/FilingChecklist";
import StickyNote from "@/components/ui/StickyNote";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
    title: "Prepare to File",
    description:
        "Step-by-step checklist to prepare for filing your income tax return in India.",
    path: "/prepare",
});

const steps = [
    {
        id: "know-income",
        number: 1,
        title: "Know Your Income",
        description:
            "Understand all your income sources - salary, interest, rental, capital gains, and others.",
        link: "/understand",
    },
    {
        id: "form-16",
        number: 2,
        title: "Collect Form 16",
        description:
            "Get your Form 16 from your employer. It shows the TDS deducted from your salary.",
        link: "/documents",
    },
    {
        id: "check-ais",
        number: 3,
        title: "Check AIS",
        description:
            "Review your Annual Information Statement on the Income Tax portal for all reported transactions.",
    },
    {
        id: "check-tis",
        number: 4,
        title: "Check TIS",
        description:
            "Check the Taxpayer Information Summary for a processed view of your financial data.",
    },
    {
        id: "check-tds",
        number: 5,
        title: "Check TDS (Form 26AS)",
        description:
            "Verify Form 26AS to ensure all TDS credits match your records.",
    },
    {
        id: "reconcile",
        number: 6,
        title: "Compare Your Records",
        description:
            "Check the key numbers between Form 16, AIS and Form 26AS so nothing is missed before you file.",
        link: "/reconcile",
    },
    {
        id: "other-income",
        number: 7,
        title: "Check Other Income",
        description:
            "Report income from interest, dividends, rental property, freelance work, or any other source.",
    },
    {
        id: "check-deductions",
        number: 8,
        title: "Check Deductions",
        description:
            "Identify all eligible deductions under 80C, 80D, HRA, and others to reduce your tax liability.",
        link: "/understand",
    },
    {
        id: "select-form",
        number: 9,
        title: "Select Applicable Return/Form",
        description:
            "Answer a few questions to narrow down which ITR form applies to your situation.",
        link: "/itr",
    },
    {
        id: "review-tax",
        number: 10,
        title: "Review Tax",
        description:
            "Calculate your total tax liability, verify TDS credits, and check if you owe more or are due a refund.",
    },
    {
        id: "file",
        number: 11,
        title: "File",
        description:
            "File your return on the Income Tax e-filing portal before the deadline.",
    },
];

export default function PreparePage() {
    return (
        <PageContainer>
            <div className="mb-8">
                <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl">
                    Prepare to File
                </h1>
                <p className="mt-2 text-gray-600">
                    Follow these steps to prepare everything before filing your
                    income tax return.
                </p>
                <StickyNote title="Missed 31 July? Don't freeze" tone="blue">
                    You can still file a <strong>belated return</strong> (with
                    fee + interest) - but the old-regime opt-out via Form 10-IEA
                    had to happen by the due date. Late filers with business
                    income stay in new regime.
                </StickyNote>
            </div>

            <FilingChecklist steps={steps} />
        </PageContainer>
    );
}

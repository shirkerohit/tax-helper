import type { Metadata } from "next";
import PageContainer from "@/components/layout/PageContainer";
import ItrWizard from "@/components/itr/ItrWizard";
import StickyNote from "@/components/ui/StickyNote";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
    title: "Which ITR form do I need?",
    description:
        "Answer a few simple questions to narrow down the return form that likely applies to you. This is guidance - always verify against the applicable tax year.",
    path: "/itr",
});

export default function ItrPage() {
    return (
        <PageContainer>
            <div className="mx-auto w-full max-w-2xl">
                <div className="mb-8">
                    <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl">
                        Which ITR form do I need?
                    </h1>
                    <p className="mt-2 text-gray-600">
                        Answer a few simple questions to narrow down the return
                        form that likely applies to you. This is guidance -
                        always verify against the applicable tax year.
                    </p>
                    <StickyNote
                        title="Wrong form = defective return"
                        tone="rose"
                    >
                        Sold shares, started freelancing, bought property?{" "}
                        <strong>Re-run this check</strong> - the right form can
                        change from year to year as your income changes.
                    </StickyNote>
                </div>

                <ItrWizard />
            </div>
        </PageContainer>
    );
}

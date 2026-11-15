import type { Metadata } from "next";
import PageContainer from "@/components/layout/PageContainer";
import ReconcilePanel from "@/components/reconcile/ReconcilePanel";
import StickyNote from "@/components/ui/StickyNote";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
    title: "Reconcile Before You File",
    description:
        "Reconcile your documents before you file - check what matches, what differs, and what is missing.",
    path: "/reconcile",
});

export default function ReconcilePage() {
    return (
        <PageContainer>
            <div className="mb-8">
                <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl">
                    Reconcile Before You File
                </h1>
                <p className="mt-2 text-gray-600">
                    Reconcile your documents before you file - check what
                    matches, what differs, and what is missing.
                </p>
                <StickyNote title="Mismatch? Pause, don't file" tone="rose">
                    A mismatch usually means the{" "}
                    <strong>payer reported it wrong</strong>, not you. Ask them
                    to correct it first - whatever you file should match your
                    papers, not fight them.
                </StickyNote>
            </div>

            <ReconcilePanel />
        </PageContainer>
    );
}

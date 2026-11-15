import type { Metadata } from "next";
import PageContainer from "@/components/layout/PageContainer";
import DocumentCard from "@/components/tax/DocumentCard";
import { Badge } from "@/components/ui";
import StickyNote from "@/components/ui/StickyNote";
import { documents } from "@/data/tax-years/2026-27/documents";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
    title: "Tax Documents",
    description:
        "Understand every tax document - Form 16, AIS, TIS, 26AS, salary slips, and investment proofs.",
    path: "/documents",
});

export default function DocumentsPage() {
    return (
        <PageContainer>
            <div className="mb-8">
                <div className="mb-3 flex items-center gap-2">
                    <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl">
                        Tax Documents
                    </h1>
                    <Badge variant="info">{documents.length} documents</Badge>
                </div>
                <p className="max-w-2xl text-gray-600">
                    See where each document comes from, which numbers matter,
                    and what to check before you file.
                </p>
                <StickyNote title="Form 16 is not the full picture">
                    Your <strong>AIS tracks more</strong> than Form 16 - bank
                    interest, mutual funds, dividends. If a number sits in AIS
                    but not in your return, the computer will notice. Match them
                    first.
                </StickyNote>
            </div>

            <div className="space-y-4">
                {documents.map((doc, i) => (
                    <DocumentCard key={doc.id} document={doc} index={i} />
                ))}
            </div>
        </PageContainer>
    );
}

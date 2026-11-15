import type { Metadata } from "next";
import UnderstandJourney from "@/components/UnderstandJourney";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Understand My Tax",
  description:
    "Guided journey through your personal tax situation. Learn about salary components, taxable income, TDS, and deductions.",
  path: "/understand",
});

export default function UnderstandPage() {
  return <UnderstandJourney />;
}

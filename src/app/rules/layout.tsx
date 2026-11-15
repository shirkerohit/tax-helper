import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Tax Rules & Terms",
  description:
    "Plain-language explanations of the tax rules and terms you meet while filing - slabs, deductions, TDS and due dates - each linked to its official source.",
  path: "/rules",
});

export default function RulesLayout({ children }: LayoutProps<"/rules">) {
  return children;
}

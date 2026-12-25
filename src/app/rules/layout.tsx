import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Tax Rules & Terms",
  description:
    "Plain-language explanations of the tax rules and terms you meet while filing - slabs, deductions, TDS and due dates - with links to the government sources they draw from.",
  path: "/rules",
});

export default function RulesLayout({ children }: LayoutProps<"/rules">) {
  return children;
}

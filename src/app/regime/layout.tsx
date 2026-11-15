import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Old vs New Tax Regime",
  description:
    "Compare the old and new income tax regimes side by side and see which one likely leaves you with more money, based on your income and deductions.",
  path: "/regime",
});

export default function RegimeLayout({ children }: LayoutProps<"/regime">) {
  return children;
}

import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "My Situation",
  description:
    "Answer a few questions about your income and assets to see which ITR form likely applies to you.",
  path: "/my-situation",
});

export default function MySituationLayout({
  children,
}: LayoutProps<"/my-situation">) {
  return children;
}

import type { Metadata } from "next";

interface PageSeo {
  title: string;
  description: string;
  path: string;
}

/**
 * Shared per-page metadata. Defining `openGraph` on a page replaces the
 * root layout's object entirely, so every field has to be repeated here.
 */
export function pageMetadata({ title, description, path }: PageSeo): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: "Tax Helper",
      locale: "en_IN",
      url: path,
      title,
      description,
      images: [
        {
          url: "/opengraph-image",
          width: 1200,
          height: 630,
          alt: "Tax Helper - a free, source-backed guide to Indian income tax",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/opengraph-image"],
    },
  };
}

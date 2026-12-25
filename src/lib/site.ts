import { sourceDirectory } from "../data/tax-years/2026-27/sources";

const localhostFallback = "http://localhost:3000";

const configuredSiteUrl = process.env.NEXT_PUBLIC_SITE_URL;

if (
  process.env.NODE_ENV === "production" &&
  (!configuredSiteUrl || configuredSiteUrl === localhostFallback)
) {
  // Fail loudly at build time: robots.txt, sitemap.xml, canonical and OG URLs
  // are all baked into the static export, so a localhost fallback would ship
  // broken SEO rather than merely look wrong locally.
  throw new Error(
    "NEXT_PUBLIC_SITE_URL must be set to the public site origin when building for production. " +
      "It is baked into robots.txt, sitemap.xml and canonical URLs in the static export.",
  );
}

export const siteUrl = (configuredSiteUrl ?? localhostFallback).replace(
  /\/$/,
  "");

/**
 * Latest date any tax fact on the site was checked against its official
 * source. Derived from the source directory so it can never drift from the
 * data it describes.
 */
export const knowledgeRevisionOn: string = sourceDirectory.reduce(
  (latest, entry) =>
    entry.reference.verifiedOn > latest ? entry.reference.verifiedOn : latest,
  "1970-01-01",
);

export function formatRevisionDate(isoDate: string): string {
  const parsed = new Date(`${isoDate}T00:00:00Z`);
  if (Number.isNaN(parsed.getTime())) return isoDate;
  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(parsed);
}

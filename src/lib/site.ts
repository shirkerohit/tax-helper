import { sourceDirectory } from "../data/tax-years/2026-27/sources";

/**
 * Absolute site origin. Set NEXT_PUBLIC_SITE_URL in the hosting environment;
 * the localhost fallback keeps local builds and OG metadata valid.
 */
export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"
).replace(/\/$/, "");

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

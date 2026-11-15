import { sourceDirectory } from '../../data/tax-years/2026-27/sources';
import SourceReference from '../../components/ui/SourceReference';
import { pageMetadata } from '../../lib/seo';

export const metadata = pageMetadata({
  title: 'Sources',
  description:
    'Every tax fact on this site, with the official government source it was checked against and the date it was last verified.',
  path: '/sources',
});

const confidenceLabel: Record<string, string> = {
  verified: 'Verified',
  likely: 'Likely',
  unverified: 'Unverified',
};

const confidenceClass: Record<string, string> = {
  verified: 'bg-emerald-50 text-emerald-700',
  likely: 'bg-amber-50 text-amber-700',
  unverified: 'bg-rose-50 text-rose-700',
};

export default function SourcesPage() {
  return (
    <main className="w-full flex-1 bg-gray-50 text-gray-900">
      <div className="border-b border-gray-200/80 px-4 sm:px-6">
        <div className="mx-auto max-w-5xl py-8 sm:py-12">
          <h1 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
            Sources
          </h1>
          <p className="mt-2 max-w-2xl leading-relaxed text-gray-500">
            Where the figures and rules in Tax Helper come from. We rely on
            the Income Tax Department, CBDT, and the governing legislation.
            Community discoveries are never presented as authoritative.
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-12">
        <ul className="grid gap-3 sm:grid-cols-2">
          {sourceDirectory.map((entry) => {
            const conf = entry.reference.confidence ?? 'verified';
            return (
              <li
                key={entry.id}
                className="flex flex-col gap-2 rounded-2xl border border-gray-200 bg-white p-5 shadow-sm"
              >
                <div className="flex items-start justify-between gap-3">
                  <h2 className="text-sm font-bold text-gray-900">
                    {entry.label}
                  </h2>
                  <span
                    className={`inline-flex shrink-0 rounded-full px-2 py-0.5 text-xs font-medium ${confidenceClass[conf]}`}
                  >
                    {confidenceLabel[conf]}
                  </span>
                </div>
                <div className="mt-auto">
                  <SourceReference
                    organization={entry.reference.organization}
                    url={entry.reference.url}
                    title={entry.reference.title}
                    verifiedOn={entry.reference.verifiedOn}
                    compact
                  />
                  <p className="mt-1.5 text-xs text-gray-400">
                    Last verified: {entry.reference.verifiedOn}
                  </p>
                </div>
              </li>
            );
          })}
        </ul>

        <div className="mt-10 rounded-xl border border-gray-200 bg-white p-6 text-sm leading-relaxed text-gray-600 shadow-sm">
          <h2 className="text-base font-bold text-gray-900">
            How we rank sources
          </h2>
          <ol className="mt-3 list-decimal space-y-1.5 pl-5">
            <li>Income Tax Department and CBDT official pages.</li>
            <li>Government of India and gazette notifications.</li>
            <li>The Income-tax Act and its rules as published.</li>
            <li>
              Community guides and calculators only ever flagged as
              unverified, never as authoritative.
            </li>
          </ol>
          <p className="mt-4 text-xs text-gray-400">
            Tax Helper is a free educational guide, not professional tax
            advice. Always confirm the figures for your own tax year before
            relying on them.
          </p>
        </div>
      </div>
    </main>
  );
}
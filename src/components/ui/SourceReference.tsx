export interface SourceReferenceProps {
  organization: string;
  url: string;
  verifiedOn: string;
  title?: string;
  compact?: boolean;
}

function ArchiveCheckIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className ?? "h-3.5 w-3.5"}
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={2}
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2m-14 0H4m2 0h5m2 0h5"
      />
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M9 14l2 2 4-4"
      />
    </svg>
  );
}

function ExternalLinkIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className ?? "h-3 w-3"}
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={2}
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
      />
    </svg>
  );
}

export default function SourceReference({
  organization,
  url,
  title,
  compact = false,
}: SourceReferenceProps) {
  if (compact) {
    return (
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1 text-xs font-medium text-gray-600 underline underline-offset-2 transition-colors hover:text-blue-600"
      >
        {organization}
        <ExternalLinkIcon />
      </a>
    );
  }

  return (
    <div className="rounded-xl border border-gray-200/80 bg-gray-50 px-3.5 py-3">
      <div className="flex items-start gap-2.5">
        <ArchiveCheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-gray-400" />
        <div className="min-w-0 flex-1">
          <p className="text-xs font-semibold text-gray-700">
            {title ?? organization}
          </p>
          <p className="mt-0.5 text-xs text-gray-500">
            Source: {organization}
          </p>
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-1.5 inline-flex items-center gap-1 text-xs font-medium text-gray-600 underline underline-offset-2 transition-colors hover:text-blue-600"
          >
            View official source
            <ExternalLinkIcon />
          </a>
        </div>
      </div>
    </div>
  );
}
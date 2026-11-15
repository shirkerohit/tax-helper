import type { TaxEngineResult } from "@/lib/tax-engine";

interface RegimeComparisonProps {
  oldRegime: TaxEngineResult;
  newRegime: TaxEngineResult;
  recommendation: "old" | "new";
  savings: number;
  annualIncome: number;
}

function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

function CheckIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className ?? "h-5 w-5"}
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={2}
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
      />
    </svg>
  );
}

function LedgerRow({
  label,
  value,
  muted,
}: {
  label: string;
  value: string;
  muted?: boolean;
}) {
  return (
    <div className="flex items-baseline justify-between gap-4 py-1">
      <span className="text-xs text-gray-600">{label}</span>
      <span className={`text-sm tabular-nums ${muted ? "text-gray-500" : "text-gray-900"}`}>
        {value}
      </span>
    </div>
  );
}

function CalculationLedger({ result }: { result: TaxEngineResult }) {
  const hasSpecialIncome = result.specialRateIncome > 0;
  const regimeLabel = result.regime === "new" ? "New Regime" : "Old Regime";

  return (
    <details className="group rounded-xl border border-gray-200 bg-white p-4">
      <summary className="flex cursor-pointer items-center justify-between text-sm font-medium text-gray-800">
        <span>How this was calculated ({regimeLabel})</span>
        <svg
          className="h-4 w-4 text-gray-400 transition-transform group-open:rotate-180"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
        </svg>
      </summary>

      <div className="mt-3 border-t border-gray-100 pt-3">
        <LedgerRow
          label="Gross income"
          value={formatCurrency(result.grossIncome)}
        />
        {result.exemptions > 0 && (
          <LedgerRow
            label="Exemptions"
            value={`- ${formatCurrency(result.exemptions)}`}
          />
        )}
        <LedgerRow
          label="Standard deduction"
          value={`- ${formatCurrency(result.standardDeduction)}`}
        />
        {result.deductions > 0 && (
          <LedgerRow
            label="Deductions"
            value={`- ${formatCurrency(result.deductions)}`}
          />
        )}
        <LedgerRow
          label="Total income"
          value={formatCurrency(result.totalIncome)}
          muted={false}
        />

        <div className="my-2 border-t border-dashed border-gray-200" />

        <LedgerRow
          label="Slab-rate income"
          value={formatCurrency(result.normalIncome)}
        />
        <LedgerRow
          label="Slab tax"
          value={formatCurrency(result.slabTax)}
        />
        {hasSpecialIncome && (
          <>
            <LedgerRow
              label="Special-rate income"
              value={formatCurrency(result.specialRateIncome)}
            />
            <LedgerRow
              label="Special-rate tax"
              value={formatCurrency(result.specialRateTax)}
            />
          </>
        )}
        {result.rebate > 0 && (
          <LedgerRow
            label="87A rebate"
            value={`- ${formatCurrency(result.rebate)}`}
          />
        )}
        {result.marginalRelief > 0 && (
          <LedgerRow
            label="Marginal relief"
            value={`- ${formatCurrency(result.marginalRelief)}`}
          />
        )}
        {result.surcharge > 0 && (
          <LedgerRow
            label="Surcharge"
            value={formatCurrency(result.surcharge)}
          />
        )}
        {result.surchargeMarginalRelief > 0 && (
          <LedgerRow
            label="Surcharge marginal relief"
            value={`- ${formatCurrency(result.surchargeMarginalRelief)}`}
          />
        )}
        <LedgerRow label="Health & Education Cess" value={formatCurrency(result.cess)} />

        <div className="mt-2 flex items-baseline justify-between border-t border-gray-200 pt-2">
          <span className="text-sm font-semibold text-gray-800">
            Estimated tax liability
          </span>
          <span className="text-lg font-bold tabular-nums text-gray-900">
            {formatCurrency(result.grossTaxLiability)}
          </span>
        </div>

        {result.warnings.length > 0 && (
          <div className="mt-3 space-y-1.5">
            {result.warnings.map((warning) => (
              <p key={warning} className="text-xs leading-relaxed text-amber-700">
                {warning}
              </p>
            ))}
          </div>
        )}

        <p className="mt-3 text-xs text-gray-500">
          Estimate based on the {result.taxConfig.governingAct} for income in
          the {result.taxConfig.incomePeriodLabel}. Official source:{" "}
          <a
            href={result.taxConfig.source.url}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-blue-600 underline underline-offset-2"
          >
            {result.taxConfig.source.organization}
          </a>
        </p>
      </div>
    </details>
  );
}

export default function RegimeComparison({
  oldRegime,
  newRegime,
  recommendation,
  savings,
  annualIncome,
}: RegimeComparisonProps) {
  const regimes = [
    { key: "old" as const, label: "Old Regime", data: oldRegime },
    { key: "new" as const, label: "New Regime", data: newRegime },
  ];

  return (
    <div className="space-y-5">
      <div className="flex items-start gap-3 rounded-2xl border border-emerald-200 bg-emerald-50/60 p-5 sm:p-6">
        <div className="mt-0.5 flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
          <CheckIcon />
        </div>
        <div>
          <h3 className="font-semibold text-emerald-900">
            Recommended: {recommendation === "old" ? "Old" : "New"} Tax Regime
          </h3>
          <p className="mt-1 text-sm text-emerald-800">
            You save{" "}
            <span className="font-semibold tabular-nums">
              {formatCurrency(savings)}
            </span>{" "}
            in estimated tax liability by choosing the{" "}
            {recommendation === "old" ? "Old" : "New"} Tax Regime. This includes
            cess and surcharge, and applies the 87A rebate and marginal relief
            where applicable.
          </p>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {regimes.map(({ key, label, data }) => {
          const isBetter = key === recommendation;
          const effectiveRate =
            annualIncome > 0 ? (data.grossTaxLiability / annualIncome) * 100 : 0;
          return (
            <div
              key={key}
              className={`rounded-2xl border bg-white p-5 shadow-sm transition-all sm:p-6 ${
                isBetter ? "border-emerald-500 bg-emerald-50/60" : "border-gray-200"
              }`}
            >
              <div className="flex items-center justify-between">
                <h4 className="text-lg font-semibold text-gray-900">
                  {label}
                </h4>
                {isBetter && (
                  <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-700">
                    Better
                  </span>
                )}
              </div>

              <div className="mt-5 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Taxable Income</span>
                  <span className="font-medium tabular-nums text-gray-800">
                    {formatCurrency(data.totalIncome)}
                  </span>
                </div>
                <div className="flex items-center justify-between border-t border-gray-200 pt-3">
                  <span className="text-sm text-gray-600">Tax Liability</span>
                  <span
                    className={`text-xl font-bold tabular-nums ${
                      isBetter ? "text-emerald-700" : "text-gray-900"
                    }`}
                  >
                    {formatCurrency(data.grossTaxLiability)}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">
                    Effective Tax Rate
                  </span>
                  <span className="font-medium tabular-nums text-gray-800">
                    {effectiveRate.toFixed(1)}%
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <CalculationLedger result={oldRegime} />
      <CalculationLedger result={newRegime} />

      <div className="rounded-2xl border border-amber-100 bg-amber-50/60 p-4 sm:p-5">
        <p className="text-xs leading-relaxed text-amber-900">
          This is an estimate of the tax before any TDS or advance tax you have
          already paid. The 87A rebate is applied only when your total income is
          within the applicable threshold, and marginal relief follows the rule
          that tax above the threshold should not exceed the income above it.
          Special-rate income (such as capital gains) is taxed separately and
          is not covered by the rebate.
        </p>
      </div>
    </div>
  );
}
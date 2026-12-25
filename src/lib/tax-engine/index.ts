import { TaxEngineInput, TaxEngineResult } from "./types";
import { taxInSlabs } from "./slab-tax";
import { TaxPeriodConfig, SpecialRate } from "../../data/tax-years/2026-27/types";

function round(n: number): number {
  return Math.round(n);
}

function asNonNegative(n: number): number {
  return Math.max(0, n);
}

function specialTaxFor(amount: number, rate: number): number {
  return round(asNonNegative(amount) * (rate / 100));
}

function findSurchargeRate(
  taxConfig: TaxPeriodConfig,
  regime: 'old' | 'new',
  totalIncome: number,
): { rate: number; min: number } {
  const rates = taxConfig.surcharge[regime];
  const band = rates.find(
    (s) => totalIncome > s.min && (s.max === null || totalIncome <= s.max),
  );
  return { rate: band?.rate ?? 0, min: band?.min ?? 0 };
}

function baseTaxAtIncome(
  normalBaseIncome: number,
  taxConfig: TaxPeriodConfig,
  regime: 'old' | 'new',
  specialRateTax: number,
): number {
  const regimeConfig = taxConfig.regimes[regime];
  const { tax } = taxInSlabs(
    Math.max(0, normalBaseIncome),
    regimeConfig.slabs,
  );
  return tax + specialRateTax;
}

export function calculateTax(input: TaxEngineInput): TaxEngineResult {
  const { taxConfig, regime } = input;
  const regimeConfig = taxConfig.regimes[regime];

  const grossIncome = asNonNegative(input.grossIncome ?? 0);
  const exemptions = asNonNegative(input.exemptions ?? 0);
  const standardDeduction =
    input.salaried === true ? regimeConfig.standardDeduction : 0;
  const deductions = asNonNegative(input.deductions ?? 0);
  const normalIncome = asNonNegative(
    grossIncome - exemptions - standardDeduction - deductions,
  );

  const warnings: string[] = [];
  const assumptions: string[] = [];

  if (exemptions > 0) {
    assumptions.push(`Exemptions of ${exemptions} applied against gross income.`);
  }
  if (standardDeduction > 0) {
    assumptions.push(
      `${standardDeduction} standard deduction applied under the ${regime === 'new' ? 'new' : 'old'} regime.`,
    );
  }
  if (deductions > 0) {
    assumptions.push(`Deductions totalling ${deductions} applied.`);
  }

  const specialMap = new Map<string, SpecialRate>(
    taxConfig.specialRates.map((r) => [r.id, r]),
  );
  // Aggregate by rate id first: annual exemptions such as the ₹1,25,000
  // section 112A limit apply once per income type, not once per input entry.
  const specialAmounts = new Map<string, number>();
  for (const item of input.specialRateIncome ?? []) {
    const amount = asNonNegative(item.amount);
    if (amount <= 0) continue;
    specialAmounts.set(
      item.specialRateId,
      (specialAmounts.get(item.specialRateId) ?? 0) + amount,
    );
  }
  const specialItems = Array.from(specialAmounts, ([specialRateId, amount]) => ({
    specialRateId,
    amount,
  }));
  let specialRateIncomeTotal = 0;
  let specialRateTax = 0;
  let specialRateExcludedFromRebate = 0;
  for (const item of specialItems) {
    const special = specialMap.get(item.specialRateId);
    if (!special) {
      warnings.push(
        `Unknown special-rate income type "${item.specialRateId}" was ignored.`,
      );
      continue;
    }
    const amount = asNonNegative(item.amount);
    const exemptible = special.exemption ?? 0;
    const taxable = Math.max(0, amount - exemptible);
    specialRateIncomeTotal += amount;
    const itemTax = specialTaxFor(taxable, special.rate);
    specialRateTax += itemTax;
    if (special.rebateExcluded) {
      specialRateExcludedFromRebate += itemTax;
    }
    assumptions.push(
      `${amount} taxed at the special rate of ${special.rate}% (${special.id})${exemptible > 0 ? ` after an exemption of ${exemptible}` : ''}.`,
    );
  }

  const totalIncome = normalIncome + specialRateIncomeTotal;

  const { breakdown, tax: slabTax } = taxInSlabs(normalIncome, regimeConfig.slabs);

  let rebate = 0;
  if (regimeConfig.rebate && totalIncome <= regimeConfig.rebate.threshold) {
    if (regimeConfig.rebate.excludeSpecialRate) {
      rebate = Math.min(slabTax, regimeConfig.rebate.maximum);
      if (specialItems.length > 0) {
        warnings.push(
          'The 87A rebate under the new regime applies only to slab-rate income and has not been applied against the special-rate income in this estimate.',
        );
      }
      if (rebate > 0) {
        assumptions.push(
          `87A rebate of ${rebate} applied (up to ${regimeConfig.rebate.maximum} for total income up to ${regimeConfig.rebate.threshold}).`,
        );
      }
    } else {
      const eligible =
        slabTax + specialRateTax - specialRateExcludedFromRebate;
      rebate = Math.min(Math.max(0, eligible), regimeConfig.rebate.maximum);
      if (specialItems.length > 0 && specialRateExcludedFromRebate > 0) {
        warnings.push(
          'The old-regime 87A rebate has not been applied against long-term capital gains or other special-rate income excluded from the rebate; verify the applicable rules.',
        );
      }
      if (rebate > 0) {
        assumptions.push(
          `87A rebate of ${rebate} applied (up to ${regimeConfig.rebate.maximum} for total income up to ${regimeConfig.rebate.threshold}).`,
        );
      }
    }
  }

  let marginalRelief = 0;
  if (
    regimeConfig.marginalRelief &&
    totalIncome > regimeConfig.marginalRelief.threshold
  ) {
    if (specialItems.length > 0) {
      warnings.push(
        'Marginal relief around the rebate threshold has not been applied because special-rate income is present; verify the treatment with the applicable official computation rules.',
      );
    } else {
      const incomeAbove = totalIncome - regimeConfig.marginalRelief.threshold;
      marginalRelief = Math.max(0, slabTax - incomeAbove);
      if (marginalRelief > 0) {
        assumptions.push(
          `Marginal relief of ${marginalRelief} applied so tax does not exceed income above ${regimeConfig.marginalRelief.threshold}.`,
        );
      }
    }
  }

  const baseTax = Math.max(0, slabTax + specialRateTax - rebate - marginalRelief);

  const { rate: surchargeRate, min: surchargeThreshold } = findSurchargeRate(
    taxConfig,
    regime,
    totalIncome,
  );
  let surcharge = round(baseTax * (surchargeRate / 100));

  let surchargeMarginalRelief = 0;
  if (surchargeRate > 0 && surchargeThreshold > 0) {
    const capBaseTax = baseTaxAtIncome(
      surchargeThreshold - specialRateIncomeTotal,
      taxConfig,
      regime,
      specialRateTax,
    );
    const cap = capBaseTax + (totalIncome - surchargeThreshold);
    const beforeRelief = baseTax + surcharge;
    if (beforeRelief > cap) {
      const relief = beforeRelief - cap;
      surchargeMarginalRelief = Math.min(surcharge, round(relief));
      surcharge = Math.max(0, surcharge - surchargeMarginalRelief);
      if (surchargeMarginalRelief > 0) {
        assumptions.push(
          `Surcharge marginal relief of ${surchargeMarginalRelief} limited the surcharge near the ${surchargeThreshold} threshold.`,
        );
      }
    }
  }

  if (specialItems.length > 0 && totalIncome > 20000000) {
    warnings.push(
      'The enhanced surcharge (25% or more) is capped at 15% on tax from certain capital gains and dividend income. This estimate applies the standard surcharge; verify against the applicable rules.',
    );
  }

  const cess = round((baseTax + surcharge) * taxConfig.cessRate);
  const grossTaxLiability = baseTax + surcharge + cess;

  const tds = asNonNegative(input.tds ?? 0);
  const tcs = asNonNegative(input.tcs ?? 0);
  const advanceTax = asNonNegative(input.advanceTax ?? 0);
  const otherPrepaid = asNonNegative(input.otherPrepaid ?? 0);
  const totalPrepaid = tds + tcs + advanceTax + otherPrepaid;

  const finalTaxPayable = Math.max(0, grossTaxLiability - totalPrepaid);
  const refund = Math.max(0, totalPrepaid - grossTaxLiability);

  if (grossTaxLiability > 0) {
    assumptions.push(
      `Health and Education Cess of ${cess} applied at ${taxConfig.cessRate * 100}%.`,
    );
  }
  if (totalPrepaid > 0) {
    assumptions.push(`Prepaid tax of ${totalPrepaid} credited against the liability.`);
  }

  return {
    grossIncome,
    exemptions,
    standardDeduction,
    deductions,
    totalIncome,
    normalIncome,
    specialRateIncome: specialRateIncomeTotal,
    slabBreakdown: breakdown,
    slabTax,
    specialRateTax,
    rebate,
    marginalRelief,
    surcharge,
    surchargeMarginalRelief,
    cess,
    grossTaxLiability,
    tds,
    tcs,
    advanceTax,
    otherPrepaid,
    totalPrepaid,
    finalTaxPayable,
    refund,
    assumptions,
    warnings,
    sources: [
      {
        organization: taxConfig.source.organization,
        url: taxConfig.source.url,
      },
    ],
    taxConfig,
    regime,
  };
}

export { taxInSlabs } from "./slab-tax";
export * from "./types";
import { TaxSlab } from "../../data/tax-years/2026-27/types";
import { SlabBreakdownRow } from "./types";

export function taxInSlabs(
  income: number,
  slabs: TaxSlab[],
): { breakdown: SlabBreakdownRow[]; tax: number } {
  let tax = 0;
  const breakdown: SlabBreakdownRow[] = [];

  for (const slab of slabs) {
    if (income <= slab.min) {
      breakdown.push({ min: slab.min, max: slab.max, rate: slab.rate, taxable: 0, tax: 0 });
      continue;
    }
    const upper = slab.max ?? Infinity;
    const taxableInSlab = Math.min(income, upper) - slab.min;
    const taxableTax = Math.round(taxableInSlab * (slab.rate / 100));
    tax += taxableTax;
    breakdown.push({
      min: slab.min,
      max: slab.max,
      rate: slab.rate,
      taxable: taxableInSlab,
      tax: taxableTax,
    });
  }

  return { breakdown, tax };
}
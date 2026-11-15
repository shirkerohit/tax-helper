import { TaxPeriodConfig } from "../../data/tax-years/2026-27/types";

interface SpecialRateIncomeItem {
  specialRateId: string;
  amount: number;
}

export interface TaxEngineInput {
  taxConfig: TaxPeriodConfig;
  regime: 'old' | 'new';
  grossIncome: number;
  exemptions?: number;
  deductions?: number;
  salaried?: boolean;
  specialRateIncome?: SpecialRateIncomeItem[];
  tds?: number;
  tcs?: number;
  advanceTax?: number;
  otherPrepaid?: number;
}

export interface SlabBreakdownRow {
  min: number;
  max: number | null;
  rate: number;
  taxable: number;
  tax: number;
}

export interface TaxEngineResult {
  grossIncome: number;
  exemptions: number;
  standardDeduction: number;
  deductions: number;
  totalIncome: number;
  normalIncome: number;
  specialRateIncome: number;
  slabBreakdown: SlabBreakdownRow[];
  slabTax: number;
  specialRateTax: number;
  rebate: number;
  marginalRelief: number;
  surcharge: number;
  surchargeMarginalRelief: number;
  cess: number;
  grossTaxLiability: number;
  tds: number;
  tcs: number;
  advanceTax: number;
  otherPrepaid: number;
  totalPrepaid: number;
  finalTaxPayable: number;
  refund: number;
  assumptions: string[];
  warnings: string[];
  sources: Array<{ organization: string; url: string }>;
  taxConfig: TaxPeriodConfig;
  regime: 'old' | 'new';
}
import { TaxPeriodConfig } from './types';
import { incomeTaxSlabsSource } from './sources';

const ay2026_27Slabs = {
  new: [
    { min: 0, max: 400000, rate: 0, regime: 'new' as const },
    { min: 400000, max: 800000, rate: 5, regime: 'new' as const },
    { min: 800000, max: 1200000, rate: 10, regime: 'new' as const },
    { min: 1200000, max: 1600000, rate: 15, regime: 'new' as const },
    { min: 1600000, max: 2000000, rate: 20, regime: 'new' as const },
    { min: 2000000, max: 2400000, rate: 25, regime: 'new' as const },
    { min: 2400000, max: null, rate: 30, regime: 'new' as const },
  ],
  old: [
    { min: 0, max: 250000, rate: 0, regime: 'old' as const },
    { min: 250000, max: 500000, rate: 5, regime: 'old' as const },
    { min: 500000, max: 1000000, rate: 20, regime: 'old' as const },
    { min: 1000000, max: null, rate: 30, regime: 'old' as const },
  ],
};

const newRegimeSurcharge = [
  { min: 0, max: 5000000, rate: 0 },
  { min: 5000000, max: 10000000, rate: 10 },
  { min: 10000000, max: 20000000, rate: 15 },
  { min: 20000000, max: 50000000, rate: 25 },
  { min: 50000000, max: null, rate: 25 },
];

const oldRegimeSurcharge = [
  { min: 0, max: 5000000, rate: 0 },
  { min: 5000000, max: 10000000, rate: 10 },
  { min: 10000000, max: 20000000, rate: 15 },
  { min: 20000000, max: 50000000, rate: 25 },
  { min: 50000000, max: null, rate: 37 },
];

const specialRates = [
  {
    id: 'stcg-equity',
    label: 'Short-term capital gains on listed equity shares or units (section 111A)',
    rate: 20,
    rebateExcluded: true,
  },
  {
    id: 'ltcg-equity',
    label: 'Long-term capital gains on listed equity shares or units (section 112A)',
    rate: 12.5,
    rebateExcluded: true,
    exemption: 125000,
  },
  {
    id: 'ltcg-other',
    label: 'Long-term capital gains on other assets (section 112)',
    rate: 12.5,
    rebateExcluded: true,
    note: 'Default 12.5% without indexation. But resident individuals and HUFs selling land or building acquired before 23 July 2024 may instead pay 20% with indexation, whichever is lower; and debt mutual funds acquired on or after 1 April 2023 are taxed at your slab rate, not here. See the applicable asset and section before relying on this rate.',
  },
  {
    id: 'lottery-winnings',
    label: 'Lottery, crossword puzzle, betting and gambling winnings',
    rate: 30,
    rebateExcluded: true,
  },
];

export const ay2026_27: TaxPeriodConfig = {
  id: 'AY-2026-27',
  ruleId: 'tax-period-ay-2026-27',
  kind: 'assessment-year',
  label: 'Assessment Year 2026-27',
  incomePeriodLabel: 'Financial Year 2025-26',
  period: { start: '2025-04-01', end: '2026-03-31' },
  governingAct: 'Income-tax Act, 1961',
  effectiveFrom: '2025-04-01',
  effectiveTo: null,
  defaultRegime: 'new',
  cessRate: 0.04,
  regimes: {
    new: {
      slabs: ay2026_27Slabs.new,
      standardDeduction: 75000,
      rebate: {
        threshold: 1200000,
        maximum: 60000,
        excludeSpecialRate: true,
      },
      marginalRelief: {
        threshold: 1200000,
      },
    },
    old: {
      slabs: ay2026_27Slabs.old,
      standardDeduction: 50000,
      rebate: {
        threshold: 500000,
        maximum: 12500,
        excludeSpecialRate: false,
      },
    },
  },
  surcharge: {
    new: newRegimeSurcharge,
    old: oldRegimeSurcharge,
  },
  specialRates,
  source: incomeTaxSlabsSource,
};

export const ty2026_27: TaxPeriodConfig = {
  id: 'TY-2026-27',
  ruleId: 'tax-period-ty-2026-27',
  kind: 'tax-year',
  label: 'Tax Year 2026-27',
  incomePeriodLabel: 'Tax Year 2026-27',
  period: { start: '2026-04-01', end: '2027-03-31' },
  governingAct: 'Income-tax Act, 2025',
  effectiveFrom: '2026-04-01',
  effectiveTo: null,
  defaultRegime: 'new',
  cessRate: 0.04,
  regimes: {
    new: {
      slabs: ay2026_27Slabs.new,
      standardDeduction: 75000,
      rebate: {
        threshold: 1200000,
        maximum: 60000,
        excludeSpecialRate: true,
      },
      marginalRelief: {
        threshold: 1200000,
      },
    },
    old: {
      slabs: ay2026_27Slabs.old,
      standardDeduction: 50000,
      rebate: {
        threshold: 500000,
        maximum: 12500,
        excludeSpecialRate: false,
      },
    },
  },
  surcharge: {
    new: newRegimeSurcharge,
    old: oldRegimeSurcharge,
  },
  specialRates,
  source: incomeTaxSlabsSource,
};

export const taxPeriods: TaxPeriodConfig[] = [ay2026_27, ty2026_27];

// The current tax year for a 2026-27 launch. Both periods use the same slab
// structure after Budget 2026, but the governing Act and period differ.
export const activeTaxPeriod: TaxPeriodConfig = ty2026_27;
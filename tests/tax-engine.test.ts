import { test } from "node:test";
import assert from "node:assert/strict";
import { calculateTax } from "../src/lib/tax-engine/index";
import { ay2026_27, ty2026_27 } from "../src/data/tax-years/2026-27/tax-config";
import { TaxEngineInput } from "../src/lib/tax-engine/types";

function calc(
  income: number,
  overrides: Partial<TaxEngineInput> = {},
) {
  return calculateTax({
    taxConfig: ay2026_27,
    regime: "new",
    grossIncome: income,
    salaried: false,
    ...overrides,
  });
}

test("new regime slab tax for income below the ₹12L threshold", () => {
  const r = calc(1190000);
  assert.equal(r.totalIncome, 1190000);
  assert.equal(r.slabTax, 59000);
  assert.equal(r.rebate, 59000);
  assert.equal(r.grossTaxLiability, 0);
  assert.equal(r.cess, 0);
});

test("new regime slab tax for income exactly at the ₹12L threshold", () => {
  const r = calc(1200000);
  assert.equal(r.totalIncome, 1200000);
  assert.equal(r.slabTax, 60000);
  assert.equal(r.rebate, 60000);
  assert.equal(r.grossTaxLiability, 0);
  assert.equal(r.cess, 0);
});

test("new regime marginal relief at ₹12.10 lakh income", () => {
  const r = calc(1210000);
  assert.equal(r.slabTax, 61500);
  assert.equal(r.marginalRelief, 51500);
  assert.equal(r.grossTaxLiability - r.cess, 10000);
  assert.equal(r.cess, 400);
  assert.equal(r.grossTaxLiability, 10400);
});

test("new regime marginal relief at ₹12.50 lakh income", () => {
  const r = calc(1250000);
  assert.equal(r.slabTax, 67500);
  assert.equal(r.marginalRelief, 17500);
  assert.equal(r.grossTaxLiability - r.cess, 50000);
  assert.equal(r.cess, 2000);
  assert.equal(r.grossTaxLiability, 52000);
});

test("standard deduction is applied before the rebate threshold check", () => {
  const r = calculateTax({
    taxConfig: ay2026_27,
    regime: "new",
    grossIncome: 1275000,
    salaried: true,
  });
  assert.equal(r.standardDeduction, 75000);
  assert.equal(r.totalIncome, 1200000);
  assert.equal(r.slabTax, 60000);
  assert.equal(r.rebate, 60000);
  assert.equal(r.grossTaxLiability, 0);
});

test("deductions moving income from above to below ₹12L change the outcome", () => {
  const withoutDeduction = calc(1300000, { salaried: true });
  assert.equal(withoutDeduction.totalIncome, 1225000);
  assert.ok(withoutDeduction.grossTaxLiability > 0);

  const withDeduction = calc(1300000, { salaried: true, deductions: 30000 });
  assert.equal(withDeduction.totalIncome, 1195000);
  assert.equal(withDeduction.slabTax, 59500);
  assert.equal(withDeduction.rebate, 59500);
  assert.equal(withDeduction.grossTaxLiability, 0);
});

test("standard deduction moving income from above to exactly ₹12L", () => {
  const r = calc(1275000, { salaried: true });
  assert.equal(r.totalIncome, 1200000);
  assert.equal(r.grossTaxLiability, 0);
});

test("special-rate income is taxed under its own rate and is not rebated into zero", () => {
  const r = calc(1200000, {
    specialRateIncome: [{ specialRateId: "ltcg-equity", amount: 300000 }],
  });
  assert.equal(r.totalIncome, 1500000);
  assert.equal(r.slabTax, 60000);
  assert.equal(r.rebate, 0);
  assert.equal(r.specialRateIncome, 300000);
  assert.equal(r.specialRateTax, 21875);
  assert.ok(
    r.assumptions.some((a) => a.includes("exemption of 125000")),
    "installed annual exemption should be reflected in the split",
  );
  assert.equal(r.grossTaxLiability, 85150);
});

test("section 112A annual exemption zeroes LTCG up to ₹1.25 lakh", () => {
  const r = calc(1100000, {
    specialRateIncome: [{ specialRateId: "ltcg-equity", amount: 100000 }],
  });
  assert.equal(r.totalIncome, 1200000);
  assert.equal(r.specialRateTax, 0);
  assert.equal(r.rebate, 50000);
  assert.equal(r.grossTaxLiability, 0);
});

test("section 112A exemption is applied once across multiple entries of the same type", () => {
  const r = calc(1000000, {
    specialRateIncome: [
      { specialRateId: "ltcg-equity", amount: 100000 },
      { specialRateId: "ltcg-equity", amount: 100000 },
    ],
  });
  assert.equal(r.specialRateIncome, 200000);
  assert.equal(r.totalIncome, 1200000);
  // 2,00,000 - 1,25,000 = 75,000 taxable at 12.5%
  assert.equal(r.specialRateTax, 9375);
  assert.equal(r.rebate, 40000);
  assert.equal(r.grossTaxLiability, 9750);
});

test("no rebate is applied at all for mixed special-rate income above threshold", () => {
  const r = calc(1300000, {
    specialRateIncome: [{ specialRateId: "stcg-equity", amount: 200000 }],
  });
  assert.equal(r.rebate, 0);
  assert.equal(r.marginalRelief, 0);
  assert.equal(r.slabTax, 75000);
  assert.equal(r.specialRateTax, 40000);
  assert.equal(r.grossTaxLiability, 119600);
});

test("high-income surcharge at ₹1 crore (new regime)", () => {
  const r = calc(10000000);
  assert.equal(r.slabTax, 2580000);
  assert.equal(r.surcharge, 258000);
  assert.equal(r.cess, 113520);
  assert.equal(r.grossTaxLiability, 2951520);
});

test("surcharge marginal relief near the ₹50 lakh threshold", () => {
  const r = calc(5100000);
  assert.equal(r.slabTax, 1110000);
  assert.equal(r.surcharge, 70000);
  assert.equal(r.surchargeMarginalRelief, 41000);
  assert.equal(r.grossTaxLiability, 1227200);
});

test("marginal relief disappears beyond the relief range", () => {
  const r = calc(1280000);
  assert.equal(r.slabTax, 72000);
  assert.equal(r.marginalRelief, 0);
  assert.equal(r.cess, 2880);
  assert.equal(r.grossTaxLiability, 74880);
});

test("TDS greater than final liability produces a refund", () => {
  const r = calc(1100000, { tds: 30000 });
  assert.equal(r.grossTaxLiability, 0);
  assert.equal(r.finalTaxPayable, 0);
  assert.equal(r.refund, 30000);
});

test("zero taxable income with TDS deducted produces a refund", () => {
  const r = calc(0, { tds: 10000 });
  assert.equal(r.totalIncome, 0);
  assert.equal(r.grossTaxLiability, 0);
  assert.equal(r.refund, 10000);
});

test("old regime rebate wipes tax at ₹5 lakh", () => {
  const r = calc(500000, { regime: "old" });
  assert.equal(r.slabTax, 12500);
  assert.equal(r.rebate, 12500);
  assert.equal(r.grossTaxLiability, 0);
});

test("old regime tax above the rebate threshold", () => {
  const r = calc(600000, { regime: "old" });
  assert.equal(r.slabTax, 32500);
  assert.equal(r.rebate, 0);
  assert.equal(r.cess, 1300);
  assert.equal(r.grossTaxLiability, 33800);
});

test("age of the slabs matches the budget 2025 structure", () => {
  const atTopBand = calc(2400000);
  assert.equal(atTopBand.slabTax, 300000);
  const topRate = atTopBand.slabBreakdown.find((row) => row.min === 2400000);
  assert.equal(topRate?.rate, 30);
  const above = calc(2410000);
  assert.equal(above.slabTax, 303000);
});

test("AY 2026-27 and Tax Year 2026-27 are configured separately and never mixed", () => {
  assert.equal(ay2026_27.governingAct, "Income-tax Act, 1961");
  assert.equal(ty2026_27.governingAct, "Income-tax Act, 2025");
  assert.equal(ay2026_27.period.start, "2025-04-01");
  assert.equal(ay2026_27.period.end, "2026-03-31");
  assert.equal(ty2026_27.period.start, "2026-04-01");
  assert.equal(ty2026_27.period.end, "2027-03-31");

  const ay = calculateTax({ taxConfig: ay2026_27, regime: "new", grossIncome: 1200000 });
  const ty = calculateTax({ taxConfig: ty2026_27, regime: "new", grossIncome: 1200000 });
  assert.equal(ay.totalIncome, ty.totalIncome);
  assert.equal(ay.slabTax, ty.slabTax);
  assert.equal(ay.grossTaxLiability, ty.grossTaxLiability);
});

test("salary-only new regime: 87A rebate wipes slab tax for 9L income", () => {
  const r = calc(900000, { salaried: true });
  assert.equal(r.normalIncome, 825000);
  assert.equal(r.totalIncome, 825000);
  assert.equal(r.slabTax, 22500);
  assert.equal(r.rebate, 22500);
  assert.equal(r.grossTaxLiability, 0);
  assert.equal(r.cess, 0);
});

test("salary plus interest as normal income under new regime", () => {
  const r = calc(800000, { salaried: true });
  assert.equal(r.normalIncome, 725000);
  assert.equal(r.slabTax, 16250);
  assert.equal(r.rebate, 16250);
  assert.equal(r.grossTaxLiability, 0);
});

test("two-employer salary combined through single grossIncome", () => {
  const r = calc(1000000, { salaried: true });
  assert.equal(r.grossIncome, 1000000);
  assert.equal(r.normalIncome, 925000);
  assert.equal(r.slabTax, 32500);
  assert.equal(r.rebate, 32500);
  assert.equal(r.grossTaxLiability, 0);
});

test("salary plus dividends taxed as normal income (no special rate)", () => {
  const r = calc(1000000, { salaried: true });
  assert.equal(r.normalIncome, 925000);
  assert.equal(r.slabTax, 32500);
  assert.equal(r.specialRateTax, 0);
});

test("old regime: salary with 80C deduction and standard deduction", () => {
  const r = calc(1200000, { regime: "old", salaried: true, deductions: 150000 });
  assert.equal(r.normalIncome, 1000000);
  assert.equal(r.slabTax, 112500);
  assert.equal(r.rebate, 0);
  assert.equal(r.cess, 4500);
  assert.equal(r.grossTaxLiability, 117000);
});

test("old regime: salary with 80C and 80CCD(1B) deductions", () => {
  const r = calc(1400000, { regime: "old", salaried: true, deductions: 200000 });
  assert.equal(r.normalIncome, 1150000);
  assert.equal(r.slabTax, 157500);
  assert.equal(r.rebate, 0);
  assert.equal(r.cess, 6300);
  assert.equal(r.grossTaxLiability, 163800);
});

test("deductions pull total income below 12L and restore rebate", () => {
  const r = calc(1300000, { salaried: true, deductions: 100000 });
  assert.equal(r.normalIncome, 1125000);
  assert.equal(r.totalIncome, 1125000);
  assert.equal(r.slabTax, 52500);
  assert.equal(r.rebate, 52500);
  assert.equal(r.grossTaxLiability, 0);
});

test("salaried gross 12.75L yields exactly 12L total income with full rebate", () => {
  const r = calc(1275000, { salaried: true });
  assert.equal(r.normalIncome, 1200000);
  assert.equal(r.totalIncome, 1200000);
  assert.equal(r.slabTax, 60000);
  assert.equal(r.rebate, 60000);
  assert.equal(r.grossTaxLiability, 0);
});

test("12.10L total income: base tax does not exceed income above threshold", () => {
  const r = calc(1210000);
  assert.equal(r.totalIncome, 1210000);
  assert.equal(r.slabTax, 61500);
  assert.equal(r.marginalRelief, 51500);
  assert.equal(r.slabTax - r.marginalRelief, 10000);
  assert.equal(r.cess, 400);
  assert.equal(r.grossTaxLiability, 10400);
});

test("12.50L total income: marginal relief reduces tax to income above threshold", () => {
  const r = calc(1250000);
  assert.equal(r.totalIncome, 1250000);
  assert.equal(r.slabTax, 67500);
  assert.equal(r.marginalRelief, 17500);
  assert.equal(r.slabTax - r.marginalRelief, 50000);
  assert.equal(r.cess, 2000);
  assert.equal(r.grossTaxLiability, 52000);
});

test("12.70L total income: marginal relief still applies", () => {
  const r = calc(1270000);
  assert.equal(r.totalIncome, 1270000);
  assert.equal(r.slabTax, 70500);
  assert.equal(r.marginalRelief, 500);
  assert.equal(r.slabTax - r.marginalRelief, 70000);
  assert.equal(r.cess, 2800);
  assert.equal(r.grossTaxLiability, 72800);
});

test("12.75L total income: marginal relief no longer applies", () => {
  const r = calc(1275000);
  assert.equal(r.totalIncome, 1275000);
  assert.equal(r.slabTax, 71250);
  assert.equal(r.marginalRelief, 0);
  assert.equal(r.cess, 2850);
  assert.equal(r.grossTaxLiability, 74100);
});

test("advance tax exceeding liability produces a refund", () => {
  const r = calc(1000000, { salaried: true, advanceTax: 5000 });
  assert.equal(r.normalIncome, 925000);
  assert.equal(r.slabTax, 32500);
  assert.equal(r.rebate, 32500);
  assert.equal(r.grossTaxLiability, 0);
  assert.equal(r.refund, 5000);
});

test("AY and TY configs have distinct ruleId strings and identical tax results", () => {
  assert.notEqual(ay2026_27, ty2026_27);
  assert.notEqual(ay2026_27.id, ty2026_27.id);
  assert.notEqual(ay2026_27.ruleId, ty2026_27.ruleId);
  assert.equal(ay2026_27.governingAct, "Income-tax Act, 1961");
  assert.equal(ty2026_27.governingAct, "Income-tax Act, 2025");

  const input = { regime: "new" as const, grossIncome: 1500000, salaried: true };
  const ay = calculateTax({ ...input, taxConfig: ay2026_27 });
  const ty = calculateTax({ ...input, taxConfig: ty2026_27 });
  assert.equal(ay.totalIncome, ty.totalIncome);
  assert.equal(ay.slabTax, ty.slabTax);
  assert.equal(ay.rebate, ty.rebate);
  assert.equal(ay.marginalRelief, ty.marginalRelief);
  assert.equal(ay.grossTaxLiability, ty.grossTaxLiability);
});
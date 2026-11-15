import { TaxTerm } from './types';
import {
  incomeTaxDeptSource,
  section80CSource,
  section80DSource,
  section80CCDSource,
  hraExemptionSource,
  form16Source,
  aisSource,
  form26ASSource,
  itrFormsSource,
  panSource,
  aadhaarSource,
  eVerificationSource,
  capitalGainsSource,
  section80GSource,
  section24Source,
  form10IEASource,
  taxYearRegimeSource,
} from './sources';

export const terminology: TaxTerm[] = [
  {
    id: 'income-tax',
    title: 'Income Tax',
    simpleExplanation:
      'Income tax is a direct tax the Government of India levies on the income you earn in a year. You report that income in a return, and tax is computed on the taxable part of it based on slabs and rules in force for that year.',
    whyItMatters:
      'Almost everything in this app is about figuring out how much income tax you owe and whether it matches what was already deducted.',
    appliesTo: ['Salaried individuals', 'Self-employed individuals', 'Anyone earning income'],
    whereWillYouSeeIt: 'In your payslip, Form 16, the e-filing portal, and in the tax savings shown by calculators.',
    whatShouldYouDo: 'Know your taxable income for the year and confirm the tax deducted from it against your actual liability while filing.',
    category: 'fundamentals',
    applicableTaxPeriod: 'Every financial year and every assessment year.',
    source: incomeTaxDeptSource,
  },
  {
    id: 'financial-year',
    title: 'Financial Year (FY)',
    simpleExplanation:
      'The financial year is the 12-month period from 1 April to 31 March in which you earn income. Income of FY 2025-26 is taxed in AY 2026-27.',
    whyItMatters:
      'Income belongs to the financial year in which it is earned, and that determines the rules that apply to it.',
    appliesTo: ['All taxpayers'],
    whereWillYouSeeIt: 'Payslips, Form 16 (FY column), bank interest certificates, and investment statements.',
    whatShouldYouDo: 'Match your income documents to the correct financial year, not the calendar year.',
    category: 'fundamentals',
    applicableTaxPeriod: 'FY 2025-26 (1 Apr 2025 to 31 Mar 2026) for AY 2026-27.',
    comparisonId: 'fy-ty-ay',
    source: incomeTaxDeptSource,
  },
  {
    id: 'assessment-year',
    title: 'Assessment Year (AY)',
    simpleExplanation:
      'The assessment year is the year in which the income of the previous financial year is assessed. Income earned in FY 2025-26 is assessed in AY 2026-27 (1 Apr 2026 to 31 Mar 2027).',
    whyItMatters:
      'ITR forms and the e-filing portal are labelled by assessment year, so you must select the right one while filing.',
    appliesTo: ['All taxpayers'],
    whereWillYouSeeIt: 'ITR forms, e-filing portal dropdowns, tax notices, and Form 16.',
    whatShouldYouDo: 'File the return for AY 2026-27 when reporting income earned in FY 2025-26.',
    category: 'fundamentals',
    applicableTaxPeriod: 'AY 2026-27 (1 Apr 2026 to 31 Mar 2027).',
    comparisonId: 'fy-ty-ay',
    source: incomeTaxDeptSource,
  },
  {
    id: 'tax-year',
    title: 'Tax Year (TY)',
    simpleExplanation:
      'Under the Income-tax Act, 2025, the tax year is a single concept that replaces the previous year concept. Income earned in Tax Year 2026-27 (1 Apr 2026 to 31 Mar 2027) is assessed in the same tax year. The separate assessment-year concept is discontinued under the new law.',
    whyItMatters:
      'Under the new law you earn income and are assessed in the same period, so the previous-year-and-assessment-year pairing of the 1961 Act no longer applies. Returns under the 1961 Act (through AY 2026-27) continue to use the assessment year; from Tax Year 2026-27 the new Act applies.',
    appliesTo: ['All taxpayers'],
    whereWillYouSeeIt: 'New forms and income tax communications issued from Tax Year 2026-27 onwards.',
    whatShouldYouDo: 'Understand the boundary is the income year beginning 1 April 2026. Income of FY 2025-26 is still filed as AY 2026-27 under the 1961 Act; income earned from 1 April 2026 is assessed in the same Tax Year 2026-27 under the new Act.',
    category: 'fundamentals',
    applicableTaxPeriod: 'TY 2026-27 (1 Apr 2026 to 31 Mar 2027) onwards.',
    comparisonId: 'fy-ty-ay',
    source: taxYearRegimeSource,
  },
  {
    id: 'previous-year',
    title: 'Previous Year',
    simpleExplanation:
      'The previous year is the financial year just before the assessment year, in which income is actually earned. For AY 2026-27, the previous year is FY 2025-26.',
    whyItMatters:
      'The definitive rule in the old law is that income of the previous year is taxed in the following assessment year.',
    appliesTo: ['All taxpayers'],
    whereWillYouSeeIt: 'Old tax law texts, notices, and older e-filing help articles.',
    whatShouldYouDo: 'Treat Previous Year and Financial Year as the same 1 April to 31 March period.',
    category: 'fundamentals',
    applicableTaxPeriod: 'Terms used through AY 2026-27 under the Income-tax Act, 1961.',
    comparisonId: 'fy-ty-ay',
    source: incomeTaxDeptSource,
  },
  {
    id: 'heads-of-income',
    title: 'Heads of Income',
    simpleExplanation:
      'Income is grouped into heads before you add it up: Income from Salary, House Property, Business or Profession, Capital Gains, and Other Sources. Each head has its own rules.',
    whyItMatters:
      'The ITR requires you to report income head by head, and tax treatment differs for each.',
    appliesTo: ['All taxpayers'],
    whereWillYouSeeIt: 'ITR schedules (such as salary, house property, and capital gains schedules) and the e-filing portal prefill.',
    whatShouldYouDo: 'Categorise every income you have into its correct head while filling the return.',
    category: 'fundamentals',
    applicableTaxPeriod: 'Current regime for AY 2026-27; heads are regrouped under the Income-tax Act, 2025 from TY 2026-27.',
    source: incomeTaxDeptSource,
  },
  {
    id: 'gross-total-income',
    title: 'Gross Total Income',
    simpleExplanation:
      'Gross Total Income is the sum of your income across all heads before subtracting Chapter VI-A deductions such as 80C.',
    whyItMatters:
      'It is the number you start from when applying deductions to arrive at taxable income.',
    appliesTo: ['All taxpayers'],
    whereWillYouSeeIt: 'In the ITR computation and in the summary sheet of your tax filing.',
    whatShouldYouDo: 'Verify it matches the sum of your income-head values in the return.',
    category: 'fundamentals',
    applicableTaxPeriod: 'Applies every year; defined in the Income-tax Act, 1961.',
    source: incomeTaxDeptSource,
  },
  {
    id: 'taxable-income',
    title: 'Taxable Income',
    simpleExplanation:
      'Taxable income is the part of your income on which tax is actually computed, after subtracting exemptions, standard deduction, and eligible deductions from gross income.',
    whyItMatters:
      'The slab tax is computed on taxable income, so this is the number that drives your tax bill.',
    appliesTo: ['All taxpayers'],
    whereWillYouSeeIt: 'Regime-comparison results, ITR computations, and tax calculators.',
    whatShouldYouDo: 'Confirm your taxable income is correct before relying on any tax estimate.',
    category: 'fundamentals',
    applicableTaxPeriod: 'Every year, computed under the applicable rules of that year.',
    source: incomeTaxDeptSource,
  },
  {
    id: 'residential-status',
    title: 'Residential Status',
    simpleExplanation:
      'Your residency in India for tax purposes (resident or non-resident) decides which of your global incomes are taxed in India. Most salaried people who live in India are resident but ordinarily resident.',
    whyItMatters:
      'If you moved abroad, held foreign accounts, or earned outside India, your residential status changes what you must report.',
    appliesTo: ['Individuals who lived abroad', 'NRIs with Indian income', 'People with foreign assets or income'],
    whereWillYouSeeIt: 'ITR asks for your residential status and days of stay in India.',
    whatShouldYouDo: 'Answer the residency questions correctly; keep a note of your days of stay in India.',
    category: 'fundamentals',
    applicableTaxPeriod: 'Determined separately for each financial year.',
    source: incomeTaxDeptSource,
  },
  {
    id: 'assessee',
    title: 'Assessee',
    simpleExplanation:
      'An assessee is any person who is liable to pay tax or file a return, including individuals, firms, and companies.',
    whyItMatters:
      'Tax notices and forms address the assessee, usually identified by PAN and assessment year.',
    appliesTo: ['All taxpayers'],
    whereWillYouSeeIt: 'Tax notices, Form 16, and ITR acknowledgements.',
    whatShouldYouDo: 'Ensure your details (name, PAN, communication) are consistent in every document.',
    category: 'fundamentals',
    applicableTaxPeriod: 'Every year.',
    source: incomeTaxDeptSource,
  },
  {
    id: 'exemption',
    title: 'Exemption',
    simpleExplanation:
      'An exemption is income that is simply not counted as taxable income at all, such as the exempt portion of HRA or LTA under the old regime.',
    whyItMatters:
      'Exempt income reduces your taxable income from the start, so you never pay tax on it.',
    appliesTo: ['Salaried individuals', 'Anyone with exempt income such as tax-free interest or LTCG within limits'],
    whereWillYouSeeIt: 'Salary slips and exemptions supported by proof, and the exemption schedule in the ITR.',
    whatShouldYouDo: 'Keep proof for every exemption you claim; the exempt amount is subtracted before deductions.',
    category: 'relief',
    applicableTaxPeriod: 'Different exemptions apply in the old and new regimes for AY 2026-27.',
    comparisonId: 'exemption-deduction-rebate',
    source: incomeTaxDeptSource,
  },
  {
    id: 'deduction',
    title: 'Deduction',
    simpleExplanation:
      'A deduction is an amount you subtract from your gross total income before tax is computed, such as Section 80C or 80D investments. In the old regime the scope of deductions is broad (80C, 80D, HRA, home loan interest). In the new regime only a few specified deductions survive, such as the standard deduction, employer NPS under 80CCD(2), and Agniveer contributions under 80CCH.',
    whyItMatters:
      'Choosing the regime that lets you claim your deductions is often what determines which regime saves you more.',
    appliesTo: ['Salaried employees', 'Self-employed individuals', 'Anyone with eligible investments or expenses'],
    whereWillYouSeeIt: 'Payslip deduction declarations, ITR deduction schedules, and Form 16 Part B.',
    whatShouldYouDo: 'Claim only deductions you are eligible for under the regime you choose, and keep the proofs.',
    category: 'relief',
    applicableTaxPeriod: 'Most Chapter VI-A deductions apply in the old regime only; the new regime allows only specified ones.',
    comparisonId: 'exemption-deduction-rebate',
    source: incomeTaxDeptSource,
  },
  {
    id: 'rebate-87a',
    title: '87A Rebate',
    simpleExplanation:
      'Section 87A is a rebate (a reduction in tax, not in income). Under the new regime for AY 2026-27, if your total income is up to ₹12 lakh, the tax computed on it is reduced up to ₹60,000. The old regime offers up to ₹12,500 for income up to ₹5 lakh.',
    whyItMatters:
      'The rebate is why income of exactly ₹12 lakh under the new regime results in zero tax; it is applied after computing slab tax, not by exempting income.',
    appliesTo: ['New regime: total income up to ₹12,00,000', 'Old regime: total income up to ₹5,00,000'],
    whereWillYouSeeIt: 'The rebate row in your tax computation and regime comparison tools.',
    whatShouldYouDo: 'Remember the rebate reduces tax, so income just above the threshold can still be taxed more than income at the threshold; marginal relief protects a narrow band.',
    category: 'relief',
    applicableTaxPeriod: 'AY 2026-27: ₹60,000 up to ₹12 lakh in the new regime; ₹12,500 up to ₹5 lakh in the old regime.',
    comparisonId: 'exemption-deduction-rebate',
    source: incomeTaxDeptSource,
  },
  {
    id: 'standard-deduction',
    title: 'Standard Deduction',
    simpleExplanation:
      'A flat deduction every salaried employee gets from salary income without any proof. In the new regime it is ₹75,000; in the old regime it is ₹50,000.',
    whyItMatters:
      'It is applied before the rebate threshold check, so for many employees it is the difference between being taxable or not.',
    appliesTo: ['Salaried employees'],
    whereWillYouSeeIt: 'Form 16 Part B, payslips, and wage slips.',
    whatShouldYouDo: 'Confirm your employer applied it; it is automatic and needs no documents.',
    category: 'relief',
    applicableTaxPeriod: '₹75,000 new regime and ₹50,000 old regime for AY 2026-27.',
    source: incomeTaxDeptSource,
  },
  {
    id: 'section-80c',
    title: 'Section 80C',
    simpleExplanation:
      'Section 80C lets you reduce taxable income by up to ₹1,50,000 a year by investing in instruments such as PPF, ELSS, LIC, NSC, and EPF. It is available in the old regime.',
    whyItMatters:
      'It is the most common deduction and is one reason the old regime can beat the new regime for high savers.',
    appliesTo: ['Old-regime taxpayers', 'Salaried employees with eligible investments'],
    whereWillYouSeeIt: 'Deduction sections of the ITR and the investment declaration at work.',
    whatShouldYouDo: 'Add up your qualifying investments and claim up to the limit; keep statements as proof.',
    category: 'relief',
    applicableTaxPeriod: 'Old regime only for AY 2026-27.',
    limits: {
      maxAmount: 150000,
      conditions: ['Only under the old regime (not the new regime)', 'Investments must be made in the financial year'],
    },
    source: section80CSource,
  },
  {
    id: 'section-80d',
    title: 'Section 80D',
    simpleExplanation:
      'Section 80D gives a deduction for health insurance premiums paid for yourself, your family, and your parents, up to ₹25,000 or ₹50,000 depending on age.',
    whyItMatters:
      'It is one of the few deductions that remain attractive under the old regime for families with health cover.',
    appliesTo: ['Old-regime taxpayers who pay health insurance premiums'],
    whereWillYouSeeIt: 'Premium receipts and the deduction schedule of the ITR.',
    whatShouldYouDo: 'Keep the premium receipts; the deduction is per person insured and age-adjusted.',
    category: 'relief',
    applicableTaxPeriod: 'Old regime only for AY 2026-27.',
    limits: {
      maxAmount: 50000,
      conditions: ['₹25,000 for self and family under 60 years', '₹50,000 for self and family aged 60 or more', 'Same limits apply separately for parents'],
    },
    source: section80DSource,
  },
  {
    id: 'nps',
    title: 'NPS (National Pension System)',
    simpleExplanation:
      'NPS is a government pension scheme. In the old regime, employee contributions qualify for a deduction up to ₹1.5 lakh under 80C plus an extra ₹50,000 under 80CCD(1B), and employer contributions are covered under 80CCD(2). In the new regime only the employer 80CCD(2) contribution is deductible.',
    whyItMatters:
      'The extra ₹50,000 is over and above the 80C limit, giving old-regime taxpayers more headroom.',
    appliesTo: ['Old-regime taxpayers', 'Employees whose employer contributes to NPS'],
    whereWillYouSeeIt: 'NPS statements and the employer deduction declaration.',
    whatShouldYouDo: 'Claim the 80CCD(1B) extra deduction separately from 80C, and keep the NPS receipt.',
    category: 'relief',
    applicableTaxPeriod: 'Old regime only in the current new-vs-old comparison; employer NPS contributions are allowable in the new regime too.',
    limits: {
      maxAmount: 50000,
      conditions: ['Extra ₹50,000 under Section 80CCD(1B) over the 80C limit', 'Employer contributions are deductible under 80CCD(2)'],
    },
    source: section80CCDSource,
  },
  {
    id: 'hra',
    title: 'HRA (House Rent Allowance)',
    simpleExplanation:
      'HRA is a salary component for rented housing. Under the old regime, part of it is exempt; the exemption is the lowest of HRA received, 50% (metro) or 40% (non-metro) of basic salary, and rent paid minus 10% of basic salary.',
    whyItMatters:
      'The exemption is a real calculation, not a fixed limit, so it can change your regime comparison more than any flat deduction.',
    appliesTo: ['Old-regime salaried employees who pay rent', 'People whose salary has an HRA component'],
    whereWillYouSeeIt: 'Salary slip (HRA) and rent receipts; in the ITR the exempt part goes into the salary schedule.',
    whatShouldYouDo: 'Keep rent receipts and the landlord PAN when annual rent exceeds ₹1,00,000.',
    category: 'relief',
    applicableTaxPeriod: 'Available only under the old regime for AY 2026-27.',
    source: hraExemptionSource,
  },
  {
    id: 'lta',
    title: 'LTA (Leave Travel Allowance)',
    simpleExplanation:
      'LTA is an exemption against actual travel fares for journeys made within India while on leave, available under the old regime. The exemption applies within a block of four calendar years (for example 2022-2025). If you could not travel in a block, the unavailed exemption can in certain cases be carried forward to the first year of the next block.',
    whyItMatters:
      'LTA is exempt only for actual journeys made; it never covers hotels, food, or non-travel. The exemption is claimed in up to two journeys within a four-year block, and unused travel can in certain cases carry forward to the next block.',
    appliesTo: ['Old-regime salaried employees who travel within India while on leave'],
    whereWillYouSeeIt: 'Salary slip LTA column and travel tickets submitted to your employer.',
    whatShouldYouDo: 'Submit valid tickets for journeys you actually made to claim the exemption.',
    category: 'relief',
    applicableTaxPeriod: 'Old regime only; four-year block periods from the 2022-2025 block.',
    source: incomeTaxDeptSource,
  },
  {
    id: 'section-80g',
    title: 'Section 80G (Donations)',
    simpleExplanation:
      'Donations to eligible funds and institutions get a deduction under Section 80G, typically 50% or 100% of the amount, subject to limits.',
    whyItMatters:
      'The deduction amount depends on the donee category, marked on the donation receipt itself.',
    appliesTo: ['Taxpayers who donate to notified charitable institutions'],
    whereWillYouSeeIt: 'Donation receipts that state the eligible percentage, and the 80G schedule in the ITR.',
    whatShouldYouDo: 'Keep receipts that show the 80G eligibility percentage and the donee registration number.',
    category: 'relief',
    applicableTaxPeriod: 'Available under both old and new regimes for AY 2026-27.',
    limits: {
      conditions: ['Only donations to notified eligible institutions qualify', 'Cash donations above ₹2,000 do not qualify'],
    },
    source: section80GSource,
  },
  {
    id: 'section-24',
    title: 'Section 24 (Home Loan Interest)',
    simpleExplanation:
      'Under the old regime, interest paid on a home loan for a self-occupied house is deductible up to ₹2 lakh a year.',
    whyItMatters:
      'It is one of the largest old-regime deductions and can make the old regime cheaper for homeowners.',
    appliesTo: ['Old-regime taxpayers paying home loan interest'],
    whereWillYouSeeIt: 'Home loan interest certificate from your bank and the house property schedule of the ITR.',
    whatShouldYouDo: 'Request the annual interest certificate from your lender before filing.',
    category: 'relief',
    applicableTaxPeriod: 'Old regime only for AY 2026-27.',
    limits: {
      maxAmount: 200000,
      conditions: ['Up to ₹2,00,000 for a self-occupied house under the old regime', 'Not available under the new regime'],
    },
    source: section24Source,
  },
  {
    id: 'marginal-relief',
    title: 'Marginal Relief',
    simpleExplanation:
      'Marginal relief protects you when a threshold jumps the tax suddenly. Near the ₹12 lakh rebate line under the new regime, tax after the rebate cannot exceed income above ₹12 lakh. A separate marginal relief also caps surcharge for income slightly above ₹50 lakh, ₹1 crore, and other surcharge bands.',
    whyItMatters:
      'Without it, earning one rupee over a threshold could cost you far more than that rupee; marginal relief keeps the jump fair.',
    appliesTo: ['New-regime taxpayers with income just above ₹12 lakh', 'High-income taxpayers just above a surcharge band'],
    whereWillYouSeeIt: 'A "marginal relief" line inside tax computation tools and the official computation you receive.',
    whatShouldYouDo: 'Check that near-threshold estimates show marginal relief; it is computed after the rebate, not before.',
    category: 'relief',
    applicableTaxPeriod: 'Applies to the 87A band and to surcharge bands for AY 2026-27.',
    source: incomeTaxDeptSource,
  },
  {
    id: 'surcharge',
    title: 'Surcharge',
    simpleExplanation:
      'A surcharge is additional tax on top of income tax for high incomes. For AY 2026-27 (new regime) it starts at 10% above ₹50 lakh and rises to 15%, then 25% above ₹2 crore; the old regime adds a 37% slab above ₹5 crore.',
    whyItMatters:
      'It explains why very high incomes have disproportionately high tax, and why surcharge marginal relief matters at band edges.',
    appliesTo: ['Individuals with total income above ₹50 lakh'],
    whereWillYouSeeIt: 'The surcharge line in tax computation and the four-step tax at high incomes.',
    whatShouldYouDo: 'Remember surcharge is computed on the tax before cess; cess is then applied on the total.',
    category: 'relief',
    applicableTaxPeriod: 'Surcharge bands differ between old and new regimes for AY 2026-27.',
    source: incomeTaxDeptSource,
  },
  {
    id: 'cess',
    title: 'Health and Education Cess',
    simpleExplanation:
      'Cess is an extra 4% charged on income tax plus surcharge (if any). It is not a slab rate and applies to everyone who has tax.',
    whyItMatters:
      'Every tax amount you see in estimates includes cess, so a quoted amount without cess is lower than the actual bill.',
    appliesTo: ['All taxpayers with a positive tax liability'],
    whereWillYouSeeIt: 'The cess row in Form 16, tax computation, and salary payslips.',
    whatShouldYouDo: 'Expect final tax to include 4% cess on top of tax and surcharge.',
    category: 'relief',
    applicableTaxPeriod: '4% for AY 2026-27.',
    source: incomeTaxDeptSource,
  },
  {
    id: 'old-vs-new-regime',
    title: 'Old vs New Tax Regime',
    simpleExplanation:
      'The new regime (default) taxes salary income at lower slab rates but allows almost no deductions; the old regime has higher slabs but allows the full set of exemptions and deductions.',
    whyItMatters:
      'The right choice depends on how much you actually save in deductions, not on a generic answer; below some deduction levels the new regime wins regardless.',
    appliesTo: ['Salaried individuals', 'Self-employed individuals without business income'],
    whereWillYouSeeIt: 'The regime comparison on this site and the regime selection question in the ITR.',
    whatShouldYouDo: 'Compare your own numbers under both regimes every year; the default is the new regime unless you opt out.',
    category: 'fundamentals',
    applicableTaxPeriod: 'Both regimes are available for AY 2026-27; the new regime is the default for salaried individuals.',
    comparisonId: 'old-vs-new',
    source: incomeTaxDeptSource,
  },
  {
    id: 'tds',
    title: 'TDS (Tax Deducted at Source)',
    simpleExplanation:
      'TDS is tax your payer (employer, bank, tenant) deducts from your income and deposits with the government on your behalf.',
    whyItMatters:
      'TDS is already yours to be credited against your final liability; the refund you claim is often money you prepaid as TDS.',
    appliesTo: ['Salaried employees', 'Bank interest earners', 'Freelancers', 'Anyone earning income subject to TDS'],
    whereWillYouSeeIt: 'Salary slips, Form 16, bank interest certificates, and Form 26AS.',
    whatShouldYouDo: 'Check Form 26AS so every TDS shows up; missing TDS means you cannot claim the credit automatically.',
    category: 'collection',
    applicableTaxPeriod: 'TDS is deducted with respect to the financial year of payment.',
    comparisonId: 'tds-vs-income-tax',
    source: incomeTaxDeptSource,
  },
  {
    id: 'tcs',
    title: 'TCS (Tax Collected at Source)',
    simpleExplanation:
      'TCS is tax the seller collects from you on certain purchases, such as foreign remittances or vehicles above thresholds, and deposits with the government.',
    whyItMatters:
      'TCS is also credited against your tax; you claim it through your return like TDS.',
    appliesTo: ['People making foreign remittances above limits', 'Buyers of high-value goods'],
    whereWillYouSeeIt: 'Purchase invoices and Form 26AS under TCS.',
    whatShouldYouDo: 'Track TCS in Form 26AS and claim the credit in your return.',
    category: 'collection',
    applicableTaxPeriod: 'TCS applies to transactions in the respective financial year.',
    source: incomeTaxDeptSource,
  },
  {
    id: 'advance-tax',
    title: 'Advance Tax',
    simpleExplanation:
      'Advance tax is paying your expected tax in quarterly instalments through the year instead of all at once at filing.',
    whyItMatters:
      'If your tax after TDS exceeds ₹10,000 in a year, you are expected to pay advance tax by due dates; not doing so can attract interest under sections 234B and 234C.',
    appliesTo: ['Self-employed individuals', 'Freelancers', 'Anyone whose TDS does not cover 90% of the liability'],
    whereWillYouSeeIt: 'Legacy tax payments pages of the e-filing portal and bank challan 280.',
    whatShouldYouDo: 'Estimate income early in the year and mark the four due dates (usually 15 Jun, 15 Sep, 15 Dec, 15 Mar).',
    category: 'collection',
    applicableTaxPeriod: 'Paid during the financial year for the same year income.',
    source: incomeTaxDeptSource,
  },
  {
    id: 'self-assessment-tax',
    title: 'Self Assessment Tax',
    simpleExplanation:
      'Self assessment tax is the balance of tax you pay when filing your return, after your TDS, TCS, and advance tax are credited.',
    whyItMatters:
      'Paying it correctly means your return shows no amount due and avoids interest on late payment.',
    appliesTo: ['Taxpayers with remaining tax after TDS and advance tax'],
    whereWillYouSeeIt: 'The "Amount payable" line in the ITR before e-verification.',
    whatShouldYouDo: 'Pay the exact outstanding amount shown in the return using challan 280 before verification.',
    category: 'collection',
    applicableTaxPeriod: 'Payable at time of filing for the respective assessment year.',
    source: incomeTaxDeptSource,
  },
  {
    id: 'tax-refund',
    title: 'Tax Refund',
    simpleExplanation:
      'A refund is the amount the government returns to you when your TDS, TCS, and advance tax are more than your actual tax liability.',
    whyItMatters:
      'A refund is not a bonus; it is your own prepaid tax coming back, usually after processing your return.',
    appliesTo: ['Taxpayers whose prepaid tax exceeds their liability'],
    whereWillYouSeeIt: 'The refund amount on the ITR acknowledgement and in the processing intimation.',
    whatShouldYouDo: 'Ensure your bank account and PAN are linked to the e-filing portal so the refund is credited; verify your return before the refund is released.',
    category: 'collection',
    applicableTaxPeriod: 'Refund relates to the assessment year of the return processed.',
    comparisonId: 'liability-payable-refund',
    source: incomeTaxDeptSource,
  },
  {
    id: 'challan-280',
    title: 'Challan 280',
    simpleExplanation:
      'Challan 280 is the electronic payment form used to pay income tax, including advance tax and self assessment tax.',
    whyItMatters:
      'The challan generates a CIN (Challan Identification Number) that traces your payment to your PAN in Form 26AS.',
    appliesTo: ['Taxpayers paying advance tax or self assessment tax'],
    whereWillYouSeeIt: 'The TIN NSDL tax payment website and the e-filing portal payment page.',
    whatShouldYouDo: 'Keep the CIN; payments usually appear in Form 26AS within a few days.',
    category: 'collection',
    applicableTaxPeriod: 'Payments relate to the financial year or assessment year chosen in the challan.',
    source: incomeTaxDeptSource,
  },
  {
    id: 'form-16',
    title: 'Form 16',
    simpleExplanation:
      'Form 16 is the annual TDS certificate your employer issues, with Part A showing salary and tax details and Part B showing the computation of taxable salary.',
    whyItMatters:
      'It is the single most important document for salaried filing; the ITR prefills from your employer data.',
    appliesTo: ['Salaried individuals whose employer deducts TDS'],
    whereWillYouSeeIt: 'Downloaded from the employer or the e-filing portal TDS certificates section.',
    whatShouldYouDo: 'Compare Form 16 with Form 26AS and AIS; differences should be resolved before filing.',
    category: 'documents',
    applicableTaxPeriod: 'Issued annually for the assessment year of the financial year of employment.',
    source: form16Source,
  },
  {
    id: 'ais',
    title: 'AIS (Annual Information Statement)',
    simpleExplanation:
      'AIS is a comprehensive statement on the income tax portal showing your financial transactions, TDS, TCS, and other information shared by banks, employers, and institutions.',
    whyItMatters:
      'It is the information the department has about you; mismatches between AIS and your return are why notices are issued.',
    appliesTo: ['All taxpayers'],
    whereWillYouSeeIt: 'The AIS page inside the e-filing portal (and the TIS summary inside it).',
    whatShouldYouDo: 'Review AIS before filing, reconcile mismatches, and use the feedback mechanism for wrong entries.',
    category: 'documents',
    applicableTaxPeriod: 'AIS covers information for the relevant financial year, refreshed periodically.',
    comparisonId: 'ais-tis-26as',
    source: aisSource,
  },
  {
    id: 'tis',
    title: 'TIS (Taxpayer Information Summary)',
    simpleExplanation:
      'TIS is an information category-wise aggregated summary inside AIS. For each category (salary, interest, dividend, and so on) it shows one value processed by the system (after the department deduplicates reported information) and one value accepted by you or confirmed by the source. It does not itself list advance tax, self-assessment tax or refunds - those appear in AIS.',
    whyItMatters:
      'The information you accept or confirm in TIS is what gets used to pre-fill your income tax return. Reviewing it is how you steer the pre-filled figures.',
    appliesTo: ['All taxpayers'],
    whereWillYouSeeIt: 'The TIS summary shown inside the AIS module on the e-filing portal.',
    whatShouldYouDo: 'Check the accepted vs processed value under each category, and correct anything wrong through AIS feedback so the return pre-fills correctly.',
    category: 'documents',
    applicableTaxPeriod: 'TIS is prepared per financial year inside AIS.',
    comparisonId: 'ais-tis-26as',
    source: aisSource,
  },
  {
    id: 'form-26as',
    title: 'Form 26AS',
    simpleExplanation:
      'Form 26AS (Annual Tax Statement) is your tax credit statement on the TRACES portal. It shows only the TDS/TCS deducted or collected against your PAN. It does not show advance tax, self-assessment tax, SFT high-value transactions, or refunds - those appear in AIS (Annual Information Statement).',
    whyItMatters:
      'It is where your TDS/TCS tax credit is recorded; if a TDS is missing here, you cannot claim it as credit.',
    appliesTo: ['All taxpayers'],
    whereWillYouSeeIt: 'The TRACES portal (tdscpc.gov.in), also viewable from the e-filing portal.',
    whatShouldYouDo: 'Reconcile the TDS/TCS in Form 26AS with Form 16 and bank certificates, and check AIS for advance tax, self-assessment tax, SFT and refund details.',
    category: 'documents',
    applicableTaxPeriod: 'Form 26AS is maintained per financial year.',
    comparisonId: 'ais-tis-26as',
    source: form26ASSource,
  },
  {
    id: 'capital-gains-statement',
    title: 'Capital Gains Statement (in AIS)',
    simpleExplanation:
      'A section of AIS that lists your securities transactions, such as listed equity sales, which are used to compute capital gains.',
    whyItMatters:
      'Capital gains are taxed at special rates and are excluded from the 87A rebate, so getting this section right matters.',
    appliesTo: ['Investors in equity and mutual funds', 'Sellers of assets such as property or gold'],
    whereWillYouSeeIt: 'Inside AIS, grouped under securities and other transaction information.',
    whatShouldYouDo: 'Use it as a quick check; compute actual gains and cost of acquisition for the return.',
    category: 'documents',
    applicableTaxPeriod: 'Transactions in the respective financial year.',
    source: aisSource,
  },
  {
    id: 'form-10iea',
    title: 'Form 10-IEA',
    simpleExplanation:
      'Form 10-IEA is filed by individuals and HUFs who have income from business or profession to opt out of (or re-enter) the new regime for the year, under section 115BAC(6)(ii) of the Income-tax Act, 1961. It is only for taxpayers whose income includes business or professional income; for everyone else (who has no business or professional income) the regime choice is made directly in the return itself.',
    whyItMatters:
      'If you have business or professional income and want a year under the old regime instead of the default new regime, you must file Form 10-IEA by the due date - you cannot make this choice inside the ITR. Taxpayers without business or professional income do not file this form; they select the regime in the return.',
    appliesTo: ['Individuals with business or professional income', 'HUFs with business or professional income'],
    whereWillYouSeeIt: 'The "e-File > Income Tax Forms" pages of the e-filing portal.',
    whatShouldYouDo: 'If you have business or professional income and want the old regime, file Form 10-IEA before the return due date of that year. If you have no business or professional income, choose the regime directly in the ITR instead.',
    category: 'documents',
    applicableTaxPeriod: 'Filed for the financial year for which the old regime is chosen.',
    source: form10IEASource,
  },
  {
    id: 'form-12bb',
    title: 'Form 12BB',
    simpleExplanation:
      'Form 12BB is the declaration you give your employer so they can factor HRA, LTA, home loan interest, and other deductions into monthly TDS.',
    whyItMatters:
      'Correct declarations avoid excess TDS being deducted through the year.',
    appliesTo: ['Salaried employees with claimed deductions'],
    whereWillYouSeeIt: 'Issued by HR during the annual investment declaration cycle.',
    whatShouldYouDo: 'Submit it with accurate proofs before the deadline your employer sets.',
    category: 'documents',
    applicableTaxPeriod: 'Valid for the financial year for which it is submitted.',
    source: incomeTaxDeptSource,
  },
  {
    id: 'pan',
    title: 'PAN (Permanent Account Number)',
    simpleExplanation:
      'PAN is a 10-character alphanumeric number that identifies you for all tax purposes.',
    whyItMatters:
      'Without PAN, TDS is deducted at a higher rate (usually 20%) and you cannot file a return or get refunds.',
    appliesTo: ['All individuals earning taxable income'],
    whereWillYouSeeIt: 'Salary records, bank accounts, Form 26AS outside the PAN, and the e-filing portal.',
    whatShouldYouDo: 'Link your PAN with Aadhaar (if not already) and use only one PAN for all income.',
    category: 'administration',
    applicableTaxPeriod: 'PAN stays valid across years; Aadhaar-PAN linking matters every year.',
    source: panSource,
  },
  {
    id: 'aadhaar',
    title: 'Aadhaar',
    simpleExplanation:
      'Aadhaar is your biometric identity number, used to e-verify returns and to link with PAN.',
    whyItMatters:
      'Most returns are e-verified using an OTP sent to the mobile number linked to Aadhaar; linking Aadhaar with PAN avoids higher TDS.',
    appliesTo: ['All taxpayers who hold Aadhaar'],
    whereWillYouSeeIt: 'E-verification OTP prompts and Aadhaar-PAN linking requests.',
    whatShouldYouDo: 'Keep your mobile number updated with UIDAI and confirm the PAN-Aadhaar link.',
    category: 'administration',
    applicableTaxPeriod: 'Linking applies to every year unless already done.',
    source: aadhaarSource,
  },
  {
    id: 'itr',
    title: 'ITR (Income Tax Return)',
    simpleExplanation:
      'The ITR is the form in which you report your income and claim refunds. Individuals use ITR-1 to ITR-4 depending on their income sources.',
    whyItMatters:
      'Choosing the right ITR form is step one; the wrong form can make your return defective.',
    appliesTo: ['All taxpayers required to file'],
    whereWillYouSeeIt: 'The e-filing portal return-filing section.',
    whatShouldYouDo: 'Pick the form that matches your income and assets; this site guides the choice.',
    category: 'administration',
    applicableTaxPeriod: 'Filed for a specific assessment year.',
    source: itrFormsSource,
  },
  {
    id: 'itrv-acknowledgement',
    title: 'ITR-V Acknowledgment',
    simpleExplanation:
      'The ITR-V is the acknowledgment you get after submitting your return with the submission ID that proves you filed.',
    whyItMatters:
      'Your return is complete only after it is verified; the acknowledgment carries your assessment year and submission ID.',
    appliesTo: ['All taxpayers'],
    whereWillYouSeeIt: 'The e-filing portal "My Returns - e-Filed" page.',
    whatShouldYouDo: 'Save the PDF; note the acknowledgment number and the verification deadline and method.',
    category: 'administration',
    applicableTaxPeriod: 'Submission ID is specific to the assessment year filed.',
    source: itrFormsSource,
  },
  {
    id: 'due-date',
    title: 'Return Filing Due Date',
    simpleExplanation:
      'The due date is the date by which your return must be filed and verified. For most individuals without an audit requirement, the return for AY 2026-27 is due by 31 July 2026 as currently notified; the government can extend this by notification. Under the Income-tax Act, 2025, the return for income earned in Tax Year 2026-27 is due by 31 July 2027. Filing late within the belated window (31 December) attracts a fee under section 234F.',
    whyItMatters:
      'Filing late makes you ineligible for certain revisions and can attract interest and fees under section 234F.',
    appliesTo: ['All taxpayers required to file'],
    whereWillYouSeeIt: 'The e-filing portal deadline banner and departmental announcements.',
    whatShouldYouDo: 'Complete submission and e-verification before the due date; note the audit due date if you have one.',
    category: 'administration',
    applicableTaxPeriod: 'A separate due date applies for each assessment year.',
    source: itrFormsSource,
  },
  {
    id: 'e-verification',
    title: 'E-Verification',
    simpleExplanation:
      'E-verification is how you confirm that you filed the return, using Aadhaar OTP, net banking, EVC, or a digital signature.',
    whyItMatters:
      'An unverified return is treated as not filed; reminders can turn into notices later.',
    appliesTo: ['All taxpayers who file online'],
    whereWillYouSeeIt: 'A prompt right after submitting the return.',
    whatShouldYouDo: 'Verify within the allowed window (now up to 30 days) after submission.',
    category: 'administration',
    applicableTaxPeriod: 'Verification is tied to the return filed for that assessment year.',
    source: eVerificationSource,
  },
  {
    id: 'capital-gains',
    title: 'Capital Gains',
    simpleExplanation:
      'Capital gains are profits from selling assets such as equity, mutual funds, property, or gold. Gains are separated into short-term and long-term, and each type has its own special rate.',
    whyItMatters:
      'Special-rate income is taxed separately from slab income, and it is excluded from the 87A rebate.',
    appliesTo: ['Investors in equity or mutual funds', 'Sellers of property or other capital assets'],
    whereWillYouSeeIt: 'AIS (capital gains statement), broker reports, and the capital gains schedule of the ITR.',
    whatShouldYouDo: 'Keep the purchase and sale details, and compute gains with the correct holding period.',
    category: 'income',
    applicableTaxPeriod: 'Rates depend on the financial year of the sale and the holding period.',
    source: capitalGainsSource,
  },
  {
    id: 'stcg',
    title: 'STCG (Short-term Capital Gains)',
    simpleExplanation:
      'Gains on assets held for a short period are short-term capital gains. For listed equity sold within 12 months, STCG is taxed at 20% under section 111A.',
    whyItMatters:
      'STCG is a special-rate income, taxed outside the slab and outside the 87A rebate.',
    appliesTo: ['Traders of listed equity', 'Sellers of assets within the short-term window'],
    whereWillYouSeeIt: 'AIS and the capital gains schedule showing the STCG total.',
    whatShouldYouDo: 'Separate STCG from other income in the return; keep the broker statement.',
    category: 'income',
    applicableTaxPeriod: '20% for listed equity under section 111A for AY 2026-27.',
    source: capitalGainsSource,
  },
  {
    id: 'ltcg',
    title: 'LTCG (Long-term Capital Gains)',
    simpleExplanation:
      'Gains on assets held beyond the long-term window are long-term capital gains. Listed equity held over 12 months is taxed at 12.5% under section 112A for gains above ₹1.25 lakh.',
    whyItMatters:
      'LTCG has its own exemption threshold, special rate, and is excluded from the 87A rebate.',
    appliesTo: ['Investors in listed equity or funds', 'Sellers of property beyond the holding window'],
    whereWillYouSeeIt: 'AIS (capital gains statement) and the LTCG schedule of the ITR.',
    whatShouldYouDo: 'Use the correct cost (fair market value as of 31 Jan 2018 for equity) and apply the annual exemption.',
    category: 'income',
    applicableTaxPeriod: '12.5% for listed equity for AY 2026-27, with a ₹1.25 lakh annual exemption.',
    source: capitalGainsSource,
  },
  {
    id: 'salary-income',
    title: 'Salary Income',
    simpleExplanation:
      'Salary income includes basic pay, allowances, perquisites, and reimbursements arising from employment, reported in the salary schedule.',
    whyItMatters:
      'Salary is the head under which the standard deduction and employer TDS apply, and it is where most people\'s taxable income comes from.',
    appliesTo: ['Salaried individuals'],
    whereWillYouSeeIt: 'Form 16 salary break-up and the salary schedule of the ITR.',
    whatShouldYouDo: 'Match the salary amounts from Form 16 with AIS before filing.',
    category: 'income',
    applicableTaxPeriod: 'Salary of the previous financial year is taxable in the following assessment year.',
    source: incomeTaxDeptSource,
  },
  {
    id: 'income-other-sources',
    title: 'Income from Other Sources',
    simpleExplanation:
      'Income from Other Sources is the catch-all head for income not taxed elsewhere, mainly savings interest, FD interest, dividends, and family pension.',
    whyItMatters:
      'Bank interest is a common source of mismatches between your return and AIS.',
    appliesTo: ['Anyone with bank interest, dividends, or other unclassified income'],
    whereWillYouSeeIt: 'Interest certificates, Form 26AS, and AIS.',
    whatShouldYouDo: 'Add interest from all banks and institutions under this head; TDS is already deducted on it.',
    category: 'income',
    applicableTaxPeriod: 'Interest credited during the financial year.',
    source: incomeTaxDeptSource,
  },
  {
    id: 'house-property',
    title: 'Income from House Property',
    simpleExplanation:
      'Net income from properties you own, mainly rent after a 30% standard deduction and municipal taxes, plus the deduction for home loan interest.',
    whyItMatters:
      'Home loan interest can make house property income negative and reduce your taxable income, but only under the old regime.',
    appliesTo: ['Owners of rental property', 'Homeowners with home loans'],
    whereWillYouSeeIt: 'The house property schedule of the ITR and bank interest certificates.',
    whatShouldYouDo: 'Report rental income gross, then claim the 30% and interest deductions.',
    category: 'income',
    applicableTaxPeriod: 'Income of the financial year; interest deduction rules differ between regimes.',
    source: section24Source,
  },
  {
    id: 'ctc',
    title: 'CTC (Cost to Company)',
    simpleExplanation:
      'CTC is the total amount your company spends on you, including salary, employer PF, insurance, and bonuses. It is not what you receive in hand.',
    whyItMatters:
      'People confuse CTC with taxable salary; the taxable number is much lower once exempt components and deductions are removed.',
    appliesTo: ['Salaried employees'],
    whereWillYouSeeIt: 'Your offer letter and annual CTC statement.',
    whatShouldYouDo: 'Never calculate tax on CTC; use your salary split and Form 16 instead.',
    category: 'income',
    applicableTaxPeriod: 'Annual CTC is for the financial year of employment.',
    comparisonId: 'ctc-gross-taxable',
    source: incomeTaxDeptSource,
  },
  {
    id: 'gross-income',
    title: 'Gross Income',
    simpleExplanation:
      'Gross income is your total income across all sources before exemptions and deductions. Payslip gross (earnings before any deductions or exemptions) is not the same figure as statutory gross total income, which is the sum across heads after head-level exemptions (such as HRA or LTCG exemption) and before Chapter VI-A deductions, and is used to arrive at your income tax liability. In this app, enter gross income as total income across sources before exemptions, deductions, and the standard deduction - not your payslip gross, which contains exempt components.',
    whyItMatters:
      'Gross income, not CTC, is the starting point of the tax computation.',
    appliesTo: ['All taxpayers'],
    whereWillYouSeeIt: 'Salary slip gross total and Form 16 Part B.',
    whatShouldYouDo: 'Use gross income when estimating tax, then subtract exemptions and deductions.',
    category: 'income',
    applicableTaxPeriod: 'Gross income of the financial year.',
    comparisonId: 'ctc-gross-taxable',
    source: incomeTaxDeptSource,
  },
  {
    id: 'net-income',
    title: 'Net Income (Take-Home Pay)',
    simpleExplanation:
      'Net income is the amount credited to your bank account after tax, PF, and other statutory deductions.',
    whyItMatters:
      'Net income tells you your cash flow, not your taxability; it is irrelevant for computing tax.',
    appliesTo: ['Salaried employees'],
    whereWillYouSeeIt: 'Your payslip net total and bank credits.',
    whatShouldYouDo: 'Do not file or estimate using take-home pay; use gross and statutory components.',
    category: 'income',
    applicableTaxPeriod: 'Monthly or annual take-home for the financial year.',
    comparisonId: 'ctc-gross-taxable',
    source: incomeTaxDeptSource,
  },
  {
    id: 'perquisite',
    title: 'Perquisite',
    simpleExplanation:
      'A perquisite is a non-cash benefit from employment that becomes taxable, such as rent-free accommodation or a concession on a company loan.',
    whyItMatters:
      'Company-provided benefits can add to your taxable salary even without cash.',
    appliesTo: ['Senior employees', 'Employees with company cars, housing, or concessional loans'],
    whereWillYouSeeIt: 'Form 16 Part A lists perquisites and their values.',
    whatShouldYouDo: 'Review the perquisite values in Form 16 for accuracy; some have exceptions.',
    category: 'income',
    applicableTaxPeriod: 'Perquisites of the financial year of employment.',
    source: incomeTaxDeptSource,
  },
  {
    id: 'intimation-143-1',
    title: 'Intimation under Section 143(1)',
    simpleExplanation:
      'After processing your return, the department sends an intimation that either confirms your liability, updates it arithmetically, or sets a refund after a mismatch.',
    whyItMatters:
      'It is the first official answer to whether your return matched what the department expects; it is also where refunds are authorised.',
    appliesTo: ['Taxpayers whose returns are processed'],
    whereWillYouSeeIt: 'E-filing portal intimation inbox and email.',
    whatShouldYouDo: 'Open the PDF, compare against your filed figures, and act if an additional sum is payable or a mismatch is flagged.',
    category: 'administration',
    applicableTaxPeriod: 'Processed with respect to the assessment year you filed.',
    source: incomeTaxDeptSource,
  },
  {
    id: 'gst-classification',
    title: 'Notice under Section 139(9)',
    simpleExplanation:
      'A notice when your return is treated as defective, usually because of missing information or mismatched totals; you get time to correct it, often 15 days.',
    whyItMatters:
      'An uncorrected defective return is treated as never filed.',
    appliesTo: ['Taxpayers whose filed returns have errors or gaps'],
    whereWillYouSeeIt: 'E-filing portal notices section.',
    whatShouldYouDo: 'Read the exact defect listed, correct the return, and file the response within the given time.',
    category: 'administration',
    applicableTaxPeriod: 'Relates to the assessment year of the return flagged.',
    source: incomeTaxDeptSource,
  },
  {
    id: 'rectification',
    title: 'Rectification under Section 154',
    simpleExplanation:
      'Rectification lets you correct a genuine mistake in a filed return or intimation, such as a wrong figure, by filing a rectification application.',
    whyItMatters:
      'It is the mechanism to fix clerical errors without waiting for a notice.',
    appliesTo: ['Taxpayers with obvious errors in their filed returns'],
    whereWillYouSeeIt: 'The "Rectification" option under My Returns on the e-filing portal.',
    whatShouldYouDo: 'Use it for plain errors; do not use it to change a decision you later regret.',
    category: 'administration',
    applicableTaxPeriod: 'Applies to the assessment year whose return has the mistake.',
    source: incomeTaxDeptSource,
  },
  {
    id: 'belated-return',
    title: 'Belated Return (Section 139(4))',
    simpleExplanation:
      'A belated return is one filed after the due date but within a later window, under section 139(4); you lose the right to carry forward losses and may face a fee under section 234F.',
    whyItMatters:
      'Late filers cannot revise after the extended deadline and cannot carry forward certain losses.',
    appliesTo: ['Taxpayers who missed the due date'],
    whereWillYouSeeIt: 'The e-filing portal still accepts returns up to the belated window.',
    whatShouldYouDo: 'File as soon as possible; even a correct belated return is better than none for refunds, but costs a fee.',
    category: 'administration',
    applicableTaxPeriod: 'Belated filing applies to the assessment year whose due date was missed.',
    source: itrFormsSource,
  },
  {
    id: 'updated-return',
    title: 'Updated Return (Section 139(8A))',
    simpleExplanation:
      'You can file an updated return within 48 months of the end of the relevant income period, paying an additional tax that increases with the delay. The additional tax is 25% of the tax due if filed within 12 months of the end of the income period, 50% if within 24 months, and 70% if within 48 months (the extended 48-month window applies to cases involving foreign assets).',
    whyItMatters:
      'It rescues you when you declare higher income late, with a penalty baked into the extra tax.',
    appliesTo: ['Taxpayers who missed income or want to correct a filed return'],
    whereWillYouSeeIt: 'The e-filing portal updated return option.',
    whatShouldYouDo: 'Use it only when the late-return fee plus updated-tax is better than facing a notice later.',
    category: 'administration',
    applicableTaxPeriod: 'Window runs from the end of the relevant income period; additional tax scales 25% within 12 months, 50% within 24 months, 70% within 48 months.',
    source: itrFormsSource,
  },
  {
    id: 'regime-default-new',
    title: 'Default Regime for Salaried Individuals',
    simpleExplanation:
      'Since AY 2024-25, the new regime is the default for salaried individuals and other persons without business or professional income; to use the old regime you choose it directly in the return. People with business or professional income instead file Form 10-IEA to opt out of (or re-enter) the new regime.',
    whyItMatters:
      'If you select the default without changing it, you are automatically in the new regime for the year.',
    appliesTo: ['Salaried employees', 'Individuals and HUFs without business income'],
    whereWillYouSeeIt: 'The regime question in the ITR prefilled with the new regime.',
    whatShouldYouDo: 'Decide deliberately: if you have no business or professional income and want the old regime, select it directly in the ITR; if you have business or professional income, file Form 10-IEA before the due date.',
    category: 'fundamentals',
    applicableTaxPeriod: 'Default behaviour applies for AY 2024-25 onwards including AY 2026-27.',
    comparisonId: 'old-vs-new',
    source: taxYearRegimeSource,
  },
  {
    id: 'section-234f',
    title: 'Section 234F (Late Filing Fee)',
    simpleExplanation:
      'If you miss the due date, a fee of up to ₹5,000 applies under section 234F. It is ₹1,000 if your total income is up to ₹5 lakh and ₹5,000 if it is above ₹5 lakh. No fee applies when your income does not exceed the basic exemption limit.',
    whyItMatters:
      'The fee is separate from any interest (sections 234A, 234B, 234C) and from the additional tax on an updated return, so a late return can cost more than just the tax.',
    appliesTo: ['Taxpayers who file after the due date', 'Taxpayers who file a belated return'],
    whereWillYouSeeIt: 'The fee is computed in the ITR when you file after the due date.',
    whatShouldYouDo: 'File on time to avoid the fee; if you miss the due date, file as soon as possible within the belated window.',
    category: 'administration',
    applicableTaxPeriod: 'Applies to AY 2026-27 and to every year the due date is missed.',
    governingAct: 'Income-tax Act, 1961',
    limits: {
      maxAmount: 5000,
      conditions: ['₹1,000 if total income is up to ₹5 lakh', '₹5,000 if total income is above ₹5 lakh'],
    },
    source: incomeTaxDeptSource,
  },
  {
    id: 'section-234b',
    title: 'Interest under Section 234B (Advance Tax Shortfall)',
    simpleExplanation:
      'If you did not pay at least 90% of your final tax liability as advance tax by 31 March, interest of 1% per month is charged under section 234B on the shortfall, from 1 April until the shortfall is paid.',
    whyItMatters:
      'The interest is charged for simply being underpaid by 31 March, even when the return itself is filed on time.',
    appliesTo: ['Taxpayers whose advance tax covered less than 90% of the final liability', 'Self-employed and freelance taxpayers'],
    whereWillYouSeeIt: 'The interest line in the ITR computation and in the processing intimation.',
    whatShouldYouDo: 'Monitor the quarterly advance tax instalments so paid tax stays above 90% of the final liability.',
    category: 'collection',
    applicableTaxPeriod: 'Interest accrues from 1 April of the relevant income period until the shortfall is paid.',
    governingAct: 'Income-tax Act, 1961',
    relatedRules: ['Advance tax instalment dates under the advance tax rules'],
    source: incomeTaxDeptSource,
  },
  {
    id: 'section-234c',
    title: 'Interest under Section 234C (Deferred Advance Tax)',
    simpleExplanation:
      'If an advance tax instalment is paid late or below the required percentage for that quarter, interest of 1% per month for up to three months runs under section 234C on the deferred amount.',
    whyItMatters:
      'It is a timing penalty: paying enough in total but too little in an earlier instalment still attracts interest.',
    appliesTo: ['Taxpayers who missed or underpaid an early advance tax instalment'],
    whereWillYouSeeIt: 'The interest line in the ITR computation for each deferred instalment.',
    whatShouldYouDo: 'Match instalments to the required percentages (15% by 15 June, 45% by 15 September, 75% by 15 December, 100% by 15 March).',
    category: 'collection',
    applicableTaxPeriod: 'Interest runs per instalment for the relevant financial year.',
    governingAct: 'Income-tax Act, 1961',
    relatedRules: ['Instalment percentage schedule under the advance tax rules'],
    source: incomeTaxDeptSource,
  },
  {
    id: 'section-194da',
    title: 'TDS on Insurance Payouts (Section 194DA)',
    simpleExplanation:
      'When an insurance company pays out on a policy, income tax is deducted at source under section 194DA on the taxable part of the payout at 5%. Payouts exempt under section 10(10D) attract no TDS.',
    whyItMatters:
      'Payouts on policies that are not exempt under section 10(10D) trigger TDS, and the credit is tracked in Form 26AS.',
    appliesTo: ['Holders of life insurance policies that mature with a payout', 'Taxpayers with taxable insurance proceeds'],
    whereWillYouSeeIt: 'The insurance company payout letter and the Form 26AS TDS row.',
    whatShouldYouDo: 'Check whether the policy is exempt under section 10(10D); if TDS was deducted, claim the credit while filing.',
    category: 'collection',
    applicableTaxPeriod: 'TDS is deducted on payouts in the respective financial year.',
    governingAct: 'Income-tax Act, 1961',
    relatedDocuments: ['Form 26AS'],
    source: incomeTaxDeptSource,
  },
  {
    id: 'section-206c-1g',
    title: 'TCS on Foreign Remittance and Overseas Spend (Section 206C(1G))',
    simpleExplanation:
      'Under section 206C(1G), tax is collected at source (TCS) when you remit money abroad under the Liberalised Remittance Scheme (LRS) or buy an overseas tour package, on amounts above ₹7 lakh in a year. The rate is 0.5% for most LRS remittances, 5% for remittances for education or medical purposes, 0.5% for education financed by a loan from a specified financial institution, and 5% for overseas tour packages. Rates are fixed by notified rules, so check the current figure before planning.',
    whyItMatters:
      'TCS is credited against your tax in the return, but at higher rates it can feel like a large upfront outflow, so plan for it when sending money abroad.',
    appliesTo: ['People sending money abroad under the LRS', 'Buyers of overseas tour packages'],
    whereWillYouSeeIt: 'Bank remittance advices and Form 26AS under TCS.',
    whatShouldYouDo: 'Track the TCS amount and claim it as a credit in your return; the collector issues a TCS certificate.',
    category: 'collection',
    applicableTaxPeriod: 'TCS applies to remittances in the respective financial year.',
    governingAct: 'Income-tax Act, 1961',
    relatedDocuments: ['Form 26AS'],
    limits: {
      conditions: ['Applies on amounts above ₹7 lakh in a financial year', 'Rates fixed by notified rules'],
    },
    source: incomeTaxDeptSource,
  },
  {
    id: 'deemed-dividend',
    title: 'Deemed Dividend (Section 2(22)(e))',
    simpleExplanation:
      'Any payment, loan, or advance a closely held company makes to a substantial shareholder (10% or more of voting power) out of accumulated profits can be treated as a dividend under section 2(22)(e) and is taxed in the hands of the shareholder, even though it is called a loan or advance.',
    whyItMatters:
      'Taking a personal loan from your own company can unexpectedly create taxable dividend income beyond the exemption limit.',
    appliesTo: ['Shareholders holding 10% or more in a closely held company', 'Directors of closely held companies'],
    whereWillYouSeeIt: 'The income computation from the assessing officer and the dividend reporting schedule.',
    whatShouldYouDo: 'Repay such loans or advances before the books are finalised, and get professional advice on the exposure.',
    category: 'income',
    applicableTaxPeriod: 'Taxed in the financial year in which the payment or loan is made.',
    governingAct: 'Income-tax Act, 1961',
    source: incomeTaxDeptSource,
  },
  {
    id: 'section-43b',
    title: 'Section 43B (Expenses Paid Late)',
    simpleExplanation:
      'Certain expenses, such as taxes, duties, and employer PF or ESI contributions, are deductible only in the year in which they are actually paid, not merely when they are recorded. Paying them by the return due date keeps the deduction for that year under the proviso to section 43B.',
    whyItMatters:
      'A business that books an expense but pays it after the return due date loses the deduction for that year, which raises taxable income unexpectedly.',
    appliesTo: ['Businesses and professionals who accrue statutory payments', 'Employers with unpaid PF or ESI dues'],
    whereWillYouSeeIt: 'The business computation and the list of disallowances added back in the ITR.',
    whatShouldYouDo: 'Pay all statutory dues before the return due date so the deduction is not disallowed.',
    category: 'income',
    applicableTaxPeriod: 'Deduction rules apply to the respective financial year of payment.',
    governingAct: 'Income-tax Act, 1961',
    source: incomeTaxDeptSource,
  },
  {
    id: 'notional-rent',
    title: 'Notional Rent (Section 23(1)(a))',
    simpleExplanation:
      'If you own more than one house property, every property beyond the first self-occupied one is taxed on a notional annual value, which is the rent the property could fetch where it is located, under section 23(1)(a). You may still claim the 30% standard deduction on that notional value.',
    whyItMatters:
      'Owners who assume a second vacant house costs nothing in tax can face tax on income they never actually receive.',
    appliesTo: ['Owners of more than one house property', 'Owners of vacant or second homes'],
    whereWillYouSeeIt: 'The house property schedule of the ITR and the computation of annual value.',
    whatShouldYouDo: 'Choose which one property to treat as self-occupied and exempt; report the expected rent of the others.',
    category: 'income',
    applicableTaxPeriod: 'Annual value is computed for each financial year.',
    governingAct: 'Income-tax Act, 1961',
    source: incomeTaxDeptSource,
  },
  {
    id: 'gift-income',
    title: 'Gifts and their Tax Treatment (Section 56(2)(vii))',
    simpleExplanation:
      'Gifts above ₹50,000 in a year received from non-relatives are taxable as income from other sources under section 56(2)(vii). Gifts from specified relatives, gifts on marriage, and gifts received under a will or inheritance are exempt.',
    whyItMatters:
      'A well-meaning gift can become taxable income when it crosses the ₹50,000 threshold and the giver is not a specified relative.',
    appliesTo: ['People who receive cash or property gifts above ₹50,000', 'Recipients of gifts from non-relatives'],
    whereWillYouSeeIt: 'The income from other sources schedule of the ITR and the AIS transaction list.',
    whatShouldYouDo: 'Keep a record of who gave what and the relationship, and report taxable gifts above the limit.',
    category: 'income',
    applicableTaxPeriod: 'Taxed in the financial year in which the gift is received.',
    governingAct: 'Income-tax Act, 1961',
    limits: {
      conditions: ['Taxable only if the total value of such gifts exceeds ₹50,000 in a year', 'Exempt for specified relatives, on marriage, or under a will'],
    },
    source: incomeTaxDeptSource,
  },
  {
    id: 'fd-interest-ais',
    title: 'Fixed Deposit Interest in AIS',
    simpleExplanation:
      'The Annual Information Statement (AIS) shows the interest your fixed deposits earned as reported by the bank, including interest credited or accrued in the financial year even before maturity. A fixed deposit interest certificate reconciles against this entry.',
    whyItMatters:
      'Banks report interest on a credit or accrual basis, and the AIS figure may include interest on non-cumulative deposits, which is taxable in the year it is credited.',
    appliesTo: ['Holders of fixed deposits with any bank or post office', 'Taxpayers reconciling AIS before filing'],
    whereWillYouSeeIt: 'The AIS entry under interest income and the bank interest certificate.',
    whatShouldYouDo: 'Check your interest certificate against AIS and report the same figure under income from other sources; the bank deducts TDS under section 194A when interest exceeds ₹40,000 (₹50,000 for senior citizens).',
    category: 'documents',
    applicableTaxPeriod: 'Interest is reported for the respective financial year.',
    governingAct: 'Income-tax Act, 1961',
    relatedDocuments: ['AIS', 'Form 26AS', 'Bank interest certificate'],
    source: incomeTaxDeptSource,
  },
  {
    id: 'scss',
    title: 'Senior Citizen Savings Scheme (SCSS)',
    simpleExplanation:
      'The Senior Citizen Savings Scheme is a government-backed savings product for individuals aged 60 and above (55 to 59 in certain cases, with conditions). Interest is paid quarterly, the deposit qualifies for the Section 80C deduction, and the interest is eligible for the senior citizen interest deduction under section 80TTB.',
    whyItMatters:
      'For retired taxpayers the scheme combines a safe return with old-regime tax deductions that are otherwise rare.',
    appliesTo: ['Senior citizens aged 60 and above', 'Retirees looking for safe post-retirement income'],
    whereWillYouSeeIt: 'The post office or bank scheme statement and the interest payment advice.',
    whatShouldYouDo: 'Claim the deposit under 80C and the interest under 80TTB if you are in the old regime, and keep the scheme certificate as proof.',
    category: 'relief',
    applicableTaxPeriod: 'Deposits and interest are claimed per financial year.',
    governingAct: 'Income-tax Act, 1961',
    relatedRules: ['Section 80C', 'Section 80TTB'],
    limits: {
      maxAmount: 3000000,
      conditions: ['Deposit limit set under the SCSS rules', 'Section 80C deduction for the deposit', 'Section 80TTB deduction for the interest for senior citizens'],
    },
    source: incomeTaxDeptSource,
  },
  {
    id: 'section-80tta-80ttb',
    title: 'Interest Income Deduction (Sections 80TTA and 80TTB)',
    simpleExplanation:
      'Section 80TTA gives individuals a deduction of up to ₹10,000 a year on savings account interest from banks, post offices, and co-operative banks. For senior citizens, section 80TTB raises this to ₹50,000 and also covers fixed deposit and other deposit interest, in the old regime.',
    whyItMatters:
      'For senior citizens the ₹50,000 limit under 80TTB can make a large part of deposit interest tax-free in the old regime.',
    appliesTo: ['Individuals with savings account interest', 'Senior citizens with interest income from deposits'],
    whereWillYouSeeIt: 'Bank interest certificates and the deduction schedule of the ITR.',
    whatShouldYouDo: 'Verify the interest figure from your bank certificate and claim up to the applicable limit.',
    category: 'relief',
    applicableTaxPeriod: 'Old regime only for AY 2026-27.',
    governingAct: 'Income-tax Act, 1961',
    limits: {
      maxAmount: 50000,
      conditions: ['₹10,000 under 80TTA for savings account interest', '₹50,000 under 80TTB for senior citizens on all deposit interest', 'Not available under the new regime'],
    },
    source: incomeTaxDeptSource,
  },
];
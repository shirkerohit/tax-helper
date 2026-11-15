import { IncomeSource } from './types';
import { aisSource, form16Source, incomeTaxDeptSource } from './sources';

export const incomeSources: IncomeSource[] = [
  {
    id: 'salary',
    label: 'Salary / wages',
    shortNote:
      'Salary and wages from an employer are taxable, with the standard deduction applied.',
    whatYouNeed:
      'Your salary income before tax (gross salary or CTC basics), and the tax your employer deducted under your PAN.',
    whereToGetIt:
      'Your employer or payroll portal. You receive Form 16 covering the salary paid and the TDS deducted each year.',
    reportToLookFor:
      'Form 16 from your employer, and your salary slips for the months of the year.',
    howItAffectsTax:
      'Salary is taxed at the normal slab rates. The standard deduction (₹75,000 new regime) is applied automatically, and your employer deducts TDS every month.',
    itrNote:
      'Salary fits in ITR-1 unless you have other income that changes the form. Match the salary and TDS in Form 16 with Form 26AS before filing.',
    source: form16Source,
  },
  {
    id: 'bank-interest',
    label: 'Bank / FD interest',
    shortNote: 'Interest is taxable and is reported to the tax department.',
    whatYouNeed:
      'The total interest you earned during the year from savings accounts, fixed deposits and post office accounts.',
    whereToGetIt:
      'Your bank net-banking or branch, under Tax / Certificates. Most banks provide a consolidated interest certificate for the year.',
    reportToLookFor:
      'A consolidated interest certificate, or Form 16A where the bank deducted TDS on interest above the threshold.',
    howItAffectsTax:
      'Interest is added to your income under Income from Other Sources. Banks report interest to the tax department, so the amount also appears in AIS and any TDS shows in Form 26AS.',
    itrNote:
      'Interest by itself fits in ITR-1 and ITR-2 under Income from Other Sources. Match the amount you report with AIS before filing.',
    source: aisSource,
  },
  {
    id: 'mutual-funds',
    label: 'Mutual funds',
    shortNote: 'Redemptions can create taxable capital gains.',
    whatYouNeed:
      'Details of units you sold: redemption date, amount, your purchase value, plus any dividends received.',
    whereToGetIt:
      'Your broker, fund house or AMC portal under Portfolio / Statements. Look for a capital gains statement or annual tax statement.',
    reportToLookFor:
      'A capital gains statement or yearly tax statement from your fund or broker.',
    howItAffectsTax:
      'Gains on redemption are taxable capital gains (rates differ for short-term and long-term). Dividends are taxed as Income from Other Sources. Your sales are reported to the tax department and appear in AIS.',
    itrNote:
      'Capital gains need Schedule CG. If you have capital gains, ITR-1 does not apply - ITR-2 (or a higher form) is needed.',
    source: aisSource,
  },
  {
    id: 'stocks',
    label: 'Shares / stocks',
    shortNote: 'Selling shares creates capital gains that need to be reported.',
    whatYouNeed:
      'Transaction details for the shares you sold: sale value, purchase cost, and the dates of purchase and sale.',
    whereToGetIt:
      'Your broker app or website under Reports. Look for a tax P&L or capital gains statement.',
    reportToLookFor:
      'A capital gains / tax P&L report. Shares held in a demat account are also reported in AIS sale reports.',
    howItAffectsTax:
      'Capital gains on sale are taxable (rates depend on the holding period and the type of security). The full sale consideration is reported to the tax department.',
    itrNote:
      'Capital gains require Schedule CG. This moves you out of ITR-1 toward ITR-2.',
    source: aisSource,
  },
  {
    id: 'dividends',
    label: 'Dividends',
    shortNote: 'Dividends are taxable and show up in AIS.',
    whatYouNeed:
      'The total dividends you received during the year and any tax deducted on them.',
    whereToGetIt:
      'Your broker or AMC statements, or the company records. Dividends you received are also listed in AIS.',
    reportToLookFor:
      'Dividend details in your broker or AMC annual statement, and the matching line in AIS.',
    howItAffectsTax:
      'Dividends are taxable as Income from Other Sources. TDS is often deducted and the credit appears in Form 26AS.',
    itrNote:
      'Dividends fit in ITR-1 / ITR-2 under Income from Other Sources. Dividends alone do not add a capital-gains schedule.',
    source: aisSource,
  },
  {
    id: 'freelance',
    label: 'Freelance / consulting income',
    shortNote: 'This is professional income and is taxed separately from salary.',
    whatYouNeed:
      'Your total receipts, any expenses you want to claim, and any TDS your clients deducted on your fees.',
    whereToGetIt:
      'Your own records: invoices raised, client payments, bank statements. Clients who deducted TDS give you a Form 16A.',
    reportToLookFor:
      'Your invoices and the Form 16A (TDS under sections 194J / 194C) from clients who deducted tax on your fees.',
    howItAffectsTax:
      'Freelance and consulting income is taxable as business or professional income. TDS deducted by clients is recovered as credit against your tax.',
    itrNote:
      'Freelance / professional income moves you to ITR-3 (or ITR-4 when you use the presumptive scheme). ITR-1 does not apply.',
    source: incomeTaxDeptSource,
  },
  {
    id: 'rental',
    label: 'Rental income',
    shortNote: 'Income from a rented property is taxable as house property income.',
    whatYouNeed:
      'Gross rent received, municipal taxes you paid, and any home-loan interest on the property.',
    whereToGetIt:
      'Your rental agreement and bank deposits of rent. For tax, a tenant may deduct TDS on rent above the threshold and give you a certificate.',
    reportToLookFor:
      'The rental agreement, rent receipts, municipal tax receipt, and a home-loan interest certificate.',
    howItAffectsTax:
      'Rental income is taxable under Income from House Property. A 30% standard deduction applies to net rent, and home-loan interest can be deducted.',
    itrNote:
      'One let-out house fits in ITR-1 only when there are no other complications. More than one house property moves you to ITR-2.',
    source: incomeTaxDeptSource,
  },
  {
    id: 'previous-employer',
    label: 'Previous employer',
    shortNote: 'Income and TDS from an earlier employer must also be reported.',
    whatYouNeed:
      'The Form 16 from your previous employer covering the months you worked there, and the salary you received in that period.',
    whereToGetIt:
      "Your previous employer's HR or payroll portal under Tax documents, or ask their team for a TDS certificate.",
    reportToLookFor:
      'The Form 16 from your previous employer (salary and TDS for the period you worked there).',
    howItAffectsTax:
      'Income from both employers is added together in one return. TDS from both employers appears separately in Form 26AS.',
    itrNote:
      'You file one return covering both employers. Your combined income decides the applicable ITR form.',
    source: form16Source,
  },
  {
    id: 'foreign-assets',
    label: 'Foreign income / assets',
    shortNote: 'Foreign assets and income affect reporting and the return form you can use.',
    whatYouNeed:
      'Details of any foreign bank or trading accounts, investments, property, and income earned abroad.',
    whereToGetIt:
      'Your own statements and records for the foreign accounts or investments. There is no single certificate.',
    reportToLookFor:
      'Foreign account and investment statements, and records of the income you received abroad.',
    howItAffectsTax:
      'Foreign income may be taxable in India depending on your residential status, and foreign assets must be reported. This area is situation-dependent.',
    itrNote:
      'Foreign assets or income need additional schedules and verification. They generally rule out ITR-1. Verify the applicable rules for your tax year.',
    source: incomeTaxDeptSource,
  },
  {
    id: 'esop-rsu',
    label: 'ESOP / RSU',
    shortNote: 'Employee stock benefits are taxed as perquisites when they vest.',
    whatYouNeed:
      'Details of ESOPs or RSUs that vested this year: the fair market value, any discount, and the tax your employer withheld.',
    whereToGetIt:
      "Your employer's equity or compensation portal, or HR, for the vesting and TDS details.",
    reportToLookFor:
      'A vesting statement, or the perquisite value shown in Form 16.',
    howItAffectsTax:
      'The benefit value at vesting is added to your salary as a perquisite. Tax may be withheld with salary and the credit appears in Form 26AS.',
    itrNote:
      'Usually reported as part of salary or perquisites. Confirm the exact treatment with your employer and the rules for your tax year.',
    source: form16Source,
  },
  {
    id: 'other',
    label: 'Other income',
    shortNote: 'Any other income you received during the year.',
    whatYouNeed:
      'Details of any other income, such as lottery winnings, gifts, or income not covered by the items above.',
    whereToGetIt:
      'Your own records: bank credits, receipts, and any certificates you received.',
    reportToLookFor:
      'The supporting records or certificates for the income.',
    howItAffectsTax:
      'Most other income is taxable and must be reported. Some items (such as gifts and certain winnings) have special rules.',
    itrNote:
      'Certain types of income, for example capital gains or business income, change which ITR form applies. Verify against the rules for your tax year.',
    source: incomeTaxDeptSource,
  },
];
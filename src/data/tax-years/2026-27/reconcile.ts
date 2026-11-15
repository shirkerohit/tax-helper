import { ReconcileItem, DifferencePattern, ReconciliationCase } from './types';
import {
  form16Source,
  aisSource,
  form26ASSource,
  incomeTaxDeptSource,
  capitalGainsSource,
} from './sources';

export const reconcileItems: ReconcileItem[] = [
  {
    id: 'salary-vs-payslips',
    category: 'matches',
    title: 'Salary in Form 16 matches your salary slips',
    whatToCheck: 'The gross salary in Form 16 Part B against the annual total in your salary slips.',
    howToCheck: 'Compare annual totals, not monthly figures.',
    ifOk: 'Your salary figure is consistent across documents.',
    ifDifferent: 'Ask your payroll team to explain the difference before you file.',
    sources: ['form-16', 'salary-slip'],
  },
  {
    id: 'tds-vs-26as',
    category: 'matches',
    title: 'TDS in Form 16 matches Form 26AS',
    whatToCheck: 'The TDS shown in Form 16 Part B against the TDS credited in Form 26AS for your employer.',
    howToCheck: 'Compare the total TDS by the end of the financial year.',
    ifOk: 'Your TDS credit matches what your employer reported.',
    ifDifferent: 'This needs to be checked. See the difference guide below before concluding anything.',
    sources: ['form-16', 'form-26as'],
  },
  {
    id: 'interest-ais',
    category: 'matches',
    title: 'Bank interest you earned matches AIS',
    whatToCheck: 'The interest shown in AIS against your own interest certificates.',
    howToCheck: 'Compare gross interest, before any TDS.',
    ifOk: 'Your records and the tax department statement agree.',
    ifDifferent: 'The bank reports gross interest. If it still differs, ask the bank for a breakdown.',
    sources: ['ais'],
  },
  {
    id: 'taxable-salary-vs-bank-credit',
    category: 'differences',
    title: 'Form 16 salary differs from the amount credited to your bank',
    whatToCheck: 'The salary credited in your bank statement versus the taxable salary in Form 16.',
    howToCheck: 'Compare the annual credited amount with the taxable salary in Form 16 Part B.',
    ifDifferent:
      'The bank credit is your take-home pay after PF, TDS and other deductions. Taxable salary in Form 16 is a different figure, and a difference here is usually expected, not an error.',
    sources: ['form-16', 'salary-slip'],
  },
  {
    id: 'tds-differs',
    category: 'differences',
    title: 'TDS in Form 16 differs from TDS in Form 26AS',
    whatToCheck: 'The TDS amount in Form 16 against the TDS credit in Form 26AS.',
    howToCheck: 'Check the employer (TAN) and the period, then compare the credited amount.',
    ifDifferent:
      'Timing differences are common. An employer may issue Form 16 before the TDS for the last quarter is deposited or processed. Check the credit dates in Form 26AS first.',
    sources: ['form-16', 'form-26as'],
  },
  {
    id: 'ais-transaction-not-in-records',
    category: 'differences',
    title: 'AIS shows a transaction you do not recognise',
    whatToCheck: 'Which institution reported the transaction and for which period.',
    howToCheck: 'Open the transaction detail in AIS and note the reporting entity and amount.',
    ifDifferent:
      'Do not assume it is wrong. It could be interest, dividends or a sale reported by a bank, broker or fund you used. Cross-check with that institution before deciding what to do.',
    sources: ['ais'],
  },
  {
    id: 'capital-gains-statement',
    category: 'missing',
    title: 'Capital gains statement',
    whatToCheck: 'If you sold shares or mutual funds, whether your broker or fund provides a capital gains statement.',
    howToCheck: 'Look in the broker or AMC app under tax or capital gains reports.',
    ifOk: 'Keep it: sold investments usually need Schedule CG in your return.',
    sources: ['ais'],
  },
  {
    id: 'previous-employer-form16',
    category: 'missing',
    title: 'Previous employer Form 16',
    whatToCheck: 'Whether you received your Form 16 from your previous employer for the months you worked there.',
    howToCheck: 'Check the previous employer payroll portal or contact their payroll team.',
    ifOk: 'Add the income and TDS from both employers into one return.',
    sources: ['form-16'],
  },
  {
    id: 'interest-not-identified',
    category: 'missing',
    title: 'Interest not yet identified',
    whatToCheck: 'Whether AIS or Form 26AS shows interest from a source you have not accounted for.',
    howToCheck: 'Scan the interest section of AIS and the TDS section of Form 26AS.',
    ifOk: 'Match the interest with the bank certificate, then include it in your return.',
    sources: ['ais', 'form-26as'],
  },
];

export const differencePatterns: DifferencePattern[] = [
  {
    id: 'form16-tds-vs-26as',
    title: 'TDS in Form 16 differs from TDS in Form 26AS',
    symptoms: [
      'TDS in Form 16 is higher than the credit shown in Form 26AS',
      'Form 26AS shows no credit from your employer yet',
    ],
    likelyExplanations: [
      'Employers often issue Form 16 before the tax for the last quarter is deposited or processed.',
      'It can take a few weeks for an employer TDS return to reflect in Form 26AS.',
    ],
    nextAction:
      'Check the deposit and credit dates in Form 26AS and confirm whether the TDS credit is reflected correctly. If the credit is still missing after the due date, ask your employer payroll team to confirm the TDS returns were filed.',
    source: form26ASSource,
  },
  {
    id: 'form16-salary-vs-bank-credit',
    title: 'Form 16 salary differs from what is credited to your bank',
    symptoms: [
      'The amount credited to your bank is lower than the salary in Form 16',
      'Form 16 shows a higher taxable salary than your monthly credits',
    ],
    likelyExplanations: [
      'The bank credit is take-home pay, after PF, TDS, professional tax and other deductions.',
      'Taxable salary in Form 16 is your salary before those deductions and after exemptions.',
      'Allowances such as HRA may be shown separately from the amount credited.',
    ],
    nextAction:
      'Reconcile by adding back your deductions (PF, TDS, professional tax) to the net bank credits and comparing the total with the gross salary in Form 16.',
    source: form16Source,
  },
  {
    id: 'ais-report-vs-capital-gain',
    title: 'AIS sale amount differs from the gain you expected',
    symptoms: [
      'AIS shows a sale of shares or funds you made',
      'The amount in AIS looks much larger than any profit you saw',
    ],
    likelyExplanations: [
      'AIS reports the full sale consideration, which is the total value of your sale, not your profit.',
      'Your taxable gain is the sale consideration minus your cost of purchase and eligible expenses.',
      'So the value in AIS and your taxable gain are different figures by design.',
    ],
    nextAction:
      'Compute your gain as the sale value minus your purchase cost (and eligible expenses), and report that gain in the capital-gains schedule.',
    source: aisSource,
  },
  {
    id: 'ais-interest-vs-bank-statement',
    title: 'Interest in AIS differs from your bank statement',
    symptoms: [
      'AIS shows interest from a bank where you hold an account',
      'The interest figure differs from what you calculated',
    ],
    likelyExplanations: [
      'Banks report gross interest, which is the amount before any TDS was deducted.',
      'Interest may have been credited in a different month than the one in which it was reported.',
    ],
    nextAction:
      'Compare the gross interest with your bank interest certificate. If it still differs, ask the bank for a breakdown.',
    source: aisSource,
  },
  {
    id: '26as-higher-than-computed',
    title: 'Form 26AS shows more tax than you computed from Form 16',
    symptoms: [
      'The TDS/TCS credit in Form 26AS is higher than the TDS shown in Form 16',
      'Form 26AS lists TDS lines you did not see on any certificate',
    ],
    likelyExplanations: [
      'Form 26AS shows only TDS/TCS. It can carry bank interest TDS, rent TDS, or TCS from sources outside your salary that are not in Form 16.',
      'Your own advance tax and self-assessment tax are not in Form 26AS - they appear in AIS instead.',
    ],
    nextAction:
      'Look at each TDS/TCS line in Form 26AS: match the employer TDS to Form 16 and the bank TDS to your interest certificates, and claim only the credits that are genuinely yours. Check AIS for your advance tax and self-assessment tax payments.',
    source: form26ASSource,
  },
  {
    id: 'ais-property-not-recognised',
    title: 'AIS shows a property registration you do not recognise',
    symptoms: [
      'AIS carries a high-value SFT entry for a property registration',
      'You did not buy or sell a property yourself',
    ],
    likelyExplanations: [
      'When a property is registered in the names of several co-owners, the registration is reported against all of them.',
      'A family property may be reported in your name even if you did not transact it directly.',
    ],
    nextAction:
      'Check the registration details in AIS. If the property belongs to a family member or joint holding, and you have no income to report from it, you can select the record on the AIS portal and mark it as information-only so it does not distort your pre-filled return.',
    source: aisSource,
  },
];

export const reconciliationCases: ReconciliationCase[] = [
  {
    id: 'rec-form16-tds-vs-26as',
    sourceA: 'Form 16',
    sourceB: 'Form 26AS',
    field: 'TDS on salary',
    status: 'difference',
    possibleExplanation:
      'Your employer may have deducted TDS in the final pay cycle that is still pending deposit or credit. The certificate can be issued before the tax reaches your account in Form 26AS.',
    requiredAction:
      'Check the credit date in Form 26AS for the employer TDS. If the credit is still missing after the deposit due date, contact your payroll team to confirm the TDS return was filed.',
    source: form26ASSource,
  },
  {
    id: 'rec-ais-fd-interest',
    sourceA: 'AIS',
    sourceB: 'Form 16',
    field: 'Bank fixed-deposit interest',
    status: 'difference',
    possibleExplanation:
      'AIS captures interest that banks report directly to the tax department, which salary certificates such as Form 16 do not include.',
    requiredAction:
      'Report the interest in your return under income from other sources and match it with your interest certificate.',
    source: aisSource,
  },
  {
    id: 'rec-interest-cert-vs-ais',
    sourceA: 'Interest certificate',
    sourceB: 'AIS',
    field: 'Interest income',
    status: 'matches',
    possibleExplanation:
      'Both the bank and the tax department reflect the same interest figure for the year.',
    requiredAction:
      'No action needed. Keep the interest certificate as supporting proof for the figure in your return.',
    source: aisSource,
  },
  {
    id: 'rec-broker-ltcg-vs-ais',
    sourceA: 'Broker capital gains statement',
    sourceB: 'AIS',
    field: 'Long-term capital gains',
    status: 'needs-review',
    possibleExplanation:
      'Long-term capital gains on listed equity that are exempt under section 112A up to 1.25 lakh for the assessment year 2026-27 are still reported in AIS as the sale amount. Reporting the sale does not mean the gain is taxable.',
    requiredAction:
      'Review the split in your broker statement, apply the 112A exemption where the holding qualifies, and only report the net taxable gain in Schedule CG.',
    source: capitalGainsSource,
  },
  {
    id: 'rec-form16-tds-vs-salary-slips',
    sourceA: 'Form 16',
    sourceB: 'Salary slips',
    field: 'TDS deducted',
    status: 'matches',
    possibleExplanation:
      'Form 16 aggregates the monthly TDS from your salary slips into a full-year figure.',
    requiredAction:
      'No action needed. The monthly totals and the annual certificate agree.',
    source: form16Source,
  },
  {
    id: 'rec-form24q-vs-26as',
    sourceA: 'Form 24Q',
    sourceB: 'Form 26AS',
    field: 'Quarterly TDS credit',
    status: 'matches',
    possibleExplanation:
      'Your employer files the quarterly salary TDS statement (Form 24Q) and each quarter credit appears in Form 26AS.',
    requiredAction:
      'No action needed. The quarterly statements line up with the Form 26AS credits.',
    source: form26ASSource,
  },
  {
    id: 'rec-ais-property-sft',
    sourceA: 'AIS',
    sourceB: 'Your records',
    field: 'Property registration (SFT)',
    status: 'needs-review',
    possibleExplanation:
      'A joint registration or a family property may be reported by the registrar against all co-owners, even though you have no income from it.',
    requiredAction:
      'Verify the registration details. If it is not your income, select the record in the AIS portal and mark it as information-only so it does not affect your pre-filled return.',
    source: aisSource,
  },
  {
    id: 'rec-26as-higher-than-computed',
    sourceA: 'Form 26AS',
    sourceB: 'Your computation',
    field: 'Total TDS/TCS credit',
    status: 'difference',
    possibleExplanation:
      'Form 26AS shows only TDS/TCS. Its total can exceed the salary TDS in Form 16 because it also carries bank interest TDS or TCS from other sources. Your own advance tax and self-assessment tax appear in AIS, not Form 26AS.',
    requiredAction:
      'When reconciling Form 16 to Form 26AS, compare only the employer TDS and match the other TDS/TCS lines to their certificates. Check AIS for your advance tax and self-assessment tax payments.',
    source: form26ASSource,
  },
];

export const defaultDifferencePattern: DifferencePattern = {
  id: 'verification-required',
  title: 'The difference could have several causes',
  symptoms: ['Two documents show different values for the same item'],
  likelyExplanations: [
    'We do not have enough information to determine why these values differ.',
  ],
  nextAction:
    'Keep both documents, note the difference, and verify it before filing. If you are unsure, ask the institution that issued the document.',
  needsVerification: true,
  source: incomeTaxDeptSource,
};

export const reconcileExplainer =
  'Before filing, line up four sets of information: your own records, your employer / bank / broker records, the statement the tax department has (AIS / TIS / Form 26AS), and what you intend to put in your return. A difference does not automatically mean an error - it means "this needs to be checked".';

export const differencePatternById = (id: string): DifferencePattern | undefined =>
  differencePatterns.find((p) => p.id === id);
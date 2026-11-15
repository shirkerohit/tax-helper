import { CommonMistake } from './types';
import { form16Source, form26ASSource, incomeTaxDeptSource } from './sources';

export const commonMistakes: CommonMistake[] = [
  {
    id: 'previous-employer',
    contexts: ['extraIncome', 'previous-employer'],
    warning:
      'Income and tax from both your current and your previous employer must be included in one return.',
    tip: 'Collect the Form 16 from each employer and add the income and TDS together.',
    source: form16Source,
  },
  {
    id: 'mutual-funds',
    contexts: ['extraIncome', 'mutual-funds'],
    warning:
      'Do not assume small fund redemptions are irrelevant. They create reportable capital gains.',
    tip: 'Save the capital gains statement from your fund or broker before filing.',
    source: incomeTaxDeptSource,
  },
  {
    id: 'stocks',
    contexts: ['extraIncome', 'stocks'],
    warning: 'Even small share sales create reportable capital gains.',
    tip: 'Download the tax P&L / capital gains report from your broker.',
    source: incomeTaxDeptSource,
  },
  {
    id: 'bank-interest',
    contexts: ['extraIncome', 'bank-interest'],
    warning: 'Interest is taxable even if you never received a certificate.',
    tip: 'Download an interest certificate from net-banking and match it with AIS.',
    source: form26ASSource,
  },
  {
    id: 'foreign-assets',
    contexts: ['extraIncome', 'foreign-assets'],
    warning:
      'Foreign assets and income can affect both your reporting requirements and which return form applies.',
    tip: 'Verify the applicable rules for your tax year. Foreign holdings usually mean extra schedules.',
    source: incomeTaxDeptSource,
  },
  {
    id: 'rental',
    contexts: ['extraIncome', 'rental'],
    warning:
      'Report rental income under house property and keep rent and municipal tax records handy.',
    tip: 'A 30% standard deduction applies to net rent, and home-loan interest may also be deducted.',
    source: incomeTaxDeptSource,
  },
  {
    id: 'freelance',
    contexts: ['extraIncome', 'freelance'],
    warning:
      'Clients who deducted TDS on your fees are reported separately - match those credits in Form 26AS.',
    tip: 'If you use the presumptive scheme, confirm your turnover fits the eligibility for it.',
    source: form26ASSource,
  },
  {
    id: 'esop-rsu',
    contexts: ['extraIncome', 'esop-rsu'],
    warning: 'ESOP / RSU vesting is usually added to salary as a perquisite.',
    tip: 'Keep the vesting statement and compare the value with the perquisite shown in Form 16.',
    source: form16Source,
  },
  {
    id: 'old-regime-hra',
    contexts: ['userType', 'salaried', 'regime', 'old'],
    warning:
      'Under the old regime, keep your actual rent and supporting records aligned with your HRA claim.',
    tip: 'The HRA exemption is the lowest of three amounts: HRA received, rent paid minus 10% of basic salary, and 50% (metro) or 40% (non-metro) of basic salary.',
    source: incomeTaxDeptSource,
  },
];

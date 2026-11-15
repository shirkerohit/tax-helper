import { TermComparison } from './types';
import { incomeTaxDeptSource, aisSource, taxYearRegimeSource } from './sources';

export const termComparisons: TermComparison[] = [
  {
    id: 'exemption-deduction-rebate',
    title: 'Exemption vs Deduction vs Rebate',
    clarifies: ['exemption', 'deduction', 'rebate-87a'],
    columns: ['Exemption', 'Deduction', 'Rebate'],
    rows: [
      {
        heading: 'What it does',
        values: [
          'Income is not counted at all, such as the exempt part of HRA',
          'An amount subtracted from income, such as 80C or 80D',
          'Tax is reduced directly, such as the 87A rebate',
        ],
      },
      {
        heading: 'Applied to',
        values: [
          'Income itself',
          'Gross total income',
          'Tax computed',
        ],
      },
      {
        heading: 'Effect on tax',
        values: [
          'Taxed income becomes smaller from the start',
          'Taxable income becomes smaller',
          'Final tax becomes smaller',
        ],
      },
      {
        heading: 'Regime',
        values: [
          'Mostly old regime (HRA, LTA)',
          'Deductions mostly old regime; standard deduction in both',
          'Both regimes, with different limits',
        ],
      },
      {
        heading: 'Needs proof',
        values: [
          'Yes, such as rent receipts',
          'Yes, such as investment statements',
          'No new proof; it is automatic',
        ],
      },
    ],
    conclusion:
      'Exemption keeps income out of tax, deduction shrinks taxable income, and rebate cuts the tax itself. All three can combine, but each works at a different step.',
    source: incomeTaxDeptSource,
  },
  {
    id: 'ais-tis-26as',
    title: 'AIS vs TIS vs Form 26AS',
    clarifies: ['ais', 'tis', 'form-26as'],
    columns: ['Form 26AS', 'AIS', 'TIS'],
    rows: [
      {
        heading: 'What it is',
        values: [
          'Tax credit statement for your PAN with TDS, TCS, advance and self assessment tax',
          'Complete statement of transactions and income reported by third parties',
          'Summary sheet of AIS confirming and pending amounts',
        ],
      },
      {
        heading: 'Main use',
        values: [
          'Verify tax already paid',
          'Reconcile all reported income and transactions',
          'Quick at-a-glance picture of AIS totals',
        ],
      },
      {
        heading: 'Where you see it',
        values: [
          'E-filing portal / TRACES',
          'AIS page on the e-filing portal',
          'First screen of the AIS module',
        ],
      },
      {
        heading: 'Its limit',
        values: [
          'Does not show every transaction, only tax and some high-value ones',
          'May contain incorrect or duplicate entries; has a feedback option',
          'Totals only; you must drill into AIS for details',
        ],
      },
    ],
    conclusion:
      'Use Form 26AS for tax credits, AIS for the full reported picture, and TIS as its summary. Reconcile all three with your own records before filing.',
    source: aisSource,
  },
  {
    id: 'ctc-gross-taxable',
    title: 'CTC vs Gross Salary vs Taxable Salary',
    clarifies: ['ctc', 'gross-income', 'taxable-income'],
    columns: ['CTC', 'Gross Salary', 'Taxable Salary'],
    rows: [
      {
        heading: 'What it includes',
        values: [
          'Everything the company spends on you, including employer PF',
          'Salary components before statutory deductions',
          'Salary left after exemptions, standard deduction, and deductions',
        ],
      },
      {
        heading: 'Used for',
        values: [
          'Offer letters and company budget',
          'Starting point of tax computation',
          'Computing slab tax',
        ],
      },
      {
        heading: 'How it relates',
        values: [
          'Always the largest number',
          'Smaller than CTC',
          'Smaller than gross salary',
        ],
      },
      {
        heading: 'Suitable for tax math',
        values: [
          'No',
          'Yes, as the input',
          'Yes, as the final income figure',
        ],
      },
    ],
    conclusion:
      'Never estimate tax on CTC. Start from gross salary, then apply exemptions and deductions to reach taxable salary.',
    source: incomeTaxDeptSource,
  },
  {
    id: 'tds-vs-income-tax',
    title: 'TDS vs Income Tax',
    clarifies: ['tds', 'income-tax'],
    columns: ['TDS', 'Income Tax'],
    rows: [
      {
        heading: 'What it is',
        values: [
          'Tax deducted from your income by the payer before payment',
          'Tax you owe on your total income under the slab rules',
        ],
      },
      {
        heading: 'Who acts',
        values: [
          'Your employer, bank, or other payer',
          'You, assessed in your return',
        ],
      },
      {
        heading: 'Relationship',
        values: [
          'A prepayment credited against your final tax',
          'The final liability; TDS reduces it',
        ],
      },
      {
        heading: 'If they differ',
        values: [
          'Excess TDS becomes a refund',
          'Short TDS becomes a payment at filing',
        ],
      },
    ],
    conclusion:
      'TDS is advance payment of the income tax you owe. The refund or balance arises only after you reconcile the two in your return.',
    source: incomeTaxDeptSource,
  },
  {
    id: 'fy-ty-ay',
    title: 'Financial Year vs Tax Year vs Assessment Year',
    clarifies: ['financial-year', 'assessment-year', 'tax-year'],
    columns: ['Financial Year', 'Assessment Year (AY)', 'Tax Year (TY)'],
    rows: [
      {
        heading: 'Meaning',
        values: [
          'Year in which you earn income (1 Apr to 31 Mar)',
          'Year in which that income is assessed and filed',
          'Single concept replacing the previous year and the assessment year under the Income-tax Act, 2025',
        ],
      },
      {
        heading: 'Example around AY 2026-27',
        values: [
          'FY 2025-26',
          'AY 2026-27 (income of FY 2025-26)',
          'TY 2026-27 (income 1 Apr 2026 to 31 Mar 2027)',
        ],
      },
      {
        heading: 'Used in',
        values: [
          'Salary slips, investment statements, Form 26AS',
          'ITR forms and notices under the old Act',
          'New forms and communications under the new Act',
        ],
      },
      {
        heading: 'Practical rule',
        values: [
          'Income belongs here',
          'Filing happens here under the 1961 Act',
          'Income earned and assessed in the same year',
        ],
      },
    ],
    conclusion:
      'Income is earned in the financial year. Under the 1961 Act it is filed as AY 2026-27 in the following assessment year; from TY 2026-27 the Income-tax Act, 2025 uses a single tax year that replaces the previous year and discontinues the separate assessment year, so income is assessed in the same year it is earned.',
    source: taxYearRegimeSource,
  },
  {
    id: 'old-vs-new',
    title: 'Old Regime vs New Regime',
    clarifies: ['old-vs-new-regime', 'regime-default-new'],
    columns: ['New Regime', 'Old Regime'],
    rows: [
      {
        heading: 'Default?',
        values: [
          'Yes, for salaried individuals',
          'No business/professional income: choose it directly in the ITR. With business/professional income: opt via Form 10-IEA by the due date',
        ],
      },
      {
        heading: 'Slab rates',
        values: [
          'Lower, starting 0% up to ₹4 lakh',
          'Higher, with the classic 5%/20%/30% structure',
        ],
      },
      {
        heading: 'Standard deduction',
        values: [
          '₹75,000',
          '₹50,000',
        ],
      },
      {
        heading: 'Deductions',
        values: [
          'Only a few, such as employer NPS',
          '80C, 80D, HRA, home loan interest and more',
        ],
      },
      {
        heading: '87A rebate',
        values: [
          '₹60,000 up to ₹12 lakh income',
          '₹12,500 up to ₹5 lakh income',
        ],
      },
      {
        heading: 'Better when',
        values: [
          'Your deductions are low',
          'Your deductions are high enough to offset higher rates',
        ],
      },
    ],
    conclusion:
      'The new regime wins when deductions are small; the old regime wins once your exemptions and deductions are large enough. The break-even is different for every person, so compare your own numbers.',
    source: incomeTaxDeptSource,
  },
  {
    id: 'liability-payable-refund',
    title: 'Tax Liability vs Tax Payable vs Refund',
    clarifies: ['tax-refund', 'income-tax'],
    columns: ['Tax Liability', 'Tax Payable', 'Refund'],
    rows: [
      {
        heading: 'What it is',
        values: [
          'Total tax computed on your income, including cess',
          'Liability minus TDS, TCS, and advance tax already paid',
          'Prepaid tax above your liability, returned to you',
        ],
      },
      {
        heading: 'Comes from',
        values: [
          'Slab tax, rebate, marginal relief, surcharge, cess',
          'Prepaid amounts credited to your PAN',
          'The difference when prepaid exceeds liability',
        ],
      },
      {
        heading: 'When it appears',
        values: [
          'During the computation',
          'At filing, as the amount payable',
          'After the return is processed',
        ],
      },
    ],
    conclusion:
      'Your tax bill starts as a liability, shrinks by prepaid tax into an amount payable, and turns into a refund when you prepaid more than the liability.',
    source: incomeTaxDeptSource,
  },
];
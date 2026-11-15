import { DeductionSection } from './types';
import { section80CSource, section80CCDSource, section80DSource, hraExemptionSource } from './sources';

export const deductions: DeductionSection[] = [
  {
    id: 'section-80c',
    sectionNumber: '80C',
    title: 'Investments and Expenses under Section 80C',
    simpleExplanation:
      'You can save up to ₹1,50,000 in taxes by investing in certain schemes like PPF, ELSS, LIC, and others. This deduction reduces your taxable income directly.',
    eligibleInvestments: [
      'Public Provident Fund (PPF)',
      'Equity Linked Savings Scheme (ELSS)',
      'Life Insurance Corporation (LIC) Premium',
      'National Savings Certificate (NSC)',
      '5-Year Fixed Deposit with Banks',
      'Employee Provident Fund (EPF)',
      'Sukanya Samriddhi Yojana',
      'Home Loan Principal Repayment',
      'Tuition Fees for Children (max 2 children)',
      'Stamp Duty and Registration Charges for House',
    ],
    maxLimit: 150000,
    conditions: [
      'Maximum deduction limit is ₹1,50,000 per financial year',
      'Investments or payments must be made during the financial year',
      'Lock-in periods vary by investment type',
      'ELSS has the shortest lock-in of 3 years',
      'PPF has a 15-year lock-in period',
    ],
    source: section80CSource,
  },
  {
    id: 'section-80ccd-1b',
    sectionNumber: '80CCD(1B)',
    title: 'Additional NPS Contribution under Section 80CCD(1B)',
    simpleExplanation:
      'You can claim an additional ₹50,000 tax deduction for contributions to the National Pension System (NPS), over and above the ₹1.5 lakh limit under Section 80C.',
    eligibleInvestments: [
      'National Pension System (NPS) - Tier I account contributions',
    ],
    maxLimit: 50000,
    conditions: [
      'This is in addition to the ₹1,50,000 limit under Section 80C',
      'Only contributions to Tier I NPS account are eligible',
      'Self-employed individuals can also claim this deduction',
      'Employer contributions to NPS are covered under 80CCD(2)',
    ],
    source: section80CCDSource,
  },
  {
    id: 'section-80d',
    sectionNumber: '80D',
    title: 'Health Insurance Premium under Section 80D',
    simpleExplanation:
      'You can save tax by paying health insurance premiums for yourself, your family, and your parents. The maximum deduction depends on the age of the insured person.',
    eligibleInvestments: [
      'Health Insurance Premium',
      'Preventive Health Check-up',
      'Medical Expenditure (for senior citizens without insurance)',
      'Top-up Health Insurance Premium',
    ],
    maxLimit: 50000,
    conditions: [
      'Maximum ₹25,000 for self and family (below 60 years)',
      'Maximum ₹50,000 for self and family (senior citizens aged 60+)',
      'Maximum ₹25,000 for parents (below 60 years)',
      'Maximum ₹50,000 for parents (senior citizens aged 60+)',
      'Preventive health check-up limit is ₹5,000 (within overall limit)',
      'Payment must be made through non-cash mode (except preventive health check-up)',
    ],
    source: section80DSource,
  },
  {
    id: 'hra-exemption',
    sectionNumber: '10(13A)',
    title: 'House Rent Allowance (HRA) Exemption',
    simpleExplanation:
      'If you live in a rented house and receive HRA as part of your salary, you can claim exemption on a portion of it from tax. The exempt amount is calculated based on your salary, rent paid, and city of residence.',
    eligibleInvestments: [
      'House Rent Allowance (HRA) from employer',
    ],
    maxLimit: 0,
    conditions: [
      'You must be paying rent for accommodation',
      'HRA must be part of your salary structure',
      'Exempt amount is minimum of: (a) Actual HRA received, (b) 50% of salary (metro) or 40% (non-metro), (c) Rent paid minus 10% of salary',
      'Metro cities: Mumbai, Delhi, Kolkata, Chennai',
      'You cannot claim HRA exemption and home loan benefit simultaneously for the same property',
      'Must submit rent receipts or rent agreement to employer',
    ],
    source: hraExemptionSource,
  },
];

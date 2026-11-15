import { SourceReference } from './types';

export const incomeTaxDeptSource: SourceReference = {
  organization: 'Income Tax Department',
  url: 'https://www.incometax.gov.in',
  title: 'Income Tax Department, Government of India',
  verifiedOn: '2026-09-05',
  confidence: 'verified',
};

export const cbdtNotificationSource: SourceReference = {
  organization: 'CBDT',
  url: 'https://www.incometax.gov.in/iec/foportal/about-us/central-board-of-direct-taxes',
  title: 'Central Board of Direct Taxes',
  verifiedOn: '2026-09-05',
  confidence: 'verified',
};

export const incomeTaxSlabsSource: SourceReference = {
  organization: 'Income Tax Department',
  url: 'https://www.incometax.gov.in/iec/foportal/help/individual/return-applicable-1',
  title: 'Income Tax Slabs and Rates',
  verifiedOn: '2026-09-05',
  confidence: 'verified',
};

export const section80CSource: SourceReference = {
  organization: 'Income Tax Department',
  url: 'https://www.incometaxindia.gov.in/w/section-80c-63',
  title: 'Section 80C - Deductions on Life Insurance Premium, PPF, NSC, etc.',
  verifiedOn: '2026-09-05',
  confidence: 'verified',
};

export const section80CCDSource: SourceReference = {
  organization: 'Income Tax Department',
  url: 'https://www.incometaxindia.gov.in/w/section-80ccd-20',
  title: 'Section 80CCD - National Pension System',
  verifiedOn: '2026-09-05',
  confidence: 'verified',
};

export const section80DSource: SourceReference = {
  organization: 'Income Tax Department',
  url: 'https://www.incometaxindia.gov.in/w/section-80d',
  title: 'Section 80D - Health Insurance Premium',
  verifiedOn: '2026-09-05',
  confidence: 'verified',
};

export const hraExemptionSource: SourceReference = {
  organization: 'Income Tax Department',
  url: 'https://www.incometaxindia.gov.in/w/schedule_10_13a',
  title: 'Schedule 10(13A) - House Rent Allowance (HRA) Exemption',
  verifiedOn: '2026-09-05',
  confidence: 'verified',
};

export const form16Source: SourceReference = {
  organization: 'Income Tax Department',
  url: 'https://www.incometax.gov.in/iec/foportal/help/individual/return-applicable-1',
  title: 'Form 16 - TDS Certificate',
  verifiedOn: '2026-09-05',
  confidence: 'verified',
};

export const aisSource: SourceReference = {
  organization: 'Income Tax Department',
  url: 'https://www.incometax.gov.in/iec/foportal/help/all-topics/e-filing-services/ais-annual-information-statement',
  title: 'Annual Information Statement (AIS)',
  verifiedOn: '2026-09-05',
  confidence: 'verified',
};

export const form26ASSource: SourceReference = {
  organization: 'Income Tax Department',
  url: 'https://www.incometax.gov.in/iec/foportal/help/all-topics/e-filing-services/ais-annual-information-statement',
  title: 'AIS FAQ - Difference between AIS and Form 26AS',
  verifiedOn: '2026-09-06',
  confidence: 'verified',
};

export const form10IEASource: SourceReference = {
  organization: 'Income Tax Department',
  url: 'https://www.incometax.gov.in/iec/foportal/newformpage/forms/form10-iea-UM',
  title: 'Form 10-IEA - Regime choice for taxpayers with business/professional income',
  verifiedOn: '2026-09-06',
  confidence: 'verified',
};

export const taxYearRegimeSource: SourceReference = {
  organization: 'Income Tax Department',
  url: 'https://www.incometax.gov.in/iec/foportal/help/all-topics/e-filing-services/objective-and-scope-new-act-faq',
  title: 'Objective and Scope of the New Act - FAQ',
  verifiedOn: '2026-09-06',
  confidence: 'verified',
};

export const itrFormsSource: SourceReference = {
  organization: 'Income Tax Department',
  url: 'https://www.incometax.gov.in/iec/foportal/help/individual/return-applicable-1',
  title: 'ITR Forms for Individuals',
  verifiedOn: '2026-09-05',
  confidence: 'verified',
};

export const panSource: SourceReference = {
  organization: 'Income Tax Department',
  url: 'https://www.incometax.gov.in/iec/foportal/help/all-topics/non-tds',
  title: 'PAN - Permanent Account Number',
  verifiedOn: '2026-09-05',
  confidence: 'verified',
};

export const aadhaarSource: SourceReference = {
  organization: 'UIDAI',
  url: 'https://uidai.gov.in',
  title: 'UIDAI - Aadhaar',
  verifiedOn: '2026-09-05',
  confidence: 'verified',
};

export const eVerificationSource: SourceReference = {
  organization: 'Income Tax Department',
  url: 'https://www.incometax.gov.in/iec/foportal/help/all-topics/e-filing-services/e-filing',
  title: 'E-Verification of Income Tax Return',
  verifiedOn: '2026-09-05',
  confidence: 'verified',
};

export const capitalGainsSource: SourceReference = {
  organization: 'Income Tax Department',
  url: 'https://www.incometaxindia.gov.in/w/section-112a-60',
  title: 'Section 112A - Long-term capital gains on listed equity shares',
  verifiedOn: '2026-09-05',
  confidence: 'verified',
};

export const section80GSource: SourceReference = {
  organization: 'Income Tax Department',
  url: 'https://www.incometaxindia.gov.in/w/section-80-g-101-c-i',
  title: 'Section 80G - Donations',
  verifiedOn: '2026-09-05',
  confidence: 'verified',
};

export const section24Source: SourceReference = {
  organization: 'Income Tax Department',
  url: 'https://www.incometaxindia.gov.in/w/section-24-24-b',
  title: 'Section 24 - Income from House Property',
  verifiedOn: '2026-09-05',
  confidence: 'verified',
};

export const form16ASource: SourceReference = {
  organization: 'Income Tax Department',
  url: 'https://www.incometax.gov.in/iec/foportal/help/individual/tds-1',
  title: 'Form 16A - TDS Certificate for Non-Salary Payments',
  verifiedOn: '2026-09-05',
  confidence: 'verified',
};

interface SourceDirectoryEntry {
  id: string;
  label: string;
  reference: SourceReference;
}

export const sourceDirectory: SourceDirectoryEntry[] = [
  {
    id: 'income-tax-dept',
    label: 'Income Tax Department portal',
    reference: incomeTaxDeptSource,
  },
  {
    id: 'slabs',
    label: 'Income tax slabs and rates',
    reference: incomeTaxSlabsSource,
  },
  {
    id: 'cbdt',
    label: 'CBDT notifications',
    reference: cbdtNotificationSource,
  },
  {
    id: 'section-80c',
    label: 'Section 80C deductions',
    reference: section80CSource,
  },
  {
    id: 'section-80ccd',
    label: 'Section 80CCD - NPS',
    reference: section80CCDSource,
  },
  {
    id: 'section-80d',
    label: 'Section 80D - Health insurance',
    reference: section80DSource,
  },
  {
    id: 'hra',
    label: 'Schedule 10(13A) - HRA',
    reference: hraExemptionSource,
  },
  {
    id: 'form-16',
    label: 'Form 16 - Salary TDS certificate',
    reference: form16Source,
  },
  {
    id: 'form-16a',
    label: 'Form 16A - Non-salary TDS certificate',
    reference: form16ASource,
  },
  {
    id: 'ais',
    label: 'Annual Information Statement (AIS)',
    reference: aisSource,
  },
  {
    id: 'form-26as',
    label: 'Form 26AS - Tax credit statement (TDS/TCS)',
    reference: form26ASSource,
  },
  {
    id: 'form-10-iea',
    label: 'Form 10-IEA - Regime choice',
    reference: form10IEASource,
  },
  {
    id: 'new-act-faq',
    label: 'Objective and scope of the new Act',
    reference: taxYearRegimeSource,
  },
  {
    id: 'itr-forms',
    label: 'ITR forms for individuals',
    reference: itrFormsSource,
  },
  {
    id: 'pan',
    label: 'PAN',
    reference: panSource,
  },
  {
    id: 'aadhaar',
    label: 'Aadhaar (UIDAI)',
    reference: aadhaarSource,
  },
  {
    id: 'e-verification',
    label: 'E-verification of returns',
    reference: eVerificationSource,
  },
  {
    id: 'section-112a',
    label: 'Section 112A - LTCG on listed equity',
    reference: capitalGainsSource,
  },
  {
    id: 'section-80g',
    label: 'Section 80G - Donations',
    reference: section80GSource,
  },
  {
    id: 'section-24',
    label: 'Section 24 - House property',
    reference: section24Source,
  },
];

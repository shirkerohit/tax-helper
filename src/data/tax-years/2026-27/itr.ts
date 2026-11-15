import { ItrForm, ItrFormId, ItrQuestion } from './types';
import { incomeTaxDeptSource } from './sources';

export const itrDisclaimer =
  'This is guidance to narrow down your options. Return-form eligibility can change, so always verify the applicable form for your tax year before filing, and refer to the official guidance from the Income Tax Department.';

export const itrQuestions: ItrQuestion[] = [
  {
    id: 'salaried',
    label: 'Are you a salaried employee or pensioner?',
  },
  {
    id: 'business',
    label: 'Do you earn business or professional income?',
    hint: 'For example freelancing, consulting, trade, or running a business',
  },
  {
    id: 'sold-investments',
    label: 'Did you sell shares, mutual funds or property this year?',
    hint: 'Sales create capital gains that need separate reporting',
  },
  {
    id: 'foreign',
    label: 'Do you hold foreign assets or earn foreign income?',
  },
  {
    id: 'multiple-houses',
    label: 'Do you own more than one house property?',
  },
  {
    id: 'losses',
    label: 'Do you have capital losses or other losses to set off or carry forward?',
  },
  {
    id: 'income-below-50l',
    label: 'Is your total income below about Rs 50 lakh?',
  },
];

export const itrForms: ItrForm[] = [
  {
    id: 'ITR-1',
    whenToUse:
      'The simplest return, used by most salaried people. It covers salary and pension, income from house property, and income from other sources such as interest, when your total income is below Rs 50 lakh and you have no capital gains, foreign assets or business income.',
    questions: itrQuestions,
    qualifies: [
      {
        condition: 'You are a salaried employee or pensioner',
        reason: 'Salary and pension income are reported in ITR-1',
      },
      {
        condition: 'You have no business or professional income',
        reason: 'Business income needs a different form',
      },
      {
        condition: 'You did not sell shares, mutual funds or property',
        reason: 'Capital gains need Schedule CG, which ITR-1 does not have',
      },
      {
        condition: 'You have no foreign assets or income',
        reason: 'Foreign holdings need separate schedules',
      },
      {
        condition: 'You own only one house property',
        reason: 'More than one house property needs a detailed schedule',
      },
      {
        condition: 'Your total income is below Rs 50 lakh',
        reason: 'Higher income adds reporting in the return',
      },
    ],
    exclusions: [
      'Being a Director in any company (listed or unlisted)',
      'Earning any short-term capital gain, however small',
      'Long-term capital gains under section 112A above Rs 1.25 lakh',
      'Holding any unlisted equity shares during the year',
      'Holding any foreign asset or earning any foreign income',
      'Having a deferred ESOP tax benefit to report',
      'Having brought-forward or carry-forward losses',
    ],
    changesForm: [
      {
        condition: 'You sold shares, mutual funds or property',
        goesTo: 'ITR-2',
        why: 'Capital gains need Schedule CG',
      },
      {
        condition: 'You hold foreign assets or income',
        goesTo: 'ITR-2',
        why: 'Foreign assets need Schedule FA',
      },
      {
        condition: 'You own more than one house property',
        goesTo: 'ITR-2',
        why: 'Multiple house properties need detailed reporting',
      },
      {
        condition: 'Your income is Rs 50 lakh or more',
        goesTo: 'ITR-2',
        why: 'Higher income adds reporting schedules',
      },
      {
        condition: 'You have business or professional income',
        goesTo: 'ITR-3',
        why: 'Business income is reported in ITR-3',
      },
    ],
    source: incomeTaxDeptSource,
  },
  {
    id: 'ITR-2',
    whenToUse:
      'For individuals who do not have business or professional income but do have capital gains, foreign assets or income, more than one house property, or income that does not fit ITR-1. This is also the form for non-salaried individuals reporting income from other sources.',
    questions: itrQuestions,
    qualifies: [
      {
        condition: 'You sold shares, mutual funds or property',
        reason: 'Capital gains are reported in Schedule CG',
      },
      {
        condition: 'You hold foreign assets or income',
        reason: 'Foreign assets are reported in Schedule FA',
      },
      {
        condition: 'You own more than one house property',
        reason: 'Multiple properties are reported in detail',
      },
      {
        condition: 'You have no business or professional income',
        reason: 'Business income is not covered by ITR-2',
      },
    ],
    changesForm: [
      {
        condition: 'You have business or professional income',
        goesTo: 'ITR-3',
        why: 'Business income is reported in ITR-3',
      },
      {
        condition: 'You use the presumptive scheme for business income',
        goesTo: 'ITR-4',
        why: 'Presumptive business income is reported in ITR-4',
      },
    ],
    source: incomeTaxDeptSource,
  },
  {
    id: 'ITR-3',
    whenToUse:
      "For individuals and Hindu Undivided Families with business or professional income that is not covered by the presumptive scheme. It also covers capital gains, foreign assets and other income sources.",
    questions: itrQuestions,
    qualifies: [
      {
        condition: 'You have business or professional income',
        reason: 'Business income is reported in ITR-3',
      },
      {
        condition: 'You do not use the presumptive scheme',
        reason: 'Non-presumptive income needs full reporting in ITR-3',
      },
    ],
    changesForm: [
      {
        condition: 'You use the presumptive scheme for your business income',
        goesTo: 'ITR-4',
        why: 'Presumptive business income is reported in ITR-4',
      },
    ],
    source: incomeTaxDeptSource,
  },
  {
    id: 'ITR-4',
    whenToUse:
      'The presumptive return for individuals, firms and Hindu Undivided Families with business or professional income under the presumptive scheme (sections 44AD, 44ADA and 44AE).',
    questions: itrQuestions,
    qualifies: [
      {
        condition: 'You used the presumptive scheme for business or professional income',
        reason: 'Presumptive income is reported in ITR-4',
      },
      {
        condition: 'Your total income is below Rs 50 lakh',
        reason: 'The presumptive return is limited to this income band',
      },
    ],
    exclusions: [
      'Being a Director in any company (listed or unlisted)',
      'Earning any short-term capital gain, however small',
      'Long-term capital gains under section 112A above Rs 1.25 lakh',
      'Holding any unlisted equity shares during the year',
      'Holding any foreign asset or earning any foreign income',
      'Having a deferred ESOP tax benefit to report',
      'Having brought-forward or carry-forward losses',
      'Total income of Rs 50 lakh or more',
    ],
    changesForm: [
      {
        condition: 'You want to claim expenses instead of presumptive income',
        goesTo: 'ITR-3',
        why: 'Claiming actual expenses means a normal business return in ITR-3',
      },
      {
        condition: 'You are a Director or hold unlisted equity shares',
        goesTo: 'ITR-3',
        why: 'These holdings disqualify the presumptive ITR-4 form',
      },
    ],
    note: 'ITR-4 is not mandatory - it is a simplified return you may choose. Eligible taxpayers may instead file ITR-3 with full books of account. Verify your eligibility against the exclusion list above.',
    source: incomeTaxDeptSource,
  },
];

interface ItrDecision {
  formId: ItrFormId;
  form: ItrForm;
  reasons: string[];
  changes: ItrForm['changesForm'];
}

export function decideItrForm(answers: Record<string, unknown>): ItrDecision {
  const business = answers.business;
  const soldInvestments = answers['sold-investments'] === true;
  const foreign = answers.foreign === true;
  const multipleHouses = answers['multiple-houses'] === true;
  const salaried = answers.salaried === true;
  const incomeBelow = answers['income-below-50l'] !== false;
  const hasLosses = answers.losses === true;

  let formId: ItrFormId;
  if (business === 'normal') {
    formId = 'ITR-3';
  } else if (business === 'presumptive') {
    // Presumptive ITR-4 is disqualified by losses (and by director, unlisted
    // equity, capital gains, foreign assets - see the form exclusions).
    formId = hasLosses ? 'ITR-3' : 'ITR-4';
  } else if (soldInvestments || foreign || multipleHouses || hasLosses) {
    // Carried-forward losses disqualify ITR-1, so they push to ITR-2.
    formId = 'ITR-2';
  } else if (!salaried) {
    formId = 'ITR-2';
  } else if (incomeBelow) {
    formId = 'ITR-1';
  } else {
    formId = 'ITR-2';
  }

  const form = itrForms.find((f) => f.id === formId)!;
  const reasons = form.qualifies.map((q) => q.reason);

  return { formId, form, reasons, changes: form.changesForm };
}
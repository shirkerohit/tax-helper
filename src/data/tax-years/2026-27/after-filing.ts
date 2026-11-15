import { AfterFilingConcept } from './types';
import { incomeTaxDeptSource } from './sources';

export const afterFilingConcepts: AfterFilingConcept[] = [
  {
    id: 'acknowledgement',
    title: 'Acknowledgement (ITR-V)',
    simpleExplanation:
      'After you submit your return, the portal generates an acknowledgement with a unique number.',
    whatToDo: 'Keep it. It is your proof of filing and is needed for e-verification.',
    whenItHappens: 'Immediately after you submit the return.',
    source: incomeTaxDeptSource,
  },
  {
    id: 'e-verify',
    title: 'E-Verification',
    simpleExplanation:
      'Your return must be verified, usually online (Aadhaar OTP, net-banking or EVC), within 30 days of filing.',
    whatToDo:
      'Verify your return within 30 days. An unverified return is treated as if it was not filed.',
    whenItHappens: 'Right after filing, and before the return can be processed.',
    source: incomeTaxDeptSource,
  },
  {
    id: 'processing',
    title: 'Processing',
    simpleExplanation:
      'After verification, the tax department processes the return and may ask for more information.',
    whatToDo:
      'Keep your documents until processing completes, and respond to any request within the time given.',
    whenItHappens: 'Usually within a few weeks to months after e-verification.',
    source: incomeTaxDeptSource,
  },
  {
    id: 'refund',
    title: 'Refund',
    simpleExplanation:
      'If you paid more tax than your actual liability, the excess is refunded to your registered bank account.',
    whatToDo:
      'Ensure your bank account is registered and validated on the portal so the refund arrives without delay.',
    whenItHappens: 'After the return is processed.',
    source: incomeTaxDeptSource,
  },
  {
    id: 'demand',
    title: 'Demand',
    simpleExplanation:
      'If the tax you paid was less than your liability, you may receive a demand to pay the difference, with interest if applicable.',
    whatToDo:
      'Check the computation in the demand notice. Pay by the due date if it is correct, or respond if you disagree.',
    whenItHappens: 'After the return is processed.',
    source: incomeTaxDeptSource,
  },
  {
    id: 'revised-return',
    title: 'Revised return',
    simpleExplanation:
      'If you find an error in a filed return, you can file a revised return within the allowed window.',
    whatToDo:
      'File a revised return within the time allowed instead of leaving the mistake in place.',
    whenItHappens: 'If you discover a mistake after filing.',
    source: incomeTaxDeptSource,
  },
  {
    id: 'defective-return',
    title: 'Defective return',
    simpleExplanation:
      'If the department considers the return incomplete, it may mark it defective and give you time to fix it.',
    whatToDo:
      'Submit the additional information within the given time, otherwise the return is treated as invalid.',
    whenItHappens: 'During processing of the return.',
    source: incomeTaxDeptSource,
  },
  {
    id: 'notice',
    title: 'Notice / communication',
    simpleExplanation:
      'The department may send queries about your return or income details, for example about a mismatch in AIS.',
    whatToDo:
      'Read it, respond within the due date, and keep your records. For complex matters, professional assistance may be appropriate.',
    whenItHappens: 'Any time after filing.',
    source: incomeTaxDeptSource,
  },
];
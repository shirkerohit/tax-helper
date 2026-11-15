import { TaxDocumentV2 } from './types';
import {
  form16Source,
  form16ASource,
  aisSource,
  form26ASSource,
  section80CSource,
  section24Source,
  capitalGainsSource,
  hraExemptionSource,
} from './sources';

export const documents: TaxDocumentV2[] = [
  {
    id: 'form-16',
    title: 'Form 16',
    whatIsIt:
      'Form 16 is a TDS (Tax Deducted at Source) certificate issued by your employer. It contains details of your salary income and the tax deducted from it.',
    whyDoINeedIt:
      'It is the primary document for filing your income tax return as a salaried employee. It shows your total income and the tax already paid on your behalf.',
    whereDoIGetIt:
      'Your employer must issue Form 16 by June 15 of the assessment year. You can also download it from the TRACES portal.',
    whatShouldICheck:
      'Verify your PAN, salary components, total income, and tax deducted. Ensure the figures match your salary slips and bank statements.',
    whereWillIUseIt:
      'While filing your Income Tax Return (ITR). The details from Form 16 are directly used in ITR-1 or ITR-2.',
    whereToLook:
      'Employer payroll / HR portal -> Tax documents -> Form 16 (a downloadable PDF, usually available before 15 June).',
    fields: [
      {
        label: 'Employer TAN and name',
        whereInDoc: 'Header, employer details block',
        meaning:
          'The Tax Deduction Account Number (TAN) and official name of your employer who deducted the tax',
        usedFor: 'Matches the deductor rows in Form 26AS',
        compareAgainst: ['Form 26AS', 'AIS'],
      },
      {
        label: 'Your PAN',
        whereInDoc: 'Header, employee details block',
        meaning:
          'Your Permanent Account Number, used to credit the TDS to your account',
        usedFor: 'Confirms the certificate belongs to you',
        compareAgainst: ['PAN card', 'Form 26AS'],
      },
      {
        label: 'Gross salary',
        whereInDoc: 'Part B, the salary detail rows issued by the employer',
        meaning:
          'Your total salary income before exemptions and deductions for the year',
        usedFor: 'Carried into your return as salary income',
        compareAgainst: ['Salary slips', 'AIS'],
      },
      {
        label: 'Taxable salary',
        whereInDoc: 'Part B, after exemptions and the standard deduction',
        meaning:
          'The salary figure on which tax is actually computed by your employer',
        usedFor: 'Matches the salary line you report in your ITR',
      },
      {
        label: 'TDS (tax deducted at source)',
        whereInDoc: 'Part B, the TDS total',
        meaning:
          'The tax your employer deducted and deposited on your behalf',
        usedFor: 'Claimed as TDS credit in your return; must match Form 26AS',
        compareAgainst: ['Form 26AS', 'AIS'],
      },
      {
        label: 'Deductions your employer considered',
        whereInDoc: 'Part B, the deduction row under salary',
        meaning:
          'Exemptions and deductions (such as HRA) already accounted for by your employer',
        usedFor: 'Shows what your employer already applied, so you do not double claim',
        compareAgainst: ['Your own deduction proofs'],
      },
    ],
    compareAgainst: [
      {
        with: 'Form 26AS',
        target: 'TDS credit',
        howToCompare:
          'Match the TDS total in Form 16 Part B with the employer TDS credit in Form 26AS.',
        whyItMatters:
          'This is how you claim credit for the tax already paid on your salary.',
      },
      {
        with: 'AIS',
        target: 'Salary and tax paid',
        howToCompare:
          'Check the salary and TDS lines in AIS against Form 16.',
        whyItMatters:
          'AIS is what the tax department has on file - it should broadly agree.',
      },
      {
        with: 'Salary slips',
        target: 'Gross salary',
        howToCompare:
          'Compare the annual gross salary with the total of your slips.',
        whyItMatters:
          'Catches a wrong salary figure before it goes into your return.',
      },
    ],
    whatIfMissing:
      'Ask your employer payroll team for a copy. Employers must issue Form 16, usually by 15 June. If your employer did not deduct TDS, ask for a salary certificate instead.',
    whatIfMismatch:
      'First check the numbers yourself: bank credits plus salary deductions should equal gross salary. If TDS differs from Form 26AS, check the credit dates - the employer may have issued Form 16 before depositing the tax. Contact payroll for anything you cannot explain.',
    reads: [
      {
        id: 'identify',
        heading: 'Whose certificate this is',
        body: 'The header of Form 16 shows the employer name and TAN plus your PAN, name and address.',
        highlight: 'Make sure your PAN and the employer name are correct at the top.',
      },
      {
        id: 'salary',
        heading: 'Your salary information',
        body: 'Part B of your Form 16 shows what your employer reported: your salary, exemptions and deductions, and the taxable salary.',
        highlight: 'Look for the rows under Part B labelled salary, exemption and deductible amount.',
      },
      {
        id: 'tds',
        heading: 'The tax your employer deducted',
        body: 'The TDS section shows the total tax your employer took from your salary and deposited to the tax department across the year.',
        highlight: 'Find the TDS total and note it down - you will match it against Form 26AS.',
      },
      {
        id: 'deductions',
        heading: 'Deductions your employer considered',
        body: 'Employers account for some exemptions (like HRA) while computing salary tax. This row tells you what was already applied.',
        highlight: 'Note the deductions row so you do not claim the same amount twice.',
      },
    ],
    provider: {
      name: 'Employer (payroll / HR)',
      how: 'Downloadable from your employer HR or payroll portal; also available via TRACES.',
    },
    source: form16Source,
  },
  {
    id: 'form-16a',
    title: 'Form 16A',
    whatIsIt:
      'Form 16A is the TDS certificate issued when tax is deducted on non-salary payments, such as bank fixed-deposit interest, rent, fees to a professional, or commission. Each deductor who deducted TDS from you issues a separate Form 16A.',
    whyDoINeedIt:
      'You need it to claim credit for TDS deducted on your non-salary income, such as interest, rent or professional fees, while filing your return.',
    whereDoIGetIt:
      'The person or organisation that deducted the tax (your bank, tenant, client) issues it, usually downloadable monthly or quarterly from their portal or via TRACES.',
    whatShouldICheck:
      'Confirm the deductor name and TAN, the deductee (your) name and PAN, the section under which TDS was deducted, the TDS rate, the quarter and the challan details.',
    whereWillIUseIt:
      'While filing your ITR to claim TDS credit. The amounts also show up in AIS and Form 26AS, so you cross-check all three.',
    whereToLook:
      'From the deductor (bank or client) or from TRACES (tdscpc.gov.in) under TDS certificates.',
    fields: [
      {
        label: 'Deductor name and TAN',
        whereInDoc: 'Top block, deductor details',
        meaning:
          'The organisation that deducted TDS from your payment, with its Tax Deduction Account Number',
        usedFor: 'Matches the deductor rows in Form 26AS and AIS',
        compareAgainst: ['Form 26AS', 'AIS'],
      },
      {
        label: 'Deductee name and PAN',
        whereInDoc: 'Top block, deductee details',
        meaning:
          'Your name and Permanent Account Number as registered with the deductor',
        usedFor: 'Confirms the credit is booked to your account',
        compareAgainst: ['PAN card'],
      },
      {
        label: 'TDS section and rate',
        whereInDoc: 'Details table, section and rate columns',
        meaning:
          'The section of the Income-tax Act under which tax was deducted (for example 194A for interest) and the rate applied',
        usedFor: 'Confirms the correct rate was used',
        compareAgainst: ['AIS'],
      },
      {
        label: 'Amount paid or credited',
        whereInDoc: 'Details table, amount column',
        meaning:
          'The gross amount on which TDS was deducted',
        usedFor: 'Reports this income in your return',
        compareAgainst: ['AIS', 'Interest certificate', 'Rent agreement'],
      },
      {
        label: 'TAN and PAN',
        whereInDoc: 'Deductor and deductee blocks',
        meaning:
          'The deductor TAN and your PAN that identify the transaction',
        usedFor: 'Matches the TDS credit in Form 26AS',
        compareAgainst: ['Form 26AS'],
      },
      {
        label: 'Quarter and financial year',
        whereInDoc: 'Details table, period columns',
        meaning:
          'Which quarter of the financial year the TDS relates to',
        usedFor: 'Matches the quarterly credit rows in Form 26AS',
        compareAgainst: ['Form 26AS'],
      },
      {
        label: 'Challan details',
        whereInDoc: 'Details table, challan row',
        meaning:
          'The challan serial, BSR code and date on which the deductor deposited the TDS',
        usedFor: 'Lets you confirm the tax was actually deposited with the department',
        compareAgainst: ['Form 26AS'],
      },
    ],
    compareAgainst: [
      {
        with: 'Form 26AS',
        target: 'TDS credit',
        howToCompare:
          'Match each non-salary TDS certificate with the corresponding deductor row in Form 26AS.',
        whyItMatters:
          'This is how you claim the TDS credit for interest, rent and fee income.',
      },
      {
        with: 'AIS',
        target: 'Amount paid or credited',
        howToCompare:
          'Compare the amount shown on Form 16A with the income line in AIS.',
        whyItMatters:
          'AIS captures the same transaction from the deductor report, so it should agree.',
      },
    ],
    whatIfMissing:
      'Ask the deductor (bank, tenant or client) to issue it. Deductors must provide a TDS certificate. You can also check TRACES to see if a certificate was filed.',
    whatIfMismatch:
      'Check the deductor TAN, your PAN, the quarter and the section. A mismatch usually comes from the wrong deductor being quoted or a timing difference in when the tax was deposited. Confirm against Form 26AS before claiming credit.',
    reads: [
      {
        id: 'parties',
        heading: 'Who deducted and who for',
        body: 'The top of Form 16A carries the deductor (bank or client) and the deductee (you), including TAN and PAN.',
        highlight: 'Check that the deductor TAN and your PAN are correct.',
      },
      {
        id: 'tds-line',
        heading: 'The amount and the TDS',
        body: 'The table shows the amount paid or credited and the tax deducted under a specific section and rate.',
        highlight: 'Note the section (like 194A for interest) and the gross amount paid.',
      },
      {
        id: 'deposit',
        heading: 'Was the TDS deposited',
        body: 'The challan details show when the deductor deposited the tax to the department.',
        highlight: 'A deposited challan means the credit should appear in Form 26AS shortly.',
      },
    ],
    provider: {
      name: 'Each deductor (bank, tenant, client)',
      how: 'Issued by whoever deducted the TDS, downloadable from their portal or via TRACES.',
    },
    source: form16ASource,
  },
  {
    id: 'ais',
    title: 'Annual Information Statement (AIS)',
    whatIsIt:
      'AIS is a comprehensive statement that shows all financial transactions reported to the Income Tax Department during the financial year, including TDS, TCS, SFT high-value transactions, property registrations, interest, dividends and securities transactions.',
    whyDoINeedIt:
      'It helps you verify that all your income sources are correctly reported to the tax department. Any discrepancy between AIS and your ITR can trigger a notice, so it is a key cross-check before filing.',
    whereDoIGetIt:
      'Log in to the Income Tax e-filing portal (incometax.gov.in) and navigate to the AIS section under Services.',
    whatShouldICheck:
      'Compare AIS data with your actual income. Check for any unknown transactions or discrepancies. Report any errors through the feedback mechanism.',
    whereWillIUseIt:
      'Before filing your ITR to ensure all income is reported correctly. Use it as a reference to cross-check your tax return.',
    whereToLook:
      'Income Tax e-filing portal (incometax.gov.in) -> Services -> Annual Information Statement (AIS).',
    fields: [
      {
        label: 'Reported financial transactions',
        whereInDoc: 'AIS main transaction table',
        meaning:
          'Every transaction reported to the tax department - TDS, TCS, SFT high-value purchases, interest, dividends, property registrations and securities sales',
        usedFor: 'A checklist of what the tax department already knows about you',
        compareAgainst: ['Your own records'],
      },
      {
        label: 'TDS / TCS information',
        whereInDoc: 'AIS tax information section',
        meaning:
          'Tax deducted at source and tax collected at source reported against your PAN',
        usedFor: 'Claims tax credit and matches Form 26AS',
        compareAgainst: ['Form 26AS', 'Form 16A'],
      },
      {
        label: 'SFT high-value transactions',
        whereInDoc: 'AIS statement of financial transactions section',
        meaning:
          'High-value transactions reported by reporting entities, such as property registrations, high-value deposits and mutual fund purchases',
        usedFor: 'Lets you confirm or dispute high-value items before filing',
        compareAgainst: ['Purchase records', 'Property registration'],
      },
      {
        label: 'Interest and dividend',
        whereInDoc: 'AIS income section',
        meaning:
          'Interest on deposits and dividends reported by banks, post office and companies',
        usedFor: 'Reported as income in your return',
        compareAgainst: ['Interest certificate', 'Form 16A'],
      },
      {
        label: 'Securities and property transactions',
        whereInDoc: 'AIS transaction section',
        meaning:
          'Sales of shares and mutual funds and property registrations reported to the department',
        usedFor: 'Prompts capital gains reporting and property verification',
        compareAgainst: ['Capital gains statement', 'Property registration'],
      },
      {
        label: 'Taxpayer Information Summary (TIS)',
        whereInDoc: 'AIS summary section',
        meaning:
          'A processed view of your financial data used to pre-fill your return',
        usedFor: 'Source for pre-filled fields when you file',
      },
      {
        label: 'Reporting sources',
        whereInDoc: 'Transaction detail rows',
        meaning:
          'Which bank, broker, fund or office reported each item',
        usedFor: 'Tells you where to go if an entry is wrong',
      },
    ],
    compareAgainst: [
      {
        with: 'Your records',
        target: 'Every reported transaction',
        howToCompare:
          'Go down the list and confirm each item against your own statements.',
        whyItMatters:
          'Anything you cannot match might need attention before you file.',
      },
      {
        with: 'Form 26AS',
        target: 'Tax paid',
        howToCompare:
          'Compare the TDS / TCS section of AIS with Form 26AS.',
        whyItMatters: 'Tax paid and reported income should line up.',
      },
      {
        with: 'Form 16A',
        target: 'Non-salary TDS',
        howToCompare:
          'Match each Form 16A with the corresponding AIS entry.',
        whyItMatters:
          'Confirms the TDS certificates match what the department has on file.',
      },
    ],
    whatIfMissing:
      'AIS is generated for you on the portal, so it is always available. If it looks empty or stale, refresh and check again - information is added as institutions file their reports.',
    whatIfMismatch:
      'Use the feedback option on the portal for any entry you disagree with, and keep your own records. A mismatch is a thing to check, not necessarily an error - investigate before changing your return.',
    reads: [
      {
        id: 'pull',
        heading: 'How to pull your statement',
        body: 'On the income tax portal, open Services and then Annual Information Statement (AIS). Trigger a fresh pull so you see the latest reported information.',
        highlight: 'Pull a recent copy of AIS a few weeks before filing so it covers the final quarter reports.',
      },
      {
        id: 'transactions',
        heading: 'What the tax department sees',
        body: 'AIS lists the transactions reported about you - TDS, TCS, SFT, interest, dividends, property sales, share sales and more.',
        highlight: 'Skim the transaction list for anything in your name that you do not recognise.',
      },
      {
        id: 'highvalue',
        heading: 'High-value SFT entries',
        body: 'The SFT section flags large transactions such as property registrations and big deposits that reporting entities send to the department.',
        highlight: 'Check each high-value entry and confirm it belongs to you.',
      },
      {
        id: 'summary',
        heading: 'The summary (TIS) used to pre-fill',
        body: 'The Taxpayer Information Summary compresses AIS into the figures used to pre-fill your ITR.',
        highlight: 'Check the TIS totals match the transactions that are really yours.',
      },
    ],
    provider: {
      name: 'Income Tax e-filing portal',
      how: 'Generated for you on incometax.gov.in under e-File > Income Tax Return > View AIS.',
    },
    source: aisSource,
  },
  {
    id: 'tis',
    title: 'Taxpayer Information Summary (TIS)',
    whatIsIt:
      'TIS is an information category-wise aggregated summary inside AIS. For each information category (such as salary, interest, dividend) it shows one value processed by the system (after the department deduplicates reported information) and one value accepted by you or confirmed by the source.',
    whyDoINeedIt:
      'The information you accept or confirm in TIS is what gets used to pre-fill your income tax return, so reviewing it is how you steer the figures that appear in your ITR.',
    whereDoIGetIt:
      'Log in to the Income Tax e-filing portal (incometax.gov.in) and open AIS (Annual Information Statement) under e-File; TIS is the aggregated summary shown within the AIS module.',
    whatShouldICheck:
      'For each category, compare the value processed by the system with the value accepted by you / confirmed by source, and make sure each reflects the income that is really yours before it is used to pre-fill your return.',
    whereWillIUseIt:
      'The accepted/confirmed figures in TIS drive the pre-filled fields when you file your ITR.',
    whereToLook:
      'Income Tax e-filing portal (incometax.gov.in) -> e-File -> Income Tax Return -> View AIS -> TIS summary tab.',
    fields: [
      {
        label: 'Information category',
        whereInDoc: 'TIS summary rows',
        meaning:
          'The broad category the aggregated value belongs to, such as Salary, Interest, Dividend, or another information class',
        usedFor: 'Lets you jump from the summary to the related AIS transactions',
        compareAgainst: ['AIS'],
      },
      {
        label: 'Value processed by system',
        whereInDoc: 'TIS amount column under processed',
        meaning:
          'The value the department computed after deduplicating the reported information based on pre-defined rules',
        usedFor: 'The baseline figure before you accept or correct it',
        compareAgainst: ['AIS', 'Your own records'],
      },
      {
        label: 'Value accepted by taxpayer / confirmed by source',
        whereInDoc: 'TIS amount column under accepted',
        meaning:
          'The value derived after you submit feedback or the source confirms it; this is what is used to pre-fill your return',
        usedFor: 'The figure that feeds your pre-filled ITR',
        compareAgainst: ['AIS', 'Your own records', 'Form 16'],
      },
      {
        label: 'Information description and source',
        whereInDoc: 'Within the category, the description and source rows',
        meaning:
          'Which information description and which reporting source each aggregated value comes from',
        usedFor: 'Tells you where to go if a figure is wrong',
        compareAgainst: ['AIS'],
      },
    ],
    compareAgainst: [
      {
        with: 'AIS',
        target: 'Aggregated vs transaction detail',
        howToCompare:
          'For any category, drill from the TIS total into the AIS transaction list that makes up that total.',
        whyItMatters:
          'TIS aggregates; AIS gives the individual transactions - you need both to confirm amounts.',
      },
      {
        with: 'Your records',
        target: 'Accepted values',
        howToCompare:
          'Before accepting a TIS figure, compare it with your own document for that category.',
        whyItMatters:
          'Accepting a TIS value pre-fills it into your return, so it must be right.',
      },
      {
        with: 'Your return',
        target: 'Pre-filled figures',
        howToCompare:
          'When you file, the pre-filled fields should match the TIS values you accepted.',
        whyItMatters:
          'Pre-filled numbers can still be wrong for you, so verify them against TIS and your records.',
      },
    ],
    whatIfMissing:
      'TIS is generated from your AIS data on the portal. If a category is missing or the summary looks empty, refresh AIS - information is added as institutions file their reports, and the summary is recomputed.',
    whatIfMismatch:
      'Use the AIS feedback option to report any entry you disagree with, so the accepted value reflects your reality. Treat TIS as a pre-fill aid, not the final truth - confirm each figure against your own records before filing.',
    reads: [
      {
        id: 'categories',
        heading: 'Your categories at a glance',
        body: 'TIS lists each information category (salary, interest, dividend, and so on) with the value the system processed and the value you accepted or the source confirmed.',
        highlight: 'Check the accepted value for each category - that is what pre-fills your return.',
      },
      {
        id: 'processed-vs-accepted',
        heading: 'Processed versus accepted',
        body: 'The "processed by system" figure is the deduplicated total; the "accepted by taxpayer / confirmed by source" figure is what you have validated through feedback.',
        highlight: 'Make sure you accept the correct values so the right amounts flow into your ITR.',
      },
    ],
    provider: {
      name: 'Income Tax e-filing portal',
      how: 'The TIS summary is shown inside the AIS module on incometax.gov.in.',
    },
    source: aisSource,
  },
  {
    id: 'form-26as',
    title: 'Form 26AS',
    whatIsIt:
      'Form 26AS (Annual Tax Statement) is your TDS/TCS credit statement on the TRACES portal. It shows the tax deducted or collected at source against your PAN. It does not show advance tax, self-assessment tax, SFT high-value transactions, or refunds - those are part of AIS.',
    whyDoINeedIt:
      'It is the record of TDS/TCS credited to your PAN, which you claim as tax credit while filing your return.',
    whereDoIGetIt:
      'Available on the TRACES portal (tdscpc.gov.in), also viewable from the Income Tax e-filing portal.',
    whatShouldICheck:
      'Verify that every TDS/TCS entry matches your Form 16, Form 16A and other certificates, and that the deductor TAN and your PAN are correct on each row.',
    whereWillIUseIt:
      'While filing your ITR to claim the TDS/TCS credits. Use AIS for advance tax, self-assessment tax, SFT high-value items and refunds.',
    whereToLook:
      'TRACES portal (tdscpc.gov.in) -> Form 26AS, or the Income Tax e-filing portal link to view Form 26AS.',
    fields: [
      {
        label: 'TDS by your employer',
        whereInDoc: 'TDS rows from your employer TAN',
        meaning:
          'Tax your employer deducted and deposited (shown by quarter)',
        usedFor: 'Proves the tax you are claiming as TDS credit',
        compareAgainst: ['Form 16'],
      },
      {
        label: 'TDS by banks and other deductors',
        whereInDoc: 'TDS rows from banks and other deductors',
        meaning:
          'TDS deducted on your non-salary income, such as interest, rent or professional fees',
        usedFor: 'Claim the credit for non-salary TDS',
        compareAgainst: ['Interest certificate', 'Form 16A', 'AIS'],
      },
      {
        label: 'TCS',
        whereInDoc: 'TCS rows',
        meaning:
          'Tax collected at source against your PAN, for example on foreign remittances or specified purchases',
        usedFor: 'Claim TCS credit where applicable',
        compareAgainst: ['AIS'],
      },
      {
        label: 'Deductor and PAN (TAN)',
        whereInDoc: 'Each TDS/TCS row header',
        meaning:
          'The deductor or collector name and TAN, and your PAN, that identify each credit',
        usedFor: 'Confirms each credit is booked to your account',
        compareAgainst: ['PAN card', 'Form 16', 'Form 16A'],
      },
    ],
    compareAgainst: [
      {
        with: 'Form 16',
        target: 'TDS on salary',
        howToCompare: 'Match the employer TDS total in Form 26AS with Form 16 Part B.',
        whyItMatters: 'This is the main TDS credit for salaried people.',
      },
      {
        with: 'AIS',
        target: 'Tax paid and other details',
        howToCompare: 'Use Form 26AS for TDS/TCS credits and AIS for advance tax, self-assessment tax, SFT and refunds; compare the overlapping TDS/TCS figures.',
        whyItMatters: 'The two statements together give the complete picture of tax credits and reported income.',
      },
      {
        with: 'Interest certificates',
        target: 'TDS on interest',
        howToCompare: 'Compare the bank TDS rows with your interest certificates.',
        whyItMatters: 'Lets you claim the correct interest TDS credit.',
      },
    ],
    whatIfMissing:
      'If a TDS/TCS entry is missing from Form 26AS, it usually means the deductor has not yet filed their TDS/TCS return or the credit is pending. Check again after the due dates, or ask the deducting institution to file it.',
    whatIfMismatch:
      'Timing is the most common cause: entries appear only after the deductor files their TDS return. Re-check after the due dates, verify the deductor (TAN) and your PAN on each row. For any item that is not a TDS/TCS credit (such as advance tax or refunds), look in AIS rather than Form 26AS.',
    reads: [
      {
        id: 'tds',
        heading: 'Tax deducted for you',
        body: 'Form 26AS lists the TDS by each deductor - your employer first, then banks and others - shown by quarter.',
        highlight: 'Check the employer total against Form 16 and the bank rows against your interest certificates.',
      },
      {
        id: 'tcs',
        heading: 'Tax collected at source',
        body: 'Where tax was collected from you (for example on foreign remittances), the TCS rows show the amount and the collector.',
        highlight: 'Claim any TCS credit that applies to you.',
      },
      {
        id: 'where-other-things-live',
        heading: 'Where the other items live',
        body: 'Advance tax, self-assessment tax, SFT high-value entries and refunds are not in Form 26AS - you will find them in AIS.',
        highlight: 'Remember to check AIS for those, not 26AS.',
      },
    ],
    provider: {
      name: 'TRACES portal',
      how: 'Annual Tax Statement viewable on tdscpc.gov.in and from the e-filing portal.',
    },
    source: form26ASSource,
  },
  {
    id: 'salary-slip',
    title: 'Salary Slip (Payslip)',
    whatIsIt:
      'A salary slip is a monthly document issued by your employer showing your gross salary, allowances, deductions, and net take-home pay.',
    whyDoINeedIt:
      'It provides the detailed breakdown of your salary components needed to verify Form 16, calculate HRA exemption, and confirm the tax your employer deducted each month.',
    whereDoIGetIt:
      'Your employer issues it monthly, usually via email or HR portal.',
    whatShouldICheck:
      'Check all salary components, ensure PF and professional tax deductions are correct, verify HRA amount, and compare the year-to-date totals with Form 16.',
    whereWillIUseIt:
      'As a supporting document for your income tax return. Helps in calculating HRA exemption, verifying Form 16, and planning investments.',
    whereToLook:
      'Employer payroll portal -> Payslips / Pay statements (or the HR team for past months).',
    fields: [
      {
        label: 'Basic pay',
        whereInDoc: 'Earnings block, basic row',
        meaning:
          'The core salary component from which many other allowances and PF are computed',
        usedFor: 'Part of gross salary and HRA exemption calculation',
        compareAgainst: ['Form 16'],
      },
      {
        label: 'House Rent Allowance (HRA)',
        whereInDoc: 'Earnings block, HRA row',
        meaning:
          'The allowance paid to you for housing',
        usedFor: 'Claims HRA exemption under section 10(13A)',
        compareAgainst: ['Rent records', 'Form 16'],
      },
      {
        label: 'Other allowances',
        whereInDoc: 'Earnings block, allowance rows',
        meaning:
          'Special allowance, LTA, conveyance and other perquisites paid to you',
        usedFor: 'Part of gross salary; LTA needs supporting travel proofs',
        compareAgainst: ['Form 16', 'Travel receipts'],
      },
      {
        label: 'Gross pay',
        whereInDoc: 'Top earnings block',
        meaning: 'Total earnings before any deduction',
        usedFor: 'Cross-check against Form 16 gross salary',
        compareAgainst: ['Form 16'],
      },
      {
        label: 'PF contribution',
        whereInDoc: 'Deductions block, PF row',
        meaning:
          'Your provident fund contribution deducted from your pay',
        usedFor: 'Counts toward section 80C deduction',
        compareAgainst: ['Form 16', 'PF statement'],
      },
      {
        label: 'Professional tax',
        whereInDoc: 'Deductions block, professional tax row',
        meaning:
          'State professional tax deducted from your pay',
        usedFor: 'Claimed as a deduction where applicable',
      },
      {
        label: 'Monthly TDS',
        whereInDoc: 'Deductions block, TDS line',
        meaning: 'The tax your employer deducts each pay cycle',
        usedFor: 'Sum monthly TDS to match Form 16 and Form 26AS',
        compareAgainst: ['Form 16', 'Form 26AS'],
      },
      {
        label: 'Year-to-date totals',
        whereInDoc: 'Bottom of the slip, YTD column',
        meaning:
          'Cumulative gross, deductions and TDS for the financial year so far',
        usedFor: 'Building the annual totals to match Form 16',
        compareAgainst: ['Form 16', 'Form 26AS'],
      },
      {
        label: 'Net pay (take-home)',
        whereInDoc: 'Bottom of the slip',
        meaning: 'What is actually transferred to your bank',
        usedFor: 'Reconciling with bank deposits',
        compareAgainst: ['Bank statement'],
      },
    ],
    compareAgainst: [
      {
        with: 'Bank statement',
        target: 'Net pay',
        howToCompare: 'Compare the slip net pay with the salary credit in your bank statement.',
        whyItMatters: 'Confirms the salary that actually reached your account.',
      },
      {
        with: 'Form 16',
        target: 'Gross and TDS',
        howToCompare: 'Compare the annual gross and the annual TDS with Form 16.',
        whyItMatters: 'Keeps your Form 16 figures honest before you file.',
      },
      {
        with: 'Form 26AS',
        target: 'Monthly TDS',
        howToCompare: 'Sum the monthly TDS and compare with the employer credit in Form 26AS.',
        whyItMatters: 'Confirms the tax your employer deducted was deposited and credited.',
      },
    ],
    whatIfMissing:
      'Ask payroll for the slips online or for a signed copy. If you changed employers during the year, keep slips from both. Your final slip usually carries the year-to-date totals you need.',
    whatIfMismatch:
      'Compare the slip totals (gross, total deduction, net) across the year. A mismatch with your bank usually comes from separate reimbursements or mid-cycle payments, so check the earnings blocks. Summing your monthly TDS should match Form 16 and Form 26AS.',
    reads: [
      {
        id: 'earnings',
        heading: 'Your earnings block',
        body: 'The top of the slip lists basic pay, allowances (HRA, LTA, special) and any variable pay.',
        highlight: 'Add up the annual figures - this is your gross salary.',
      },
      {
        id: 'deductions',
        heading: 'What is taken out',
        body: 'The deductions block shows PF, professional tax and tax deducted at source.',
        highlight: 'The TDS line, added across the year, should match Form 16 and Form 26AS.',
      },
      {
        id: 'ytd',
        heading: 'Year-to-date totals',
        body: 'The YTD column accumulates your gross, deductions and tax across the year.',
        highlight: 'Use the final YTD totals from the last month as your annual figures.',
      },
      {
        id: 'takehome',
        heading: 'Your take-home pay',
        body: 'The net pay at the bottom is what reaches your bank account each month.',
        highlight: 'Multiply by the number of months worked and compare with your bank statement.',
      },
    ],
    provider: {
      name: 'Employer (payroll / HR)',
      how: 'Issued monthly via email or your employer HR/payroll portal.',
    },
    source: form16Source,
  },
  {
    id: 'interest-certificate',
    title: 'Bank Interest Certificate (FDR)',
    whatIsIt:
      'A bank interest certificate (sometimes called an FDR or interest certificate) states the interest you earned on your fixed deposits and savings account in a financial year, and the TDS the bank deducted on it.',
    whyDoINeedIt:
      'You need it to report your interest income and to claim the TDS credit the bank deducted, and to confirm the interest figure that appears in AIS.',
    whereDoIGetIt:
      'From your bank, either in the internet banking portal, a mobile app, or at the branch on request.',
    whatShouldICheck:
      'The interest amount for the year, your PAN, the bank name, and the TDS deducted on interest above the threshold.',
    whereWillIUseIt:
      'While filing your ITR to report interest income under income from other sources and to claim the TDS credit.',
    whereToLook:
      'Bank internet banking -> tax / interest certificate option, or a branch request for the financial year.',
    fields: [
      {
        label: 'Interest amount',
        whereInDoc: 'Main body of the certificate',
        meaning:
          'The total interest credited to your account by the bank for the year',
        usedFor: 'Reported as income from other sources',
        compareAgainst: ['AIS', 'Form 26AS'],
      },
      {
        label: 'TDS on interest',
        whereInDoc: 'Certificate TDS line',
        meaning:
          'Tax the bank deducted on your interest above the threshold',
        usedFor: 'Claimed as TDS credit; matches Form 16A row from the bank',
        compareAgainst: ['Form 16A', 'Form 26AS'],
      },
      {
        label: 'Source bank',
        whereInDoc: 'Bank name and account details',
        meaning:
          'Which bank and account the certificate covers',
        usedFor: 'Matches the deductor rows in Form 26AS',
        compareAgainst: ['Form 26AS', 'AIS'],
      },
      {
        label: 'Your PAN',
        whereInDoc: 'Certificate header',
        meaning:
          'Your Permanent Account Number against which the interest and TDS are reported',
        usedFor: 'Confirms the credit is booked to your account',
        compareAgainst: ['PAN card'],
      },
    ],
    compareAgainst: [
      {
        with: 'AIS',
        target: 'Interest income',
        howToCompare:
          'Match the interest amount on the certificate with the interest line in AIS.',
        whyItMatters:
          'AIS captures the same interest from the bank report, so it should broadly agree.',
      },
      {
        with: 'Form 26AS',
        target: 'TDS on interest',
        howToCompare:
          'Compare the TDS on the certificate with the bank TDS row in Form 26AS.',
        whyItMatters:
          'Confirms the TDS credit you claim is actually booked to your PAN.',
      },
      {
        with: 'Form 16A',
        target: 'Bank TDS',
        howToCompare:
          'Match the certificate TDS with the Form 16A the bank issued.',
        whyItMatters:
          'Both are the banks reporting the same transaction to you and the department.',
      },
    ],
    whatIfMissing:
      'Ask the bank for the certificate for the year. Banks usually provide it on request or online. Even without the certificate, the interest may show up in AIS and Form 26AS, but keep the certificate as supporting proof.',
    whatIfMismatch:
      'Banks report gross interest, so compare gross figures. A mismatch usually comes from a month where interest was credited differently, or a rounding difference in the TDS. Confirm the final figure against AIS before filing.',
    reads: [
      {
        id: 'interest',
        heading: 'Your interest figure',
        body: 'The certificate states the gross interest credited for the year and the TDS deducted on it.',
        highlight: 'Note the gross interest amount - that is what you report.',
      },
      {
        id: 'tds',
        heading: 'The TDS the bank took',
        body: 'The bank deducts TDS on interest above a threshold and reports it against your PAN.',
        highlight: 'Check the TDS line appears in Form 26AS as a bank credit.',
      },
    ],
    provider: {
      name: 'Your bank',
      how: 'Downloadable in internet banking or a mobile app, or on request at the branch.',
    },
    source: form26ASSource,
  },
  {
    id: 'capital-gains-statement',
    title: 'Capital Gains Statement (Broker / AMC)',
    whatIsIt:
      'A capital gains statement from your broker or asset management company (AMC) summarises the sale of your equity shares and mutual fund units in a financial year, showing cost, sale value, holding period and any securities transaction tax (STT).',
    whyDoINeedIt:
      'You need it to report capital gains in your return. It helps you split short-term and long-term gains and claim the exemptions that apply to listed equity.',
    whereDoIGetIt:
      'From your broker or the mutual fund house, usually under tax reports in the trading or AMC portal.',
    whatShouldICheck:
      'The cost and sale price of each sale, the holding period, STT paid, and the split between short-term and long-term gains.',
    whereWillIUseIt:
      'While filing Schedule CG in your ITR (ITR-2 or ITR-3) to report capital gains on shares and mutual funds.',
    whereToLook:
      'Broker or AMC portal -> Reports -> Capital gains / tax statement.',
    fields: [
      {
        label: 'Sale price',
        whereInDoc: 'Statement sale value column',
        meaning:
          'The value at which you sold the shares or mutual fund units',
        usedFor: 'The sale consideration in your capital gains computation',
        compareAgainst: ['AIS'],
      },
      {
        label: 'Cost of purchase',
        whereInDoc: 'Statement cost column',
        meaning:
          'The cost at which you originally bought the units or shares',
        usedFor: 'Deducted from the sale price to arrive at the gain',
      },
      {
        label: 'Holding period',
        whereInDoc: 'Statement date columns',
        meaning:
          'Whether you held the asset for more than a year (long-term) or less (short-term)',
        usedFor: 'Determines whether the gain is taxed under 111A or 112A',
        compareAgainst: ['AIS'],
      },
      {
        label: 'STT paid',
        whereInDoc: 'Statement STT column',
        meaning:
          'Securities transaction tax paid on the sale of listed securities',
        usedFor: 'Required for the 112A long-term exemption to apply',
      },
      {
        label: 'Split: short-term vs long-term',
        whereInDoc: 'Statement summary section',
        meaning:
          'The statement groups your gains into short-term (held up to a year) and long-term (held longer)',
        usedFor: 'You report short-term gains under section 111A and long-term under 112A separately',
        compareAgainst: ['AIS'],
      },
    ],
    compareAgainst: [
      {
        with: 'AIS',
        target: 'Sale value',
        howToCompare:
          'Match the sale values in AIS with the capital gains statement.',
        whyItMatters:
          'AIS reports the full sale consideration, which is the same figure in your statement.',
      },
      {
        with: 'Own records',
        target: 'Cost and holding',
        howToCompare:
          'Confirm the cost and holding period against your purchase records.',
        whyItMatters:
          'Any error in cost or holding changes the tax you pay on the gain.',
      },
    ],
    whatIfMissing:
      'Download the capital gains or P&L report from your broker or AMC. If your broker does not split short-term from long-term, compute the holding period yourself from the purchase and sale dates before you file.',
    whatIfMismatch:
      'If the statement and AIS disagree on sale value, confirm which broker reported to the department and reconcile the few transactions that differ. Hold onto the purchase proof as well, since AIS does not carry your cost.',
    provider: {
      name: 'Broker or AMC',
      how: 'Under tax / reports in your trading or mutual fund portal.',
    },
    source: capitalGainsSource,
  },
  {
    id: 'investment-proofs',
    title: 'Investment Proofs (80C and related)',
    whatIsIt:
      'Investment proofs cover the schemes that qualify for deduction under section 80C and related sections, such as PPF, NSC, ELSS, term insurance, health insurance and home-loan principal repayment.',
    whyDoINeedIt:
      'You need them to claim deductions under sections 80C, 80D and related provisions, and to verify the deductions your employer already considered in Form 16.',
    whereDoIGetIt:
      'From the issuing institution: the post office or bank for PPF and NSC, the mutual fund house for ELSS, and your insurer for term and health insurance.',
    whatShouldICheck:
      'The scheme name, the amount invested, the date of investment, and that the investment is in your name or linked to your PAN.',
    whereWillIUseIt:
      'While filing your ITR to claim deductions under section 80C and 80D, and to make sure you do not double claim against what your employer already considered.',
    whereToLook:
      'PPF and NSC: post office / bank statements. ELSS: AMC statement. Insurance: policy statements and premium receipts.',
    fields: [
      {
        label: 'Scheme name',
        whereInDoc: 'Top of the certificate or statement',
        meaning:
          'Which scheme you invested in (PPF, NSC, ELSS, term insurance, health insurance, home-loan principal)',
        usedFor: 'Maps the investment to the right section (80C or 80D)',
      },
      {
        label: 'Amount invested',
        whereInDoc: 'Statement amount column',
        meaning:
          'How much you contributed in the financial year',
        usedFor: 'Claimed under the relevant deduction section',
        compareAgainst: ['Form 16', 'AIS'],
      },
      {
        label: 'Date of investment',
        whereInDoc: 'Statement date column',
        meaning:
          'When the contribution was made',
        usedFor: 'Confirms the payment falls in the right financial year',
      },
      {
        label: 'Name / PAN linkage',
        whereInDoc: 'Certificate holder details',
        meaning:
          'The name and PAN in which the investment is held',
        usedFor: 'Confirms the deduction is claimable by you',
        compareAgainst: ['PAN card'],
      },
    ],
    compareAgainst: [
      {
        with: 'Form 16',
        target: 'Deductions claimed',
        howToCompare:
          'Compare the deductions your employer already applied in Form 16 with the proofs you hold.',
        whyItMatters:
          'Avoids double claiming - declare the balance yourself if it was not covered.',
      },
      {
        with: 'AIS',
        target: 'Investment transactions',
        howToCompare:
          'Check whether AIS lists any of these investments as reported transactions.',
        whyItMatters:
          'ELSS and some instruments may appear in AIS, so confirm the amounts match.',
      },
    ],
    whatIfMissing:
      'Ask the institution for a certificate or statement. Keep your payment receipts for each instrument. If you lost a receipt, the institution can usually reissue a statement from your account.',
    whatIfMismatch:
      'If the amount your employer considered differs from what you invested, the difference is what you claim yourself. Keep the proofs so you can support the amount you declare in your return.',
    provider: {
      name: 'Issuing institution',
      how: 'Post office or bank (PPF, NSC), AMC (ELSS), insurer (term/health) - a certificate or statement.',
    },
    source: section80CSource,
  },
  {
    id: 'home-loan-interest-certificate',
    title: 'Home Loan Interest Certificate',
    whatIsIt:
      'A home loan interest certificate states the principal and interest you paid on your housing loan in a financial year, issued by your lender.',
    whyDoINeedIt:
      'You need it to claim the home-loan interest deduction under section 24(b) and the principal repayment under section 80C. It also lets you verify the high-value entry AIS carries for your property.',
    whereDoIGetIt:
      'From your lender (bank or housing finance company), usually downloadable in the loan portal or available at the branch.',
    whatShouldICheck:
      'The principal repaid, the interest paid, the lender name, your loan account number, and the deduction certificate limits for the year.',
    whereWillIUseIt:
      'While filing your ITR to claim the section 24(b) interest deduction and the section 80C principal deduction.',
    whereToLook:
      'Lender portal -> Loan documents -> Interest certificate, or a branch request for the year.',
    fields: [
      {
        label: 'Principal repaid',
        whereInDoc: 'Certificate principal column',
        meaning:
          'The part of each EMI that goes toward repaying the loan principal',
        usedFor: 'Claimed under section 80C',
        compareAgainst: ['Form 16', 'Investment proofs'],
      },
      {
        label: 'Interest paid',
        whereInDoc: 'Certificate interest column',
        meaning:
          'The part of each EMI that is the interest cost of the loan',
        usedFor: 'Claimed under section 24(b)',
      },
      {
        label: 'Lender and loan account number',
        whereInDoc: 'Certificate header',
        meaning:
          'Which lender and which loan account the certificate covers',
        usedFor: 'Matches the SFT high-value entry in AIS',
        compareAgainst: ['AIS'],
      },
      {
        label: 'Section 24(b) interest',
        whereInDoc: 'Certificate interest totals',
        meaning:
          'The annual interest eligible for the section 24(b) deduction',
        usedFor: 'Claimed in Schedule HP of your return',
        compareAgainst: ['AIS'],
      },
    ],
    compareAgainst: [
      {
        with: 'Form 16',
        target: 'Deductions',
        howToCompare:
          'Compare the interest and principal with what your employer already allowed in Form 16.',
        whyItMatters:
          'Lets you claim the balance yourself without double counting.',
      },
      {
        with: 'AIS',
        target: 'High-value property entry',
        howToCompare:
          'Match the loan and property details with the SFT high-value entry in AIS.',
        whyItMatters:
          'Allows you to confirm the high-value record belongs to you.',
      },
    ],
    whatIfMissing:
      'Ask your lender for the interest certificate for the financial year. It is issued annually, usually in April. The principal repaid is also available on the loan statement.',
    whatIfMismatch:
      'If your certificate differs from what your employer assumed, claim the difference yourself. For the AIS high-value entry, confirm the property and loan belong to you before deciding whether to keep or dispute it.',
    provider: {
      name: 'Your lender',
      how: 'Downloadable in your loan portal or on request from the bank / housing finance company.',
    },
    source: section24Source,
  },
  {
    id: 'rent-records',
    title: 'Rent Records (Rent Agreement and Receipts)',
    whatIsIt:
      'Rent records include your rent agreement and the rent receipts you collect, used to support a House Rent Allowance (HRA) claim under section 10(13A) or a section 80GG deduction.',
    whyDoINeedIt:
      'You need them to claim HRA exemption or the 80GG deduction, and to provide the landlord PAN when your annual rent exceeds one lakh rupees.',
    whereDoIGetIt:
      'Your signed rent agreement from the start of the tenancy, and monthly rent receipts issued by the landlord.',
    whatShouldICheck:
      'The rent amount, the name and address of the property, the landlord PAN (when annual rent exceeds one lakh), and that the receipts cover the full year.',
    whereWillIUseIt:
      'While filing your ITR to claim HRA exemption or 80GG, and to answer the HRA questions in the filer wizard.',
    whereToLook:
      'The rent agreement copies and the monthly rent receipts from the landlord.',
    fields: [
      {
        label: 'Rent agreement',
        whereInDoc: 'Signed agreement document',
        meaning:
          'The written tenancy agreement stating the rent, the tenant and landlord, and the property',
        usedFor: 'Establishes the tenancy and the rent amount',
        compareAgainst: ['Form 16', 'Form 16A'],
      },
      {
        label: 'Rent receipts',
        whereInDoc: 'Monthly receipts from the landlord',
        meaning:
          'Receipts issued by the landlord for rent paid each month',
        usedFor: 'Supports the rent paid through the year',
        compareAgainst: ['Bank statement'],
      },
      {
        label: 'Landlord PAN',
        whereInDoc: 'Receipt or agreement, landlord details',
        meaning:
          'The landlord PAN, required when annual rent exceeds one lakh rupees',
        usedFor: 'Must be declared if you claim HRA over the threshold',
        compareAgainst: ['Form 16'],
      },
      {
        label: 'Rent paid',
        whereInDoc: 'Agreement amount and receipts',
        meaning:
          'The monthly rent you actually paid for the year',
        usedFor: 'Used in the HRA exemption calculation',
        compareAgainst: ['Form 16', 'Salary slips'],
      },
    ],
    compareAgainst: [
      {
        with: 'Salary slips',
        target: 'HRA allowance',
        howToCompare:
          'Compare the rent you paid with the HRA allowance in your salary slips.',
        whyItMatters:
          'The HRA exemption is the lowest of several figures, so you need both the rent and the allowance.',
      },
      {
        with: 'Form 16',
        target: 'HRA deduction',
        howToCompare:
          'Confirm what HRA exemption your employer applied in Form 16.',
        whyItMatters:
          'Lets you claim the correct amount in your return.',
      },
    ],
    whatIfMissing:
      'If you do not have receipts, ask the landlord for them, or keep bank proof of rent transfer. For rent above one lakh a year, collect the landlord PAN. Without records, the deduction cannot be supported.',
    whatIfMismatch:
      'Make sure the rent receipts and agreement agree on the amount and period. If the amount your employer allowed differs, the balance can be claimed with supporting records.',
    reads: [
      {
        id: 'agreement',
        heading: 'The agreement that backs you up',
        body: 'The rent agreement states the property, the monthly rent, and the period of tenancy.',
        highlight: 'Keep the agreement handy - it is the primary proof of the rent.',
      },
      {
        id: 'receipts',
        heading: 'The receipts that show what you paid',
        body: 'Monthly receipts (or bank transfers) across the year total your rent paid.',
        highlight: 'Tally the 12 months of rent paid against the agreement amount.',
      },
    ],
    provider: {
      name: 'Landlord + you',
      how: 'Signed rent agreement and monthly rent receipts from the landlord, with bank proof of rent.',
    },
    source: hraExemptionSource,
  },
];

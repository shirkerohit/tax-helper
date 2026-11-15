export interface TaxYear {
  year: string;
  assessmentYear: string;
  status: 'active' | 'upcoming' | 'past';
  defaultRegime: 'old' | 'new';
}

type TaxPeriodKind = 'assessment-year' | 'tax-year';

interface IncomePeriod {
  start: string;
  end: string;
}

interface RegimeTaxConfig {
  slabs: TaxSlab[];
  standardDeduction: number;
  rebate?: {
    threshold: number;
    maximum: number;
    excludeSpecialRate: boolean;
  };
  marginalRelief?: {
    threshold: number;
  };
}

interface SurchargeRate {
  min: number;
  max: number | null;
  rate: number;
}

export interface SpecialRate {
  id: string;
  label: string;
  rate: number;
  rebateExcluded?: boolean;
  exemption?: number;
  note?: string;
}

export interface TaxPeriodConfig {
  id: string;
  ruleId: string;
  kind: TaxPeriodKind;
  label: string;
  incomePeriodLabel: string;
  period: IncomePeriod;
  governingAct: string;
  effectiveFrom: string;
  effectiveTo: string | null;
  defaultRegime: 'old' | 'new';
  cessRate: number;
  regimes: Record<'old' | 'new', RegimeTaxConfig>;
  surcharge: Record<'old' | 'new', SurchargeRate[]>;
  specialRates: SpecialRate[];
  source: SourceReference;
}

export type DeadlineStatus =
  | 'upcoming'
  | 'due-today'
  | 'passed'
  | 'extended'
  | 'not-applicable';

export interface DeadlineRule {
  id: string;
  label: string;
  taxPeriod: string;
  taxpayerType: string;
  returnType: string;
  auditStatus: 'non-audit' | 'tax-audit' | 'both';
  originalDeadline: string;
  extendedDeadline?: string;
  statusAsOfDate: string;
  note?: string;
  source: SourceReference;
}

export interface SourceReference {
  organization: string;
  url: string;
  title: string;
  verifiedOn: string;
  confidence: 'verified' | 'likely' | 'unverified';
}

export interface TaxSlab {
  min: number;
  max: number | null;
  rate: number;
  regime: 'old' | 'new';
}

export interface DeductionSection {
  id: string;
  sectionNumber: string;
  title: string;
  simpleExplanation: string;
  eligibleInvestments: string[];
  maxLimit: number;
  conditions: string[];
  source: SourceReference;
}

interface TaxDocument {
  id: string;
  title: string;
  whatIsIt: string;
  whyDoINeedIt: string;
  whereDoIGetIt: string;
  whatShouldICheck: string;
  whereWillIUseIt: string;
  source: SourceReference;
}

type TermCategory =
  | 'fundamentals'
  | 'relief'
  | 'collection'
  | 'documents'
  | 'income'
  | 'administration';

export interface TaxTerm {
  id: string;
  title: string;
  simpleExplanation: string;
  whyItMatters: string;
  appliesTo: string[];
  whereWillYouSeeIt: string;
  whatShouldYouDo: string;
  category: TermCategory;
  applicableTaxPeriod: string;
  governingAct?: string;
  relatedDocuments?: string[];
  relatedRules?: string[];
  limits?: { maxAmount?: number; conditions?: string[] };
  comparisonId?: string;
  source: SourceReference;
}

export interface TermComparison {
  id: string;
  title: string;
  clarifies: string[];
  columns: string[];
  rows: Array<{ heading: string; values: string[] }>;
  conclusion: string;
  source: SourceReference;
}

export interface IncomeSource {
  id: string;
  label: string;
  shortNote: string;
  whatYouNeed: string;
  whereToGetIt: string;
  reportToLookFor: string;
  howItAffectsTax: string;
  itrNote: string;
  source: SourceReference;
}

export interface DocumentField {
  label: string;
  whereInDoc: string;
  meaning: string;
  usedFor: string;
  compareAgainst?: string[];
}

export interface DocumentCompare {
  with: string;
  target: string;
  howToCompare: string;
  whyItMatters: string;
}

export interface DocumentRead {
  id: string;
  heading: string;
  body: string;
  highlight: string;
}

interface DocumentProvider {
  name: string;
  how: string;
}

export interface TaxDocumentV2 extends TaxDocument {
  whereToLook: string;
  fields: DocumentField[];
  compareAgainst: DocumentCompare[];
  whatIfMissing: string;
  whatIfMismatch: string;
  reads?: DocumentRead[];
  provider?: DocumentProvider;
}

export interface ItrQuestion {
  id: string;
  label: string;
  hint?: string;
}

export type ItrFormId = 'ITR-1' | 'ITR-2' | 'ITR-3' | 'ITR-4';

export interface ItrForm {
  id: ItrFormId;
  whenToUse: string;
  questions: ItrQuestion[];
  qualifies: Array<{ condition: string; reason: string }>;
  changesForm: Array<{ condition: string; goesTo: ItrFormId; why: string }>;
  exclusions?: string[];
  source: SourceReference;
  note?: string;
}

export interface ReconcileItem {
  id: string;
  category: 'matches' | 'differences' | 'missing';
  title: string;
  whatToCheck: string;
  howToCheck: string;
  ifOk?: string;
  ifDifferent?: string;
  sources: string[];
}

export interface DifferencePattern {
  id: string;
  title: string;
  symptoms: string[];
  likelyExplanations: string[];
  nextAction: string;
  needsVerification?: boolean;
  source?: SourceReference;
}

export interface CommonMistake {
  id: string;
  contexts: string[];
  warning: string;
  tip?: string;
  source?: SourceReference;
}

export interface AfterFilingConcept {
  id: string;
  title: string;
  simpleExplanation: string;
  whatToDo: string;
  whenItHappens: string;
  source?: SourceReference;
}

export interface ReconciliationCase {
  id: string;
  sourceA: string;
  sourceB: string;
  field: string;
  status: 'matches' | 'difference' | 'needs-review' | 'missing';
  possibleExplanation: string;
  requiredAction: string;
  source: SourceReference;
}

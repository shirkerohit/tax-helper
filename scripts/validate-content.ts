import { deductions } from '../src/data/tax-years/2026-27/deductions';
import { documents } from '../src/data/tax-years/2026-27/documents';
import { terminology } from '../src/data/tax-years/2026-27/terminology';
import { termComparisons } from '../src/data/tax-years/2026-27/comparisons';
import { taxYear2026_27 } from '../src/data/tax-years/2026-27/index';
import { taxPeriods } from '../src/data/tax-years/2026-27/tax-config';
import { incomeSources } from '../src/data/tax-years/2026-27/income';
import { itrForms, itrQuestions } from '../src/data/tax-years/2026-27/itr';
import { reconcileItems, differencePatterns } from '../src/data/tax-years/2026-27/reconcile';
import { commonMistakes } from '../src/data/tax-years/2026-27/mistakes';
import { afterFilingConcepts } from '../src/data/tax-years/2026-27/after-filing';
import type { SourceReference } from '../src/data/tax-years/2026-27/types';

interface ValidationError {
  file: string;
  entry: string;
  message: string;
}

const errors: ValidationError[] = [];

function validateSource(source: SourceReference | undefined, context: string, file: string): void {
  if (!source) {
    errors.push({ file, entry: context, message: 'Missing source' });
    return;
  }
  if (!source.organization || source.organization.trim() === '') {
    errors.push({ file, entry: context, message: 'Source missing organization' });
  }
  if (!source.url || source.url.trim() === '') {
    errors.push({ file, entry: context, message: 'Source missing url' });
  } else if (!/^https?:\/\/.+/.test(source.url)) {
    errors.push({ file, entry: context, message: `Invalid URL format: ${source.url}` });
  }
  if (!source.title || source.title.trim() === '') {
    errors.push({ file, entry: context, message: 'Source missing title' });
  }
  if (!source.verifiedOn || source.verifiedOn.trim() === '') {
    errors.push({ file, entry: context, message: 'Source missing verifiedOn' });
  } else if (!/^\d{4}-\d{2}-\d{2}$/.test(source.verifiedOn)) {
    errors.push({ file, entry: context, message: `Invalid verifiedOn format (expected YYYY-MM-DD): ${source.verifiedOn}` });
  }
  if (!source.confidence) {
    errors.push({ file, entry: context, message: 'Source missing confidence' });
  }
}

function validateDeductions(): void {
  const file = 'deductions.ts';
  for (const d of deductions) {
    const ctx = d.id || d.sectionNumber || 'unknown';
    if (!d.id) errors.push({ file, entry: ctx, message: 'Missing id' });
    if (!d.sectionNumber) errors.push({ file, entry: ctx, message: 'Missing sectionNumber' });
    if (!d.title) errors.push({ file, entry: ctx, message: 'Missing title' });
    if (!d.simpleExplanation) errors.push({ file, entry: ctx, message: 'Missing simpleExplanation' });
    if (!d.eligibleInvestments || d.eligibleInvestments.length === 0) {
      errors.push({ file, entry: ctx, message: 'Missing eligibleInvestments' });
    }
    if (d.maxLimit === undefined || d.maxLimit === null) {
      errors.push({ file, entry: ctx, message: 'Missing maxLimit' });
    }
    if (!d.conditions || d.conditions.length === 0) {
      errors.push({ file, entry: ctx, message: 'Missing conditions' });
    }
    validateSource(d.source, ctx, file);
  }
  console.log(`  ✓ ${file} - ${deductions.length} entries validated`);
}

function validateDocuments(): void {
  const file = 'documents.ts';
  for (const d of documents) {
    const ctx = d.id || d.title || 'unknown';
    if (!d.id) errors.push({ file, entry: ctx, message: 'Missing id' });
    if (!d.title) errors.push({ file, entry: ctx, message: 'Missing title' });
    if (!d.whatIsIt) errors.push({ file, entry: ctx, message: 'Missing whatIsIt' });
    if (!d.whyDoINeedIt) errors.push({ file, entry: ctx, message: 'Missing whyDoINeedIt' });
    if (!d.whereDoIGetIt) errors.push({ file, entry: ctx, message: 'Missing whereDoIGetIt' });
    if (!d.whatShouldICheck) errors.push({ file, entry: ctx, message: 'Missing whatShouldICheck' });
    if (!d.whereWillIUseIt) errors.push({ file, entry: ctx, message: 'Missing whereWillIUseIt' });
    if (!d.whereToLook) errors.push({ file, entry: ctx, message: 'Missing whereToLook' });
    if (!d.fields || d.fields.length === 0) {
      errors.push({ file, entry: ctx, message: 'Missing fields (margin breakdown)' });
    } else {
      for (const f of d.fields) {
        if (!f.label || !f.whereInDoc || !f.meaning || !f.usedFor) {
          errors.push({ file, entry: `${ctx}.${f.label || 'field'}`, message: 'Incomplete field entry' });
        }
      }
    }
    if (!d.compareAgainst || d.compareAgainst.length === 0) {
      errors.push({ file, entry: ctx, message: 'Missing compareAgainst' });
    }
    if (!d.whatIfMissing) errors.push({ file, entry: ctx, message: 'Missing whatIfMissing' });
    if (!d.whatIfMismatch) errors.push({ file, entry: ctx, message: 'Missing whatIfMismatch' });
    validateSource(d.source, ctx, file);
  }
  console.log(`  ✓ ${file} - ${documents.length} entries validated`);
}

const VALID_TERM_CATEGORIES = [
  'fundamentals',
  'relief',
  'collection',
  'documents',
  'income',
  'administration',
];

function validateTerminology(): void {
  const file = 'terminology.ts';
  for (const t of terminology) {
    const ctx = t.id || t.title || 'unknown';
    if (!t.id) errors.push({ file, entry: ctx, message: 'Missing id' });
    if (!t.title) errors.push({ file, entry: ctx, message: 'Missing title' });
    if (!t.simpleExplanation) errors.push({ file, entry: ctx, message: 'Missing simpleExplanation' });
    if (!t.whyItMatters) errors.push({ file, entry: ctx, message: 'Missing whyItMatters' });
    if (!t.appliesTo || t.appliesTo.length === 0) {
      errors.push({ file, entry: ctx, message: 'Missing appliesTo' });
    }
    if (!t.whereWillYouSeeIt) errors.push({ file, entry: ctx, message: 'Missing whereWillYouSeeIt' });
    if (!t.whatShouldYouDo) errors.push({ file, entry: ctx, message: 'Missing whatShouldYouDo' });
    if (!t.applicableTaxPeriod) errors.push({ file, entry: ctx, message: 'Missing applicableTaxPeriod' });
    if (!VALID_TERM_CATEGORIES.includes(t.category)) {
      errors.push({ file, entry: ctx, message: `Invalid category: ${t.category}` });
    }
    if (t.comparisonId && !termComparisons.some((c) => c.id === t.comparisonId)) {
      errors.push({ file, entry: ctx, message: `comparisonId not found: ${t.comparisonId}` });
    }
    validateSource(t.source, ctx, file);
  }
  console.log(`  ✓ ${file} - ${terminology.length} entries validated`);
}

function validateComparisons(): void {
  const file = 'comparisons.ts';
  const termIds = new Set(terminology.map((t) => t.id));
  for (const c of termComparisons) {
    const ctx = c.id || c.title || 'unknown';
    if (!c.id) errors.push({ file, entry: ctx, message: 'Missing id' });
    if (!c.title) errors.push({ file, entry: ctx, message: 'Missing title' });
    if (!c.clarifies || c.clarifies.length === 0) {
      errors.push({ file, entry: ctx, message: 'Missing clarifies' });
    } else {
      for (const id of c.clarifies) {
        if (!termIds.has(id)) {
          errors.push({ file, entry: ctx, message: `clarifies term not found: ${id}` });
        }
      }
    }
    if (!c.columns || c.columns.length < 2) {
      errors.push({ file, entry: ctx, message: 'Needs at least 2 columns' });
    }
    if (!c.rows || c.rows.length === 0) {
      errors.push({ file, entry: ctx, message: 'Missing rows' });
    } else {
      for (const row of c.rows) {
        if (!row.heading) errors.push({ file, entry: ctx, message: 'Row missing heading' });
        if (!row.values || row.values.length !== c.columns.length) {
          errors.push({
            file,
            entry: `${ctx}.${row.heading || 'row'}`,
            message: 'Row values must match the number of columns',
          });
        }
      }
    }
    if (!c.conclusion) errors.push({ file, entry: ctx, message: 'Missing conclusion' });
    validateSource(c.source, ctx, file);
  }
  console.log(`  ✓ ${file} - ${termComparisons.length} comparisons validated`);
}

function validateTaxConfig(): void {
  const file = 'tax-config.ts';
  for (const period of taxPeriods) {
    const ctx = period.id;
    if (!period.governingAct) errors.push({ file, entry: ctx, message: 'Missing governingAct' });
    if (!period.period.start || !period.period.end) {
      errors.push({ file, entry: ctx, message: 'Incomplete income period' });
    }
    if (period.cessRate === undefined || period.cessRate <= 0 || period.cessRate >= 1) {
      errors.push({ file, entry: ctx, message: `Invalid cessRate: ${period.cessRate}` });
    }
    for (const regime of ['old', 'new'] as const) {
      const regimeConfig = period.regimes[regime];
      if (!regimeConfig) {
        errors.push({ file, entry: ctx, message: `Missing ${regime} regime config` });
        continue;
      }
      if (!regimeConfig.slabs || regimeConfig.slabs.length === 0) {
        errors.push({ file, entry: ctx, message: `Missing ${regime} regime slabs` });
        continue;
      }
      for (const s of regimeConfig.slabs) {
        const slabCtx = `${ctx}.${regime}.slab-${s.min}-${s.max}`;
        if (s.min === undefined || s.min === null) {
          errors.push({ file, entry: slabCtx, message: 'Missing min' });
        }
        if (s.rate === undefined || s.rate === null) {
          errors.push({ file, entry: slabCtx, message: 'Missing rate' });
        }
      }
      if (regimeConfig.rebate) {
        if (regimeConfig.rebate.threshold === undefined || regimeConfig.rebate.threshold <= 0) {
          errors.push({ file, entry: `${ctx}.${regime}.rebate`, message: 'Invalid rebate threshold' });
        }
        if (regimeConfig.rebate.maximum === undefined || regimeConfig.rebate.maximum <= 0) {
          errors.push({ file, entry: `${ctx}.${regime}.rebate`, message: 'Invalid rebate maximum' });
        }
      }
    }
    const surcharges = period.surcharge;
    if (!surcharges) {
      errors.push({ file, entry: ctx, message: 'Missing surcharge config' });
    } else {
      for (const regime of ['old', 'new'] as const) {
        const rates = surcharges[regime];
        if (!rates || rates.length === 0) {
          errors.push({ file, entry: `${ctx}.${regime}.surcharge`, message: 'Missing surcharge rates' });
          continue;
        }
        for (let i = 1; i < rates.length; i++) {
          if (rates[i].min < rates[i - 1].min) {
            errors.push({ file, entry: `${ctx}.${regime}.surcharge`, message: 'Surcharge bands out of order' });
          }
        }
      }
    }
    if (!period.specialRates || period.specialRates.length === 0) {
      errors.push({ file, entry: ctx, message: 'Missing specialRates' });
    } else {
      for (const s of period.specialRates) {
        if (!s.id || s.rate === undefined || s.rate <= 0) {
          errors.push({ file, entry: `${ctx}.specialRate-${s.id}`, message: 'Incomplete special rate' });
        }
      }
    }
    validateSource(period.source, ctx, file);
  }
  console.log(`  ✓ ${file} - ${taxPeriods.length} tax periods validated`);
}

function validateTaxYear(): void {
  const file = 'index.ts';
  if (!taxYear2026_27.year) errors.push({ file, entry: 'taxYear', message: 'Missing year' });
  if (!taxYear2026_27.assessmentYear) errors.push({ file, entry: 'taxYear', message: 'Missing assessmentYear' });
  if (!taxYear2026_27.status) errors.push({ file, entry: 'taxYear', message: 'Missing status' });
  if (!taxYear2026_27.defaultRegime) errors.push({ file, entry: 'taxYear', message: 'Missing defaultRegime' });
  console.log(`  ✓ ${file} - validated`);
}

function validateIncomeSources(): void {
  const file = 'income.ts';
  for (const s of incomeSources) {
    const ctx = s.id || s.label || 'unknown';
    if (!s.label) errors.push({ file, entry: ctx, message: 'Missing label' });
    if (!s.shortNote) errors.push({ file, entry: ctx, message: 'Missing shortNote' });
    if (!s.whatYouNeed) errors.push({ file, entry: ctx, message: 'Missing whatYouNeed' });
    if (!s.whereToGetIt) errors.push({ file, entry: ctx, message: 'Missing whereToGetIt' });
    if (!s.reportToLookFor) errors.push({ file, entry: ctx, message: 'Missing reportToLookFor' });
    if (!s.howItAffectsTax) errors.push({ file, entry: ctx, message: 'Missing howItAffectsTax' });
    if (!s.itrNote) errors.push({ file, entry: ctx, message: 'Missing itrNote' });
    validateSource(s.source, ctx, file);
  }
  console.log(`  ✓ ${file} - ${incomeSources.length} entries validated`);
}

function validateItr(): void {
  const file = 'itr.ts';
  for (const q of itrQuestions) {
    if (!q.id || !q.label) {
      errors.push({ file, entry: q.id || 'question', message: 'Incomplete question' });
    }
  }
  for (const f of itrForms) {
    const ctx = f.id || 'itr-form';
    if (!f.whenToUse) errors.push({ file, entry: ctx, message: 'Missing whenToUse' });
    if (!f.qualifies || f.qualifies.length === 0) {
      errors.push({ file, entry: ctx, message: 'Missing qualifies' });
    }
    if (!f.changesForm || f.changesForm.length === 0) {
      errors.push({ file, entry: ctx, message: 'Missing changesForm' });
    }
    validateSource(f.source, ctx, file);
  }
  console.log(`  ✓ ${file} - ${itrForms.length} forms validated`);
}

function validateReconcile(): void {
  const file = 'reconcile.ts';
  for (const r of reconcileItems) {
    const ctx = r.id || 'reconcile-item';
    if (!r.category) errors.push({ file, entry: ctx, message: 'Missing category' });
    if (!r.title) errors.push({ file, entry: ctx, message: 'Missing title' });
    if (!r.whatToCheck) errors.push({ file, entry: ctx, message: 'Missing whatToCheck' });
    if (!r.howToCheck) errors.push({ file, entry: ctx, message: 'Missing howToCheck' });
    if (!r.sources || r.sources.length === 0) {
      errors.push({ file, entry: ctx, message: 'Missing sources' });
    }
  }
  for (const p of differencePatterns) {
    const ctx = p.id || 'pattern';
    if (!p.title) errors.push({ file, entry: ctx, message: 'Missing title' });
    if (!p.likelyExplanations || p.likelyExplanations.length === 0) {
      errors.push({ file, entry: ctx, message: 'Missing likelyExplanations' });
    }
    if (!p.nextAction) errors.push({ file, entry: ctx, message: 'Missing nextAction' });
    if (p.source) validateSource(p.source, ctx, file);
  }
  console.log(`  ✓ ${file} - ${reconcileItems.length} items, ${differencePatterns.length} patterns validated`);
}

function validateMistakes(): void {
  const file = 'mistakes.ts';
  for (const m of commonMistakes) {
    const ctx = m.id || 'mistake';
    if (!m.contexts || m.contexts.length === 0 || m.contexts.length % 2 !== 0) {
      errors.push({ file, entry: ctx, message: 'contexts must be non-empty key/value pairs' });
    }
    if (!m.warning) errors.push({ file, entry: ctx, message: 'Missing warning' });
  }
  console.log(`  ✓ ${file} - ${commonMistakes.length} entries validated`);
}

function validateAfterFiling(): void {
  const file = 'after-filing.ts';
  for (const c of afterFilingConcepts) {
    const ctx = c.id || 'concept';
    if (!c.title) errors.push({ file, entry: ctx, message: 'Missing title' });
    if (!c.simpleExplanation) errors.push({ file, entry: ctx, message: 'Missing simpleExplanation' });
    if (!c.whatToDo) errors.push({ file, entry: ctx, message: 'Missing whatToDo' });
    if (!c.whenItHappens) errors.push({ file, entry: ctx, message: 'Missing whenItHappens' });
    if (c.source) validateSource(c.source, ctx, file);
  }
  console.log(`  ✓ ${file} - ${afterFilingConcepts.length} entries validated`);
}

function main(): void {
  console.log('Validating tax content for 2026-27...\n');

  validateDeductions();
  validateDocuments();
  validateTerminology();
  validateComparisons();
  validateIncomeSources();
  validateItr();
  validateReconcile();
  validateMistakes();
  validateAfterFiling();
  validateTaxConfig();
  validateTaxYear();

  console.log('');
  if (errors.length > 0) {
    for (const e of errors) {
      console.log(`  ✗ ${e.file} - ${e.message} [${e.entry}]`);
    }
    console.log(`\nContent validation failed: ${errors.length} error(s)`);
    process.exit(1);
  } else {
    console.log('All content validation passed!');
    process.exit(0);
  }
}

main();

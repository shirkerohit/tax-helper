import { activeTaxPeriod } from "../../data/tax-years/2026-27/tax-config";
import { incomeSources } from "../../data/tax-years/2026-27/income";
import { deductions } from "../../data/tax-years/2026-27/deductions";
import { documents } from "../../data/tax-years/2026-27/documents";
import { reconciliationCases } from "../../data/tax-years/2026-27/reconcile";
import type {
    SourceReference,
    IncomeSource,
    DeductionSection,
    TaxDocumentV2,
} from "../../data/tax-years/2026-27/types";

type AreaId = "income" | "deductions" | "documents" | "figures" | "reconcile";

export interface NodeContext {
    /** Revealed when any of these contexts match the answers. */
    anyOf: {
        questionId: string;
        /** Reveal when the answer equals this value (or an array answer contains any of these values). */
        expected?: unknown;
        /** Reveal whenever this question has been answered at all. */
        any?: boolean;
    }[];
}

type NodeContent =
    | { kind: "income"; data: IncomeSource }
    | { kind: "deduction"; data: DeductionSection }
    | { kind: "document"; data: TaxDocumentV2 };

export interface SheetNode {
    id: string;
    area: AreaId;
    label: string;
    section?: string;
    plain: string;
    source: SourceReference;
    content?: NodeContent;
    context?: NodeContext;
    links: string[];
    journeyHref?: string;
    amount?: number | string;
    /** Order within the guided reveal sequence, lowest first. */
    sequence?: number;
}

export interface SheetQuestionOption {
    id: string;
    label: string;
}

export interface SheetQuestion {
    id: string;
    question: string;
    help?: string;
    multi?: boolean;
    options: SheetQuestionOption[];
}

/** Plain-language title used as the section heading on the sheet. */
export const areaTitle: Record<AreaId, string> = {
    income: "Your money",
    deductions: "Reduce your tax",
    documents: "Your papers",
    figures: "Your tax",
    reconcile: "Check",
};

export const flowOrder: AreaId[] = [
    "income",
    "deductions",
    "documents",
    "figures",
    "reconcile",
];

/** Navigable quick tools, kept visible from the sheet (not competing nav items). */
export const quickTools = [
    { href: "/regime", label: "Compare tax options" },
    { href: "/prepare", label: "Prepare to file" },
    { href: "/documents", label: "Check documents" },
    { href: "/itr", label: "Find my return" },
    { href: "/rules", label: "Look up a term" },
] as const;

const position = activeTaxPeriod;

const incomeNodes: SheetNode[] = incomeSources.map((src) => ({
    id: `income:${src.id}`,
    area: "income",
    label: src.label,
    plain: src.shortNote,
    source: src.source,
    content: { kind: "income", data: src },
    context: { anyOf: [{ questionId: "money", expected: src.id }] },
    links: [],
    journeyHref: "/understand",
}));

const deductionNodes: SheetNode[] = deductions.map((d) => ({
    id: `deduction:${d.id}`,
    area: "deductions",
    label: d.title,
    section: d.sectionNumber,
    plain: d.simpleExplanation,
    source: d.source,
    content: { kind: "deduction", data: d },
    context: { anyOf: [{ questionId: "reductions", expected: d.id }] },
    links:
        d.id === "section-80c"
            ? ["document:investment-proofs"]
            : d.id === "hra-exemption"
              ? ["document:rent-records"]
              : [],
    amount: d.maxLimit > 0 ? d.maxLimit : undefined,
    journeyHref: "/rules",
}));

const documentNodes: SheetNode[] = documents.map((doc) => ({
    id: `document:${doc.id}`,
    area: "documents",
    label: doc.title,
    plain: doc.whatIsIt,
    source: doc.source,
    content: { kind: "document", data: doc },
    links: [],
    journeyHref: "/documents",
}));

/** Which document nodes a given income answer reveals (drives the papers-you-need chain). */
const documentForIncome: Record<string, string[]> = {
    salary: ["document:form-16", "document:salary-slip"],
    "previous-employer": ["document:form-16"],
    "esop-rsu": ["document:form-16"],
    "bank-interest": ["document:interest-certificate"],
    "mutual-funds": ["document:capital-gains-statement"],
    stocks: ["document:capital-gains-statement"],
    dividends: [],
    freelance: ["document:form-16a"],
    rental: [
        "document:rent-records",
        "document:home-loan-interest-certificate",
    ],
    "foreign-assets": [],
    other: [],
};

for (const [incomeId, docIds] of Object.entries(documentForIncome)) {
    const incomeNode = incomeNodes.find((n) => n.id === `income:${incomeId}`);
    if (incomeNode) {
        incomeNode.links = [...incomeNode.links, ...docIds];
    }
}

/** Universal papers appear as soon as the user has any money answer. */
for (const docId of ["document:ais", "document:tis", "document:form-26as"]) {
    const doc = documentNodes.find((n) => n.id === docId);
    if (doc) doc.context = { anyOf: [{ questionId: "money", any: true }] };
}

/** Capital gains papers appear when the user sold something. */
for (const docId of ["document:capital-gains-statement"]) {
    const doc = documentNodes.find((n) => n.id === docId);
    if (doc)
        doc.context = {
            anyOf: [{ questionId: "sold-investments", expected: "yes" }],
        };
}

const standardDeduction =
    position.regimes[position.defaultRegime].standardDeduction;

const figureNodes: SheetNode[] = [
    {
        id: "figure:standard-deduction",
        area: "figures",
        label: "Standard deduction",
        section: "16(ia)",
        plain: "A fixed amount you can subtract from salary income before tax.",
        source: position.source,
        context: {
            anyOf: [
                { questionId: "profile", expected: "salaried" },
                { questionId: "money", expected: "salary" },
            ],
        },
        amount: standardDeduction,
        links: ["income:salary"],
        journeyHref: "/rules",
    },
];

const reconcileNodes: SheetNode[] = reconciliationCases
    .slice(0, 6)
    .map((c) => ({
        id: `reconcile:${c.id}`,
        area: "reconcile",
        label: `${c.sourceA} vs ${c.sourceB}`,
        plain: c.possibleExplanation,
        source: c.source,
        context: { anyOf: [{ questionId: "money", any: true }] },
        links: [],
        journeyHref: "/reconcile",
    }));

const areaSequence: Record<AreaId, number> = {
    income: 10,
    deductions: 30,
    documents: 40,
    figures: 50,
    reconcile: 70,
};

const baseNodes: SheetNode[] = [
    ...incomeNodes,
    ...deductionNodes,
    ...documentNodes,
    ...figureNodes,
    ...reconcileNodes,
];

const sheetNodes: SheetNode[] = baseNodes.map((n) => ({
    ...n,
    sequence: n.sequence ?? areaSequence[n.area],
}));

export function nodeById(id: string): SheetNode | undefined {
    return sheetNodes.find((n) => n.id === id);
}

export function nodesByArea(area: AreaId): SheetNode[] {
    return sheetNodes.filter((n) => n.area === area);
}

/** The one-question-at-a-time questionnaire that builds the sheet.
 *  Written in first-person pain language: each question echoes something
 *  the user has actually felt, with help text that names the payoff. */
export const sheetQuestions: SheetQuestion[] = [
    {
        id: "profile",
        question: "Which of these sounds most like me right now?",
        help: "So the story skips what doesn’t apply to you.",
        options: [
            { id: "salaried", label: "I earn a salary (or pension)" },
            { id: "self-employed", label: "I work for myself" },
            { id: "student", label: "I just started earning" },
            { id: "retired", label: "I’m retired" },
            { id: "other", label: "None of these, really" },
        ],
    },
    {
        id: "money",
        question: "Where did money come from for me this year?",
        help: "Pick everything that happened to you - each one unlocks its chapter of the story.",
        multi: true,
        options: incomeSources.map((s) => ({
            id: s.id,
            label: s.label,
        })),
    },
    {
        id: "reductions",
        question: "Did I pay or do anything the government rewards?",
        help: "Rent, insurance, investments, NPS - these can shrink the income tax is calculated on.",
        multi: true,
        options: [
            {
                id: "section-80c",
                label: "I invested / paid something like PPF, ELSS, LIC (80C)",
            },
            { id: "section-80d", label: "I paid health insurance (80D)" },
            { id: "section-80ccd-1b", label: "I put extra into NPS (80CCD)" },
            {
                id: "hra-exemption",
                label: "I paid rent and get HRA (rent allowance)",
            },
        ],
    },
    {
        id: "sold-investments",
        question: "Did I sell anything big - shares, funds, property?",
        help: "Sales have their own rules and papers. If not, we skip that whole chapter.",
        options: [
            { id: "yes", label: "Yes, I sold something" },
            { id: "no", label: "No, nothing sold" },
        ],
    },
];

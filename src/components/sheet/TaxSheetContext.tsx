'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import type { SheetNode, NodeContext } from './sheet-graph';

type AnswerDict = Record<string, unknown>;

interface TaxSheetState {
  browse: boolean;
  answers: AnswerDict;
  setAnswer: (questionId: string, value: unknown) => void;
  clearAnswers: () => void;
  isRelevant: (node: SheetNode) => boolean;
  selectedId: string | null;
  selectNode: (id: string | null) => void;
  explored: Set<string>;
}

export const STORAGE_KEY = 'tax-helper:sheet-context';

const TaxSheetContext = createContext<TaxSheetState | null>(null);

function loadAnswers(): AnswerDict {
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as AnswerDict;
    return typeof parsed === 'object' && parsed !== null ? parsed : {};
  } catch {
    return {};
  }
}

function matchesContext(
  ctx: NodeContext | undefined,
  answers: AnswerDict,
): boolean {
  if (!ctx) return true;
  return ctx.anyOf.some((branch) => {
    const value = answers[branch.questionId];
    if (value === undefined) return false;
    if (branch.any) return true;
    if (Array.isArray(value)) {
      const expected = Array.isArray(branch.expected)
        ? branch.expected
        : [branch.expected];
      return expected.some((e) => value.includes(e));
    }
    return value === branch.expected;
  });
}

export function TaxSheetProvider({
  children,
  browse = false,
}: {
  children: ReactNode;
  browse?: boolean;
}) {
  // Start empty so the first client render matches SSR; load persisted
  // answers after mount to avoid a hydration mismatch.
  const [answers, setAnswers] = useState<AnswerDict>({});
  const [hydrated, setHydrated] = useState(false);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [explored, setExplored] = useState<string[]>([]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- mount hydration from localStorage (external system sync)
    setAnswers(loadAnswers());
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(answers));
    } catch {
      /* ignore storage errors */
    }
  }, [answers, hydrated]);

  const setAnswer = useCallback((questionId: string, value: unknown) => {
    setAnswers((prev) => ({ ...prev, [questionId]: value }));
  }, []);

  const clearAnswers = useCallback(() => {
    setAnswers({});
    setExplored([]);
    setSelectedId(null);
  }, []);

  const selectNode = useCallback((id: string | null) => {
    setSelectedId(id);
    if (id) {
      setExplored((prev) => (prev.includes(id) ? prev : [...prev, id]));
    }
  }, []);

  /** Relevant means the node is not explicitly ruled out by the answers. */
  const isRelevant = useCallback(
    (node: SheetNode) => browse || matchesContext(node.context, answers),
    [answers, browse],
  );

  const value = useMemo<TaxSheetState>(
    () => ({
      browse,
      answers,
      setAnswer,
      clearAnswers,
      isRelevant,
      selectedId,
      selectNode,
      explored: new Set(explored),
    }),
    [
      browse,
      answers,
      setAnswer,
      clearAnswers,
      isRelevant,
      selectedId,
      explored,
      selectNode,
    ],
  );

  return (
    <TaxSheetContext.Provider value={value}>{children}</TaxSheetContext.Provider>
  );
}

export function useTaxSheet(): TaxSheetState {
  const ctx = useContext(TaxSheetContext);
  if (!ctx) {
    throw new Error('useTaxSheet must be used within TaxSheetProvider');
  }
  return ctx;
}
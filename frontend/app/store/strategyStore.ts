import { create } from "zustand";

// API 1 parsed strategy
export interface ParsedStrategy {
  owner_id?: string;
  name?: string;
  description?: string;
  language_input?: string;

  generated_rules?: {
    pair?: string | null;
    indicator?: string | null;
    buy?: string | null;
    sell?: string | null;
    stop_loss?: number | null;
    take_profit?: number | null;
  };

  initial_capital?: number | null;

  meta?: {
    symbols?: string[];
    timeframe?: string | null;
    initial_capital?: number;
    rule_count?: number;
  };

  warnings?: string[];
}

// Strong typed alternative for suggested_changes instead of any[]
export interface SuggestedChange {
  field: string;
  message: string;
  before?: string | number | null;
  after?: string | number | null;
}

// API 2 validated strategy
export interface ValidatedStrategy {
  valid: boolean;
  errors: string[];
  warnings: string[];
  risk_score: number;
  suggested_changes: SuggestedChange[];
}

// UI normalized fields
export interface UI_Strategy {
  strategy_name?: string;
  pair?: string | null;
  timeframe?: string | null;
  capital?: number | null;
}

interface StrategyStore {
  parsed: ParsedStrategy | null;        // API 1
  validated: ValidatedStrategy | null;  // API 2
  ui: UI_Strategy | null;               // normalized UI format

  setParsed: (data: ParsedStrategy) => void;
  setValidated: (data: ValidatedStrategy) => void;

  // merges and prepares UI fields
  normalizeForUI: () => void;

  reset: () => void;
}

export const useStrategyStore = create<StrategyStore>((set, get) => ({
  parsed: null,
  validated: null,
  ui: null,

  // store parsed strategy
  setParsed: (data) => set({ parsed: data }),

  // store validated strategy
  setValidated: (data) => set({ validated: data }),

  // create UI-friendly version
  normalizeForUI: () => {
    const parsed = get().parsed;
    if (!parsed) return;

    const ui: UI_Strategy = {
      strategy_name: parsed.name ?? "My Strategy",
      pair: parsed.generated_rules?.pair ?? null,
      timeframe: parsed.meta?.timeframe ?? null,
      capital: parsed.initial_capital ?? null,
    };

    set({ ui });
  },

  // reset everything
  reset: () =>
    set({
      parsed: null,
      validated: null,
      ui: null,
    }),
}));

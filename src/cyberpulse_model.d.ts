import { ModelScoreResult, TransactionInput } from "./types";

export function scoreTransaction(
  tx: TransactionInput | Record<string, any>,
  opts?: { mode?: 'high_recall' | 'balanced' | 'high_precision' | string }
): ModelScoreResult;

export function scoreAdvance(
  acct: Record<string, any>,
  opts?: { mode?: string }
): Record<string, any>;

export function scoreBatch(
  rows: Array<Record<string, any>>,
  kind: 'retail' | 'corporate',
  opts?: { mode?: string }
): Array<any>;

export const MODEL_INFO: {
  version: string;
  retail: any;
  corporate: any;
  notes: string;
};

const defaultExport: {
  scoreTransaction: typeof scoreTransaction;
  scoreAdvance: typeof scoreAdvance;
  scoreBatch: typeof scoreBatch;
  MODEL_INFO: typeof MODEL_INFO;
};

export default defaultExport;

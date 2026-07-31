export interface SHAPFactor {
  name: string;
  percentage: number; // 0 to 100
  type: 'risk' | 'safety'; // whether it increases or decreases risk
}

export interface ShapFactorItem {
  feature: string;
  label: string;
  value: number | null;
  shap: number;
  direction: 'increases_risk' | 'decreases_risk';
  imputed: boolean;
}

export interface ModelScoreResult {
  risk: number; // 0..1
  margin?: number;
  flagged: boolean;
  band: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
  decision: 'ALLOW' | 'REVIEW' | 'BLOCK';
  threshold: number;
  mode: string;
  reasons: string[];
  shap: ShapFactorItem[];
  imputed_fields: string[];
  data_completeness: number; // 0..1
  latency_ms: number;
}

export interface TransactionInput {
  tx_id: string;
  amount: number;
  city?: string;
  channel?: string;
  mcc?: string;
  sender?: string;
  receiver?: string;
  beneficiary_new?: number;
  benef_age_days?: number;
  acct_age_days?: number;
  txn_count_1h?: number;
  txn_count_24h?: number;
  amt_to_avg_ratio?: number;
  device_age_days?: number;
  device_change_7d?: number;
  sim_swap_72h?: number;
  geo_jump_kmph?: number;
  kyc_level?: number;
  ip_asn_risk?: number;
  inbound_outbound_ratio?: number;
  pin_retries?: number;
  complaint_hist_benef?: number;
  cross_border_hop?: number;
  hour?: number;
}

export interface Transaction {
  id: string;
  timestamp: string;
  amount: number;
  sender: string;
  receiver: string;
  device: string;
  location: string;
  riskScore: number; // 0 to 100
  isFlagged: boolean;
  shapFactors?: SHAPFactor[];
  rawInput?: TransactionInput;
  scoreResult?: ModelScoreResult;
}

export interface Alert {
  id: string;
  timestamp: string;
  amount: number;
  sender: string;
  receiver: string;
  riskScore: number;
  primaryReason: string;
}

export interface CityStats {
  id: string;
  name: string;
  fraudCount: number;
  totalTransactions: number;
  intensity: number; // calculated fraction for visual warmth/hotness
}

export interface SummaryStats {
  tps: number;
  alertsToday: number;
  avgDetectionTime: string;
  falsePositiveRate: number;
}

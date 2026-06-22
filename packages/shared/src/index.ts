export type MaritalStatus = 'single' | 'married' | 'divorced' | 'widowed';
export type RiskProfile = 'conservative' | 'moderate' | 'aggressive';
export type AccountType = 'savings' | 'current' | 'fixed_deposit' | 'recurring_deposit';
export type TransactionType = 'credit' | 'debit';
export type SuggestionStatus = 'pending' | 'accepted' | 'dismissed' | 'snoozed' | 'expired';
export type TriggerType = 'salary_credit' | 'marriage_detected' | 'new_child_detected' | 'spending_anomaly';
export type SuggestionType = 'investment' | 'home_loan' | 'education_planning' | 'fd' | 'mf_sip';

export interface Profile {
  id: string;
  user_id: string;
  full_name: string;
  email: string;
  marital_status: MaritalStatus;
  has_children: boolean;
  risk_profile: RiskProfile;
  created_at: string;
}

export interface Account {
  id: string;
  user_id: string;
  type: AccountType;
  account_number_masked: string;
  balance: number;
  interest_rate: number;
  currency: string;
  mode_of_operation: string;
  description?: string;
}

export interface Transaction {
  id: string;
  account_id: string;
  type: TransactionType;
  amount: number;
  description: string;
  category: string;
  counterparty?: string;
  created_at: string;
}

export interface AiSuggestion {
  id: string;
  user_id: string;
  trigger_type: TriggerType;
  suggestion_type: SuggestionType;
  title: string;
  body: string;
  cta_label: string;
  cta_route: string;
  status: SuggestionStatus;
  expires_at?: string;
  created_at: string;
}

export interface LifeEvent {
  id: string;
  user_id: string;
  event_type: string;
  confidence: number;
  evidence: Record<string, unknown>;
  detected_at: string;
}

export interface FixedDeposit {
  id: string;
  user_id: string;
  amount: number;
  tenure_months: number;
  rate: number;
  status: 'draft' | 'active' | 'matured';
}

export interface LoanApplication {
  id: string;
  user_id: string;
  loan_type: string;
  amount: number;
  status: 'draft' | 'submitted' | 'approved' | 'rejected';
  metadata?: Record<string, unknown>;
}

export interface DepositRate {
  product: string;
  tenure_months: number;
  rate: number;
}

export interface AgentRequest {
  tool: string;
  params?: Record<string, unknown>;
  message?: string;
}

export interface AgentResponse {
  success: boolean;
  data?: unknown;
  message?: string;
  error?: string;
}

export const DEPOSIT_RATES: DepositRate[] = [
  { product: 'FD', tenure_months: 12, rate: 7.1 },
  { product: 'FD', tenure_months: 24, rate: 7.3 },
  { product: 'FD', tenure_months: 36, rate: 7.5 },
  { product: 'RD', tenure_months: 12, rate: 6.8 },
  { product: 'RD', tenure_months: 24, rate: 7.0 },
];

export function formatINR(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 2,
  }).format(amount);
}

export function maskAccountNumber(num: string): string {
  if (num.length <= 4) return num;
  return 'X'.repeat(num.length - 4) + num.slice(-4);
}

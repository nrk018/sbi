import type { Account, Transaction, AiSuggestion } from "@sbi/shared";

export const DEMO_ACCOUNT: Account = {
  id: "demo-account-1",
  user_id: "demo",
  type: "savings",
  account_number_masked: "XXXXXXXX4794",
  balance: 396584.99,
  interest_rate: 2.5,
  currency: "INR",
  mode_of_operation: "Single",
  description: "REGULAR SB CHQ-INDIVIDUALS",
};

export const DEMO_TRANSACTIONS: Transaction[] = [
  {
    id: "tx-1",
    account_id: "demo-account-1",
    type: "credit",
    amount: 85000,
    description: "SALARY CREDIT - TECH CORP PVT LTD",
    category: "salary",
    created_at: new Date().toISOString(),
  },
  {
    id: "tx-2",
    account_id: "demo-account-1",
    type: "debit",
    amount: 150000,
    description: "TANISHQ JEWELLERS - WEDDING COLLECTION",
    category: "shopping",
    created_at: new Date(Date.now() - 86400000 * 5).toISOString(),
  },
  {
    id: "tx-3",
    account_id: "demo-account-1",
    type: "debit",
    amount: 45000,
    description: "APOLLO HOSPITAL - MATERNITY CARE",
    category: "healthcare",
    created_at: new Date(Date.now() - 86400000 * 10).toISOString(),
  },
  {
    id: "tx-4",
    account_id: "demo-account-1",
    type: "debit",
    amount: 25000,
    description: "RENT PAYMENT - MARCH 2026",
    category: "rent",
    created_at: new Date(Date.now() - 86400000 * 3).toISOString(),
  },
  {
    id: "tx-5",
    account_id: "demo-account-1",
    type: "debit",
    amount: 8500,
    description: "BIGBASKET GROCERIES",
    category: "groceries",
    created_at: new Date(Date.now() - 86400000 * 2).toISOString(),
  },
];

export const DEMO_SUGGESTIONS: AiSuggestion[] = [
  {
    id: "sug-1",
    user_id: "demo",
    trigger_type: "salary_credit",
    suggestion_type: "fd",
    title: "Salary Credited — Invest Your Surplus",
    body: "Salary credit of ₹85,000 detected. Consider investing ₹20,000 in Fixed Deposit @ 7.1% p.a.",
    cta_label: "Explore FD",
    cta_route: "/deposits?product=fd&amount=20000&tenure=12",
    status: "pending",
    created_at: new Date().toISOString(),
  },
  {
    id: "sug-2",
    user_id: "demo",
    trigger_type: "marriage_detected",
    suggestion_type: "home_loan",
    title: "Congratulations! Home Loan Pre-Approved",
    body: "Marriage-related spending detected. You may be eligible for a Home Loan up to ₹50 Lakhs at 8.5% p.a.",
    cta_label: "Check Eligibility",
    cta_route: "/loans?type=home&amount=2500000",
    status: "pending",
    created_at: new Date().toISOString(),
  },
];

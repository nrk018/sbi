-- Demo seed script for SBI YONO Platform
-- Run after creating demo user via Supabase Auth (demo@sbi.yono / Demo@SBI2024!)
-- Replace DEMO_USER_ID with actual auth.users id after signup

-- Example: manually insert after user registration
-- This script documents the seed data structure

/*
Demo User Profile:
  email: demo@sbi.yono
  password: Demo@SBI2024!
  full_name: Nirmal Rajkumar

Demo Account:
  type: savings
  account_number_masked: XXXXXXXX4794
  balance: 396584.99
  interest_rate: 2.50
  description: REGULAR SB CHQ-INDIVIDUALS

Demo Transactions (90 days):
  - Monthly salary credits (85000) on 1st of each month
  - Jewelry purchase (Tanishq - Wedding) - marriage signal
  - Hospital payment (Apollo Maternity) - new child signal
  - Regular debits: rent, utilities, groceries, EMI
*/

-- Seed deposit rates (also in migration)
INSERT INTO deposit_rates (product, tenure_months, rate) VALUES
  ('FD', 12, 7.10),
  ('FD', 24, 7.30),
  ('FD', 36, 7.50),
  ('RD', 12, 6.80),
  ('RD', 24, 7.00)
ON CONFLICT DO NOTHING;

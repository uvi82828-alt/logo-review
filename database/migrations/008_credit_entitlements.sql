-- Migration 008: canonical Credit balances and report entitlements.
-- Monthly and one-time balances remain separate for exact refunds and rollover rules.

ALTER TABLE users ADD COLUMN credit_balance INTEGER NOT NULL DEFAULT 40
  CHECK (credit_balance >= 0);
ALTER TABLE users ADD COLUMN monthly_credit_balance INTEGER NOT NULL DEFAULT 40
  CHECK (monthly_credit_balance >= 0);
ALTER TABLE users ADD COLUMN report_history_retention_days INTEGER;
ALTER TABLE users ADD COLUMN pdf_export_enabled INTEGER NOT NULL DEFAULT 0;
ALTER TABLE users ADD COLUMN final_report_enabled INTEGER NOT NULL DEFAULT 0;
ALTER TABLE users ADD COLUMN client_ready_report_enabled INTEGER NOT NULL DEFAULT 0;
ALTER TABLE users ADD COLUMN priority_queue_enabled INTEGER NOT NULL DEFAULT 0;
ALTER TABLE users ADD COLUMN billing_type TEXT NOT NULL DEFAULT 'none'
  CHECK (billing_type IN ('none', 'one_time', 'subscription'));

-- Existing paid subscriptions receive their final monthly allowance.
UPDATE users
SET single_check_credits = single_check_credits * 60,
    monthly_credit_balance = CASE tier WHEN 'plus' THEN 800 WHEN 'pro' THEN 2000 ELSE 40 END,
    credit_balance = CASE tier WHEN 'plus' THEN 800 WHEN 'pro' THEN 2000 ELSE 40 END + (single_check_credits * 60),
    report_history_retention_days = CASE tier WHEN 'plus' THEN 90 WHEN 'pro' THEN NULL ELSE 0 END,
    pdf_export_enabled = CASE WHEN tier IN ('plus', 'pro') THEN 1 ELSE 0 END,
    final_report_enabled = CASE WHEN tier IN ('plus', 'pro') THEN 1 ELSE 0 END,
    client_ready_report_enabled = CASE WHEN tier = 'pro' THEN 1 ELSE 0 END,
    priority_queue_enabled = CASE WHEN tier = 'pro' THEN 1 ELSE 0 END,
    billing_type = CASE WHEN tier IN ('plus', 'pro') THEN 'subscription' ELSE 'none' END
WHERE credit_balance = 40 AND monthly_credit_balance = 40;

CREATE INDEX IF NOT EXISTS idx_users_credit_balance ON users(credit_balance);

-- Manual forward-only reconciliation for the production database.
-- The remote D1 was initialized without d1_migrations ledger entries,
-- so historical migrations must not be replayed blindly.
-- Verified against the pre-change remote schema on 2026-10-01.

-- Forward equivalent of the missing 007 entitlement/payment fields.
ALTER TABLE users ADD COLUMN single_check_credits INTEGER NOT NULL DEFAULT 0 CHECK (single_check_credits >= 0);
ALTER TABLE users ADD COLUMN quick_review_used_this_month INTEGER NOT NULL DEFAULT 0 CHECK (quick_review_used_this_month >= 0);
ALTER TABLE users ADD COLUMN complete_check_used_this_month INTEGER NOT NULL DEFAULT 0 CHECK (complete_check_used_this_month >= 0);
ALTER TABLE users ADD COLUMN usage_period_start TEXT;
ALTER TABLE users ADD COLUMN usage_period_end TEXT;
ALTER TABLE users ADD COLUMN subscription_status TEXT NOT NULL DEFAULT 'none' CHECK (subscription_status IN ('none', 'active', 'past_due', 'cancelled', 'expired'));
ALTER TABLE subscriptions ADD COLUMN cancel_at_period_end INTEGER NOT NULL DEFAULT 0;
ALTER TABLE subscriptions ADD COLUMN canceled_at DATETIME;
ALTER TABLE subscriptions ADD COLUMN canceled_reason TEXT;
ALTER TABLE subscriptions ADD COLUMN pending_tier TEXT;
ALTER TABLE payments ADD COLUMN paypal_order_id TEXT;
ALTER TABLE payments ADD COLUMN paypal_capture_id TEXT;
ALTER TABLE payments ADD COLUMN tier TEXT NOT NULL DEFAULT 'subscription';
ALTER TABLE payments ADD COLUMN updated_at DATETIME DEFAULT CURRENT_TIMESTAMP;
ALTER TABLE payments ADD COLUMN product_type TEXT NOT NULL DEFAULT 'subscription' CHECK (product_type IN ('single_check', 'subscription'));
ALTER TABLE payments ADD COLUMN billing_cycle TEXT;
ALTER TABLE payments ADD COLUMN paypal_event_id TEXT;
CREATE UNIQUE INDEX IF NOT EXISTS idx_payments_paypal_event ON payments(paypal_event_id) WHERE paypal_event_id IS NOT NULL;
CREATE UNIQUE INDEX IF NOT EXISTS idx_payments_paypal_order ON payments(paypal_order_id) WHERE paypal_order_id IS NOT NULL;
CREATE TABLE IF NOT EXISTS paypal_webhook_events (
  event_id TEXT PRIMARY KEY,
  event_type TEXT NOT NULL,
  resource_id TEXT,
  received_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  processed_at TEXT,
  status TEXT NOT NULL DEFAULT 'received' CHECK (status IN ('received', 'processed', 'failed')),
  error_message TEXT
);
CREATE INDEX IF NOT EXISTS idx_paypal_webhook_resource ON paypal_webhook_events(resource_id, event_type);
UPDATE users SET subscription_status = CASE WHEN tier IN ('plus', 'pro') THEN 'active' ELSE 'none' END WHERE subscription_status = 'none';

-- Forward equivalent of 008 canonical Credits and report entitlements.
ALTER TABLE users ADD COLUMN credit_balance INTEGER NOT NULL DEFAULT 40 CHECK (credit_balance >= 0);
ALTER TABLE users ADD COLUMN monthly_credit_balance INTEGER NOT NULL DEFAULT 40 CHECK (monthly_credit_balance >= 0);
ALTER TABLE users ADD COLUMN report_history_retention_days INTEGER;
ALTER TABLE users ADD COLUMN pdf_export_enabled INTEGER NOT NULL DEFAULT 0;
ALTER TABLE users ADD COLUMN final_report_enabled INTEGER NOT NULL DEFAULT 0;
ALTER TABLE users ADD COLUMN client_ready_report_enabled INTEGER NOT NULL DEFAULT 0;
ALTER TABLE users ADD COLUMN priority_queue_enabled INTEGER NOT NULL DEFAULT 0;
ALTER TABLE users ADD COLUMN billing_type TEXT NOT NULL DEFAULT 'none' CHECK (billing_type IN ('none', 'one_time', 'subscription'));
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

-- Forward equivalent of 009 auditable reservations.
CREATE TABLE IF NOT EXISTS credit_reservations (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  source TEXT NOT NULL CHECK (source IN ('monthly', 'single_check')),
  cost INTEGER NOT NULL CHECK (cost > 0),
  status TEXT NOT NULL DEFAULT 'reserved' CHECK (status IN ('reserved', 'completed', 'refunded')),
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  finalized_at TEXT
);
CREATE INDEX IF NOT EXISTS idx_credit_reservations_user_status ON credit_reservations(user_id, status);

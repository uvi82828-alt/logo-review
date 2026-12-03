-- Migration 007: Final pricing, one-time Complete Check credits and monthly usage.
-- D1/SQLite. All payment/webhook operations must be idempotent.

ALTER TABLE users ADD COLUMN single_check_credits INTEGER NOT NULL DEFAULT 0
  CHECK (single_check_credits >= 0);
ALTER TABLE users ADD COLUMN quick_review_used_this_month INTEGER NOT NULL DEFAULT 0
  CHECK (quick_review_used_this_month >= 0);
ALTER TABLE users ADD COLUMN complete_check_used_this_month INTEGER NOT NULL DEFAULT 0
  CHECK (complete_check_used_this_month >= 0);
ALTER TABLE users ADD COLUMN usage_period_start TEXT;
ALTER TABLE users ADD COLUMN usage_period_end TEXT;
ALTER TABLE users ADD COLUMN subscription_status TEXT NOT NULL DEFAULT 'none'
  CHECK (subscription_status IN ('none', 'active', 'past_due', 'cancelled', 'expired'));

ALTER TABLE subscriptions ADD COLUMN pending_tier TEXT;

ALTER TABLE payments ADD COLUMN product_type TEXT NOT NULL DEFAULT 'subscription'
  CHECK (product_type IN ('single_check', 'subscription'));
ALTER TABLE payments ADD COLUMN billing_cycle TEXT;
ALTER TABLE payments ADD COLUMN paypal_event_id TEXT;
CREATE UNIQUE INDEX IF NOT EXISTS idx_payments_paypal_event
  ON payments(paypal_event_id) WHERE paypal_event_id IS NOT NULL;
CREATE UNIQUE INDEX IF NOT EXISTS idx_payments_paypal_order
  ON payments(paypal_order_id) WHERE paypal_order_id IS NOT NULL;

CREATE TABLE IF NOT EXISTS paypal_webhook_events (
  event_id TEXT PRIMARY KEY,
  event_type TEXT NOT NULL,
  resource_id TEXT,
  received_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  processed_at TEXT,
  status TEXT NOT NULL DEFAULT 'received'
    CHECK (status IN ('received', 'processed', 'failed')),
  error_message TEXT
);

CREATE INDEX IF NOT EXISTS idx_paypal_webhook_resource
  ON paypal_webhook_events(resource_id, event_type);

-- Backfill existing users into the new entitlement fields.
UPDATE users
SET subscription_status = CASE
  WHEN tier IN ('plus', 'pro') THEN 'active'
  ELSE 'none'
END
WHERE subscription_status = 'none';

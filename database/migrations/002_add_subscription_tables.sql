-- Migration: Add subscription and payment tables
-- Date: 2026-07-26
-- Description: Add PayPal subscription support

-- ============================================
-- Subscriptions Table
-- ============================================
CREATE TABLE IF NOT EXISTS subscriptions (
    id TEXT PRIMARY KEY,
    user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    
    -- Subscription details
    tier TEXT NOT NULL, -- 'plus' or 'pro'
    status TEXT DEFAULT 'active', -- 'active', 'canceled', 'expired', 'past_due'
    
    -- PayPal fields
    paypal_subscription_id TEXT UNIQUE,
    paypal_plan_id TEXT NOT NULL,
    
    -- Billing cycle
    current_period_start DATETIME,
    current_period_end DATETIME,
    
    -- Cancellation
    cancel_at_period_end INTEGER DEFAULT 0,
    canceled_at DATETIME,
    
    -- Timestamps
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_subscriptions_user ON subscriptions(user_id);
CREATE INDEX idx_subscriptions_paypal ON subscriptions(paypal_subscription_id);
CREATE INDEX idx_subscriptions_status ON subscriptions(status);

-- ============================================
-- Payments Table
-- ============================================
CREATE TABLE IF NOT EXISTS payments (
    id TEXT PRIMARY KEY,
    user_id TEXT NOT NULL REFERENCES users(id),
    subscription_id TEXT REFERENCES subscriptions(id),
    
    -- Payment details
    amount INTEGER NOT NULL, -- in cents
    currency TEXT DEFAULT 'USD',
    status TEXT DEFAULT 'pending', -- 'pending', 'completed', 'failed', 'refunded'
    
    -- PayPal fields
    paypal_order_id TEXT,
    paypal_capture_id TEXT,
    
    -- Tier
    tier TEXT NOT NULL, -- 'plus' or 'pro'
    
    -- Timestamps
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_payments_user ON payments(user_id);
CREATE INDEX idx_payments_paypal ON payments(paypal_order_id);
CREATE INDEX idx_payments_status ON payments(status);

-- ============================================
-- Usage Tracking Table
-- ============================================
CREATE TABLE IF NOT EXISTS usage_tracking (
    id TEXT PRIMARY KEY,
    user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    
    -- Model usage
    model TEXT NOT NULL, -- 'luna' or 'terra'
    analysis_count INTEGER DEFAULT 0,
    
    -- Period
    period_start DATETIME NOT NULL,
    period_end DATETIME NOT NULL,
    
    -- Timestamps
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_usage_tracking_user ON usage_tracking(user_id);
CREATE INDEX idx_usage_tracking_period ON usage_tracking(period_start, period_end);

-- ============================================
-- Update Users Table
-- ============================================
ALTER TABLE users ADD COLUMN tier TEXT DEFAULT 'free';
ALTER TABLE users ADD COLUMN priority_credits INTEGER DEFAULT 0;

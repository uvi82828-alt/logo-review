-- LogoReview.org Database Schema
-- Version: 2.0
-- Date: 2026-07-26
-- Changes: Added subscriptions and payments tables

-- ============================================
-- Users Table (Optional Registration)
-- ============================================
CREATE TABLE IF NOT EXISTS users (
    id TEXT PRIMARY KEY,
    email TEXT UNIQUE NOT NULL,
    password_hash TEXT, -- NULL for OAuth-only users
    name TEXT,
    image TEXT,
    
    -- OAuth fields
    oauth_provider TEXT, -- 'google', 'github', etc.
    oauth_id TEXT, -- Provider-specific user ID
    
    -- Subscription fields
    tier TEXT DEFAULT 'free', -- 'free', 'plus', 'pro'
    priority_credits INTEGER DEFAULT 0, -- Plus Terra credits for the current billing cycle; Pro is unlimited
    
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    last_login DATETIME,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_oauth ON users(oauth_provider, oauth_id);
CREATE INDEX idx_users_tier ON users(tier);

-- ============================================
-- Subscriptions Table
-- ============================================
CREATE TABLE IF NOT EXISTS subscriptions (
    id TEXT PRIMARY KEY,
    user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    
    -- PayPal subscription info
    paypal_subscription_id TEXT UNIQUE,
    paypal_plan_id TEXT NOT NULL,
    
    -- Subscription details
    tier TEXT NOT NULL, -- plus/pro
    status TEXT DEFAULT 'active', -- active/canceled/suspended/expired
    
    -- Billing cycle
    current_period_start DATETIME,
    current_period_end DATETIME,
    
    -- Cancellation
    cancel_at_period_end INTEGER DEFAULT 0,
    canceled_at DATETIME,
    canceled_reason TEXT,
    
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
    
    -- PayPal transaction info
    paypal_order_id TEXT,
    paypal_capture_id TEXT,
    
    -- Payment details
    amount REAL NOT NULL,
    currency TEXT DEFAULT 'USD',
    status TEXT DEFAULT 'pending', -- pending/completed/failed/refunded
    
    -- Tier and billing
    tier TEXT NOT NULL,
    billing_cycle TEXT, -- monthly
    
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_payments_user ON payments(user_id);
CREATE INDEX idx_payments_paypal ON payments(paypal_order_id);
CREATE INDEX idx_payments_status ON payments(status);

-- ============================================
-- Analyses Table (Logo Analysis Records)
-- ============================================
CREATE TABLE IF NOT EXISTS analyses (
    id TEXT PRIMARY KEY,
    user_id TEXT REFERENCES users(id) ON DELETE CASCADE,
    
    -- Logo file information
    logo_url TEXT NOT NULL,
    logo_storage_key TEXT NOT NULL,
    file_size INTEGER,
    file_format TEXT,
    
    -- Model used
    model TEXT DEFAULT 'luna', -- luna/terra
    
    -- Overall score (0-100)
    overall_score INTEGER NOT NULL,
    
    -- 8 Test Dimensions (0-100)
    visual_clarity_score INTEGER NOT NULL,
    contrast_accessibility_score INTEGER NOT NULL,
    color_harmony_score INTEGER NOT NULL,
    scalability_score INTEGER NOT NULL,
    shape_balance_score INTEGER NOT NULL,
    typography_score INTEGER, -- NULL if no text in logo
    uniqueness_score INTEGER NOT NULL,
    versatility_score INTEGER NOT NULL,
    
    -- AI Suggestions (JSON array)
    suggestions TEXT NOT NULL,
    
    -- Metadata
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    expires_at DATETIME -- NULL for registered users, 7 days for anonymous
);

CREATE INDEX idx_analyses_user ON analyses(user_id);
CREATE INDEX idx_analyses_created ON analyses(created_at DESC);
CREATE INDEX idx_analyses_expires ON analyses(expires_at);

-- ============================================
-- Share Links Table
-- ============================================
CREATE TABLE IF NOT EXISTS share_links (
    id TEXT PRIMARY KEY UNIQUE,
    analysis_id TEXT NOT NULL REFERENCES analyses(id) ON DELETE CASCADE,
    expires_at DATETIME NOT NULL,
    view_count INTEGER DEFAULT 0,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_share_links_analysis ON share_links(analysis_id);
CREATE INDEX idx_share_links_expires ON share_links(expires_at);

-- ============================================
-- Usage Statistics Table (Optional)
-- ============================================
CREATE TABLE IF NOT EXISTS usage_stats (
    id TEXT PRIMARY KEY,
    date TEXT NOT NULL UNIQUE,
    total_analyses INTEGER DEFAULT 0,
    unique_visitors INTEGER DEFAULT 0,
    new_users INTEGER DEFAULT 0,
    share_links_created INTEGER DEFAULT 0
);

CREATE INDEX idx_usage_stats_date ON usage_stats(date);

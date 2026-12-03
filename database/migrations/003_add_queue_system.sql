-- Add queue system tables
-- Migration: 003_add_queue_system.sql

-- ============================================
-- Queue Table (Analysis Queue)
-- ============================================
CREATE TABLE IF NOT EXISTS analysis_queue (
    id TEXT PRIMARY KEY,
    user_id TEXT REFERENCES users(id) ON DELETE CASCADE,
    session_id TEXT, -- For anonymous users
    
    -- Priority and tier
    tier TEXT DEFAULT 'free',
    priority INTEGER DEFAULT 0, -- Higher = better priority
    user_usage_count INTEGER DEFAULT 0, -- How many times this user has used the service
    
    -- Analysis details
    model TEXT DEFAULT 'luna',
    status TEXT DEFAULT 'waiting', -- waiting/processing/completed/failed
    analysis_id TEXT REFERENCES analyses(id),
    
    -- Timestamps
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    started_at DATETIME,
    completed_at DATETIME,
    
    -- Metadata
    estimated_wait_seconds INTEGER,
    actual_wait_seconds INTEGER
);

CREATE INDEX idx_queue_status ON analysis_queue(status);
CREATE INDEX idx_queue_user ON analysis_queue(user_id);
CREATE INDEX idx_queue_priority ON analysis_queue(priority DESC, created_at ASC);
CREATE INDEX idx_queue_created ON analysis_queue(created_at);

-- ============================================
-- Usage Tracking Table
-- ============================================
CREATE TABLE IF NOT EXISTS user_usage (
    id TEXT PRIMARY KEY,
    user_id TEXT REFERENCES users(id) ON DELETE CASCADE,
    session_id TEXT, -- For anonymous users
    
    -- Usage counts
    total_analyses INTEGER DEFAULT 0,
    luna_analyses INTEGER DEFAULT 0,
    terra_analyses INTEGER DEFAULT 0,
    
    -- Timestamps
    first_analysis_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    last_analysis_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    
    UNIQUE(user_id, session_id)
);

-- These names must not collide with idx_usage_user on usage_tracking.
CREATE INDEX idx_user_usage_user ON user_usage(user_id);
CREATE INDEX idx_user_usage_session ON user_usage(session_id);

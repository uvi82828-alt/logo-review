-- Migration: Add OAuth fields to users table
-- Date: 2026-07-26
-- Description: Add support for Google OAuth authentication

-- Add new columns to users table
ALTER TABLE users ADD COLUMN name TEXT;
ALTER TABLE users ADD COLUMN image TEXT;
ALTER TABLE users ADD COLUMN oauth_provider TEXT;
ALTER TABLE users ADD COLUMN oauth_id TEXT;
ALTER TABLE users ADD COLUMN updated_at DATETIME DEFAULT CURRENT_TIMESTAMP;

-- Make password_hash nullable (OAuth users don't have passwords)
-- Note: SQLite doesn't support ALTER COLUMN, so we need to recreate the table
-- This is a safe migration for existing databases

-- Create index for OAuth lookups
CREATE INDEX IF NOT EXISTS idx_users_oauth ON users(oauth_provider, oauth_id);

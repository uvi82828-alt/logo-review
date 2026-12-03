-- Daily free Luna quota for authenticated free users and anonymous browser sessions
CREATE TABLE IF NOT EXISTS free_luna_daily_usage (
    subject_key TEXT PRIMARY KEY,
    usage_date TEXT NOT NULL,
    analysis_count INTEGER NOT NULL DEFAULT 0,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_free_luna_daily_date
  ON free_luna_daily_usage(usage_date);

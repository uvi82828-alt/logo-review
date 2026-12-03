-- Anonymous homepage Quick Review quota: three analyses per IP per UTC calendar month.
CREATE TABLE IF NOT EXISTS anonymous_ip_monthly_usage (
    ip_hash TEXT NOT NULL,
    period_start TEXT NOT NULL,
    analysis_count INTEGER NOT NULL DEFAULT 0,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (ip_hash, period_start)
);

CREATE TABLE IF NOT EXISTS anonymous_ip_monthly_reservations (
    id TEXT PRIMARY KEY,
    ip_hash TEXT NOT NULL,
    period_start TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'reserved'
      CHECK (status IN ('reserved', 'completed', 'refunded')),
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    finalized_at DATETIME
);

CREATE INDEX IF NOT EXISTS idx_anonymous_ip_reservations_status
  ON anonymous_ip_monthly_reservations(ip_hash, period_start, status);

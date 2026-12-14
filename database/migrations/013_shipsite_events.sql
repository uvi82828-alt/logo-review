CREATE INDEX IF NOT EXISTS idx_shipsite_events_path_occurred
  ON shipsite_events(path, occurred_at);

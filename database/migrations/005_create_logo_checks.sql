-- Complete Logo Check MVP: source records + one normalized result row per check.
-- Store storage keys and structured metadata only; never persist browser data URLs here.

CREATE TABLE IF NOT EXISTS logo_checks (
  id TEXT PRIMARY KEY,
  user_id TEXT REFERENCES users(id) ON DELETE SET NULL,
  anonymous_id TEXT,
  original_file_key TEXT NOT NULL,
  brand_name TEXT,
  status TEXT NOT NULL DEFAULT 'processing'
    CHECK (status IN ('processing', 'completed', 'failed')),
  readiness_status TEXT
    CHECK (readiness_status IS NULL OR readiness_status IN ('ready', 'ready_with_warnings', 'not_ready')),
  summary_json TEXT,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  completed_at TEXT,
  CHECK (user_id IS NOT NULL OR anonymous_id IS NOT NULL),
  CHECK (
    (status = 'completed' AND readiness_status IS NOT NULL AND completed_at IS NOT NULL)
    OR (status IN ('processing', 'failed') AND readiness_status IS NULL AND completed_at IS NULL)
  )
);

CREATE INDEX IF NOT EXISTS idx_logo_checks_user_created
  ON logo_checks(user_id, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_logo_checks_anonymous_created
  ON logo_checks(anonymous_id, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_logo_checks_status_created
  ON logo_checks(status, created_at);

CREATE TABLE IF NOT EXISTS logo_check_tests (
  id TEXT PRIMARY KEY,
  logo_check_id TEXT NOT NULL REFERENCES logo_checks(id) ON DELETE CASCADE,
  test_type TEXT NOT NULL CHECK (test_type IN (
    'small_size',
    'background_readiness',
    'monochrome',
    'social_avatar',
    'website_header',
    'misread_risk',
    'safe_area_padding',
    'file_resolution'
  )),
  execution_state TEXT NOT NULL DEFAULT 'pending'
    CHECK (execution_state IN ('pending', 'completed', 'skipped')),
  status TEXT CHECK (status IS NULL OR status IN ('pass', 'warning', 'fail')),
  severity TEXT CHECK (severity IS NULL OR severity IN ('critical', 'high', 'medium', 'low')),
  affected_variants_json TEXT NOT NULL DEFAULT '[]',
  issue_summary TEXT,
  recommendation TEXT,
  evidence_json TEXT NOT NULL DEFAULT '[]',
  engine TEXT CHECK (engine IS NULL OR engine IN ('deterministic', 'vision', 'hybrid')),
  evaluated_at TEXT,
  UNIQUE (logo_check_id, test_type),
  CHECK (
    (execution_state = 'completed' AND status IS NOT NULL AND severity IS NOT NULL)
    OR (execution_state IN ('pending', 'skipped') AND status IS NULL AND severity IS NULL)
  )
);

CREATE INDEX IF NOT EXISTS idx_logo_check_tests_check
  ON logo_check_tests(logo_check_id, test_type);
CREATE INDEX IF NOT EXISTS idx_logo_check_tests_status
  ON logo_check_tests(test_type, status, severity);

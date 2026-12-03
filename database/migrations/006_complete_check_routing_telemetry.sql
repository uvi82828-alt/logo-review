-- Complete Logo Check routing telemetry. Internal-only metadata; never expose it in user-facing report payloads.
ALTER TABLE logo_check_tests ADD COLUMN model_used TEXT
  CHECK (model_used IS NULL OR model_used IN ('luna', 'terra', 'local'));
ALTER TABLE logo_check_tests ADD COLUMN initial_confidence REAL
  CHECK (initial_confidence IS NULL OR (initial_confidence >= 0 AND initial_confidence <= 1));
ALTER TABLE logo_check_tests ADD COLUMN escalated_to_terra INTEGER NOT NULL DEFAULT 0
  CHECK (escalated_to_terra IN (0, 1));

ALTER TABLE logo_checks ADD COLUMN luna_base_analyses INTEGER NOT NULL DEFAULT 0
  CHECK (luna_base_analyses >= 0 AND luna_base_analyses <= 5);
ALTER TABLE logo_checks ADD COLUMN terra_module_reviews INTEGER NOT NULL DEFAULT 0
  CHECK (terra_module_reviews >= 0 AND terra_module_reviews <= 2);
ALTER TABLE logo_checks ADD COLUMN terra_final_reports INTEGER NOT NULL DEFAULT 0
  CHECK (terra_final_reports >= 0 AND terra_final_reports <= 1);
ALTER TABLE logo_checks ADD COLUMN api_cost_usd REAL
  CHECK (api_cost_usd IS NULL OR api_cost_usd >= 0);

CREATE INDEX IF NOT EXISTS idx_logo_check_tests_escalation
  ON logo_check_tests(test_type, escalated_to_terra);

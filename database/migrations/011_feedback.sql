CREATE TABLE IF NOT EXISTS feedback (
  id TEXT PRIMARY KEY,
  feedback_type TEXT NOT NULL CHECK (feedback_type IN ('feature_request','bug_report','suggest_improvement','other_feedback','review_helpful','review_not_helpful','user_need')),
  feedback_source TEXT NOT NULL,
  message TEXT,
  selected_option TEXT,
  page_url TEXT NOT NULL,
  tool_name TEXT,
  analysis_id TEXT,
  user_id TEXT,
  anonymous_session_id TEXT,
  status TEXT NOT NULL DEFAULT 'new' CHECK (status IN ('new','reviewing','planned','resolved')),
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX IF NOT EXISTS idx_feedback_created_at ON feedback(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_feedback_type ON feedback(feedback_type);
CREATE INDEX IF NOT EXISTS idx_feedback_status ON feedback(status);
CREATE INDEX IF NOT EXISTS idx_feedback_session ON feedback(anonymous_session_id, created_at);
CREATE INDEX IF NOT EXISTS idx_feedback_analysis ON feedback(analysis_id);

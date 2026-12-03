/**
 * Queue management for logo analysis
 * Implements priority-based queuing with wait time estimation
 */

import { nanoid } from 'nanoid';

export interface QueuePosition {
  position: number;
  totalInQueue: number;
  estimatedWaitSeconds: number;
  priority: number;
}

export interface QueueEntry {
  id: string;
  userId?: string;
  sessionId?: string;
  tier: string;
  priority: number;
  userUsageCount: number;
  model: string;
  status: string;
  createdAt: Date;
  estimatedWaitSeconds: number;
}

/**
 * Calculate priority based on tier and usage count
 * Higher priority = processed first
 */
export function calculatePriority(tier: string, usageCount: number): number {
  const basePriority = {
    pro: 1000,
    plus: 500,
    free: 0,
  };

  const base = basePriority[tier as keyof typeof basePriority] || 0;
  
  // Free users get lower priority with more usage
  // Each use reduces priority by 10, minimum -100
  const usagePenalty = tier === 'free' ? Math.min(usageCount * 10, 100) : 0;
  
  return base - usagePenalty;
}

/**
 * Calculate estimated wait time based on queue position and tier
 */
export function calculateWaitTime(position: number, tier: string): number {
  // Base time per analysis: 30 seconds
  const baseTimePerAnalysis = 30;
  
  // Pro users: no wait (position should always be 1)
  if (tier === 'pro') {
    return position > 0 ? 5 : 0;
  }
  
  // Plus users: reduced wait
  if (tier === 'plus') {
    return position * baseTimePerAnalysis * 0.5;
  }
  
  // Free users: full wait + penalty based on position
  return position * baseTimePerAnalysis;
}

/**
 * Add analysis to queue
 */
export async function addToQueue(
  db: D1Database,
  params: {
    userId?: string;
    sessionId?: string;
    tier: string;
    model: string;
    userUsageCount: number;
  }
): Promise<{ queueId: string; position: QueuePosition }> {
  const queueId = nanoid();
  const priority = calculatePriority(params.tier, params.userUsageCount);
  
  // Create queue entry
  await db.prepare(`
    INSERT INTO analysis_queue (
      id, user_id, session_id, tier, priority, 
      user_usage_count, model, status, estimated_wait_seconds
    ) VALUES (?, ?, ?, ?, ?, ?, ?, 'waiting', 0)
  `)
  .bind(
    queueId,
    params.userId || null,
    params.sessionId || null,
    params.tier,
    priority,
    params.userUsageCount,
    params.model
  )
  .run();
  
  // Get queue position
  const position = await getQueuePosition(db, queueId);
  
  // Update estimated wait time
  await db.prepare(`
    UPDATE analysis_queue 
    SET estimated_wait_seconds = ?
    WHERE id = ?
  `)
  .bind(position.estimatedWaitSeconds, queueId)
  .run();
  
  return { queueId, position };
}

/**
 * Get queue position for a queue entry
 */
export async function getQueuePosition(
  db: D1Database,
  queueId: string
): Promise<QueuePosition> {
  // Get the queue entry
  const entry = await db.prepare(`
    SELECT id, tier, priority, created_at
    FROM analysis_queue
    WHERE id = ?
  `)
  .bind(queueId)
  .first() as any;
  
  if (!entry) {
    return { position: 0, totalInQueue: 0, estimatedWaitSeconds: 0, priority: 0 };
  }
  
  // Count how many entries are ahead in the queue
  const result = await db.prepare(`
    SELECT COUNT(*) as count
    FROM analysis_queue
    WHERE status = 'waiting'
    AND (
      priority > ?
      OR (priority = ? AND created_at < ?)
    )
  `)
  .bind(entry.priority, entry.priority, entry.created_at)
  .first() as any;
  
  const position = result?.count || 0;
  
  // Get total in queue
  const totalResult = await db.prepare(`
    SELECT COUNT(*) as count
    FROM analysis_queue
    WHERE status = 'waiting'
  `)
  .first() as any;
  
  const totalInQueue = totalResult?.count || 0;
  
  // Calculate wait time
  const estimatedWaitSeconds = calculateWaitTime(position, entry.tier);
  
  return {
    position,
    totalInQueue,
    estimatedWaitSeconds,
    priority: entry.priority,
  };
}

/**
 * Get next item from queue (for processing)
 */
export async function getNextFromQueue(
  db: D1Database
): Promise<QueueEntry | null> {
  const entry = await db.prepare(`
    SELECT id, user_id, session_id, tier, priority, 
           user_usage_count, model, status, created_at,
           estimated_wait_seconds
    FROM analysis_queue
    WHERE status = 'waiting'
    ORDER BY priority DESC, created_at ASC
    LIMIT 1
  `)
  .first() as any;
  
  if (!entry) return null;
  
  // Mark as processing
  await db.prepare(`
    UPDATE analysis_queue
    SET status = 'processing', started_at = CURRENT_TIMESTAMP
    WHERE id = ?
  `)
  .bind(entry.id)
  .run();
  
  return {
    id: entry.id,
    userId: entry.user_id,
    sessionId: entry.session_id,
    tier: entry.tier,
    priority: entry.priority,
    userUsageCount: entry.user_usage_count,
    model: entry.model,
    status: 'processing',
    createdAt: new Date(entry.created_at),
    estimatedWaitSeconds: entry.estimated_wait_seconds,
  };
}

/**
 * Mark queue entry as completed
 */
export async function completeQueueEntry(
  db: D1Database,
  queueId: string,
  analysisId: string
): Promise<void> {
  await db.prepare(`
    UPDATE analysis_queue
    SET status = 'completed', 
        analysis_id = ?,
        completed_at = CURRENT_TIMESTAMP,
        actual_wait_seconds = CAST((julianday('now') - julianday(created_at)) * 86400 AS INTEGER)
    WHERE id = ?
  `)
  .bind(analysisId, queueId)
  .run();
}

/**
 * Get or create user usage record
 */
export async function getUserUsageCount(
  db: D1Database,
  userId?: string,
  sessionId?: string
): Promise<number> {
  if (!userId && !sessionId) return 0;
  
  const field = userId ? 'user_id' : 'session_id';
  const value = userId || sessionId;
  
  const result = await db.prepare(`
    SELECT total_analyses
    FROM user_usage
    WHERE ${field} = ?
  `)
  .bind(value)
  .first() as any;
  
  return result?.total_analyses || 0;
}

/** Anonymous anti-abuse ceiling; authenticated users use the 40-Credit account balance. */
export const FREE_QUICK_REVIEW_MONTHLY_LIMIT = 10;
/** @deprecated Use FREE_QUICK_REVIEW_MONTHLY_LIMIT. */
export const FREE_LUNA_DAILY_LIMIT = FREE_QUICK_REVIEW_MONTHLY_LIMIT;

/**
 * Atomically reserve one free Luna analysis for the current UTC day.
 * Returns the number used after reservation, or null when the daily limit is reached.
 */
export async function reserveFreeLunaDailyUsage(
  db: D1Database,
  userId?: string,
  sessionId?: string,
): Promise<number | null> {
  if (!userId && !sessionId) return null;

  const subjectKey = userId ? `user:${userId}` : `session:${sessionId}`;
  // The legacy table/function names are retained for compatibility, but the
  // product entitlement is monthly. Store YYYY-MM as the period key.
  const month = new Date().toISOString().slice(0, 7);

  const existing = await db.prepare(
    'SELECT analysis_count, usage_date FROM free_luna_daily_usage WHERE subject_key = ?'
  ).bind(subjectKey).first() as {
    analysis_count: number;
    usage_date: string;
  } | null;

  if (!existing) {
    await db.prepare(`
      INSERT INTO free_luna_daily_usage (subject_key, usage_date, analysis_count)
      VALUES (?, ?, 1)
    `).bind(subjectKey, month).run();
    return 1;
  }

  const result = await db.prepare(`
    UPDATE free_luna_daily_usage
    SET analysis_count = CASE WHEN usage_date = ? THEN analysis_count + 1 ELSE 1 END,
        usage_date = ?,
        updated_at = CURRENT_TIMESTAMP
    WHERE subject_key = ?
      AND (usage_date != ? OR analysis_count < ?)
  `).bind(month, month, subjectKey, month, FREE_QUICK_REVIEW_MONTHLY_LIMIT).run();

  const changes = (result.meta as { changes?: number } | undefined)?.changes ?? 0;
  if (changes < 1) return null;

  const updated = await db.prepare(
    'SELECT analysis_count FROM free_luna_daily_usage WHERE subject_key = ?'
  ).bind(subjectKey).first() as { analysis_count: number } | null;
  return updated?.analysis_count ?? null;
}

/** Product-language alias for the monthly Quick Review allowance. */
export const reserveFreeQuickReviewMonthlyUsage = reserveFreeLunaDailyUsage;

/**
 * Increment user usage count
 */
export async function incrementUserUsage(
  db: D1Database,
  userId?: string,
  sessionId?: string,
  model: string = 'luna'
): Promise<void> {
  if (!userId && !sessionId) return;
  
  const field = userId ? 'user_id' : 'session_id';
  const value = userId || sessionId;
  
  // Try to update existing record
  const updateResult = await db.prepare(`
    UPDATE user_usage
    SET total_analyses = total_analyses + 1,
        ${model}_analyses = ${model}_analyses + 1,
        last_analysis_at = CURRENT_TIMESTAMP
    WHERE ${field} = ?
  `)
  .bind(value)
  .run();
  
  // If no rows updated, insert new record
  if (updateResult.meta.changes === 0) {
    await db.prepare(`
      INSERT INTO user_usage (
        id, user_id, session_id, total_analyses, 
        ${model}_analyses, first_analysis_at, last_analysis_at
      ) VALUES (?, ?, ?, 1, 1, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP)
    `)
    .bind(
      nanoid(),
      userId || null,
      sessionId || null
    )
    .run();
  }
}

/**
 * Clean up old completed queue entries (older than 1 day)
 */
export async function cleanupQueue(db: D1Database): Promise<void> {
  await db.prepare(`
    DELETE FROM analysis_queue
    WHERE status = 'completed'
    AND completed_at < datetime('now', '-1 day')
  `)
  .run();
}

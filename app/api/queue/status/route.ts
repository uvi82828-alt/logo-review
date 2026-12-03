/**
 * Queue status API endpoint
 * GET /api/queue/status?queueId=xxx
 */

import { NextRequest, NextResponse } from 'next/server';
import { getCloudflareContext } from '@opennextjs/cloudflare';
import { getQueuePosition } from '@/lib/db/queue';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const queueId = searchParams.get('queueId');
    
    if (!queueId) {
      return NextResponse.json(
        { success: false, error: 'Missing queueId' },
        { status: 400 }
      );
    }
    
    const { env } = getCloudflareContext();
    const db = env.DB;
    
    if (!db) {
      return NextResponse.json(
        { success: false, error: 'Database not available' },
        { status: 500 }
      );
    }
    
    // Get queue entry status
    const entry = await db.prepare(`
      SELECT id, status, analysis_id, created_at
      FROM analysis_queue
      WHERE id = ?
    `)
    .bind(queueId)
    .first<{
      id: string;
      status: string;
      analysis_id: string | null;
      created_at: string;
    }>();
    
    if (!entry) {
      return NextResponse.json(
        { success: false, error: 'Queue entry not found' },
        { status: 404 }
      );
    }
    
    // If completed, return analysis ID
    if (entry.status === 'completed') {
      return NextResponse.json({
        success: true,
        status: 'completed',
        analysisId: entry.analysis_id,
      });
    }
    
    // If processing, return processing status
    if (entry.status === 'processing') {
      return NextResponse.json({
        success: true,
        status: 'processing',
        message: 'Your analysis is being processed...',
      });
    }
    
    // Get queue position
    const position = await getQueuePosition(db, queueId);
    
    return NextResponse.json({
      success: true,
      status: 'waiting',
      position: position.position,
      totalInQueue: position.totalInQueue,
      estimatedWaitSeconds: position.estimatedWaitSeconds,
      priority: position.priority,
    });
    
  } catch (error) {
    console.error('Queue status error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to get queue status' },
      { status: 500 }
    );
  }
}

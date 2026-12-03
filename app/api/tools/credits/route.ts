import { NextResponse } from 'next/server';
import { getCloudflareContext } from '@opennextjs/cloudflare';
import { createRuntimeAuth } from '@/lib/auth-runtime';
import { authorizeToolUse } from '@/lib/db/credits';
import { TOOL_USE_COST } from '@/lib/entitlements';

const TOOLS = new Set(['favicon-generator', 'logo-trim']);

export async function POST(request: Request) {
  try {
    const { auth } = createRuntimeAuth();
    const session = await auth();
    const userId = session?.user?.id;
    if (!userId) return NextResponse.json({ success: false, error: 'Sign in to use this tool.' }, { status: 401 });

    const body = await request.json().catch(() => ({})) as { tool?: unknown };
    const tool = typeof body.tool === 'string' ? body.tool : '';
    if (!TOOLS.has(tool)) return NextResponse.json({ success: false, error: 'Invalid tool.' }, { status: 400 });

    const { env } = getCloudflareContext();
    const result = await authorizeToolUse(env.DB, userId);
    if (!result.allowed) {
      return NextResponse.json({
        success: false,
        error: `You need ${TOOL_USE_COST} credits to use this tool.`,
        code: result.reason,
        cost: TOOL_USE_COST,
      }, { status: 402 });
    }

    return NextResponse.json({
      success: true,
      tool,
      member: result.member,
      cost: result.cost,
      remainingCredits: result.remainingCredits,
    });
  } catch (error) {
    console.error('Tool credit authorization error:', error instanceof Error ? error.message : 'UnknownError');
    return NextResponse.json({ success: false, error: 'Unable to authorize this tool use. Please try again.' }, { status: 503 });
  }
}

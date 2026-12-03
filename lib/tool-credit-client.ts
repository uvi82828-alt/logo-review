export type ToolCreditResult =
  | { allowed: true; member: boolean; cost: number; remainingCredits: number }
  | { allowed: false; status: number; code?: string; error: string };

export async function authorizeToolUse(tool: 'favicon-generator' | 'logo-trim'): Promise<ToolCreditResult> {
  const response = await fetch('/api/tools/credits', {
    method: 'POST',
    credentials: 'same-origin',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    cache: 'no-store',
    body: JSON.stringify({ tool }),
  });
  const payload = await response.json().catch(() => ({})) as {
    success?: boolean;
    member?: boolean;
    cost?: number;
    remainingCredits?: number;
    code?: string;
    error?: string;
  };
  if (!response.ok || !payload.success) {
    return { allowed: false, status: response.status, code: payload.code, error: payload.error ?? 'Unable to authorize this tool use.' };
  }
  return { allowed: true, member: Boolean(payload.member), cost: Number(payload.cost ?? 0), remainingCredits: Number(payload.remainingCredits ?? 0) };
}

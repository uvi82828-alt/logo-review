import test from 'node:test';
import assert from 'node:assert/strict';
import {
  COMPLETE_CHECK_ROUTING,
  readinessLabel,
  runCompleteLogoCheck,
  withNetworkRetry,
  type CompleteCheckFinding,
  type VisualModule,
} from './complete-check-routing';

const visualModules: VisualModule[] = ['smallSize', 'background', 'grayscale', 'socialAvatar', 'websiteHeader'];
const finding = (confidence: number, status: CompleteCheckFinding['status'] = 'pass'): CompleteCheckFinding => ({
  status,
  confidence,
  summary: status === 'pass' ? 'No issue detected.' : 'Needs review.',
  recommendation: status === 'pass' ? null : 'Prepare a compact variant.',
});

test('routes high-confidence visual findings to Luna and low-confidence findings to Terra', async () => {
  const lunaCalls: VisualModule[] = [];
  const terraCalls: VisualModule[] = [];
  const run = await runCompleteLogoCheck({
    analyzeWithLuna: async (module) => { lunaCalls.push(module); return finding(module === 'background' ? 0.84 : 0.91); },
    reviewWithTerra: async ({ module, lunaResult }) => { terraCalls.push(module); return { ...lunaResult, confidence: 0.97 }; },
    localFileReadiness: () => finding(1),
    generateFinalReport: async ({ readiness }) => ({ readiness, beforeYouLaunch: [], whatYouStillNeed: [], finalSummary: 'Done.' }),
  });

  assert.deepEqual(lunaCalls, visualModules);
  assert.deepEqual(terraCalls, ['background']);
  assert.equal(run.modules.background.routing.initialConfidence, 0.84);
  assert.equal(run.modules.background.routing.modelUsed, 'terra');
  assert.equal(run.modules.smallSize.routing.modelUsed, 'luna');
  assert.equal(run.modules.fileReadiness.routing.modelUsed, 'local');
  assert.deepEqual(run.usage, { lunaBaseAnalyses: 5, terraModuleReviews: 1, terraFinalReports: 1 });
});

test('does not spend Terra on confidence exactly at the threshold', async () => {
  let terraCalls = 0;
  const run = await runCompleteLogoCheck({
    analyzeWithLuna: async () => finding(COMPLETE_CHECK_ROUTING.confidenceThreshold),
    reviewWithTerra: async ({ lunaResult }) => { terraCalls += 1; return lunaResult; },
    localFileReadiness: () => finding(1),
    generateFinalReport: async ({ readiness }) => ({ readiness, beforeYouLaunch: [], whatYouStillNeed: [], finalSummary: 'Done.' }),
  });
  assert.equal(terraCalls, 0);
  assert.equal(run.readiness, 'ready');
});

test('enforces at most two Terra module reviews and one final report', async () => {
  let terraCalls = 0;
  await assert.rejects(() => runCompleteLogoCheck({
    analyzeWithLuna: async () => finding(0.1),
    reviewWithTerra: async ({ lunaResult }) => { terraCalls += 1; return lunaResult; },
    localFileReadiness: () => finding(1),
    generateFinalReport: async ({ readiness }) => ({ readiness, beforeYouLaunch: [], whatYouStillNeed: [], finalSummary: 'Done.' }),
  }), /maximum of two Terra module reviews/);
  assert.equal(terraCalls, 2);
});

test('reserves Credits before Complete Check and finalizes after the report', async () => {
  const events: string[] = [];
  await runCompleteLogoCheck({
    reserveCredits: async () => { events.push('reserve'); },
    finalizeCredits: async (status) => { events.push(status); },
    analyzeWithLuna: async () => finding(0.91),
    reviewWithTerra: async ({ lunaResult }) => lunaResult,
    localFileReadiness: () => finding(1),
    generateFinalReport: async ({ readiness }) => ({ readiness, beforeYouLaunch: [], whatYouStillNeed: [], finalSummary: 'Done.' }),
  });
  assert.deepEqual(events, ['reserve', 'completed']);
});

test('refunds reserved Credits when Complete Check fails', async () => {
  const events: string[] = [];
  await assert.rejects(() => runCompleteLogoCheck({
    reserveCredits: async () => { events.push('reserve'); },
    finalizeCredits: async (status) => { events.push(status); },
    analyzeWithLuna: async () => { throw new Error('model failed'); },
    reviewWithTerra: async ({ lunaResult }) => lunaResult,
    localFileReadiness: () => finding(1),
    generateFinalReport: async ({ readiness }) => ({ readiness, beforeYouLaunch: [], whatYouStillNeed: [], finalSummary: 'Done.' }),
  }), /model failed/);
  assert.deepEqual(events, ['reserve', 'refunded']);
});
test('network retry is independent from confidence escalation', async () => {
  let attempts = 0;
  const result = await withNetworkRetry(async () => {
    attempts += 1;
    if (attempts < 2) throw new Error('temporary');
    return 'ok';
  });
  assert.equal(result, 'ok');
  assert.equal(attempts, 2);
  assert.equal(readinessLabel('ready_with_warnings'), 'Ready with Warnings');
});

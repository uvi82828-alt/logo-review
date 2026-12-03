import type { LogoCheckStatus, LogoReadiness } from './types';

/** Internal routing policy for Complete Logo Check. Keep model names out of UI contracts. */
export const COMPLETE_CHECK_ROUTING = {
  confidenceThreshold: 0.85,
  maxBaseVisualAnalyses: 5,
  maxTerraModuleReviews: 2,
  maxTerraFinalReports: 1,
} as const;

export const COMPLETE_CHECK_MODULES = [
  'smallSize',
  'background',
  'grayscale',
  'socialAvatar',
  'websiteHeader',
  'fileReadiness',
] as const;

export type CompleteCheckModule = (typeof COMPLETE_CHECK_MODULES)[number];
export type VisualModule = Exclude<CompleteCheckModule, 'fileReadiness'>;
export type RoutingModel = 'luna' | 'terra' | 'local';

export interface CompleteCheckFinding {
  status: LogoCheckStatus;
  confidence: number;
  summary: string;
  recommendation?: string | null;
  critical?: boolean;
  [key: string]: unknown;
}

export interface ModuleRoutingMetadata {
  modelUsed: RoutingModel;
  initialConfidence: number;
  escalatedToTerra: boolean;
  finalStatus: LogoCheckStatus;
}

export interface RoutedModuleResult<T extends CompleteCheckFinding = CompleteCheckFinding> {
  module: CompleteCheckModule;
  result: T;
  routing: ModuleRoutingMetadata;
}

export interface TerraModuleReviewInput<T extends CompleteCheckFinding = CompleteCheckFinding> {
  module: VisualModule;
  originalLogo?: string;
  preparedLogo?: string;
  testPreview?: string;
  lunaResult: T;
}

export interface FinalReadinessReport {
  readiness: Exclude<LogoReadiness, 'ready_with_warnings'> | 'ready_with_warnings';
  beforeYouLaunch: string[];
  whatYouStillNeed: string[];
  finalSummary: string;
}

function validateFinalReport(report: FinalReadinessReport, readiness: LogoReadiness): FinalReadinessReport {
  if (report.readiness !== readiness || !Array.isArray(report.beforeYouLaunch) || !Array.isArray(report.whatYouStillNeed) || typeof report.finalSummary !== 'string') {
    throw new CompleteCheckInputError('The final report must preserve the program-computed readiness and structured report fields.');
  }
  if ([...report.beforeYouLaunch, ...report.whatYouStillNeed].some((item) => typeof item !== 'string')) {
    throw new CompleteCheckInputError('Final report findings must be strings.');
  }
  return report;
}

export interface TerraFinalReportInput {
  results: Record<CompleteCheckModule, CompleteCheckFinding & { routing: ModuleRoutingMetadata }>;
  readiness: LogoReadiness;
}

export interface CompleteCheckRun<T extends CompleteCheckFinding = CompleteCheckFinding> {
  modules: Record<CompleteCheckModule, RoutedModuleResult<T>>;
  readiness: LogoReadiness;
  report: FinalReadinessReport;
  usage: {
    lunaBaseAnalyses: number;
    terraModuleReviews: number;
    terraFinalReports: number;
  };
}

export class CompleteCheckBudgetError extends Error {
  constructor(message = 'Complete Logo Check model budget exhausted.') {
    super(message);
    this.name = 'CompleteCheckBudgetError';
  }
}

export class CompleteCheckInputError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'CompleteCheckInputError';
  }
}

function assertConfidence(value: number): void {
  if (!Number.isFinite(value) || value < 0 || value > 1) {
    throw new CompleteCheckInputError('Visual results must include confidence between 0 and 1.');
  }
}

function assertFinding<T extends CompleteCheckFinding>(value: T): T {
  if (!value || !['pass', 'warning', 'fail'].includes(value.status) || typeof value.summary !== 'string') {
    throw new CompleteCheckInputError('Visual results must include status and summary.');
  }
  assertConfidence(value.confidence);
  return value;
}

/** Network retries are deliberately separate from confidence escalation. */
export async function withNetworkRetry<T>(
  operation: () => Promise<T>,
  options: { maxAttempts?: number; shouldRetry?: (error: unknown) => boolean } = {},
): Promise<T> {
  const maxAttempts = Math.max(1, options.maxAttempts ?? 2);
  const shouldRetry = options.shouldRetry ?? (() => true);
  let lastError: unknown;
  for (let attempt = 1; attempt <= maxAttempts; attempt += 1) {
    try {
      return await operation();
    } catch (error) {
      lastError = error;
      if (attempt === maxAttempts || !shouldRetry(error)) throw error;
    }
  }
  throw lastError instanceof Error ? lastError : new Error('Network request failed.');
}

function computeReadiness<T extends CompleteCheckFinding>(modules: Record<CompleteCheckModule, RoutedModuleResult<T>>): LogoReadiness {
  const results = Object.values(modules).map(({ result }) => result);
  if (results.some((result) => result.status === 'fail' && result.critical === true)) return 'not_ready';
  if (results.some((result) => result.status !== 'pass')) return 'ready_with_warnings';
  return 'ready';
}

/**
 * Runs the Complete Logo Check routing policy. Adapters own image prompts and parsing;
 * this function owns call limits, confidence escalation, metadata and readiness rules.
 */
async function runCompleteLogoCheckInternal<T extends CompleteCheckFinding>(input: {
  analyzeWithLuna: (module: VisualModule) => Promise<T>;
  reviewWithTerra: (input: TerraModuleReviewInput<T>) => Promise<T>;
  generateFinalReport: (input: TerraFinalReportInput) => Promise<FinalReadinessReport>;
  localFileReadiness: () => Promise<T> | T;
  assets?: { originalLogo?: string; preparedLogo?: string; previews?: Partial<Record<VisualModule, string>> };
}): Promise<CompleteCheckRun<T>> {
  let lunaBaseAnalyses = 0;
  let terraModuleReviews = 0;
  let terraFinalReports = 0;
  const modules = {} as Record<CompleteCheckModule, RoutedModuleResult<T>>;

  for (const checkModule of COMPLETE_CHECK_MODULES) {
    if (checkModule === 'fileReadiness') {
      const result = assertFinding(await input.localFileReadiness());
      modules[checkModule] = {
        module: checkModule,
        result,
        routing: { modelUsed: 'local', initialConfidence: result.confidence, escalatedToTerra: false, finalStatus: result.status },
      };
      continue;
    }

    if (lunaBaseAnalyses >= COMPLETE_CHECK_ROUTING.maxBaseVisualAnalyses) throw new CompleteCheckBudgetError('The five base visual analyses are already used.');
    lunaBaseAnalyses += 1;
    const lunaResult = assertFinding(await input.analyzeWithLuna(checkModule));
    let finalResult = lunaResult;
    let modelUsed: RoutingModel = 'luna';
    let escalatedToTerra = false;

    if (lunaResult.confidence < COMPLETE_CHECK_ROUTING.confidenceThreshold) {
      if (terraModuleReviews >= COMPLETE_CHECK_ROUTING.maxTerraModuleReviews) {
        throw new CompleteCheckBudgetError('The maximum of two Terra module reviews has been reached.');
      }
      terraModuleReviews += 1;
      escalatedToTerra = true;
      modelUsed = 'terra';
      finalResult = assertFinding(await input.reviewWithTerra({
        module: checkModule,
        originalLogo: input.assets?.originalLogo,
        preparedLogo: input.assets?.preparedLogo,
        testPreview: input.assets?.previews?.[checkModule],
        lunaResult,
      }));
    }

    modules[checkModule] = {
      module: checkModule,
      result: finalResult,
      routing: {
        modelUsed,
        initialConfidence: lunaResult.confidence,
        escalatedToTerra,
        finalStatus: finalResult.status,
      },
    };
  }

  const readiness = computeReadiness(modules);
  if (terraFinalReports >= COMPLETE_CHECK_ROUTING.maxTerraFinalReports) throw new CompleteCheckBudgetError('The final Terra report has already been generated.');
  terraFinalReports += 1;
  const report = validateFinalReport(await input.generateFinalReport({
    readiness,
    results: Object.fromEntries(Object.entries(modules).map(([module, value]) => [module, { ...value.result, routing: value.routing }])) as unknown as TerraFinalReportInput['results'],
  }), readiness);

  return { modules, readiness, report, usage: { lunaBaseAnalyses, terraModuleReviews, terraFinalReports } };
}

export async function runCompleteLogoCheck<T extends CompleteCheckFinding>(input: {
  analyzeWithLuna: (module: VisualModule) => Promise<T>;
  reviewWithTerra: (input: TerraModuleReviewInput<T>) => Promise<T>;
  generateFinalReport: (input: TerraFinalReportInput) => Promise<FinalReadinessReport>;
  localFileReadiness: () => Promise<T> | T;
  assets?: { originalLogo?: string; preparedLogo?: string; previews?: Partial<Record<VisualModule, string>> };
  /** Called exactly once before work starts; production adapters reserve 40 Credits here. */
  reserveCredits?: () => Promise<void>;
  /** Finalize as completed only after the final report is generated; refund on any failure. */
  finalizeCredits?: (status: 'completed' | 'refunded') => Promise<void>;
}): Promise<CompleteCheckRun<T>> {
  let reserved = false;
  try {
    if (input.reserveCredits) {
      await input.reserveCredits();
      reserved = true;
    }
    const result = await runCompleteLogoCheckInternal(input);
    if (reserved && input.finalizeCredits) await input.finalizeCredits('completed');
    return result;
  } catch (error) {
    if (reserved && input.finalizeCredits) {
      try { await input.finalizeCredits('refunded'); }
      catch (refundError) { console.error('Complete Check Credit refund failed', refundError); }
    }
    throw error;
  }
}

export function readinessLabel(readiness: LogoReadiness): 'Ready' | 'Ready with Warnings' | 'Not Ready' {
  return readiness === 'ready' ? 'Ready' : readiness === 'ready_with_warnings' ? 'Ready with Warnings' : 'Not Ready';
}

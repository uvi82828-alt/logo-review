/** Canonical product entitlements shared by UI, API, billing and reports. */
export type PlanId = 'free' | 'single_check' | 'plus' | 'pro';
export type UserTier = 'free' | 'plus' | 'pro';
export type PaidTier = 'plus' | 'pro';
export type SubscriptionStatus = 'none' | 'active' | 'past_due' | 'cancelled' | 'expired';
export type BillingType = 'none' | 'one_time' | 'subscription';

export const QUICK_REVIEW_COST = 4;
export const TOOL_USE_COST = 4;
export const COMPLETE_CHECK_COST = 40;
export const ASSET_EXPORT_COST = 5;

export interface PlanConfig {
  price: number;
  billingType: BillingType;
  monthlyCredits: number | null;
  creditsGranted?: number;
  pdfExportEnabled: boolean;
  finalReportEnabled: boolean;
  clientReadyReportEnabled: boolean;
  historyRetentionDays: number | null;
  priorityQueue: boolean;
}

export const PLAN_CONFIG: Record<PlanId, PlanConfig> = {
  free: {
    price: 0,
    billingType: 'none',
    monthlyCredits: 40,
    pdfExportEnabled: false,
    finalReportEnabled: false,
    clientReadyReportEnabled: false,
    historyRetentionDays: 0,
    priorityQueue: false,
  },
  single_check: {
    price: 2.99,
    billingType: 'one_time',
    monthlyCredits: null,
    creditsGranted: 60,
    pdfExportEnabled: true,
    finalReportEnabled: true,
    clientReadyReportEnabled: false,
    historyRetentionDays: 90,
    priorityQueue: false,
  },
  plus: {
    price: 6.99,
    billingType: 'subscription',
    monthlyCredits: 800,
    pdfExportEnabled: true,
    finalReportEnabled: true,
    clientReadyReportEnabled: false,
    historyRetentionDays: 90,
    priorityQueue: false,
  },
  pro: {
    price: 14.99,
    billingType: 'subscription',
    monthlyCredits: 2000,
    pdfExportEnabled: true,
    finalReportEnabled: true,
    clientReadyReportEnabled: true,
    historyRetentionDays: null,
    priorityQueue: true,
  },
};

/** Legacy model-access view. Credits, not this view, enforce product usage. */
export const PLAN_ENTITLEMENTS = {
  free: { lunaDailyLimit: null, terraMonthlyLimit: null, terraAccess: false },
  plus: { lunaDailyLimit: null, terraMonthlyLimit: null, terraAccess: true },
  pro: { lunaDailyLimit: null, terraMonthlyLimit: null, terraAccess: true },
} as const;

export function terraCreditsForTier(tier: UserTier): number {
  void tier;
  return 0;
}

export function getPlanConfig(planId: PlanId): PlanConfig {
  return PLAN_CONFIG[planId];
}

export function isSubscriptionPlan(planId: PlanId): planId is PaidTier {
  return PLAN_CONFIG[planId].billingType === 'subscription';
}

export function planIdForUser(tier: UserTier, singleCheckCredits = 0): PlanId {
  if (tier === 'free' && singleCheckCredits > 0) return 'single_check';
  return tier;
}

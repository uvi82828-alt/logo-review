// Unified analytics event tracking for Google Analytics 4, Microsoft Clarity, and Plausible.

export const EventCategory = {
  ENGAGEMENT: 'engagement',
  CONVERSION: 'conversion',
  ERROR: 'error',
  NAVIGATION: 'navigation',
} as const;

export const EventAction = {
  LOGO_UPLOAD: 'logo_upload',
  LOGO_ANALYZE_START: 'logo_analyze_start',
  LOGO_ANALYZE_SUCCESS: 'logo_analyze_success',
  LOGO_ANALYZE_ERROR: 'logo_analyze_error',
  SHARE_CLICK: 'share_click',
  SHARE_COPY: 'share_copy',
  SHARE_LINK_GENERATED: 'share_link_generated',
  CTA_CLICK: 'cta_click',
  FAQ_EXPAND: 'faq_expand',
  VIEW_REPORT: 'view_report',
  REGISTER_START: 'register_start',
  REGISTER_SUCCESS: 'register_success',
  LOGIN_START: 'login_start',
  LOGIN_SUCCESS: 'login_success',
  SUBSCRIPTION_CLICK: 'subscription_click',
} as const;

type AnalyticsValue = string | number | boolean;
type AnalyticsParams = Record<string, AnalyticsValue | undefined>;
type SanitizedAnalyticsParams = Record<string, AnalyticsValue>;
type AnalyticsWindow = Window & {
  gtag?: (...args: unknown[]) => void;
  plausible?: (eventName: string, options?: { props?: SanitizedAnalyticsParams }) => void;
  clarity?: (...args: string[]) => void;
};

function sanitizeParams(params?: AnalyticsParams): SanitizedAnalyticsParams | undefined {
  if (!params) return undefined;
  return Object.fromEntries(
    Object.entries(params).filter(([, value]) => value !== undefined)
  ) as SanitizedAnalyticsParams;
}

export function trackSiteEvent(name: string, props?: Record<string, string | number | boolean>) {
  if (typeof window === 'undefined') return;
  const payload = { name, path: window.location.pathname, props: props ?? {}, sid: '' };
  const eventsWindow = window as Window & { __shipsiteEvents?: Array<{ name: string; path: string; at: string }> };
  eventsWindow.__shipsiteEvents = eventsWindow.__shipsiteEvents ?? [];
  eventsWindow.__shipsiteEvents.push({ name, path: payload.path, at: new Date().toISOString() });
  const analyticsWindow = window as AnalyticsWindow;
  analyticsWindow.gtag?.('event', name, payload.props);
  analyticsWindow.plausible?.(name, { props: payload.props });
  analyticsWindow.clarity?.('event', name);
  analyticsWindow.clarity?.('set', 'funnel_step', name);
  const body = JSON.stringify(payload);
  if (navigator.sendBeacon) navigator.sendBeacon('/api/_site/events', new Blob([body], { type: 'application/json' }));
  else void fetch('/api/_site/events', { method: 'POST', headers: { 'content-type': 'application/json' }, body, keepalive: true });
}

export function trackEvent(
  action: string,
  category: string,
  label?: string,
  value?: number,
  customParams?: AnalyticsParams
) {
  const params = sanitizeParams({
    event_category: category,
    event_label: label,
    value,
    ...customParams,
  });

  if (typeof window !== 'undefined') {
    const analyticsWindow = window as AnalyticsWindow;

    if (analyticsWindow.gtag) {
      analyticsWindow.gtag('event', action, params);
    }

    if (analyticsWindow.plausible) {
      analyticsWindow.plausible(action, params ? { props: params } : undefined);
    }

    if (analyticsWindow.clarity) {
      analyticsWindow.clarity('event', action);
      if (params) {
        Object.entries(params).forEach(([key, paramValue]) => {
          analyticsWindow.clarity?.('set', key, String(paramValue));
        });
      }
    }
  }

  if (process.env.NODE_ENV === 'development') {
    console.log('[Analytics]', action, params);
  }
}

export const analytics = {
  trackLogoUpload: (fileFormat: string, fileSize: number) => {
    trackEvent(
      EventAction.LOGO_UPLOAD,
      EventCategory.ENGAGEMENT,
      fileFormat,
      fileSize,
      { file_format: fileFormat, file_size_kb: Math.round(fileSize / 1024) }
    );
  },

  trackAnalyzeStart: () => {
    trackEvent(EventAction.LOGO_ANALYZE_START, EventCategory.CONVERSION);
  },

  trackAnalyzeSuccess: (analysisId: string, overallScore: number) => {
    trackEvent(
      EventAction.LOGO_ANALYZE_SUCCESS,
      EventCategory.CONVERSION,
      analysisId,
      overallScore,
      { analysis_id: analysisId, overall_score: overallScore }
    );
  },

  trackAnalyzeError: (errorMessage: string) => {
    trackEvent(EventAction.LOGO_ANALYZE_ERROR, EventCategory.ERROR, errorMessage);
  },

  trackShareClick: () => {
    trackEvent(EventAction.SHARE_CLICK, EventCategory.ENGAGEMENT);
  },

  trackShareCopy: (analysisId: string) => {
    trackEvent(
      EventAction.SHARE_COPY,
      EventCategory.ENGAGEMENT,
      analysisId,
      undefined,
      { analysis_id: analysisId }
    );
  },

  trackShareLinkGenerated: (analysisId: string) => {
    trackEvent(EventAction.SHARE_LINK_GENERATED, EventCategory.CONVERSION, analysisId);
  },

  trackCtaClick: (ctaLabel: string, location: string) => {
    trackEvent(
      EventAction.CTA_CLICK,
      EventCategory.ENGAGEMENT,
      ctaLabel,
      undefined,
      { cta_location: location }
    );
  },

  trackFaqExpand: (question: string) => {
    trackEvent(EventAction.FAQ_EXPAND, EventCategory.ENGAGEMENT, question);
  },

  trackViewReport: (analysisId: string, score: number) => {
    trackEvent(
      EventAction.VIEW_REPORT,
      EventCategory.ENGAGEMENT,
      analysisId,
      score,
      { overall_score: score }
    );
  },

  trackRegisterStart: () => {
    trackEvent(EventAction.REGISTER_START, EventCategory.CONVERSION);
  },

  trackRegisterSuccess: (userId: string) => {
    trackEvent(EventAction.REGISTER_SUCCESS, EventCategory.CONVERSION, userId);
  },

  trackLoginStart: () => {
    trackEvent(EventAction.LOGIN_START, EventCategory.CONVERSION);
  },

  trackLoginSuccess: (userId: string) => {
    trackEvent(EventAction.LOGIN_SUCCESS, EventCategory.CONVERSION, userId);
  },

  trackSubscriptionClick: (tier: 'plus' | 'pro', authRequired: boolean) => {
    trackEvent(
      EventAction.SUBSCRIPTION_CLICK,
      EventCategory.CONVERSION,
      tier,
      undefined,
      { tier, auth_required: authRequired, destination: authRequired ? 'login' : 'checkout' }
    );
  },
};

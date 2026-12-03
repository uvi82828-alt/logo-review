import { z } from 'zod';

export const WEBSITE_HEADER_SPECS = {
  desktop: { label: 'Desktop Header', width: 1440, height: 80, maxLogoWidth: 240, maxLogoHeight: 48 },
  mobile: { label: 'Mobile Header', width: 390, height: 64, maxLogoWidth: 160, maxLogoHeight: 36 },
} as const;

export const WebsiteHeaderAiResultSchema = z.object({
  desktop_status: z.enum(['pass', 'warning', 'fail']),
  mobile_status: z.enum(['pass', 'warning', 'fail']),
  height_fit_status: z.enum(['pass', 'warning', 'fail']),
  horizontal_space_status: z.enum(['pass', 'warning', 'fail']),
  primary_wordmark_status: z.enum(['pass', 'warning', 'fail']),
  tagline_status: z.enum(['pass', 'warning']),
  variant_need_status: z.enum(['pass', 'warning', 'fail']),
  issue: z.string().min(1).max(500),
  impact: z.string().min(1).max(500),
  recommendation: z.string().min(1).max(500),
  confidence: z.number().min(0).max(1),
});
export type WebsiteHeaderAiResult = z.infer<typeof WebsiteHeaderAiResultSchema>;
export type WebsiteHeaderStatus = 'pass' | 'warning' | 'fail';

export interface HeaderFitMetrics {
  width: number;
  height: number;
  widthRatio: number;
  heightRatio: number;
  sourceAspectRatio: number;
  isVerticallyConstrained: boolean;
  isHorizontallyConstrained: boolean;
}

export interface WebsiteHeaderGeometry {
  desktop: HeaderFitMetrics;
  mobile: HeaderFitMetrics;
}

export interface WebsiteHeaderResult extends WebsiteHeaderAiResult {
  geometry: WebsiteHeaderGeometry;
  overall_status: WebsiteHeaderStatus;
}

export function getWebsiteHeaderOverallStatus(result: WebsiteHeaderAiResult): WebsiteHeaderStatus {
  const failStatuses = [result.desktop_status, result.mobile_status, result.height_fit_status, result.horizontal_space_status, result.primary_wordmark_status, result.variant_need_status];
  const warningStatuses = [...failStatuses, result.tagline_status];
  if (failStatuses.includes('fail')) return 'fail';
  if (warningStatuses.includes('warning')) return 'warning';
  return 'pass';
}

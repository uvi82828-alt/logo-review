import { buildTestResult } from './readiness';
import { hasTransparentCanvasBackground } from './pixels';
import type { LogoCheckTestResult, LogoCheckSeverity } from './types';

export const BACKGROUND_SURFACES = [
  { variantId: 'background_white', label: 'White', hex: '#FFFFFF', surfaceClass: 'bg-white' },
  { variantId: 'background_light_neutral', label: 'Light neutral', hex: '#F4F4F5', surfaceClass: 'bg-[#F4F4F5]' },
  { variantId: 'background_mid_gray', label: 'Mid-gray', hex: '#71717A', surfaceClass: 'bg-[#71717A]' },
  { variantId: 'background_dark', label: 'Dark', hex: '#18181B', surfaceClass: 'bg-[#18181B]' },
] as const;

export type BackgroundVariantId = (typeof BACKGROUND_SURFACES)[number]['variantId'];
export type BackgroundReadinessStatus = 'pass' | 'warning' | 'fail';

export const FIXED_BACKGROUND_LABEL = 'Fixed background detected';
export const FIXED_BACKGROUND_MESSAGE = 'A fixed image background was detected. We couldn’t reliably separate the logo from its background automatically.';

// Internal heuristics only. These values are deliberately not returned or
// displayed; logo artwork is not scored against body-text WCAG requirements.
const LOW_LUMINANCE_DIFFERENCE = 0.2;
const NEAR_INVISIBLE_LUMINANCE_DIFFERENCE = 0.05;
const WARNING_LOW_VISIBILITY_SHARE = 0.2;
const FAIL_NEAR_INVISIBLE_SHARE = 0.45;
const MIN_VISIBLE_ALPHA = 32;

function linearizeSrgb(channel: number): number {
  const normalized = channel / 255;
  return normalized <= 0.04045
    ? normalized / 12.92
    : ((normalized + 0.055) / 1.055) ** 2.4;
}

function relativeLuminance(red: number, green: number, blue: number): number {
  return 0.2126 * linearizeSrgb(red)
    + 0.7152 * linearizeSrgb(green)
    + 0.0722 * linearizeSrgb(blue);
}

function hexLuminance(hex: string): number {
  const channels = hex.match(/[0-9a-f]{2}/gi);
  if (!channels || channels.length !== 3) throw new Error(`Invalid background color: ${hex}`);
  return relativeLuminance(...channels.map((channel) => Number.parseInt(channel, 16)) as [number, number, number]);
}

function statusForVisibilityShares(
  lowVisibilityShare: number,
  nearInvisibleShare: number,
): { status: BackgroundReadinessStatus; severity: LogoCheckSeverity } {
  if (nearInvisibleShare >= FAIL_NEAR_INVISIBLE_SHARE) return { status: 'fail', severity: 'high' };
  if (lowVisibilityShare >= WARNING_LOW_VISIBILITY_SHARE) return { status: 'warning', severity: 'medium' };
  return { status: 'pass', severity: 'low' };
}

function surfaceVisibilityStatuses(rgba: Uint8ClampedArray): Array<{ status: BackgroundReadinessStatus; severity: LogoCheckSeverity }> {
  const backgroundLuminances = BACKGROUND_SURFACES.map((surface) => hexLuminance(surface.hex));
  const visibleWeights = backgroundLuminances.map(() => 0);
  const lowVisibilityWeights = backgroundLuminances.map(() => 0);
  const nearInvisibleWeights = backgroundLuminances.map(() => 0);

  // Decode each source pixel once, then compare it against all four backgrounds.
  for (let offset = 0; offset < rgba.length; offset += 4) {
    const alphaByte = rgba[offset + 3];
    if (alphaByte < MIN_VISIBLE_ALPHA) continue;
    const alpha = alphaByte / 255;
    const logoLuminance = relativeLuminance(rgba[offset], rgba[offset + 1], rgba[offset + 2]);

    for (let index = 0; index < backgroundLuminances.length; index += 1) {
      visibleWeights[index] += alpha;
      const renderedLuminanceDifference = Math.abs(logoLuminance - backgroundLuminances[index]) * alpha;
      if (renderedLuminanceDifference < LOW_LUMINANCE_DIFFERENCE) lowVisibilityWeights[index] += alpha;
      if (renderedLuminanceDifference < NEAR_INVISIBLE_LUMINANCE_DIFFERENCE) nearInvisibleWeights[index] += alpha;
    }
  }

  return visibleWeights.map((visibleWeight, index) => {
    const lowVisibilityShare = visibleWeight > 0 ? lowVisibilityWeights[index] / visibleWeight : 1;
    const nearInvisibleShare = visibleWeight > 0 ? nearInvisibleWeights[index] / visibleWeight : 1;
    return statusForVisibilityShares(lowVisibilityShare, nearInvisibleShare);
  });
}

function skippedForFixedBackground(): LogoCheckTestResult {
  return {
    test_type: 'background_readiness',
    execution_state: 'skipped',
    status: null,
    severity: null,
    affected_variants: [],
    issue_summary: `${FIXED_BACKGROUND_LABEL}.`,
    recommendation: FIXED_BACKGROUND_MESSAGE,
    evidence: [],
    engine: 'deterministic',
    evaluated_at: new Date().toISOString(),
  };
}

/**
 * Deterministically checks alpha-backed artwork against the four canonical
 * surfaces. Opaque/JPEG files are skipped so their baked-in background is not
 * misreported as a logo visibility failure. Raw pixel ratios never leave this module.
 */
export function buildBackgroundReadinessResult(
  rgba: Uint8ClampedArray,
  width: number,
  height: number,
  mimeType: 'image/png' | 'image/jpeg' | 'image/webp' | 'image/svg+xml',
): LogoCheckTestResult {
  if (!hasTransparentCanvasBackground(rgba, width, height, mimeType)) {
    return skippedForFixedBackground();
  }

  const findings = surfaceVisibilityStatuses(rgba);
  const evidence = BACKGROUND_SURFACES.map((surface, index) => {
    const finding = findings[index];
    return {
      label: surface.label,
      status: finding.status,
      severity: finding.severity,
      affected_variants: [surface.variantId],
      issue_summary: null,
      recommendation: null,
    };
  });

  return buildTestResult({ test_type: 'background_readiness', evidence, engine: 'deterministic' });
}

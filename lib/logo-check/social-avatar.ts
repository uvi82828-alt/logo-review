import { z } from 'zod';

export const SOCIAL_AVATAR_SIZE = 256;
export const SOCIAL_AVATAR_ACTUAL_SIZE = 64;
export const SOCIAL_AVATAR_SAFE_AREA_RATIO = 0.8;
export const SOCIAL_AVATAR_ALPHA_THRESHOLD = 16;

export const SocialAvatarAiResultSchema = z.object({
  crop_status: z.enum(['pass', 'warning', 'fail']),
  recognition_status: z.enum(['pass', 'warning', 'fail']),
  wordmark_status: z.enum(['pass', 'warning', 'fail']),
  edge_status: z.enum(['pass', 'warning', 'fail']),
  issue: z.string().min(1).max(500),
  impact: z.string().min(1).max(500),
  recommendation: z.string().min(1).max(500),
  confidence: z.number().min(0).max(1),
});
export type SocialAvatarAiResult = z.infer<typeof SocialAvatarAiResultSchema>;
export type SocialAvatarStatus = 'pass' | 'warning' | 'fail';

export interface ForegroundBounds { x: number; y: number; width: number; height: number }

export interface SocialAvatarFitMetrics {
  fitScale: number;
  foregroundOccupancy: number;
  fitWidthRatio: number;
  fitHeightRatio: number;
  avatarTooSmall: boolean;
}

export interface SocialAvatarRenderRect {
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface SocialAvatarGeometry {
  foregroundBounds: ForegroundBounds | null;
  renderRect: SocialAvatarRenderRect | null;
  fitScale: number | null;
  foregroundOccupancy: number | null;
  fitWidthRatio: number | null;
  fitHeightRatio: number | null;
  avatarTooSmall: boolean;
  squareCropLossRatio: number | null;
  circularMaskLossRatio: number | null;
  edgeClearanceRatio: number | null;
  hasTransparency: boolean;
  squareCropStatus: SocialAvatarStatus;
  circularMaskStatus: SocialAvatarStatus;
  edgeStatus: SocialAvatarStatus;
}

export interface SocialAvatarResult extends SocialAvatarAiResult {
  geometry: SocialAvatarGeometry;
  overall_status: SocialAvatarStatus;
}

export function getSocialAvatarOverallStatus(
  geometry: SocialAvatarGeometry,
  ai: Pick<SocialAvatarAiResult, 'crop_status' | 'recognition_status' | 'wordmark_status' | 'edge_status'>,
): SocialAvatarStatus {
  if ([geometry.squareCropStatus, geometry.circularMaskStatus, geometry.edgeStatus, ai.crop_status, ai.recognition_status, ai.wordmark_status, ai.edge_status].includes('fail')) return 'fail';
  const statuses = [geometry.squareCropStatus, geometry.circularMaskStatus, geometry.edgeStatus, ai.crop_status, ai.wordmark_status, ai.edge_status];
  if (statuses.includes('warning')) return 'warning';
  return 'pass';
}

export function getSocialAvatarRecommendation(
  geometry: SocialAvatarGeometry,
  ai: Pick<SocialAvatarAiResult, 'crop_status' | 'recognition_status' | 'wordmark_status' | 'edge_status'>,
): string {
  const overall = getSocialAvatarOverallStatus(geometry, ai);
  if (overall === 'fail' || ai.recognition_status === 'fail' || ai.wordmark_status === 'fail') {
    return 'Create an icon-only avatar or a simplified social avatar variant; the current full logo is not safe to use as-is.';
  }
  if (overall === 'warning') {
    return 'Create an icon-only avatar or simplified social avatar variant to avoid cropped or crowded content at profile-image sizes.';
  }
  return 'The current logo remains visible and recognizable in the fixed square-to-circle avatar test.';
}

export function getSquareCropStatus(lossRatio: number | null): SocialAvatarStatus {
  if (lossRatio === null) return 'pass';
  if (lossRatio > 0.1) return 'fail';
  if (lossRatio > 0.02) return 'warning';
  return 'pass';
}

export function getCircularMaskStatus(lossRatio: number | null): SocialAvatarStatus {
  if (lossRatio === null) return 'pass';
  if (lossRatio > 0.15) return 'fail';
  if (lossRatio > 0.02) return 'warning';
  return 'pass';
}

export function getEdgeStatus(edgeClearanceRatio: number | null): SocialAvatarStatus {
  if (edgeClearanceRatio === null) return 'pass';
  if (edgeClearanceRatio < 0.015) return 'fail';
  if (edgeClearanceRatio < 0.05) return 'warning';
  return 'pass';
}

export function calculateVisibleForegroundBounds(alpha: Uint8ClampedArray, width: number, height: number, threshold = SOCIAL_AVATAR_ALPHA_THRESHOLD): ForegroundBounds | null {
  let left = width; let top = height; let right = -1; let bottom = -1;
  for (let y = 0; y < height; y += 1) {
    for (let x = 0; x < width; x += 1) {
      if (alpha[y * width + x] <= threshold) continue;
      left = Math.min(left, x); top = Math.min(top, y); right = Math.max(right, x); bottom = Math.max(bottom, y);
    }
  }
  if (right < left || bottom < top) return null;
  return { x: left, y: top, width: right - left + 1, height: bottom - top + 1 };
}

export function calculateAvatarFitMetrics(bounds: ForegroundBounds | null, size = SOCIAL_AVATAR_SIZE): SocialAvatarFitMetrics | null {
  if (!bounds || bounds.width <= 0 || bounds.height <= 0) return null;
  const availableSize = size * SOCIAL_AVATAR_SAFE_AREA_RATIO;
  const fitScale = Math.min(availableSize / bounds.width, availableSize / bounds.height);
  const fitWidthRatio = (bounds.width * fitScale) / size;
  const fitHeightRatio = (bounds.height * fitScale) / size;
  const foregroundOccupancy = fitWidthRatio * fitHeightRatio;
  const renderedHeightAt64 = fitHeightRatio * SOCIAL_AVATAR_ACTUAL_SIZE;
  return {
    fitScale,
    foregroundOccupancy,
    fitWidthRatio,
    fitHeightRatio,
    avatarTooSmall: renderedHeightAt64 < 14 || foregroundOccupancy < 0.2,
  };
}

export function calculateSocialAvatarGeometry(
  alpha: Uint8ClampedArray | null,
  width: number,
  height: number,
  hasTransparency: boolean,
  renderRect: SocialAvatarRenderRect | null = null,
): SocialAvatarGeometry {
  const foregroundBounds = alpha ? calculateVisibleForegroundBounds(alpha, width, height) : null;
  const fit = calculateAvatarFitMetrics(foregroundBounds);
  const cropFit = foregroundBounds && renderRect
    ? (() => {
      const scale = renderRect.width / width;
      const cropLeft = Math.max(0, -renderRect.x / scale);
      const cropTop = Math.max(0, -renderRect.y / scale);
      const cropSize = SOCIAL_AVATAR_SIZE / scale;
      const left = Math.max(foregroundBounds.x, cropLeft);
      const top = Math.max(foregroundBounds.y, cropTop);
      const right = Math.min(foregroundBounds.x + foregroundBounds.width, cropLeft + cropSize);
      const bottom = Math.min(foregroundBounds.y + foregroundBounds.height, cropTop + cropSize);
      const visibleWidth = Math.max(0, right - left) * scale;
      const visibleHeight = Math.max(0, bottom - top) * scale;
      const fitWidthRatio = visibleWidth / SOCIAL_AVATAR_SIZE;
      const fitHeightRatio = visibleHeight / SOCIAL_AVATAR_SIZE;
      return {
        fitScale: scale,
        foregroundOccupancy: fitWidthRatio * fitHeightRatio,
        fitWidthRatio,
        fitHeightRatio,
        avatarTooSmall: fitHeightRatio * SOCIAL_AVATAR_ACTUAL_SIZE < 14 || fitWidthRatio * fitHeightRatio < 0.2,
      };
    })()
    : fit;
  if (!alpha || !foregroundBounds || !renderRect) {
    return {
      foregroundBounds, renderRect,
      fitScale: fit?.fitScale ?? null,
      foregroundOccupancy: fit?.foregroundOccupancy ?? null,
      fitWidthRatio: fit?.fitWidthRatio ?? null,
      fitHeightRatio: fit?.fitHeightRatio ?? null,
      avatarTooSmall: fit?.avatarTooSmall ?? false,
      squareCropLossRatio: null, circularMaskLossRatio: null, edgeClearanceRatio: null, hasTransparency,
      squareCropStatus: 'pass', circularMaskStatus: 'pass', edgeStatus: 'pass',
    };
  }

  const radius = SOCIAL_AVATAR_SIZE / 2;
  const cx = radius; const cy = radius;
  let foreground = 0; let squareVisible = 0; let circularVisible = 0; let minDistanceToCircle = Number.POSITIVE_INFINITY;
  const scaleX = renderRect.width / width;
  const scaleY = renderRect.height / height;
  for (let y = 0; y < height; y += 1) {
    for (let x = 0; x < width; x += 1) {
      if (alpha[y * width + x] < SOCIAL_AVATAR_ALPHA_THRESHOLD) continue;
      foreground += 1;
      const avatarX = renderRect.x + (x + 0.5) * scaleX;
      const avatarY = renderRect.y + (y + 0.5) * scaleY;
      const distance = Math.hypot(avatarX - cx, avatarY - cy);
      const inSquare = avatarX >= 0 && avatarX <= SOCIAL_AVATAR_SIZE && avatarY >= 0 && avatarY <= SOCIAL_AVATAR_SIZE;
      if (!inSquare) continue;
      squareVisible += 1;
      if (distance > radius) continue;
      circularVisible += 1;
      minDistanceToCircle = Math.min(minDistanceToCircle, radius - distance);
    }
  }
  const squareCropLossRatio = foreground ? (foreground - squareVisible) / foreground : 0;
  const circularMaskLossRatio = squareVisible ? (squareVisible - circularVisible) / squareVisible : 0;
  const edgeClearanceRatio = Number.isFinite(minDistanceToCircle) ? Math.max(0, minDistanceToCircle) / radius : null;
  return {
    foregroundBounds, renderRect,
    fitScale: cropFit?.fitScale ?? null,
    foregroundOccupancy: cropFit?.foregroundOccupancy ?? null,
    fitWidthRatio: cropFit?.fitWidthRatio ?? null,
    fitHeightRatio: cropFit?.fitHeightRatio ?? null,
    avatarTooSmall: cropFit?.avatarTooSmall ?? false,
    squareCropLossRatio, circularMaskLossRatio, edgeClearanceRatio, hasTransparency,
    squareCropStatus: getSquareCropStatus(squareCropLossRatio),
    circularMaskStatus: getCircularMaskStatus(circularMaskLossRatio),
    edgeStatus: getEdgeStatus(edgeClearanceRatio),
  };
}

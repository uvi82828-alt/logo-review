'use client';

import Image from 'next/image';
import { useEffect, useMemo, useRef, useState } from 'react';
import { createSocialAvatarContactSheet, createSocialAvatarPreviews } from '@/lib/logo-check/social-avatar-contact-sheet';
import { getSocialAvatarOverallStatus, type SocialAvatarAiResult, type SocialAvatarGeometry, type SocialAvatarResult } from '@/lib/logo-check/social-avatar';
import type { PreparedLogoAsset } from '@/lib/logo-check/image-pipeline';
import { CompleteGuidanceBlock, getCompleteGuidance } from '@/components/complete-guidance';

interface SocialAvatarTestProps {
  originalPreview: string;
  preparedAsset: PreparedLogoAsset;
  assetMode?: 'original' | 'prepared';
  onStatusChange?: (status: 'pass' | 'warning' | 'fail') => void;
}

const STATUS_STYLE = {
  pass: { label: 'PASS', color: 'text-[#39724B]', background: 'bg-[#EDF5EE]' },
  warning: { label: 'WARNING', color: 'text-[#A55C08]', background: 'bg-[#FFF4E3]' },
  fail: { label: 'FAIL', color: 'text-[#A33D35]', background: 'bg-[#FBEDEA]' },
} as const;

function getTestingAsset(preparedAsset: PreparedLogoAsset, originalPreview: string) {
  // Social Avatar Test always evaluates the current prepared testing asset.
  return preparedAsset.preparedUrl || originalPreview;
}

function StatusBadge({ status }: { status: keyof typeof STATUS_STYLE }) {
  const style = STATUS_STYLE[status];
  return <span className={`inline-flex min-h-7 items-center whitespace-nowrap px-3 text-[10px] font-semibold uppercase tracking-[0.14em] ${style.color} ${style.background}`}>{style.label}</span>;
}

function Preview({ label, src, actual = false, circle = false }: { label: string; src: string; actual?: boolean; circle?: boolean }) {
  const previewSize = actual ? 64 : 256;
  return (
    <article className="min-w-0 border-t border-[#E9E2D5] pt-3">
      <p className="text-[9px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">{label}</p>
      <div className="mt-2 flex min-h-36 items-center justify-center bg-[#F4F4F5] p-4">
        <div className={`relative flex shrink-0 items-center justify-center ${actual ? 'h-16 w-16' : 'h-64 w-64 max-w-full'}`}>
          <Image src={src} alt={`${label} logo preview`} width={previewSize} height={previewSize} unoptimized className="block max-w-full object-contain" style={{ width: previewSize, height: previewSize }} />
          {circle && <span aria-hidden="true" className="pointer-events-none absolute inset-0 rounded-full border-2 border-solar-amber/90" />}
        </div>
      </div>
    </article>
  );
}

function localFinding(geometry: SocialAvatarGeometry) {
  if (geometry.squareCropStatus === 'fail') return 'The fixed 1:1 center crop removes important content from the complete logo before the circular mask is applied.';
  if (geometry.squareCropStatus === 'warning') return 'The fixed 1:1 center crop removes some visible artwork from the complete logo.';
  if (geometry.circularMaskStatus === 'fail') return 'The circular mask removes a severe portion of the square avatar artwork.';
  if (geometry.circularMaskStatus === 'warning') return 'The circular mask removes some artwork from the square avatar artwork.';
  if (geometry.avatarTooSmall) return 'The full horizontal logo becomes too small at typical social avatar sizes.';
  if (geometry.edgeStatus === 'warning') return 'Important artwork sits close to the circular avatar edge.';
  return 'No obvious geometric clipping was detected in the circular preview.';
}

function formatRatio(value: number | null) {
  return value === null ? 'Not measured' : `${Math.round(value * 100)}%`;
}

type SocialAvatarCheckStatus = 'idle' | 'loading' | 'success' | 'error';

interface SocialAvatarResultCardProps {
  result: SocialAvatarResult;
}

function SocialAvatarResultCard({ result }: SocialAvatarResultCardProps) {
  const guidance = getCompleteGuidance('social_avatar', result.overall_status, result.issue, result.recommendation);
  return (
    <section aria-labelledby="social-avatar-readiness-title" className="mt-6 border-y border-[#DCD5C9] bg-[#F8F6F1] px-4 py-5 sm:px-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div><h4 id="social-avatar-readiness-title" className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">Social Avatar Readiness</h4><p className="mt-2 text-lg font-semibold text-graphite-ink">{result.overall_status === 'pass' ? 'Ready for social avatars' : result.overall_status === 'warning' ? 'Ready with warnings' : 'Not ready for a circular avatar'}</p></div>
        <StatusBadge status={result.overall_status} />
      </div>
      <dl className="mt-5 grid gap-3 border-t border-[#E9E2D5] pt-4 sm:grid-cols-5">
        <div><dt className="text-[9px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">Square Crop Safety</dt><dd className="mt-2 flex flex-wrap items-center gap-2"><StatusBadge status={result.geometry.squareCropStatus} /><span className="text-[10px] text-muted-foreground">{formatRatio(result.geometry.squareCropLossRatio)} lost</span></dd></div>
        <div><dt className="text-[9px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">Circular Mask Safety</dt><dd className="mt-2 flex flex-wrap items-center gap-2"><StatusBadge status={result.geometry.circularMaskStatus} /><span className="text-[10px] text-muted-foreground">{formatRatio(result.geometry.circularMaskLossRatio)} extra loss</span></dd></div>
        <div><dt className="text-[9px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">Avatar occupancy</dt><dd className="mt-1 text-xs leading-5 text-graphite-ink">{formatRatio(result.geometry.fitWidthRatio)} wide · {formatRatio(result.geometry.fitHeightRatio)} high</dd></div>
        <div><dt className="text-[9px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">Icon recognizability · 64px</dt><dd className="mt-2"><StatusBadge status={result.recognition_status} /></dd></div>
        <div><dt className="text-[9px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">Wordmark readability · 64px</dt><dd className="mt-2"><StatusBadge status={result.wordmark_status} /></dd></div>
      </dl>
      <CompleteGuidanceBlock guidance={{ ...guidance, issue: result.issue || localFinding(result.geometry), impact: result.impact, fix: guidance.fix }} />
      <p className="mt-4 border-t border-[#E9E2D5] pt-3 text-[10px] leading-5 text-muted-foreground">Circular crop geometry and focused visual assessment · confidence {Math.round(result.confidence * 100)}%.</p>
    </section>
  );
}

export function SocialAvatarTest({ originalPreview, preparedAsset, onStatusChange }: SocialAvatarTestProps) {
  const [previews, setPreviews] = useState<{ squareAvatar: string; avatar256: string; avatar64: string; geometry: SocialAvatarGeometry } | null>(null);
  const [socialAvatarResult, setSocialAvatarResult] = useState<SocialAvatarResult | null>(null);
  const [checkStatus, setCheckStatus] = useState<SocialAvatarCheckStatus>('idle');
  const controllerRef = useRef<AbortController | null>(null);
  const asset = useMemo(() => getTestingAsset(preparedAsset, originalPreview), [preparedAsset, originalPreview]);

  useEffect(() => {
    let cancelled = false;
    queueMicrotask(() => {
      if (cancelled) return;
      setPreviews(null);
      setSocialAvatarResult(null);
      setCheckStatus('idle');
    });
    createSocialAvatarPreviews(asset).then((value) => { if (!cancelled) setPreviews(value); }).catch(() => {
      if (cancelled) return;
      setCheckStatus('error');
    });
    return () => { cancelled = true; controllerRef.current?.abort(); };
  }, [asset]);

  const runCheck = async () => {
    if (!previews || checkStatus === 'loading') return;
    const controller = new AbortController();
    controllerRef.current = controller;
    setCheckStatus('loading');
    setSocialAvatarResult(null);
    try {
      const contactSheet = await createSocialAvatarContactSheet(asset, previews.squareAvatar, previews.avatar256, previews.avatar64);
      const response = await fetch('/api/logo-check/social-avatar', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ contact_sheet: contactSheet }), signal: controller.signal });
      const payload = await response.json() as { success?: boolean; data?: SocialAvatarAiResult; error?: string };
      if (!response.ok || !payload.success || !payload.data) throw new Error(payload.error || 'The social avatar check could not be completed.');
      const result: SocialAvatarResult = { ...payload.data, geometry: previews.geometry, overall_status: getSocialAvatarOverallStatus(previews.geometry, payload.data) };
      setSocialAvatarResult(result);
      onStatusChange?.(result.overall_status);
      setCheckStatus('success');
    } catch (caught) {
      if (!(caught instanceof DOMException && caught.name === 'AbortError')) {
        setSocialAvatarResult(null);
        setCheckStatus('error');
      }
    } finally {
      controllerRef.current = null;
    }
  };

  return (
    <section aria-labelledby="social-avatar-test-title" className="mt-7 border-y border-[#DCD5C9] py-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-solar-amber">04 — Social Avatar Test</p>
          <h3 id="social-avatar-test-title" className="mt-1 text-lg font-semibold text-graphite-ink">Will your logo work as a social profile image?</h3>
        </div>
        <p className="text-[10px] leading-5 text-muted-foreground">256px circular safety · 64px actual-size preview</p>
      </div>
      <p className="mt-2 max-w-3xl text-xs leading-5 text-muted-foreground">Checks the current testing asset in a fixed 1:1 social-avatar area, measures content lost by the center square crop and circular mask, and reviews 64px recognizability without modifying the asset.</p>

      <div className="mt-5 grid gap-4 border-t border-[#E9E2D5] pt-4 md:grid-cols-4">
        <Preview label={preparedAsset.preparedUrl ? 'Testing Asset · Prepared' : 'Testing Asset · Original Fallback'} src={asset} />
        {previews && <Preview label="Square Avatar Area · 256px" src={previews.squareAvatar} />}
        {previews && <Preview label="Circular Avatar · 256px" src={previews.avatar256} circle />}
        {previews && <Preview label="Actual Size · 64 × 64 circular avatar" src={previews.avatar64} circle actual />}
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-[#E9E2D5] pt-4">
        <button type="button" onClick={runCheck} disabled={!previews || checkStatus === 'loading'} className="inline-flex min-h-11 items-center justify-center bg-[#18181B] px-5 text-xs font-semibold uppercase tracking-[0.12em] text-white transition hover:bg-[#3F3F46] disabled:cursor-not-allowed disabled:opacity-50">{checkStatus === 'loading' ? 'Analyzing social avatar compatibility…' : 'Run Social Avatar Check'}</button>
        <span className="text-[10px] text-muted-foreground" aria-live="polite">{checkStatus === 'loading' ? 'Analyzing social avatar compatibility...' : 'Uses the current testing asset without changing it.'}</span>
      </div>
      {checkStatus === 'error' && <p role="alert" className="mt-3 text-xs text-[#A33D35]">We couldn&apos;t complete the social avatar check. Please try again.</p>}

      {checkStatus === 'success' && socialAvatarResult && <SocialAvatarResultCard result={socialAvatarResult} />}
    </section>
  );
}

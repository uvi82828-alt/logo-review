'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';
import { AlertTriangle, Check, Maximize2 } from 'lucide-react';
import type { LogoImagePreprocessing } from '@/lib/logo-check/image-pipeline';
import { COMPLETE_CHECK_COST, ASSET_EXPORT_COST } from '@/lib/entitlements';

interface LogoAssetPreparationProps {
  result: LogoImagePreprocessing;
  onTryAutomaticRemoval?: () => void;
  onUseOriginal?: () => void;
  onUsePrepared?: () => void;
  assetMode: 'original' | 'prepared';
  isPreparing?: boolean;
  assetConfirmed: boolean;
  isStartingCheck?: boolean;
  onContinue: () => void;
  onAdjustBackground?: () => void;
  standalone?: boolean;
  onExport?: () => void;
}

export function LogoAssetPreparation({ result, onTryAutomaticRemoval, onUseOriginal, onUsePrepared, assetMode, isPreparing = false, assetConfirmed, isStartingCheck = false, onContinue, onAdjustBackground, standalone = false, onExport }: LogoAssetPreparationProps) {
  const [zoomedAsset, setZoomedAsset] = useState<'original' | 'testing' | null>(null);
  const preparation = result.prepared_asset;
  const isReview = preparation.backgroundRemovalStatus === 'review';
  const isGenerated = preparation.transparency === 'generated';
  const isOriginal = preparation.transparency === 'original';
  const hasPreparedCandidate = isGenerated || Boolean(preparation.candidateUrl);
  // The editor can also refine an already-transparent source using its alpha mask.
  // Do not hide the entry point just because automatic removal was not needed.
  const canAdjustBackground = Boolean(result.background_removal_source);
  const preparedLabel = preparation.preparationMethod === 'foreground_model'
    ? 'Prepared by foreground model'
    : preparation.preparationMethod === 'local_flood_fill'
      ? 'Prepared by local fast path'
      : 'Prepared candidate for review';

  const zoomedSrc = zoomedAsset === 'original'
    ? preparation.originalUrl
    : assetMode === 'original'
      ? preparation.originalUrl
      : preparation.candidateUrl && isReview
        ? preparation.candidateUrl
        : preparation.preparedUrl;
  const zoomedLabel = zoomedAsset === 'original' ? 'Original uploaded logo' : 'Testing asset';

  useEffect(() => {
    if (!zoomedAsset) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setZoomedAsset(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [zoomedAsset]);

  return (
    <section aria-labelledby="logo-asset-preparation-title" className="border-y border-[#E9E2D5] py-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-solar-amber">Asset preparation</p>
          <h3 id="logo-asset-preparation-title" className="mt-1 text-lg font-semibold text-graphite-ink">Prepare Your Logo</h3>
          <p className="mt-2 max-w-2xl text-xs leading-5 text-muted-foreground">
            We keep your original file unchanged and prepare one shared asset for the checks below.
          </p>
        </div>
        {isReview ? <AlertTriangle className="h-5 w-5 shrink-0 text-[#A55C08]" aria-hidden="true" /> : <Check className="h-5 w-5 shrink-0 text-[#39724B]" aria-hidden="true" />}
      </div>

      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        <div className="border border-[#E9E2D5] bg-[#F8F6F1] p-3">
          <p className="text-[9px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">Original</p>
          <button type="button" onClick={() => setZoomedAsset('original')} aria-label="Enlarge original uploaded logo" title="Click to enlarge" className="group relative mt-2 flex h-28 w-full items-center justify-center bg-white p-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-solar-amber focus-visible:ring-inset">
            <Image src={preparation.originalUrl} alt="Original uploaded logo" width={320} height={160} unoptimized className="max-h-full w-auto object-contain" />
            <span className="absolute right-2 top-2 inline-flex items-center gap-1 bg-[#27272A]/90 px-2 py-1 text-[10px] font-semibold text-white opacity-100 shadow-sm">
              <Maximize2 className="h-3 w-3" aria-hidden="true" /> Enlarge
            </span>
            <span className="absolute bottom-2 left-1/2 -translate-x-1/2 bg-white/95 px-2 py-1 text-[10px] font-medium text-graphite-ink shadow-sm">Click to enlarge</span>
          </button>
        </div>
        <div className="border border-[#E9E2D5] bg-[#F8F6F1] p-3">
          <p className="text-[9px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">{assetMode === 'prepared' ? preparedLabel : 'Original selected for testing'}</p>
          <button type="button" onClick={() => setZoomedAsset('testing')} aria-label="Enlarge testing logo asset" title="Click to enlarge" className="group relative mt-2 flex h-28 w-full items-center justify-center bg-[linear-gradient(45deg,#f1f1ef_25%,transparent_25%),linear-gradient(-45deg,#f1f1ef_25%,transparent_25%),linear-gradient(45deg,transparent_75%,#f1f1ef_75%),linear-gradient(-45deg,transparent_75%,#f1f1ef_75%)] bg-[length:16px_16px] bg-[position:0_0,0_8px,8px_-8px,-8px_0] p-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-solar-amber focus-visible:ring-inset">
            <Image src={assetMode === 'original' ? preparation.originalUrl : preparation.candidateUrl && isReview ? preparation.candidateUrl : preparation.preparedUrl} alt="Prepared logo for testing" width={320} height={160} unoptimized className="max-h-full w-auto object-contain" />
            <span className="absolute right-2 top-2 inline-flex items-center gap-1 bg-[#27272A]/90 px-2 py-1 text-[10px] font-semibold text-white opacity-100 shadow-sm">
              <Maximize2 className="h-3 w-3" aria-hidden="true" /> Enlarge
            </span>
            <span className="absolute bottom-2 left-1/2 -translate-x-1/2 bg-white/95 px-2 py-1 text-[10px] font-medium text-graphite-ink shadow-sm">Click to enlarge</span>
          </button>
        </div>
      </div>

      <p className="mt-2 text-[11px] text-muted-foreground">Select either preview to inspect fine logo details at a larger size.</p>

      {isOriginal && (
        <p className="mt-4 text-xs font-medium text-[#39724B]">✓ Transparent background detected. Your logo is ready for testing.</p>
      )}
      {isGenerated && (
        <div className="mt-4 border-l-2 border-[#39724B] bg-[#F4F8F4] px-4 py-3" role="status">
          <p className="text-xs font-semibold text-[#39724B]">Background removed successfully</p>
          <p className="mt-1 text-xs leading-5 text-graphite-ink">We prepared a transparent copy for testing. Your original file remains unchanged.</p>
        </div>
      )}
      {preparation.preparationMethod === 'manual' && (
        <p className="mt-4 border-l-2 border-[#39724B] bg-[#F4F8F4] px-4 py-3 text-xs font-semibold text-[#39724B]" role="status">Background removal adjusted. Your original file remains unchanged.</p>
      )}
      {isReview && (
        <div className="mt-4 border-l-2 border-[#A55C08] bg-[#FFF9ED] px-4 py-3">
          <p className="text-xs font-semibold text-[#8A5707]">Foreground segmentation needs review</p>
          <p className="mt-1 text-xs leading-5 text-graphite-ink">The local fast path was not confident enough, or the model output failed its structure check. Choose Original or review the prepared candidate before continuing.</p>
          <div className="mt-3 flex flex-wrap gap-2">
            <button type="button" disabled={isPreparing} onClick={onTryAutomaticRemoval} className="inline-flex min-h-11 items-center justify-center bg-solar-amber px-4 py-2 text-xs font-semibold text-graphite-ink disabled:cursor-wait disabled:opacity-60">
              {isPreparing ? 'Running foreground model…' : 'Retry foreground segmentation'}
            </button>
            <button type="button" disabled={isPreparing} onClick={onUseOriginal} className="inline-flex min-h-11 items-center px-2 text-xs font-medium text-muted-foreground underline underline-offset-4 hover:text-graphite-ink">Continue with original asset</button>
          </div>
        </div>
      )}
      {canAdjustBackground && (
        <div className="mt-5 border-y border-[#E9E2D5] bg-[#FFF9ED] px-4 py-4" aria-label="Background editor">
          <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#8A5707]">Need to refine the background?</p>
          <button type="button" disabled={isPreparing} onClick={onAdjustBackground} className="mt-3 inline-flex min-h-12 w-full items-center justify-center bg-solar-amber px-5 py-3 text-sm font-semibold text-graphite-ink shadow-sm transition-colors hover:bg-solar-amber/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-solar-amber focus-visible:ring-offset-2 disabled:cursor-wait disabled:opacity-60">
            Open background editor
          </button>
          <p className="mt-2 text-xs leading-5 text-muted-foreground">Restore the original background or remove a specific area before running the checks.</p>
        </div>
      )}

      <div className="mt-5 border-t border-[#E9E2D5] pt-4" aria-label="Testing asset selection">
        <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">Testing asset</p>
        <p className="mt-2 text-sm font-semibold text-graphite-ink">Currently selected: {assetMode === 'prepared' ? 'Prepared asset' : 'Original asset'}</p>
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <button type="button" disabled={isPreparing || assetMode === 'original'} onClick={onUseOriginal} className={`inline-flex min-h-11 items-center justify-center px-3 py-2 text-xs font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-solar-amber focus-visible:ring-offset-2 disabled:cursor-default ${assetMode === 'original' ? 'bg-[#27272A] text-white' : 'border border-[#D4D4D8] text-graphite-ink hover:border-[#27272A]'}`}>{assetMode === 'original' ? 'Original selected ✓' : 'Use original asset'}</button>
          <button type="button" disabled={isPreparing || !hasPreparedCandidate || assetMode === 'prepared'} onClick={onUsePrepared} className={`inline-flex min-h-11 items-center justify-center px-3 py-2 text-xs font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-solar-amber focus-visible:ring-offset-2 disabled:cursor-default ${assetMode === 'prepared' ? 'bg-[#39724B] text-white' : 'border border-[#D4D4D8] text-graphite-ink hover:border-[#39724B]'}`}>{assetMode === 'prepared' ? 'Prepared selected ✓' : isReview ? 'Use prepared candidate' : 'Use prepared asset'}</button>
        </div>
        <p className="mt-3 text-xs text-muted-foreground">Currently selected: {assetMode === 'prepared' ? 'Prepared asset' : 'Original asset'}</p>
        {!standalone ? (
          <>
            <p className="mt-4 text-xs font-medium text-graphite-ink">Complete Logo Check · {COMPLETE_CHECK_COST} Credits</p>
            <p className="mt-1 text-[11px] leading-5 text-muted-foreground">Complete check price: {COMPLETE_CHECK_COST} Credits.</p>
            <button type="button" disabled={isPreparing || isStartingCheck || assetConfirmed} onClick={onContinue} className="mt-3 inline-flex min-h-11 w-full items-center justify-center bg-solar-amber px-5 py-3 text-sm font-semibold text-graphite-ink transition-colors hover:bg-solar-amber/90 disabled:cursor-default disabled:opacity-60 sm:w-auto">{assetConfirmed ? 'Complete Check ready ✓' : isStartingCheck ? 'Starting Complete Check…' : `Analyze Complete Check · ${COMPLETE_CHECK_COST} Credits`}</button>
          </>
        ) : (
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <button type="button" disabled={isPreparing} onClick={onExport} className="inline-flex min-h-11 items-center justify-center bg-solar-amber px-5 py-3 text-sm font-semibold text-graphite-ink transition-colors hover:bg-solar-amber/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-solar-amber focus-visible:ring-offset-2 disabled:cursor-wait disabled:opacity-60">Export selected asset · {ASSET_EXPORT_COST} Credits</button>
            <span className="text-xs text-muted-foreground">Editing is free. Exporting downloads the {assetMode === 'prepared' ? 'prepared transparent PNG' : 'original file'} and uses {ASSET_EXPORT_COST} credits.</span>
          </div>
        )}
      </div>
      {zoomedAsset && zoomedSrc && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 sm:p-8" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setZoomedAsset(null); }}>
          <div role="dialog" aria-modal="true" aria-labelledby="logo-zoom-title" className="relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden bg-white shadow-2xl">
            <div className="flex items-center justify-between gap-3 border-b border-[#E9E2D5] px-4 py-3 sm:px-6">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-solar-amber">Detail preview</p>
                <h4 id="logo-zoom-title" className="mt-1 text-sm font-semibold text-graphite-ink">{zoomedLabel}</h4>
              </div>
              <button type="button" onClick={() => setZoomedAsset(null)} aria-label="Close enlarged logo preview" className="inline-flex min-h-11 min-w-11 items-center justify-center border border-[#D4D4D8] text-xl leading-none text-graphite-ink hover:bg-[#F8F6F1] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-solar-amber">×</button>
            </div>
            <div className="flex min-h-0 flex-1 items-center justify-center overflow-auto bg-[linear-gradient(45deg,#f1f1ef_25%,transparent_25%),linear-gradient(-45deg,#f1f1ef_25%,transparent_25%),linear-gradient(45deg,transparent_75%,#f1f1ef_75%),linear-gradient(-45deg,transparent_75%,#f1f1ef_75%)] bg-[length:24px_24px] bg-[position:0_0,0_12px,12px_-12px,-12px_0] p-6 sm:p-12">
              <Image src={zoomedSrc} alt={`${zoomedLabel}, enlarged for detail inspection`} width={1600} height={1000} unoptimized className="h-auto max-h-[70vh] w-auto max-w-full object-contain" />
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#E9E2D5] px-4 py-3 sm:px-6">
              <p className="text-xs text-muted-foreground">Enlarged preview only. The original file remains unchanged.</p>
              {canAdjustBackground && <button type="button" onClick={() => { setZoomedAsset(null); onAdjustBackground?.(); }} className="inline-flex min-h-11 items-center justify-center bg-solar-amber px-4 py-2 text-xs font-semibold text-graphite-ink hover:bg-solar-amber/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-solar-amber">Open background editor</button>}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import {
  BACKGROUND_AI_SURFACES,
  BackgroundReadinessAiResultSchema,
  buildBackgroundReadinessAiResult,
  type BackgroundLocalStatus,
  type BackgroundReadinessAiResult,
  type BackgroundStatusInput,
} from '@/lib/logo-check/background-readiness-ai';
import { createBackgroundContactSheet } from '@/lib/logo-check/background-contact-sheet';
import { BACKGROUND_SURFACES, type BackgroundReadinessStatus, type BackgroundVariantId } from '@/lib/logo-check/background-readiness';
import type { LogoCheckTestResult } from '@/lib/logo-check/types';
import type { PreparedLogoAsset } from '@/lib/logo-check/image-pipeline';
import { CompleteGuidanceBlock, getCompleteGuidance } from '@/components/complete-guidance';

interface BackgroundReadinessTestProps {
  originalPreview: string;
  variants: Record<BackgroundVariantId, string>;
  preparedAsset: PreparedLogoAsset;
  assetMode: 'original' | 'prepared';
  result: LogoCheckTestResult;
  assetReady: boolean;
}

interface BackgroundApiErrorState {
  code: string;
  message: string;
  retryable: boolean;
}

class BackgroundRequestError extends Error {
  constructor(message: string, readonly code: string, readonly retryable: boolean) {
    super(message);
  }
}

const STATUS_STYLE: Record<BackgroundReadinessStatus, { label: string; className: string }> = {
  pass: { label: 'PASS', className: 'bg-[#EDF5EE] text-[#39724B]' },
  warning: { label: 'WARNING', className: 'bg-[#FFF4E3] text-[#A55C08]' },
  fail: { label: 'FAIL', className: 'bg-[#FBEDEA] text-[#A33D35]' },
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

const LOCAL_STATUS_STYLE: Record<BackgroundLocalStatus, { label: string; className: string }> = {
  pass: { label: 'PASS', className: 'bg-[#EDF5EE] text-[#39724B]' },
  review: { label: 'REVIEW', className: 'bg-[#FFF4E3] text-[#A55C08]' },
};

function isLocalStatus(status: BackgroundReadinessStatus | BackgroundLocalStatus): status is BackgroundLocalStatus {
  return status === 'review';
}

function StatusLabel({ status }: { status: BackgroundReadinessStatus | BackgroundLocalStatus | null }) {
  return status ? (
    <span className={`inline-flex min-h-6 items-center whitespace-nowrap px-2 text-[9px] font-semibold uppercase tracking-[0.12em] ${isLocalStatus(status) ? LOCAL_STATUS_STYLE[status].className : STATUS_STYLE[status].className}`}>
      {isLocalStatus(status) ? LOCAL_STATUS_STYLE[status].label : STATUS_STYLE[status].label}
    </span>
  ) : (
    <span className="inline-flex min-h-6 items-center whitespace-nowrap bg-[#F4F4F5] px-2 text-[9px] font-semibold uppercase tracking-[0.12em] text-[#71717A]">
      Not assessed
    </span>
  );
}

function localStatusInput(result: LogoCheckTestResult): BackgroundStatusInput {
  return BACKGROUND_AI_SURFACES.map((surface) => {
    const evidence = result.evidence.find((item) => item.affected_variants.includes(surface.variantId));
    if (!evidence || !evidence.status) throw new Error('The local background check is incomplete. Please re-upload the logo.');
    return { background: surface.background, status: evidence.status === 'pass' ? 'pass' : 'review' };
  }) as BackgroundStatusInput;
}

function overallLabel(status: BackgroundReadinessStatus): string {
  if (status === 'pass') return 'Usable on light and dark backgrounds';
  if (status === 'warning') return 'A surface-specific variant may be needed';
  return 'Severe visibility issues across background groups';
}

export function BackgroundReadinessTest({ originalPreview, variants, preparedAsset, assetMode, result, assetReady }: BackgroundReadinessTestProps) {
  const isApplicable = assetReady && result.execution_state === 'completed';
  const [analysis, setAnalysis] = useState<BackgroundReadinessAiResult | null>(null);
  const [analysisError, setAnalysisError] = useState<BackgroundApiErrorState | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [contactSheet, setContactSheet] = useState<string | null>(null);
  const controllerRef = useRef<AbortController | null>(null);

  useEffect(() => () => controllerRef.current?.abort(), []);

  const analyze = async () => {
    if (!isApplicable || isAnalyzing) return;
    const controller = new AbortController();
    let didTimeout = false;
    const timeoutId = window.setTimeout(() => {
      didTimeout = true;
      controller.abort();
    }, 65_000);
    controllerRef.current = controller;
    setIsAnalyzing(true);
    setAnalysis(null);
    setAnalysisError(null);

    try {
      const sheet = contactSheet ?? await createBackgroundContactSheet(originalPreview, variants);
      setContactSheet(sheet);
      const response = await fetch('/api/logo-check/background-readiness', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ contact_sheet: sheet }),
        signal: controller.signal,
      });

      let payload: unknown;
      try {
        payload = await response.json();
      } catch {
        throw new BackgroundRequestError('The analysis service returned an unreadable response. Please retry.', 'RESPONSE_JSON_INVALID', true);
      }

      if (!response.ok || !isRecord(payload) || payload.success !== true) {
        const message = isRecord(payload) && typeof payload.error === 'string'
          ? payload.error
          : 'The analysis service could not complete this check.';
        const code = isRecord(payload) && typeof payload.code === 'string'
          ? payload.code
          : 'ANALYSIS_REQUEST_FAILED';
        const retryable = isRecord(payload) && typeof payload.retryable === 'boolean'
          ? payload.retryable
          : true;
        throw new BackgroundRequestError(message, code, retryable);
      }

      const parsed = BackgroundReadinessAiResultSchema.safeParse(payload.data);
      if (!parsed.success) {
        throw new BackgroundRequestError(
          'The analysis response did not match the required result structure. Please retry.',
          'RESPONSE_SCHEMA_INVALID',
          true,
        );
      }
      setAnalysis(buildBackgroundReadinessAiResult(parsed.data, localStatusInput(result)));
    } catch (caught) {
      if (caught instanceof DOMException && caught.name === 'AbortError') {
        if (didTimeout) setAnalysisError({ code: 'API_TIMEOUT', message: 'Analysis timed out. Please retry.', retryable: true });
        return;
      }
      if (caught instanceof BackgroundRequestError) {
        setAnalysisError({ code: caught.code, message: caught.message, retryable: caught.retryable });
      } else {
        setAnalysisError({
          code: 'ANALYSIS_UNAVAILABLE',
          message: caught instanceof Error
            ? `${caught.message} No AI status has been assigned; please retry.`
            : 'The analysis service could not be reached. No AI status has been assigned; please retry.',
          retryable: true,
        });
      }
    } finally {
      window.clearTimeout(timeoutId);
      if (controllerRef.current === controller) {
        controllerRef.current = null;
        setIsAnalyzing(false);
      }
    }
  };

  const displayedStatus = analysis?.overall_status ?? null;

  return (
    <section aria-labelledby="background-readiness-test-title" className="mt-7 border-y border-[#DCD5C9] py-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-solar-amber">02 — BACKGROUND COMPATIBILITY</p>
          <h3 id="background-readiness-test-title" className="mt-1 text-lg font-semibold text-graphite-ink">
            Does your logo stay clear across light and dark backgrounds?
          </h3>
        </div>
        <p className="text-[10px] leading-5 text-muted-foreground">Four local previews · optional AI visual review</p>
      </div>

      <p className="mt-3 max-w-3xl text-xs leading-5 text-muted-foreground">
        Pixel visibility is checked locally. When requested, AI reviews only clarity, lettering, symbol separation, visible edges and colors, and whether a reversed variant is needed.
        {assetMode === 'prepared' && preparedAsset.transparency !== 'none' && ' Tested using the prepared transparent asset.'}
        {assetMode === 'original' && ' Tested using the original asset.'}
      </p>

      {!isApplicable && (
        <div role="status" className="mt-5 border-l-2 border-[#A55C08] bg-[#FFF9ED] px-4 py-3">
          <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#8A5707]">Waiting for transparent testing asset</p>
          <p className="mt-1 text-xs leading-5 text-graphite-ink">This check needs a transparent logo so it can be placed directly on different background colors.</p>
          <p className="mt-2 text-[10px] leading-5 text-muted-foreground">Prepare or select a transparent logo asset to run this check.</p>
        </div>
      )}

      <div className="mt-5 grid grid-cols-2 gap-x-3 gap-y-5 sm:gap-x-4 lg:grid-cols-4">
        {BACKGROUND_SURFACES.map((surface) => {
          const aiName = BACKGROUND_AI_SURFACES.find((item) => item.variantId === surface.variantId)?.background;
          const aiFinding = analysis?.backgrounds.find((item) => item.background === aiName);
          const localFinding = isApplicable
            ? result.evidence.find((item) => item.affected_variants.includes(surface.variantId))
            : undefined;
          const status = aiFinding?.status ?? (localFinding ? (localFinding.status === 'pass' ? 'pass' : 'review') : null);
          const issue = aiFinding?.issue ?? null;
          return (
            <figure key={surface.variantId} className="min-w-0">
              <div className={`aspect-[2/1] overflow-hidden border border-[#E9E2D5] ${surface.surfaceClass}`}>
                <Image
                  src={variants[surface.variantId]}
                  alt={`${surface.label} surface logo preview`}
                  width={480}
                  height={240}
                  unoptimized
                  className="block h-full w-full object-contain"
                />
              </div>
              <figcaption className="mt-2 min-h-4 whitespace-nowrap text-[9px] font-semibold uppercase tracking-[0.1em] text-muted-foreground">{surface.label}</figcaption>
              <p className="mt-0.5 whitespace-nowrap text-[9px] font-medium tracking-[0.04em] text-muted-foreground">{surface.hex}</p>
              <div className="mt-1"><StatusLabel status={status} /></div>
              {issue && <p className="mt-2 text-[10px] leading-4 text-muted-foreground">{issue}</p>}
            </figure>
          );
        })}
      </div>

      {isApplicable && (
        <div className="mt-5 border-t border-[#E9E2D5] pt-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-2xl text-[10px] leading-5 text-muted-foreground">
              On request, a labeled contact sheet with the original and all four locally generated previews is sent to the configured AI service. The source file is not sent separately or stored by this check.
            </p>
            <button
              type="button"
              onClick={() => void analyze()}
              disabled={isAnalyzing || (analysisError !== null && !analysisError.retryable)}
              className="inline-flex min-h-11 shrink-0 items-center justify-center border border-[#27272A] px-4 py-2 text-xs font-semibold text-graphite-ink transition-colors hover:bg-[#27272A] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-solar-amber focus-visible:ring-offset-2 disabled:cursor-wait disabled:opacity-60"
            >
              {isAnalyzing ? 'Analyzing backgrounds…' : analysisError ? 'Retry AI review' : analysis ? 'Analyze again' : 'Review backgrounds with AI'}
            </button>
          </div>
          <p className="mt-2 text-[10px] leading-5 text-muted-foreground" aria-live="polite">
            {isAnalyzing
              ? 'Preparing the five-panel contact sheet and requesting a scoped visual assessment.'
              : analysis
                ? 'AI review complete. Review the status and surface-specific findings below.'
                : 'No AI request is made until you choose Review backgrounds with AI.'}
          </p>
        </div>
      )}

      {analysis && displayedStatus && (
        <section aria-labelledby="background-ai-summary-title" className="mt-5 border-y border-[#E9E2D5] bg-[#F8F6F1] px-4 py-4 sm:px-5">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h4 id="background-ai-summary-title" className="text-[10px] font-semibold uppercase tracking-[0.15em] text-muted-foreground">Background Readiness</h4>
              <p className="mt-2 text-sm font-semibold text-graphite-ink">{overallLabel(displayedStatus)}</p>
            </div>
            <StatusLabel status={displayedStatus} />
          </div>
          <p className="mt-3 text-xs leading-5 text-graphite-ink">{analysis.summary}</p>
          {result.evidence.some((item) => item.status !== 'pass') && (
            <p className="mt-2 text-[10px] leading-5 text-muted-foreground">
              Local visibility checks flagged {result.evidence.filter((item) => item.status !== 'pass').length} surface{result.evidence.filter((item) => item.status !== 'pass').length === 1 ? '' : 's'} for review; AI verification confirmed the final background status.
            </p>
          )}
          <CompleteGuidanceBlock guidance={getCompleteGuidance('background_readiness', displayedStatus, analysis.backgrounds.find((item) => item.status !== 'pass')?.issue ?? null, analysis.recommendation)} />
          <p className="mt-3 text-[10px] leading-5 text-muted-foreground">AI confidence: {Math.round(analysis.confidence * 100)}%.</p>
        </section>
      )}

      {analysisError && (
        <div role="alert" className="mt-4 border-l-2 border-[#A33D35] bg-[#FBEDEA] px-3 py-2 text-xs leading-5 text-[#7F2D27]">
          <p>{analysisError.message}</p>
          {!analysisError.retryable && <p className="mt-1 text-[10px]">Error code: {analysisError.code}</p>}
        </div>
      )}
    </section>
  );
}

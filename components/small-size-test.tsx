'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { createSmallSizeContactSheet } from '@/lib/logo-check/small-size-contact-sheet';
import {
  SMALL_SIZE_TEST_SIZES,
  SmallSizeTestResultSchema,
  normalizeSmallSizeResult,
  type LogoSmallSize,
  type SmallSizeFinding,
  type SmallSizeTestResult,
} from '@/lib/logo-check/small-size';
import type { LogoTestResult } from '@/lib/logo-check/types';
import { CompleteGuidanceBlock, getCompleteGuidance } from '@/components/complete-guidance';

interface SmallSizeTestProps {
  originalPreview: string;
  sourceWidth: number;
  sourceHeight: number;
  previewWidth: number;
  previewHeight: number;
  originalVariants: Record<`size_${LogoSmallSize}`, string>;
  onStatusChange?: (status: 'pass' | 'warning' | 'fail') => void;
}

interface SmallSizeApiErrorState {
  code: string;
  message: string;
  retryable: boolean;
}

class SmallSizeRequestError extends Error {
  constructor(
    message: string,
    readonly code: string,
    readonly retryable: boolean,
  ) {
    super(message);
  }
}

const SIZE_CONTEXT: Record<LogoSmallSize, string> = {
  128: 'Large digital marks',
  64: 'UI & brand icons',
  32: 'Navigation & compact UI',
  16: 'Browser favicon',
};

const STATUS_STYLE = {
  pass: { label: 'PASS', color: 'text-[#39724B]', background: 'bg-[#EDF5EE]' },
  warning: { label: 'WARNING', color: 'text-[#A55C08]', background: 'bg-[#FFF4E3]' },
  fail: { label: 'FAIL', color: 'text-[#A33D35]', background: 'bg-[#FBEDEA]' },
} as const;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

function StatusLabel({ status, needsReview = false }: { status: SmallSizeFinding['status'] | null; needsReview?: boolean }) {
  if (!status) {
    return (
      <span className={`inline-flex min-h-6 items-center whitespace-nowrap px-2 text-[9px] font-semibold uppercase tracking-[0.12em] ${needsReview ? 'border border-[#D8A34D] text-[#8A5707]' : 'bg-[#F4F4F5] text-[#71717A]'}`}>
        {needsReview ? 'Needs review' : 'Not run'}
      </span>
    );
  }
  const style = STATUS_STYLE[status];
  return (
    <span className={`inline-flex min-h-6 items-center whitespace-nowrap px-2 text-[9px] font-semibold uppercase tracking-[0.12em] ${style.color} ${style.background}`}>
      {style.label}
    </span>
  );
}

function SizePreview({
  size,
  src,
  finding,
  needsReview,
}: {
  size: LogoSmallSize;
  src: string;
  finding: SmallSizeFinding | null;
  needsReview: boolean;
}) {
  const zoomSize = 128;
  const magnification = zoomSize / size;

  return (
    <article aria-labelledby={`small-size-${size}-title`} className="min-w-0 px-1.5 py-4 sm:px-4">
      <div className="flex min-h-12 items-start justify-between gap-2">
        <div className="min-w-0">
          <h4 id={`small-size-${size}-title`} className="text-xs font-semibold uppercase tracking-[0.1em] text-graphite-ink">
            {size}px
          </h4>
          <p className="mt-1 text-[9px] leading-4 text-muted-foreground">{SIZE_CONTEXT[size]}</p>
        </div>
        <StatusLabel status={finding?.status ?? null} needsReview={needsReview} />
      </div>

      <div className="mt-3 border-t border-[#E9E2D5] pt-3">
        <p className="text-[9px] font-medium uppercase tracking-[0.12em] text-muted-foreground">Actual Size</p>
        <div className="mt-2 flex h-36 items-center justify-center bg-[linear-gradient(45deg,#f1f1ef_25%,transparent_25%),linear-gradient(-45deg,#f1f1ef_25%,transparent_25%),linear-gradient(45deg,transparent_75%,#f1f1ef_75%),linear-gradient(-45deg,transparent_75%,#f1f1ef_75%)] bg-[length:16px_16px] bg-[position:0_0,0_8px,8px_-8px,-8px_0]">
          <Image
            src={src}
            alt={`${size}px logo shown at actual size`}
            width={size}
            height={size}
            unoptimized
            className="block shrink-0 object-contain"
            style={{ width: size, height: size, maxWidth: 'none' }}
          />
        </div>
      </div>

      <div className="mt-3 border-t border-[#E9E2D5] pt-3">
        <div className="flex items-baseline justify-between gap-2">
          <p className="text-[9px] font-medium uppercase tracking-[0.12em] text-muted-foreground">Magnified Preview</p>
          <p className="whitespace-nowrap text-[9px] text-muted-foreground">{magnification}×</p>
        </div>
        <div className="mt-2 flex h-36 items-center justify-center overflow-hidden bg-[#F7F6F3]">
          <Image
            src={src}
            alt={`${size}px logo enlarged ${magnification} times for detail inspection`}
            width={size}
            height={size}
            unoptimized
            className="block shrink-0 object-contain"
            style={{ width: zoomSize, height: zoomSize, maxWidth: '100%', imageRendering: 'pixelated' }}
          />
        </div>
      </div>

    </article>
  );
}

function ReadinessSummary({ result, normalized }: { result: SmallSizeTestResult | null; normalized: LogoTestResult | null }) {
  if (!result || !normalized) {
    return (
      <section aria-labelledby="small-size-readiness-title" className="mt-5 border-y border-[#DCD5C9] bg-[#F8F6F1] px-4 py-5 sm:px-6">
        <h4 id="small-size-readiness-title" className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">Small-size Readiness</h4>
        <p className="mt-2 text-lg font-semibold text-graphite-ink">Not assessed</p>
        <p className="mt-2 text-xs leading-5 text-muted-foreground">Generate the four size previews and run the visual analysis to receive a readiness finding.</p>
      </section>
    );
  }

  const needsReview = result.confidence < 0.6;
  const overall = STATUS_STYLE[normalized.overallStatus];
  const passed = needsReview ? [] : normalized.items.filter((item) => item.status === 'pass');
  const attention = needsReview ? [] : normalized.items.filter((item) => item.status !== 'pass');

  return (
    <section aria-labelledby="small-size-readiness-title" className="mt-5 border-y border-[#DCD5C9] bg-[#F8F6F1] px-4 py-5 sm:px-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h4 id="small-size-readiness-title" className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
            Small-size Readiness
          </h4>
          <p className="mt-2 text-lg font-semibold text-graphite-ink">
            {needsReview ? 'Needs review' : normalized.overallStatus === 'pass' ? 'Good at small sizes' : normalized.overallStatus === 'warning' ? 'Good with improvements' : 'Needs a compact version'}
          </p>
        </div>
        {needsReview ? (
          <span className="inline-flex min-h-7 items-center border border-[#D8A34D] px-3 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#8A5707]">
            Needs review
          </span>
        ) : (
          <span className={`inline-flex min-h-7 items-center px-3 text-[10px] font-semibold uppercase tracking-[0.14em] ${overall.color} ${overall.background}`}>
            {overall.label}
          </span>
        )}
      </div>
      <p className="mt-3 max-w-3xl text-xs leading-5 text-graphite-ink">
        {needsReview
          ? 'The visual assessment is uncertain. Review the previews; no pass or fail judgment is being assigned.'
          : result.summary}
      </p>
      {!needsReview && (
        <div className="mt-5 grid gap-4 border-t border-[#E9E2D5] pt-4 sm:grid-cols-2">
          <div>
            <h5 className="text-[9px] font-semibold uppercase tracking-[0.14em] text-[#39724B]">Passed</h5>
            <p className="mt-1 text-xs leading-5 text-graphite-ink">{passed.length ? passed.map((item) => item.name).join(' · ') : 'None'}</p>
          </div>
          <div>
            <h5 className="text-[9px] font-semibold uppercase tracking-[0.14em] text-[#A55C08]">Needs Attention</h5>
            <p className="mt-1 text-xs leading-5 text-graphite-ink">{attention.length ? attention.map((item) => item.name).join(' · ') : 'None'}</p>
          </div>
        </div>
      )}
      <p className="mt-4 border-t border-[#E9E2D5] pt-3 text-[10px] leading-5 text-muted-foreground">
        AI visual assessment · {result.confidence >= 0.8 ? 'High' : result.confidence >= 0.6 ? 'Moderate' : 'Low'} confidence. We consider all four sizes together: one size may need a compact version while the logo still works overall; issues across several sizes may call for broader changes.
      </p>
    </section>
  );
}

function FindingReport({
  result,
  normalized,
  originalPreview,
  previewWidth,
  previewHeight,
  variants,
}: {
  result: SmallSizeTestResult;
  normalized: LogoTestResult;
  originalPreview: string;
  previewWidth: number;
  previewHeight: number;
  variants: Record<`size_${LogoSmallSize}`, string>;
}) {
  if (result.confidence < 0.6) return null;
  const affected = [...normalized.items].reverse().find((item) => item.status !== 'pass');
  if (!affected) return (
    <section aria-labelledby="recommended-fix-title" className="mt-6 border-t border-[#E9E2D5] pt-4">
      <h4 id="recommended-fix-title" className="text-[10px] font-semibold uppercase tracking-[0.14em] text-graphite-ink">Recommended Fix</h4>
      <p className="mt-2 text-xs leading-5 text-graphite-ink">No small-size changes are currently indicated. {result.recommendation}</p>
    </section>
  );

  const affectedSize = Number(affected.name.replace(/px$/, '')) as LogoSmallSize;
  const impact = /wordmark|text|letter|type|readab/i.test(affected.issue ?? '')
    ? 'Small UI placements may not have enough room to display the full wordmark clearly.'
    : 'At this size, fewer pixels make it harder to keep the logo’s key shapes visually separate.';
  const variant = variants[`size_${affectedSize}` as `size_${LogoSmallSize}`];

  return (
    <section aria-labelledby="recommended-fix-title" className="mt-6 border-t border-[#E9E2D5] pt-4">
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)] lg:items-center">
        <div>
          <p className="text-[9px] font-semibold uppercase tracking-[0.14em] text-solar-amber">Most affected area · {affectedSize}px</p>
          <h4 id="recommended-fix-title" className="mt-2 text-sm font-semibold text-graphite-ink">Recommended Fix</h4>
          <CompleteGuidanceBlock guidance={{ ...getCompleteGuidance('small_size', affected.status, affected.issue, affected.recommendation ?? result.recommendation), impact }} />
        </div>
        <div className="grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-3 border-t border-[#E9E2D5] pt-4 lg:border-l lg:border-t-0 lg:pl-6 lg:pt-0">
          <div className="min-w-0 text-center">
            <p className="text-[9px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">Before · Original</p>
            <div className="mt-2 flex h-32 items-center justify-center bg-white p-2">
              <Image src={originalPreview} alt="Before: original uploaded logo" width={previewWidth} height={previewHeight} unoptimized className="block object-contain" style={{ width: 'auto', height: 'auto', maxWidth: '100%', maxHeight: 112 }} />
            </div>
          </div>
          <span aria-hidden="true" className="text-sm text-muted-foreground">→</span>
          <div className="min-w-0 text-center">
            <p className="text-[9px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">After · {affectedSize}px</p>
            <div className="mt-2 flex h-32 flex-col items-center justify-center gap-2 bg-white p-2">
              <Image src={variant} alt={`After: logo rasterized at ${affectedSize} by ${affectedSize} pixels, shown at actual size`} width={affectedSize} height={affectedSize} unoptimized className="block shrink-0 object-contain" style={{ width: affectedSize, height: affectedSize, maxWidth: 'none' }} />
              <Image src={variant} alt={`Magnified ${affectedSize}px logo for comparison`} width={affectedSize} height={affectedSize} unoptimized className="block shrink-0 object-contain" style={{ width: 64, height: 64, imageRendering: 'pixelated' }} />
            </div>
          </div>
        </div>
      </div>

    </section>
  );
}

export function SmallSizeTest({
  originalPreview,
  sourceWidth,
  sourceHeight,
  originalVariants,
  previewWidth,
  previewHeight,
  onStatusChange,
}: SmallSizeTestProps) {
  const [analysis, setAnalysis] = useState<SmallSizeTestResult | null>(null);
  const [analysisError, setAnalysisError] = useState<SmallSizeApiErrorState | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [contactSheet, setContactSheet] = useState<string | null>(null);
  const controllerRef = useRef<AbortController | null>(null);
  const normalizedAnalysis = analysis ? normalizeSmallSizeResult(analysis) : null;
  const findings = analysis && analysis.confidence >= 0.6 ? analysis.sizes : [];

  useEffect(() => () => controllerRef.current?.abort(), []);

  const analyze = async () => {
    if (isAnalyzing) return;
    const controller = new AbortController();
    let didTimeout = false;
    const timeoutId = window.setTimeout(() => {
      didTimeout = true;
      controller.abort();
    }, 35_000);
    controllerRef.current = controller;
    setIsAnalyzing(true);
    setAnalysis(null);
    setAnalysisError(null);

    try {
      const sheet = contactSheet ?? await createSmallSizeContactSheet(originalPreview, originalVariants);
      setContactSheet(sheet);
      const response = await fetch('/api/logo-check/small-size', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ contact_sheet: sheet }),
        signal: controller.signal,
      });

      let payload: unknown;
      try {
        payload = await response.json();
      } catch {
        throw new SmallSizeRequestError(
          'The analysis service returned an unreadable response. Please retry.',
          'RESPONSE_JSON_INVALID',
          true,
        );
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
        throw new SmallSizeRequestError(message, code, retryable);
      }

      const parsed = SmallSizeTestResultSchema.safeParse(payload.data);
      if (!parsed.success) {
        throw new SmallSizeRequestError(
          'The analysis response did not match the required result structure. Please retry.',
          'RESPONSE_SCHEMA_INVALID',
          true,
        );
      }
      setAnalysis(parsed.data);
      onStatusChange?.(parsed.data.overall_status);
    } catch (caught) {
      if (caught instanceof DOMException && caught.name === 'AbortError') {
        if (didTimeout) {
          setAnalysisError({
            code: 'API_TIMEOUT',
            message: 'Analysis failed. Retry.',
            retryable: true,
          });
        }
        return;
      }
      if (caught instanceof SmallSizeRequestError) {
        setAnalysisError({ code: caught.code, message: caught.message, retryable: caught.retryable });
      } else {
        setAnalysisError({
          code: 'ANALYSIS_UNAVAILABLE',
          message: caught instanceof Error
            ? `${caught.message} Your logo remains ungraded; please retry.`
            : 'The analysis service could not be reached. Your logo remains ungraded; please retry.',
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

  return (
    <section aria-labelledby="small-size-test-title" className="mt-7 border-y border-[#DCD5C9] py-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-solar-amber">01 — Small-size &amp; Favicon</p>
          <h3 id="small-size-test-title" className="mt-1 text-lg font-semibold text-graphite-ink">
            Does your logo stay recognizable as it gets smaller?
          </h3>
        </div>
        <p className="text-[10px] leading-5 text-muted-foreground">Four fixed sizes · PNG variants generated in your browser</p>
      </div>

      <ReadinessSummary result={analysis} normalized={normalizedAnalysis} />

      <div className="mt-5 grid gap-4 border-t border-[#E9E2D5] py-4 sm:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] sm:items-center sm:gap-6">
        <div>
          <p className="text-[9px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">Original Logo</p>
          <p className="mt-1 text-xs leading-5 text-graphite-ink">Source file · {sourceWidth} × {sourceHeight}px</p>
        </div>
        <div className="flex min-h-28 items-center justify-center bg-white p-3">
          <Image
            src={originalPreview}
            alt="Original uploaded logo"
            width={previewWidth}
            height={previewHeight}
            unoptimized
            className="block object-contain"
            style={{ width: 'auto', height: 'auto', maxWidth: '100%', maxHeight: 144 }}
          />
        </div>
      </div>

      <div className="grid grid-cols-2 divide-x divide-y divide-[#E9E2D5] border-y border-[#E9E2D5] md:grid-cols-4">
        {SMALL_SIZE_TEST_SIZES.map((size) => {
          const variantId = `size_${size}` as const;
          const finding = findings.find((item) => item.size === size) ?? null;
          return <SizePreview key={size} size={size} src={originalVariants[variantId]} finding={finding} needsReview={Boolean(analysis && analysis.confidence < 0.6)} />;
        })}
      </div>

      <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-xl text-[10px] leading-5 text-muted-foreground">
          The labeled contact sheet (original + 128/64/32/16px variants) is sent for AI review after you choose Analyze. No separate original-file upload or server-side storage.
        </p>
        <button
          type="button"
          onClick={() => void analyze()}
          disabled={isAnalyzing || (analysisError !== null && !analysisError.retryable)}
          className="inline-flex min-h-11 shrink-0 items-center justify-center border border-[#27272A] px-4 py-2 text-xs font-semibold text-graphite-ink transition-colors hover:bg-[#27272A] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-solar-amber focus-visible:ring-offset-2 disabled:cursor-wait disabled:opacity-60"
        >
          {isAnalyzing
            ? 'Analyzing four sizes…'
            : analysisError
              ? 'Retry analysis'
              : analysis
                ? 'Analyze again'
                : 'Analyze size variants'}
        </button>
      </div>

      <p className="mt-2 text-[10px] leading-5 text-muted-foreground" aria-live="polite">
        {isAnalyzing
          ? 'Preparing the labeled contact sheet and requesting a structured visual assessment.'
          : analysis
            ? 'Analysis complete. Your original upload remains in this browser.'
            : 'No AI result is shown until you run the analysis.'}
      </p>

      {analysisError && (
        <div role="alert" className="mt-4 border-l-2 border-[#A33D35] bg-[#FBEDEA] px-3 py-2 text-xs leading-5 text-[#7F2D27]">
          <p>{analysisError.message}</p>
          {!analysisError.retryable && (
            <p className="mt-1 text-[10px]">Error code: {analysisError.code}</p>
          )}
        </div>
      )}

      {analysis && normalizedAnalysis && (
        <FindingReport
          result={analysis}
          normalized={normalizedAnalysis}
          originalPreview={originalPreview}
          previewWidth={previewWidth}
          previewHeight={previewHeight}
          variants={originalVariants}
        />
      )}
    </section>
  );
}

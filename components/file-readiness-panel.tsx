'use client';

import { useState } from 'react';
import type { LogoImagePreprocessing } from '@/lib/logo-check/image-pipeline';

import { SmallSizeTest } from '@/components/small-size-test';
import { BackgroundReadinessTest } from '@/components/background-readiness-test';
import { MonochromeTest } from '@/components/monochrome-test';
import { SocialAvatarTest } from '@/components/social-avatar-test';
import { WebsiteHeaderTest } from '@/components/website-header-test';
import { FIXED_BACKGROUND_LABEL } from '@/lib/logo-check/background-readiness';
import { testCanRun, type LogoCheckStatus } from '@/lib/logo-check/types';
import { ReviewFeedback } from '@/components/review-feedback';

interface FileReadinessPanelProps {
  result: LogoImagePreprocessing;
  assetMode: 'original' | 'prepared';
}

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export function FileReadinessPanel({ result, assetMode }: FileReadinessPanelProps) {
  const [liveStatuses, setLiveStatuses] = useState<Record<string, 'pass' | 'warning' | 'fail'>>({});
  const updateLiveStatus = (type: string) => (status: 'pass' | 'warning' | 'fail') => setLiveStatuses((current) => ({ ...current, [type]: status }));
  const fileTest = result.initial_test_results.find((test) => test.test_type === 'file_resolution');
  const testByType = (type: string) => result.initial_test_results.find((test) => test.test_type === type);
  const displayStatus = (type: string): LogoCheckStatus | null => liveStatuses[type] ?? testByType(type)?.status ?? null;
  const completedTests = result.initial_test_results.filter((test) => test.execution_state === 'completed');
  const issueTests = completedTests.filter((test) => displayStatus(test.test_type) !== 'pass');
  const recommendations = completedTests.flatMap((test) => test.recommendation ? [{ type: test.test_type, text: test.recommendation }] : []);
  const paddingTest = result.initial_test_results.find((test) => test.test_type === 'safe_area_padding');
  const backgroundTest = result.initial_test_results.find((test) => test.test_type === 'background_readiness');
  const monochromeTest = result.initial_test_results.find((test) => test.test_type === 'monochrome');
  const selectedAssetHasTransparency = assetMode === 'prepared'
    ? result.prepared_asset.transparency !== 'none'
    : result.metadata.has_transparency;
  const backgroundAssetReady = Boolean(backgroundTest) && testCanRun('background_readiness', { hasTransparency: selectedAssetHasTransparency });
  const fileEvidence = fileTest?.evidence ?? [];
  const fileAssetItems = [
    ...fileEvidence,
    {
      label: 'Transparent padding',
      status: paddingTest?.execution_state === 'completed' ? (paddingTest.status ?? 'warning' as const) : 'pass' as const,
      severity: paddingTest?.execution_state === 'completed' ? (paddingTest.severity ?? 'low' as const) : 'low' as const,
      issue_summary: paddingTest?.execution_state === 'completed' ? paddingTest.issue_summary : null,
      recommendation: paddingTest?.execution_state === 'completed' ? paddingTest.recommendation : null,
    },
  ];
  const warningCount = fileAssetItems.filter((item) => item.status === 'warning' || item.status === 'fail').length;
  const statusLabel = (status: 'pass' | 'warning' | 'fail') => status === 'pass' ? 'PASS' : status === 'warning' ? 'WARNING' : 'FAIL';

  const metadataRows = [
    { label: 'MIME type', value: result.metadata.mime_type },
    { label: 'File size', value: formatBytes(result.metadata.file_size) },
    { label: 'Source dimensions', value: `${result.metadata.width} × ${result.metadata.height} px` },
    { label: 'Asset type', value: result.metadata.is_vector ? 'Vector asset' : 'Raster-only asset' },
    { label: 'Original transparency', value: result.metadata.has_transparency ? 'Transparent background detected' : FIXED_BACKGROUND_LABEL },
    { label: 'Testing asset', value: assetMode === 'prepared'
      ? (result.prepared_asset.transparency !== 'none' ? 'Prepared transparent asset' : 'Prepared asset · transparency not confirmed')
      : 'Original uploaded asset' },
  ];

  return (
    <section aria-labelledby="file-readiness-title" className="mt-5 border-y border-[#E9E2D5] py-5">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-solar-amber">Readiness results</p>
          <h3 id="file-readiness-title" className="mt-1 text-base font-semibold text-graphite-ink">
            Complete Logo Check
          </h3>
        </div>
        <p className={`text-xs font-semibold ${warningCount ? 'text-warning-orange' : 'text-success-green'}`} aria-live="polite">
          {warningCount ? `${warningCount} item${warningCount === 1 ? '' : 's'} to review` : 'File checks complete'}
        </p>
      </div>

      <SmallSizeTest
        originalPreview={result.original_preview}
        sourceWidth={result.metadata.width}
        sourceHeight={result.metadata.height}
        previewWidth={result.metadata.working_width}
        previewHeight={result.metadata.working_height}
        originalVariants={assetMode === 'prepared'
          ? {
              size_128: result.variants.size_128,
              size_64: result.variants.size_64,
              size_32: result.variants.size_32,
              size_16: result.variants.size_16,
            }
          : result.original_small_size_variants}
        onStatusChange={updateLiveStatus('small_size')}
      />
      {backgroundTest && <BackgroundReadinessTest originalPreview={result.original_preview} variants={result.variants} preparedAsset={result.prepared_asset} assetMode={assetMode} result={backgroundTest} assetReady={backgroundAssetReady} />}
      {monochromeTest && <MonochromeTest originalPreview={result.original_preview} variants={{ grayscale: result.variants.grayscale }} result={monochromeTest} assetReady={selectedAssetHasTransparency} />}
      <SocialAvatarTest originalPreview={result.original_preview} preparedAsset={result.prepared_asset} assetMode={assetMode} onStatusChange={updateLiveStatus('social_avatar')} />
      <WebsiteHeaderTest originalPreview={result.original_preview} preparedAsset={result.prepared_asset} onStatusChange={updateLiveStatus('website_header')} />

      <dl className="mt-4 grid grid-cols-2 gap-x-4 gap-y-3 sm:grid-cols-3 lg:grid-cols-5">
        {metadataRows.map((row) => (
          <div key={row.label} className="min-w-0">
            <dt className="text-[10px] font-medium uppercase tracking-[0.12em] text-muted-foreground">{row.label}</dt>
            <dd className="mt-1 break-words text-xs font-medium text-graphite-ink">{row.value}</dd>
          </div>
        ))}
      </dl>

      <section aria-labelledby="file-asset-readiness-title" className="mt-6 border-t border-[#E9E2D5] pt-5">
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-solar-amber">06 — File &amp; Asset Readiness</p>
            <h4 id="file-asset-readiness-title" className="mt-1 text-base font-semibold text-graphite-ink">Delivery and deployment readiness</h4>
          </div>
          <span className={`px-2 py-1 text-[9px] font-semibold uppercase tracking-[0.1em] ${warningCount ? 'bg-[#FFF4E3] text-[#A55C08]' : 'bg-[#EDF5EE] text-[#39724B]'}`}>
            {warningCount ? `${warningCount} to review` : 'PASS'}
          </span>
        </div>
        <div className="mt-4 divide-y divide-[#E9E2D5] border-y border-[#E9E2D5]">
          {fileAssetItems.map((item) => (
            <article key={item.label} className="grid gap-2 py-4 sm:grid-cols-[minmax(0,0.8fr)_auto_minmax(0,1.6fr)] sm:items-start sm:gap-4">
              <div>
                <h5 className="text-xs font-semibold text-graphite-ink">{item.label}</h5>
                <p className="mt-1 text-[11px] leading-5 text-muted-foreground">
                  {item.label === 'Resolution' ? `${result.metadata.width} × ${result.metadata.height}px actual source dimensions` : item.label === 'File format' ? `${result.metadata.mime_type} · ${result.metadata.original_filename}` : item.label === 'Raster vs vector' ? (result.metadata.is_vector ? 'Vector asset · scales without raster loss' : 'Raster asset · usable digitally, not infinitely scalable') : item.label === 'Transparency' ? (result.metadata.has_transparency ? 'Alpha transparency detected' : 'No alpha transparency detected') : item.label === 'File size' ? formatBytes(result.metadata.file_size) : result.asset_padding ? `${Math.round(result.asset_padding.visible_width_ratio * 100)}% width × ${Math.round(result.asset_padding.visible_height_ratio * 100)}% height occupied` : 'Transparent bounds unavailable for this opaque asset'}
                </p>
              </div>
              <span className={`w-fit whitespace-nowrap px-2 py-1 text-[9px] font-semibold uppercase tracking-[0.1em] ${item.status === 'pass' ? 'bg-[#EDF5EE] text-[#39724B]' : item.status === 'warning' ? 'bg-[#FFF4E3] text-[#A55C08]' : 'bg-[#FBEDEA] text-[#A33D35]'}`}>{statusLabel(item.status)}</span>
              <div>
                <p className="text-xs leading-5 text-graphite-ink">{item.issue_summary ?? 'No issue detected from the uploaded file.'}</p>
                {item.recommendation && <p className="mt-1 text-xs leading-5 text-muted-foreground"><span className="font-semibold text-graphite-ink">Recommendation:</span> {item.recommendation}</p>}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section aria-labelledby="final-report-title" className="mt-6 border-t border-[#E9E2D5] pt-5">
        <p className="text-[10px] font-semibold uppercase tracking-[0.15em] text-solar-amber">Logo Readiness Final Report</p>
        <h4 id="final-report-title" className="mt-1 text-base font-semibold text-graphite-ink">All six real-world checks</h4>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[['01 — Small-size & Favicon', 'small_size'], ['02 — Background Compatibility', 'background_readiness'], ['03 — Grayscale Readiness', 'monochrome'], ['04 — Social Avatar', 'social_avatar'], ['05 — Website Header', 'website_header'], ['06 — File & Asset Readiness', 'file_resolution']].map(([label, type]) => {
            const test = type === 'file_resolution' ? fileTest : testByType(type);
            const status = displayStatus(type);
            const statusText = status ? statusLabel(status) : 'NOT TESTED';
            return <article key={type} className="border-t border-[#E9E2D5] pt-3"><div className="flex items-start justify-between gap-2"><h5 className="text-xs font-semibold text-graphite-ink">{label}</h5><span className={`px-2 py-1 text-[9px] font-semibold uppercase ${status === 'pass' ? 'bg-[#EDF5EE] text-[#39724B]' : status === 'warning' ? 'bg-[#FFF4E3] text-[#A55C08]' : status === 'fail' ? 'bg-[#FBEDEA] text-[#A33D35]' : 'bg-[#F4F4F5] text-[#71717A]'}`}>{statusText}</span></div><p className="mt-2 text-xs leading-5 text-muted-foreground">{test?.issue_summary ?? (status ? 'No issue detected from the deterministic result.' : 'This scenario has not been run yet; no readiness judgment is assigned.')}</p></article>;
          })}
        </div>
        <div className="mt-5 grid gap-5 border-t border-[#E9E2D5] pt-5 sm:grid-cols-2">
          <div><h5 className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#A33D35]">Issues Found</h5><ul className="mt-2 list-disc space-y-1 pl-4 text-xs leading-5 text-graphite-ink">{issueTests.map((test) => <li key={test.test_type}>{test.test_type}: {test.issue_summary ?? 'A warning or failure was detected in the completed result.'}</li>)}{issueTests.length === 0 && <li>{completedTests.length ? 'No issue found in the completed checks.' : 'No completed check has reported an issue.'}</li>}</ul></div>
          <div><h5 className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#39724B]">Recommendations</h5><ul className="mt-2 list-disc space-y-1 pl-4 text-xs leading-5 text-graphite-ink">{recommendations.map((item) => <li key={item.type}>{item.type}: {item.text}</li>)}{recommendations.length === 0 && <li>No recommendation is indicated by the completed results.</li>}</ul></div>
        </div>
      </section>

      <section aria-labelledby="launch-checklist-title" className="mt-6 border-t border-[#E9E2D5] pt-5">
        <div className="grid gap-6 sm:grid-cols-2">
          <div>
            <h4 id="launch-checklist-title" className="text-[10px] font-semibold uppercase tracking-[0.15em] text-muted-foreground">Before You Launch</h4>
            <ul className="mt-3 list-disc space-y-2 pl-4 text-xs leading-5 text-graphite-ink">
              {issueTests.length === 0 && completedTests.length === result.initial_test_results.filter((test) => test.execution_state !== 'pending').length && <li>Keep the current tested asset in the approved export set.</li>}
              {issueTests.length > 0 && <>
                {backgroundTest?.status && backgroundTest.status !== 'pass' && <li>Prepare and retest the background-compatible variant.</li>}
                {monochromeTest?.status && monochromeTest.status !== 'pass' && <li>Prepare and retest the grayscale or one-color variant.</li>}
                {fileAssetItems.filter((item) => item.status !== 'pass').map((item) => <li key={`launch-${item.label}`}>Resolve the {item.label.toLowerCase()} finding and retest the export.</li>)}
                <li>Resolve every FAIL/WARNING above and repeat the affected scenario checks.</li>
              </>}
            </ul>
          </div>
          <div>
            <h4 className="text-[10px] font-semibold uppercase tracking-[0.15em] text-muted-foreground">What You Still Need</h4>
            <ul className="mt-3 list-disc space-y-2 pl-4 text-xs leading-5 text-graphite-ink">
              {issueTests.length === 0 && completedTests.length === result.initial_test_results.filter((test) => test.execution_state !== 'pending').length && <li>No additional logo variants are indicated by the completed checks.</li>}
              {issueTests.length > 0 && <>
                {backgroundTest?.status && backgroundTest.status !== 'pass' && <li>Dark-background / reversed variant</li>}
                {monochromeTest?.status && monochromeTest.status !== 'pass' && <li>Grayscale or one-color variant</li>}
                {fileAssetItems.filter((item) => item.status !== 'pass').map((item) => <li key={`need-${item.label}`}>{item.label} improvement or production export</li>)}
                <li>Updated exports for each failing or warning size and placement</li>
              </>}
            </ul>
          </div>
        </div>
      </section>
      <ReviewFeedback analysisId={typeof window !== 'undefined' ? new URLSearchParams(window.location.search).get('reportId') || 'complete-check' : 'complete-check'} toolName="Complete Logo Check" />

    </section>
  );
}

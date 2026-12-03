'use client';

import Image from 'next/image';
import { useState } from 'react';
import type { LogoCheckTestResult } from '@/lib/logo-check/types';
import { CompleteGuidanceBlock, getCompleteGuidance } from '@/components/complete-guidance';

interface Props { originalPreview: string; variants: { grayscale: string }; result: LogoCheckTestResult; assetReady: boolean; }
const statusStyle = { pass: 'bg-[#EDF5EE] text-[#39724B]', warning: 'bg-[#FFF4E3] text-[#A55C08]', fail: 'bg-[#FBEDEA] text-[#A33D35]' } as const;
type StatusValue = 'pass' | 'warning' | 'fail' | null;
function Status({ status }: { status: StatusValue }) { return <span className={`inline-flex min-h-6 items-center whitespace-nowrap px-2 text-[9px] font-semibold uppercase tracking-[0.12em] ${status ? statusStyle[status] : 'bg-[#F4F4F5] text-[#71717A]'}`}>{status ? status.toUpperCase() : 'WAITING'}</span>; }

type AiResult = { icon_recognition: 'pass' | 'warning' | 'fail'; wordmark_readability: 'pass' | 'warning' | 'fail'; internal_detail_contrast: 'pass' | 'warning' | 'fail'; summary: string };
function overallFromAi(ai: AiResult): 'pass' | 'warning' | 'fail' { if (ai.icon_recognition === 'fail' || ai.wordmark_readability === 'fail') return 'fail'; if (ai.icon_recognition === 'warning' || ai.wordmark_readability === 'warning' || ai.internal_detail_contrast !== 'pass') return 'warning'; return 'pass'; }

export function MonochromeTest({ originalPreview, variants, result, assetReady }: Props) {
  const applicable = assetReady && result.execution_state === 'completed';
  const [analysis, setAnalysis] = useState<AiResult | null>(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [analysisError, setAnalysisError] = useState<string | null>(null);
  const runAnalysis = async () => {
    if (!applicable || analyzing) return;
    setAnalyzing(true); setAnalysisError(null);
    try {
      const response = await fetch('/api/logo-check/grayscale-readiness', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ original: originalPreview, grayscale: variants.grayscale }) });
      const payload = await response.json() as { success?: boolean; data?: AiResult; error?: string };
      if (!response.ok || !payload.success || !payload.data) throw new Error(payload.error || 'The grayscale analysis could not be completed.');
      setAnalysis(payload.data);
    } catch (error) { setAnalysisError(error instanceof Error ? error.message : 'The grayscale analysis could not be completed.'); }
    finally { setAnalyzing(false); }
  };
  const overall = analysis ? overallFromAi(analysis) : result.status;
  return <section aria-labelledby="grayscale-readiness-title" className="mt-7 border-y border-[#DCD5C9] py-6">
    <div className="flex flex-wrap items-end justify-between gap-4"><div><p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-solar-amber">03 — GRAYSCALE READINESS</p><h3 id="grayscale-readiness-title" className="mt-1 text-lg font-semibold text-graphite-ink">Can your logo still work without color?</h3></div><p className="text-[10px] leading-5 text-muted-foreground">Local conversion · original alpha preserved</p></div>
    <p className="mt-3 max-w-3xl text-xs leading-5 text-muted-foreground">Checks whether your logo remains recognizable when color information is removed.</p>
    {!applicable && <div role="status" className="mt-5 border-l-2 border-[#A55C08] bg-[#FFF9ED] px-4 py-3"><p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#8A5707]">WAITING FOR ASSET</p><p className="mt-1 text-xs leading-5 text-graphite-ink">A transparent testing asset is required for grayscale readiness.</p></div>}
    <div className="mt-5 grid max-w-2xl grid-cols-2 gap-x-3 gap-y-5 sm:gap-x-4">{[{ label: 'ORIGINAL', src: originalPreview }, { label: 'GRAYSCALE', src: variants.grayscale }].map((card) => <figure key={card.label} className="min-w-0"><div className="aspect-[4/3] overflow-hidden border border-[#E9E2D5] bg-white p-2"><Image src={card.src} alt={`${card.label} logo preview`} width={320} height={240} unoptimized className="block h-full w-full object-contain" /></div><figcaption className="mt-2 whitespace-nowrap text-[9px] font-semibold uppercase tracking-[0.1em] text-muted-foreground">{card.label}</figcaption></figure>)}</div>
    {applicable && <div className="mt-5 border-t border-[#E9E2D5] pt-4"><button type="button" onClick={() => void runAnalysis()} disabled={analyzing} className="min-h-11 border border-[#27272A] px-4 py-2 text-xs font-semibold text-graphite-ink hover:bg-[#27272A] hover:text-white disabled:opacity-60">{analyzing ? 'Analyzing grayscale…' : analysis ? 'Analyze again' : 'Review grayscale with AI'}</button>{analysisError && <p role="alert" className="mt-2 text-xs text-[#A33D35]">{analysisError}</p>}</div>}
    {applicable && <section aria-labelledby="grayscale-result-title" className="mt-5 border-y border-[#E9E2D5] bg-[#F8F6F1] px-4 py-4 sm:px-5"><div className="flex flex-wrap items-start justify-between gap-3"><div><h4 id="grayscale-result-title" className="text-[10px] font-semibold uppercase tracking-[0.15em] text-muted-foreground">GRAYSCALE READINESS</h4><p className="mt-2 text-sm font-semibold text-graphite-ink">{overall === 'pass' ? 'PASS' : overall === 'warning' ? 'WARNING' : 'FAIL'}</p></div><Status status={overall} /></div><p className="mt-3 text-xs leading-5 text-graphite-ink">{overall === 'pass' ? 'Your logo remains recognizable in grayscale. The icon and wordmark maintain sufficient contrast.' : overall === 'warning' ? 'The logo remains recognizable, but some internal details lose contrast without color.' : 'The logo relies heavily on color separation. Important elements become difficult to identify in grayscale.'}</p>{analysis?.summary && <p className="mt-2 text-xs leading-5 text-graphite-ink">{analysis.summary}</p>}<CompleteGuidanceBlock guidance={getCompleteGuidance('monochrome', overall ?? 'warning', overall === 'pass' ? null : analysis?.summary ?? 'Some elements lose separation when color is removed.', analysis?.summary ?? null)} /></section>}
  </section>;
}

'use client';

import { useCallback, useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { useSession } from 'next-auth/react';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { AlertCircle, ArrowLeft, Check, Loader2, Share2, TriangleAlert } from 'lucide-react';
import { analytics } from '@/lib/analytics';
import { QuickReviewConversion } from '@/components/quick-review-conversion';
import { ReviewFeedback, UserNeedsSurvey } from '@/components/review-feedback';

const DIMENSION_LABELS = {
  visual_clarity: 'Visual Clarity',
  composition_balance: 'Composition & Balance',
  color_contrast: 'Color & Contrast',
  distinctiveness: 'Distinctiveness',
} as const;
type DimensionKey = keyof typeof DIMENSION_LABELS;
type Status = 'strong' | 'good' | 'needs_attention';
interface FreeDimension { status: Status; summary: string }
interface FreeSuggestion {
  what_to_change: string;
  how_to_improve: string[];
  expected_result: string;
}
interface FreeReport {
  id: string;
  overall_score: number;
  overall_label?: Status;
  summary: string;
  dimensions: Record<DimensionKey, FreeDimension>;
  top_issue: string;
  suggestions: FreeSuggestion[];
  potential_risks: string[];
  logo_url?: string;
  created_at: string;
}
interface Entitlements {
  creditBalance: number;
  completeCheckCost: number;
  billingType: string;
  subscriptionStatus: string;
  finalReportEnabled: boolean;
}

function labelForScore(score: number): Status {
  if (score >= 80) return 'strong';
  if (score >= 60) return 'good';
  return 'needs_attention';
}
function titleCase(status: Status) { return status === 'needs_attention' ? 'Needs Attention' : status.charAt(0).toUpperCase() + status.slice(1); }
function statusClass(status: Status) {
  return status === 'strong' ? 'bg-emerald-50 text-emerald-700' : status === 'good' ? 'bg-[#FFF7E6] text-[#B45309]' : 'bg-rose-50 text-rose-700';
}
function uniqueStrings(values: string[]) {
  const seen = new Set<string>();
  return values.filter((value) => {
    const key = value.trim().toLowerCase().replace(/\s+/g, ' ');
    if (!key || seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

function normalizeSuggestions(values: unknown[]): FreeSuggestion[] {
  const completeCheckTerms = /icon[- ]only|social avatar|website header|favicon|dark[- ]background|reversed version|grayscale|one[- ]color|print version|svg master|export a vector/i;
  return values.flatMap((value): FreeSuggestion[] => {
    if (typeof value === 'string' && value.trim()) {
      if (completeCheckTerms.test(value)) return [];
      return [{
        what_to_change: value.trim(),
        how_to_improve: [value.trim(), 'Compare the revision with the current version at the same size.'],
        expected_result: 'The logo should communicate its main idea more clearly at a glance.',
      }];
    }
    if (!value || typeof value !== 'object') return [];
    const item = value as Partial<FreeSuggestion>;
    const steps = Array.isArray(item.how_to_improve)
      ? item.how_to_improve.filter((step): step is string => typeof step === 'string' && step.trim().length > 0).map((step) => step.trim()).slice(0, 3)
      : [];
    if (typeof item.what_to_change !== 'string' || !item.what_to_change.trim() || steps.length < 2 || typeof item.expected_result !== 'string' || !item.expected_result.trim()) return [];
    const normalized = { what_to_change: item.what_to_change.trim(), how_to_improve: steps, expected_result: item.expected_result.trim() };
    return completeCheckTerms.test([normalized.what_to_change, ...normalized.how_to_improve, normalized.expected_result].join(' ')) ? [] : [normalized];
  }).slice(0, 3);
}

export default function ReportPage() {
  const params = useParams();
  const { data: session } = useSession();
  const [result, setResult] = useState<FreeReport | null>(null);
  const [entitlements, setEntitlements] = useState<Entitlements | null>(null);
  const [loading, setLoading] = useState(true);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const reportId = typeof params.id === 'string' ? params.id : Array.isArray(params.id) ? params.id[0] : undefined;

  const fetchReport = useCallback(async () => {
    if (!reportId) { setError('Unable to load analysis report.'); setLoading(false); return; }
    try {
      const sessionReport = window.sessionStorage.getItem(`logo-review:${reportId}`);
      const payload = (sessionReport ? JSON.parse(sessionReport) : (await (async () => {
        const response = await fetch(`/api/report/${reportId}`);
        if (!response.ok) throw new Error('Report not found');
        const body = await response.json() as unknown as { data: FreeReport };
        return body.data;
      })())) as FreeReport;
      if (!payload?.dimensions?.visual_clarity) throw new Error('This report uses an older format. Please run a new review.');
      const normalized: FreeReport = {
        ...payload,
        overall_label: payload.overall_label || labelForScore(Number(payload.overall_score) || 0),
        suggestions: normalizeSuggestions(Array.isArray(payload.suggestions) ? payload.suggestions : []),
        potential_risks: uniqueStrings(Array.isArray(payload.potential_risks) ? payload.potential_risks.filter((value): value is string => typeof value === 'string') : []),
      };
      setResult(normalized);
      analytics.trackViewReport(reportId, normalized.overall_score);
    } catch { setError('Unable to load analysis report. It may have expired or uses an older format.'); }
    finally { setLoading(false); }
  }, [reportId]);

  // The report loader intentionally hydrates client state from sessionStorage/API.
  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => { fetchReport(); }, [fetchReport]);
  useEffect(() => {
    if (!session?.user) return;
    void (async () => {
      try {
        const response = await fetch('/api/account/entitlements');
        if (!response.ok) return;
        const payload = await response.json() as unknown as { success?: boolean; data?: Entitlements };
        if (payload.success && payload.data) setEntitlements(payload.data);
      } catch { /* Entitlements are optional for rendering the report. */ }
    })();
  }, [session?.user]);

  const handleShare = async () => {
    if (!reportId) return;
    const shareUrl = `${window.location.origin}/share/${reportId}`;
    analytics.trackShareClick();
    try {
      if (navigator.share) { await navigator.share({ title: 'Logo Review Report', text: 'Review the design risks in this logo.', url: shareUrl }); analytics.trackShareCopy(reportId); return; }
      await navigator.clipboard.writeText(shareUrl); analytics.trackShareCopy(reportId); setCopied(true); window.setTimeout(() => setCopied(false), 2000);
    } catch (shareError) { if (shareError instanceof Error && shareError.name !== 'AbortError') prompt('Copy this link to share your report:', shareUrl); }
  };

  if (loading) return <div className="flex min-h-screen flex-col"><Header /><main className="flex flex-1 items-center justify-center"><div className="text-center"><Loader2 className="mx-auto mb-4 h-12 w-12 animate-spin text-[#D97706]" /><p className="text-lg text-muted-foreground">Loading analysis report...</p></div></main><Footer /></div>;
  if (error || !result) return <div className="flex min-h-screen flex-col"><Header /><main className="flex flex-1 items-center justify-center"><div className="max-w-md px-4 text-center"><AlertCircle className="mx-auto mb-4 h-16 w-16 text-red-700" /><h2 className="mb-2 text-2xl font-bold text-graphite-ink">Report Not Found</h2><p className="mb-6 text-muted-foreground">{error || 'This report is unavailable.'}</p><Link href="/" className="inline-flex items-center gap-2 text-[#D97706] hover:underline"><ArrowLeft className="h-4 w-4" />Back to Home</Link></div></main><Footer /></div>;

  const scoreLabel = result.overall_label || labelForScore(result.overall_score);
  const ctaLabel = !session ? 'Run Complete Logo Check — $2.99' : entitlements?.creditBalance && entitlements.creditBalance >= (entitlements.completeCheckCost || 40) ? 'Run Complete Logo Check' : entitlements?.finalReportEnabled ? 'Run Complete Logo Check' : 'View Complete Logo Check Options';

  return (
    <div className="flex min-h-screen flex-col bg-[#F7F4EE]"><Header /><main className="flex-1 py-10 md:py-16"><div className="container mx-auto max-w-[1120px] px-4 sm:px-6">
      <Link href="/" className="mb-7 inline-flex min-h-11 items-center gap-2 text-sm font-medium text-zinc-600 transition-colors hover:text-[#D97706]"><ArrowLeft className="h-4 w-4" />Analyze another logo</Link>
      <article className="rounded-[24px] border border-[#E8E1D6] bg-[#FFFEFC] p-5 shadow-[0_2px_8px_rgba(24,24,27,.025),0_24px_70px_rgba(24,24,27,.08)] sm:p-8 md:p-12" aria-label="Free Logo Review report">
        <div className="mb-8 flex min-h-[170px] items-center justify-center rounded-2xl border border-[#E8E1D6] bg-[#FBF8F2] p-8">{result.logo_url ? <img src={result.logo_url} alt="Logo under review" className="max-h-44 max-w-full object-contain" /> : <span className="text-sm text-zinc-500">Uploaded logo</span>}</div>

        <section aria-labelledby="overall-review-heading" className="border-b border-[#E8E1D6] pb-10"><p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#D97706]">Logo Review</p><div className="mt-4 flex flex-wrap items-end gap-x-4 gap-y-2"><h1 id="overall-review-heading" className="text-[60px] font-semibold leading-[0.9] tracking-[-0.055em] text-[#18181B]">{result.overall_score}<span className="ml-2 text-base font-normal tracking-normal text-zinc-500">/100</span></h1><span className={`mb-1 rounded-full px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.1em] ${statusClass(scoreLabel)}`}>{titleCase(scoreLabel)}</span></div><p className="mt-6 max-w-2xl text-lg leading-8 text-zinc-700">{result.summary}</p><p className="mt-4 text-xs font-medium uppercase tracking-[0.12em] text-zinc-500">Free Review identifies design risks. Real-world readiness is not tested here.</p></section>

        <QuickReviewConversion logoUrl={result.logo_url} reportId={reportId ?? ''} />
        <UserNeedsSurvey analysisId={reportId ?? ''} />

        <section aria-labelledby="dimensions-heading" className="pt-10"><div className="mb-6"><p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-zinc-500">01 — Design assessment</p><h2 id="dimensions-heading" className="mt-2 text-2xl font-semibold tracking-tight text-[#18181B]">Four design dimensions</h2></div><div className="grid gap-4 md:grid-cols-2">{(Object.keys(DIMENSION_LABELS) as DimensionKey[]).map((key) => { const dimension = result.dimensions[key]; return <article key={key} className="border-t border-[#E8E1D6] py-5"><div className="flex items-start justify-between gap-3"><h3 className="text-base font-semibold text-[#18181B]">{DIMENSION_LABELS[key]}</h3><span className={`shrink-0 rounded-full px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.08em] ${statusClass(dimension.status)}`}>{titleCase(dimension.status)}</span></div><p className="mt-3 text-sm leading-6 text-zinc-600">{dimension.summary}</p></article>; })}</div></section>

        <section aria-labelledby="top-issue-heading" className="mt-10 rounded-2xl border border-[#F1E6D3] bg-[#FFF9ED] px-5 py-6 sm:px-7"><p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#B45309]">02 — Priority</p><h2 id="top-issue-heading" className="mt-2 text-xl font-semibold tracking-tight text-[#18181B]">Top Issue</h2><p className="mt-3 text-base leading-7 text-zinc-700">{result.top_issue}</p></section>

        <section aria-labelledby="suggestions-heading" className="mt-12"><p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-zinc-500">03 — Design actions</p><h2 id="suggestions-heading" className="mt-2 text-2xl font-semibold tracking-tight text-[#18181B]">Actionable Suggestions</h2><div className="mt-5 divide-y divide-[#E8E1D6] border-y border-[#E8E1D6]">{result.suggestions.slice(0, 3).map((suggestion, index) => <article key={`${suggestion.what_to_change}-${index}`} className="py-6"><div className="flex gap-4"><span className="mt-0.5 text-sm font-semibold text-[#D97706]">0{index + 1}</span><div className="min-w-0 flex-1"><h3 className="text-base font-semibold text-[#18181B]">What to change</h3><p className="mt-2 text-sm leading-6 text-zinc-700">{suggestion.what_to_change}</p><h3 className="mt-5 text-base font-semibold text-[#18181B]">How to improve</h3><ol className="mt-2 list-decimal space-y-1 pl-5 text-sm leading-6 text-zinc-700">{suggestion.how_to_improve.map((step, stepIndex) => <li key={`${step}-${stepIndex}`}>{step}</li>)}</ol><h3 className="mt-5 text-base font-semibold text-[#18181B]">Expected result</h3><p className="mt-2 text-sm leading-6 text-zinc-700">{suggestion.expected_result}</p></div></div></article>)}</div></section>

        <section aria-labelledby="risks-heading" className="mt-12 border-t border-[#E8E1D6] pt-10"><p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-zinc-500">04 — Before launch</p><h2 id="risks-heading" className="mt-2 text-2xl font-semibold tracking-tight text-[#18181B]">Potential Real-world Risks</h2><p className="mt-3 max-w-2xl text-sm leading-6 text-zinc-600">These are cautious signals inferred from the design. They have not been verified in actual applications.</p><ul className="mt-5 space-y-4">{(result.potential_risks.length ? result.potential_risks : ['Real-world performance has not been verified yet.']).map((risk, index) => <li key={`${risk}-${index}`} className="flex items-start gap-3 text-sm leading-6 text-zinc-700"><TriangleAlert className="mt-1 h-4 w-4 shrink-0 text-[#D97706]" aria-hidden="true" />{risk}</li>)}</ul></section>

        <section aria-labelledby="not-tested-heading" className="mt-12 rounded-2xl bg-[#FBF8F2] px-5 py-7 sm:px-7"><p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-zinc-500">05 — Scope boundary</p><h2 id="not-tested-heading" className="mt-2 text-2xl font-semibold tracking-tight text-[#18181B]">Real-world readiness not tested yet</h2><ul className="mt-5 grid gap-3 text-sm text-zinc-700 sm:grid-cols-2"><li>○ Small Size &amp; Favicon</li><li>○ Background Compatibility</li><li>○ Grayscale</li><li>○ Social Avatar</li><li>○ Website Header</li><li>○ File &amp; Asset Readiness</li></ul></section>

        <section aria-labelledby="complete-check-heading" className="mt-12 rounded-2xl bg-[#18181B] px-5 py-8 text-white sm:px-8 md:py-10"><p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#FBBF24]">06 — Complete Logo Check</p><h2 id="complete-check-heading" className="mt-3 max-w-2xl text-2xl font-semibold tracking-tight sm:text-3xl">Is your logo actually ready to launch?</h2><p className="mt-4 max-w-xl text-sm leading-6 text-zinc-300">Run 6 real-world checks and get a clear Ready / Ready with Warnings / Not Ready result.</p><Link href="/tools/file-resolution-readiness" className="mt-7 inline-flex min-h-12 items-center justify-center rounded-xl bg-[#FBBF24] px-5 py-3 text-sm font-bold text-[#18181B] transition-colors hover:bg-[#FCD34D]">{ctaLabel}</Link><div className="mt-9 border-t border-white/15 pt-7"><h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-zinc-300">What you&apos;ll get</h3><ul className="mt-4 grid gap-3 text-sm text-zinc-200 sm:grid-cols-2"><li><Check className="mr-2 inline h-4 w-4 text-[#FBBF24]" />Real-world logo testing</li><li><Check className="mr-2 inline h-4 w-4 text-[#FBBF24]" />Logo Readiness result</li><li><Check className="mr-2 inline h-4 w-4 text-[#FBBF24]" />Before You Launch checklist</li><li><Check className="mr-2 inline h-4 w-4 text-[#FBBF24]" />What You Still Need</li><li><Check className="mr-2 inline h-4 w-4 text-[#FBBF24]" />Full report</li></ul></div></section>

        <ReviewFeedback analysisId={reportId ?? ''} toolName="Quick Logo Review" />

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-[#E8E1D6] pt-6"><p className="text-xs leading-5 text-zinc-500">Report valid for 7 days · Generated {new Date(result.created_at).toLocaleDateString()}</p><button onClick={handleShare} className="inline-flex min-h-11 items-center gap-2 rounded-md bg-[#18181B] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#27272A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B]"><Share2 className="h-4 w-4" />{copied ? 'Link copied' : 'Share report'}</button></div>
      </article>
    </div></main><Footer /></div>
  );
}

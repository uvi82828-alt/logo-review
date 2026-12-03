'use client';

import Link from 'next/link';

interface QuickReviewConversionProps {
  logoUrl?: string;
  reportId: string;
}

export function QuickReviewConversion({ logoUrl, reportId }: QuickReviewConversionProps) {
  const handleContinue = () => {
    if (logoUrl) window.sessionStorage.setItem(`logo-review:complete-source:${reportId}`, logoUrl);
  };

  return (
    <section aria-labelledby="quick-complete-conversion-title" className="mt-12 rounded-2xl border border-[#2D2D31] bg-[#18181B] p-5 text-white sm:p-8">
      <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
        <div>
          <h2 id="quick-complete-conversion-title" className="mt-3 text-2xl font-semibold tracking-tight">See your logo in real launch contexts</h2>
          <p className="mt-4 text-sm leading-6 text-zinc-300">Your free review covers design quality. These previews show the same uploaded logo in three practical placements before you run the real readiness checks.</p>
          <p className="mt-5 inline-flex rounded-full border border-[#FBBF24]/40 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#FCD34D]">Real-World Readiness: Not Yet Tested</p>
          <Link href={`/tools/file-resolution-readiness?from=quick&reportId=${encodeURIComponent(reportId)}`} onClick={handleContinue} className="mt-7 inline-flex min-h-12 w-full items-center justify-center rounded-xl bg-[#FBBF24] px-5 py-3 text-sm font-bold text-[#18181B] transition hover:bg-[#FCD34D] sm:w-auto">Check If My Logo Is Launch-Ready</Link>
          <p className="mt-3 text-[11px] leading-5 text-zinc-400">Uses the same uploaded file. The three previews are visual examples, not test results.</p>
        </div>
        <div className="grid grid-cols-3 gap-3" aria-label="Real-world logo previews">
          <Preview label="Favicon" className="aspect-square" logoUrl={logoUrl} />
          <Preview label="Social Avatar" className="aspect-square rounded-full" logoUrl={logoUrl} />
          <Preview label="Website Header" className="col-span-3 aspect-[3/1] sm:col-span-1 sm:aspect-square" logoUrl={logoUrl} />
        </div>
      </div>
    </section>
  );
}

function Preview({ label, className, logoUrl }: { label: string; className: string; logoUrl?: string }) {
  return <div className="min-w-0"><p className="mb-2 text-center text-[9px] font-semibold uppercase tracking-[0.1em] text-zinc-400">{label}</p><div className={`flex items-center justify-center overflow-hidden bg-white p-3 ${className}`}>{logoUrl ? <img src={logoUrl} alt={`${label} preview of the uploaded logo`} className="max-h-full max-w-full object-contain" /> : <span className="text-[10px] text-zinc-500">Logo preview unavailable</span>}</div></div>;
}

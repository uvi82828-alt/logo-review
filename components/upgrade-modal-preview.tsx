'use client';

import { useState } from 'react';
import Link from 'next/link';
import { X } from 'lucide-react';

export function UpgradeModalPreview() {
  const [open, setOpen] = useState(true);

  return (
    <main className="flex min-h-[calc(100vh-80px)] items-center justify-center bg-[#F7F4EE] px-4 py-12">
      <div className="w-full max-w-xl rounded-2xl border border-[#E9E2D5] bg-white p-8 text-center shadow-[0_18px_60px_rgba(55,42,22,0.14)] sm:p-12">
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-solar-amber">Permanent test entry</p>
        <h1 className="text-3xl font-semibold tracking-tight text-graphite-ink">Upgrade modal preview</h1>
        <p className="mx-auto mt-4 max-w-md text-sm leading-6 text-muted-foreground">
          This page is for testing the daily free limit upgrade experience. Opening it never consumes an analysis.
        </p>
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="mt-8 inline-flex min-h-12 items-center justify-center rounded-xl bg-solar-amber px-6 py-3 text-sm font-bold text-graphite-ink transition-colors hover:bg-solar-amber/90"
        >
          Open upgrade modal
        </button>
      </div>

      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-graphite-ink/45 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="preview-upgrade-modal-title"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setOpen(false);
          }}
        >
          <div className="relative w-full max-w-md rounded-2xl border border-[#E9E2D5] bg-[#FFFDF9] p-6 shadow-2xl sm:p-8">
            <button
              type="button"
              aria-label="Close upgrade dialog"
              title="Close"
              onClick={() => setOpen(false)}
              className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-[#F7F4EE] hover:text-foreground"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
            <div className="mb-5 pr-8">
              <p className="mb-2 text-xs font-semibold uppercase tracking-[0.16em] text-solar-amber">Daily limit reached</p>
              <h2 id="preview-upgrade-modal-title" className="text-2xl font-semibold tracking-tight text-graphite-ink">
                Keep reviewing your logos
              </h2>
              <p className="mt-3 text-sm leading-6 text-muted-foreground">
                You&apos;ve used your available Credits. Buy more Credits or choose a plan to continue analyzing logos.
              </p>
            </div>
            <div className="mb-6 space-y-3 rounded-xl bg-[#F7F4EE] p-4 text-left text-sm text-graphite-ink">
              <p><strong>Plus</strong> — unlimited quick reviews plus 10 detailed reviews each month.</p>
              <p><strong>Pro</strong> — unlimited quick and detailed reviews for ongoing brand work.</p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row-reverse">
              <Link
                href="/pricing"
                onClick={() => setOpen(false)}
                className="inline-flex min-h-12 flex-1 items-center justify-center rounded-xl bg-solar-amber px-5 py-3 text-center text-sm font-bold text-graphite-ink transition-colors hover:bg-solar-amber/90"
              >
                View plans and upgrade
              </Link>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="inline-flex min-h-12 flex-1 items-center justify-center rounded-xl border border-[#D9D0C2] px-5 py-3 text-sm font-semibold text-graphite-ink transition-colors hover:bg-[#F7F4EE]"
              >
                Try again tomorrow
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}

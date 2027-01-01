import type { Metadata } from 'next';
import Link from 'next/link';
import { Footer } from '@/components/footer';
import { Header } from '@/components/header';

export const metadata: Metadata = {
  title: 'Free Logo Checker | AI-Assisted Design Feedback',
  description: 'Check a logo with AI-assisted feedback on clarity, composition, color, and distinctiveness. Upload a JPG, PNG, or SVG for a structured design review.',
  alternates: { canonical: 'https://logoreview.org/tools/logo-checker' },
};

export default function LogoCheckerToolPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <section className="bg-[#FCFBF9] py-14 md:py-20">
          <div className="container">
            <div className="mx-auto max-w-4xl">
              <p className="mb-3 text-sm font-semibold uppercase tracking-[0.16em] text-[#B45309]">A practical first-pass logo review</p>
              <h1 className="max-w-3xl text-4xl font-bold leading-tight tracking-tight text-graphite-ink md:text-5xl">Check your logo’s design before you commit to it</h1>
              <p className="mt-6 max-w-3xl text-lg leading-8 text-muted-foreground">
                A logo checker can help you step back from a design and see what may need another look. Logo Review gives AI-assisted feedback on the submitted image: an overall score, observations about clarity, composition, color, and distinctiveness, and suggestions to consider. Use those findings alongside your brief and your own design judgment—not as an automatic verdict.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <Link href="/logo-checker" className="inline-flex min-h-12 items-center justify-center rounded-xl bg-[#18181B] px-6 py-3 text-center text-sm font-bold text-white transition-colors hover:bg-[#27272A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FBBF24] focus-visible:ring-offset-2">
                  Upload a logo for review <span aria-hidden="true" className="ml-2 text-[#FBBF24]">→</span>
                </Link>
                <span className="text-sm text-muted-foreground">JPG, PNG, or SVG · Up to 5MB</span>
              </div>
            </div>
          </div>
        </section>

        <section className="py-14 md:py-18" aria-labelledby="what-it-checks">
          <div className="container">
            <div className="mx-auto max-w-4xl">
              <h2 id="what-it-checks" className="text-2xl font-bold tracking-tight text-graphite-ink md:text-3xl">What the logo checker looks at</h2>
              <p className="mt-3 max-w-3xl leading-7 text-muted-foreground">The review focuses on visible design qualities in the image you provide. It can give you a structured starting point for a conversation about what is working and what to refine.</p>
              <div className="mt-7 grid gap-4 sm:grid-cols-2">
                <article className="rounded-2xl border border-border bg-card p-5 md:p-6">
                  <h3 className="text-lg font-semibold text-graphite-ink">Clarity</h3>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">Consider whether the main idea and important elements read clearly in the submitted artwork. If a wordmark or symbol feels crowded, that can suggest a useful point to inspect.</p>
                </article>
                <article className="rounded-2xl border border-border bg-card p-5 md:p-6">
                  <h3 className="text-lg font-semibold text-graphite-ink">Composition</h3>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">Look at how the visible parts are arranged and balanced. The feedback can help you notice hierarchy or spacing questions to compare against the logo’s intended role.</p>
                </article>
                <article className="rounded-2xl border border-border bg-card p-5 md:p-6">
                  <h3 className="text-lg font-semibold text-graphite-ink">Color</h3>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">Review observations about the palette and its use in the design. Treat them as prompts to consider your audience, brand context, and intended background.</p>
                </article>
                <article className="rounded-2xl border border-border bg-card p-5 md:p-6">
                  <h3 className="text-lg font-semibold text-graphite-ink">Distinctiveness</h3>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">Get design feedback about whether the mark feels visually recognizable. This is not a search for matching logos and does not establish originality or trademark availability.</p>
                </article>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-[#F7F4EE] py-14 md:py-18" aria-labelledby="when-to-use">
          <div className="container">
            <div className="mx-auto max-w-4xl">
              <h2 id="when-to-use" className="text-2xl font-bold tracking-tight text-graphite-ink md:text-3xl">When a logo check is useful</h2>
              <p className="mt-3 max-w-3xl leading-7 text-muted-foreground">Use a quick design review when you want another structured perspective before making a decision—not when you need legal clearance or proof that an asset will work in every production setting.</p>
              <div className="mt-7 grid gap-5 md:grid-cols-3">
                <article className="rounded-2xl border border-[#E8E1D6] bg-white p-5 md:p-6">
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#B45309]">Before a revision</p>
                  <h3 className="mt-3 text-lg font-semibold text-graphite-ink">Choose what to refine</h3>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">If a client or teammate asks for changes, use the observations to frame a focused discussion about clarity, layout, or color rather than making edits by guesswork.</p>
                </article>
                <article className="rounded-2xl border border-[#E8E1D6] bg-white p-5 md:p-6">
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#B45309]">While exploring directions</p>
                  <h3 className="mt-3 text-lg font-semibold text-graphite-ink">Compare design options</h3>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">Review candidate marks as a first pass, then compare the feedback with your brand brief and the needs of the people who will see the logo.</p>
                </article>
                <article className="rounded-2xl border border-[#E8E1D6] bg-white p-5 md:p-6">
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#B45309]">Before sharing a concept</p>
                  <h3 className="mt-3 text-lg font-semibold text-graphite-ink">Prepare useful questions</h3>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">Bring the score, observations, and suggestions into a review conversation. Decide which findings matter for the use case and which need a separate check.</p>
                </article>
              </div>
            </div>
          </div>
        </section>

        <section className="py-14 md:py-18" aria-labelledby="how-to-use">
          <div className="container">
            <div className="mx-auto max-w-4xl">
              <h2 id="how-to-use" className="text-2xl font-bold tracking-tight text-graphite-ink md:text-3xl">How to use the review</h2>
              <ol className="mt-6 grid gap-6 md:grid-cols-3">
                <li className="border-t border-border pt-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#B45309]">01 · Upload</p>
                  <h3 className="mt-2 font-semibold text-graphite-ink">Choose the logo image</h3>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">Open the review tool and submit a JPG, PNG, or SVG file up to 5MB.</p>
                </li>
                <li className="border-t border-border pt-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#B45309]">02 · Review</p>
                  <h3 className="mt-2 font-semibold text-graphite-ink">Read the findings together</h3>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">Look beyond the overall score to the observations and suggestions across the four design dimensions.</p>
                </li>
                <li className="border-t border-border pt-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#B45309]">03 · Decide</p>
                  <h3 className="mt-2 font-semibold text-graphite-ink">Choose a next step</h3>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">Check relevant findings against your brief, then decide whether to revise or seek a different kind of review.</p>
                </li>
              </ol>
              <div className="mt-9 rounded-2xl border border-[#E8E1D6] bg-[#FFFEFC] p-6 md:p-8">
                <h2 className="text-xl font-bold tracking-tight text-graphite-ink md:text-2xl">Know what this checker cannot tell you</h2>
                <p className="mt-3 text-sm leading-6 text-muted-foreground">AI-assisted design feedback is not a guarantee of quality, audience response, or commercial success. It does not verify originality, find similar marks, provide trademark clearance, or confirm print readiness and performance at every size or on every background. For those questions, use the appropriate specialist or a separate practical check.</p>
                <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
                  <Link href="/logo-checker" className="inline-flex min-h-12 items-center justify-center rounded-xl bg-[#18181B] px-6 py-3 text-center text-sm font-bold text-white transition-colors hover:bg-[#27272A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FBBF24] focus-visible:ring-offset-2">
                    Start a logo review <span aria-hidden="true" className="ml-2 text-[#FBBF24]">→</span>
                  </Link>
                  <p className="text-sm text-muted-foreground">The existing upload and review flow opens on the Logo Checker page.</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

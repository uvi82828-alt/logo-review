import type { Metadata } from 'next';
import Link from 'next/link';
import { Footer } from '@/components/footer';
import { Header } from '@/components/header';
import { LogoAnalysisFlow } from '@/components/logo-analysis-flow';

export const metadata: Metadata = {
  title: 'Logo Checker | Review Your Logo Design',
  description: 'Upload a logo for an AI-powered design review with a clear score, identified issues, and actionable improvement suggestions.',
  keywords: ['logo checker', 'logo design review', 'logo feedback'],
  alternates: { canonical: 'https://logoreview.org/logo-checker' },
};

export default function LogoCheckerPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <section className="py-12 md:py-20">
          <div className="container max-w-5xl">
            <Link href="/" className="mb-8 inline-flex text-sm font-medium text-muted-foreground underline underline-offset-4 hover:text-foreground">
              ← Home
            </Link>
            <div className="mb-10 max-w-3xl">
              <p className="mb-3 text-sm font-semibold uppercase tracking-[0.16em] text-solar-amber">Free AI-powered review</p>
              <h1 className="mb-5 text-4xl font-bold tracking-tight text-graphite-ink md:text-5xl">Logo Checker</h1>
              <p className="text-lg leading-8 text-muted-foreground">
                Upload your logo to get a real AI design review—not a preset score. See an overall result, feedback on clarity, composition, color and distinctiveness, and specific suggestions for improvement.
              </p>
            </div>

            <div className="grid gap-8 md:grid-cols-[minmax(0,1.15fr)_minmax(260px,0.85fr)] md:items-start">
              <LogoAnalysisFlow />
              <aside className="rounded-2xl border border-border bg-whisper-gray p-6">
                <h2 className="text-xl font-semibold text-graphite-ink">What your review shows</h2>
                <ul className="mt-4 space-y-4 text-sm leading-6 text-muted-foreground">
                  <li><strong className="text-graphite-ink">A clear result:</strong> an overall score and summary of the design.</li>
                  <li><strong className="text-graphite-ink">Design findings:</strong> strengths and issues across visual clarity, composition, color and distinctiveness.</li>
                  <li><strong className="text-graphite-ink">Next steps:</strong> practical suggestions focused on visible design improvements.</li>
                </ul>
                <div className="mt-6 border-t border-border pt-5">
                  <h3 className="font-semibold text-graphite-ink">Is it ready for real use?</h3>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">
                    The free review helps you judge the design and decide what to refine. It does not verify performance at small sizes, on different backgrounds, in print, or in specific applications. Treat those as follow-up checks before launch.
                  </p>
                </div>
              </aside>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

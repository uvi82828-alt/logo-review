import type { Metadata } from 'next';
import Link from 'next/link';
import { Footer } from '@/components/footer';
import { Header } from '@/components/header';
import { LogoAnalysisFlow } from '@/components/logo-analysis-flow';

export const metadata: Metadata = {
  title: 'Logo Checker | Review Your Logo Design',
  description: 'Use this free online logo checker for AI-assisted design feedback on clarity, composition, color and distinctiveness, plus practical suggestions to refine your logo.',
  keywords: ['logo checker', 'logo checker online free', 'logo ai checker', 'logo checker ai', 'logo checker free', 'logo checker online', 'ai logo detector', 'logo design review'],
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
              <p className="mb-3 text-sm font-semibold uppercase tracking-[0.16em] text-solar-amber">Free online logo design review</p>
              <h1 className="mb-5 text-4xl font-bold tracking-tight text-graphite-ink md:text-5xl">Logo Checker</h1>
              <p className="text-lg leading-8 text-muted-foreground">
                Looking for a logo checker online free? Upload a JPG, PNG, or SVG to get AI-assisted feedback on the design. This logo AI checker returns an overall score, observations across four design dimensions, and suggestions you can use to decide what to refine. It reviews a logo&apos;s design; it is not an AI logo detector for identifying who or what created an image.
              </p>
            </div>

            <div className="grid gap-8 md:grid-cols-[minmax(0,1.15fr)_minmax(260px,0.85fr)] md:items-start">
              <LogoAnalysisFlow />
              <aside className="rounded-2xl border border-border bg-whisper-gray p-6">
                <h2 className="text-xl font-semibold text-graphite-ink">What this logo checker reviews</h2>
                <ul className="mt-4 space-y-4 text-sm leading-6 text-muted-foreground">
                  <li><strong className="text-graphite-ink">Clarity:</strong> whether the main visual idea reads clearly in the submitted image.</li>
                  <li><strong className="text-graphite-ink">Composition:</strong> how the visible elements are arranged and balanced.</li>
                  <li><strong className="text-graphite-ink">Color:</strong> observations about the palette and its use in the design.</li>
                  <li><strong className="text-graphite-ink">Distinctiveness:</strong> design feedback on whether the logo feels visually recognizable, not a search for matching logos.</li>
                  <li><strong className="text-graphite-ink">Next steps:</strong> a score, design summary, and suggestions focused on visible improvements.</li>
                </ul>
                <div className="mt-6 border-t border-border pt-5">
                  <h3 className="font-semibold text-graphite-ink">How the online review works</h3>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">
                    Upload your logo, add brand details if the selected review asks for them, then run the analysis to view a report. The Quick Review is free for guests, with up to 3 reviews per IP each month; account access and other review options may have different limits or credit requirements shown in the tool.
                  </p>
                </div>
                <div className="mt-6 border-t border-border pt-5">
                  <h3 className="font-semibold text-graphite-ink">What a design review cannot confirm</h3>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">
                    A score or design opinion is not a guarantee of quality or success. This checker does not establish originality, search for similar marks, provide trademark clearance, or verify readiness in print, at small sizes, on different backgrounds, or in every real-world application. Check those separately before launch.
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

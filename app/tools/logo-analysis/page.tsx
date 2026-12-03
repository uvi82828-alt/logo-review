import type { Metadata } from 'next';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';

export const metadata: Metadata = {
  title: 'Free Logo Analysis Tool | AI-Powered Logo Evaluation',
  description: 'Get professional AI-powered logo evaluation in 30 seconds. Analyze design clarity, color psychology, brand strategy, and typography. Free, no signup required.',
  keywords: ['logo analysis tool', 'free logo evaluation', 'AI logo checker', 'logo design feedback', 'professional logo review'],
  alternates: { canonical: 'https://logoreview.org/tools/logo-analysis' },
};

export default function LogoAnalysisPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      
      <main className="flex-1">
        <section className="py-16 md:py-24">
          <div className="container max-w-4xl">
            <h1 className="mb-6 text-4xl font-bold text-graphite-ink md:text-5xl">
              Logo Analysis Tool
            </h1>
            <p className="mb-8 text-lg text-muted-foreground">
              Expert AI-powered logo evaluation across 10 design dimensions.
              Get actionable insights in 30 seconds.
            </p>

            <div className="rounded-lg border border-solar-amber bg-solar-amber/5 p-8 mb-8">
              <h2 className="text-2xl font-bold text-graphite-ink mb-4">
                Ready to analyze your logo?
              </h2>
              <p className="text-muted-foreground mb-6">
                Upload your logo on our home page to get instant analysis.
              </p>
              <a
                href="/#upload"
                className="inline-flex h-12 items-center justify-center rounded-md bg-solar-amber px-8 py-3 text-base font-semibold text-graphite-ink hover:bg-solar-amber/90 transition-colors"
              >
                Start Free Analysis
              </a>
            </div>

            <h2 className="text-2xl font-bold text-graphite-ink mb-6">
              What We Analyze
            </h2>
            <div className="grid gap-4 md:grid-cols-2">
              {[
                { name: 'Visual Clarity', desc: 'Readability at different sizes' },
                { name: 'Contrast & Accessibility', desc: 'Color visibility and accessibility' },
                { name: 'Color Harmony', desc: 'Color combination effectiveness' },
                { name: 'Scalability', desc: 'Performance across different media' },
                { name: 'Shape & Balance', desc: 'Visual balance and symmetry' },
                { name: 'Typography', desc: 'Font appropriateness and alignment' },
                { name: 'Uniqueness', desc: 'Distinctiveness from common patterns' },
                { name: 'Versatility', desc: 'Performance across backgrounds' },
              ].map((dim, i) => (
                <div key={i} className="rounded-lg border border-border bg-card p-4">
                  <h3 className="font-semibold text-graphite-ink">{dim.name}</h3>
                  <p className="text-sm text-muted-foreground mt-1">{dim.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

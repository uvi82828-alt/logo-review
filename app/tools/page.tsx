import { Header } from '@/components/header';
import { Footer } from '@/components/footer';

export const metadata = {
  title: 'Tools & Design Resources | Free Logo Analysis Tools',
  description: 'Free AI-powered logo design tools: logo analysis, brand kit generator, and color palette extractor. Expert insights for designers, founders, and brand owners.',
  keywords: ['logo analysis tools', 'free design tools', 'brand kit generator', 'color palette extractor', 'logo design resources'],
  alternates: { canonical: 'https://logoreview.org/tools' },
};

export default function ToolsPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      
      <main className="flex-1">
        <section className="py-16 md:py-24">
          <div className="container">
            <h1 className="mb-6 text-4xl font-bold text-graphite-ink md:text-5xl">
              Tools
            </h1>
            <p className="mb-8 text-lg text-muted-foreground max-w-2xl">
              Expert logo analysis tools to help you create better designs.
            </p>
            
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {/* Logo Auto Trim */}
              <div className="rounded-lg border border-border bg-card p-6 shadow-sm">
                <h2 className="mb-3 text-xl font-semibold text-graphite-ink">Logo Auto Trim</h2>
                <p className="mb-4 text-muted-foreground">Remove empty logo padding, preserve proportions, and export a cleaner asset locally.</p>
                <a href="/tools/logo-trim" className="inline-flex h-10 items-center justify-center rounded-md bg-solar-amber px-4 py-2 text-sm font-semibold text-graphite-ink transition-colors hover:bg-solar-amber/90">Trim a Logo</a>
              </div>

              {/* Favicon Generator */}
              <div className="rounded-lg border border-border bg-card p-6 shadow-sm">
                <h2 className="mb-3 text-xl font-semibold text-graphite-ink">Favicon Generator</h2>
                <p className="mb-4 text-muted-foreground">Turn a logo into real ICO, Apple Touch, Android, and website icon files locally.</p>
                <a href="/tools/favicon-generator" className="inline-flex h-10 items-center justify-center rounded-md bg-solar-amber px-4 py-2 text-sm font-semibold text-graphite-ink transition-colors hover:bg-solar-amber/90">Create Favicons</a>
              </div>

              {/* Asset Preparation */}
              <div className="rounded-lg border border-border bg-card p-6 shadow-sm">
                <h2 className="mb-3 text-xl font-semibold text-graphite-ink">Asset Preparation</h2>
                <p className="mb-4 text-muted-foreground">Prepare a transparent testing asset, keep the original unchanged, and export the selected logo file.</p>
                <a href="/tools/asset-preparation" className="inline-flex h-10 items-center justify-center rounded-md bg-solar-amber px-4 py-2 text-sm font-semibold text-graphite-ink transition-colors hover:bg-solar-amber/90">Prepare an Asset</a>
              </div>

              {/* Complete Logo Check */}
              <div className="rounded-lg border border-border bg-card p-6 shadow-sm">
                <h2 className="mb-3 text-xl font-semibold text-graphite-ink">
                  Complete Logo Check
                </h2>
                <p className="mb-4 text-muted-foreground">
                  Check file format, dimensions, vector availability, transparency, and padding before production.
                </p>
                <a
                  href="/tools/file-resolution-readiness"
                  className="inline-flex h-10 items-center justify-center rounded-md bg-solar-amber px-4 py-2 text-sm font-semibold text-graphite-ink transition-colors hover:bg-solar-amber/90"
                >
                  Check a File
                </a>
              </div>

              {/* Logo Analysis */}
              <div className="rounded-lg border border-border bg-card p-6 shadow-sm">
                <h2 className="mb-3 text-xl font-semibold text-graphite-ink">
                  Logo Analysis
                </h2>
                <p className="text-muted-foreground mb-4">
                  Expert AI-powered logo evaluation across 10 design dimensions.
                </p>
                <a
                  href="/tools/logo-analysis"
                  className="inline-flex h-10 items-center justify-center rounded-md bg-solar-amber px-4 py-2 text-sm font-semibold text-graphite-ink hover:bg-solar-amber/90 transition-colors"
                >
                  Try Now
                </a>
              </div>

              {/* Brand Logo Analysis */}
              <div className="rounded-lg border border-border bg-card p-6 shadow-sm">
                <h2 className="mb-3 text-xl font-semibold text-graphite-ink">
                  Brand Logo Analysis
                </h2>
                <p className="text-muted-foreground mb-4">
                  Test your company logo across 10 professional brand identity dimensions.
                </p>
                <a
                  href="/tools/brand-logo-analysis"
                  className="inline-flex h-10 items-center justify-center rounded-md bg-solar-amber px-4 py-2 text-sm font-semibold text-graphite-ink hover:bg-solar-amber/90 transition-colors"
                >
                  Try Now
                </a>
              </div>


            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

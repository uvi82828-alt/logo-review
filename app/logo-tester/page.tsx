import type { Metadata } from 'next';
import { Footer } from '@/components/footer';
import { Header } from '@/components/header';
import { LogoAnalysisFlow } from '@/components/logo-analysis-flow';

export const metadata: Metadata = {
  title: 'Logo Tester | Free AI-Powered Logo Analysis',
  description: 'Test your logo with AI-assisted feedback on clarity, composition, color, and distinctiveness. Upload a JPG, PNG, or SVG to get a structured design review.',
  alternates: { canonical: 'https://logoreview.org/logo-tester' },
};

export default function LogoTesterPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <section className="bg-[#FCFBF9] py-14 md:py-20">
          <div className="container">
            <div className="mx-auto grid max-w-5xl gap-10 lg:grid-cols-[1fr_420px] lg:items-start">
              <div>
                <p className="mb-3 text-sm font-semibold uppercase tracking-[0.16em] text-[#B45309]">AI-assisted design feedback</p>
                <h1 className="max-w-3xl text-4xl font-bold leading-tight tracking-tight text-graphite-ink md:text-5xl">Test your logo and get a structured design review</h1>
                <p className="mt-6 max-w-3xl text-lg leading-8 text-muted-foreground">
                  Upload a logo to get feedback on clarity, composition, color, and distinctiveness. The review provides an overall score, observations, and suggestions to consider alongside your brand brief and your own design judgment.
                </p>
                <div className="mt-7 space-y-3 text-sm leading-6 text-muted-foreground">
                  <p>Use a JPG, PNG, or SVG file up to 5MB. Uploading prepares a local preview; analysis starts when you choose Analyze Logo.</p>
                  <p>AI-assisted feedback is a starting point, not a guarantee of quality, audience response, originality, trademark availability, or production readiness.</p>
                </div>
              </div>
              <div id="logo-tester" className="scroll-mt-8">
                <LogoAnalysisFlow />
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

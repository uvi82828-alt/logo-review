import type { Metadata } from 'next';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { FileReadinessTool } from '@/components/file-readiness-tool';
import { CompleteCheckShowcase, RealExamplesSection, RealWorldChecks, WhyCheckBeforeLaunch } from '@/components/complete-check-showcase';

export const metadata: Metadata = {
  title: 'Complete Logo Check | LogoReview Tools',
  description: 'Run six real-world logo checks and get a clear readiness result with exactly what to fix before launch.',
  alternates: { canonical: 'https://logoreview.org/tools/file-resolution-readiness' },
};

export default function FileResolutionReadinessPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#FCFBF9]">
      <Header />
      <main className="flex-1">
        <section className="container py-14 md:py-20">
          <div className="mx-auto max-w-3xl">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-solar-amber">
              Logo Production Tool
            </p>
            <h1 className="mt-3 max-w-2xl text-3xl font-semibold leading-tight tracking-tight text-graphite-ink sm:text-4xl md:text-5xl">
              Complete Logo Check
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-7 text-muted-foreground md:text-lg">
              Find out if your logo is actually ready to launch. Run 6 real-world checks and get a clear Ready, Ready with Warnings, or Not Ready result — with exactly what to fix before launch.
            </p>
          </div>
          <div id="complete-check-upload" className="scroll-mt-24">
            <FileReadinessTool />
          </div>
        </section>
        <RealExamplesSection />
        <WhyCheckBeforeLaunch />
        <RealWorldChecks />
        <CompleteCheckShowcase />
      </main>
      <Footer />
    </div>
  );
}

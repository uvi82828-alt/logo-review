import type { Metadata } from 'next';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { Step0AssetPreparationTool } from '@/components/step0-asset-preparation-tool';
import { AssetPreparationContent } from '@/components/asset-preparation-content';

export const metadata: Metadata = {
  title: 'Logo Asset Preparation | LogoReview Tools',
  description: 'Prepare a clean transparent logo asset before testing. See before-and-after examples, review the prepared copy, keep the original unchanged, and export the selected logo file.',
  keywords: ['logo asset preparation', 'transparent logo background', 'remove logo background', 'logo file readiness'],
  alternates: { canonical: 'https://logoreview.org/tools/asset-preparation' },
};

export default function AssetPreparationPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#FCFBF9]">
      <Header />
      <main className="flex-1">
        <section className="container py-14 md:py-20">
          <div className="mx-auto max-w-3xl">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-solar-amber">Logo Production Tool</p>
            <h1 className="mt-3 max-w-2xl text-3xl font-semibold leading-tight tracking-tight text-graphite-ink sm:text-4xl md:text-5xl">Prepare Your Logo</h1>
            <p className="mt-5 max-w-2xl text-base leading-7 text-muted-foreground md:text-lg">Create a clean testing asset before running logo readiness checks. Your original file stays unchanged.</p>
          </div>
          <Step0AssetPreparationTool />
          <p className="mx-auto mt-5 max-w-3xl text-center text-sm leading-6 text-muted-foreground">Automatic preparation handles most logos. Manual Restore and Remove tools are available when extra cleanup is needed.</p>
        </section>
        <AssetPreparationContent />
      </main>
      <Footer />
    </div>
  );
}

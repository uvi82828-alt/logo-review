import type { Metadata } from 'next';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { BrandLogoAnalysis } from './brand-logo-analysis';
import { BrandLogoSchema } from './schema';

export const metadata: Metadata = {
  title: 'Brand Logo Analysis | Expert 10-Dimension Test',
  description: 'Evaluate your brand logo across 10 professional dimensions in 30 seconds. Get actionable insights, not just scores. Free analysis, no signup required.',
  keywords: ['brand logo analysis', 'logo evaluation test', 'professional logo review', 'logo design scoring', 'brand identity check'],
  alternates: { canonical: 'https://logoreview.org/tools/brand-logo-analysis' },
  openGraph: {
    title: 'Brand Logo Analysis | Expert 10-Dimension Test',
    description: 'Evaluate your brand logo across 10 professional dimensions. Free analysis, no signup required.',
    type: 'website',
    url: 'https://logoreview.org/tools/brand-logo-analysis',
    images: [
      {
        url: '/og-brand-logo-analysis.png',
        width: 1200,
        height: 630,
        alt: 'Brand Logo Analysis - Expert 10-Dimension Test',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Brand Logo Analysis | Expert 10-Dimension Test',
    description: 'Evaluate your brand logo across 10 professional dimensions. Free analysis, no signup required.',
    images: ['/og-brand-logo-analysis.png'],
  },
};

export default function BrandLogoAnalysisPage() {
  return (
    <>
      <BrandLogoSchema />
      <div className="flex min-h-screen flex-col">
        <Header />
        <main className="flex-1">
          <BrandLogoAnalysis />
        </main>
        <Footer />
      </div>
    </>
  );
}
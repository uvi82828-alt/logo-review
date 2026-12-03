import type { Metadata } from 'next';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';

export const metadata: Metadata = {
  title: 'About Logo Review | Free AI Logo Analysis for Designers',
  description: 'Logo Review provides free AI-powered logo analysis for designers and founders. Get actionable insights across 10 professional design dimensions in under 30 seconds. No signup required.',
  keywords: ['about logo review', 'logo analysis tool', 'AI logo evaluation', 'free logo review', 'professional design insights'],
  alternates: {
    canonical: 'https://logoreview.org/about',
  },
  openGraph: {
    title: 'About Logo Review | Expert Design Insights',
    description: 'Learn about Logo Review - a professional logo analysis tool for designers. Get actionable design insights in 30 seconds.',
    url: 'https://logoreview.org/about',
    siteName: 'Logo Review',
    type: 'website',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Logo Review - Expert Logo Analysis Tool',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'About Logo Review | Expert Design Insights',
    description: 'Learn about Logo Review - a professional logo analysis tool for designers. Get actionable design insights in 30 seconds.',
    images: ['/og-image.png'],
  },
};

export default function AboutPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1 py-16">
        <div className="container max-w-4xl">
          <h1 className="mb-8 text-4xl font-bold text-graphite-ink">
            About Logo Review
          </h1>
          
          <section className="prose prose-lg max-w-none">
            <h2 className="text-2xl font-semibold text-graphite-ink mt-8 mb-4">
              Our Mission
            </h2>
            <p className="text-muted-foreground mb-6">
              Logo Review is a professional logo analysis tool designed specifically for designers and startup founders. 
              We believe in providing actionable insights, not just scores, to help you create better logos.
            </p>

            <h2 className="text-2xl font-semibold text-graphite-ink mt-8 mb-4">
              Why We Built This
            </h2>
            <p className="text-muted-foreground mb-6">
              As designers ourselves, we know the challenge of getting objective feedback on logo designs. 
              Client feedback is often subjective, and there was no easy way to validate design decisions 
              or identify potential issues before delivery.
            </p>
            <p className="text-muted-foreground mb-6">
              Logo Review fills this gap by providing professional design analysis based on proven design 
              principles and best practices. Our AI-powered analysis examines logos across 10 critical 
              dimensions to give you actionable recommendations.
            </p>

            <h2 className="text-2xl font-semibold text-graphite-ink mt-8 mb-4">
              Our Approach
            </h2>
            <ul className="list-disc list-inside text-muted-foreground space-y-2 mb-6">
              <li>Expert design perspective, not generic AI feedback</li>
              <li>Actionable suggestions you can implement today</li>
              <li>Zero barriers to use - free, no signup required</li>
              <li>Fast results in under 30 seconds</li>
              <li>Privacy-first approach - your logos are deleted after 7 days</li>
            </ul>

            <h2 className="text-2xl font-semibold text-graphite-ink mt-8 mb-4">
              What Makes Us Different
            </h2>
            <p className="text-muted-foreground mb-6">
              Unlike other logo analysis tools, we don't just give you a number. Every analysis includes 
              specific issues identified and practical recommendations you can implement today. We focus 
              on being a tool for professional designers, not a novelty service for casual users.
            </p>

            <h2 className="text-2xl font-semibold text-graphite-ink mt-8 mb-4">
              Contact Us
            </h2>
            <p className="text-muted-foreground mb-6">
              Have questions or feedback? We'd love to hear from you.
            </p>
            <p className="text-muted-foreground">
              Email: <a href="mailto:support@logoreview.org" className="text-solar-amber hover:underline">
                support@logoreview.org
              </a>
            </p>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}

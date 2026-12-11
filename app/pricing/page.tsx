/**
 * Pricing Page - Subscription Plans
 */

import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { PricingCards } from './pricing-cards';

// Force dynamic rendering to ensure React hydration works correctly
export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'Pricing Plans | Free & Premium Logo Analysis Options',
  description: 'Choose the right plan for AI logo analysis. Free quick reviews, Plus credits for deeper analysis, and Pro unlimited premium insights. No credit card required for free tier.',
  keywords: ['logo analysis pricing', 'logo review plans', 'free logo analysis', 'premium logo evaluation', 'AI logo tool cost'],
  alternates: { canonical: 'https://logoreview.org/pricing' },
  openGraph: {
    title: 'Pricing | Logo Review',
    description: 'Choose the perfect plan for AI logo analysis, from free quick reviews to Plus credits for deeper analysis and Pro unlimited premium insights.',
    url: 'https://logoreview.org/pricing',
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
    title: 'Pricing | Logo Review',
    description: 'Choose the perfect plan for AI logo analysis, from free quick reviews to Plus credits for deeper analysis and Pro unlimited premium insights.',
    images: ['/og-image.png'],
  },
};

export default function PricingPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      
      <main className="flex-1 py-16 px-4">
        <div className="container max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-graphite-ink mb-4">
              Choose Your Plan
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Get professional logo analysis with AI-powered insights. 
              Start free and upgrade when you need more.
            </p>
          </div>
          
          {/* Pricing Cards */}
          <PricingCards />
          
          {/* FAQ */}
          <div className="mt-16 max-w-3xl mx-auto">
            <h2 className="text-2xl font-bold text-graphite-ink mb-6 text-center">
              Frequently Asked Questions
            </h2>
            
            <div className="space-y-4">
              <details className="border border-border rounded-lg p-4">
                <summary className="font-semibold cursor-pointer">
                  What&apos;s the difference between Quick Review and Deep Review?
                </summary>
                <p className="mt-2 text-muted-foreground">
                  Quick Logo Reviews use 4 Credits and Complete Logo Checks use 40 Credits. Free includes 40 Credits per month, Single Check includes 60 one-time Credits, Plus includes 800 Credits per month, and Pro includes 2,000.
                </p>
              </details>
              
              <details className="border border-border rounded-lg p-4">
                <summary className="font-semibold cursor-pointer">
                  Can I cancel my subscription anytime?
                </summary>
                <p className="mt-2 text-muted-foreground">
                  Yes! You can cancel your subscription at any time. 
                  Your access will continue until the end of your current billing period.
                </p>
              </details>
              
              <details className="border border-border rounded-lg p-4">
                <summary className="font-semibold cursor-pointer">
                  What payment methods do you accept?
                </summary>
                <p className="mt-2 text-muted-foreground">
                  We accept PayPal and major credit cards through PayPal&apos;s secure payment system.
                </p>
              </details>
              
              <details className="border border-border rounded-lg p-4">
                <summary className="font-semibold cursor-pointer">
                  Do you offer refunds?
                </summary>
                <p className="mt-2 text-muted-foreground">
                  One-time Complete Logo Check purchases are generally non-refundable after the complete report is successfully generated. Subscription charges are generally non-refundable once the current billing period has started. For non-delivery, duplicate charges, or platform failures, contact support@logoreview.org for a manual review; we may issue a refund or restore an unused entitlement. This does not limit your consumer rights under applicable law.
                </p>
              </details>
            </div>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
}

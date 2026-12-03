import type { Metadata } from 'next';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';

export const metadata = {
  title: 'Terms of Service | Logo Review Usage Agreement',
  description: 'Terms of Service for Logo Review. Read our usage agreement, service terms, and conditions for using the AI-powered logo analysis platform and design tools.',
  keywords: ['logo review terms', 'service agreement', 'usage conditions', 'platform terms of use'],
  alternates: { canonical: 'https://logoreview.org/terms' },
  openGraph: {
    title: 'Terms of Service | Logo Review',
    description: 'Terms and conditions for using Logo Review - a free logo analysis tool for designers.',
    url: 'https://logoreview.org/terms',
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
    title: 'Terms of Service | Logo Review',
    description: 'Terms of Service for Logo Review - professional AI logo analysis tool and related services.',
    images: ['/og-image.png'],
  },
};

export default function TermsPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1 py-16">
        <div className="container max-w-4xl">
          <h1 className="mb-8 text-4xl font-bold text-graphite-ink">
            Terms of Service
          </h1>
          
          <div className="prose prose-lg max-w-none text-muted-foreground">
            <p className="mb-6">
              Last updated: January 2026
            </p>

            <h2 className="text-2xl font-semibold text-graphite-ink mt-8 mb-4">
              1. Acceptance of Terms
            </h2>
            <p className="mb-6">
              By using Logo Review, you agree to these Terms of Service. If you disagree with any part, 
              please do not use our service.
            </p>

            <h2 className="text-2xl font-semibold text-graphite-ink mt-8 mb-4">
              2. Description of Service
            </h2>
            <p className="mb-6">
              Logo Review provides AI-powered logo analysis tools. The service analyzes logos across 
              10 design dimensions and provides scores and recommendations.
            </p>

            <h2 className="text-2xl font-semibold text-graphite-ink mt-8 mb-4">
              3. User Responsibilities
            </h2>
            <p className="mb-4">
              By using our service, you represent that:
            </p>
            <ul className="list-disc list-inside mb-6 space-y-2">
              <li>You have the right to upload and share the logo image</li>
              <li>The logo does not infringe on any third-party rights</li>
              <li>You will not use the service for illegal purposes</li>
            </ul>

            <h2 className="text-2xl font-semibold text-graphite-ink mt-8 mb-4">
              4. Disclaimer
            </h2>
            <p className="mb-4">
              <strong>Important:</strong>
            </p>
            <ul className="list-disc list-inside mb-6 space-y-2">
              <li>Logo Review provides design analysis, not legal advice</li>
              <li>We do not provide official logo certification</li>
              <li>We do not guarantee trademark clearance or legal compliance</li>
              <li>Analysis results are for reference only</li>
            </ul>

            <h2 className="text-2xl font-semibold text-graphite-ink mt-8 mb-4">
              5. Limitation of Liability
            </h2>
            <p className="mb-6">
              Logo Review is provided "as is" without warranties. We are not liable for any damages 
              arising from the use of our service.
            </p>

            <h2 className="text-2xl font-semibold text-graphite-ink mt-8 mb-4">
              6. Intellectual Property
            </h2>
            <p className="mb-6">
              You retain all rights to your uploaded logos. By uploading, you grant us a temporary 
              license to process and analyze the image for the purpose of providing the service.
            </p>

            <h2 className="text-2xl font-semibold text-graphite-ink mt-8 mb-4">
              7. Modifications
            </h2>
            <p className="mb-6">
              We may update these Terms at any time. Continued use of the service constitutes acceptance 
              of modified terms.
            </p>

            <h2 className="text-2xl font-semibold text-graphite-ink mt-8 mb-4">
              8. Contact
            </h2>
            <p className="mb-6">
              Questions? Contact us at:{' '}
              <a href="mailto:support@logoreview.org" className="text-solar-amber hover:underline">
                support@logoreview.org
              </a>
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

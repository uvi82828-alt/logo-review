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
              Last updated: December 10, 2026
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
              4. Billing, Refunds, and Cancellation
            </h2>
            <p className="mb-4">
              Paid features may be offered as a one-time purchase or as a recurring subscription. Prices, billing frequency, and the included features are shown before checkout. Payments are processed by our payment provider, and you authorize the applicable charge when you complete checkout.
            </p>
            <ul className="list-disc list-inside mb-4 space-y-2">
              <li><strong>Complete Logo Check (one-time purchase):</strong> the purchase is generally non-refundable after the check or report has been successfully completed. If the service cannot be delivered because of a technical failure on our side, contact us at <a href="mailto:support@logoreview.org" className="text-solar-amber hover:underline">support@logoreview.org</a> with the account email and payment details. We may issue a refund or restore the unused entitlement after reviewing the request.</li>
              <li><strong>Plus and Pro subscriptions:</strong> you may cancel at any time from the account or subscription controls, or by contacting support. Cancellation stops the next renewal and normally takes effect at the end of the current paid billing period. You keep access to the paid features until that period ends unless we state otherwise.</li>
              <li><strong>Subscription refunds:</strong> subscription charges are generally non-refundable once the relevant billing period has started, except where required by applicable law or where we determine that a material service failure prevented reasonable use of the paid service.</li>
              <li><strong>Failed analysis and Credits:</strong> if an analysis fails before a usable result is completed and the failure is attributable to the service, any reserved Credits for that analysis are automatically returned. A returned Credit is not a cash refund and does not cancel a separate subscription or payment.</li>
            </ul>
            <p className="mb-6">
              Refund requests should be submitted promptly to support@logoreview.org and should include the account email, approximate purchase date, product, and a description of the problem. We may request reasonable information needed to locate and review the transaction. Nothing in this section limits any non-waivable consumer rights.
            </p>

            <h2 className="text-2xl font-semibold text-graphite-ink mt-8 mb-4">
              5. Acceptable Use, Violations, and Termination
            </h2>
            <p className="mb-4">
              You must not upload or process images that you do not have the right to use, that infringe another person’s rights, contain unlawful or harmful material, or are used for an unlawful purpose. You must not abuse, reverse engineer, interfere with, or attempt to bypass the service, its security controls, usage limits, or payment and account systems.
            </p>
            <p className="mb-4">
              If we reasonably believe that you have violated these Terms, applicable law, or the rights or safety of others, we may take proportionate action, including issuing a warning, requesting removal or deletion of content, restricting a feature, suspending processing, suspending or terminating the account, cancelling an affected subscription, or refusing further service. We may also preserve relevant records and cooperate with lawful requests where required.
            </p>
            <p className="mb-6">
              We will generally review the available account, content, payment, and technical evidence before taking action and, where appropriate, give you notice and an opportunity to explain or correct the issue. Immediate action may be taken when necessary to prevent harm, fraud, abuse, security risk, legal violation, or interference with the service. Amounts paid for an account or transaction connected to fraud, abuse, unlawful use, or a material breach may not be refundable, subject to applicable law. You may contact support@logoreview.org to request a review of an action.
            </p>

            <h2 className="text-2xl font-semibold text-graphite-ink mt-8 mb-4">
              6. Disclaimer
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
              7. Limitation of Liability
            </h2>
            <p className="mb-6">
              Logo Review is provided "as is" without warranties. We are not liable for any damages 
              arising from the use of our service.
            </p>

            <h2 className="text-2xl font-semibold text-graphite-ink mt-8 mb-4">
              8. Intellectual Property
            </h2>
            <p className="mb-6">
              You retain all rights to your uploaded logos. By uploading, you grant us a temporary 
              license to process and analyze the image for the purpose of providing the service.
            </p>

            <h2 className="text-2xl font-semibold text-graphite-ink mt-8 mb-4">
              9. Modifications
            </h2>
            <p className="mb-6">
              We may update these Terms at any time. Continued use of the service constitutes acceptance 
              of modified terms.
            </p>

            <h2 className="text-2xl font-semibold text-graphite-ink mt-8 mb-4">
              10. Contact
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

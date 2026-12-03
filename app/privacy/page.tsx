import type { Metadata } from 'next';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';

export const metadata = {
  title: 'Privacy Policy | Logo Review Data Protection',
  description: 'Privacy Policy for Logo Review. Learn how we collect, use, and protect your data when using our AI-powered logo analysis tool. Your privacy matters to us.',
  keywords: ['logo review privacy', 'data protection policy', 'user privacy rights', 'logo analysis security'],
  alternates: { canonical: 'https://logoreview.org/privacy' },
  openGraph: {
    title: 'Privacy Policy | Logo Review',
    description: 'Learn how Logo Review handles your data and protects your privacy. Logo files are deleted after 7 days.',
    url: 'https://logoreview.org/privacy',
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
    title: 'Privacy Policy | Logo Review',
    description: 'Learn how Logo Review handles your data and protects your privacy. Logo files are deleted after 7 days.',
    images: ['/og-image.png'],
  },
};

export default function PrivacyPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1 py-16">
        <div className="container max-w-4xl">
          <h1 className="mb-8 text-4xl font-bold text-graphite-ink">
            Privacy Policy
          </h1>
          
          <div className="prose prose-lg max-w-none text-muted-foreground">
            <p className="mb-6">
              Last updated: January 2026
            </p>

            <h2 className="text-2xl font-semibold text-graphite-ink mt-8 mb-4">
              1. Information We Collect
            </h2>
            <p className="mb-4">
              When you use Logo Review, we collect:
            </p>
            <ul className="list-disc list-inside mb-6 space-y-2">
              <li><strong>Uploaded Logo Files:</strong> The image files you upload for analysis (JPG, PNG, SVG)</li>
              <li><strong>Analysis Results:</strong> The AI-generated analysis of your logo</li>
              <li><strong>Usage Data:</strong> IP address (hashed), browser type, timestamps</li>
              <li><strong>Optional Account Information:</strong> Email and password if you choose to register</li>
            </ul>

            <h2 className="text-2xl font-semibold text-graphite-ink mt-8 mb-4">
              2. How We Use Your Information
            </h2>
            <ul className="list-disc list-inside mb-6 space-y-2">
              <li>To analyze your logo using AI technology</li>
              <li>To generate and share analysis reports</li>
              <li>To improve our service</li>
              <li>To communicate with you (if you provide contact information)</li>
            </ul>

            <h2 className="text-2xl font-semibold text-graphite-ink mt-8 mb-4">
              3. Data Retention
            </h2>
            <p className="mb-4">
              <strong>Non-registered users:</strong> Logo files and analysis results are automatically deleted after 7 days.
            </p>
            <p className="mb-6">
              <strong>Registered users:</strong> You can manage and delete your logo history at any time through your account settings.
            </p>

            <h2 className="text-2xl font-semibold text-graphite-ink mt-8 mb-4">
              4. Third-Party Services
            </h2>
            <p className="mb-6">
              We use OpenAI's GPT-4 Vision API to analyze your logo. By uploading a logo, you acknowledge that your 
              image will be processed by OpenAI. Please see{' '}
              <a href="https://openai.com/privacy" target="_blank" rel="noopener noreferrer" className="text-solar-amber hover:underline">
                OpenAI's Privacy Policy
              </a>.
            </p>

            <h2 className="text-2xl font-semibold text-graphite-ink mt-8 mb-4">
              5. Your Rights (GDPR)
            </h2>
            <p className="mb-4">
              You have the right to:
            </p>
            <ul className="list-disc list-inside mb-6 space-y-2">
              <li>Access your personal data</li>
              <li>Request deletion of your data</li>
              <li>Export your data</li>
              <li>Withdraw consent at any time</li>
            </ul>

            <h2 className="text-2xl font-semibold text-graphite-ink mt-8 mb-4">
              6. Cookies
            </h2>
            <p className="mb-6">
              We use essential cookies for site functionality. We may use analytics cookies (e.g., Google Analytics) 
              to understand usage patterns.
            </p>

            <h2 className="text-2xl font-semibold text-graphite-ink mt-8 mb-4">
              7. Contact
            </h2>
            <p className="mb-6">
              For privacy-related inquiries, contact us at:{' '}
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

/**
 * Subscription Success Page
 */

import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { CheckCircle } from 'lucide-react';
import Link from 'next/link';

export const metadata = {
  title: 'Subscription Successful | Welcome to Logo Review Premium',
  description: 'Your subscription is now active. Access premium logo analysis features, unlimited evaluations, and advanced design insights. Start analyzing your logos today.',
  keywords: ['subscription success', 'premium logo analysis', 'logo review pro', 'unlimited logo evaluation'],
  alternates: { canonical: 'https://logoreview.org/subscription/success' },
};
export default function SubscriptionSuccessPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      
      <main className="flex-1 flex items-center justify-center py-16 px-4">
        <div className="max-w-md w-full text-center">
          <div className="bg-green-100 rounded-full w-20 h-20 mx-auto mb-6 flex items-center justify-center">
            <CheckCircle className="h-10 w-10 text-green-600" />
          </div>
          
          <h1 className="text-3xl font-bold text-graphite-ink mb-4">
            Welcome to Premium!
          </h1>
          
          <p className="text-muted-foreground mb-8">
            Your subscription has been activated successfully. 
            You now have access to all premium features.
          </p>
          
          <div className="space-y-3">
            <Link
              href="/"
              className="block w-full bg-solar-amber text-white py-3 px-6 rounded-lg font-semibold hover:bg-solar-amber/90 transition-colors"
            >
              Start Analyzing Logos
            </Link>
            
            <Link
              href="/pricing"
              className="block w-full border-2 border-border py-3 px-6 rounded-lg font-semibold text-graphite-ink hover:bg-muted transition-colors"
            >
              View Your Plan
            </Link>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
}

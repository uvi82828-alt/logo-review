import { auth } from '@/lib/auth';
import { redirect } from 'next/navigation';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { LoginButton } from '@/components/login-button';

export const metadata = {
  title: 'Sign In | Access Your Logo Analysis History',
  description: 'Sign in to LogoReview to save your logo analysis history, access premium features, and track your brand identity improvements over time. Free account available.',
  keywords: ['logo review sign in', 'logo analysis account', 'design tool login', 'logo history access'],
  alternates: { canonical: 'https://logoreview.org/login' },
};
export default async function LoginPage() {
  const session = await auth();
  
  // If already logged in, redirect to home
  if (session) {
    redirect('/');
  }

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      
      <main className="flex-1 flex items-center justify-center bg-gradient-to-br from-whisper-gray to-clean-white py-16">
        <div className="w-full max-w-md">
          <div className="rounded-lg border border-border bg-card p-8 shadow-lg">
            <div className="text-center mb-8">
              <h1 className="text-3xl font-bold text-graphite-ink mb-2">
                Welcome Back
              </h1>
              <p className="text-muted-foreground">
                Sign in to save your analyses and access premium features
              </p>
            </div>

            <div className="space-y-4">
              <LoginButton />

              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <span className="w-full border-t border-border" />
                </div>
                <div className="relative flex justify-center text-xs uppercase">
                  <span className="bg-card px-2 text-muted-foreground">
                    Or continue without signing in
                  </span>
                </div>
              </div>

              <p className="text-center text-sm text-muted-foreground">
                You can analyze logos for free without an account. 
                Sign in to save your history and unlock premium features.
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-border">
              <h3 className="text-sm font-semibold text-graphite-ink mb-3">
                Why Sign In?
              </h3>
              <ul className="space-y-2">
                <li className="flex items-start gap-2 text-sm text-muted-foreground">
                  <svg className="h-5 w-5 text-solar-amber shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>Save your logo analysis history</span>
                </li>
                <li className="flex items-start gap-2 text-sm text-muted-foreground">
                  <svg className="h-5 w-5 text-solar-amber shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>Access advanced AI analysis for deeper insights</span>
                </li>
                <li className="flex items-start gap-2 text-sm text-muted-foreground">
                  <svg className="h-5 w-5 text-solar-amber shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>Priority queue for faster results</span>
                </li>
                <li className="flex items-start gap-2 text-sm text-muted-foreground">
                  <svg className="h-5 w-5 text-solar-amber shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>Manage your subscription</span>
                </li>
              </ul>
            </div>
          </div>

          <p className="text-center text-xs text-muted-foreground mt-6">
            By signing in, you agree to our{' '}
            <a href="/terms" className="text-solar-amber hover:underline">
              Terms of Service
            </a>{' '}
            and{' '}
            <a href="/privacy" className="text-solar-amber hover:underline">
              Privacy Policy
            </a>
          </p>
        </div>
      </main>

      <Footer />
    </div>
  );
}

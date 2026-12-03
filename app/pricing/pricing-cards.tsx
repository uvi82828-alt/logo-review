'use client';

import Link from 'next/link';
import { useSession } from 'next-auth/react';
import { Check, Crown, Loader2, X, Zap } from 'lucide-react';
import { useState } from 'react';
import { analytics } from '@/lib/analytics';

type Plan = {
  id: 'free' | 'single_check' | 'plus' | 'pro';
  name: string;
  price: string;
  cadence?: string;
  description: string;
  features: string[];
  button: string;
  popular?: boolean;
};

const PLANS: Plan[] = [
  {
    id: 'free', name: 'Free', price: '$0', description: 'A simple way to try Logo Review.',
    features: ['40 Credits per month', 'Quick Logo Review: 4 Credits', 'Complete Logo Check: 40 Credits', 'Basic scores, issue detection, and suggestions'],
    button: 'Get Started',
  },
  {
    id: 'single_check', name: 'Single Check', price: '$2.99', cadence: 'one time',
    description: 'For one complete logo evaluation.',
    features: ['60 one-time Credits', 'Quick Logo Review: 4 Credits', 'Complete Logo Check: 40 Credits', 'All 6 checks', 'Final Report and PDF export', 'Saved to account history'],
    button: 'Get Complete Check — $2.99', popular: true,
  },
  {
    id: 'plus', name: 'Plus', price: '$6.99', cadence: 'per month',
    description: 'For designers checking multiple logos each month.',
    features: ['800 Credits per month', 'Quick Logo Review: 4 Credits', 'Complete Logo Check: 40 Credits', 'Final Report and PDF export', '90-day report history'],
    button: 'Start Plus — $6.99/month',
  },
  {
    id: 'pro', name: 'Pro', price: '$14.99', cadence: 'per month',
    description: 'For professionals, studios, and client work.',
    features: ['2,000 Credits per month', 'Quick Logo Review: 4 Credits', 'Complete Logo Check: 40 Credits', 'Final Report and PDF export', 'Permanent report history', 'Client-ready Report', 'Priority processing queue'],
    button: 'Start Pro — $14.99/month',
  },
];

type ComparisonValue = string | boolean;

type ComparisonRow = {
  label: string;
  values: [ComparisonValue, ComparisonValue, ComparisonValue, ComparisonValue];
};

const COMPARISON_ROWS: ComparisonRow[] = [
  { label: 'Credits included', values: ['40 / month', '60 one-time', '800 / month', '2,000 / month'] },
  { label: 'Quick Logo Review', values: ['4 Credits', '4 Credits', '4 Credits', '4 Credits'] },
  { label: 'Complete Logo Check', values: ['40 Credits', '40 Credits', '40 Credits', '40 Credits'] },
  { label: 'All 6 readiness checks', values: [false, true, true, true] },
  { label: 'Final report and PDF export', values: [false, true, true, true] },
  { label: 'Report history', values: [false, 'Account history', '90 days', 'Permanent'] },
  { label: 'Client-ready report', values: [false, false, false, true] },
  { label: 'Priority processing queue', values: [false, false, false, true] },
];

export function PricingCards({ showComparison = true }: { showComparison?: boolean }) {
  const { data: session, status } = useSession();
  const [loading, setLoading] = useState<string | null>(null);

  function checkoutUrl(plan: Plan['id']): string {
    if (plan === 'single_check') return '/api/payment/single-check/checkout';
    return `/api/subscription/checkout?tier=${plan}`;
  }

  return (
    <div className="space-y-14">
      <div className="mx-auto grid max-w-7xl items-stretch gap-4 lg:grid-cols-4 lg:gap-5">
      {PLANS.map((plan) => {
        const authLoading = status === 'loading';
        const needsAuth = plan.id !== 'free' && !session;
        const href = needsAuth
          ? `/login?callbackUrl=${encodeURIComponent(checkoutUrl(plan.id))}`
          : plan.id === 'free' ? '/' : checkoutUrl(plan.id);
        const isLoading = loading === plan.id;
        return (
          <div key={plan.id} className={`relative flex h-full min-w-0 flex-col rounded-2xl border-2 bg-white p-6 ${plan.popular ? 'border-solar-amber shadow-xl' : 'border-border'}`}>
            {plan.popular && <div className="absolute -top-4 left-1/2 -translate-x-1/2 whitespace-nowrap"><span className="bg-solar-amber text-white px-4 py-1 rounded-full text-sm font-semibold">Recommended for one-time use</span></div>}
            <div className="text-center mb-6">
              <h3 className="text-2xl font-bold text-graphite-ink mb-2">{plan.name}</h3>
              <div className="mb-2 whitespace-nowrap"><span className="text-4xl font-bold text-graphite-ink">{plan.price}</span>{plan.cadence && <span className="text-muted-foreground ml-1">{plan.cadence}</span>}</div>
              <p className="text-muted-foreground text-sm min-h-10">{plan.description}</p>
            </div>
            <ul className="mb-8 min-h-[190px] flex-1 space-y-3">
              {plan.features.map((feature) => <li key={feature} className="flex items-start gap-2"><Check className="h-5 w-5 text-green-500 shrink-0 mt-0.5" /><span className="text-sm text-graphite-ink">{feature}</span></li>)}
            </ul>
            {plan.id === 'free' ? <Link href={href} className="flex min-h-12 w-full items-center justify-center rounded-lg border-2 border-border px-3 py-3 text-center text-sm font-semibold leading-5 text-graphite-ink hover:bg-muted">{plan.button}</Link> : (
              <a href={href} onClick={() => { if (plan.id === 'plus' || plan.id === 'pro') analytics.trackSubscriptionClick(plan.id, needsAuth); setLoading(plan.id); }} aria-disabled={isLoading || authLoading} className={`flex min-h-12 w-full items-center justify-center rounded-lg px-3 py-3 text-center text-sm font-semibold leading-5 ${plan.popular ? 'bg-solar-amber text-white hover:bg-solar-amber/90' : 'bg-graphite-ink text-white hover:bg-graphite-ink/90'} ${(isLoading || authLoading) ? 'pointer-events-none opacity-50' : ''}`}>
                {(isLoading || authLoading) ? <span className="flex items-center justify-center gap-2"><Loader2 className="h-4 w-4 animate-spin" />Processing...</span> : <span className="flex items-center justify-center gap-2">{plan.id === 'plus' && <Zap className="h-4 w-4" />}{plan.id === 'pro' && <Crown className="h-4 w-4" />}{plan.button}</span>}
              </a>
            )}
          </div>
        );
      })}
      </div>

      {showComparison && <section aria-labelledby="plan-comparison-title" className="mx-auto w-full max-w-7xl">
        <div className="mb-6 text-center">
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.16em] text-solar-amber">Plan comparison</p>
          <h2 id="plan-comparison-title" className="text-3xl font-bold tracking-tight text-graphite-ink">Compare member benefits</h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-6 text-muted-foreground">
            Every plan starts with the same professional review workflow. Paid plans add more Credits, complete checks, and longer-term reporting benefits.
          </p>
        </div>
        <div className="overflow-x-auto rounded-2xl border border-border bg-white shadow-sm">
          <table className="w-full min-w-[760px] border-collapse text-left">
            <caption className="sr-only">Comparison of Logo Review membership benefits</caption>
            <thead>
              <tr className="border-b border-border bg-[#FAF8F4]">
                <th scope="col" className="w-[32%] px-5 py-4 text-sm font-semibold text-graphite-ink">Benefits</th>
                {PLANS.map((plan) => (
                  <th key={plan.id} scope="col" className={`px-4 py-4 text-center text-sm font-semibold ${plan.popular ? 'text-solar-amber' : 'text-graphite-ink'}`}>
                    {plan.name}
                    {plan.popular && <span className="mt-1 block text-[10px] font-medium uppercase tracking-wide text-solar-amber">Recommended</span>}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {COMPARISON_ROWS.map((row, rowIndex) => (
                <tr key={row.label} className={rowIndex % 2 === 1 ? 'bg-[#FCFBF8]' : 'bg-white'}>
                  <th scope="row" className="border-b border-border px-5 py-4 text-sm font-medium text-graphite-ink">{row.label}</th>
                  {row.values.map((value, valueIndex) => (
                    <td key={`${row.label}-${valueIndex}`} className="border-b border-border px-4 py-4 text-center text-sm text-muted-foreground">
                      {typeof value === 'boolean' ? (
                        value ? <Check className="mx-auto h-5 w-5 text-success-green" aria-label="Included" /> : <X className="mx-auto h-5 w-5 text-slate-gray/50" aria-label="Not included" />
                      ) : value}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-center text-xs text-muted-foreground">Credits are used when a review starts and are refunded automatically if the analysis cannot be completed.</p>
      </section>}
    </div>
  );
}

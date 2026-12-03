'use client';

import { useEffect, useState } from 'react';
import { useSession, signOut } from 'next-auth/react';
import Link from 'next/link';
import { User, LogOut, ChevronDown, Crown, Sparkles, Coins } from 'lucide-react';

type Tier = 'free' | 'plus' | 'pro';

type EntitlementsResponse = {
  success: boolean;
  data?: {
    creditBalance: number;
    monthlyCreditBalance?: number;
    oneTimeCredits?: number;
  };
};

const TIER_CONFIG: Record<Tier, {
  label: string;
  shortLabel: string;
  icon: typeof Sparkles;
  badgeClass: string;
  dotClass: string;
}> = {
  free: {
    label: 'Free Member',
    shortLabel: 'Free',
    icon: Sparkles,
    badgeClass: 'bg-muted text-muted-foreground border-border',
    dotClass: 'bg-muted text-muted-foreground border-background',
  },
  plus: {
    label: 'Plus Member',
    shortLabel: 'Plus',
    icon: Sparkles,
    badgeClass: 'bg-solar-amber/10 text-solar-amber border-solar-amber/30',
    dotClass: 'bg-solar-amber text-white border-background',
  },
  pro: {
    label: 'Pro Member',
    shortLabel: 'Pro',
    icon: Crown,
    badgeClass: 'bg-graphite-ink text-white border-graphite-ink',
    dotClass: 'bg-graphite-ink text-white border-background',
  },
};

function MemberBadge({ tier, compact = false }: { tier: Tier; compact?: boolean }) {
  const config = TIER_CONFIG[tier];
  const Icon = config.icon;

  if (compact) {
    return (
      <span className={`absolute -bottom-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full border-2 ${config.dotClass}`}>
        <Icon className="h-3 w-3" />
      </span>
    );
  }

  return (
    <span className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[11px] font-bold uppercase tracking-wide ${config.badgeClass}`}>
      <Icon className="h-3 w-3" />
      {config.shortLabel}
    </span>
  );
}

export function UserMenu() {
  const { data: session, status } = useSession();
  const [isOpen, setIsOpen] = useState(false);
  const [creditBalance, setCreditBalance] = useState<number | null>(null);
  const [creditsLoading, setCreditsLoading] = useState(false);

  useEffect(() => {
    const userId = session?.user?.id;
    if (!userId || !isOpen) return;

    const controller = new AbortController();

    fetch('/api/account/entitlements', {
      credentials: 'same-origin',
      cache: 'no-store',
      signal: controller.signal,
    })
      .then(async (response) => {
        if (!response.ok) throw new Error(`Entitlements request failed: ${response.status}`);
        return response.json() as Promise<EntitlementsResponse>;
      })
      .then((payload) => {
        if (!payload.success || typeof payload.data?.creditBalance !== 'number') {
          throw new Error('Entitlements response did not include a credit balance');
        }
        setCreditBalance(payload.data.creditBalance);
      })
      .catch((error: unknown) => {
        if (error instanceof DOMException && error.name === 'AbortError') return;
        console.error('Unable to load account Credits:', error);
        setCreditBalance(null);
      })
      .finally(() => {
        if (!controller.signal.aborted) setCreditsLoading(false);
      });

    return () => controller.abort();
  }, [isOpen, session?.user?.id]);

  if (status === 'loading') {
    return <div className="h-10 w-10 animate-pulse rounded-full bg-muted" />;
  }

  if (!session) {
    return (
      <button
        onClick={() => {
          window.location.href = '/login';
        }}
        className="flex items-center gap-2 bg-white border border-gray-300 rounded-full px-4 py-2 hover:bg-gray-50 transition-colors"
      >
        <svg className="w-4 h-4" viewBox="0 0 24 24">
          <path
            fill="#4285F4"
            d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
          />
          <path
            fill="#34A853"
            d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
          />
          <path
            fill="#FBBC05"
            d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
          />
          <path
            fill="#EA4335"
            d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
          />
        </svg>
        <span className="text-sm text-gray-700">Sign in</span>
      </button>
    );
  }

  const tier = (session.user.tier || 'free') as Tier;
  const tierConfig = TIER_CONFIG[tier];

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => {
          const nextIsOpen = !isOpen;
          if (nextIsOpen) setCreditsLoading(true);
          setIsOpen(nextIsOpen);
        }}
        className="flex items-center gap-2 rounded-full p-1 pr-3 hover:bg-muted transition-colors"
        aria-label="Open user menu"
      >
        <span className="relative inline-flex">
          {session.user.image ? (
            <img
              src={session.user.image}
              alt={session.user.name || 'User'}
              className="h-8 w-8 rounded-full"
            />
          ) : (
            <span className="h-8 w-8 rounded-full bg-solar-amber flex items-center justify-center">
              <User className="h-5 w-5 text-white" />
            </span>
          )}
          <MemberBadge tier={tier} compact />
        </span>

        <span className="hidden sm:flex items-center gap-2">
          <span className="text-sm font-medium text-graphite-ink max-w-32 truncate">
            {session.user.name || session.user.email}
          </span>
          <MemberBadge tier={tier} />
        </span>

        <ChevronDown className="h-4 w-4 text-muted-foreground" />
      </button>

      {isOpen && (
        <>
          <div
            className="fixed inset-0 z-40"
            onClick={() => setIsOpen(false)}
          />
          <div className="absolute right-0 mt-3 w-[min(20rem,calc(100vw-2rem))] overflow-hidden rounded-2xl border border-solar-amber/20 bg-white/95 shadow-[0_18px_50px_rgba(36,32,24,0.16)] backdrop-blur-xl z-50">
            <div className="border-b border-border/70 bg-gradient-to-br from-solar-amber/10 via-background to-white p-4">
              <div className="flex items-start justify-between gap-3">
                <div className="flex min-w-0 items-center gap-3">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-solar-amber text-white shadow-sm ring-4 ring-solar-amber/10">
                    {session.user.image ? (
                      <img
                        src={session.user.image}
                        alt=""
                        className="h-11 w-11 rounded-full"
                      />
                    ) : (
                      <User className="h-5 w-5" />
                    )}
                  </span>
                  <div className="min-w-0">
                  <p className="text-sm font-medium text-graphite-ink truncate">
                    {session.user.name || 'User'}
                  </p>
                  <p className="text-xs text-muted-foreground truncate">
                    {session.user.email}
                  </p>
                  </div>
                </div>
                <MemberBadge tier={tier} />
              </div>

              <div className="mt-4 grid grid-cols-[1fr_auto] items-center gap-3 rounded-xl bg-graphite-ink px-4 py-3 text-white shadow-sm">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-white/60">Available Credits</p>
                  <p className="mt-1 text-2xl font-semibold tracking-tight">
                    {creditsLoading ? '…' : creditBalance === null ? '—' : creditBalance}
                  </p>
                </div>
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-solar-amber text-graphite-ink">
                  <Coins className="h-5 w-5" />
                </span>
              </div>

              <div className="mt-2 flex items-center justify-between px-1 text-xs text-muted-foreground">
                <span>Current plan</span>
                <span className="font-semibold text-graphite-ink">{tierConfig.label}</span>
              </div>
            </div>
            <div className="space-y-1 p-2">
              {tier === 'free' && (
                <Link
                  href="/pricing"
                  onClick={() => setIsOpen(false)}
                  className="flex min-h-11 w-full items-center gap-3 rounded-xl px-3 text-sm font-semibold text-solar-amber transition-colors hover:bg-solar-amber/10"
                >
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-solar-amber/10">
                    <Sparkles className="h-4 w-4" />
                  </span>
                  Upgrade Membership
                </Link>
              )}
              <button
                type="button"
                onClick={() => {
                  setIsOpen(false);
                  signOut({ callbackUrl: '/' });
                }}
                className="flex min-h-11 w-full items-center gap-3 rounded-xl px-3 text-sm text-muted-foreground transition-colors hover:bg-muted"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-muted">
                  <LogOut className="h-4 w-4" />
                </span>
                Sign Out
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

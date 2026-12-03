'use client';

import Script from 'next/script';
import { useEffect } from 'react';
import { useCookieConsent } from './cookie-consent-context';

const PLAUSIBLE_DOMAIN = process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN || 'logoreview.org';
const PLAUSIBLE_SRC_URL = process.env.NEXT_PUBLIC_PLAUSIBLE_SRC_URL || 'https://plausible.shipsolo.io/js/pa-fw_w8oq4JfsTx2w-F9Uej.js';

type PlausibleEventProps = Record<string, string | number | boolean>;
type PlausibleFunction = ((eventName: string, options?: { props?: PlausibleEventProps }) => void) & {
  q?: unknown[][];
  init?: (options?: Record<string, unknown>) => void;
  o?: Record<string, unknown>;
};
type PlausibleWindow = Window & {
  plausible?: PlausibleFunction;
};

function getPlausibleWindow() {
  return window as PlausibleWindow;
}

export function PlausibleAnalytics() {
  const { hasConsent } = useCookieConsent();
  
  useEffect(() => {
    if (typeof window === 'undefined' || !hasConsent) return;

    const analyticsWindow = getPlausibleWindow();
    analyticsWindow.plausible = analyticsWindow.plausible || ((function plausibleQueue(...args: unknown[]) {
      const plausible = analyticsWindow.plausible as PlausibleFunction;
      plausible.q = plausible.q || [];
      plausible.q.push(args);
    }) as PlausibleFunction);
    analyticsWindow.plausible.init = analyticsWindow.plausible.init || function plausibleInit(options?: Record<string, unknown>) {
      analyticsWindow.plausible!.o = options || {};
    };
    analyticsWindow.plausible.init();
  }, [hasConsent]);

  if (process.env.NODE_ENV === 'development' || !PLAUSIBLE_SRC_URL || !hasConsent) {
    return null;
  }

  return (
    <>
      <Script id="plausible-init" strategy="afterInteractive">
        {`
          window.plausible=window.plausible||function(){(plausible.q=plausible.q||[]).push(arguments)},plausible.init=plausible.init||function(i){plausible.o=i||{}};
          plausible.init();
        `}
      </Script>
      <Script
        id="plausible-analytics"
        src={PLAUSIBLE_SRC_URL}
        strategy="afterInteractive"
        data-domain={PLAUSIBLE_DOMAIN}
      />
    </>
  );
}

export function trackPlausibleEvent(eventName: string, props?: PlausibleEventProps) {
  if (typeof window === 'undefined') return;

  const analyticsWindow = getPlausibleWindow();
  if (analyticsWindow.plausible) {
    analyticsWindow.plausible(eventName, props ? { props } : undefined);
  }
}

'use client';

import Script from 'next/script';
import { usePathname, useSearchParams } from 'next/navigation';
import { Suspense, useEffect, useRef } from 'react';
import { useCookieConsent } from './cookie-consent-context';

const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || 'G-GJ1VGNL9D3';
const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID || 'GTM-N7JW2RJV';

type GoogleAnalyticsWindow = Window & {
  gtag?: (...args: unknown[]) => void;
};

function GoogleAnalyticsPageView() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const isInitialRender = useRef(true);

  useEffect(() => {
    if (isInitialRender.current) {
      isInitialRender.current = false;
      return;
    }

    const analyticsWindow = window as GoogleAnalyticsWindow;
    if (!GA_MEASUREMENT_ID || !analyticsWindow.gtag) return;

    const url = pathname + (searchParams.toString() ? `?${searchParams.toString()}` : '');
    analyticsWindow.gtag('config', GA_MEASUREMENT_ID, {
      page_path: url,
    });
  }, [pathname, searchParams]);

  return null;
}

export function GoogleAnalytics() {
  const { hasConsent } = useCookieConsent();

  useEffect(() => {
    if (process.env.NODE_ENV === 'development' || !hasConsent || !GTM_ID) return;

    const existing = document.querySelector<HTMLScriptElement>(
      `script[src="https://www.googletagmanager.com/gtm.js?id=${GTM_ID}"]`,
    );
    if (existing) return;

    const script = document.createElement('script');
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`;
    document.head.appendChild(script);
  }, [hasConsent]);
  
  if (process.env.NODE_ENV === 'development' || !GA_MEASUREMENT_ID || !hasConsent) {
    return null;
  }

  return (
    <>
      <Script
        id="google-analytics-src"
        src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
        strategy="afterInteractive"
      />
      <Script id="google-analytics-init" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          window.gtag = gtag;
          gtag('js', new Date());
          gtag('config', '${GA_MEASUREMENT_ID}', {
            page_path: window.location.pathname,
            send_page_view: true,
            anonymize_ip: true
          });
        `}
      </Script>
      <Suspense fallback={null}>
        <GoogleAnalyticsPageView />
      </Suspense>
    </>
  );
}

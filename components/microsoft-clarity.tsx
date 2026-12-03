'use client';

import Script from 'next/script';
import { useCookieConsent } from './cookie-consent-context';

const CLARITY_PROJECT_ID = process.env.NEXT_PUBLIC_CLARITY_PROJECT_ID || 'z7welp3f6k';

type ClarityWindow = Window & {
  clarity?: (...args: string[]) => void;
};

export function MicrosoftClarity() {
  const { hasConsent } = useCookieConsent();
  
  if (process.env.NODE_ENV === 'development' || !CLARITY_PROJECT_ID || !hasConsent) {
    return null;
  }

  return (
    <Script id="microsoft-clarity" strategy="afterInteractive">
      {`
        (function(c,l,a,r,i,t,y){
          c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
          t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
          y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
        })(window, document, "clarity", "script", "${CLARITY_PROJECT_ID}");
      `}
    </Script>
  );
}

export function setClarityAttribute(key: string, value: string) {
  if (typeof window === 'undefined') return;

  const analyticsWindow = window as ClarityWindow;
  if (analyticsWindow.clarity) {
    analyticsWindow.clarity('set', key, value);
  }
}

export function identifyClarityUser(userId: string, sessionId?: string) {
  if (typeof window === 'undefined') return;

  const analyticsWindow = window as ClarityWindow;
  if (analyticsWindow.clarity) {
    analyticsWindow.clarity('identify', userId, sessionId || '');
  }
}

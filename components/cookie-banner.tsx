'use client';

import { useCookieConsent } from './cookie-consent-context';

export function CookieBanner() {
  const { consent, mounted, acceptCookies, declineCookies } = useCookieConsent();

  // Wait until localStorage has been read so accepted users do not see a banner flash.
  if (!mounted || consent !== null) {
    return null;
  }

  return (
    <div className="fixed bottom-0 inset-x-0 bg-gray-900 text-white p-4 z-50 shadow-lg">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex-1 text-center sm:text-left">
          <p className="text-sm sm:text-base">
            We use cookies to enhance your experience, analyze site traffic, and for marketing purposes. 
            By continuing to use this site, you consent to our use of cookies.{' '}
            <a href="/privacy" className="underline hover:text-amber-400 transition">
              Learn more
            </a>
          </p>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={declineCookies}
            className="px-4 py-2 text-sm border border-white rounded hover:bg-gray-800 transition whitespace-nowrap"
          >
            Decline
          </button>
          <button
            onClick={acceptCookies}
            className="px-4 py-2 text-sm bg-amber-500 rounded hover:bg-amber-600 transition whitespace-nowrap"
          >
            Accept All
          </button>
        </div>
      </div>
    </div>
  );
}

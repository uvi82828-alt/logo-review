'use client';

import { createContext, useContext, useEffect, useState, ReactNode } from 'react';

type ConsentValue = 'accepted' | 'declined' | null;

interface CookieConsentContextType {
  consent: ConsentValue;
  acceptCookies: () => void;
  declineCookies: () => void;
  hasConsent: boolean;
  mounted: boolean;
}

const CookieConsentContext = createContext<CookieConsentContextType | undefined>(undefined);

const CONSENT_STORAGE_KEY = 'cookieConsent';

export function CookieConsentProvider({ children }: { children: ReactNode }) {
  const [consent, setConsent] = useState<ConsentValue>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      const storedConsent = localStorage.getItem(CONSENT_STORAGE_KEY) as ConsentValue;
      setConsent(storedConsent);
      setMounted(true);
    }, 0);

    return () => window.clearTimeout(timer);
  }, []);

  const acceptCookies = () => {
    localStorage.setItem(CONSENT_STORAGE_KEY, 'accepted');
    setConsent('accepted');
  };

  const declineCookies = () => {
    localStorage.setItem(CONSENT_STORAGE_KEY, 'declined');
    setConsent('declined');
  };

  const hasConsent = consent === 'accepted';

  // Always render children on the server. If we return null before mount, the whole
  // site body disappears from raw HTML and SEO crawlers report missing H1/outgoing links.
  return (
    <CookieConsentContext.Provider value={{ consent, acceptCookies, declineCookies, hasConsent, mounted }}>
      {children}
    </CookieConsentContext.Provider>
  );
}

export function useCookieConsent() {
  const context = useContext(CookieConsentContext);
  if (context === undefined) {
    throw new Error('useCookieConsent must be used within a CookieConsentProvider');
  }
  return context;
}

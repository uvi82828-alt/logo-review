import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { OrganizationSchema, WebApplicationSchema } from "@/components/schema";
import { GoogleAnalytics } from "@/components/google-analytics";
import { MicrosoftClarity } from "@/components/microsoft-clarity";
import { PlausibleAnalytics } from "@/components/plausible-analytics";
import { SessionProvider } from "@/components/session-provider";
import { CookieConsentProvider } from "@/components/cookie-consent-context";
import { CookieBanner } from "@/components/cookie-banner";
import { FloatingFeedback } from "@/components/floating-feedback";
import "./globals.css";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://logoreview.org'),
  title: {
    default: "Free AI Logo Analysis Tool | Expert Review | Logo Review",
    template: "%s | Logo Review",
  },
  description: "Get professional AI-powered logo analysis in 30 seconds. Free, no signup. Actionable design insights across 10 dimensions—brand strategy, color, and typography.",
  keywords: ["logo analysis", "logo review", "logo checker", "free logo analysis", "AI logo evaluation", "logo design tool"],
  authors: [{ name: "Logo Review" }],
  creator: "Logo Review",
  publisher: "Logo Review",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://logoreview.org',
    siteName: 'Logo Review',
    title: 'Free Logo Analysis Tool | Expert Design Insights',
    description: 'Get professional logo analysis in 30 seconds. Free, no signup required. Actionable design insights across 10 dimensions.',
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
    title: 'Free Logo Analysis Tool | Expert Design Insights',
    description: 'Get professional logo analysis in 30 seconds. Free, no signup required.',
    images: ['/og-image.png'],
  },
  alternates: {
    canonical: 'https://logoreview.org',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <meta name="theme-color" content="#F59E0B" />
        <OrganizationSchema />
        <WebApplicationSchema />
      </head>
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <SessionProvider>
          <CookieConsentProvider>
            <GoogleAnalytics />
            <MicrosoftClarity />
            <PlausibleAnalytics />
            {children}
            <FloatingFeedback />
            <CookieBanner />
          </CookieConsentProvider>
        </SessionProvider>
      </body>
    </html>
  );
}

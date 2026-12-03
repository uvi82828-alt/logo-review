'use client';

import Link from 'next/link';
import { useState, useRef, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { UserMenu } from './user-menu';

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [toolsOpen, setToolsOpen] = useState(false);
  const [inspirationOpen, setInspirationOpen] = useState(false);
  const [mobileToolsOpen, setMobileToolsOpen] = useState(false);
  const [mobileInspirationOpen, setMobileInspirationOpen] = useState(false);
  const toolsRef = useRef<HTMLDivElement>(null);
  const inspirationRef = useRef<HTMLDivElement>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (toolsRef.current && !toolsRef.current.contains(event.target as Node)) {
        setToolsOpen(false);
      }
      if (inspirationRef.current && !inspirationRef.current.contains(event.target as Node)) {
        setInspirationOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <nav className="container flex h-16 items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center space-x-2">
          <span className="text-2xl font-bold text-graphite-ink">
            Logo<span className="text-solar-amber">Review</span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center space-x-6 lg:flex">
          <Link
            href="/"
            className="text-xs uppercase tracking-widest text-muted-foreground transition-colors hover:text-foreground hover:underline"
          >
            Home
          </Link>

          {/* TOOLS Dropdown */}
          <div ref={toolsRef} className="relative">
            <button
              onClick={() => setToolsOpen(!toolsOpen)}
              className="text-xs uppercase tracking-widest text-muted-foreground transition-colors hover:text-foreground hover:underline flex items-center gap-1"
              aria-expanded={toolsOpen}
              aria-haspopup="true"
            >
              TOOLS
              <svg
                className={`w-3 h-3 transition-transform ${toolsOpen ? 'rotate-180' : ''}`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>

            {/* Dropdown Menu */}
            {toolsOpen && (
              <div className="absolute top-full left-0 mt-2 w-64 bg-white border border-gray-200 rounded-lg shadow-lg py-2">
                <Link
                  href="/tools/file-resolution-readiness"
                  className="block px-4 py-3 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                  onClick={() => setToolsOpen(false)}
                >
                  <div className="font-medium">Complete Logo Check</div>
                  <div className="mt-1 text-xs text-gray-500">Check logo files before production</div>
                </Link>
                <Link
                  href="/tools/asset-preparation"
                  className="block px-4 py-3 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                  onClick={() => setToolsOpen(false)}
                >
                  <div className="font-medium">Asset Preparation</div>
                  <div className="mt-1 text-xs text-gray-500">Prepare and export a clean logo asset</div>
                </Link>
                <Link
                  href="/tools/favicon-generator"
                  className="block px-4 py-3 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                  onClick={() => setToolsOpen(false)}
                >
                  <div className="font-medium">Favicon Generator</div>
                  <div className="mt-1 text-xs text-gray-500">Create ICO and website icon files</div>
                </Link>
                <Link
                  href="/tools"
                  className="block px-4 py-3 text-sm text-gray-700 hover:bg-gray-50 transition-colors border-b border-gray-100"
                  onClick={() => setToolsOpen(false)}
                >
                  <div className="font-medium">All Tools</div>
                  <div className="text-xs text-gray-500 mt-1">View complete tool directory</div>
                </Link>
                <Link
                  href="/tools/logo-analysis"
                  className="block px-4 py-3 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                  onClick={() => setToolsOpen(false)}
                >
                  <div className="font-medium">Logo Analysis</div>
                  <div className="text-xs text-gray-500 mt-1">Expert logo design evaluation</div>
                </Link>
                <Link
                  href="/tools/brand-logo-analysis"
                  className="block px-4 py-3 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                  onClick={() => setToolsOpen(false)}
                >
                  <div className="font-medium">Brand Logo Analysis</div>
                  <div className="text-xs text-gray-500 mt-1">10-dimension company logo test</div>
                </Link>

              </div>
            )}
          </div>

          {/* INSPIRATION Dropdown */}
          <div ref={inspirationRef} className="relative">
            <button
              onClick={() => setInspirationOpen(!inspirationOpen)}
              className="text-xs uppercase tracking-widest text-muted-foreground transition-colors hover:text-foreground hover:underline flex items-center gap-1"
              aria-expanded={inspirationOpen}
              aria-haspopup="true"
            >
              INSPIRATION
              <svg
                className={`w-3 h-3 transition-transform ${inspirationOpen ? 'rotate-180' : ''}`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>

            {/* Dropdown Menu */}
            {inspirationOpen && (
              <div className="absolute top-full left-0 mt-2 w-64 bg-white border border-gray-200 rounded-lg shadow-lg py-2 max-h-96 overflow-y-auto">
                <Link
                  href="/inspiration/tech"
                  className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                  onClick={() => setInspirationOpen(false)}
                >
                  Tech Logo Design
                </Link>
                <Link
                  href="/inspiration/food-beverage"
                  className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                  onClick={() => setInspirationOpen(false)}
                >
                  Food & Beverage
                </Link>
                <Link
                  href="/inspiration/fashion"
                  className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                  onClick={() => setInspirationOpen(false)}
                >
                  Fashion
                </Link>
                <Link
                  href="/inspiration/health-beauty"
                  className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                  onClick={() => setInspirationOpen(false)}
                >
                  Health & Beauty
                </Link>
                <Link
                  href="/inspiration/finance"
                  className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                  onClick={() => setInspirationOpen(false)}
                >
                  Finance
                </Link>
                <Link
                  href="/inspiration/education"
                  className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                  onClick={() => setInspirationOpen(false)}
                >
                  Education
                </Link>
                <Link
                  href="/inspiration/entertainment"
                  className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                  onClick={() => setInspirationOpen(false)}
                >
                  Entertainment
                </Link>
                <Link
                  href="/inspiration/retail"
                  className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                  onClick={() => setInspirationOpen(false)}
                >
                  Retail
                </Link>
                <Link
                  href="/inspiration/sports-fitness"
                  className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                  onClick={() => setInspirationOpen(false)}
                >
                  Sports & Fitness
                </Link>
                <Link
                  href="/inspiration/travel-hospitality"
                  className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                  onClick={() => setInspirationOpen(false)}
                >
                  Travel & Hospitality
                </Link>
                <Link
                  href="/inspiration/automotive"
                  className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                  onClick={() => setInspirationOpen(false)}
                >
                  Automotive
                </Link>
              </div>
            )}
          </div>

          <Link
            href="/examples"
            className="text-xs uppercase tracking-widest text-muted-foreground transition-colors hover:text-foreground hover:underline"
          >
            Examples
          </Link>
          <Link
            href="/blog"
            className="text-xs uppercase tracking-widest text-muted-foreground transition-colors hover:text-foreground hover:underline"
          >
            Blog
          </Link>
          <Link
            href="/pricing"
            className="text-xs uppercase tracking-widest text-muted-foreground transition-colors hover:text-foreground hover:underline"
          >
            Pricing
          </Link>
          <Link
            href="/feedback"
            className="text-xs uppercase tracking-widest text-muted-foreground transition-colors hover:text-foreground hover:underline"
          >
            Feedback
          </Link>

          <UserMenu />

          <Link
            href="/#upload"
            className="bg-solar-amber text-graphite-ink px-8 py-3 text-xs uppercase tracking-widest font-bold hover:opacity-90 transition-opacity rounded-md"
          >
            Get Started
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <div className="flex items-center gap-3 lg:hidden">
          <UserMenu />
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="p-1"
            aria-label="Toggle menu"
          >
            {isMenuOpen ? (
              <X className="h-6 w-6 text-graphite-ink" />
            ) : (
              <Menu className="h-6 w-6 text-graphite-ink" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="border-b border-border bg-background px-6 py-4 lg:hidden">
          <div className="flex flex-col gap-4">
            <Link
              href="/"
              className="order-1 inline-flex min-h-11 items-center text-xs uppercase tracking-widest text-muted-foreground hover:text-foreground hover:underline transition-colors py-2"
              onClick={() => setIsMenuOpen(false)}
            >
              Home
            </Link>

            <Link
              href="/pricing"
              className="order-6 inline-flex min-h-11 items-center text-xs uppercase tracking-widest text-muted-foreground hover:text-foreground hover:underline transition-colors py-2"
              onClick={() => setIsMenuOpen(false)}
            >
              Pricing
            </Link>
            <Link
              href="/feedback"
              className="order-7 inline-flex min-h-11 items-center text-xs uppercase tracking-widest text-muted-foreground hover:text-foreground hover:underline transition-colors py-2"
              onClick={() => setIsMenuOpen(false)}
            >
              Feedback
            </Link>

            {/* Mobile TOOLS Section */}
            <div className={`order-2 border-t border-gray-200 pt-2 mt-2 ${mobileToolsOpen ? '' : '[&>a]:hidden'}`}>
              <button
                type="button"
                className="inline-flex min-h-11 w-full items-center justify-between text-left text-xs uppercase tracking-widest text-muted-foreground hover:text-foreground hover:underline"
                onClick={() => setMobileToolsOpen(!mobileToolsOpen)}
                aria-expanded={mobileToolsOpen}
              >
                TOOLS
                <span aria-hidden="true">{mobileToolsOpen ? '−' : '+'}</span>
              </button>
              <Link
                href="/tools/file-resolution-readiness"
                className="text-sm text-gray-700 hover:text-foreground hover:underline transition-colors py-2 ml-2 block"
                onClick={() => setIsMenuOpen(false)}
              >
                Complete Logo Check
              </Link>
              <Link
                href="/tools/asset-preparation"
                className="text-sm text-gray-700 hover:text-foreground hover:underline transition-colors py-2 ml-2 block"
                onClick={() => setIsMenuOpen(false)}
              >
                Asset Preparation
              </Link>
              <Link
                href="/tools/favicon-generator"
                className="text-sm text-gray-700 hover:text-foreground hover:underline transition-colors py-2 ml-2 block"
                onClick={() => setIsMenuOpen(false)}
              >
                Favicon Generator
              </Link>
              <Link
                href="/tools/logo-analysis"
                className="text-sm text-gray-700 hover:text-foreground hover:underline transition-colors py-2 ml-2 block"
                onClick={() => setIsMenuOpen(false)}
              >
                Logo Analysis
              </Link>
              <Link
                href="/tools/brand-logo-analysis"
                className="text-sm text-gray-700 hover:text-foreground hover:underline transition-colors py-2 ml-2 block"
                onClick={() => setIsMenuOpen(false)}
              >
                Brand Logo Analysis
              </Link>

            </div>

            {/* Mobile INSPIRATION Section */}
            <div className={`order-3 border-t border-gray-200 pt-2 mt-2 ${mobileInspirationOpen ? '' : '[&>a]:hidden'}`}>
              <button
                type="button"
                className="inline-flex min-h-11 w-full items-center justify-between text-left text-xs uppercase tracking-widest text-muted-foreground hover:text-foreground hover:underline"
                onClick={() => setMobileInspirationOpen(!mobileInspirationOpen)}
                aria-expanded={mobileInspirationOpen}
              >
                INSPIRATION
                <span aria-hidden="true">{mobileInspirationOpen ? '−' : '+'}</span>
              </button>
              <Link
                href="/inspiration/tech"
                className="text-sm text-gray-700 hover:text-foreground hover:underline transition-colors py-2 ml-2 block"
                onClick={() => setIsMenuOpen(false)}
              >
                Tech
              </Link>
              <Link
                href="/inspiration/food-beverage"
                className="text-sm text-gray-700 hover:text-foreground hover:underline transition-colors py-2 ml-2 block"
                onClick={() => setIsMenuOpen(false)}
              >
                Food & Beverage
              </Link>
              <Link
                href="/inspiration/fashion"
                className="text-sm text-gray-700 hover:text-foreground hover:underline transition-colors py-2 ml-2 block"
                onClick={() => setIsMenuOpen(false)}
              >
                Fashion
              </Link>
              <Link
                href="/inspiration/health-beauty"
                className="text-sm text-gray-700 hover:text-foreground hover:underline transition-colors py-2 ml-2 block"
                onClick={() => setIsMenuOpen(false)}
              >
                Health & Beauty
              </Link>
              <Link
                href="/inspiration/finance"
                className="text-sm text-gray-700 hover:text-foreground hover:underline transition-colors py-2 ml-2 block"
                onClick={() => setIsMenuOpen(false)}
              >
                Finance
              </Link>
              <Link
                href="/inspiration/education"
                className="text-sm text-gray-700 hover:text-foreground hover:underline transition-colors py-2 ml-2 block"
                onClick={() => setIsMenuOpen(false)}
              >
                Education
              </Link>
              <Link
                href="/inspiration/entertainment"
                className="text-sm text-gray-700 hover:text-foreground hover:underline transition-colors py-2 ml-2 block"
                onClick={() => setIsMenuOpen(false)}
              >
                Entertainment
              </Link>
              <Link
                href="/inspiration/retail"
                className="text-sm text-gray-700 hover:text-foreground hover:underline transition-colors py-2 ml-2 block"
                onClick={() => setIsMenuOpen(false)}
              >
                Retail
              </Link>
              <Link
                href="/inspiration/sports-fitness"
                className="text-sm text-gray-700 hover:text-foreground hover:underline transition-colors py-2 ml-2 block"
                onClick={() => setIsMenuOpen(false)}
              >
                Sports & Fitness
              </Link>
              <Link
                href="/inspiration/travel-hospitality"
                className="text-sm text-gray-700 hover:text-foreground hover:underline transition-colors py-2 ml-2 block"
                onClick={() => setIsMenuOpen(false)}
              >
                Travel & Hospitality
              </Link>
              <Link
                href="/inspiration/automotive"
                className="text-sm text-gray-700 hover:text-foreground hover:underline transition-colors py-2 ml-2 block"
                onClick={() => setIsMenuOpen(false)}
              >
                Automotive
              </Link>
            </div>

            <Link
              href="/examples"
              className="order-4 inline-flex min-h-11 items-center text-xs uppercase tracking-widest text-muted-foreground hover:text-foreground hover:underline transition-colors py-2"
              onClick={() => setIsMenuOpen(false)}
            >
              Examples
            </Link>
            <Link
              href="/blog"
              className="order-5 inline-flex min-h-11 items-center text-xs uppercase tracking-widest text-muted-foreground hover:text-foreground hover:underline transition-colors py-2"
              onClick={() => setIsMenuOpen(false)}
            >
              Blog
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}

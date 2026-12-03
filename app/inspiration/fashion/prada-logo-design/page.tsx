import type { Metadata } from 'next';
import Link from 'next/link';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';

export const metadata: Metadata = {
  title: 'Prada Logo Design Analysis | Coming Soon | Logo Review',
  description: 'Prada logo design analysis is coming soon. Explore available luxury fashion logo breakdowns including Chanel, Gucci, and Louis Vuitton on Logo Review.',
  keywords: ['prada logo', 'luxury fashion logo', 'italian fashion logo', 'prada logo design', 'coming soon'],
  alternates: {
    canonical: 'https://logoreview.org/inspiration/fashion/prada-logo-design',
  },
};

export default function PradaLogoDesignComingSoonPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1 bg-gradient-to-b from-white to-gray-50">
        <section className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <nav className="mb-8 flex flex-wrap items-center gap-2 text-sm text-gray-500" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-gray-900">Home</Link>
            <span>/</span>
            <Link href="/inspiration" className="hover:text-gray-900">Inspiration</Link>
            <span>/</span>
            <Link href="/inspiration/fashion" className="hover:text-gray-900">Fashion</Link>
            <span>/</span>
            <span className="text-gray-900">Prada</span>
          </nav>

          <div className="rounded-3xl border border-gray-200 bg-white p-8 shadow-sm sm:p-10">
            <div className="mb-6 inline-flex rounded-full border border-amber-200 bg-amber-50 px-4 py-2 text-sm font-semibold text-amber-700">
              Coming Soon
            </div>
            <h1 className="text-4xl font-bold tracking-tight text-gray-950 sm:text-5xl">
              Prada Logo Design Analysis
            </h1>
            <p className="mt-6 text-lg leading-8 text-gray-600">
              A full Prada logo breakdown is being prepared. The analysis will focus on its wordmark-first luxury identity, restrained typography, triangle plaque usage, and how minimalism supports premium positioning.
            </p>

            <div className="mt-10 grid gap-4 sm:grid-cols-3">
              <Link href="/inspiration/fashion/chanel-logo-design" className="rounded-2xl border border-gray-200 p-5 transition hover:border-gray-900 hover:shadow-md">
                <p className="text-sm font-semibold uppercase tracking-wide text-gray-500">Luxury</p>
                <h2 className="mt-2 text-lg font-bold text-gray-950">Chanel</h2>
                <p className="mt-2 text-sm leading-6 text-gray-600">Interlocking initials and timeless luxury recognition.</p>
              </Link>
              <Link href="/inspiration/fashion/gucci-logo-design" className="rounded-2xl border border-gray-200 p-5 transition hover:border-gray-900 hover:shadow-md">
                <p className="text-sm font-semibold uppercase tracking-wide text-gray-500">Luxury</p>
                <h2 className="mt-2 text-lg font-bold text-gray-950">Gucci</h2>
                <p className="mt-2 text-sm leading-6 text-gray-600">Founder-initial monogram and heritage identity.</p>
              </Link>
              <Link href="/inspiration/fashion/louis-vuitton-logo-design" className="rounded-2xl border border-gray-200 p-5 transition hover:border-gray-900 hover:shadow-md">
                <p className="text-sm font-semibold uppercase tracking-wide text-gray-500">Luxury</p>
                <h2 className="mt-2 text-lg font-bold text-gray-950">Louis Vuitton</h2>
                <p className="mt-2 text-sm leading-6 text-gray-600">Monogram systems across products and patterns.</p>
              </Link>
            </div>

            <div className="mt-10 flex flex-wrap gap-3">
              <Link href="/inspiration/fashion" className="rounded-full bg-gray-950 px-5 py-3 text-sm font-semibold text-white hover:bg-gray-800">
                Browse Fashion Logos
              </Link>
              <Link href="/inspiration" className="rounded-full border border-gray-300 px-5 py-3 text-sm font-semibold text-gray-900 hover:bg-gray-50">
                All Inspiration
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

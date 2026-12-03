import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, FlaskConical } from 'lucide-react';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';

export const metadata: Metadata = {
  title: 'Logo Design Examples | Real Analysis Examples | Logo Review',
  description: 'Explore real-world logo analysis examples and see how professional designers use Logo Review insights to improve brand identity and logo design effectiveness.',
  keywords: ['logo design examples', 'logo analysis examples', 'brand identity examples', 'logo design review'],
  alternates: { canonical: 'https://logoreview.org/examples' },
};

const EXAMPLES = [
  {
    href: '/examples/saas-startup-logo-review',
    label: 'Demonstration Case — Sample Logo Review',
    title: 'SaaS Startup Logo Review: A Sample Analysis',
    description:
      'A worked sample review of a fictional B2B SaaS mark: the top three problems across differentiation, trust, and scalability — and the recommended direction that fixes them.',
    tags: ['B2B SaaS', 'Differentiation', 'Scalability'],
  },
  {
    href: '/examples/ai-startup-logo-review',
    label: 'Demonstration Case — AI Logo Review',
    title: 'AI Startup Logo Review: Category Similarity and Scalability',
    description:
      'A sample review of an AI startup mark, showing how gradient-heavy category cues, small-size legibility, and missing monochrome options affect brand distinctiveness.',
    tags: ['AI Startup', 'Uniqueness', 'Scalability'],
  },
  {
    href: '/examples/coffee-shop-logo-review',
    label: 'Demonstration Case — Sample Logo Review',
    title: 'Coffee Shop Logo Review: A Sample Readability Analysis',
    description:
      'A sample café logo review focused on small-size clarity, cup sleeves, storefront signs, contrast, and a flexible mark system.',
    tags: ['Coffee Shop', 'Readability', 'Applications'],
  },
  {
    href: '/examples/ecommerce-logo-review',
    label: 'Demonstration Case — Sample Logo Review',
    title: 'Ecommerce Logo Review: A Sample Retail Brand Analysis',
    description:
      'A sample online-store logo review focused on marketplace thumbnails, product listings, packaging, and cross-platform consistency.',
    tags: ['Ecommerce', 'Scalability', 'Applications'],
  },
  {
    href: '/examples/logo-too-complicated-review',
    label: 'Demonstration Case — Sample Logo Review',
    title: 'Logo Too Complicated Review: A Sample Analysis',
    description:
      'A sample review of a detailed logo focused on visual hierarchy, small-size scalability, production constraints, and responsive variants.',
    tags: ['Logo Complexity', 'Scalability', 'Responsive Variants'],
  },
  {
    href: '/examples/restaurant-logo-review',
    label: 'Demonstration Case — Sample Logo Review',
    title: 'Restaurant Logo Review: A Sample Signage and Print Analysis',
    description:
      'A sample restaurant logo review focused on category cues, storefront readability, menus, takeaway labels, and print-ready use.',
    tags: ['Restaurant', 'Signage', 'Print Adaptability'],
  },
  {
    href: '/examples/app-logo-review',
    label: 'Demonstration Case — Sample Logo Review',
    title: 'App Logo Review: A Sample Icon and App-Store Analysis',
    description:
      'A sample mobile app logo review focused on small-size clarity, platform fit, accessibility, and a practical icon system.',
    tags: ['Mobile App', 'Scalability', 'Accessibility'],
  },
  {
    href: '/examples/poor-logo-typography-review',
    label: 'Demonstration Case — Sample Logo Review',
    title: 'Poor Logo Typography Review: A Sample Analysis',
    description:
      'A worked sample review focused on wordmark spacing, weight, alignment, and readability — with practical directions for a more credible typographic system.',
    tags: ['Typography', 'Readability', 'Wordmark'],
  },
];

export default function ExamplesPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <section className="py-16 md:py-24">
          <div className="container max-w-4xl">
            <h1 className="mb-6 text-4xl font-bold text-graphite-ink md:text-5xl">
              Logo Design Examples
            </h1>
            <p className="mb-10 text-lg text-muted-foreground">
              Worked sample reviews that show how a Logo Review report reads — before you run your own mark through the
              same ten dimensions.
            </p>

            <div className="grid gap-4 sm:grid-cols-2">
              {EXAMPLES.map((example) => (
                <Link
                  key={example.href}
                  href={example.href}
                  className="group flex flex-col rounded-2xl border border-border bg-white p-6 transition-all hover:-translate-y-0.5 hover:border-solar-amber/50 hover:shadow-lg"
                >
                  <span className="mb-4 inline-flex w-fit items-center gap-1.5 rounded-full bg-solar-amber/10 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-graphite-ink">
                    <FlaskConical className="h-3 w-3" aria-hidden="true" />
                    {example.label}
                  </span>
                  <h2 className="text-xl font-bold text-graphite-ink">{example.title}</h2>
                  <p className="mt-3 flex-1 text-sm leading-6 text-muted-foreground">{example.description}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {example.tags.map((tag) => (
                      <span key={tag} className="rounded-full bg-whisper-gray px-2.5 py-1 text-xs font-medium text-slate-gray">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <span className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-graphite-ink">
                    Read the sample review <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

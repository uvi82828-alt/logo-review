import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  Check,
  ExternalLink,
  Eye,
  FlaskConical,
  Layers,
  Maximize2,
  ScanLine,
  Sparkles,
} from "lucide-react";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";

const PAGE_URL = "https://logoreview.org/examples/saas-startup-logo-review";
const PUBLISHED = "2026-09-20";
const MODIFIED = "2026-09-20";

const IMG = {
  hero: "/images/examples/saas-startup-logo-review/saas-startup-logo-review-hero.png",
  scalability: "/images/examples/saas-startup-logo-review/saas-startup-logo-review-scalability.png",
  report: "/images/examples/saas-startup-logo-review/saas-startup-logo-review-report.png",
};

const ALT = {
  hero: "A sample SaaS startup logo lockup shown at large size next to the same mark reduced to a browser-tab favicon, labelled Example direction",
  scalability:
    "The sample SaaS logo rendered at 16, 32, 64, and 256 pixels on light and dark backgrounds showing where legibility breaks down",
  report: "Screenshot of the live Logo Review tool page listing the logo evaluation dimensions it reports",
};

const REVIEW_ROWS: Array<[string, string]> = [
  ["Visual Clarity", "Clear at header size, illegible in a browser tab"],
  ["Scalability", "Loses definition below roughly 24 px"],
  ["Contrast & Accessibility", "Mid-blue on white falls short of AA at small sizes"],
  ["Uniqueness", "Blue plus an abstract graph matches the category default"],
  ["Versatility", "No monochrome or dark-mode variant supplied"],
  ["Commercial Value", "Reads as a template rather than a brand"],
];

const RELATED_EXAMPLES = [
  {
    name: "SaaS Startup Logo Review (this page)",
    href: "/examples/saas-startup-logo-review",
    note: "The full sample review you are reading — differentiation, trust, and scalability for a fictional B2B SaaS brand.",
  },
  {
    name: "All logo review examples",
    href: "/examples",
    note: "Browse the Examples library: sample logo reviews that show how a report reads before you run your own.",
  },
];

const RELATED_READING = [
  {
    name: "Logo design blog",
    href: "/blog",
    note: "Background articles on colour psychology, typography, and brand identity design principles.",
  },
  {
    name: "Logo Evaluation Criteria",
    href: "/evaluation-criteria",
    note: "The ten dimensions every review on this page is measured against, explained in full.",
  },
  {
    name: "Tech logo design inspiration",
    href: "/inspiration/tech",
    note: "How established software brands handle small sizes, dark backgrounds, and category crowding.",
  },
];

const SOURCES: Array<[string, string]> = [
  [
    "Ehrenberg-Bass Institute — Brands of Distinction (distinctive assets)",
    "https://marketingscience.info/news-and-insights/brands-of-distinction",
  ],
  [
    "web.dev — Building an adaptive favicon",
    "https://web.dev/articles/building/an-adaptive-favicon",
  ],
];

export const metadata: Metadata = {
  title: {
    absolute: "SaaS Startup Logo Review: A Sample Analysis | Logo Review",
  },
  description:
    "A sample SaaS startup logo review focused on differentiation, trust, and scalability — with the top problems, recommended changes, and what to fix first.",
  keywords: [
    "saas startup logo review",
    "saas logo design",
    "startup logo review",
    "b2b saas branding",
    "logo scalability",
    "logo differentiation",
    "logo trust",
    "logo review tool",
    "saas brand identity",
    "favicon logo",
  ],
  alternates: { canonical: PAGE_URL },
  openGraph: {
    type: "article",
    locale: "en_US",
    url: PAGE_URL,
    siteName: "Logo Review",
    title: "SaaS Startup Logo Review: A Sample Analysis",
    description:
      "A sample SaaS startup logo review: the top three problems a B2B SaaS mark hits on differentiation, trust, and scalability — and the changes that fix them.",
    images: [{ url: IMG.hero, width: 1536, height: 864, alt: ALT.hero }],
  },
  twitter: {
    card: "summary_large_image",
    title: "SaaS Startup Logo Review: A Sample Analysis",
    description:
      "Top problems and recommended changes in a sample SaaS startup logo review — differentiation, trust, and scalability.",
    images: [IMG.hero],
  },
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "SaaS Startup Logo Review: A Sample Analysis for a B2B SaaS Brand",
  description:
    "A sample SaaS startup logo review focused on differentiation, trust, and scalability — with the top problems, recommended changes, and what to fix first.",
  image: [
    `https://logoreview.org${IMG.hero}`,
    `https://logoreview.org${IMG.scalability}`,
    `https://logoreview.org${IMG.report}`,
  ],
  author: { "@type": "Organization", name: "Logo Review", url: "https://logoreview.org" },
  publisher: {
    "@type": "Organization",
    name: "Logo Review",
    url: "https://logoreview.org",
    logo: { "@type": "ImageObject", url: "https://logoreview.org/logo.png" },
  },
  articleSection: "Examples",
  about: ["SaaS startup logo review", "logo scalability", "logo differentiation"],
  keywords:
    "saas startup logo review, saas logo design, startup logo review, b2b saas branding, logo scalability, logo differentiation, logo trust, logo review tool, saas brand identity, favicon logo",
  datePublished: PUBLISHED,
  dateModified: MODIFIED,
  mainEntityOfPage: PAGE_URL,
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://logoreview.org/" },
    { "@type": "ListItem", position: 2, name: "Examples", item: "https://logoreview.org/examples" },
    { "@type": "ListItem", position: 3, name: "SaaS Startup Logo Review", item: PAGE_URL },
  ],
};

function SectionHeading({
  kicker,
  title,
  id,
  children,
}: {
  kicker: string;
  title: string;
  id: string;
  children?: ReactNode;
}) {
  return (
    <div className="mb-6">
      <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-solar-amber">{kicker}</p>
      <h2 id={id} className="mb-4 text-2xl font-bold tracking-tight text-graphite-ink md:text-3xl">
        {title}
      </h2>
      {children ? <div className="space-y-4 text-base leading-8 text-slate-gray">{children}</div> : null}
    </div>
  );
}

function ExampleDirectionTag({ className = "" }: { className?: string }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border border-solar-amber/40 bg-solar-amber/10 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-graphite-ink ${className}`}
    >
      <FlaskConical className="h-3 w-3" aria-hidden="true" />
      Example direction
    </span>
  );
}

function EditorialImage({
  src,
  alt,
  width,
  height,
  caption,
  priority = false,
  label,
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption: string;
  priority?: boolean;
  label?: boolean;
}) {
  return (
    <figure>
      <img
        src={src}
        alt={alt}
        width={width}
        height={height}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
        decoding={priority ? "sync" : "async"}
        className="h-auto w-full rounded-2xl border border-border bg-white shadow-[0_20px_60px_-34px_rgba(24,24,27,0.55)]"
      />
      <figcaption className="mt-3 flex flex-wrap items-center gap-2 text-xs leading-5 text-muted-foreground">
        {label ? <ExampleDirectionTag /> : null}
        <span>{caption}</span>
      </figcaption>
    </figure>
  );
}

export default function SaasStartupLogoReviewPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Header />

      <main className="flex-1">
        {/* Breadcrumb */}
        <div className="border-b border-border bg-white">
          <div className="mx-auto max-w-7xl px-4 py-3 sm:px-6 lg:px-8">
            <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-sm">
              <Link href="/" className="text-muted-foreground transition-colors hover:text-graphite-ink">
                Home
              </Link>
              <span aria-hidden="true" className="text-gray-300">
                /
              </span>
              <Link href="/examples" className="text-muted-foreground transition-colors hover:text-graphite-ink">
                Examples
              </Link>
              <span aria-hidden="true" className="text-gray-300">
                /
              </span>
              <span aria-current="page" className="font-medium text-graphite-ink">
                SaaS Startup Logo Review
              </span>
            </nav>
          </div>
        </div>

        {/* Hero */}
        <section className="relative overflow-hidden bg-gradient-to-br from-graphite-ink via-[#26262b] to-[#3f3f46]">
          <div aria-hidden="true" className="absolute -right-32 -top-32 h-[28rem] w-[28rem] rounded-full bg-solar-amber/25 blur-3xl" />
          <div aria-hidden="true" className="absolute -bottom-40 -left-24 h-[26rem] w-[26rem] rounded-full bg-white/10 blur-3xl" />
          <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 md:py-20 lg:px-8 lg:py-24">
            <div className="grid items-center gap-10 lg:grid-cols-[0.92fr_1.08fr] lg:gap-14">
              <div className="text-center lg:text-left">
                {/* Demonstration labels */}
                <div className="mb-5 flex flex-wrap justify-center gap-2 lg:justify-start">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-solar-amber px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-graphite-ink">
                    <FlaskConical className="h-3.5 w-3.5" aria-hidden="true" />
                    Demonstration Case
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-white backdrop-blur-sm">
                    Sample Logo Review
                  </span>
                </div>
                <h1 className="text-balance text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-[3.4rem] lg:leading-[1.05]">
                  SaaS Startup Logo Review: A Sample Analysis for a B2B SaaS Brand
                </h1>
                <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-gray-300 lg:mx-0">
                  A worked example of the feedback a Logo Review report produces: one fictional B2B SaaS mark, read
                  against differentiation, trust, and scalability — then rebuilt under a recommended direction.
                </p>
                <div className="mt-7 flex flex-wrap justify-center gap-2 lg:justify-start">
                  {["Demonstration Case", "Sample Logo Review", "Example direction"].map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-sm font-medium text-white backdrop-blur-sm"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              <EditorialImage
                src={IMG.hero}
                alt={ALT.hero}
                width={1536}
                height={864}
                priority
                label
                caption="Sample SaaS logo lockup beside the same mark as a browser-tab favicon. The mark is illustrative, not a client logo."
              />
            </div>
          </div>
        </section>

        <article className="mx-auto max-w-4xl px-4 py-14 sm:px-6 md:py-20 lg:px-8">
          {/* Disclaimer */}
          <div className="mb-14 rounded-2xl border border-solar-amber/50 bg-solar-amber/10 p-6">
            <p className="flex items-start gap-3 text-sm leading-7 text-graphite-ink">
              <AlertTriangle className="mt-1 h-5 w-5 shrink-0 text-solar-amber" aria-hidden="true" />
              <span>
                <strong className="font-semibold">Demonstration Case — Sample Logo Review.</strong> The mark discussed
                here is a generic sample logo for a fictional B2B SaaS brand, not a client project. All visuals are
                labelled <strong className="font-semibold">Example direction</strong>. No scores, customer data, or
                delivered redesign outcomes are claimed; the page shows the kind of diagnostic feedback a Logo Review
                report produces.
              </span>
            </p>
          </div>

          {/* Before */}
          <section aria-labelledby="before" className="mb-14">
            <SectionHeading
              id="before"
              kicker="Step 1"
              title="Before: The Sample Logo as Submitted"
            >
              <p>
                The sample mark is a single lockup: a rounded-square icon holding an abstract node-and-line graph, set
                above a lowercase wordmark in a geometric sans-serif. Icon and wordmark are the same mid-blue on white,
                delivered as one flat PNG — no separate icon file, no monochrome version, no dark-mode variant.
              </p>
              <p>
                On a wide laptop screen in a pitch deck, it looks tidy. The problem appears when the same file is
                dropped where a SaaS startup actually lives: a 16-pixel browser tab, an app-style square icon, a
                documentation header, and a dark-mode pricing page. The question stops being &ldquo;does it look
                nice&rdquo; and becomes &ldquo;does it still work.&rdquo;
              </p>
            </SectionHeading>
          </section>

          {/* Context */}
          <section aria-labelledby="context" className="mb-14">
            <SectionHeading id="context" kicker="Step 2" title="Context: What This SaaS Startup Sells, and Who It Must Convince">
              <p>
                The sample brand sells B2B analytics software. Its buyers are operations and finance leads — not
                designers — and they meet the brand mid-way through a crowded vendor comparison, scrolling through
                near-identical product pages. That context sets three requirements.
              </p>
              <p>
                <strong className="font-semibold text-graphite-ink">Differentiation.</strong> In a category where most
                competitors use blue, a geometric sans, and an abstract data glyph, the mark has to stay memorable
                between meetings. Distinctiveness research is blunt here: a brand element becomes a real asset only when
                it is uniquely linked to one brand, and uniqueness matters more than raw difference (
                <a
                  href="https://marketingscience.info/news-and-insights/brands-of-distinction"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-solar-amber underline decoration-solar-amber/40 underline-offset-2 hover:decoration-solar-amber"
                >
                  Ehrenberg-Bass Institute
                </a>
                ).
              </p>
              <p>
                <strong className="font-semibold text-graphite-ink">Trust.</strong> Enterprise buyers read visual craft
                as a proxy for product quality. A logo that breaks at small sizes or on dark backgrounds reads as
                unfinished, and unfinished reads as risky.
              </p>
              <p>
                <strong className="font-semibold text-graphite-ink">Scalability.</strong> One identity has to hold up as
                a favicon, an app icon, a documentation header, a conference banner, an invoice, and a browser tab in
                both light and dark mode.
              </p>
              <p>
                Those three pressures are exactly what the{" "}
                <Link
                  href="/evaluation-criteria"
                  className="font-medium text-solar-amber underline decoration-solar-amber/40 underline-offset-2 hover:decoration-solar-amber"
                >
                  Logo Evaluation Criteria
                </Link>{" "}
                are built to measure.
              </p>
            </SectionHeading>
          </section>

          {/* Review snapshot */}
          <section aria-labelledby="snapshot" className="mb-14">
            <SectionHeading
              id="snapshot"
              kicker="Step 3"
              title="Review Snapshot: How the Sample Mark Reads Against Evaluation Criteria"
            >
              <p>
                Reviewed against the same ten dimensions a{" "}
                <Link
                  href="/tools/logo-analysis"
                  className="font-medium text-solar-amber underline decoration-solar-amber/40 underline-offset-2 hover:decoration-solar-amber"
                >
                  Logo Review report
                </Link>{" "}
                uses — Visual Clarity, Contrast &amp; Accessibility, Color Harmony, Scalability, Shape &amp; Balance,
                Typography, Uniqueness, Versatility, Application, and Commercial Value — the sample mark splits into a
                few genuine strengths and one connected cluster of weaknesses. No numeric scores appear here, because
                the mark is illustrative; what follows is the qualitative read a reviewer would give.
              </p>
              <p>
                <strong className="font-semibold text-graphite-ink">What holds up.</strong> The proportion of icon to
                wordmark is balanced, one typeface keeps a consistent voice, and the mark is deliberately restrained.
              </p>
              <p>
                <strong className="font-semibold text-graphite-ink">What slips.</strong> Every weakness traces back to
                one decision: a single flat lockup, in a single colour, used in every context.
              </p>
            </SectionHeading>

            <div className="overflow-hidden rounded-2xl border border-border">
              <table className="w-full border-collapse text-left text-sm">
                <caption className="sr-only">
                  Sample diagnostic read of the generic SaaS mark against six evaluation dimensions.
                </caption>
                <thead>
                  <tr className="bg-whisper-gray">
                    <th scope="col" className="px-4 py-3 font-semibold text-graphite-ink">
                      Dimension
                    </th>
                    <th scope="col" className="px-4 py-3 font-semibold text-graphite-ink">
                      Reviewer&rsquo;s read
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {REVIEW_ROWS.map(([dimension, read], index) => (
                    <tr key={dimension} className={index % 2 === 0 ? "bg-white" : "bg-whisper-gray/60"}>
                      <th scope="row" className="whitespace-nowrap px-4 py-3 align-top font-medium text-graphite-ink">
                        {dimension}
                      </th>
                      <td className="px-4 py-3 align-top text-slate-gray">{read}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="mt-8">
              <EditorialImage
                src={IMG.report}
                alt={ALT.report}
                width={1440}
                height={1413}
                caption="Capture of the live Logo Review tool page (source: logoreview.org/tools/logo-analysis), showing the evaluation dimensions it reports."
              />
            </div>
          </section>

          {/* Top 3 problems */}
          <section aria-labelledby="problems" className="mb-14">
            <SectionHeading id="problems" kicker="Step 4" title="Top 3 Problems">
              <p>
                <strong className="font-semibold text-graphite-ink">1. The icon collapses at favicon size.</strong> The
                graph uses thin strokes and small nodes. Scale it to 16 pixels and the lines smear into a speck; in a
                browser tab the mark becomes an unrecognisable block. This is the costliest failure, because the favicon
                is the one place a returning user sees the logo dozens of times a day.
              </p>
            </SectionHeading>

            <div className="mb-8">
              <EditorialImage
                src={IMG.scalability}
                alt={ALT.scalability}
                width={1440}
                height={720}
                label
                caption="The same sample mark at 16, 32, 64 and 256 px on light and dark backgrounds; legibility breaks down below roughly 24 px."
              />
            </div>

            <div className="space-y-4 text-base leading-8 text-slate-gray">
              <p>
                <strong className="font-semibold text-graphite-ink">2. The mark is category-default, not
                brand-specific.</strong> Mid-blue plus an abstract data motif is what many analytics vendors already
                use. Nothing in the icon is ownable — no distinctive shape, no unusual silhouette, no idea only this
                product could own. A mark that looks like its category is easy to forget and easy to confuse with a
                competitor.
              </p>
              <p>
                <strong className="font-semibold text-graphite-ink">3. There is no system behind the single file.</strong>{" "}
                One colour, one background, one lockup, no icon-only version. The moment the brand needs a small square,
                a dark background, or a one-colour print application, someone has to improvise — and improvisation is
                what makes a young brand look inconsistent.
              </p>
            </div>
          </section>

          {/* Recommended changes */}
          <section aria-labelledby="changes" className="mb-14">
            <SectionHeading id="changes" kicker="Step 5" title="Recommended Changes">
              <p>
                <strong className="font-semibold text-graphite-ink">Give the icon a scalable silhouette.</strong> Rebuild
                the mark so it reads as one bold shape before any internal detail: thicker strokes, fewer and larger
                nodes, and a simplified icon-only file for small contexts. Designing at 16 px first is more reliable than
                shrinking detail down. Because modern browsers accept SVG icons, one vector source can carry a simplified
                small-size version and a richer large-size version (
                <a
                  href="https://web.dev/articles/building/an-adaptive-favicon"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-solar-amber underline decoration-solar-amber/40 underline-offset-2 hover:decoration-solar-amber"
                >
                  web.dev
                </a>
                ).
              </p>
              <p>
                <strong className="font-semibold text-graphite-ink">Build one distinctive element and repeat it.</strong>{" "}
                Instead of a generic graph, commit to a single ownable shape or letterform and use it everywhere — as the
                icon, a site accent, and the app mark. Distinctive assets earn recognition through repetition, not
                variety.
              </p>
              <p>
                <strong className="font-semibold text-graphite-ink">Define a small, documented system.</strong> Ship an
                icon-only lockup, a monochrome version, and a dark-mode version, plus a rule for minimum size and clear
                space. A one-page brand sheet prevents the inconsistency that quietly damages trust.
              </p>
            </SectionHeading>
          </section>

          {/* After */}
          <section aria-labelledby="after" className="mb-14">
            <SectionHeading
              id="after"
              kicker="Step 6"
              title="After: The Same Mark Under the Recommended Direction (Example direction)"
            >
              <p>
                <strong className="font-semibold text-graphite-ink">Example direction — not a delivered result.</strong>{" "}
                Under this direction, the mark would change in a limited way rather than being redesigned from scratch: a
                bolder, higher-contrast icon that survives at 16 px; an icon-only file for tabs and app icons; a
                one-colour and a dark-mode variant; and a single distinctive shape reused across the brand. The wordmark,
                typeface, and proportion stay, because they already work. The illustration shows the direction only — it
                is a demonstration, not a customer outcome.
              </p>
            </SectionHeading>

            <ul className="grid gap-4 sm:grid-cols-2">
              {[
                { icon: ScanLine, title: "Survives at 16 px", text: "A bolder silhouette with fewer, larger nodes keeps the icon legible in a browser tab." },
                { icon: Layers, title: "Icon-only lockup", text: "A simplified square file for app icons and avatars, freed from the wordmark." },
                { icon: Eye, title: "Monochrome + dark mode", text: "Two extra variants so the mark holds up on print, dark pages, and low-contrast surfaces." },
                { icon: Sparkles, title: "One ownable shape", text: "A single distinctive element, repeated across icon, site accent, and app mark." },
              ].map((item) => (
                <li key={item.title} className="rounded-2xl border border-border bg-whisper-gray p-5">
                  <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-xl bg-white" aria-hidden="true">
                    <item.icon className="h-4.5 w-4.5 text-solar-amber" />
                  </div>
                  <h3 className="font-semibold text-graphite-ink">{item.title}</h3>
                  <p className="mt-1.5 text-sm leading-6 text-slate-gray">{item.text}</p>
                </li>
              ))}
            </ul>
          </section>

          {/* What changed */}
          <section aria-labelledby="changed" className="mb-14">
            <SectionHeading id="changed" kicker="Step 7" title="What Changed">
              <p>
                What changes is less the look than the range. The original mark was built for one context and borrowed
                into every other; the recommended direction is built for the smallest context first and expanded upward.
                Differentiation improves because one ownable shape replaces a category-default motif. Trust improves
                because the mark stays sharp wherever a buyer meets it. Scalability improves because small, monochrome,
                and dark-mode versions now exist as part of the system rather than as emergencies.
              </p>
            </SectionHeading>

            <div className="grid gap-3 sm:grid-cols-3">
              {[
                { label: "Differentiation", value: "Category-default motif → one ownable shape" },
                { label: "Trust", value: "Sharp everywhere a buyer meets the brand" },
                { label: "Scalability", value: "Small, mono and dark-mode variants by default" },
              ].map((fact) => (
                <div key={fact.label} className="rounded-2xl border border-border bg-white p-5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{fact.label}</p>
                  <p className="mt-2 flex items-start gap-2 text-sm font-medium leading-6 text-graphite-ink">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-solar-amber" aria-hidden="true" />
                    {fact.value}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Related guide and criteria */}
          <section aria-labelledby="related-guide" className="mb-14">
            <SectionHeading id="related-guide" kicker="Step 8" title="Related Guide and Evaluation Criteria">
              <p>
                To run this checklist against your own mark, start with the{" "}
                <Link
                  href="/evaluation-criteria"
                  className="font-medium text-solar-amber underline decoration-solar-amber/40 underline-offset-2 hover:decoration-solar-amber"
                >
                  Logo Evaluation Criteria
                </Link>
                , which explains all ten dimensions and what each one measures. For visual reference, browse{" "}
                <Link
                  href="/inspiration/tech"
                  className="font-medium text-solar-amber underline decoration-solar-amber/40 underline-offset-2 hover:decoration-solar-amber"
                >
                  tech logo design inspiration
                </Link>{" "}
                to see how established software brands handle small sizes and dark backgrounds, and read more breakdowns
                in the{" "}
                <Link
                  href="/examples"
                  className="font-medium text-solar-amber underline decoration-solar-amber/40 underline-offset-2 hover:decoration-solar-amber"
                >
                  Examples library
                </Link>
                . Additional background reading is collected on the{" "}
                <Link
                  href="/blog"
                  className="font-medium text-solar-amber underline decoration-solar-amber/40 underline-offset-2 hover:decoration-solar-amber"
                >
                  logo review blog
                </Link>
                .
              </p>
            </SectionHeading>
          </section>

          {/* CTA */}
          <section aria-labelledby="cta" className="mb-16">
            <SectionHeading id="cta" kicker="Step 9" title="Review Your Own SaaS Logo">
              <p>
                Upload your logo to the{" "}
                <Link
                  href="/tools/logo-analysis"
                  className="font-medium text-solar-amber underline decoration-solar-amber/40 underline-offset-2 hover:decoration-solar-amber"
                >
                  Logo Review tool
                </Link>{" "}
                and get feedback across the same ten dimensions used in this sample — visual clarity, contrast,
                scalability, typography, uniqueness, versatility, and more — with the changes that matter most for a
                startup. It takes a minute, and it is the fastest way to find out whether your mark still works at 16
                pixels.
              </p>
            </SectionHeading>
            <Link
              href="/tools/logo-analysis"
              className="inline-flex items-center gap-2 rounded-xl bg-solar-amber px-6 py-3 font-semibold text-graphite-ink shadow-sm transition-transform hover:-translate-y-0.5 hover:bg-solar-amber/90"
            >
              Analyse your logo <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </section>
        </article>

        {/* Related examples */}
        <section aria-labelledby="related-examples" className="border-t border-border bg-whisper-gray">
          <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 md:py-20 lg:px-8">
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-solar-amber">Keep exploring</p>
            <h2 id="related-examples" className="mb-8 text-2xl font-bold tracking-tight text-graphite-ink md:text-3xl">
              Related logo review examples
            </h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {RELATED_EXAMPLES.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="group rounded-2xl border border-border bg-white p-5 transition-all hover:-translate-y-0.5 hover:border-solar-amber/50 hover:shadow-lg"
                >
                  <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-solar-amber/10" aria-hidden="true">
                    <BookOpen className="h-5 w-5 text-solar-amber" />
                  </div>
                  <h3 className="font-semibold text-graphite-ink">{item.name}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-gray">{item.note}</p>
                  <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-graphite-ink">
                    Open example <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </Link>
              ))}
            </div>

            {/* Related reading */}
            <h2 className="mb-6 mt-14 text-2xl font-bold tracking-tight text-graphite-ink md:text-3xl">
              Related reading and criteria
            </h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              {RELATED_READING.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="group rounded-2xl border border-border bg-white p-5 transition-all hover:-translate-y-0.5 hover:border-solar-amber/50 hover:shadow-lg"
                >
                  <h3 className="font-semibold text-graphite-ink">{item.name}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-gray">{item.note}</p>
                  <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-graphite-ink">
                    Read more <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </Link>
              ))}
            </div>

            {/* Sources */}
            <h2 className="mb-6 mt-14 text-2xl font-bold tracking-tight text-graphite-ink md:text-3xl">
              Authoritative sources
            </h2>
            <ul className="grid gap-3 md:grid-cols-2">
              {SOURCES.map(([label, href]) => (
                <li key={href}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-start gap-3 rounded-2xl border border-border bg-white p-4 transition-colors hover:border-solar-amber/50 hover:bg-white"
                  >
                    <ExternalLink className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground group-hover:text-solar-amber" aria-hidden="true" />
                    <span className="text-sm leading-6 text-slate-gray group-hover:text-graphite-ink">{label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Dark CTA band */}
        <section aria-labelledby="cta-band" className="bg-graphite-ink">
          <div className="relative mx-auto max-w-4xl overflow-hidden px-4 py-16 text-center sm:px-6 md:py-20 lg:px-8">
            <div aria-hidden="true" className="absolute -left-20 -top-24 h-64 w-64 rounded-full bg-solar-amber/20 blur-3xl" />
            <div aria-hidden="true" className="absolute -bottom-24 -right-16 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
            <div className="relative">
              <Maximize2 className="mx-auto mb-5 h-10 w-10 text-gray-400" aria-hidden="true" />
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gray-400">Logo Review tool</p>
              <h2 id="cta-band" className="mt-3 text-balance text-3xl font-bold tracking-tight text-white md:text-4xl">
                Find out if your mark still works at 16 pixels.
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-gray-300">
                Run your own logo through the same ten-dimension review used in this sample — visual clarity, contrast,
                scalability, typography, uniqueness, versatility, and more — and get the changes that matter most for a
                startup.
              </p>
              <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <Link
                  href="/tools/logo-analysis"
                  className="inline-flex items-center gap-2 rounded-xl bg-solar-amber px-6 py-3 font-semibold text-graphite-ink shadow-lg transition-transform hover:-translate-y-0.5"
                >
                  Analyse your logo <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/examples"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/30 px-6 py-3 font-semibold text-white transition-colors hover:bg-white/10"
                >
                  Browse examples
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
    </div>
  );
}

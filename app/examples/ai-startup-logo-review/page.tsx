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
  Palette,
  ScanLine,
  Sparkles,
} from "lucide-react";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";

const PAGE_URL = "https://logoreview.org/examples/ai-startup-logo-review";
const PUBLISHED = "2026-09-22";
const MODIFIED = "2026-09-22";

const IMG = {
  hero: "/images/examples/ai-startup-logo-review/ai-startup-logo-review-hero.png",
  homogenization:
    "/images/examples/ai-startup-logo-review/ai-startup-logo-review-homogenization.png",
  report: "/images/examples/ai-startup-logo-review/ai-startup-logo-review-report.png",
};

const ALT = {
  hero: "A sample AI startup logo with a purple-to-blue gradient orb icon shown at large size next to the same mark reduced to a browser-tab favicon, labelled Example direction",
  homogenization:
    "The sample AI startup logo placed alongside six category-default AI logos showing gradient orbs, hexagons, and abstract motifs that look alike",
  report: "Screenshot of the Logo Review report interface showing the ten logo evaluation dimensions",
};

const REVIEW_ROWS: Array<[string, string]> = [
  ["Visual Clarity", "Gradient and internal detail blur below 48 px"],
  ["Scalability", "Orb becomes a muddy circle at 16 px"],
  ["Uniqueness", "Purple-blue gradient orb matches the AI category default"],
  ["Versatility", "No monochrome version; gradient fails on dark backgrounds"],
  ["Commercial Value", "Reads as AI-generated, not as a brand"],
];

const RELATED_EXAMPLES = [
  {
    name: "SaaS Startup Logo Review",
    href: "/examples/saas-startup-logo-review",
    note: "A sample logo review for a B2B SaaS brand — differentiation, trust, and scalability under one lens.",
  },
  {
    name: "All logo review examples",
    href: "/examples",
    note: "Browse the Examples library: sample logo reviews that show how a report reads before you run your own.",
  },
];

const RELATED_READING = [
  {
    name: "How to Know If Your Logo Is Good",
    href: "/blog/how-to-know-if-your-logo-is-good",
    note: "A practical checklist covering clarity, scalability, and distinctiveness — the questions a review answers.",
  },
  {
    name: "Logo Evaluation Criteria",
    href: "/evaluation-criteria",
    note: "The ten dimensions every review on this page is measured against, explained in full.",
  },
  {
    name: "Logo design blog",
    href: "/blog",
    note: "Background articles on colour psychology, typography, and brand identity design principles.",
  },
];

const SOURCES: Array<[string, string]> = [
  [
    "Ebaq Design — Why AI Startups All Have the Same Logos",
    "https://www.ebaqdesign.com/blog/ai-startups-logos",
  ],
  [
    "Ehrenberg-Bass Institute — Brands of Distinction (distinctive assets)",
    "https://marketingscience.info/news-and-insights/brands-of-distinction",
  ],
];

export const metadata: Metadata = {
  title: {
    absolute: "AI Startup Logo Review: A Sample Analysis | Logo Review",
  },
  description:
    "A sample AI startup logo review on homogenization, abstract graphics, and brand personality — top problems, recommended changes, and what to fix. Try the tool.",
  keywords: [
    "ai startup logo review",
    "ai logo design",
    "logo homogenization",
    "startup logo review",
    "logo review tool",
  ],
  alternates: { canonical: PAGE_URL },
  openGraph: {
    type: "article",
    locale: "en_US",
    url: PAGE_URL,
    siteName: "Logo Review",
    title: "AI Startup Logo Review: A Sample Analysis",
    description:
      "A sample AI startup logo review: homogenization, abstract graphics, and brand personality — top problems, recommended changes, and what to fix.",
    images: [{ url: IMG.hero, width: 1672, height: 941, alt: ALT.hero }],
  },
  twitter: {
    card: "summary_large_image",
    title: "AI Startup Logo Review: A Sample Analysis",
    description:
      "Top problems and recommended changes in a sample AI startup logo review — homogenization, abstract graphics, and brand personality.",
    images: [IMG.hero],
  },
};

const FAQ_ITEMS = [
  {
    q: "What makes AI startup logos look the same?",
    a: "Most AI startups converge on a narrow set of visual defaults — gradient orbs, hexagons, abstract neural-network motifs, and geometric sans-serif wordmarks. When dozens of companies use the same visual language, no individual mark stands out, and the category becomes a blur of similar gradients.",
  },
  {
    q: "How do I know if my AI startup logo is too generic?",
    a: "Test it at 16 pixels in a browser tab, place it beside six competitor logos, and ask whether someone could pick yours out. If the mark relies on a gradient to be recognizable, fails in monochrome, or looks interchangeable with other AI brands, it is too generic. A Logo Review report flags these issues across ten evaluation dimensions.",
  },
  {
    q: "Can a logo review fix a gradient-dependent logo?",
    a: "Yes. A review identifies which dimensions — scalability, uniqueness, versatility — the gradient weakens, and recommends a specific direction: replacing the gradient with a single bold silhouette, choosing an ownable colour, and building monochrome and dark-mode variants. The fix is structural, not cosmetic.",
  },
  {
    q: "What is the difference between a logo that signals AI and one that signals a brand?",
    a: "A logo that signals AI uses category-default imagery — gradient orbs, neural motifs — to say 'this is an AI company.' A logo that signals a brand uses a distinctive, ownable shape that communicates something specific about the product, audience, or value proposition. The first approach makes you forgettable; the second makes you recognisable.",
  },
  {
    q: "How long does a Logo Review analysis take?",
    a: "A Logo Review report runs in under a minute. Upload your logo, and the tool analyses it across ten dimensions — visual clarity, contrast, scalability, uniqueness, versatility, and more — then produces actionable feedback you can apply immediately.",
  },
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQ_ITEMS.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.a,
    },
  })),
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "AI Startup Logo Review: A Sample Analysis for a Generative AI Brand",
  description:
    "A sample AI startup logo review on homogenization, abstract graphics, and brand personality — top problems, recommended changes, and what to fix. Try the tool.",
  image: [
    `https://logoreview.org${IMG.hero}`,
    `https://logoreview.org${IMG.homogenization}`,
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
  about: ["AI startup logo review", "logo homogenization", "logo uniqueness"],
  keywords:
    "ai startup logo review, ai logo design, logo homogenization, startup logo review, ai brand identity, logo uniqueness, abstract logo design, logo review tool, ai branding, logo distinctiveness",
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
    { "@type": "ListItem", position: 3, name: "AI Startup Logo Review", item: PAGE_URL },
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

export default function AiStartupLogoReviewPage() {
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
                AI Startup Logo Review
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
                  AI Startup Logo Review: A Sample Analysis for a Generative AI Brand
                </h1>
                <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-gray-300 lg:mx-0">
                  A worked example of the feedback a Logo Review report produces: one fictional generative
                  AI mark, read against homogenization, abstract graphics, and brand personality — then
                  rebuilt under a recommended direction.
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
                width={1672}
                height={941}
                priority
                label
                caption="Sample AI startup logo lockup beside the same mark as a browser-tab favicon. The mark is illustrative, not a client logo."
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
                here is a generic sample logo for a fictional generative AI brand, not a client project. All visuals are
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
                The sample mark is a single lockup: a circular icon filled with a purple-to-blue gradient, containing an
                abstract geometric motif that suggests a neural network or spark, set above a lowercase wordmark in a
                geometric sans-serif. The wordmark picks up the same gradient. Everything ships as one flat PNG — no
                icon-only file, no monochrome version, no dark-mode variant.
              </p>
              <p>
                On a Product Hunt listing or a landing-page hero, the gradient orb reads as polished and contemporary.
                The problem appears when the same mark lands where an AI startup actually competes: a 16-pixel browser
                tab, a crowded AI tools directory, a GitHub README header, or a dark-mode Slack sidebar full of similar
                gradient circles. The question stops being &ldquo;does it look modern&rdquo; and becomes &ldquo;can
                anyone tell it apart from the twenty other AI logos on the same page.&rdquo;
              </p>
            </SectionHeading>
          </section>

          {/* Context */}
          <section aria-labelledby="context" className="mb-14">
            <SectionHeading id="context" kicker="Step 2" title="Context: What This AI Startup Builds, and Who It Must Convince">
              <p>
                The sample brand sells a generative AI writing platform for content teams. Its buyers are marketing
                managers and product leads who encounter the brand inside a weekly flood of new AI tools on Product Hunt,
                Hacker News, and LinkedIn. That context sets three requirements.
              </p>
              <p>
                <strong className="font-semibold text-graphite-ink">Uniqueness.</strong> The AI startup category has
                converged on a visual default: gradient orbs, hexagons, abstract neural motifs, and minimal sans-serif
                wordmarks. When every competitor uses the same language, no one stands out, and a mark that matches the
                default is easy to forget and confuse (
                <a
                  href="https://www.ebaqdesign.com/blog/ai-startups-logos"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-solar-amber underline decoration-solar-amber/40 underline-offset-2 hover:decoration-solar-amber"
                >
                  Ebaq Design
                </a>
                ).
              </p>
              <p>
                <strong className="font-semibold text-graphite-ink">Brand personality.</strong> A logo should communicate
                something specific, not just signal &ldquo;this is an AI company.&rdquo; An abstract gradient orb says
                &ldquo;AI&rdquo; to everyone, which means it says nothing distinctive to anyone.
              </p>
              <p>
                <strong className="font-semibold text-graphite-ink">Distinctiveness.</strong> Research on distinctive
                brand assets is consistent: shape-based assets such as logos have the greatest potential for unique brand
                ownership, but only when the shape is genuinely ownable and repeated consistently (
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
                Typography, Uniqueness, Versatility, Application, and Commercial Value — the sample mark shows a familiar
                split. No numeric scores appear here; what follows is the qualitative read a reviewer would give.
              </p>
              <p>
                <strong className="font-semibold text-graphite-ink">What holds up.</strong> The colour palette is
                internally harmonious, the wordmark is legible at header size, and the overall composition feels
                contemporary.
              </p>
              <p>
                <strong className="font-semibold text-graphite-ink">What slips.</strong> Every weakness traces back to
                one root cause: a gradient-dependent mark that borrows the AI category&rsquo;s default visual language
                instead of building its own.
              </p>
            </SectionHeading>

            <div className="overflow-hidden rounded-2xl border border-border">
              <table className="w-full border-collapse text-left text-sm">
                <caption className="sr-only">
                  Sample diagnostic read of the generic AI startup mark against five evaluation dimensions.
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
                width={1265}
                height={1413}
                caption="Capture of the live Logo Review tool page (source: logoreview.org/tools/logo-analysis), showing the evaluation dimensions it reports."
              />
            </div>
          </section>

          {/* Top 3 problems */}
          <section aria-labelledby="problems" className="mb-14">
            <SectionHeading id="problems" kicker="Step 4" title="Top 3 Problems">
              <p>
                <strong className="font-semibold text-graphite-ink">1. The mark is category-default, not
                brand-specific.</strong> A purple-to-blue gradient orb with an abstract internal motif is what many AI
                startups already use. The convergence is so pronounced that blog posts catalogue the pattern —
                hexagons, swirls, gradients, and minimal sans-serif wordmarks repeating across hundreds of unrelated
                companies (
                <a
                  href="https://www.ebaqdesign.com/blog/ai-startups-logos"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-solar-amber underline decoration-solar-amber/40 underline-offset-2 hover:decoration-solar-amber"
                >
                  Ebaq Design
                </a>
                ). Nothing in the sample mark is ownable: no distinctive silhouette, no unusual colour, no idea only
                this product could claim.
              </p>
            </SectionHeading>

            <div className="mb-8">
              <EditorialImage
                src={IMG.homogenization}
                alt={ALT.homogenization}
                width={2172}
                height={724}
                label
                caption="The sample AI startup logo alongside six category-default AI marks — gradient orbs, hexagons, and abstract motifs that converge on the same visual language."
              />
            </div>

            <div className="space-y-4 text-base leading-8 text-slate-gray">
              <p>
                <strong className="font-semibold text-graphite-ink">2. The gradient breaks at small sizes and on dark
                backgrounds.</strong> Gradients require sufficient pixels and a light background to render cleanly. At 16
                pixels in a browser tab, the gradient collapses into a muddy block. On a dark Slack sidebar or a
                dark-mode interface, the purple-to-blue range loses contrast and the orb disappears. A mark that only
                works on a white landing-page hero is not a system — it is a header decoration.
              </p>
              <p>
                <strong className="font-semibold text-graphite-ink">3. The abstract motif communicates &ldquo;AI&rdquo;
                but nothing about the brand.</strong> The neural-network suggestion inside the orb is a generic signal:
                it tells viewers &ldquo;this is an AI company,&rdquo; which every competitor&rsquo;s logo also says. It
                does not communicate what kind of AI, who it serves, or what makes the product different. A logo that
                only signals its category is a badge, not a mark.
              </p>
            </div>
          </section>

          {/* Recommended changes */}
          <section aria-labelledby="changes" className="mb-14">
            <SectionHeading id="changes" kicker="Step 5" title="Recommended Changes">
              <p>
                <strong className="font-semibold text-graphite-ink">Replace the gradient orb with a single bold,
                ownable shape.</strong> Strip the gradient and internal detail. Commit to one silhouette that reads as a
                solid form at 16 pixels — a shape a user could sketch from memory. Distinctive assets earn recognition
                through uniqueness and repetition, not colour complexity.
              </p>
              <p>
                <strong className="font-semibold text-graphite-ink">Choose one distinctive colour, not the category
                default.</strong> Purple-to-blue gradients are the AI category&rsquo;s visual shorthand. A single,
                unexpected colour — or a high-contrast monochrome — immediately separates the mark from the gradient-orb
                crowd. Colour is the weakest distinctive asset class; shape is the strongest, so invest where ownership
                is achievable.
              </p>
              <p>
                <strong className="font-semibold text-graphite-ink">Build a small, documented system.</strong> Ship an
                icon-only lockup, a monochrome version, and a dark-mode variant. A one-page brand sheet prevents the
                inconsistency that makes a young AI brand look assembled from generator outputs rather than designed.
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
                Under this direction, the mark would change in a focused way: the gradient and internal motif are
                removed; a single bold silhouette replaces the orb; one solid colour replaces the gradient; and
                monochrome and dark-mode variants are built from the same silhouette. The wordmark, typeface, and
                proportion stay, because they already work. The illustration shows the direction only — it is a
                demonstration, not a customer outcome.
              </p>
            </SectionHeading>

            <ul className="grid gap-4 sm:grid-cols-2">
              {[
                { icon: ScanLine, title: "Survives at 16 px", text: "A single bold silhouette stays legible in a browser tab, where the gradient orb collapsed into a muddy block." },
                { icon: Layers, title: "Icon-only lockup", text: "A simplified mark for app icons, favicons, and avatars, freed from the wordmark." },
                { icon: Eye, title: "Monochrome + dark mode", text: "Two extra variants so the mark holds up on print, dark pages, and low-contrast surfaces." },
                { icon: Sparkles, title: "One ownable shape", text: "A single distinctive element replaces the category-default gradient orb — repeated across icon, site accent, and app mark." },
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
                What changes is the mark&rsquo;s relationship to its category. The original logo signalled &ldquo;AI&rdquo;
                by borrowing the category&rsquo;s default visual language; the recommended direction signals the brand by
                owning a shape no competitor uses. Uniqueness improves because one ownable silhouette replaces a gradient
                orb that matches dozens of competitors. Brand personality emerges because the mark stops being a generic
                AI badge. Versatility improves because a solid silhouette works at 16 pixels, in monochrome, and on dark
                backgrounds — contexts where a gradient always fails.
              </p>
            </SectionHeading>

            <div className="grid gap-3 sm:grid-cols-3">
              {[
                { label: "Uniqueness", value: "Category-default gradient orb → one ownable silhouette" },
                { label: "Brand personality", value: "Generic AI badge → a mark that says something specific" },
                { label: "Versatility", value: "Gradient-only → solid, mono, and dark-mode variants" },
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
                , which explains all ten dimensions. For a broader framework, read{" "}
                <Link
                  href="/blog/how-to-know-if-your-logo-is-good"
                  className="font-medium text-solar-amber underline decoration-solar-amber/40 underline-offset-2 hover:decoration-solar-amber"
                >
                  How to Know If Your Logo Is Good
                </Link>{" "}
                — a practical checklist covering clarity, scalability, and distinctiveness. Browse more breakdowns in the{" "}
                <Link
                  href="/examples"
                  className="font-medium text-solar-amber underline decoration-solar-amber/40 underline-offset-2 hover:decoration-solar-amber"
                >
                  Examples library
                </Link>
                , and find background reading on the{" "}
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
            <SectionHeading id="cta" kicker="Step 9" title="Review Your Own AI Startup Logo">
              <p>
                Upload your logo to the{" "}
                <Link
                  href="/tools/logo-analysis"
                  className="font-medium text-solar-amber underline decoration-solar-amber/40 underline-offset-2 hover:decoration-solar-amber"
                >
                  Logo Review tool
                </Link>{" "}
                and get feedback across the same ten dimensions used in this sample — with the changes that matter most
                for an AI brand. It takes a minute, and it is the fastest way to find out whether your mark stands apart
                or blends into the gradient.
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

        {/* FAQ */}
        <section aria-labelledby="faq" className="border-t border-border bg-whisper-gray">
          <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 md:py-20 lg:px-8">
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-solar-amber">FAQ</p>
            <h2 id="faq" className="mb-8 text-2xl font-bold tracking-tight text-graphite-ink md:text-3xl">
              Frequently Asked Questions
            </h2>
            <div className="space-y-3">
              {FAQ_ITEMS.map((item, index) => (
                <details
                  key={index}
                  className="group rounded-2xl border border-border bg-white p-5 [&_summary::-webkit-details-marker]:hidden"
                >
                  <summary className="flex cursor-pointer items-center justify-between text-base font-semibold text-graphite-ink">
                    {item.q}
                    <span className="ml-4 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-border text-muted-foreground transition-transform group-open:rotate-180">
                      <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </span>
                  </summary>
                  <p className="mt-3 text-sm leading-7 text-slate-gray">{item.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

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
                Find out if your mark stands apart or blends into the gradient.
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-gray-300">
                Run your own logo through the same ten-dimension review used in this sample — visual clarity, contrast,
                scalability, typography, uniqueness, versatility, and more — and get the changes that matter most for an
                AI brand.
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
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
    </div>
  );
}

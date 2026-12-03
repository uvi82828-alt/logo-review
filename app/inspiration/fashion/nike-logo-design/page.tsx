import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  ExternalLink,
  Maximize2,
  MonitorSmartphone,
  Palette,
  ScanSearch,
  Sparkles,
  Users,
  Zap,
} from "lucide-react";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";

const INDUSTRY = "Fashion / Sportswear";
const STYLES = ["Minimalist", "Modern"];
const COLORS = ["Black", "White"];
const PAGE_URL = "https://logoreview.org/inspiration/fashion/nike-logo-design";

const IMG = {
  hero: "/images/inspiration/fashion/nike-logo-design/nike-logo-hero.jpg",
  evolution: "/images/inspiration/fashion/nike-logo-design/nike-logo-evolution.jpg",
  applicationOne: "/images/inspiration/fashion/nike-logo-design/nike-logo-application-1.jpg",
  applicationTwo: "/images/inspiration/fashion/nike-logo-design/nike-logo-application-2.jpg",
  designerStory: "/images/inspiration/fashion/nike-logo-design/nike-logo-designer-story.jpg",
};

const ALT = {
  hero: "Nike Swoosh logo in black on a clean white background",
};

const SWATCHES = [
  { color: "#000000", name: "Black", note: "Authority, focus, and high contrast across footwear and apparel" },
  { color: "#FFFFFF", name: "White", note: "Negative space, simplicity, and premium clarity" },
  { color: "#F15A22", name: "Nike Orange", note: "Historic corporate accent used in some classic lockups and brand materials" },
];

const BRAND_FACTS = [
  { label: "Founded", value: "1964 as Blue Ribbon Sports" },
  { label: "Nike Name Adopted", value: "1971" },
  { label: "Designer", value: "Carolyn Davidson" },
  { label: "Headquarters", value: "Beaverton, Oregon, USA" },
];

const HIGHLIGHTS = [
  {
    icon: Zap,
    title: "Motion in a Single Stroke",
    text: "The Swoosh feels fast before any product or slogan appears. Its taper, angle, and forward pull make the mark read like movement frozen mid-action.",
  },
  {
    icon: ScanSearch,
    title: "Recognizable Without the Name",
    text: "Few brand symbols can drop the wordmark and still remain unmistakable. Nike earned that privilege by repeating one shape with near-total consistency over decades.",
  },
  {
    icon: Palette,
    title: "Color-Agnostic by Design",
    text: "Because the mark is so simple, it works in black, white, tonal embroidery, metallic finishes, or campaign colors without losing recognition.",
  },
  {
    icon: MonitorSmartphone,
    title: "Built for Tiny and Huge Surfaces",
    text: "The Swoosh survives on app icons, shoe sidewalls, swing tags, stadium signage, and social thumbnails because it relies on silhouette rather than interior detail.",
  },
  {
    icon: Users,
    title: "Athletic Meaning With Cultural Range",
    text: "It started in running but now signals sport, streetwear, aspiration, and performance culture at once. That range comes from a shape broad enough to travel across categories.",
  },
  {
    icon: Sparkles,
    title: "Minimalism That Still Feels Emotional",
    text: "The Swoosh is not a cold geometric icon. Its asymmetry and curve create a human, energetic quality that makes the mark feel alive rather than mechanical.",
  },
];

const EVOLUTION_MILESTONES = [
  [
    "1964-1971",
    "Before Nike, Blue Ribbon Sports used text-based identities while building its running business. The company had momentum, but not yet a world-class proprietary symbol.",
  ],
  [
    "1971-1978",
    "Carolyn Davidson created the original Swoosh for the new Nike name. Early lockups paired the symbol with a hand-drawn wordmark crossing the mark, emphasizing motion and immediacy.",
  ],
  [
    "1978-1985",
    "The logo was refined with a cleaner uppercase wordmark above the Swoosh. This stage helped standardize the identity as Nike expanded from track roots into a larger sportswear business.",
  ],
  [
    "1985-1995",
    "Nike often used the bold wordmark-plus-Swoosh lockup inside a red field across campaigns and packaging. The identity became louder, more confident, and globally scalable.",
  ],
  [
    "1995-Present",
    "The standalone Swoosh became the primary hero. Dropping the wordmark signaled peak brand equity: the company no longer needed to spell out its own name to be recognized.",
  ],
];

const RELATED_LINKS = [
  {
    name: "Fashion Logo Gallery",
    href: "/inspiration/fashion",
    note: "Browse more apparel and sportswear identities",
  },
  {
    name: "Minimalist Style Logos",
    href: "/inspiration/style/minimalist",
    note: "See how reduction and restraint improve recall",
  },
  {
    name: "Notion Logo Analysis",
    href: "/inspiration/tech/notion-logo-design",
    note: "Compare another simple black-and-white brand system",
  },
];

const EXTERNAL_SOURCES = [
  {
    name: "Nike History",
    href: "https://about.nike.com/en/topics/history",
    note: "Official company background and timeline",
  },
  {
    name: "Britannica on Nike, Inc.",
    href: "https://www.britannica.com/money/Nike-Inc",
    note: "Independent reference for founding and company facts",
  },
  {
    name: "Complex: History of the Swoosh",
    href: "https://www.complex.com/sneakers/a/tim-newcomb/nike-swoosh-sneaker-logo-history",
    note: "Useful source on product-level use and Swoosh evolution",
  },
];

export const metadata: Metadata = {
  title: 'Nike Logo Analysis - Why the Swoosh Works | Logo Review',
  description: 'Nike logo analysis: the Swoosh, minimalist sportswear branding, logo evolution, color strategy, and why one curved stroke became a global athletic icon.',
  keywords: ['nike logo', 'nike swoosh', 'nike logo analysis', 'sportswear logo', 'minimalist logo', 'fashion logo design'],
  alternates: { canonical: PAGE_URL },
  openGraph: {
    type: "article",
    locale: "en_US",
    url: PAGE_URL,
    siteName: "Logo Review",
    title: "Nike Logo Analysis - Why the Swoosh Works | Logo Review",
    description:
      "The Swoosh, minimalist sportswear branding, logo evolution, and the design decisions that made Nike globally recognizable.",
    images: [{ url: IMG.hero, width: 1200, height: 630, alt: ALT.hero }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Nike Logo Analysis - Why the Swoosh Works",
    description: "The Swoosh, minimalist sportswear branding, and Nike's path to icon status.",
    images: [IMG.hero],
  },
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Nike Logo Analysis - Why the Swoosh Works",
  description:
    "Nike logo analysis: the Swoosh, minimalist sportswear branding, logo evolution, color strategy, and why one curved stroke became a global icon.",
  image: [`https://logoreview.org${IMG.hero}`],
  author: { "@type": "Organization", name: "Logo Review", url: "https://logoreview.org" },
  publisher: { "@type": "Organization", name: "Logo Review", url: "https://logoreview.org" },
  about: "Nike logo design",
  keywords: "nike logo, nike swoosh, nike logo analysis, sportswear logo, minimalist logo, fashion logo design",
  mainEntityOfPage: PAGE_URL,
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
      <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-gray-500">{kicker}</p>
      <h2 id={id} className="mb-4 text-2xl font-bold tracking-tight text-gray-950 md:text-3xl">
        {title}
      </h2>
      {children ? <div className="text-base leading-7 text-gray-600">{children}</div> : null}
    </div>
  );
}

function EditorialImage({
  src,
  alt,
  width,
  height,
  priority = false,
  caption,
  className = "",
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
  priority?: boolean;
  caption: string;
  className?: string;
}) {
  return (
    <figure className={className}>
      <img
        src={src}
        alt={alt}
        width={width}
        height={height}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
        decoding={priority ? "sync" : "async"}
        className="h-auto w-full rounded-2xl border border-gray-200 bg-white shadow-[0_20px_60px_-30px_rgba(17,24,39,0.35)]"
      />
      <figcaption className="mt-3 text-xs leading-5 text-gray-500">{caption}</figcaption>
    </figure>
  );
}

export default function NikeLogoPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Header />

      <main className="flex-1">
        <div className="border-b border-gray-100 bg-white">
          <div className="mx-auto max-w-7xl px-4 py-3 sm:px-6 lg:px-8">
            <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-sm">
              <Link href="/" className="text-gray-500 transition-colors hover:text-gray-900">
                Home
              </Link>
              <span aria-hidden="true" className="text-gray-300">
                /
              </span>
              <Link href="/inspiration" className="text-gray-500 transition-colors hover:text-gray-900">
                Inspiration
              </Link>
              <span aria-hidden="true" className="text-gray-300">
                /
              </span>
              <Link href="/inspiration/fashion" className="text-gray-500 transition-colors hover:text-gray-900">
                Fashion
              </Link>
              <span aria-hidden="true" className="text-gray-300">
                /
              </span>
              <span aria-current="page" className="font-medium text-gray-900">
                Nike
              </span>
            </nav>
          </div>
        </div>

        <section className="relative overflow-hidden bg-gradient-to-br from-gray-950 via-gray-900 to-gray-700">
          <div aria-hidden="true" className="absolute -right-24 -top-28 h-96 w-96 rounded-full bg-white/10 blur-3xl" />
          <div aria-hidden="true" className="absolute -bottom-36 -left-24 h-[30rem] w-[30rem] rounded-full bg-gray-400/10 blur-3xl" />
          <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 md:py-20 lg:px-8 lg:py-24">
            <div className="grid items-center gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:gap-14">
              <div className="text-center lg:text-left">
                <p className="mb-4 text-xs font-semibold uppercase tracking-[0.22em] text-gray-300">
                  Brand identity breakdown
                </p>
                <h1 className="text-balance text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
                  Nike Logo Analysis: Why the Swoosh Still Wins
                </h1>
                <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-gray-200/95 lg:mx-0">
                  The Nike Swoosh is one of the clearest proofs that a logo does not need detail to carry meaning.
                  One curved stroke communicates motion, confidence, and ambition across shoes, apparel, apps,
                  retail, and culture.
                </p>
                <div className="mt-7 flex flex-wrap justify-center gap-2 lg:justify-start">
                  {[INDUSTRY, ...STYLES, ...COLORS].map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-sm font-medium text-white backdrop-blur-sm"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              <EditorialImage
                src={IMG.hero}
                alt={ALT.hero}
                width={880}
                height={620}
                priority
                caption="Nike's Swoosh uses asymmetry, taper, and forward angle to create motion without any extra decoration."
                className="mx-auto w-full max-w-3xl"
              />
            </div>
          </div>
        </section>

        <section className="border-b border-gray-100 bg-white">
          <div className="mx-auto grid max-w-7xl gap-6 px-4 py-10 sm:px-6 md:grid-cols-2 xl:grid-cols-4 lg:px-8">
            {BRAND_FACTS.map((fact) => (
              <div key={fact.label} className="rounded-2xl border border-gray-200 bg-gray-50 p-5">
                <p className="text-sm font-medium text-gray-500">{fact.label}</p>
                <p className="mt-2 text-lg font-semibold text-gray-950">{fact.value}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
          <div className="grid gap-14 lg:grid-cols-[1.02fr_0.98fr]">
            <div>
              <SectionHeading kicker="Design concept" title="A mark that behaves like motion" id="design-concept">
                <p>
                  The Swoosh succeeds because it turns an abstract idea into an immediate physical feeling. Its curve is
                  not static. It leans, narrows, and accelerates. Even when printed flat, it implies lift-off, speed,
                  and directional intent.
                </p>
                <p className="mt-4">
                  That matters for Nike because the brand promise is not about one product category. It is about effort,
                  competition, progress, and self-belief. A detailed emblem would have limited that range. The Swoosh
                  stays open enough to work on running shoes, football kits, basketball campaigns, training apps, and
                  lifestyle apparel without changing its underlying meaning.
                </p>
              </SectionHeading>

              <div className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm">
                <h3 className="text-lg font-semibold text-gray-950">Why designers keep studying the Swoosh</h3>
                <ul className="mt-4 space-y-3 text-sm leading-6 text-gray-600">
                  <li className="flex gap-3">
                    <BadgeCheck className="mt-0.5 h-5 w-5 flex-none text-gray-900" />
                    <span>It proves that a memorable silhouette can do more work than a complicated illustration.</span>
                  </li>
                  <li className="flex gap-3">
                    <BadgeCheck className="mt-0.5 h-5 w-5 flex-none text-gray-900" />
                    <span>It scales from embroidery to billboards without relying on interior detail or gradients.</span>
                  </li>
                  <li className="flex gap-3">
                    <BadgeCheck className="mt-0.5 h-5 w-5 flex-none text-gray-900" />
                    <span>It gained enough brand equity to eventually drop the wordmark, a rare milestone in identity design.</span>
                  </li>
                </ul>
              </div>
            </div>

            <div>
              <SectionHeading kicker="Key takeaways" title="Why the Nike logo remains effective" id="effectiveness">
                <p>
                  The Swoosh does not just identify Nike. It compresses the brand&rsquo;s athletic worldview into one shape.
                  That compression is why the mark performs so well in both commercial and cultural settings.
                </p>
              </SectionHeading>

              <div className="grid gap-4 sm:grid-cols-2">
                {HIGHLIGHTS.map(({ icon: Icon, title, text }) => (
                  <div key={title} className="rounded-2xl border border-gray-200 bg-gray-50 p-5">
                    <div className="mb-4 inline-flex rounded-xl bg-white p-3 shadow-sm ring-1 ring-gray-200">
                      <Icon className="h-5 w-5 text-gray-900" />
                    </div>
                    <h3 className="text-lg font-semibold text-gray-950">{title}</h3>
                    <p className="mt-2 text-sm leading-6 text-gray-600">{text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="border-y border-gray-100 bg-gray-50">
          <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
            <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
              <div>
                <SectionHeading kicker="Color strategy" title="Mostly monochrome, always adaptable" id="color-strategy">
                  <p>
                    Nike is unusual because the power of the symbol does not depend on a fixed color system. Black and
                    white dominate because they maximize contrast and let products take center stage. The logo becomes a
                    frame for performance, not a competing visual object.
                  </p>
                  <p className="mt-4">
                    Historically, orange-red lockups helped Nike feel bold and youthful in print and packaging, but the
                    modern system is flexible by design. The Swoosh can absorb campaign colors, material finishes, and
                    sport-specific treatments while staying unmistakably Nike.
                  </p>
                </SectionHeading>
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                {SWATCHES.map((swatch) => (
                  <div key={swatch.name} className="rounded-3xl border border-gray-200 bg-white p-5 shadow-sm">
                    <div
                      className="h-24 rounded-2xl border border-black/5"
                      style={{ backgroundColor: swatch.color }}
                      aria-hidden="true"
                    />
                    <div className="mt-4 flex items-center justify-between gap-4">
                      <div>
                        <p className="font-semibold text-gray-950">{swatch.name}</p>
                        <p className="text-xs font-medium uppercase tracking-[0.16em] text-gray-400">{swatch.color}</p>
                      </div>
                      <Maximize2 className="h-4 w-4 text-gray-400" />
                    </div>
                    <p className="mt-3 text-sm leading-6 text-gray-600">{swatch.note}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
          <div className="grid gap-14 lg:grid-cols-[1fr_1fr]">
            <div>
              <SectionHeading kicker="Typography" title="When the wordmark appears, it supports the symbol" id="typography">
                <p>
                  Nike&rsquo;s wordmark history shows a steady simplification. Early versions used a hand-drawn script across
                  the Swoosh. Later lockups moved to a bolder, cleaner uppercase wordmark that felt more industrial and
                  scalable.
                </p>
                <p className="mt-4">
                  The important lesson is hierarchy. Even when the wordmark is present, the symbol carries the emotional
                  load. Typography clarifies the name; the Swoosh carries the energy. That separation is one reason Nike
                  could eventually remove the wordmark entirely in many contexts.
                </p>
              </SectionHeading>
            </div>

            <div>
              <SectionHeading kicker="Evolution" title="Refinement instead of reinvention" id="evolution">
                <p>
                  Nike did not rebuild its logo every decade. It refined one strong idea, letting familiarity compound.
                  That restraint protected recognition while giving the brand room to grow from running specialist to
                  global sportswear giant.
                </p>
              </SectionHeading>

              <div className="space-y-4">
                {EVOLUTION_MILESTONES.map(([period, text]) => (
                  <div key={period} className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
                    <p className="text-sm font-semibold uppercase tracking-[0.18em] text-gray-400">{period}</p>
                    <p className="mt-2 text-sm leading-6 text-gray-600">{text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="border-y border-gray-100 bg-white">
          <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
            <div className="grid gap-12 lg:grid-cols-[1.02fr_0.98fr]">
              <div>
                <SectionHeading kicker="Brand context" title="Why the Swoosh became bigger than sportswear" id="brand-context">
                  <p>
                    The Nike logo reached icon status because the company repeated it at the intersection of product,
                    performance, and storytelling. Elite athlete endorsements, signature product lines, and the &ldquo;Just Do
                    It&rdquo; era all reinforced the same core message: achievement through action.
                  </p>
                  <p className="mt-4">
                    Crucially, the symbol is aspirational without being exclusive. It can appear on top-tier competition
                    gear and still feel natural on everyday basics. That balance helped Nike move from sports brand to
                    cultural shorthand for effort, ambition, and self-styled confidence.
                  </p>
                </SectionHeading>
              </div>

              <div>
                <SectionHeading kicker="Application system" title="A logo built for product-first branding" id="application-system">
                  <p>
                    On many brands, the logo must sit next to the product. On Nike, the logo often becomes part of the
                    product itself. The Swoosh can function as sidewall graphic, chest print, sole detail, lace tag,
                    zipper pull, app icon, or storefront marker.
                  </p>
                  <p className="mt-4">
                    That versatility comes from three traits: a strong silhouette, a low-detail stroke, and flexible
                    color treatment. The result is a system that feels equally natural in embroidery, rubber, leather,
                    foil, digital UI, and large-scale environmental graphics.
                  </p>
                </SectionHeading>
              </div>
            </div>
          </div>
        </section>

        <section className="border-y border-gray-100 bg-gray-50">
          <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
            <SectionHeading kicker="Visual evidence" title="The Swoosh across time, people, and product" id="visual-evidence">
              <p>These visuals make the analysis tangible: a timeline shows disciplined refinement, while applications reveal how the mark behaves in real brand contexts.</p>
            </SectionHeading>
            <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-start">
              <EditorialImage
                src={IMG.evolution}
                alt="Nike logo evolution from early wordmark lockups to the standalone Swoosh"
                width={1000}
                height={400}
                caption="A single idea gains recognition through refinement rather than constant reinvention."
              />
              <EditorialImage
                src={IMG.designerStory}
                alt="Editorial illustration about Carolyn Davidson, designer of the Nike Swoosh"
                width={800}
                height={500}
                caption="Carolyn Davidson's 1971 design became one of the most valuable marks in visual identity history."
              />
            </div>
            <div className="mt-8 grid gap-8 md:grid-cols-2">
              <EditorialImage
                src={IMG.applicationOne}
                alt="Nike Swoosh used on footwear and apparel products"
                width={800}
                height={600}
                caption="On product, the logo becomes part of the object rather than a label added afterward."
              />
              <EditorialImage
                src={IMG.applicationTwo}
                alt="Nike Swoosh used across campaign and digital applications"
                width={800}
                height={600}
                caption="The same silhouette stays recognizable across campaign, retail, and digital touchpoints."
              />
            </div>
          </div>
        </section>

        <section className="border-y border-gray-100 bg-gray-50">
          <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
            <div className="grid gap-8 lg:grid-cols-[1fr_1fr]">
              <div className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm">
                <SectionHeading kicker="Keep exploring" title="Related internal reads" id="related-links">
                  <p>Use these pages to compare Nike&rsquo;s symbol-first strategy with other minimalist or category-specific logo systems.</p>
                </SectionHeading>
                <div className="space-y-4">
                  {RELATED_LINKS.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      className="group flex items-start justify-between gap-4 rounded-2xl border border-gray-200 p-4 transition hover:border-gray-900 hover:bg-gray-50"
                    >
                      <div>
                        <p className="font-semibold text-gray-950 group-hover:text-gray-900">{link.name}</p>
                        <p className="mt-1 text-sm leading-6 text-gray-600">{link.note}</p>
                      </div>
                      <ArrowRight className="mt-1 h-5 w-5 flex-none text-gray-400 transition group-hover:translate-x-1 group-hover:text-gray-900" />
                    </Link>
                  ))}
                </div>
              </div>

              <div className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm">
                <SectionHeading kicker="Sources" title="Reference links used for factual grounding" id="sources">
                  <p>These sources help anchor the timeline, founding facts, and public history around the Swoosh.</p>
                </SectionHeading>
                <div className="space-y-4">
                  {EXTERNAL_SOURCES.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-start justify-between gap-4 rounded-2xl border border-gray-200 p-4 transition hover:border-gray-900 hover:bg-gray-50"
                    >
                      <div>
                        <p className="font-semibold text-gray-950 group-hover:text-gray-900">{link.name}</p>
                        <p className="mt-1 text-sm leading-6 text-gray-600">{link.note}</p>
                      </div>
                      <ExternalLink className="mt-1 h-5 w-5 flex-none text-gray-400 transition group-hover:text-gray-900" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-gray-950">
          <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-18">
            <div className="rounded-[2rem] border border-white/10 bg-white/[0.04] px-6 py-8 sm:px-8 lg:flex lg:items-center lg:justify-between lg:gap-10">
              <div className="max-w-3xl">
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gray-400">Need more logo inspiration?</p>
                <h2 className="mt-3 text-3xl font-bold tracking-tight text-white md:text-4xl">
                  Study more identities before you build your own brand system
                </h2>
                <p className="mt-4 text-base leading-7 text-gray-300">
                  Compare how different industries use symbols, typography, and color to create memorability. Nike is
                  the benchmark for motion and minimalism, but the best design decisions always depend on category,
                  audience, and use case.
                </p>
              </div>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row lg:mt-0">
                <Link
                  href="/inspiration/fashion"
                  className="inline-flex items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-semibold text-gray-950 transition hover:bg-gray-200"
                >
                  Explore fashion logos
                </Link>
                <Link
                  href="/inspiration"
                  className="inline-flex items-center justify-center rounded-full border border-white/15 px-6 py-3 text-sm font-semibold text-white transition hover:border-white/30 hover:bg-white/5"
                >
                  Browse all inspiration
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(articleSchema),
        }}
      />
    </div>
  );
}

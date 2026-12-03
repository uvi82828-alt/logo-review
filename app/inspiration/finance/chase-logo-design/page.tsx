import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ExternalLink,
  Hexagon,
  History,
  Maximize2,
  Palette,
  ScanSearch,
  ShieldCheck,
  Sparkles,
  Star,
  Type,
  Users,
  Zap,
  Globe,
  Building2,
} from "lucide-react";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";

const INDUSTRY = "Finance / Banking";
const STYLES = ["Modern", "Minimalist"];
const COLORS = ["Blue", "White"];
const PAGE_URL = "https://logoreview.org/inspiration/finance/chase-logo-design";

const IMG = {
  hero: "/images/inspiration/finance/chase/chase-logo-hero.png",
  heroPng: "/images/inspiration/finance/chase/chase-logo-hero.png",
};

const ALT = {
  hero: "Expert logo design analysis illustration featuring Chase Bank brand identity with blue octagon symbol, banking trust motifs, modern minimalist design elements, and financial services branding",
};

const SWATCHES = [
  { color: "#117ACA", name: "Chase Blue", note: "Trust, stability, security, universal reliability" },
  { color: "#FFFFFF", name: "Negative Space White", note: "Transparency, clarity, structural openness" },
  { color: "#000000", name: "Wordmark Black", note: "Grounding, authority, visual hierarchy anchor" },
];

const BRAND_FACTS = [
  { label: "Founded", value: "1799 — The Manhattan Company, New York City" },
  { label: "Symbol Created", value: "1961 — Designed by Tom Geismar, Chermayeff & Geismar" },
  { label: "Parent Company", value: "JPMorgan Chase & Co., NYSE: JPM" },
  { label: "Scale", value: "~80M customers, 4,800+ branches, 16,000+ ATMs" },
];

const HIGHLIGHTS = [
  {
    icon: Maximize2,
    title: "Abstraction Outperforms Literalism",
    text: "The octagon communicates stability, structure, and unity without depicting a vault, column, or dollar sign. Abstract marks scale better across contexts and resist dating — the octagon looks as contemporary in 2025 as it did in 1961.",
  },
  {
    icon: ScanSearch,
    title: "Negative Space as Design Tool",
    text: "The white center of the Chase octagon actively communicates transparency and openness. What you leave out can carry as much meaning as what you put in — a lesson in restraint that few brands execute this successfully.",
  },
  {
    icon: ShieldCheck,
    title: "Survives Corporate Transformation",
    text: "The octagon has outlasted multiple mergers, name changes, and restructurings without losing recognition. When JPMorgan Chase and Bank One merged in 2004, the visual system required minimal adjustment.",
  },
  {
    icon: Palette,
    title: "Color Discipline Builds Equity",
    text: "Chase's consistent use of blue across decades has created an automatic association between the hue and the brand's promise of reliability. The specific shade is distinctive enough to own within the crowded blue financial sector.",
  },
  {
    icon: Zap,
    title: "No Redesign Is the Best Redesign",
    text: "In an industry where competitors refresh their logos every decade, Chase's commitment to its 1961 symbol is a competitive advantage. Every year unchanged, it accumulates another layer of brand equity.",
  },
  {
    icon: Building2,
    title: "Institutional Memory in Form",
    text: "The octagonal shape traces back to the cross-section of wooden water pipes laid by The Manhattan Company in 1799 — making the logo an institutional memory, not an arbitrary geometric choice.",
  },
];

const EVOLUTION_MILESTONES = [
  ["1799–1877", "The Manhattan Company was founded in 1799 as a water supply enterprise for New York City. The wooden water pipes it laid under Manhattan streets would later inspire the octagonal form — their cross-section is an octagon."],
  ["1877–1955", "Chase National Bank established in 1877, named after Salmon P. Chase, Secretary of the Treasury under Lincoln. Early logos were text-heavy compositions with ornate serif typography, conventional for the era."],
  ["1955–1961", "Merger of Chase National Bank and The Bank of the Manhattan Company created Chase Manhattan Bank. The interim logo featured a square frame with a globe and the phrase \"World-Wide Banking,\" signaling international ambition through literal imagery."],
  ["1961–2005", "Chermayeff & Geismar introduced the octagonal emblem — one of the first abstract corporate logos in American banking history. The four-quadrant octagon replaced all previous imagery. The multicolor version gave way to monochrome blue."],
  ["2005–Present", "Following the merger of JPMorgan Chase and Bank One, the blue octagon was retained essentially unchanged, paired with a refined black sans-serif wordmark. A 44-year-old symbol required no redesign to serve a newly merged megabank."],
];

const TYPOGRAPHY_TIMELINE = [
  {
    period: "Pre-1961",
    title: "Ornate Serif Heritage",
    text: "Early incarnations of the bank's identity used serif typography to convey tradition and institutional authority — the visual language of 19th-century banking. Text-heavy compositions dominated.",
  },
  {
    period: "1961–2000s",
    title: "Transition to Sans-Serif",
    text: "As the brand modernized, the shift to sans-serif signaled accessibility, efficiency, and a break from the insular culture of traditional banking. The wordmark was periodically updated alongside the enduring octagon.",
  },
  {
    period: "2005–Present",
    title: "Custom Sans-Serif Wordmark",
    text: "The current wordmark uses a proprietary sans-serif typeface, slightly condensed and built for legibility at both small and large scales. Letterforms are geometric but retain subtle warmth, preventing the mark from feeling cold or mechanical.",
  },
];

const RELATED_LINKS = [
  { name: "Visa", href: "/inspiration/finance/visa-logo-design", note: "Compare how two financial giants use blue and minimalist design to build trust across global payment networks" },
  { name: "Mastercard", href: "/inspiration/finance/mastercard-logo-design", note: "Explore how overlapping geometric forms create brand recognition in another iconic financial identity" },
  { name: "PayPal", href: "/inspiration/finance/paypal-logo-design", note: "See how a digital payments pioneer uses blue and monogram design to communicate security in fintech" },
  { name: "American Express", href: "/inspiration/finance/american-express-logo-design", note: "Study how another legacy financial brand balances heritage typography with modern application" },
];

const EXTERNAL_LINKS = [
  { name: "Logo Heritage: Chase Logo History", url: "https://logoheritage.com/chase-logo-history-meaning-symbolism-brand-heritage/", note: "Comprehensive analysis of the logo's design philosophy, symbolism, and brand heritage" },
  { name: "Chermayeff & Geismar & Haviv: Chase Bank", url: "https://cghnyc.com/work/project/chase-bank", note: "Official project page from the design firm that created the iconic octagon symbol in 1961" },
];

const SEO_TITLE = "Chase Logo Design Analysis - The Octagon That Defined Modern Banking";
const SEO_DESCRIPTION =
  "Chase logo design analysis: discover how the iconic blue octagon symbol, designed by Chermayeff & Geismar in 1961, became one of the first abstract corporate logos in American banking. Explore the geometry of trust, the evolution from The Manhattan Company to JPMorgan Chase, and why this minimalist mark has endured for over 60 years without a redesign.";

export const metadata: Metadata = {
  title: SEO_TITLE,
  description: SEO_DESCRIPTION,
  keywords: ['chase logo', 'chase bank logo', 'octagon logo', 'blue logo', 'chase logo design', 'chase logo history', 'jpmorgan chase logo', 'financial logo design', 'chermayeff geismar chase'],
  alternates: { canonical: PAGE_URL },
  openGraph: {
    type: "article",
    locale: "en_US",
    url: PAGE_URL,
    siteName: "Logo Review",
    title: `${SEO_TITLE} | Logo Review`,
    description: SEO_DESCRIPTION,
    images: [{ url: IMG.heroPng, width: 1200, height: 630, alt: ALT.hero }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SEO_TITLE} | Logo Review`,
    description: SEO_DESCRIPTION,
    images: [IMG.heroPng],
  },
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: `${SEO_TITLE} | Logo Review`,
  description: SEO_DESCRIPTION,
  image: [`https://logoreview.org${IMG.heroPng}`],
  author: { "@type": "Organization", name: "Logo Review", url: "https://logoreview.org" },
  publisher: { "@type": "Organization", name: "Logo Review", url: "https://logoreview.org" },
  about: "Chase logo design",
  keywords: "chase logo, chase bank logo, octagon logo, blue logo, chase logo design, chase logo history, jpmorgan chase logo, financial logo design, chermayeff geismar chase",
  mainEntityOfPage: PAGE_URL,
};

function SectionHeading({ kicker, title, id, children }: { kicker: string; title: string; id: string; children?: ReactNode }) {
  return (
    <div className="mb-6">
      <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#117ACA]">{kicker}</p>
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
      <picture>
        <source srcSet={src} type="image/png" />
        <img
          src={src}
          alt={alt}
          width={width}
          height={height}
          loading={priority ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : "auto"}
          decoding={priority ? "sync" : "async"}
          className="h-auto w-full rounded-2xl border border-blue-100 bg-white shadow-[0_20px_60px_-30px_rgba(17,122,202,0.35)]"
        />
      </picture>
      <figcaption className="mt-3 text-xs leading-5 text-gray-500">{caption}</figcaption>
    </figure>
  );
}

export default function ChaseLogoPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Header />

      <main className="flex-1">
        {/* Breadcrumb */}
        <div className="border-b border-gray-100 bg-white">
          <div className="mx-auto max-w-7xl px-4 py-3 sm:px-6 lg:px-8">
            <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-sm">
              <Link href="/" className="text-gray-500 transition-colors hover:text-gray-900">Home</Link>
              <span aria-hidden="true" className="text-gray-300">/</span>
              <Link href="/inspiration" className="text-gray-500 transition-colors hover:text-gray-900">Inspiration</Link>
              <span aria-hidden="true" className="text-gray-300">/</span>
              <Link href="/inspiration/finance" className="text-gray-500 transition-colors hover:text-gray-900">Finance</Link>
              <span aria-hidden="true" className="text-gray-300">/</span>
              <span aria-current="page" className="font-medium text-gray-900">Chase</span>
            </nav>
          </div>
        </div>

        {/* Hero Section */}
        <section className="relative overflow-hidden bg-gradient-to-br from-[#0a1628] via-[#0d2137] to-[#117ACA]">
          <div aria-hidden="true" className="absolute -right-24 -top-28 h-96 w-96 rounded-full bg-[#117ACA]/30 blur-3xl" />
          <div aria-hidden="true" className="absolute -bottom-36 -left-24 h-[30rem] w-[30rem] rounded-full bg-[#2563EB]/20 blur-3xl" />
          <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 md:py-20 lg:px-8 lg:py-24">
            <div className="grid items-center gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:gap-14">
              <div className="text-center lg:text-left">
                <p className="mb-4 text-xs font-semibold uppercase tracking-[0.22em] text-blue-200">Brand identity breakdown</p>
                <h1 className="text-balance text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
                  Chase Logo Analysis: The Octagon That Defined Modern Banking
                </h1>
                <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-gray-200 lg:mx-0">
                  How a radical abstract symbol — designed in 1961 by Chermayeff &amp; Geismar — became one of the first non-literal corporate logos in American banking, and why it has endured for over 60 years without a single redesign of the core mark.
                </p>
                <div className="mt-7 flex flex-wrap justify-center gap-2 lg:justify-start">
                  {[INDUSTRY, ...STYLES, ...COLORS].map((tag) => (
                    <span key={tag} className="rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-sm font-medium text-white backdrop-blur-sm">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              <EditorialImage
                src={IMG.hero}
                alt={ALT.hero}
                width={800}
                height={400}
                priority
                caption="Original editorial illustration for Logo Review; no official Chase source files or third-party screenshots are reproduced."
              />
            </div>
          </div>
        </section>

        {/* Brand Summary */}
        <section aria-label="Chase brand summary" className="border-b border-gray-100 bg-white">
          <div className="mx-auto max-w-7xl px-4 py-9 sm:px-6 lg:px-8">
            <dl className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div className="rounded-2xl border border-gray-200 bg-gray-50/70 p-5">
                <dt className="text-xs font-semibold uppercase tracking-wider text-gray-500">Industry</dt>
                <dd className="mt-2 text-lg font-semibold text-gray-950">{INDUSTRY}</dd>
                <p className="mt-1 text-sm text-gray-500">Largest bank in the US by assets, serving 80M+ customers</p>
              </div>
              <div className="rounded-2xl border border-gray-200 bg-gray-50/70 p-5">
                <dt className="text-xs font-semibold uppercase tracking-wider text-gray-500">Style</dt>
                <dd className="mt-2 flex flex-wrap gap-2">
                  {STYLES.map((style) => <span key={style} className="rounded-full bg-[#117ACA]/15 px-3 py-1 text-sm font-medium text-[#117ACA]">{style}</span>)}
                </dd>
                <p className="mt-2 text-sm text-gray-500">Abstract geometric symbol transcending eras</p>
              </div>
              <div className="rounded-2xl border border-gray-200 bg-gray-50/70 p-5">
                <dt className="text-xs font-semibold uppercase tracking-wider text-gray-500">Color</dt>
                <dd className="mt-2 flex items-center gap-2">
                  <span className="h-5 w-5 rounded-full bg-[#117ACA] ring-2 ring-white" aria-hidden="true" />
                  <span className="ml-1 text-sm font-medium text-gray-900">Chase Blue</span>
                </dd>
                <p className="mt-2 text-sm text-gray-500">The most universally trusted color in financial branding</p>
              </div>
            </dl>
          </div>
        </section>

        {/* Main Article */}
        <article className="bg-white">
          <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 md:py-20 lg:px-8">

            {/* Design Philosophy */}
            <section aria-labelledby="design-philosophy" className="mb-16 md:mb-24">
              <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
                <div>
                  <SectionHeading kicker="01 · Design Philosophy" title="Abstraction as Institutional Courage" id="design-philosophy">
                    <p>
                      The Chase octagon is not a logo that depicts anything. There are no keys, no columns, no coins, no eagles — none of the visual shorthand that banks had relied on for centuries to signal financial authority. Instead, four trapezoidal shapes arrange themselves around a central white square, forming an octagon that communicates through geometry alone. This was a radical proposition in 1961, when Tom Geismar of Chermayeff &amp; Geismar presented it to the Chase Manhattan Bank board.
                    </p>
                    <p className="mt-4">
                      The board resisted. Two of the three top executives opposed the very idea of an abstract symbol, arguing that customers needed literal imagery to understand they were looking at a bank. The debate lasted months. Yet within weeks of adoption, those same executives were wearing the octagon on cufflinks and tie tacks. The mark worked precisely because it did not try to illustrate banking — it embodied the qualities banking requires: structure, stability, balance, and permanence.
                    </p>
                    <p className="mt-4">
                      The octagon's four interlocking parts represent the bank's interconnected divisions operating within a unified system. The negative space at the center — the white square — reinforces openness and transparency, qualities that financial institutions increasingly need to project. The geometry suggests motion contained within structure: value always flowing, always controlled.
                    </p>
                  </SectionHeading>
                </div>
                <div className="rounded-3xl border border-gray-200 bg-gray-50/70 p-8 md:p-10">
                  <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-[#117ACA]" aria-hidden="true"><Hexagon className="h-6 w-6 text-white" /></div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">Logo Type</p>
                  <p className="mt-2 text-4xl font-bold text-[#117ACA]">Abstract Symbol</p>
                  <p className="mt-1 text-sm text-gray-600">Four-quadrant octagon, one of the first abstract bank logos</p>
                  <div className="my-7 h-px bg-gray-200" />
                  <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">Created</p>
                  <p className="mt-2 text-lg font-semibold text-gray-900">1961 — Chermayeff &amp; Geismar</p>
                  <p className="mt-2 text-sm leading-6 text-gray-500">Designed by Tom Geismar; unchanged for 60+ years, surviving every corporate merger.</p>
                </div>
              </div>
            </section>

            {/* Color Psychology */}
            <section aria-labelledby="color-strategy" className="mb-16 md:mb-24">
              <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
                <div className="order-2 lg:order-1">
                  <div className="grid grid-cols-3 gap-3">
                    {SWATCHES.map((swatch) => (
                      <div key={swatch.color} className="text-center">
                        <div style={{ backgroundColor: swatch.color }} role="img" aria-label={`${swatch.name} color swatch ${swatch.color}`} className="aspect-square rounded-2xl border border-gray-200 shadow-sm" />
                        <p className="mt-3 text-sm font-semibold text-gray-900">{swatch.name}</p>
                        <p className="font-mono text-xs text-gray-500">{swatch.color}</p>
                        <p className="mt-1 text-xs leading-5 text-gray-500">{swatch.note}</p>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="order-1 lg:order-2">
                  <SectionHeading kicker="02 · Color Psychology" title="Chase Blue and the Architecture of Trust" id="color-strategy">
                    <p>
                      Chase Blue — hex #117ACA, approximately Pantone 285 C — is not a color chosen by accident. In color psychology research, blue consistently ranks as the most universally trusted color, evoking stability, security, and reliability. These associations are rooted in the natural world: the sky and the ocean, vast and permanent elements that have represented constancy throughout human history.
                    </p>
                    <p className="mt-4">
                      The original 1961 octagon was multicolored, with the four quadrants rendered in black, brown, green, and blue. This early palette symbolized diversity and organizational complexity. Over time, the mark was simplified to a monochrome blue version, a decision that sharpened recognition and aligned with the brand's evolving positioning as a unified, modern financial institution.
                    </p>
                    <p className="mt-4">
                      White plays an equally deliberate role. The negative space within the octagon — the central square and the gaps between trapezoids — creates visual clarity and communicates transparency. On a practical level, this white architecture ensures the mark remains legible at every scale, from a 16-pixel app icon to a branch facade.
                    </p>
                  </SectionHeading>
                </div>
              </div>
            </section>

            {/* Typography */}
            <section aria-labelledby="typography" className="mb-16 md:mb-24">
              <SectionHeading kicker="03 · Typography" title="From Serif Heritage to Sans-Serif Clarity" id="typography">
                <p className="max-w-4xl">
                  The Chase wordmark has undergone a deliberate evolution from ornate serif lettering to a clean, custom sans-serif typeface. Early incarnations used serif typography to convey tradition and institutional authority. As the brand modernized, the shift to sans-serif signaled accessibility, efficiency, and a break from the insular culture of traditional banking.
                </p>
              </SectionHeading>
              <div className="mt-8 grid gap-4 sm:grid-cols-3">
                {TYPOGRAPHY_TIMELINE.map((item) => (
                  <div key={item.period} className="rounded-2xl border border-gray-200 p-6">
                    <p className="text-sm font-bold text-[#117ACA]">{item.period}</p>
                    <h3 className="mt-2 text-lg font-semibold text-gray-950">{item.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-gray-600">{item.text}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Historical Evolution */}
            <section aria-labelledby="evolution" className="mb-16 md:mb-24">
              <SectionHeading kicker="04 · Historical Evolution" title="From Water Pipes to Global Banking" id="evolution">
                <p className="max-w-4xl">
                  From a 1799 water supply company to the largest bank in the United States — the Chase identity carries over two centuries of institutional history. The octagonal emblem, inspired by the cross-section of Manhattan's original wooden water pipes, transforms an arbitrary shape into institutional memory.
                </p>
              </SectionHeading>
              <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {EVOLUTION_MILESTONES.map(([period, text]) => (
                  <li key={period} className="rounded-2xl border border-gray-200 p-5">
                    <p className="text-sm font-bold text-[#117ACA]">{period}</p>
                    <p className="mt-2 text-sm leading-6 text-gray-600">{text}</p>
                  </li>
                ))}
              </ol>
            </section>

            {/* Design Highlights */}
            <section aria-labelledby="design-highlights" className="mb-16 md:mb-24">
              <SectionHeading kicker="05 · Design Highlights" title="Lessons from a 60-Year Identity" id="design-highlights">
                <p className="max-w-4xl">Six principles explain why the Chase logo has endured for over six decades without a redesign — lessons that any brand in a trust-sensitive industry should study.</p>
              </SectionHeading>
              <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                {HIGHLIGHTS.map((highlight) => (
                  <div key={highlight.title} className="rounded-2xl border border-gray-200 p-6 transition-all hover:border-[#117ACA]/35 hover:shadow-lg">
                    <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-[#117ACA] to-[#2563EB]" aria-hidden="true"><highlight.icon className="h-5 w-5 text-white" /></div>
                    <h3 className="text-lg font-semibold text-gray-950">{highlight.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-gray-600">{highlight.text}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Octagon Geometry Visualization */}
            <section aria-labelledby="geometry" className="mb-16 md:mb-24">
              <SectionHeading kicker="06 · Symbol Geometry" title="The Architecture of the Octagon" id="geometry">
                <p className="max-w-4xl">
                  The Chase octagon is composed of four trapezoidal shapes arranged around a central white square. Each quadrant represents an interconnected division operating within a unified system. The negative space at the center reinforces openness and transparency.
                </p>
              </SectionHeading>
              <div className="mt-8 grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
                {/* CSS Octagon visualization */}
                <div className="flex items-center justify-center rounded-3xl border border-gray-200 bg-gradient-to-br from-[#0a1628] to-[#0d2137] p-12">
                  <div className="relative h-48 w-48">
                    {/* Four trapezoids forming an octagon */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <svg viewBox="0 0 200 200" className="h-48 w-48" aria-label="Chase octagon symbol geometric decomposition">
                        {/* Top trapezoid */}
                        <polygon points="60,20 140,20 120,80 80,80" fill="#117ACA" />
                        {/* Right trapezoid */}
                        <polygon points="180,60 180,140 120,120 120,80" fill="#117ACA" opacity="0.85" />
                        {/* Bottom trapezoid */}
                        <polygon points="140,180 60,180 80,120 120,120" fill="#117ACA" opacity="0.7" />
                        {/* Left trapezoid */}
                        <polygon points="20,140 20,60 80,80 80,120" fill="#117ACA" opacity="0.9" />
                        {/* Center square (negative space) */}
                        <rect x="80" y="80" width="40" height="40" fill="#0a1628" />
                      </svg>
                    </div>
                  </div>
                </div>
                <div>
                  <div className="space-y-4">
                    <div className="flex items-start gap-3">
                      <span className="mt-0.5 flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-[#117ACA] text-xs font-bold text-white">1</span>
                      <div>
                        <p className="font-semibold text-gray-950">Four Interlocking Quadrants</p>
                        <p className="text-sm text-gray-600">Each trapezoid represents a bank division — interconnected yet distinct, forming a unified system.</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <span className="mt-0.5 flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-[#117ACA] text-xs font-bold text-white">2</span>
                      <div>
                        <p className="font-semibold text-gray-950">Central Negative Space</p>
                        <p className="text-sm text-gray-600">The white square at the center communicates transparency and openness — not emptiness, but deliberate clarity.</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <span className="mt-0.5 flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-[#117ACA] text-xs font-bold text-white">3</span>
                      <div>
                        <p className="font-semibold text-gray-950">Octagonal Form</p>
                        <p className="text-sm text-gray-600">The complete octagon evokes structural stability and references the cross-section of Manhattan's original wooden water pipes from 1799.</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <span className="mt-0.5 flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-[#117ACA] text-xs font-bold text-white">4</span>
                      <div>
                        <p className="font-semibold text-gray-950">Motion Within Structure</p>
                        <p className="text-sm text-gray-600">The arrangement suggests rotational energy — value always flowing, always controlled within a stable framework.</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          </div>
        </article>

        {/* Brand Background */}
        <section aria-labelledby="brand-background" className="border-y border-gray-100 bg-gray-50">
          <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 sm:px-6 md:py-20 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14 lg:px-8">
            <div>
              <SectionHeading kicker="Brand Background" title="Two Centuries of Institutional Memory" id="brand-background">
                <p>
                  Chase traces its origins to 1799, when The Manhattan Company was chartered as a water supply enterprise for New York City — one of the oldest corporate ancestors of any major American bank. Over two centuries, through mergers and transformations, the organization evolved into Chase National Bank (1877), Chase Manhattan Bank (1955), and ultimately JPMorgan Chase &amp; Co. following the 2000 merger with J.P. Morgan &amp; Company.
                </p>
                <p className="mt-4">
                  Headquartered in New York City, JPMorgan Chase is today the largest bank in the United States by assets, operating in consumer banking (Chase), investment banking (J.P. Morgan), and asset management. The Chase consumer brand serves approximately 80 million customers through more than 4,800 branches and 16,000 ATMs across the United States. The octagonal emblem — designed in 1961 by Tom Geismar of Chermayeff &amp; Geismar — has served as the visual anchor through every corporate iteration, making it one of the longest-continuously-used corporate symbols in American financial history.
                </p>
              </SectionHeading>
              <div className="mt-6 flex flex-wrap gap-3">
                <a href="https://www.chase.com/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-xl bg-[#117ACA] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0d62a3]">
                  Official Website <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
                <a href="https://en.wikipedia.org/wiki/Chase_Bank" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-xl border border-gray-300 bg-white px-4 py-2.5 text-sm font-semibold text-gray-700 transition-colors hover:border-[#117ACA] hover:text-[#117ACA]">
                  Wikipedia <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
            <dl className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {BRAND_FACTS.map((fact) => (
                <div key={fact.label} className="rounded-2xl border border-gray-200 bg-white p-5">
                  <dt className="text-xs font-semibold uppercase tracking-wider text-gray-500">{fact.label}</dt>
                  <dd className="mt-2 text-sm font-medium leading-6 text-gray-950">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* CTA */}
        <section aria-labelledby="cta" className="bg-white">
          <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 md:py-20 lg:px-8">
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#0a1628] via-[#0d2137] to-[#117ACA] px-6 py-14 text-center md:px-16 md:py-16">
              <div aria-hidden="true" className="absolute -left-20 -top-20 h-64 w-64 rounded-full bg-[#117ACA]/20 blur-3xl" />
              <div aria-hidden="true" className="absolute -bottom-20 -right-10 h-72 w-72 rounded-full bg-[#2563EB]/15 blur-3xl" />
              <div className="relative">
                <Hexagon className="mx-auto mb-5 h-10 w-10 text-blue-200" aria-hidden="true" />
                <h2 id="cta" className="text-balance text-2xl font-bold text-white md:text-3xl">Design a Mark That Lasts Decades</h2>
                <p className="mx-auto mt-4 max-w-2xl text-sm leading-6 text-gray-200 md:text-base">
                  If the Chase octagon proves one principle, it is that the most powerful logos are built on structure, not decoration. A geometric form rooted in institutional memory, rendered in a single decisive color, can carry a brand through sixty years of transformation without losing recognition. Explore more logo design inspiration and create your own identity with the same focus on clarity, permanence, and meaning.
                </p>
                <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                  <Link href="/tools/logo-analysis" className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 font-semibold text-[#117ACA] shadow-lg transition-all hover:-translate-y-0.5 hover:shadow-xl">Analyze Your Logo <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
                  <Link href="/inspiration/finance" className="inline-flex items-center gap-2 rounded-xl border border-white/40 px-6 py-3 font-semibold text-white transition-colors hover:bg-white/10">Explore Finance Logos</Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Related Links */}
        <section aria-labelledby="related" className="border-t border-gray-100 bg-gray-50">
          <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 md:py-20 lg:px-8">
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#117ACA]">Keep Exploring</p>
            <div className="mb-8 flex items-end justify-between gap-6">
              <h2 id="related" className="text-2xl font-bold tracking-tight text-gray-950 md:text-3xl">Related Logo Design Analyses</h2>
              <Link href="/inspiration/finance" className="hidden items-center gap-1 text-sm font-semibold text-[#117ACA] hover:text-[#0d62a3] sm:inline-flex">View all finance logos <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {RELATED_LINKS.map((item) => (
                <Link key={item.name} href={item.href} className="group rounded-2xl border border-gray-200 bg-white p-5 transition-all hover:-translate-y-0.5 hover:border-[#117ACA]/35 hover:shadow-lg">
                  <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50" aria-hidden="true"><Palette className="h-5 w-5 text-[#117ACA]" /></div>
                  <h3 className="font-semibold text-gray-950 transition-colors group-hover:text-[#117ACA]">{item.name} Logo</h3>
                  <p className="mt-2 text-sm leading-6 text-gray-500">{item.note}</p>
                  <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#117ACA]">Read analysis <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" /></span>
                </Link>
              ))}
            </div>

            {/* Authoritative Sources */}
            <div className="mt-12">
              <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-gray-500">Authoritative Sources</p>
              <ul className="grid gap-3 sm:grid-cols-2">
                {EXTERNAL_LINKS.map((link) => (
                  <li key={link.url}>
                    <a href={link.url} target="_blank" rel="noopener noreferrer" className="group flex flex-col rounded-2xl border border-gray-200 bg-white p-4 transition-all hover:border-[#117ACA]/30 hover:shadow-md">
                      <span className="flex items-center gap-2 text-sm font-semibold text-gray-950 group-hover:text-[#117ACA]">
                        {link.name} <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                      <span className="mt-1.5 text-xs leading-5 text-gray-500">{link.note}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      </main>

      <Footer />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
    </div>
  );
}

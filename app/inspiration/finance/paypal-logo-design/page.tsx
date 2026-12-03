import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ExternalLink,
  Globe,
  History,
  Lightbulb,
  Palette,
  ShieldCheck,
  Sparkles,
  Type,
  Zap,
  Layers,
  MonitorSmartphone,
} from "lucide-react";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";

const INDUSTRY = "Finance / Digital Payments";
const STYLES = ["Modern", "Minimalist"];
const COLORS = ["Blue", "White"];
const PAGE_URL =
  "https://logoreview.org/inspiration/finance/paypal-logo-design";

const IMG = {
  hero: "/images/inspiration/finance/paypal/paypal-logo-hero.png",
  hero2x: "/images/inspiration/finance/paypal/paypal-logo-hero@2x.png",
};

const ALT = {
  hero: "PayPal logo with overlapping double-P monogram in two-tone blue on minimalist white background",
};

const SWATCHES = [
  {
    color: "#0070BA",
    name: "Pay Blue",
    note: "Established authority, institutional stability",
  },
  {
    color: "#00A8E1",
    name: "Pal Blue",
    note: "Energy, modernity, approachability",
  },
  {
    color: "#80BCE6",
    name: "Overlap Blue",
    note: "Transparency, connection, openness",
  },
  {
    color: "#FFFFFF",
    name: "White",
    note: "Clarity, negative space, trust",
  },
];

const BRAND_FACTS = [
  { label: "Founded", value: "1998 as Confinity (merged with X.com in 2000)" },
  { label: "Headquarters", value: "San Jose, California, USA" },
  { label: "Global Reach", value: "200+ countries and markets" },
  { label: "Active Accounts", value: "~400 million worldwide" },
  { label: "Currencies", value: "100+ supported" },
  { label: "NASDAQ", value: "PYPL (independent since 2015 spin-off from eBay)" },
];

const HIGHLIGHTS = [
  {
    icon: Palette,
    title: "Color-Conditioned Trust",
    text: "PayPal's consistent use of blue across 25 years has built an automatic association between the color and the brand's promise of security. When users see PayPal blue on a checkout page, they feel reassurance before they consciously process the brand name.",
  },
  {
    icon: Layers,
    title: "Symbols Encode Values",
    text: "The overlapping Ps do not depict money or arrows. They represent connection through abstraction. The transparency effect communicates openness without spelling it out — an approach that scales better than literal imagery.",
  },
  {
    icon: MonitorSmartphone,
    title: "Multi-Scale Modularity",
    text: "The monogram functions as a 16-pixel app icon, a checkout button, and corporate signage. This modularity is essential for any brand touching users across devices and environments.",
  },
  {
    icon: History,
    title: "Evolution Respects Equity",
    text: "Each iteration preserved core elements: the blue palette, the sans-serif typography, and the wordmark itself. Users never had to relearn which brand the logo represents, even as the 2024 shift to black marked the most dramatic departure.",
  },
  {
    icon: ShieldCheck,
    title: "Approachability Meets Authority",
    text: "The softened letterforms and connection-focused monogram make the brand feel accessible. Simultaneously, the disciplined color palette and geometric precision project institutional credibility — a masterclass in holding both.",
  },
  {
    icon: Zap,
    title: "Transparency as Metaphor",
    text: "Where the two blues overlap, a third lighter tone emerges. This deliberate design decision reinforces the brand's core message: where two parties meet, something new emerges — the seamless flow of funds between people.",
  },
];

const EVOLUTION_MILESTONES = [
  [
    "1999–2000",
    "Confinity Era — The first logo was a circular emblem with two mirrored Ps, one inverted, with a motion blur effect. White letters with navy blue borders established the blue-and-white palette that would persist for over two decades.",
  ],
  [
    "2000–2007",
    "X.com Merger & eBay Era — After merging with Elon Musk's X.com, the wordmark featured white letterforms with thick blue outlines in italic sans-serif. eBay acquired PayPal in 2002 for $1.5 billion, making this logo synonymous with online auction payments.",
  ],
  [
    "2007–2014",
    "Dual-Tone Refinement — The logo shifted to solid blue letterforms in two tones. The typeface became cleaner with improved legibility. A minor 2012 update rounded the letterforms as PayPal prepared for mobile-first experiences.",
  ],
  [
    "2014–2024",
    "Fuseproject Revolution — The most significant redesign in PayPal's history. Yves Behar and Fuseproject introduced the overlapping double-P monogram alongside a refined italic wordmark in modified Futura. Two new blues replaced the previous palette.",
  ],
  [
    "2024–Present",
    "Pentagram Refresh — Pentagram, led by Andrea Trabucco-Campos, sharpened the monogram's geometry and introduced an upright wordmark in custom PayPal Pro typeface. The wordmark shifted to black while the monogram retained blue.",
  ],
];

const RELATED_LINKS = [
  {
    name: "Notion",
    href: "/inspiration/tech/notion-logo-design",
    note: "Compare how two tech brands use minimalist monograms to build distinct identities across digital platforms",
  },
  {
    name: "Coca-Cola",
    href: "/inspiration/food-beverage/coca-cola-logo-design",
    note: "See how another iconic wordmark uses consistent typography to maintain recognition across decades of evolution",
  },
  {
    name: "Visa",
    href: "/inspiration/finance/visa-logo-design",
    note: "Explore how another finance industry leader uses blue and wordmark design to build global trust",
  },
];

const EXTERNAL_LINKS = [
  {
    name: "1000Logos",
    href: "https://1000logos.net/paypal-logo",
    note: "PayPal logo history, meaning, and visual evolution",
  },
  {
    name: "PayPal Newsroom",
    href: "https://newsroom.paypal-corp.com/2014-04-30-PayPal-Unveils-New-Brand-Identity",
    note: "Official 2014 brand identity announcement with Fuseproject",
  },
  {
    name: "Design Your Way",
    href: "https://www.designyourway.net/blog/paypal-logo/",
    note: "Detailed analysis of PayPal logo colors, font, and meaning",
  },
];

const SEO_TITLE =
  "PayPal Logo Design Analysis - Trust, Blue, and the Evolution of Digital Payment Branding";
const SEO_DESCRIPTION =
  "PayPal logo design analysis: explore the iconic double-P monogram, blue color psychology of trust and security, sans-serif typography evolution from Confinity and X.com merger to the 2014 Fuseproject redesign, and how the world's leading digital payment brand built recognition through simplicity and connection.";

export const metadata: Metadata = {
  title: SEO_TITLE,
  description: SEO_DESCRIPTION,
  keywords: [
    "paypal logo",
    "paypal logo design",
    "fintech logo",
    "digital payment logo",
    "blue logo",
    "double p monogram",
    "brand typography",
  ],
  alternates: { canonical: PAGE_URL },
  openGraph: {
    type: "article",
    locale: "en_US",
    url: PAGE_URL,
    siteName: "Logo Review",
    title: `${SEO_TITLE} | Logo Review`,
    description: SEO_DESCRIPTION,
    images: [{ url: IMG.hero2x, width: 1200, height: 630, alt: ALT.hero }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SEO_TITLE} | Logo Review`,
    description: SEO_DESCRIPTION,
    images: [IMG.hero2x],
  },
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: `${SEO_TITLE} | Logo Review`,
  description: SEO_DESCRIPTION,
  image: [`https://logoreview.org${IMG.hero2x}`],
  author: {
    "@type": "Organization",
    name: "Logo Review",
    url: "https://logoreview.org",
  },
  publisher: {
    "@type": "Organization",
    name: "Logo Review",
    url: "https://logoreview.org",
  },
  about: "PayPal logo design",
  keywords:
    "paypal logo, paypal logo design, fintech logo, digital payment logo, blue logo, double p monogram, brand typography",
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
      <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#0070BA]">
        {kicker}
      </p>
      <h2
        id={id}
        className="mb-4 text-2xl font-bold tracking-tight text-gray-950 md:text-3xl"
      >
        {title}
      </h2>
      {children ? (
        <div className="text-base leading-7 text-gray-600">{children}</div>
      ) : null}
    </div>
  );
}

export default function PayPalLogoPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Header />

      <main className="flex-1">
        {/* Breadcrumb */}
        <div className="border-b border-gray-100 bg-white">
          <div className="mx-auto max-w-7xl px-4 py-3 sm:px-6 lg:px-8">
            <nav
              aria-label="Breadcrumb"
              className="flex flex-wrap items-center gap-2 text-sm"
            >
              <Link
                href="/"
                className="text-gray-500 transition-colors hover:text-gray-900"
              >
                Home
              </Link>
              <span aria-hidden="true" className="text-gray-300">
                /
              </span>
              <Link
                href="/inspiration"
                className="text-gray-500 transition-colors hover:text-gray-900"
              >
                Inspiration
              </Link>
              <span aria-hidden="true" className="text-gray-300">
                /
              </span>
              <Link
                href="/inspiration/finance"
                className="text-gray-500 transition-colors hover:text-gray-900"
              >
                Finance
              </Link>
              <span aria-hidden="true" className="text-gray-300">
                /
              </span>
              <span
                aria-current="page"
                className="font-medium text-gray-900"
              >
                PayPal
              </span>
            </nav>
          </div>
        </div>

        {/* ============================ Hero ============================ */}
        <section className="relative overflow-hidden bg-gradient-to-br from-[#003087] via-[#0070BA] to-[#00A8E1]">
          <div
            aria-hidden="true"
            className="absolute -right-24 -top-28 h-96 w-96 rounded-full bg-[#00A8E1]/20 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="absolute -bottom-36 -left-24 h-[30rem] w-[30rem] rounded-full bg-[#003087]/40 blur-3xl"
          />
          <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 md:py-20 lg:px-8 lg:py-24">
            <div className="grid items-center gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:gap-14">
              <div className="text-center lg:text-left">
                <p className="mb-4 text-xs font-semibold uppercase tracking-[0.22em] text-blue-200">
                  Brand identity breakdown
                </p>
                <h1 className="text-balance text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
                  PayPal Logo Analysis: How Blue and Simplicity Built Trust in
                  Digital Payments
                </h1>
                <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-gray-200 lg:mx-0">
                  Explore the iconic double-P monogram, blue color psychology of
                  trust and security, and typography evolution from Confinity to
                  the 2024 Pentagram refresh. Discover how the world&apos;s
                  leading digital payment brand built recognition through
                  simplicity and connection.
                </p>
                <div className="mt-7 flex flex-wrap justify-center gap-2 lg:justify-start">
                  {[INDUSTRY, ...STYLES, ...COLORS].map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-sm font-medium text-white backdrop-blur-sm"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              <figure>
                <img
                  src={IMG.hero}
                  alt={ALT.hero}
                  width={800}
                  height={630}
                  fetchPriority="high"
                  className="h-auto w-full rounded-2xl border border-white/10 shadow-2xl"
                />
                <figcaption className="mt-3 text-xs leading-5 text-blue-200">
                  Original editorial illustration for Logo Review; no official
                  PayPal source files or third-party screenshots are reproduced.
                </figcaption>
              </figure>
            </div>
          </div>
        </section>

        {/* ============================ Info Cards ============================ */}
        <section
          aria-label="PayPal brand summary"
          className="border-b border-gray-100 bg-white"
        >
          <div className="mx-auto max-w-7xl px-4 py-9 sm:px-6 lg:px-8">
            <dl className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div className="rounded-2xl border border-gray-200 bg-gray-50/70 p-5">
                <dt className="text-xs font-semibold uppercase tracking-wider text-gray-500">
                  Industry
                </dt>
                <dd className="mt-2 text-lg font-semibold text-gray-950">
                  {INDUSTRY}
                </dd>
                <p className="mt-1 text-sm text-gray-500">
                  Digital payments serving 400M+ accounts across 200+ countries
                  and 100+ currencies
                </p>
              </div>
              <div className="rounded-2xl border border-gray-200 bg-gray-50/70 p-5">
                <dt className="text-xs font-semibold uppercase tracking-wider text-gray-500">
                  Style
                </dt>
                <dd className="mt-2 flex flex-wrap gap-2">
                  {STYLES.map((style) => (
                    <span
                      key={style}
                      className="rounded-full bg-[#0070BA]/10 px-3 py-1 text-sm font-medium text-[#0070BA]"
                    >
                      {style}
                    </span>
                  ))}
                </dd>
                <p className="mt-2 text-sm text-gray-500">
                  Overlapping double-P monogram with italic sans-serif wordmark
                </p>
              </div>
              <div className="rounded-2xl border border-gray-200 bg-gray-50/70 p-5">
                <dt className="text-xs font-semibold uppercase tracking-wider text-gray-500">
                  Color
                </dt>
                <dd className="mt-2 flex items-center gap-2">
                  <span
                    className="h-5 w-5 rounded-full bg-[#0070BA] ring-2 ring-white"
                    aria-hidden="true"
                  />
                  <span
                    className="h-5 w-5 rounded-full bg-[#00A8E1] ring-2 ring-white"
                    aria-hidden="true"
                  />
                  <span
                    className="h-5 w-5 rounded-full bg-[#80BCE6] ring-2 ring-white"
                    aria-hidden="true"
                  />
                  <span className="ml-1 text-sm font-medium text-gray-900">
                    Blue · White
                  </span>
                </dd>
                <p className="mt-2 text-sm text-gray-500">
                  Two-tone blue with transparency overlap — trust meets energy
                </p>
              </div>
            </dl>
          </div>
        </section>

        {/* ============================ Design Analysis ============================ */}
        <article className="bg-white">
          <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 md:py-20 lg:px-8">
            {/* ---------- 1. Design Philosophy ---------- */}
            <section
              aria-labelledby="design-philosophy"
              className="mb-16 md:mb-24"
            >
              <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
                <div>
                  <SectionHeading
                    kicker="01 · Design Philosophy"
                    title="Connection at the Core of Digital Trust"
                    id="design-philosophy"
                  >
                    <p>
                      The PayPal logo is built on a deceptively simple premise:
                      in digital payments, trust is everything. When users send
                      money across the internet, they need visual reassurance
                      that their transaction is safe. The PayPal identity
                      delivers this reassurance not through complex imagery or
                      decorative elements, but through clarity, color, and a
                      monogram that speaks to human connection.
                    </p>
                    <p className="mt-4">
                      The centerpiece of the current identity is the overlapping
                      double-P monogram, introduced in 2014 by designer Yves
                      Behar and his team at Fuseproject. Two letter Ps overlap
                      with a transparency effect, creating a third tone where
                      they intersect. This is not an arbitrary design choice.
                      The overlapping forms represent the fundamental act that
                      PayPal enables:{" "}
                      <strong className="text-gray-900">
                        one person sending money to another
                      </strong>
                      . The transparency where the Ps meet symbolizes openness
                      and the seamless flow of funds between parties.
                    </p>
                    <p className="mt-4">
                      The monogram was designed to function independently as an
                      app icon and checkout button, a critical requirement as
                      mobile payments overtook desktop. The wordmark and
                      monogram form a flexible system: together they represent
                      the full brand, while the monogram alone carries instant
                      recognition on a smartphone screen or checkout button.
                    </p>
                  </SectionHeading>
                </div>
                <div className="rounded-3xl border border-gray-200 bg-gradient-to-br from-[#0070BA]/5 via-white to-[#00A8E1]/5 p-8 md:p-10">
                  <div
                    className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-[#0070BA]"
                    aria-hidden="true"
                  >
                    <Layers className="h-6 w-6 text-white" />
                  </div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">
                    Logo Type
                  </p>
                  <p className="mt-2 text-4xl font-bold text-[#0070BA]">
                    Monogram + Wordmark
                  </p>
                  <p className="mt-1 text-sm text-gray-600">
                    Overlapping double-P with transparent intersection
                  </p>
                  <div className="my-7 h-px bg-gray-200" />
                  <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">
                    Signature Element
                  </p>
                  <p className="mt-2 text-lg font-semibold text-gray-900">
                    Overlapping Ps with transparency
                  </p>
                  <p className="mt-2 text-sm leading-6 text-gray-500">
                    Two letter Ps overlap to create a third tone — representing
                    connection between sender and receiver.
                  </p>
                  <div className="my-7 h-px bg-gray-200" />
                  <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">
                    Brand Colors
                  </p>
                  <p className="mt-2 text-lg font-semibold text-gray-900">
                    Pay Blue · Pal Blue · Overlap
                  </p>
                  <div className="mt-3 flex items-center gap-3">
                    <span
                      className="h-8 w-8 rounded-lg bg-[#0070BA] ring-2 ring-white shadow-sm"
                      aria-hidden="true"
                    />
                    <span
                      className="h-8 w-8 rounded-lg bg-[#00A8E1] ring-2 ring-white shadow-sm"
                      aria-hidden="true"
                    />
                    <span
                      className="h-8 w-8 rounded-lg bg-[#80BCE6] ring-2 ring-white shadow-sm"
                      aria-hidden="true"
                    />
                    <span
                      className="h-8 w-8 rounded-lg bg-white border border-gray-200 ring-2 ring-white shadow-sm"
                      aria-hidden="true"
                    />
                  </div>
                </div>
              </div>
            </section>

            {/* ---------- 2. Color Psychology ---------- */}
            <section
              aria-labelledby="color-psychology"
              className="mb-16 md:mb-24"
            >
              <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
                <div className="order-2 lg:order-1">
                  <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                    {SWATCHES.map((swatch) => (
                      <div key={swatch.color} className="text-center">
                        <div
                          style={{ backgroundColor: swatch.color }}
                          role="img"
                          aria-label={`${swatch.name} color swatch ${swatch.color}`}
                          className="aspect-square rounded-2xl border border-gray-200 shadow-sm"
                        />
                        <p className="mt-3 text-sm font-semibold text-gray-900">
                          {swatch.name}
                        </p>
                        <p className="font-mono text-xs text-gray-500">
                          {swatch.color}
                        </p>
                        <p className="mt-1 text-xs leading-5 text-gray-500">
                          {swatch.note}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="order-1 lg:order-2">
                  <SectionHeading
                    kicker="02 · Color Psychology"
                    title="Blue as the Language of Security"
                    id="color-psychology"
                  >
                    <p>
                      PayPal&apos;s choice of blue is neither accidental nor
                      merely aesthetic. In color psychology, blue is the most
                      universally trusted color, evoking stability, security,
                      and reliability. These associations are deeply rooted in
                      human perception. Blue is the color of the sky and the
                      ocean, vast and constant elements that have represented
                      permanence throughout human history. For a company
                      handling financial transactions, blue communicates exactly
                      what users need to feel before entering their credit card
                      details:{" "}
                      <strong className="text-gray-900">this is safe</strong>.
                    </p>
                    <p className="mt-4">
                      The 2014 redesign introduced a two-tone blue system that
                      added nuance to this strategy.{" "}
                      <strong className="text-gray-900">Pay Blue</strong>, a
                      deep indigo (#0070BA), conveys professional authority and
                      institutional stability.{" "}
                      <strong className="text-gray-900">Pal Blue</strong>, a
                      brighter shade (#00A8E1), brings energy and modernity. The
                      contrast creates visual dynamism while remaining within a
                      single color family.
                    </p>
                    <p className="mt-4">
                      The transparency effect where the two blues overlap
                      creates a third, lighter tone (#80BCE6). This deliberate
                      design decision reinforces the brand&apos;s core message
                      of connection. Where two parties meet, something new
                      emerges. The layered tones also solved a practical
                      problem: the logo needed to work across diverse
                      backgrounds, from white checkout pages to dark dashboards.
                    </p>
                  </SectionHeading>
                </div>
              </div>
            </section>

            {/* ---------- 3. Typography ---------- */}
            <section
              aria-labelledby="typography"
              className="mb-16 md:mb-24"
            >
              <SectionHeading
                kicker="03 · Typography"
                title="Sans-Serif Modernity and the Forward Lean"
                id="typography"
              >
                <p className="max-w-4xl">
                  The PayPal wordmark has consistently used sans-serif
                  typography since its inception, a choice that aligns with the
                  brand&apos;s identity as a technology company rather than a
                  traditional financial institution. While banks historically
                  relied on serif typefaces to convey heritage and authority,
                  PayPal needed to communicate innovation and accessibility.
                </p>
              </SectionHeading>
              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-gray-200 p-6">
                  <p className="text-sm font-bold text-[#0070BA]">
                    Italic Posture (2000–2024)
                  </p>
                  <p className="mt-2 text-sm leading-6 text-gray-600">
                    For 24 years, the wordmark maintained an italic posture.
                    Italic type conveys forward motion, speed, and
                    progressivism. For a payment platform, forward motion is
                    both literal (money moving from one account to another) and
                    metaphorical (the company pushing the boundaries of
                    financial technology).
                  </p>
                </div>
                <div className="rounded-2xl border border-gray-200 p-6">
                  <p className="text-sm font-bold text-[#0070BA]">
                    Modified Futura (2014)
                  </p>
                  <p className="mt-2 text-sm leading-6 text-gray-600">
                    The 2014 version, set in a modified Futura typeface with
                    softened edges, struck a careful balance. Futura is a
                    geometric sans-serif known for clean circles and even
                    strokes, projecting mathematical precision. Fuseproject
                    softened the letterforms to add warmth.
                  </p>
                </div>
                <div className="rounded-2xl border border-gray-200 p-6">
                  <p className="text-sm font-bold text-[#0070BA]">
                    PayPal Pro (2024)
                  </p>
                  <p className="mt-2 text-sm leading-6 text-gray-600">
                    The 2024 refresh by Pentagram removed the italic in favor of
                    an upright wordmark in custom PayPal Pro typeface, with the
                    wordmark color shifting to black. This reflects
                    PayPal&apos;s evolution from payment processing to a broader
                    financial ecosystem.
                  </p>
                </div>
                <div className="rounded-2xl border border-gray-200 p-6">
                  <p className="text-sm font-bold text-[#0070BA]">
                    Geometric Precision + Human Warmth
                  </p>
                  <p className="mt-2 text-sm leading-6 text-gray-600">
                    This tension between geometric precision and human warmth
                    mirrors PayPal&apos;s position: technologically
                    sophisticated, yet designed for everyday people. The
                    closest open-source cousin is Inter — the same modern,
                    neutral, highly legible temperament.
                  </p>
                </div>
              </div>
              <div className="mt-8 rounded-2xl border border-gray-200 bg-gray-50/60 p-8 md:p-10">
                <p className="text-xs font-semibold uppercase tracking-wider text-gray-500 mb-1">
                  Primary Font (2014–2024)
                </p>
                <p className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                  Modified Futura
                </p>
                <p className="text-xs font-semibold uppercase tracking-wider text-gray-500 mb-1">
                  Current Font (2024–Present)
                </p>
                <p className="text-2xl md:text-3xl font-semibold text-gray-900 mb-6">
                  PayPal Pro
                </p>
                <p className="text-xs font-semibold uppercase tracking-wider text-gray-500 mb-1">
                  Open-source Alternative
                </p>
                <p className="text-2xl md:text-3xl font-semibold text-gray-900 mb-6">
                  Inter
                </p>
                <div className="border-t border-gray-200 pt-6">
                  <p className="text-sm text-gray-500 mb-2">
                    Sample · Italic wordmark in PayPal blue
                  </p>
                  <p className="text-4xl md:text-5xl font-bold tracking-tight italic text-[#0070BA]">
                    PayPal
                  </p>
                  <p className="text-gray-400 text-sm mt-2">
                    Aa Bb Cc 0123456789
                  </p>
                </div>
              </div>
            </section>

            {/* ---------- 4. Historical Evolution ---------- */}
            <section
              aria-labelledby="evolution"
              className="mb-16 md:mb-24"
            >
              <SectionHeading
                kicker="04 · Historical Evolution"
                title="From Confinity to Global Standard"
                id="evolution"
              >
                <p className="max-w-4xl">
                  PayPal&apos;s visual identity has evolved through five major
                  phases over 25 years, from its origins as a security software
                  company to its current position as a comprehensive digital
                  financial services platform. Each iteration preserved core
                  elements while refining the visual language for new eras.
                </p>
              </SectionHeading>
              <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {EVOLUTION_MILESTONES.map(([period, text]) => (
                  <li
                    key={period}
                    className="rounded-2xl border border-gray-200 p-5"
                  >
                    <p className="text-sm font-bold text-[#0070BA]">{period}</p>
                    <p className="mt-2 text-sm leading-6 text-gray-600">
                      {text}
                    </p>
                  </li>
                ))}
              </ol>
            </section>

            {/* ---------- 5. Design Highlights ---------- */}
            <section
              aria-labelledby="design-highlights"
              className="mb-16 md:mb-24"
            >
              <SectionHeading
                kicker="05 · Design Highlights"
                title="Lessons from a Trust-First Identity"
                id="design-highlights"
              >
                <p className="max-w-4xl">
                  The PayPal logo demonstrates several principles valuable for
                  brands in trust-sensitive industries. These lessons extend
                  far beyond digital payments into any sector where credibility
                  and approachability must coexist.
                </p>
              </SectionHeading>
              <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                {HIGHLIGHTS.map((highlight) => (
                  <div
                    key={highlight.title}
                    className="rounded-2xl border border-gray-200 p-6 transition-all hover:border-[#0070BA]/35 hover:shadow-lg"
                  >
                    <div
                      className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-[#0070BA] to-[#00A8E1]"
                      aria-hidden="true"
                    >
                      <highlight.icon className="h-5 w-5 text-white" />
                    </div>
                    <h3 className="text-lg font-semibold text-gray-950">
                      {highlight.title}
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-gray-600">
                      {highlight.text}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* ---------- 6. Design Lesson ---------- */}
            <section aria-labelledby="design-lesson">
              <SectionHeading
                kicker="06 · Design Lesson"
                title="Balancing Approachability with Authority"
                id="design-lesson"
              >
                <p className="max-w-4xl">
                  For designers, the PayPal identity shows how a fintech brand
                  can balance approachability with authority. The softened
                  letterforms and connection-focused monogram make the brand
                  feel accessible. Simultaneously, the disciplined color palette
                  and geometric precision project institutional credibility.
                  For brands navigating the tension between consumer friendliness
                  and professional trust, PayPal offers a masterclass in holding
                  both.
                </p>
                <p className="mt-4 max-w-4xl">
                  The PayPal story also demonstrates that color choice is never
                  just aesthetic. A consistent use of blue across 25 years has
                  built an automatic association between the color and the
                  brand&apos;s promise of security — a form of color-conditioned
                  trust that takes decades to build and should not be abandoned
                  lightly.
                </p>
              </SectionHeading>
            </section>
          </div>
        </article>

        {/* ============================ Brand Background ============================ */}
        <section
          aria-labelledby="brand-background"
          className="border-y border-gray-100 bg-gray-50"
        >
          <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 sm:px-6 md:py-20 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14 lg:px-8">
            <div>
              <SectionHeading
                kicker="Brand Background"
                title="From Confinity to Global Financial Platform"
                id="brand-background"
              >
                <p>
                  PayPal was founded in 1998 as Confinity, a company initially
                  focused on security software for handheld devices. In March
                  2000, Confinity merged with X.com, an online banking startup
                  founded by Elon Musk, and the combined entity adopted PayPal
                  as its primary brand name.
                </p>
                <p className="mt-4">
                  The company&apos;s breakthrough came through integration with
                  eBay auctions, where it became the dominant payment method.
                  eBay acquired PayPal in 2002 for $1.5 billion. In 2015,
                  PayPal spun off as an independent publicly traded company on
                  NASDAQ. Today, PayPal Holdings operates in over 200 countries
                  and markets, supports transactions in more than 100
                  currencies, and serves approximately 400 million active
                  accounts worldwide.
                </p>
                <p className="mt-4">
                  The company has expanded beyond its original payment
                  processing roots into mobile wallets, peer-to-peer transfers
                  through Venmo, cryptocurrency trading, point-of-sale systems,
                  and business lending, positioning itself as a comprehensive
                  digital financial services platform.
                </p>
              </SectionHeading>
              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href="https://www.paypal.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#0070BA] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#005a96]"
                >
                  Official Website{" "}
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href="https://en.wikipedia.org/wiki/PayPal"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-gray-300 bg-white px-4 py-2.5 text-sm font-semibold text-gray-700 transition-colors hover:border-[#0070BA] hover:text-[#0070BA]"
                >
                  Wikipedia{" "}
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
            <dl className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {BRAND_FACTS.map((fact) => (
                <div
                  key={fact.label}
                  className="rounded-2xl border border-gray-200 bg-white p-5"
                >
                  <dt className="text-xs font-semibold uppercase tracking-wider text-gray-500">
                    {fact.label}
                  </dt>
                  <dd className="mt-2 text-sm font-medium leading-6 text-gray-950">
                    {fact.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* ============================ CTA ============================ */}
        <section aria-labelledby="cta" className="bg-white">
          <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 md:py-20 lg:px-8">
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#003087] via-[#0070BA] to-[#00A8E1] px-6 py-14 text-center md:px-16 md:py-16">
              <div
                aria-hidden="true"
                className="absolute -left-20 -top-20 h-64 w-64 rounded-full bg-[#00A8E1]/15 blur-3xl"
              />
              <div
                aria-hidden="true"
                className="absolute -bottom-20 -right-10 h-72 w-72 rounded-full bg-blue-300/10 blur-3xl"
              />
              <div className="relative">
                <Sparkles
                  className="mx-auto mb-5 h-10 w-10 text-blue-200"
                  aria-hidden="true"
                />
                <h2
                  id="cta"
                  className="text-balance text-2xl font-bold text-white md:text-3xl"
                >
                  Build Trust Through Design
                </h2>
                <p className="mx-auto mt-4 max-w-2xl text-sm leading-6 text-gray-200 md:text-base">
                  If PayPal&apos;s logo demonstrates one principle, it is that
                  in financial services, every visual element either builds or
                  erodes trust. The brand spent 25 years cultivating an
                  association between blue, simplicity, and security. Explore
                  more logo design inspiration, study how leading fintech and
                  finance brands use color and typography to communicate
                  credibility, and create your own identity with the same focus
                  on clarity, connection, and lasting recognition.
                </p>
                <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                  <Link
                    href="/tools/logo-analysis"
                    className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 font-semibold text-[#0070BA] shadow-lg transition-all hover:-translate-y-0.5 hover:shadow-xl"
                  >
                    Analyze Your Logo{" "}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <Link
                    href="/inspiration/finance"
                    className="inline-flex items-center gap-2 rounded-xl border border-white/40 px-6 py-3 font-semibold text-white transition-colors hover:bg-white/10"
                  >
                    Explore Finance Logos
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ============================ Related Links ============================ */}
        <section
          aria-labelledby="related"
          className="border-t border-gray-100 bg-gray-50"
        >
          <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 md:py-20 lg:px-8">
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#0070BA]">
              Keep Exploring
            </p>
            <div className="mb-8 flex items-end justify-between gap-6">
              <h2
                id="related"
                className="text-2xl font-bold tracking-tight text-gray-950 md:text-3xl"
              >
                Related Logo Design Analyses
              </h2>
              <Link
                href="/inspiration/finance"
                className="hidden items-center gap-1 text-sm font-semibold text-[#0070BA] hover:text-[#005a96] sm:inline-flex"
              >
                View all finance logos{" "}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {RELATED_LINKS.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="group rounded-2xl border border-gray-200 bg-white p-5 transition-all hover:-translate-y-0.5 hover:border-[#0070BA]/35 hover:shadow-lg"
                >
                  <div
                    className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50"
                    aria-hidden="true"
                  >
                    <Palette className="h-5 w-5 text-[#0070BA]" />
                  </div>
                  <h3 className="font-semibold text-gray-950 transition-colors group-hover:text-[#0070BA]">
                    {item.name} Logo
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-gray-500">
                    {item.note}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#0070BA]">
                    Read analysis{" "}
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </Link>
              ))}
            </div>

            {/* Authoritative Sources */}
            <div className="mt-12 border-t border-gray-200 pt-8">
              <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-gray-500">
                Authoritative Sources
              </p>
              <div className="flex flex-wrap gap-3">
                {EXTERNAL_LINKS.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-gray-300 bg-white px-4 py-2.5 text-sm font-semibold text-gray-700 transition-colors hover:border-[#0070BA] hover:text-[#0070BA]"
                  >
                    {link.name}{" "}
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  </a>
                ))}
              </div>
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

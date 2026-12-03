import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { getCasesByIndustry } from "@/lib/inspiration/cases";
import {
  ArrowRight,
  Building2,
  Calendar,
  Check,
  ExternalLink,
  History,
  Lightbulb,
  Palette,
  ScanSearch,
  Sparkles,
  Type,
} from "lucide-react";

// ---------------------------------------------------------------------------
// Brand data (Step 1 copy spec, t_54e69c7c) + image assets (Step 2, t_7155b288)
// ---------------------------------------------------------------------------
const BRAND = "Stripe";
const INDUSTRY = "Tech / Financial Technology";
const STYLES = ["Modern", "Gradient"];
const COLORS = ["Purple", "Blue", "Multi-color"];

const IMG = {
  hero: "/images/inspiration/tech/stripe/stripe-logo-hero.png",
  hero2x: "/images/inspiration/tech/stripe/stripe-logo-hero.png",
  evolution: "/images/inspiration/tech/stripe/stripe-logo-evolution.png",
  gradient: "/images/inspiration/tech/stripe/stripe-logo-gradient.png",
  usage: "/images/inspiration/tech/stripe/stripe-logo-usage.png",
};

const ALT = {
  hero: "Stripe logo with purple to blue gradient",
  evolution: "Stripe logo evolution from wordmark to gradient system",
  gradient: "Stripe gradient color palette breakdown",
  usage: "Stripe logo usage in payment interfaces",
};

const SWATCHES = [
  { color: "#635BFF", name: "Stripe Purple", note: "Innovation & creativity" },
  { color: "#00AAFF", name: "Stripe Blue", note: "Trust & security" },
  { color: "#FFFFFF", name: "White", note: "Clarity & space" },
];

const HIGHLIGHTS = [
  {
    icon: Sparkles,
    title: "Gradient as a fintech signature",
    text: "Before Stripe, payment brands leaned on conservative navy and shields. A vivid purple-to-blue transition made infrastructure feel expressive — and launched a generation of gradient startups.",
  },
  {
    icon: ScanSearch,
    title: "A mark that reads at any size",
    text: "The flowing “S” keeps its silhouette from a 16px favicon to a stadium banner. Clean geometry and a single gradient direction survive every reduction.",
  },
  {
    icon: Lightbulb,
    title: "Movement as a money metaphor",
    text: "The soft, fabric-like curve of the icon implies flow, speed, and seamlessness — exactly the feeling Stripe wants when money moves through its rails.",
  },
  {
    icon: Palette,
    title: "Confidence without chaos",
    text: "Two hues, one direction, consistent application. The palette feels bold yet disciplined — proof that expressive color can still read as professional.",
  },
];

const BRAND_FACTS = [
  { label: "Founded", value: "2010" },
  { label: "Founders", value: "Patrick & John Collison" },
  { label: "Headquarters", value: "San Francisco, USA" },
  { label: "Business", value: "Online payment processing & financial infrastructure" },
];

export const metadata: Metadata = {
  title: 'Stripe Logo Analysis - Gradient Fintech Visual Identity',
  description: 'Stripe logo analysis: gradient stripes, fintech visual language, and modern brand identity. Discover how a color transition represents financial innovation.',
  keywords: ['stripe logo', 'gradient logo', 'fintech logo', 'purple logo', 'stripe logo design', 'tech logo design'],
  alternates: {
    canonical: "https://logoreview.org/inspiration/tech/stripe-logo-design",
  },
  openGraph: {
    type: "article",
    locale: "en_US",
    url: "https://logoreview.org/inspiration/tech/stripe-logo-design",
    siteName: "Logo Review",
    title: "Stripe Logo Design Analysis - Gradient Identity",
    description:
      "Stripe logo design: Gradient stripes, fintech visual language, and modern brand identity. Discover how a color transition represents financial innovation.",
    images: [
      {
        url: IMG.hero2x,
        width: 1200,
        height: 630,
        alt: ALT.hero,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Stripe Logo Design Analysis - Gradient Identity",
    description:
      "Stripe logo design: Gradient stripes, fintech visual language, and modern brand identity.",
    images: [IMG.hero2x],
  },
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Stripe Logo Design Analysis - Gradient Identity",
  description:
    "Stripe logo design: Gradient stripes, fintech visual language, and modern brand identity. Discover how a color transition represents financial innovation.",
  image: ["https://logoreview.org/images/inspiration/tech/stripe/stripe-logo-hero@2x.png"],
  author: { "@type": "Organization", name: "Logo Review", url: "https://logoreview.org" },
  publisher: { "@type": "Organization", name: "Logo Review", url: "https://logoreview.org" },
  about: "Stripe logo design",
  keywords: "stripe logo, gradient logo, fintech logo, purple logo",
  mainEntityOfPage: "https://logoreview.org/inspiration/tech/stripe-logo-design",
};

function SectionHeading({
  kicker,
  title,
  children,
}: {
  kicker: string;
  title: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="mb-6">
      <p className="text-xs font-semibold uppercase tracking-widest text-[#635BFF] mb-2">{kicker}</p>
      <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-3">{title}</h2>
      {children ? <div className="text-gray-600 leading-relaxed">{children}</div> : null}
    </div>
  );
}

export default function StripeLogoPage() {
  const relatedCases = getCasesByIndustry("tech").slice(0, 4);

  return (
    <div className="flex min-h-screen flex-col">
      <Header />

      <main className="flex-1">
        {/* Breadcrumb */}
        <div className="bg-white border-b border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
            <nav aria-label="Breadcrumb" className="flex items-center space-x-2 text-sm">
              <Link href="/" className="text-gray-500 hover:text-gray-800 transition-colors">
                Home
              </Link>
              <span className="text-gray-300" aria-hidden="true">/</span>
              <Link href="/inspiration" className="text-gray-500 hover:text-gray-800 transition-colors">
                Inspiration
              </Link>
              <span className="text-gray-300" aria-hidden="true">/</span>
              <Link href="/inspiration/tech" className="text-gray-500 hover:text-gray-800 transition-colors">
                Tech
              </Link>
              <span className="text-gray-300" aria-hidden="true">/</span>
              <span className="text-gray-900 font-medium" aria-current="page">
                {BRAND}
              </span>
            </nav>
          </div>
        </div>

        {/* ============================ Hero section ============================ */}
        <section className="relative overflow-hidden bg-gradient-to-br from-[#4B3DF0] via-[#635BFF] to-[#00B8FF]">
          {/* decorative glow */}
          <div
            aria-hidden="true"
            className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-white/10 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="absolute -bottom-32 -left-24 w-[28rem] h-[28rem] rounded-full bg-[#00D4FF]/20 blur-3xl"
          />

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
            {/* Hero image — full width top visual */}
            <div className="mb-10">
              <img
                src={IMG.hero}
                alt={ALT.hero}
                className="w-full h-auto max-h-[420px] object-contain drop-shadow-2xl"
                width={1200}
                height={630}
                fetchPriority="high"
              />
            </div>

            <div className="max-w-3xl mx-auto text-center">
              <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
                {BRAND} Logo Design Analysis
              </h1>
              <p className="text-lg md:text-xl text-white/90 leading-relaxed">
                Gradient stripes, fintech visual language, and a modern brand identity. How a single
                color transition — from purple to blue — came to represent financial innovation.
              </p>

              {/* Basic info tags */}
              <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
                <span className="px-3 py-1.5 rounded-full text-sm font-medium bg-white/15 text-white backdrop-blur-sm">
                  {INDUSTRY}
                </span>
                {STYLES.map((s) => (
                  <span key={s} className="px-3 py-1.5 rounded-full text-sm font-medium bg-white/15 text-white backdrop-blur-sm">
                    {s}
                  </span>
                ))}
                {COLORS.map((c) => (
                  <span key={c} className="px-3 py-1.5 rounded-full text-sm font-medium bg-white/15 text-white backdrop-blur-sm">
                    {c}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ============================ Key facts cards ============================ */}
        <section className="bg-white border-b border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="rounded-xl border border-gray-200 bg-gray-50/50 p-5">
                <p className="text-xs font-semibold uppercase tracking-wider text-gray-500 mb-1">Industry</p>
                <p className="text-lg font-semibold text-gray-900">{INDUSTRY}</p>
                <p className="text-sm text-gray-500 mt-1">
                  Online payments, financial infrastructure, developer platform
                </p>
              </div>
              <div className="rounded-xl border border-gray-200 bg-gray-50/50 p-5">
                <p className="text-xs font-semibold uppercase tracking-wider text-gray-500 mb-1">Style</p>
                <div className="flex flex-wrap gap-2 mt-2">
                  {STYLES.map((s) => (
                    <span key={s} className="px-3 py-1 rounded-full text-sm font-medium bg-[#635BFF]/10 text-[#635BFF]">
                      {s}
                    </span>
                  ))}
                </div>
                <p className="text-sm text-gray-500 mt-2">
                  Clean wordmark plus an expressive gradient icon
                </p>
              </div>
              <div className="rounded-xl border border-gray-200 bg-gray-50/50 p-5">
                <p className="text-xs font-semibold uppercase tracking-wider text-gray-500 mb-1">Color</p>
                <div className="flex items-center gap-2 mt-2">
                  <span className="w-5 h-5 rounded-full bg-[#635BFF] ring-2 ring-white" aria-hidden="true" />
                  <span className="w-5 h-5 rounded-full bg-[#00AAFF] ring-2 ring-white" aria-hidden="true" />
                  <span className="w-5 h-5 rounded-full bg-white border border-gray-200 ring-2 ring-white" aria-hidden="true" />
                  <span className="text-sm font-medium text-gray-900 ml-1">Purple · Blue · Multi-color</span>
                </div>
                <p className="text-sm text-gray-500 mt-2">Signature purple → blue gradient</p>
              </div>
            </div>
          </div>
        </section>

        {/* ============================ Design analysis section ============================ */}
        <div className="bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 md:py-20">
            {/* ---------- 1. Design Concept ---------- */}
            <section className="mb-16 md:mb-24" aria-labelledby="design-concept">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-14 items-center">
                <div>
                  <SectionHeading kicker="01 · Design Concept" title="Design concept: Gradient stripes represent the flow of money">
                    <p>
                      Stripe&apos;s identity is built on one deceptively simple idea:{" "}
                      <strong className="text-gray-900">money should move as smoothly as it looks in the logo.</strong>{" "}
                      The wordmark is set in a clean, confident sans-serif, but the soul of the brand lives in the
                      gradient &ldquo;S&rdquo; — a soft, flowing form that reads like fabric or a ribbon of light
                      tracing the path of a payment.
                    </p>
                    <p className="mt-4">
                      The gradient from purple to blue does double duty. Purple signals innovation, creativity, and a
                      willingness to challenge banking conventions; blue supplies trust, security, and the calm
                      credibility financial infrastructure demands. Together they compress the entire brand promise
                      into a single visual: <em>cutting-edge, yet dependable; fluid, yet precise.</em>
                    </p>
                    <p className="mt-4">
                      It is a logo about movement — about removing friction from commerce. Every curve of the mark
                      whispers the brand&apos;s core pitch: payments that just work, invisibly and elegantly.
                    </p>
                  </SectionHeading>
                </div>
                <div className="order-first lg:order-last">
                  <div className="rounded-2xl border border-gray-200 bg-gradient-to-br from-[#635BFF]/5 via-white to-[#00B8FF]/5 p-8 md:p-12 flex items-center justify-center">
                    <span
                      className="bg-gradient-to-br from-[#635BFF] to-[#00D4FF] bg-clip-text text-transparent text-8xl md:text-9xl font-bold select-none"
                      aria-hidden="true"
                    >
                      S
                    </span>
                  </div>
                </div>
              </div>
            </section>

            {/* ---------- 2. Color Palette ---------- */}
            <section className="mb-16 md:mb-24" aria-labelledby="color-palette">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-14 items-center">
                <div>
                  <SectionHeading kicker="02 · Color Palette" title="Color palette: The psychology of purple to blue">
                    <p>
                      Stripe&apos;s palette is a masterclass in using color psychology to bridge a category
                      contradiction. Traditional finance leans on navy blue, shields, and serifs to radiate
                      stability. Stripe instead leads with{" "}
                      <strong className="text-gray-900">vivid purple — #635BFF</strong> — a hue almost entirely
                      absent from banking, chosen precisely because it signals something new.
                    </p>
                    <p className="mt-4">
                      As the eye travels, purple melts into{" "}
                      <strong className="text-gray-900">#00AAFF blue</strong>, anchoring the mark in the trust
                      spectrum. The transition mirrors the user journey: curiosity and delight at first contact,
                      reliability once the transaction begins. Multi-stop gradients — purple through indigo to
                      cyan — give the brand depth without muddying recognition.
                    </p>
                    <p className="mt-4">
                      The discipline is as important as the boldness: two hues, one consistent diagonal direction,
                      repeated across every touchpoint until the gradient itself becomes the brand.
                    </p>
                  </SectionHeading>

                  {/* swatches */}
                  <div className="grid grid-cols-3 gap-3 mt-6">
                    {SWATCHES.map((s) => (
                      <div key={s.color} className="text-center">
                        <div
                          className="aspect-square rounded-lg shadow-sm border border-gray-200"
                          style={{ backgroundColor: s.color }}
                          role="img"
                          aria-label={`${s.name} color swatch ${s.color}`}
                        />
                        <p className="mt-2 text-xs font-semibold text-gray-900">{s.name}</p>
                        <p className="text-[11px] text-gray-500 font-mono">{s.color}</p>
                        <p className="text-[11px] text-gray-500 mt-0.5">{s.note}</p>
                      </div>
                    ))}
                  </div>
                </div>
                <div>
                  <figure>
                    <img
                      src={IMG.gradient}
                      alt={ALT.gradient}
                      className="w-full h-auto rounded-2xl border border-gray-200 shadow-sm"
                      width={800}
                      height={200}
                      loading="lazy"
                    />
                  </figure>
                </div>
              </div>
            </section>

            {/* ---------- 3. Typography ---------- */}
            <section className="mb-16 md:mb-24" aria-labelledby="typography">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-14 items-center">
                <div>
                  <SectionHeading kicker="03 · Typography" title="Typography: The confidence of a modern sans serif">
                    <p>
                      Where the icon whispers, the wordmark speaks. Stripe uses{" "}
                      <strong className="text-gray-900">FF Stripe</strong>, a custom geometric sans-serif built
                      in-house. Its letterforms are engineered for the screen: open counters, balanced proportions,
                      and a slightly rounded temperament that keeps a developer-facing brand approachable.
                    </p>
                    <p className="mt-4">
                      The type never competes with the gradient mark — it holds its own at small sizes, in dense
                      API documentation, and in the checkout widgets developers embed across the web. That quiet
                      reliability is exactly what a financial infrastructure brand needs its typography to express.
                    </p>
                    <p className="mt-4">
                      For teams borrowing Stripe&apos;s language,{" "}
                      <strong className="text-gray-900">Inter</strong> is the closest open-source cousin — the same
                      modern, neutral, highly legible temperament for digital-first products.
                    </p>
                  </SectionHeading>
                </div>
                <div>
                  <div className="rounded-2xl border border-gray-200 bg-gray-50/60 p-8 md:p-10">
                    <p className="text-xs font-semibold uppercase tracking-wider text-gray-500 mb-1">Primary Font</p>
                    <p className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">FF Stripe</p>
                    <p className="text-xs font-semibold uppercase tracking-wider text-gray-500 mb-1">Open-source Alternative</p>
                    <p className="text-2xl md:text-3xl font-semibold text-gray-900 mb-6">Inter</p>
                    <div className="border-t border-gray-200 pt-6">
                      <p className="text-sm text-gray-500 mb-2">Sample · Light, Regular, Medium, Bold</p>
                      <p className="text-4xl md:text-5xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-[#635BFF] to-[#00AAFF]">
                        Stripe
                      </p>
                      <p className="text-gray-400 text-sm mt-2">Aa Bb Cc 0123456789</p>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* ---------- 4. Evolution ---------- */}
            <section className="mb-16 md:mb-24" aria-labelledby="evolution">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-14 items-center">
                <div className="order-first lg:order-last">
                  <figure>
                    <img
                      src={IMG.evolution}
                      alt={ALT.evolution}
                      className="w-full h-auto rounded-2xl border border-gray-200 shadow-sm"
                      width={800}
                      height={300}
                      loading="lazy"
                    />
                  </figure>
                </div>
                <div>
                  <SectionHeading kicker="04 · Evolution" title="Evolution: From a wordmark to a gradient brand system">
                    <p>
                      Stripe&apos;s identity matured the way the best tech brands do —{" "}
                      <strong className="text-gray-900">by refining, not replacing</strong>. Unlike many
                      contemporaries, Stripe never abandoned its wordmark for a standalone icon. The brand
                      evolved from a plain functional wordmark into a complete gradient system around the
                      same core name.
                    </p>
                    <p className="mt-4">
                      In its earliest years, the mark was a straightforward lowercase wordmark — clear and
                      unadorned, exactly right for a developer-first payments API finding its footing in
                      2010. As the product matured, the gradient &ldquo;S&rdquo; emerged: first as a
                      secondary motif, then as the signature used across app icons, favicons, and social
                      avatars. Today the flowing form appears in product surfaces everywhere — always
                      paired with, never replacing, the wordmark.
                    </p>
                    <p className="mt-4">
                      That evolution is a story of subtraction and consistency. Each redesign removed
                      noise and tightened the palette, until the purple-to-blue transition itself became
                      the brand. The final system pairs a restrained logotype with a flexible gradient
                      mark — giving Stripe room to scale from a checkout button to a financial operating
                      system without losing recognition.
                    </p>
                  </SectionHeading>
                </div>
              </div>
            </section>

            {/* ---------- 5. Design Highlights ---------- */}
            <section aria-labelledby="highlights">
              <SectionHeading kicker="05 · Design Highlights" title="Design highlights: Gradient as a fintech differentiator">
                <p>
                  Stripe didn&apos;t just use a gradient — it turned a gradient into a category-defining brand
                  signal. These are the decisions that made it work.
                </p>
              </SectionHeading>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-8">
                {HIGHLIGHTS.map((h) => (
                  <div
                    key={h.title}
                    className="rounded-2xl border border-gray-200 p-6 hover:shadow-md hover:border-[#635BFF]/40 transition-all"
                  >
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#635BFF] to-[#00B8FF] flex items-center justify-center mb-4">
                      <h.icon className="w-5 h-5 text-white" aria-hidden="true" />
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">{h.title}</h3>
                    <p className="text-sm text-gray-600 leading-relaxed">{h.text}</p>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>

        {/* ============================ Brand background section ============================ */}
        <section className="bg-gray-50 border-y border-gray-100" aria-labelledby="brand-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 md:py-20">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-14 items-center">
              <div>
                <SectionHeading kicker="Brand Background" title="Brand background: From developer tool to financial infrastructure">
                  <p>
                    Founded in <strong className="text-gray-900">2010</strong> by brothers{" "}
                    <strong className="text-gray-900">Patrick and John Collison</strong>, Stripe started with a
                    developer-first insight: accepting payments online was needlessly painful. From its
                    headquarters in <strong className="text-gray-900">San Francisco</strong>, the company built an
                    API-first platform that now processes payments for businesses from two-person startups to
                    Fortune 500 companies.
                  </p>
                  <p className="mt-4">
                    The logo&apos;s gradient is more than decoration — it maps directly onto the product&apos;s
                    promise. Stripe&apos;s entire business is making money flow between systems, merchants, and
                    consumers; the flowing, colorful mark makes that invisible infrastructure feel human and
                    beautiful. For a company selling trust and movement, few identities could be more apt.
                  </p>

                  <dl className="grid grid-cols-2 gap-3 mt-8">
                    {BRAND_FACTS.map((f) => (
                      <div key={f.label} className="rounded-xl border border-gray-200 bg-white p-4">
                        <dt className="text-xs font-semibold uppercase tracking-wider text-gray-500">{f.label}</dt>
                        <dd className="mt-1 text-sm font-medium text-gray-900">{f.value}</dd>
                      </div>
                    ))}
                  </dl>

                  <div className="mt-6 flex flex-wrap gap-3">
                    <a
                      href="https://stripe.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#635BFF] text-white text-sm font-semibold hover:bg-[#5546f0] transition-colors"
                    >
                      Visit Stripe
                      <ExternalLink className="w-4 h-4" aria-hidden="true" />
                    </a>
                    <a
                      href="https://en.wikipedia.org/wiki/Stripe,_Inc."
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-gray-300 text-gray-700 text-sm font-semibold hover:border-[#635BFF] hover:text-[#635BFF] transition-colors"
                    >
                      Wikipedia
                      <ExternalLink className="w-4 h-4" aria-hidden="true" />
                    </a>
                  </div>
                </SectionHeading>
              </div>
              <div>
                <figure>
                  <img
                    src={IMG.usage}
                    alt={ALT.usage}
                    className="w-full h-auto rounded-2xl border border-gray-200 shadow-sm"
                    width={800}
                    height={600}
                    loading="lazy"
                  />
                </figure>
              </div>
            </div>
          </div>
        </section>

        {/* ============================ CTA section ============================ */}
        <section className="bg-white" aria-labelledby="cta">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 md:py-20">
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#4B3DF0] via-[#635BFF] to-[#00B8FF] px-6 py-14 md:px-16 md:py-16 text-center">
              <div aria-hidden="true" className="absolute -top-16 -left-16 w-64 h-64 rounded-full bg-white/10 blur-3xl" />
              <div aria-hidden="true" className="absolute -bottom-20 -right-10 w-72 h-72 rounded-full bg-[#00D4FF]/25 blur-3xl" />
              <div className="relative">
                <p className="text-4xl mb-4" aria-hidden="true">💳</p>
                <h2 id="cta" className="text-2xl md:text-3xl font-bold text-white mb-4">
                  Building a fintech brand? Let Stripe&apos;s gradient identity inspire your visual strategy!
                </h2>
                <p className="text-white/85 max-w-2xl mx-auto mb-8 text-sm md:text-base">
                  Run your own logo through a professional design review, or keep exploring gradient and modern
                  identities from the world&apos;s best tech brands.
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                  <Link
                    href="/tools/logo-analysis"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white text-[#4B3DF0] font-semibold shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all"
                  >
                    Analyze Your Logo
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                  <Link
                    href="/inspiration/tech"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-white/40 text-white font-semibold hover:bg-white/10 transition-colors"
                  >
                    Explore Tech Logos
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ============================ Related inspiration ============================ */}
        {relatedCases.length > 0 && (
          <section className="bg-gray-50 border-t border-gray-100" aria-labelledby="related">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 md:py-20">
              <div className="flex items-end justify-between mb-8">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-widest text-[#635BFF] mb-2">Keep Exploring</p>
                  <h2 id="related" className="text-2xl md:text-3xl font-bold text-gray-900">
                    Related Logo Designs
                  </h2>
                </div>
                <Link
                  href="/inspiration/tech"
                  className="hidden sm:inline-flex items-center gap-1 text-sm font-semibold text-[#635BFF] hover:text-[#4B3DF0] transition-colors"
                >
                  View all tech logos
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {relatedCases.map((c) => (
                  <Link
                    key={c.id}
                    href={`/inspiration/tech/${c.id}`}
                    className="group bg-white rounded-2xl overflow-hidden border border-gray-200 hover:shadow-lg hover:border-[#635BFF]/30 transition-all"
                  >
                    <div className="aspect-square bg-gray-50 relative overflow-hidden">
                      <img
                        src={c.imageUrl}
                        alt={`${c.brandName} logo`}
                        className="absolute inset-0 w-full h-full object-contain p-6 group-hover:scale-105 transition-transform duration-300"
                        loading="lazy"
                        width={400}
                        height={400}
                      />
                    </div>
                    <div className="p-4 border-t border-gray-100">
                      <h3 className="font-semibold text-gray-900 text-sm group-hover:text-[#635BFF] transition-colors">
                        {c.brandName}
                      </h3>
                      <p className="text-xs text-gray-500 mt-1">Tech · {c.styles.join(" / ")}</p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}
      </main>

      <Footer />

      {/* Structured data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
    </div>
  );
}

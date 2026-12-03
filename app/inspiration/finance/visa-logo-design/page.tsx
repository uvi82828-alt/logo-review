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
} from "lucide-react";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";

const INDUSTRY = "Finance / Payments";
const STYLES = ["Modern", "Geometric"];
const COLORS = ["Blue", "Gold"];
const PAGE_URL =
  "https://logoreview.org/inspiration/finance/visa-logo-design";

const IMG = {
  hero: "/images/inspiration/finance/visa/visa-logo-hero.png",
};

const ALT = {
  hero: "Visa logo wordmark in gradient blue on a modern financial background with payment security elements",
};

const SWATCHES = [
  {
    color: "#1A1F71",
    name: "Visa Blue",
    note: "Trust, stability, security",
  },
  {
    color: "#F7B600",
    name: "Visa Gold",
    note: "Premium quality, prosperity",
  },
  {
    color: "#FFFFFF",
    name: "White",
    note: "Clarity, negative space",
  },
];

const BRAND_FACTS = [
  { label: "Founded", value: "1958 (as BankAmericard)" },
  { label: "Rebranded", value: "1976 as Visa" },
  { label: "Headquarters", value: "San Francisco, California, USA" },
  { label: "Global Reach", value: "200+ countries and territories" },
  { label: "Transactions (2025)", value: "257.5 billion via VisaNet" },
  { label: "Transaction Value", value: "US$14.2 trillion (2025)" },
];

const HIGHLIGHTS = [
  {
    icon: Type,
    title: "Pure Wordmark Identity",
    text: "Visa made the name the logo. Unlike brands that depend on emblems, the wordmark eliminates any gap between brand recognition and visual identification — a directness that builds confidence at the exact moment a purchase decision happens.",
  },
  {
    icon: ShieldCheck,
    title: "Color Psychology Precision",
    text: "Blue is the color most associated with trust, stability, and institutional reliability. Visa's deeper gradient blue approaching violet adds sophistication and a digital-first sensibility, positioning the brand as a modern technology company.",
  },
  {
    icon: Zap,
    title: "Italic Motion",
    text: "The forward lean of the letters, particularly the extended angle of the V, suggests motion, speed, and progressiveness. For a payment network operating in real time across global markets, that visual cue communicates active, forward-moving infrastructure.",
  },
  {
    icon: Globe,
    title: "Scale-Proof Readability",
    text: "A payment logo must function at extremely small sizes — on a smartwatch face, a chip on a physical card, or a one-inch terminal display. The pure sans-serif wordmark handles that demand far better than decorative badges ever could.",
  },
  {
    icon: History,
    title: "Disciplined Evolution",
    text: "Across six decades of redesigns, Visa preserved recognition while progressively simplifying for the digital era. The 2006 removal of the striped banner and the 2014 shift to pure gradient blue were pivotal moments of strategic subtraction.",
  },
  {
    icon: Lightbulb,
    title: "Digital-First Simplification",
    text: "The 2014 redesign removed gold entirely, signaling that Visa was building for a future of contactless, mobile, and embedded payments where physical cards are just one of many form factors. Less decoration meant more adaptability.",
  },
];

const EVOLUTION_MILESTONES = [
  [
    "1958",
    "BankAmericard launches in Fresno, California — the first consumer credit card program in the US. Blue, white, and gold horizontal stripes with 'BankAmericard' in a simple sans-serif. Colors inspired by the California sky and sunlit hills.",
  ],
  [
    "1976",
    "Rebranded as Visa — a name chosen for its universality, easy to pronounce in nearly every language. The striped banner remains, but the wordmark changes to an italicized 'VISA' in all caps. The slanted V becomes the signature element.",
  ],
  [
    "1992-2000",
    "Incremental refinements: edges sharpened, colors brightened, the white center stripe widened, and the gold shifts toward a cleaner yellow. These adjustments reflect Visa's growing global standardization.",
  ],
  [
    "2006",
    "Major break: Visa removes the striped banner entirely, leaving only the wordmark. The V retains a golden accent while the remaining letters stay blue. The logo becomes truly digital-first — lighter, simpler, and easier to render across screens.",
  ],
  [
    "2014",
    "Most significant redesign in a decade. The gold accent is removed. The entire wordmark shifts to a deep gradient blue approaching violet. Gold was associated with physical cards and traditional banking; the new blue positions Visa as a digital payment technology company.",
  ],
];

const RELATED_LINKS = [
  {
    name: "Stripe",
    href: "/inspiration/tech/stripe-logo-design",
    note: "Compare how another payment-industry leader uses gradient color and clean typography to signal trust",
  },
  {
    name: "Notion",
    href: "/inspiration/tech/notion-logo-design",
    note: "See how a minimalist sans-serif wordmark builds recognition through restraint and consistency",
  },
  {
    name: "Coca-Cola",
    href: "/inspiration/food-beverage/coca-cola-logo-design",
    note: "Contrast Visa's modern wordmark with one of history's most iconic script-based global brands",
  },
];

const EXTERNAL_LINKS = [
  {
    name: "Visa Corporate",
    href: "https://corporate.visa.com/en/about-visa.html",
    note: "Official company history, mission, and global operations overview",
  },
  {
    name: "Wikipedia",
    href: "https://en.wikipedia.org/wiki/Visa_Inc.",
    note: "Comprehensive corporate history including BankAmericard origins and IPO",
  },
  {
    name: "Britannica Money",
    href: "https://www.britannica.com/money/Visa-Inc",
    note: "Detailed historical account of Visa's founding, growth, and industry impact",
  },
];

const SEO_TITLE =
  "Visa Logo Design Analysis - How Blue and Gold Built the World's Most Trusted Payment Symbol";
const SEO_DESCRIPTION =
  "Visa logo design analysis: explore the blue and gold color psychology, sans-serif typography, and historical evolution from BankAmericard to the modern gradient wordmark. Learn how Visa turned simplicity, trust, and global consistency into a financial identity recognized in over 200 countries.";

export const metadata: Metadata = {
  title: SEO_TITLE,
  description: SEO_DESCRIPTION,
  keywords: [
    "visa logo",
    "visa logo design",
    "visa logo history",
    "bankamericard logo",
    "payment logo",
    "financial logo design",
    "blue and gold logo",
  ],
  alternates: { canonical: PAGE_URL },
  openGraph: {
    type: "article",
    locale: "en_US",
    url: PAGE_URL,
    siteName: "Logo Review",
    title: `${SEO_TITLE} | Logo Review`,
    description: SEO_DESCRIPTION,
    images: [{ url: IMG.hero, width: 1200, height: 630, alt: ALT.hero }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SEO_TITLE} | Logo Review`,
    description: SEO_DESCRIPTION,
    images: [IMG.hero],
  },
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: `${SEO_TITLE} | Logo Review`,
  description: SEO_DESCRIPTION,
  image: [`https://logoreview.org${IMG.hero}`],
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
  about: "Visa logo design",
  keywords:
    "visa logo, visa logo design, visa logo history, bankamericard logo, payment logo, financial logo design, blue and gold logo",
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
      <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#1A1F71]">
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

export default function VisaLogoPage() {
  return (
    <>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
        />
      </head>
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
                Visa
              </span>
            </nav>
          </div>
        </div>

        {/* ============================ Hero ============================ */}
        <section className="relative overflow-hidden bg-gradient-to-br from-[#1A1F71] via-[#1428A0] to-[#2D3494]">
          <div
            aria-hidden="true"
            className="absolute -right-24 -top-28 h-96 w-96 rounded-full bg-[#F7B600]/15 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="absolute -bottom-36 -left-24 h-[30rem] w-[30rem] rounded-full bg-[#2D3494]/40 blur-3xl"
          />
          <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 md:py-20 lg:px-8 lg:py-24">
            <div className="grid items-center gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:gap-14">
              <div className="text-center lg:text-left">
                <p className="mb-4 text-xs font-semibold uppercase tracking-[0.22em] text-blue-200">
                  Brand identity breakdown
                </p>
                <h1 className="text-balance text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
                  Visa Logo Analysis: How Blue and Gold Built the World&apos;s
                  Most Trusted Payment Symbol
                </h1>
                <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-gray-200 lg:mx-0">
                  Few logos carry as much daily responsibility as the Visa
                  wordmark. Explore how four blue letters turned simplicity,
                  trust, and global consistency into a financial identity
                  recognized in over 200 countries.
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
                  Visa source files or third-party screenshots are reproduced.
                </figcaption>
              </figure>
            </div>
          </div>
        </section>

        {/* ============================ Info Cards ============================ */}
        <section
          aria-label="Visa brand summary"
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
                  Global payment network operating in 200+ countries via
                  VisaNet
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
                      className="rounded-full bg-[#1A1F71]/10 px-3 py-1 text-sm font-medium text-[#1A1F71]"
                    >
                      {style}
                    </span>
                  ))}
                </dd>
                <p className="mt-2 text-sm text-gray-500">
                  Pure italic wordmark with geometric letterforms
                </p>
              </div>
              <div className="rounded-2xl border border-gray-200 bg-gray-50/70 p-5">
                <dt className="text-xs font-semibold uppercase tracking-wider text-gray-500">
                  Color
                </dt>
                <dd className="mt-2 flex items-center gap-2">
                  <span
                    className="h-5 w-5 rounded-full bg-[#1A1F71] ring-2 ring-white"
                    aria-hidden="true"
                  />
                  <span
                    className="h-5 w-5 rounded-full bg-[#F7B600] ring-2 ring-white"
                    aria-hidden="true"
                  />
                  <span className="ml-1 text-sm font-medium text-gray-900">
                    Blue · Gold
                  </span>
                </dd>
                <p className="mt-2 text-sm text-gray-500">
                  Blue for trust, gold historically for premium value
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
                    title="Trust in Four Letters"
                    id="design-philosophy"
                  >
                    <p>
                      Few logos carry as much daily responsibility as the Visa
                      wordmark. Every second, thousands of transactions rely on
                      the instant recognition of those four blue letters. The
                      design succeeds because it reduces a complex promise —
                      secure, universal, reliable payment — to a form so simple
                      that a glance is enough.
                    </p>
                    <p className="mt-4">
                      The core of the Visa identity is the wordmark itself.
                      Unlike brands that depend on an emblem, Visa chose to make
                      the name the logo. This is strategically sound for a
                      payment network. When consumers see the Visa wordmark on a
                      card terminal, a storefront window, or a mobile payment
                      screen, they do not need to decode an abstract icon. The
                      brand name and the visual mark are identical.
                    </p>
                    <p className="mt-4">
                      The italic slant of the wordmark is another deliberate
                      choice. The forward lean of the letters, particularly the
                      extended angle of the V, suggests motion, speed, and
                      progressiveness. For a payment network operating in real
                      time across global markets, that visual cue matters. It
                      communicates that Visa is not a static institution but an
                      active, forward-moving infrastructure.
                    </p>
                    <p className="mt-4">
                      The 2006 redesign, which removed the blue-white-gold
                      striped banner and retained only the wordmark, was a
                      pivotal simplification. By stripping away the decorative
                      frame, Visa made the logo more adaptable across digital
                      interfaces, mobile screens, contactless terminals, and
                      wearable devices.
                    </p>
                  </SectionHeading>
                </div>
                <div className="rounded-3xl border border-gray-200 bg-gradient-to-br from-[#1A1F71]/5 via-white to-[#F7B600]/5 p-8 md:p-10">
                  <div
                    className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-[#1A1F71]"
                    aria-hidden="true"
                  >
                    <Type className="h-6 w-6 text-white" />
                  </div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">
                    Logo Type
                  </p>
                  <p className="mt-2 text-4xl font-bold text-[#1A1F71]">
                    Wordmark
                  </p>
                  <p className="mt-1 text-sm text-gray-600">
                    The name is the logo — no emblem, no icon
                  </p>
                  <div className="my-7 h-px bg-gray-200" />
                  <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">
                    Signature Element
                  </p>
                  <p className="mt-2 text-lg font-semibold text-gray-900">
                    Italic V with forward slant
                  </p>
                  <p className="mt-2 text-sm leading-6 text-gray-500">
                    The sharp angle of the V creates a distinctive silhouette
                    that the eye can lock onto even at a glance.
                  </p>
                  <div className="my-7 h-px bg-gray-200" />
                  <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">
                    Brand Colors
                  </p>
                  <p className="mt-2 text-lg font-semibold text-gray-900">
                    Blue · Gold (historical)
                  </p>
                  <div className="mt-3 flex items-center gap-3">
                    <span
                      className="h-8 w-8 rounded-lg bg-[#1A1F71] ring-2 ring-white shadow-sm"
                      aria-hidden="true"
                    />
                    <span
                      className="h-8 w-8 rounded-lg bg-[#F7B600] ring-2 ring-white shadow-sm"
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
                  <div className="grid grid-cols-3 gap-3">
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
                    title="Blue for Trust, Gold for Premium"
                    id="color-psychology"
                  >
                    <p>
                      The Visa color system is built on two of the most
                      psychologically loaded colors in financial branding. Blue
                      is the dominant force, and it carries a heavy cognitive
                      load in the logo&apos;s communication.
                    </p>
                    <p className="mt-4">
                      In color psychology, blue is the color most associated
                      with trust, stability, security, and institutional
                      reliability. It is no coincidence that the majority of
                      global financial brands — banks, insurance companies,
                      payment networks — use blue as their primary color. Blue
                      lowers anxiety. It signals that an organization is
                      dependable, competent, and unlikely to behave
                      unpredictably. For a brand that touches consumer money,
                      that psychological effect is not decorative. It is
                      functional.
                    </p>
                    <p className="mt-4">
                      Visa&apos;s blue has evolved over the decades. The
                      original BankAmericard used a bright, slightly green-leaning
                      blue meant to evoke the California sky. The 2014 redesign
                      introduced a deeper gradient blue that shifts toward
                      violet, adding sophistication and a digital-first
                      sensibility. This darker, richer blue positions Visa as a
                      modern technology company rather than a legacy banking
                      service.
                    </p>
                    <p className="mt-4">
                      Gold, the secondary color, signals premium quality,
                      value, prosperity, and achievement. In the earliest
                      BankAmericard logo, gold represented the sunlit hills of
                      California and the promise of economic opportunity. The
                      2014 redesign removed the gold entirely, leaving a pure
                      blue gradient — a strategic shift signaling that Visa was
                      building for a future of contactless, mobile, and embedded
                      payments.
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
                title="Sans-Serif Readability at Every Scale"
                id="typography"
              >
                <p className="max-w-4xl">
                  The Visa wordmark uses a custom sans-serif typeface, and that
                  choice is central to the logo&apos;s performance. Sans-serif
                  fonts lack the decorative strokes (serifs) at the ends of
                  letters, which makes them cleaner, more geometric, and more
                  legible at small sizes. For a logo that must be readable on
                  everything from a stadium sponsorship banner to a contactless
                  payment chip, that legibility is non-negotiable.
                </p>
              </SectionHeading>
              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-gray-200 p-6">
                  <p className="text-sm font-bold text-[#1A1F71]">
                    Letterform Architecture
                  </p>
                  <p className="mt-2 text-sm leading-6 text-gray-600">
                    The letterforms are wide, open, and evenly weighted. The V
                    is the anchor of the design — its sharp angle creates a
                    distinctive silhouette that the eye can lock onto even when
                    the rest of the wordmark is partially obscured. The I, S,
                    and A are proportioned to support the V without competing
                    for attention.
                  </p>
                </div>
                <div className="rounded-2xl border border-gray-200 p-6">
                  <p className="text-sm font-bold text-[#1A1F71]">
                    Italic Angle &amp; Motion
                  </p>
                  <p className="mt-2 text-sm leading-6 text-gray-600">
                    The italic angle adds another layer of functional design. It
                    suggests forward motion and dynamism — funds moving,
                    transactions completing, money flowing across borders in
                    real time. The slant is moderate, not extreme. It feels
                    purposeful rather than rushed, maintaining the brand&apos;s
                    tone of reliability.
                  </p>
                </div>
                <div className="rounded-2xl border border-gray-200 p-6">
                  <p className="text-sm font-bold text-[#1A1F71]">
                    Scale Performance
                  </p>
                  <p className="mt-2 text-sm leading-6 text-gray-600">
                    A payment logo must function at extremely small sizes — on a
                    smartwatch face, a chip on a physical card, or a one-inch
                    terminal display. The pure sans-serif wordmark handles that
                    demand far better than the old striped badge ever could.
                  </p>
                </div>
                <div className="rounded-2xl border border-gray-200 p-6">
                  <p className="text-sm font-bold text-[#1A1F71]">
                    Modern vs. Traditional
                  </p>
                  <p className="mt-2 text-sm leading-6 text-gray-600">
                    Compared to a serif typeface, which might feel more
                    traditional, the sans-serif choice keeps Visa modern and
                    accessible while retaining the authority needed for a
                    financial brand. The closest open-source cousin is Inter —
                    the same modern, neutral, highly legible temperament for
                    digital-first products.
                  </p>
                </div>
              </div>
              <div className="mt-8 rounded-2xl border border-gray-200 bg-gray-50/60 p-8 md:p-10">
                <p className="text-xs font-semibold uppercase tracking-wider text-gray-500 mb-1">
                  Primary Font
                </p>
                <p className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                  Custom Visa Sans-Serif
                </p>
                <p className="text-xs font-semibold uppercase tracking-wider text-gray-500 mb-1">
                  Open-source Alternative
                </p>
                <p className="text-2xl md:text-3xl font-semibold text-gray-900 mb-6">
                  Inter
                </p>
                <div className="border-t border-gray-200 pt-6">
                  <p className="text-sm text-gray-500 mb-2">
                    Sample · The wordmark in gradient blue
                  </p>
                  <p className="text-4xl md:text-5xl font-bold tracking-tight italic text-transparent bg-clip-text bg-gradient-to-r from-[#1A1F71] to-[#2D3494]">
                    VISA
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
                title="From BankAmericard to a Global Digital Standard"
                id="evolution"
              >
                <p className="max-w-4xl">
                  The Visa logo story begins in 1958, when Bank of America
                  launched the BankAmericard in Fresno, California — the first
                  consumer credit card program in the United States. Over six
                  decades, the identity evolved through five major phases, each
                  progressively simplifying for the digital era while preserving
                  the core color foundation and the signature italic wordmark.
                </p>
              </SectionHeading>
              <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {EVOLUTION_MILESTONES.map(([period, text]) => (
                  <li
                    key={period}
                    className="rounded-2xl border border-gray-200 p-5"
                  >
                    <p className="text-sm font-bold text-[#1A1F71]">{period}</p>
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
                title="What Makes the Visa Logo Work"
                id="design-highlights"
              >
                <p className="max-w-4xl">
                  The Visa logo succeeds on four levels. First, it is a pure
                  wordmark — the name is the logo, eliminating any gap between
                  brand recognition and visual identification. Second, its color
                  psychology is precisely calibrated for financial services.
                  Third, the sans-serif italic typography delivers readability
                  and motion at every scale. Fourth, the brand has managed its
                  visual evolution with discipline across six decades.
                </p>
              </SectionHeading>
              <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                {HIGHLIGHTS.map((highlight) => (
                  <div
                    key={highlight.title}
                    className="rounded-2xl border border-gray-200 p-6 transition-all hover:border-[#1A1F71]/35 hover:shadow-lg"
                  >
                    <div
                      className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-[#1A1F71] to-[#2D3494]"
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
                title="Clarity Is Not the Enemy of Authority"
                id="design-lesson"
              >
                <p className="max-w-4xl">
                  For designers, the Visa logo demonstrates that in financial
                  branding, clarity is not the enemy of authority. A simple,
                  well-proportioned wordmark can carry more trust than an
                  ornate emblem. The lesson is that every typographic and color
                  choice in a payment logo should serve one goal: making the
                  consumer feel that their money is in safe hands.
                </p>
                <p className="mt-4 max-w-4xl">
                  The Visa identity also shows the value of disciplined
                  evolution. Each redesign removed noise and tightened the
                  palette — from the striped banner to the gold accent to the
                  final pure gradient blue. The brand never abandoned its core
                  recognition; it simply refined what was already working,
                  proving that subtraction can be a more powerful design tool
                  than addition.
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
                title="From BankAmericard to Global Payment Network"
                id="brand-background"
              >
                <p>
                  Visa traces its origins to 1958, when Bank of America launched
                  the BankAmericard program in Fresno, California — the first
                  revolving consumer credit card in the United States. In 1976,
                  the program was rebranded as Visa under the leadership of Dee
                  Hock, who had helped restructure the BankAmericard licensee
                  network into an independent consortium.
                </p>
                <p className="mt-4">
                  The name was chosen for its linguistic universality — it
                  sounds the same and carries positive associations in nearly
                  every language. In 2007, Visa&apos;s regional businesses were
                  merged to form Visa Inc., and the company went public in 2008
                  in one of the largest IPOs in U.S. history.
                </p>
                <p className="mt-4">
                  Today, Visa is headquartered in San Francisco, California, and
                  operates in more than 200 countries and territories. Its
                  global network, VisaNet, processed 257.5 billion transactions
                  worth approximately US$14.2 trillion in 2025. Visa does not
                  issue cards or extend credit directly; instead, it provides
                  financial institutions with Visa-branded payment products that
                  they offer to their customers.
                </p>
              </SectionHeading>
              <div className="mt-6 flex flex-wrap gap-3">
                {EXTERNAL_LINKS.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-gray-300 bg-white px-4 py-2.5 text-sm font-semibold text-gray-700 transition-colors hover:border-[#1A1F71] hover:text-[#1A1F71]"
                  >
                    {link.name}{" "}
                    <ExternalLink
                      className="h-4 w-4"
                      aria-hidden="true"
                    />
                  </a>
                ))}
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
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#1A1F71] via-[#1428A0] to-[#2D3494] px-6 py-14 text-center md:px-16 md:py-16">
              <div
                aria-hidden="true"
                className="absolute -left-20 -top-20 h-64 w-64 rounded-full bg-[#F7B600]/15 blur-3xl"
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
                  Create Your Own Financial Logo Inspiration
                </h2>
                <p className="mx-auto mt-4 max-w-2xl text-sm leading-6 text-gray-200 md:text-base">
                  If Visa&apos;s wordmark proves anything, it is that a payment
                  logo does not need an emblem to command trust — it needs the
                  right color, the right type, and the discipline to simplify.
                  Explore more logo design inspiration, study how iconic brands
                  use color and typography to build confidence, and then create
                  your own mark with the same focus on clarity, security, and
                  global recognition.
                </p>
                <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                  <Link
                    href="/tools/logo-analysis"
                    className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 font-semibold text-[#1A1F71] shadow-lg transition-all hover:-translate-y-0.5 hover:shadow-xl"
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
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#1A1F71]">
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
                className="hidden items-center gap-1 text-sm font-semibold text-[#1A1F71] hover:text-[#1428A0] sm:inline-flex"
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
                  className="group rounded-2xl border border-gray-200 bg-white p-5 transition-all hover:-translate-y-0.5 hover:border-[#1A1F71]/35 hover:shadow-lg"
                >
                  <div
                    className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50"
                    aria-hidden="true"
                  >
                    <Palette
                      className="h-5 w-5 text-[#1A1F71]"
                    />
                  </div>
                  <h3 className="font-semibold text-gray-950 transition-colors group-hover:text-[#1A1F71]">
                    {item.name} Logo
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-gray-500">
                    {item.note}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#1A1F71]">
                    Read analysis{" "}
                    <ArrowRight
                      className="h-3.5 w-3.5"
                      aria-hidden="true"
                    />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>

        <Footer />
      </div>
    </>
  );
}

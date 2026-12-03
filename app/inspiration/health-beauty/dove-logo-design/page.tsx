import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Bird,
  Check,
  Droplets,
  ExternalLink,
  Heart,
  History,
  Layers,
  Maximize2,
  MonitorSmartphone,
  Palette,
  Sparkles,
  Type,
} from "lucide-react";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";

const INDUSTRY = "Health & Beauty / Personal Care";
const STYLES = ["Minimalist", "Modern"];
const COLORS = ["Blue", "White", "Gold"];
const PAGE_URL = "https://logoreview.org/inspiration/health-beauty/dove-logo-design";
const DOVE_BLUE = "#003E7E";
const DOVE_GOLD = "#D5B470";

const IMG = {
  hero: "/images/inspiration/health-beauty/dove/dove-logo-hero.png",
  evolution: "/images/inspiration/health-beauty/dove/dove-logo-evolution.png",
  application: "/images/inspiration/health-beauty/dove/dove-logo-application-01.png",
};

const ALT = {
  hero: "Dove personal care product packaging displaying the golden dove bird symbol and blue cursive wordmark logo on white background",
  evolution:
    "Four-stage Dove logo evolution from the 1955 blue-background original through the 1969 color inversion, 2004 dove repositioning, and 2012 current refinement",
  application:
    "Dove logo and branding applied across body wash bottle, beauty bar, and bathroom products in a spa-like setting",
};

const SWATCHES = [
  { color: "#003E7E", name: "Dove Blue", note: "Trust, water, cleanliness" },
  { color: "#D5B470", name: "Dove Gold", note: "Warmth, care, quiet premium" },
  { color: "#FFFFFF", name: "White", note: "Purity, space, a canvas" },
];

const BRAND_FACTS = [
  { label: "Founded", value: "1955 · Beauty Bar launched 1957" },
  { label: "Owner", value: "Unilever (originally Lever Brothers)" },
  { label: "Formulation", value: "Vincent Lamberti, Unilever chemist" },
  { label: "Wordmark", value: "Custom cursive by Ian Brignell" },
  { label: "Palette", value: "Blue #003E7E · Gold #D5B470 · White" },
  { label: "Reach", value: "Sold in more than 150 countries" },
];

const HIGHLIGHTS = [
  {
    icon: Bird,
    title: "The name made visible",
    text: "\u201cDove\u201d is an ordinary English word — a bird, a past tense, a metaphor for peace. The golden bird removes the ambiguity instantly: consumers feel gentleness before they read a word of copy.",
  },
  {
    icon: Type,
    title: "Cursive as positioning",
    text: "In the 1950s soap brands looked like laboratories — bold grotesques and industrial confidence. A connected, rounded script said the opposite: this is personal, not clinical.",
  },
  {
    icon: Layers,
    title: "A modular second mark",
    text: "The dove silhouette works alone on bottle caps, packaging seals and app icons where a wordmark would be unreadable — recognition that survives without the text.",
  },
  {
    icon: Sparkles,
    title: "Consistency as strategy",
    text: "Four redesigns in seventy years never removed the bird. The logo has not needed to change because the promise it stands for — mild, moisturising care — never did.",
  },
];

const TIMELINE = [
  [
    "1955–1969",
    "The original",
    "A blue panel with white cursive lettering and a gold upper section holding a stylised white dove, wings spread upward and facing left. It established the bird, the script and the blue-white-gold palette at once — and launched with the Dove Beauty Bar in 1957.",
  ],
  [
    "1969–2004",
    "The inversion",
    "The colours reversed: a blue wordmark on white, and a gold dove turned to face right — a deliberate signal of forward movement. The lettering widened slightly. At 35 years, this is the longest-running Dove logo and the version that built global recognition.",
  ],
  [
    "2004–2012",
    "The repositioning",
    "The bird moved from above the wordmark to below it, rendered in a gold gradient with white highlights that gave it volume and a subtle dimensionality. The upper loop of the \u201cv\u201d was removed. The redesign arrived alongside the Campaign for Real Beauty.",
  ],
  [
    "2012–present",
    "The refinement",
    "The gold deepened — less metallic shine, warmer and more natural. The \u201cD\u201d took a shorter curved stroke and the \u201cE\u201d was smoothed. The changes are almost invisible, which is precisely the statement: the identity already worked.",
  ],
];

const RELATED_LINKS = [
  {
    name: "Health & beauty logo design",
    href: "/inspiration/health-beauty",
    note: "Browse case studies from skincare, cosmetics and personal care brands.",
  },
  {
    name: "Clinique logo design analysis",
    href: "/inspiration/health-beauty/clinique-logo-design",
    note: "Dove's soft cursive against Clinique's clinical serif — two opposite answers to the same brief.",
  },
  {
    name: "L'Oréal logo design analysis",
    href: "/inspiration/health-beauty/loreal-logo-design",
    note: "How another global beauty giant builds premium positioning from typography and colour.",
  },
  {
    name: "Maybelline logo design analysis",
    href: "/inspiration/health-beauty/maybelline-logo-design",
    note: "A wordmark-driven identity contrasted with Dove's symbol-first approach.",
  },
  {
    name: "Nivea logo design analysis",
    href: "/inspiration/health-beauty/nivea-logo-design",
    note: "Nivea made colour the logo; Dove made the bird the logo. Both built instant shelf recognition.",
  },
  {
    name: "Minimalist logo design",
    href: "/inspiration/style/minimalist",
    note: "How restraint and simplicity create durable brand recognition.",
  },
  {
    name: "Modern logo design",
    href: "/inspiration/style/modern",
    note: "See how contemporary brands use clean design to signal clarity and confidence.",
  },
  {
    name: "Blue logo design",
    href: "/inspiration/color/blue",
    note: "How blue signals trust, cleanliness and professionalism across industries.",
  },
  {
    name: "Gold logo design",
    href: "/inspiration/color/gold",
    note: "How gold conveys premium quality, warmth and timeless value in brand identities.",
  },
  {
    name: "White logo design",
    href: "/inspiration/color/white",
    note: "How negative space and a neutral canvas make every other colour read louder.",
  },
];

const SOURCES = [
  [
    "Unilever — Behind the brand: Dove's products, purpose and commitment to care",
    "https://www.unilever.com/news/news-search/2023/behind-the-brand-doves-products-purpose-and-commitment-to-care",
  ],
  [
    "Wikipedia — Dove (Unilever brand)",
    "https://en.wikipedia.org/wiki/Dove_(Unilever_brand)",
  ],
  ["1000Logos — Dove logo history", "https://1000logos.net/dove-logo/"],
  ["Logos-World — Dove logo, symbol, meaning and history", "https://logos-world.net/dove-logo"],
  ["BrandColorCode — Dove brand colour codes", "https://www.brandcolorcode.com/dove"],
  [
    "Logo Design Love — The ubiquitous work of Ian Brignell",
    "https://www.logodesignlove.com/ian-brignell",
  ],
];

export const metadata: Metadata = {
  title: {
    absolute: "Dove Logo Design Analysis: The Bird That Built a Beauty Empire | Logo Review",
  },
  description:
    "Dove logo design analysis: how the golden dove bird symbol, cursive wordmark, and blue-white-gold palette turned a 1955 cleansing bar into a global care icon.",
  keywords: [
    "dove logo",
    "dove logo design",
    "dove logo history",
    "dove bird symbol",
    "dove wordmark",
    "dove color palette",
    "blue gold white logo",
    "personal care logo",
    "beauty logo",
    "unilever brand",
    "ian brignell",
    "cursive logo",
    "minimalist beauty logo",
  ],
  alternates: { canonical: PAGE_URL },
  openGraph: {
    type: "article",
    locale: "en_US",
    url: PAGE_URL,
    siteName: "Logo Review",
    title: "Dove Logo Design Analysis: The Bird That Built a Beauty Empire",
    description:
      "How a golden bird and a soft blue cursive turned a 1955 cleansing bar into a global care icon — and why the bird survived four redesigns.",
    images: [{ url: IMG.hero, width: 1586, height: 992, alt: ALT.hero }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Dove Logo Design Analysis: The Bird That Built a Beauty Empire",
    description:
      "The golden dove, the cursive wordmark by Ian Brignell, and seventy years of blue-white-gold consistency.",
    images: [IMG.hero],
  },
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Dove Logo Design Analysis: The Bird That Built a Beauty Empire",
  description:
    "Dove logo design analysis: how the golden dove bird symbol, cursive wordmark, and blue-white-gold palette turned a 1955 cleansing bar into a global care icon.",
  image: [
    `https://logoreview.org${IMG.hero}`,
    `https://logoreview.org${IMG.evolution}`,
    `https://logoreview.org${IMG.application}`,
  ],
  author: { "@type": "Organization", name: "Logo Review", url: "https://logoreview.org" },
  publisher: { "@type": "Organization", name: "Logo Review", url: "https://logoreview.org" },
  about: "Dove logo design",
  keywords:
    "dove logo, dove logo design, dove bird symbol, dove wordmark, blue gold white logo, personal care logo, ian brignell, cursive logo",
  mainEntityOfPage: PAGE_URL,
  datePublished: "2026-09-19",
  dateModified: "2026-09-19",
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
      <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em]" style={{ color: DOVE_BLUE }}>
        {kicker}
      </p>
      <h2 id={id} className="mb-4 text-2xl font-bold tracking-tight text-gray-950 md:text-3xl">
        {title}
      </h2>
      {children ? <div className="text-base leading-8 text-gray-600">{children}</div> : null}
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
        className="h-auto w-full rounded-2xl border border-blue-100 bg-white shadow-[0_20px_60px_-30px_rgba(0,62,126,0.45)]"
      />
      <figcaption className="mt-3 text-xs leading-5 text-gray-500">{caption}</figcaption>
    </figure>
  );
}

function Wordmark({ className = "" }: { className?: string }) {
  return (
    <span className={`font-serif italic ${className}`} style={{ letterSpacing: "-0.01em" }}>
      Dove
    </span>
  );
}

export default function DoveLogoDesignPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Header />

      <main className="flex-1">
        {/* Breadcrumb */}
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
              <Link
                href="/inspiration/health-beauty"
                className="text-gray-500 transition-colors hover:text-gray-900"
              >
                Health &amp; Beauty
              </Link>
              <span aria-hidden="true" className="text-gray-300">
                /
              </span>
              <span aria-current="page" className="font-medium text-gray-900">
                Dove
              </span>
            </nav>
          </div>
        </div>

        {/* Hero */}
        <section className="relative overflow-hidden bg-gradient-to-br from-[#003E7E] via-[#03346A] to-[#06254B]">
          <div
            aria-hidden="true"
            className="absolute -right-32 -top-32 h-[28rem] w-[28rem] rounded-full bg-[#D5B470]/25 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="absolute -bottom-40 -left-24 h-[26rem] w-[26rem] rounded-full bg-white/10 blur-3xl"
          />
          <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 md:py-20 lg:px-8 lg:py-24">
            <div className="grid items-center gap-10 lg:grid-cols-[0.86fr_1.14fr] lg:gap-14">
              <div className="text-center lg:text-left">
                <p className="mb-4 text-xs font-semibold uppercase tracking-[0.22em] text-blue-200">
                  Brand identity breakdown
                </p>
                <h1 className="text-balance text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
                  Dove Logo Design Analysis
                </h1>
                <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-blue-100 lg:mx-0">
                  How one golden bird and a soft blue cursive carried a single cleansing bar from a 1955
                  patent to a care brand sold in more than 150 countries.
                </p>
                <div className="mt-7 flex flex-wrap justify-center gap-2 lg:justify-start">
                  {[INDUSTRY, ...STYLES, ...COLORS].map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-white/25 bg-white/10 px-3 py-1.5 text-sm font-medium text-white backdrop-blur-sm"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <p className="mt-6 text-sm leading-6 text-blue-200">
                  <span className="font-semibold text-white">In short:</span> the dove was repositioned,
                  recoloured and restyled four times in seventy years — and never removed.
                </p>
              </div>
              <EditorialImage
                src={IMG.hero}
                alt={ALT.hero}
                width={1586}
                height={992}
                priority
                caption="Original editorial illustration for Logo Review; stylised approximation, not official Dove artwork."
              />
            </div>
          </div>
        </section>

        {/* Brand summary */}
        <section aria-label="Dove brand summary" className="border-b border-gray-100 bg-white">
          <div className="mx-auto max-w-7xl px-4 py-9 sm:px-6 lg:px-8">
            <dl className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div className="rounded-2xl border border-gray-200 bg-gray-50/70 p-5">
                <dt className="text-xs font-semibold uppercase tracking-wider text-gray-500">Industry</dt>
                <dd className="mt-2 text-lg font-semibold text-gray-950">{INDUSTRY}</dd>
                <p className="mt-1 text-sm text-gray-500">
                  Beauty bars, body wash, deodorant, hair care, men&apos;s care
                </p>
              </div>
              <div className="rounded-2xl border border-gray-200 bg-gray-50/70 p-5">
                <dt className="text-xs font-semibold uppercase tracking-wider text-gray-500">Style</dt>
                <dd className="mt-2 flex flex-wrap gap-2">
                  {STYLES.map((style) => (
                    <span
                      key={style}
                      className="rounded-full bg-blue-900/5 px-3 py-1 text-sm font-medium text-blue-950"
                    >
                      {style}
                    </span>
                  ))}
                </dd>
                <p className="mt-2 text-sm text-gray-500">
                  A symbolic mark and a script wordmark, held together by restraint
                </p>
              </div>
              <div className="rounded-2xl border border-gray-200 bg-gray-50/70 p-5">
                <dt className="text-xs font-semibold uppercase tracking-wider text-gray-500">Color</dt>
                <dd className="mt-2 flex items-center gap-2">
                  <span
                    className="h-5 w-5 rounded-full ring-2 ring-white"
                    style={{ backgroundColor: DOVE_BLUE }}
                    aria-hidden="true"
                  />
                  <span
                    className="h-5 w-5 rounded-full ring-2 ring-white"
                    style={{ backgroundColor: DOVE_GOLD }}
                    aria-hidden="true"
                  />
                  <span
                    className="h-5 w-5 rounded-full border border-gray-200 ring-2 ring-white"
                    style={{ backgroundColor: "#FFFFFF" }}
                    aria-hidden="true"
                  />
                  <span className="ml-1 text-sm font-medium text-gray-900">Blue · White · Gold</span>
                </dd>
                <p className="mt-2 text-sm text-gray-500">
                  Blue #003E7E for trust, gold #D5B470 for care, white as the canvas
                </p>
              </div>
            </dl>
          </div>
        </section>

        <article className="bg-white">
          <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 md:py-20 lg:px-8">
            {/* 01 Design philosophy */}
            <section aria-labelledby="design-philosophy" className="mb-16 md:mb-24">
              <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
                <div>
                  <SectionHeading
                    kicker="01 · Design Philosophy"
                    title="Gentleness as a visual language"
                    id="design-philosophy"
                  >
                    <p>
                      The Dove logo does something most personal care brands avoid: it leads with a literal
                      symbol of the thing it is named after. A dove — the bird — sits with the wordmark,
                      wings extended in flight, rendered in gold. For a brand built on mildness and the
                      promise that its products will never strip or irritate the skin, that symbol is not
                      decoration. It is the entire thesis compressed into one image.
                    </p>
                    <p className="mt-4">
                      What makes the identity remarkable is the tension between its two parts. The wordmark
                      — a custom cursive script in deep blue — is soft, flowing and intimate, the kind of
                      lettering that looks handwritten on a personal note. The bird is stylised and
                      geometric, in a warm gold that gives it dimension. One element whispers; the other
                      glows.
                    </p>
                    <p className="mt-4">
                      The philosophy is deliberate restraint. Dove never adopted the clinical authority of a
                      dermatologist&apos;s prescription pad, nor the maximalist glamour of a luxury house. It
                      occupied the middle ground — credible enough to be recommended, warm enough to feel
                      like self-care rather than medicine.
                    </p>
                  </SectionHeading>
                </div>
                <div className="rounded-3xl border border-blue-100 bg-gradient-to-br from-blue-50 via-white to-amber-50 p-8 md:p-12">
                  <p className="text-center text-xs font-semibold uppercase tracking-[0.2em] text-blue-900/60">
                    The whole identity
                  </p>
                  <p
                    className="mt-6 text-center text-6xl font-bold text-gray-950 sm:text-7xl"
                    style={{ color: DOVE_BLUE }}
                  >
                    <Wordmark className="font-semibold" />
                  </p>
                  <div className="mx-auto mt-5 flex justify-center">
                    <Bird className="h-9 w-9" style={{ color: DOVE_GOLD }} aria-hidden="true" />
                  </div>
                  <p className="mt-5 text-center text-sm leading-6 text-gray-600">
                    A script that feels handwritten, a bird that reads instantly, and a palette so calm it
                    survives on a 40-gram bar of soap.
                  </p>
                </div>
              </div>
            </section>

            {/* 02 Color psychology */}
            <section aria-labelledby="color-psychology" className="mb-16 md:mb-24">
              <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
                <div className="order-2 lg:order-1">
                  <div className="grid grid-cols-3 gap-3">
                    {SWATCHES.map((swatch) => (
                      <div key={swatch.color} className="text-center">
                        <div
                          style={{ backgroundColor: swatch.color }}
                          role="img"
                          aria-label={`${swatch.name} colour swatch ${swatch.color}`}
                          className="aspect-square rounded-2xl border border-gray-200 shadow-sm"
                        />
                        <p className="mt-3 text-sm font-semibold text-gray-900">{swatch.name}</p>
                        <p className="font-mono text-xs text-gray-500">{swatch.color}</p>
                        <p className="mt-1 text-xs leading-5 text-gray-500">{swatch.note}</p>
                      </div>
                    ))}
                  </div>
                  <div className="mt-6 flex items-start gap-3 rounded-2xl border border-blue-100 bg-blue-50/60 p-4">
                    <Droplets className="mt-0.5 h-5 w-5 shrink-0" style={{ color: DOVE_BLUE }} aria-hidden="true" />
                    <p className="text-sm leading-6 text-gray-700">
                      Blue carries a second, industry-specific meaning for a cleansing bar: water. Trust and
                      cleanliness arrive in the same colour.
                    </p>
                  </div>
                </div>
                <div className="order-1 lg:order-2">
                  <SectionHeading
                    kicker="02 · Color Psychology"
                    title="Blue for trust, gold for care"
                    id="color-psychology"
                  >
                    <p>
                      Every shade in Dove&apos;s palette does specific psychological work. Blue (#003E7E)
                      is the colour of trust, stability and professionalism — and of the two things a
                      cleansing bar is fundamentally about: cleanliness and water. It is the same colour
                      family hospitals, banks and airlines use when they ask to be trusted with something
                      important.
                    </p>
                    <p className="mt-4">
                      Gold (#D5B470) does something different. Gold is the colour of value and premium
                      quality, but Dove&apos;s gold is not the cold metallic gold of a luxury watch. It is
                      soft, almost beige — closer to honey than to bullion. That warmth humanises the
                      symbol and suggests the care is closer to tenderness than to clinical efficiency.
                    </p>
                    <p className="mt-4">
                      White is the canvas: purity, simplicity and transparency. It gives the blue and gold
                      room to breathe and keeps the composition from feeling heavy. In a category that
                      often shouts with saturated colour and busy graphics, Dove&apos;s white background is
                      a statement of confidence — the product does not need to shout.
                    </p>
                  </SectionHeading>
                </div>
              </div>
            </section>

            {/* 03 Typography */}
            <section aria-labelledby="typography" className="mb-16 md:mb-24">
              <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
                <div>
                  <SectionHeading
                    kicker="03 · Typography"
                    title="A custom cursive with a story"
                    id="typography"
                  >
                    <p>
                      The Dove wordmark is a custom cursive designed by Ian Brignell, a Canadian lettering
                      artist whose portfolio reads like a supermarket shelf: Smirnoff, Budweiser, Coors
                      Light, Burger King, Hershey&apos;s. Brignell specialises in lettering that feels both
                      handcrafted and commercially robust — script logos that look personal but reproduce
                      cleanly at any scale.
                    </p>
                    <p className="mt-4">
                      The wordmark is a study in controlled softness. The capital &ldquo;D&rdquo; opens with a
                      generous curve that echoes the shape of the dove&apos;s wing, a visual rhyme between
                      text and symbol. The lowercase letters flow in a connected italic script, each letter
                      linking to the next in a continuous line that suggests fluidity and moisture. Nothing
                      is angular; even the &ldquo;v&rdquo; is smoothed into a gentle valley.
                    </p>
                    <p className="mt-4">
                      The choice was contrarian for its era. In the 1950s most soap brands used bold
                      sans-serif wordmarks that projected industrial efficiency — the visual language of
                      laboratories and factories. Dove&apos;s script rejected that paradigm: this is a
                      personal product, not a laboratory output. It has been refined rather than replaced
                      ever since.
                    </p>
                  </SectionHeading>
                </div>
                <div className="rounded-3xl border border-gray-200 bg-gray-50/70 p-8 md:p-10">
                  <div
                    className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl"
                    style={{ backgroundColor: DOVE_BLUE }}
                    aria-hidden="true"
                  >
                    <Type className="h-6 w-6 text-white" />
                  </div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">Wordmark</p>
                  <p className="mt-2 text-5xl font-semibold" style={{ color: DOVE_BLUE }}>
                    <Wordmark />
                  </p>
                  <div className="my-7 h-px bg-gray-200" />
                  <dl className="space-y-3 text-sm">
                    {[
                      ["Lettering", "Custom cursive (Ian Brignell)"],
                      ["Construction", "Connected italic, no sharp terminals"],
                      ["Signature detail", "The \u201cD\u201d curve rhymes with the wing"],
                      ["History", "Refined in 2004 and 2012, never redrawn"],
                    ].map(([k, v]) => (
                      <div key={k} className="flex flex-wrap justify-between gap-2">
                        <dt className="font-semibold text-gray-900">{k}</dt>
                        <dd className="text-gray-600">{v}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>
            </section>

            {/* 04 Historical evolution */}
            <section aria-labelledby="evolution" className="mb-16 md:mb-24">
              <SectionHeading
                kicker="04 · Historical Evolution"
                title="Four decades, one bird"
                id="evolution"
              >
                <p className="max-w-4xl">
                  Dove has redesigned its identity rarely, and never abandoned its core elements. Seen
                  together, the four stages read less like a series of campaigns and more like a brand
                  slowly turning a bird to face the future.
                </p>
              </SectionHeading>
              <EditorialImage
                src={IMG.evolution}
                alt={ALT.evolution}
                width={1536}
                height={1024}
                caption="Original editorial timeline. Stages are stylised approximations of publicly documented eras, not official Dove artwork."
                className="mt-8"
              />
              <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {TIMELINE.map(([period, name, text]) => (
                  <li key={period} className="rounded-2xl border border-gray-200 p-5">
                    <p className="text-xs font-semibold uppercase tracking-wider" style={{ color: DOVE_BLUE }}>
                      {period}
                    </p>
                    <p className="mt-2 text-base font-semibold text-gray-950">{name}</p>
                    <p className="mt-2 text-sm leading-6 text-gray-600">{text}</p>
                  </li>
                ))}
              </ol>
            </section>

            {/* 05 Design highlights */}
            <section aria-labelledby="design-highlights" className="mb-16 md:mb-24">
              <SectionHeading
                kicker="05 · Design Highlights"
                title="Why the bird survived"
                id="design-highlights"
              >
                <p className="max-w-4xl">
                  The most telling decision in Dove&apos;s logo history is one no designer ever made:
                  removing the bird. Across four redesigns spanning nearly seventy years the symbol was
                  repositioned, recoloured and restyled — but never eliminated.
                </p>
              </SectionHeading>
              <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {HIGHLIGHTS.map(({ icon: Icon, title, text }) => (
                  <div key={title} className="rounded-2xl border border-gray-200 bg-white p-5">
                    <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-blue-900/5">
                      <Icon className="h-5 w-5" style={{ color: DOVE_BLUE }} aria-hidden="true" />
                    </div>
                    <h3 className="text-base font-semibold text-gray-950">{title}</h3>
                    <p className="mt-2 text-sm leading-6 text-gray-600">{text}</p>
                  </div>
                ))}
              </div>
              <div className="mt-10 grid items-center gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
                <ul className="space-y-3">
                  {[
                    "A common English word becomes unambiguous the moment a golden bird sits beside it",
                    "The dove silhouette works as a standalone mark on caps, seals and app icons",
                    "A connected cursive reproduces cleanly from a 16-pixel favicon to a billboard",
                    "A blue-and-gold palette reads positively in virtually every market Dove sells in",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm leading-6 text-gray-700">
                      <span
                        className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full"
                        style={{ backgroundColor: "rgba(0,62,126,0.10)" }}
                        aria-hidden="true"
                      >
                        <Check className="h-3.5 w-3.5" style={{ color: DOVE_BLUE }} />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <div className="rounded-3xl bg-[#003E7E] p-8 text-white md:p-10">
                  <History className="mb-6 h-9 w-9 text-blue-200" aria-hidden="true" />
                  <p className="text-xs font-semibold uppercase tracking-wider text-blue-200">
                    Design takeaway
                  </p>
                  <p className="mt-3 text-2xl font-bold">
                    A good symbol keeps its meaning when everything around it changes.
                  </p>
                  <p className="mt-4 text-sm leading-6 text-blue-100">
                    Dove&apos;s promise has not moved since 1957, so the bird has never needed to. The
                    strongest identities are not the ones that change with every trend, but the ones whose
                    core elements are strong enough to absorb new meaning without losing their original
                    charge.
                  </p>
                </div>
              </div>
            </section>

            {/* 06 Brand application */}
            <section aria-labelledby="brand-application" className="mb-16 md:mb-24">
              <div className="grid items-center gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:gap-14">
                <div>
                  <SectionHeading
                    kicker="06 · Brand Application"
                    title="One identity, every touchpoint"
                    id="brand-application"
                  >
                    <p>
                      The mark is inseparable from the packaging. Rather than printing a logo onto a
                      product, Dove made the product part of the logo: the white bar, the blue wordmark and
                      the gold bird appear together so consistently that a shopper recognises the shelf
                      position before reading a label.
                    </p>
                    <p className="mt-4">
                      Because the components are separable, the system scales in both directions. The full
                      lockup carries packaging and advertising; the gold bird alone carries bottle caps,
                      packaging seals and app icons where a script wordmark would collapse. The palette
                      needs nothing beyond two ink values and a white substrate, so it reproduces
                      identically on a 40-gram bar, a billboard and a phone screen.
                    </p>
                  </SectionHeading>
                  <div className="mt-6 grid grid-cols-3 gap-3">
                    {[
                      { icon: Heart, label: "Care" },
                      { icon: MonitorSmartphone, label: "Digital" },
                      { icon: Palette, label: "Off-pack" },
                    ].map(({ icon: Icon, label }) => (
                      <div
                        key={label}
                        className="rounded-2xl border border-gray-200 bg-gray-50/70 p-4 text-center"
                      >
                        <Icon
                          className="mx-auto h-5 w-5"
                          style={{ color: DOVE_BLUE }}
                          aria-hidden="true"
                        />
                        <p className="mt-2 text-xs font-semibold uppercase tracking-wider text-gray-500">
                          {label}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
                <EditorialImage
                  src={IMG.application}
                  alt={ALT.application}
                  width={1672}
                  height={941}
                  caption="Original editorial scene showing how the Dove identity scales from a bar of soap to a bathroom shelf."
                />
              </div>
            </section>

            {/* Brand background + facts */}
            <section aria-labelledby="brand-background" className="border-t border-gray-100 pt-12">
              <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
                <div>
                  <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em]" style={{ color: DOVE_BLUE }}>
                    Brand background
                  </p>
                  <h2
                    id="brand-background"
                    className="mb-4 text-2xl font-bold tracking-tight text-gray-950 md:text-3xl"
                  >
                    From a French patent to a global care icon
                  </h2>
                  <p className="text-base leading-8 text-gray-600">
                    Dove was developed in the 1950s by Lever Brothers — now Unilever — after the company
                    acquired a French patent for a mild, pH-neutral synthetic cleansing bar enriched with
                    moisturising cream. The formula was created by Unilever chemist Vincent Lamberti. The
                    Dove Beauty Bar launched in the United States in 1957, positioned not as soap but as a
                    &ldquo;beauty bar&rdquo; containing one-quarter moisturising cream — a claim that
                    differentiated it from traditional soaps that stripped skin of natural oils.
                  </p>
                  <p className="mt-4 text-base leading-8 text-gray-600">
                    In 1979 Unilever relaunched Dove behind a dermatologist-backed campaign, and by 1986 it
                    was the best-selling soap brand in the United States. International expansion began in
                    1989 with Italy, reaching 55 countries by 1994 and passing $1 billion in annual revenue
                    in 2001. The Campaign for Real Beauty, launched in 2004, grew out of research showing
                    that only 2% of women described themselves as beautiful; with the Dove Self-Esteem
                    Project it has reached more than 100 million young people in 154 countries. Today the
                    brand sells in over 150 countries, with Dove Men+Care (2010) and Baby Dove (2017)
                    extending the identity into new categories under Unilever&apos;s Beauty &amp; Wellbeing
                    division.
                  </p>
                  <div className="mt-6 flex flex-wrap gap-3">
                    <a
                      href="https://www.unilever.com/news/news-search/2023/behind-the-brand-doves-products-purpose-and-commitment-to-care"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:opacity-90"
                      style={{ backgroundColor: DOVE_BLUE }}
                    >
                      Unilever brand history <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    </a>
                    <a
                      href="https://1000logos.net/dove-logo/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl border border-gray-300 bg-white px-4 py-2.5 text-sm font-semibold text-gray-700 transition-colors hover:border-[#003E7E] hover:text-[#003E7E]"
                    >
                      1000Logos — Dove logo history <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </div>
                </div>
                <dl className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {BRAND_FACTS.map((fact) => (
                    <div key={fact.label} className="rounded-2xl border border-gray-200 bg-gray-50 p-5">
                      <dt className="text-xs font-semibold uppercase tracking-wider text-gray-500">
                        {fact.label}
                      </dt>
                      <dd className="mt-2 text-sm font-medium leading-6 text-gray-950">{fact.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </section>

            {/* Authoritative sources */}
            <section aria-labelledby="sources" className="mt-16 md:mt-24">
              <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em]" style={{ color: DOVE_BLUE }}>
                Research
              </p>
              <h2 id="sources" className="mb-6 text-2xl font-bold tracking-tight text-gray-950 md:text-3xl">
                Authoritative sources
              </h2>
              <ul className="grid gap-3 md:grid-cols-2">
                {SOURCES.map(([label, href]) => (
                  <li key={href}>
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-start gap-3 rounded-2xl border border-gray-200 p-4 transition-colors hover:border-[#003E7E]/30 hover:bg-blue-50/40"
                    >
                      <ExternalLink
                        className="mt-0.5 h-4 w-4 shrink-0 text-gray-400 group-hover:text-[#003E7E]"
                        aria-hidden="true"
                      />
                      <span className="text-sm leading-6 text-gray-700 group-hover:text-gray-950">
                        {label}
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </article>

        {/* CTA */}
        <section aria-labelledby="cta" className="bg-[#003E7E]">
          <div className="relative mx-auto max-w-4xl overflow-hidden px-4 py-16 text-center sm:px-6 md:py-20 lg:px-8">
            <div
              aria-hidden="true"
              className="absolute -left-20 -top-24 h-64 w-64 rounded-full bg-[#D5B470]/30 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="absolute -bottom-24 -right-16 h-72 w-72 rounded-full bg-white/10 blur-3xl"
            />
            <div className="relative">
              <Maximize2 className="mx-auto mb-5 h-10 w-10 text-blue-200" aria-hidden="true" />
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-200">
                Build a brand that cares
              </p>
              <h2 id="cta" className="mt-3 text-balance text-3xl font-bold tracking-tight text-white md:text-4xl">
                A symbol can carry a brand&apos;s entire emotional promise.
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-blue-100">
                Dove proves that a well-built mark does not need to chase trends. Explore how health and
                beauty brands balance clinical credibility with emotional warmth — and design an identity
                that can grow without losing its soul.
              </p>
              <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <Link
                  href="/tools/logo-analysis"
                  className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 font-semibold shadow-lg transition-transform hover:-translate-y-0.5"
                  style={{ color: DOVE_BLUE }}
                >
                  Analyze your logo <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/inspiration/health-beauty"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/30 px-6 py-3 font-semibold text-white transition-colors hover:bg-white/10"
                >
                  Explore health &amp; beauty logos
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Related */}
        <section aria-labelledby="related" className="border-t border-gray-100 bg-gray-50">
          <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 md:py-20 lg:px-8">
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em]" style={{ color: DOVE_BLUE }}>
              Keep exploring
            </p>
            <div className="mb-8 flex items-end justify-between gap-6">
              <h2 id="related" className="text-2xl font-bold tracking-tight text-gray-950 md:text-3xl">
                Related logo design inspiration
              </h2>
              <Link
                href="/inspiration/health-beauty"
                className="hidden items-center gap-1 text-sm font-semibold text-gray-900 hover:text-[#003E7E] sm:inline-flex"
              >
                View all health &amp; beauty logos <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {RELATED_LINKS.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="group rounded-2xl border border-gray-200 bg-white p-5 transition-all hover:-translate-y-0.5 hover:border-[#003E7E]/25 hover:shadow-lg"
                >
                  <div
                    className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl"
                    style={{ backgroundColor: "rgba(0,62,126,0.07)" }}
                    aria-hidden="true"
                  >
                    <Palette className="h-5 w-5" style={{ color: DOVE_BLUE }} />
                  </div>
                  <h3 className="font-semibold text-gray-950 transition-colors group-hover:text-[#003E7E]">
                    {item.name}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-gray-500">{item.note}</p>
                  <span
                    className="mt-4 inline-flex items-center gap-1 text-xs font-semibold"
                    style={{ color: DOVE_BLUE }}
                  >
                    Read analysis <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
    </div>
  );
}

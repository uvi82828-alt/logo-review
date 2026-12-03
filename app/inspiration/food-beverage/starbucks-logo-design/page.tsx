import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  ExternalLink,
  Maximize2,
  MonitorSmartphone,
  Palette,
  ScanSearch,
  Sparkles,
  Star,
  Users,
} from "lucide-react";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";

const INDUSTRY = "Food & Beverage / Coffee";
const STYLES = ["Vintage", "Modern"];
const COLORS = ["Green", "White"];
const PAGE_URL = "https://logoreview.org/inspiration/food-beverage/starbucks-logo-design";

const IMG = {
  hero: "/images/inspiration/food-beverage/starbucks/starbucks-logo-hero@2x.png",
  heroPng: "/images/inspiration/food-beverage/starbucks/starbucks-logo-hero@2x.png",
  evolution: "/images/inspiration/food-beverage/starbucks/starbucks-logo-evolution@2x.png",
  evolutionPng: "/images/inspiration/food-beverage/starbucks/starbucks-logo-evolution@2x.png",
  siren: "/images/inspiration/food-beverage/starbucks/starbucks-siren-detail@2x.png",
  sirenPng: "/images/inspiration/food-beverage/starbucks/starbucks-siren-detail@2x.png",
  applications: "/images/inspiration/food-beverage/starbucks/starbucks-logo-applications@2x.png",
  applicationsPng: "/images/inspiration/food-beverage/starbucks/starbucks-logo-applications@2x.png",
};

const ALT = {
  hero: "Starbucks siren logo in iconic green centered on a clean editorial hero background",
  evolution: "Timeline showing Starbucks logo evolution from 1971 woodcut to 2011 minimalist icon across four key milestones",
  siren: "Detailed view of the Starbucks siren mythological figure highlighting design elements and symmetrical composition",
  applications: "Starbucks logo applications across coffee cups, storefront signage, packaging, and merchandise contexts",
};

const SWATCHES = [
  { color: "#00704A", name: "Starbucks Green", note: "Natural freshness and growth" },
  { color: "#FFFFFF", name: "White", note: "Clarity and contrast" },
  { color: "#000000", name: "Black", note: "Text and accents" },
];

const BRAND_FACTS = [
  { label: "Founded", value: "1971" },
  { label: "Founders", value: "Jerry Baldwin, Zev Siegl, Gordon Bowker" },
  { label: "Headquarters", value: "Seattle, Washington, USA" },
  { label: "Business", value: "35,000+ stores globally serving coffee, tea, and food" },
];

const HIGHLIGHTS = [
  {
    icon: ScanSearch,
    title: "Radial symmetry at every scale",
    text: "The siren's figure occupies a perfect circle, creating balanced visual weight that works from a 40-foot storefront sign to a 16-pixel favicon.",
  },
  {
    icon: MonitorSmartphone,
    title: "Recognition without words",
    text: "Since 2011, the logo contains no text—a bold statement of brand recognition. The siren stands alone as a globally recognized symbol.",
  },
  {
    icon: Users,
    title: "Anthropomorphic connection",
    text: "Humans are hardwired to recognize faces. Centering the brand around a mythological face creates emotional connection that geometric logos cannot achieve.",
  },
  {
    icon: Sparkles,
    title: "Heritage preservation",
    text: "Despite modernization, the wavy, woodcut-inspired quality of the siren's hair retains the character of the original 1971 illustration.",
  },
];

const RELATED_LINKS = [
  { name: "Dunkin'", href: "/inspiration/food-beverage/dunkin-logo-design", note: "Bright orange and pink create a different coffee brand personality" },
  { name: "McDonald's", href: "/inspiration/food-beverage/mcdonalds-logo-design", note: "Golden arches achieved wordless global recognition" },
  { name: "Food & Beverage", href: "/inspiration/food-beverage", note: "Browse more iconic restaurant and café logos" },
];

export const metadata: Metadata = {
  title: "Starbucks Logo Design Analysis - Siren Symbol | Logo Review",
  description:
    "Starbucks logo design: The iconic siren, green color psychology, and 50-year brand evolution. Discover the mythology behind the coffee giant's visual identity transformation.",
  keywords: ["starbucks logo", "siren logo", "green logo", "coffee logo", "starbucks logo design"],
  alternates: { canonical: PAGE_URL },
  openGraph: {
    type: "article",
    locale: "en_US",
    url: PAGE_URL,
    siteName: "Logo Review",
    title: "Starbucks Logo Design Analysis - Siren Symbol | Logo Review",
    description:
      "Starbucks logo design: The iconic siren, green color psychology, and 50-year brand evolution. Discover the mythology behind the coffee giant's visual identity transformation.",
    images: [{ url: IMG.heroPng, width: 1200, height: 630, alt: ALT.hero }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Starbucks Logo Design Analysis - Siren Symbol | Logo Review",
    description: "The iconic siren, green color psychology, and 50-year brand evolution behind the coffee giant's visual identity.",
    images: [IMG.heroPng],
  },
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Starbucks Logo Design Analysis - Siren Symbol | Logo Review",
  description:
    "Starbucks logo design: The iconic siren, green color psychology, and 50-year brand evolution.",
  image: [`https://logoreview.org${IMG.heroPng}`],
  author: { "@type": "Organization", name: "Logo Review", url: "https://logoreview.org" },
  publisher: { "@type": "Organization", name: "Logo Review", url: "https://logoreview.org" },
  about: "Starbucks logo design",
  keywords: "starbucks logo, siren logo, green logo, coffee logo, starbucks logo design",
  mainEntityOfPage: PAGE_URL,
};

function SectionHeading({ kicker, title, id, children }: { kicker: string; title: string; id: string; children?: ReactNode }) {
  return (
    <div className="mb-6">
      <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#00704A]">{kicker}</p>
      <h2 id={id} className="mb-4 text-2xl font-bold tracking-tight text-gray-950 md:text-3xl">
        {title}
      </h2>
      {children ? <div className="text-base leading-7 text-gray-600">{children}</div> : null}
    </div>
  );
}

function EditorialImage({
  svg,
  png,
  alt,
  width,
  height,
  priority = false,
  caption,
  className = "",
}: {
  svg: string;
  png: string;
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
        <source srcSet={png} type="image/png" />
        <img
          src={png}
          alt={alt}
          width={width}
          height={height}
          loading={priority ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : "auto"}
          decoding={priority ? "sync" : "async"}
          className="h-auto w-full rounded-2xl border border-green-100 bg-white shadow-[0_20px_60px_-30px_rgba(0,112,74,0.45)]"
        />
      </picture>
      <figcaption className="mt-3 text-xs leading-5 text-gray-500">{caption}</figcaption>
    </figure>
  );
}

export default function StarbucksLogoPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Header />

      <main className="flex-1">
        <div className="border-b border-gray-100 bg-white">
          <div className="mx-auto max-w-7xl px-4 py-3 sm:px-6 lg:px-8">
            <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-sm">
              <Link href="/" className="text-gray-500 transition-colors hover:text-gray-900">Home</Link>
              <span aria-hidden="true" className="text-gray-300">/</span>
              <Link href="/inspiration" className="text-gray-500 transition-colors hover:text-gray-900">Inspiration</Link>
              <span aria-hidden="true" className="text-gray-300">/</span>
              <Link href="/inspiration/food-beverage" className="text-gray-500 transition-colors hover:text-gray-900">Food & Beverage</Link>
              <span aria-hidden="true" className="text-gray-300">/</span>
              <span aria-current="page" className="font-medium text-gray-900">Starbucks</span>
            </nav>
          </div>
        </div>

        <section className="relative overflow-hidden bg-gradient-to-br from-[#003d29] via-[#00704A] to-[#00a86b]">
          <div aria-hidden="true" className="absolute -right-24 -top-28 h-96 w-96 rounded-full bg-white/15 blur-3xl" />
          <div aria-hidden="true" className="absolute -bottom-36 -left-24 h-[30rem] w-[30rem] rounded-full bg-[#4db886]/20 blur-3xl" />
          <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 md:py-20 lg:px-8 lg:py-24">
            <div className="grid items-center gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:gap-14">
              <div className="text-center lg:text-left">
                <p className="mb-4 text-xs font-semibold uppercase tracking-[0.22em] text-green-100">Brand identity breakdown</p>
                <h1 className="text-balance text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
                  Starbucks Logo Analysis: The Siren's 50-Year Journey
                </h1>
                <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-green-50/95 lg:mx-0">
                  The iconic siren, green color psychology, and 50-year brand evolution. Discover the mythology behind the coffee giant's visual identity transformation.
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
                svg={IMG.hero}
                png={IMG.heroPng}
                alt={ALT.hero}
                width={1600}
                height={800}
                priority
                caption="Original editorial illustration for Logo Review; no official Starbucks source files or third-party screenshots are reproduced."
              />
            </div>
          </div>
        </section>

        <section aria-label="Starbucks brand summary" className="border-b border-gray-100 bg-white">
          <div className="mx-auto max-w-7xl px-4 py-9 sm:px-6 lg:px-8">
            <dl className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div className="rounded-2xl border border-gray-200 bg-gray-50/70 p-5">
                <dt className="text-xs font-semibold uppercase tracking-wider text-gray-500">Industry</dt>
                <dd className="mt-2 text-lg font-semibold text-gray-950">{INDUSTRY}</dd>
                <p className="mt-1 text-sm text-gray-500">Coffeehouses, tea, food, and merchandise worldwide</p>
              </div>
              <div className="rounded-2xl border border-gray-200 bg-gray-50/70 p-5">
                <dt className="text-xs font-semibold uppercase tracking-wider text-gray-500">Style</dt>
                <dd className="mt-2 flex flex-wrap gap-2">
                  {STYLES.map((style) => <span key={style} className="rounded-full bg-[#00704A]/10 px-3 py-1 text-sm font-medium text-[#00704A]">{style}</span>)}
                </dd>
                <p className="mt-2 text-sm text-gray-500">Vintage maritime heritage meets modern minimalist execution</p>
              </div>
              <div className="rounded-2xl border border-gray-200 bg-gray-50/70 p-5">
                <dt className="text-xs font-semibold uppercase tracking-wider text-gray-500">Color</dt>
                <dd className="mt-2 flex items-center gap-2">
                  <span className="h-5 w-5 rounded-full bg-[#00704A] ring-2 ring-white" aria-hidden="true" />
                  <span className="h-5 w-5 rounded-full border border-gray-200 bg-white ring-2 ring-white" aria-hidden="true" />
                  <span className="ml-1 text-sm font-medium text-gray-900">Green · White</span>
                </dd>
                <p className="mt-2 text-sm text-gray-500">A natural palette built around freshness, growth, and environmental consciousness</p>
              </div>
            </dl>
          </div>
        </section>

        <article className="bg-white">
          <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 md:py-20 lg:px-8">
            <section aria-labelledby="design-philosophy" className="mb-16 md:mb-24">
              <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
                <div>
                  <SectionHeading kicker="01 · Design Philosophy" title="The Mythological Siren" id="design-philosophy">
                    <p>
                      At the heart of Starbucks' visual identity sits a twin-tailed siren—a mythological figure whose origins trace back to ancient Greek folklore and medieval European woodcuts. When founders Jerry Baldwin, Zev Siegl, and Gordon Bowker established Starbucks in Seattle's Pike Place Market in 1971, they sought a maritime emblem that would reflect their seafaring name, inspired by Herman Melville's <em>Moby Dick</em>.
                    </p>
                    <p className="mt-4">
                      Designer Terry Heckler discovered the perfect symbol in a 16th-century Norse woodcut: a twin-tailed mermaid, or <em>Melusine</em>, whose alluring presence captured the seductive power of coffee itself. As Heckler described it, she became "the perfect metaphor for the siren song of coffee that lures us cupside."
                    </p>
                    <p className="mt-4">
                      The siren's twin tails also carry practical design benefits—they enable symmetrical composition within a circular frame, creating visual balance that works across scales, from massive storefront signage to tiny app icons.
                    </p>
                  </SectionHeading>
                </div>
                <EditorialImage
                  svg={IMG.siren}
                  png={IMG.sirenPng}
                  alt={ALT.siren}
                  width={1200}
                  height={1200}
                  caption="Original editorial illustration showing the siren's symmetrical design details for Logo Review analysis."
                />
              </div>
            </section>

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
                  <SectionHeading kicker="02 · Color Strategy" title="The Psychology of Starbucks Green" id="color-strategy">
                    <p>
                      The decision to adopt Starbucks Green (#00704A, Pantone 3425 C) in 1987 marked a pivotal transformation from commodity retailer to lifestyle brand. Originally, Starbucks used brown tones befitting a coffee bean retailer—earthy, traditional, and product-focused.
                    </p>
                    <p className="mt-4">
                      When Howard Schultz acquired the company and merged it with his Il Giornale café concept, green replaced brown as the primary brand color. This shift was strategic. Brown carried associations with commodities and wholesale trade. Green, by contrast, communicates natural freshness, growth, and environmental consciousness.
                    </p>
                    <p className="mt-4">
                      Psychologically, mid-dark greens like #00704A project groundedness, trustworthiness, and premium positioning. The restrained palette—primarily green, white, and black—ensures the brand remains distinctive across thousands of global locations.
                    </p>
                  </SectionHeading>
                </div>
              </div>
            </section>

            <section aria-labelledby="typography" className="mb-16 md:mb-24">
              <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
                <div>
                  <SectionHeading kicker="03 · Typography" title="Custom Typefaces for a Wordless Mark" id="typography">
                    <p>
                      Since 2011, the Starbucks logo itself contains no text—a bold statement of brand recognition. However, the company maintains a sophisticated typographic system for all other brand applications.
                    </p>
                    <p className="mt-4">
                      Starbucks employs three custom typefaces: <strong>SoDo Sans</strong>, a versatile sans-serif used frequently for body copy; <strong>Lander</strong>, a serif typeface reserved for expressive moments; and <strong>Pike</strong>, a condensed font for functional headlines and wayfinding.
                    </p>
                    <p className="mt-4">
                      Historically, the wordmark that encircled the siren (removed in 2011) used Freight Sans Black, a rounded humanist sans-serif that complemented the organic curves of the siren figure. The removal of all text demonstrates the ultimate confidence of a brand that has achieved universal recognition.
                    </p>
                  </SectionHeading>
                </div>
                <div className="rounded-3xl border border-gray-200 bg-gray-50/70 p-8 md:p-10">
                  <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-[#00704A]" aria-hidden="true"><Palette className="h-6 w-6 text-white" /></div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">Logo Evolution</p>
                  <p className="mt-2 text-5xl font-bold text-[#00704A] sm:text-6xl">1971 → 2011</p>
                  <div className="my-7 h-px bg-gray-200" />
                  <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">Custom Typefaces</p>
                  <p className="mt-2 text-lg font-semibold text-gray-900">SoDo Sans · Lander · Pike</p>
                  <p className="mt-2 text-sm leading-6 text-gray-500">A tripartite system that communicates across contexts from casual menu boards to premium packaging.</p>
                </div>
              </div>
            </section>

            <section aria-labelledby="evolution" className="mb-16 md:mb-24">
              <SectionHeading kicker="04 · Historical Evolution" title="From Woodcut to Minimalist Icon" id="evolution">
                <p className="max-w-4xl">The Starbucks logo has undergone four major transformations over five decades, each iteration maintaining core elements while stripping away unnecessary complexity.</p>
              </SectionHeading>
              <EditorialImage
                svg={IMG.evolution}
                png={IMG.evolutionPng}
                alt={ALT.evolution}
                width={2400}
                height={600}
                caption="Editorial reconstruction of key identity phases based on public brand-history references; not an official Starbucks brand asset."
                className="mt-8 max-w-[1800px] mx-auto"
              />
              <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {[
                  ["1971", "Original brown woodcut-style siren with bare breasts, surrounded by \"Starbucks Coffee, Tea and Spices\" text."],
                  ["1987", "Logo turned green following Il Giornale merger. Modernized siren with cleaner lines and simplified text."],
                  ["1992", "Cropped to focus on siren's face and upper torso. Emphasized welcoming expression as brand expanded nationally."],
                  ["2011", "Radical simplification: outer ring and text removed entirely. Siren stands alone in monochromatic green."],
                ].map(([period, text]) => (
                  <li key={period} className="rounded-2xl border border-gray-200 p-5">
                    <p className="text-sm font-bold text-[#00704A]">{period}</p>
                    <p className="mt-2 text-sm leading-6 text-gray-600">{text}</p>
                  </li>
                ))}
              </ol>
            </section>

            <section aria-labelledby="design-highlights" className="mb-16 md:mb-24">
              <SectionHeading kicker="05 · Design Highlights" title="Recognition Without Words" id="design-highlights">
                <p className="max-w-4xl">The current Starbucks logo represents the pinnacle of minimalist brand design. It achieves what few global brands have accomplished: instant recognition without a single letter of text.</p>
              </SectionHeading>
              <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2">
                {HIGHLIGHTS.map((highlight) => (
                  <div key={highlight.title} className="rounded-2xl border border-gray-200 p-6 transition-all hover:border-[#00704A]/35 hover:shadow-lg">
                    <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-[#00704A] to-[#00a86b]" aria-hidden="true"><highlight.icon className="h-5 w-5 text-white" /></div>
                    <h3 className="text-lg font-semibold text-gray-950">{highlight.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-gray-600">{highlight.text}</p>
                  </div>
                ))}
              </div>
            </section>

            <section aria-labelledby="cultural-significance" className="mb-16 md:mb-24">
              <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
                <div>
                  <SectionHeading kicker="06 · Cultural Significance" title="Maritime Trade Meets Coffee Culture" id="cultural-significance">
                    <p>
                      The siren symbol embodies multiple layers of cultural meaning that have accumulated over Starbucks' 50-year history.
                    </p>
                    <p className="mt-4">
                      <strong>Maritime Heritage</strong> — Seattle's identity as a major Pacific port city informs the logo's seafaring theme. The siren represents the romance of ocean trade, connecting customers to the global journey coffee beans take from origin to cup.
                    </p>
                    <p className="mt-4">
                      <strong>Coffeehouse Tradition</strong> — European coffeehouses have long served as intellectual gathering spaces. The siren, with her mythological allure, positions Starbucks as a destination for sensory experience and social connection.
                    </p>
                    <p className="mt-4">
                      <strong>Global Recognition</strong> — The logo's universality—free from text and language barriers—facilitates global expansion. The siren is as recognizable in Tokyo, Dubai, or London as she is in Seattle.
                    </p>
                  </SectionHeading>
                </div>
                <div className="rounded-3xl border border-green-100 bg-gradient-to-br from-green-50 via-white to-emerald-50 p-8 md:p-12">
                  <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-[#00704A]" aria-hidden="true"><Star className="h-6 w-6 text-white" /></div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">Brand Promise</p>
                  <p className="mt-3 text-lg font-semibold leading-7 text-gray-900">"The Third Place"</p>
                  <p className="mt-3 text-sm leading-6 text-gray-600">A welcoming space between home and work where communities gather and connections form over coffee.</p>
                  <div className="my-6 h-px bg-gray-200" />
                  <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">Cultural Impact</p>
                  <p className="mt-2 text-4xl font-bold text-[#00704A]">35,000+</p>
                  <p className="mt-1 text-sm text-gray-500">Stores worldwide serving millions daily</p>
                </div>
              </div>
            </section>

            <section aria-labelledby="applications" className="mb-16 md:mb-24">
              <SectionHeading kicker="07 · Application System" title="One identity across every customer touchpoint" id="applications">
                <p className="max-w-4xl">The Starbucks logo performs across product packaging, retail environments, digital platforms, and merchandise—maintaining recognition whether printed on a coffee cup, displayed on a storefront, or rendered as a mobile app icon.</p>
              </SectionHeading>
              <EditorialImage
                svg={IMG.applications}
                png={IMG.applicationsPng}
                alt={ALT.applications}
                width={2000}
                height={1000}
                caption="Original editorial mockups created for Logo Review analysis; no Starbucks screenshots are reproduced."
                className="mt-8"
              />
            </section>
          </div>
        </article>

        <section aria-labelledby="brand-background" className="border-y border-gray-100 bg-gray-50">
          <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 sm:px-6 md:py-20 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14 lg:px-8">
            <div>
              <SectionHeading kicker="Brand Background" title="From Pike Place Market to Global Coffee Culture" id="brand-background">
                <p>
                  Starbucks was founded in 1971 in Seattle's Pike Place Market by Jerry Baldwin, Zev Siegl, and Gordon Bowker, inspired by Dutch coffee entrepreneur Alfred Peet. Initially a premium coffee bean retailer, the company transformed under Howard Schultz's leadership after 1987, evolving into the world's largest coffeehouse chain.
                </p>
                <p className="mt-4">
                  Today, Starbucks operates over 35,000 stores globally, serving millions of customers daily with coffee, tea, and food offerings. The company pioneered the "third place" concept—a welcoming space between home and work—and has become synonymous with contemporary coffee culture worldwide.
                </p>
              </SectionHeading>
              <div className="mt-6 flex flex-wrap gap-3">
                <a href="https://about.starbucks.com/history/the-evolution-of-our-logo/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-xl bg-[#00704A] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#005a3a]">
                  Logo History <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
                <a href="https://creative.starbucks.com/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-xl border border-gray-300 bg-white px-4 py-2.5 text-sm font-semibold text-gray-700 transition-colors hover:border-[#00704A] hover:text-[#00704A]">
                  Creative Expression <ExternalLink className="h-4 w-4" aria-hidden="true" />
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

        <section aria-labelledby="cta" className="bg-white">
          <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 md:py-20 lg:px-8">
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#003d29] via-[#00704A] to-[#00a86b] px-6 py-14 text-center md:px-16 md:py-16">
              <div aria-hidden="true" className="absolute -left-20 -top-20 h-64 w-64 rounded-full bg-white/10 blur-3xl" />
              <div aria-hidden="true" className="absolute -bottom-20 -right-10 h-72 w-72 rounded-full bg-emerald-200/20 blur-3xl" />
              <div className="relative">
                <Maximize2 className="mx-auto mb-5 h-10 w-10 text-green-100" aria-hidden="true" />
                <h2 id="cta" className="text-balance text-2xl font-bold text-white md:text-3xl">Build recognition with a symbol that transcends language</h2>
                <p className="mx-auto mt-4 max-w-2xl text-sm leading-6 text-green-50/90 md:text-base">Want a logo that achieves wordless global recognition? Run your identity through a professional review, or continue exploring how leading food & beverage brands turn focused design decisions into iconic symbols.</p>
                <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                  <Link href="/tools/logo-analysis" className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 font-semibold text-[#00704A] shadow-lg transition-all hover:-translate-y-0.5 hover:shadow-xl">Analyze Your Logo <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
                  <Link href="/inspiration/food-beverage" className="inline-flex items-center gap-2 rounded-xl border border-white/40 px-6 py-3 font-semibold text-white transition-colors hover:bg-white/10">Explore Food & Beverage Logos</Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section aria-labelledby="related" className="border-t border-gray-100 bg-gray-50">
          <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 md:py-20 lg:px-8">
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#00704A]">Keep Exploring</p>
            <div className="mb-8 flex items-end justify-between gap-6">
              <h2 id="related" className="text-2xl font-bold tracking-tight text-gray-950 md:text-3xl">Related Logo Design Analyses</h2>
              <Link href="/inspiration/food-beverage" className="hidden items-center gap-1 text-sm font-semibold text-[#00704A] hover:text-[#005a3a] sm:inline-flex">View all food & beverage logos <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {RELATED_LINKS.map((item) => (
                <Link key={item.name} href={item.href} className="group rounded-2xl border border-gray-200 bg-white p-5 transition-all hover:-translate-y-0.5 hover:border-[#00704A]/35 hover:shadow-lg">
                  <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-green-50" aria-hidden="true"><Palette className="h-5 w-5 text-[#00704A]" /></div>
                  <h3 className="font-semibold text-gray-950 transition-colors group-hover:text-[#00704A]">{item.name} Logo</h3>
                  <p className="mt-2 text-sm leading-6 text-gray-500">{item.note}</p>
                  <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#00704A]">Read analysis <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" /></span>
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

import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ExternalLink,
  Maximize2,
  MonitorSmartphone,
  Palette,
  ScanSearch,
  Sparkles,
  Users,
  Zap,
  Navigation,
  TrendingUp,
} from "lucide-react";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";

const INDUSTRY = "Food & Beverage / Quick-Service Sandwiches";
const STYLES = ["Modern", "Dynamic"];
const COLORS = ["Green", "Yellow"];
const PAGE_URL = "https://logoreview.org/inspiration/food-beverage/subway-logo-design";

const IMG = {
  hero: "/images/inspiration/food-beverage/subway/subway-logo-hero.png",
  heroPng: "/images/inspiration/food-beverage/subway/subway-logo-hero@2x.png",
  evolution: "/images/inspiration/food-beverage/subway/subway-logo-evolution.png",
  evolutionPng: "/images/inspiration/food-beverage/subway/subway-logo-evolution@2x.png",
  applications: "/images/inspiration/food-beverage/subway/subway-logo-applications.png",
  applicationsPng: "/images/inspiration/food-beverage/subway/subway-logo-applications@2x.png",
  colors: "/images/inspiration/food-beverage/subway/subway-logo-colors.png",
  colorsPng: "/images/inspiration/food-beverage/subway/subway-logo-colors@2x.png",
};

const ALT = {
  hero: "Subway logo featuring bold italicized wordmark with directional arrows in green and yellow",
  evolution: "Subway logo evolution from 1965 Pete's Super Submarines to modern Fresh Forward design",
  applications: "Subway logo applications on storefront signage, packaging, and digital platforms",
  colors: "Subway brand color palette with green and yellow specifications",
};

const SWATCHES = [
  { color: "#008938", name: "Subway Green", note: "Freshness, health, vegetables" },
  { color: "#FFC72C", name: "Subway Yellow", note: "Energy, warmth, visibility" },
  { color: "#FFFFFF", name: "White", note: "Contrast and clarity" },
];

const BRAND_FACTS = [
  { label: "Founded", value: "1965" },
  { label: "Founders", value: "Fred DeLuca & Peter Buck" },
  { label: "Headquarters", value: "Milford, Connecticut, USA" },
  { label: "Global Presence", value: "42,000+ locations across 100+ countries" },
];

const HIGHLIGHTS = [
  {
    icon: Navigation,
    title: "Directional Arrow System",
    text: "The arrows on 'S' and 'Y' create dual-directional movement, symbolizing the subway transit metaphor—speed, convenience, and the journey toward healthier choices. They transform ordinary letters into dynamic brand assets.",
  },
  {
    icon: MonitorSmartphone,
    title: "Instant Global Recognition",
    text: "With 42,000+ locations worldwide, the Subway logo is one of the most frequently encountered brand marks globally. Its bold simplicity ensures recognition from shopping mall food courts to standalone restaurants across continents.",
  },
  {
    icon: Zap,
    title: "Color Differentiation Strategy",
    text: "Green and yellow carve unique positioning in a red-dominated fast-food landscape. While competitors emphasize indulgence with red, Subway signals freshness, health-conscious choices, and natural ingredients—a strategic color decision.",
  },
  {
    icon: TrendingUp,
    title: "Health-Conscious Positioning",
    text: "The green palette supports decades of 'Eat Fresh' positioning. As consumer health awareness grew from the 1980s onward, the logo's color psychology aligned perfectly with market trends toward customization and perceived freshness.",
  },
  {
    icon: Sparkles,
    title: "Typography as Identity",
    text: "The custom italicized sans-serif creates dynamic forward motion, reinforcing speed and efficiency. Bold stroke weight ensures legibility at any scale, from building signage to mobile app icons, projecting confidence across diverse franchise locations.",
  },
  {
    icon: Users,
    title: "Customization Narrative",
    text: "The dual arrows imply bidirectional movement and choice—perfectly reflecting Subway's made-to-order model. Customers don't just buy a sandwich; they participate in its creation, choosing every ingredient. The logo visualizes this flexibility.",
  },
];

const EVOLUTION_MILESTONES = [
  ["1965-1968", "Pete's Super Submarines — The original name and logo were simple text-based designs in red and white/blue. Founded by 17-year-old Fred DeLuca with a $1,000 loan from Peter Buck, the brand started as a single sandwich shop in Bridgeport, Connecticut, with no visual identity strategy beyond basic utility."],
  ["1968-1972", "The Subway Name Emerges — The name shortened to 'Subway' for easier recognition as franchising began. The logo transitioned to block lettering in various colors, marking the shift from single-store operation to franchise model. This change established the transit metaphor that would define the brand."],
  ["1972-2002", "The Arrow Era Begins — The most iconic version introduced: italicized yellow letters with green outline and directional arrows on 'S' and 'Y'. This design became embedded in popular culture as Subway expanded globally, establishing the green/yellow palette that signals freshness to this day."],
  ["2002-2016", "Refinement for Digital — Updated with cleaner proportions, improved kerning, and adjusted color values for digital platforms. This version coincided with Subway becoming the world's largest restaurant chain by location count, requiring a modernized identity for global consistency."],
  ["2016-Present", "Fresh Forward Redesign — Turner Duckworth created the current logo: bolder, cleaner, with sharper arrows and refined geometry. Part of a comprehensive brand refresh including store interiors, this design maintains recognition while projecting contemporary confidence across 42,000+ locations worldwide."],
];

const RELATED_LINKS = [
  { name: "Chipotle Logo", href: "/inspiration/food-beverage/chipotle-logo-design", note: "Fast-casual competitor with earthy aesthetic" },
  { name: "McDonald's Logo", href: "/inspiration/food-beverage/mcdonalds-logo-design", note: "Contrast in fast-food color strategy" },
  { name: "Dynamic Style", href: "/inspiration/style/dynamic", note: "Deep dive into movement and energy in logo design" },
];

export const metadata: Metadata = {
  title: 'Subway Logo Analysis - Directional Arrows & Colors',
  description: "Subway logo analysis: the iconic directional arrows, green and yellow color psychology, and transit-inspired branding behind the world's largest sandwich chain.",
  keywords: ['subway logo', 'arrow logo', 'green yellow logo', 'fast food logo', 'subway logo design', 'directional arrows'],
  alternates: { canonical: PAGE_URL },
  openGraph: {
    type: "article",
    locale: "en_US",
    url: PAGE_URL,
    siteName: "Logo Review",
    title: "Subway Logo Design Analysis - Directional Arrows & Fresh Color Psychology | Logo Review",
    description:
      "Subway logo design: The iconic directional arrows, green and yellow color psychology, and transit-inspired branding.",
    images: [{ url: IMG.heroPng, width: 1200, height: 630, alt: ALT.hero }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Subway Logo Design Analysis - Directional Arrows & Fresh Color Psychology | Logo Review",
    description: "The iconic directional arrows, green and yellow palette, and journey toward healthier branding.",
    images: [IMG.heroPng],
  },
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Subway Logo Design Analysis - Directional Arrows & Fresh Color Psychology | Logo Review",
  description:
    "Subway logo design: The iconic directional arrows, green and yellow color psychology, and transit-inspired branding.",
  image: [`https://logoreview.org${IMG.heroPng}`],
  author: { "@type": "Organization", name: "Logo Review", url: "https://logoreview.org" },
  publisher: { "@type": "Organization", name: "Logo Review", url: "https://logoreview.org" },
  about: "Subway logo design",
  keywords: "subway logo, arrow logo, green yellow logo, fast food logo, subway logo design, directional arrows",
  mainEntityOfPage: PAGE_URL,
};

function SectionHeading({ kicker, title, id, children }: { kicker: string; title: string; id: string; children?: ReactNode }) {
  return (
    <div className="mb-6">
      <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#008938]">{kicker}</p>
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
          className="h-auto w-full rounded-2xl border border-green-100 bg-white shadow-[0_20px_60px_-30px_rgba(0,137,56,0.35)]"
        />
      </picture>
      <figcaption className="mt-3 text-xs leading-5 text-gray-500">{caption}</figcaption>
    </figure>
  );
}

export default function SubwayLogoPage() {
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
              <span aria-current="page" className="font-medium text-gray-900">Subway</span>
            </nav>
          </div>
        </div>

        <section className="relative overflow-hidden bg-gradient-to-br from-[#008938] via-[#00A651] to-[#00C853]">
          <div aria-hidden="true" className="absolute -right-24 -top-28 h-96 w-96 rounded-full bg-[#FFC72C]/20 blur-3xl" />
          <div aria-hidden="true" className="absolute -bottom-36 -left-24 h-[30rem] w-[30rem] rounded-full bg-[#FFC72C]/15 blur-3xl" />
          <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 md:py-20 lg:px-8 lg:py-24">
            <div className="grid items-center gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:gap-14">
              <div className="text-center lg:text-left">
                <p className="mb-4 text-xs font-semibold uppercase tracking-[0.22em] text-green-100">Brand identity breakdown</p>
                <h1 className="text-balance text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
                  Subway Logo Analysis: Arrows in Motion
                </h1>
                <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-green-50/95 lg:mx-0">
                  The iconic directional arrows, green and yellow color psychology, and transit-inspired branding. Discover the story behind the world's largest sandwich chain.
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
                width={800}
                height={400}
                priority
                caption="Original editorial illustration for Logo Review; no official Subway source files or third-party screenshots are reproduced."
              />
            </div>
          </div>
        </section>

        <section aria-label="Subway brand summary" className="border-b border-gray-100 bg-white">
          <div className="mx-auto max-w-7xl px-4 py-9 sm:px-6 lg:px-8">
            <dl className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div className="rounded-2xl border border-gray-200 bg-gray-50/70 p-5">
                <dt className="text-xs font-semibold uppercase tracking-wider text-gray-500">Industry</dt>
                <dd className="mt-2 text-lg font-semibold text-gray-950">{INDUSTRY}</dd>
                <p className="mt-1 text-sm text-gray-500">Quick-service sandwiches with fresh ingredients</p>
              </div>
              <div className="rounded-2xl border border-gray-200 bg-gray-50/70 p-5">
                <dt className="text-xs font-semibold uppercase tracking-wider text-gray-500">Style</dt>
                <dd className="mt-2 flex flex-wrap gap-2">
                  {STYLES.map((style) => <span key={style} className="rounded-full bg-[#008938]/20 px-3 py-1 text-sm font-medium text-[#008938]">{style}</span>)}
                </dd>
                <p className="mt-2 text-sm text-gray-500">Dynamic design projecting speed and freshness</p>
              </div>
              <div className="rounded-2xl border border-gray-200 bg-gray-50/70 p-5">
                <dt className="text-xs font-semibold uppercase tracking-wider text-gray-500">Color</dt>
                <dd className="mt-2 flex items-center gap-2">
                  <span className="h-5 w-5 rounded-full bg-[#008938] ring-2 ring-white" aria-hidden="true" />
                  <span className="h-5 w-5 rounded-full bg-[#FFC72C] ring-2 ring-white" aria-hidden="true" />
                  <span className="ml-1 text-sm font-medium text-gray-900">Green · Yellow</span>
                </dd>
                <p className="mt-2 text-sm text-gray-500">Fresh, health-conscious palette for differentiation</p>
              </div>
            </dl>
          </div>
        </section>

        <article className="bg-white">
          <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 md:py-20 lg:px-8">
            <section aria-labelledby="design-philosophy" className="mb-16 md:mb-24">
              <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
                <div>
                  <SectionHeading kicker="01 · Design Philosophy" title="Directional Arrows as Brand Metaphor" id="design-philosophy">
                    <p>
                      The Subway logo's most distinctive element—directional arrows extending from the "S" and "Y" letters—is a masterclass in meaningful design integration. These aren't decorative flourishes; they're strategic visual devices that communicate the brand's core promise.
                    </p>
                    <p className="mt-4">
                      The arrows reference subway transit systems: underground trains moving in both directions, suggesting speed, efficiency, and the journey from point A to point B. This transit metaphor aligns perfectly with the brand name itself, creating a self-reinforcing identity system. The arrows imply movement, progress, and getting customers their food quickly—essential values for a quick-service restaurant.
                    </p>
                    <p className="mt-4">
                      Beyond transportation, the dual arrows symbolize choice and customization. Subway's entire business model centers on made-to-order sandwiches where customers choose every ingredient. The bidirectional arrows visualize this flexibility: go left or right, choose this or that, build your perfect sandwich. It's visual language for the brand's "Eat Fresh, Your Way" promise.
                    </p>
                  </SectionHeading>
                </div>
                <EditorialImage
                  svg={IMG.colors}
                  png={IMG.colorsPng}
                  alt={ALT.colors}
                  width={600}
                  height={200}
                  caption="Subway brand color palette showing the green and yellow primary colors. Editorial illustration for Logo Review."
                />
              </div>
            </section>

            <section aria-labelledby="color-psychology" className="mb-16 md:mb-24">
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
                  <SectionHeading kicker="02 · Color Psychology" title="Green and Yellow: Strategic Differentiation" id="color-psychology">
                    <p>
                      Subway's green and yellow palette is a deliberate strategic choice that differentiates the brand from the red-dominated fast-food landscape. While McDonald's, Burger King, KFC, and countless others use red to stimulate appetite and signal indulgence, Subway signals something different: freshness, health, and natural ingredients.
                    </p>
                    <p className="mt-4">
                      <strong>Subway Green</strong> (#008938) carries powerful associations: vegetables, nature, health-conscious choices, growth, and freshness. As consumer awareness of nutrition grew from the 1980s onward, this green palette aligned perfectly with market trends. The color supports decades of "Eat Fresh" positioning, instantly communicating that this isn't greasy fast food—it's fresh, customizable, and lighter.
                    </p>
                    <p className="mt-4">
                      <strong>Subway Yellow</strong> (#FFC72C) adds energy, warmth, and visibility. It evokes bread, cheese, and the comfort of freshly prepared food. Combined with green, the palette creates a fresh, approachable aesthetic that stands out in competitive retail environments while maintaining brand consistency across 42,000+ locations worldwide.
                    </p>
                  </SectionHeading>
                </div>
              </div>
            </section>

            <section aria-labelledby="typography" className="mb-16 md:mb-24">
              <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
                <div>
                  <SectionHeading kicker="03 · Typography" title="Italicized Bold Sans-Serif Dynamism" id="typography">
                    <p>
                      The Subway wordmark employs a custom italicized sans-serif typeface that embodies motion and efficiency. The italicization creates inherent forward movement, reinforcing the brand's quick-service promise—speed, convenience, getting you in and out efficiently.
                    </p>
                    <ul className="mt-4 space-y-3 text-gray-600">
                      <li><strong>Bold stroke weight</strong> ensures legibility at any scale, from building signage to mobile app icons, projecting confidence across diverse franchise locations worldwide</li>
                      <li><strong>Italicized letterforms</strong> create dynamic forward lean, suggesting speed and progress while differentiating from static competitor logos</li>
                      <li><strong>Custom-drawn letters</strong> with integrated arrow elements transform typography into unique brand assets that cannot be replicated</li>
                      <li><strong>Rounded terminals</strong> soften the geometry, adding approachability and friendliness without sacrificing clarity or impact</li>
                    </ul>
                    <p className="mt-4">
                      The typography balances distinctiveness with functionality. It's bold enough to command attention on busy street corners and busy food courts, yet refined enough for digital platforms and mobile applications. The custom italic angle—approximately 15 degrees—creates maximum motion without sacrificing readability.
                    </p>
                  </SectionHeading>
                </div>
                <div className="rounded-3xl border border-gray-200 bg-gray-50/70 p-8 md:p-10">
                  <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-[#008938]" aria-hidden="true"><Zap className="h-6 w-6 text-white" /></div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">Logo Type</p>
                  <p className="mt-2 text-4xl font-bold text-[#008938]">Wordmark + Arrows</p>
                  <p className="mt-1 text-sm text-gray-600">Typography-driven with directional elements</p>
                  <div className="my-7 h-px bg-gray-200" />
                  <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">Typeface</p>
                  <p className="mt-2 text-lg font-semibold text-gray-900">Custom Italic Sans-Serif</p>
                  <p className="mt-2 text-sm leading-6 text-gray-500">Bold, italicized sans-serif with integrated arrow extensions for dynamic brand identity.</p>
                </div>
              </div>
            </section>

            <section aria-labelledby="evolution" className="mb-16 md:mb-24">
              <SectionHeading kicker="04 · Historical Evolution" title="Five Decades of Strategic Refinement" id="evolution">
                <p className="max-w-4xl">Subway's logo evolution tells a story of strategic brand building: from humble sandwich shop to global franchise giant. Each iteration refined the identity while maintaining core equity, creating one of the most recognized brand marks worldwide.</p>
              </SectionHeading>
              <EditorialImage
                svg={IMG.evolution}
                png={IMG.evolutionPng}
                alt={ALT.evolution}
                width={1200}
                height={300}
                caption="Editorial reconstruction of key identity phases based on public brand-history references; not an official Subway brand asset."
                className="mt-8"
              />
              <ol className="mt-8 grid gap-4 sm:grid-cols-2">
                {EVOLUTION_MILESTONES.map(([period, text]) => (
                  <li key={period} className="rounded-2xl border border-gray-200 p-5">
                    <p className="text-sm font-bold text-[#008938]">{period}</p>
                    <p className="mt-2 text-sm leading-6 text-gray-600">{text}</p>
                  </li>
                ))}
              </ol>
            </section>

            <section aria-labelledby="design-highlights" className="mb-16 md:mb-24">
              <SectionHeading kicker="05 · Design Highlights" title="Why the Subway Logo Works" id="design-highlights">
                <p className="max-w-4xl">Six principles explain the extraordinary recognition and adaptability of the Subway logo. These factors created an identity that transcends simple branding to become a global marker of fresh, customizable quick-service dining.</p>
              </SectionHeading>
              <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                {HIGHLIGHTS.map((highlight) => (
                  <div key={highlight.title} className="rounded-2xl border border-gray-200 p-6 transition-all hover:border-[#008938]/35 hover:shadow-lg">
                    <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-[#008938] to-[#00C853]" aria-hidden="true"><highlight.icon className="h-5 w-5 text-white" /></div>
                    <h3 className="text-lg font-semibold text-gray-950">{highlight.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-gray-600">{highlight.text}</p>
                  </div>
                ))}
              </div>
            </section>

            <section aria-labelledby="applications" className="mb-16 md:mb-24">
              <SectionHeading kicker="06 · Application System" title="One identity, 42,000+ locations" id="applications">
                <p className="max-w-4xl">The Subway logo performs across storefronts, packaging, mobile apps, uniforms, and franchise materials—maintaining instant recognition whether displayed on a restaurant exterior in Tokyo, a food truck in São Paulo, or a smartphone screen in Toronto.</p>
              </SectionHeading>
              <EditorialImage
                svg={IMG.applications}
                png={IMG.applicationsPng}
                alt={ALT.applications}
                width={1000}
                height={500}
                caption="Original editorial mockups created for Logo Review analysis; no Subway screenshots are reproduced."
                className="mt-8"
              />
            </section>
          </div>
        </article>

        <section aria-labelledby="brand-background" className="border-y border-gray-100 bg-gray-50">
          <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 sm:px-6 md:py-20 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14 lg:px-8">
            <div>
              <SectionHeading kicker="Brand Background" title="From $1,000 Loan to Global Franchise Giant" id="brand-background">
                <p>
                  Founded in 1965 by 17-year-old Fred DeLuca with a $1,000 loan from family friend Peter Buck, the first location opened in Bridgeport, Connecticut as "Pete's Super Submarines." DeLuca's goal was to earn money for medical school; instead, he built the world's largest restaurant chain by location count.
                </p>
                <p className="mt-4">
                  The brand shortened to "Subway" in 1968 as franchising began, establishing the transit metaphor that defines its identity. The concept differentiated itself from burger chains through made-to-order sandwiches prepared in front of customers—customization and perceived freshness as competitive advantages.
                </p>
                <p className="mt-4">
                  Today, Subway operates 42,000+ locations across more than 100 countries, with headquarters in Milford, Connecticut. The company maintains its commitment to fresh ingredients and customization, with the logo's green and yellow palette supporting decades of "Eat Fresh" positioning. Despite challenges in the fast-food industry, the brand's visual identity remains one of the most recognized symbols in global retail.
                </p>
              </SectionHeading>
              <div className="mt-6 flex flex-wrap gap-3">
                <a href="https://www.subway.com/en-us/aboutus" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-xl bg-[#008938] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#006B2D]">
                  About Subway <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
                <a href="https://www.subway.com/en-us/menu" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-xl border border-gray-300 bg-white px-4 py-2.5 text-sm font-semibold text-gray-700 transition-colors hover:border-[#008938] hover:text-[#008938]">
                  Explore Menu <ExternalLink className="h-4 w-4" aria-hidden="true" />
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
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#008938] via-[#00A651] to-[#00C853] px-6 py-14 text-center md:px-16 md:py-16">
              <div aria-hidden="true" className="absolute -left-20 -top-20 h-64 w-64 rounded-full bg-[#FFC72C]/15 blur-3xl" />
              <div aria-hidden="true" className="absolute -bottom-20 -right-10 h-72 w-72 rounded-full bg-yellow-200/10 blur-3xl" />
              <div className="relative">
                <Maximize2 className="mx-auto mb-5 h-10 w-10 text-green-100" aria-hidden="true" />
                <h2 id="cta" className="text-balance text-2xl font-bold text-white md:text-3xl">Build a logo that moves with purpose</h2>
                <p className="mx-auto mt-4 max-w-2xl text-sm leading-6 text-green-50/90 md:text-base">Want a logo that communicates speed, freshness, and customer choice? Learn from Subway's directional arrows and strategic color differentiation. Run your logo through a professional review or explore more food branding insights.</p>
                <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                  <Link href="/tools/logo-analysis" className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 font-semibold text-[#008938] shadow-lg transition-all hover:-translate-y-0.5 hover:shadow-xl">Analyze Your Logo <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
                  <Link href="/inspiration/food-beverage" className="inline-flex items-center gap-2 rounded-xl border border-white/40 px-6 py-3 font-semibold text-white transition-colors hover:bg-white/10">Explore Food & Beverage Logos</Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section aria-labelledby="related" className="border-t border-gray-100 bg-gray-50">
          <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 md:py-20 lg:px-8">
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#008938]">Keep Exploring</p>
            <div className="mb-8 flex items-end justify-between gap-6">
              <h2 id="related" className="text-2xl font-bold tracking-tight text-gray-950 md:text-3xl">Related Logo Design Analyses</h2>
              <Link href="/inspiration/food-beverage" className="hidden items-center gap-1 text-sm font-semibold text-[#008938] hover:text-[#006B2D] sm:inline-flex">View all food & beverage logos <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {RELATED_LINKS.map((item) => (
                <Link key={item.name} href={item.href} className="group rounded-2xl border border-gray-200 bg-white p-5 transition-all hover:-translate-y-0.5 hover:border-[#008938]/35 hover:shadow-lg">
                  <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-green-50" aria-hidden="true"><Palette className="h-5 w-5 text-[#008938]" /></div>
                  <h3 className="font-semibold text-gray-950 transition-colors group-hover:text-[#008938]">{item.name}</h3>
                  <p className="mt-2 text-sm leading-6 text-gray-500">{item.note}</p>
                  <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#008938]">Read analysis <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" /></span>
                </Link>
              ))}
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

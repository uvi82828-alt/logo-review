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
} from "lucide-react";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";

const INDUSTRY = "Food & Beverage / Coffee & Quick Service";
const STYLES = ["Bold", "Typography-Driven"];
const COLORS = ["Orange", "Pink"];
const PAGE_URL = "https://logoreview.org/inspiration/food-beverage/dunkin-logo-design";

const IMG = {
  hero: "/images/inspiration/food-beverage/dunkin/dunkin-logo-hero.png",
  heroPng: "/images/inspiration/food-beverage/dunkin/dunkin-logo-hero@2x.png",
  evolution: "/images/inspiration/food-beverage/dunkin/dunkin-logo-evolution.png",
  evolutionPng: "/images/inspiration/food-beverage/dunkin/dunkin-logo-evolution@2x.png",
  scaling: "/images/inspiration/food-beverage/dunkin/dunkin-logo-scaling.png",
  scalingPng: "/images/inspiration/food-beverage/dunkin/dunkin-logo-scaling@2x.png",
  geometric: "/images/inspiration/food-beverage/dunkin/dunkin-logo-geometric-details.png",
  geometricPng: "/images/inspiration/food-beverage/dunkin/dunkin-logo-geometric-details@2x.png",
};

const ALT = {
  hero: "Dunkin' logo displayed on modern coffee cup and storefront signage",
  evolution: "Dunkin' logo evolution from 1950s script to 2019 simplified wordmark",
  scaling: "Dunkin' logo applications across cups, signage, mobile apps, and packaging",
  geometric: "Dunkin' typography details showing rounded letterforms and geometric precision",
};

const SWATCHES = [
  { color: "#F58220", name: "Dunkin' Orange", note: "Energy, warmth, appetite" },
  { color: "#DA1884", name: "Dunkin' Pink", note: "Friendliness, sweetness, fun" },
  { color: "#FFFFFF", name: "White", note: "Background and contrast" },
];

const BRAND_FACTS = [
  { label: "Founded", value: "1950" },
  { label: "Founder", value: "William Rosenberg" },
  { label: "Headquarters", value: "Canton, Massachusetts, USA" },
  { label: "Global Presence", value: "8,500+ locations in the US, 3,200+ international" },
];

const HIGHLIGHTS = [
  {
    icon: ScanSearch,
    title: "Recognition Through Color",
    text: "The pink-orange combination is so distinctive that customers recognize the brand from color alone. In a coffee industry dominated by browns and earth tones, Dunkin's palette cuts through visual clutter with electric intensity.",
  },
  {
    icon: MonitorSmartphone,
    title: "Digital-First Simplification",
    text: "The 2019 rebrand removed every element that didn't translate to mobile screens. No coffee cup. No donut icon. Just bold typography and iconic colors—perfect for app icons, social media, and digital ordering.",
  },
  {
    icon: Zap,
    title: "Brand Name Evolution",
    text: "Dropping 'Donuts' wasn't arbitrary—it reflected business reality. Coffee and beverages now drive 60%+ of sales. The shortened 'Dunkin'' mirrors how customers already referred to the brand, making the change feel natural rather than forced.",
  },
  {
    icon: Palette,
    title: "Unconventional Color Strategy",
    text: "Pink rarely appears in food branding, yet Dunkin' made it work. The unusual palette signals approachability and fun, differentiating the brand from 'serious' coffee culture competitors. It says: fast, friendly, affordable.",
  },
  {
    icon: Sparkles,
    title: "Typography as Identity",
    text: "When you strip away symbols and icons, typography becomes the brand. The rounded, bold letterforms of Dunkin Sans carry personality, warmth, and confidence—all without a single illustration.",
  },
  {
    icon: Users,
    title: "Everyday Accessibility",
    text: "The logo's design philosophy matches Dunkin's business model: speed over ceremony, value over pretension. Bold colors and thick letterforms say 'grab and go' without words. It's branding for real life, not luxury experiences.",
  },
];

const EVOLUTION_MILESTONES = [
  ["1950", "Dunkin' Donuts opens in Quincy, Massachusetts. The first logo features simple script lettering in brown—a traditional, almost artisanal appearance suited to the era's diners."],
  ["1960", "Hot pink debuts on the logo. A stylized coffee cup appears with the brand name in a circular donut-shaped frame. The playful color signals a shift toward modern, approachable branding."],
  ["1976", "The iconic pink-orange combination emerges. Designers remove illustrations entirely, leaving only bold typography. 'Dunkin'' in orange, 'Donuts' in pink—this version remains for 26 years."],
  ["2002-2007", "A steaming coffee cup returns to the logo, but in simplified form. The DD monogram appears on cups. The wordmark gains subtle refinements while preserving the 1976 color blocking."],
  ["2019", "The biggest change in brand history: Dunkin' drops 'Donuts' from both name and logo. Jones Knowles Ritchie creates Dunkin Sans, a custom typeface. A single pink apostrophe adds personality to the orange wordmark."],
  ["2022", "Minor refinements to color and typography for digital optimization. The orange deepens to pumpkin, the pink darkens for better contrast. The apostrophe's pink shifts to echo the brown tones of 1950."],
];

const RELATED_LINKS = [
  { name: "McDonald's", href: "/inspiration/food-beverage/mcdonalds-logo-design", note: "Compare how golden arches achieved instant recognition through simplification" },
  { name: "Starbucks", href: "/inspiration/food-beverage/starbucks-logo-design", note: "Discover how the siren evolved from detailed illustration to iconic symbol" },
  { name: "Food & Beverage", href: "/inspiration/food-beverage", note: "Browse more iconic restaurant and coffee brand logos" },
];

export const metadata: Metadata = {
  title: "Dunkin' Logo Design Analysis - Pink & Orange Typography Icon | Logo Review",
  description:
    "Dunkin' logo design: The iconic pink-orange palette, bold typography, and 2019 brand evolution from Dunkin' Donuts to Dunkin'. Discover how a coffee chain built recognition through unconventional color strategy.",
  keywords: ["dunkin logo", "dunkin donuts logo", "pink orange logo", "coffee logo", "typography logo", "dunkin logo design"],
  alternates: { canonical: PAGE_URL },
  openGraph: {
    type: "article",
    locale: "en_US",
    url: PAGE_URL,
    siteName: "Logo Review",
    title: "Dunkin' Logo Design Analysis - Pink & Orange Typography Icon | Logo Review",
    description:
      "Dunkin' logo design: The iconic pink-orange palette, bold typography, and 2019 brand evolution from Dunkin' Donuts to Dunkin'.",
    images: [{ url: IMG.heroPng, width: 1200, height: 630, alt: ALT.hero }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Dunkin' Logo Design Analysis - Pink & Orange Typography Icon | Logo Review",
    description: "The iconic pink-orange palette, bold typography, and 2019 brand evolution.",
    images: [IMG.heroPng],
  },
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Dunkin' Logo Design Analysis - Pink & Orange Typography Icon | Logo Review",
  description:
    "Dunkin' logo design: The iconic pink-orange palette, bold typography, and 2019 brand evolution from Dunkin' Donuts to Dunkin'.",
  image: [`https://logoreview.org${IMG.heroPng}`],
  author: { "@type": "Organization", name: "Logo Review", url: "https://logoreview.org" },
  publisher: { "@type": "Organization", name: "Logo Review", url: "https://logoreview.org" },
  about: "Dunkin' logo design",
  keywords: "dunkin logo, dunkin donuts logo, pink orange logo, coffee logo, typography logo, dunkin logo design",
  mainEntityOfPage: PAGE_URL,
};

function SectionHeading({ kicker, title, id, children }: { kicker: string; title: string; id: string; children?: ReactNode }) {
  return (
    <div className="mb-6">
      <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#F58220]">{kicker}</p>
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
          className="h-auto w-full rounded-2xl border border-orange-100 bg-white shadow-[0_20px_60px_-30px_rgba(245,130,32,0.35)]"
        />
      </picture>
      <figcaption className="mt-3 text-xs leading-5 text-gray-500">{caption}</figcaption>
    </figure>
  );
}

export default function DunkinLogoPage() {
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
              <span aria-current="page" className="font-medium text-gray-900">Dunkin'</span>
            </nav>
          </div>
        </div>

        <section className="relative overflow-hidden bg-gradient-to-br from-[#F58220] via-[#FF9A56] to-[#FFB347]">
          <div aria-hidden="true" className="absolute -right-24 -top-28 h-96 w-96 rounded-full bg-[#DA1884]/20 blur-3xl" />
          <div aria-hidden="true" className="absolute -bottom-36 -left-24 h-[30rem] w-[30rem] rounded-full bg-[#DA1884]/15 blur-3xl" />
          <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 md:py-20 lg:px-8 lg:py-24">
            <div className="grid items-center gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:gap-14">
              <div className="text-center lg:text-left">
                <p className="mb-4 text-xs font-semibold uppercase tracking-[0.22em] text-pink-100">Brand identity breakdown</p>
                <h1 className="text-balance text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
                  Dunkin' Logo Analysis: Bold Colors, Bigger Change
                </h1>
                <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-orange-50/95 lg:mx-0">
                  The iconic pink-orange palette, typography-driven design, and 2019 brand evolution. Discover how a coffee chain built recognition through unconventional color strategy.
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
                caption="Original editorial illustration for Logo Review; no official Dunkin' source files or third-party screenshots are reproduced."
              />
            </div>
          </div>
        </section>

        <section aria-label="Dunkin' brand summary" className="border-b border-gray-100 bg-white">
          <div className="mx-auto max-w-7xl px-4 py-9 sm:px-6 lg:px-8">
            <dl className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div className="rounded-2xl border border-gray-200 bg-gray-50/70 p-5">
                <dt className="text-xs font-semibold uppercase tracking-wider text-gray-500">Industry</dt>
                <dd className="mt-2 text-lg font-semibold text-gray-950">{INDUSTRY}</dd>
                <p className="mt-1 text-sm text-gray-500">Coffee-first quick service chain serving millions daily</p>
              </div>
              <div className="rounded-2xl border border-gray-200 bg-gray-50/70 p-5">
                <dt className="text-xs font-semibold uppercase tracking-wider text-gray-500">Style</dt>
                <dd className="mt-2 flex flex-wrap gap-2">
                  {STYLES.map((style) => <span key={style} className="rounded-full bg-[#F58220]/20 px-3 py-1 text-sm font-medium text-[#DA1884]">{style}</span>)}
                </dd>
                <p className="mt-2 text-sm text-gray-500">Bold typography carries the entire brand identity</p>
              </div>
              <div className="rounded-2xl border border-gray-200 bg-gray-50/70 p-5">
                <dt className="text-xs font-semibold uppercase tracking-wider text-gray-500">Color</dt>
                <dd className="mt-2 flex items-center gap-2">
                  <span className="h-5 w-5 rounded-full bg-[#F58220] ring-2 ring-white" aria-hidden="true" />
                  <span className="h-5 w-5 rounded-full bg-[#DA1884] ring-2 ring-white" aria-hidden="true" />
                  <span className="ml-1 text-sm font-medium text-gray-900">Orange · Pink</span>
                </dd>
                <p className="mt-2 text-sm text-gray-500">Unconventional palette that breaks coffee industry norms</p>
              </div>
            </dl>
          </div>
        </section>

        <article className="bg-white">
          <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 md:py-20 lg:px-8">
            <section aria-labelledby="design-philosophy" className="mb-16 md:mb-24">
              <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
                <div>
                  <SectionHeading kicker="01 · Design Philosophy" title="Typography as the Brand" id="design-philosophy">
                    <p>
                      Most logos start with a symbol and add text later. Dunkin' took the opposite path. In 1976, designers made a radical decision: remove every icon, mascot, and illustration. Leave only the name. The result was a wordmark-only identity that proved typography alone could carry a global brand.
                    </p>
                    <p className="mt-4">
                      This wasn't minimalism for style—it was strategic. As Dunkin' expanded from a regional donut shop to a national coffee chain, the logo needed to work on cups, signage, uniforms, packaging, and eventually mobile apps. A single bold wordmark scaled in ways detailed illustrations never could.
                    </p>
                    <p className="mt-4">
                      The 2019 rebrand doubled down on this philosophy. When Jones Knowles Ritchie simplified "Dunkin' Donuts" to "Dunkin'," they removed the last vestige of literal product reference. The logo now says nothing about coffee or donuts—it relies entirely on recognition. And that recognition comes from 50 years of consistent pink-orange color blocking and rounded, friendly letterforms.
                    </p>
                  </SectionHeading>
                </div>
                <EditorialImage
                  svg={IMG.geometric}
                  png={IMG.geometricPng}
                  alt={ALT.geometric}
                  width={600}
                  height={600}
                  caption="Typography analysis showing the rounded, geometric precision of Dunkin Sans letterforms. Editorial illustration for Logo Review."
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
                  <SectionHeading kicker="02 · Color Strategy" title="Breaking Coffee Industry Norms" id="color-strategy">
                    <p>
                      Walk down the coffee aisle of any grocery store, and you'll see browns, greens, and muted earth tones. Dunkin's pink-orange combination doesn't just stand out—it deliberately contradicts category conventions.
                    </p>
                    <p className="mt-4">
                      <strong>Dunkin' Orange (#F58220)</strong> — Orange triggers energy, warmth, and appetite. In food branding, it signals action and approachability. For a quick-service chain built on speed and convenience, orange says "get it fast, feel good about it."
                    </p>
                    <p className="mt-4">
                      <strong>Dunkin' Pink (#DA1884)</strong> — Pink rarely appears in food logos. It's associated with sweetness, youth, and playfulness—not typically coffee brand attributes. But Dunkin' isn't selling artisanal espresso culture; it's selling friendly, accessible, everyday coffee. Pink makes that promise visible.
                    </p>
                    <p className="mt-4">
                      <strong>The Combination</strong> — Together, pink and orange create electric energy. They're high-contrast, impossible to ignore, and work across every medium: a highway billboard, a coffee cup sleeve, a smartphone app icon. The palette has remained unchanged since 1976 because it works—and because competitors can't copy it without looking like imitations.
                    </p>
                  </SectionHeading>
                </div>
              </div>
            </section>

            <section aria-labelledby="typography" className="mb-16 md:mb-24">
              <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
                <div>
                  <SectionHeading kicker="03 · Typography" title="Dunkin Sans: Personality in Letterforms" id="typography">
                    <p>
                      In 2019, Dunkin' introduced a custom typeface: Dunkin Sans. Designed by Jones Knowles Ritchie, it draws inspiration from the rounded curves of 1970s Souvenir and the bold weight of Frankfurter—the two typefaces that defined Dunkin's visual identity for decades.
                    </p>
                    <p className="mt-4">
                      The result is typography that carries personality without illustration. The thick strokes and rounded corners feel friendly and approachable—the exact traits Dunkin' wants customers to associate with morning coffee runs. At the same time, the condensed proportions and tight spacing create efficiency and speed.
                    </p>
                    <p className="mt-4">
                      A single detail adds unexpected character: the apostrophe. Rendered in bright pink against the orange wordmark, it's the only break in the color blocking. That small punctuation mark humanizes the typography, reminding customers that "Dunkin'" is a contraction—a nickname, not a formal name. It's the brand saying "we're on a first-name basis with America."
                    </p>
                  </SectionHeading>
                </div>
                <div className="rounded-3xl border border-gray-200 bg-gray-50/70 p-8 md:p-10">
                  <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-[#F58220]" aria-hidden="true"><Zap className="h-6 w-6 text-white" /></div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">Logo Type</p>
                  <p className="mt-2 text-4xl font-bold text-[#F58220]">Wordmark</p>
                  <p className="mt-1 text-sm text-gray-600">Typography-driven identity (2019)</p>
                  <div className="my-7 h-px bg-gray-200" />
                  <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">Typeface</p>
                  <p className="mt-2 text-lg font-semibold text-gray-900">Dunkin Sans (Custom)</p>
                  <p className="mt-2 text-sm leading-6 text-gray-500">Bold, rounded sans-serif inspired by 1970s Souvenir and Frankfurter letterforms.</p>
                </div>
              </div>
            </section>

            <section aria-labelledby="evolution" className="mb-16 md:mb-24">
              <SectionHeading kicker="04 · Historical Evolution" title="Seven Decades of Simplification" id="evolution">
                <p className="max-w-4xl">Dunkin's logo evolution tells a story of strategic reduction: from illustrated mascots to iconic typography. Each redesign stripped away elements that didn't scale, leaving a core identity built on color and letterforms.</p>
              </SectionHeading>
              <EditorialImage
                svg={IMG.evolution}
                png={IMG.evolutionPng}
                alt={ALT.evolution}
                width={1200}
                height={300}
                caption="Editorial reconstruction of key identity phases based on public brand-history references; not an official Dunkin' brand asset."
                className="mt-8"
              />
              <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {EVOLUTION_MILESTONES.map(([period, text]) => (
                  <li key={period} className="rounded-2xl border border-gray-200 p-5">
                    <p className="text-sm font-bold text-[#F58220]">{period}</p>
                    <p className="mt-2 text-sm leading-6 text-gray-600">{text}</p>
                  </li>
                ))}
              </ol>
            </section>

            <section aria-labelledby="design-highlights" className="mb-16 md:mb-24">
              <SectionHeading kicker="05 · Design Highlights" title="Why the Dunkin' Logo Works" id="design-highlights">
                <p className="max-w-4xl">Six principles explain the extraordinary recognition and adaptability of the Dunkin' logo. These factors created an identity that transcends typography to become a cultural marker of American coffee culture.</p>
              </SectionHeading>
              <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                {HIGHLIGHTS.map((highlight) => (
                  <div key={highlight.title} className="rounded-2xl border border-gray-200 p-6 transition-all hover:border-[#F58220]/35 hover:shadow-lg">
                    <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-[#F58220] to-[#FFB347]" aria-hidden="true"><highlight.icon className="h-5 w-5 text-white" /></div>
                    <h3 className="text-lg font-semibold text-gray-950">{highlight.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-gray-600">{highlight.text}</p>
                  </div>
                ))}
              </div>
            </section>

            <section aria-labelledby="applications" className="mb-16 md:mb-24">
              <SectionHeading kicker="06 · Application System" title="One wordmark, infinite applications" id="applications">
                <p className="max-w-4xl">The Dunkin' wordmark performs across coffee cups, signage, mobile apps, delivery vehicles, and merchandise—maintaining instant recognition whether displayed on a 40-foot billboard or a 16-pixel app icon.</p>
              </SectionHeading>
              <EditorialImage
                svg={IMG.scaling}
                png={IMG.scalingPng}
                alt={ALT.scaling}
                width={1000}
                height={500}
                caption="Original editorial mockups created for Logo Review analysis; no Dunkin' screenshots are reproduced."
                className="mt-8"
              />
            </section>
          </div>
        </article>

        <section aria-labelledby="brand-background" className="border-y border-gray-100 bg-gray-50">
          <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 sm:px-6 md:py-20 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14 lg:px-8">
            <div>
              <SectionHeading kicker="Brand Background" title="From Donut Shop to Coffee Powerhouse" id="brand-background">
                <p>
                  Dunkin' Donuts began in 1950 when William Rosenberg opened a donut and coffee shop in Quincy, Massachusetts. The concept was simple: fresh donuts and quality coffee at affordable prices, served quickly. Within a decade, Rosenberg began franchising, and the brand expanded across the Northeast.
                </p>
                <p className="mt-4">
                  By the 2000s, coffee had become the primary revenue driver. Cold brew, espresso drinks, and frozen beverages transformed Dunkin' from a donut destination into a coffee-first quick-service chain. In 2019, the brand name change reflected this reality: "Donuts" no longer defined the business. Today, Dunkin' serves 2 billion cups of coffee annually across 12,000+ locations worldwide, competing directly with Starbucks while maintaining a distinct identity built on speed, value, and approachability.
                </p>
              </SectionHeading>
              <div className="mt-6 flex flex-wrap gap-3">
                <a href="https://www.dunkin.com/about-us" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-xl bg-[#F58220] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#d96f1a]">
                  About Dunkin' <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
                <a href="https://www.dunkin.com/menu" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-xl border border-gray-300 bg-white px-4 py-2.5 text-sm font-semibold text-gray-700 transition-colors hover:border-[#F58220] hover:text-[#F58220]">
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
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#F58220] via-[#FF9A56] to-[#FFB347] px-6 py-14 text-center md:px-16 md:py-16">
              <div aria-hidden="true" className="absolute -left-20 -top-20 h-64 w-64 rounded-full bg-[#DA1884]/15 blur-3xl" />
              <div aria-hidden="true" className="absolute -bottom-20 -right-10 h-72 w-72 rounded-full bg-pink-200/10 blur-3xl" />
              <div className="relative">
                <Maximize2 className="mx-auto mb-5 h-10 w-10 text-pink-100" aria-hidden="true" />
                <h2 id="cta" className="text-balance text-2xl font-bold text-white md:text-3xl">Build a logo that stands out through color and typography</h2>
                <p className="mx-auto mt-4 max-w-2xl text-sm leading-6 text-orange-50/90 md:text-base">Want a logo that works without symbols or illustrations? Learn from Dunkin's typography-driven identity and create your own distinctive brand presence. Run your logo through a professional review or explore more coffee and food branding insights.</p>
                <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                  <Link href="/tools/logo-analysis" className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 font-semibold text-[#F58220] shadow-lg transition-all hover:-translate-y-0.5 hover:shadow-xl">Analyze Your Logo <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
                  <Link href="/inspiration/food-beverage" className="inline-flex items-center gap-2 rounded-xl border border-white/40 px-6 py-3 font-semibold text-white transition-colors hover:bg-white/10">Explore Food & Beverage Logos</Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section aria-labelledby="related" className="border-t border-gray-100 bg-gray-50">
          <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 md:py-20 lg:px-8">
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#F58220]">Keep Exploring</p>
            <div className="mb-8 flex items-end justify-between gap-6">
              <h2 id="related" className="text-2xl font-bold tracking-tight text-gray-950 md:text-3xl">Related Logo Design Analyses</h2>
              <Link href="/inspiration/food-beverage" className="hidden items-center gap-1 text-sm font-semibold text-[#F58220] hover:text-[#d96f1a] sm:inline-flex">View all food & beverage logos <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {RELATED_LINKS.map((item) => (
                <Link key={item.name} href={item.href} className="group rounded-2xl border border-gray-200 bg-white p-5 transition-all hover:-translate-y-0.5 hover:border-[#F58220]/35 hover:shadow-lg">
                  <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-orange-50" aria-hidden="true"><Palette className="h-5 w-5 text-[#F58220]" /></div>
                  <h3 className="font-semibold text-gray-950 transition-colors group-hover:text-[#F58220]">{item.name} Logo</h3>
                  <p className="mt-2 text-sm leading-6 text-gray-500">{item.note}</p>
                  <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#F58220]">Read analysis <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" /></span>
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

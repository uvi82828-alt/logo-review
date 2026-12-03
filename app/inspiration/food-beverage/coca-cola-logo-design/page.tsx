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
  Type,
  Users,
} from "lucide-react";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";

const INDUSTRY = "Food & Beverage / Beverage";
const STYLES = ["Vintage", "Hand-drawn"];
const COLORS = ["Red", "White"];
const PAGE_URL = "https://logoreview.org/inspiration/food-beverage/coca-cola-logo-design";

const IMG = {
  hero: "/images/inspiration/food-beverage/coca-cola/coca-cola-logo-hero@2x.png",
  heroPng: "/images/inspiration/food-beverage/coca-cola/coca-cola-logo-hero@2x.png",
  evolution: "/images/inspiration/food-beverage/coca-cola/coca-cola-logo-evolution@2x.png",
  evolutionPng: "/images/inspiration/food-beverage/coca-cola/coca-cola-logo-evolution@2x.png",
  scriptDetail: "/images/inspiration/food-beverage/coca-cola/coca-cola-script-detail@2x.png",
  scriptDetailPng: "/images/inspiration/food-beverage/coca-cola/coca-cola-script-detail@2x.png",
  applications: "/images/inspiration/food-beverage/coca-cola/coca-cola-logo-applications@2x.png",
  applicationsPng: "/images/inspiration/food-beverage/coca-cola/coca-cola-logo-applications@2x.png",
};

const ALT = {
  hero: "Coca-Cola logo featuring iconic Spencerian script typography in classic red",
  evolution: "Evolution of Coca-Cola logo design from 1886 to present day",
  scriptDetail: "Detailed view of the Spencerian script letterforms showing the hand-drawn curves and rhythm",
  applications: "Coca-Cola logo applications across bottles, billboards, and advertising",
};

const SWATCHES = [
  { color: "#F40009", name: "Coca-Cola Red", note: "Energy, passion, appetite stimulation" },
  { color: "#FFFFFF", name: "White", note: "Contrast and clarity" },
  { color: "#1E1E1E", name: "Black", note: "Text and accents" },
];

const BRAND_FACTS = [
  { label: "Founded", value: "1886" },
  { label: "Founder", value: "John Stith Pemberton" },
  { label: "Headquarters", value: "Atlanta, Georgia, USA" },
  { label: "Global Reach", value: "200+ countries, 1.9 billion drinks daily" },
];

const HIGHLIGHTS = [
  {
    icon: ScanSearch,
    title: "Memorability Through Simplicity",
    text: "The logo does one thing perfectly: spell the brand name elegantly. No symbols, no icons, no visual metaphors. The wordmark itself became the brandmark.",
  },
  {
    icon: MonitorSmartphone,
    title: "Scalability Across Media",
    text: "The clean, flowing script works at any size. Unlike intricate logos that collapse when reduced, the Spencerian letterforms remain distinct from highway billboards to mobile app icons.",
  },
  {
    icon: Sparkles,
    title: "Cultural Anchoring",
    text: "By preserving a handwriting style that vanished from daily life, the logo acquired vintage prestige. What began as contemporary became timeless, then classic, then iconic.",
  },
  {
    icon: Users,
    title: "Dual 'C' Dominance",
    text: "Robinson's insight—that two 'C's would stand out in advertising—proved prescient. The repeated curves create visual rhythm and symmetry that the eye tracks instantly.",
  },
  {
    icon: Palette,
    title: "Color Ownership",
    text: "Coca-Cola owns red more definitively than almost any brand owns any color. Hide the script, remove the text, show only the red field—billions recognize the brand from color alone.",
  },
  {
    icon: Type,
    title: "Consistency Compounds",
    text: "Every year the logo remains unchanged, accumulated recognition deepens. Mental availability requires repetition over time. Coca-Cola has invested 130+ years in the same visual identity.",
  },
];

const EVOLUTION_MILESTONES = [
  ["1886", "Robinson wrote \"Coca-Cola\" in simple serif typography for early advertisements."],
  ["1887", "First Spencerian script logo appeared. Flowing hand-drawn letterform established core identity."],
  ["1890", "Brief \"swirly\" anomaly—heavily decorated version abandoned within a year for clarity."],
  ["1891-1903", "Script stabilized into modern form. Red began appearing in advertisements and signage."],
  ["1934", "Intense Coca-Cola Red (#F40009) established, completing core identity that persists today."],
  ["Present", "Logo remains essentially unchanged—white Spencerian script on red for over 90 years."],
];

const RELATED_LINKS = [
  { name: "Starbucks", href: "/inspiration/food-beverage/starbucks-logo-design", note: "Compare how the siren symbol achieved wordless recognition through simplification" },
  { name: "McDonald's", href: "/inspiration/food-beverage/mcdonalds-logo-design", note: "Discover how the golden arches became a symbol of American culture" },
  { name: "Food & Beverage", href: "/inspiration/food-beverage", note: "Browse more iconic restaurant and beverage logos" },
];

export const metadata: Metadata = {
  title: "Coca-Cola Logo Design Analysis - Iconic Spencerian Script | Logo Review",
  description:
    "Coca-Cola logo design: The iconic Spencerian script, red color psychology, and 130 years of brand consistency. Discover the story behind the world's most recognized logo.",
  keywords: ["coca-cola logo", "spencerian script logo", "red logo", "vintage logo", "coca-cola logo design"],
  alternates: { canonical: PAGE_URL },
  openGraph: {
    type: "article",
    locale: "en_US",
    url: PAGE_URL,
    siteName: "Logo Review",
    title: "Coca-Cola Logo Design Analysis - Iconic Spencerian Script | Logo Review",
    description:
      "Coca-Cola logo design: The iconic Spencerian script, red color psychology, and 130 years of brand consistency. Discover the story behind the world's most recognized logo.",
    images: [{ url: IMG.heroPng, width: 1200, height: 630, alt: ALT.hero }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Coca-Cola Logo Design Analysis - Iconic Spencerian Script | Logo Review",
    description: "The iconic Spencerian script, red color psychology, and 130 years of brand consistency.",
    images: [IMG.heroPng],
  },
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Coca-Cola Logo Design Analysis - Iconic Spencerian Script | Logo Review",
  description:
    "Coca-Cola logo design: The iconic Spencerian script, red color psychology, and 130 years of brand consistency.",
  image: [`https://logoreview.org${IMG.heroPng}`],
  author: { "@type": "Organization", name: "Logo Review", url: "https://logoreview.org" },
  publisher: { "@type": "Organization", name: "Logo Review", url: "https://logoreview.org" },
  about: "Coca-Cola logo design",
  keywords: "coca-cola logo, spencerian script logo, red logo, vintage logo, coca-cola logo design",
  mainEntityOfPage: PAGE_URL,
};

function SectionHeading({ kicker, title, id, children }: { kicker: string; title: string; id: string; children?: ReactNode }) {
  return (
    <div className="mb-6">
      <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#F40009]">{kicker}</p>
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
          className="h-auto w-full rounded-2xl border border-red-100 bg-white shadow-[0_20px_60px_-30px_rgba(244,0,9,0.35)]"
        />
      </picture>
      <figcaption className="mt-3 text-xs leading-5 text-gray-500">{caption}</figcaption>
    </figure>
  );
}

export default function CocaColaLogoPage() {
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
              <span aria-current="page" className="font-medium text-gray-900">Coca-Cola</span>
            </nav>
          </div>
        </div>

        <section className="relative overflow-hidden bg-gradient-to-br from-[#a80007] via-[#F40009] to-[#ff4d5a]">
          <div aria-hidden="true" className="absolute -right-24 -top-28 h-96 w-96 rounded-full bg-white/15 blur-3xl" />
          <div aria-hidden="true" className="absolute -bottom-36 -left-24 h-[30rem] w-[30rem] rounded-full bg-[#ff8a9a]/20 blur-3xl" />
          <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 md:py-20 lg:px-8 lg:py-24">
            <div className="grid items-center gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:gap-14">
              <div className="text-center lg:text-left">
                <p className="mb-4 text-xs font-semibold uppercase tracking-[0.22em] text-red-100">Brand identity breakdown</p>
                <h1 className="text-balance text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
                  Coca-Cola Logo Analysis: 130 Years of Unwavering Identity
                </h1>
                <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-red-50/95 lg:mx-0">
                  The iconic Spencerian script, red color psychology, and 130 years of brand consistency. Discover the story behind the world's most recognized logo.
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
                caption="Original editorial illustration for Logo Review; no official Coca-Cola source files or third-party screenshots are reproduced."
              />
            </div>
          </div>
        </section>

        <section aria-label="Coca-Cola brand summary" className="border-b border-gray-100 bg-white">
          <div className="mx-auto max-w-7xl px-4 py-9 sm:px-6 lg:px-8">
            <dl className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div className="rounded-2xl border border-gray-200 bg-gray-50/70 p-5">
                <dt className="text-xs font-semibold uppercase tracking-wider text-gray-500">Industry</dt>
                <dd className="mt-2 text-lg font-semibold text-gray-950">{INDUSTRY}</dd>
                <p className="mt-1 text-sm text-gray-500">Global beverage brand serving 1.9 billion drinks daily</p>
              </div>
              <div className="rounded-2xl border border-gray-200 bg-gray-50/70 p-5">
                <dt className="text-xs font-semibold uppercase tracking-wider text-gray-500">Style</dt>
                <dd className="mt-2 flex flex-wrap gap-2">
                  {STYLES.map((style) => <span key={style} className="rounded-full bg-[#F40009]/10 px-3 py-1 text-sm font-medium text-[#F40009]">{style}</span>)}
                </dd>
                <p className="mt-2 text-sm text-gray-500">Hand-lettered Spencerian script preserved for over a century</p>
              </div>
              <div className="rounded-2xl border border-gray-200 bg-gray-50/70 p-5">
                <dt className="text-xs font-semibold uppercase tracking-wider text-gray-500">Color</dt>
                <dd className="mt-2 flex items-center gap-2">
                  <span className="h-5 w-5 rounded-full bg-[#F40009] ring-2 ring-white" aria-hidden="true" />
                  <span className="h-5 w-5 rounded-full border border-gray-200 bg-white ring-2 ring-white" aria-hidden="true" />
                  <span className="ml-1 text-sm font-medium text-gray-900">Red · White</span>
                </dd>
                <p className="mt-2 text-sm text-gray-500">Coca-Cola Red delivers energy, passion, and appetite stimulation</p>
              </div>
            </dl>
          </div>
        </section>

        <article className="bg-white">
          <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 md:py-20 lg:px-8">
            <section aria-labelledby="design-philosophy" className="mb-16 md:mb-24">
              <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
                <div>
                  <SectionHeading kicker="01 · Design Philosophy" title="The Hand-Drawn Legacy" id="design-philosophy">
                    <p>
                      In 1886, when pharmacist John Stith Pemberton created his famous beverage formula in Atlanta, Georgia, his bookkeeper Frank Mason Robinson made a decision that would define one of history's most recognizable brands. Robinson not only named the drink "Coca-Cola"—believing the two "C"s would stand out brilliantly in advertising—but also hand-lettered the name in Spencerian script, a flowing penmanship style that dominated American business correspondence from 1850 through the 1920s.
                    </p>
                    <p className="mt-4">
                      This wasn't an aesthetic whim. Spencerian script represented professionalism, sophistication, and cultural currency in late 19th-century America. Platt Rogers Spencer's handwriting system, taught through textbooks like the <em>Spencerian Key to Practical Penmanship</em>, shaped how Americans learned to write for business correspondence. By choosing this style, Robinson positioned Coca-Cola within the visual language of established, trustworthy commerce.
                    </p>
                    <p className="mt-4">
                      The flowing, rhythmic quality of the script—its oval-based letterforms, moderate slant, and continuous connective strokes—gave the logo movement and elegance. Unlike rigid, constructed logotypes, the Spencerian script felt alive, suggesting craftsmanship and personal attention. This humanistic quality would prove critical as the brand scaled globally: the hand-drawn warmth anchored a mass-produced product in individual experience.
                    </p>
                  </SectionHeading>
                </div>
                <EditorialImage
                  svg={IMG.scriptDetail}
                  png={IMG.scriptDetailPng}
                  alt={ALT.scriptDetail}
                  width={600}
                  height={600}
                  caption="Original editorial illustration showing Spencerian script letterform details for Logo Review analysis."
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
                  <SectionHeading kicker="02 · Color Strategy" title="The Psychology of Coke Red" id="color-strategy">
                    <p>
                      Coca-Cola Red (#F40009) has become so synonymous with the brand that James Sommerville, former VP of Global Design at Coca-Cola, called it the company's "second secret formula." This vivid, high-saturation red does more than identify—it triggers immediate psychological associations.
                    </p>
                    <p className="mt-4">
                      <strong>Energy and Excitement</strong> — Red, across cultures, signals vitality, passion, and action. Neuroscientific research demonstrates that red accelerates heart rate and captures attention faster than any cool color. For a beverage promising refreshment and uplift, red delivers immediate visual energy.
                    </p>
                    <p className="mt-4">
                      <strong>Appetite Stimulation</strong> — Color psychology consistently shows red increases appetite and food cravings. Restaurants and food brands use red strategically for this reason. Coca-Cola's red literally makes consumers thirsty.
                    </p>
                    <p className="mt-4">
                      <strong>Contrast and Recognition</strong> — The red-on-white (or white-on-red) combination creates maximum contrast. The white Spencerian script against the red background produces a high-impact focal point readable at any scale—from a 12-pixel favicon to a 40-foot billboard.
                    </p>
                  </SectionHeading>
                </div>
              </div>
            </section>

            <section aria-labelledby="typography" className="mb-16 md:mb-24">
              <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
                <div>
                  <SectionHeading kicker="03 · Typography" title="The Script That Became a Symbol" id="typography">
                    <p>
                      The Coca-Cola logo is not set in a font—it is hand-lettering, originally drawn by Frank Mason Robinson in 1886 using Spencerian script principles. This distinction matters critically: the logo was designed to spell "Coca-Cola" specifically, not to function as a complete alphabet.
                    </p>
                    <p className="mt-4">
                      Over decades, the script has been refined and strengthened but never fundamentally changed. Subtle adjustments improved consistency and reproduction quality, yet the essential character—those flowing "C"s, the rhythmic sweep of letters, the elegant swoop of the final "a"—remains intact from Robinson's original hand.
                    </p>
                    <p className="mt-4">
                      This continuity required discipline. In 1890, the company briefly experimented with a highly decorative "swirly" logo featuring heavy spirals and a "diamond" label style. This radical departure, laden with ornamental excess, was abandoned within a year. The failure of this experiment reinforced what Robinson understood instinctively: the script's power lay in its clarity, rhythm, and uncluttered flow.
                    </p>
                  </SectionHeading>
                </div>
                <div className="rounded-3xl border border-gray-200 bg-gray-50/70 p-8 md:p-10">
                  <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-[#F40009]" aria-hidden="true"><Type className="h-6 w-6 text-white" /></div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">Logo Type</p>
                  <p className="mt-2 text-4xl font-bold text-[#F40009]">Hand-lettered</p>
                  <p className="mt-1 text-sm text-gray-600">Spencerian Script (1886)</p>
                  <div className="my-7 h-px bg-gray-200" />
                  <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">Brand Colors</p>
                  <p className="mt-2 text-lg font-semibold text-gray-900">Red · White · Black</p>
                  <p className="mt-2 text-sm leading-6 text-gray-500">A restrained three-color palette that proves disciplined simplicity outperforms elaborate schemes.</p>
                </div>
              </div>
            </section>

            <section aria-labelledby="evolution" className="mb-16 md:mb-24">
              <SectionHeading kicker="04 · Historical Evolution" title="Consistency as Strategy" id="evolution">
                <p className="max-w-4xl">The Coca-Cola logo's history demonstrates evolution over revolution—gradual refinement rather than dramatic redesign. This stability is unprecedented. Most global brands redesign every 7-10 years to stay current. Coca-Cola's refusal to change signals confidence: the logo is not a design choice to be updated, but a heritage asset to be preserved.</p>
              </SectionHeading>
              <EditorialImage
                svg={IMG.evolution}
                png={IMG.evolutionPng}
                alt={ALT.evolution}
                width={1200}
                height={300}
                caption="Editorial reconstruction of key identity phases based on public brand-history references; not an official Coca-Cola brand asset."
                className="mt-8"
              />
              <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {EVOLUTION_MILESTONES.map(([period, text]) => (
                  <li key={period} className="rounded-2xl border border-gray-200 p-5">
                    <p className="text-sm font-bold text-[#F40009]">{period}</p>
                    <p className="mt-2 text-sm leading-6 text-gray-600">{text}</p>
                  </li>
                ))}
              </ol>
            </section>

            <section aria-labelledby="design-highlights" className="mb-16 md:mb-24">
              <SectionHeading kicker="05 · Design Highlights" title="Why This Logo Works" id="design-highlights">
                <p className="max-w-4xl">Several principles explain the Coca-Cola logo's extraordinary durability and recognition. These factors created a logo that transcends its medium. The Spencerian script, once just a handwriting style, became a symbol. Coca-Cola Red, once just a color, became a promise of refreshment and joy.</p>
              </SectionHeading>
              <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                {HIGHLIGHTS.map((highlight) => (
                  <div key={highlight.title} className="rounded-2xl border border-gray-200 p-6 transition-all hover:border-[#F40009]/35 hover:shadow-lg">
                    <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-[#F40009] to-[#ff4d5a]" aria-hidden="true"><highlight.icon className="h-5 w-5 text-white" /></div>
                    <h3 className="text-lg font-semibold text-gray-950">{highlight.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-gray-600">{highlight.text}</p>
                  </div>
                ))}
              </div>
            </section>

            <section aria-labelledby="applications" className="mb-16 md:mb-24">
              <SectionHeading kicker="06 · Application System" title="One identity across every customer touchpoint" id="applications">
                <p className="max-w-4xl">The Coca-Cola logo performs across product packaging, retail environments, digital platforms, and merchandise—maintaining recognition whether printed on a bottle, displayed on a billboard, or rendered as a mobile app icon.</p>
              </SectionHeading>
              <EditorialImage
                svg={IMG.applications}
                png={IMG.applicationsPng}
                alt={ALT.applications}
                width={1000}
                height={500}
                caption="Original editorial mockups created for Logo Review analysis; no Coca-Cola screenshots are reproduced."
                className="mt-8"
              />
            </section>
          </div>
        </article>

        <section aria-labelledby="brand-background" className="border-y border-gray-100 bg-gray-50">
          <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 sm:px-6 md:py-20 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14 lg:px-8">
            <div>
              <SectionHeading kicker="Brand Background" title="From Atlanta Pharmacy to Global Icon" id="brand-background">
                <p>
                  Coca-Cola was invented in 1886 by pharmacist John Stith Pemberton in Atlanta, Georgia, originally as Pemberton's French Wine Coca. When prohibition laws required a non-alcoholic version, Pemberton developed the Coca-Cola formula. Partner Frank Mason Robinson named the beverage and created its iconic Spencerian script logo.
                </p>
                <p className="mt-4">
                  Today, Coca-Cola operates in over 200 countries, serving 1.9 billion drinks daily, and ranks among the world's most valuable and recognized brands. The company pioneered global advertising, celebrity endorsements, and the "Share a Coke" campaign, demonstrating how consistent visual identity supports decades of marketing innovation.
                </p>
              </SectionHeading>
              <div className="mt-6 flex flex-wrap gap-3">
                <a href="https://www.coca-colacompany.com/about-us" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-xl bg-[#F40009] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#d00007]">
                  Company History <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
                <a href="https://www.coca-colacompany.com/news" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-xl border border-gray-300 bg-white px-4 py-2.5 text-sm font-semibold text-gray-700 transition-colors hover:border-[#F40009] hover:text-[#F40009]">
                  Latest News <ExternalLink className="h-4 w-4" aria-hidden="true" />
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
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#a80007] via-[#F40009] to-[#ff4d5a] px-6 py-14 text-center md:px-16 md:py-16">
              <div aria-hidden="true" className="absolute -left-20 -top-20 h-64 w-64 rounded-full bg-white/10 blur-3xl" />
              <div aria-hidden="true" className="absolute -bottom-20 -right-10 h-72 w-72 rounded-full bg-red-200/20 blur-3xl" />
              <div className="relative">
                <Maximize2 className="mx-auto mb-5 h-10 w-10 text-red-100" aria-hidden="true" />
                <h2 id="cta" className="text-balance text-2xl font-bold text-white md:text-3xl">Build a logo that stands the test of time</h2>
                <p className="mx-auto mt-4 max-w-2xl text-sm leading-6 text-red-50/90 md:text-base">Want a logo with 130+ years of consistency? Run your identity through a professional review, or continue exploring how leading food & beverage brands turn disciplined design decisions into global recognition.</p>
                <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                  <Link href="/tools/logo-analysis" className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 font-semibold text-[#F40009] shadow-lg transition-all hover:-translate-y-0.5 hover:shadow-xl">Analyze Your Logo <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
                  <Link href="/inspiration/food-beverage" className="inline-flex items-center gap-2 rounded-xl border border-white/40 px-6 py-3 font-semibold text-white transition-colors hover:bg-white/10">Explore Food & Beverage Logos</Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section aria-labelledby="related" className="border-t border-gray-100 bg-gray-50">
          <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 md:py-20 lg:px-8">
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#F40009]">Keep Exploring</p>
            <div className="mb-8 flex items-end justify-between gap-6">
              <h2 id="related" className="text-2xl font-bold tracking-tight text-gray-950 md:text-3xl">Related Logo Design Analyses</h2>
              <Link href="/inspiration/food-beverage" className="hidden items-center gap-1 text-sm font-semibold text-[#F40009] hover:text-[#d00007] sm:inline-flex">View all food & beverage logos <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {RELATED_LINKS.map((item) => (
                <Link key={item.name} href={item.href} className="group rounded-2xl border border-gray-200 bg-white p-5 transition-all hover:-translate-y-0.5 hover:border-[#F40009]/35 hover:shadow-lg">
                  <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-red-50" aria-hidden="true"><Palette className="h-5 w-5 text-[#F40009]" /></div>
                  <h3 className="font-semibold text-gray-950 transition-colors group-hover:text-[#F40009]">{item.name} Logo</h3>
                  <p className="mt-2 text-sm leading-6 text-gray-500">{item.note}</p>
                  <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#F40009]">Read analysis <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" /></span>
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

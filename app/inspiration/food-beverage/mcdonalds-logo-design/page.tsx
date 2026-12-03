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
  Zap,
} from "lucide-react";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";

const INDUSTRY = "Food & Beverage / Fast Food";
const STYLES = ["Modern", "Geometric"];
const COLORS = ["Yellow", "Red"];
const PAGE_URL = "https://logoreview.org/inspiration/food-beverage/mcdonalds-logo-design";

const IMG = {
  hero: "/images/inspiration/food-beverage/mcdonalds/mcdonalds-logo-hero.svg",
  heroPng: "/images/inspiration/food-beverage/mcdonalds/mcdonalds-logo-hero@2x.png",
  evolution: "/images/inspiration/food-beverage/mcdonalds/mcdonalds-logo-evolution.svg",
  evolutionPng: "/images/inspiration/food-beverage/mcdonalds/mcdonalds-logo-evolution@2x.png",
  scaling: "/images/inspiration/food-beverage/mcdonalds/mcdonalds-logo-scaling.svg",
  scalingPng: "/images/inspiration/food-beverage/mcdonalds/mcdonalds-logo-scaling@2x.png",
  geometric: "/images/inspiration/food-beverage/mcdonalds/mcdonalds-logo-geometric-details.png",
  geometricPng: "/images/inspiration/food-beverage/mcdonalds/mcdonalds-logo-geometric-details@2x.png",
};

const ALT = {
  hero: "McDonald's Golden Arches logo displayed in modern restaurant setting",
  evolution: "McDonald's logo evolution from Speedee mascot to modern golden arches",
  scaling: "McDonald's logo applications in signage, packaging, and advertising",
  geometric: "McDonald's golden arches geometric details showing parabolic curves and mathematical precision",
};

const SWATCHES = [
  { color: "#FFC72C", name: "McDonald's Yellow", note: "Happiness, warmth, appetite" },
  { color: "#DA291C", name: "McDonald's Red", note: "Energy, passion, urgency" },
  { color: "#000000", name: "Black", note: "Text and contrast" },
];

const BRAND_FACTS = [
  { label: "Founded", value: "1940 (restaurant) / 1955 (corporation)" },
  { label: "Founders", value: "Richard & Maurice McDonald; Ray Kroc (expansion)" },
  { label: "Headquarters", value: "Chicago, Illinois, USA" },
  { label: "Global Presence", value: "40,000+ locations in 100+ countries" },
];

const HIGHLIGHTS = [
  {
    icon: ScanSearch,
    title: "Recognition Without Words",
    text: "The golden arches have achieved the ultimate goal of logo design: instant global recognition without any text. A child in Tokyo, a driver in São Paulo, a pedestrian in Paris—all know the symbol instantly.",
  },
  {
    icon: MonitorSmartphone,
    title: "Architectural to Abstract",
    text: "Unlike most logos that begin as graphic designs, the golden arches started as physical architecture. The transition from building element to abstract symbol created a unique origin story no competitor can replicate.",
  },
  {
    icon: Zap,
    title: "Hunger Psychology",
    text: "Research suggests the golden M subconsciously triggers hunger associations. The brain connects the shape with memories of food, creating an immediate physiological response before conscious recognition.",
  },
  {
    icon: Palette,
    title: "Yellow-Red Color Mastery",
    text: "The yellow-red combination is psychology in action. Yellow stimulates happiness and appetite; red creates urgency and energy. Together, they say 'eat here, eat now' without a single word.",
  },
  {
    icon: Sparkles,
    title: "Simplification as Power",
    text: "From detailed mascot to pure geometric form—the journey of simplification demonstrates that recognition grows stronger as the symbol becomes simpler, not more complex.",
  },
  {
    icon: Users,
    title: "Cultural Icon Status",
    text: "The golden arches have transcended branding to become a cultural artifact. They represent not just a restaurant, but an era of American business, globalization, and mass-market design.",
  },
];

const EVOLUTION_MILESTONES = [
  ["1940", "McDonald's Bar-B-Q restaurant opens in San Bernardino, California. No formal logo yet—standard restaurant signage."],
  ["1948", "Speedee the chef mascot debuts. A winking, hamburger-headed character represents the fast-service concept."],
  ["1952-1962", "Architectural golden arches built into restaurants. Two yellow parabolic arches frame the building, forming an 'M' from certain angles."],
  ["1962", "Jim Schindler creates first graphic golden arches logo. The architectural elements become a flat brand symbol."],
  ["1968", "Logo simplifies to the single arch M-shape we recognize today. More abstract, more scalable, more memorable."],
  ["2006-2018", "Further refinement: cleaner geometry, bolder curves. Logo works in yellow-only or red background variants for maximum flexibility."],
];

const RELATED_LINKS = [
  { name: "Coca-Cola", href: "/inspiration/food-beverage/coca-cola-logo-design", note: "Compare how Spencerian script achieved 130 years of recognition" },
  { name: "Starbucks", href: "/inspiration/food-beverage/starbucks-logo-design", note: "Discover how the siren symbol evolved through simplification" },
  { name: "Food & Beverage", href: "/inspiration/food-beverage", note: "Browse more iconic restaurant and fast food logos" },
];

export const metadata: Metadata = {
  title: "McDonald's Logo Design Analysis - Golden Arches Icon | Logo Review",
  description:
    "McDonald's logo design: The iconic golden arches, yellow-red color psychology, and 60-year brand evolution. Discover the story behind the world's most recognized fast food symbol.",
  keywords: ["mcdonalds logo", "golden arches", "fast food logo", "yellow logo", "m logo", "mcdonalds logo design"],
  alternates: { canonical: PAGE_URL },
  openGraph: {
    type: "article",
    locale: "en_US",
    url: PAGE_URL,
    siteName: "Logo Review",
    title: "McDonald's Logo Design Analysis - Golden Arches Icon | Logo Review",
    description:
      "McDonald's logo design: The iconic golden arches, yellow-red color psychology, and 60-year brand evolution. Discover the story behind the world's most recognized fast food symbol.",
    images: [{ url: IMG.heroPng, width: 1200, height: 630, alt: ALT.hero }],
  },
  twitter: {
    card: "summary_large_image",
    title: "McDonald's Logo Design Analysis - Golden Arches Icon | Logo Review",
    description: "The iconic golden arches, yellow-red color psychology, and 60-year brand evolution.",
    images: [IMG.heroPng],
  },
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "McDonald's Logo Design Analysis - Golden Arches Icon | Logo Review",
  description:
    "McDonald's logo design: The iconic golden arches, yellow-red color psychology, and 60-year brand evolution.",
  image: [`https://logoreview.org${IMG.heroPng}`],
  author: { "@type": "Organization", name: "Logo Review", url: "https://logoreview.org" },
  publisher: { "@type": "Organization", name: "Logo Review", url: "https://logoreview.org" },
  about: "McDonald's logo design",
  keywords: "mcdonalds logo, golden arches, fast food logo, yellow logo, m logo, mcdonalds logo design",
  mainEntityOfPage: PAGE_URL,
};

function SectionHeading({ kicker, title, id, children }: { kicker: string; title: string; id: string; children?: ReactNode }) {
  return (
    <div className="mb-6">
      <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#FFC72C]">{kicker}</p>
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
          className="h-auto w-full rounded-2xl border border-yellow-100 bg-white shadow-[0_20px_60px_-30px_rgba(255,199,44,0.35)]"
        />
      </picture>
      <figcaption className="mt-3 text-xs leading-5 text-gray-500">{caption}</figcaption>
    </figure>
  );
}

export default function McDonaldsLogoPage() {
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
              <span aria-current="page" className="font-medium text-gray-900">McDonald's</span>
            </nav>
          </div>
        </div>

        <section className="relative overflow-hidden bg-gradient-to-br from-[#DA291C] via-[#E63946] to-[#FF6B6B]">
          <div aria-hidden="true" className="absolute -right-24 -top-28 h-96 w-96 rounded-full bg-[#FFC72C]/20 blur-3xl" />
          <div aria-hidden="true" className="absolute -bottom-36 -left-24 h-[30rem] w-[30rem] rounded-full bg-[#FFC72C]/15 blur-3xl" />
          <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 md:py-20 lg:px-8 lg:py-24">
            <div className="grid items-center gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:gap-14">
              <div className="text-center lg:text-left">
                <p className="mb-4 text-xs font-semibold uppercase tracking-[0.22em] text-yellow-100">Brand identity breakdown</p>
                <h1 className="text-balance text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
                  McDonald's Logo Analysis: The Golden Arches
                </h1>
                <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-red-50/95 lg:mx-0">
                  The iconic golden arches, yellow-red color psychology, and 60-year brand evolution. Discover the story behind the world's most recognized fast food symbol.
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
                caption="Original editorial illustration for Logo Review; no official McDonald's source files or third-party screenshots are reproduced."
              />
            </div>
          </div>
        </section>

        <section aria-label="McDonald's brand summary" className="border-b border-gray-100 bg-white">
          <div className="mx-auto max-w-7xl px-4 py-9 sm:px-6 lg:px-8">
            <dl className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div className="rounded-2xl border border-gray-200 bg-gray-50/70 p-5">
                <dt className="text-xs font-semibold uppercase tracking-wider text-gray-500">Industry</dt>
                <dd className="mt-2 text-lg font-semibold text-gray-950">{INDUSTRY}</dd>
                <p className="mt-1 text-sm text-gray-500">Global fast food leader serving 69 million customers daily</p>
              </div>
              <div className="rounded-2xl border border-gray-200 bg-gray-50/70 p-5">
                <dt className="text-xs font-semibold uppercase tracking-wider text-gray-500">Style</dt>
                <dd className="mt-2 flex flex-wrap gap-2">
                  {STYLES.map((style) => <span key={style} className="rounded-full bg-[#FFC72C]/20 px-3 py-1 text-sm font-medium text-[#DA291C]">{style}</span>)}
                </dd>
                <p className="mt-2 text-sm text-gray-500">Clean geometric form derived from architectural elements</p>
              </div>
              <div className="rounded-2xl border border-gray-200 bg-gray-50/70 p-5">
                <dt className="text-xs font-semibold uppercase tracking-wider text-gray-500">Color</dt>
                <dd className="mt-2 flex items-center gap-2">
                  <span className="h-5 w-5 rounded-full bg-[#FFC72C] ring-2 ring-white" aria-hidden="true" />
                  <span className="h-5 w-5 rounded-full bg-[#DA291C] ring-2 ring-white" aria-hidden="true" />
                  <span className="ml-1 text-sm font-medium text-gray-900">Yellow · Red</span>
                </dd>
                <p className="mt-2 text-sm text-gray-500">Yellow-red combination triggers appetite and urgency</p>
              </div>
            </dl>
          </div>
        </section>

        <article className="bg-white">
          <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 md:py-20 lg:px-8">
            <section aria-labelledby="design-philosophy" className="mb-16 md:mb-24">
              <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
                <div>
                  <SectionHeading kicker="01 · Design Philosophy" title="From Architecture to Icon" id="design-philosophy">
                    <p>
                      The golden arches are the rare logo that began not as a drawing, but as a building. In 1952, Richard and Maurice McDonald commissioned architect Stanley Clark Meston to design a restaurant that would stand out on American highways. His solution: two 25-foot yellow parabolic arches flanking the structure—one at each end of the building.
                    </p>
                    <p className="mt-4">
                      From certain angles, those arches formed an 'M' shape. It wasn't intentional design—it was geometry. But Ray Kroc, who acquired McDonald's in 1961, recognized the potential. In 1962, Jim Schindler, McDonald's head of engineering and construction, transformed the three-dimensional arches into a flat logo. The architectural became graphic. The building became a brand.
                    </p>
                    <p className="mt-4">
                      This origin story explains the logo's unique character. Unlike abstract symbols invented in design studios, the golden arches carry the DNA of physical space, of roadside America, of the drive-in era. The curves aren't arbitrary—they're the mathematical parabolas of mid-century engineering, preserved in graphic form.
                    </p>
                  </SectionHeading>
                </div>
                <EditorialImage
                  svg={IMG.geometric}
                  png={IMG.geometricPng}
                  alt={ALT.geometric}
                  width={600}
                  height={600}
                  caption="Geometric analysis of the golden arches: parabolic curves derived from architectural engineering principles. Editorial illustration for Logo Review."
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
                  <SectionHeading kicker="02 · Color Strategy" title="The Psychology of Yellow and Red" id="color-strategy">
                    <p>
                      McDonald's yellow-red combination is perhaps the most studied fast food color scheme in the world. Each color was selected not for aesthetic preference, but for measurable psychological impact.
                    </p>
                    <p className="mt-4">
                      <strong>McDonald's Yellow (#FFC72C)</strong> — Yellow, across cultures, signals happiness, sunshine, and optimism. But in food branding, it serves a more specific function: appetite stimulation. Yellow triggers salivary response. Combined with the warm glow of restaurant lighting, it makes customers hungry before they've ordered.
                    </p>
                    <p className="mt-4">
                      <strong>McDonald's Red (#DA291C)</strong> — Red creates urgency. It raises heart rate, captures attention faster than any other color, and triggers impulse behavior. For a fast food restaurant, red says 'act now'—the perfect message for quick-service dining.
                    </p>
                    <p className="mt-4">
                      <strong>The Combination</strong> — Yellow and red together create what psychologists call 'attentional capture.' The high contrast and warm palette are impossible to ignore on a cluttered highway or a busy street. The colors work at any scale: a roadside billboard, a drive-thru menu board, a smartphone app icon.
                    </p>
                  </SectionHeading>
                </div>
              </div>
            </section>

            <section aria-labelledby="typography" className="mb-16 md:mb-24">
              <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
                <div>
                  <SectionHeading kicker="03 · Typography" title="The Wordmark That Supports the Symbol" id="typography">
                    <p>
                      Unlike Coca-Cola, where the wordmark IS the logo, or Starbucks, where text disappeared entirely, McDonald's occupies a middle position. The 'McDonald's' wordmark accompanies the golden arches, but the arches alone carry the brand.
                    </p>
                    <p className="mt-4">
                      The typography is deliberately utilitarian: bold sans-serif, all caps, straightforward. It doesn't compete with the symbol. When the arches appear without text—a store sign, a mobile app icon—nothing is lost. When the wordmark appears alone (receipts, legal documents), it functions clearly but carries less emotional weight.
                    </p>
                    <p className="mt-4">
                      This hierarchy—symbol first, wordmark second—reflects modern brand architecture. As screens shrink and attention fragments, symbols scale in ways text cannot. The golden M works at 16 pixels; the wordmark does not.
                    </p>
                  </SectionHeading>
                </div>
                <div className="rounded-3xl border border-gray-200 bg-gray-50/70 p-8 md:p-10">
                  <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-[#FFC72C]" aria-hidden="true"><Zap className="h-6 w-6 text-[#DA291C]" /></div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">Logo Type</p>
                  <p className="mt-2 text-4xl font-bold text-[#FFC72C]">Geometric Symbol</p>
                  <p className="mt-1 text-sm text-gray-600">Derived from architectural parabolas (1962)</p>
                  <div className="my-7 h-px bg-gray-200" />
                  <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">Brand Colors</p>
                  <p className="mt-2 text-lg font-semibold text-gray-900">Yellow · Red · Black</p>
                  <p className="mt-2 text-sm leading-6 text-gray-500">A high-impact fast food palette engineered for appetite stimulation and urgency.</p>
                </div>
              </div>
            </section>

            <section aria-labelledby="evolution" className="mb-16 md:mb-24">
              <SectionHeading kicker="04 · Historical Evolution" title="From Speedee to Symbol" id="evolution">
                <p className="max-w-4xl">McDonald's logo evolution tells the story of American branding itself: from mascot-based illustration to pure geometric abstraction. The journey spans three distinct eras—character, architecture, and symbol—each representing a different philosophy of brand identity.</p>
              </SectionHeading>
              <EditorialImage
                svg={IMG.evolution}
                png={IMG.evolutionPng}
                alt={ALT.evolution}
                width={1200}
                height={300}
                caption="Editorial reconstruction of key identity phases based on public brand-history references; not an official McDonald's brand asset."
                className="mt-8"
              />
              <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {EVOLUTION_MILESTONES.map(([period, text]) => (
                  <li key={period} className="rounded-2xl border border-gray-200 p-5">
                    <p className="text-sm font-bold text-[#DA291C]">{period}</p>
                    <p className="mt-2 text-sm leading-6 text-gray-600">{text}</p>
                  </li>
                ))}
              </ol>
            </section>

            <section aria-labelledby="design-highlights" className="mb-16 md:mb-24">
              <SectionHeading kicker="05 · Design Highlights" title="Why the Golden Arches Work" id="design-highlights">
                <p className="max-w-4xl">Six principles explain the extraordinary durability and recognition of the McDonald's logo. These factors created a symbol that transcends its fast food origins to become a global cultural artifact.</p>
              </SectionHeading>
              <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                {HIGHLIGHTS.map((highlight) => (
                  <div key={highlight.title} className="rounded-2xl border border-gray-200 p-6 transition-all hover:border-[#FFC72C]/35 hover:shadow-lg">
                    <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-[#FFC72C] to-[#FFB84D]" aria-hidden="true"><highlight.icon className="h-5 w-5 text-[#DA291C]" /></div>
                    <h3 className="text-lg font-semibold text-gray-950">{highlight.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-gray-600">{highlight.text}</p>
                  </div>
                ))}
              </div>
            </section>

            <section aria-labelledby="applications" className="mb-16 md:mb-24">
              <SectionHeading kicker="06 · Application System" title="One symbol, infinite contexts" id="applications">
                <p className="max-w-4xl">The golden arches perform across restaurant signage, product packaging, digital platforms, and global advertising—maintaining instant recognition whether displayed on a highway billboard, printed on a fry container, or rendered as a mobile app icon.</p>
              </SectionHeading>
              <EditorialImage
                svg={IMG.scaling}
                png={IMG.scalingPng}
                alt={ALT.scaling}
                width={1000}
                height={500}
                caption="Original editorial mockups created for Logo Review analysis; no McDonald's screenshots are reproduced."
                className="mt-8"
              />
            </section>
          </div>
        </article>

        <section aria-labelledby="brand-background" className="border-y border-gray-100 bg-gray-50">
          <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 sm:px-6 md:py-20 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14 lg:px-8">
            <div>
              <SectionHeading kicker="Brand Background" title="From California Drive-In to Global Empire" id="brand-background">
                <p>
                  McDonald's began in 1940 when brothers Richard and Maurice McDonald opened a barbecue restaurant in San Bernardino, California. By 1948, they had reorganized around their most efficient operation: hamburgers. The 'Speedee Service System' pioneered fast-food preparation, setting the template for the entire industry.
                </p>
                <p className="mt-4">
                  Ray Kroc, a milkshake machine salesman, visited the restaurant in 1954 and saw the future of American dining. He partnered with the brothers, opening his first McDonald's in Des Plaines, Illinois in 1955, and eventually acquired the company in 1961. Today, McDonald's serves 69 million customers daily across 40,000+ locations worldwide, generating over $25 billion in annual revenue and representing one of the most recognized brands in human history.
                </p>
              </SectionHeading>
              <div className="mt-6 flex flex-wrap gap-3">
                <a href="https://corporate.mcdonalds.com/corporate-mcdonalds.html" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-xl bg-[#DA291C] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#b8231a]">
                  Company History <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
                <a href="https://www.mcdonalds.com/us/en-us/about-our-food.html" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-xl border border-gray-300 bg-white px-4 py-2.5 text-sm font-semibold text-gray-700 transition-colors hover:border-[#FFC72C] hover:text-[#DA291C]">
                  Our Food <ExternalLink className="h-4 w-4" aria-hidden="true" />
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
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#DA291C] via-[#E63946] to-[#FF6B6B] px-6 py-14 text-center md:px-16 md:py-16">
              <div aria-hidden="true" className="absolute -left-20 -top-20 h-64 w-64 rounded-full bg-[#FFC72C]/15 blur-3xl" />
              <div aria-hidden="true" className="absolute -bottom-20 -right-10 h-72 w-72 rounded-full bg-yellow-200/10 blur-3xl" />
              <div className="relative">
                <Maximize2 className="mx-auto mb-5 h-10 w-10 text-yellow-100" aria-hidden="true" />
                <h2 id="cta" className="text-balance text-2xl font-bold text-white md:text-3xl">Build a logo that's instantly recognizable worldwide</h2>
                <p className="mx-auto mt-4 max-w-2xl text-sm leading-6 text-red-50/90 md:text-base">Want a logo that works without words? Learn from McDonald's golden arches and create your own iconic brand symbol. Run your identity through a professional review or explore more fast food branding insights.</p>
                <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                  <Link href="/tools/logo-analysis" className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 font-semibold text-[#DA291C] shadow-lg transition-all hover:-translate-y-0.5 hover:shadow-xl">Analyze Your Logo <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
                  <Link href="/inspiration/food-beverage" className="inline-flex items-center gap-2 rounded-xl border border-white/40 px-6 py-3 font-semibold text-white transition-colors hover:bg-white/10">Explore Food & Beverage Logos</Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section aria-labelledby="related" className="border-t border-gray-100 bg-gray-50">
          <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 md:py-20 lg:px-8">
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#DA291C]">Keep Exploring</p>
            <div className="mb-8 flex items-end justify-between gap-6">
              <h2 id="related" className="text-2xl font-bold tracking-tight text-gray-950 md:text-3xl">Related Logo Design Analyses</h2>
              <Link href="/inspiration/food-beverage" className="hidden items-center gap-1 text-sm font-semibold text-[#DA291C] hover:text-[#b8231a] sm:inline-flex">View all food & beverage logos <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {RELATED_LINKS.map((item) => (
                <Link key={item.name} href={item.href} className="group rounded-2xl border border-gray-200 bg-white p-5 transition-all hover:-translate-y-0.5 hover:border-[#FFC72C]/35 hover:shadow-lg">
                  <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-red-50" aria-hidden="true"><Palette className="h-5 w-5 text-[#DA291C]" /></div>
                  <h3 className="font-semibold text-gray-950 transition-colors group-hover:text-[#DA291C]">{item.name} Logo</h3>
                  <p className="mt-2 text-sm leading-6 text-gray-500">{item.note}</p>
                  <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#DA291C]">Read analysis <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" /></span>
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

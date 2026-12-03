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
  Leaf,
} from "lucide-react";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";

const INDUSTRY = "Food & Beverage / Fast-Casual Mexican";
const STYLES = ["Modern", "Minimalist"];
const COLORS = ["Brown", "White"];
const PAGE_URL = "https://logoreview.org/inspiration/food-beverage/chipotle-logo-design";

const IMG = {
  hero: "/images/inspiration/food-beverage/chipotle/chipotle-logo-hero.png",
  heroPng: "/images/inspiration/food-beverage/chipotle/chipotle-logo-hero@2x.png",
  evolution: "/images/inspiration/food-beverage/chipotle/chipotle-logo-evolution.png",
  evolutionPng: "/images/inspiration/food-beverage/chipotle/chipotle-logo-evolution@2x.png",
  applications: "/images/inspiration/food-beverage/chipotle/chipotle-logo-applications.png",
  applicationsPng: "/images/inspiration/food-beverage/chipotle/chipotle-logo-applications@2x.png",
  colors: "/images/inspiration/food-beverage/chipotle/chipotle-logo-colors.png",
  colorsPng: "/images/inspiration/food-beverage/chipotle/chipotle-logo-colors@2x.png",
};

const ALT = {
  hero: "Chipotle logo featuring a stylized chili pepper in earthy brown circular badge",
  evolution: "Chipotle logo evolution from 1993 wordmark to modern pepper badge design",
  applications: "Chipotle logo applications on storefront signage, packaging, and digital platforms",
  colors: "Chipotle brand color palette with brown, red, and white specifications",
};

const SWATCHES = [
  { color: "#8B4513", name: "Chipotle Brown", note: "Earth, nature, authenticity" },
  { color: "#C8102E", name: "Accent Red", note: "Warmth, appetite, energy" },
  { color: "#FFFFFF", name: "White", note: "Contrast and clarity" },
];

const BRAND_FACTS = [
  { label: "Founded", value: "1993" },
  { label: "Founder", value: "Steve Ells" },
  { label: "Headquarters", value: "Newport Beach, California, USA" },
  { label: "Global Presence", value: "3,000+ restaurants across 5 countries" },
];

const HIGHLIGHTS = [
  {
    icon: ScanSearch,
    title: "Instant Category Identification",
    text: "The chili pepper immediately communicates \"Mexican food\" to global audiences, regardless of language. It's a visual shorthand that transcends borders and cultural barriers.",
  },
  {
    icon: MonitorSmartphone,
    title: "Scalability at Any Size",
    text: "The simple shapes work at billboard scale and app-icon size without losing detail. From building signage to smartphone screens, the pepper icon remains crisp and recognizable.",
  },
  {
    icon: Zap,
    title: "Differentiation Through Color",
    text: "The brown palette stands apart from the red/yellow fast-food mainstream, signaling premium positioning and quality ingredients in a category dominated by artificial colors.",
  },
  {
    icon: Leaf,
    title: "Authenticity Narrative",
    text: "Every element—pepper icon, earthy colors, bold typography—supports the \"real food\" narrative. The logo doesn't just identify the brand; it embodies the \"Food with Integrity\" philosophy.",
  },
  {
    icon: Sparkles,
    title: "Memorable Silhouette",
    text: "The circular badge with centered pepper creates a strong, unique silhouette. The logo's restraint is its power—it's built to last, simple enough to remain relevant, specific enough to own.",
  },
  {
    icon: Users,
    title: "Cultural Revolution Marker",
    text: "The Chipotle logo is more than visual identity—it's a marker of industry transformation. It represents the invention of fast-casual dining, a space between fast food and sit-down restaurants.",
  },
];

const EVOLUTION_MILESTONES = [
  ["1993", "Humble Beginnings — When Steve Ells opened the first Chipotle in Denver, Colorado, the logo was pure utility—a simple sans-serif wordmark with \"Mexican Grill\" beneath. It matched the restaurant's industrial aesthetic."],
  ["Late 1990s", "The Pepper Emerges — As Chipotle expanded beyond Colorado, the brand introduced the chili pepper icon and refined the typeface to a friendlier, rounded style. This was the strategic pivot point—shifting from generic restaurant to recognizable brand."],
  ["2009", "The Modern Badge — The most significant redesign introduced the circular badge format: concentric rings framing the pepper icon, with the wordmark integrated into the design. This version established the visual identity that persists today."],
  ["Present", "Simplified for Digital — Recent refinements have stripped away complexity, flattening the three-dimensional effects and streamlining the pepper icon to its essential form. This minimalist approach ensures crisp display at small sizes."],
];

const RELATED_LINKS = [
  { name: "Subway Logo", href: "/inspiration/food-beverage/subway-logo-design", note: "Fast-casual competitor with different brand approach" },
  { name: "Dunkin' Logo", href: "/inspiration/food-beverage/dunkin-logo-design", note: "Modern fast-food brand evolution" },
  { name: "Minimalist Style", href: "/inspiration/style/minimalist", note: "Deep dive into minimalist design principles" },
];

export const metadata: Metadata = {
  title: 'Chipotle Logo Analysis - Mexican Chili Pepper Identity',
  description: 'Chipotle logo analysis: the iconic chili pepper, earthy brown color psychology, and modern Mexican grill branding. Discover the fast-casual revolution story.',
  keywords: ['chipotle logo', 'chili pepper logo', 'mexican logo', 'brown logo', 'fast casual logo', 'chipotle design'],
  alternates: { canonical: PAGE_URL },
  openGraph: {
    type: "article",
    locale: "en_US",
    url: PAGE_URL,
    siteName: "Logo Review",
    title: "Chipotle Logo Design Analysis - Mexican Chili Pepper Identity | Logo Review",
    description:
      "Chipotle logo design: The iconic chili pepper, earthy brown color psychology, and modern Mexican grill branding.",
    images: [{ url: IMG.heroPng, width: 1200, height: 630, alt: ALT.hero }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Chipotle Logo Design Analysis - Mexican Chili Pepper Identity | Logo Review",
    description: "The iconic chili pepper, earthy brown color psychology, and fast-casual revolution.",
    images: [IMG.heroPng],
  },
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Chipotle Logo Design Analysis - Mexican Chili Pepper Identity | Logo Review",
  description:
    "Chipotle logo design: The iconic chili pepper, earthy brown color psychology, and modern Mexican grill branding.",
  image: [`https://logoreview.org${IMG.heroPng}`],
  author: { "@type": "Organization", name: "Logo Review", url: "https://logoreview.org" },
  publisher: { "@type": "Organization", name: "Logo Review", url: "https://logoreview.org" },
  about: "Chipotle logo design",
  keywords: "chipotle logo, chili pepper logo, mexican logo, brown logo, fast casual logo, chipotle logo design",
  mainEntityOfPage: PAGE_URL,
};

function SectionHeading({ kicker, title, id, children }: { kicker: string; title: string; id: string; children?: ReactNode }) {
  return (
    <div className="mb-6">
      <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#8B4513]">{kicker}</p>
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
          className="h-auto w-full rounded-2xl border border-amber-100 bg-white shadow-[0_20px_60px_-30px_rgba(139,69,19,0.35)]"
        />
      </picture>
      <figcaption className="mt-3 text-xs leading-5 text-gray-500">{caption}</figcaption>
    </figure>
  );
}

export default function ChipotleLogoPage() {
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
              <span aria-current="page" className="font-medium text-gray-900">Chipotle</span>
            </nav>
          </div>
        </div>

        <section className="relative overflow-hidden bg-gradient-to-br from-[#8B4513] via-[#A0522D] to-[#CD853F]">
          <div aria-hidden="true" className="absolute -right-24 -top-28 h-96 w-96 rounded-full bg-[#C8102E]/20 blur-3xl" />
          <div aria-hidden="true" className="absolute -bottom-36 -left-24 h-[30rem] w-[30rem] rounded-full bg-[#C8102E]/15 blur-3xl" />
          <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 md:py-20 lg:px-8 lg:py-24">
            <div className="grid items-center gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:gap-14">
              <div className="text-center lg:text-left">
                <p className="mb-4 text-xs font-semibold uppercase tracking-[0.22em] text-amber-100">Brand identity breakdown</p>
                <h1 className="text-balance text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
                  Chipotle Logo Analysis: The Chili Pepper Revolution
                </h1>
                <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-amber-50/95 lg:mx-0">
                  The iconic chili pepper, earthy brown color psychology, and modern Mexican grill branding. Discover the story behind the fast-casual revolution.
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
                caption="Original editorial illustration for Logo Review; no official Chipotle source files or third-party screenshots are reproduced."
              />
            </div>
          </div>
        </section>

        <section aria-label="Chipotle brand summary" className="border-b border-gray-100 bg-white">
          <div className="mx-auto max-w-7xl px-4 py-9 sm:px-6 lg:px-8">
            <dl className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div className="rounded-2xl border border-gray-200 bg-gray-50/70 p-5">
                <dt className="text-xs font-semibold uppercase tracking-wider text-gray-500">Industry</dt>
                <dd className="mt-2 text-lg font-semibold text-gray-950">{INDUSTRY}</dd>
                <p className="mt-1 text-sm text-gray-500">Fast-casual Mexican grill with global presence</p>
              </div>
              <div className="rounded-2xl border border-gray-200 bg-gray-50/70 p-5">
                <dt className="text-xs font-semibold uppercase tracking-wider text-gray-500">Style</dt>
                <dd className="mt-2 flex flex-wrap gap-2">
                  {STYLES.map((style) => <span key={style} className="rounded-full bg-[#8B4513]/20 px-3 py-1 text-sm font-medium text-[#8B4513]">{style}</span>)}
                </dd>
                <p className="mt-2 text-sm text-gray-500">Minimalist design grounded in authentic values</p>
              </div>
              <div className="rounded-2xl border border-gray-200 bg-gray-50/70 p-5">
                <dt className="text-xs font-semibold uppercase tracking-wider text-gray-500">Color</dt>
                <dd className="mt-2 flex items-center gap-2">
                  <span className="h-5 w-5 rounded-full bg-[#8B4513] ring-2 ring-white" aria-hidden="true" />
                  <span className="h-5 w-5 rounded-full bg-[#C8102E] ring-2 ring-white" aria-hidden="true" />
                  <span className="ml-1 text-sm font-medium text-gray-900">Brown · Red</span>
                </dd>
                <p className="mt-2 text-sm text-gray-500">Earthy palette signaling authenticity and quality</p>
              </div>
            </dl>
          </div>
        </section>

        <article className="bg-white">
          <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 md:py-20 lg:px-8">
            <section aria-labelledby="design-philosophy" className="mb-16 md:mb-24">
              <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
                <div>
                  <SectionHeading kicker="01 · Design Philosophy" title="The Chili Pepper as Cultural Symbol" id="design-philosophy">
                    <p>
                      The Chipotle logo's most distinctive element—a stylized chili pepper enclosed within a circular badge—is a masterclass in meaningful minimalism. This isn't arbitrary decoration; it's the visual embodiment of the brand's very name.
                    </p>
                    <p className="mt-4">
                      "Chipotle" refers to a smoked, dried jalapeño pepper, a staple ingredient in Mexican cuisine that delivers deep, complex heat rather than mere spice. By choosing this specific pepper as its icon, Chipotle immediately communicates its culinary identity: authentic Mexican flavors, bold taste profiles, and respect for traditional ingredients.
                    </p>
                    <p className="mt-4">
                      The pepper icon works on multiple levels. It signals "spice" to the uninitiated, instantly positioning Chipotle within the Mexican food category. For those who understand the word's meaning, it reveals depth—the slow-smoking process, the patience required to create chipotle peppers, the artisanal approach that distinguishes fast-casual from fast food. This duality (accessible yet knowledgeable) defines Chipotle's brand positioning.
                    </p>
                  </SectionHeading>
                </div>
                <EditorialImage
                  svg={IMG.colors}
                  png={IMG.colorsPng}
                  alt={ALT.colors}
                  width={600}
                  height={200}
                  caption="Chipotle brand color palette showing the earthy brown primary and red accent colors. Editorial illustration for Logo Review."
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
                  <SectionHeading kicker="02 · Color Psychology" title="Earthy Brown as Brand Signature" id="color-psychology">
                    <p>
                      While many fast-food chains default to red and yellow (the classic appetite-stimulating combo), Chipotle made a bold strategic choice: earthy brown as its primary brand color. This decision transforms the logo from mere identifier to brand manifesto.
                    </p>
                    <p className="mt-4">
                      <strong>Brown</strong> carries powerful associations: earth, nature, authenticity, warmth, organic quality. In a food industry dominated by artificial colors and processed ingredients, brown signals "real." It evokes soil and farming, aligning perfectly with Chipotle's "Food with Integrity" philosophy—their commitment to responsibly raised meats, locally sourced produce, and sustainable practices.
                    </p>
                    <p className="mt-4">
                      <strong>Secondary Red Accents</strong> (in some applications) add warmth and appetite stimulation without overwhelming the grounded, naturalistic palette. This restrained color story separates Chipotle from competitors like Taco Bell (bright purple and pink) or Qdoba (energetic flames), positioning it as the sophisticated choice in fast-casual Mexican.
                    </p>
                  </SectionHeading>
                </div>
              </div>
            </section>

            <section aria-labelledby="typography" className="mb-16 md:mb-24">
              <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
                <div>
                  <SectionHeading kicker="03 · Typography" title="Bold Sans-Serif Confidence" id="typography">
                    <p>
                      The wordmark "CHIPOTLE" uses a custom sans-serif typeface with several deliberate characteristics:
                    </p>
                    <ul className="mt-4 space-y-3 text-gray-600">
                      <li><strong>All-uppercase letterforms</strong> communicate authority and confidence, establishing presence without aggression</li>
                      <li><strong>Bold stroke weight</strong> ensures legibility at any scale, from building signage to mobile app icons</li>
                      <li><strong>Wide letter spacing</strong> creates breathing room, reinforcing the brand's relaxed, approachable atmosphere</li>
                      <li><strong>Slight rounding on corners</strong> softens the geometry, adding friendliness without sacrificing strength</li>
                    </ul>
                    <p className="mt-4">
                      This typography choice supports Chipotle's positioning as "elevated fast food." It's clean enough for modern sensibilities, bold enough for quick recognition, yet avoids the playfulness of traditional fast-food branding. The absence of serifs signals contemporary, while the custom drawing prevents it from feeling generic.
                    </p>
                  </SectionHeading>
                </div>
                <div className="rounded-3xl border border-gray-200 bg-gray-50/70 p-8 md:p-10">
                  <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-[#8B4513]" aria-hidden="true"><Zap className="h-6 w-6 text-white" /></div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">Logo Type</p>
                  <p className="mt-2 text-4xl font-bold text-[#8B4513]">Wordmark + Icon</p>
                  <p className="mt-1 text-sm text-gray-600">Typography-driven with pepper symbol</p>
                  <div className="my-7 h-px bg-gray-200" />
                  <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">Typeface</p>
                  <p className="mt-2 text-lg font-semibold text-gray-900">Custom Sans-Serif</p>
                  <p className="mt-2 text-sm leading-6 text-gray-500">Bold, rounded sans-serif with wide spacing for contemporary appeal.</p>
                </div>
              </div>
            </section>

            <section aria-labelledby="evolution" className="mb-16 md:mb-24">
              <SectionHeading kicker="04 · Historical Evolution" title="From Functional to Iconic" id="evolution">
                <p className="max-w-4xl">Chipotle's logo evolution tells a story of strategic refinement: from simple utility to iconic symbol. Each iteration added meaning while maintaining simplicity, creating a visual identity that grows stronger with time.</p>
              </SectionHeading>
              <EditorialImage
                svg={IMG.evolution}
                png={IMG.evolutionPng}
                alt={ALT.evolution}
                width={1200}
                height={300}
                caption="Editorial reconstruction of key identity phases based on public brand-history references; not an official Chipotle brand asset."
                className="mt-8"
              />
              <ol className="mt-8 grid gap-4 sm:grid-cols-2">
                {EVOLUTION_MILESTONES.map(([period, text]) => (
                  <li key={period} className="rounded-2xl border border-gray-200 p-5">
                    <p className="text-sm font-bold text-[#8B4513]">{period}</p>
                    <p className="mt-2 text-sm leading-6 text-gray-600">{text}</p>
                  </li>
                ))}
              </ol>
            </section>

            <section aria-labelledby="design-highlights" className="mb-16 md:mb-24">
              <SectionHeading kicker="05 · Design Highlights" title="Why the Chipotle Logo Works" id="design-highlights">
                <p className="max-w-4xl">Six principles explain the extraordinary recognition and adaptability of the Chipotle logo. These factors created an identity that transcends simple branding to become a cultural marker of the fast-casual dining revolution.</p>
              </SectionHeading>
              <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                {HIGHLIGHTS.map((highlight) => (
                  <div key={highlight.title} className="rounded-2xl border border-gray-200 p-6 transition-all hover:border-[#8B4513]/35 hover:shadow-lg">
                    <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-[#8B4513] to-[#CD853F]" aria-hidden="true"><highlight.icon className="h-5 w-5 text-white" /></div>
                    <h3 className="text-lg font-semibold text-gray-950">{highlight.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-gray-600">{highlight.text}</p>
                  </div>
                ))}
              </div>
            </section>

            <section aria-labelledby="applications" className="mb-16 md:mb-24">
              <SectionHeading kicker="06 · Application System" title="One badge, infinite applications" id="applications">
                <p className="max-w-4xl">The Chipotle logo performs across storefronts, packaging, mobile apps, and merchandise—maintaining instant recognition whether displayed on a restaurant exterior or a smartphone screen.</p>
              </SectionHeading>
              <EditorialImage
                svg={IMG.applications}
                png={IMG.applicationsPng}
                alt={ALT.applications}
                width={1000}
                height={500}
                caption="Original editorial mockups created for Logo Review analysis; no Chipotle screenshots are reproduced."
                className="mt-8"
              />
            </section>
          </div>
        </article>

        <section aria-labelledby="brand-background" className="border-y border-gray-100 bg-gray-50">
          <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 sm:px-6 md:py-20 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14 lg:px-8">
            <div>
              <SectionHeading kicker="Brand Background" title="From Single Burrito Shop to Fast-Casual Pioneer" id="brand-background">
                <p>
                  Founded in 1993 by classically trained chef Steve Ells in Denver, Colorado, Chipotle Mexican Grill began as a single burrito shop with an unconventional vision: fast food convenience with restaurant-quality ingredients. Ells' original plan was to earn enough capital to open a fine-dining establishment. Instead, Chipotle's success launched an industry category.
                </p>
                <p className="mt-4">
                  Today, Chipotle operates over 3,000 restaurants across the United States, Canada, United Kingdom, France, and Germany. The company maintains headquarters in Newport Beach, California, and remains committed to its founding principle: "Food with Integrity." This philosophy drives decisions around responsibly raised livestock, locally sourced produce, and sustainable agricultural practices—values the logo's earthy, naturalistic design directly supports.
                </p>
              </SectionHeading>
              <div className="mt-6 flex flex-wrap gap-3">
                <a href="https://www.chipotle.com/about" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-xl bg-[#8B4513] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#6B3410]">
                  About Chipotle <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
                <a href="https://www.chipotle.com/menu" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-xl border border-gray-300 bg-white px-4 py-2.5 text-sm font-semibold text-gray-700 transition-colors hover:border-[#8B4513] hover:text-[#8B4513]">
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
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#8B4513] via-[#A0522D] to-[#CD853F] px-6 py-14 text-center md:px-16 md:py-16">
              <div aria-hidden="true" className="absolute -left-20 -top-20 h-64 w-64 rounded-full bg-[#C8102E]/15 blur-3xl" />
              <div aria-hidden="true" className="absolute -bottom-20 -right-10 h-72 w-72 rounded-full bg-red-200/10 blur-3xl" />
              <div className="relative">
                <Maximize2 className="mx-auto mb-5 h-10 w-10 text-amber-100" aria-hidden="true" />
                <h2 id="cta" className="text-balance text-2xl font-bold text-white md:text-3xl">Build a logo that embodies your brand values</h2>
                <p className="mx-auto mt-4 max-w-2xl text-sm leading-6 text-amber-50/90 md:text-base">Want a logo that communicates authenticity and quality? Learn from Chipotle's meaningful minimalism and create your own distinctive brand presence. Run your logo through a professional review or explore more food branding insights.</p>
                <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                  <Link href="/tools/logo-analysis" className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 font-semibold text-[#8B4513] shadow-lg transition-all hover:-translate-y-0.5 hover:shadow-xl">Analyze Your Logo <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
                  <Link href="/inspiration/food-beverage" className="inline-flex items-center gap-2 rounded-xl border border-white/40 px-6 py-3 font-semibold text-white transition-colors hover:bg-white/10">Explore Food & Beverage Logos</Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section aria-labelledby="related" className="border-t border-gray-100 bg-gray-50">
          <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 md:py-20 lg:px-8">
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#8B4513]">Keep Exploring</p>
            <div className="mb-8 flex items-end justify-between gap-6">
              <h2 id="related" className="text-2xl font-bold tracking-tight text-gray-950 md:text-3xl">Related Logo Design Analyses</h2>
              <Link href="/inspiration/food-beverage" className="hidden items-center gap-1 text-sm font-semibold text-[#8B4513] hover:text-[#6B3410] sm:inline-flex">View all food & beverage logos <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {RELATED_LINKS.map((item) => (
                <Link key={item.name} href={item.href} className="group rounded-2xl border border-gray-200 bg-white p-5 transition-all hover:-translate-y-0.5 hover:border-[#8B4513]/35 hover:shadow-lg">
                  <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-amber-50" aria-hidden="true"><Palette className="h-5 w-5 text-[#8B4513]" /></div>
                  <h3 className="font-semibold text-gray-950 transition-colors group-hover:text-[#8B4513]">{item.name}</h3>
                  <p className="mt-2 text-sm leading-6 text-gray-500">{item.note}</p>
                  <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#8B4513]">Read analysis <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" /></span>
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

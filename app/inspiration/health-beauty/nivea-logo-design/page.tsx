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
  Circle,
} from "lucide-react";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";

const INDUSTRY = "Health & Beauty / Skincare";
const STYLES = ["Minimalist", "Trusted"];
const COLORS = ["Blue", "White"];
const PAGE_URL = "https://logoreview.org/inspiration/health-beauty/nivea-logo-design";

const IMG = {
  hero: "/images/inspiration/health-beauty/nivea/nivea-logo-hero@2x.png",
  heroPng: "/images/inspiration/health-beauty/nivea/nivea-logo-hero@2x.png",
  evolution: "/images/inspiration/health-beauty/nivea/nivea-logo-evolution@2x.png",
  evolutionPng: "/images/inspiration/health-beauty/nivea/nivea-logo-evolution@2x.png",
  application: "/images/inspiration/health-beauty/nivea/nivea-logo-application@2x.png",
  applicationPng: "/images/inspiration/health-beauty/nivea/nivea-logo-application@2x.png",
};

const ALT = {
  hero: "Nivea logo featuring iconic blue circle with white wordmark typography",
  evolution: "Evolution of Nivea logo design from 1911 botanical design to modern blue circle",
  application: "Nivea logo applied across skincare packaging, cream tins, and retail branding",
};

const SWATCHES = [
  { color: "#004A99", name: "Nivea Blue", note: "Trust, reliability, calmness" },
  { color: "#FFFFFF", name: "White", note: "Purity, clarity, contrast" },
  { color: "#0066CC", name: "Bright Blue", note: "2021 update - more contemporary" },
];

const BRAND_FACTS = [
  { label: "Founded", value: "1911" },
  { label: "Founder", value: "Dr. Oscar Troplowitz" },
  { label: "Headquarters", value: "Hamburg, Germany" },
  { label: "Global Reach", value: "200+ countries, #1 skincare brand" },
];

const HIGHLIGHTS = [
  {
    icon: Palette,
    title: "Color Over Symbol",
    text: "The blue circle is so thoroughly associated with Nivea that the brand could theoretically drop the wordmark entirely in some contexts and remain recognizable. Building this level of color association requires decades of consistent application.",
  },
  {
    icon: Circle,
    title: "Circular Psychology",
    text: "The circular form suggests completeness, protection, and wholeness—qualities that align perfectly with a skincare brand promising comprehensive care. The shape feels approachable and inclusive, avoiding clinical coldness.",
  },
  {
    icon: MonitorSmartphone,
    title: "Scalability Through Simplicity",
    text: "Nivea's minimalist wordmark works across hundreds of products, dozens of categories, and global markets with different cultural contexts. A more complex logo might have created friction in sub-brand development.",
  },
  {
    icon: Type,
    title: "Sharp Typography",
    text: "The distinctive pointed corners at the N, V, and A transform what might otherwise be a generic sans-serif into something memorable. The sharp corners add character without ornamentation.",
  },
  {
    icon: Sparkles,
    title: "Packaging Integration",
    text: "The logo is inseparable from the blue tin itself. Rather than applying a logo to packaging, Nivea made the packaging part of the logo, creating a physical artifact that reinforces visual memory.",
  },
  {
    icon: ScanSearch,
    title: "Evolution with Recognition",
    text: "Each logo update has maintained core elements while adjusting details. This approach allows the brand to stay visually current without requiring consumers to relearn the identity.",
  },
];

const EVOLUTION_MILESTONES = [
  ["1911-1924", "Ornate serif typography with decorative botanical illustrations positioned the cream as a premium, pharmaceutical product."],
  ["1925-1934", "Blue tin introduction marked a turning point. Simpler sans-serif wordmark within an oval established the iconic blue-and-white color scheme."],
  ["1935-1948", "Typography refined with characteristic pointed corners that persist today. The logo became more geometric and modern."],
  ["1949-2010", "Circular logo emerged as standard. Variations included different formats, but core elements remained constant through global expansion."],
  ["2011-2020", "Yves Behar's fuseproject led comprehensive rebrand for 100th anniversary. Identity standardized across 500+ products."],
  ["2021-Present", "Current logo introduces brighter, more saturated blue and thinner letterforms, creating a synthesis of heritage and contemporary design."],
];

const RELATED_LINKS = [
  { name: "L'Oréal", href: "/inspiration/health-beauty/loreal-logo-design", note: "Compare Nivea's color-led identity with L'Oréal's typography-focused approach to beauty branding" },
  { name: "Chanel", href: "/inspiration/fashion/chanel-logo-design", note: "Contrast Nivea's accessible circular design with Chanel's luxury monogram system" },
  { name: "Coca-Cola", href: "/inspiration/food-beverage/coca-cola-logo-design", note: "See how another century-old brand uses distinct visual identity to build mass-market recognition" },
];

export const metadata: Metadata = {
  title: 'Nivea Logo Analysis - Blue Circle of Global Skincare',
  description: 'Nivea logo analysis: the iconic blue circle identity, psychology of trust and purity, minimalist typography, and 110 years of brand consistency in skincare.',
  keywords: ['nivea logo', 'nivea logo design', 'skincare logo', 'blue circle logo', 'minimalist wordmark', 'beauty branding'],
  alternates: { canonical: PAGE_URL },
  openGraph: {
    type: "article",
    locale: "en_US",
    url: PAGE_URL,
    siteName: "Logo Review",
    title: "Nivea Logo Design Analysis - The Blue Circle That Defined Global Skincare | Logo Review",
    description:
      "Nivea logo design analysis: explore the iconic blue circle identity, the psychology of trust and purity in healthcare branding, minimalist sans-serif typography evolution from 1911 to today.",
    images: [{ url: IMG.heroPng, width: 1200, height: 630, alt: ALT.hero }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Nivea Logo Design Analysis - The Blue Circle That Defined Global Skincare | Logo Review",
    description: "The iconic blue circle identity, psychology of trust and purity, and 110+ years of brand consistency.",
    images: [IMG.heroPng],
  },
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Nivea Logo Design Analysis - The Blue Circle That Defined Global Skincare | Logo Review",
  description:
    "Nivea logo design analysis: explore the iconic blue circle identity, the psychology of trust and purity in healthcare branding, minimalist sans-serif typography evolution from 1911 to today.",
  image: [`https://logoreview.org${IMG.heroPng}`],
  author: { "@type": "Organization", name: "Logo Review", url: "https://logoreview.org" },
  publisher: { "@type": "Organization", name: "Logo Review", url: "https://logoreview.org" },
  about: "Nivea logo design",
  keywords: "nivea logo, nivea logo design, skincare logo, blue circle logo, minimalist wordmark, beauty branding",
  mainEntityOfPage: PAGE_URL,
};

function SectionHeading({ kicker, title, id, children }: { kicker: string; title: string; id: string; children?: ReactNode }) {
  return (
    <div className="mb-6">
      <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#004A99]">{kicker}</p>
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
          className="h-auto w-full rounded-2xl border border-blue-100 bg-white shadow-[0_20px_60px_-30px_rgba(0,74,153,0.35)]"
        />
      </picture>
      <figcaption className="mt-3 text-xs leading-5 text-gray-500">{caption}</figcaption>
    </figure>
  );
}

export default function NiveaLogoPage() {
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
              <Link href="/inspiration/health-beauty" className="text-gray-500 transition-colors hover:text-gray-900">Health & Beauty</Link>
              <span aria-hidden="true" className="text-gray-300">/</span>
              <span aria-current="page" className="font-medium text-gray-900">Nivea</span>
            </nav>
          </div>
        </div>

        <section className="relative overflow-hidden bg-gradient-to-br from-[#003366] via-[#004A99] to-[#0066CC]">
          <div aria-hidden="true" className="absolute -right-24 -top-28 h-96 w-96 rounded-full bg-white/15 blur-3xl" />
          <div aria-hidden="true" className="absolute -bottom-36 -left-24 h-[30rem] w-[30rem] rounded-full bg-[#66B2FF]/20 blur-3xl" />
          <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 md:py-20 lg:px-8 lg:py-24">
            <div className="grid items-center gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:gap-14">
              <div className="text-center lg:text-left">
                <p className="mb-4 text-xs font-semibold uppercase tracking-[0.22em] text-blue-100">Brand identity breakdown</p>
                <h1 className="text-balance text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
                  Nivea Logo Analysis: The Blue Circle That Defined Skincare
                </h1>
                <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-blue-50/95 lg:mx-0">
                  The iconic blue circle identity, the psychology of trust and purity in healthcare branding, and how a German cream brand built worldwide recognition through color consistency.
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
                caption="Original editorial illustration for Logo Review; no official Nivea source files or third-party screenshots are reproduced."
              />
            </div>
          </div>
        </section>

        <section aria-label="Nivea brand summary" className="border-b border-gray-100 bg-white">
          <div className="mx-auto max-w-7xl px-4 py-9 sm:px-6 lg:px-8">
            <dl className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div className="rounded-2xl border border-gray-200 bg-gray-50/70 p-5">
                <dt className="text-xs font-semibold uppercase tracking-wider text-gray-500">Industry</dt>
                <dd className="mt-2 text-lg font-semibold text-gray-950">{INDUSTRY}</dd>
                <p className="mt-1 text-sm text-gray-500">World's #1 skincare brand available in 200+ countries</p>
              </div>
              <div className="rounded-2xl border border-gray-200 bg-gray-50/70 p-5">
                <dt className="text-xs font-semibold uppercase tracking-wider text-gray-500">Style</dt>
                <dd className="mt-2 flex flex-wrap gap-2">
                  {STYLES.map((style) => <span key={style} className="rounded-full bg-[#004A99]/10 px-3 py-1 text-sm font-medium text-[#004A99]">{style}</span>)}
                </dd>
                <p className="mt-2 text-sm text-gray-500">Circular wordmark with sharp-cornered sans-serif typography</p>
              </div>
              <div className="rounded-2xl border border-gray-200 bg-gray-50/70 p-5">
                <dt className="text-xs font-semibold uppercase tracking-wider text-gray-500">Color</dt>
                <dd className="mt-2 flex items-center gap-2">
                  <span className="h-5 w-5 rounded-full bg-[#004A99] ring-2 ring-white" aria-hidden="true" />
                  <span className="h-5 w-5 rounded-full border border-gray-200 bg-white ring-2 ring-white" aria-hidden="true" />
                  <span className="ml-1 text-sm font-medium text-gray-900">Blue · White</span>
                </dd>
                <p className="mt-2 text-sm text-gray-500">Nivea Blue communicates trust, reliability, and purity</p>
              </div>
            </dl>
          </div>
        </section>

        <article className="bg-white">
          <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 md:py-20 lg:px-8">
            <section aria-labelledby="design-philosophy" className="mb-16 md:mb-24">
              <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
                <div>
                  <SectionHeading kicker="01 · Design Philosophy" title="The Power of Color Over Symbol" id="design-philosophy">
                    <p>
                      The Nivea logo represents one of the most successful cases of brand identity built primarily on color rather than complex symbolism. Unlike competitors who rely on elaborate monograms, decorative scripts, or pictorial icons, Nivea's visual identity centers on a simple wordmark enclosed in a deep blue circle—a design choice that has remained remarkably consistent for nearly a century.
                    </p>
                    <p className="mt-4">
                      The circular form itself carries significant meaning. In brand psychology, circles suggest completeness, protection, and wholeness—qualities that align perfectly with a skincare brand promising comprehensive care. The shape feels approachable and inclusive, avoiding the sharp edges or aggressive geometry that might feel clinical or cold in a personal care context.
                    </p>
                    <p className="mt-4">
                      This philosophy reflects Nivea's founding vision. Dr. Oscar Troplowitz, who acquired Paul C. Beiersdorf's Hamburg laboratory in 1890, believed in creating high-quality products accessible to everyone. The logo's simplicity mirrors that democratic approach. A complicated emblem might suggest luxury or prestige, but a clean wordmark in a friendly circle communicates availability and trust. The design says "this is for you" rather than "this is exclusive."
                    </p>
                  </SectionHeading>
                </div>
                <div className="rounded-3xl border border-gray-200 bg-gray-50/70 p-8 md:p-10">
                  <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-[#004A99]" aria-hidden="true"><Circle className="h-6 w-6 text-white" /></div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">Logo Type</p>
                  <p className="mt-2 text-4xl font-bold text-[#004A99]">Circular Wordmark</p>
                  <p className="mt-1 text-sm text-gray-600">Blue Circle Identity (1925)</p>
                  <div className="my-7 h-px bg-gray-200" />
                  <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">Brand Colors</p>
                  <p className="mt-2 text-lg font-semibold text-gray-900">Blue · White</p>
                  <p className="mt-2 text-sm leading-6 text-gray-500">A restrained two-color palette that proves disciplined simplicity outperforms elaborate schemes.</p>
                </div>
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
                  <SectionHeading kicker="02 · Color Psychology" title="Why Blue and White Built a Global Brand" id="color-psychology">
                    <p>
                      The Nivea color palette—deep blue paired with white—was not arbitrary. In 1925, when the first blue tin appeared, the brand made a strategic decision that would define its identity for the next century. Blue, in color psychology, communicates trust, reliability, calmness, and professionalism. These associations are particularly powerful in healthcare, wellness, and personal care categories where consumers seek safety and expertise.
                    </p>
                    <p className="mt-4">
                      The choice becomes even more meaningful when considered against Nivea's product nature. The brand's name derives from the Latin "nix, nivis," meaning "snow"—a reference to the cream's pure white appearance. Blue and white together evoke imagery of ice, snow, and cleanliness. This visual connection reinforces the brand's core promise: pure, gentle, effective skincare. The palette does not need to explain itself; it communicates purity at a glance.
                    </p>
                    <p className="mt-4">
                      The 2021 redesign lightened the blue, making it brighter and more contemporary. This adjustment reflects broader design trends toward digital-friendly palettes while maintaining the essential color identity. The update proves that even century-old brands can evolve their visual language without abandoning core recognition elements.
                    </p>
                  </SectionHeading>
                </div>
              </div>
            </section>

            <section aria-labelledby="typography" className="mb-16 md:mb-24">
              <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
                <div>
                  <SectionHeading kicker="03 · Typography" title="Sharp Simplicity in Letterform Design" id="typography">
                    <p>
                      The Nivea wordmark uses a bold sans-serif typeface with distinctive pointed corners at the N, V, and A. This angular detail, introduced in 1935, transforms what might otherwise be a generic sans-serif into something memorable. The sharp corners add character without ornamentation, creating a typeface that feels both modern and slightly technical.
                    </p>
                    <p className="mt-4">
                      Typography analysis reveals both strengths and quirks in the design. The pointed terminals give the letters visual energy, suggesting precision and clarity—qualities that align with Nivea's scientific heritage. However, some designers have noted inconsistent letter spacing, particularly the wider gap between N and I compared to other character pairs. While technically imperfect, this irregularity has not diminished brand recognition because the overall composition remains clear and the blue circle dominates visual memory.
                    </p>
                    <p className="mt-4">
                      The typeface evolution tells a story of modernization. Early logos from 1911-1934 used decorative serif fonts with botanical illustrations, positioning the product as a premium, almost medicinal preparation. By 1934-1935, Nivea stripped away ornamentation, adopting the sharp-cornered sans-serif that would define its identity. This shift reflected broader design movements toward modernism and functionality—principles that matched the brand's accessible, practical positioning.
                    </p>
                  </SectionHeading>
                </div>
                <div className="rounded-3xl border border-gray-200 bg-gray-50/70 p-8 md:p-10">
                  <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-[#004A99]" aria-hidden="true"><Type className="h-6 w-6 text-white" /></div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">Typeface</p>
                  <p className="mt-2 text-4xl font-bold text-[#004A99]">Sharp Sans-Serif</p>
                  <p className="mt-1 text-sm text-gray-600">Pointed corners at N, V, A (1935)</p>
                  <div className="my-7 h-px bg-gray-200" />
                  <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">Characteristics</p>
                  <p className="mt-2 text-lg font-semibold text-gray-900">Bold · Angular · Clean</p>
                  <p className="mt-2 text-sm leading-6 text-gray-500">The distinctive pointed corners create a memorable typeface that communicates precision and clarity.</p>
                </div>
              </div>
            </section>

            <section aria-labelledby="evolution" className="mb-16 md:mb-24">
              <SectionHeading kicker="04 · Historical Evolution" title="From Botanical Typography to Global Icon" id="evolution">
                <p className="max-w-4xl">The Nivea logo's history demonstrates evolution through simplification—gradual refinement from ornate beginnings to the iconic blue circle that defines the brand today. This transformation reflects broader design movements and the brand's expansion from a single product to a global skincare empire.</p>
              </SectionHeading>
              <EditorialImage
                svg={IMG.evolution}
                png={IMG.evolutionPng}
                alt={ALT.evolution}
                width={1200}
                height={300}
                caption="Editorial reconstruction of key identity phases based on public brand-history references; not an official Nivea brand asset."
                className="mt-8"
              />
              <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {EVOLUTION_MILESTONES.map(([period, text]) => (
                  <li key={period} className="rounded-2xl border border-gray-200 p-5">
                    <p className="text-sm font-bold text-[#004A99]">{period}</p>
                    <p className="mt-2 text-sm leading-6 text-gray-600">{text}</p>
                  </li>
                ))}
              </ol>
            </section>

            <section aria-labelledby="design-highlights" className="mb-16 md:mb-24">
              <SectionHeading kicker="05 · Design Highlights" title="Lessons in Brand Consistency" id="design-highlights">
                <p className="max-w-4xl">Nivea's logo offers critical lessons for brand designers. These principles created a visual identity that transcends its medium and proves that disciplined simplicity can build one of the world's most recognized brands.</p>
              </SectionHeading>
              <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                {HIGHLIGHTS.map((highlight) => (
                  <div key={highlight.title} className="rounded-2xl border border-gray-200 p-6 transition-all hover:border-[#004A99]/35 hover:shadow-lg">
                    <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-[#004A99] to-[#0066CC]" aria-hidden="true"><highlight.icon className="h-5 w-5 text-white" /></div>
                    <h3 className="text-lg font-semibold text-gray-950">{highlight.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-gray-600">{highlight.text}</p>
                  </div>
                ))}
              </div>
            </section>

            <section aria-labelledby="applications" className="mb-16 md:mb-24">
              <SectionHeading kicker="06 · Application System" title="One identity across every customer touchpoint" id="applications">
                <p className="max-w-4xl">The Nivea logo performs across product packaging, retail environments, digital platforms, and merchandise—maintaining recognition whether printed on the iconic blue tin, displayed on store shelves, or rendered as a mobile app icon. The circular form and blue-white palette create instant recognition at any scale.</p>
              </SectionHeading>
              <EditorialImage
                svg={IMG.application}
                png={IMG.applicationPng}
                alt={ALT.application}
                width={1000}
                height={500}
                caption="Original editorial mockups created for Logo Review analysis; no Nivea screenshots are reproduced."
                className="mt-8"
              />
            </section>
          </div>
        </article>

        <section aria-labelledby="brand-background" className="border-y border-gray-100 bg-gray-50">
          <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 sm:px-6 md:py-20 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14 lg:px-8">
            <div>
              <SectionHeading kicker="Brand Background" title="From Hamburg Laboratory to Global Icon" id="brand-background">
                <p>
                  Nivea was founded in Hamburg, Germany, in 1911, when pharmacist Dr. Oscar Troplowitz collaborated with dermatologist Professor Paul Gerson Unna and chemist Dr. Isaac Lifschütz to create the world's first stable oil-and-water emulsion cream. Lifschütz had invented Eucerit, an emulsifier that made the formula possible.
                </p>
                <p className="mt-4">
                  The name derives from the Latin "nix, nivis" (snow), inspired by the cream's pure white color. Nivea is owned by Beiersdorf AG, founded by Paul C. Beiersdorf in 1882. Today, Nivea is recognized as the world's No. 1 skincare brand, available in over 200 countries with a product range spanning body care, face care, sun protection, men's grooming, and more. The brand employs over 1,290 scientists in research and development worldwide.
                </p>
              </SectionHeading>
              <div className="mt-6 flex flex-wrap gap-3">
                <a href="https://www.beiersdorf.com/brands/brand-history/nivea" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-xl bg-[#004A99] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#003366]">
                  Brand History <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
                <a href="https://www.nivea.co.uk/articles/brand/our-story/nivea-history" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-xl border border-gray-300 bg-white px-4 py-2.5 text-sm font-semibold text-gray-700 transition-colors hover:border-[#004A99] hover:text-[#004A99]">
                  Our Story <ExternalLink className="h-4 w-4" aria-hidden="true" />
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
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#003366] via-[#004A99] to-[#0066CC] px-6 py-14 text-center md:px-16 md:py-16">
              <div aria-hidden="true" className="absolute -left-20 -top-20 h-64 w-64 rounded-full bg-white/10 blur-3xl" />
              <div aria-hidden="true" className="absolute -bottom-20 -right-10 h-72 w-72 rounded-full bg-blue-200/20 blur-3xl" />
              <div className="relative">
                <Maximize2 className="mx-auto mb-5 h-10 w-10 text-blue-100" aria-hidden="true" />
                <h2 id="cta" className="text-balance text-2xl font-bold text-white md:text-3xl">Create Your Own Skincare Brand Identity</h2>
                <p className="mx-auto mt-4 max-w-2xl text-sm leading-6 text-blue-50/90 md:text-base">If Nivea demonstrates anything, it is that color consistency, packaging integration, and accessible design can build one of the most recognized brands in the world. Explore more logo design inspiration and create your own identity with the same focus on clarity and trust.</p>
                <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                  <Link href="/tools/logo-analysis" className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 font-semibold text-[#004A99] shadow-lg transition-all hover:-translate-y-0.5 hover:shadow-xl">Analyze Your Logo <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
                  <Link href="/inspiration/health-beauty" className="inline-flex items-center gap-2 rounded-xl border border-white/40 px-6 py-3 font-semibold text-white transition-colors hover:bg-white/10">Explore Health & Beauty Logos</Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section aria-labelledby="related" className="border-t border-gray-100 bg-gray-50">
          <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 md:py-20 lg:px-8">
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#004A99]">Keep Exploring</p>
            <div className="mb-8 flex items-end justify-between gap-6">
              <h2 id="related" className="text-2xl font-bold tracking-tight text-gray-950 md:text-3xl">Related Logo Design Analyses</h2>
              <Link href="/inspiration/health-beauty" className="hidden items-center gap-1 text-sm font-semibold text-[#004A99] hover:text-[#003366] sm:inline-flex">View all health & beauty logos <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {RELATED_LINKS.map((item) => (
                <Link key={item.name} href={item.href} className="group rounded-2xl border border-gray-200 bg-white p-5 transition-all hover:-translate-y-0.5 hover:border-[#004A99]/35 hover:shadow-lg">
                  <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50" aria-hidden="true"><Palette className="h-5 w-5 text-[#004A99]" /></div>
                  <h3 className="font-semibold text-gray-950 transition-colors group-hover:text-[#004A99]">{item.name} Logo</h3>
                  <p className="mt-2 text-sm leading-6 text-gray-500">{item.note}</p>
                  <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#004A99]">Read analysis <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" /></span>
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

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
  Zap,
  Heart,
} from "lucide-react";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";

const INDUSTRY = "Health & Beauty / Cosmetics";
const STYLES = ["Bold", "Modern"];
const COLORS = ["Black", "Magenta"];
const PAGE_URL = "https://logoreview.org/inspiration/health-beauty/maybelline-logo-design";

const IMG = {
  hero: "/images/inspiration/health-beauty/maybelline/maybelline-logo-hero.png",
  heroPng: "/images/inspiration/health-beauty/maybelline/maybelline-logo-hero@2x.png",
  evolution: "/images/inspiration/health-beauty/maybelline/maybelline-logo-evolution.png",
  evolutionPng: "/images/inspiration/health-beauty/maybelline/maybelline-logo-evolution@2x.png",
  application: "/images/inspiration/health-beauty/maybelline/maybelline-logo-application.png",
  applicationPng: "/images/inspiration/health-beauty/maybelline/maybelline-logo-application@2x.png",
};

const ALT = {
  hero: "Maybelline New York bold wordmark logo with black typography and magenta accents",
  evolution: "Maybelline logo evolution from 1920 script to modern bold wordmark",
  application: "Maybelline logo applied across cosmetics packaging, retail branding, and advertising contexts",
};

const SWATCHES = [
  { color: "#000000", name: "Black", note: "Authority, timelessness, professionalism" },
  { color: "#E91E8C", name: "Magenta", note: "Confidence, creativity, bold femininity" },
  { color: "#FFFFFF", name: "White", note: "Clean background, contrast" },
];

const BRAND_FACTS = [
  { label: "Founded", value: "1915 in Chicago, Illinois, USA" },
  { label: "Founder", value: "Thomas Lyle Williams (named for sister Mabel + Vaseline)" },
  { label: "Acquisition", value: "L'Oréal, 1996 ($660 million)" },
  { label: "Global Presence", value: "#1 makeup brand in 90+ countries" },
];

const HIGHLIGHTS = [
  {
    icon: Type,
    title: "Wordmark-Only Power",
    text: "Maybelline proves that when a name is strong enough, it needs nothing else. No symbols, mascots, or decorative elements—just typography that projects confidence across 90+ countries.",
  },
  {
    icon: Palette,
    title: "Strategic Color Accent",
    text: "The black wordmark works universally, while strategic magenta application injects energy where appropriate. This two-tier color system enables contextual adaptation: monochrome for corporate, color for consumer.",
  },
  {
    icon: Zap,
    title: "Typography as Authority",
    text: "Bold uppercase sans-serif communicates mass-market confidence, not artisanal delicacy. The typography matches the brand's positioning: accessible, reliable, and global.",
  },
  {
    icon: MonitorSmartphone,
    title: "Evolution, Not Revolution",
    text: "Each update preserved core elements while refining execution. From intimate 1920s script to bold modern wordmark—the brand built recognition gradually over a century.",
  },
  {
    icon: Heart,
    title: "Name as Memory Device",
    text: "Maybelline combines personal history (Mabel), product function (Vaseline), and phonetic elegance (bell sound suggesting beauty). The right name makes visual complexity unnecessary.",
  },
  {
    icon: Sparkles,
    title: "New York Cachet",
    text: "The addition of 'New York' leverages the city's fashion credibility. This secondary line creates visual balance while associating the brand with urban sophistication since 1996.",
  },
];

const EVOLUTION_MILESTONES = [
  ["1920-1935", "Elegant script typeface with handwritten qualities. Letters flow together, creating intimate, personal feeling appropriate for a brand named after the founder's sister."],
  ["1992", "Major shift to uppercase sans-serif. The change reflects growth from niche product to mainstream powerhouse. Uppercase projects strength, confidence, and mass-market authority."],
  ["1996-2002", "After L'Oréal acquisition, wordmark refines further. Thinner strokes project sophistication. 'New York' added to secondary line. Increased letter spacing enhances legibility."],
  ["2019-Present", "Reintroduced boldness. Thicker strokes restore visual impact that had been diluted. Current design balances modernity with confidence—sleek for screens, bold for packaging."],
];

const RELATED_LINKS = [
  { name: "L'Oréal", href: "/inspiration/health-beauty/loreal-logo-design", note: "Compare Maybelline's wordmark approach with its parent company's minimalist typography and enlarged 'O' design" },
  { name: "Chanel", href: "/inspiration/fashion/chanel-logo-design", note: "See how another iconic beauty brand uses symbol-plus-wordmark for luxury positioning" },
  { name: "Health & Beauty", href: "/inspiration/health-beauty", note: "Browse more iconic cosmetics and wellness brand logos" },
];

const SEO_TITLE = "Maybelline Logo Analysis - Bold Wordmark Beauty Empire";
const SEO_DESCRIPTION =
  "Maybelline logo design analysis covering its bold wordmark, black-magenta palette, New York identity, brand history, and practical lessons for beauty brands.";

export const metadata: Metadata = {
  title: SEO_TITLE,
  description: SEO_DESCRIPTION,
  keywords: ['maybelline logo', 'maybelline new york logo', 'beauty logo', 'makeup logo', 'wordmark design', 'cosmetics'],
  alternates: { canonical: PAGE_URL },
  openGraph: {
    type: "article",
    locale: "en_US",
    url: PAGE_URL,
    siteName: "Logo Review",
    title: `${SEO_TITLE} | Logo Review`,
    description: SEO_DESCRIPTION,
    images: [{ url: IMG.heroPng, width: 1200, height: 630, alt: ALT.hero }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SEO_TITLE} | Logo Review`,
    description: SEO_DESCRIPTION,
    images: [IMG.heroPng],
  },
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: `${SEO_TITLE} | Logo Review`,
  description: SEO_DESCRIPTION,
  image: [`https://logoreview.org${IMG.heroPng}`],
  author: { "@type": "Organization", name: "Logo Review", url: "https://logoreview.org" },
  publisher: { "@type": "Organization", name: "Logo Review", url: "https://logoreview.org" },
  about: "Maybelline logo design",
  keywords: "maybelline logo, maybelline new york logo, beauty logo, makeup brand logo, wordmark design, cosmetics branding",
  mainEntityOfPage: PAGE_URL,
};

function SectionHeading({ kicker, title, id, children }: { kicker: string; title: string; id: string; children?: ReactNode }) {
  return (
    <div className="mb-6">
      <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#E91E8C]">{kicker}</p>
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
          className="h-auto w-full rounded-2xl border border-pink-100 bg-white shadow-[0_20px_60px_-30px_rgba(233,30,140,0.35)]"
        />
      </picture>
      <figcaption className="mt-3 text-xs leading-5 text-gray-500">{caption}</figcaption>
    </figure>
  );
}

export default function MaybellineLogoPage() {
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
              <span aria-current="page" className="font-medium text-gray-900">Maybelline</span>
            </nav>
          </div>
        </div>

        <section className="relative overflow-hidden bg-gradient-to-br from-[#000000] via-[#1a1a1a] to-[#E91E8C]">
          <div aria-hidden="true" className="absolute -right-24 -top-28 h-96 w-96 rounded-full bg-[#E91E8C]/20 blur-3xl" />
          <div aria-hidden="true" className="absolute -bottom-36 -left-24 h-[30rem] w-[30rem] rounded-full bg-[#E91E8C]/15 blur-3xl" />
          <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 md:py-20 lg:px-8 lg:py-24">
            <div className="grid items-center gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:gap-14">
              <div className="text-center lg:text-left">
                <p className="mb-4 text-xs font-semibold uppercase tracking-[0.22em] text-pink-200">Brand identity breakdown</p>
                <h1 className="text-balance text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
                  Maybelline Logo Analysis: The Power of Simplicity
                </h1>
                <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-gray-200 lg:mx-0">
                  How a wordmark-only design built the world's #1 makeup brand. Explore the evolution from 1915 script to the bold black-and-magenta identity, and discover the Mabel-plus-Vaseline naming story.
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
                caption="Original editorial illustration for Logo Review; no official Maybelline source files or third-party screenshots are reproduced."
              />
            </div>
          </div>
        </section>

        <section aria-label="Maybelline brand summary" className="border-b border-gray-100 bg-white">
          <div className="mx-auto max-w-7xl px-4 py-9 sm:px-6 lg:px-8">
            <dl className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div className="rounded-2xl border border-gray-200 bg-gray-50/70 p-5">
                <dt className="text-xs font-semibold uppercase tracking-wider text-gray-500">Industry</dt>
                <dd className="mt-2 text-lg font-semibold text-gray-950">{INDUSTRY}</dd>
                <p className="mt-1 text-sm text-gray-500">World's #1 makeup brand available in 90+ countries</p>
              </div>
              <div className="rounded-2xl border border-gray-200 bg-gray-50/70 p-5">
                <dt className="text-xs font-semibold uppercase tracking-wider text-gray-500">Style</dt>
                <dd className="mt-2 flex flex-wrap gap-2">
                  {STYLES.map((style) => <span key={style} className="rounded-full bg-[#E91E8C]/20 px-3 py-1 text-sm font-medium text-[#E91E8C]">{style}</span>)}
                </dd>
                <p className="mt-2 text-sm text-gray-500">Clean wordmark-only design projecting confidence</p>
              </div>
              <div className="rounded-2xl border border-gray-200 bg-gray-50/70 p-5">
                <dt className="text-xs font-semibold uppercase tracking-wider text-gray-500">Color</dt>
                <dd className="mt-2 flex items-center gap-2">
                  <span className="h-5 w-5 rounded-full bg-[#000000] ring-2 ring-white" aria-hidden="true" />
                  <span className="h-5 w-5 rounded-full bg-[#E91E8C] ring-2 ring-white" aria-hidden="true" />
                  <span className="ml-1 text-sm font-medium text-gray-900">Black · Magenta</span>
                </dd>
                <p className="mt-2 text-sm text-gray-500">Black for authority, magenta for bold femininity</p>
              </div>
            </dl>
          </div>
        </section>

        <article className="bg-white">
          <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 md:py-20 lg:px-8">
            <section aria-labelledby="design-philosophy" className="mb-16 md:mb-24">
              <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
                <div>
                  <SectionHeading kicker="01 · Design Philosophy" title="Confidence in the Name" id="design-philosophy">
                    <p>
                      The Maybelline logo demonstrates one of the most powerful principles in brand design: when a name is strong enough, it needs nothing else. Unlike competitors who rely on floral motifs, feminine curves, or decorative symbols, Maybelline built its entire visual identity on a wordmark.
                    </p>
                    <p className="mt-4">
                      This choice reflects supreme confidence—the brand believes its name alone can carry recognition across 90+ countries and decades of changing beauty trends.
                    </p>
                    <p className="mt-4">
                      The current wordmark uses bold uppercase letters with clean, geometric lines. The typography is unapologetically modern: straight stems, consistent stroke width, and minimal ornamentation. This is not the delicate script of early 20th-century femininity, nor the playful curves of contemporary indie beauty brands. Maybelline's typography projects authority, professionalism, and mass-market scale. The design says: we are the global leader, and we don't need decoration to prove it.
                    </p>
                  </SectionHeading>
                </div>
                <div className="rounded-3xl border border-gray-200 bg-gray-50/70 p-8 md:p-10">
                  <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-[#E91E8C]" aria-hidden="true"><Type className="h-6 w-6 text-white" /></div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">Logo Type</p>
                  <p className="mt-2 text-4xl font-bold text-[#E91E8C]">Wordmark Only</p>
                  <p className="mt-1 text-sm text-gray-600">No symbols, mascots, or decorative elements</p>
                  <div className="my-7 h-px bg-gray-200" />
                  <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">Brand Colors</p>
                  <p className="mt-2 text-lg font-semibold text-gray-900">Black · Magenta · White</p>
                  <p className="mt-2 text-sm leading-6 text-gray-500">A versatile palette that works across price points and product categories.</p>
                </div>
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
                  <SectionHeading kicker="02 · Color Psychology" title="Black, Magenta, and the Modern Woman" id="color-strategy">
                    <p>
                      Maybelline's color palette combines two powerful signals: black for authority and magenta for energy. This is not the delicate pink of traditional feminine beauty brands, nor the minimalist monochrome of luxury houses. The magenta accent—applied selectively in marketing materials, packaging highlights, and digital contexts—adds vibrancy to the foundational black wordmark without overwhelming it.
                    </p>
                    <p className="mt-4">
                      <strong>Black</strong> conveys professionalism, timelessness, and universal applicability. For a brand that produces everything from drugstore mascaras to prestige collaborations, black provides a neutral anchor that works across price points and product categories. It signals reliability and consistency—the same Maybelline quality whether you're buying in a Paris pharmacy or a Shanghai department store.
                    </p>
                    <p className="mt-4">
                      <strong>Magenta</strong> represents confidence, creativity, and bold femininity. The color choice aligns perfectly with Maybelline's brand positioning: makeup for the modern woman who experiments, expresses herself, and refuses to be subtle. This is not safe beige or conservative nude—magenta declares that beauty should be seen.
                    </p>
                    <p className="mt-4">
                      The palette also supports the brand's famous tagline: "Maybe she's born with it. Maybe it's Maybelline." A monochrome logo might have felt too corporate for this playful, intriguing message. The magenta accent provides just enough color personality to make the tagline feel natural.
                    </p>
                  </SectionHeading>
                </div>
              </div>
            </section>

            <section aria-labelledby="typography" className="mb-16 md:mb-24">
              <SectionHeading kicker="03 · Typography" title="Evolution from Script to Strength" id="typography">
                <p className="max-w-4xl">
                  Maybelline's typographic journey spans over a century, reflecting the brand's transformation from a family startup to a global powerhouse. The evolution reveals a brand learning to express confidence through increasingly simplified forms.
                </p>
              </SectionHeading>
              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-gray-200 p-6">
                  <p className="text-sm font-bold text-[#E91E8C]">1920–1935</p>
                  <p className="mt-2 text-sm leading-6 text-gray-600">
                    Elegant script typeface with handwritten qualities. Letters flowed into one another, creating an intimate, personal feeling appropriate for a brand named after the founder's sister. This design communicated femininity and handcrafted care—values that resonated in an era when makeup was still considered a private ritual.
                  </p>
                </div>
                <div className="rounded-2xl border border-gray-200 p-6">
                  <p className="text-sm font-bold text-[#E91E8C]">1992</p>
                  <p className="mt-2 text-sm leading-6 text-gray-600">
                    A major shift to uppercase letters in a clean sans-serif typeface. The change reflected the brand's growth from niche product line to mainstream cosmetics powerhouse. Uppercase letters project strength, confidence, and mass-market authority.
                  </p>
                </div>
                <div className="rounded-2xl border border-gray-200 p-6">
                  <p className="text-sm font-bold text-[#E91E8C]">1996–2002</p>
                  <p className="mt-2 text-sm leading-6 text-gray-600">
                    After L'Oréal's acquisition, Maybelline refined the wordmark further: thinner strokes for a sleeker appearance, addition of "New York" to the secondary line, and increased letter spacing for better legibility across applications.
                  </p>
                </div>
                <div className="rounded-2xl border border-gray-200 p-6">
                  <p className="text-sm font-bold text-[#E91E8C]">2019–Present</p>
                  <p className="mt-2 text-sm leading-6 text-gray-600">
                    The most recent update reintroduced boldness. Thicker strokes and stronger letterforms restored visual impact. The typography now uses a font similar to Sansettica 3 Regular Expanded, optimized for clarity at any scale—sleek enough for digital screens, bold enough for retail packaging.
                  </p>
                </div>
              </div>
            </section>

            <section aria-labelledby="evolution" className="mb-16 md:mb-24">
              <SectionHeading kicker="04 · Historical Evolution" title="From Sister's Secret to Global Icon" id="evolution">
                <p className="max-w-4xl">The Maybelline story begins not in a boardroom but in a family home. In 1913, 19-year-old Thomas Lyle Williams watched his sister Mabel apply a mixture of Vaseline and coal dust to her eyelashes—a homemade beauty trick common among women who couldn't afford commercial cosmetics.</p>
              </SectionHeading>
              <EditorialImage
                svg={IMG.evolution}
                png={IMG.evolutionPng}
                alt={ALT.evolution}
                width={1200}
                height={300}
                caption="Editorial reconstruction of key identity phases based on public brand-history references; not an official Maybelline brand asset."
                className="mt-8"
              />
              <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {EVOLUTION_MILESTONES.map(([period, text]) => (
                  <li key={period} className="rounded-2xl border border-gray-200 p-5">
                    <p className="text-sm font-bold text-[#E91E8C]">{period}</p>
                    <p className="mt-2 text-sm leading-6 text-gray-600">{text}</p>
                  </li>
                ))}
              </ol>
            </section>

            <section aria-labelledby="design-highlights" className="mb-16 md:mb-24">
              <SectionHeading kicker="05 · Design Highlights" title="Lessons from a Century-Old Wordmark" id="design-highlights">
                <p className="max-w-4xl">Six principles explain the extraordinary durability and effectiveness of the Maybelline logo. These factors created an identity that transcends beauty trends to become a global standard.</p>
              </SectionHeading>
              <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                {HIGHLIGHTS.map((highlight) => (
                  <div key={highlight.title} className="rounded-2xl border border-gray-200 p-6 transition-all hover:border-[#E91E8C]/35 hover:shadow-lg">
                    <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-[#E91E8C] to-[#FF69B4]" aria-hidden="true"><highlight.icon className="h-5 w-5 text-white" /></div>
                    <h3 className="text-lg font-semibold text-gray-950">{highlight.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-gray-600">{highlight.text}</p>
                  </div>
                ))}
              </div>
            </section>

            <section aria-labelledby="applications" className="mb-16 md:mb-24">
              <SectionHeading kicker="06 · Application System" title="One Wordmark, Infinite Contexts" id="applications">
                <p className="max-w-4xl">The Maybelline wordmark performs across cosmetics packaging, retail displays, digital advertising, and global campaigns—maintaining instant recognition whether displayed on drugstore shelves, prestige collaborations, or smartphone app icons.</p>
              </SectionHeading>
              <EditorialImage
                svg={IMG.application}
                png={IMG.applicationPng}
                alt={ALT.application}
                width={1000}
                height={500}
                caption="Original editorial mockups created for Logo Review analysis; no Maybelline screenshots are reproduced."
                className="mt-8"
              />
            </section>
          </div>
        </article>

        <section aria-labelledby="brand-background" className="border-y border-gray-100 bg-gray-50">
          <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 sm:px-6 md:py-20 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14 lg:px-8">
            <div>
              <SectionHeading kicker="Brand Background" title="From Mabel's Lashes to Global Icon" id="brand-background">
                <p>
                  Maybelline New York is an American cosmetics brand founded in 1915 by Thomas Lyle Williams in Chicago. The name combines his sister Mabel's name with "Vaseline," referencing the original mascara formula created from Vaseline and coal dust. The brand pioneered modern mascara, launching the world's first tube mascara with wand applicator in the 1960s.
                </p>
                <p className="mt-4">
                  Acquired by L'Oréal in 1996 for $660 million, Maybelline relocated to New York and rebranded as Maybelline New York. Today, it ranks as the world's #1 makeup brand by volume, available in over 90 countries with products spanning eye, lip, face, and nail categories. The brand's iconic tagline "Maybe she's born with it. Maybe it's Maybelline," introduced in 1991, has become one of the most recognized advertising slogans in beauty industry history.
                </p>
              </SectionHeading>
              <div className="mt-6 flex flex-wrap gap-3">
                <a href="https://www.maybelline.com/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-xl bg-[#E91E8C] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#c2185b]">
                  Official Website <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
                <a href="https://en.wikipedia.org/wiki/Maybelline_New_York" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-xl border border-gray-300 bg-white px-4 py-2.5 text-sm font-semibold text-gray-700 transition-colors hover:border-[#E91E8C] hover:text-[#E91E8C]">
                  Wikipedia <ExternalLink className="h-4 w-4" aria-hidden="true" />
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
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#000000] via-[#1a1a1a] to-[#E91E8C] px-6 py-14 text-center md:px-16 md:py-16">
              <div aria-hidden="true" className="absolute -left-20 -top-20 h-64 w-64 rounded-full bg-[#E91E8C]/15 blur-3xl" />
              <div aria-hidden="true" className="absolute -bottom-20 -right-10 h-72 w-72 rounded-full bg-pink-200/10 blur-3xl" />
              <div className="relative">
                <Maximize2 className="mx-auto mb-5 h-10 w-10 text-pink-200" aria-hidden="true" />
                <h2 id="cta" className="text-balance text-2xl font-bold text-white md:text-3xl">Create Your Own Beauty Brand Identity</h2>
                <p className="mx-auto mt-4 max-w-2xl text-sm leading-6 text-gray-200 md:text-base">Maybelline proves that a wordmark can outperform symbols when the name is strong and the typography is right. Study how this century-old company evolved from intimate script to bold modernity, then design your own mark with the same focus: clarity, confidence, and consistency.</p>
                <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                  <Link href="/tools/logo-analysis" className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 font-semibold text-[#E91E8C] shadow-lg transition-all hover:-translate-y-0.5 hover:shadow-xl">Analyze Your Logo <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
                  <Link href="/inspiration/health-beauty" className="inline-flex items-center gap-2 rounded-xl border border-white/40 px-6 py-3 font-semibold text-white transition-colors hover:bg-white/10">Explore Health & Beauty Logos</Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section aria-labelledby="related" className="border-t border-gray-100 bg-gray-50">
          <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 md:py-20 lg:px-8">
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#E91E8C]">Keep Exploring</p>
            <div className="mb-8 flex items-end justify-between gap-6">
              <h2 id="related" className="text-2xl font-bold tracking-tight text-gray-950 md:text-3xl">Related Logo Design Analyses</h2>
              <Link href="/inspiration/health-beauty" className="hidden items-center gap-1 text-sm font-semibold text-[#E91E8C] hover:text-[#c2185b] sm:inline-flex">View all health & beauty logos <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {RELATED_LINKS.map((item) => (
                <Link key={item.name} href={item.href} className="group rounded-2xl border border-gray-200 bg-white p-5 transition-all hover:-translate-y-0.5 hover:border-[#E91E8C]/35 hover:shadow-lg">
                  <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-pink-50" aria-hidden="true"><Palette className="h-5 w-5 text-[#E91E8C]" /></div>
                  <h3 className="font-semibold text-gray-950 transition-colors group-hover:text-[#E91E8C]">{item.name} Logo</h3>
                  <p className="mt-2 text-sm leading-6 text-gray-500">{item.note}</p>
                  <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#E91E8C]">Read analysis <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" /></span>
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

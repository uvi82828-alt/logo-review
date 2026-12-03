import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  ExternalLink,
  Maximize2,
  MonitorSmartphone,
  Palette,
  ScanSearch,
  Users,
  Zap,
  Layers,
} from "lucide-react";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";

const INDUSTRY = "Fashion / Sportswear";
const STYLES = ["Modern", "Geometric"];
const COLORS = ["Black", "White"];
const PAGE_URL = "https://logoreview.org/inspiration/fashion/adidas-logo-design";

const IMG = {
  hero: "/images/inspiration/fashion/adidas-logo-design/adidas-hero-clean.png",
  evolution: "/images/inspiration/fashion/adidas-logo-design/adidas-evolution.jpg",
  applicationOne: "/images/inspiration/fashion/adidas-logo-design/adidas-application-1.jpg",
  applicationTwo: "/images/inspiration/fashion/adidas-logo-design/adidas-application-2.jpg",
  applicationThree: "/images/inspiration/fashion/adidas-logo-design/adidas-application-3.jpg",
};

const ALT = {
  hero: "Adidas three stripes logo in black on a clean white background",
};

const SWATCHES = [
  { color: "#000000", name: "Black", note: "Authority, precision, and universal contrast across sportswear applications" },
  { color: "#FFFFFF", name: "White", note: "Clean negative space that lets the three stripes speak without competition" },
];

const BRAND_FACTS = [
  { label: "Founded", value: "1949" },
  { label: "Founder", value: "Adolf Dassler" },
  { label: "Headquarters", value: "Herzogenaurach, Germany" },
  { label: "Business Scope", value: "Sportswear, footwear, accessories" },
];

const HIGHLIGHTS = [
  {
    icon: Layers,
    title: "Three Stripes, Three Elements",
    text: "The modern Performance logo encodes a philosophy: performance, experience, and future. Three parallel strokes compress the brand's entire worldview into a visual rhythm.",
  },
  {
    icon: Zap,
    title: "From Function to Symbol",
    text: "The stripes began as a structural reinforcement on shoe uppers. Adidas turned a production necessity into one of the most recognizable patterns in visual identity.",
  },
  {
    icon: ScanSearch,
    title: "Instant Recognition Without Complexity",
    text: "A simple three-stroke pattern survives on tiny app icons, massive stadium branding, embroidery, and screenprint. No gradient, no interior detail, just silhouette.",
  },
  {
    icon: Palette,
    title: "Color Flexibility by Necessity",
    text: "Because the mark works in black or white alone, it can absorb campaign colors, material finishes, and category-specific palettes without losing core recognition.",
  },
  {
    icon: MonitorSmartphone,
    title: "Built for Product Integration",
    text: "The three stripes function as logo, product detail, and design pattern simultaneously. On a shoe sidewall, the mark is both brand signature and structural element.",
  },
  {
    icon: Users,
    title: "A Dual Identity System",
    text: "Adidas maintains two primary logos: the Trefoil for heritage and Originals, the Performance three stripes for modern sport. That duality lets the brand span culture and competition.",
  },
];

const EVOLUTION_MILESTONES = [
  [
    "1949-1971",
    "Adolf Dassler founded Adidas after splitting from his brother's company. The three stripes appeared early as functional reinforcement on football boots, gradually becoming a brand signature.",
  ],
  [
    "1972-1990",
    "The Trefoil logo debuted for lifestyle and heritage products, representing three continents united by sport. This period cemented the three stripes as the primary performance mark while the Trefoil handled culture and lifestyle.",
  ],
  [
    "1991-1997",
    "Adidas introduced the slanted three-stripe Performance logo. The diagonal angle added dynamism and distinguished modern sport products from the classic Originals line.",
  ],
  [
    "1997-Present",
    "The Performance logo was refined with cleaner proportions and better digital scalability. The three stripes now appear in two primary lockups: the standalone mark and the wordmark-plus-stripes combination.",
  ],
];

const RELATED_LINKS = [
  {
    name: "Nike Logo Analysis",
    href: "/inspiration/fashion/nike-logo-design",
    note: "Compare Adidas' three-stripe system to Nike's Swoosh and symbol-first strategy",
  },
  {
    name: "Under Armour Logo Design",
    href: "/inspiration/tech/under-armour-logo-design",
    note: "See how another athletic brand uses letterform and symbol differently",
  },
  {
    name: "Modern Style Logos",
    href: "/inspiration/style/modern",
    note: "Explore more contemporary geometric identities",
  },
];

const EXTERNAL_SOURCES = [
  {
    name: "Adidas Group History",
    href: "https://www.adidas-group.com/en/about/history/",
    note: "Official timeline from founding through modern brand development",
  },
  {
    name: "Design Week: Adidas Logo Evolution",
    href: "https://www.designweek.co.uk/issues/adidas-logo-evolution/",
    note: "Design-focused analysis of the three stripes and Trefoil development",
  },
  {
    name: "Logo Design Love: Adidas",
    href: "https://logodesignlove.com/adidas-logo",
    note: "Independent design resource on Adidas visual identity history",
  },
];

export const metadata: Metadata = {
  title: 'Adidas Logo Design Analysis - Three Stripes Identity',
  description: 'Adidas three stripes logo analysis: how three parallel strokes became a global sportswear symbol. Explore design philosophy and brand evolution.',
  keywords: ['adidas logo', 'three stripes logo', 'sportswear logo', 'athletic logo', 'adidas trefoil', 'logo analysis'],
  alternates: { canonical: PAGE_URL },
  openGraph: {
    type: "article",
    locale: "en_US",
    url: PAGE_URL,
    siteName: "Logo Review",
    title: "Adidas Logo Design Analysis - Three Stripes Identity",
    description:
      "Adidas three stripes logo: Performance, experience, and future. Discover the design philosophy behind the iconic sportswear brand.",
    images: [{ url: IMG.hero, width: 1200, height: 630, alt: ALT.hero }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Adidas Logo Design Analysis - Three Stripes Identity",
    description: "Adidas three stripes: how three parallel strokes became a global sportswear symbol.",
    images: [IMG.hero],
  },
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Adidas Logo Design Analysis - Three Stripes Identity",
  description:
    "Adidas three stripes logo: Performance, experience, and future. Discover the design philosophy behind the iconic sportswear brand and how three parallel strokes became a global symbol.",
  image: [`https://logoreview.org${IMG.hero}`],
  author: { "@type": "Organization", name: "Logo Review", url: "https://logoreview.org" },
  publisher: { "@type": "Organization", name: "Logo Review", url: "https://logoreview.org" },
  about: "Adidas logo design",
  keywords: "adidas logo, three stripes logo, sportswear logo, athletic logo, adidas trefoil, logo design analysis",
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
      <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-gray-500">{kicker}</p>
      <h2 id={id} className="mb-4 text-2xl font-bold tracking-tight text-gray-950 md:text-3xl">
        {title}
      </h2>
      {children ? <div className="text-base leading-7 text-gray-600">{children}</div> : null}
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
        className="h-auto w-full rounded-2xl border border-gray-200 bg-white shadow-[0_20px_60px_-30px_rgba(17,24,39,0.35)]"
      />
      <figcaption className="mt-3 text-xs leading-5 text-gray-500">{caption}</figcaption>
    </figure>
  );
}

export default function AdidasLogoPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Header />

      <main className="flex-1">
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
              <Link href="/inspiration/fashion" className="text-gray-500 transition-colors hover:text-gray-900">
                Fashion
              </Link>
              <span aria-hidden="true" className="text-gray-300">
                /
              </span>
              <span aria-current="page" className="font-medium text-gray-900">
                Adidas
              </span>
            </nav>
          </div>
        </div>

        <section className="relative overflow-hidden bg-gradient-to-br from-gray-950 via-gray-900 to-gray-700">
          <div aria-hidden="true" className="absolute -right-24 -top-28 h-96 w-96 rounded-full bg-white/10 blur-3xl" />
          <div aria-hidden="true" className="absolute -bottom-36 -left-24 h-[30rem] w-[30rem] rounded-full bg-gray-400/10 blur-3xl" />
          <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 md:py-20 lg:px-8 lg:py-24">
            <div className="grid items-center gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:gap-14">
              <div className="text-center lg:text-left">
                <p className="mb-4 text-xs font-semibold uppercase tracking-[0.22em] text-gray-300">
                  Brand identity breakdown
                </p>
                <h1 className="text-balance text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
                  Adidas Logo Analysis: The Power of Three Stripes
                </h1>
                <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-gray-200/95 lg:mx-0">
                  Adidas turned a structural shoe reinforcement into one of the most recognizable patterns in branding. 
                  Three parallel strokes now encode performance, experience, and future across sportswear, streetwear, and culture.
                </p>
                <div className="mt-7 flex flex-wrap justify-center gap-2 lg:justify-start">
                  {[INDUSTRY, ...STYLES, ...COLORS].map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-sm font-medium text-white backdrop-blur-sm"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              <EditorialImage
                src={IMG.hero}
                alt={ALT.hero}
                width={880}
                height={620}
                priority
                caption="Adidas' three stripes use parallel rhythm and geometric simplicity to create a mark that scales from embroidery to stadium signage."
                className="mx-auto w-full max-w-3xl"
              />
            </div>
          </div>
        </section>

        <section className="border-b border-gray-100 bg-white">
          <div className="mx-auto grid max-w-7xl gap-6 px-4 py-10 sm:px-6 md:grid-cols-2 xl:grid-cols-4 lg:px-8">
            {BRAND_FACTS.map((fact) => (
              <div key={fact.label} className="rounded-2xl border border-gray-200 bg-gray-50 p-5">
                <p className="text-sm font-medium text-gray-500">{fact.label}</p>
                <p className="mt-2 text-lg font-semibold text-gray-950">{fact.value}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
          <div className="grid gap-14 lg:grid-cols-[1.02fr_0.98fr]">
            <div>
              <SectionHeading kicker="Design concept" title="A functional origin that became a symbol" id="design-concept">
                <p>
                  The three stripes did not start as a logo. They began as a practical solution: Adolf Dassler added parallel 
                  leather bands to reinforce shoe uppers and improve durability. That structural role gave the pattern visibility 
                  on the product itself, and over time, the stripes became associated with the brand rather than the function.
                </p>
                <p className="mt-4">
                  This origin matters because it shaped how the Adidas logo behaves today. The stripes are not just a badge 
                  placed next to products—they are often part of the product. On a classic football boot or a Stan Smith sneaker, 
                  the three stripes function as structural detail, visual accent, and brand signature simultaneously.
                </p>
                <p className="mt-4">
                  Modern Adidas branding builds on that integration. The three-stripe Performance logo compresses the brand&apos;s 
                  philosophy into a simple geometric rhythm: performance (what the product does), experience (how it feels), 
                  and future (where it leads). Three strokes, three elements, one identity system.
                </p>
              </SectionHeading>

              <div className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm">
                <h3 className="text-lg font-semibold text-gray-950">Why the three stripes work</h3>
                <ul className="mt-4 space-y-3 text-sm leading-6 text-gray-600">
                  <li className="flex gap-3">
                    <BadgeCheck className="mt-0.5 h-5 w-5 flex-none text-gray-900" />
                    <span>A simple pattern that survives reproduction at any scale without losing recognition.</span>
                  </li>
                  <li className="flex gap-3">
                    <BadgeCheck className="mt-0.5 h-5 w-5 flex-none text-gray-900" />
                    <span>A functional origin that lets the mark appear on product surfaces as part of design, not just labeling.</span>
                  </li>
                  <li className="flex gap-3">
                    <BadgeCheck className="mt-0.5 h-5 w-5 flex-none text-gray-900" />
                    <span>A dual identity system (Performance and Originals) that lets the brand span sport and culture without diluting either.</span>
                  </li>
                </ul>
              </div>
            </div>

            <div>
              <SectionHeading kicker="Key takeaways" title="Design strengths of the Adidas identity" id="effectiveness">
                <p>
                  The Adidas logo system succeeds because it stays simple enough to be everywhere, but distinctive enough to 
                  be unmistakable. That balance is rare in a category crowded with swooshes, leaping cats, and abstract marks.
                </p>
              </SectionHeading>

              <div className="grid gap-4 sm:grid-cols-2">
                {HIGHLIGHTS.map(({ icon: Icon, title, text }) => (
                  <div key={title} className="rounded-2xl border border-gray-200 bg-gray-50 p-5">
                    <div className="mb-4 inline-flex rounded-xl bg-white p-3 shadow-sm ring-1 ring-gray-200">
                      <Icon className="h-5 w-5 text-gray-900" />
                    </div>
                    <h3 className="text-lg font-semibold text-gray-950">{title}</h3>
                    <p className="mt-2 text-sm leading-6 text-gray-600">{text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="border-y border-gray-100 bg-gray-50">
          <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
            <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
              <div>
                <SectionHeading kicker="Color strategy" title="Black, white, and nothing extra" id="color-strategy">
                  <p>
                    Adidas relies on a strict monochrome palette for core brand applications. Black and white provide maximum 
                    contrast, clean reproduction, and instant recognition across materials—from leather embossing to screen 
                    print to digital render.
                  </p>
                  <p className="mt-4">
                    The restraint is strategic. By avoiding a proprietary brand color, Adidas lets the three stripes adapt 
                    to product lines, seasonal campaigns, and category-specific palettes. A black mark on a white shoe 
                    looks premium. A white mark on a dark kit looks sharp. A tonal mark on an Originals sneaker feels 
                    heritage-conscious.
                  </p>
                  <p className="mt-4">
                    This flexibility is one reason the Adidas logo survives across such a wide range: football boots, 
                    basketball shoes, running gear, lifestyle apparel, and streetwear collaborations all use the same 
                    underlying mark without needing a different logo for each context.
                  </p>
                </SectionHeading>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                {SWATCHES.map((swatch) => (
                  <div key={swatch.name} className="rounded-3xl border border-gray-200 bg-white p-5 shadow-sm">
                    <div
                      className="h-24 rounded-2xl border border-black/5"
                      style={{ backgroundColor: swatch.color }}
                      aria-hidden="true"
                    />
                    <div className="mt-4 flex items-center justify-between gap-4">
                      <div>
                        <p className="font-semibold text-gray-950">{swatch.name}</p>
                        <p className="text-xs font-medium uppercase tracking-[0.16em] text-gray-400">{swatch.color}</p>
                      </div>
                      <Maximize2 className="h-4 w-4 text-gray-400" />
                    </div>
                    <p className="mt-3 text-sm leading-6 text-gray-600">{swatch.note}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
          <div className="grid gap-14 lg:grid-cols-[1fr_1fr]">
            <div>
              <SectionHeading kicker="Typography" title="A clean sans-serif wordmark that supports the stripes" id="typography">
                <p>
                  The Adidas wordmark uses a bold, geometric sans-serif that feels modern without trying to be trendy. 
                  Rounded letterforms like the &apos;a&apos; and &apos;d&apos; give the typography a friendly, approachable quality that 
                  balances the precision of the three-stripe mark.
                </p>
                <p className="mt-4">
                  When the wordmark appears with the stripes, the hierarchy is clear: the geometric pattern carries 
                  the visual weight, while the typography clarifies the brand name. That separation lets Adidas use 
                  the standalone stripes in high-recognition contexts (shoes, apparel, campaigns) while reserving the 
                  wordmark for formal brand lockups and corporate communications.
                </p>
              </SectionHeading>
            </div>

            <div>
              <SectionHeading kicker="Evolution" title="From function to icon" id="evolution">
                <p>
                  Adidas did not rebuild its identity every decade. It refined one strong idea—three parallel strokes—and 
                  let familiarity compound across sport, culture, and lifestyle.
                </p>
              </SectionHeading>

              <div className="space-y-4">
                {EVOLUTION_MILESTONES.map(([period, text]) => (
                  <div key={period} className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
                    <p className="text-sm font-semibold uppercase tracking-[0.18em] text-gray-400">{period}</p>
                    <p className="mt-2 text-sm leading-6 text-gray-600">{text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="border-y border-gray-100 bg-white">
          <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
            <div className="grid gap-12 lg:grid-cols-[1.02fr_0.98fr]">
              <div>
                <SectionHeading kicker="Brand context" title="A dual identity for sport and culture" id="brand-context">
                  <p>
                    Adidas maintains two primary logo systems: the Performance three stripes for modern sport, and the 
                    Trefoil for heritage and Originals products. That duality is unusual, but it lets the brand speak 
                    to different audiences without diluting either message.
                  </p>
                  <p className="mt-4">
                    The Trefoil represents Adidas&apos; roots: three leaves for Europe, the Americas, and Africa, united by 
                    sport. It appears on lifestyle products, collaborations, and heritage-inspired lines. The Performance 
                    three stripes represent forward motion, competition, and technical sportswear.
                  </p>
                  <p className="mt-4">
                    Both marks are unmistakably Adidas, but they signal different things. One says &quot;this brand has history.&quot; 
                    The other says &quot;this brand performs.&quot; That range—from cultural credibility to athletic authority—is what 
                    makes the Adidas identity system work across streetwear and stadium alike.
                  </p>
                </SectionHeading>
              </div>

              <div>
                <SectionHeading kicker="Application system" title="A logo that becomes part of the product" id="application-system">
                  <p>
                    The three stripes behave differently than most logos. On a shoe, they often function as a sidewall 
                    panel, a ventilation detail, or a structural accent—not just a brand badge applied after the fact. 
                    That integration is what makes Adidas branding feel natural rather than imposed.
                  </p>
                  <p className="mt-4">
                    The mark scales from embroidered logos on apparel (where thin parallel lines reproduce cleanly) to 
                    molded rubber details on footwear soles. It works in tonal applications (white-on-white, 
                    black-on-black) and high-contrast lockups (black on neon, white on dark). That flexibility comes 
                    from one trait: the three-stroke pattern is so simple that it survives almost any production method 
                    without losing recognition.
                  </p>
                </SectionHeading>
              </div>
            </div>
          </div>
        </section>

        <section className="border-y border-gray-100 bg-gray-50">
          <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
            <SectionHeading kicker="Visual evidence" title="The three stripes across product, time, and application" id="visual-evidence">
              <p>These visuals show how the Adidas logo behaves in real brand contexts: from evolution timeline to product integration.</p>
            </SectionHeading>
            <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-start">
              <EditorialImage
                src={IMG.evolution}
                alt="Adidas logo evolution from early three-stripe functional design to modern Performance logo"
                width={1000}
                height={400}
                caption="A simple pattern gains recognition through consistent use across decades of sport and lifestyle products."
              />
              <EditorialImage
                src={IMG.applicationOne}
                alt="Adidas three stripes applied on sportswear products"
                width={800}
                height={600}
                caption="On apparel, the three stripes function as both brand signature and design detail."
              />
            </div>
            <div className="mt-8 grid gap-8 md:grid-cols-2">
              <EditorialImage
                src={IMG.applicationTwo}
                alt="Adidas three stripes on footwear products"
                width={800}
                height={600}
                caption="On footwear, the stripes often become part of the shoe structure, not just a label."
              />
              <EditorialImage
                src={IMG.applicationThree}
                alt="Adidas branding across marketing materials and product packaging"
                width={800}
                height={600}
                caption="The same three-stroke pattern works across packaging, retail, and digital contexts."
              />
            </div>
          </div>
        </section>

        <section className="border-y border-gray-100 bg-gray-50">
          <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
            <div className="grid gap-8 lg:grid-cols-[1fr_1fr]">
              <div className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm">
                <SectionHeading kicker="Keep exploring" title="Related internal reads" id="related-links">
                  <p>Use these pages to compare Adidas&apos; three-stripe strategy with other sportswear and minimalist identity systems.</p>
                </SectionHeading>
                <div className="space-y-4">
                  {RELATED_LINKS.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      className="group flex items-start justify-between gap-4 rounded-2xl border border-gray-200 p-4 transition hover:border-gray-900 hover:bg-gray-50"
                    >
                      <div>
                        <p className="font-semibold text-gray-950 group-hover:text-gray-900">{link.name}</p>
                        <p className="mt-1 text-sm leading-6 text-gray-600">{link.note}</p>
                      </div>
                      <ArrowRight className="mt-1 h-5 w-5 flex-none text-gray-400 transition group-hover:translate-x-1 group-hover:text-gray-900" />
                    </Link>
                  ))}
                </div>
              </div>

              <div className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm">
                <SectionHeading kicker="Sources" title="Reference links used for factual grounding" id="sources">
                  <p>These sources help anchor the timeline, founding facts, and design history around the Adidas identity.</p>
                </SectionHeading>
                <div className="space-y-4">
                  {EXTERNAL_SOURCES.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-start justify-between gap-4 rounded-2xl border border-gray-200 p-4 transition hover:border-gray-900 hover:bg-gray-50"
                    >
                      <div>
                        <p className="font-semibold text-gray-950 group-hover:text-gray-900">{link.name}</p>
                        <p className="mt-1 text-sm leading-6 text-gray-600">{link.note}</p>
                      </div>
                      <ExternalLink className="mt-1 h-5 w-5 flex-none text-gray-400 transition group-hover:text-gray-900" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-gray-950">
          <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-18">
            <div className="rounded-[2rem] border border-white/10 bg-white/[0.04] px-6 py-8 sm:px-8 lg:flex lg:items-center lg:justify-between lg:gap-10">
              <div className="max-w-3xl">
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gray-400">Need more logo inspiration?</p>
                <h2 className="mt-3 text-3xl font-bold tracking-tight text-white md:text-4xl">
                  Ready to create a logo that performs? Get inspired by Adidas&apos; three stripes
                </h2>
                <p className="mt-4 text-base leading-7 text-gray-300">
                  The Adidas identity shows how a simple pattern can encode philosophy, span sport and culture, and survive 
                  across product, packaging, and digital. Study more sportswear identities to understand what makes an 
                  athletic brand mark work.
                </p>
              </div>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row lg:mt-0">
                <Link
                  href="/inspiration/fashion"
                  className="inline-flex items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-semibold text-gray-950 transition hover:bg-gray-200"
                >
                  Explore fashion logos
                </Link>
                <Link
                  href="/inspiration"
                  className="inline-flex items-center justify-center rounded-full border border-white/15 px-6 py-3 text-sm font-semibold text-white transition hover:border-white/30 hover:bg-white/5"
                >
                  Browse all inspiration
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(articleSchema),
        }}
      />
    </div>
  );
}

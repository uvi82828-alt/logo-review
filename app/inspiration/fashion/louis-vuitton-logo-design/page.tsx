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
  Zap,
  Layers,
  Crown,
} from "lucide-react";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";

const INDUSTRY = "Fashion / Luxury";
const STYLES = ["Luxury", "Vintage"];
const COLORS = ["Brown", "Gold"];
const PAGE_URL = "https://logoreview.org/inspiration/fashion/louis-vuitton-logo-design";

const IMG = {
  hero: "/images/inspiration/fashion/louis-vuitton-logo-design/hero-louis-vuitton-brand-scene.jpg",
  hero2x: "/images/inspiration/fashion/louis-vuitton-logo-design/hero-louis-vuitton-brand-scene@2x.jpg",
  evolution: "/images/inspiration/fashion/louis-vuitton-logo-design/logo-evolution-louis-vuitton-timeline.jpg",
  monogram: "/images/inspiration/fashion/louis-vuitton-logo-design/monogram-applications-louis-vuitton-products.jpg",
  detail: "/images/inspiration/fashion/louis-vuitton-logo-design/logo-detail-louis-vuitton-lv-closeup.jpg",
  detail2x: "/images/inspiration/fashion/louis-vuitton-logo-design/logo-detail-louis-vuitton-lv-closeup@2x.jpg",
};

const ALT = {
  hero: "Louis Vuitton luxury brand hero image featuring iconic LV monogram products and Parisian flagship",
  evolution: "Louis Vuitton logo evolution from 1854 founding to contemporary monogram variations",
  monogram: "Louis Vuitton monogram pattern applications across leather goods, accessories, and fashion items",
  detail: "Louis Vuitton LV monogram close-up showing interlocking letter design and floral motifs",
};

const SWATCHES = [
  { color: "#8B6F47", name: "Signature Brown", note: "The iconic brown of LV Monogram Canvas, signaling heritage and craftsmanship across luggage and leather goods" },
  { color: "#D4AF37", name: "Luxury Gold", note: "Premium metallic accent that elevates the monogram on hardware, clasps, and limited-edition pieces" },
  { color: "#F5E6D3", name: "Canvas Beige", note: "The light backdrop of the classic Monogram Canvas, providing contrast that makes the brown and gold elements pop" },
  { color: "#1A1A1A", name: "Deep Black", note: "Used for formal wordmark applications and understated luxury products that favor discretion over pattern" },
];

const BRAND_FACTS = [
  { label: "Founded", value: "1854" },
  { label: "Founder", value: "Louis Vuitton" },
  { label: "Headquarters", value: "Paris, France" },
  { label: "Business Scope", value: "Luxury goods (luggage, fashion, accessories)" },
];

const HIGHLIGHTS = [
  {
    icon: Crown,
    title: "A Son's Tribute to His Father",
    text: "Georges Vuitton created the LV monogram in 1896 to honor his father Louis. The interlocking letters bind family legacy to visual identity, making founder heritage the core of brand recognition for over 160 years.",
  },
  {
    icon: Layers,
    title: "Pattern as Brand Protection",
    text: "The Monogram Canvas was designed to combat counterfeiting. Its complex floral and geometric motifs made reproduction difficult, turning anti-fraud strategy into one of fashion's most recognizable patterns.",
  },
  {
    icon: Zap,
    title: "Art Nouveau Meets Japanese Crests",
    text: "The monogram draws from late 19th-century Art Nouveau and Japanese family crests. This cross-cultural design foundation gives the LV pattern timeless appeal that transcends fashion cycles.",
  },
  {
    icon: ScanSearch,
    title: "Recognition Through Repetition",
    text: "The LV monogram works as both standalone emblem and repeating surface pattern. When tiled across canvas, it creates brand density that communicates luxury before you even focus on individual elements.",
  },
  {
    icon: Palette,
    title: "Brown-Beige-Gold Harmony",
    text: "The signature color palette of brown canvas, beige background, and gold accents creates warmth that distinguishes LV from the stark black-and-white minimalism of other luxury houses.",
  },
  {
    icon: MonitorSmartphone,
    title: "Material as Medium",
    text: "Unlike logos that sit on products as labels, the LV monogram often becomes the product surface itself. Monogram Canvas, Damier patterns, and embossed leather treat the logo as material, not just mark.",
  },
];

const EVOLUTION_MILESTONES = [
  [
    "1854-1896",
    "Louis Vuitton founded his eponymous trunk-making business in Paris. The original mark was his stylized signature applied to luggage and travel trunks. This period established the brand's reputation for innovative, durable travel goods.",
  ],
  [
    "1896",
    "Georges Vuitton created the iconic LV monogram to honor his father and combat counterfeiting. The design featured interlocking L and V letters alongside floral motifs and geometric patterns, inspired by Art Nouveau and Japanese family crests.",
  ],
  [
    "1896-1980s",
    "The Monogram Canvas became the brand's signature, appearing on luggage, handbags, and accessories. The brown-and-beige pattern with gold accents established visual recognition across global markets.",
  ],
  [
    "1980s-1990s",
    "Louis Vuitton expanded beyond luggage into fashion and accessories. The monogram appeared on new product categories while maintaining its original form, proving the design's adaptability.",
  ],
  [
    "2003-2019",
    "Collaborations with artists like Takashi Murakami introduced colorful variations (Multicolore, Monogramouflage). These limited editions reinterpreted the classic monogram without replacing it, demonstrating controlled evolution.",
  ],
  [
    "2019-Present",
    "Creative directors continue referencing the 1896 monogram while introducing subtle updates. The 'SINCE 1854' collection and artist collaborations show how the original design spans heritage and contemporary fashion.",
  ],
];

const RELATED_LINKS = [
  {
    name: "Gucci Logo Design",
    href: "/inspiration/fashion/gucci-logo-design",
    note: "Compare Louis Vuitton's monogram to Gucci's interlocking GG and see how two heritage houses approach founder-initial branding differently",
  },
  {
    name: "Chanel Logo Design",
    href: "/inspiration/fashion/chanel-logo-design",
    note: "Explore how Chanel uses interlocking CC letters to create luxury recognition, contrasting with LV's pattern-first approach",
  },
  {
    name: "Prada Logo Analysis",
    href: "/inspiration/fashion/prada-logo-design",
    note: "See how Prada's wordmark-first identity differs from Louis Vuitton's monogram-centric visual system",
  },
];

const EXTERNAL_SOURCES = [
  {
    name: "Louis Vuitton Official Heritage",
    href: "https://us.louisvuitton.com/eng-us/magazine/articles/heritage",
    note: "Official brand timeline from 1854 founding through modern creative direction and global expansion",
  },
  {
    name: "Harper's Bazaar: LV Monogram History",
    href: "https://www.harpersbazaar.com.sg/fashion/louis-vuitton-since-1854-monogram",
    note: "In-depth look at the monogram's creation, the 1896 design process, and contemporary reinterpretations",
  },
  {
    name: "Louis Vuitton Wikipedia",
    href: "https://en.wikipedia.org/wiki/Louis_Vuitton",
    note: "Comprehensive encyclopedia entry covering brand history, corporate structure, and cultural impact",
  },
];

export const metadata: Metadata = {
  title: 'Louis Vuitton Logo Analysis - LV Monogram Heritage',
  description: "Louis Vuitton LV monogram logo analysis: how a son's tribute became the world's most recognized luxury pattern. Explore 160 years of brand heritage.",
  keywords: ['louis vuitton logo', 'lv monogram', 'luxury logo', 'fashion logo', 'louis vuitton pattern'],
  alternates: { canonical: PAGE_URL },
  openGraph: {
    type: "article",
    locale: "en_US",
    url: PAGE_URL,
    siteName: "Logo Review",
    title: "Louis Vuitton Logo Design Analysis - LV Monogram & Heritage | Logo Review",
    description:
      "Louis Vuitton logo design: The iconic LV monogram, 160-year heritage, and luxury brand visual identity. Discover the craftsmanship behind the world's most valuable luxury brand.",
    images: [{ url: IMG.hero, width: 1200, height: 630, alt: ALT.hero }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Louis Vuitton Logo Design Analysis - LV Monogram & Heritage",
    description: "Louis Vuitton LV monogram: how a son's tribute to his father became the world's most recognized luxury pattern.",
    images: [IMG.hero],
  },
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Louis Vuitton Logo Design Analysis - LV Monogram & Heritage | Logo Review",
  description:
    "Louis Vuitton logo design: The iconic LV monogram, 160-year heritage, and luxury brand visual identity. Discover the craftsmanship behind the world's most valuable luxury brand.",
  image: [`https://logoreview.org${IMG.hero}`],
  author: { "@type": "Organization", name: "Logo Review", url: "https://logoreview.org" },
  publisher: { "@type": "Organization", name: "Logo Review", url: "https://logoreview.org" },
  about: "Louis Vuitton logo design",
  keywords: "louis vuitton logo, lv monogram, luxury logo, fashion logo, louis vuitton pattern, logo design analysis",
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

export default function LouisVuittonLogoPage() {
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
                Louis Vuitton
              </span>
            </nav>
          </div>
        </div>

        <section className="relative overflow-hidden bg-gradient-to-br from-amber-950 via-amber-900 to-amber-700">
          <div aria-hidden="true" className="absolute -right-24 -top-28 h-96 w-96 rounded-full bg-white/10 blur-3xl" />
          <div aria-hidden="true" className="absolute -bottom-36 -left-24 h-[30rem] w-[30rem] rounded-full bg-amber-400/10 blur-3xl" />
          <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 md:py-20 lg:px-8 lg:py-24">
            <div className="grid items-center gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:gap-14">
              <div className="text-center lg:text-left">
                <p className="mb-4 text-xs font-semibold uppercase tracking-[0.22em] text-amber-300">
                  Brand identity breakdown
                </p>
                <h1 className="text-balance text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
                  Louis Vuitton Logo Analysis: A Monogram Built for 160 Years
                </h1>
                <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-amber-100/95 lg:mx-0">
                  Created in 1896 by Georges Vuitton to honor his father, the LV monogram combines Art Nouveau elegance with 
                  anti-counterfeit strategy. Today it stands as one of fashion's most recognized patterns—proof that heritage 
                  design can protect brand value while defining luxury aesthetics.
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
                caption="Louis Vuitton's LV monogram transforms founder initials into a pattern system that covers products, defines luxury, and protects against imitation across 160 years of fashion history."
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
              <SectionHeading kicker="Design concept" title="A son's tribute that became a global language of luxury" id="design-concept">
                <p>
                  When Louis Vuitton founded his trunk-making business in 1854, he revolutionized travel with flat-topped, 
                  stackable luggage designed for the emerging railway age. His innovative approach attracted elite clientele, 
                  but it also attracted imitators. By the 1890s, counterfeiters were copying his designs with increasing sophistication.
                </p>
                <p className="mt-4">
                  In 1896, Georges Vuitton—Louis's son and successor—created the LV monogram as both tribute and defense. The 
                  interlocking L and V letters honored his father's legacy while the complex floral and geometric motifs made 
                  reproduction difficult. This dual purpose—heritage encoding plus brand protection—gave the monogram strategic 
                  depth that purely aesthetic logos lack.
                </p>
                <p className="mt-4">
                  The design drew from two powerful influences: the Art Nouveau movement flourishing across Europe, and Japanese 
                  family crests (mon) that the Vuitton family encountered through their international clientele. This cross-cultural 
                  synthesis created a pattern that felt both contemporary and timeless, Western and Eastern, decorative and structural.
                </p>
              </SectionHeading>

              <div className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm">
                <h3 className="text-lg font-semibold text-gray-950">Why the LV monogram endures</h3>
                <ul className="mt-4 space-y-3 text-sm leading-6 text-gray-600">
                  <li className="flex gap-3">
                    <BadgeCheck className="mt-0.5 h-5 w-5 flex-none text-gray-900" />
                    <span>A founder-honoring design that encodes family legacy into visual identity, making authenticity part of the brand's DNA.</span>
                  </li>
                  <li className="flex gap-3">
                    <BadgeCheck className="mt-0.5 h-5 w-5 flex-none text-gray-900" />
                    <span>Anti-counterfeit pattern complexity that turned practical protection into iconic aesthetics recognized worldwide.</span>
                  </li>
                  <li className="flex gap-3">
                    <BadgeCheck className="mt-0.5 h-5 w-5 flex-none text-gray-900" />
                    <span>Cross-cultural design foundations from Art Nouveau and Japanese crests that transcend fashion cycles and geographic boundaries.</span>
                  </li>
                </ul>
              </div>
            </div>

            <div>
              <SectionHeading kicker="Key takeaways" title="Design strengths of the Louis Vuitton identity" id="effectiveness">
                <p>
                  The Louis Vuitton logo system succeeds because it treats the monogram as both mark and material. The interlocking 
                  letters appear as standalone hardware, repeated patterns on canvas, embossed leather details, and woven textiles. 
                  That material integration is rare in luxury branding.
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
                <SectionHeading kicker="Color strategy" title="Brown, beige, and gold—the warmth of heritage luxury" id="color-strategy">
                  <p>
                    Louis Vuitton's color palette stands apart from the black-and-white minimalism favored by many luxury houses. 
                    The signature brown-beige-gold combination creates warmth and accessibility while maintaining premium positioning. 
                    This choice reflects the brand's origins in travel goods—colors that suggest leather, journey, and craftsmanship.
                  </p>
                  <p className="mt-4">
                    The brown canvas with beige background provides neutral versatility that works across product categories, 
                    from luggage to handbags to accessories. Gold accents elevate the palette, adding metallic luxury that 
                    catches light and signals premium positioning without requiring bold color statements.
                  </p>
                  <p className="mt-4">
                    This warm, earthy approach distinguishes Louis Vuitton from competitors who favor stark monochrome or 
                    bold primary colors. The palette feels lived-in, approachable, and simultaneously expensive—a difficult 
                    balance that the brand has maintained across collaborations and limited editions.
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
              <SectionHeading kicker="Typography" title="Serif elegance that speaks of tradition" id="typography">
                <p>
                  The Louis Vuitton wordmark uses a custom serif typeface that reinforces heritage and craftsmanship. The 
                  straight "V" overlapping the italicized "L" creates a distinctive lockup that's immediately recognizable 
                  even without the surrounding monogram pattern. The serif letterforms communicate stability, tradition, 
                  and permanence.
                </p>
                <p className="mt-4">
                  When the wordmark appears alongside the LV monogram, the hierarchy shifts based on context. On Monogram 
                  Canvas products, the repeating pattern dominates visual attention while the wordmark provides brand name 
                  clarity on labels and hardware. On formal communications and retail signage, the wordmark often takes 
                  precedence.
                </p>
              </SectionHeading>
            </div>

            <div>
              <SectionHeading kicker="Evolution" title="From founder signature to pattern empire" id="evolution">
                <p>
                  The Louis Vuitton logo evolved through strategic refinements rather than radical reinventions. Each change 
                  strengthened the connection between family heritage and brand identity while adapting to new markets and 
                  product categories.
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
                <SectionHeading kicker="Brand context" title="A monogram that becomes the product surface" id="brand-context">
                  <p>
                    Louis Vuitton's monogram occupies a unique position in luxury branding: it functions simultaneously as logo, 
                    pattern, and material. Unlike marks that sit on products as labels, the LV often becomes the product surface 
                    itself—woven into canvas, embossed into leather, cast into hardware. This integration is what makes the 
                    Louis Vuitton identity system so powerful.
                  </p>
                  <p className="mt-4">
                    A handbag covered in repeated LV patterns communicates brand identity through visual density. A single embossed 
                    logo on leather communicates refinement and restraint. Both use the same underlying design, adapted to context. 
                    That flexibility lets Louis Vuitton span heritage luggage and contemporary fashion without fragmenting its visual identity.
                  </p>
                  <p className="mt-4">
                    Creative directors from Marc Jacobs to Nicolas Ghesquière have worked within this system rather than replacing it. 
                    They've applied the monogram to new categories—streetwear collaborations, digital applications, artist partnerships—while 
                    maintaining its core recognition. That adaptability is what makes the LV a truly timeless design.
                  </p>
                </SectionHeading>
              </div>

              <div>
                <SectionHeading kicker="Application system" title="Logo as material, pattern as product" id="application-system">
                  <p>
                    The LV monogram behaves differently than most luxury logos. It appears as standalone hardware on handbags, 
                    as repeated pattern across luggage and accessories, as embossed detail on leather goods, and as woven textile 
                    in apparel. That material flexibility is central to Louis Vuitton's brand density.
                  </p>
                  <p className="mt-4">
                    This application system creates multiple recognition points across a single product. A Louis Vuitton bag might 
                    feature LV hardware, monogram-patterned canvas, and embossed leather trim—all using the same core visual 
                    vocabulary. That consistency builds brand recognition through repetition without requiring different logos 
                    for different product categories.
                  </p>
                </SectionHeading>
              </div>
            </div>
          </div>
        </section>

        <section className="border-y border-gray-100 bg-gray-50">
          <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
            <SectionHeading kicker="Visual evidence" title="The LV monogram across product, time, and application" id="visual-evidence">
              <p>These visuals show how the Louis Vuitton logo behaves in real brand contexts: from evolution timeline to product integration.</p>
            </SectionHeading>
            <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-start">
              <EditorialImage
                src={IMG.evolution}
                alt={ALT.evolution}
                width={1000}
                height={400}
                caption="From 1854 founding signature to 1896 monogram to contemporary variations—the LV design has evolved through refinement, not replacement."
              />
              <EditorialImage
                src={IMG.detail}
                alt={ALT.detail}
                width={800}
                height={600}
                caption="The interlocking LV letters form the centerpiece of a pattern system that includes floral motifs, geometric shapes, and the signature brown-beige palette."
              />
            </div>
            <div className="mt-8">
              <EditorialImage
                src={IMG.monogram}
                alt={ALT.monogram}
                width={1200}
                height={600}
                caption="The LV monogram adapts across luggage, handbags, accessories, and fashion items while maintaining its distinctive identity across 160 years of product evolution."
              />
            </div>
          </div>
        </section>

        <section className="border-y border-gray-100 bg-gray-50">
          <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
            <div className="grid gap-8 lg:grid-cols-[1fr_1fr]">
              <div className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm">
                <SectionHeading kicker="Keep exploring" title="Related internal reads" id="related-links">
                  <p>Compare Louis Vuitton's monogram approach with other luxury fashion identity systems.</p>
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
                  <p>These sources anchor the timeline, founding facts, and design history of the Louis Vuitton identity.</p>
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

        <section className="bg-amber-950">
          <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-18">
            <div className="rounded-[2rem] border border-white/10 bg-white/[0.04] px-6 py-8 sm:px-8 lg:flex lg:items-center lg:justify-between lg:gap-10">
              <div className="max-w-3xl">
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-amber-400">Need more logo inspiration?</p>
                <h2 className="mt-3 text-3xl font-bold tracking-tight text-white md:text-4xl">
                  ✨ Ready to craft a timeless brand identity? Get inspired by Louis Vuitton's heritage monogram and design your luxury logo today!
                </h2>
                <p className="mt-4 text-base leading-7 text-amber-200">
                  The Louis Vuitton monogram shows how founder initials can become a global symbol of luxury through strategic design. 
                  Explore more fashion logos to understand what makes heritage brand marks work across materials, eras, and markets.
                </p>
              </div>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row lg:mt-0">
                <Link
                  href="/inspiration/fashion"
                  className="inline-flex items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-semibold text-amber-950 transition hover:bg-amber-50"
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

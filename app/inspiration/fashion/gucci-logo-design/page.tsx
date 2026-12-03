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
const STYLES = ["Classic", "Monogram"];
const COLORS = ["Black", "Gold", "Green-Red"];
const PAGE_URL = "https://logoreview.org/inspiration/fashion/gucci-logo-design";

const IMG = {
  hero: "/images/inspiration/fashion/gucci-logo-design/gucci-hero.jpg",
  hero2x: "/images/inspiration/fashion/gucci-logo-design/gucci-hero@2x.jpg",
  evolution: "/images/inspiration/fashion/gucci-logo-design/gucci-logo-evolution.jpg",
  ggSymbol: "/images/inspiration/fashion/gucci-logo-design/gucci-gg-symbol.jpg",
  applications: "/images/inspiration/fashion/gucci-logo-design/gucci-logo-applications.jpg",
  applications2x: "/images/inspiration/fashion/gucci-logo-design/gucci-logo-applications@2x.jpg",
};

const ALT = {
  hero: "Gucci luxury brand hero image with Florence backdrop",
  evolution: "Gucci logo evolution from 1921 to present day",
  ggSymbol: "Gucci interlocking GG symbol detail",
  applications: "Gucci GG logo applications on luxury products",
};

const SWATCHES = [
  { color: "#000000", name: "Black", note: "Timeless elegance and luxury authority across leather goods and formal applications" },
  { color: "#C19A6B", name: "Gold", note: "Premium heritage and craftsmanship that signals exclusivity and Italian luxury lineage" },
  { color: "#006241", name: "Gucci Green", note: "Connection to Italian heritage through the national flag, applied across webbing and accents" },
  { color: "#B6002D", name: "Gucci Red", note: "Paired with green as a signature stripe, anchoring the brand's visual identity system" },
];

const BRAND_FACTS = [
  { label: "Founded", value: "1921" },
  { label: "Founder", value: "Guccio Gucci" },
  { label: "Headquarters", value: "Florence, Italy" },
  { label: "Business Scope", value: "Luxury leather goods, fashion, accessories" },
];

const HIGHLIGHTS = [
  {
    icon: Crown,
    title: "Heritage Encoded in Form",
    text: "The interlocking Gs represent Guccio Gucci&apos;s initials, binding founder legacy to visual identity. Every product carries the founder&apos;s name as a permanent stamp of authenticity and craftsmanship.",
  },
  {
    icon: Layers,
    title: "A Monogram Built for Pattern",
    text: "The double-G design scales from a single embossed logo on leather to repeated monogram patterns on canvas. One shape works as both mark and textile design, creating brand density without complexity.",
  },
  {
    icon: Zap,
    title: "From Family Crest to Global Icon",
    text: "Aldo Gucci designed the interlocking Gs in 1933 to honor his father. That family-first symbol became one of the most recognized luxury marks worldwide—proof that personal meaning can scale globally.",
  },
  {
    icon: ScanSearch,
    title: "Instant Recognition at Any Scale",
    text: "The interlocking design survives on tiny hardware engravings, large retail signage, and everything between. Its geometric simplicity guarantees recognition whether stamped in gold or woven into fabric.",
  },
  {
    icon: Palette,
    title: "Color Flexibility Across Eras",
    text: "The GG monogram works in black leather elegance, gold hardware luxury, or green-red stripe accents. That versatility lets Gucci span classic heritage and bold contemporary without changing the core mark.",
  },
  {
    icon: MonitorSmartphone,
    title: "A Mark That Becomes Material",
    text: "Unlike most logos that sit on products, the Gucci GG often becomes the product surface itself. Monogram canvas, embossed leather, and hardware patterns treat the logo as material, not just label.",
  },
];

const EVOLUTION_MILESTONES = [
  [
    "1921-1929",
    "Guccio Gucci founded the brand in Florence after working at London's Savoy Hotel. The original logo was his stylized italicized signature, applied to early leather goods and luggage.",
  ],
  [
    "1929-1933",
    "Gucci refined his signature mark, adding a capital 'G' before his surname. This period saw the brand expand from luggage to a broader range of leather accessories.",
  ],
  [
    "1933-1960s",
    "Aldo Gucci designed the interlocking double-G logo to honor his father. The two capital Gs facing each other created a chain-link visual that became synonymous with Italian luxury heritage.",
  ],
  [
    "1960s-1990",
    "The GG monogram exploded in popularity, appearing on handbags, luggage, and accessories. This era established the double-G as a status symbol recognized worldwide as a marker of luxury and authenticity.",
  ],
  [
    "1990-2018",
    "Under creative directors like Tom Ford and Frida Giannini, Gucci refined the logo system. The interlocking Gs appeared in various lockups: standalone monogram, wordmark combinations, and pattern applications.",
  ],
  [
    "2019-Present",
    "Alessandro Michele introduced an overlapping Gs variation while keeping the classic interlocking design. The GG monogram now spans heritage collections and contemporary fashion, proving its timeless adaptability.",
  ],
];

const RELATED_LINKS = [
  {
    name: "Prada Logo Analysis",
    href: "/inspiration/fashion/prada-logo-design",
    note: "Compare Gucci&apos;s GG monogram to Prada's wordmark-first identity and minimalist luxury approach",
  },
  {
    name: "Chanel Logo Design",
    href: "/inspiration/fashion/chanel-logo-design",
    note: "See how another heritage luxury house uses interlocking letters to encode founder legacy",
  },
  {
    name: "Louis Vuitton Logo Design",
    href: "/inspiration/fashion/louis-vuitton-logo-design",
    note: "Explore how monogram patterns define luxury brand identity across product categories",
  },
];

const EXTERNAL_SOURCES = [
  {
    name: "Gucci Official Heritage",
    href: "https://www.gucci.com/int/en/st/heritage",
    note: "Official brand timeline from founding through modern creative directions",
  },
  {
    name: "Britannica: Gucci History",
    href: "https://www.britannica.com/topic/Gucci",
    note: "Comprehensive encyclopedia entry on Gucci&apos;s origins, family history, and global expansion",
  },
  {
    name: "Designhill: Gucci Logo Analysis",
    href: "https://www.designhill.com/design-blog/decoding-the-gucci-logo-design-and-its-history/",
    note: "Detailed breakdown of the GG monogram evolution and design elements",
  },
];

export const metadata: Metadata = {
  title: 'Gucci Logo Analysis - Interlocking GG Monogram Identity',
  description: 'Gucci GG monogram logo analysis: how two interlocking letters became a recognizable luxury symbol. Explore heritage, craftsmanship, and Italian luxury design.',
  keywords: ['gucci logo', 'gucci gg logo', 'double g logo', 'luxury logo', 'fashion logo', 'gucci monogram'],
  alternates: { canonical: PAGE_URL },
  openGraph: {
    type: "article",
    locale: "en_US",
    url: PAGE_URL,
    siteName: "Logo Review",
    title: "Gucci Logo Design Analysis - Interlocking GG Monogram Identity",
    description:
      "Gucci GG logo: Heritage, craftsmanship, and Italian luxury. Discover how two interlocking letters became the world&apos;s most recognizable luxury monogram.",
    images: [{ url: IMG.hero, width: 1200, height: 630, alt: ALT.hero }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Gucci Logo Design Analysis - Interlocking GG Monogram Identity",
    description: "Gucci GG monogram: how two interlocking letters became the world&apos;s most recognizable luxury symbol.",
    images: [IMG.hero],
  },
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Gucci Logo Design Analysis - Interlocking GG Monogram Identity",
  description:
    "Gucci GG logo: Heritage, craftsmanship, and Italian luxury. Discover how two interlocking letters became the world&apos;s most recognizable luxury monogram and what makes the double-G design timeless.",
  image: [`https://logoreview.org${IMG.hero}`],
  author: { "@type": "Organization", name: "Logo Review", url: "https://logoreview.org" },
  publisher: { "@type": "Organization", name: "Logo Review", url: "https://logoreview.org" },
  about: "Gucci logo design",
  keywords: "gucci logo, gucci gg logo, double g logo, luxury logo, fashion logo, gucci monogram, logo design analysis",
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

export default function GucciLogoPage() {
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
                Gucci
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
                  Gucci Logo Analysis: The Power of Interlocking Heritage
                </h1>
                <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-gray-200/95 lg:mx-0">
                  Two interlocking Gs honor a founder&apos;s name while creating one of the world&apos;s most recognizable luxury symbols. 
                  The Gucci monogram proves that personal legacy, designed with geometric precision, can become a global language of luxury.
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
                caption="Gucci&apos;s interlocking GG monogram uses founder initials to create a mark that scales from embossed leather hardware to repeated canvas patterns."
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
              <SectionHeading kicker="Design concept" title="A founder&apos;s initials that became a luxury language" id="design-concept">
                <p>
                  Guccio Gucci founded his eponymous brand in 1921 after working as a porter at London&apos;s Savoy Hotel, where he 
                  observed the luggage and leather goods of the international elite. That experience shaped his vision for Italian 
                  craftsmanship applied to travel accessories. But it was his son Aldo who transformed that legacy into a visual symbol.
                </p>
                <p className="mt-4">
                  In 1933, Aldo Gucci designed the interlocking double-G logo to honor his father&apos;s name. Two capital Gs facing each 
                  other create a chain-link visual that suggests connection, heritage, and enduring strength. The design is simultaneously 
                  personal (founder initials) and universal (geometric balance), which is why it scales from family business to global luxury empire.
                </p>
                <p className="mt-4">
                  Unlike logos that require abstract shapes to achieve recognition, the Gucci monogram builds authority through directness. 
                  It says: this is who we are, this is where we come from, and this is the quality you can expect. That clarity is what makes 
                  the GG one of the most counterfeited—and therefore most coveted—symbols in luxury fashion.
                </p>
              </SectionHeading>

              <div className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm">
                <h3 className="text-lg font-semibold text-gray-950">Why the interlocking GG works</h3>
                <ul className="mt-4 space-y-3 text-sm leading-6 text-gray-600">
                  <li className="flex gap-3">
                    <BadgeCheck className="mt-0.5 h-5 w-5 flex-none text-gray-900" />
                    <span>A founder-honoring design that encodes heritage into the mark itself, making the logo authentically tied to brand origin.</span>
                  </li>
                  <li className="flex gap-3">
                    <BadgeCheck className="mt-0.5 h-5 w-5 flex-none text-gray-900" />
                    <span>A geometric structure that works as both standalone logo and repeating pattern, creating brand density across products.</span>
                  </li>
                  <li className="flex gap-3">
                    <BadgeCheck className="mt-0.5 h-5 w-5 flex-none text-gray-900" />
                    <span>A design flexible enough to span black elegance, gold luxury, and green-red heritage accents without losing recognition.</span>
                  </li>
                </ul>
              </div>
            </div>

            <div>
              <SectionHeading kicker="Key takeaways" title="Design strengths of the Gucci identity" id="effectiveness">
                <p>
                  The Gucci logo system succeeds because it treats the GG monogram as both mark and material. The interlocking letters 
                  appear as embossed logos, repeated patterns, hardware details, and woven textiles. That versatility is rare in luxury branding.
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
                <SectionHeading kicker="Color strategy" title="Black, gold, and the Italian tricolor stripe" id="color-strategy">
                  <p>
                    Gucci&apos;s color system operates on two levels. The core logo palette uses black and gold for premium leather 
                    applications—signaling timeless elegance and material luxury. Those choices let the GG monogram integrate 
                    seamlessly with leather goods, hardware, and formal packaging.
                  </p>
                  <p className="mt-4">
                    The green-red-green stripe, derived from the Italian flag, functions as a secondary brand element. Applied to 
                    webbing, accents, and heritage products, this tricolor pairing connects Gucci to its Florentine roots while 
                    creating instant visual recognition across the luxury market.
                  </p>
                  <p className="mt-4">
                    This layered approach—monochrome core plus heritage stripe—lets Gucci span classic luxury and bold fashion 
                    without diluting either. The GG works in gold on black leather for a timeless handbag, in tonal embossing 
                    for understated elegance, or alongside green-red accents for a heritage-forward statement.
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
              <SectionHeading kicker="Typography" title="A serif wordmark that anchors heritage" id="typography">
                <p>
                  The Gucci wordmark uses Granjon Roman, a classic serif typeface that signals tradition and craftsmanship. 
                  The rounded letterforms and balanced proportions give the typography a timeless quality that aligns with 
                  the brand&apos;s century-long heritage.
                </p>
                <p className="mt-4">
                  When the wordmark appears alongside the GG monogram, the hierarchy is clear: the interlocking letters 
                  carry the visual weight and recognition, while the wordmark provides brand name clarity. This separation 
                  lets Gucci use the standalone GG in high-recognition contexts (hardware, patterns, embossing) while 
                  reserving the full wordmark for formal communications and retail signage.
                </p>
              </SectionHeading>
            </div>

            <div>
              <SectionHeading kicker="Evolution" title="From family signature to global icon" id="evolution">
                <p>
                  The Gucci logo evolved through deliberate refinements rather than radical reinventions. Each change 
                  strengthened the connection between founder legacy and brand identity.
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
                <SectionHeading kicker="Brand context" title="A monogram that spans heritage and contemporary" id="brand-context">
                  <p>
                    Gucci&apos;s GG monogram occupies a unique position in luxury branding: it functions simultaneously as logo, 
                    pattern, and material. Unlike marks that sit on products as labels, the interlocking Gs often become 
                    the product surface itself—woven into canvas, embossed into leather, cast into hardware.
                  </p>
                  <p className="mt-4">
                    This integration is what makes the Gucci identity system so powerful. A handbag covered in repeated GG 
                    patterns communicates brand identity through density. A single embossed logo on leather communicates 
                    refinement and restraint. Both use the same underlying mark, adapted to context.
                  </p>
                  <p className="mt-4">
                    Creative directors from Tom Ford to Alessandro Michele have worked within this system rather than 
                    replacing it. They&apos;ve applied the GG monogram to new categories (streetwear collaborations, digital 
                    applications, sustainability initiatives) while maintaining its core recognition. That adaptability 
                    is what makes the double-G a truly timeless design.
                  </p>
                </SectionHeading>
              </div>

              <div>
                <SectionHeading kicker="Application system" title="A logo that becomes the product" id="application-system">
                  <p>
                    The GG monogram behaves differently than most luxury logos. It appears as standalone hardware on 
                    handbags, as repeated pattern on luggage and accessories, as embossed detail on leather goods, and 
                    as woven textile in apparel. That material flexibility is central to Gucci&apos;s brand density.
                  </p>
                  <p className="mt-4">
                    This application system creates multiple recognition points across a single product. A Gucci handbag 
                    might feature GG hardware, a green-red stripe, and monogram-patterned lining—all using the same 
                    core visual vocabulary. That consistency builds brand recognition through repetition without 
                    requiring different logos for different product categories.
                  </p>
                </SectionHeading>
              </div>
            </div>
          </div>
        </section>

        <section className="border-y border-gray-100 bg-gray-50">
          <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
            <SectionHeading kicker="Visual evidence" title="The GG monogram across product, time, and application" id="visual-evidence">
              <p>These visuals show how the Gucci logo behaves in real brand contexts: from evolution timeline to product integration.</p>
            </SectionHeading>
            <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-start">
              <EditorialImage
                src={IMG.evolution}
                alt={ALT.evolution}
                width={1000}
                height={400}
                caption="A family name transformed into a geometric system that spans nearly a century of luxury heritage."
              />
              <EditorialImage
                src={IMG.ggSymbol}
                alt={ALT.ggSymbol}
                width={800}
                height={600}
                caption="The interlocking GG symbol represents the founder&apos;s initials in a timeless geometric pattern."
              />
            </div>
            <div className="mt-8">
              <EditorialImage
                src={IMG.applications}
                alt={ALT.applications}
                width={1200}
                height={600}
                caption="The GG monogram adapts across leather goods, accessories, and retail environments while maintaining its distinctive identity."
              />
            </div>
          </div>
        </section>

        <section className="border-y border-gray-100 bg-gray-50">
          <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
            <div className="grid gap-8 lg:grid-cols-[1fr_1fr]">
              <div className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm">
                <SectionHeading kicker="Keep exploring" title="Related internal reads" id="related-links">
                  <p>Use these pages to compare Gucci&apos;s GG monogram with other luxury fashion identity systems.</p>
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
                  <p>These sources help anchor the timeline, founding facts, and design history around the Gucci identity.</p>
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
                  Ready to create a logo with heritage? Get inspired by Gucci&apos;s GG monogram
                </h2>
                <p className="mt-4 text-base leading-7 text-gray-300">
                  The Gucci identity shows how founder initials can become a global language of luxury. Study more 
                  fashion logos to understand what makes a heritage brand mark work across materials, eras, and markets.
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

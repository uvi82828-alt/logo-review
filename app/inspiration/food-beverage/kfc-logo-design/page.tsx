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
  BadgeCheck,
} from "lucide-react";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";

const INDUSTRY = "Food & Beverage / Fast Food";
const STYLES = ["Vintage", "Modern"];
const COLORS = ["Red", "White"];
const PAGE_URL = "https://logoreview.org/inspiration/food-beverage/kfc-logo-design";

const IMG = {
  hero: "/images/inspiration/food-beverage/kfc/kfc-logo-hero@2x.png",
  evolution: "/images/inspiration/food-beverage/kfc/kfc-logo-evolution@2x.png",
  detail: "/images/inspiration/food-beverage/kfc/kfc-colonel-detail@2x.png",
  applications: "/images/inspiration/food-beverage/kfc/kfc-logo-applications@2x.png",
};

const ALT = {
  hero: "KFC Colonel Sanders logo in red and white",
  evolution: "KFC logo evolution from detailed portrait to simplified icon",
  detail: "Colonel Sanders portrait detail in KFC logo",
  applications: "KFC logo usage in restaurant branding and packaging",
};

const SWATCHES = [
  { color: "#E4002B", name: "KFC Red", note: "Appetite, urgency, instant recognition" },
  { color: "#FFFFFF", name: "White", note: "Cleanliness, contrast, hospitality" },
  { color: "#111111", name: "Black", note: "Line detail, portrait definition, authority" },
];

const BRAND_FACTS = [
  { label: "Founded", value: "1952" },
  { label: "Founder", value: "Colonel Harland Sanders" },
  { label: "Headquarters", value: "Louisville, Kentucky, USA" },
  { label: "Global Presence", value: "25,000+ restaurants in 145+ countries and territories" },
];

const HIGHLIGHTS = [
  {
    icon: ScanSearch,
    title: "Human Face as Brand Shortcut",
    text: "Most fast-food logos rely on symbols, mascots, or typography. KFC turns a real person into its central asset. Colonel Sanders' glasses, bow tie, and smile function like a visual signature that customers remember instantly.",
  },
  {
    icon: Users,
    title: "Founder Story Built Into the Mark",
    text: "The portrait does more than decorate the brand. It keeps the founder myth visible at every touchpoint, turning a multinational chain into something that still feels tied to one individual, one recipe, and one origin story.",
  },
  {
    icon: Palette,
    title: "Red for Appetite, White for Reassurance",
    text: "The red-and-white palette balances stimulation with clarity. Red delivers energy and food-category relevance, while white prevents the identity from feeling heavy or greasy, supporting a cleaner and more approachable impression.",
  },
  {
    icon: MonitorSmartphone,
    title: "Portrait Simplified for Screens",
    text: "As the brand moved from storefront signage to apps, delivery platforms, and social avatars, the Colonel portrait became more graphic and less detailed. The current mark preserves recognition while surviving smaller digital sizes.",
  },
  {
    icon: Zap,
    title: "Distinctive in a Crowded Category",
    text: "In a category full of burgers, initials, and abstract shapes, a black-and-white founder portrait immediately separates KFC from competitors. It gives the brand a recognizable silhouette even before the wordmark is read.",
  },
  {
    icon: Sparkles,
    title: "Vintage Heritage With Modern Control",
    text: "The logo keeps heritage cues such as the founder likeness and classic bow tie, yet modernizes them through cleaner geometry, tighter outlines, and stronger contrast. That mix makes the identity feel both familiar and current.",
  },
];

const EVOLUTION_MILESTONES = [
  ["1952-1978", "Early Kentucky Fried Chicken identities used detailed illustrations of Colonel Sanders with longer typography treatments, emphasizing founder authenticity and Southern recipe heritage as franchising expanded."],
  ["1978-1991", "The portrait became more standardized for large-scale packaging and signage. This period helped fix the Colonel's glasses, goatee, and string tie as permanent brand memory cues across international markets."],
  ["1991-1997", "The abbreviation 'KFC' gained prominence as the company modernized its public-facing identity. Shorter naming improved speed, readability, and flexibility across menus, store signs, and advertising."],
  ["1997-2006", "The logo moved toward cleaner portrait rendering and stronger red framing. The brand preserved its founder equity while adapting to more contemporary quick-service visual systems."],
  ["2006-Present", "Recent versions simplify the face into bold graphic shapes with crisp linework and a more flexible lockup. The result works across storefronts, cups, delivery apps, and social media without losing the Colonel's personality."],
];

const RELATED_LINKS = [
  { name: "McDonald's Logo", href: "/inspiration/food-beverage/mcdonalds-logo-design", note: "Compare founder portrait branding with pure symbol branding" },
  { name: "Subway Logo", href: "/inspiration/food-beverage/subway-logo-design", note: "See how typography-led identity differs from KFC's character-led system" },
  { name: "Food & Beverage", href: "/inspiration/food-beverage", note: "Browse more restaurant and beverage logo analyses" },
];

const IMAGE_REQUIREMENTS = [
  {
    file: "kfc-logo-hero.svg / kfc-logo-hero@2x.png",
    use: "Hero image for the top section",
    alt: ALT.hero,
  },
  {
    file: "kfc-logo-evolution.svg / kfc-logo-evolution@2x.png",
    use: "Timeline visual for historical evolution",
    alt: ALT.evolution,
  },
  {
    file: "kfc-colonel-detail.svg / kfc-colonel-detail@2x.png",
    use: "Portrait close-up for design philosophy section",
    alt: ALT.detail,
  },
  {
    file: "kfc-logo-applications.png / kfc-logo-applications@2x.png",
    use: "Packaging, storefront, and digital application mockups",
    alt: ALT.applications,
  },
];

export const metadata: Metadata = {
  title: 'KFC Logo Analysis - Colonel Sanders Portrait Identity',
  description: 'KFC logo analysis: the Colonel Sanders portrait, red brand identity, and 70-year evolution. Discover the story behind human-centered fast food branding.',
  keywords: ['kfc logo', 'colonel sanders logo', 'portrait logo', 'red logo', 'fast food logo', 'kfc design'],
  alternates: { canonical: PAGE_URL },
  openGraph: {
    type: "article",
    locale: "en_US",
    url: PAGE_URL,
    siteName: "Logo Review",
    title: "KFC Logo Analysis - Colonel Sanders Portrait",
    description:
      "KFC logo design: The Colonel Sanders portrait, red brand identity, and 70-year evolution. Discover the story behind KFC’s human-centered fast food branding.",
    images: [{ url: IMG.hero, width: 1200, height: 630, alt: ALT.hero }],
  },
  twitter: {
    card: "summary_large_image",
    title: "KFC Logo Analysis - Colonel Sanders Portrait",
    description: "The Colonel Sanders portrait, red brand identity, and 70-year evolution.",
    images: [IMG.hero],
  },
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "KFC Logo Analysis - Colonel Sanders Portrait | Logo Review",
  description:
    "KFC logo design: The Colonel Sanders portrait, red brand identity, and 70-year evolution. Discover the story behind KFC’s human-centered fast food branding.",
  image: [`https://logoreview.org${IMG.hero}`],
  author: { "@type": "Organization", name: "Logo Review", url: "https://logoreview.org" },
  publisher: { "@type": "Organization", name: "Logo Review", url: "https://logoreview.org" },
  about: "KFC logo design",
  keywords: "kfc logo, colonel sanders logo, portrait logo, red logo, fast food logo",
  mainEntityOfPage: PAGE_URL,
};

function SectionHeading({ kicker, title, id, children }: { kicker: string; title: string; id: string; children?: ReactNode }) {
  return (
    <div className="mb-6">
      <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#E4002B]">{kicker}</p>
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
        className="h-auto w-full rounded-2xl border border-red-100 bg-white shadow-[0_20px_60px_-30px_rgba(228,0,43,0.35)]"
      />
      <figcaption className="mt-3 text-xs leading-5 text-gray-500">{caption}</figcaption>
    </figure>
  );
}

export default function KfcLogoPage() {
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
              <span aria-current="page" className="font-medium text-gray-900">KFC</span>
            </nav>
          </div>
        </div>

        <section className="relative overflow-hidden bg-gradient-to-br from-[#A3001F] via-[#C8102E] to-[#E4002B]">
          <div aria-hidden="true" className="absolute -right-24 -top-28 h-96 w-96 rounded-full bg-white/10 blur-3xl" />
          <div aria-hidden="true" className="absolute -bottom-36 -left-24 h-[30rem] w-[30rem] rounded-full bg-red-200/10 blur-3xl" />
          <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 md:py-20 lg:px-8 lg:py-24">
            <div className="grid items-center gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:gap-14">
              <div className="text-center lg:text-left">
                <p className="mb-4 text-xs font-semibold uppercase tracking-[0.22em] text-red-100">Brand identity breakdown</p>
                <h1 className="text-balance text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
                  KFC Logo Analysis: The Colonel as Icon
                </h1>
                <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-red-50/95 lg:mx-0">
                  The iconic Colonel Sanders portrait, red brand identity, and 70-year visual evolution. Discover how one founder face became one of fast food’s most recognizable visual systems.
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
                src={IMG.hero}
                alt={ALT.hero}
                width={800}
                height={400}
                priority
                caption="Original editorial illustration for Logo Review; no official KFC source files or third-party screenshots are reproduced."
              />
            </div>
          </div>
        </section>

        <section aria-label="KFC brand summary" className="border-b border-gray-100 bg-white">
          <div className="mx-auto max-w-7xl px-4 py-9 sm:px-6 lg:px-8">
            <dl className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div className="rounded-2xl border border-gray-200 bg-gray-50/70 p-5">
                <dt className="text-xs font-semibold uppercase tracking-wider text-gray-500">Industry</dt>
                <dd className="mt-2 text-lg font-semibold text-gray-950">{INDUSTRY}</dd>
                <p className="mt-1 text-sm text-gray-500">Global quick-service chicken chain built on founder storytelling</p>
              </div>
              <div className="rounded-2xl border border-gray-200 bg-gray-50/70 p-5">
                <dt className="text-xs font-semibold uppercase tracking-wider text-gray-500">Style</dt>
                <dd className="mt-2 flex flex-wrap gap-2">
                  {STYLES.map((style) => <span key={style} className="rounded-full bg-[#E4002B]/15 px-3 py-1 text-sm font-medium text-[#A3001F]">{style}</span>)}
                </dd>
                <p className="mt-2 text-sm text-gray-500">Heritage portrait branding refined for modern retail and digital use</p>
              </div>
              <div className="rounded-2xl border border-gray-200 bg-gray-50/70 p-5">
                <dt className="text-xs font-semibold uppercase tracking-wider text-gray-500">Color</dt>
                <dd className="mt-2 flex items-center gap-2">
                  <span className="h-5 w-5 rounded-full bg-[#E4002B] ring-2 ring-white" aria-hidden="true" />
                  <span className="h-5 w-5 rounded-full border border-gray-300 bg-[#FFFFFF] ring-2 ring-white" aria-hidden="true" />
                  <span className="ml-1 text-sm font-medium text-gray-900">Red · White</span>
                </dd>
                <p className="mt-2 text-sm text-gray-500">High appetite impact balanced by clarity and trust</p>
              </div>
            </dl>
          </div>
        </section>

        <article className="bg-white">
          <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 md:py-20 lg:px-8">
            <section aria-labelledby="design-philosophy" className="mb-16 md:mb-24">
              <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
                <div>
                  <SectionHeading kicker="01 · Design Philosophy" title="A Founder Portrait Turned Into Brand Equity" id="design-philosophy">
                    <p>
                      KFC’s logo is built on an unusual decision: instead of hiding behind an abstract emblem, the brand puts Colonel Harland Sanders front and center. That choice makes the identity feel personal before it feels corporate. Customers are not just seeing a restaurant chain; they are meeting the founder figure associated with the original recipe, Southern hospitality, and decades of brand storytelling.
                    </p>
                    <p className="mt-4">
                      This human-centered strategy matters because fast food is often criticized for feeling industrial or interchangeable. A founder portrait pushes in the opposite direction. The glasses, goatee, warm expression, and ribbon tie create a recognizable character without crossing into cartoon territory. The face implies craft, heritage, and personality, giving KFC an emotional advantage over brands that rely purely on initials or generic food symbols.
                    </p>
                    <p className="mt-4">
                      Just as important, the portrait is simplified enough to function like an icon. Good character branding works when a face can be remembered as a shape, not only as a detailed drawing. KFC succeeds because the Colonel is readable at multiple distances: from a roadside sign, on a takeaway bucket, or inside a small mobile app tile. The portrait feels specific, but the silhouette remains instantly legible.
                    </p>
                  </SectionHeading>
                </div>
                <EditorialImage
                  src={IMG.detail}
                  alt={ALT.detail}
                  width={600}
                  height={420}
                  caption="Editorial close-up highlighting the facial features and bow-tie geometry that make the Colonel portrait recognizable."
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
                  <SectionHeading kicker="02 · Color Strategy" title="Why Red and White Still Work So Well" id="color-strategy">
                    <p>
                      KFC’s color system is simple, but strategically sharp. Red is one of the most effective colors in food branding because it increases visual urgency, stimulates appetite, and performs well in crowded retail environments. For KFC, red also adds energy to a brand whose founder portrait might otherwise feel too traditional or static.
                    </p>
                    <p className="mt-4">
                      White does the balancing work. It gives the identity breathing room, sharpens contrast, and keeps the portrait from becoming visually dense. This is especially important in a logo that contains facial detail. Without white space, the Colonel’s features would collapse into noise. With it, the face feels clean, crisp, and approachable.
                    </p>
                    <p className="mt-4">
                      The black linework adds a third functional layer: authority and definition. Together, red, white, and black create a system that is bold enough for storefront signage yet controlled enough for packaging and digital surfaces. The palette is not unique in fast food, but the portrait makes it distinctive. KFC does not win by owning red alone; it wins by pairing red with a human face customers already trust.
                    </p>
                  </SectionHeading>
                </div>
              </div>
            </section>

            <section aria-labelledby="typography" className="mb-16 md:mb-24">
              <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
                <div>
                  <SectionHeading kicker="03 · Typography" title="A Wordmark That Supports the Character" id="typography">
                    <p>
                      In the KFC identity system, typography plays a supporting role rather than the starring one. That is the right hierarchy. The portrait is the memory trigger; the wordmark adds speed, clarity, and modern retail practicality. Moving from the full “Kentucky Fried Chicken” name to the shorter “KFC” abbreviation also made the identity more flexible across packaging, menus, storefronts, and digital channels.
                    </p>
                    <ul className="mt-4 space-y-3 text-gray-600">
                      <li><strong>Shorter naming</strong> improves readability at small sizes and supports global recognition across language contexts.</li>
                      <li><strong>Bold letterforms</strong> give the logo enough weight to stand beside the portrait instead of being visually overpowered by it.</li>
                      <li><strong>Clean geometry</strong> keeps the system contemporary, preventing the heritage portrait from feeling trapped in the past.</li>
                      <li><strong>Flexible lockups</strong> let the brand lead with the portrait, the initials, or both depending on space and context.</li>
                    </ul>
                    <p className="mt-4">
                      This balance between portrait and type is central to the logo’s longevity. If the typography were too decorative, the identity would become nostalgic in a limiting way. If it were too neutral, the brand would lose personality. KFC’s solution is to let typography do the functional work while the Colonel carries the emotional memory.
                    </p>
                  </SectionHeading>
                </div>
                <div className="rounded-3xl border border-gray-200 bg-gray-50/70 p-8 md:p-10">
                  <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-[#E4002B]" aria-hidden="true"><Zap className="h-6 w-6 text-white" /></div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">Logo Type</p>
                  <p className="mt-2 text-4xl font-bold text-[#A3001F]">Portrait + Wordmark</p>
                  <p className="mt-1 text-sm text-gray-600">Character-led identity supported by a concise retail-friendly name</p>
                  <div className="my-7 h-px bg-gray-200" />
                  <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">Typography Direction</p>
                  <p className="mt-2 text-lg font-semibold text-gray-900">Bold, Clean, Secondary</p>
                  <p className="mt-2 text-sm leading-6 text-gray-500">The wordmark is designed to stay legible and contemporary while letting the Colonel portrait remain the primary memory device.</p>
                </div>
              </div>
            </section>

            <section aria-labelledby="evolution" className="mb-16 md:mb-24">
              <SectionHeading kicker="04 · Historical Evolution" title="From Detailed Illustration to Modern Icon" id="evolution">
                <p className="max-w-4xl">KFC’s visual evolution is a lesson in controlled simplification. The brand did not abandon its founder portrait; it edited it. Over time, the identity moved from more detailed rendering toward cleaner shapes that preserve familiarity while improving reproduction across every modern medium.</p>
              </SectionHeading>
              <EditorialImage
                src={IMG.evolution}
                alt={ALT.evolution}
                width={1200}
                height={300}
                caption="Editorial reconstruction of major KFC identity phases based on public brand-history references; not an official KFC brand asset."
                className="mt-8"
              />
              <ol className="mt-8 grid gap-4 sm:grid-cols-2">
                {EVOLUTION_MILESTONES.map(([period, text]) => (
                  <li key={period} className="rounded-2xl border border-gray-200 p-5">
                    <p className="text-sm font-bold text-[#E4002B]">{period}</p>
                    <p className="mt-2 text-sm leading-6 text-gray-600">{text}</p>
                  </li>
                ))}
              </ol>
            </section>

            <section aria-labelledby="design-highlights" className="mb-16 md:mb-24">
              <SectionHeading kicker="05 · Design Highlights" title="Why the KFC Logo Stays Memorable" id="design-highlights">
                <p className="max-w-4xl">KFC proves that founder branding can scale globally when it is simplified, systematized, and emotionally consistent. These six qualities explain why the logo continues to perform across decades, formats, and markets.</p>
              </SectionHeading>
              <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                {HIGHLIGHTS.map((highlight) => (
                  <div key={highlight.title} className="rounded-2xl border border-gray-200 p-6 transition-all hover:border-[#E4002B]/35 hover:shadow-lg">
                    <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-[#C8102E] to-[#E4002B]" aria-hidden="true"><highlight.icon className="h-5 w-5 text-white" /></div>
                    <h3 className="text-lg font-semibold text-gray-950">{highlight.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-gray-600">{highlight.text}</p>
                  </div>
                ))}
              </div>
            </section>

            <section aria-labelledby="asset-requirements" className="mb-16 md:mb-24">
              <SectionHeading kicker="06 · Required Visual Assets" title="Image requirements for this KFC analysis page" id="asset-requirements">
                <p className="max-w-4xl">To keep the page production-ready for design and development, the following assets should be prepared in the requested formats. The visual direction should preserve KFC’s classic heritage while emphasizing the Colonel portrait, red-and-white contrast, and real-world quick-service applications.</p>
              </SectionHeading>
              <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2">
                {IMAGE_REQUIREMENTS.map((item) => (
                  <div key={item.file} className="rounded-2xl border border-gray-200 bg-gray-50/70 p-5">
                    <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-red-50" aria-hidden="true"><BadgeCheck className="h-5 w-5 text-[#E4002B]" /></div>
                    <h3 className="text-base font-semibold text-gray-950">{item.file}</h3>
                    <p className="mt-2 text-sm leading-6 text-gray-600">{item.use}</p>
                    <p className="mt-2 text-xs leading-5 text-gray-500">Alt text: {item.alt}</p>
                  </div>
                ))}
              </div>
            </section>

            <section aria-labelledby="applications" className="mb-16 md:mb-24">
              <SectionHeading kicker="07 · Application System" title="From buckets to storefronts to delivery apps" id="applications">
                <p className="max-w-4xl">The KFC logo works because it is not trapped in one medium. The portrait and red frame perform on restaurant facades, bucket packaging, paper wraps, uniforms, self-order kiosks, and third-party delivery platforms. That flexibility is essential for a fast-food identity that must be recognized instantly in motion, at distance, and on small screens.</p>
              </SectionHeading>
              <EditorialImage
                src={IMG.applications}
                alt={ALT.applications}
                width={1000}
                height={500}
                caption="Original editorial mockups created for Logo Review analysis; no KFC screenshots are reproduced."
                className="mt-8"
              />
            </section>
          </div>
        </article>

        <section aria-labelledby="brand-background" className="border-y border-gray-100 bg-gray-50">
          <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 sm:px-6 md:py-20 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14 lg:px-8">
            <div>
              <SectionHeading kicker="Brand Background" title="From roadside recipe story to global fast-food giant" id="brand-background">
                <p>
                  KFC was founded in 1952 by Colonel Harland Sanders, whose fried chicken recipe and founder persona became inseparable from the brand itself. What began in Kentucky grew into one of the world’s largest restaurant chains, proving that a strong story can travel as effectively as a strong product.
                </p>
                <p className="mt-4">
                  Today, KFC operates 25,000+ restaurants worldwide and remains one of the clearest examples of personality-driven food branding. The logo keeps the founder visible not as nostalgia for its own sake, but as a trust signal: a reminder of recipe origin, consistency, and brand heritage in a category where sameness is common.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <a href="https://www.kfc.com/about-kfc" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-xl bg-[#E4002B] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#C8102E]">
                    About KFC <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  </a>
                  <a href="https://global.kfc.com/press-releases" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-xl border border-gray-300 bg-white px-4 py-2.5 text-sm font-semibold text-gray-700 transition-colors hover:border-[#E4002B] hover:text-[#E4002B]">
                    KFC Global Newsroom <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </SectionHeading>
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
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#A3001F] via-[#C8102E] to-[#E4002B] px-6 py-14 text-center md:px-16 md:py-16">
              <div aria-hidden="true" className="absolute -left-20 -top-20 h-64 w-64 rounded-full bg-white/10 blur-3xl" />
              <div aria-hidden="true" className="absolute -bottom-20 -right-10 h-72 w-72 rounded-full bg-red-200/10 blur-3xl" />
              <div className="relative">
                <Maximize2 className="mx-auto mb-5 h-10 w-10 text-red-100" aria-hidden="true" />
                <h2 id="cta" className="text-balance text-2xl font-bold text-white md:text-3xl">Building a food brand with personality?</h2>
                <p className="mx-auto mt-4 max-w-2xl text-sm leading-6 text-red-50/90 md:text-base">Let KFC’s Colonel Sanders portrait inspire your brand identity. Study how character, color, and heritage can work together, then explore more fast-food logo breakdowns or analyze your own mark.</p>
                <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                  <Link href="/tools/logo-analysis" className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 font-semibold text-[#A3001F] shadow-lg transition-all hover:-translate-y-0.5 hover:shadow-xl">Analyze Your Logo <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
                  <Link href="/inspiration/food-beverage" className="inline-flex items-center gap-2 rounded-xl border border-white/40 px-6 py-3 font-semibold text-white transition-colors hover:bg-white/10">Explore Food & Beverage Logos</Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section aria-labelledby="related" className="border-t border-gray-100 bg-gray-50">
          <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 md:py-20 lg:px-8">
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#E4002B]">Keep Exploring</p>
            <div className="mb-8 flex items-end justify-between gap-6">
              <h2 id="related" className="text-2xl font-bold tracking-tight text-gray-950 md:text-3xl">Related Logo Design Analyses</h2>
              <Link href="/inspiration/food-beverage" className="hidden items-center gap-1 text-sm font-semibold text-[#E4002B] hover:text-[#A3001F] sm:inline-flex">View all food & beverage logos <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {RELATED_LINKS.map((item) => (
                <Link key={item.name} href={item.href} className="group rounded-2xl border border-gray-200 bg-white p-5 transition-all hover:-translate-y-0.5 hover:border-[#E4002B]/35 hover:shadow-lg">
                  <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-red-50" aria-hidden="true"><Palette className="h-5 w-5 text-[#E4002B]" /></div>
                  <h3 className="font-semibold text-gray-950 transition-colors group-hover:text-[#E4002B]">{item.name}</h3>
                  <p className="mt-2 text-sm leading-6 text-gray-500">{item.note}</p>
                  <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#E4002B]">Read analysis <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" /></span>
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

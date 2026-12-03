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
  Star,
  Type,
  Users,
  Zap,
  Globe,
  ShieldCheck,
} from "lucide-react";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";

const INDUSTRY = "Finance / Payment Services";
const STYLES = ["Modern", "Geometric"];
const COLORS = ["Red", "Orange"];
const PAGE_URL = "https://logoreview.org/inspiration/finance/mastercard-logo-design";

const IMG = {
  hero: "/images/inspiration/finance/mastercard/mastercard-logo-hero.png",
  heroPng: "/images/inspiration/finance/mastercard/mastercard-logo-hero@2x.png",
  evolution: "/images/inspiration/finance/mastercard/mastercard-logo-evolution.png",
  evolutionPng: "/images/inspiration/finance/mastercard/mastercard-logo-evolution@2x.png",
  application: "/images/inspiration/finance/mastercard/mastercard-logo-application.png",
  applicationPng: "/images/inspiration/finance/mastercard/mastercard-logo-application@2x.png",
};

const ALT = {
  hero: "Mastercard overlapping red and orange circles symbol on minimalist dark background",
  evolution: "Mastercard logo evolution timeline from 1966 Interbank to 2019 text-free symbol",
  application: "Mastercard logo applied across payment cards, mobile apps, and retail terminals",
};

const SWATCHES = [
  { color: "#EB001B", name: "Mastercard Red", note: "Energy, urgency, confidence, authority" },
  { color: "#F79E1B", name: "Mastercard Orange", note: "Warmth, optimism, accessibility, invitation" },
  { color: "#FF5F00", name: "Intersection Blend", note: "Where two entities connect, something new emerges" },
];

const BRAND_FACTS = [
  { label: "Founded", value: "1966 — Interbank Card Association, Buffalo, New York" },
  { label: "Renamed", value: "Master Charge (1968), then MasterCard (1979)" },
  { label: "IPO", value: "NYSE: MA, 2006" },
  { label: "Global Reach", value: "210+ countries and territories" },
];

const HIGHLIGHTS = [
  {
    icon: Maximize2,
    title: "Geometric Simplicity Scales",
    text: "The two-circle motif works equally well on a credit card, a mobile app icon, a stadium banner, and a favicon. Few logos maintain integrity across such an extreme range of sizes and contexts.",
  },
  {
    icon: Palette,
    title: "Color as Trademark",
    text: "Mastercard's red-and-orange combination is so distinctive that consumers identify the brand by color alone. In 2021, the EU granted trademark protection for the specific color combination—a rare legal recognition.",
  },
  {
    icon: ShieldCheck,
    title: "Evolution Without Revolution",
    text: "Unlike brands that abandon their visual heritage, Mastercard has never discarded the overlapping circles. Every redesign refined rather than replaced the core symbol, compounding five decades of brand equity.",
  },
  {
    icon: ScanSearch,
    title: "Text-Free Recognition",
    text: "The 2019 decision to drop the wordmark was not a gamble—it was an earned graduation. Research showed over 80% of consumers recognized the symbol without the name. Words were no longer necessary.",
  },
  {
    icon: Globe,
    title: "Cross-Cultural Geometry",
    text: "Circles transcend cultural barriers—a critical requirement for a brand operating in 210+ countries. No text means no translation needed. The geometry speaks every language.",
  },
  {
    icon: Zap,
    title: "Digital-First Optimization",
    text: "The 2016 Pentagram redesign specifically optimized the symbol for digital environments, where small screens and low resolutions punish complex logos. The flat design echoes the 1968 original while looking forward.",
  },
];

const EVOLUTION_MILESTONES = [
  ["1966–1968", "The Interbank Card Association formed by seventeen bankers in Buffalo, NY. The original logo featured a bold lowercase 'i' inside a black circle—a functional identifier lacking emotional resonance."],
  ["1968–1979", "Master Charge name and iconic overlapping circles introduced. Red and orange circles with white lettering symbolized the connection between merchants and customers."],
  ["1979–1990", "Brand shortened to 'MasterCard' set in ITC Avant Garde Bold. The overlapping circles remained with a more modern, sophisticated wordmark."],
  ["1990–1996", "Palette shifted to brighter tones. Intersection gained horizontal color bars suggesting motion, paired with italicized wordmark reflecting digital payment energy."],
  ["1996–2016", "Colors deepened, stripes simplified, subtle shadow added. 2006 variant introduced 'MasterCard Worldwide' with transparent circle signaling international reach."],
  ["2016–Present", "Pentagram stripped the logo to essentials. Horizontal bars disappeared, circles returned to flat clean design. Lowercase 'mastercard' in FF Mark. 2019: wordmark removed entirely."],
];

const TYPOGRAPHY_TIMELINE = [
  {
    period: "1979",
    title: "ITC Avant Garde Bold",
    text: "Geometric sans-serif with rounded letterforms complementing the circular emblem. Conveyed modernity and confidence as the brand expanded globally.",
  },
  {
    period: "1990s",
    title: "Italicized Wordmark",
    text: "Italic emphasis on speed and forward motion—a visual nod to accelerating electronic payments. Horizontal color bars added to the intersection area.",
  },
  {
    period: "2016",
    title: "FF Mark (Pentagram)",
    text: "Clean, geometric, lowercase 'mastercard' aligned with fintech trends. Lowercase signaled approachability and digital-native sensibility. Inspired by 1920s geometric sans-serifs like Futura.",
  },
  {
    period: "2019",
    title: "Text-Free Symbol",
    text: "Wordmark removed entirely. Research showed 80%+ recognition without text. The ultimate expression of brand confidence—a symbol embedded in global consciousness.",
  },
];

const RELATED_LINKS = [
  { name: "Coca-Cola", href: "/inspiration/food-beverage/coca-cola-logo-design", note: "Compare how two of the world's most iconic red brands use color to command instant recognition" },
  { name: "Spotify", href: "/inspiration/tech/spotify-logo-design", note: "See how another digital-first brand uses a simple geometric symbol to achieve global recognition" },
  { name: "Starbucks", href: "/inspiration/food-beverage/starbucks-logo-design", note: "Explore another circular logo design that evolved through decades of strategic refinement" },
];

const EXTERNAL_LINKS = [
  { name: "Mastercard Brand Center", url: "https://www.mastercard.com/brandcenter/us/en/brand-history.html", note: "Official timeline of brand mark evolution from 1966 to present" },
  { name: "Logo Heritage", url: "https://logoheritage.com/mastercard-logo-history-meaning-symbolism-brand-heritage/", note: "Comprehensive analysis of the logo's design philosophy and cultural significance" },
  { name: "The Logo Creative", url: "https://www.thelogocreative.co.uk/mastercard-logo-history-and-evolution/", note: "Detailed timeline of every logo iteration from 1966 to 2025" },
];

const SEO_TITLE = "Mastercard Logo Design Analysis - Two Circles That Changed Global Payments";
const SEO_DESCRIPTION =
  "Mastercard logo design analysis: explore the iconic overlapping red and orange circles, the psychology behind the color choices, the evolution from Interbank's 1966 'i' symbol to the 2019 text-free mark, and why this geometric emblem became one of the world's most recognized brand symbols without needing a single word.";

export const metadata: Metadata = {
  title: SEO_TITLE,
  description: SEO_DESCRIPTION,
  keywords: ['mastercard logo', 'mastercard logo design', 'mastercard symbol', 'overlapping circles logo', 'finance logo design', 'payment brand logo', 'mastercard logo history'],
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
  about: "Mastercard logo design",
  keywords: "mastercard logo, mastercard logo design, mastercard symbol, overlapping circles logo, finance logo design, payment brand logo, mastercard logo history",
  mainEntityOfPage: PAGE_URL,
};

function SectionHeading({ kicker, title, id, children }: { kicker: string; title: string; id: string; children?: ReactNode }) {
  return (
    <div className="mb-6">
      <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#EB001B]">{kicker}</p>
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
          className="h-auto w-full rounded-2xl border border-orange-100 bg-white shadow-[0_20px_60px_-30px_rgba(235,0,27,0.35)]"
        />
      </picture>
      <figcaption className="mt-3 text-xs leading-5 text-gray-500">{caption}</figcaption>
    </figure>
  );
}

export default function MastercardLogoPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Header />

      <main className="flex-1">
        {/* Breadcrumb */}
        <div className="border-b border-gray-100 bg-white">
          <div className="mx-auto max-w-7xl px-4 py-3 sm:px-6 lg:px-8">
            <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-sm">
              <Link href="/" className="text-gray-500 transition-colors hover:text-gray-900">Home</Link>
              <span aria-hidden="true" className="text-gray-300">/</span>
              <Link href="/inspiration" className="text-gray-500 transition-colors hover:text-gray-900">Inspiration</Link>
              <span aria-hidden="true" className="text-gray-300">/</span>
              <Link href="/inspiration/finance" className="text-gray-500 transition-colors hover:text-gray-900">Finance</Link>
              <span aria-hidden="true" className="text-gray-300">/</span>
              <span aria-current="page" className="font-medium text-gray-900">Mastercard</span>
            </nav>
          </div>
        </div>

        {/* Hero Section */}
        <section className="relative overflow-hidden bg-gradient-to-br from-[#0d0d1a] via-[#1a0a14] to-[#2a0a10]">
          <div aria-hidden="true" className="absolute -right-24 -top-28 h-96 w-96 rounded-full bg-[#EB001B]/20 blur-3xl" />
          <div aria-hidden="true" className="absolute -bottom-36 -left-24 h-[30rem] w-[30rem] rounded-full bg-[#F79E1B]/15 blur-3xl" />
          <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 md:py-20 lg:px-8 lg:py-24">
            <div className="grid items-center gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:gap-14">
              <div className="text-center lg:text-left">
                <p className="mb-4 text-xs font-semibold uppercase tracking-[0.22em] text-orange-200">Brand identity breakdown</p>
                <h1 className="text-balance text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
                  Mastercard Logo Analysis: Two Circles That Changed Global Payments
                </h1>
                <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-gray-200 lg:mx-0">
                  How two overlapping circles became one of the world's most recognized brand symbols without needing a single word. Explore the geometry of connection, the psychology of red and orange, and six decades of strategic refinement.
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
                caption="Original editorial illustration for Logo Review; no official Mastercard source files or third-party screenshots are reproduced."
              />
            </div>
          </div>
        </section>

        {/* Brand Summary */}
        <section aria-label="Mastercard brand summary" className="border-b border-gray-100 bg-white">
          <div className="mx-auto max-w-7xl px-4 py-9 sm:px-6 lg:px-8">
            <dl className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div className="rounded-2xl border border-gray-200 bg-gray-50/70 p-5">
                <dt className="text-xs font-semibold uppercase tracking-wider text-gray-500">Industry</dt>
                <dd className="mt-2 text-lg font-semibold text-gray-950">{INDUSTRY}</dd>
                <p className="mt-1 text-sm text-gray-500">Global payment network in 210+ countries and territories</p>
              </div>
              <div className="rounded-2xl border border-gray-200 bg-gray-50/70 p-5">
                <dt className="text-xs font-semibold uppercase tracking-wider text-gray-500">Style</dt>
                <dd className="mt-2 flex flex-wrap gap-2">
                  {STYLES.map((style) => <span key={style} className="rounded-full bg-[#EB001B]/20 px-3 py-1 text-sm font-medium text-[#EB001B]">{style}</span>)}
                </dd>
                <p className="mt-2 text-sm text-gray-500">Geometric symbol transcending cultural barriers</p>
              </div>
              <div className="rounded-2xl border border-gray-200 bg-gray-50/70 p-5">
                <dt className="text-xs font-semibold uppercase tracking-wider text-gray-500">Color</dt>
                <dd className="mt-2 flex items-center gap-2">
                  <span className="h-5 w-5 rounded-full bg-[#EB001B] ring-2 ring-white" aria-hidden="true" />
                  <span className="h-5 w-5 rounded-full bg-[#F79E1B] ring-2 ring-white" aria-hidden="true" />
                  <span className="ml-1 text-sm font-medium text-gray-900">Red · Orange</span>
                </dd>
                <p className="mt-2 text-sm text-gray-500">Red for energy, orange for warmth and accessibility</p>
              </div>
            </dl>
          </div>
        </section>

        {/* Main Article */}
        <article className="bg-white">
          <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 md:py-20 lg:px-8">

            {/* Design Philosophy */}
            <section aria-labelledby="design-philosophy" className="mb-16 md:mb-24">
              <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
                <div>
                  <SectionHeading kicker="01 · Design Philosophy" title="The Geometry of Connection" id="design-philosophy">
                    <p>
                      The Mastercard logo is a masterclass in symbolic minimalism. Two overlapping circles—one red, one orange—merge at a shared intersection, creating a visual metaphor for the brand's core promise: connection. Where the circles meet, a third color emerges, representing the space where buyer and seller, bank and merchant, individual and global economy intersect.
                    </p>
                    <p className="mt-4">
                      When the Interbank Card Association sought a visual identity for its payment network in the late 1960s, it needed a symbol that could communicate partnership without relying on language. The overlapping circles answered with elegant directness—geometric shapes that transcend cultural barriers, a critical requirement for a brand now operating in over 210 countries and territories.
                    </p>
                    <p className="mt-4">
                      The genius lies in the dual meaning. The circles represent the two parties in every transaction: cardholder and merchant. They also symbolize the broader alliance of member banks. The overlapping area—the visual center of gravity—represents the shared trust that makes commerce possible. No text is needed; the geometry speaks for itself.
                    </p>
                  </SectionHeading>
                </div>
                <div className="rounded-3xl border border-gray-200 bg-gray-50/70 p-8 md:p-10">
                  <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-[#EB001B]" aria-hidden="true"><Users className="h-6 w-6 text-white" /></div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">Logo Type</p>
                  <p className="mt-2 text-4xl font-bold text-[#EB001B]">Symbol Only</p>
                  <p className="mt-1 text-sm text-gray-600">Two overlapping circles, text-free since 2019</p>
                  <div className="my-7 h-px bg-gray-200" />
                  <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">Brand Colors</p>
                  <p className="mt-2 text-lg font-semibold text-gray-900">Red · Orange · Blend</p>
                  <p className="mt-2 text-sm leading-6 text-gray-500">A distinctive palette few competitors dare to enter, protected as trademark.</p>
                </div>
              </div>
            </section>

            {/* Color Psychology */}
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
                  <SectionHeading kicker="02 · Color Psychology" title="Red Energy Meets Orange Warmth" id="color-strategy">
                    <p>
                      Mastercard's color palette is one of the most studied in financial branding. The combination of red and orange occupies a distinctive psychological space that few competitors dare to enter.
                    </p>
                    <p className="mt-4">
                      <strong>Red</strong>, the primary circle, carries associations of energy, urgency, and confidence. In color psychology, red accelerates heart rate and demands attention—qualities that align with a brand facilitating billions of time-sensitive transactions daily. It also signals authority, reinforcing Mastercard's position as a trusted financial institution.
                    </p>
                    <p className="mt-4">
                      <strong>Orange</strong>, the secondary circle, tempers red's intensity with warmth, optimism, and accessibility. Where red demands, orange invites. This balance is strategically significant: a payment brand built solely on red might feel aggressive, while one on orange alone might lack gravitas.
                    </p>
                    <p className="mt-4">
                      The intersection where these colors blend produces a warmer, deeper tone that visually anchors the composition. This third color, emerging naturally from the overlap, reinforces the partnership message: when two entities connect, something new and valuable is created.
                    </p>
                  </SectionHeading>
                </div>
              </div>
            </section>

            {/* Typography */}
            <section aria-labelledby="typography" className="mb-16 md:mb-24">
              <SectionHeading kicker="03 · Typography" title="From ITC Avant Garde to FF Mark" id="typography">
                <p className="max-w-4xl">
                  While the overlapping circles have remained the logo's visual anchor, the accompanying wordmark has undergone several transformations, each reflecting the design sensibilities of its era—from geometric sans-serifs to the ultimate decision to remove text entirely.
                </p>
              </SectionHeading>
              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {TYPOGRAPHY_TIMELINE.map((item) => (
                  <div key={item.period} className="rounded-2xl border border-gray-200 p-6">
                    <p className="text-sm font-bold text-[#EB001B]">{item.period}</p>
                    <h3 className="mt-2 text-lg font-semibold text-gray-950">{item.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-gray-600">{item.text}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Historical Evolution */}
            <section aria-labelledby="evolution" className="mb-16 md:mb-24">
              <SectionHeading kicker="04 · Historical Evolution" title="Six Decades of Strategic Refinement" id="evolution">
                <p className="max-w-4xl">
                  From a bold lowercase "i" inside a black circle to a text-free symbol recognized by billions—the Mastercard logo's evolution spans six eras of strategic refinement, each building on rather than replacing what came before.
                </p>
              </SectionHeading>
              <EditorialImage
                svg={IMG.evolution}
                png={IMG.evolutionPng}
                alt={ALT.evolution}
                width={1200}
                height={300}
                caption="Editorial reconstruction of key identity phases based on public brand-history references; not an official Mastercard brand asset."
                className="mt-8"
              />
              <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {EVOLUTION_MILESTONES.map(([period, text]) => (
                  <li key={period} className="rounded-2xl border border-gray-200 p-5">
                    <p className="text-sm font-bold text-[#EB001B]">{period}</p>
                    <p className="mt-2 text-sm leading-6 text-gray-600">{text}</p>
                  </li>
                ))}
              </ol>
            </section>

            {/* Design Highlights */}
            <section aria-labelledby="design-highlights" className="mb-16 md:mb-24">
              <SectionHeading kicker="05 · Design Highlights" title="Recognition Beyond Language" id="design-highlights">
                <p className="max-w-4xl">Six principles explain why the Mastercard logo became one of the world's most recognized brand symbols. These factors created an identity that transcends language, culture, and context.</p>
              </SectionHeading>
              <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                {HIGHLIGHTS.map((highlight) => (
                  <div key={highlight.title} className="rounded-2xl border border-gray-200 p-6 transition-all hover:border-[#EB001B]/35 hover:shadow-lg">
                    <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-[#EB001B] to-[#F79E1B]" aria-hidden="true"><highlight.icon className="h-5 w-5 text-white" /></div>
                    <h3 className="text-lg font-semibold text-gray-950">{highlight.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-gray-600">{highlight.text}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Application System */}
            <section aria-labelledby="applications" className="mb-16 md:mb-24">
              <SectionHeading kicker="06 · Application System" title="One Symbol, Infinite Contexts" id="applications">
                <p className="max-w-4xl">
                  The Mastercard symbol performs across payment cards, digital wallet interfaces, retail terminals, mobile payment contexts, and stadium sponsorships—maintaining instant recognition whether displayed on a physical credit card or a miniature favicon.
                </p>
              </SectionHeading>
              <EditorialImage
                svg={IMG.application}
                png={IMG.applicationPng}
                alt={ALT.application}
                width={1000}
                height={500}
                caption="Original editorial mockups created for Logo Review analysis; no Mastercard screenshots are reproduced."
                className="mt-8"
              />
            </section>
          </div>
        </article>

        {/* Brand Background */}
        <section aria-labelledby="brand-background" className="border-y border-gray-100 bg-gray-50">
          <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 sm:px-6 md:py-20 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14 lg:px-8">
            <div>
              <SectionHeading kicker="Brand Background" title="From Seventeen Bankers to Global Network" id="brand-background">
                <p>
                  Mastercard traces its origins to 1966, when seventeen bankers met in Buffalo, New York, to form the Interbank Card Association (ICA)—a federation for the reciprocal acceptance of their credit cards. The association was formally chartered in 1967. In 1968, the "Master Charge" name and the iconic overlapping circles were adopted to provide stronger consumer brand identification.
                </p>
                <p className="mt-4">
                  The brand was renamed "MasterCard" in 1979, reflecting its evolution from a bank federation into a global payment network. In 2006, the company went public on the NYSE under the ticker MA. Today, Mastercard processes transactions in over 210 countries and territories, connecting billions of consumers, financial institutions, merchants, and governments. Its "Priceless" marketing campaign, launched in 1997, became one of the most recognized advertising slogans in financial services history.
                </p>
              </SectionHeading>
              <div className="mt-6 flex flex-wrap gap-3">
                <a href="https://www.mastercard.com/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-xl bg-[#EB001B] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#c00015]">
                  Official Website <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
                <a href="https://en.wikipedia.org/wiki/Mastercard" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-xl border border-gray-300 bg-white px-4 py-2.5 text-sm font-semibold text-gray-700 transition-colors hover:border-[#EB001B] hover:text-[#EB001B]">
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

        {/* CTA */}
        <section aria-labelledby="cta" className="bg-white">
          <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 md:py-20 lg:px-8">
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#0d0d1a] via-[#1a0a14] to-[#EB001B] px-6 py-14 text-center md:px-16 md:py-16">
              <div aria-hidden="true" className="absolute -left-20 -top-20 h-64 w-64 rounded-full bg-[#EB001B]/15 blur-3xl" />
              <div aria-hidden="true" className="absolute -bottom-20 -right-10 h-72 w-72 rounded-full bg-[#F79E1B]/10 blur-3xl" />
              <div className="relative">
                <Maximize2 className="mx-auto mb-5 h-10 w-10 text-orange-200" aria-hidden="true" />
                <h2 id="cta" className="text-balance text-2xl font-bold text-white md:text-3xl">Build Your Own Brand Symbol</h2>
                <p className="mx-auto mt-4 max-w-2xl text-sm leading-6 text-gray-200 md:text-base">
                  Mastercard proves that the most powerful logos are not the most complex—they are the most honest. Two circles, two colors, and a half-century of consistent refinement created a symbol recognized by billions without a single word. Study how geometric simplicity, strategic color psychology, and patient brand evolution compound into iconic recognition.
                </p>
                <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                  <Link href="/tools/logo-analysis" className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 font-semibold text-[#EB001B] shadow-lg transition-all hover:-translate-y-0.5 hover:shadow-xl">Analyze Your Logo <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
                  <Link href="/inspiration/finance" className="inline-flex items-center gap-2 rounded-xl border border-white/40 px-6 py-3 font-semibold text-white transition-colors hover:bg-white/10">Explore Finance Logos</Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Related Links */}
        <section aria-labelledby="related" className="border-t border-gray-100 bg-gray-50">
          <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 md:py-20 lg:px-8">
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#EB001B]">Keep Exploring</p>
            <div className="mb-8 flex items-end justify-between gap-6">
              <h2 id="related" className="text-2xl font-bold tracking-tight text-gray-950 md:text-3xl">Related Logo Design Analyses</h2>
              <Link href="/inspiration/finance" className="hidden items-center gap-1 text-sm font-semibold text-[#EB001B] hover:text-[#c00015] sm:inline-flex">View all finance logos <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {RELATED_LINKS.map((item) => (
                <Link key={item.name} href={item.href} className="group rounded-2xl border border-gray-200 bg-white p-5 transition-all hover:-translate-y-0.5 hover:border-[#EB001B]/35 hover:shadow-lg">
                  <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-red-50" aria-hidden="true"><Palette className="h-5 w-5 text-[#EB001B]" /></div>
                  <h3 className="font-semibold text-gray-950 transition-colors group-hover:text-[#EB001B]">{item.name} Logo</h3>
                  <p className="mt-2 text-sm leading-6 text-gray-500">{item.note}</p>
                  <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#EB001B]">Read analysis <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" /></span>
                </Link>
              ))}
            </div>

            {/* Authoritative Sources */}
            <div className="mt-12">
              <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-gray-500">Authoritative Sources</p>
              <ul className="grid gap-3 sm:grid-cols-3">
                {EXTERNAL_LINKS.map((link) => (
                  <li key={link.url}>
                    <a href={link.url} target="_blank" rel="noopener noreferrer" className="group flex flex-col rounded-2xl border border-gray-200 bg-white p-4 transition-all hover:border-[#EB001B]/30 hover:shadow-md">
                      <span className="flex items-center gap-2 text-sm font-semibold text-gray-950 group-hover:text-[#EB001B]">
                        {link.name} <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                      <span className="mt-1.5 text-xs leading-5 text-gray-500">{link.note}</span>
                    </a>
                  </li>
                ))}
              </ul>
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

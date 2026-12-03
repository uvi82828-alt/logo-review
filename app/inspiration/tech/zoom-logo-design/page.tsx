import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  ExternalLink,
  Maximize2,
  MessageSquare,
  MonitorSmartphone,
  Palette,
  ScanSearch,
  Sparkles,
  Type,
  Video,
} from "lucide-react";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";

const INDUSTRY = "Tech / Video Conferencing";
const STYLES = ["Modern", "Playful", "Friendly"];
const COLORS = ["Blue", "White"];
const PAGE_URL = "https://logoreview.org/inspiration/tech/zoom-logo-design";

const IMG = {
  hero: "/images/inspiration/tech/zoom/zoom-logo-hero@2x.png",
  heroPng: "/images/inspiration/tech/zoom/zoom-logo-hero@2x.png",
  evolution: "/images/inspiration/tech/zoom/zoom-logo-evolution@2x.png",
  evolutionPng: "/images/inspiration/tech/zoom/zoom-logo-evolution@2x.png",
  scaling: "/images/inspiration/tech/zoom/zoom-logo-scaling@2x.png",
  scalingPng: "/images/inspiration/tech/zoom/zoom-logo-scaling@2x.png",
  applications: "/images/inspiration/tech/zoom/zoom-logo-applications@2x.png",
  applicationsPng: "/images/inspiration/tech/zoom/zoom-logo-applications@2x.png",
};

const ALT = {
  hero: "Zoom-inspired blue-and-white hero illustration with a rounded camera symbol and meeting interface cards",
  evolution: "Editorial timeline of Zoom logo evolution from 2011 badge to 2022 and later wordmark-led system",
  scaling: "Diagram showing a simplified Zoom-style meeting icon remaining legible across multiple sizes",
  applications: "Four UI mockups showing a Zoom-inspired meeting icon across desktop, mobile, webinar, and scheduling touchpoints",
};

const SWATCHES = [
  { color: "#2D8CFF", name: "Zoom Blue", note: "Clarity and connection" },
  { color: "#0B5CFF", name: "Deep Blue", note: "Digital confidence" },
  { color: "#FFFFFF", name: "White", note: "Space and simplicity" },
];

const BRAND_FACTS = [
  { label: "Founded", value: "2011" },
  { label: "Founder", value: "Eric Yuan" },
  { label: "Headquarters", value: "San Jose, California, USA" },
  { label: "Business", value: "AI-first workplace collaboration and communications" },
];

const HIGHLIGHTS = [
  {
    icon: ScanSearch,
    title: "Readable at a glance",
    text: "Rounded geometry and a clean silhouette stay recognizable in favicons, app grids, calendar invitations, and desktop docks.",
  },
  {
    icon: MonitorSmartphone,
    title: "Built for interface contexts",
    text: "Blue and white sit naturally inside product UI while remaining clear across mobile, desktop, webinar, and scheduling touchpoints.",
  },
  {
    icon: MessageSquare,
    title: "A familiar social cue",
    text: "Repeated exposure during remote work turned the identity into visual shorthand for joining a call, not just a corporate signature.",
  },
  {
    icon: Sparkles,
    title: "Softness as strategy",
    text: "Open counters, rounded forms, and vivid blue balance enterprise reliability with the warmth needed for everyday conversation.",
  },
];

const RELATED_LINKS = [
  { name: "Spotify", href: "/inspiration/tech/spotify-logo-analysis", note: "Sound translated into a compact symbol" },
  { name: "Stripe", href: "/inspiration/tech/stripe-logo-design", note: "A disciplined wordmark-led identity" },
  { name: "Uber", href: "/inspiration/tech/uber-logo-design", note: "Global clarity through typographic reduction" },
  { name: "Airbnb", href: "/inspiration/tech/airbnb-logo-design", note: "A friendly symbol designed for belonging" },
  { name: "Slack", href: "/inspiration/tech/slack-logo-design", note: "Collaboration expressed through color" },
];

export const metadata: Metadata = {
  title: 'Zoom Logo Analysis - Friendly Blue Wordmark Identity',
  description: 'Zoom logo analysis: why the friendly blue identity works across screens, products, and communication contexts. Explore camera symbolism and brand evolution.',
  keywords: ['zoom logo', 'zoom logo design', 'video conferencing logo', 'blue logo', 'tech logo', 'wordmark logo'],
  alternates: { canonical: PAGE_URL },
  openGraph: {
    type: "article",
    locale: "en_US",
    url: PAGE_URL,
    siteName: "Logo Review",
    title: "Zoom Logo Design Analysis - Friendly Blue Wordmark Identity",
    description:
      "Explore Zoom's camera symbolism, blue color psychology, rounded typography, and evolution into a confident wordmark-led identity.",
    images: [{ url: IMG.heroPng, width: 1200, height: 630, alt: ALT.hero }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Zoom Logo Design Analysis - Friendly Blue Wordmark Identity",
    description: "Why Zoom's friendly blue identity works across screens, products, and communication contexts.",
    images: [IMG.heroPng],
  },
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Zoom Logo Design Analysis - Friendly Blue Wordmark Identity",
  description:
    "Explore Zoom logo design, camera symbolism, blue color psychology, and brand evolution across digital screens.",
  image: [`https://logoreview.org${IMG.heroPng}`],
  author: { "@type": "Organization", name: "Logo Review", url: "https://logoreview.org" },
  publisher: { "@type": "Organization", name: "Logo Review", url: "https://logoreview.org" },
  about: "Zoom logo design",
  keywords: "zoom logo, zoom logo design, video conferencing logo, blue logo, tech logo",
  mainEntityOfPage: PAGE_URL,
};

function SectionHeading({ kicker, title, id, children }: { kicker: string; title: string; id: string; children?: ReactNode }) {
  return (
    <div className="mb-6">
      <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#0B5CFF]">{kicker}</p>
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
          className="h-auto w-full rounded-2xl border border-blue-100 bg-white shadow-[0_20px_60px_-30px_rgba(11,92,255,0.45)]"
        />
      </picture>
      <figcaption className="mt-3 text-xs leading-5 text-gray-500">{caption}</figcaption>
    </figure>
  );
}

export default function ZoomLogoPage() {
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
              <Link href="/inspiration/tech" className="text-gray-500 transition-colors hover:text-gray-900">Tech</Link>
              <span aria-hidden="true" className="text-gray-300">/</span>
              <span aria-current="page" className="font-medium text-gray-900">Zoom</span>
            </nav>
          </div>
        </div>

        <section className="relative overflow-hidden bg-gradient-to-br from-[#071C4D] via-[#0B5CFF] to-[#58A8FF]">
          <div aria-hidden="true" className="absolute -right-24 -top-28 h-96 w-96 rounded-full bg-white/15 blur-3xl" />
          <div aria-hidden="true" className="absolute -bottom-36 -left-24 h-[30rem] w-[30rem] rounded-full bg-[#9CD0FF]/20 blur-3xl" />
          <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 md:py-20 lg:px-8 lg:py-24">
            <div className="grid items-center gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:gap-14">
              <div className="text-center lg:text-left">
                <p className="mb-4 text-xs font-semibold uppercase tracking-[0.22em] text-blue-100">Brand identity breakdown</p>
                <h1 className="text-balance text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
                  Zoom Logo Design Analysis
                </h1>
                <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-blue-50/95 lg:mx-0">
                  How a friendly camera cue, rounded lowercase lettering, and one confident blue grew into a globally familiar identity for human connection.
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
                width={1200}
                height={630}
                priority
                caption="Original editorial illustration for Logo Review; no official Zoom source files or third-party screenshots are reproduced."
              />
            </div>
          </div>
        </section>

        <section aria-label="Zoom brand summary" className="border-b border-gray-100 bg-white">
          <div className="mx-auto max-w-7xl px-4 py-9 sm:px-6 lg:px-8">
            <dl className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div className="rounded-2xl border border-gray-200 bg-gray-50/70 p-5">
                <dt className="text-xs font-semibold uppercase tracking-wider text-gray-500">Industry</dt>
                <dd className="mt-2 text-lg font-semibold text-gray-950">{INDUSTRY}</dd>
                <p className="mt-1 text-sm text-gray-500">Meetings, chat, phone, webinars, contact center, and AI collaboration</p>
              </div>
              <div className="rounded-2xl border border-gray-200 bg-gray-50/70 p-5">
                <dt className="text-xs font-semibold uppercase tracking-wider text-gray-500">Style</dt>
                <dd className="mt-2 flex flex-wrap gap-2">
                  {STYLES.map((style) => <span key={style} className="rounded-full bg-[#0B5CFF]/10 px-3 py-1 text-sm font-medium text-[#0B5CFF]">{style}</span>)}
                </dd>
                <p className="mt-2 text-sm text-gray-500">Approachable enough for daily conversation, disciplined enough for enterprise use</p>
              </div>
              <div className="rounded-2xl border border-gray-200 bg-gray-50/70 p-5">
                <dt className="text-xs font-semibold uppercase tracking-wider text-gray-500">Color</dt>
                <dd className="mt-2 flex items-center gap-2">
                  <span className="h-5 w-5 rounded-full bg-[#2D8CFF] ring-2 ring-white" aria-hidden="true" />
                  <span className="h-5 w-5 rounded-full bg-[#0B5CFF] ring-2 ring-white" aria-hidden="true" />
                  <span className="h-5 w-5 rounded-full border border-gray-200 bg-white ring-2 ring-white" aria-hidden="true" />
                  <span className="ml-1 text-sm font-medium text-gray-900">Blue · White</span>
                </dd>
                <p className="mt-2 text-sm text-gray-500">A clean digital palette built around trust, clarity, and openness</p>
              </div>
            </dl>
          </div>
        </section>

        <article className="bg-white">
          <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 md:py-20 lg:px-8">
            <section aria-labelledby="design-concept" className="mb-16 md:mb-24">
              <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
                <div>
                  <SectionHeading kicker="01 · Design Concept" title="A camera symbol made approachable" id="design-concept">
                    <p>
                      Zoom became recognizable by translating a product category into a shape people could read immediately. Its growth-era identity paired a lowercase wordmark with a simplified camera icon: a rounded rectangle and lens block rather than a realistic webcam. The result made video communication clear in one glance.
                    </p>
                    <p className="mt-4">
                      Rounded corners and balanced proportions kept the symbol from feeling mechanical. It communicated technology, but also ease — the right distinction for a service designed to remove friction from everyday meetings rather than sell professional AV hardware.
                    </p>
                    <p className="mt-4">
                      The current identity gives the wordmark greater priority. That reduction signals maturity: the name now carries enough recognition to stand on its own, while the familiar camera association continues to support product icons and collective brand memory.
                    </p>
                  </SectionHeading>
                </div>
                <div className="rounded-3xl border border-blue-100 bg-gradient-to-br from-blue-50 via-white to-sky-50 p-8 md:p-12">
                  <div className="mx-auto flex aspect-square max-w-xs items-center justify-center rounded-[30%] bg-[#2D8CFF] shadow-[0_30px_80px_-35px_rgba(45,140,255,0.9)]" aria-hidden="true">
                    <Video className="h-24 w-24 text-white md:h-32 md:w-32" strokeWidth={1.5} />
                  </div>
                  <p className="mt-6 text-center text-sm leading-6 text-gray-600">Literal enough to explain the product. Soft enough to make the technology feel easy.</p>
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
                  <SectionHeading kicker="02 · Color Psychology" title="Why Zoom blue works" id="color-psychology">
                    <p>
                      Blue is crowded territory in technology, yet Zoom chose a bright, optimistic register rather than a severe corporate navy. That shift changes the emotional tone: the palette communicates clarity, reliability, and openness without creating distance.
                    </p>
                    <p className="mt-4">
                      Video calls happen in classrooms, interviews, healthcare conversations, customer meetings, and family catch-ups. A lighter blue feels social enough for all of them. White adds breathing room and makes the system clean and legible across browser tabs, app icons, landing pages, and meeting interfaces.
                    </p>
                    <p className="mt-4">
                      The combination is intentionally quiet. It supports Zoom&apos;s role as dependable infrastructure without competing with the people and conversations inside the product.
                    </p>
                  </SectionHeading>
                </div>
              </div>
            </section>

            <section aria-labelledby="typography" className="mb-16 md:mb-24">
              <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
                <div>
                  <SectionHeading kicker="03 · Typography" title="Rounded lowercase as a trust signal" id="typography">
                    <p>
                      Typography carries most of the identity&apos;s emotional weight. Lowercase forms reduce formality, while rounded terminals make the wordmark feel conversational. The repeating curves of the two “o” characters and the smooth construction of the “m” create rhythm without looking aggressively futuristic.
                    </p>
                    <p className="mt-4">
                      Zoom&apos;s wider digital system uses Almaden Sans to support readable interfaces across meetings, docs, phone, contact center, and AI workflows. The logo remains more disciplined than the marketing system around it, preserving a simple rounded wordmark as the product portfolio expands.
                    </p>
                  </SectionHeading>
                </div>
                <div className="rounded-3xl border border-gray-200 bg-gray-50/70 p-8 md:p-10">
                  <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-[#0B5CFF]" aria-hidden="true"><Type className="h-6 w-6 text-white" /></div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">Wordmark character</p>
                  <p className="mt-2 text-5xl font-bold tracking-[-0.08em] text-[#2D8CFF] sm:text-6xl">zoom</p>
                  <div className="my-7 h-px bg-gray-200" />
                  <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">Brand UI family</p>
                  <p className="mt-2 text-2xl font-semibold text-gray-900">Almaden Sans</p>
                  <p className="mt-2 text-sm leading-6 text-gray-500">Rounded, open, digitally legible — a tone that lowers the barrier to joining a conversation.</p>
                </div>
              </div>
            </section>

            <section aria-labelledby="evolution" className="mb-16 md:mb-24">
              <SectionHeading kicker="04 · Historical Evolution" title="From product explanation to brand confidence" id="evolution">
                <p className="max-w-4xl">Zoom&apos;s visual evolution is not a story of dramatic reinvention. It is a steady process of strategic reduction: retaining familiar blue and rounded lettering while asking the symbol to explain less as the company becomes more recognizable.</p>
              </SectionHeading>
              <EditorialImage
                svg={IMG.evolution}
                png={IMG.evolutionPng}
                alt={ALT.evolution}
                width={1200}
                height={420}
                caption="Editorial reconstruction of key identity phases based on public brand-history references; not an official Zoom brand asset."
                className="mt-8"
              />
              <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
                {[
                  ["2011–2013", "Early branding carried more explanatory weight while the product and name were unfamiliar."],
                  ["2013–2014", "The system moved toward the recognizable lowercase wordmark and camera-symbol combination."],
                  ["2014–2022", "The blue lockup became synonymous with remote work, education, and virtual events."],
                  ["2022–present", "A simplified primary wordmark signaled confidence and supported a broader platform."],
                  ["2024 onward", "A broader corporate name and AI-first story extended the identity beyond meetings."],
                ].map(([period, text]) => (
                  <li key={period} className="rounded-2xl border border-gray-200 p-5">
                    <p className="text-sm font-bold text-[#0B5CFF]">{period}</p>
                    <p className="mt-2 text-sm leading-6 text-gray-600">{text}</p>
                  </li>
                ))}
              </ol>
            </section>

            <section aria-labelledby="scaling" className="mb-16 md:mb-24">
              <div className="grid items-center gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
                <div>
                  <SectionHeading kicker="05 · Responsive Identity" title="Recognition that survives scaling" id="scaling">
                    <p>
                      The logo performs in the environments where Zoom actually lives. Its rounded silhouette avoids fragile details, so recognition survives from a tiny favicon and browser tab to a meeting button, profile tile, or full app icon.
                    </p>
                    <ul className="mt-6 space-y-3">
                      {["Simple silhouette at favicon size", "Open shapes remain legible on dense interfaces", "Blue-and-white contrast works across light product surfaces", "Icon and wordmark can take separate roles without losing continuity"].map((item) => (
                        <li key={item} className="flex items-start gap-3 text-sm leading-6 text-gray-700">
                          <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#0B5CFF]/10" aria-hidden="true"><Check className="h-3.5 w-3.5 text-[#0B5CFF]" /></span>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </SectionHeading>
                </div>
                <EditorialImage
                  svg={IMG.scaling}
                  png={IMG.scalingPng}
                  alt={ALT.scaling}
                  width={1200}
                  height={540}
                  caption="An original editorial scaling study, showing category-inspired geometry rather than official artwork."
                />
              </div>
            </section>

            <section aria-labelledby="applications" className="mb-16 md:mb-24">
              <SectionHeading kicker="06 · Application System" title="One identity across every conversation touchpoint" id="applications">
                <p className="max-w-4xl">The same visual language bridges product and marketing: restrained enough for desktop navigation and meeting invitations, yet friendly enough for mobile, webinars, education, healthcare, small business, and enterprise campaigns.</p>
              </SectionHeading>
              <EditorialImage
                svg={IMG.applications}
                png={IMG.applicationsPng}
                alt={ALT.applications}
                width={1200}
                height={720}
                caption="Original interface-inspired mockups created for editorial analysis; no Zoom screenshots are reproduced."
                className="mt-8"
              />
            </section>

            <section aria-labelledby="design-highlights">
              <SectionHeading kicker="07 · Design Highlights" title="Why the identity feels dependable without feeling stiff" id="design-highlights">
                <p className="max-w-4xl">Zoom&apos;s real design win is balance: category recognition and brand maturity, enterprise trust and human warmth, product utility and cultural familiarity.</p>
              </SectionHeading>
              <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2">
                {HIGHLIGHTS.map((highlight) => (
                  <div key={highlight.title} className="rounded-2xl border border-gray-200 p-6 transition-all hover:border-[#0B5CFF]/35 hover:shadow-lg">
                    <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-[#0B5CFF] to-[#58A8FF]" aria-hidden="true"><highlight.icon className="h-5 w-5 text-white" /></div>
                    <h3 className="text-lg font-semibold text-gray-950">{highlight.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-gray-600">{highlight.text}</p>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </article>

        <section aria-labelledby="brand-background" className="border-y border-gray-100 bg-gray-50">
          <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 sm:px-6 md:py-20 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14 lg:px-8">
            <div>
              <SectionHeading kicker="Brand Background" title="From video meetings to an AI-first work platform" id="brand-background">
                <p>
                  Zoom was founded in 2011 by Eric Yuan to make video communication frictionless, with Zoom Meetings launching publicly in 2013. The company later expanded into chat, webinars, phone, rooms, contact center, and AI collaboration tools.
                </p>
                <p className="mt-4">
                  In 2024, the broader Zoom Communications name reflected a company extending beyond video meetings. A restrained wordmark supports that transition better than a narrowly literal camera badge, while the continued use of blue and rounded forms protects the familiarity built over years of daily use.
                </p>
              </SectionHeading>
              <div className="mt-6 flex flex-wrap gap-3">
                <a href="https://www.zoom.com/en/about/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-xl bg-[#0B5CFF] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0749cc]">
                  Zoom About <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
                <a href="https://www.zoom.com/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-xl border border-gray-300 bg-white px-4 py-2.5 text-sm font-semibold text-gray-700 transition-colors hover:border-[#0B5CFF] hover:text-[#0B5CFF]">
                  Zoom Homepage <ExternalLink className="h-4 w-4" aria-hidden="true" />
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
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#071C4D] via-[#0B5CFF] to-[#58A8FF] px-6 py-14 text-center md:px-16 md:py-16">
              <div aria-hidden="true" className="absolute -left-20 -top-20 h-64 w-64 rounded-full bg-white/10 blur-3xl" />
              <div aria-hidden="true" className="absolute -bottom-20 -right-10 h-72 w-72 rounded-full bg-sky-200/20 blur-3xl" />
              <div className="relative">
                <Maximize2 className="mx-auto mb-5 h-10 w-10 text-blue-100" aria-hidden="true" />
                <h2 id="cta" className="text-balance text-2xl font-bold text-white md:text-3xl">Build trust with simple shapes, rounded type, and one confident color</h2>
                <p className="mx-auto mt-4 max-w-2xl text-sm leading-6 text-blue-50/90 md:text-base">Want a logo that feels as clear and approachable as Zoom? Run your identity through a professional review, or continue exploring how leading tech brands turn focused design decisions into recognition.</p>
                <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                  <Link href="/tools/logo-analysis" className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 font-semibold text-[#0B5CFF] shadow-lg transition-all hover:-translate-y-0.5 hover:shadow-xl">Analyze Your Logo <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
                  <Link href="/inspiration/tech" className="inline-flex items-center gap-2 rounded-xl border border-white/40 px-6 py-3 font-semibold text-white transition-colors hover:bg-white/10">Explore Tech Logos</Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section aria-labelledby="related" className="border-t border-gray-100 bg-gray-50">
          <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 md:py-20 lg:px-8">
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#0B5CFF]">Keep Exploring</p>
            <div className="mb-8 flex items-end justify-between gap-6">
              <h2 id="related" className="text-2xl font-bold tracking-tight text-gray-950 md:text-3xl">Related Logo Design Analyses</h2>
              <Link href="/inspiration/tech" className="hidden items-center gap-1 text-sm font-semibold text-[#0B5CFF] hover:text-[#0749cc] sm:inline-flex">View all tech logos <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {RELATED_LINKS.map((item) => (
                <Link key={item.name} href={item.href} className="group rounded-2xl border border-gray-200 bg-white p-5 transition-all hover:-translate-y-0.5 hover:border-[#0B5CFF]/35 hover:shadow-lg">
                  <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50" aria-hidden="true"><Palette className="h-5 w-5 text-[#0B5CFF]" /></div>
                  <h3 className="font-semibold text-gray-950 transition-colors group-hover:text-[#0B5CFF]">{item.name} Logo</h3>
                  <p className="mt-2 text-sm leading-6 text-gray-500">{item.note}</p>
                  <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#0B5CFF]">Read analysis <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" /></span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
    </div>
  );
}

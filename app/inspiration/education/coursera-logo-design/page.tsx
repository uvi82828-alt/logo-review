import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Check,
  ExternalLink,
  GraduationCap,
  History,
  Palette,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Type,
} from "lucide-react";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";

const INDUSTRY = "Education / Online Learning";
const STYLES = ["Modern", "Minimalist"];
const COLORS = ["Blue", "White"];
const PAGE_URL = "https://logoreview.org/inspiration/education/coursera-logo-design";

const IMG = {
  hero: "/images/inspiration/education/coursera/coursera-logo-hero.png",
  evolution: "/images/inspiration/education/coursera/coursera-logo-evolution.png",
  application: "/images/inspiration/education/coursera/coursera-logo-application-01.png",
};

const ALT = {
  hero: "Coursera website homepage displayed on a laptop screen showing the blue Coursera C symbol and wordmark on a clean white background",
  evolution:
    "Two-stage Coursera logo evolution from the 2012 original wordmark with C symbol to the 2020-2021 refined identity with the evolved C symbol",
  application:
    "Coursera blue brand identity applied to a smartphone app, a laptop course certificate, a graduation cap, and an open book on a clean white surface",
};

const SWATCHES = [
  { color: "#0056D2", name: "Coursera Blue", note: "Trust, intelligence and institutional credibility — one blue doing everything" },
  { color: "#FFFFFF", name: "White", note: "Negative space, clarity and focus — the surface that lets the C breathe" },
  { color: "#000000", name: "Black", note: "Typographic ink only — never used inside the logo symbol itself" },
];

const BRAND_FACTS = [
  { label: "Founded", value: "April 2012 · Andrew Ng & Daphne Koller" },
  { label: "Headquarters", value: "Mountain View, California, USA" },
  { label: "Typeface", value: "Source Sans Pro (Paul D. Hunt, Adobe)" },
  { label: "Palette", value: "Coursera Blue #0056D2 · White · Black" },
  { label: "Public benefit", value: "B Corp + Delaware PBC, February 2021" },
  { label: "Listing", value: "NYSE: COUR, March 2021" },
  { label: "Scale", value: "205M cumulative learners · 375+ partners" },
  { label: "Merger", value: "Combined with Udemy, closed May 2026" },
];

const HIGHLIGHTS = [
  {
    icon: BookOpen,
    title: "The C as an open book",
    text: "Two facing curves suggest the pages of an open book — knowledge made visible, not enclosed inside a crest or a seal.",
  },
  {
    icon: GraduationCap,
    title: "The cap in the round",
    text: "The rounded silhouette echoes the crown of an academic cap, so the same mark carries achievement without a literal cap icon.",
  },
  {
    icon: ShieldCheck,
    title: "Credible without gatekeeping",
    text: "A university seal closes a circle. Coursera's C opens one — the knowledge is on the other side of a door, not behind a wall.",
  },
  {
    icon: Sparkles,
    title: "One colour, disciplined",
    text: "A single blue on white is the most restrained scheme in the education-logo landscape, and the restraint is the strategy.",
  },
];

const TIMELINE = [
  [
    "2011",
    "A course that scaled",
    "Andrew Ng's Stanford Machine Learning course enrolled over 100,000 students — more than he had taught in a decade of classroom teaching. The experiment proved university-grade education could scale online.",
  ],
  [
    "April 2012",
    "Coursera launches",
    "Ng and Daphne Koller found Coursera. The first identity pairs the interlocking C symbol with the wordmark in Coursera Blue — clean and credible from day one, with no amateur startup aesthetic.",
  ],
  [
    "2020–2021",
    "The brand evolution",
    "The wordmark and C are refined as demand for online learning surges. The C becomes a portal: \"an entry point into the full span of learning opportunities on Coursera.\"",
  ],
  [
    "February 2021",
    "Mission made legal",
    "Coursera becomes a certified B Corporation and a Delaware public benefit corporation, embedding its social mission in its legal structure — communicated in the same blue and white.",
  ],
  [
    "2025–2026",
    "The Udemy combination",
    "Coursera announces a merger with Udemy in December 2025, closing in May 2026 — while keeping the C, the Coursera Blue and the COUR ticker unchanged.",
  ],
];

const RELATED_LINKS = [
  { name: "Education logo design", href: "/inspiration/education", note: "Browse case studies from online learning, edtech and educational institutions." },
  { name: "Duolingo logo design analysis", href: "/inspiration/education/duolingo-logo-design", note: "The opposite strategy: a playful green owl mascot against Coursera's restrained single colour." },
  { name: "Udemy logo design analysis", href: "/inspiration/education/udemy-logo-design", note: "Compare the C symbol with Udemy's wordmark-and-uptick system — now part of the same platform." },
  { name: "Khan Academy logo design analysis", href: "/inspiration/education/khan-academy-logo-design", note: "How a nonprofit uses green and a leaf motif to signal growth and access." },
  { name: "Modern logo design", href: "/inspiration/style/modern", note: "How contemporary brands use clean geometry and restraint to signal clarity." },
  { name: "Minimalist logo design", href: "/inspiration/style/minimalist", note: "Maximum meaning from minimum elements — the discipline Coursera's C is built on." },
  { name: "Blue logo design", href: "/inspiration/color/blue", note: "How blue signals trust, intelligence and stability across tech, finance and education." },
  { name: "White logo design", href: "/inspiration/color/white", note: "How negative space works as a design element rather than just a background." },
];

const SOURCES = [
  ["Coursera Brand Guide — official logo usage, \"our C\", colour codes and Source Sans Pro", "https://www.coursera.org/about/brand-guide"],
  ["Coursera — About: Our Story, mission and company timeline", "https://about.coursera.org/About"],
  ["Evolving Coursera's Brand Identity — the 2020–2021 wordmark and the C as entry point", "https://blog.coursera.org/evolving-courseras-brand-identity"],
  ["Coursera Q1 2026 Shareholder Letter — 205M cumulative learners as of 31 March 2026", "https://investor.coursera.com"],
  ["Coursera to Combine with Udemy — merger agreement announced December 2025", "https://www.businesswire.com/news/home/20251217155893/en/Coursera-to-Combine-with-Udemy-to-Empower-the-Global-Workforce-with-Skills-for-the-AI-Era"],
  ["Coursera Completes Combination with Udemy — transaction closed May 2026", "https://www.nasdaq.com/press-release/coursera-completes-combination-udemy-build-worlds-most-comprehensive-skills-platform"],
  ["Coursera — Wikipedia overview: founding, MOOC history, B Corp certification and IPO", "https://en.wikipedia.org/wiki/Coursera"],
];

export const metadata: Metadata = {
  title: {
    absolute: "Coursera Logo Design Analysis: The Blue C That Opened Doors | Logo Review",
  },
  description:
    "Coursera logo design analysis: how the geometric C symbol, Coursera Blue (#0056D2), and Source Sans Pro type built an education brand for 200+ million learners.",
  keywords: [
    "coursera logo",
    "coursera logo design",
    "coursera logo meaning",
    "coursera c symbol",
    "coursera blue",
    "coursera brand identity",
    "coursera color palette",
    "blue logo design",
    "education logo design",
    "online learning logo",
    "minimalist logo design",
    "andrew ng coursera",
    "mooc platform logo",
    "edtech logo",
  ],
  alternates: { canonical: PAGE_URL },
  openGraph: {
    type: "article",
    locale: "en_US",
    url: PAGE_URL,
    siteName: "Logo Review",
    title: "Coursera Logo Design Analysis: The Blue C That Opened Doors",
    description:
      "How one letter, one blue and one humanist typeface built an education brand credible enough for a Stanford course and open enough for anyone to walk in.",
    images: [{ url: IMG.hero, width: 1536, height: 1024, alt: ALT.hero }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Coursera Logo Design Analysis: The Blue C That Opened Doors",
    description:
      "The geometric C, Coursera Blue #0056D2 and Source Sans Pro — why restraint became the strategy.",
    images: [IMG.hero],
  },
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Coursera Logo Design Analysis: The Blue C That Opened Doors",
  description:
    "Coursera logo design analysis: how the geometric C symbol, Coursera Blue (#0056D2), and Source Sans Pro type built an education brand for 200+ million learners.",
  image: [
    `https://logoreview.org${IMG.hero}`,
    `https://logoreview.org${IMG.evolution}`,
    `https://logoreview.org${IMG.application}`,
  ],
  author: { "@type": "Organization", name: "Logo Review", url: "https://logoreview.org" },
  publisher: { "@type": "Organization", name: "Logo Review", url: "https://logoreview.org" },
  about: "Coursera logo design",
  keywords:
    "coursera logo, coursera logo design, coursera c symbol, coursera blue, source sans pro, education logo design, minimalist logo",
  mainEntityOfPage: PAGE_URL,
  datePublished: "2026-09-19",
  dateModified: "2026-09-19",
};

const COURSERA_BLUE = "#0056D2";
const BLUE_DEEP = "#003B8E";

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
      <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em]" style={{ color: COURSERA_BLUE }}>
        {kicker}
      </p>
      <h2 id={id} className="mb-4 text-2xl font-bold tracking-tight text-gray-950 md:text-3xl">
        {title}
      </h2>
      {children ? <div className="text-base leading-8 text-gray-600">{children}</div> : null}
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
        className="h-auto w-full rounded-2xl border border-gray-200 bg-white shadow-[0_20px_60px_-30px_rgba(0,60,140,0.45)]"
      />
      <figcaption className="mt-3 text-xs leading-5 text-gray-500">{caption}</figcaption>
    </figure>
  );
}

function CourseraMark({ className = "", color = COURSERA_BLUE }: { className?: string; color?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} role="img" aria-label="Coursera C mark">
      <circle
        cx="50"
        cy="50"
        r="36"
        fill="none"
        stroke={color}
        strokeWidth="17"
        strokeDasharray="188 39"
        strokeDashoffset="207.5"
        strokeLinecap="butt"
      />
    </svg>
  );
}

export default function CourseraLogoDesignPage() {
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
              <Link href="/inspiration/education" className="text-gray-500 transition-colors hover:text-gray-900">Education</Link>
              <span aria-hidden="true" className="text-gray-300">/</span>
              <span aria-current="page" className="font-medium text-gray-900">Coursera</span>
            </nav>
          </div>
        </div>

        {/* Hero */}
        <section className="relative overflow-hidden bg-gradient-to-br from-white via-[#f2f7fd] to-[#dbe8fa]">
          <div aria-hidden="true" className="absolute -right-32 -top-32 h-[28rem] w-[28rem] rounded-full bg-[#0056D2]/15 blur-3xl" />
          <div aria-hidden="true" className="absolute -bottom-40 -left-24 h-[26rem] w-[26rem] rounded-full bg-[#0056D2]/10 blur-3xl" />
          <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 md:py-20 lg:px-8 lg:py-24">
            <div className="grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
              <div className="text-center lg:text-left">
                <p className="mb-4 text-xs font-semibold uppercase tracking-[0.22em]" style={{ color: BLUE_DEEP }}>
                  Brand identity breakdown
                </p>
                <h1 className="text-balance text-4xl font-bold tracking-tight text-gray-950 sm:text-5xl lg:text-6xl">
                  Coursera Logo Design Analysis
                </h1>
                <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-gray-600 lg:mx-0">
                  How a single letter, a single blue and a single humanist typeface built an identity credible enough to
                  carry a Stanford course — and open enough that anyone could walk in.
                </p>
                <div className="mt-7 flex flex-wrap justify-center gap-2 lg:justify-start">
                  {[INDUSTRY, ...STYLES, ...COLORS].map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-[#0056D2]/20 bg-white/70 px-3 py-1.5 text-sm font-medium text-[#003B8E] backdrop-blur-sm"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <p className="mt-6 text-sm leading-6 text-gray-600">
                  <span className="font-semibold text-gray-950">In short:</span> the C is the first letter of the name,
                  an open book, an academic cap and a doorway — compressed into two overlapping arcs and one blue.
                </p>
              </div>
              <EditorialImage
                src={IMG.hero}
                alt={ALT.hero}
                width={1536}
                height={1024}
                priority
                caption="Original editorial illustration for Logo Review; stylised approximation, not official Coursera artwork."
              />
            </div>
          </div>
        </section>

        {/* Brand summary */}
        <section aria-label="Coursera brand summary" className="border-b border-gray-100 bg-white">
          <div className="mx-auto max-w-7xl px-4 py-9 sm:px-6 lg:px-8">
            <dl className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div className="rounded-2xl border border-gray-200 bg-gray-50/70 p-5">
                <dt className="text-xs font-semibold uppercase tracking-wider text-gray-500">Industry</dt>
                <dd className="mt-2 text-lg font-semibold text-gray-950">{INDUSTRY}</dd>
                <p className="mt-1 text-sm text-gray-500">MOOCs, certificates and full degrees online</p>
              </div>
              <div className="rounded-2xl border border-gray-200 bg-gray-50/70 p-5">
                <dt className="text-xs font-semibold uppercase tracking-wider text-gray-500">Style</dt>
                <dd className="mt-2 flex flex-wrap gap-2">
                  {STYLES.map((style) => (
                    <span key={style} className="rounded-full px-3 py-1 text-sm font-medium" style={{ backgroundColor: "rgba(0,86,210,0.08)", color: BLUE_DEEP }}>
                      {style}
                    </span>
                  ))}
                </dd>
                <p className="mt-2 text-sm text-gray-500">Geometry and restraint instead of ornament</p>
              </div>
              <div className="rounded-2xl border border-gray-200 bg-gray-50/70 p-5">
                <dt className="text-xs font-semibold uppercase tracking-wider text-gray-500">Color</dt>
                <dd className="mt-2 flex items-center gap-2">
                  <span className="h-5 w-5 rounded-full ring-2 ring-white" style={{ backgroundColor: COURSERA_BLUE }} aria-hidden="true" />
                  <span className="h-5 w-5 rounded-full border border-gray-200 bg-white ring-2 ring-white" aria-hidden="true" />
                  <span className="ml-1 text-sm font-medium text-gray-900">Blue · White</span>
                </dd>
                <p className="mt-2 text-sm text-gray-500">One blue (#0056D2) on white, with black for type only</p>
              </div>
            </dl>
          </div>
        </section>

        <article className="bg-white">
          <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 md:py-20 lg:px-8">
            {/* 01 Design philosophy */}
            <section aria-labelledby="design-philosophy" className="mb-16 md:mb-24">
              <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
                <div>
                  <SectionHeading kicker="01 · Design Philosophy" title="A letter that became a door" id="design-philosophy">
                    <p>
                      Most education brands inherit their visual identity from the institutions they serve — crests,
                      seals, serif typefaces, Latin mottoes. Coursera inherited none of it. When Stanford professors
                      Andrew Ng and Daphne Koller launched the platform in 2012, they were not building a university.
                      They were building a door through which anyone, anywhere, could walk into one.
                    </p>
                    <p className="mt-4">
                      The solution was a single letter — the C — rendered as a geometric symbol that does not look like
                      it belongs on a diploma. It looks like it belongs on a screen. The mark is built from overlapping
                      circular arcs that resolve into an abstract C, and it reads in more than one way at once: the
                      initial of the brand, the pages of an open book, the crown of an academic cap seen in the round.
                    </p>
                    <p className="mt-4">
                      Coursera&apos;s own brand guide keeps the official reading deliberately simple: the symbol is
                      &ldquo;our C&rdquo; — &ldquo;the first letter in our brand name, and our logo, and a signature
                      graphical element in our visual design system.&rdquo; Even that restraint carries the strategy. A
                      traditional university seal closes a circle. Coursera&apos;s C opens one.
                    </p>
                  </SectionHeading>
                </div>
                <div className="rounded-3xl border border-gray-200 bg-gradient-to-br from-white via-[#f6faff] to-[#e6f0fc] p-8 md:p-12">
                  <p className="text-center text-xs font-semibold uppercase tracking-[0.2em] text-gray-500">
                    The whole identity
                  </p>
                  <CourseraMark className="mx-auto mt-8 h-28 w-28" />
                  <p className="mt-6 text-center text-3xl font-semibold tracking-tight text-gray-950">
                    Coursera
                  </p>
                  <div className="mx-auto mt-6 h-px w-24 bg-gray-300" />
                  <p className="mt-6 text-center text-sm leading-6 text-gray-600">
                    One letter, one blue, one typeface — a mark that compresses knowledge, achievement and openness into
                    a single open form.
                  </p>
                </div>
              </div>
            </section>

            {/* 02 Color psychology */}
            <section aria-labelledby="color-psychology" className="mb-16 md:mb-24">
              <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
                <div className="order-2 lg:order-1">
                  <div className="grid grid-cols-3 gap-3">
                    {SWATCHES.map((swatch) => (
                      <div key={swatch.color} className="text-center">
                        <div
                          style={{ backgroundColor: swatch.color }}
                          role="img"
                          aria-label={`${swatch.name} color swatch ${swatch.color}`}
                          className="aspect-square rounded-2xl border border-gray-200 shadow-sm"
                        />
                        <p className="mt-3 text-sm font-semibold text-gray-900">{swatch.name}</p>
                        <p className="font-mono text-xs text-gray-500">{swatch.color}</p>
                        <p className="mt-1 text-xs leading-5 text-gray-500">{swatch.note}</p>
                      </div>
                    ))}
                  </div>
                  <p className="mt-6 rounded-2xl border border-gray-200 bg-gray-50/70 p-4 text-sm leading-6 text-gray-600">
                    The official brand guide defines three colours — blue, black and white — but the logo itself uses
                    only blue and white. The dominance of that single blue is the most consequential decision in the
                    entire identity.
                  </p>
                </div>
                <div className="order-1 lg:order-2">
                  <SectionHeading kicker="02 · Color Psychology" title="One blue, doing everything" id="color-psychology">
                    <p>
                      Coursera Blue (#0056D2) is a saturated, medium-dark azure — brighter than navy, deeper than sky
                      blue, positioned at the point on the spectrum where blue reads as both authoritative and digital.
                      Blue is the most universally trusted colour in branding, and in education it carries specific
                      associations: intelligence, stability, focus and institutional credibility.
                    </p>
                    <p className="mt-4">
                      The specific shade matters. A lighter blue would have read as friendly but insubstantial — the
                      colour of a startup that might not survive the year. A darker navy would have read as prestigious
                      but stiff — the colour of an institution that mistakes tradition for quality. #0056D2 splits the
                      difference: deep enough to carry academic weight, bright enough to feel native to a screen.
                    </p>
                    <p className="mt-4">
                      White does the structural work blue cannot. It creates the negative space that lets the C breathe
                      and signals clarity — the absence of noise, the presence of focus. Black appears in the wordmark
                      and body text but never in the symbol itself: colour does the emotional work, monochrome does the
                      informational work, and the two never compete.
                    </p>
                  </SectionHeading>
                </div>
              </div>
            </section>

            {/* 03 Typography */}
            <section aria-labelledby="typography" className="mb-16 md:mb-24">
              <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
                <div>
                  <SectionHeading kicker="03 · Typography" title="Source Sans Pro and the democratisation of letters" id="typography">
                    <p>
                      Coursera&apos;s brand guide specifies Source Sans Pro across marketing, web and product. The
                      choice is not arbitrary, and it encodes a specific philosophy about who the brand serves: a
                      humanist sans-serif designed by Paul D. Hunt for Adobe and released in 2012 — the same year
                      Coursera launched.
                    </p>
                    <p className="mt-4">
                      It was built to stay legible at small sizes on digital screens, with open letterforms, generous
                      counters and a warmth that distinguishes it from geometric sans-serifs. Clean but not cold,
                      structured but not rigid — academic without being austere, modern without being trendy. When
                      Coursera refreshed its identity for a global audience, it paired Source Sans Pro with Noto Sans so
                      the system could support the world&apos;s major writing systems.
                    </p>
                    <p className="mt-4">
                      Choosing an open-source, freely available typeface is itself a statement. Traditional universities
                      often use proprietary typefaces that signal heritage and exclusivity. Coursera chose a typeface
                      anyone can download for free. The typography democratises before the content does.
                    </p>
                  </SectionHeading>
                </div>
                <div className="rounded-3xl border border-gray-200 bg-gray-50/70 p-8 md:p-10">
                  <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl" style={{ backgroundColor: COURSERA_BLUE }} aria-hidden="true">
                    <Type className="h-6 w-6 text-white" />
                  </div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">Wordmark</p>
                  <p className="mt-2 text-4xl font-semibold tracking-tight text-gray-950 sm:text-5xl">Coursera</p>
                  <div className="my-7 h-px bg-gray-200" />
                  <dl className="space-y-3 text-sm">
                    {[
                      ["Primary typeface", "Source Sans Pro (Paul D. Hunt, 2012)"],
                      ["Companion", "Noto Sans — global writing systems"],
                      ["Classification", "Humanist sans-serif"],
                      ["Licence", "Open source, free to download"],
                    ].map(([k, v]) => (
                      <div key={k} className="flex flex-wrap justify-between gap-2">
                        <dt className="font-semibold text-gray-900">{k}</dt>
                        <dd className="text-gray-600">{v}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>
            </section>

            {/* 04 Historical evolution */}
            <section aria-labelledby="evolution" className="mb-16 md:mb-24">
              <SectionHeading kicker="04 · Historical Evolution" title="From MOOC experiment to global platform" id="evolution">
                <p className="max-w-4xl">
                  Coursera&apos;s visual identity has evolved through two distinct phases, each tied to a pivotal moment
                  in the company&apos;s growth — but through both, the logo has remained recognisably itself: the same C,
                  the same blue, the same clean wordmark. The restraint is the strategy.
                </p>
              </SectionHeading>
              <EditorialImage
                src={IMG.evolution}
                alt={ALT.evolution}
                width={1536}
                height={1024}
                caption="Original editorial timeline. Stages are stylised approximations of publicly documented eras, not official Coursera artwork."
                className="mt-8"
              />
              <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
                {TIMELINE.map(([period, name, text]) => (
                  <li key={period} className="rounded-2xl border border-gray-200 p-5">
                    <p className="text-xs font-semibold uppercase tracking-wider" style={{ color: COURSERA_BLUE }}>
                      {period}
                    </p>
                    <p className="mt-2 text-base font-semibold text-gray-950">{name}</p>
                    <p className="mt-2 text-sm leading-6 text-gray-600">{text}</p>
                  </li>
                ))}
              </ol>
            </section>

            {/* 05 Design highlights */}
            <section aria-labelledby="design-highlights" className="mb-16 md:mb-24">
              <div className="grid items-center gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
                <div>
                  <SectionHeading kicker="05 · Design Highlights" title="Why the C works" id="design-highlights">
                    <p>
                      The Coursera C succeeds because it solves a problem most education logos fail to address: how to
                      look credible without looking exclusionary. Its multi-read quality — letter, book, cap — gives it
                      a density a single-meaning mark cannot achieve, and it rewards repeated viewing without ever
                      changing.
                    </p>
                    <ul className="mt-6 space-y-3">
                      {[
                        "An open form, not a closed seal — the C is a doorway rather than a wall",
                        "Three readings in one mark: the initial, an open book, an academic cap",
                        "Monochrome-blue execution — trust does not need to be colourful",
                        "One letter, one colour and one typeface scale cleanly from favicon to degree certificate",
                      ].map((item) => (
                        <li key={item} className="flex items-start gap-3 text-sm leading-6 text-gray-700">
                          <span
                            className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full"
                            style={{ backgroundColor: "rgba(0,86,210,0.12)" }}
                            aria-hidden="true"
                          >
                            <Check className="h-3.5 w-3.5" style={{ color: COURSERA_BLUE }} />
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </SectionHeading>
                </div>
                <div className="rounded-3xl p-8 text-white md:p-10" style={{ backgroundColor: BLUE_DEEP }}>
                  <History className="mb-6 h-9 w-9 text-blue-200" aria-hidden="true" />
                  <p className="text-xs font-semibold uppercase tracking-wider text-blue-200">Design takeaway</p>
                  <p className="mt-3 text-2xl font-bold">
                    Restraint is not the absence of design. It is the result of knowing what to leave out.
                  </p>
                  <p className="mt-4 text-sm leading-6 text-blue-100">
                    A single letter, a single colour, a single typeface and a symbol that reads as a book, a cap and a
                    door. The brand&apos;s confidence is in what it does not need — a university does not have to look
                    ancient to be credible, and a learning platform does not have to look playful to be approachable.
                  </p>
                </div>
              </div>
              <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {HIGHLIGHTS.map((h) => (
                  <div key={h.title} className="rounded-2xl border border-gray-200 bg-white p-5">
                    <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl" style={{ backgroundColor: "rgba(0,86,210,0.08)" }} aria-hidden="true">
                      <h.icon className="h-5 w-5" style={{ color: COURSERA_BLUE }} />
                    </div>
                    <h3 className="font-semibold text-gray-950">{h.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-gray-600">{h.text}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* 06 Brand application */}
            <section aria-labelledby="brand-application" className="mb-16 md:mb-24">
              <div className="grid items-center gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:gap-14">
                <div>
                  <SectionHeading kicker="06 · Brand Application" title="One identity, every touchpoint" id="brand-application">
                    <p>
                      Because the system rests on one colour and one open form, it reproduces identically across every
                      surface — a phone app, a course completion certificate, a graduation cap, an open book. There is
                      no internal detail to lose at small sizes and no second colour to mis-register in print.
                    </p>
                    <p className="mt-4">
                      The blue-and-white palette is especially durable for a platform operating in 190+ countries: it
                      survives screen, print and merchandise, and it reads the same in every market. The identity earns
                      its trust not from decoration but from consistency — the same C, at the same weight, in the same
                      blue, from the free introductory module to the full master&apos;s degree.
                    </p>
                  </SectionHeading>
                </div>
                <EditorialImage
                  src={IMG.application}
                  alt={ALT.application}
                  width={1536}
                  height={1024}
                  caption="Original editorial scene showing how the Coursera identity scales across app, certificate, cap and book."
                />
              </div>
            </section>

            {/* Brand background + facts */}
            <section aria-labelledby="brand-background" className="border-t border-gray-100 pt-12">
              <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
                <div>
                  <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em]" style={{ color: COURSERA_BLUE }}>
                    Brand background
                  </p>
                  <h2 id="brand-background" className="mb-4 text-2xl font-bold tracking-tight text-gray-950 md:text-3xl">
                    A Stanford experiment that became a platform
                  </h2>
                  <p className="text-base leading-8 text-gray-600">
                    Coursera was founded in April 2012 by Andrew Ng and Daphne Koller, both computer science professors
                    at Stanford University. Ng, who had directed the Stanford AI Lab and was a founding lead of the
                    Google Brain project, taught an online Machine Learning course in 2011 that enrolled over 100,000
                    students — one of the first massive open online courses ever offered. Koller, a MacArthur Fellowship
                    recipient whose research spanned machine learning and computational biology, brought the scientific
                    rigour and the pedagogical framework.
                  </p>
                  <p className="mt-4 text-base leading-8 text-gray-600">
                    The company became a Delaware public benefit corporation and a certified B Corporation in February
                    2021, formalising its commitment to social impact alongside shareholder value, and went public on
                    the NYSE in March 2021 under the ticker COUR. Coursera reported 205 million cumulative registered
                    learners as of 31 March 2026 and partners with over 375 universities and companies including
                    Google, IBM and Meta. In December 2025 it announced a combination with Udemy, which closed in May
                    2026 — keeping the Coursera name, the COUR ticker and the blue C that opened the door.
                  </p>
                  <div className="mt-6 flex flex-wrap gap-3">
                    <a
                      href="https://www.coursera.org/about/brand-guide"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90"
                      style={{ backgroundColor: COURSERA_BLUE }}
                    >
                      Coursera brand guide <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    </a>
                    <a
                      href="https://blog.coursera.org/evolving-courseras-brand-identity"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl border border-gray-300 bg-white px-4 py-2.5 text-sm font-semibold text-gray-700 transition-colors hover:border-[#0056D2] hover:text-[#0056D2]"
                    >
                      Evolving the brand identity <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </div>
                </div>
                <dl className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {BRAND_FACTS.map((fact) => (
                    <div key={fact.label} className="rounded-2xl border border-gray-200 bg-gray-50 p-5">
                      <dt className="text-xs font-semibold uppercase tracking-wider text-gray-500">{fact.label}</dt>
                      <dd className="mt-2 text-sm font-medium leading-6 text-gray-950">{fact.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </section>

            {/* Authoritative sources */}
            <section aria-labelledby="sources" className="mt-16 md:mt-24">
              <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em]" style={{ color: COURSERA_BLUE }}>
                Research
              </p>
              <h2 id="sources" className="mb-6 text-2xl font-bold tracking-tight text-gray-950 md:text-3xl">
                Authoritative sources
              </h2>
              <ul className="grid gap-3 md:grid-cols-2">
                {SOURCES.map(([label, href]) => (
                  <li key={href}>
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-start gap-3 rounded-2xl border border-gray-200 p-4 transition-colors hover:border-[#0056D2]/40 hover:bg-blue-50/40"
                    >
                      <ExternalLink className="mt-0.5 h-4 w-4 shrink-0 text-gray-400 group-hover:text-[#0056D2]" aria-hidden="true" />
                      <span className="text-sm leading-6 text-gray-700 group-hover:text-gray-950">{label}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </article>

        {/* CTA */}
        <section aria-labelledby="cta" style={{ backgroundColor: COURSERA_BLUE }}>
          <div className="relative mx-auto max-w-4xl overflow-hidden px-4 py-16 text-center sm:px-6 md:py-20 lg:px-8">
            <div aria-hidden="true" className="absolute -left-20 -top-24 h-64 w-64 rounded-full bg-white/15 blur-3xl" />
            <div aria-hidden="true" className="absolute -bottom-24 -right-16 h-72 w-72 rounded-full bg-[#001c4d]/40 blur-3xl" />
            <div className="relative">
              <CourseraMark className="mx-auto mb-5 h-12 w-12" color="#ffffff" />
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-100">
                Build a brand that opens doors
              </p>
              <h2 id="cta" className="mt-3 text-balance text-3xl font-bold tracking-tight text-white md:text-4xl">
                Open doors, don&apos;t close circles.
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-blue-50">
                The strongest education identities are the ones that look credible without looking exclusionary. Find the
                one symbol that carries the most meaning, execute it in the fewest elements, and let the absence of
                everything else do the talking.
              </p>
              <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <Link
                  href="/tools/logo-analysis"
                  className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 font-semibold shadow-lg transition-transform hover:-translate-y-0.5"
                  style={{ color: BLUE_DEEP }}
                >
                  Analyze your logo <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/inspiration/education"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/40 px-6 py-3 font-semibold text-white transition-colors hover:bg-white/10"
                >
                  Explore education logos
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Related */}
        <section aria-labelledby="related" className="border-t border-gray-100 bg-gray-50">
          <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 md:py-20 lg:px-8">
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em]" style={{ color: COURSERA_BLUE }}>
              Keep exploring
            </p>
            <div className="mb-8 flex items-end justify-between gap-6">
              <h2 id="related" className="text-2xl font-bold tracking-tight text-gray-950 md:text-3xl">
                Related logo design inspiration
              </h2>
              <Link href="/inspiration/education" className="hidden items-center gap-1 text-sm font-semibold text-gray-900 hover:text-[#0056D2] sm:inline-flex">
                View all education logos <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {RELATED_LINKS.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="group rounded-2xl border border-gray-200 bg-white p-5 transition-all hover:-translate-y-0.5 hover:border-[#0056D2]/35 hover:shadow-lg"
                >
                  <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-gray-100" aria-hidden="true">
                    <Palette className="h-5 w-5 text-gray-900" />
                  </div>
                  <h3 className="font-semibold text-gray-950 transition-colors group-hover:text-[#0056D2]">{item.name}</h3>
                  <p className="mt-2 text-sm leading-6 text-gray-500">{item.note}</p>
                  <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-gray-900">
                    Read analysis <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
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

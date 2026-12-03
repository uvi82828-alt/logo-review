import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ExternalLink,
  Bird,
  Gamepad2,
  GraduationCap,
  Heart,
  History,
  Laugh,
  Palette,
  Smile,
  Sparkles,
  Type,
  Trophy,
  Flame,
  Globe,
  Building2,
} from "lucide-react";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";

const INDUSTRY = "Education / Language Learning";
const STYLES = ["Playful", "Modern"];
const COLORS = ["Green", "White"];
const PAGE_URL = "https://logoreview.org/inspiration/education/duolingo-logo-design";

const IMG = {
  hero: "/images/inspiration/education/duolingo/duolingo-logo-hero.png",
  heroPng: "/images/inspiration/education/duolingo/duolingo-logo-hero.png",
};

const ALT = {
  hero:
    "Expert logo design analysis illustration featuring Duolingo brand identity with green owl mascot, gamified learning concepts, playful modern design elements, educational technology motifs, and vibrant green color palette representing fun and accessible language learning",
};

const SWATCHES = [
  { color: "#58CC02", name: "Feather Green", note: "Growth, energy, joy of learning — the brand's primary signal" },
  { color: "#FFFFFF", name: "Snow White", note: "Breathing room, bite-sized clarity, approachability" },
  { color: "#1CB0F6", name: "Macaw Blue", note: "Gamification accents, achievement badges, progress cues" },
  { color: "#FF4B4B", name: "Cardinal Red", note: "Urgency, streak warnings, attention-grabbing alerts" },
  { color: "#FFC800", name: "Bee Yellow", note: "Rewards, celebrations, milestone achievements" },
  { color: "#FF9600", name: "Fox Orange", note: "Energy, character illustrations, playful accents" },
];

const BRAND_FACTS = [
  { label: "Founded", value: "2011 — Pittsburgh, Pennsylvania" },
  { label: "Founders", value: "Luis von Ahn & Severin Hacker (Carnegie Mellon)" },
  { label: "Public Listing", value: "NASDAQ: DUOL (July 2021)" },
  { label: "Scale", value: "500M+ registered users, 116.7M monthly active (2024)" },
];

const HIGHLIGHTS = [
  {
    icon: Bird,
    title: "A Mascot Outperforms a Symbol",
    text: "Duo the Owl carries more emotional bandwidth than any abstract mark could. He can be happy, sad, disappointed, or excited — and these emotional states directly serve the product's gamification mechanics. The logo is not a static identifier. It is a participant in the user experience.",
  },
  {
    icon: Laugh,
    title: "Personality Is a Moat",
    text: "Duolingo's embrace of meme culture — aggressive push notifications, the \"Spanish or Vanish\" threats, the viral fake-death stunt — turned Duo from a mascot into a cultural figure with over 16 million TikTok followers. This kind of brand personality cannot be manufactured overnight.",
  },
  {
    icon: Type,
    title: "Custom Typography Creates Identity",
    text: "Feather Bold is not just a font choice. It is a brand asset that competitors cannot replicate. The owl-feather details in the letterforms create a subconscious visual link between the wordmark and the mascot, reinforcing brand cohesion at every touchpoint.",
  },
  {
    icon: Palette,
    title: "Color Territory as Advantage",
    text: "By claiming a specific, saturated green that no major competitor uses, Duolingo created instant visual differentiation in a crowded market. A green push notification is identifiable before the user reads a single word — recognition that takes years of disciplined application.",
  },
  {
    icon: Gamepad2,
    title: "Gamification-Driven Identity",
    text: "The mascot was redesigned into modular geometric shapes that could be rigged for movement. Duo is not just a static illustration — he is a character rig capable of joy, frustration, encouragement, and even the occasional menacing stare that became a meme phenomenon.",
  },
  {
    icon: Heart,
    title: "Emotional Connection Design",
    text: "When you miss a lesson, Duo looks sad. When you maintain a streak, he celebrates. The identity system is built to make users feel something every day — transforming a language learning app into an emotional relationship that drives 500M+ users to return.",
  },
];

const EVOLUTION_MILESTONES = [
  ["2010–2011", "The earliest Duolingo logo was a simple wordmark in a conventional sans-serif typeface. The letters \"duolingo\" appeared in lowercase green text with a subtle arc beneath the \"duo\" portion. No owl, no mascot, no personality — just a name."],
  ["2011–2019", "With the public launch in November 2011, the logo was simplified. The arc was removed, the typeface was unified, and all letters rendered in consistent vibrant green. Duo the Owl existed as a separate, flat, somewhat stiff mascot illustration."],
  ["2014", "As design trends moved toward flat design, Duo was redesigned as a simpler, vector-based illustration. The 3D textures and gradients of the early owl were stripped away, replaced by solid colors and geometric forms that scale infinitely."],
  ["2019–Present", "The comprehensive redesign by Johnson Banks introduced Feather Bold and the current plumper, forward-facing Duo with brighter colors and a more expressive face. The mascot became a modular character rig — capable of animation, gamification, and meme-driven visual stunts."],
];

const TYPOGRAPHY_TIMELINE = [
  {
    period: "2011–2019",
    title: "Conventional Sans-Serif",
    text: "The original wordmark used a standard rounded sans-serif — clean and functional but lacking distinctive character. It served the brand through its startup phase but carried no proprietary personality.",
  },
  {
    period: "2019 Redesign",
    title: "Johnson Banks × Fontsmith",
    text: "Duolingo partnered with Johnson Banks and Fontsmith (now Monotype Imaging) to create Feather Bold — a custom geometric sans-serif with chunky, rounded strokes and subtle owl-inspired details embedded in the letterforms.",
  },
  {
    period: "2019–Present",
    title: "Feather Bold Era",
    text: "The typeface features a distinctive lowercase \"g\" with a curved terminal mimicking Duo's eyebrows. Built for digital screens first: heavy weight ensures legibility at small sizes while rounded geometry prevents the text from feeling harsh or corporate.",
  },
];

const RELATED_LINKS = [
  { name: "Education Logos", href: "/inspiration/education", note: "Explore how leading education and learning brands use color, mascot design, and playful visual language to engage learners" },
  { name: "Playful Logo Design", href: "/inspiration/style/playful", note: "See how brands across industries use personality, humor, and character-driven design to build emotional connections" },
  { name: "Green Logo Design", href: "/inspiration/color/green", note: "Discover how green communicates growth, vitality, and approachability across branding from tech to food" },
];

const EXTERNAL_LINKS = [
  { name: "Duolingo Design: Official Brand Hub", url: "https://design.duolingo.com", note: "Duolingo's official design team blog and brand resource center" },
  { name: "Logopedia: Duolingo Logo History", url: "https://logos.fandom.com/wiki/Duolingo", note: "Comprehensive timeline of Duolingo logo variants from 2010 to present" },
  { name: "Duolingo Official Website", url: "https://www.duolingo.com", note: "Official brand and product site" },
];

const SEO_TITLE = "Duolingo Logo Design Analysis - The Green Owl That Made Learning Fun";
const SEO_DESCRIPTION =
  "Duolingo logo design: The playful green owl mascot, gamification psychology, and how a friendly approach revolutionized language learning branding.";

export const metadata: Metadata = {
  title: SEO_TITLE,
  description: SEO_DESCRIPTION,
  keywords: [
    "duolingo logo",
    "owl logo",
    "green logo",
    "education logo",
    "language learning logo",
    "duolingo mascot",
    "feather green",
    "feather bold typeface",
    "mascot logo design",
    "playful logo design",
  ],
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
  about: "Duolingo logo design",
  keywords:
    "duolingo logo, owl logo, green logo, education logo, language learning logo, duolingo mascot, feather green, feather bold typeface, mascot logo design, playful logo design",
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
      <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#58CC02]">{kicker}</p>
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
      <picture>
        <source srcSet={src} type="image/png" />
        <img
          src={src}
          alt={alt}
          width={width}
          height={height}
          loading={priority ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : "auto"}
          decoding={priority ? "sync" : "async"}
          className="h-auto w-full rounded-2xl border border-green-100 bg-white shadow-[0_20px_60px_-30px_rgba(88,204,2,0.35)]"
        />
      </picture>
      <figcaption className="mt-3 text-xs leading-5 text-gray-500">{caption}</figcaption>
    </figure>
  );
}

export default function DuolingoLogoPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Header />

      <main className="flex-1">
        {/* Breadcrumb */}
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
              <Link href="/inspiration/education" className="text-gray-500 transition-colors hover:text-gray-900">
                Education
              </Link>
              <span aria-hidden="true" className="text-gray-300">
                /
              </span>
              <span aria-current="page" className="font-medium text-gray-900">
                Duolingo
              </span>
            </nav>
          </div>
        </div>

        {/* Hero Section */}
        <section className="relative overflow-hidden bg-gradient-to-br from-[#0a1f08] via-[#0d2a0b] to-[#58CC02]">
          <div aria-hidden="true" className="absolute -right-24 -top-28 h-96 w-96 rounded-full bg-[#58CC02]/30 blur-3xl" />
          <div aria-hidden="true" className="absolute -bottom-36 -left-24 h-[30rem] w-[30rem] rounded-full bg-[#7DD321]/20 blur-3xl" />
          <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 md:py-20 lg:px-8 lg:py-24">
            <div className="grid items-center gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:gap-14">
              <div className="text-center lg:text-left">
                <p className="mb-4 text-xs font-semibold uppercase tracking-[0.22em] text-green-200">
                  Brand identity breakdown
                </p>
                <h1 className="text-balance text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
                  Duolingo Logo Analysis: The Green Owl That Made Learning Fun
                </h1>
                <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-gray-200 lg:mx-0">
                  How a bright green owl mascot named Duo — paired with a custom typeface and gamified color
                  universe — turned a language learning app into a brand that 500 million users genuinely
                  enjoy coming back to every day.
                </p>
                <div className="mt-7 flex flex-wrap justify-center gap-2 lg:justify-start">
                  {[INDUSTRY, ...STYLES, ...COLORS].map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-sm font-medium text-white backdrop-blur-sm"
                    >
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
                caption="Original editorial illustration for Logo Review; no official Duolingo source files or third-party screenshots are reproduced."
              />
            </div>
          </div>
        </section>

        {/* Brand Summary */}
        <section aria-label="Duolingo brand summary" className="border-b border-gray-100 bg-white">
          <div className="mx-auto max-w-7xl px-4 py-9 sm:px-6 lg:px-8">
            <dl className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div className="rounded-2xl border border-gray-200 bg-gray-50/70 p-5">
                <dt className="text-xs font-semibold uppercase tracking-wider text-gray-500">Industry</dt>
                <dd className="mt-2 text-lg font-semibold text-gray-950">{INDUSTRY}</dd>
                <p className="mt-1 text-sm text-gray-500">500M+ registered users across 40+ languages worldwide</p>
              </div>
              <div className="rounded-2xl border border-gray-200 bg-gray-50/70 p-5">
                <dt className="text-xs font-semibold uppercase tracking-wider text-gray-500">Style</dt>
                <dd className="mt-2 flex flex-wrap gap-2">
                  {STYLES.map((style) => (
                    <span key={style} className="rounded-full bg-[#58CC02]/15 px-3 py-1 text-sm font-medium text-[#58CC02]">
                      {style}
                    </span>
                  ))}
                </dd>
                <p className="mt-2 text-sm text-gray-500">Mascot-led identity built for daily emotional engagement</p>
              </div>
              <div className="rounded-2xl border border-gray-200 bg-gray-50/70 p-5">
                <dt className="text-xs font-semibold uppercase tracking-wider text-gray-500">Color</dt>
                <dd className="mt-2 flex items-center gap-2">
                  <span className="h-5 w-5 rounded-full bg-[#58CC02] ring-2 ring-white" aria-hidden="true" />
                  <span className="ml-1 text-sm font-medium text-gray-900">Feather Green</span>
                </dd>
                <p className="mt-2 text-sm text-gray-500">A saturated lime green no major competitor dares to claim</p>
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
                  <SectionHeading
                    kicker="01 · Design Philosophy"
                    title="Why an Owl Became the Face of Learning"
                    id="design-philosophy"
                  >
                    <p>
                      When Luis von Ahn and Severin Hacker set out to build a language learning app in 2011,
                      they faced a design problem that no amount of pedagogical innovation could solve alone:
                      how do you make people want to come back every day to do something hard? The answer was
                      not a logo. It was a character. Duo the Owl — a bright green, round-bodied mascot with
                      expressive eyes and an irrepressible personality — became the emotional engine of a
                      product that now serves over 500 million registered users worldwide.
                    </p>
                    <p className="mt-4">
                      The choice of an owl was deliberate and layered. Across cultures, owls symbolize wisdom,
                      knowledge, and patient learning — associations that stretch from Greek mythology to modern
                      educational iconography. But Duolingo did not settle for a generic wise owl. They made it
                      green, round, and exuberantly friendly, stripping away the austere tone that dominates
                      educational branding. The result is a mascot that looks like it wants to be your friend —
                      and that distinction is the entire thesis of Duolingo's visual identity.
                    </p>
                    <p className="mt-4">
                      Unlike conventional brands where the wordmark leads and a symbol supports, Duolingo often
                      leads with Duo. The owl appears as the app icon, in push notifications, across social
                      media, and throughout the in-app experience. This inversion of the traditional logo
                      hierarchy reflects the brand's core belief: learning is not about credentials. It is about
                      showing up, every day, because something — or someone — makes you want to.
                    </p>
                  </SectionHeading>
                </div>
                <div className="rounded-3xl border border-gray-200 bg-gray-50/70 p-8 md:p-10">
                  <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-[#58CC02]" aria-hidden="true">
                    <Bird className="h-6 w-6 text-white" />
                  </div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">Logo Type</p>
                  <p className="mt-2 text-4xl font-bold text-[#58CC02]">Mascot-First</p>
                  <p className="mt-1 text-sm text-gray-600">Character-led identity system with Duo the Owl as primary mark</p>
                  <div className="my-7 h-px bg-gray-200" />
                  <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">Mascot Since</p>
                  <p className="mt-2 text-lg font-semibold text-gray-900">2011 — Evolved through 4 redesigns</p>
                  <p className="mt-2 text-sm leading-6 text-gray-500">
                    From a flat, stiff illustration to the current expressive character rig — capable of joy,
                    frustration, and meme-worthy menace.
                  </p>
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
                </div>
                <div className="order-1 lg:order-2">
                  <SectionHeading
                    kicker="02 · Color Psychology"
                    title="Duolingo Green and the Joy of Growth"
                    id="color-strategy"
                  >
                    <p>
                      Duolingo Green — hex #58CC02, internally called Feather Green — is one of the most
                      recognizable brand colors in contemporary digital design. It is a vivid, saturated lime
                      green that sits closer to the yellow end of the spectrum than the forest greens used by
                      traditional education brands. In color psychology, yellow-green hues evoke growth, energy,
                      and novelty — the sensation of new shoots breaking through soil, of progress and vitality.
                    </p>
                    <p className="mt-4">
                      The green also serves a practical differentiation function. The education technology sector
                      is dominated by blues and purples — colors that convey trust and intelligence but tend to
                      feel institutional and distant. By claiming green, Duolingo carved out a visual territory
                      that no major competitor occupied. The color is distinctive enough to be instantly
                      recognizable at a glance, even without the owl.
                    </p>
                    <p className="mt-4">
                      Secondary colors — Macaw Blue, Cardinal Red, Bee Yellow, and Fox Orange — appear in
                      gamification elements like achievement badges, streak counters, and character
                      illustrations, creating a full visual universe that feels cohesive rather than chaotic.
                    </p>
                  </SectionHeading>
                </div>
              </div>
            </section>

            {/* Typography */}
            <section aria-labelledby="typography" className="mb-16 md:mb-24">
              <SectionHeading
                kicker="03 · Typography"
                title="Feather Bold and the Owl in the Letters"
                id="typography"
              >
                <p className="max-w-4xl">
                  In 2019, Duolingo partnered with design agency Johnson Banks and type foundry Fontsmith (now
                  part of Monotype Imaging) to create Feather Bold — a custom typeface that would tie the
                  wordmark to the mascot in a way no off-the-shelf font could achieve. The result is a geometric
                  sans-serif with chunky, rounded strokes and subtle owl-inspired details embedded in the
                  letterforms.
                </p>
              </SectionHeading>
              <div className="mt-8 grid gap-4 sm:grid-cols-3">
                {TYPOGRAPHY_TIMELINE.map((item) => (
                  <div key={item.period} className="rounded-2xl border border-gray-200 p-6">
                    <p className="text-sm font-bold text-[#58CC02]">{item.period}</p>
                    <h3 className="mt-2 text-lg font-semibold text-gray-950">{item.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-gray-600">{item.text}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Historical Evolution */}
            <section aria-labelledby="evolution" className="mb-16 md:mb-24">
              <SectionHeading
                kicker="04 · Historical Evolution"
                title="From Wordmark to Mascot Empire"
                id="evolution"
              >
                <p className="max-w-4xl">
                  From a simple lowercase wordmark in 2010 to a global mascot empire with 16 million TikTok
                  followers — the Duolingo identity has undergone four major transformations, each driven by a
                  specific functional need: scalability, animation readiness, and the demands of gamification.
                </p>
              </SectionHeading>
              <ol className="mt-8 grid gap-4 sm:grid-cols-2">
                {EVOLUTION_MILESTONES.map(([period, text]) => (
                  <li key={period} className="rounded-2xl border border-gray-200 p-5">
                    <p className="text-sm font-bold text-[#58CC02]">{period}</p>
                    <p className="mt-2 text-sm leading-6 text-gray-600">{text}</p>
                  </li>
                ))}
              </ol>
            </section>

            {/* Design Highlights */}
            <section aria-labelledby="design-highlights" className="mb-16 md:mb-24">
              <SectionHeading
                kicker="05 · Design Highlights"
                title="Gamification, Emotion, and the Meme Machine"
                id="design-highlights"
              >
                <p className="max-w-4xl">
                  Six principles explain why Duolingo's identity system has become a masterclass in consumer
                  education branding — lessons that any brand in education or consumer technology should study.
                </p>
              </SectionHeading>
              <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                {HIGHLIGHTS.map((highlight) => (
                  <div
                    key={highlight.title}
                    className="rounded-2xl border border-gray-200 p-6 transition-all hover:border-[#58CC02]/35 hover:shadow-lg"
                  >
                    <div
                      className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-[#58CC02] to-[#7DD321]"
                      aria-hidden="true"
                    >
                      <highlight.icon className="h-5 w-5 text-white" />
                    </div>
                    <h3 className="text-lg font-semibold text-gray-950">{highlight.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-gray-600">{highlight.text}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Color Universe Visualization */}
            <section aria-labelledby="color-universe" className="mb-16 md:mb-24">
              <SectionHeading
                kicker="06 · Color Universe"
                title="The Full Duolingo Palette System"
                id="color-universe"
              >
                <p className="max-w-4xl">
                  Beyond the core green-and-white system, Duolingo maintains a secondary palette of vibrant
                  accent colors — each assigned a specific role in the gamification architecture. This
                  disciplined color universe keeps the brand cohesive even as it expands across animated
                  characters, achievement badges, and seasonal icon variations.
                </p>
              </SectionHeading>
              <div className="mt-8 grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
                {/* Color wheel visualization */}
                <div className="flex items-center justify-center rounded-3xl border border-gray-200 bg-gradient-to-br from-[#0a1f08] to-[#0d2a0b] p-12">
                  <div className="relative h-56 w-56">
                    <svg viewBox="0 0 240 240" className="h-56 w-56" aria-label="Duolingo color universe wheel">
                      {/* Center circle - Feather Green */}
                      <circle cx="120" cy="120" r="40" fill="#58CC02" />
                      <text x="120" y="125" textAnchor="middle" fontSize="10" fill="white" fontWeight="bold">
                        Feather Green
                      </text>
                      {/* Surrounding accent color segments */}
                      <circle cx="120" cy="40" r="28" fill="#FFC800" />
                      <text x="120" y="44" textAnchor="middle" fontSize="8" fill="#0a1f08" fontWeight="bold">
                        Bee Yellow
                      </text>
                      <circle cx="195" cy="80" r="28" fill="#1CB0F6" />
                      <text x="195" y="84" textAnchor="middle" fontSize="8" fill="white" fontWeight="bold">
                        Macaw Blue
                      </text>
                      <circle cx="195" cy="160" r="28" fill="#FF9600" />
                      <text x="195" y="164" textAnchor="middle" fontSize="8" fill="white" fontWeight="bold">
                        Fox Orange
                      </text>
                      <circle cx="120" cy="200" r="28" fill="#FF4B4B" />
                      <text x="120" y="204" textAnchor="middle" fontSize="8" fill="white" fontWeight="bold">
                        Cardinal Red
                      </text>
                      <circle cx="45" cy="160" r="28" fill="#FFFFFF" stroke="#e5e7eb" strokeWidth="1" />
                      <text x="45" y="164" textAnchor="middle" fontSize="8" fill="#0a1f08" fontWeight="bold">
                        Snow White
                      </text>
                      <circle cx="45" cy="80" r="28" fill="#58CC02" opacity="0.4" />
                      <text x="45" y="84" textAnchor="middle" fontSize="8" fill="white" fontWeight="bold">
                        Light Green
                      </text>
                      {/* Connecting lines */}
                      <line x1="120" y1="68" x2="120" y2="80" stroke="#ffffff" strokeWidth="1" opacity="0.3" />
                      <line x1="167" y1="80" x2="155" y2="95" stroke="#ffffff" strokeWidth="1" opacity="0.3" />
                      <line x1="167" y1="160" x2="155" y2="145" stroke="#ffffff" strokeWidth="1" opacity="0.3" />
                      <line x1="120" y1="172" x2="120" y2="160" stroke="#ffffff" strokeWidth="1" opacity="0.3" />
                      <line x1="73" y1="160" x2="85" y2="145" stroke="#ffffff" strokeWidth="1" opacity="0.3" />
                      <line x1="73" y1="80" x2="85" y2="95" stroke="#ffffff" strokeWidth="1" opacity="0.3" />
                    </svg>
                  </div>
                </div>
                <div>
                  <div className="space-y-4">
                    <div className="flex items-start gap-3">
                      <span className="mt-0.5 flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-[#58CC02] text-xs font-bold text-white">
                        1
                      </span>
                      <div>
                        <p className="font-semibold text-gray-950">Feather Green at the Center</p>
                        <p className="text-sm text-gray-600">
                          The primary brand color anchors the entire system — everything radiates from this
                          single, recognizable hue that signals growth and joy.
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <span className="mt-0.5 flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-[#58CC02] text-xs font-bold text-white">
                        2
                      </span>
                      <div>
                        <p className="font-semibold text-gray-950">Gamification Accent Ring</p>
                        <p className="text-sm text-gray-600">
                          Five accent colors surround the core green, each assigned a specific gamification
                          role: yellow for rewards, blue for progress, red for urgency, orange for energy, and
                          white for clarity.
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <span className="mt-0.5 flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-[#58CC02] text-xs font-bold text-white">
                        3
                      </span>
                      <div>
                        <p className="font-semibold text-gray-950">Disciplined Role Assignment</p>
                        <p className="text-sm text-gray-600">
                          Colors are never used decoratively — each hue has a function in the gamification
                          architecture, keeping the visual universe cohesive across thousands of touchpoints.
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <span className="mt-0.5 flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-[#58CC02] text-xs font-bold text-white">
                        4
                      </span>
                      <div>
                        <p className="font-semibold text-gray-950">Scalable to Any Context</p>
                        <p className="text-sm text-gray-600">
                          The palette scales cleanly from a 16-pixel app icon to a billboard, maintaining
                          contrast and recognition at every size without losing its cheerful, approachable tone.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          </div>
        </article>

        {/* Brand Background */}
        <section aria-labelledby="brand-background" className="border-y border-gray-100 bg-gray-50">
          <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 sm:px-6 md:py-20 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14 lg:px-8">
            <div>
              <SectionHeading
                kicker="Brand Background"
                title="From Carnegie Mellon to Global Learning Platform"
                id="brand-background"
              >
                <p>
                  Duolingo was founded in 2011 by Luis von Ahn and Severin Hacker in Pittsburgh, Pennsylvania.
                  Von Ahn, a computer science professor at Carnegie Mellon University and a MacArthur Fellow,
                  had previously created reCAPTCHA and sold it to Google. The vision for Duolingo was ambitious
                  and democratic: provide free, high-quality language education to anyone with a smartphone.
                </p>
                <p className="mt-4">
                  The platform launched publicly in November 2011 and grew rapidly, reaching 5 million users
                  within its first year. Today, Duolingo offers courses in over 40 languages — from Spanish and
                  French to High Valyrian and Klingon — and serves more than 500 million registered users
                  worldwide, with 116.7 million monthly active users as of late 2024. The company went public on
                  NASDAQ in July 2021 under the ticker DUOL, and its mascot-driven brand identity has been widely
                  studied as a masterclass in consumer education branding.
                </p>
              </SectionHeading>
              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href="https://www.duolingo.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#58CC02] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#4AAE02]"
                >
                  Official Website <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href="https://design.duolingo.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-gray-300 bg-white px-4 py-2.5 text-sm font-semibold text-gray-700 transition-colors hover:border-[#58CC02] hover:text-[#58CC02]"
                >
                  Design Hub <ExternalLink className="h-4 w-4" aria-hidden="true" />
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
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#0a1f08] via-[#0d2a0b] to-[#58CC02] px-6 py-14 text-center md:px-16 md:py-16">
              <div aria-hidden="true" className="absolute -left-20 -top-20 h-64 w-64 rounded-full bg-[#58CC02]/20 blur-3xl" />
              <div aria-hidden="true" className="absolute -bottom-20 -right-10 h-72 w-72 rounded-full bg-[#7DD321]/15 blur-3xl" />
              <div className="relative">
                <Bird className="mx-auto mb-5 h-10 w-10 text-green-200" aria-hidden="true" />
                <h2 id="cta" className="text-balance text-2xl font-bold text-white md:text-3xl">
                  Want a Logo That Makes People Smile?
                </h2>
                <p className="mx-auto mt-4 max-w-2xl text-sm leading-6 text-gray-200 md:text-base">
                  If Duolingo's green owl proves one thing, it is that the most powerful brand identities are
                  not the most serious ones. A mascot with personality, a color that refuses to blend in, and a
                  custom typeface that ties it all together — these are the ingredients of a brand that people do
                  not just recognize, but genuinely enjoy interacting with.
                </p>
                <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                  <Link
                    href="/tools/logo-analysis"
                    className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 font-semibold text-[#58CC02] shadow-lg transition-all hover:-translate-y-0.5 hover:shadow-xl"
                  >
                    Analyze Your Logo <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <Link
                    href="/inspiration/education"
                    className="inline-flex items-center gap-2 rounded-xl border border-white/40 px-6 py-3 font-semibold text-white transition-colors hover:bg-white/10"
                  >
                    Explore Education Logos
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Related Links */}
        <section aria-labelledby="related" className="border-t border-gray-100 bg-gray-50">
          <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 md:py-20 lg:px-8">
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#58CC02]">Keep Exploring</p>
            <div className="mb-8 flex items-end justify-between gap-6">
              <h2 id="related" className="text-2xl font-bold tracking-tight text-gray-950 md:text-3xl">
                Related Logo Design Inspiration
              </h2>
              <Link
                href="/inspiration/education"
                className="hidden items-center gap-1 text-sm font-semibold text-[#58CC02] hover:text-[#4AAE02] sm:inline-flex"
              >
                View all education logos <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {RELATED_LINKS.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="group rounded-2xl border border-gray-200 bg-white p-5 transition-all hover:-translate-y-0.5 hover:border-[#58CC02]/35 hover:shadow-lg"
                >
                  <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-green-50" aria-hidden="true">
                    <Palette className="h-5 w-5 text-[#58CC02]" />
                  </div>
                  <h3 className="font-semibold text-gray-950 transition-colors group-hover:text-[#58CC02]">{item.name}</h3>
                  <p className="mt-2 text-sm leading-6 text-gray-500">{item.note}</p>
                  <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#58CC02]">
                    Explore <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </Link>
              ))}
            </div>

            {/* Authoritative Sources */}
            <div className="mt-12">
              <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-gray-500">
                Authoritative Sources
              </p>
              <ul className="grid gap-3 sm:grid-cols-3">
                {EXTERNAL_LINKS.map((link) => (
                  <li key={link.url}>
                    <a
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex flex-col rounded-2xl border border-gray-200 bg-white p-4 transition-all hover:border-[#58CC02]/30 hover:shadow-md"
                    >
                      <span className="flex items-center gap-2 text-sm font-semibold text-gray-950 group-hover:text-[#58CC02]">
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

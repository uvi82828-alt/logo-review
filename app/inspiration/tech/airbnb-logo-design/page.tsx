import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ExternalLink, Palette, Type, Layers } from "lucide-react";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";

const pageUrl = "https://logoreview.org/inspiration/tech/airbnb-logo-design";
const hero = "/images/inspiration/tech/airbnb/airbnb-logo-hero@2x.png";
const evolution = "/images/inspiration/tech/airbnb/airbnb-logo-evolution@2x.png";
const construction = "/images/inspiration/tech/airbnb/airbnb-logo-construction-01@2x.png";
const title = "Airbnb Logo Design Analysis: The Bélo and the Shape of Belonging";
const description =
  "Airbnb logo design analysis: how the Bélo folds a person, a place marker, a heart and the letter A into one continuous line, and why Rausch red and Airbnb Cereal define the brand.";

// Rausch (the exact brand red) for fills and display accents; a deepened shade
// for small text labels so contrast stays above WCAG AA on white.
const rausch = "#FF5A5F";
const rauschDeep = "#C42B31";
const babu = "#00A699";
const arches = "#FC642D";
const hof = "#484848";

const tags: [string, string][] = [
  ["Modern", "/inspiration/style/modern"],
  ["Minimalist", "/inspiration/style/minimalist"],
  ["Red", "/inspiration/color/red"],
  ["White", "/inspiration/color/white"],
];

const sections = [
  {
    icon: Layers,
    label: "01 · Design philosophy",
    heading: "One line that means four things",
    text: "Most logos illustrate a product. Airbnb's Bélo describes a feeling. Unveiled on 16 July 2014, the symbol is a single continuous stroke that doubles back on itself to form a shape you can read four different ways at once: a person with arms raised, a location pin, an upside-down heart, and the lowercase letter A. People, place, love, and Airbnb — four ideas folded into one line that a child could draw from memory. DesignStudio, the agency that spent roughly a year on the project, built the mark around a rule attributed to the designer Kurt Wiedemann: a great logo is something you can draw in the sand with your toe. No gradient, no fine detail, no shading — its identity lives entirely in the stroke's proportions and the loop's geometry.",
    takeaway: "Draw in the sand with your toe.",
  },
  {
    icon: Palette,
    label: "02 · Color psychology",
    heading: "Rausch red against white",
    text: "Airbnb's signature color is called Rausch. Its hex value is #FF5A5F, its Pantone reference is 178, and its name is a piece of company history: Rausch Street in San Francisco, where Brian Chesky and Joe Gebbia rented out air mattresses in 2007 and where the whole business began. Rausch is a warm, coral-leaning pink-red — hospitable rather than aggressive. It sits precisely between the alarm-red of a notification badge and the soft pink of a greeting card, the emotional territory a home-sharing marketplace occupies. Red is the most physiologically activating color in the spectrum; Airbnb borrows that attention and softens it with enough pink and orange that the result reads as welcome rather than warning. White carries the other half of the identity: the clean canvas of listing cards and search results that gives a single coral mark room to breathe. Babu teal (#00A699) and Arches orange (#FC642D) extend the system as accents.",
    takeaway: "Borrow attention, then soften it into welcome.",
  },
  {
    icon: Type,
    label: "03 · Typography",
    heading: "From a rounded wordmark to Airbnb Cereal",
    text: "The 2014 wordmark arrived in a warm, rounded geometric sans — a customized cut of Circular — set in lowercase, with generous spacing and soft terminals that echoed the optimism of the Bélo. Lowercase matters: \"airbnb\" reads as casual, human and un-corporate, the tone an unfamiliar marketplace needs when it asks strangers to share their homes. In 2018 the wordmark was rebuilt from scratch. Working with the type foundry Dalton Maag, Airbnb commissioned a bespoke family called Airbnb Cereal — six weights, from Light to Black, designed under the strapline \"from button to billboard.\" Cereal was engineered for the full range of surfaces the brand touches, from a fourteen-pixel button label to a wayfinding sign, with a higher x-height and sturdier bowls that keep small text legible without making headlines feel heavy. The name nods to 2008, when the founders funded the company by hand-assembling novelty cereal boxes.",
    takeaway: "Let the symbol supply emotion; let the type supply clarity.",
  },
];

const palette = [
  { hex: "#FF5A5F", name: "Rausch", role: "Signature coral red · named for the founding street", on: "#ffffff" },
  { hex: "#FFFFFF", name: "White", role: "The canvas · listing cards, search, app chrome", on: "#484848" },
  { hex: "#00A699", name: "Babu", role: "Secondary teal · accents and details", on: "#ffffff" },
  { hex: "#FC642D", name: "Arches", role: "Secondary orange · accents and highlights", on: "#ffffff" },
  { hex: "#484848", name: "Hof", role: "Primary text", on: "#ffffff" },
  { hex: "#767676", name: "Foggy", role: "Secondary text", on: "#ffffff" },
];

const history: [string, string][] = [
  [
    "2007–2008",
    "AirBed & Breakfast: a two-tone, bubbly wordmark in blue and magenta, born from air mattresses rented out on Rausch Street in San Francisco.",
  ],
  [
    "2009",
    "The name is shortened to Airbnb in March. A lowercase blue wordmark replaces the literal first mark as inventory widens beyond air mattresses.",
  ],
  [
    "2013",
    "A softer, \"inflated\" rounded variant — warmer and more distinctive, but still typographic, with no symbol to carry the brand where a word will not fit.",
  ],
  [
    "2014",
    "On 16 July the Bélo launches with the principle \"Belong Anywhere.\" Symbol, strategy, palette and voice ship together, turning the logo into a community asset.",
  ],
  [
    "2018",
    "Airbnb Cereal, a bespoke six-weight typeface built with Dalton Maag, gives the system its own voice — designed \"from button to billboard.\"",
  ],
  [
    "Today",
    "A refined, slightly larger Bélo fronts a marketplace of millions of listings worldwide — unchanged in idea since 2014, and legible on any surface it lands on.",
  ],
];

const highlights: [string, string][] = [
  [
    "Subtraction was the strategy",
    "DesignStudio removed the two-tone lettering, the shading and the playful inflation — everything that tied the mark to one moment in the company's life — and kept only a stroke.",
  ],
  [
    "Continuous, so nothing can break",
    "There is exactly one line: no gaps to misalign, no separate elements to lose. It can be produced in a single color, redrawn, animated or extended without an illustrator.",
  ],
  [
    "Ambiguous by design",
    "A pin, a heart, a person, an A — the Bélo never forces the viewer to pick one reading. Belonging is a feeling, and a feeling is better suggested than illustrated.",
  ],
];

const readings: [string, string][] = [
  ["Person", "A figure with arms raised — the widest point of the stroke."],
  ["Place marker", "A location pin whose tip resolves on the vertical axis."],
  ["Heart", "The inner loop, read upside down."],
  ["Letter A", "The lowercase \"a\" of Airbnb, stood upright."],
];

const related: [string, string, string][] = [
  ["Tech Logo Design", "/inspiration/tech", "Case studies from software, marketplaces and technology brands."],
  ["Notion Logo Design", "/inspiration/tech/notion-logo-design", "Contrast Airbnb's warm symbolic mark with Notion's austere monochrome N."],
  ["Zoom Logo Design", "/inspiration/tech/zoom-logo-design", "Compare Airbnb's symbol-first identity with Zoom's restrained wordmark."],
  ["Stripe Logo Design", "/inspiration/tech/stripe-logo-design", "How another modern tech brand uses a simple mark and clean typography."],
  ["Slack Logo Design", "/inspiration/tech/slack-logo-design", "Two symbolic marks: Airbnb's single line and Slack's four-color flower."],
  ["Spotify Logo Analysis", "/inspiration/tech/spotify-logo-analysis", "How one circular mark can anchor a global consumer tech brand."],
  ["Modern Logo Design", "/inspiration/style/modern", "Clean geometry and restrained type for contemporary brands."],
  ["Minimalist Logo Design", "/inspiration/style/minimalist", "How restraint and negative space create memorable identities."],
  ["Red Logo Design", "/inspiration/color/red", "How brands across industries use warm red to draw attention and signal welcome."],
  ["White Logo Design", "/inspiration/color/white", "How white space disciplines a bold accent color and improves legibility."],
];

const sources: [string, string][] = [
  ["Airbnb introduces \"the Bélo\" — Logo Design Love", "https://www.logodesignlove.com/new-airbnb-identity"],
  ["DesignStudio creates new logo for Airbnb — Dezeen", "https://www.dezeen.com/2014/07/16/airbnb-rebrand-designstudio-logo-belo"],
  ["Airbnb: developing 'Belong Anywhere' — DesignStudio", "https://www.design.studio/work/air-bnb"],
  ["Airbnb debuts new typeface Airbnb Cereal — Dezeen", "https://www.dezeen.com/2018/05/16/airbnb-new-scaleable-typeface-dalton-maag-design"],
  ["Airbnb launches bespoke font Cereal — It's Nice That", "https://www.itsnicethat.com/news/airbnb-cereal-typeface-font-dalton-maag-graphic-design-150518"],
  ["Airbnb's consistent rebrand focuses on belonging — The Branding Journal", "https://www.thebrandingjournal.com/2014/07/airbnbs-consistent-rebrand-focuses-sense-belonging-community"],
  ["Airbnb — Wikipedia", "https://en.wikipedia.org/wiki/Airbnb"],
  ["How Airbnb was founded: a visual history — Business Insider", "https://www.businessinsider.com/how-airbnb-was-founded-a-visual-history-2016-2"],
  ["About us — Airbnb Newsroom", "https://news.airbnb.com/about-us/"],
];

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: title,
  description,
  image: [
    `https://logoreview.org${hero}`,
    `https://logoreview.org${evolution}`,
    `https://logoreview.org${construction}`,
  ],
  author: { "@type": "Organization", name: "Logo Review", url: "https://logoreview.org" },
  publisher: { "@type": "Organization", name: "Logo Review", url: "https://logoreview.org" },
  mainEntityOfPage: pageUrl,
  datePublished: "2026-09-19",
  dateModified: "2026-09-19",
  keywords:
    "airbnb logo, airbnb logo design, airbnb logo history, belo logo, airbnb symbol meaning, airbnb brand colors, rausch red, airbnb cereal font, designstudio airbnb, home sharing logo, tech logo design, minimalist logo, belonging brand",
};

export const metadata: Metadata = {
  title: { absolute: `${title} | Logo Review` },
  description,
  keywords: [
    "airbnb logo",
    "airbnb logo design",
    "airbnb logo history",
    "belo logo",
    "airbnb symbol meaning",
    "airbnb brand colors",
    "rausch red",
    "airbnb cereal font",
    "designstudio airbnb",
    "home sharing logo",
    "tech logo design",
    "minimalist logo",
    "belonging brand",
  ],
  alternates: { canonical: pageUrl },
  openGraph: {
    type: "article",
    url: pageUrl,
    title: `${title} | Logo Review`,
    description,
    images: [
      {
        url: hero,
        width: 2400,
        height: 1400,
        alt: "Airbnb Bélo symbol in Rausch red beside the lowercase airbnb wordmark on a warm white editorial canvas with accommodation cards",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${title} | Logo Review`,
    description,
    images: [hero],
  },
};

export default function AirbnbLogoDesignPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-gray-950">
      <Header />
      <main className="flex-1">
        {/* Breadcrumb */}
        <div className="border-b border-gray-100">
          <div className="mx-auto max-w-7xl px-4 py-3 sm:px-6 lg:px-8">
            <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-sm">
              <Link href="/" className="text-gray-500 hover:text-gray-900">Home</Link>
              <span className="text-gray-300">/</span>
              <Link href="/inspiration" className="text-gray-500 hover:text-gray-900">Inspiration</Link>
              <span className="text-gray-300">/</span>
              <Link href="/inspiration/tech" className="text-gray-500 hover:text-gray-900">Tech</Link>
              <span className="text-gray-300">/</span>
              <span aria-current="page" className="font-medium">Airbnb</span>
            </nav>
          </div>
        </div>

        {/* Hero */}
        <section className="relative overflow-hidden bg-gradient-to-br from-[#3A1418] via-[#2A0F13] to-[#16080A]">
          <div aria-hidden="true" className="absolute -left-24 -top-24 h-80 w-80 rounded-full blur-3xl opacity-30" style={{ backgroundColor: rausch }} />
          <div aria-hidden="true" className="absolute right-0 top-10 h-72 w-72 rounded-full blur-3xl opacity-20" style={{ backgroundColor: babu }} />
          <div aria-hidden="true" className="absolute -bottom-12 right-1/4 h-64 w-64 rounded-full blur-3xl opacity-20" style={{ backgroundColor: arches }} />
          <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 sm:px-6 md:py-20 lg:grid-cols-[.9fr_1.1fr] lg:gap-14 lg:px-8 lg:py-24">
            <div className="text-center lg:text-left">
              <p className="mb-4 text-xs font-semibold uppercase tracking-[.22em] text-white/70">Tech / Travel Marketplace</p>
              <h1 className="text-balance text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
                Airbnb Logo Design Analysis:
                <span className="mt-2 block">
                  The <span style={{ color: rausch }}>Bélo</span> and the Shape of{" "}
                  <span style={{ color: rausch }}>Belonging</span>
                </span>
              </h1>
              <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-rose-50/90 lg:mx-0">
                One continuous stroke reads as a person, a place, a heart and the letter A — and turned a
                booking platform into a brand about belonging.
              </p>
              <div className="mt-7 flex flex-wrap justify-center gap-2 lg:justify-start">
                {tags.map(([tag, href]) => (
                  <Link key={tag} href={href} className="rounded-full border border-white/25 bg-white/10 px-3 py-1.5 text-sm font-medium text-white backdrop-blur-sm hover:bg-white/20">
                    {tag}
                  </Link>
                ))}
              </div>
            </div>
            <figure>
              <img
                src={hero}
                alt="Airbnb Bélo symbol in Rausch red beside the lowercase airbnb wordmark on a warm white editorial canvas with white accommodation cards and a search bar"
                width={2400}
                height={1400}
                className="h-auto w-full rounded-2xl border border-white/20 shadow-2xl"
                fetchPriority="high"
              />
              <figcaption className="mt-3 text-xs leading-5 text-rose-100/80">
                Original editorial illustration for design analysis, showing the Bélo and the lowercase wordmark in their everyday interface context.
              </figcaption>
            </figure>
          </div>
        </section>

        {/* Brand Summary */}
        <section aria-label="Airbnb brand summary" className="border-b border-gray-100">
          <div className="mx-auto max-w-7xl px-4 py-9 sm:px-6 lg:px-8">
            <dl className="grid gap-4 sm:grid-cols-4">
              {[
                ["Industry", "Tech / Travel", "Home-sharing marketplace"],
                ["Style", "Modern · Minimalist", "One stroke, four meanings"],
                ["Colors", "Rausch · White", "Coral red on a white canvas"],
                ["Founded", "2007", "San Francisco, California"],
              ].map(([label, value, note]) => (
                <div key={label} className="rounded-2xl border border-gray-200 bg-gray-50/70 p-5">
                  <dt className="text-xs font-semibold uppercase tracking-wider text-gray-500">{label}</dt>
                  <dd className="mt-2 text-lg font-semibold">{value}</dd>
                  <p className="mt-1 text-sm text-gray-500">{note}</p>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* Editorial Sections */}
        <article>
          <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 md:py-20 lg:px-8">
            {sections.map(({ icon: Icon, label, heading, text, takeaway }, idx) => (
              <section key={label} className="mb-16 md:mb-24">
                <div className="grid items-center gap-8 lg:grid-cols-[1.1fr_.9fr] lg:gap-14">
                  <div className={idx % 2 === 1 ? "lg:order-2" : ""}>
                    <p className="mb-2 text-xs font-semibold uppercase tracking-[.2em]" style={{ color: rauschDeep }}>{label}</p>
                    <h2 className="mb-4 text-2xl font-bold tracking-tight md:text-3xl">{heading}</h2>
                    <p className="max-w-3xl text-base leading-8 text-gray-600">{text}</p>
                  </div>
                  <div className={idx % 2 === 1 ? "lg:order-1" : ""}>
                    <div className="rounded-3xl border p-8 text-white" style={{ borderColor: "#FFD6D8", backgroundColor: rausch }}>
                      <Icon className="mb-6 h-9 w-9 text-white" aria-hidden="true" />
                      <p className="text-xs font-semibold uppercase tracking-wider text-white/80">Design takeaway</p>
                      <p className="mt-3 text-2xl font-bold">{takeaway}</p>
                    </div>
                  </div>
                </div>
              </section>
            ))}

            {/* Color palette display */}
            <section className="mb-16 md:mb-24">
              <p className="mb-2 text-xs font-semibold uppercase tracking-[.2em]" style={{ color: rauschDeep }}>Color palette</p>
              <h2 className="mb-6 text-2xl font-bold tracking-tight md:text-3xl">Rausch red, and everything that supports it</h2>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {palette.map((c) => (
                  <div key={c.name} className="overflow-hidden rounded-2xl border border-gray-200">
                    <div className="flex h-28 items-center justify-center border-b border-gray-100" style={{ backgroundColor: c.hex }}>
                      <span className="text-sm font-bold tracking-wide font-mono" style={{ color: c.on }}>{c.hex}</span>
                    </div>
                    <div className="p-4">
                      <p className="font-semibold">{c.name}</p>
                      <p className="mt-1 text-sm text-gray-600">{c.role}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Historical Evolution */}
            <section className="mb-16 md:mb-24">
              <p className="mb-2 text-xs font-semibold uppercase tracking-[.2em]" style={{ color: rauschDeep }}>04 · Historical evolution</p>
              <h2 className="mb-4 text-2xl font-bold tracking-tight md:text-3xl">From a blue wordmark to the Bélo</h2>
              <p className="max-w-3xl text-base leading-8 text-gray-600">
                Airbnb's visual history is a decade of typographic marks searching for something a word could not
                do. Each earlier stage was friendly and distinctive but structurally limited: there was no symbol to
                carry the brand where a word would not fit. The 2014 Bélo ended that search by giving the company a
                mark that works independently of language — which is why the identity has barely moved since.
              </p>
              <figure className="mt-8 overflow-hidden rounded-3xl border border-gray-200 bg-[#fffafa] p-3 shadow-sm">
                <img
                  src={evolution}
                  alt="Four-stage Airbnb logo evolution from the 2007 two-tone AirBed and Breakfast wordmark through the lowercase blue and inflated blue variants to the 2014 Rausch red Bélo symbol and wordmark"
                  width={3000}
                  height={1000}
                  className="h-auto w-full rounded-2xl"
                  loading="lazy"
                />
                <figcaption className="px-2 pb-1 pt-3 text-xs leading-5 text-gray-500">
                  Editorial timeline: the 2007 AirBed &amp; Breakfast wordmark, the 2009 lowercase blue mark, the 2013 inflated variant, and the 2014 Bélo in Rausch red.
                </figcaption>
              </figure>
              <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {history.map(([period, text]) => (
                  <li key={period} className="rounded-2xl border border-gray-200 p-5">
                    <p className="text-sm font-bold" style={{ color: rauschDeep }}>{period}</p>
                    <p className="mt-2 text-sm leading-6 text-gray-600">{text}</p>
                  </li>
                ))}
              </ol>
            </section>

            {/* Design Highlights */}
            <section className="mb-16 md:mb-24">
              <div className="grid items-center gap-8 lg:grid-cols-[1.1fr_.9fr] lg:gap-14">
                <div>
                  <p className="mb-2 text-xs font-semibold uppercase tracking-[.2em]" style={{ color: rauschDeep }}>05 · Design highlights</p>
                  <h2 className="mb-4 text-2xl font-bold tracking-tight md:text-3xl">Why one line was enough</h2>
                  <p className="max-w-3xl text-base leading-8 text-gray-600">
                    The most consequential decision in the Airbnb rebrand was subtraction. DesignStudio stripped away
                    the two-tone lettering, the shading and the playful inflation — everything that tied the mark to a
                    specific moment in the company's life — and kept only a stroke. What remained could be produced in
                    a single color, reproduced at any size, and read instantly by someone who has never seen the word
                    &ldquo;Airbnb.&rdquo; One line was not a limitation; it was the strategy.
                  </p>
                </div>
                <div className="grid gap-3">
                  {highlights.map(([h, desc]) => (
                    <div key={h} className="rounded-2xl border border-gray-200 bg-gray-50 p-5">
                      <p className="font-semibold text-gray-900">{h}</p>
                      <p className="mt-1 text-sm text-gray-600">{desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* Symbol construction */}
            <section className="mb-16 md:mb-24">
              <div className="grid items-center gap-8 lg:grid-cols-[.9fr_1.1fr] lg:gap-14">
                <div>
                  <p className="mb-2 text-xs font-semibold uppercase tracking-[.2em]" style={{ color: rauschDeep }}>06 · Symbol construction</p>
                  <h2 className="mb-4 text-2xl font-bold tracking-tight md:text-3xl">One stroke, four readings</h2>
                  <p className="max-w-3xl text-base leading-8 text-gray-600">
                    The Bélo is geometric rather than illustrative, so it can be redrawn, animated or extended without
                    an illustrator — and it is deliberately ambiguous. Rather than force the viewer to choose a single
                    interpretation, the mark lets four ideas coexist: a person with raised arms, a location pin, an
                    inverted heart, and the letter A. That ambiguity is the point. Belonging is not a product feature;
                    it is a feeling, and a feeling is better suggested than illustrated.
                  </p>
                  <dl className="mt-6 grid gap-3 sm:grid-cols-2">
                    {readings.map(([name, note]) => (
                      <div key={name} className="rounded-2xl border border-gray-200 bg-gray-50 p-5">
                        <dt className="flex items-center gap-2 font-semibold text-gray-900">
                          <span aria-hidden="true" className="inline-block h-2.5 w-2.5 rounded-full" style={{ backgroundColor: rausch }} />
                          {name}
                        </dt>
                        <dd className="mt-1 text-sm text-gray-600">{note}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
                <figure className="overflow-hidden rounded-3xl border border-gray-200 bg-white p-3 shadow-sm">
                  <img
                    src={construction}
                    alt="Airbnb Bélo construction diagram showing the single-line symbol annotated as a person with raised arms, a location pin, an inverted heart and the letter A over proportion guides"
                    width={2400}
                    height={1800}
                    className="h-auto w-full rounded-2xl"
                    loading="lazy"
                  />
                  <figcaption className="px-2 pb-1 pt-3 text-xs leading-5 text-gray-500">
                    Original construction diagram drawn from the symbol geometry described by DesignStudio in 2014.
                  </figcaption>
                </figure>
              </div>
            </section>

            {/* Brand Background + External Sources */}
            <section className="border-t border-gray-100 pt-12">
              <div className="grid gap-8 lg:grid-cols-[1.1fr_.9fr]">
                <div>
                  <p className="mb-2 text-xs font-semibold uppercase tracking-[.2em]" style={{ color: rauschDeep }}>Brand background</p>
                  <h2 className="mb-4 text-2xl font-bold tracking-tight md:text-3xl">From an air mattress on Rausch Street</h2>
                  <p className="text-base leading-8 text-gray-600">
                    Airbnb's origin story is a case study in improvisation. In October 2007, Brian Chesky and Joe
                    Gebbia — former roommates and Rhode Island School of Design graduates — were struggling to make
                    rent in San Francisco. A design conference had booked every hotel room in the city, so the pair
                    inflated an air mattress in their living room on Rausch Street and hosted three guests. In February
                    2008 Nathan Blecharczyk joined as CTO and the third co-founder, and &ldquo;AirBed &amp;
                    Breakfast&rdquo; became a company. It nearly did not survive its first year: growth was flat and the
                    founders were tens of thousands of dollars in debt, so they hand-assembled novelty cereal boxes and
                    won a place in Y Combinator's winter 2009 batch. In March 2009 the company shortened its name to
                    Airbnb and widened its inventory to apartments and whole homes. In June 2013 it opened its Brannan
                    Street headquarters a few blocks from that first listing; a year later it introduced the Bélo. The
                    through-line from Rausch Street to the Bélo is consistency of idea — a brand built on arriving
                    somewhere new and being received well, which is why the mark has aged so well.
                  </p>
                  <div className="mt-6 flex flex-wrap gap-3">
                    <a href="https://news.airbnb.com/about-us/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold text-white hover:opacity-90" style={{ backgroundColor: rausch }}>
                      Airbnb official history <ExternalLink className="h-4 w-4" />
                    </a>
                    <a href="https://www.design.studio/work/air-bnb" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-xl border border-gray-300 bg-white px-4 py-2.5 text-sm font-semibold text-gray-700 hover:border-gray-400">
                      DesignStudio on belonging <ExternalLink className="h-4 w-4" />
                    </a>
                  </div>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  {[
                    ["Founded", "2007 · San Francisco"],
                    ["Co-founders", "Chesky · Gebbia · Blecharczyk"],
                    ["The Bélo", "16 July 2014"],
                    ["Agency", "DesignStudio"],
                    ["Palette", "Rausch #FF5A5F · White"],
                    ["Typeface", "Airbnb Cereal · Dalton Maag, 2018"],
                  ].map(([label, value]) => (
                    <div key={label} className="rounded-2xl border border-gray-200 bg-gray-50 p-5">
                      <dt className="text-xs font-semibold uppercase tracking-wider text-gray-500">{label}</dt>
                      <dd className="mt-2 font-semibold">{value}</dd>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* Authoritative sources */}
            <section aria-labelledby="sources" className="mt-14 border-t border-gray-100 pt-12">
              <h2 id="sources" className="text-xl font-bold">Authoritative sources</h2>
              <ul className="mt-6 grid gap-3 md:grid-cols-2">
                {sources.map(([name, href]) => (
                  <li key={href}>
                    <a href={href} target="_blank" rel="noopener noreferrer" className="flex items-start gap-2 text-sm text-gray-600 hover:text-gray-900">
                      <ExternalLink className="mt-0.5 h-4 w-4 shrink-0 text-gray-400" aria-hidden="true" />
                      <span>{name}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </article>

        {/* CTA */}
        <section style={{ backgroundColor: "#2A0F13" }}>
          <div className="mx-auto max-w-4xl px-4 py-16 text-center sm:px-6 md:py-20 lg:px-8">
            <p className="text-xs font-semibold uppercase tracking-[.2em]" style={{ color: rausch }}>Design a mark that means something</p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-white md:text-4xl">
              One line. Four meanings. Zero decoration.
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-rose-50/80">
              The Airbnb logo proves a tech brand can be warm without being vague. Explore tech logo inspiration and
              see how modern, minimalist marks turn a single well-proportioned stroke into a story.
            </p>
            <Link
              href="/inspiration/tech"
              className="mt-8 inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold text-white hover:opacity-90"
              style={{ backgroundColor: rausch }}
            >
              Explore tech logos <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </section>

        {/* Related Links */}
        <section aria-labelledby="related" className="border-b border-gray-100 bg-white">
          <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
            <h2 id="related" className="text-xl font-bold">Related logo design inspiration</h2>
            <div className="mt-6 grid gap-4 md:grid-cols-3">
              {related.map(([name, href, note]) => (
                <Link key={href} href={href} className="group rounded-2xl border border-gray-200 p-5 hover:shadow-md">
                  <p className="font-semibold group-hover:opacity-70" style={{ color: rauschDeep }}>
                    {name}
                    <ArrowRight className="ml-2 inline h-4 w-4" />
                  </p>
                  <p className="mt-2 text-sm text-gray-500">{note}</p>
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

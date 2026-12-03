import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  ExternalLink,
  History,
  Layers,
  Maximize2,
  MonitorSmartphone,
  Palette,
  Sparkles,
  Type,
} from "lucide-react";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";

const INDUSTRY = "Tech / Mobility";
const STYLES = ["Modern", "Minimalist"];
const COLORS = ["Black", "White"];
const PAGE_URL = "https://logoreview.org/inspiration/tech/uber-logo-design";

const IMG = {
  hero: "/images/inspiration/tech/uber/uber-logo-hero.png",
  evolution: "/images/inspiration/tech/uber/uber-logo-evolution.png",
  application: "/images/inspiration/tech/uber/uber-logo-application.png",
};

const ALT = {
  hero: "Uber app interface on a smartphone showing the white Uber wordmark set in Uber Move type on a black background",
  evolution:
    "Five-stage Uber logo evolution from the 2010 red UberCab monogram to the 2012 silver U, the 2016 bit-and-atom circle, and the 2018 Uber Move wordmark",
  application:
    "Uber wordmark applied to a car window sticker, a dashboard-mounted phone showing the app, and a driver jacket with an embroidered mark",
};

const SWATCHES = [
  { color: "#000000", name: "Uber Black", note: "Authority, permanence, a neutral premium" },
  { color: "#FFFFFF", name: "White", note: "Space, contrast, maximum legibility" },
  { color: "#276EF1", name: "Safety Blue", note: "Support, assurance, delight — used sparingly" },
];

const BRAND_FACTS = [
  { label: "Founded", value: "2009 prototype · first ride 31 May 2010" },
  { label: "Founders", value: "Garrett Camp, Travis Kalanick" },
  { label: "Headquarters", value: "San Francisco, California, USA" },
  { label: "2018 Rebrand", value: "Wolff Olins + MCKL, September 2018" },
  { label: "Typeface", value: "Uber Move (Jeremy Mickel / MCKL)" },
  { label: "Palette", value: "Black · White · Safety Blue #276EF1" },
];

const HIGHLIGHTS = [
  {
    icon: Type,
    title: "The name as the mark",
    text: "A symbol has to carry a proposition, and propositions age. A name carries only itself — and it ages at the speed of the company.",
  },
  {
    icon: MonitorSmartphone,
    title: "Readable at every size",
    text: "One typographic mark reproduces identically from a 16-pixel favicon to an airport banner, with no internal detail left to lose.",
  },
  {
    icon: Layers,
    title: "Two colours, every medium",
    text: "Pure black or pure white survives screen, vinyl, print and metal — and reads the same in Manhattan as in São Paulo.",
  },
  {
    icon: Sparkles,
    title: "The U as a composition system",
    text: "Campaign photography is wrapped inside a white U shape, so the mark structures the work without ever being redrawn.",
  },
];

const TIMELINE = [
  [
    "2009–2010",
    "The UberCab monogram",
    "A red \u201cUC\u201d monogram above the word \u201cUberCab\u201d. A functional first mark for a side project born in Paris and built in San Francisco — no agency, no brand system.",
  ],
  [
    "2011",
    "Dropping the C",
    "Regulators objected to a name that implied superiority over licensed cabs. UberCab became Uber, and the monogram lost its second letter.",
  ],
  [
    "2012–2016",
    "The luxury U",
    "A silver \u201cU\u201d with terminals curled gently inward, set in a black square with a fine silver outline, beside a wordmark whose strokes reached toward each other like a route.",
  ],
  [
    "February 2016",
    "The simple circle",
    "The bit-and-atom symbol: a small square held inside a circle, floating on locally inspired patterns with sixty-five country palettes. Users could not find the app icon, and critics compared the mark to other circles.",
  ],
  [
    "September 2018",
    "The wordmark",
    "Developed with Wolff Olins and MCKL over nine months. The symbol was deleted, not refined: \u201cUber\u201d set in Uber Move, white on black. It read as the visual half of a trust rebuild under CEO Dara Khosrowshahi.",
  ],
];

const RELATED_LINKS = [
  { name: "Tech logo design", href: "/inspiration/tech", note: "Browse case studies from software, mobility and technology brands." },
  { name: "Notion logo design analysis", href: "/inspiration/tech/notion-logo-design", note: "Contrast Uber's engineered wordmark with Notion's hand-drawn monogram." },
  { name: "Zoom logo design analysis", href: "/inspiration/tech/zoom-logo-design", note: "Two communications-first brands built on clean, legible type." },
  { name: "Slack logo design analysis", href: "/inspiration/tech/slack-logo-design", note: "Slack kept a symbol while Uber removed one — and both worked." },
  { name: "Spotify logo analysis", href: "/inspiration/tech/spotify-logo-analysis", note: "A single icon carrying a brand that Uber chose to express in type." },
  { name: "Modern logo design", href: "/inspiration/style/modern", note: "How contemporary brands use restraint and contrast to signal confidence." },
  { name: "Minimalist logo design", href: "/inspiration/style/minimalist", note: "Reducing a mark to its essentials increases recognition." },
  { name: "Black logo design", href: "/inspiration/color/black", note: "How monochrome palettes build authority and cross-cultural consistency." },
  { name: "White logo design", href: "/inspiration/color/white", note: "How negative space and high contrast shape premium perception." },
  { name: "Visa logo design analysis", href: "/inspiration/finance/visa-logo-design", note: "Another global mark that traded a busy emblem for a confident wordmark." },
];

const SOURCES = [
  ["TechCrunch — Uber is getting a new look (12 Sep 2018)", "https://techcrunch.com/2018/09/12/uber-is-getting-a-new-look"],
  ["Dezeen — Uber “brings back the U” in major rebrand", "https://www.dezeen.com/2018/09/14/uber-rebrand-wolff-olins-black-white-wordmark-logo-typography"],
  ["Design Week — Uber rebrand looks to reflect how the taxi app is changing", "https://www.designweek.co.uk/issues/17-23-september-2018/uber-rebrand-looks-to-reflect-how-the-taxi-app-is-changing"],
  ["MCKL Type — Uber: logo and custom typeface", "https://www.mckltype.com/custom/uber"],
  ["Graphic Design USA — Uber reimagines how the world moves", "https://gdusa.com/uber-reimagines-how-the-world-moves"],
  ["WIRED — The inside story of Uber's radical rebranding (2016)", "https://www.wired.com/2016/02/the-inside-story-behind-ubers-colorful-redesign"],
  ["The Verge — Uber just completely changed its logo and branding (2016)", "https://www.theverge.com/2016/2/2/10898456/uber-just-completely-changed-its-logo-and-branding"],
  ["Uber Newsroom — Uber's founding, by Travis Kalanick", "https://www.uber.com/us/en/newsroom/ubers-founding"],
  ["Uber brand system quick guide (PDF, October 2018)", "https://cdn.shopify.com/s/files/1/0565/3423/7349/files/Uber_2018.pdf"],
];

export const metadata: Metadata = {
  title: {
    absolute: "Uber Logo Design Analysis: From the U to the Simple Wordmark | Logo Review",
  },
  description:
    "Uber logo design analysis: how the black-and-white Uber Move wordmark replaced the 2016 bit-and-atom circle, what Safety Blue signals, and the transit typeface behind \u201cbring back the U\u201d.",
  keywords: [
    "uber logo",
    "uber logo design",
    "uber logo history",
    "uber wordmark",
    "uber move typeface",
    "uber rebrand 2018",
    "uber logo evolution",
    "safety blue",
    "wolff olins uber",
    "black logo design",
    "minimalist logo",
    "wordmark logo",
    "tech logo design",
    "mobility brand identity",
  ],
  alternates: { canonical: PAGE_URL },
  openGraph: {
    type: "article",
    locale: "en_US",
    url: PAGE_URL,
    siteName: "Logo Review",
    title: "Uber Logo Design Analysis: From the U to the Simple Wordmark",
    description:
      "How two words of custom type and two colours replaced an abstract symbol — and why the strongest asset Uber owned was its own name.",
    images: [{ url: IMG.hero, width: 1536, height: 1024, alt: ALT.hero }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Uber Logo Design Analysis: From the U to the Simple Wordmark",
    description: "The 2018 Uber wordmark, Safety Blue, and the transit typeface behind \u201cbring back the U\u201d.",
    images: [IMG.hero],
  },
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Uber Logo Design Analysis: From the U to the Simple Wordmark",
  description:
    "Uber logo design: how the black-and-white Uber Move wordmark replaced the 2016 bit-and-atom circle, what Safety Blue signals, and the transit typeface behind \u201cbring back the U\u201d.",
  image: [
    `https://logoreview.org${IMG.hero}`,
    `https://logoreview.org${IMG.evolution}`,
    `https://logoreview.org${IMG.application}`,
  ],
  author: { "@type": "Organization", name: "Logo Review", url: "https://logoreview.org" },
  publisher: { "@type": "Organization", name: "Logo Review", url: "https://logoreview.org" },
  about: "Uber logo design",
  keywords:
    "uber logo, uber logo design, uber wordmark, uber move typeface, uber rebrand 2018, safety blue, wordmark logo",
  mainEntityOfPage: PAGE_URL,
};

const UBER_BLUE = "#276EF1";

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
      <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em]" style={{ color: UBER_BLUE }}>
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
        className="h-auto w-full rounded-2xl border border-gray-200 bg-white shadow-[0_20px_60px_-30px_rgba(0,0,0,0.5)]"
      />
      <figcaption className="mt-3 text-xs leading-5 text-gray-500">{caption}</figcaption>
    </figure>
  );
}

function Wordmark({ className = "" }: { className?: string }) {
  return (
    <span className={className} style={{ letterSpacing: "-0.04em" }}>
      Uber
    </span>
  );
}

export default function UberLogoDesignPage() {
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
              <Link href="/inspiration/tech" className="text-gray-500 transition-colors hover:text-gray-900">Tech</Link>
              <span aria-hidden="true" className="text-gray-300">/</span>
              <span aria-current="page" className="font-medium text-gray-900">Uber</span>
            </nav>
          </div>
        </div>

        {/* Hero */}
        <section className="relative overflow-hidden bg-gradient-to-br from-[#000000] via-[#0c0c0e] to-[#1d1d22]">
          <div aria-hidden="true" className="absolute -right-32 -top-32 h-[28rem] w-[28rem] rounded-full bg-[#276EF1]/20 blur-3xl" />
          <div aria-hidden="true" className="absolute -bottom-40 -left-24 h-[26rem] w-[26rem] rounded-full bg-white/10 blur-3xl" />
          <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 md:py-20 lg:px-8 lg:py-24">
            <div className="grid items-center gap-10 lg:grid-cols-[0.86fr_1.14fr] lg:gap-14">
              <div className="text-center lg:text-left">
                <p className="mb-4 text-xs font-semibold uppercase tracking-[0.22em] text-gray-400">
                  Brand identity breakdown
                </p>
                <h1 className="text-balance text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
                  Uber Logo Design Analysis
                </h1>
                <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-gray-300 lg:mx-0">
                  How two words of custom type and two colours replaced an abstract symbol — and why the strongest asset
                  Uber owned was its own name.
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
                <p className="mt-6 text-sm leading-6 text-gray-400">
                  <span className="font-semibold text-white">In short:</span> the 2018 wordmark deleted the 2016
                  bit-and-atom circle and returned to the name — white on black, at the highest possible contrast.
                </p>
              </div>
              <EditorialImage
                src={IMG.hero}
                alt={ALT.hero}
                width={1536}
                height={1024}
                priority
                caption="Original editorial illustration for Logo Review; stylised approximation, not official Uber artwork."
              />
            </div>
          </div>
        </section>

        {/* Brand summary */}
        <section aria-label="Uber brand summary" className="border-b border-gray-100 bg-white">
          <div className="mx-auto max-w-7xl px-4 py-9 sm:px-6 lg:px-8">
            <dl className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div className="rounded-2xl border border-gray-200 bg-gray-50/70 p-5">
                <dt className="text-xs font-semibold uppercase tracking-wider text-gray-500">Industry</dt>
                <dd className="mt-2 text-lg font-semibold text-gray-950">{INDUSTRY}</dd>
                <p className="mt-1 text-sm text-gray-500">Rides, delivery, freight and public transit</p>
              </div>
              <div className="rounded-2xl border border-gray-200 bg-gray-50/70 p-5">
                <dt className="text-xs font-semibold uppercase tracking-wider text-gray-500">Style</dt>
                <dd className="mt-2 flex flex-wrap gap-2">
                  {STYLES.map((style) => (
                    <span key={style} className="rounded-full bg-black/5 px-3 py-1 text-sm font-medium text-gray-900">
                      {style}
                    </span>
                  ))}
                </dd>
                <p className="mt-2 text-sm text-gray-500">Restraint and contrast instead of ornament</p>
              </div>
              <div className="rounded-2xl border border-gray-200 bg-gray-50/70 p-5">
                <dt className="text-xs font-semibold uppercase tracking-wider text-gray-500">Color</dt>
                <dd className="mt-2 flex items-center gap-2">
                  <span className="h-5 w-5 rounded-full bg-black ring-2 ring-white" aria-hidden="true" />
                  <span className="h-5 w-5 rounded-full border border-gray-200 bg-white ring-2 ring-white" aria-hidden="true" />
                  <span className="ml-1 text-sm font-medium text-gray-900">Black · White</span>
                </dd>
                <p className="mt-2 text-sm text-gray-500">Rationed Safety Blue (#276EF1) for trust moments only</p>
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
                  <SectionHeading kicker="01 · Design Philosophy" title="The letter, the circle, and the word" id="design-philosophy">
                    <p>
                      Uber has redesigned its identity more often in its first fifteen years than most global brands
                      manage in fifty. Three ideas run through three visual languages: an early red-and-black &ldquo;U&rdquo;
                      monogram that signalled a private black-car service; a 2016 symbol — a small square &ldquo;bit&rdquo;
                      held inside a simple circle — that tried to turn a company into an abstract system; and, in 2018, a
                      plain black-and-white wordmark that treated the company&apos;s own name as its strongest asset.
                    </p>
                    <p className="mt-4">
                      That last decision runs against the instinct of every ambitious brand. When a company expands into
                      food delivery, freight and public transit, the conventional move is to build an abstract symbol
                      flexible enough to cover everything. Uber did the opposite, deleting the symbol and betting that
                      &ldquo;seeing Uber and knowing Uber&rdquo; beats any clever icon.
                    </p>
                    <p className="mt-4">
                      The arc from the U to the simple circle and back to the word is not indecision. It is a company
                      learning what it is.
                    </p>
                  </SectionHeading>
                </div>
                <div className="rounded-3xl border border-gray-200 bg-gradient-to-br from-gray-50 via-white to-gray-100 p-8 md:p-12">
                  <p className="text-center text-xs font-semibold uppercase tracking-[0.2em] text-gray-500">
                    The whole identity
                  </p>
                  <p
                    className="mt-6 text-center text-6xl font-bold text-gray-950 sm:text-7xl"
                    style={{ letterSpacing: "-0.045em" }}
                  >
                    Uber
                  </p>
                  <div className="mx-auto mt-6 h-px w-24 bg-gray-300" />
                  <p className="mt-6 text-center text-sm leading-6 text-gray-600">
                    Two words of custom type, two colours, no symbol — and a name set title case, because all-caps reads
                    as a shout.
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
                </div>
                <div className="order-1 lg:order-2">
                  <SectionHeading kicker="02 · Color Psychology" title="The confidence of black, the meaning of Safety Blue" id="color-psychology">
                    <p>
                      The 2018 identity is built on a deliberate absence: no gradient, no pattern, and — for the first
                      time since the app existed — no symbol above the name. What remains is contrast, white letterforms
                      on black or black on white, at the highest possible ratio. The brief was summarised in three
                      phrases: &ldquo;let in the light, embrace the black; invest in a wordmark, not a symbol; bring back
                      the U.&rdquo;
                    </p>
                    <p className="mt-4">
                      Black is the most confident colour a brand can choose, and the most difficult to use well. It
                      carries authority, permanence and a neutral premium that reads the same in a Manhattan crosswalk as
                      in a São Paulo favela. It is also the safest choice for a company operating in more than 70
                      countries: black and white survive every print process and cultural context.
                    </p>
                    <p className="mt-4">
                      Where colour appears, it is rationed. Uber&apos;s brand guide calls Safety Blue (#276EF1) a shade
                      &ldquo;unique to Uber&rdquo;, used sparingly for &ldquo;moments of support, assurance, and
                      delight&rdquo; — contacting a driver, sharing a trip, reaching an emergency control: the moments when
                      a stranger is trusting a stranger. The palette is signal architecture: black for the brand, blue for
                      the promise that you are not alone in the car.
                    </p>
                  </SectionHeading>
                </div>
              </div>
            </section>

            {/* 03 Typography */}
            <section aria-labelledby="typography" className="mb-16 md:mb-24">
              <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
                <div>
                  <SectionHeading kicker="03 · Typography" title="Uber Move and the language of transit" id="typography">
                    <p>
                      The wordmark is set in Uber Move, a bespoke typeface drawn by Jeremy Mickel of the Los Angeles
                      studio MCKL with branding consultancy Wolff Olins and Uber&apos;s internal brand team. It was not
                      drawn to look fashionable; it was drawn to look like a place where people already know how to read
                      quickly — airport signage, the New York subway, the London Underground.
                    </p>
                    <p className="mt-4">
                      That lineage shows in the letterforms: capitals that are geometric and slightly condensed, with
                      subtly rounded corners that soften a mark which could otherwise read as severe. The family ships in
                      four weights and two optical sizes — Display, tracked tightly for headlines and the wordmark, and
                      Text, spaced more generously for body copy.
                    </p>
                    <p className="mt-4">
                      Its most distinctive detail is a lowercase &ldquo;a&rdquo; that looks as if it wandered in from a
                      grotesque — a small human irregularity that keeps the system from feeling machine-made. The wordmark
                      is set title case, not the all-caps &ldquo;UBER&rdquo; of the previous era: all-caps reads as a
                      shout, title case reads as a name, and Uber had long been criticised for a brand that felt, in
                      TechCrunch&apos;s words, &ldquo;a bit hostile.&rdquo;
                    </p>
                  </SectionHeading>
                </div>
                <div className="rounded-3xl border border-gray-200 bg-gray-50/70 p-8 md:p-10">
                  <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-black" aria-hidden="true">
                    <Type className="h-6 w-6 text-white" />
                  </div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">Wordmark</p>
                  <p className="mt-2 text-4xl font-bold text-gray-950 sm:text-5xl" style={{ letterSpacing: "-0.045em" }}>
                    Uber
                  </p>
                  <div className="my-7 h-px bg-gray-200" />
                  <dl className="space-y-3 text-sm">
                    {[
                      ["Typeface", "Uber Move (MCKL / Wolff Olins)"],
                      ["Reference points", "Futura · Neuzeit Grotesk · transit signage"],
                      ["Optical sizes", "Display (tight) · Text (generous)"],
                      ["Case", "Title case — a name, not a shout"],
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
              <SectionHeading kicker="04 · Historical Evolution" title="Five marks in fifteen years" id="evolution">
                <p className="max-w-4xl">
                  Uber&apos;s visual history is unusually restless — roughly one identity per era, each mapping onto a
                  decisive moment in the company&apos;s self-image. Seen together, the logo changes stop looking like
                  vanity and start looking like a public ledger of the company&apos;s confidence.
                </p>
              </SectionHeading>
              <EditorialImage
                src={IMG.evolution}
                alt={ALT.evolution}
                width={1536}
                height={1024}
                caption="Original editorial timeline. Stages are stylised approximations of publicly documented eras, not official Uber artwork."
                className="mt-8"
              />
              <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
                {TIMELINE.map(([period, name, text]) => (
                  <li key={period} className="rounded-2xl border border-gray-200 p-5">
                    <p className="text-xs font-semibold uppercase tracking-wider" style={{ color: UBER_BLUE }}>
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
                  <SectionHeading kicker="05 · Design Highlights" title="Why the name beat the symbol" id="design-highlights">
                    <p>
                      The most consequential thing about the 2018 Uber logo is what it refuses to do: explain what Uber
                      is. That is why &ldquo;bring back the U&rdquo; was more than nostalgia. It was a decision to stop
                      spending brand equity teaching people to decode a shape, and start spending it on the word that
                      appears in every headline, app store listing and car windshield.
                    </p>
                    <ul className="mt-6 space-y-3">
                      {[
                        "A single typographic mark reproduces identically at any size, from favicon to airport banner",
                        "Pure black or pure white survives every medium, from screen to vinyl to metal",
                        "The &ldquo;U&rdquo; became a composition system: campaign photography wraps inside the letter's silhouette",
                        "Safety is treated as a design principle — high contrast and reserved blue read at a glance in a strange city at night",
                      ].map((item) => (
                        <li key={item} className="flex items-start gap-3 text-sm leading-6 text-gray-700">
                          <span
                            className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full"
                            style={{ backgroundColor: "rgba(39,110,241,0.12)" }}
                            aria-hidden="true"
                          >
                            <Check className="h-3.5 w-3.5" style={{ color: UBER_BLUE }} />
                          </span>
                          <span dangerouslySetInnerHTML={{ __html: item }} />
                        </li>
                      ))}
                    </ul>
                  </SectionHeading>
                </div>
                <div className="rounded-3xl border border-gray-200 bg-black p-8 text-white md:p-10">
                  <History className="mb-6 h-9 w-9 text-gray-400" aria-hidden="true" />
                  <p className="text-xs font-semibold uppercase tracking-wider text-gray-400">Design takeaway</p>
                  <p className="mt-3 text-2xl font-bold">
                    The strongest asset most companies own is their own name.
                  </p>
                  <p className="mt-4 text-sm leading-6 text-gray-300">
                    The highest-value design work is often the discipline to get out of its way — to stop teaching people
                    to decode a symbol and start spending recognition on the word they already know.
                  </p>
                </div>
              </div>
            </section>

            {/* 06 Brand application */}
            <section aria-labelledby="brand-application" className="mb-16 md:mb-24">
              <div className="grid items-center gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:gap-14">
                <div>
                  <SectionHeading kicker="06 · Brand Application" title="One identity, every touchpoint" id="brand-application">
                    <p>
                      A single typographic mark reproduces identically at any size — a 16-pixel favicon, an airport
                      banner, an embroidered shirt — without the internal detail that made the bit-and-atom icon
                      unreadable when small. Because it works in pure black or pure white, it survives every medium from
                      screen to vinyl to metal.
                    </p>
                    <p className="mt-4">
                      The &ldquo;U&rdquo; became a composition system: Uber&apos;s advertising wraps photography inside a
                      white U shape, or sets images against the letter&apos;s silhouette, so the mark structures campaigns
                      without ever being redrawn. Treating safety as a design principle rather than a message, the
                      high-contrast palette, transit-heritage type and reserved Safety Blue say one thing: this is a
                      system you can read at a glance in a strange city at night.
                    </p>
                  </SectionHeading>
                </div>
                <EditorialImage
                  src={IMG.application}
                  alt={ALT.application}
                  width={1536}
                  height={1024}
                  caption="Original editorial scene showing how the Uber identity scales across car, screen and cloth."
                />
              </div>
            </section>

            {/* Brand background + facts */}
            <section aria-labelledby="brand-background" className="border-t border-gray-100 pt-12">
              <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
                <div>
                  <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em]" style={{ color: UBER_BLUE }}>
                    Brand background
                  </p>
                  <h2 id="brand-background" className="mb-4 text-2xl font-bold tracking-tight text-gray-950 md:text-3xl">
                    Two founders, one frustration
                  </h2>
                  <p className="text-base leading-8 text-gray-600">
                    Uber&apos;s origin story is unusually literal: it started with two people who could not get a cab.
                    Garrett Camp and Travis Kalanick met at the LeWeb conference in Paris in the winter of 2008, and
                    Camp&apos;s idea — originally a shared limo service with a driver and a parking spot split between
                    friends — hardened into a product over the following year. Camp began building in March 2009;
                    Kalanick joined that summer as &ldquo;chief incubator&rdquo;, and engineers Oscar Salazar and Conrad
                    Whelan built the first prototype.
                  </p>
                  <p className="mt-4 text-base leading-8 text-gray-600">
                    The company launched as UberCab in San Francisco, with its first real ride on 31 May 2010. UberCab
                    became Uber in 2011, the service expanded from black cars to UberX, UberPool and Uber Eats, and for a
                    time Uber was the most valuable private company in the world. Scandal and lawsuits forced Kalanick to
                    resign in June 2017; Dara Khosrowshahi took over that August with a mandate to clean up the
                    company&apos;s culture and reputation. The 2018 rebrand was one of the first visible signs of that
                    reset.
                  </p>
                  <div className="mt-6 flex flex-wrap gap-3">
                    <a
                      href="https://www.uber.com/us/en/newsroom/ubers-founding"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl bg-black px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-gray-800"
                    >
                      Uber founding notes <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    </a>
                    <a
                      href="https://www.mckltype.com/custom/uber"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl border border-gray-300 bg-white px-4 py-2.5 text-sm font-semibold text-gray-700 transition-colors hover:border-black hover:text-black"
                    >
                      MCKL — the Uber Move typeface <ExternalLink className="h-4 w-4" aria-hidden="true" />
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
              <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em]" style={{ color: UBER_BLUE }}>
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
                      className="group flex items-start gap-3 rounded-2xl border border-gray-200 p-4 transition-colors hover:border-black/30 hover:bg-gray-50"
                    >
                      <ExternalLink className="mt-0.5 h-4 w-4 shrink-0 text-gray-400 group-hover:text-gray-700" aria-hidden="true" />
                      <span className="text-sm leading-6 text-gray-700 group-hover:text-gray-950">{label}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </article>

        {/* CTA */}
        <section aria-labelledby="cta" className="bg-black">
          <div className="relative mx-auto max-w-4xl overflow-hidden px-4 py-16 text-center sm:px-6 md:py-20 lg:px-8">
            <div aria-hidden="true" className="absolute -left-20 -top-24 h-64 w-64 rounded-full bg-[#276EF1]/25 blur-3xl" />
            <div aria-hidden="true" className="absolute -bottom-24 -right-16 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
            <div className="relative">
              <Maximize2 className="mx-auto mb-5 h-10 w-10 text-gray-400" aria-hidden="true" />
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gray-400">
                Design a mark that says your name
              </p>
              <h2 id="cta" className="mt-3 text-balance text-3xl font-bold tracking-tight text-white md:text-4xl">
                Say your name before you say anything else.
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-gray-300">
                Uber&apos;s best logo is the one with the least in it. Explore how modern, minimalist wordmarks earn
                recognition through repetition rather than ornament — and build an identity that stays readable at every
                size, in every market.
              </p>
              <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <Link
                  href="/tools/logo-analysis"
                  className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 font-semibold text-black shadow-lg transition-transform hover:-translate-y-0.5"
                >
                  Analyze your logo <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/inspiration/tech"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/30 px-6 py-3 font-semibold text-white transition-colors hover:bg-white/10"
                >
                  Explore tech logos
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Related */}
        <section aria-labelledby="related" className="border-t border-gray-100 bg-gray-50">
          <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 md:py-20 lg:px-8">
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em]" style={{ color: UBER_BLUE }}>
              Keep exploring
            </p>
            <div className="mb-8 flex items-end justify-between gap-6">
              <h2 id="related" className="text-2xl font-bold tracking-tight text-gray-950 md:text-3xl">
                Related logo design inspiration
              </h2>
              <Link href="/inspiration/tech" className="hidden items-center gap-1 text-sm font-semibold text-gray-900 hover:text-black sm:inline-flex">
                View all tech logos <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {RELATED_LINKS.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="group rounded-2xl border border-gray-200 bg-white p-5 transition-all hover:-translate-y-0.5 hover:border-black/25 hover:shadow-lg"
                >
                  <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-gray-100" aria-hidden="true">
                    <Palette className="h-5 w-5 text-gray-900" />
                  </div>
                  <h3 className="font-semibold text-gray-950 transition-colors group-hover:text-black">{item.name}</h3>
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

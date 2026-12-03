import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ExternalLink, History, Palette, Type, Layers } from "lucide-react";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";

const pageUrl = "https://logoreview.org/inspiration/retail/ebay-logo-design";
const hero = "/images/inspiration/retail/ebay/ebay-logo-hero.png";
const evolution = "/images/inspiration/retail/ebay/ebay-logo-evolution.png";
const application = "/images/inspiration/retail/ebay/ebay-logo-application-01.png";
const title = "eBay Logo Design Analysis: Four Colors, One Marketplace";
const description = "eBay logo design analysis: how the red-blue-yellow-green wordmark, overlapping letterforms, and 2012 Lippincott refresh built a playful, trustworthy online marketplace identity.";

const tags: [string, string][] = [
  ["Modern", "/inspiration/style/modern"],
  ["Playful", "/inspiration/style/playful"],
  ["Multi-color", "/inspiration/color/multi-color"],
  ["Red", "/inspiration/color/red"],
  ["Blue", "/inspiration/color/blue"],
  ["Yellow", "/inspiration/color/yellow"],
  ["Green", "/inspiration/color/green"],
];

const sections = [
  {
    icon: Layers,
    label: "01 · Design Philosophy",
    heading: "A wordmark that refuses to grow up",
    text: "Most technology companies spend their first decade trying to look serious. eBay spent its first decade looking like a sticker on a kid's lunchbox — four primary colors, letters piled on top of each other at different heights, a wordmark so cheerful it barely registered as corporate. That was not an accident. It was a deliberate bet that a marketplace built on strangers trusting strangers should feel friendly before it felt powerful. Two decades and one redesign later, the bet still pays off.",
    takeaway: "Let personality do the heavy lifting before authority does.",
  },
  {
    icon: Palette,
    label: "02 · Color Psychology",
    heading: "Four colors, four promises",
    text: "eBay's palette is the most distinctive thing about its brand. Red (#E53238) on the \"e\" signals energy and urgency — the countdown, the bidding war. Blue (#0064D2) on the \"b\" provides trust and stability, essential when strangers send payments to strangers. Yellow (#F5AF02) on the \"a\" injects optimism and the thrill of discovery. Green (#86B817) on the \"y\" carries growth, success, and renewal. Together they form a complete emotional arc: excitement leading to trust, then joy, then satisfaction — mirroring the actual experience of using eBay.",
    takeaway: "Let each color do one job, and let the combination tell a story.",
  },
  {
    icon: Type,
    label: "03 · Typography",
    heading: "From overlapping chaos to clean alignment",
    text: "The original wordmark, used from the founding era through 2012, was a sans-serif with letters overlapping at different heights and rendered with transparency so colors blended where they met. The 2012 refresh by Lippincott and eBay's in-house team brought every letter to a single baseline, removed the overlap, and thinned the strokes into a sleeker contemporary sans-serif. The letters now touch but do not collide — a distinction President Devin Wenig explained as representing \"our connected and diverse eBay community.\" The wordmark stayed lowercase, approachable, and icon-free.",
    takeaway: "Mature the geometry without killing the personality.",
  },
];

const history: [string, string][] = [
  ["1995", "Pierre Omidyar launched AuctionWeb over Labor Day weekend from his home in San Jose, California. The first sale was a broken laser pointer for $14.83."],
  ["1997", "Renamed eBay after Omidyar's consulting firm Echo Bay Technology Group. The iconic colorful four-letter wordmark debuted with overlapping, staggered-height letters."],
  ["1998", "eBay went public on September 24. The IPO was one of the most successful of the dot-com era, with shares nearly tripling on the first day."],
  ["2012", "Lippincott and eBay's in-house team introduced the first new logo since the founding era: aligned baseline, touching letters, same four colors preserved."],
  ["Today", "The 2012 wordmark remains in use. In an industry where logos change every 5–7 years, eBay's restraint is itself a design decision."],
];

const related: [string, string, string][] = [
  ["Retail Logo Design", "/inspiration/retail", "Identity systems for stores and commerce."],
  ["Amazon Logo Design", "/inspiration/retail/amazon-logo-design", "Compare eBay's four-color wordmark with Amazon's single-color smile."],
  ["Walmart Logo Design", "/inspiration/retail/walmart-logo-design", "Contrast eBay's playful multi-color palette with Walmart's disciplined two-color spark."],
  ["IKEA Logo Design", "/inspiration/retail/ikea-logo-design", "Compare eBay's digital-first wordmark with IKEA's heritage-driven elliptical emblem."],
  ["Modern Logo Design", "/inspiration/style/modern", "Clean geometry and restrained type for contemporary brands."],
  ["Playful Logo Design", "/inspiration/style/playful", "How color and letterform create approachability without sacrificing professionalism."],
  ["Multi-color Logo Design", "/inspiration/color/multi-color", "How brands across industries use multi-color palettes to signal diversity and energy."],
  ["Red Logo Design", "/inspiration/color/red", "How red captures attention, urgency, and excitement in brand identities."],
  ["Blue Logo Design", "/inspiration/color/blue", "How blue signals trust, stability, and dependability across global brands."],
  ["Yellow Logo Design", "/inspiration/color/yellow", "How yellow communicates optimism, discovery, and warmth in brand identities."],
  ["Green Logo Design", "/inspiration/color/green", "How green conveys growth, renewal, and success across global brands."],
];

const sources: [string, string][] = [
  ["eBay Inc. — Our History", "https://www.ebayinc.com/company/our-history"],
  ["Los Angeles Times — eBay reveals its first new logo since 1995", "https://www.latimes.com/business/la-xpm-2012-sep-14-la-fi-tn-ebay-logo-20120914-story.html"],
  ["Marketing Week — eBay to roll out first major redesign", "https://www.marketingweek.com/ebay-to-roll-out-first-major-redesign"],
  ["CNN Business — Tech logos, new and old", "https://www.cnn.com/2013/08/07/tech/gallery/tech-logos-new-and-old"],
  ["Brand Palettes — eBay Color Codes", "https://brandpalettes.com/ebay-color-codes"],
  ["eBay Inc. — A Note from eBay's Founder", "https://www.ebayinc.com/stories/news/a-note-from-ebays-founder"],
];

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: title,
  description,
  image: [
    `https://logoreview.org${hero}`,
    `https://logoreview.org${evolution}`,
    `https://logoreview.org${application}`,
  ],
  author: { "@type": "Organization", name: "Logo Review", url: "https://logoreview.org" },
  publisher: { "@type": "Organization", name: "Logo Review", url: "https://logoreview.org" },
  mainEntityOfPage: pageUrl,
  keywords: "eBay logo, eBay logo design, eBay logo history, eBay wordmark, eBay colors, red blue yellow green logo, colorful logo design, Lippincott eBay, playful logo, retail logo design",
};

export const metadata: Metadata = {
  title: { absolute: `${title} | Logo Review` },
  description,
  keywords: [
    "ebay logo",
    "ebay logo design",
    "ebay logo history",
    "ebay wordmark",
    "ebay colors",
    "red blue yellow green logo",
    "colorful logo design",
    "lippincott ebay",
    "playful logo",
    "retail logo design",
    "online marketplace logo",
  ],
  alternates: { canonical: pageUrl },
  openGraph: {
    type: "article",
    url: pageUrl,
    title: `${title} | Logo Review`,
    description,
    images: [{ url: hero, width: 1536, height: 1024, alt: "eBay website homepage displayed on a laptop screen showing the colorful red blue yellow green eBay wordmark logo" }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${title} | Logo Review`,
    description,
    images: [hero],
  },
};

const ebayRed = "#E53238";
const ebayBlue = "#0064D2";
const ebayYellow = "#F5AF02";
const ebayGreen = "#86B817";

export default function EbayLogoDesignPage() {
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
              <Link href="/inspiration/retail" className="text-gray-500 hover:text-gray-900">Retail</Link>
              <span className="text-gray-300">/</span>
              <span aria-current="page" className="font-medium">eBay</span>
            </nav>
          </div>
        </div>

        {/* Hero */}
        <section className="relative overflow-hidden bg-gradient-to-br from-[#1a1a2e] via-[#16213e] to-[#0f3460]">
          {/* Four colored blur orbs representing eBay's palette */}
          <div aria-hidden="true" className="absolute -left-20 -top-20 h-80 w-80 rounded-full blur-3xl opacity-25" style={{ backgroundColor: ebayRed }} />
          <div aria-hidden="true" className="absolute right-0 top-10 h-72 w-72 rounded-full blur-3xl opacity-20" style={{ backgroundColor: ebayBlue }} />
          <div aria-hidden="true" className="absolute bottom-0 left-1/3 h-64 w-64 rounded-full blur-3xl opacity-15" style={{ backgroundColor: ebayYellow }} />
          <div aria-hidden="true" className="absolute -bottom-10 right-1/4 h-56 w-56 rounded-full blur-3xl opacity-20" style={{ backgroundColor: ebayGreen }} />
          <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 sm:px-6 md:py-20 lg:grid-cols-[.9fr_1.1fr] lg:gap-14 lg:px-8 lg:py-24">
            <div className="text-center lg:text-left">
              <p className="mb-4 text-xs font-semibold uppercase tracking-[.22em] text-white/70">Retail / E-commerce</p>
              <h1 className="text-balance text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
                {title.split(":")[0]}:
                <span className="block sm:inline">
                  {" Four "}
                  <span style={{ color: ebayRed }}>C</span>
                  <span style={{ color: ebayBlue }}>o</span>
                  <span style={{ color: ebayYellow }}>l</span>
                  <span style={{ color: ebayGreen }}>o</span>
                  rs, One Marketplace
                </span>
              </h1>
              <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-blue-50 lg:mx-0">
                How four primary colors, a playful wordmark, and one disciplined refresh built the most chromatically complex logo in e-commerce.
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
                alt="eBay website homepage displayed on a laptop screen showing the colorful red blue yellow green eBay wordmark logo"
                width={1536}
                height={1024}
                className="h-auto w-full rounded-2xl border border-white/20 shadow-2xl"
                fetchPriority="high"
              />
              <figcaption className="mt-3 text-xs leading-5 text-blue-100">
                Original editorial photograph for design analysis, showing eBay's four-color wordmark in its everyday digital context.
              </figcaption>
            </figure>
          </div>
        </section>

        {/* Brand Summary */}
        <section aria-label="eBay brand summary" className="border-b border-gray-100">
          <div className="mx-auto max-w-7xl px-4 py-9 sm:px-6 lg:px-8">
            <dl className="grid gap-4 sm:grid-cols-4">
              {[
                ["Industry", "Retail / E-commerce", "Global online marketplace"],
                ["Style", "Modern · Playful", "Personality with discipline"],
                ["Colors", "Red · Blue · Yellow · Green", "Four primary colors"],
                ["Founded", "1995", "San Jose, California"],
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
                    <p className="mb-2 text-xs font-semibold uppercase tracking-[.2em]" style={{ color: ebayBlue }}>{label}</p>
                    <h2 className="mb-4 text-2xl font-bold tracking-tight md:text-3xl">{heading}</h2>
                    <p className="max-w-3xl text-base leading-8 text-gray-600">{text}</p>
                  </div>
                  <div className={idx % 2 === 1 ? "lg:order-1" : ""}>
                    <div className="rounded-3xl border p-8 text-white" style={{ borderColor: ebayYellow, backgroundColor: ebayBlue }}>
                      <Icon className="mb-6 h-9 w-9" style={{ color: ebayYellow }} aria-hidden="true" />
                      <p className="text-xs font-semibold uppercase tracking-wider" style={{ color: ebayYellow }}>Design takeaway</p>
                      <p className="mt-3 text-2xl font-bold">{takeaway}</p>
                    </div>
                  </div>
                </div>
              </section>
            ))}

            {/* Color palette display */}
            <section className="mb-16 md:mb-24">
              <p className="mb-2 text-xs font-semibold uppercase tracking-[.2em]" style={{ color: ebayBlue }}>Color palette</p>
              <h2 className="mb-6 text-2xl font-bold tracking-tight md:text-3xl">The four colors that make the brand</h2>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {[
                  { hex: "#E53238", name: "eBay Red", letter: "e", role: "Energy, urgency, excitement" },
                  { hex: "#0064D2", name: "eBay Blue", letter: "b", role: "Trust, stability, security" },
                  { hex: "#F5AF02", name: "eBay Yellow", letter: "a", role: "Optimism, discovery, joy" },
                  { hex: "#86B817", name: "eBay Green", letter: "y", role: "Growth, success, renewal" },
                ].map((c) => (
                  <div key={c.name} className="overflow-hidden rounded-2xl border border-gray-200">
                    <div className="flex h-28 items-center justify-center" style={{ backgroundColor: c.hex }}>
                      <span className="text-5xl font-bold text-white" style={{ textShadow: "0 2px 8px rgba(0,0,0,.2)" }}>{c.letter}</span>
                    </div>
                    <div className="p-4">
                      <p className="font-semibold">{c.name}</p>
                      <p className="text-sm font-mono text-gray-500">{c.hex}</p>
                      <p className="mt-1 text-sm text-gray-600">{c.role}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Historical Evolution */}
            <section className="mb-16 md:mb-24">
              <p className="mb-2 text-xs font-semibold uppercase tracking-[.2em]" style={{ color: ebayBlue }}>04 · Historical evolution</p>
              <h2 className="mb-4 text-2xl font-bold tracking-tight md:text-3xl">From AuctionWeb to the connected wordmark</h2>
              <p className="max-w-3xl text-base leading-8 text-gray-600">
                eBay's visual history is shorter than most competitors' — roughly thirty years and only one significant redesign — but each stage maps onto a decisive moment in the company's identity. From a monochrome side project to the most colorful wordmark in e-commerce, the evolution shows how a playful mark can mature without losing its spirit.
              </p>
              <figure className="mt-8 overflow-hidden rounded-3xl border border-gray-200 bg-[#fffdf4] p-3 shadow-sm">
                <img
                  src={evolution}
                  alt="eBay logo evolution showing the pre-2012 overlapping colorful wordmark beside the 2012 aligned touching-letter wordmark in red blue yellow and green"
                  width={1536}
                  height={1024}
                  className="h-auto w-full rounded-2xl"
                  loading="lazy"
                />
                <figcaption className="px-2 pb-1 pt-3 text-xs leading-5 text-gray-500">
                  Editorial photograph showing the pre-2012 overlapping wordmark beside the 2012 Lippincott-aligned version — same four colors, cleaner geometry.
                </figcaption>
              </figure>
              <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {history.map(([period, text]) => (
                  <li key={period} className="rounded-2xl border border-gray-200 p-5">
                    <p className="text-sm font-bold" style={{ color: ebayBlue }}>{period}</p>
                    <p className="mt-2 text-sm leading-6 text-gray-600">{text}</p>
                  </li>
                ))}
              </ol>
            </section>

            {/* Design Highlights */}
            <section className="mb-16 md:mb-24">
              <div className="grid items-center gap-8 lg:grid-cols-[1.1fr_.9fr] lg:gap-14">
                <div>
                  <p className="mb-2 text-xs font-semibold uppercase tracking-[.2em]" style={{ color: ebayBlue }}>05 · Design highlights</p>
                  <h2 className="mb-4 text-2xl font-bold tracking-tight md:text-3xl">Why four colors survived the cull</h2>
                  <p className="max-w-3xl text-base leading-8 text-gray-600">
                    The most revealing decision in eBay's logo history is the one Lippincott did not make. When the agency cleaned up the wordmark in 2012, it removed the overlap, the transparency, the staggered heights, and the heavier strokes — every element that made the original look untidy. It did not remove a single color. Four colors survived the cull because they are not decoration. They are the brand. Each letter functions as an independent unit; the red "e" alone carries enough signal for an app icon. That modularity gives eBay flexibility that single-color wordmarks lack.
                  </p>
                </div>
                <div className="grid gap-3">
                  {[
                    ["Most chromatically complex", "The only major e-commerce logo requiring four ink wells"],
                    ["Modular recognition", "Each colored letter works as a standalone identifier"],
                    ["Diversity encoded", "Four colors imply a bazaar, not a curated catalog"],
                  ].map(([title, desc]) => (
                    <div key={title} className="rounded-2xl border border-gray-200 bg-gray-50 p-5">
                      <p className="font-semibold text-gray-900">{title}</p>
                      <p className="mt-1 text-sm text-gray-600">{desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* Brand Application */}
            <section className="mb-16 md:mb-24">
              <div className="grid items-center gap-8 lg:grid-cols-[.9fr_1.1fr] lg:gap-14">
                <div>
                  <p className="mb-2 text-xs font-semibold uppercase tracking-[.2em]" style={{ color: ebayBlue }}>06 · Brand application</p>
                  <h2 className="mb-4 text-2xl font-bold tracking-tight md:text-3xl">One mark, millions of transactions</h2>
                  <p className="max-w-3xl text-base leading-8 text-gray-600">
                    eBay's identity operates across a shipping box, a smartphone app icon, a price tag, and a marketplace storefront sign. The four-color wordmark stays legible at every scale because each letter is a high-contrast unit against any background. The palette extends beyond the logo into category icons and section headers, creating a visual system rather than a single mark.
                  </p>
                </div>
                <figure className="overflow-hidden rounded-3xl border border-gray-200 bg-white p-3 shadow-sm">
                  <img
                    src={application}
                    alt="eBay four-color identity applied to a shipping box, smartphone app icon, price tag, and marketplace storefront sign"
                    width={1536}
                    height={1024}
                    className="h-auto w-full rounded-2xl"
                    loading="lazy"
                  />
                  <figcaption className="px-2 pb-1 pt-3 text-xs leading-5 text-gray-500">
                    Editorial application scene showing how the eBay four-color identity scales across e-commerce touchpoints.
                  </figcaption>
                </figure>
              </div>
            </section>

            {/* Brand Background + External Sources */}
            <section className="border-t border-gray-100 pt-12">
              <div className="grid gap-8 lg:grid-cols-[1.1fr_.9fr]">
                <div>
                  <p className="mb-2 text-xs font-semibold uppercase tracking-[.2em]" style={{ color: ebayBlue }}>Brand background</p>
                  <h2 className="mb-4 text-2xl font-bold tracking-tight md:text-3xl">From a broken laser pointer to a global marketplace</h2>
                  <p className="text-base leading-8 text-gray-600">
                    eBay was founded by Pierre Omidyar, who launched the site — originally called AuctionWeb — over Labor Day weekend in September 1995 from his home in San Jose, California. The first sale set the tone for everything that followed: a broken laser pointer, bought for $14.83 by a collector who specifically wanted broken laser pointers. Omidyar later launched the Feedback Forum, letting buyers and sellers rate each other publicly — an early answer to the problem of trust between strangers on the internet. The company went public on September 24, 1998, acquired PayPal in 2002, and grew into a global marketplace operating in 190 markets with billions of live listings.
                  </p>
                  <div className="mt-6 flex flex-wrap gap-3">
                    <a href="https://www.ebayinc.com/company/our-history" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold text-white hover:opacity-90" style={{ backgroundColor: ebayBlue }}>
                      eBay official history <ExternalLink className="h-4 w-4" />
                    </a>
                    <a href="https://www.marketingweek.com/ebay-to-roll-out-first-major-redesign" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-xl border border-gray-300 bg-white px-4 py-2.5 text-sm font-semibold text-gray-700 hover:border-gray-400">
                      Lippincott redesign coverage <ExternalLink className="h-4 w-4" />
                    </a>
                  </div>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  {[
                    ["Founded", "1995 · San Jose, CA"],
                    ["Founder", "Pierre Omidyar"],
                    ["IPO", "September 24, 1998"],
                    ["Palette", "Red · Blue · Yellow · Green"],
                    ["Wordmark", "Custom sans-serif, lowercase"],
                    ["2012 Redesign", "Lippincott + in-house"],
                  ].map(([label, value]) => (
                    <div key={label} className="rounded-2xl border border-gray-200 bg-gray-50 p-5">
                      <dt className="text-xs font-semibold uppercase tracking-wider text-gray-500">{label}</dt>
                      <dd className="mt-2 font-semibold">{value}</dd>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          </div>
        </article>

        {/* CTA */}
        <section style={{ backgroundColor: "#16213e" }}>
          <div className="mx-auto max-w-4xl px-4 py-16 text-center sm:px-6 md:py-20 lg:px-8">
            <p className="text-xs font-semibold uppercase tracking-[.2em]" style={{ color: ebayYellow }}>Build a brand that connects a community</p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-white md:text-4xl">
              Keep the color. Lose the clutter.
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-blue-100">
              The eBay logo proves that personality and professionalism are not opposites. Explore retail logo inspiration and learn how modern, playful marks balance clarity with character.
            </p>
            <Link
              href="/inspiration/retail"
              className="mt-8 inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold text-white hover:opacity-90"
              style={{ backgroundColor: ebayRed }}
            >
              Explore retail logos <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </section>

        {/* Related Links */}
        <section aria-labelledby="related" className="border-b border-gray-100 bg-white">
          <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
            <h2 id="related" className="text-xl font-bold">Related logo design inspiration</h2>
            <div className="mt-6 grid gap-4 md:grid-cols-3">
              {related.map(([name, href, note]) => (
                <Link key={name} href={href} className="group rounded-2xl border border-gray-200 p-5 hover:shadow-md" style={{ ["--tw-border-opacity" as string]: 1 }}>
                  <p className="font-semibold group-hover:opacity-70" style={{ color: ebayBlue }}>{name}<ArrowRight className="ml-2 inline h-4 w-4" /></p>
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

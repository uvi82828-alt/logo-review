import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ExternalLink, Layers, Palette, Type, Compass, Grid3x3, ShoppingCart } from "lucide-react";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";

const pageUrl = "https://logoreview.org/inspiration/retail/target-logo-design";
const hero = "/images/inspiration/retail/target/target-logo-hero.png";
const evolution = "/images/inspiration/retail/target/target-logo-evolution.png";
const application = "/images/inspiration/retail/target/target-logo-application-01.png";
const title = "Target Logo Design Analysis: The Bullseye That Needs No Words";
const description = "Target logo design analysis: how a two-ring red bullseye turned a brand name into an icon, why Target Red drives retail energy, and the 1962–2004 evolution of a wordless mark.";

const targetRed = "#CC0000";
const ink = "#000000";
const white = "#FFFFFF";
const deep = "#1A1A1A";

const tags: [string, string][] = [
  ["Minimalist", "/inspiration/style/minimalist"],
  ["Geometric", "/inspiration/style/geometric"],
  ["Red", "/inspiration/color/red"],
  ["White", "/inspiration/color/white"],
];

const sections = [
  {
    icon: Layers,
    label: "01 · Design Philosophy",
    heading: "When the brand name is already a picture",
    text: "Most logos have to invent a symbol and then teach customers what it means. Target never had that problem. The company chose a name that was already a picture — a target is a bullseye — and then simply drew the thing the name described. The name itself was not casual: the Dayton Company's team sifted through more than two hundred candidates before settling on \"Target,\" a suggestion credited to publicity director Stewart K. Widdess. A target implies aim, precision, and hitting an intended mark, exactly the promise a new discount store wanted to make about price and quality. The original 1962 mark rendered that literally: three concentric red rings with \"TARGET\" set in bold black italic across the center. Clever, but busy — and it reproduced poorly in the low-fidelity monochrome newsprint that dominated retail advertising. The turning point came in 1968, when the word was separated from the symbol and the graphic simplified to the ring-and-dot bullseye that survives today.",
    takeaway: "Let the name do the drawing, then let the mark do the naming.",
  },
  {
    icon: Palette,
    label: "02 · Color Psychology",
    heading: "One red, deployed like a flag",
    text: "Target's palette is radically disciplined: a single saturated red against white, with no secondary brand color, no gradient, and no accent hue. Target Red (#CC0000, specified as Pantone 186 in the company's brand guidelines) does what red does best in retail — it demands attention and creates energy. Red is the most physiologically arousing color in the spectrum: it raises alertness, quickens the pulse, and reads as urgency, appetite, and excitement. Where most retailers assemble three or four colors, Target relies on one, then deploys it as a surface rather than an accent — on carts, uniforms, signage, bags, the app icon, the store facade, and the bullseye itself. The white is not filler either. It provides the high-contrast negative space that keeps the bullseye legible from favicon to highway sign, and in Target's construction rules the white ring is deliberately transparent so the mark takes on the color or texture of whatever surface it sits on.",
    takeaway: "Commit to one color, then treat it as a surface rather than an accent.",
  },
  {
    icon: Type,
    label: "03 · Typography",
    heading: "The wordmark that retired itself",
    text: "Target's typographic history is the story of a brand learning to say less. The 1962 wordmark was set in a bold black italic arched across the center of the bullseye — expressive, but it fought the symbol for attention and lost legibility in single-color printing. The 1968 redesign moved the wordmark off the symbol entirely, setting \"TARGET\" in a clean all-caps sans-serif beside the bullseye so the graphic and the name became two independent assets, each strong enough to stand alone. A 1974 update refined the lettering into a bolder, cleaner sans-serif that read better at small sizes, and the type eventually settled into the rounded, friendly face used in the current lockup. The most revealing fact is how little type the brand now uses: the modern identity is essentially wordless. Walk past a Target and you see the bullseye, not the name. The strongest wordmark, it turns out, is the one a brand can eventually delete.",
    takeaway: "Design a wordmark you can eventually remove without losing the brand.",
  },
];

const history: [string, string][] = [
  ["1962", "The three-ring original. When the first Target store opened on May 1, 1962 in Roseville, Minnesota, its logo was a target rendered literally: three concentric red rings with the store name in black italic across the center. Descriptive and memorable — but visually complex, and hard to reproduce in retail advertising's coarse monochrome printing."],
  ["1968", "The bullseye and the split. Target simplified the mark to a red outer ring and a red center dot separated by a single white ring, and moved the wordmark outside the symbol. The change solved the legibility problem and freed the bullseye to function on its own — the version most people picture today."],
  ["1974", "The quieter wordmark. The accompanying type was updated to a bolder, cleaner sans-serif that read better at small sizes. A refinement rather than a reinvention, and a signal that the company had settled on a visual language it trusted."],
  ["2000", "The company takes the brand's name. The parent Dayton-Hudson Corporation renamed itself Target Corporation, aligning the corporate entity with the consumer brand that had long since outgrown the department-store business it came from."],
  ["2004", "The current bullseye. The modern iteration refined the proportions and the lockup, producing the clean, generously spaced bullseye used today. The mark has remained essentially unchanged since — remarkable continuity in a category that redesigns every few years."],
];

const geometry: [string, string][] = [
  ["Two rings of equal width", "The outer ring and the ring around the center dot share a single stroke width."],
  ["Center circle at double width", "The inner dot is specified at twice the width of the outer ring."],
  ["Inner ring left empty", "The white ring is transparent by design so the background reads through the mark."],
  ["No stretch, no recolor", "The guidelines forbid modifying, stretching, or recoloring the geometry in any way."],
  ["Three treatments only", "The bullseye is permitted in Target Red, black, or white — nothing else."],
];

const advantages: [string, string][] = [
  ["Scalability", "Simple geometry separated by clear negative space stays crisp from a 16-pixel favicon to a building-sized sign. There is no fine detail to lose."],
  ["Adaptability", "The transparent inner ring lets the mark sit on photographs, patterns, and colored surfaces without a white box behind it — something most logos require."],
  ["Ownability", "It is a target without crosshairs or alignment guides, so it is never confused with the generic bullseyes of archery or marksmanship. Every non-meaningful element was stripped away."],
];

const related: [string, string, string][] = [
  ["Retail Logo Design", "/inspiration/retail", "More case studies from discount chains, department stores, and consumer retail brands."],
  ["Walmart Logo Design", "/inspiration/retail/walmart-logo-design", "Contrast Target's single-color bullseye with Walmart's two-color spark."],
  ["Amazon Logo Design", "/inspiration/retail/amazon-logo-design", "Compare Target's literal symbol with Amazon's hidden-meaning smile arrow."],
  ["eBay Logo Design", "/inspiration/retail/ebay-logo-design", "Set Target's restraint against eBay's four-color wordmark."],
  ["IKEA Logo Design", "/inspiration/retail/ikea-logo-design", "See how another mass retailer uses a single emblem as its primary identifier."],
  ["Minimalist Logo Design", "/inspiration/style/minimalist", "How brands earn recognition by removing everything that does not carry meaning."],
  ["Geometric Logo Design", "/inspiration/style/geometric", "How precise shapes and proportions create scalable, timeless marks."],
  ["Red Logo Design", "/inspiration/color/red", "How red captures attention, energy, and urgency across global brand identities."],
  ["White Logo Design", "/inspiration/color/white", "How negative space and contrast make simple marks legible at any scale."],
];

const sources: [string, string][] = [
  ["Target Corporation (Wikipedia)", "https://en.wikipedia.org/wiki/Target_Corporation"],
  ["History of Target Corporation (Wikipedia)", "https://en.wikipedia.org/wiki/History_of_Target_Corporation"],
  ["Target Brand Guidelines — Bullseye Design (Target Brands, Inc.)", "https://relayto.com/explore/target-brand-book-bf3pwq5kdcndb"],
  ["The Complete History of the Target Logo (Logo Design Magazine)", "https://www.logodesign.org/the-complete-history-of-the-target-logo"],
  ["Target Logo History and Evolution (Fabrik Brands)", "https://fabrikbrands.com/branding-matters/logofile/target-logo-history-and-evolution"],
  ["How Target gets you to spend money (CNBC)", "https://www.cnbc.com/2020/09/22/hooked-how-target-gets-you-to-spend-money.html"],
  ["Target Stores (Encyclopedia.com)", "https://www.encyclopedia.com/social-sciences-and-law/economics-business-and-labor/businesses-and-occupations/target-stores"],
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
  keywords: "target logo, target logo design, target bullseye, target logo history, target red, bullseye logo, concentric circles logo, minimalist logo, geometric logo, retail logo design, target brand identity, target logo evolution",
};

export const metadata: Metadata = {
  title: { absolute: `${title} | Logo Review` },
  description,
  keywords: [
    "target logo",
    "target logo design",
    "target bullseye",
    "target logo history",
    "target logo meaning",
    "target red",
    "bullseye logo",
    "concentric circles logo",
    "minimalist logo",
    "geometric logo",
    "retail logo design",
    "target brand identity",
    "target logo evolution",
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
        width: 1536,
        height: 1024,
        alt: "Target store entrance on a bright day with the red bullseye logo mounted above the doors and the red-and-white brand palette visible across the storefront",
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

function Bullseye({ className = "", ring = targetRed, dot = targetRed }: { className?: string; ring?: string; dot?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true" focusable="false">
      <circle cx="50" cy="50" r="42" fill="none" stroke={ring} strokeWidth="16" />
      <circle cx="50" cy="50" r="17" fill={dot} />
    </svg>
  );
}

export default function TargetLogoDesignPage() {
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
              <span aria-current="page" className="font-medium">Target</span>
            </nav>
          </div>
        </div>

        {/* Hero */}
        <section className="relative overflow-hidden bg-gradient-to-br from-[#1A1A1A] via-[#5E0000] to-[#A30000]">
          <svg
            aria-hidden="true"
            viewBox="0 0 200 200"
            className="pointer-events-none absolute -right-28 -top-28 hidden h-[30rem] w-[30rem] opacity-[.08] sm:block"
          >
            <circle cx="100" cy="100" r="92" fill="none" stroke="#FFFFFF" strokeWidth="14" />
            <circle cx="100" cy="100" r="38" fill="#FFFFFF" />
          </svg>
          <div aria-hidden="true" className="absolute -left-24 bottom-0 h-72 w-72 rounded-full blur-3xl opacity-30" style={{ backgroundColor: targetRed }} />
          <div aria-hidden="true" className="absolute right-1/4 top-0 h-56 w-56 rounded-full blur-3xl opacity-10" style={{ backgroundColor: white }} />
          <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 sm:px-6 md:py-20 lg:grid-cols-[.95fr_1.05fr] lg:gap-14 lg:px-8 lg:py-24">
            <div className="text-center lg:text-left">
              <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-semibold uppercase tracking-[.18em] text-white/85 backdrop-blur-sm">
                <Bullseye className="h-4 w-4" />
                Retail / Mass Merchandise
              </p>
              <h1 className="text-balance text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-[3.4rem] lg:leading-[1.05]">
                Target Logo Design Analysis:
                <span className="block">The Bullseye That Needs No Words</span>
              </h1>
              <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-red-50 lg:mx-0">
                How a two-ring red bullseye turned a brand name into a picture, then spent six decades subtracting everything that competed with it.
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
                alt="Target store entrance on a bright day with the red bullseye logo mounted above the doors and the red-and-white brand palette visible across the storefront"
                width={1536}
                height={1024}
                className="h-auto w-full rounded-2xl border border-white/20 shadow-2xl"
                fetchPriority="high"
              />
              <figcaption className="mt-3 text-xs leading-5 text-red-100">
                Original editorial photograph for design analysis, showing the bullseye in its everyday architectural context.
              </figcaption>
            </figure>
          </div>
        </section>

        {/* Brand Summary */}
        <section aria-label="Target brand summary" className="border-b border-gray-100">
          <div className="mx-auto max-w-7xl px-4 py-9 sm:px-6 lg:px-8">
            <dl className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {[
                ["Industry", "Retail", "Mass merchandise, discount department stores"],
                ["Style", "Minimalist · Geometric", "Reduction until only the essential remains"],
                ["Colors", "Red · White", "Target Red #CC0000 · Pantone 186"],
                ["Founded", "1902", "Dayton Company lineage · Minneapolis"],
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
                    <p className="mb-2 text-xs font-semibold uppercase tracking-[.2em]" style={{ color: targetRed }}>{label}</p>
                    <h2 className="mb-4 text-2xl font-bold tracking-tight md:text-3xl">{heading}</h2>
                    <p className="max-w-3xl text-base leading-8 text-gray-600">{text}</p>
                  </div>
                  <div className={idx % 2 === 1 ? "lg:order-1" : ""}>
                    <div className="rounded-3xl border p-8 text-white" style={{ borderColor: targetRed, backgroundColor: targetRed }}>
                      <Icon className="mb-6 h-9 w-9" style={{ color: white }} aria-hidden="true" />
                      <p className="text-xs font-semibold uppercase tracking-wider" style={{ color: "rgba(255,255,255,.85)" }}>Design takeaway</p>
                      <p className="mt-3 text-2xl font-bold">{takeaway}</p>
                    </div>
                  </div>
                </div>
              </section>
            ))}

            {/* Color palette display */}
            <section className="mb-16 md:mb-24">
              <p className="mb-2 text-xs font-semibold uppercase tracking-[.2em]" style={{ color: targetRed }}>Color palette</p>
              <h2 className="mb-4 text-2xl font-bold tracking-tight md:text-3xl">Two colors, and one stencil rule</h2>
              <p className="mb-6 max-w-3xl text-base leading-8 text-gray-600">
                Target's system is narrower than almost any competitor's: a single brand red, the white space that makes it readable, and black reserved for the mono treatment the guidelines still permit.
              </p>
              <div className="grid gap-4 sm:grid-cols-3">
                {[
                  { hex: targetRed, name: "Target Red", note: "Pantone 186", role: "Attention, energy, urgency — the deal-day color", text: white },
                  { hex: white, name: "White", note: "Background / ring", role: "High-contrast negative space; the inner ring stays transparent", text: "#111111" },
                  { hex: ink, name: "Ink Black", note: "Permitted treatment", role: "The only alternate treatment allowed by the brand guidelines", text: white },
                ].map((c) => (
                  <div key={c.name} className="overflow-hidden rounded-2xl border border-gray-200">
                    <div className="flex h-28 items-center justify-center border-b border-gray-100" style={{ backgroundColor: c.hex }}>
                      <Bullseye className="h-16 w-16" ring={c.name === "White" ? targetRed : c.text} dot={c.name === "White" ? targetRed : c.text} />
                    </div>
                    <div className="p-4">
                      <p className="font-semibold">{c.name}</p>
                      <p className="text-sm font-mono text-gray-500">{c.hex} · {c.note}</p>
                      <p className="mt-2 text-sm text-gray-600">{c.role}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Historical Evolution */}
            <section className="mb-16 md:mb-24">
              <p className="mb-2 text-xs font-semibold uppercase tracking-[.2em]" style={{ color: targetRed }}>04 · Historical evolution</p>
              <h2 className="mb-4 text-2xl font-bold tracking-tight md:text-3xl">From three rings to a single mark</h2>
              <p className="max-w-3xl text-base leading-8 text-gray-600">
                Target's logo history is a sequence of subtractions. Each revision removed something — a ring, a wordmark, a competing detail — and each removal made the mark stronger.
              </p>
              <figure className="mt-8 overflow-hidden rounded-3xl border border-gray-200 bg-[#fffafa] p-3 shadow-sm">
                <img
                  src={evolution}
                  alt="Target logo evolution timeline from the 1962 three-ring bullseye with black italic wordmark to the 1968 two-ring bullseye and the current 2004 design"
                  width={1536}
                  height={512}
                  className="h-auto w-full rounded-2xl"
                  loading="lazy"
                />
                <figcaption className="px-2 pb-1 pt-3 text-xs leading-5 text-gray-500">
                  Editorial timeline comparing the 1962 three-ring mark, the 1968 split, the 1974 wordmark refinement, and the current bullseye — all rendered in Target Red.
                </figcaption>
              </figure>
              <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {history.map(([period, text], i) => (
                  <li key={period} className={`rounded-2xl border border-gray-200 p-5 ${i === 0 ? "border-l-4" : ""}`} style={i === 0 ? { borderLeftColor: targetRed } : undefined}>
                    <p className="text-sm font-bold" style={{ color: targetRed }}>{period}</p>
                    <p className="mt-2 text-sm leading-6 text-gray-600">{text}</p>
                  </li>
                ))}
              </ol>
            </section>

            {/* Design Highlights */}
            <section className="mb-16 md:mb-24">
              <div className="grid items-start gap-8 lg:grid-cols-[1.05fr_.95fr] lg:gap-14">
                <div>
                  <p className="mb-2 text-xs font-semibold uppercase tracking-[.2em]" style={{ color: targetRed }}>05 · Design highlights</p>
                  <h2 className="mb-4 text-2xl font-bold tracking-tight md:text-3xl">Precision engineered into simplicity</h2>
                  <p className="max-w-3xl text-base leading-8 text-gray-600">
                    The bullseye looks effortless, but Target's brand guidelines specify it obsessively. The mark is defined as two rings of equal width with a center circle twice the width of the outer ring, and the inner ring is intentionally empty so the background shows through. Nothing about it may be stretched, recolored, or modified, and it is permitted in only three treatments: Target Red, black, or white. That rigor buys three practical advantages — and it is the opposite of how most brands try to differentiate. Target did not add features to stand out; it removed them. The three rings became two. The wordmark left the symbol. The palette narrowed to one color. Each subtraction removed something that competed with the core idea.
                  </p>
                  <dl className="mt-7 grid gap-3 sm:grid-cols-2">
                    {geometry.map(([label, value]) => (
                      <div key={label} className="rounded-2xl border border-gray-200 bg-gray-50 p-4">
                        <dt className="flex items-start gap-2 text-sm font-semibold text-gray-900">
                          <Grid3x3 className="mt-0.5 h-4 w-4 shrink-0" style={{ color: targetRed }} aria-hidden="true" />
                          {label}
                        </dt>
                        <dd className="mt-1.5 pl-6 text-sm leading-6 text-gray-600">{value}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
                <div className="grid gap-3">
                  {advantages.map(([title, desc]) => (
                    <div key={title} className="rounded-2xl border border-gray-200 p-5">
                      <p className="flex items-center gap-2 font-semibold text-gray-900">
                        <Compass className="h-4 w-4" style={{ color: targetRed }} aria-hidden="true" />
                        {title}
                      </p>
                      <p className="mt-2 text-sm leading-6 text-gray-600">{desc}</p>
                    </div>
                  ))}
                  <div className="rounded-2xl p-5 text-white" style={{ backgroundColor: deep }}>
                    <p className="text-xs font-semibold uppercase tracking-wider text-red-200">The geometry in one line</p>
                    <p className="mt-2 text-sm leading-6 text-gray-200">
                      Two rings of equal width · a center dot at twice that width · a deliberately transparent inner ring · three permitted colors. Nothing else.
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* Brand Application */}
            <section className="mb-16 md:mb-24">
              <div className="grid items-center gap-8 lg:grid-cols-[.9fr_1.1fr] lg:gap-14">
                <div>
                  <p className="mb-2 text-xs font-semibold uppercase tracking-[.2em]" style={{ color: targetRed }}>06 · Brand application</p>
                  <h2 className="mb-4 text-2xl font-bold tracking-tight md:text-3xl">One mark, every surface in the store</h2>
                  <p className="max-w-3xl text-base leading-8 text-gray-600">
                    Because the inner ring is transparent and the geometry is coarse enough to survive any reproduction, the same bullseye works on a shopping cart, a paper bag, a smartphone app icon, a name badge, and a store sign. The color does the rest: a field of red is enough to identify a Target from a block away, before the mark is even legible. Few identities scale across physical retail and digital product this cheaply — no halftones, no gradients, no secondary palette to maintain.
                  </p>
                  <p className="mt-4 flex items-center gap-2 text-sm font-medium" style={{ color: targetRed }}>
                    <ShoppingCart className="h-4 w-4" aria-hidden="true" />
                    Red as a surface, not an accent
                  </p>
                </div>
                <figure className="overflow-hidden rounded-3xl border border-gray-200 bg-white p-3 shadow-sm">
                  <img
                    src={application}
                    alt="Target red bullseye applied to a shopping cart, white shopping bag, smartphone app icon, and store signage in red and white"
                    width={1536}
                    height={864}
                    className="h-auto w-full rounded-2xl"
                    loading="lazy"
                  />
                  <figcaption className="px-2 pb-1 pt-3 text-xs leading-5 text-gray-500">
                    Editorial application scene showing how the bullseye and the red field carry the identity across retail touchpoints.
                  </figcaption>
                </figure>
              </div>
            </section>

            {/* Brand Background + External Sources */}
            <section className="border-t border-gray-100 pt-12">
              <div className="grid gap-8 lg:grid-cols-[1.1fr_.9fr]">
                <div>
                  <p className="mb-2 text-xs font-semibold uppercase tracking-[.2em]" style={{ color: targetRed }}>Brand background</p>
                  <h2 className="mb-4 text-2xl font-bold tracking-tight md:text-3xl">From a Minneapolis dry goods store to a wordless icon</h2>
                  <p className="text-base leading-8 text-gray-600">
                    Target traces its lineage to George Dayton, who entered the department-store business in Minneapolis in 1902 with the Goodfellow Dry Goods Company — renamed the Dayton Dry Goods Company in 1903 and later the Dayton Company. For six decades the family-run business operated traditional department stores. The Target brand was born from a strategic bet on a new retail format: in 1962, as discount chains reshaped American shopping, the Dayton Company opened its first Target store in Roseville, Minnesota, co-founded by Douglas Dayton, a grandson of the founder, and John Geisse. It offered quality national brands at discount prices in a clean, attractive setting — a deliberate contrast to the bare-bones discounters of the era. The experiment worked: Target became the largest division of its parent, and in 2000 the Dayton-Hudson Corporation renamed itself Target Corporation. The brand's modern identity was shaped in the 1990s, when Target repositioned around what the industry called "cheap chic," pairing the promise "Expect More. Pay Less." with designer partnerships like the 1999 Design for All program that brought Isaac Mizrahi and Vera Wang to mass-market shelves. Today Target is headquartered at Target Plaza in downtown Minneapolis, trades on the NYSE under TGT, and operates roughly two thousand stores — with the bullseye the one asset it has never needed to replace.
                  </p>
                  <div className="mt-6 flex flex-wrap gap-3">
                    <a href="https://en.wikipedia.org/wiki/History_of_Target_Corporation" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold text-white hover:opacity-90" style={{ backgroundColor: targetRed }}>
                      Target corporate history <ExternalLink className="h-4 w-4" />
                    </a>
                    <a href="https://fabrikbrands.com/branding-matters/logofile/target-logo-history-and-evolution" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-xl border border-gray-300 bg-white px-4 py-2.5 text-sm font-semibold text-gray-700 hover:border-gray-400">
                      Logo history analysis <ExternalLink className="h-4 w-4" />
                    </a>
                  </div>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  {[
                    ["Founded", "1902 · Minneapolis, MN"],
                    ["Founder", "George Dayton"],
                    ["First Target store", "May 1, 1962 · Roseville, MN"],
                    ["Store founders", "Douglas Dayton & John Geisse"],
                    ["Renamed", "2000 · Dayton-Hudson → Target"],
                    ["Palette", "Target Red #CC0000 · White"],
                    ["Bullseye geometry", "Two rings + center dot at 2× width"],
                    ["Listed", "NYSE: TGT · ~2,000 stores"],
                  ].map(([label, value]) => (
                    <div key={label} className="rounded-2xl border border-gray-200 bg-gray-50 p-5">
                      <dt className="text-xs font-semibold uppercase tracking-wider text-gray-500">{label}</dt>
                      <dd className="mt-2 font-semibold">{value}</dd>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* Sources */}
            <section className="mt-12 border-t border-gray-100 pt-10">
              <h2 className="text-lg font-bold">Sources and further reading</h2>
              <ul className="mt-5 grid gap-2 text-sm sm:grid-cols-2 lg:grid-cols-3">
                {sources.map(([label, url]) => (
                  <li key={url}>
                    <a href={url} target="_blank" rel="noopener noreferrer" className="inline-flex items-start gap-2 text-gray-600 hover:text-gray-900">
                      <ExternalLink className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" style={{ color: targetRed }} />
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </article>

        {/* CTA */}
        <section style={{ backgroundColor: targetRed }}>
          <div className="mx-auto max-w-4xl px-4 py-16 text-center sm:px-6 md:py-20 lg:px-8">
            <p className="text-xs font-semibold uppercase tracking-[.2em] text-red-100">Build a brand that hits the mark</p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-white md:text-4xl">
              Precision is knowing what to leave out.
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-red-50">
              Target took a name that was already an image, drew it, then spent sixty years simplifying. Strip a mark to its load-bearing parts, commit to a single color, and engineer the geometry precisely enough to work everywhere.
            </p>
            <Link
              href="/inspiration/retail"
              className="mt-8 inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold hover:bg-red-50"
              style={{ color: targetRed }}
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
                <Link key={name} href={href} className="group rounded-2xl border border-gray-200 p-5 hover:shadow-md">
                  <p className="font-semibold group-hover:opacity-70" style={{ color: targetRed }}>{name}<ArrowRight className="ml-2 inline h-4 w-4" /></p>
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

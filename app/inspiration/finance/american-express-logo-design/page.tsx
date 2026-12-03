import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ExternalLink,
  ShieldCheck,
  Layers,
  Palette,
  Type,
  Globe,
  Sparkles,
  Award,
  Clock,
  Eye,
  Building2,
} from "lucide-react";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";

const INDUSTRY = "Finance / Payment Cards";
const STYLES = ["Classic", "Bold", "Minimalist"];
const COLORS = ["Blue", "White"];
const PAGE_URL = "https://logoreview.org/inspiration/finance/american-express-logo-design";

const IMG = {
  hero: "/images/inspiration/finance/american-express/amex-logo-hero.png",
  heroPng: "/images/inspiration/finance/american-express/amex-logo-hero@2x.png",
};

const ALT = {
  hero: "Expert logo design analysis illustration featuring American Express brand identity with blue color scheme, credit card payment motifs, geometric typography elements, and financial authority symbolism",
};

const SWATCHES = [
  { color: "#006FCF", name: "AmEx Blue", note: "Trust, stability, reliability, financial authority" },
  { color: "#004E8C", name: "Deep Blue (2018)", note: "Premium positioning, institutional gravitas, exclusivity" },
  { color: "#FFFFFF", name: "White", note: "Clarity, maximum contrast, universal legibility at any scale" },
];

const BRAND_FACTS = [
  { label: "Founded", value: "1850 — Buffalo, New York, as an express mail business" },
  { label: "Charge Card", value: "1958 — first cardboard charge card launched" },
  { label: "IPO", value: "NYSE: AXP, Dow Jones Industrial Average component" },
  { label: "Global Reach", value: "170+ countries, ~140M cards, $1.6T annual volume" },
];

const HIGHLIGHTS = [
  {
    icon: Eye,
    title: "Strategic Restraint",
    text: "The 2018 Pentagram refinement changed almost nothing a customer would consciously notice, yet sharpened every element. A logo carrying 44 years of recognition equity should be refined, not reinvented.",
  },
  {
    icon: Layers,
    title: "Dual Identity System",
    text: "By separating the functional blue box wordmark from the heritage centurion symbol, AmEx allows each to do what it does best: speed and recognition versus emotion and narrative.",
  },
  {
    icon: Type,
    title: "Stacked Wordmark Format",
    text: "The unusual two-line stacked format differentiates AmEx from the horizontal logos of Visa, Mastercard, and most banks. It also made the logo naturally suited to square applications decades before they became standard.",
  },
  {
    icon: Palette,
    title: "Color Repositioning",
    text: "The shift from a gradient medium blue to a solid deep blue moved the brand's perceived position from accessible consumer service to premium institution, without changing its fundamental palette.",
  },
  {
    icon: ShieldCheck,
    title: "Heritage Endurance",
    text: "The centurion's continued presence demonstrates that heritage symbols need not be retired when a brand modernizes. They can serve as secondary elements that add depth and storytelling capacity.",
  },
];

const EVOLUTION_MILESTONES = [
  ["1850–1890", "The Guarded Chest — A black dog lying protectively atop a locked chest bearing 'Am. Ex. Co.' Directly referenced the company's original business of express mail and valuables transport. The dog symbolized loyalty and vigilance."],
  ["1890–1918", "The White Bulldog — The dog was replaced by a white bulldog, a breed associated with determination and tenacity. Lettering appeared on both the dog and the chest, creating a more unified composition."],
  ["1918–1951", "The World Service Globe — A blue and red globe with white meridians and 'World Service' at its center. Signaled the company's transition from domestic transport to global operations."],
  ["1951–1974", "The Roman Centurion — A centurion portrait in textured black-and-white lines within an oval medallion. Introduced as the company entered the charge card business. The figure faced right, conveying forward vigilance."],
  ["1974–2018", "The Blue Box — Lippincott & Margulies created the blue square with stacked white Handel Gothic typography, launched December 11, 1974. A 2006 update added a radial gradient. One of the most recognized logos in global finance for over four decades."],
  ["2018–Present", "The Pentagram Refinement — On April 9, 2018, AmEx unveiled a refined identity by Pentagram. The gradient was removed, the blue deepened, typography meticulously adjusted. A new 'AMEX' icon was introduced for digital applications."],
];

const TYPOGRAPHY_TIMELINE = [
  {
    period: "1974",
    title: "Handel Gothic (Lippincott & Margulies)",
    text: "A geometric sans-serif with bold, uniform strokes and futuristic character. Letters were compressed and stacked — 'AMERICAN' above 'EXPRESS' in two lines of equal width, creating a solid block of white text within the blue square.",
  },
  {
    period: "2006",
    title: "Gradient Update",
    text: "The typography remained fundamentally unchanged, but a radial gradient was added to the blue background, introducing subtle dimensionality and a slightly softer, more consumer-friendly appearance.",
  },
  {
    period: "2018",
    title: "Pentagram Refinement (MCKL + Music Made Studio)",
    text: "Surgical precision: the second A in 'AMERICAN' modified to obscure the following C, the X in 'EXPRESS' detached from adjacent letters, R and S reshaped for tighter rhythm. Benton Sans introduced for brand applications, Guardian for headlines.",
  },
];

const RELATED_LINKS = [
  { name: "Visa", href: "/inspiration/finance/visa-logo-design", note: "Compare how two financial giants use blue and sans-serif typography to build trust, and how AmEx's stacked format differs from Visa's horizontal wordmark" },
  { name: "Mastercard", href: "/inspiration/finance/mastercard-logo-design", note: "Explore how another card network uses color symbolism and geometric simplicity to achieve instant global recognition" },
  { name: "Coca-Cola", href: "/inspiration/food-beverage/coca-cola-logo-design", note: "See how another century-old brand maintained its core visual identity across decades of evolution while adapting to modern contexts" },
];

const EXTERNAL_LINKS = [
  { name: "LogoHeritage", url: "https://logoheritage.com/american-express-logo-history-meaning-symbolism-brand-heritage", note: "Comprehensive analysis of the logo's history, meaning, and symbolism" },
  { name: "Logopedia", url: "https://logos.fandom.com/wiki/American_Express", note: "Community-maintained logo timeline with every iteration documented" },
  { name: "Creative Bloq", url: "https://www.creativebloq.com/news/american-express-reveals-new-brand-identity", note: "Coverage of the 2018 Pentagram redesign and brand identity system update" },
];

const SEO_TITLE = "American Express Logo Design Analysis - The Blue Box, the Centurion, and 170 Years of Trust";
const SEO_DESCRIPTION =
  "American Express logo design analysis: explore the iconic blue box wordmark, the Roman centurion heritage symbol, blue color psychology of trust and premium service, Handel Gothic typography refined by Pentagram in 2018, and how a 170-year-old financial brand balances modern minimalism with classical symbolism.";

export const metadata: Metadata = {
  title: SEO_TITLE,
  description: SEO_DESCRIPTION,
  keywords: ['american express logo', 'amex logo', 'amex logo design', 'blue box logo', 'centurion logo', 'fintech logo', 'financial brand identity', 'pentagram logo redesign'],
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
  about: "American Express logo design",
  keywords: "american express logo, amex logo, amex logo design, blue box logo, centurion logo, fintech logo, financial brand identity, pentagram logo redesign",
  mainEntityOfPage: PAGE_URL,
};

function SectionHeading({ kicker, title, id, children }: { kicker: string; title: string; id: string; children?: ReactNode }) {
  return (
    <div className="mb-6">
      <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#006FCF]">{kicker}</p>
      <h2 id={id} className="mb-4 text-2xl font-bold tracking-tight text-gray-950 md:text-3xl">
        {title}
      </h2>
      {children ? <div className="text-base leading-7 text-gray-600">{children}</div> : null}
    </div>
  );
}

function EditorialImage({
  src,
  src2x,
  alt,
  width,
  height,
  priority = false,
  caption,
  className = "",
}: {
  src: string;
  src2x: string;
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
        <source srcSet={src2x} type="image/png" />
        <img
          src={src}
          alt={alt}
          width={width}
          height={height}
          loading={priority ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : "auto"}
          decoding={priority ? "sync" : "async"}
          className="h-auto w-full rounded-2xl border border-blue-100 bg-white shadow-[0_20px_60px_-30px_rgba(0,111,207,0.35)]"
        />
      </picture>
      <figcaption className="mt-3 text-xs leading-5 text-gray-500">{caption}</figcaption>
    </figure>
  );
}

export default function AmericanExpressLogoPage() {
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
              <span aria-current="page" className="font-medium text-gray-900">American Express</span>
            </nav>
          </div>
        </div>

        {/* Hero Section */}
        <section className="relative overflow-hidden bg-gradient-to-br from-[#001a3a] via-[#002b5c] to-[#006FCF]">
          <div aria-hidden="true" className="absolute -right-24 -top-28 h-96 w-96 rounded-full bg-[#006FCF]/30 blur-3xl" />
          <div aria-hidden="true" className="absolute -bottom-36 -left-24 h-[30rem] w-[30rem] rounded-full bg-[#004E8C]/25 blur-3xl" />
          <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 md:py-20 lg:px-8 lg:py-24">
            <div className="grid items-center gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:gap-14">
              <div className="text-center lg:text-left">
                <p className="mb-4 text-xs font-semibold uppercase tracking-[0.22em] text-blue-200">Brand identity breakdown</p>
                <h1 className="text-balance text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
                  American Express Logo Analysis: How a Blue Box and a Centurion Built 170 Years of Trust
                </h1>
                <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-gray-200 lg:mx-0">
                  How a financial brand maintains two identities — a modern blue box wordmark and a Roman centurion heritage symbol — to project both clarity and tradition. Explore the color psychology of trust, the typography refined by Pentagram, and 170 years of strategic evolution.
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
                src2x={IMG.heroPng}
                alt={ALT.hero}
                width={800}
                height={400}
                priority
                caption="Original editorial illustration for Logo Review analysis; no official American Express source files or third-party screenshots are reproduced."
              />
            </div>
          </div>
        </section>

        {/* Brand Summary */}
        <section aria-label="American Express brand summary" className="border-b border-gray-100 bg-white">
          <div className="mx-auto max-w-7xl px-4 py-9 sm:px-6 lg:px-8">
            <dl className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div className="rounded-2xl border border-gray-200 bg-gray-50/70 p-5">
                <dt className="text-xs font-semibold uppercase tracking-wider text-gray-500">Industry</dt>
                <dd className="mt-2 text-lg font-semibold text-gray-950">{INDUSTRY}</dd>
                <p className="mt-1 text-sm text-gray-500">Global payment network in 170+ countries</p>
              </div>
              <div className="rounded-2xl border border-gray-200 bg-gray-50/70 p-5">
                <dt className="text-xs font-semibold uppercase tracking-wider text-gray-500">Style</dt>
                <dd className="mt-2 flex flex-wrap gap-2">
                  {STYLES.map((style) => <span key={style} className="rounded-full bg-[#006FCF]/15 px-3 py-1 text-sm font-medium text-[#006FCF]">{style}</span>)}
                </dd>
                <p className="mt-2 text-sm text-gray-500">Classic bold minimalism refined over 170 years</p>
              </div>
              <div className="rounded-2xl border border-gray-200 bg-gray-50/70 p-5">
                <dt className="text-xs font-semibold uppercase tracking-wider text-gray-500">Color</dt>
                <dd className="mt-2 flex items-center gap-2">
                  <span className="h-5 w-5 rounded-full bg-[#006FCF] ring-2 ring-white" aria-hidden="true" />
                  <span className="h-5 w-5 rounded-full bg-[#004E8C] ring-2 ring-white" aria-hidden="true" />
                  <span className="ml-1 text-sm font-medium text-gray-900">Blue · White</span>
                </dd>
                <p className="mt-2 text-sm text-gray-500">Deep blue for trust and premium positioning</p>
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
                  <SectionHeading kicker="01 · Design Philosophy" title="A Dual Identity of Modernity and Heritage" id="design-philosophy">
                    <p>
                      American Express occupies a rare position in financial branding. While most institutions choose a single symbol to represent their brand, AmEx maintains two: the blue box wordmark that serves as the primary corporate logo, and the Roman centurion that functions as a heritage emblem appearing on cards, checks, and security elements. This dual system is not an accident or a transitional artifact. It is a deliberate strategy that allows the brand to project modern clarity through the wordmark while invoking centuries of associations with strength, vigilance, and protection through the centurion.
                    </p>
                    <p className="mt-4">
                      The blue box, introduced in 1974 by Lippincott &amp; Margulies, was a radical departure from the illustrative logos that preceded it. Where earlier American Express emblems featured guard dogs, globes, and gladiators rendered in detailed linework, the blue box stripped everything down to a solid square of blue with white uppercase lettering stacked in two lines. The decision to abandon illustration in favor of pure typography reflected a strategic shift: American Express was no longer an express mail company with a picturesque origin story. It was becoming a modern financial services corporation competing in the emerging credit card market, and its logo needed to communicate efficiency and authority, not nostalgia.
                    </p>
                    <p className="mt-4">
                      Yet the company did not discard the centurion. Introduced in 1951 as a Roman gladiator portrait set inside an oval medallion, the figure was retained as a secondary symbol that appears on every American Express card. This decision reveals a sophisticated understanding of brand architecture. The blue box handles functional recognition at checkout counters, app icons, and corporate signage, where instant legibility matters most. The centurion handles emotional resonance, connecting each transaction to a narrative of protection and honor that stretches back to the company&apos;s origins. Few financial brands manage this separation so cleanly.
                    </p>
                  </SectionHeading>
                </div>
                <div className="rounded-3xl border border-gray-200 bg-gray-50/70 p-8 md:p-10">
                  <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-[#006FCF]" aria-hidden="true"><Layers className="h-6 w-6 text-white" /></div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">Logo Type</p>
                  <p className="mt-2 text-4xl font-bold text-[#006FCF]">Dual System</p>
                  <p className="mt-1 text-sm text-gray-600">Blue box wordmark + Roman centurion heritage emblem</p>
                  <div className="my-7 h-px bg-gray-200" />
                  <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">Brand Colors</p>
                  <p className="mt-2 text-lg font-semibold text-gray-900">Blue · White · Centurion Bronze</p>
                  <p className="mt-2 text-sm leading-6 text-gray-500">A dual palette system: primary blue-and-white for function, centurion tones for heritage storytelling.</p>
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
                  <SectionHeading kicker="02 · Color Psychology" title="Blue as the Architecture of Confidence" id="color-strategy">
                    <p>
                      The American Express blue is one of the most recognized colors in global finance, and its psychological function is precise. Blue evokes stability, reliability, and trust, the three qualities a customer needs to feel before handing over financial control to a third party. Unlike red, which signals urgency and consumption, or green, which suggests growth but also volatility, blue communicates constancy. For a company whose original business involved physically guarding valuables during transport, this association with security is deeply aligned with the brand&apos;s heritage.
                    </p>
                    <p className="mt-4">
                      The 2018 Pentagram redesign deepened the blue tone, a subtle but meaningful shift. The previous version, updated in 2006 with a radial gradient, had a slightly brighter, more consumer-friendly appearance. The gradient added dimension but also softness. Pentagram removed the gradient entirely and selected a deeper, more saturated blue. This change elevated the brand&apos;s premium positioning. A darker blue reads as more authoritative and institutional, distancing American Express from the lighter, more playful blues adopted by newer fintech competitors.
                    </p>
                    <p className="mt-4">
                      White lettering against the blue background creates maximum contrast, ensuring the wordmark remains legible at every scale, from a 16-pixel browser favicon to a physical credit card embossed in plastic. This contrast is not merely functional. The interplay of deep blue and bright white produces a visual effect of clarity against depth, suggesting a brand that is simultaneously approachable and substantial. The centurion emblem introduces a secondary palette of turquoise-green and gray, adding a heritage dimension that complements without competing with the primary blue-and-white system.
                    </p>
                  </SectionHeading>
                </div>
              </div>
            </section>

            {/* Typography */}
            <section aria-labelledby="typography" className="mb-16 md:mb-24">
              <SectionHeading kicker="03 · Typography" title="From Handel Gothic to Pentagram Precision" id="typography">
                <p className="max-w-4xl">
                  The original 1974 blue box wordmark was set in a modified Handel Gothic, a geometric sans-serif typeface known for its bold, uniform strokes and futuristic character. Lippincott &amp; Margulies chose this typeface for its ability to fill the blue square with maximum visual presence. The letters were compressed and stacked, with &quot;AMERICAN&quot; set above &quot;EXPRESS&quot; in two lines of equal width, creating a solid block of white text that functioned almost as a pattern within the square. This stacking format became a defining characteristic of the AmEx identity, distinguishing it from the horizontal wordmarks of competitors like Visa and Mastercard.
                </p>
                <p className="mt-4 max-w-4xl">
                  The 2018 Pentagram redesign, developed in collaboration with type foundry MCKL and Music Made Studio, refined the letterforms with surgical precision. The radial gradient was removed, and the typography received subtle but deliberate adjustments. The bottom of the second A in &quot;AMERICAN&quot; was modified to obscure the following C rather than connecting to it, creating cleaner negative space between letterforms. The X in &quot;EXPRESS&quot; was detached from the adjacent E and P, improving individual character recognition. The R and S were reshaped for tighter visual rhythm. These changes are nearly invisible to the casual observer, which is precisely the point. Pentagram&apos;s work was not a redesign but a refinement, sharpening a 44-year-old design without disrupting the recognition equity it had accumulated.
                </p>
                <p className="mt-4 max-w-4xl">
                  For broader brand applications beyond the logo, Pentagram introduced Benton Sans as the primary typeface and Guardian for headline contexts. Benton Sans, derived from the News Gothic family, brings a journalistic authority that aligns with the brand&apos;s positioning as a financial institution of record.
                </p>
              </SectionHeading>
              <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {TYPOGRAPHY_TIMELINE.map((item) => (
                  <div key={item.period} className="rounded-2xl border border-gray-200 p-6">
                    <p className="text-sm font-bold text-[#006FCF]">{item.period}</p>
                    <h3 className="mt-2 text-lg font-semibold text-gray-950">{item.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-gray-600">{item.text}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Historical Evolution */}
            <section aria-labelledby="evolution" className="mb-16 md:mb-24">
              <SectionHeading kicker="04 · Historical Evolution" title="From Guard Dogs to Global Standard" id="evolution">
                <p className="max-w-4xl">
                  From a guard dog atop a locked chest in 1850 to the Pentagram-refined blue box of 2018 — the American Express logo&apos;s evolution spans six eras over 170 years, each building on rather than replacing what came before. The brand has never fully discarded a symbol; it has refined, repurposed, and layered meaning across generations.
                </p>
              </SectionHeading>
              <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {EVOLUTION_MILESTONES.map(([period, text]) => (
                  <li key={period} className="rounded-2xl border border-gray-200 p-5">
                    <p className="text-sm font-bold text-[#006FCF]">{period}</p>
                    <p className="mt-2 text-sm leading-6 text-gray-600">{text}</p>
                  </li>
                ))}
              </ol>
            </section>

            {/* Design Highlights */}
            <section aria-labelledby="design-highlights" className="mb-16 md:mb-24">
              <SectionHeading kicker="05 · Design Highlights" title="Lessons from a Legacy-First Identity" id="design-highlights">
                <p className="max-w-4xl">Five principles explain why the American Express logo has endured for 170 years while remaining visually current. These lessons demonstrate the power of strategic restraint, dual identity architecture, and the deliberate preservation of heritage symbols.</p>
              </SectionHeading>
              <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                {HIGHLIGHTS.map((highlight) => (
                  <div key={highlight.title} className="rounded-2xl border border-gray-200 p-6 transition-all hover:border-[#006FCF]/35 hover:shadow-lg">
                    <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-[#006FCF] to-[#004E8C]" aria-hidden="true"><highlight.icon className="h-5 w-5 text-white" /></div>
                    <h3 className="text-lg font-semibold text-gray-950">{highlight.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-gray-600">{highlight.text}</p>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </article>

        {/* Brand Background */}
        <section aria-labelledby="brand-background" className="border-y border-gray-100 bg-gray-50">
          <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 sm:px-6 md:py-20 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14 lg:px-8">
            <div>
              <SectionHeading kicker="Brand Background" title="From Express Mail to Global Financial Authority" id="brand-background">
                <p>
                  American Express was founded in 1850 in Buffalo, New York, as an express mail business transporting valuables, parcels, and financial documents across the expanding United States. The company pioneered money orders in 1882 and travelers cheques in 1891, establishing its transition from physical transport to financial services. The first American Express charge card was introduced in 1958, a cardboard card that launched the company into the payment card industry.
                </p>
                <p className="mt-4">
                  Today, American Express operates in over 170 countries, serves approximately 140 million cards in force worldwide, and processes over $1.6 trillion in annual transaction volume. The company is distinguished among card networks by its closed-loop model, serving as both card issuer and payment network, which provides richer transaction data and deeper customer relationships. American Express is publicly traded on the New York Stock Exchange under ticker AXP and is a component of the Dow Jones Industrial Average. Berkshire Hathaway, led by Warren Buffett, is the company&apos;s largest shareholder.
                </p>
              </SectionHeading>
              <div className="mt-6 flex flex-wrap gap-3">
                <a href="https://www.americanexpress.com/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-xl bg-[#006FCF] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#004E8C]">
                  Official Website <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
                <a href="https://en.wikipedia.org/wiki/American_Express" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-xl border border-gray-300 bg-white px-4 py-2.5 text-sm font-semibold text-gray-700 transition-colors hover:border-[#006FCF] hover:text-[#006FCF]">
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
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#001a3a] via-[#002b5c] to-[#006FCF] px-6 py-14 text-center md:px-16 md:py-16">
              <div aria-hidden="true" className="absolute -left-20 -top-20 h-64 w-64 rounded-full bg-[#006FCF]/20 blur-3xl" />
              <div aria-hidden="true" className="absolute -bottom-20 -right-10 h-72 w-72 rounded-full bg-[#004E8C]/15 blur-3xl" />
              <div className="relative">
                <ShieldCheck className="mx-auto mb-5 h-10 w-10 text-blue-200" aria-hidden="true" />
                <h2 id="cta" className="text-balance text-2xl font-bold text-white md:text-3xl">Build Trust Through Design</h2>
                <p className="mx-auto mt-4 max-w-2xl text-sm leading-6 text-gray-200 md:text-base">
                  If the American Express logo demonstrates one principle, it is that heritage and modernity are not opposing forces. A brand can refine its visual identity for digital-age clarity while preserving the symbols that carry its emotional legacy. Explore more logo design inspiration, study how leading financial brands balance color, typography, and heritage to communicate credibility, and build your own identity with the same discipline of restraint and purpose.
                </p>
                <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                  <Link href="/tools/logo-analysis" className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 font-semibold text-[#006FCF] shadow-lg transition-all hover:-translate-y-0.5 hover:shadow-xl">Analyze Your Logo <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
                  <Link href="/inspiration/finance" className="inline-flex items-center gap-2 rounded-xl border border-white/40 px-6 py-3 font-semibold text-white transition-colors hover:bg-white/10">Explore Finance Logos</Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Related Links */}
        <section aria-labelledby="related" className="border-t border-gray-100 bg-gray-50">
          <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 md:py-20 lg:px-8">
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#006FCF]">Keep Exploring</p>
            <div className="mb-8 flex items-end justify-between gap-6">
              <h2 id="related" className="text-2xl font-bold tracking-tight text-gray-950 md:text-3xl">Related Logo Design Analyses</h2>
              <Link href="/inspiration/finance" className="hidden items-center gap-1 text-sm font-semibold text-[#006FCF] hover:text-[#004E8C] sm:inline-flex">View all finance logos <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {RELATED_LINKS.map((item) => (
                <Link key={item.name} href={item.href} className="group rounded-2xl border border-gray-200 bg-white p-5 transition-all hover:-translate-y-0.5 hover:border-[#006FCF]/35 hover:shadow-lg">
                  <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50" aria-hidden="true"><Palette className="h-5 w-5 text-[#006FCF]" /></div>
                  <h3 className="font-semibold text-gray-950 transition-colors group-hover:text-[#006FCF]">{item.name} Logo</h3>
                  <p className="mt-2 text-sm leading-6 text-gray-500">{item.note}</p>
                  <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#006FCF]">Read analysis <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" /></span>
                </Link>
              ))}
            </div>

            {/* Authoritative Sources */}
            <div className="mt-12">
              <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-gray-500">Authoritative Sources</p>
              <ul className="grid gap-3 sm:grid-cols-3">
                {EXTERNAL_LINKS.map((link) => (
                  <li key={link.url}>
                    <a href={link.url} target="_blank" rel="noopener noreferrer" className="group flex flex-col rounded-2xl border border-gray-200 bg-white p-4 transition-all hover:border-[#006FCF]/30 hover:shadow-md">
                      <span className="flex items-center gap-2 text-sm font-semibold text-gray-950 group-hover:text-[#006FCF]">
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

import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  ExternalLink,
  Maximize2,
  MonitorSmartphone,
  Palette,
  PenLine,
  ScanSearch,
  Sparkles,
  Type,
} from "lucide-react";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";

const INDUSTRY = "Tech / Productivity Software";
const STYLES = ["Minimalist", "Hand-drawn"];
const COLORS = ["Black", "White"];
const PAGE_URL = "https://logoreview.org/inspiration/tech/notion-logo-design";

const IMG = {
  hero: "/images/inspiration/tech/notion/notion-logo-hero@2x.png",
  heroPng: "/images/inspiration/tech/notion/notion-logo-hero@2x.png",
  evolution: "/images/inspiration/tech/notion/notion-logo-evolution@2x.png",
  evolutionPng: "/images/inspiration/tech/notion/notion-logo-evolution@2x.png",
  scaling: "/images/inspiration/tech/notion/notion-logo-scaling@2x.png",
  scalingPng: "/images/inspiration/tech/notion/notion-logo-scaling@2x.png",
};

const ALT = {
  hero: "Notion logo featuring the iconic hand-drawn N symbol in minimalist black and white design",
  evolution: "Evolution of Notion logo design showing the progression to the current hand-drawn N symbol",
  scaling: "Notion logo scaling demonstration showing how the hand-drawn N maintains clarity at different sizes",
};

const SWATCHES = [
  { color: "#111827", name: "Notion Black", note: "Focus and authority" },
  { color: "#FFFFFF", name: "White", note: "Space and clarity" },
  { color: "#6B7280", name: "Neutral Gray", note: "Structure and support" },
];

const BRAND_FACTS = [
  { label: "Founded", value: "2013 (Maker Group) → 2016 (Notion)" },
  { label: "Founders", value: "Ivan Zhao, Simon Last" },
  { label: "Headquarters", value: "San Francisco, California, USA" },
  { label: "Business", value: "Notes, docs, wikis, project management, and team collaboration" },
];

const HIGHLIGHTS = [
  {
    icon: PenLine,
    title: "A letter, not a picture",
    text: "The mark needs no illustration: one handwritten N carries the whole identity. What the logo refuses to show is as deliberate as what it shows.",
  },
  {
    icon: ScanSearch,
    title: "Legible at any size",
    text: "A single thick stroke survives favicon compression, browser tabs, sidebar tiles, and marketing banners without losing its character.",
  },
  {
    icon: MonitorSmartphone,
    title: "Built for the product it ships in",
    text: "The monochrome tile sits naturally inside app icons, document chrome, dark mode, and mobile interfaces — never competing with user content.",
  },
  {
    icon: Sparkles,
    title: "Distinctive by restraint",
    text: "While competitors layer gradients and glyph systems, Notion lets empty space and one imperfect letter become the memorable part.",
  },
];

const RELATED_LINKS = [
  { name: "Stripe", href: "/inspiration/tech/stripe-logo-design", note: "A disciplined wordmark-led identity" },
  { name: "Zoom", href: "/inspiration/tech/zoom-logo-design", note: "A friendly blue mark built for screens" },
  { name: "Minimalist style", href: "/inspiration/style/minimalist", note: "More brands that prove less is more" },
  { name: "All tech logos", href: "/inspiration/tech", note: "Browse the full technology collection" },
];

function HandDrawnN({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
      <rect width="120" height="120" rx="26" fill="#111827" />
      <path
        d="M 34 28 C 32 52, 33 76, 37 88 L 85 30 C 88 27, 91 29, 90 32 L 83 88 C 82 91, 86 93, 88 90 C 91 86, 91 55, 90 28"
        fill="none"
        stroke="#ffffff"
        strokeWidth="11"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export const metadata: Metadata = {
  title: 'Notion Logo Analysis - Hand-drawn N Identity | Logo Review',
  description: 'Notion logo analysis: the hand-drawn N symbol, minimalist notebook aesthetics, and modern productivity brand identity. Discover why this workspace tool works.',
  keywords: ['notion logo', 'hand-drawn logo', 'minimalist logo', 'productivity app logo', 'notion logo design', 'workspace'],
  alternates: { canonical: PAGE_URL },
  openGraph: {
    type: "article",
    locale: "en_US",
    url: PAGE_URL,
    siteName: "Logo Review",
    title: "Notion Logo Design Analysis - Hand-drawn N Identity",
    description:
      "How one black tile and a hand-written letter N built a calm, confident identity for the world's most flexible workspace tool.",
    images: [{ url: IMG.heroPng, width: 1200, height: 630, alt: ALT.hero }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Notion Logo Design Analysis - Hand-drawn N Identity",
    description: "Why Notion's hand-drawn N, black-and-white restraint, and notebook aesthetics make the mark unforgettable.",
    images: [IMG.heroPng],
  },
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Notion Logo Design Analysis - Hand-drawn N Identity",
  description:
    "Notion logo design: the hand-drawn N symbol, minimalist notebook aesthetics, and modern productivity brand identity.",
  image: [`https://logoreview.org${IMG.heroPng}`],
  author: { "@type": "Organization", name: "Logo Review", url: "https://logoreview.org" },
  publisher: { "@type": "Organization", name: "Logo Review", url: "https://logoreview.org" },
  about: "Notion logo design",
  keywords: "notion logo, hand-drawn logo, minimalist logo, productivity app logo",
  mainEntityOfPage: PAGE_URL,
};

function SectionHeading({ kicker, title, id, children }: { kicker: string; title: string; id: string; children?: ReactNode }) {
  return (
    <div className="mb-6">
      <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#111827]">{kicker}</p>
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
          className="h-auto w-full rounded-2xl border border-gray-200 bg-white shadow-[0_20px_60px_-30px_rgba(17,24,39,0.45)]"
        />
      </picture>
      <figcaption className="mt-3 text-xs leading-5 text-gray-500">{caption}</figcaption>
    </figure>
  );
}

export default function NotionLogoPage() {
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
              <span aria-current="page" className="font-medium text-gray-900">Notion</span>
            </nav>
          </div>
        </div>

        <section className="relative overflow-hidden bg-gradient-to-br from-[#0b0f14] via-[#111827] to-[#374151]">
          <div aria-hidden="true" className="absolute -right-24 -top-28 h-96 w-96 rounded-full bg-white/10 blur-3xl" />
          <div aria-hidden="true" className="absolute -bottom-36 -left-24 h-[30rem] w-[30rem] rounded-full bg-gray-400/20 blur-3xl" />
          <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 md:py-20 lg:px-8 lg:py-24">
            <div className="grid items-center gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:gap-14">
              <div className="text-center lg:text-left">
                <p className="mb-4 text-xs font-semibold uppercase tracking-[0.22em] text-gray-300">Brand identity breakdown</p>
                <h1 className="text-balance text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
                  Notion Logo Design Analysis
                </h1>
                <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-gray-300 lg:mx-0">
                  How one black tile, a hand-written letter N, and radical black-and-white restraint became the quiet symbol of modern productivity.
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
                caption="Original editorial illustration for Logo Review; no official Notion source files are reproduced."
              />
            </div>
          </div>
        </section>

        <section aria-label="Notion brand summary" className="border-b border-gray-100 bg-white">
          <div className="mx-auto max-w-7xl px-4 py-9 sm:px-6 lg:px-8">
            <dl className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div className="rounded-2xl border border-gray-200 bg-gray-50/70 p-5">
                <dt className="text-xs font-semibold uppercase tracking-wider text-gray-500">Industry</dt>
                <dd className="mt-2 text-lg font-semibold text-gray-950">{INDUSTRY}</dd>
                <p className="mt-1 text-sm text-gray-500">Notes, docs, wikis, project management, and AI-powered workspace features</p>
              </div>
              <div className="rounded-2xl border border-gray-200 bg-gray-50/70 p-5">
                <dt className="text-xs font-semibold uppercase tracking-wider text-gray-500">Style</dt>
                <dd className="mt-2 flex flex-wrap gap-2">
                  {STYLES.map((style) => <span key={style} className="rounded-full bg-[#111827]/10 px-3 py-1 text-sm font-medium text-[#111827]">{style}</span>)}
                </dd>
                <p className="mt-2 text-sm text-gray-500">A hand-made mark in a category dominated by polished geometry</p>
              </div>
              <div className="rounded-2xl border border-gray-200 bg-gray-50/70 p-5">
                <dt className="text-xs font-semibold uppercase tracking-wider text-gray-500">Color</dt>
                <dd className="mt-2 flex items-center gap-2">
                  <span className="h-5 w-5 rounded-full bg-[#111827] ring-2 ring-white" aria-hidden="true" />
                  <span className="h-5 w-5 rounded-full border border-gray-200 bg-white ring-2 ring-white" aria-hidden="true" />
                  <span className="ml-1 text-sm font-medium text-gray-900">Black · White</span>
                </dd>
                <p className="mt-2 text-sm text-gray-500">A monochrome palette that lets user content provide the color</p>
              </div>
            </dl>
          </div>
        </section>

        <article className="bg-white">
          <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 md:py-20 lg:px-8">
            <section aria-labelledby="design-philosophy" className="mb-16 md:mb-24">
              <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
                <div>
                  <SectionHeading kicker="01 · Design Philosophy" title="A hand-written letter in a digital category" id="design-philosophy">
                    <p>
                      Notion&apos;s logo makes an unusual bet for a software company: it uses a letter that looks hand-drawn, not engineered. The black rounded tile holds a single white N whose strokes are deliberately imperfect — slightly uneven weight, a casual diagonal, a human touch. Where most productivity tools reach for geometric symbols or abstract glyphs, Notion reaches for something closer to a note you might jot in a margin.
                    </p>
                    <p className="mt-4">
                      That choice is the brand philosophy in miniature. Notion builds flexible workspaces — notes, wikis, databases, projects — and its mark behaves like one of its own documents: a plain canvas with one hand-made mark on it. The imperfection is not a flaw; it is the point. It signals that the tool is made for people, that structure can feel personal, and that a blank page is an invitation rather than a constraint.
                    </p>
                    <p className="mt-4">
                      The tile itself echoes the notebook aesthetic: a dark frame, a light mark, nothing else. In a category crowded with colorful, animated, gradient-rich branding, the logo&apos;s stillness becomes its most distinctive feature. It looks like something you could draw — which is precisely why it feels approachable.
                    </p>
                  </SectionHeading>
                </div>
                <div className="rounded-3xl border border-gray-200 bg-gradient-to-br from-gray-50 via-white to-gray-100 p-8 md:p-12">
                  <HandDrawnN className="mx-auto h-56 w-56 md:h-72 md:w-72" />
                  <p className="mt-6 text-center text-sm leading-6 text-gray-600">A black tile, a white N, and nothing else — the whole identity fits in one hand.</p>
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
                  <SectionHeading kicker="02 · Color Psychology" title="Black and white as a statement of focus" id="color-psychology">
                    <p>
                      Notion&apos;s palette is almost aggressively simple: black, white, and a few grays. In a SaaS landscape that treats color as a personality shortcut, that restraint reads as confidence. Black communicates authority and focus; white communicates space and clarity. Together they make the brand feel calm, professional, and — crucially — quiet.
                    </p>
                    <p className="mt-4">
                      The monochrome approach also solves a practical problem beautifully: Notion is a canvas for user content. If the brand were loud, it would compete with the notes, tables, and pages people create inside it. By withdrawing to black and white, the identity never fights the product. The user&apos;s own colors — highlighters, tags, cover images, charts — become the emotional layer, while the brand stays a neutral, dependable frame.
                    </p>
                    <p className="mt-4">
                      This is color psychology in reverse: instead of using color to persuade, Notion uses its absence to signal seriousness and trust. The mark works equally well on light backgrounds, dark mode, printed docs, and app icons because it never depends on a particular hue. That durability is a quiet superpower.
                    </p>
                  </SectionHeading>
                </div>
              </div>
            </section>

            <section aria-labelledby="typography" className="mb-16 md:mb-24">
              <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
                <div>
                  <SectionHeading kicker="03 · Typography Choice" title="The imperfect letter that does the heavy lifting" id="typography">
                    <p>
                      The wordmark &quot;Notion&quot; is set in clean, geometric sans-serif lettering — tidy, legible, professional. But the logo&apos;s real typographic signature is the N: a hand-drawn letterform with uneven strokes, a relaxed diagonal, and slightly rounded terminals. It reads like handwriting captured mid-thought, not type rendered by a machine.
                    </p>
                    <p className="mt-4">
                      That contrast is the clever part. The disciplined wordmark establishes trust and precision, while the loose, human N adds warmth and personality. One system, two voices: the rational platform and the creative workspace. This pairing lets Notion feel simultaneously dependable and expressive — exactly the tone a flexible productivity tool needs.
                    </p>
                    <p className="mt-4">
                      The hand-drawn style also scales emotionally. Handwriting is universal, intimate, and unpretentious. It lowers the barrier between a piece of software and the person using it. In a world of perfect vector geometry, a slightly imperfect letter is a memorable act of rebellion.
                    </p>
                  </SectionHeading>
                </div>
                <div className="rounded-3xl border border-gray-200 bg-gray-50/70 p-8 md:p-10">
                  <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-[#111827]" aria-hidden="true"><Type className="h-6 w-6 text-white" /></div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">Symbol character</p>
                  <HandDrawnN className="mt-3 h-24 w-24" />
                  <div className="my-7 h-px bg-gray-200" />
                  <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">Wordmark style</p>
                  <p className="mt-2 text-4xl font-bold tracking-[-0.04em] text-[#111827] sm:text-5xl">Notion</p>
                  <p className="mt-2 text-sm leading-6 text-gray-500">Geometric sans wordmark + hand-drawn symbol: precision on the surface, humanity at the core.</p>
                </div>
              </div>
            </section>

            <section aria-labelledby="evolution" className="mb-16 md:mb-24">
              <SectionHeading kicker="04 · Historical Evolution" title="From experiments to a single confident letter" id="evolution">
                <p className="max-w-4xl">Notion&apos;s visual history is a story of reduction. The product began as Maker Group in 2013 — an experiment in browser-based productivity — and relaunched as Notion in 2016. Since then, the identity has steadily shed decoration and converged on one idea: a hand-drawn N on a dark tile.</p>
              </SectionHeading>
              <EditorialImage
                svg={IMG.evolution}
                png={IMG.evolutionPng}
                alt={ALT.evolution}
                width={800}
                height={400}
                caption="Editorial reconstruction of key identity phases based on public brand-history references; not an official Notion asset."
                className="mt-8"
              />
              <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {[
                  ["2013–2016", "Maker Group experiments with browser-based productivity; identity is wordmark-led with no standalone symbol."],
                  ["2016–2018", "Notion launches to the public. The hand-drawn N debuts as the app icon and begins building recognition."],
                  ["2018–2020", "The N settles into a rounded black tile. The mark sheds the last traces of decoration and becomes the signature."],
                  ["Today", "A bold black tile and a single white hand-written N. One letter, maximum restraint, instant recognition."],
                ].map(([period, text]) => (
                  <li key={period} className="rounded-2xl border border-gray-200 p-5">
                    <p className="text-sm font-bold text-[#111827]">{period}</p>
                    <p className="mt-2 text-sm leading-6 text-gray-600">{text}</p>
                  </li>
                ))}
              </ol>
            </section>

            <section aria-labelledby="design-highlights" className="mb-16 md:mb-24">
              <div className="grid items-center gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
                <div>
                  <SectionHeading kicker="05 · Design Highlights" title="Recognition without a single complex shape" id="design-highlights">
                    <p>
                      The greatest design achievement of the Notion logo is that it needs no illustration, no mascot, and no elaborate geometry. One hand-drawn letter on a black tile is enough. That simplicity pays off in every environment where the brand lives.
                    </p>
                    <ul className="mt-6 space-y-3">
                      {["One stroke survives favicon compression and tiny app grids", "Black-and-white works in light mode, dark mode, print, and signage", "The mark is easy to remember because it is easy to describe — an N on a black square", "It never competes with the user content it frames, so it stays fresh for decades"].map((item) => (
                        <li key={item} className="flex items-start gap-3 text-sm leading-6 text-gray-700">
                          <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#111827]/10" aria-hidden="true"><Check className="h-3.5 w-3.5 text-[#111827]" /></span>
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
                  width={800}
                  height={400}
                  caption="An original editorial scaling study, showing category-inspired geometry rather than official artwork."
                />
              </div>
              <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2">
                {HIGHLIGHTS.map((highlight) => (
                  <div key={highlight.title} className="rounded-2xl border border-gray-200 p-6 transition-all hover:border-[#111827]/35 hover:shadow-lg">
                    <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-[#111827] to-[#374151]" aria-hidden="true"><highlight.icon className="h-5 w-5 text-white" /></div>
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
              <SectionHeading kicker="Brand Background" title="From a shared notebook to a workplace operating system" id="brand-background">
                <p>
                  Notion began in 2013 as Maker Group, an experiment by Ivan Zhao and Simon Last in building browser-based productivity software. The product relaunched under the Notion name in 2016 and quickly became known for a radically flexible approach: instead of forcing users into rigid structures, it lets teams assemble notes, docs, wikis, and databases into the exact workspace they need.
                </p>
                <p className="mt-4">
                  Headquartered in San Francisco, Notion grew into a beloved productivity platform used by millions of people — from solo students to large enterprises. Its logo has grown with it, staying true to the founding idea that a tool should feel personal. The hand-drawn N still carries that origin story: something made by people, for people, one mark at a time.
                </p>
              </SectionHeading>
              <div className="mt-6 flex flex-wrap gap-3">
                <a href="https://www.notion.so/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-xl bg-[#111827] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-black">
                  Notion Homepage <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
                <a href="https://www.notion.so/about" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-xl border border-gray-300 bg-white px-4 py-2.5 text-sm font-semibold text-gray-700 transition-colors hover:border-[#111827] hover:text-[#111827]">
                  Notion About <ExternalLink className="h-4 w-4" aria-hidden="true" />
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
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#0b0f14] via-[#111827] to-[#374151] px-6 py-14 text-center md:px-16 md:py-16">
              <div aria-hidden="true" className="absolute -left-20 -top-20 h-64 w-64 rounded-full bg-white/10 blur-3xl" />
              <div aria-hidden="true" className="absolute -bottom-20 -right-10 h-72 w-72 rounded-full bg-gray-400/20 blur-3xl" />
              <div className="relative">
                <Maximize2 className="mx-auto mb-5 h-10 w-10 text-gray-300" aria-hidden="true" />
                <h2 id="cta" className="text-balance text-2xl font-bold text-white md:text-3xl">Want a logo that stands out like Notion&apos;s hand-drawn identity?</h2>
                <p className="mx-auto mt-4 max-w-2xl text-sm leading-6 text-gray-300 md:text-base">Create your own minimalist brand symbol today — or keep exploring how leading tech brands turn a single bold idea into lasting recognition.</p>
                <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                  <Link href="/tools/logo-analysis" className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 font-semibold text-[#111827] shadow-lg transition-all hover:-translate-y-0.5 hover:shadow-xl">Create Your Logo <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
                  <Link href="/inspiration/tech" className="inline-flex items-center gap-2 rounded-xl border border-white/40 px-6 py-3 font-semibold text-white transition-colors hover:bg-white/10">Explore Tech Logos</Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section aria-labelledby="related" className="border-t border-gray-100 bg-gray-50">
          <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 md:py-20 lg:px-8">
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#111827]">Keep Exploring</p>
            <div className="mb-8 flex items-end justify-between gap-6">
              <h2 id="related" className="text-2xl font-bold tracking-tight text-gray-950 md:text-3xl">Related Logo Design Analyses</h2>
              <Link href="/inspiration/tech" className="hidden items-center gap-1 text-sm font-semibold text-[#111827] hover:text-black sm:inline-flex">View all tech logos <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {RELATED_LINKS.map((item) => (
                <Link key={item.name} href={item.href} className="group rounded-2xl border border-gray-200 bg-white p-5 transition-all hover:-translate-y-0.5 hover:border-[#111827]/35 hover:shadow-lg">
                  <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-gray-100" aria-hidden="true"><Palette className="h-5 w-5 text-[#111827]" /></div>
                  <h3 className="font-semibold text-gray-950 transition-colors group-hover:text-[#111827]">{item.name}</h3>
                  <p className="mt-2 text-sm leading-6 text-gray-500">{item.note}</p>
                  <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#111827]">Read analysis <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" /></span>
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

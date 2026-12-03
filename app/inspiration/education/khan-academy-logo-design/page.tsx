import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ExternalLink,
  Hexagon,
  History,
  Maximize2,
  Palette,
  ScanSearch,
  Sparkles,
  Type,
  Users,
  Zap,
  Globe,
  Leaf,
  GraduationCap,
  BookOpen,
  Sprout,
  Eye,
  Target,
  Heart,
} from "lucide-react";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";

const INDUSTRY = "Education / Online Learning";
const STYLES = ["Modern", "Minimalist"];
const COLORS = ["Green", "White"];
const PAGE_URL = "https://logoreview.org/inspiration/education/khan-academy-logo-design";

const IMG = {
  hero: "/images/inspiration/education/khan-academy/khan-academy-logo-hero.png",
  heroPng: "/images/inspiration/education/khan-academy/khan-academy-logo-hero.png",
};

const ALT = {
  hero: "Expert logo design analysis illustration featuring Khan Academy brand identity with green leaf symbol, educational knowledge concepts, minimalist geometric design elements, academic learning motifs, and clean green color palette representing accessible education for all",
};

const SWATCHES = [
  { color: "#14BF96", name: "Strategic Teal", note: "Blue's credibility with green's growth — positioned between institutional authority and approachable warmth" },
  { color: "#1A2332", name: "Academic Navy", note: "Typographic gravitas, grounding the playful symbol with institutional weight and seriousness of purpose" },
  { color: "#FFFFFF", name: "Negative Space White", note: "Clarity and dual-interpretation canvas — the same shape reads as leaf, student, or both depending on the viewer" },
];

const BRAND_FACTS = [
  { label: "Founded", value: "2008 — By Salman Amin Khan, former hedge fund analyst turned educator" },
  { label: "Current Logo", value: "2018 — Internal design team + external consultancy collaboration" },
  { label: "Scale", value: "180M+ registered users across 190 countries in 50+ languages" },
  { label: "Organization Type", value: "Nonprofit — philanthropically funded, all content free for learners and teachers" },
];

const HIGHLIGHTS = [
  {
    icon: Maximize2,
    title: "Strategic Simplification Amplifies Meaning",
    text: "Each redesign removed elements — the hand, then the tree, then the literal leaf rendering — and what remained became more potent, not less. The current symbol carries more meaning in its negative space than the original hand-tree carried in its explicit imagery.",
  },
  {
    icon: Hexagon,
    title: "Hexagonal Frame Provides Context",
    text: "The standalone leaf was contextually ambiguous — a green leaf could represent agriculture, sustainability, or a grocery store. The hexagon anchors the symbol in a specific domain: mathematics, structure, knowledge. It transforms an organic metaphor into an intellectual one without losing warmth.",
  },
  {
    icon: Palette,
    title: "Color Discipline Builds Recognition",
    text: "Khan Academy committed to a single teal hue across every touchpoint rather than adopting the multicolor palette common in education platforms. When a learner sees that specific shade, they think of Khan Academy before reading the wordmark. Color consistency becomes visual capital no campaign can replicate.",
  },
  {
    icon: Eye,
    title: "Dual-Interpretation Symbol Rewards Attention",
    text: "A child sees a leaf and feels encouraged. An adult sees a student hunched over a book and feels purpose. A designer sees negative space used with surgical precision. The logo works at every level of literacy — precisely what an education platform serving ages five to eighty-five needs.",
  },
  {
    icon: Globe,
    title: "Cultural Universality as Operational Strategy",
    text: "A leaf requires no translation. For an organization operating in over 50 languages across 190 countries, that universality is not an aesthetic preference — it is an operational necessity. The core metaphor has never wavered through three redesigns.",
  },
  {
    icon: Zap,
    title: "Negative Space as Active Communication",
    text: "The white symbol inside the hexagon actively encodes the organization's two core values: growth (the leaf) and learning (the student). What you leave out can carry as much meaning as what you put in — a masterclass in restraint that few education brands execute this successfully.",
  },
];

const EVOLUTION_MILESTONES = [
  ["2007–2010", "The Text Era. The earliest Khan Academy identity was purely typographic. \"KHAN\" appeared in bold uppercase with \"ACADEMY\" beneath in lighter weight, separated by a horizontal line. A startup with no design budget, focused entirely on content. No symbol, no metaphor, no color beyond black and white."],
  ["2010–2012", "The Hand-Tree. With philanthropic backing from the Gates Foundation and Google, Khan Academy acquired its first iconic symbol: a brown hand with green leaves blooming from the fingertips. Emotionally resonant but technically problematic — intricate curves were difficult to scale for mobile icons and favicons."],
  ["2012–2018", "The Single Leaf. The brand simplified dramatically. The hand-tree was reduced to a single green leaf beside a unified \"KHAN ACADEMY\" wordmark. Flat design at its purest — one color, one shape, one idea. The leaf became synonymous with the badges and energy points students earned on the platform."],
  ["2018–Present", "The Hexagonal Leaf. The current logo: a teal hexagon containing a white stylized symbol with dual interpretation — sprouting plant and studying student. The hexagon references a fundamental building block in mathematics, nature, and art. The palette shifted from vibrant green to strategic teal."],
];

const TYPOGRAPHY_TIMELINE = [
  {
    period: "Pre-2010",
    title: "Utilitarian Bold Caps",
    text: "The earliest identity used bold uppercase lettering — \"KHAN\" stacked above \"ACADEMY\" with a horizontal divider. No typeface consideration beyond legibility. The design communicated exactly what the organization was: a no-frills educational resource built by a single tutor.",
  },
  {
    period: "2010–2018",
    title: "Transitional Wordmark",
    text: "As Khan Academy gained institutional backing, the wordmark unified into a single horizontal line at consistent character height. The transition from stacked to inline layout signaled professionalization — a resource growing into a platform. The leaf symbol sat to the left, creating a balanced lockup.",
  },
  {
    period: "2018–Present",
    title: "Lato Humanist Sans-Serif",
    text: "The current wordmark uses Lato, a humanist sans-serif by Łukasz Dziedzic. Title case signals accessibility over authority. Rounded letterforms feel open and inviting, reducing intimidation for a struggling learner. Lato extends throughout the platform interface, creating visual continuity between brand and experience.",
  },
];

const RELATED_LINKS = [
  { name: "Education Logo Design", href: "/inspiration/education", note: "Explore more logos from the education and online learning sector — see how leading brands use visual identity to communicate pedagogy" },
  { name: "Minimalist Logo Design", href: "/inspiration/style/minimalist", note: "See how other brands use simplicity and negative space to communicate complex ideas with economy and precision" },
  { name: "Green Logo Design", href: "/inspiration/color/green", note: "Discover how green and teal colors convey growth, renewal, and accessibility across industries beyond education" },
  { name: "Notion Logo Design", href: "/inspiration/tech/notion-logo-design", note: "Compare how another modern, minimalist brand uses geometric forms and clean typography to build recognition in tech" },
  { name: "Spotify Logo Analysis", href: "/inspiration/tech/spotify-logo-analysis", note: "Study how another green-forward brand uses color and circular geometry to signal accessibility and universal appeal" },
];

const EXTERNAL_LINKS = [
  { name: "Khan Academy Official Blog: Have You Seen Our New Look?", url: "https://blog.khanacademy.org/have-you-seen-our-new-look/", note: "Official announcement of the 2018 logo redesign with design rationale from the Khan Academy team" },
  { name: "Khan Academy Brand Identity", url: "https://brand.khanacademy.org/", note: "Official brand guidelines and visual identity system — the authoritative source for color, typography, and logo usage" },
  { name: "Khan Academy Community Forum: New Logo Update", url: "https://support.khanacademy.org/hc/en-us/community/posts/360018195071-Update-Khan-Academy-has-a-new-logo", note: "Official community discussion thread with design team context and user reactions to the 2018 redesign" },
];

const SEO_TITLE = "Khan Academy Logo Design Analysis - Simple Leaf, Big Mission";
const SEO_DESCRIPTION =
  "Khan Academy logo design analysis: discover how a minimalist teal hexagon containing a dual-interpretation leaf-and-student symbol communicates universal learning. Explore the color psychology behind the shift from vibrant green to strategic teal, the Lato typography choice, and the three radical simplifications from hand-tree to hexagonal leaf.";

export const metadata: Metadata = {
  title: SEO_TITLE,
  description: SEO_DESCRIPTION,
  keywords: ['khan academy logo', 'leaf logo', 'green logo', 'teal logo', 'education logo', 'online learning logo', 'khan academy logo design', 'khan academy logo history', 'hexagon logo', 'minimalist logo design', 'lato typeface', 'salman khan logo'],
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
  about: "Khan Academy logo design",
  keywords: "khan academy logo, leaf logo, green logo, teal logo, education logo, online learning logo, khan academy logo design, khan academy logo history, hexagon logo, minimalist logo design, lato typeface, salman khan logo",
  mainEntityOfPage: PAGE_URL,
};

function SectionHeading({ kicker, title, id, children }: { kicker: string; title: string; id: string; children?: ReactNode }) {
  return (
    <div className="mb-6">
      <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#14BF96]">{kicker}</p>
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
          className="h-auto w-full rounded-2xl border border-teal-100 bg-white shadow-[0_20px_60px_-30px_rgba(20,191,150,0.35)]"
        />
      </picture>
      <figcaption className="mt-3 text-xs leading-5 text-gray-500">{caption}</figcaption>
    </figure>
  );
}

export default function KhanAcademyLogoPage() {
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
              <span aria-current="page" className="font-medium text-gray-900">Khan Academy</span>
            </nav>
          </div>
        </div>

        {/* Hero Section */}
        <section className="relative overflow-hidden bg-gradient-to-br from-[#0a1f1a] via-[#0d2920] to-[#14BF96]">
          <div aria-hidden="true" className="absolute -right-24 -top-28 h-96 w-96 rounded-full bg-[#14BF96]/30 blur-3xl" />
          <div aria-hidden="true" className="absolute -bottom-36 -left-24 h-[30rem] w-[30rem] rounded-full bg-[#2DD4BF]/20 blur-3xl" />
          <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 md:py-20 lg:px-8 lg:py-24">
            <div className="grid items-center gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:gap-14">
              <div className="text-center lg:text-left">
                <p className="mb-4 text-xs font-semibold uppercase tracking-[0.22em] text-teal-200">Brand identity breakdown</p>
                <h1 className="text-balance text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
                  Khan Academy Logo Analysis: Simple Leaf, Big Mission
                </h1>
                <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-gray-200 lg:mx-0">
                  How a minimalist teal hexagon — containing a white symbol that reads as both a sprouting leaf and a studying student — encodes an entire educational philosophy in negative space, and why three radical simplifications led to the most meaningful version yet.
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
                alt={ALT.hero}
                width={800}
                height={400}
                priority
                caption="Original editorial illustration for Logo Review; no official Khan Academy source files or third-party screenshots are reproduced."
              />
            </div>
          </div>
        </section>

        {/* Brand Summary */}
        <section aria-label="Khan Academy brand summary" className="border-b border-gray-100 bg-white">
          <div className="mx-auto max-w-7xl px-4 py-9 sm:px-6 lg:px-8">
            <dl className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div className="rounded-2xl border border-gray-200 bg-gray-50/70 p-5">
                <dt className="text-xs font-semibold uppercase tracking-wider text-gray-500">Industry</dt>
                <dd className="mt-2 text-lg font-semibold text-gray-950">{INDUSTRY}</dd>
                <p className="mt-1 text-sm text-gray-500">Nonprofit learning platform serving 180M+ users globally</p>
              </div>
              <div className="rounded-2xl border border-gray-200 bg-gray-50/70 p-5">
                <dt className="text-xs font-semibold uppercase tracking-wider text-gray-500">Style</dt>
                <dd className="mt-2 flex flex-wrap gap-2">
                  {STYLES.map((style) => <span key={style} className="rounded-full bg-[#14BF96]/15 px-3 py-1 text-sm font-medium text-[#14BF96]">{style}</span>)}
                </dd>
                <p className="mt-2 text-sm text-gray-500">Three redesigns, each simpler than the last</p>
              </div>
              <div className="rounded-2xl border border-gray-200 bg-gray-50/70 p-5">
                <dt className="text-xs font-semibold uppercase tracking-wider text-gray-500">Color</dt>
                <dd className="mt-2 flex items-center gap-2">
                  <span className="h-5 w-5 rounded-full bg-[#14BF96] ring-2 ring-white" aria-hidden="true" />
                  <span className="ml-1 text-sm font-medium text-gray-900">Strategic Teal</span>
                </dd>
                <p className="mt-2 text-sm text-gray-500">Blue's trust meets green's growth — a distinctive education brand color</p>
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
                  <SectionHeading kicker="01 · Design Philosophy" title="One Leaf, A Universal Language" id="design-philosophy">
                    <p>
                      When Salman Khan began tutoring his cousin in mathematics over Yahoo Doodle in 2004, there was no logo — just a man, a screen, and a commitment to making knowledge accessible. The visual identity that would eventually represent that mission underwent three radical transformations, each stripping away complexity to arrive at a simpler, more universal statement. The current Khan Academy logo — a teal hexagon containing a white stylized symbol — is the culmination of that journey toward minimalism with meaning.
                    </p>
                    <p className="mt-4">
                      The symbol inside the hexagon is deliberately ambiguous. At first glance, it reads as two leaves sprouting from a seed, a direct descendant of the leaf motif Khan Academy has carried since 2012. Look again, and the circle at the top becomes a head, the leaves become arms, and the shape transforms into a student hunched over an open book. This dual interpretation is not accidental. It encodes the organization's two core values: growth and learning.
                    </p>
                    <p className="mt-4">
                      The decision to retain the leaf through every redesign reveals a brand that understands the power of consistency. While the container changed from a hand-tree to a standalone leaf to a hexagonal frame, the core metaphor never wavered. A leaf is universally understood across cultures and languages. It requires no translation. For an organization operating in over 50 languages across 190 countries, that universality is not an aesthetic preference — it is an operational necessity.
                    </p>
                  </SectionHeading>
                </div>
                <div className="rounded-3xl border border-gray-200 bg-gray-50/70 p-8 md:p-10">
                  <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-[#14BF96]" aria-hidden="true"><Leaf className="h-6 w-6 text-white" /></div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">Logo Type</p>
                  <p className="mt-2 text-4xl font-bold text-[#14BF96]">Dual-Interpretation Symbol</p>
                  <p className="mt-1 text-sm text-gray-600">Hexagon containing a leaf-and-student motif in negative space</p>
                  <div className="my-7 h-px bg-gray-200" />
                  <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">Core Metaphor</p>
                  <p className="mt-2 text-lg font-semibold text-gray-900">Growth + Learning</p>
                  <p className="mt-2 text-sm leading-6 text-gray-500">The leaf represents personal development; the student represents the human element. Both values encoded in a single shape.</p>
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
                  <SectionHeading kicker="02 · Color Psychology" title="From Vibrant Green to Strategic Teal" id="color-strategy">
                    <p>
                      The original Khan Academy leaf was a vibrant, saturated green — the color of fresh foliage, evoking immediate associations with growth, renewal, and vitality. Green carries deep psychological resonance in educational contexts: it signals permission to begin, the safety of a starting line, the promise that something small will become something substantial.
                    </p>
                    <p className="mt-4">
                      The 2018 redesign shifted the palette to teal — a specific blend of blue and green that occupies a strategic middle ground. Pure blue communicates trust, stability, and institutional authority. Pure green communicates growth, nature, and youth. Teal borrows from both. It carries enough blue to signal credibility and seriousness of purpose, distancing Khan Academy from the juvenile bright greens of children's apps. Yet it retains enough green to feel warm, organic, and approachable.
                    </p>
                    <p className="mt-4">
                      This color choice also differentiates Khan Academy from competitors. Coursera uses blue. Duolingo uses green. edX uses red. By claiming teal, Khan Academy occupies a distinctive position in the education brand landscape — neither purely academic nor purely playful, but something that bridges both worlds.
                    </p>
                  </SectionHeading>
                </div>
              </div>
            </section>

            {/* Typography */}
            <section aria-labelledby="typography" className="mb-16 md:mb-24">
              <SectionHeading kicker="03 · Typography" title="Lato and the Architecture of Approachability" id="typography">
                <p className="max-w-4xl">
                  Khan Academy uses Lato, a humanist sans-serif typeface designed by Łukasz Dziedzic in 2010. Humanist sans-serifs derive their proportions from classical inscriptional lettering — the same tradition that produced Roman monumental capitals. This gives Lato a warmth and readability that geometric sans-serifs like Futura or Helvetica cannot match. The rounded letterforms feel open and inviting, reducing the intimidation factor for a struggling learner encountering algebra for the first time.
                </p>
              </SectionHeading>
              <div className="mt-8 grid gap-4 sm:grid-cols-3">
                {TYPOGRAPHY_TIMELINE.map((item) => (
                  <div key={item.period} className="rounded-2xl border border-gray-200 p-6">
                    <p className="text-sm font-bold text-[#14BF96]">{item.period}</p>
                    <h3 className="mt-2 text-lg font-semibold text-gray-950">{item.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-gray-600">{item.text}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Historical Evolution */}
            <section aria-labelledby="evolution" className="mb-16 md:mb-24">
              <SectionHeading kicker="04 · Historical Evolution" title="From Hand-Tree to Hexagon" id="evolution">
                <p className="max-w-4xl">
                  The Khan Academy logo has undergone three radical transformations in fifteen years. Each redesign stripped away complexity — from an intricate hand-tree to a single leaf to an abstract geometric frame — and each time, what remained carried more meaning, not less. This is the story of a brand that discovered the power of subtraction.
                </p>
              </SectionHeading>
              <ol className="mt-8 grid gap-4 sm:grid-cols-2">
                {EVOLUTION_MILESTONES.map(([period, text]) => (
                  <li key={period} className="rounded-2xl border border-gray-200 p-5">
                    <p className="text-sm font-bold text-[#14BF96]">{period}</p>
                    <p className="mt-2 text-sm leading-6 text-gray-600">{text}</p>
                  </li>
                ))}
              </ol>
            </section>

            {/* Design Highlights */}
            <section aria-labelledby="design-highlights" className="mb-16 md:mb-24">
              <SectionHeading kicker="05 · Design Highlights" title="Minimalism as Mission" id="design-highlights">
                <p className="max-w-4xl">Six principles explain why the Khan Academy logo has grown more meaningful with each simplification — lessons that any education brand should study.</p>
              </SectionHeading>
              <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                {HIGHLIGHTS.map((highlight) => (
                  <div key={highlight.title} className="rounded-2xl border border-gray-200 p-6 transition-all hover:border-[#14BF96]/35 hover:shadow-lg">
                    <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-[#14BF96] to-[#2DD4BF]" aria-hidden="true"><highlight.icon className="h-5 w-5 text-white" /></div>
                    <h3 className="text-lg font-semibold text-gray-950">{highlight.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-gray-600">{highlight.text}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Hexagon Geometry Visualization */}
            <section aria-labelledby="geometry" className="mb-16 md:mb-24">
              <SectionHeading kicker="06 · Symbol Geometry" title="The Architecture of the Hexagon" id="geometry">
                <p className="max-w-4xl">
                  The Khan Academy symbol is a study in layered meaning. A teal hexagon — referencing a fundamental building block in mathematics, nature, and art — contains a white shape that simultaneously reads as a sprouting leaf and a studying student. The dual interpretation is not a coincidence but a deliberate encoding of the organization's two core values: growth and learning.
                </p>
              </SectionHeading>
              <div className="mt-8 grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
                {/* Hexagon visualization */}
                <div className="flex items-center justify-center rounded-3xl border border-gray-200 bg-gradient-to-br from-[#0a1f1a] to-[#0d2920] p-12">
                  <div className="relative h-52 w-52">
                    <svg viewBox="0 0 200 200" className="h-52 w-52" aria-label="Khan Academy hexagon symbol geometric decomposition showing teal hexagon containing white dual-interpretation leaf and student motif">
                      {/* Hexagon container */}
                      <polygon points="100,20 169,60 169,140 100,180 31,140 31,60" fill="#14BF96" />
                      {/* Inner hexagon border for depth */}
                      <polygon points="100,32 157,65 157,135 100,168 43,135 43,65" fill="none" stroke="#0d2920" strokeWidth="1" opacity="0.3" />

                      {/* White symbol: dual leaf/student interpretation */}
                      {/* Top circle — seed / head */}
                      <circle cx="100" cy="66" r="14" fill="white" />

                      {/* Left leaf / left arm */}
                      <path d="M 100 80 Q 84 84 76 108 Q 72 124 80 130 Q 92 122 100 80" fill="white" />

                      {/* Right leaf / right arm */}
                      <path d="M 100 80 Q 116 84 124 108 Q 128 124 120 130 Q 108 122 100 80" fill="white" />

                      {/* Center line — suggests book spine / plant stem */}
                      <line x1="100" y1="80" x2="100" y2="132" stroke="#14BF96" strokeWidth="1.5" opacity="0.25" />

                      {/* Annotation lines (decorative) */}
                      <line x1="100" y1="52" x2="100" y2="40" stroke="white" strokeWidth="0.5" opacity="0.3" strokeDasharray="2,2" />
                      <line x1="76" y1="108" x2="55" y2="100" stroke="white" strokeWidth="0.5" opacity="0.3" strokeDasharray="2,2" />
                      <line x1="124" y1="108" x2="145" y2="100" stroke="white" strokeWidth="0.5" opacity="0.3" strokeDasharray="2,2" />
                    </svg>
                  </div>
                </div>
                <div>
                  <div className="space-y-4">
                    <div className="flex items-start gap-3">
                      <span className="mt-0.5 flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-[#14BF96] text-xs font-bold text-white">1</span>
                      <div>
                        <p className="font-semibold text-gray-950">Hexagonal Frame</p>
                        <p className="text-sm text-gray-600">The hexagon references a fundamental building block in mathematics, nature, and art — honeycomb structures, molecular geometry, crystalline patterns. It anchors an organic metaphor in an intellectual domain.</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <span className="mt-0.5 flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-[#14BF96] text-xs font-bold text-white">2</span>
                      <div>
                        <p className="font-semibold text-gray-950">Dual-Interpretation Symbol</p>
                        <p className="text-sm text-gray-600">The white shape reads as a sprouting leaf (growth mindset) or a student hunched over a book (human learning). Two core values encoded in a single form through negative space.</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <span className="mt-0.5 flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-[#14BF96] text-xs font-bold text-white">3</span>
                      <div>
                        <p className="font-semibold text-gray-950">Strategic Teal</p>
                        <p className="text-sm text-gray-600">The specific blend of blue and green signals credibility without coldness, growth without juvenility. It differentiates Khan Academy from Coursera (blue), Duolingo (green), and edX (red).</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <span className="mt-0.5 flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-[#14BF96] text-xs font-bold text-white">4</span>
                      <div>
                        <p className="font-semibold text-gray-950">Universal Scalability</p>
                        <p className="text-sm text-gray-600">The geometric simplicity ensures the mark scales cleanly from a 16-pixel browser favicon to a billboard-sized conference banner, with no loss of recognition across any language or culture.</p>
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
              <SectionHeading kicker="Brand Background" title="A Tutor's Side Project, A Global Mission" id="brand-background">
                <p>
                  Khan Academy was founded in 2008 by Salman Amin Khan, a former hedge fund analyst who began creating tutorial videos for his cousin in 2004. When other students discovered the YouTube videos and began using them en masse, Khan quit his finance job in 2009 to build the platform full-time, with early support from the Bill &amp; Melinda Gates Foundation and Google.
                </p>
                <p className="mt-4">
                  Headquartered in Mountain View, California, Khan Academy is a nonprofit organization dedicated to providing free, world-class education for anyone, anywhere. The platform serves over 180 million registered users across 190 countries, offering practice exercises, instructional videos, and personalized learning dashboards covering mathematics, sciences, humanities, computing, economics, and test preparation. In 2015, Khan Academy became the official SAT preparation partner of the College Board. In 2023, the organization launched Khanmigo, an AI-powered tutor built on GPT-4, extending its mission into the era of artificial intelligence.
                </p>
              </SectionHeading>
              <div className="mt-6 flex flex-wrap gap-3">
                <a href="https://www.khanacademy.org/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-xl bg-[#14BF96] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#11a07e]">
                  Official Website <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
                <a href="https://en.wikipedia.org/wiki/Khan_Academy" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-xl border border-gray-300 bg-white px-4 py-2.5 text-sm font-semibold text-gray-700 transition-colors hover:border-[#14BF96] hover:text-[#14BF96]">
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
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#0a1f1a] via-[#0d2920] to-[#14BF96] px-6 py-14 text-center md:px-16 md:py-16">
              <div aria-hidden="true" className="absolute -left-20 -top-20 h-64 w-64 rounded-full bg-[#14BF96]/20 blur-3xl" />
              <div aria-hidden="true" className="absolute -bottom-20 -right-10 h-72 w-72 rounded-full bg-[#2DD4BF]/15 blur-3xl" />
              <div className="relative">
                <Leaf className="mx-auto mb-5 h-10 w-10 text-teal-200" aria-hidden="true" />
                <h2 id="cta" className="text-balance text-2xl font-bold text-white md:text-3xl">Design a Brand That Grows With Your Mission</h2>
                <p className="mx-auto mt-4 max-w-2xl text-sm leading-6 text-gray-200 md:text-base">
                  If the Khan Academy logo proves one principle, it is that simplicity and meaning are not opposites — they are partners. A single leaf, rendered in a strategic color, contained within a geometric frame, can carry an organization's entire philosophy without a single word. Explore more education logo design inspiration and create your own identity with the same commitment to clarity, growth, and universal understanding.
                </p>
                <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                  <Link href="/tools/logo-analysis" className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 font-semibold text-[#14BF96] shadow-lg transition-all hover:-translate-y-0.5 hover:shadow-xl">Analyze Your Logo <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
                  <Link href="/inspiration/education" className="inline-flex items-center gap-2 rounded-xl border border-white/40 px-6 py-3 font-semibold text-white transition-colors hover:bg-white/10">Explore Education Logos</Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Related Links */}
        <section aria-labelledby="related" className="border-t border-gray-100 bg-gray-50">
          <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 md:py-20 lg:px-8">
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#14BF96]">Keep Exploring</p>
            <div className="mb-8 flex items-end justify-between gap-6">
              <h2 id="related" className="text-2xl font-bold tracking-tight text-gray-950 md:text-3xl">Related Logo Design Analyses</h2>
              <Link href="/inspiration/education" className="hidden items-center gap-1 text-sm font-semibold text-[#14BF96] hover:text-[#11a07e] sm:inline-flex">View all education logos <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {RELATED_LINKS.map((item) => (
                <Link key={item.name} href={item.href} className="group rounded-2xl border border-gray-200 bg-white p-5 transition-all hover:-translate-y-0.5 hover:border-[#14BF96]/35 hover:shadow-lg">
                  <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-teal-50" aria-hidden="true"><Leaf className="h-5 w-5 text-[#14BF96]" /></div>
                  <h3 className="font-semibold text-gray-950 transition-colors group-hover:text-[#14BF96]">{item.name}</h3>
                  <p className="mt-2 text-sm leading-6 text-gray-500">{item.note}</p>
                  <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#14BF96]">Read analysis <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" /></span>
                </Link>
              ))}
            </div>

            {/* Authoritative Sources */}
            <div className="mt-12">
              <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-gray-500">Authoritative Sources</p>
              <ul className="grid gap-3 sm:grid-cols-3">
                {EXTERNAL_LINKS.map((link) => (
                  <li key={link.url}>
                    <a href={link.url} target="_blank" rel="noopener noreferrer" className="group flex flex-col rounded-2xl border border-gray-200 bg-white p-4 transition-all hover:border-[#14BF96]/30 hover:shadow-md">
                      <span className="flex items-center gap-2 text-sm font-semibold text-gray-950 group-hover:text-[#14BF96]">
                        {link.name} <ExternalLink className="h-3.5 w-3.5 flex-shrink-0" aria-hidden="true" />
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

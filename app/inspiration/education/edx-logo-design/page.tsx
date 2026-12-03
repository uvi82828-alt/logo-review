import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen, GraduationCap, Palette, Shapes, Type, Users } from "lucide-react";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";

const PAGE_URL = "https://logoreview.org/inspiration/education/edx-logo-design";
const SEO_TITLE = "edX Logo Design Analysis - The Red X of Open Education | Logo Review";
const SEO_DESCRIPTION =
  "edX logo design analysis: learn how the red X, dark wordmark, geometric typography, and open education positioning create a trusted digital learning identity.";
const HERO_IMAGE = "/images/inspiration/education/edx/edx-logo-hero.png";
const HERO_ALT =
  "Expert logo design analysis illustration featuring edX brand identity with red X and dark navy wordmark, massive open online course motifs, academic learning elements, and higher education technology concepts";

export const metadata: Metadata = {
  title: { absolute: SEO_TITLE },
  description: SEO_DESCRIPTION,
  alternates: { canonical: PAGE_URL },
  keywords: [
    "edX logo",
    "edX logo design",
    "education logo design",
    "modern logo design",
    "geometric logo design",
    "red logo design",
    "black logo design",
    "MOOC branding",
  ],
  openGraph: {
    type: "article",
    locale: "en_US",
    url: PAGE_URL,
    siteName: "Logo Review",
    title: SEO_TITLE,
    description: SEO_DESCRIPTION,
    images: [{ url: HERO_IMAGE, width: 1536, height: 1024, alt: HERO_ALT }],
  },
  twitter: {
    card: "summary_large_image",
    title: SEO_TITLE,
    description: SEO_DESCRIPTION,
    images: [HERO_IMAGE],
  },
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: SEO_TITLE,
  description: SEO_DESCRIPTION,
  image: [`https://logoreview.org${HERO_IMAGE}`],
  author: { "@type": "Organization", name: "Logo Review", url: "https://logoreview.org" },
  publisher: { "@type": "Organization", name: "Logo Review", url: "https://logoreview.org" },
  mainEntityOfPage: PAGE_URL,
  about: "edX logo design",
  keywords: "edX logo, education logo design, modern logo design, geometric logo design, red logo design, black logo design, MOOC branding",
};

const facts = [
  { label: "Industry", value: "Education", detail: "MOOC and online learning", href: "/inspiration/education" },
  { label: "Style", value: "Modern + Geometric", detail: "Digital-first wordmark", href: "/inspiration/style/modern" },
  { label: "Colors", value: "Red + Black", detail: "Energy with authority", href: "/inspiration/color/red" },
  { label: "Founded", value: "2012", detail: "Harvard and MIT initiative" },
];

const sections = [
  {
    icon: GraduationCap,
    title: "Design Philosophy: Academic Authority Without Institutional Distance",
    body: "edX sits between university-level credibility and the practical accessibility of a product learners can use anywhere. The logo avoids seals, crests, and literal book symbols, choosing a compact wordmark that feels more like a modern platform than a campus department. That restraint helps the brand speak to individual learners, enterprise teams, and university partners at the same time.",
  },
  {
    icon: Palette,
    title: "Color Strategy: A Red X That Breaks Through the Education Category",
    body: "Many education brands lean on blue for trust or green for growth. edX uses a red focal point to introduce urgency, momentum, and intellectual challenge. The dark wordmark keeps the system grounded, so the red accent feels purposeful rather than playful. Together, the palette balances action with academic seriousness.",
  },
  {
    icon: Type,
    title: "Typography: Lowercase Confidence and Product-Led Clarity",
    body: "The lowercase wordmark softens the institution-to-learner relationship. It signals that the platform is rigorous without being intimidating. Geometric letterforms and clean spacing also support small-screen legibility, which matters for course cards, mobile navigation, certificates, and partner marketplace listings.",
  },
  {
    icon: Shapes,
    title: "The X as a Brand Device",
    body: "The final X does more than finish the name. It becomes an intersection: universities and learners, open-source technology and credentialed programs, academic content and career outcomes. This makes the mark economical. The brand can carry meaning through a single high-contrast typographic moment instead of adding a separate mascot or emblem.",
  },
  {
    icon: BookOpen,
    title: "Why It Works for Open Education",
    body: "The identity is educational without using education clichés. It is technological without becoming cold. It is global without becoming generic. That balance is the core lesson: a logo for online learning must make trust visible quickly while still feeling approachable enough for self-directed study.",
  },
];

const related = [
  { label: "Education Logo Design", href: "/inspiration/education", text: "Compare edX with other online learning and academic brands." },
  { label: "Modern Logo Design", href: "/inspiration/style/modern", text: "Explore digital-first marks built around clarity and speed." },
  { label: "Geometric Logo Design", href: "/inspiration/style/geometric", text: "Study logos that use structured forms and precise spacing." },
  { label: "Red Logo Design", href: "/inspiration/color/red", text: "See how red creates energy, attention, and urgency." },
  { label: "Black Logo Design", href: "/inspiration/color/black", text: "Review brands that use dark values for authority and contrast." },
];

export default function EdXLogoDesignPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#f8fafc] text-slate-950">
      <Header />
      <main className="flex-1">
        <section className="relative overflow-hidden border-b border-slate-200 bg-[radial-gradient(circle_at_top_left,#fee2e2,transparent_35%),linear-gradient(135deg,#ffffff_0%,#f8fafc_55%,#eff6ff_100%)]">
          <div className="mx-auto grid max-w-7xl gap-12 px-4 py-12 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:px-8 lg:py-20">
            <div className="flex flex-col justify-center">
              <nav className="mb-8 flex flex-wrap items-center gap-2 text-sm text-slate-500" aria-label="Breadcrumb">
                <Link href="/" className="hover:text-slate-900">Home</Link>
                <span>/</span>
                <Link href="/inspiration" className="hover:text-slate-900">Inspiration</Link>
                <span>/</span>
                <Link href="/inspiration/education" className="hover:text-slate-900">Education</Link>
                <span>/</span>
                <span className="font-medium text-slate-900">edX</span>
              </nav>
              <p className="mb-4 text-xs font-bold uppercase tracking-[0.22em] text-[#d2323e]">Education / Open Learning</p>
              <h1 className="max-w-3xl text-4xl font-black tracking-[-0.05em] text-slate-950 sm:text-5xl lg:text-7xl">
                edX Logo Design Analysis: The Red X of Open Education
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
                How a lowercase wordmark, decisive red accent, and geometric structure help an online learning platform feel credible, accessible, and built for global scale.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href="/inspiration/style/modern" className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm ring-1 ring-slate-200 hover:text-[#d2323e]">Modern</Link>
                <Link href="/inspiration/style/geometric" className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm ring-1 ring-slate-200 hover:text-[#d2323e]">Geometric</Link>
                <Link href="/inspiration/color/red" className="rounded-full bg-[#d2323e] px-4 py-2 text-sm font-semibold text-white shadow-sm">Red</Link>
                <Link href="/inspiration/color/black" className="rounded-full bg-slate-950 px-4 py-2 text-sm font-semibold text-white shadow-sm">Black</Link>
              </div>
            </div>
            <figure className="overflow-hidden rounded-[2rem] bg-slate-950 p-3 shadow-2xl shadow-slate-900/20">
              <img src={HERO_IMAGE} alt={HERO_ALT} width={1536} height={1024} className="aspect-[3/2] h-auto w-full rounded-[1.45rem] object-cover" loading="eager" fetchPriority="high" />
              <figcaption className="px-3 py-4 text-sm text-slate-300">edX visual identity analysis: red focal point, dark academic wordmark, and online learning context.</figcaption>
            </figure>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          <div className="grid overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm sm:grid-cols-2 lg:grid-cols-4">
            {facts.map((fact) => (
              <div key={fact.label} className="border-b border-slate-200 p-6 last:border-b-0 sm:odd:border-r lg:border-b-0 lg:border-r lg:last:border-r-0">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-slate-400">{fact.label}</p>
                {fact.href ? <Link href={fact.href} className="mt-2 block text-xl font-bold text-slate-950 hover:text-[#d2323e]">{fact.value}</Link> : <strong className="mt-2 block text-xl text-slate-950">{fact.value}</strong>}
                <p className="mt-1 text-sm text-slate-500">{fact.detail}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[minmax(0,1fr)_340px] lg:px-8">
          <article className="space-y-10">
            {sections.map((section) => {
              const Icon = section.icon;
              return (
                <section key={section.title} className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm sm:p-9">
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-red-50 text-[#d2323e]"><Icon className="h-6 w-6" /></div>
                  <h2 className="text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">{section.title}</h2>
                  <p className="mt-4 text-base leading-8 text-slate-600">{section.body}</p>
                </section>
              );
            })}
          </article>

          <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#d2323e]">Color palette</p>
              <div className="mt-5 space-y-4">
                <div className="flex items-center gap-4"><span className="h-12 w-12 rounded-2xl bg-[#d2323e] shadow-inner" /><div><strong>edX Red</strong><code className="block text-sm text-slate-500">#D2323E</code></div></div>
                <div className="flex items-center gap-4"><span className="h-12 w-12 rounded-2xl bg-[#182334] shadow-inner" /><div><strong>Deep Navy</strong><code className="block text-sm text-slate-500">#182334</code></div></div>
                <div className="flex items-center gap-4"><span className="h-12 w-12 rounded-2xl border border-slate-200 bg-[#f8fafc] shadow-inner" /><div><strong>Canvas</strong><code className="block text-sm text-slate-500">#F8FAFC</code></div></div>
              </div>
            </div>
            <div className="rounded-3xl bg-slate-950 p-6 text-white shadow-xl shadow-slate-900/20">
              <Users className="mb-5 h-8 w-8 text-[#ff6b73]" />
              <p className="text-sm leading-7 text-slate-300">The mark communicates a meeting point: learners, universities, technology, and career growth converging through open education.</p>
            </div>
          </aside>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="mb-8 flex items-end justify-between gap-4">
            <div>
              <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-[#d2323e]">Keep exploring</p>
              <h2 className="text-3xl font-black tracking-tight text-slate-950">Related Logo Design Inspiration</h2>
            </div>
          </div>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {related.map((item) => (
              <Link key={item.href} href={item.href} className="group rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-[#d2323e]/40 hover:shadow-lg">
                <strong className="flex items-center justify-between text-lg text-slate-950">{item.label}<ArrowRight className="h-5 w-5 text-slate-400 transition group-hover:translate-x-1 group-hover:text-[#d2323e]" /></strong>
                <span className="mt-3 block text-sm leading-6 text-slate-500">{item.text}</span>
              </Link>
            ))}
          </div>
        </section>
      </main>
      <Footer />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
    </div>
  );
}

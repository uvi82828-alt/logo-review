import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Check, ExternalLink, Sparkles } from "lucide-react";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";

const PAGE_URL = "https://logoreview.org/inspiration/health-beauty/clinique-logo-design";
const IMAGES = {
  hero: "/images/inspiration/health-beauty/clinique/clinique-logo-hero.svg",
  evolution: "/images/inspiration/health-beauty/clinique/clinique-logo-evolution.svg",
  application: "/images/inspiration/health-beauty/clinique/clinique-logo-application-01.svg",
};
const ALT = {
  hero: "Clinique logo wordmark with horizontal lines on minimalist background",
  evolution: "Clinique logo evolution timeline showing 50+ years of consistent design",
  application: "Clinique logo applied across skincare packaging with signature celadon green",
};

export const metadata: Metadata = {
  title: 'Clinique Logo Analysis - Medical Precision Meets Beauty',
  description: 'Clinique logo analysis: elegant serif wordmark, distinctive horizontal lines, signature celadon green palette, and dermatologist-driven skincare brand trust.',
  keywords: ['clinique logo', 'clinique logo design', 'skincare logo', 'beauty logo', 'dermatologist logo', 'clinical aesthetics'],
  alternates: { canonical: PAGE_URL },
  openGraph: {
    type: "article",
    locale: "en_US",
    url: PAGE_URL,
    siteName: "Logo Review",
    title: "Clinique Logo Design Analysis - Medical Precision Meets Beauty Elegance | Logo Review",
    description:
      "Clinique logo design: elegant serif wordmark, distinctive horizontal lines, and how dermatologist-driven skincare built trust through clinical aesthetics.",
    images: [{ url: IMAGES.hero, width: 1200, height: 630, alt: ALT.hero }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Clinique Logo Design Analysis",
    description: "How the world's first dermatologist-created skincare brand built trust through clinical aesthetics.",
    images: [IMAGES.hero],
  },
};

const facts = [
  ["Founded", "1968"],
  ["Founder", "Estée Lauder Companies"],
  ["Industry", "Health & Beauty / Skincare"],
  ["Core palette", "Black · White · Green"],
];

const colorSwatches = [
  { color: "#111111", name: "Black", hex: "#111", note: "Authority and clinical precision" },
  { color: "#FFFFFF", name: "White", hex: "#FFF", note: "Purity and clarity" },
  { color: "#ACE1AF", name: "Celadon Green", hex: "#ACE1AF", note: "Gentle, safe, natural renewal" },
];

const lessons = [
  [
    "01",
    "Clinical aesthetics can be beautiful",
    "Scientific credibility need not feel cold. Artistic flourishes in typography and soothing green make dermatological expertise feel desirable.",
  ],
  [
    "02",
    "Structural elements serve communication",
    "The horizontal lines above and below the wordmark function as authority markers—visual shorthand for credentials and trust.",
  ],
  [
    "03",
    "Color differentiation creates shelf presence",
    "Celadon green allows consumers to locate Clinique from across a department store—a functional navigation tool in crowded retail.",
  ],
  [
    "04",
    "Consistency compounds value",
    "50+ years of visual stability has built recognition that competitors cannot easily replicate. Trends fade; equity remains.",
  ],
];

const related = [
  ["L'Oréal", "/inspiration/health-beauty/loreal-logo-design", "Typography-driven elegance in beauty branding"],
  ["Chanel", "/inspiration/fashion/chanel-logo-design", "Symbol-plus-wordmark luxury system"],
  ["Health & Beauty", "/inspiration/health-beauty", "Browse more beauty brand identities"],
];

function EditorialImage({
  src,
  alt,
  caption,
  priority = false,
}: {
  src: string;
  alt: string;
  caption: string;
  priority?: boolean;
}) {
  return (
    <figure>
      <div className="overflow-hidden rounded-2xl border border-[#ACE1AF]/30 bg-white shadow-[0_20px_60px_-35px_rgba(172,225,175,0.45)]">
        <img
          src={src}
          alt={alt}
          width={1200}
          height={630}
          loading={priority ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : "auto"}
          className="block h-auto w-full"
        />
      </div>
      <figcaption className="mt-3 text-xs leading-5 text-[#766f66]">{caption}</figcaption>
    </figure>
  );
}

const schema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Clinique Logo Design Analysis: Medical Precision Meets Beauty Elegance",
  description: "An analysis of Clinique's wordmark, celadon green palette, typography, and evolution.",
  image: [`https://logoreview.org${IMAGES.hero}`],
  author: { "@type": "Organization", name: "Logo Review", url: "https://logoreview.org" },
  publisher: { "@type": "Organization", name: "Logo Review" },
  mainEntityOfPage: PAGE_URL,
  keywords: "clinique logo, skincare logo, beauty logo, clinical aesthetics",
};

export default function CliniqueLogoPage() {
  return (
    <div className="min-h-screen bg-[#f7f5f0] text-[#171717]">
      <Header />
      <main>
        {/* Breadcrumb */}
        <div className="border-b border-[#e4dfd6] bg-[#f7f5f0]">
          <nav
            aria-label="Breadcrumb"
            className="mx-auto flex max-w-7xl flex-wrap gap-2 px-5 py-4 text-sm text-[#766f66] md:px-8"
          >
            <Link href="/" className="hover:text-[#111]">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <Link href="/inspiration" className="hover:text-[#111]">
              Inspiration
            </Link>
            <span aria-hidden="true">/</span>
            <Link href="/inspiration/health-beauty" className="hover:text-[#111]">
              Health &amp; Beauty
            </Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page" className="font-medium text-[#171717]">
              Clinique
            </span>
          </nav>
        </div>

        {/* Hero Section */}
        <section className="border-b border-[#ACE1AF]/20 bg-gradient-to-br from-[#111] via-[#1a1a1a] to-[#2a2a2a] text-[#f7f5f0]">
          <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-14 md:px-8 md:py-20 lg:grid-cols-[.9fr_1.1fr] lg:gap-20 lg:py-24">
            <div>
              <p className="mb-5 text-xs font-semibold uppercase tracking-[.24em] text-[#ACE1AF]">
                Brand identity breakdown
              </p>
              <h1 className="max-w-3xl text-4xl font-semibold leading-[1.04] tracking-[-.04em] sm:text-6xl lg:text-7xl">
                Clinique logo design:
                <br />
                <span className="text-[#ACE1AF]">clinical precision.</span>
              </h1>
              <p className="mt-7 max-w-xl text-lg leading-8 text-[#d6d1c7]">
                How the world's first dermatologist-created skincare brand built trust through clinical aesthetics,
                distinctive horizontal lines, and five decades of visual consistency.
              </p>
              <div className="mt-8 flex flex-wrap gap-2">
                {["Clinical", "Elegant", "Consistent"].map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-[#ACE1AF]/40 px-3 py-1.5 text-xs text-[#ACE1AF]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
            <EditorialImage
              src={IMAGES.hero}
              alt={ALT.hero}
              caption="A wordmark designed to communicate medical precision and dermatological expertise."
              priority
            />
          </div>
        </section>

        {/* Facts Section */}
        <section className="border-b border-[#d9d3c9] bg-white">
          <div className="mx-auto grid max-w-7xl grid-cols-2 divide-x divide-[#e4dfd6] px-5 py-8 md:grid-cols-4 md:px-8">
            {facts.map(([label, value]) => (
              <div key={label} className="px-4 first:pl-0 md:px-7">
                <p className="text-xs uppercase tracking-[.16em] text-[#8b8378]">{label}</p>
                <p className="mt-2 text-sm font-semibold leading-6 text-[#171717]">{value}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Design Philosophy */}
        <section className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-24">
          <div className="grid gap-12 lg:grid-cols-[.75fr_1.25fr] lg:gap-24">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[.2em] text-[#ACE1AF]">01 / Philosophy</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-[-.03em] md:text-5xl">Trust through clinical aesthetics</h2>
            </div>
            <div className="max-w-3xl text-lg leading-8 text-[#514b45]">
              <p>
                The Clinique logo embodies a fundamental design philosophy that revolutionized the beauty industry:
                skincare backed by science. Unlike competitors who rely on ornate scripts, floral motifs, or decorative
                flourishes, Clinique chose a wordmark that communicates medical precision and dermatological expertise.
              </p>
              <p className="mt-6">
                At the heart of the design is a custom serif typeface with distinctive artistic flourishes. The strokes
                vary subtly in width, creating an effect that feels handcrafted yet precise—like a physician's careful
                notation. This tension between clinical accuracy and human warmth defines the brand's visual identity.
              </p>
              <p className="mt-6">
                The most striking feature is the pair of horizontal lines positioned above and below the wordmark. These
                lines serve multiple purposes: they frame the brand name with authority, create visual stability, and echo
                the clinical charts and prescription forms familiar in medical settings.
              </p>
            </div>
          </div>
        </section>

        {/* Color Strategy */}
        <section className="bg-[#ebe7df] px-5 py-16 md:px-8 md:py-24">
          <div className="mx-auto max-w-7xl">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[.2em] text-[#ACE1AF]">02 / Color psychology</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-[-.03em] md:text-5xl">The signature celadon green</h2>
              <p className="mt-5 text-lg leading-8 text-[#514b45]">
                Celadon green (#ACE1AF) is a soft, soothing shade that suggests growth, healing, and natural renewal
                without the intensity of forest green or the coldness of clinical teal. For a brand focused on gentle,
                fragrance-free, allergy-tested products, this color communicates safety and calm.
              </p>
            </div>
            <div className="mt-12 grid gap-5 md:grid-cols-3">
              {colorSwatches.map((swatch) => (
                <div
                  key={swatch.name}
                  className="rounded-2xl border border-[#d5cec2] p-8"
                  style={{ backgroundColor: swatch.color, color: swatch.color === "#FFFFFF" ? "#171717" : "#fff" }}
                >
                  <div
                    className="mb-16 h-10 w-10 rounded-full border"
                    style={{
                      borderColor: swatch.color === "#FFFFFF" ? "#171717" : "rgba(255,255,255,0.3)",
                    }}
                  />
                  <h3 className="text-2xl font-semibold">{swatch.name}</h3>
                  <p className="mt-1 font-mono text-sm opacity-70">{swatch.hex}</p>
                  <p
                    className="mt-3 text-sm"
                    style={{ color: swatch.color === "#FFFFFF" ? "#766f66" : "rgba(255,255,255,0.85)" }}
                  >
                    {swatch.note}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Typography */}
        <section className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-24">
          <div className="grid items-start gap-12 lg:grid-cols-[.8fr_1.2fr] lg:gap-20">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[.2em] text-[#ACE1AF]">03 / Typography</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-[-.03em] md:text-5xl">A custom serif with character</h2>
            </div>
            <div className="text-lg leading-8 text-[#514b45]">
              <p>
                The Clinique wordmark uses a custom serif typeface that resembles Jorvik Informal but with unique
                modifications. Unlike standard serifs that maintain consistent stroke weights, Clinique's letters feature
                subtle variations that give the wordmark an organic, almost hand-drawn quality.
              </p>
              <p className="mt-6">
                The "C" curves with unexpected elegance, the "l" and "i" maintain clean verticality, and the "q" descends
                with a gentle flourish. These details matter because they transform a standard typeface into a proprietary
                brand asset. No other beauty brand looks quite like Clinique.
              </p>
              <div className="mt-8 border-l-2 border-[#ACE1AF] pl-6 text-base leading-7 text-[#766f66]">
                The typography humanizes the clinical. A purely mechanical typeface might convey science but would lack
                warmth. A script style might feel approachable but would undermine credibility. Clinique's custom serif
                strikes the balance.
              </div>
            </div>
          </div>
        </section>

        {/* Evolution */}
        <section className="bg-[#111] px-5 py-16 text-white md:px-8 md:py-24">
          <div className="mx-auto max-w-7xl">
            <div className="mb-12 grid gap-8 md:grid-cols-[.8fr_1.2fr]">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[.2em] text-[#ACE1AF]">04 / Evolution</p>
                <h2 className="mt-3 text-3xl font-semibold tracking-[-.03em] md:text-5xl">
                  Consistency as strategy
                </h2>
              </div>
              <p className="max-w-2xl text-lg leading-8 text-[#c9c2b8]">
                Unlike many brands that undergo dramatic visual transformations, Clinique has maintained remarkable logo
                consistency since its 1968 founding. This stability reflects strategic intention rather than design
                stagnation.
              </p>
            </div>
            <EditorialImage
              src={IMAGES.evolution}
              alt={ALT.evolution}
              caption="A timeline showing Clinique's consistent visual identity across five decades."
            />
            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {[
                ["1968", "Core wordmark established with horizontal lines"],
                ["1970s-80s", "Celadon green packaging becomes signature"],
                ["1990s-2000s", "Minimalist black-and-white applications"],
                ["Today", "Consistent identity across 135+ countries"],
              ].map(([date, text]) => (
                <div key={date} className="border-t border-[#55504a] pt-4">
                  <p className="text-sm font-semibold text-[#ACE1AF]">{date}</p>
                  <p className="mt-2 text-sm leading-6 text-[#c9c2b8]">{text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Design Highlights */}
        <section className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-24">
          <div className="grid gap-12 lg:grid-cols-[.7fr_1.3fr]">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[.2em] text-[#ACE1AF]">05 / Design highlights</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-[-.03em] md:text-5xl">Lessons in credibility branding</h2>
            </div>
            <div className="grid gap-x-8 gap-y-10 sm:grid-cols-2">
              {lessons.map(([number, title, text]) => (
                <article key={number} className="border-t border-[#d9d3c9] pt-4">
                  <p className="text-sm font-semibold text-[#ACE1AF]">{number}</p>
                  <h3 className="mt-3 text-xl font-semibold">{title}</h3>
                  <p className="mt-3 leading-7 text-[#766f66]">{text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Application */}
        <section className="bg-[#ebe7df] px-5 py-16 md:px-8 md:py-24">
          <div className="mx-auto max-w-7xl">
            <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_.9fr]">
              <EditorialImage
                src={IMAGES.application}
                alt={ALT.application}
                caption="A clinical identity that adapts across packaging, retail, and digital contexts."
              />
              <div>
                <p className="text-xs font-semibold uppercase tracking-[.2em] text-[#ACE1AF]">06 / Application</p>
                <h2 className="mt-3 text-3xl font-semibold tracking-[-.03em] md:text-5xl">Built to scale</h2>
                <p className="mt-5 text-lg leading-8 text-[#514b45]">
                  From luxury packaging to mobile interfaces, the Clinique identity stays clear because it doesn't compete
                  with its context. The clean wordmark and distinctive green create instant recognition across 135
                  countries.
                </p>
                <ul className="mt-7 space-y-3 text-sm text-[#514b45]">
                  {[
                    "Packaging and retail displays",
                    "Editorial and campaign systems",
                    "Digital products and corporate communication",
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-3">
                      <Check className="h-4 w-4 text-[#ACE1AF]" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-24">
          <div className="rounded-3xl bg-[#111] px-6 py-12 text-center text-white md:px-12 md:py-16">
            <Sparkles className="mx-auto h-7 w-7 text-[#ACE1AF]" />
            <h2 className="mx-auto mt-5 max-w-2xl text-3xl font-semibold tracking-[-.03em] md:text-5xl">
              Build credibility through clarity
            </h2>
            <p className="mx-auto mt-5 max-w-xl leading-7 text-[#c9c2b8]">
              Clinique demonstrates that clinical credibility and beauty elegance are partners, not opposites. Explore more
              identity systems, then create your own mark with commitment to consistency.
            </p>
            <Link
              href="/inspiration"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#ACE1AF] px-5 py-3 text-sm font-semibold text-[#111] transition-transform hover:scale-105"
            >
              Explore logo inspiration <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </section>

        {/* Related Links & Sources */}
        <section className="border-t border-[#d9d3c9] px-5 py-14 md:px-8">
          <div className="mx-auto max-w-7xl">
            <h2 className="text-2xl font-semibold">Related logo design inspiration</h2>
            <div className="mt-7 grid gap-4 md:grid-cols-3">
              {related.map(([name, href, note]) => (
                <Link
                  key={name}
                  href={href}
                  className="group rounded-2xl border border-[#d9d3c9] bg-white p-5 transition-colors hover:border-[#ACE1AF]"
                >
                  <div className="flex items-center justify-between">
                    <h3 className="font-semibold">{name}</h3>
                    <ArrowUpRight className="h-4 w-4 text-[#ACE1AF] transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                  </div>
                  <p className="mt-2 text-sm leading-6 text-[#766f66]">{note}</p>
                </Link>
              ))}
            </div>
            <div className="mt-10 flex flex-wrap gap-x-6 gap-y-3 text-sm">
              <span className="font-medium">Sources:</span>
              <a
                href="https://1000logos.net/clinique-logo/"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-[#766f66] underline decoration-[#ACE1AF] underline-offset-4"
              >
                1000Logos history <ExternalLink className="h-3 w-3" />
              </a>
              <a
                href="https://fabrikbrands.com/branding-matters/logofile/clinique-logo-history-of-clinique-cosmetics/"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-[#766f66] underline decoration-[#ACE1AF] underline-offset-4"
              >
                Fabrik Brands analysis <ExternalLink className="h-3 w-3" />
              </a>
              <a
                href="https://logos-world.net/clinique-logo/"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-[#766f66] underline decoration-[#ACE1AF] underline-offset-4"
              >
                Logos-World overview <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          </div>
        </section>

        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      </main>
      <Footer />
    </div>
  );
}

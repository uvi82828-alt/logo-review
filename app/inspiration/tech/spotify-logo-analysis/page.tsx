import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ExternalLink, Layers, Palette, Type } from "lucide-react";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";

const pageUrl = "https://logoreview.org/inspiration/tech/spotify-logo-analysis";
const hero = "/images/inspiration/tech/spotify/spotify-logo-hero.svg";
const evolution = "/images/inspiration/tech/spotify/spotify-logo-evolution.svg";
const application = "/images/inspiration/tech/spotify/spotify-logo-application-01.png";
const title = "Spotify Logo Design Analysis: Sound Wave Identity";
const description =
  "Spotify logo design analysis: how three sound-wave arcs, a signature green circle, and a shift from tech to entertainment built the world's most recognized music streaming identity.";

const spotifyGreen = "#1DB954";
const spotifyBright = "#1ED760";
const spotifyBlack = "#191414";

const tags: [string, string][] = [
  ["Tech", "/inspiration/tech"],
  ["Modern", "/inspiration/style/modern"],
  ["Minimalist", "/inspiration/style/minimalist"],
  ["Green", "/inspiration/color/green"],
  ["Black", "/inspiration/color/black"],
];

const sections = [
  {
    icon: Layers,
    label: "01 · Design Philosophy",
    heading: "Three arcs and a circle",
    text: "Some logos illustrate what a company does. Spotify's lets you hear it. Three curved white lines radiate from the left edge of a green circle, and the image reads instantly: sound in motion. The arcs tilt slightly off horizontal — a small deviation that injects movement into a static mark, equalizer bars mid-playback, a waveform travelling from artist to listener. No instruments, no notes, no headphones, no musical clef. Spotify refused to illustrate music and visualised the act of listening instead, then removed an element with every redesign — the square badge, the decorative borders, the wordmark container, the licensed typeface — until nothing remained but the idea. One circle. Three arcs. One colour.",
    takeaway: "When the metaphor is strong enough, subtraction is the highest form of design.",
  },
  {
    icon: Palette,
    label: "02 · Color Psychology",
    heading: "Green where everyone else went blue",
    text: "Rasmus Andersson, Spotify's first designer, chose Pantone 376 green in 2006 — a lush, slightly yellow-green he treated as fundamental to the brand from day one. At the time the technology sector was consolidating around blue: Facebook, Twitter and LinkedIn all claimed it. Spotify walked into the most crowded colour category in tech and picked the one hue no major competitor had taken. Today's shade, #1DB954, is bright enough to pop in an app grid full of competing icons and deep enough to feel premium against a dark interface. Green carries growth, renewal, creativity and permission — the colour of \"go\". For a service whose core experience is discovery and pressing play, green does the psychological work of an entire onboarding flow in a single glance.",
    takeaway: "Own the hue your category left unclaimed.",
  },
  {
    icon: Type,
    label: "03 · Typography",
    heading: "From Circular to Spotify Mix",
    text: "For most of its modern era Spotify paired its icon with Circular, a geometric sans-serif licensed from the Swiss foundry Lineto. Circular's rounded letterforms echo the curves of the sound-wave arcs, creating continuity between icon and wordmark, and set lowercase in a medium weight the wordmark reads as calm confidence — approachable without being childish. In May 2024 the company took ownership of its typography, working with Berlin foundry Dinamo to launch Spotify Mix, a custom variable font that replaced Circular across the app, marketing materials and the wordmark itself. A licensed typeface is a borrowed asset; a custom one is owned, with every counter and stroke weight tuned to the brand. At Spotify's daily content volume, that control is not a luxury — it is infrastructure.",
    takeaway: "Stop renting your typeface once your identity is strong enough.",
  },
];

const palette = [
  { hex: "#1DB954", name: "Signal Green", role: "Discovery, growth and permission — the colour of play." },
  { hex: "#191414", name: "Stage Black", role: "A high-contrast backdrop that makes album art glow." },
  { hex: "#FFFFFF", name: "Arc White", role: "The three sound-wave arcs, legible at any size." },
];

const history: [string, string][] = [
  [
    "2008",
    "Rasmus Andersson's original badge: a rounded green square holding the \"Spotify\" wordmark in white, with three curved sound-wave lines above the text. The green was Pantone 376 — softer and more yellow than today's shade.",
  ],
  [
    "2013",
    "The simplification. The square container was removed and the icon became a clean green circle with three evenly spaced white arcs. Icon and wordmark split into independent, modular assets — a decision that anticipated the app-icon era.",
  ],
  [
    "2015",
    "The Collins refresh. Spotify engaged the New York consultancy to shift its identity from a technology brand to an entertainment brand. The palette broadened beyond green and black and the green deepened to today's vivid #1DB954.",
  ],
  [
    "2024",
    "Spotify Mix. The icon was left untouched while a custom variable font, designed with Dinamo, replaced Circular across every touchpoint. The system underneath became more flexible; the surface stayed the same.",
  ],
  [
    "Today",
    "The pattern held at every stage: each redesign removed something and added nothing back. That discipline is why the mark has aged so well — it was never chasing a trend, so it never looks dated.",
  ],
];

const highlights: [string, string][] = [
  [
    "Motion without animation",
    "The tilted, tapering arcs suggest playback even in a still image. In digital touchpoints Spotify amplifies the effect with subtle audio-reactive pulses, glow and stretch.",
  ],
  [
    "Legible from favicon to festival stage",
    "Because icon and wordmark are separate assets, a playlist cover needs only the circle and a partnership lockup only the wordmark — the identity scales without fragmenting.",
  ],
  [
    "A colour that works alone",
    "Spotify's green is now so strongly owned that a similar shade in an audio context reads as derivative — the rarest thing in branding: a colour that functions as a logo by itself.",
  ],
];

const facts: [string, string][] = [
  ["Founded", "2006 · Stockholm, Sweden"],
  ["Founders", "Daniel Ek · Martin Lorentzon"],
  ["Public launch", "October 2008"],
  ["Listing", "NYSE direct listing, April 2018"],
  ["Scale", "600M+ users · 180 markets"],
  ["Palette", "Green · Black · White"],
  ["Wordmark", "Spotify Mix (Dinamo, 2024)"],
  ["Icon", "Circle + three arcs, since 2013"],
];

const related: [string, string, string][] = [
  ["Tech Logo Design", "/inspiration/tech", "Identity systems for software, platforms and digital products."],
  ["Notion Logo Design", "/inspiration/tech/notion-logo-design", "Compare Spotify's sound-wave icon with Notion's monochrome monogram."],
  ["Zoom Logo Design", "/inspiration/tech/zoom-logo-design", "Contrast a circular sound-wave mark with a rectangular wordmark."],
  ["YouTube Logo Design", "/inspiration/entertainment/youtube-logo-design", "Two streaming giants: Spotify's green sound wave versus YouTube's red play button."],
  ["Twitch Logo Design", "/inspiration/entertainment/twitch-logo-design", "Two entertainment brands with opposite colour strategies."],
  ["Modern Logo Design", "/inspiration/style/modern", "Clean geometry and restrained elements that signal clarity."],
  ["Minimalist Logo Design", "/inspiration/style/minimalist", "How stripping away detail creates marks that scale everywhere."],
  ["Green Logo Design", "/inspiration/color/green", "How green signals growth, creativity and permission across industries."],
  ["Black Logo Design", "/inspiration/color/black", "How black creates contrast, depth and premium positioning."],
];

const sources: [string, string][] = [
  ["Introducing Spotify Mix, Our New and Exclusive Font", "https://newsroom.spotify.com/2024-05-22/introducing-spotify-mix-our-new-and-exclusive-font"],
  ["Spotify Redesign — Communication Arts", "https://www.commarts.com/exhibit/spotify-redesign"],
  ["Spotify undergoes colourful brand refresh — Design Week", "https://www.designweek.co.uk/issues/9-15-march-2015/spotify-undergoes-colourful-brand-refresh"],
  ["How Spotify's brand became a future-forward phenomenon — Fast Company", "https://www.fastcompany.com/90917233/how-spotifys-brand-became-a-future-forward-phenomenon"],
  ["Spotify — rsms.me (Rasmus Andersson)", "https://rsms.me/work/spotify"],
  ["Spotify's top designer leaving to join Facebook — The Guardian", "https://www.theguardian.com/technology/pda/2010/aug/11/spotify-facebook-rasmus-andersson"],
  ["The Spotify Logo History, Colors, Font, And Meaning — Design Your Way", "https://www.designyourway.net/blog/spotify-logo/"],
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
  datePublished: "2026-09-19",
  dateModified: "2026-09-19",
  keywords:
    "Spotify logo, Spotify logo design, Spotify logo history, Spotify sound wave, Spotify green, green logo design, circular font, Spotify Mix font, music streaming logo, minimalist logo, modern logo, Daniel Ek, audio streaming logo, brand identity evolution",
};

export const metadata: Metadata = {
  title: { absolute: `${title} | Logo Review` },
  description,
  keywords: [
    "spotify logo",
    "spotify logo design",
    "spotify logo history",
    "spotify sound wave",
    "spotify green",
    "green logo design",
    "spotify mix font",
    "music streaming logo",
    "minimalist logo",
    "modern logo",
    "audio streaming logo",
    "tech logo design",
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
        width: 1200,
        height: 630,
        alt: "Spotify logo featuring a green circle with three white sound-wave arcs on a dark background representing the music streaming brand identity",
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

export default function SpotifyLogoAnalysisPage() {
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
              <span aria-current="page" className="font-medium">Spotify</span>
            </nav>
          </div>
        </div>

        {/* Hero */}
        <section className="relative overflow-hidden bg-gradient-to-br from-[#062616] via-[#0B2A1A] to-[#191414]">
          {/* Green blur orbs representing Spotify's palette */}
          <div aria-hidden="true" className="absolute -left-24 -top-24 h-80 w-80 rounded-full blur-3xl opacity-30" style={{ backgroundColor: spotifyGreen }} />
          <div aria-hidden="true" className="absolute right-0 top-16 h-72 w-72 rounded-full blur-3xl opacity-20" style={{ backgroundColor: spotifyBright }} />
          <div aria-hidden="true" className="absolute -bottom-16 left-1/3 h-64 w-64 rounded-full blur-3xl opacity-15" style={{ backgroundColor: spotifyGreen }} />
          <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 sm:px-6 md:py-20 lg:grid-cols-[.9fr_1.1fr] lg:gap-14 lg:px-8 lg:py-24">
            <div className="text-center lg:text-left">
              <p className="mb-4 text-xs font-semibold uppercase tracking-[.22em] text-white/70">Tech / Music Streaming</p>
              <h1 className="text-balance text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
                Spotify Logo Design Analysis:
                <span className="block">
                  <span style={{ color: spotifyGreen }}>Sound</span>{" "}
                  <span style={{ color: spotifyBright }}>Wave</span> Identity
                </span>
              </h1>
              <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-emerald-50 lg:mx-0">
                How three curved arcs, one green circle and fifteen years of subtraction built a mark that is recognised by colour alone.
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
                alt="Spotify logo featuring a green circle with three white sound-wave arcs on a dark background representing the music streaming brand identity"
                width={1200}
                height={630}
                className="h-auto w-full rounded-2xl border border-white/20 shadow-2xl"
                fetchPriority="high"
              />
              <figcaption className="mt-3 text-xs leading-5 text-emerald-100">
                Original editorial artwork for design analysis, showing Spotify&rsquo;s green circle and three sound-wave arcs on the brand&rsquo;s stage-dark backdrop.
              </figcaption>
            </figure>
          </div>
        </section>

        {/* Brand Summary */}
        <section aria-label="Spotify brand summary" className="border-b border-gray-100">
          <div className="mx-auto max-w-7xl px-4 py-9 sm:px-6 lg:px-8">
            <dl className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {[
                ["Industry", "Tech / Music Streaming", "Music, podcasts and audiobooks"],
                ["Style", "Modern · Minimalist", "Geometry with nothing left to remove"],
                ["Colors", "Green · Black", "Signal green on stage black"],
                ["Founded", "2006", "Stockholm, Sweden"],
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
                    <p className="mb-2 text-xs font-semibold uppercase tracking-[.2em]" style={{ color: spotifyGreen }}>{label}</p>
                    <h2 className="mb-4 text-2xl font-bold tracking-tight md:text-3xl">{heading}</h2>
                    <p className="max-w-3xl text-base leading-8 text-gray-600">{text}</p>
                  </div>
                  <div className={idx % 2 === 1 ? "lg:order-1" : ""}>
                    <div className="rounded-3xl border p-8 text-white" style={{ borderColor: spotifyGreen, backgroundColor: spotifyBlack }}>
                      <Icon className="mb-6 h-9 w-9" style={{ color: spotifyBright }} aria-hidden="true" />
                      <p className="text-xs font-semibold uppercase tracking-wider" style={{ color: spotifyBright }}>Design takeaway</p>
                      <p className="mt-3 text-2xl font-bold">{takeaway}</p>
                    </div>
                  </div>
                </div>
              </section>
            ))}

            {/* Color palette display */}
            <section className="mb-16 md:mb-24">
              <p className="mb-2 text-xs font-semibold uppercase tracking-[.2em]" style={{ color: spotifyGreen }}>Color palette</p>
              <h2 className="mb-6 text-2xl font-bold tracking-tight md:text-3xl">Three values carry the whole identity</h2>
              <div className="grid gap-4 sm:grid-cols-3">
                {palette.map((c) => (
                  <div key={c.name} className="overflow-hidden rounded-2xl border border-gray-200">
                    <div className="flex h-28 items-center justify-center" style={{ backgroundColor: c.hex }}>
                      <span
                        className="text-4xl font-bold"
                        style={{ color: c.hex === "#FFFFFF" ? spotifyBlack : "#FFFFFF", textShadow: c.hex === "#FFFFFF" ? "none" : "0 2px 8px rgba(0,0,0,.25)" }}
                      >
                        {c.name.split(" ")[1] ?? c.name}
                      </span>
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
              <p className="mb-2 text-xs font-semibold uppercase tracking-[.2em]" style={{ color: spotifyGreen }}>04 · Historical evolution</p>
              <h2 className="mb-4 text-2xl font-bold tracking-tight md:text-3xl">From a busy badge to a minimalist circle</h2>
              <p className="max-w-3xl text-base leading-8 text-gray-600">
                Spotify&rsquo;s visual history is a textbook case of logos getting simpler as brands get bigger. Each redesign stripped away an element — the container, the decorative border, the licensed font — and each removal made the mark stronger. Nothing was added to replace what was taken out.
              </p>
              <figure className="mt-8 overflow-hidden rounded-3xl border border-gray-200 bg-[#f7faf8] p-3 shadow-sm">
                <img
                  src={evolution}
                  alt="Four-stage Spotify logo evolution timeline from 2008 rounded badge to 2013 simplified circle to 2015 vibrant green refresh to 2024 Spotify Mix wordmark"
                  width={1200}
                  height={400}
                  className="h-auto w-full rounded-2xl"
                  loading="lazy"
                />
                <figcaption className="px-2 pb-1 pt-3 text-xs leading-5 text-gray-500">
                  Editorial timeline showing the 2008 badge, the 2013 split of icon and wordmark, the 2015 Collins refresh and the 2024 arrival of Spotify Mix.
                </figcaption>
              </figure>
              <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {history.map(([period, text]) => (
                  <li key={period} className="rounded-2xl border border-gray-200 p-5">
                    <p className="text-sm font-bold" style={{ color: spotifyGreen }}>{period}</p>
                    <p className="mt-2 text-sm leading-6 text-gray-600">{text}</p>
                  </li>
                ))}
              </ol>
            </section>

            {/* Design Highlights */}
            <section className="mb-16 md:mb-24">
              <div className="grid items-center gap-8 lg:grid-cols-[1.1fr_.9fr] lg:gap-14">
                <div>
                  <p className="mb-2 text-xs font-semibold uppercase tracking-[.2em]" style={{ color: spotifyGreen }}>05 · Design highlights</p>
                  <h2 className="mb-4 text-2xl font-bold tracking-tight md:text-3xl">The sound wave that moves without moving</h2>
                  <p className="max-w-3xl text-base leading-8 text-gray-600">
                    The most remarkable feature of Spotify&rsquo;s logo is how much motion it suggests with zero animation. The tilted, tapering arcs create a sense of playback — of sound actively travelling through the mark. It is one of the few brand marks in the world that can honestly claim to be played rather than merely viewed, and it stays legible from a 16-pixel favicon to a festival stage backdrop because the system separates icon from wordmark and lets each touchpoint deploy the right element.
                  </p>
                </div>
                <div className="grid gap-3">
                  {highlights.map(([heading, desc]) => (
                    <div key={heading} className="rounded-2xl border border-gray-200 bg-gray-50 p-5">
                      <p className="font-semibold text-gray-900">{heading}</p>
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
                  <p className="mb-2 text-xs font-semibold uppercase tracking-[.2em]" style={{ color: spotifyGreen }}>06 · Brand application</p>
                  <h2 className="mb-4 text-2xl font-bold tracking-tight md:text-3xl">One green signal, every listening moment</h2>
                  <p className="max-w-3xl text-base leading-8 text-gray-600">
                    Spotify&rsquo;s identity operates as a system rather than a single mark. The circle carries the brand alone on an app icon, a smart-speaker ring or a stage backdrop; the wordmark handles partnership lockups and editorial moments; the green travels across headphones, laptop interfaces and connected speakers without a caption. The mark even survives its own removal — catch that specific green in your peripheral vision and you know the brand before you have read a single letter.
                  </p>
                </div>
                <figure className="overflow-hidden rounded-3xl border border-gray-200 bg-white p-3 shadow-sm">
                  <img
                    src={application}
                    alt="Spotify green brand identity applied across a smartphone app, wireless headphones, laptop Now Playing interface, and smart speaker on a dark surface"
                    width={2400}
                    height={1400}
                    className="h-auto w-full rounded-2xl"
                    loading="lazy"
                  />
                  <figcaption className="px-2 pb-1 pt-3 text-xs leading-5 text-gray-500">
                    Editorial application scene showing how the Spotify green identity scales from a mobile app icon to a desktop Now Playing view.
                  </figcaption>
                </figure>
              </div>
            </section>

            {/* Brand Background + External Sources */}
            <section className="border-t border-gray-100 pt-12">
              <div className="grid gap-8 lg:grid-cols-[1.1fr_.9fr]">
                <div>
                  <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em]" style={{ color: spotifyGreen }}>Brand background</p>
                  <h2 className="mb-4 text-2xl font-bold tracking-tight md:text-3xl">From a piracy alternative to 600 million listeners</h2>
                  <p className="text-base leading-8 text-gray-600">
                    Spotify was founded in 2006 in Stockholm by Daniel Ek, a former CTO of the browser game company Stardoll, and Martin Lorentzon, co-founder of the digital advertising company Tradedoubler. The service launched publicly in October 2008 as a legal, freemium alternative to music piracy, at a moment when the recording industry was suing its own customers and losing billions to Napster&rsquo;s descendants. The proposition was radical in its simplicity: give people free, instant access to almost every song ever recorded, supported by advertising and an ad-free premium tier. The model worked because it was easier than piracy.
                  </p>
                  <p className="mt-4 text-base leading-8 text-gray-600">
                    Today Spotify is the world&rsquo;s largest audio streaming service, offering music, podcasts and audiobooks to more than 600 million users across 180 markets. Its personalised discovery features — Discover Weekly, Release Radar and the annual Wrapped campaign — have become cultural events in their own right, and the company went public via direct listing on the New York Stock Exchange in April 2018.
                  </p>
                  <div className="mt-6 flex flex-wrap gap-3">
                    <a
                      href="https://newsroom.spotify.com/2024-05-22/introducing-spotify-mix-our-new-and-exclusive-font"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold text-white hover:opacity-90"
                      style={{ backgroundColor: spotifyGreen }}
                    >
                      Introducing Spotify Mix <ExternalLink className="h-4 w-4" />
                    </a>
                    <a
                      href="https://www.fastcompany.com/90917233/how-spotifys-brand-became-a-future-forward-phenomenon"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl border border-gray-300 bg-white px-4 py-2.5 text-sm font-semibold text-gray-700 hover:border-gray-400"
                    >
                      Spotify brand history <ExternalLink className="h-4 w-4" />
                    </a>
                  </div>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  {facts.map(([label, value]) => (
                    <div key={label} className="rounded-2xl border border-gray-200 bg-gray-50 p-5">
                      <dt className="text-xs font-semibold uppercase tracking-wider text-gray-500">{label}</dt>
                      <dd className="mt-2 font-semibold">{value}</dd>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* Authoritative Sources */}
            <section className="mt-12 border-t border-gray-100 pt-10">
              <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em]" style={{ color: spotifyGreen }}>Authoritative sources</p>
              <h2 className="mb-5 text-xl font-bold tracking-tight">Where this analysis comes from</h2>
              <ul className="grid gap-3 sm:grid-cols-2">
                {sources.map(([name, href]) => (
                  <li key={href}>
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-start gap-2 rounded-xl border border-gray-200 p-4 text-sm text-gray-600 hover:border-gray-300 hover:text-gray-900"
                    >
                      <ExternalLink className="mt-0.5 h-4 w-4 shrink-0" style={{ color: spotifyGreen }} aria-hidden="true" />
                      <span>{name}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </article>

        {/* CTA */}
        <section style={{ backgroundColor: spotifyBlack }}>
          <div className="mx-auto max-w-4xl px-4 py-16 text-center sm:px-6 md:py-20 lg:px-8">
            <p className="text-xs font-semibold uppercase tracking-[.2em]" style={{ color: spotifyGreen }}>Build a brand recognised by colour alone</p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-white md:text-4xl">
              Subtract until only the idea remains.
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-emerald-50">
              The Spotify logo proves that the strongest identities are built on the simplest metaphors. Explore tech logo inspiration and study how modern, minimalist marks distil complex products into a single gesture.
            </p>
            <Link
              href="/inspiration/tech"
              className="mt-8 inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold hover:opacity-90"
              style={{ backgroundColor: spotifyGreen, color: spotifyBlack }}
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
                <Link key={name} href={href} className="group rounded-2xl border border-gray-200 p-5 hover:shadow-md">
                  <p className="font-semibold group-hover:opacity-70" style={{ color: spotifyGreen }}>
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

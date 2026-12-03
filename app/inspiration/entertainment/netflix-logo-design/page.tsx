import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  ExternalLink,
  History,
  Layers,
  Palette,
  Type,
} from "lucide-react";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";

const pageUrl =
  "https://logoreview.org/inspiration/entertainment/netflix-logo-design";
const hero = "/images/inspiration/entertainment/netflix/netflix-logo-hero.png";
const evolution =
  "/images/inspiration/entertainment/netflix/netflix-logo-evolution.png";
const application =
  "/images/inspiration/entertainment/netflix/netflix-logo-application-01.png";

const title =
  "Netflix Logo Design Analysis: The Red N That Streamed Into a Global Icon";
const description =
  "Netflix logo design analysis: the folded red N ribbon, Netflix Red color psychology, Netflix Sans, and the evolution from DVD mail to global streaming.";

const NETFLIX_RED = "#E50914";
const DARK_RED = "#B20710";
const CANVAS_BLACK = "#141414";

// Linked taxonomy tags. "Bold" is a descriptive tag only — there is no
// /inspiration/style/bold route, so it renders as plain text.
const tags: { label: string; href?: string }[] = [
  { label: "Modern", href: "/inspiration/style/modern" },
  { label: "Bold" },
  { label: "Red", href: "/inspiration/color/red" },
  { label: "Black", href: "/inspiration/color/black" },
];

const sections = [
  {
    icon: Layers,
    label: "01 · Design Philosophy",
    heading: "Owning a letter of the alphabet",
    text: "When Netflix introduced its standalone N symbol in June 2016, the streaming world barely flinched. No press conference, no brand film, no manifesto — a narrow capital N, built from a red ribbon folded over itself against a black background, quietly replaced the seven-letter wordmark on app icons and social avatars. The company declined to comment. The design press did the talking, and what they said was that Netflix had achieved something only a handful of brands ever manage: it had claimed a single letter of the alphabet as its own. The N is not a cropped letter. It is a three-dimensional object built from one red band that folds over itself, with a pronounced drop shadow and two tones of red to give it dimension.",
    takeaway: "Own one form so completely that a single letter becomes your name.",
  },
  {
    icon: Palette,
    label: "02 · Color Psychology",
    heading: "Netflix Red and the cinematic canvas",
    text: "Netflix Red — #E50914 — is one of the most precisely engineered colors in digital branding. It is a saturated, slightly orange-tinged scarlet that sits at almost pure red with a whisper of warmth, and it was chosen for a specific reason: it glows. On black, which is where Netflix almost always places it, the red does not so much sit on the surface as emit light. That pairing is older than cinema itself — the darkened theater, the lit exit sign, the projector beam, the red velvet curtain. Netflix inherited the association from a century of film and then owned it so completely that red-and-black now reads as \u201cstreaming\u201d before it reads as anything else.",
    takeaway: "Put one saturated color on the darkest canvas you can, and let it glow.",
  },
  {
    icon: Type,
    label: "03 · Typography",
    heading: "From Gotham to Netflix Sans",
    text: "The 2014 identity created by the New York studio Gretel set the wordmark in modified Gotham — a licensed typeface that anyone willing to pay the fee could use. Netflix was now global, and its identity was, in a sense, rented. In March 2018 the company unveiled Netflix Sans, a bespoke typeface developed with the foundry Dalton Maag. The uppercase proportions were engineered to feel cinematic for billboards and title cards; the lowercase was made compact for subtitles and interface metadata. A discreet arched cut on the lowercase \u201ct\u201d echoes the cinemascopic curve of the wordmark, and the family supports more than 800 languages.",
    takeaway: "When your identity is rented, buying the letterforms buys the brand.",
  },
];

const history: [string, string, string][] = [
  [
    "1997-2000",
    "The film reel wordmark",
    "A serif wordmark split by a black-and-purple film reel — a literal, theatrical identity for a company mailing DVDs in red envelopes.",
  ],
  [
    "2000-2001",
    "The dot-com experiment",
    "A curvier wordmark inside a black oval bordered by yellow parenthesis marks, with a square replacing the dot over the \u201ci\u201d. It lasted barely a year.",
  ],
  [
    "2001-2014",
    "The cinematic arch",
    "Bold white capitals with a black drop shadow and a subtle 3D arch on a vivid red field — the mark that introduced streaming and House of Cards.",
  ],
  [
    "2014-2016",
    "The flat red wordmark",
    "Gretel's flat red letters removed the shadow and the red backdrop, arriving with \u201cThe Stack\u201d system and the first tagline, \u201cSee What's Next.\u201d",
  ],
  [
    "2016-now",
    "The folded ribbon N",
    "A standalone symbol in two tones of red on black, built to survive at sixteen pixels and to carry the brand where the wordmark could not fit.",
  ],
];

const palette = [
  {
    hex: NETFLIX_RED,
    name: "Netflix Red",
    role: "The primary mark, engineered to glow on dark surfaces",
    swatch: "text-white",
  },
  {
    hex: DARK_RED,
    name: "Symbol Dark Red",
    role: "The fold — dimension inside the two-tone N symbol",
    swatch: "text-white",
  },
  {
    hex: CANVAS_BLACK,
    name: "Interface Black",
    role: "The near-black canvas that makes poster art and red glow",
    swatch: "text-white",
  },
  {
    hex: "#FFFFFF",
    name: "Wordmark White",
    role: "The production fallback when full-color red is not available",
    swatch: "text-gray-900",
  },
];

const highlights: [string, string][] = [
  [
    "One color, one letter",
    "The strategy is restraint: red is reserved almost exclusively for the mark, the primary call to action, and progress. Everything else recedes into greys and near-black.",
  ],
  [
    "\u201cThe Stack\u201d system",
    "Gretel built the identity on uniformly sized cards that can hold show art, brand elements, or slices of the red logo — an endlessly recomposable catalog.",
  ],
  [
    "Built for sixteen pixels",
    "The symbol exists because a full seven-letter wordmark cannot survive an app icon. The N was designed for the smallest surface first.",
  ],
];

const sources: [string, string][] = [
  ["Netflix Brand Assets: Logos", "https://brand.netflix.com/en/assets/logos"],
  ["Gretel — Netflix case study", "https://gretelny.com/netflix"],
  [
    "WIRED — Netflix's new 'N' and the state of logo design",
    "https://www.wired.com/2016/06/infographic-netflixs-new-n-state-logo-design",
  ],
  [
    "Fast Company — a masterpiece of symbolic ambiguity",
    "https://www.fastcompany.com/3061155/netflixs-new-logo-is-a-masterpiece-in-symbolic-ambiguity",
  ],
  [
    "CNN Business — Netflix's stealthy new logo",
    "https://www.cnn.com/2014/05/06/tech/web/netflix-logo",
  ],
  [
    "The Verge — Netflix has its own custom font now",
    "https://www.theverge.com/2018/3/21/17147170/netflix-sans-custom-font-typeface",
  ],
  [
    "It's Nice That — Netflix unveils Netflix Sans",
    "https://www.itsnicethat.com/news/netflix-sans-typeface-dalton-maag-graphic-design-210318",
  ],
  [
    "Dalton Maag — Netflix Sans portfolio",
    "https://www.daltonmaag.com/portfolio/custom-fonts/netflix-sans.html",
  ],
  [
    "Logo Design Love — Netflix, by Gretel",
    "https://www.logodesignlove.com/netflix-identity-design",
  ],
  [
    "Mashable — Netflix just revealed a new icon logo",
    "https://mashable.com/article/netflix-new-icon",
  ],
];

const related: [string, string, string][] = [
  [
    "Entertainment Logo Design",
    "/inspiration/entertainment",
    "Streaming, film, gaming, and media brand case studies.",
  ],
  [
    "YouTube Logo Design Analysis",
    "/inspiration/entertainment/youtube-logo-design",
    "Compare red-on-black minimalism with YouTube's play-button wordmark.",
  ],
  [
    "Twitch Logo Design Analysis",
    "/inspiration/entertainment/twitch-logo-design",
    "Two entertainment brands that each claimed a single color.",
  ],
  [
    "Spotify Logo Analysis",
    "/inspiration/entertainment/spotify-logo-music",
    "A streaming identity approached from a different angle.",
  ],
  [
    "Modern Logo Design",
    "/inspiration/style/modern",
    "Flat geometry and restrained palettes that signal clarity.",
  ],
  [
    "Dynamic Logo Design",
    "/inspiration/style/dynamic",
    "How motion and directional cues suggest streaming and momentum.",
  ],
  [
    "Red Logo Design",
    "/inspiration/color/red",
    "How red captures attention, urgency, and excitement.",
  ],
  [
    "Black Logo Design",
    "/inspiration/color/black",
    "How dark canvases create premium, cinematic brand experiences.",
  ],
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
  author: {
    "@type": "Organization",
    name: "Logo Review",
    url: "https://logoreview.org",
  },
  publisher: {
    "@type": "Organization",
    name: "Logo Review",
    url: "https://logoreview.org",
  },
  mainEntityOfPage: pageUrl,
  keywords:
    "netflix logo, netflix logo design, netflix n symbol, netflix red, netflix wordmark, netflix sans, gretel netflix, streaming logo, entertainment logo, netflix logo history",
};

export const metadata: Metadata = {
  title: { absolute: `${title} | Logo Review` },
  description,
  keywords: [
    "netflix logo",
    "netflix logo design",
    "netflix n symbol",
    "netflix red",
    "netflix wordmark",
    "netflix sans",
    "gretel netflix",
    "streaming logo",
    "entertainment logo",
    "netflix logo history",
    "folded ribbon logo",
    "cinematic logo design",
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
        alt: "Original editorial illustration of a bold red folded-ribbon N symbol glowing against a dark cinematic background",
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

export default function NetflixLogoDesignPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-gray-950">
      <Header />
      <main className="flex-1">
        {/* Breadcrumb */}
        <div className="border-b border-gray-100">
          <div className="mx-auto max-w-7xl px-4 py-3 sm:px-6 lg:px-8">
            <nav
              aria-label="Breadcrumb"
              className="flex flex-wrap items-center gap-2 text-sm"
            >
              <Link href="/" className="text-gray-500 hover:text-gray-900">
                Home
              </Link>
              <span className="text-gray-300">/</span>
              <Link
                href="/inspiration"
                className="text-gray-500 hover:text-gray-900"
              >
                Inspiration
              </Link>
              <span className="text-gray-300">/</span>
              <Link
                href="/inspiration/entertainment"
                className="text-gray-500 hover:text-gray-900"
              >
                Entertainment
              </Link>
              <span className="text-gray-300">/</span>
              <span aria-current="page" className="font-medium">
                Netflix
              </span>
            </nav>
          </div>
        </div>

        {/* Hero */}
        <section className="relative overflow-hidden bg-gradient-to-br from-[#080506] via-[#230408] to-[#6d0208]">
          <div
            aria-hidden="true"
            className="absolute -right-40 -top-40 h-[30rem] w-[30rem] rounded-full blur-3xl"
            style={{ backgroundColor: "rgba(229,9,20,.28)" }}
          />
          <div
            aria-hidden="true"
            className="absolute bottom-0 left-1/4 h-72 w-72 rounded-full blur-3xl"
            style={{ backgroundColor: "rgba(178,7,16,.30)" }}
          />
          <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 sm:px-6 md:py-20 lg:grid-cols-[.9fr_1.1fr] lg:gap-14 lg:px-8 lg:py-24">
            <div className="text-center lg:text-left">
              <p className="mb-4 text-xs font-semibold uppercase tracking-[.22em] text-[#ffb3b7]">
                Entertainment / Streaming
              </p>
              <h1 className="text-balance text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
                Netflix Logo Design Analysis:{" "}
                <span style={{ color: NETFLIX_RED }}>The Red N</span> That
                Streamed Into a Global Icon
              </h1>
              <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-[#f7dedf] lg:mx-0">
                How one folded ribbon of red, set on black, claimed a single
                letter of the alphabet and became recognizable in 190 countries
                at sixteen pixels.
              </p>
              <div className="mt-7 flex flex-wrap justify-center gap-2 lg:justify-start">
                {tags.map((tag) =>
                  tag.href ? (
                    <Link
                      key={tag.label}
                      href={tag.href}
                      className="rounded-full border border-white/25 bg-white/10 px-3 py-1.5 text-sm font-medium text-white backdrop-blur-sm hover:bg-white/20"
                    >
                      {tag.label}
                    </Link>
                  ) : (
                    <span
                      key={tag.label}
                      className="rounded-full border border-dashed border-white/25 bg-white/5 px-3 py-1.5 text-sm font-medium text-white/80"
                      title="Descriptive style tag"
                    >
                      {tag.label}
                    </span>
                  )
                )}
              </div>
            </div>
            <figure>
              <img
                src={hero}
                alt="Original editorial illustration of a bold red folded-ribbon N symbol glowing against a dark cinematic background, Netflix logo design analysis artwork"
                width={1536}
                height={1024}
                className="h-auto w-full rounded-2xl border border-[#ffb3b7]/30 shadow-2xl"
                fetchPriority="high"
              />
              <figcaption className="mt-3 text-xs leading-5 text-[#f7dedf]">
                Original editorial illustration for Logo Review; official
                Netflix trademark artwork is not reproduced.
              </figcaption>
            </figure>
          </div>
        </section>

        {/* Brand summary */}
        <section
          aria-label="Netflix brand summary"
          className="border-b border-gray-100"
        >
          <div className="mx-auto max-w-7xl px-4 py-9 sm:px-6 lg:px-8">
            <dl className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {[
                [
                  "Industry",
                  "Entertainment / Streaming",
                  "Global streaming service and studio",
                ],
                [
                  "Style",
                  "Modern · Bold",
                  "Dimensional, cinematic, reductive",
                ],
                [
                  "Colors",
                  "Red · Black",
                  "Netflix Red on a black canvas",
                ],
                [
                  "Founded",
                  "1997",
                  "Scotts Valley, California",
                ],
              ].map(([label, value, note]) => (
                <div
                  key={label}
                  className="rounded-2xl border border-gray-200 bg-gray-50/70 p-5"
                >
                  <dt className="text-xs font-semibold uppercase tracking-wider text-gray-500">
                    {label}
                  </dt>
                  <dd className="mt-2 text-lg font-semibold">{value}</dd>
                  <p className="mt-1 text-sm text-gray-500">{note}</p>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* Editorial sections */}
        <article>
          <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 md:py-20 lg:px-8">
            {sections.map(({ icon: Icon, label, heading, text, takeaway }, idx) => (
              <section key={label} className="mb-16 md:mb-24">
                <div className="grid items-center gap-8 lg:grid-cols-[1.1fr_.9fr] lg:gap-14">
                  <div className={idx % 2 === 1 ? "lg:order-2" : ""}>
                    <p
                      className="mb-2 text-xs font-semibold uppercase tracking-[.2em]"
                      style={{ color: DARK_RED }}
                    >
                      {label}
                    </p>
                    <h2 className="mb-4 text-2xl font-bold tracking-tight md:text-3xl">
                      {heading}
                    </h2>
                    <p className="max-w-3xl text-base leading-8 text-gray-600">
                      {text}
                    </p>
                  </div>
                  <div className={idx % 2 === 1 ? "lg:order-1" : ""}>
                    <div
                      className="rounded-3xl border p-8 text-white"
                      style={{
                        borderColor: NETFLIX_RED,
                        backgroundColor: "#1c0407",
                      }}
                    >
                      <Icon
                        className="mb-6 h-9 w-9"
                        style={{ color: NETFLIX_RED }}
                        aria-hidden="true"
                      />
                      <p
                        className="text-xs font-semibold uppercase tracking-wider"
                        style={{ color: "#ff8f95" }}
                      >
                        Design takeaway
                      </p>
                      <p className="mt-3 text-2xl font-bold">{takeaway}</p>
                    </div>
                  </div>
                </div>
              </section>
            ))}

            {/* Color palette */}
            <section className="mb-16 md:mb-24">
              <p
                className="mb-2 text-xs font-semibold uppercase tracking-[.2em]"
                style={{ color: DARK_RED }}
              >
                Color palette
              </p>
              <h2 className="mb-6 text-2xl font-bold tracking-tight md:text-3xl">
                Two reds, one canvas
              </h2>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {palette.map((c) => (
                  <div
                    key={c.name}
                    className="overflow-hidden rounded-2xl border border-gray-200"
                  >
                    <div
                      className="flex h-28 items-center justify-center"
                      style={{ backgroundColor: c.hex }}
                    >
                      <span
                        className={`text-2xl font-bold ${c.swatch}`}
                        style={{ textShadow: "0 2px 8px rgba(0,0,0,.35)" }}
                      >
                        {c.hex}
                      </span>
                    </div>
                    <div className="p-4">
                      <p className="font-semibold">{c.name}</p>
                      <p className="mt-1 text-sm text-gray-600">{c.role}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Historical evolution */}
            <section className="mb-16 md:mb-24">
              <p
                className="mb-2 text-xs font-semibold uppercase tracking-[.2em]"
                style={{ color: DARK_RED }}
              >
                04 · Historical evolution
              </p>
              <h2 className="mb-4 text-2xl font-bold tracking-tight md:text-3xl">
                From film reel to folded ribbon
              </h2>
              <p className="max-w-3xl text-base leading-8 text-gray-600">
                Netflix’s logo history spans five distinct eras, each mapping
                onto a decisive shift in the company’s identity — from DVD
                startup to streaming pioneer to global entertainment studio.
              </p>
              <figure className="mt-8 overflow-hidden rounded-3xl border border-gray-200 bg-[#faf8f7] p-3 shadow-sm">
                <img
                  src={evolution}
                  alt="Timeline of Netflix logo evolution from the 1997 film reel wordmark through the 2001 cinematic arch to the 2014 flat red wordmark and the 2016 folded-ribbon N symbol"
                  width={1536}
                  height={1024}
                  className="h-auto w-full rounded-2xl"
                  loading="lazy"
                />
                <figcaption className="px-2 pb-1 pt-3 text-xs leading-5 text-gray-500">
                  Original educational illustration; eras are simplified visual
                  approximations, not official Netflix artwork.
                </figcaption>
              </figure>
              <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {history.map(([period, heading, text]) => (
                  <li
                    key={period}
                    className="rounded-2xl border border-gray-200 p-5"
                  >
                    <p
                      className="text-sm font-bold"
                      style={{ color: DARK_RED }}
                    >
                      {period}
                    </p>
                    <p className="mt-1 font-semibold">{heading}</p>
                    <p className="mt-2 text-sm leading-6 text-gray-600">
                      {text}
                    </p>
                  </li>
                ))}
              </ol>
            </section>

            {/* Design highlights */}
            <section className="mb-16 md:mb-24">
              <div className="grid items-center gap-8 lg:grid-cols-[1.1fr_.9fr] lg:gap-14">
                <div>
                  <p
                    className="mb-2 text-xs font-semibold uppercase tracking-[.2em]"
                    style={{ color: DARK_RED }}
                  >
                    05 · Design highlights
                  </p>
                  <h2 className="mb-4 text-2xl font-bold tracking-tight md:text-3xl">
                    The Stack and the power of restraint
                  </h2>
                  <p className="max-w-3xl text-base leading-8 text-gray-600">
                    The Netflix identity is built on a principle that sounds
                    simple and is extraordinarily difficult to execute: use one
                    color, use one letter, and make both unforgettable. The N
                    symbol’s success is measured in the same currency as
                    Twitch’s Glitch or Apple’s apple — instant recognition at a
                    glance. When a red folded N appears on a phone’s home
                    screen, no user needs to read a word. The Stack solved a
                    different problem: how to give a global brand a flexible
                    identity that works across cultures, languages, and media
                    without falling apart. The answer was cards — uniformly
                    sized rectangles that can hold anything, stacked, shuffled,
                    and animated into an endless, living catalog.
                  </p>
                </div>
                <div className="grid gap-3">
                  {highlights.map(([heading, desc]) => (
                    <div
                      key={heading}
                      className="rounded-2xl border border-gray-200 bg-gray-50 p-5"
                    >
                      <p className="font-semibold text-gray-900">{heading}</p>
                      <p className="mt-1 text-sm text-gray-600">{desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* Brand application */}
            <section className="mb-16 md:mb-24">
              <div className="grid items-center gap-8 lg:grid-cols-[.9fr_1.1fr] lg:gap-14">
                <div>
                  <p
                    className="mb-2 text-xs font-semibold uppercase tracking-[.2em]"
                    style={{ color: DARK_RED }}
                  >
                    06 · Brand application
                  </p>
                  <h2 className="mb-4 text-2xl font-bold tracking-tight md:text-3xl">
                    One identity, every screen
                  </h2>
                  <p className="max-w-3xl text-base leading-8 text-gray-600">
                    The identity moves from a darkened living room to a phone
                    home screen, a laptop trailer bumper, and a billboard. Red
                    stays the anchor while poster art supplies the changing
                    color. That chromatic discipline is the strategy: because
                    red appears so sparingly, every red element on screen
                    carries maximum weight. A red Play button on a black canvas
                    does not need a label — the color is the label.
                  </p>
                </div>
                <figure className="overflow-hidden rounded-3xl border border-gray-200 bg-white p-3 shadow-sm">
                  <img
                    src={application}
                    alt="Netflix-style red N identity applied across a darkened living room TV screen, a smartphone app icon, a laptop trailer bumper, and ambient red lighting"
                    width={1536}
                    height={1024}
                    className="h-auto w-full rounded-2xl"
                    loading="lazy"
                  />
                  <figcaption className="px-2 pb-1 pt-3 text-xs leading-5 text-gray-500">
                    Original editorial application scene; no official Netflix
                    campaign or product imagery is reproduced.
                  </figcaption>
                </figure>
              </div>
            </section>

            {/* Brand background + sources */}
            <section className="border-t border-gray-100 pt-12">
              <div className="grid gap-8 lg:grid-cols-[1.1fr_.9fr]">
                <div>
                  <p
                    className="mb-2 text-xs font-semibold uppercase tracking-[.2em]"
                    style={{ color: DARK_RED }}
                  >
                    Brand background
                  </p>
                  <h2 className="mb-4 text-2xl font-bold tracking-tight md:text-3xl">
                    From DVD envelopes to a global studio
                  </h2>
                  <p className="text-base leading-8 text-gray-600">
                    Netflix was founded on August 29, 1997, by Reed Hastings and
                    Marc Randolph in Scotts Valley, California, and incorporated
                    under the code name “Kibble” before becoming
                    Netflix — a portmanteau of “net” and
                    “flix.” The founding idea was simple: rent DVDs by
                    mail without late fees, due dates, or shipping costs. The
                    company went public on the NASDAQ on May 29, 2002, at $15 a
                    share, and pivoted to streaming in 2007. Original
                    programming began with House of Cards in 2013. Today Netflix
                    is headquartered in Los Gatos, California, and serves
                    hundreds of millions of subscribers worldwide — and through
                    every transformation, the identity has held its core: a red
                    mark on a black canvas.
                  </p>
                  <div className="mt-6 flex flex-wrap gap-3">
                    <a
                      href="https://brand.netflix.com/en/assets/logos"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold text-white hover:opacity-90"
                      style={{ backgroundColor: DARK_RED }}
                    >
                      Netflix brand assets <ExternalLink className="h-4 w-4" />
                    </a>
                    <a
                      href="https://gretelny.com/netflix"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl border border-gray-300 bg-white px-4 py-2.5 text-sm font-semibold text-gray-700 hover:border-gray-400"
                    >
                      Gretel case study <ExternalLink className="h-4 w-4" />
                    </a>
                  </div>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  {[
                    ["Founded", "August 29, 1997"],
                    ["Founders", "Reed Hastings · Marc Randolph"],
                    ["Headquarters", "Los Gatos, California"],
                    ["IPO", "May 29, 2002 · NASDAQ"],
                    ["Signature red", NETFLIX_RED],
                    ["N symbol", "June 2016 · folded ribbon"],
                  ].map(([label, value]) => (
                    <div
                      key={label}
                      className="rounded-2xl border border-gray-200 bg-gray-50 p-5"
                    >
                      <dt className="text-xs font-semibold uppercase tracking-wider text-gray-500">
                        {label}
                      </dt>
                      <dd className="mt-2 font-semibold">{value}</dd>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* Authoritative sources */}
            <section className="mt-16 border-t border-gray-100 pt-12">
              <p
                className="mb-2 text-xs font-semibold uppercase tracking-[.2em]"
                style={{ color: DARK_RED }}
              >
                Authoritative sources
              </p>
              <h2 className="mb-6 text-2xl font-bold tracking-tight md:text-3xl">
                Where this analysis comes from
              </h2>
              <ul className="grid gap-3 md:grid-cols-2">
                {sources.map(([label, href]) => (
                  <li key={href}>
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-start gap-2 rounded-2xl border border-gray-200 p-4 text-sm hover:shadow-sm"
                    >
                      <ExternalLink
                        className="mt-0.5 h-4 w-4 shrink-0 text-gray-400 group-hover:text-gray-600"
                        aria-hidden="true"
                      />
                      <span className="text-gray-700 group-hover:text-gray-900">
                        {label}
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </article>

        {/* CTA */}
        <section style={{ backgroundColor: CANVAS_BLACK }}>
          <div className="mx-auto max-w-4xl px-4 py-16 text-center sm:px-6 md:py-20 lg:px-8">
            <p
              className="text-xs font-semibold uppercase tracking-[.2em]"
              style={{ color: "#ff8f95" }}
            >
              Press play on a brand people can’t stop watching
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-white md:text-4xl">
              Own one color absolutely.
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-gray-300">
              The Netflix logo proves that the most powerful identities are
              often the most restrained — one letter, one color, one black
              background. Explore entertainment logo inspiration and learn how
              modern, bold marks command attention.
            </p>
            <Link
              href="/inspiration/entertainment"
              className="mt-8 inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold text-white hover:opacity-90"
              style={{ backgroundColor: NETFLIX_RED }}
            >
              Explore entertainment logos <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </section>

        {/* Related links */}
        <section
          aria-labelledby="related"
          className="border-b border-gray-100 bg-white"
        >
          <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
            <h2 id="related" className="text-xl font-bold">
              Related logo design inspiration
            </h2>
            <div className="mt-6 grid gap-4 md:grid-cols-3">
              {related.map(([name, href, note]) => (
                <Link
                  key={name}
                  href={href}
                  className="group rounded-2xl border border-gray-200 p-5 hover:shadow-md"
                >
                  <p
                    className="font-semibold group-hover:opacity-80"
                    style={{ color: DARK_RED }}
                  >
                    {name}
                    <ArrowRight className="ml-2 inline h-4 w-4" />
                  </p>
                  <p className="mt-2 text-sm text-gray-500">{note}</p>
                </Link>
              ))}
            </div>
            <p className="mt-6 flex items-center gap-2 text-xs text-gray-500">
              <History className="h-3.5 w-3.5" aria-hidden="true" />
              Netflix logo eras: 1997 film reel, 2000 dot-com oval, 2001
              cinematic arch, 2014 flat red wordmark, 2016 folded ribbon N.
            </p>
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

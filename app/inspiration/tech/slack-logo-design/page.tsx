import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ExternalLink, Palette, Type, Layers } from "lucide-react";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";

const pageUrl = "https://logoreview.org/inspiration/tech/slack-logo-design";
const hero = "/images/inspiration/tech/slack/slack-logo-hero.png";
const evolution = "/images/inspiration/tech/slack/slack-logo-evolution.png";
const application = "/images/inspiration/tech/slack/slack-logo-application-01.png";
const title = "Slack Logo Design Analysis: Eight Petals, One Conversation";
const description =
  "Slack logo design analysis: how the eight-petal flower mark evolved from an 11-color hashtag, the four-color palette's collaboration meaning, and Pentagram's 2019 octothorpe redesign.";

const aubergine = "#4A154B";
const slackRed = "#E01E5A";
const slackYellow = "#ECB22E";
const slackGreen = "#2EB67D";
const slackBlue = "#36C5F0";

const tags: [string, string][] = [
  ["Modern", "/inspiration/style/modern"],
  ["Geometric", "/inspiration/style/geometric"],
  ["Multi-color", "/inspiration/color/multi-color"],
  ["Purple", "/inspiration/color/purple"],
  ["Red", "/inspiration/color/red"],
  ["Yellow", "/inspiration/color/yellow"],
  ["Green", "/inspiration/color/green"],
  ["Blue", "/inspiration/color/blue"],
];

const sections = [
  {
    icon: Layers,
    label: "01 · Design philosophy",
    heading: "Deconstructing the hashtag",
    text: "Slack's mark is one of the few corporate logos that tells you what the product does before you read a word of marketing copy. Four colored droplets and four colored lozenges pinwheel into a shape that reads at once as a flower, a cluster of speech bubbles and an abstracted hashtag — and all three readings were intended. The 2013 original was a hashtag too: an eleven-color octothorpe rotated eighteen degrees, the very character that prefixed every channel name in the app. Pentagram did not replace it in 2019 so much as dismantle it. The octothorpe's four diagonals became the structural skeleton, two new shape types were added on top, and eleven colors were reduced to four. An evolution, not a revolution.",
    takeaway: "Deconstruct the original. Keep its DNA, not its detail.",
  },
  {
    icon: Palette,
    label: "02 · Color psychology",
    heading: "Four colors, four conversations",
    text: "Slack's palette works on two layers: the four colors of the mark itself, and the deep aubergine that holds everything together. Aubergine (#4A154B) is the sidebar surface every user sees the moment they open the app — warm, saturated and slightly mysterious in a category that defaults to white, grey or corporate blue. It is the most recognizable navigation surface in enterprise software, and it makes the product feel inhabited rather than utilitarian. The four logo colors each carry exactly one job. Red (#E01E5A) is urgency: mentions, notification badges, error states. Yellow (#ECB22E) is recognition: reactions, highlights, the star. Green (#2EB67D) is presence: the status dot beside a name. Blue (#36C5F0) is exchange: links, interactive elements, the send action. Together they encode the complete cycle of workplace communication.",
    takeaway: "Give each color one job, then let them complete a cycle.",
  },
  {
    icon: Type,
    label: "03 · Typography",
    heading: "From Sharpie scrawl to sharp edges",
    text: "The Slack wordmark has always been set in lowercase — a deliberate rejection of all-caps corporate authority, and the reason the name reads as a voice rather than a statement. The 2013 version was a rounded, hand-drawn sans-serif that Fast Company called a \"Sharpie scrawl\": playful, but inconsistent across surfaces and short on the geometric discipline a global brand needs. The 2019 refresh replaced the scrawl with clean, structured letterforms in a custom variant of Lato, keeping the lowercase informality while gaining the precision required to reproduce crisply from a favicon to a billboard. The lowercase commitment survived; the scrawl did not. That trade — keep the spirit, refine the execution — is the same discipline Pentagram applied to the symbol.",
    takeaway: "Keep the tone of voice; engineer the letterforms.",
  },
];

const history: [string, string][] = [
  ["2013", "Slack launches in August with an eleven-color octothorpe rotated eighteen degrees in a plaid argyle pattern. The symbol is the hashtag that prefixes every channel name in the product."],
  ["2013–2018", "Eleven colors and a precise rotation make the mark fragile — Slack itself called the variants \"simply awful.\" Black-and-white, squared and icon-only versions multiply, and the identity fragments."],
  ["2019", "On January 16, Pentagram's Michael Bierut and Slack's in-house team replace the plaid hashtag with four droplets and four lozenges in red, yellow, green and blue, anchored by the aubergine surface color."],
  ["2019", "The redesign lands ahead of Slack's direct listing on the New York Stock Exchange — a scalable, single-color-safe identity built for public scrutiny."],
  ["2020", "Salesforce acquires Slack for $27.7 billion, one of the largest software acquisitions in history. The four-color flower carries the brand intact into its next chapter."],
  ["Today", "Aubergine sidebar, four-color flower, lowercase wordmark. A mark that models how separate people, channels and teams converge into one conversation."],
];

const highlights: [string, string][] = [
  ["Eleven colors became four", "Every element that made the old identity fragile — the rotation, the plaid, the rounded scrawl, the multiple logo variants — was removed. The four colors that survived are not decoration; they are the brand."],
  ["Legible from 16px to a wall", "No transparency, no overlap, no rotation. Four geometrically simple shapes that reproduce identically in print, on screen and in embroidery, with no twenty-page guidelines document needed to police usage."],
  ["A mark that models collaboration", "Droplets read as speech bubbles, lozenges as message containers. Separate forms, woven together and bursting open — which is precisely what Slack does for the teams that use it."],
];

const related: [string, string, string][] = [
  ["Tech Logo Design", "/inspiration/tech", "Case studies from software, collaboration and technology brands."],
  ["Notion Logo Design", "/inspiration/tech/notion-logo-design", "Contrast Slack's eight-petal multi-color mark with Notion's minimalist hand-drawn N."],
  ["Zoom Logo Design", "/inspiration/tech/zoom-logo-design", "Compare Slack's collaboration-led branding with Zoom's clean communication identity."],
  ["Modern Logo Design", "/inspiration/style/modern", "Clean geometry and restrained type for contemporary brands."],
  ["Geometric Logo Design", "/inspiration/style/geometric", "How structured shapes and precise proportions create memorable marks."],
  ["Multi-color Logo Design", "/inspiration/color/multi-color", "How brands use multi-color palettes to signal diversity and energy."],
  ["eBay Logo Design", "/inspiration/retail/ebay-logo-design", "Two multi-color philosophies: Slack's four-color flower and eBay's four-color wordmark."],
  ["Purple Logo Design", "/inspiration/color/purple", "How aubergine and other purple tones create warmth and distinction."],
  ["Red Logo Design", "/inspiration/color/red", "How red captures attention and urgency in brand identities."],
  ["Yellow Logo Design", "/inspiration/color/yellow", "How yellow communicates optimism, warmth and discovery."],
  ["Green Logo Design", "/inspiration/color/green", "How green conveys presence, growth and success."],
  ["Blue Logo Design", "/inspiration/color/blue", "How blue signals clarity, openness and communication."],
];

const sources: [string, string][] = [
  ["Say hello, new logo — Slack Blog", "https://slack.com/intl/en-in/blog/news/say-hello-new-logo"],
  ["Pentagram deconstructs Slack's hashtag logo — Dezeen", "https://www.dezeen.com/2019/01/17/slack-logo-rebrand-pentagram"],
  ["Slack's new logo ditches the beloved plaid hashtag — Fast Company", "https://www.fastcompany.com/90293045/slacks-new-logo-ditches-the-beloved-plaid-hashtag"],
  ["Slack has a new logo because the last one was 'simply awful' — CNBC", "https://www.cnbc.com/2019/01/17/slack-has-a-new-logo-because-the-last-one-was-simply-awful.html"],
  ["Slack brand guidelines — official PDF", "https://cdn.shopify.com/s/files/1/0565/3423/7349/files/slack-2020.pdf"],
  ["Say hello to Slack — TechCrunch, 2013", "https://techcrunch.com/2013/08/14/say-hello-to-slack-the-newest-enterprise-social-network-and-the-latest-effort-from-flickr-co-founder-stewart-butterfields-tiny-speck"],
  ["Stewart Butterfield — Wikipedia", "https://en.wikipedia.org/wiki/Stewart_Butterfield"],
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
  keywords:
    "slack logo, slack logo design, slack logo history, slack octothorpe, slack hashtag logo, slack flower logo, slack color palette, slack brand colors, pentagram slack, slack logo redesign, slack logo evolution, multi-color logo, enterprise collaboration logo, tech logo design",
};

export const metadata: Metadata = {
  title: { absolute: `${title} | Logo Review` },
  description,
  keywords: [
    "slack logo",
    "slack logo design",
    "slack logo history",
    "slack octothorpe",
    "slack hashtag logo",
    "slack flower logo",
    "slack color palette",
    "slack brand colors",
    "pentagram slack",
    "slack logo redesign",
    "slack logo evolution",
    "multi-color logo",
    "enterprise collaboration logo",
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
        width: 1536,
        height: 1024,
        alt: "Slack workspace interface displayed on a laptop screen showing the four-color eight-petal flower logo on the deep aubergine purple sidebar",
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

export default function SlackLogoDesignPage() {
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
              <span aria-current="page" className="font-medium">Slack</span>
            </nav>
          </div>
        </div>

        {/* Hero */}
        <section className="relative overflow-hidden bg-gradient-to-br from-[#3B103D] via-[#2E0B31] to-[#1B0620]">
          <div aria-hidden="true" className="absolute -left-24 -top-24 h-80 w-80 rounded-full blur-3xl opacity-30" style={{ backgroundColor: slackRed }} />
          <div aria-hidden="true" className="absolute right-0 top-6 h-72 w-72 rounded-full blur-3xl opacity-25" style={{ backgroundColor: slackBlue }} />
          <div aria-hidden="true" className="absolute bottom-0 left-1/3 h-64 w-64 rounded-full blur-3xl opacity-20" style={{ backgroundColor: slackYellow }} />
          <div aria-hidden="true" className="absolute -bottom-12 right-1/4 h-64 w-64 rounded-full blur-3xl opacity-25" style={{ backgroundColor: slackGreen }} />
          <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 sm:px-6 md:py-20 lg:grid-cols-[.9fr_1.1fr] lg:gap-14 lg:px-8 lg:py-24">
            <div className="text-center lg:text-left">
              <p className="mb-4 text-xs font-semibold uppercase tracking-[.22em] text-white/70">Tech / Enterprise Collaboration</p>
              <h1 className="text-balance text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
                Slack Logo Design Analysis:
                <span className="mt-2 block">
                  <span style={{ color: slackRed }}>Eight</span>{" "}
                  <span style={{ color: slackYellow }}>Petals,</span>{" "}
                  <span style={{ color: slackGreen }}>One</span>{" "}
                  <span style={{ color: slackBlue }}>Conversation</span>
                </span>
              </h1>
              <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-purple-50 lg:mx-0">
                How an eleven-color hashtag became a four-color flower — and why the most colorful mark in enterprise software is also the most disciplined.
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
                alt="Slack workspace interface displayed on a laptop screen showing the four-color eight-petal flower logo on the deep aubergine purple sidebar"
                width={1536}
                height={1024}
                className="h-auto w-full rounded-2xl border border-white/20 shadow-2xl"
                fetchPriority="high"
              />
              <figcaption className="mt-3 text-xs leading-5 text-purple-100">
                Original editorial illustration for design analysis, showing Slack's four-color mark in its everyday workspace context.
              </figcaption>
            </figure>
          </div>
        </section>

        {/* Brand Summary */}
        <section aria-label="Slack brand summary" className="border-b border-gray-100">
          <div className="mx-auto max-w-7xl px-4 py-9 sm:px-6 lg:px-8">
            <dl className="grid gap-4 sm:grid-cols-4">
              {[
                ["Industry", "Tech / Collaboration", "Workplace messaging platform"],
                ["Style", "Modern · Geometric", "Structure with warmth"],
                ["Colors", "Aubergine + 4", "Multi-color mark"],
                ["Founded", "2013", "Vancouver & San Francisco"],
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
                    <p className="mb-2 text-xs font-semibold uppercase tracking-[.2em]" style={{ color: aubergine }}>{label}</p>
                    <h2 className="mb-4 text-2xl font-bold tracking-tight md:text-3xl">{heading}</h2>
                    <p className="max-w-3xl text-base leading-8 text-gray-600">{text}</p>
                  </div>
                  <div className={idx % 2 === 1 ? "lg:order-1" : ""}>
                    <div className="rounded-3xl border p-8 text-white" style={{ borderColor: slackYellow, backgroundColor: aubergine }}>
                      <Icon className="mb-6 h-9 w-9" style={{ color: slackYellow }} aria-hidden="true" />
                      <p className="text-xs font-semibold uppercase tracking-wider" style={{ color: slackYellow }}>Design takeaway</p>
                      <p className="mt-3 text-2xl font-bold">{takeaway}</p>
                    </div>
                  </div>
                </div>
              </section>
            ))}

            {/* Color palette display */}
            <section className="mb-16 md:mb-24">
              <p className="mb-2 text-xs font-semibold uppercase tracking-[.2em]" style={{ color: aubergine }}>Color palette</p>
              <h2 className="mb-6 text-2xl font-bold tracking-tight md:text-3xl">One surface, four signals</h2>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
                {[
                  { hex: "#4A154B", name: "Aubergine", role: "Sidebar surface · the room where it happens", on: "#ffffff" },
                  { hex: "#E01E5A", name: "Slack Red", role: "Urgency · mentions and alerts", on: "#ffffff" },
                  { hex: "#ECB22E", name: "Slack Yellow", role: "Recognition · reactions and stars", on: "#3f2a00" },
                  { hex: "#2EB67D", name: "Slack Green", role: "Presence · available and online", on: "#ffffff" },
                  { hex: "#36C5F0", name: "Slack Blue", role: "Exchange · links and the send action", on: "#0b3b4a" },
                ].map((c) => (
                  <div key={c.name} className="overflow-hidden rounded-2xl border border-gray-200">
                    <div className="flex h-28 items-center justify-center" style={{ backgroundColor: c.hex }}>
                      <span className="text-sm font-bold tracking-wide" style={{ color: c.on }}>{c.hex}</span>
                    </div>
                    <div className="p-4">
                      <p className="font-semibold">{c.name}</p>
                      <p className="mt-1 text-sm text-gray-600">{c.role}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Historical Evolution */}
            <section className="mb-16 md:mb-24">
              <p className="mb-2 text-xs font-semibold uppercase tracking-[.2em]" style={{ color: aubergine }}>04 · Historical evolution</p>
              <h2 className="mb-4 text-2xl font-bold tracking-tight md:text-3xl">From an eleven-color octothorpe to an eight-petal flower</h2>
              <p className="max-w-3xl text-base leading-8 text-gray-600">
                Slack's visual history is short — roughly a decade and one decisive redesign — but each stage maps onto a turning point in the company's life. The first mark was product-led, built from the character that organised every conversation. The second is brand-led, built from the structure of collaboration itself.
              </p>
              <figure className="mt-8 overflow-hidden rounded-3xl border border-gray-200 bg-[#fbf7fb] p-3 shadow-sm">
                <img
                  src={evolution}
                  alt="Two-stage Slack logo evolution from the 2013 eleven-color rotated octothorpe hashtag to the 2019 Pentagram four-color eight-petal flower redesign"
                  width={2172}
                  height={724}
                  className="h-auto w-full rounded-2xl"
                  loading="lazy"
                />
                <figcaption className="px-2 pb-1 pt-3 text-xs leading-5 text-gray-500">
                  Editorial timeline showing the 2013 eleven-color octothorpe beside the 2019 four-color eight-petal flower — same DNA, a fraction of the complexity.
                </figcaption>
              </figure>
              <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {history.map(([period, text]) => (
                  <li key={period + text.slice(0, 12)} className="rounded-2xl border border-gray-200 p-5">
                    <p className="text-sm font-bold" style={{ color: aubergine }}>{period}</p>
                    <p className="mt-2 text-sm leading-6 text-gray-600">{text}</p>
                  </li>
                ))}
              </ol>
            </section>

            {/* Design Highlights */}
            <section className="mb-16 md:mb-24">
              <div className="grid items-center gap-8 lg:grid-cols-[1.1fr_.9fr] lg:gap-14">
                <div>
                  <p className="mb-2 text-xs font-semibold uppercase tracking-[.2em]" style={{ color: aubergine }}>05 · Design highlights</p>
                  <h2 className="mb-4 text-2xl font-bold tracking-tight md:text-3xl">Why four colors survived the cull</h2>
                  <p className="max-w-3xl text-base leading-8 text-gray-600">
                    The most consequential decision in Slack's 2019 redesign was the same one that defined eBay's 2012 refresh: what to keep. Pentagram stripped away the eleven-color palette, the eighteen-degree rotation, the plaid pattern, the rounded wordmark and the multiple logo variants — everything that made the old identity fragile. What survived was the octothorpe's structural DNA and four of its eleven colors. The result carries the same recognition in a fraction of the visual complexity, and the aubergine surface gives all of it somewhere to live.
                  </p>
                </div>
                <div className="grid gap-3">
                  {highlights.map(([title, desc]) => (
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
                  <p className="mb-2 text-xs font-semibold uppercase tracking-[.2em]" style={{ color: aubergine }}>06 · Brand application</p>
                  <h2 className="mb-4 text-2xl font-bold tracking-tight md:text-3xl">One mark, every surface</h2>
                  <p className="max-w-3xl text-base leading-8 text-gray-600">
                    Slack's identity has to survive a sidebar, an app icon, a sticker sheet, a mug and a conference wall. Because each of the four shapes is a high-contrast unit, the mark stays legible at any size and in any medium — and because it is designed to work in a single color, it never breaks when ink is limited. The aubergine surface gives every application a room to sit in; the four colors give each surface something to say.
                  </p>
                </div>
                <figure className="overflow-hidden rounded-3xl border border-gray-200 bg-white p-3 shadow-sm">
                  <img
                    src={application}
                    alt="Slack four-color eight-petal flower identity applied across a laptop workspace, smartphone app icon, notepad, mug, wall poster, sticker sheet and color swatches"
                    width={1672}
                    height={941}
                    className="h-auto w-full rounded-2xl"
                    loading="lazy"
                  />
                  <figcaption className="px-2 pb-1 pt-3 text-xs leading-5 text-gray-500">
                    Editorial application scene showing how the Slack four-color identity scales across real workspace touchpoints.
                  </figcaption>
                </figure>
              </div>
            </section>

            {/* Brand Background + External Sources */}
            <section className="border-t border-gray-100 pt-12">
              <div className="grid gap-8 lg:grid-cols-[1.1fr_.9fr]">
                <div>
                  <p className="mb-2 text-xs font-semibold uppercase tracking-[.2em]" style={{ color: aubergine }}>Brand background</p>
                  <h2 className="mb-4 text-2xl font-bold tracking-tight md:text-3xl">From a failed game to a $27.7 billion conversation</h2>
                  <p className="text-base leading-8 text-gray-600">
                    Stewart Butterfield had already co-founded Flickr before he started the company that became Slack. In 2009 he co-founded Tiny Speck, a game studio whose project Glitch was built on a janky internal chat tool assembled on top of IRC so a distributed team could talk to itself. When Glitch shut down in November 2012, the team realised the communication system was worth more than the game. Slack — the Searchable Log of All Conversation and Knowledge — launched in beta in August 2013 and publicly in February 2014, reaching a billion-dollar valuation within eight months. It listed on the New York Stock Exchange in 2019, and Salesforce acquired it in December 2020 for $27.7 billion. The playfulness, the refusal to look like traditional enterprise software and the commitment to making work feel human all trace back to a team of game developers who wanted a better way to talk to each other.
                  </p>
                  <div className="mt-6 flex flex-wrap gap-3">
                    <a href="https://slack.com/intl/en-in/blog/news/say-hello-new-logo" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold text-white hover:opacity-90" style={{ backgroundColor: aubergine }}>
                      Slack: say hello to the new logo <ExternalLink className="h-4 w-4" />
                    </a>
                    <a href="https://www.dezeen.com/2019/01/17/slack-logo-rebrand-pentagram" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-xl border border-gray-300 bg-white px-4 py-2.5 text-sm font-semibold text-gray-700 hover:border-gray-400">
                      Pentagram on deconstructing the hashtag <ExternalLink className="h-4 w-4" />
                    </a>
                  </div>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  {[
                    ["Founded", "2013 · Vancouver & SF"],
                    ["Co-founders", "Butterfield · Henderson · Costello · Mourachov"],
                    ["Name", "Searchable Log of All Conversation and Knowledge"],
                    ["2019 Redesign", "Pentagram · Michael Bierut"],
                    ["Palette", "Aubergine + Red · Yellow · Green · Blue"],
                    ["Acquired", "Salesforce · 2020 · $27.7B"],
                  ].map(([label, value]) => (
                    <div key={label} className="rounded-2xl border border-gray-200 bg-gray-50 p-5">
                      <dt className="text-xs font-semibold uppercase tracking-wider text-gray-500">{label}</dt>
                      <dd className="mt-2 font-semibold">{value}</dd>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* Authoritative sources */}
            <section aria-labelledby="sources" className="mt-14 border-t border-gray-100 pt-12">
              <h2 id="sources" className="text-xl font-bold">Authoritative sources</h2>
              <ul className="mt-6 grid gap-3 md:grid-cols-2">
                {sources.map(([name, href]) => (
                  <li key={href}>
                    <a href={href} target="_blank" rel="noopener noreferrer" className="flex items-start gap-2 text-sm text-gray-600 hover:text-gray-900">
                      <ExternalLink className="mt-0.5 h-4 w-4 shrink-0 text-gray-400" aria-hidden="true" />
                      <span>{name}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </article>

        {/* CTA */}
        <section style={{ backgroundColor: aubergine }}>
          <div className="mx-auto max-w-4xl px-4 py-16 text-center sm:px-6 md:py-20 lg:px-8">
            <p className="text-xs font-semibold uppercase tracking-[.2em]" style={{ color: slackYellow }}>Build a brand that speaks before it says a word</p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-white md:text-4xl">
              Geometric and human are not opposites.
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-purple-100">
              The Slack logo proves a mark can be structured and warm at the same time. Explore tech logo inspiration and see how modern, geometric identities balance precision with personality.
            </p>
            <Link
              href="/inspiration/tech"
              className="mt-8 inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold text-white hover:opacity-90"
              style={{ backgroundColor: slackRed }}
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
                <Link key={href} href={href} className="group rounded-2xl border border-gray-200 p-5 hover:shadow-md">
                  <p className="font-semibold group-hover:opacity-70" style={{ color: aubergine }}>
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

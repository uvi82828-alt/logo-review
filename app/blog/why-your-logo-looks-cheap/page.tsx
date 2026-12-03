import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";

const canonical = "https://logoreview.org/blog/why-your-logo-looks-cheap";
const title = "Why Your Logo Looks Cheap (and How to Fix It)";
const seoTitle = "Why Your Logo Looks Cheap | Logo Review Diagnostic Guide";
const description =
  "Why does your logo look cheap? Learn how to diagnose weak typography, spacing, effects, production quality, and brand fit before you redesign with confidence.";
const heroImage =
  "/images/blog/why-your-logo-looks-cheap/logo-quality-review-board.png";
export const metadata: Metadata = {
  title: { absolute: seoTitle },
  description,
  keywords: [
    "why your logo looks cheap",
    "cheap looking logo",
    "logo design mistakes",
    "logo review",
    "logo critique",
    "professional logo design",
  ],
  alternates: { canonical },
  openGraph: {
    type: "article",
    url: canonical,
    title,
    description,
    images: [
      {
        url: heroImage,
        width: 1536,
        height: 1024,
        alt: "A logo review board comparing typography, spacing, effects, and production details",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [heroImage],
  },
};
type Block = {
  kind: "p" | "h2" | "h3" | "ol";
  text?: string;
  items?: string[];
};
const blocks: Block[] = [
  {
    kind: "p",
    text: "A logo can look cheap even when it was professionally drawn. The feeling usually comes from a group of small signals: awkward spacing, default-looking typography, effects that do not reproduce well, a low-quality export, or a presentation that makes the mark harder to judge.",
  },
  {
    kind: "p",
    text: "“Cheap” is a subjective reaction, but it can still be reviewed objectively. Instead of asking whether a logo feels premium, identify the visible choice creating that impression. Is the wordmark difficult to read? Does the symbol rely on a stock visual shortcut? Does a gradient disappear in print? Does the logo look acceptable only in one carefully prepared mock-up?",
  },
  {
    kind: "p",
    text: "This guide turns that reaction into a practical diagnosis. It is for reviewing an existing logo or draft before deciding whether to refine it, rebuild its assets, or start a broader identity project.",
  },
  { kind: "h2", text: "What people usually mean by “cheap-looking”" },
  {
    kind: "p",
    text: "People rarely mean that a logo lacks expensive software or a large design budget. They usually notice a mismatch between the impression the brand wants to create and the cues the logo actually sends.",
  },
  {
    kind: "p",
    text: "A professional-services firm may want to feel considered and dependable, but its logo may use cramped type, an unbalanced icon, and a bright effect that resembles a template. A consumer brand may want to feel approachable, but its wordmark may be so thin and decorative that it becomes difficult to use. In both cases, the problem is not a universal rule that one style is bad. It is a failure of fit, control, or application.",
  },
  {
    kind: "p",
    text: "Review the logo in the context where people will meet it. A mark that feels polished on a large presentation slide may feel unfinished in a browser tab, social avatar, invoice, product header, storefront, or printed document. Quality is not only the drawing; it is the consistency of the system around it.",
  },
  { kind: "h2", text: "Six reasons a logo can look cheap" },
  { kind: "h3", text: "1. The typography looks untouched" },
  {
    kind: "p",
    text: "A common typeface is not automatically a problem. Many strong wordmarks begin with an existing typeface. The warning sign is a wordmark that looks as if the type was typed, not designed: default tracking, unconsidered kerning, generic letter shapes, or a font choice that does not support the brand’s intended character.",
  },
  {
    kind: "p",
    text: "Inspect the spaces between specific pairs of letters rather than judging the whole word at once. Check the relationship between the wordmark and symbol. Does the name feel too wide, too narrow, heavy, light, high, or low beside the icon? Are the capitals, terminals, and counters consistent with the brand’s tone?",
  },
  {
    kind: "p",
    text: "A focused fix may include customising one or two letterforms, adjusting spacing, changing the weight, or choosing a more appropriate type treatment. It does not necessarily require an elaborate custom font. The aim is controlled typography that belongs to the mark and remains readable in real use.",
  },
  { kind: "h3", text: "2. The spacing and alignment feel accidental" },
  {
    kind: "p",
    text: "Small alignment problems can make a logo feel unfinished faster than an unconventional style can. The symbol may sit slightly too high beside the name. The clear space may change from one export to another. A tagline may be centred against the wrong visual axis. Elements may be mathematically aligned but optically unbalanced.",
  },
  {
    kind: "p",
    text: "Review the logo in its primary lockup and in the versions people actually need: horizontal, stacked, icon-only, light, dark, and one-colour. Look for a repeatable spacing rule between the symbol, wordmark, and supporting text. Check whether the visual weight—not only the bounding boxes—feels aligned.",
  },
  {
    kind: "p",
    text: "Do not solve every imbalance by adding a container, shadow, or extra decoration. First test the distances, scale relationships, baseline, and hierarchy. A quiet correction to spacing often improves perceived quality more than a new visual effect.",
  },
  { kind: "h3", text: "3. Effects are doing work the design cannot support" },
  {
    kind: "p",
    text: "Gloss, bevels, drop shadows, heavy outlines, metallic gradients, and intense colour transitions can make a logo feel polished in one context and dated or improvised in another. The issue is not that effects are always forbidden. It is that an effect can hide a weak silhouette, create reproduction problems, or become the most noticeable part of the mark.",
  },
  {
    kind: "p",
    text: "Test the logo in full colour, grayscale, one colour, and reversed applications. Remove the effect temporarily. If the symbol or wordmark loses all structure when the gradient disappears, the core needs attention. If the outline changes the apparent weight of the letters, the underlying spacing may need to be corrected.",
  },
  {
    kind: "p",
    text: "Keep expressive treatments as an optional presentation layer when appropriate. The primary identity should have a resilient version that remains recognisable without relying on lighting, texture, or a particular background.",
  },
  { kind: "h3", text: "4. The symbol is familiar but not specific" },
  {
    kind: "p",
    text: "A generic swoosh, globe, lightbulb, crown, shield, leaf, or abstract initial may communicate a broad category while making the brand easy to confuse with alternatives. Familiarity is not the same as credibility. A symbol can look cheap when it appears selected from a template rather than developed from a clear brand idea.",
  },
  {
    kind: "p",
    text: "Compare the mark with direct competitors and adjacent alternatives at the same size. Hide the names if possible. Record repeated silhouettes, proportions, colour pairings, and symbol-to-wordmark arrangements. Then identify what, if anything, would help someone recognise this mark a second time.",
  },
  {
    kind: "p",
    text: "The answer does not have to be an unusual illustration. It might be a more ownable proportion, a specific cut in a letter, a coherent construction rule, or a distinctive relationship between the icon and name. Avoid copying a competitor’s signature feature in the attempt to look more premium.",
  },
  { kind: "h3", text: "5. The files and exports are visibly poor" },
  {
    kind: "p",
    text: "Sometimes the logo itself is sound, but the available asset makes it look cheap. A blurry raster file, visible compression, jagged edges, accidental white background, incorrect colour profile, or inconsistent padding can damage the mark wherever it appears.",
  },
  {
    kind: "p",
    text: "Check the source and delivery files. Keep an editable vector master, transparent raster exports at appropriate sizes, light and dark versions, a one-colour version, and clearly named files. Inspect the mark at the actual dimensions used in the website header, social profile, email signature, document, packaging, or print piece. Do not judge quality only from a zoomed-in artboard.",
  },
  {
    kind: "p",
    text: "Production readiness is part of brand quality. A well-drawn logo cannot stay consistent if every team member has to crop a screenshot or recreate it from memory.",
  },
  { kind: "h3", text: "6. The logo promises the wrong kind of quality" },
  {
    kind: "p",
    text: "A logo may look cheap because its visual language conflicts with the offer or audience. A playful display style can feel careless for a service that needs to communicate precision. A luxury-coded treatment can feel unconvincing when the product experience is practical and accessible. A highly detailed symbol may suggest craft while failing the digital contexts where the business actually operates.",
  },
  {
    kind: "p",
    text: "Review typography, colour, proportion, symbolism, and application together. Ask what a reasonable viewer might expect before reading the supporting copy. Compare that expectation with the brand’s real offer, audience, price context, and intended character.",
  },
  {
    kind: "p",
    text: "This is not an argument for making every logo restrained, minimalist, or expensive-looking. A bold or playful mark can be appropriate. The question is whether the choices are deliberate and coherent rather than borrowed from a visual trend.",
  },
  { kind: "h2", text: "A practical review before you redesign" },
  {
    kind: "p",
    text: "Use this sequence to separate a correctable presentation issue from a deeper identity problem:",
  },
  {
    kind: "ol",
    items: [
      "**Define the job.** List the audience, priority applications, viewing conditions, and the impression the logo needs to support.",
      "**Collect the real assets.** Include the vector master, wordmark, icon, colour variants, exports, and any usage guidance. Note what is missing.",
      "**Run a first-read test.** Show the logo briefly without explaining the concept. Record what is noticed first and what disappears.",
      "**Remove the effects.** Compare the core mark in one colour, grayscale, and reversed use. Identify which features survive.",
      "**Check typography and spacing.** Review kerning, weight, alignment, clear space, hierarchy, and the relationship between icon and name.",
      "**Compare the category.** Place direct competitors and adjacent alternatives at the same size. Look for interchangeable cues and a repeatable point of distinction.",
      "**Test the smallest important use.** Check the favicon, social avatar, mobile header, document, or other compact context. Then test the largest relevant application.",
      "**Check production quality.** Inspect edges, transparency, colour, padding, export dimensions, and print or screen reproduction.",
      "**Choose the smallest useful change.** Separate asset fixes, spacing changes, system variants, visual refinements, and strategic concerns.",
      "**Retest the revision.** Put the change in the same contexts and beside the same alternatives. Confirm that the original problem is easier to describe and observe.",
    ],
  },
  {
    kind: "p",
    text: "The [Logo Evaluation Criteria](/evaluation-criteria) page provides a broader framework for reviewing clarity, distinction, scalability, and application fit. Use it to keep feedback specific instead of treating “cheap” as a final verdict.",
  },
  { kind: "h2", text: "How to make a logo look more considered" },
  {
    kind: "p",
    text: "Start with control rather than decoration. Correct the wordmark spacing, establish a clear hierarchy, simplify a crowded lockup, or prepare the missing production variants. These changes may be less dramatic than a new concept, but they often address the visible source of the problem directly.",
  },
  {
    kind: "p",
    text: "Then check the idea behind the mark. If every element is familiar and no feature survives at small size, a focused identity refinement may be more useful than polishing the presentation. Preserve what already works—legibility, scalability, recognisable meaning, or a useful category signal—while developing one stronger point of distinction.",
  },
  {
    kind: "p",
    text: "Finally, build consistency around the logo. Define clear space, minimum use conditions, colour versions, background rules, and approved lockups. A logo feels more credible when the system makes correct use easy and prevents improvised substitutes.",
  },
  {
    kind: "p",
    text: "For an example of how application context changes a review, compare the [Restaurant Logo Review example](/examples/restaurant-logo-review). It is a fictional sample, not a customer result. For the broader question of whether a mark is working, read [What Makes a Good Logo?](/blog/what-makes-a-good-logo). If the main concern is category similarity, see [Why Your Logo Looks Generic](/blog/why-your-logo-looks-generic).",
  },
  { kind: "h2", text: "Use a review tool as a second opinion" },
  {
    kind: "p",
    text: "When your own review is complete, [try the Logo Review Tool](/tools/logo-analysis) to organise a structured first pass. Treat its output as prompts for discussion, not proof that a logo will produce a particular business result. Apply your audience, category, production constraints, and actual applications before deciding what to change.",
  },
  {
    kind: "p",
    text: "A logo does not need to look expensive to be effective. It needs to look deliberate, appropriate, recognisable, and usable wherever the brand appears. Find the visible source of the cheap-looking impression, fix the highest-impact issue first, and retest before commissioning a full redesign.",
  },
  { kind: "h2", text: "Factual basis" },
  {
    kind: "p",
    text: "This guide uses observable design-review practices: comparing category alternatives at the same scale, testing a mark with and without effects, checking typography and spacing, reviewing real applications, and inspecting production files. Recommendations should be verified against the intended audience, brand requirements, and reproduction process rather than treated as universal rules or performance claims. For surrounding interface text and content, consult the [W3C Web Content Accessibility Guidelines](https://www.w3.org/WAI/standards-guidelines/wcag/).",
  },
];
function renderInline(text: string) {
  return text.split(/(\[[^\]]+\]\([^)]*\)|\*\*[^*]+\*\*)/g).map((part, i) => {
    const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (link)
      return link[2].startsWith("http") ? (
        <a
          key={i}
          href={link[2]}
          target="_blank"
          rel="noreferrer"
          className="font-medium text-solar-amber underline underline-offset-4"
        >
          {link[1]}
        </a>
      ) : (
        <Link
          key={i}
          href={link[2]}
          className="font-medium text-solar-amber underline underline-offset-4"
        >
          {link[1]}
        </Link>
      );
    const bold = part.match(/^\*\*([^*]+)\*\*$/);
    return bold ? <strong key={i}>{bold[1]}</strong> : part;
  });
}
function renderBlocks() {
  return blocks.map((block, i) =>
    block.kind === "h2" ? (
      <h2 key={i}>{renderInline(block.text || "")}</h2>
    ) : block.kind === "h3" ? (
      <h3 key={i}>{renderInline(block.text || "")}</h3>
    ) : block.kind === "ol" ? (
      <ol key={i}>
        {block.items?.map((item, j) => (
          <li key={j}>{renderInline(item)}</li>
        ))}
      </ol>
    ) : (
      <p key={i}>{renderInline(block.text || "")}</p>
    ),
  );
}
const faqs = [
  {
    question:
      "Why does a logo look cheap even when it was professionally designed?",
    answer:
      "The impression often comes from a combination of uncontrolled typography, spacing, effects, weak exports, or a mismatch between the visual language and the brand context.",
  },
  {
    question: "What should I check first when a logo looks cheap?",
    answer:
      "Start with typography, spacing, and alignment, then compare the mark without effects and inspect the actual files and applications where people will see it.",
  },
  {
    question: "Do I need to redesign the logo completely?",
    answer:
      "Not necessarily. Separate production and presentation fixes from identity problems, then choose the smallest useful change and retest it in context.",
  },
];
const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: title,
  description,
  image: [`https://logoreview.org${heroImage}`],
  datePublished: "2026-10-27",
  dateModified: "2026-10-27",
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
  articleSection: "Blog",
  mainEntityOfPage: { "@type": "WebPage", "@id": canonical },
  keywords: "why your logo looks cheap, cheap looking logo, logo review",
};
const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "Home",
      item: "https://logoreview.org/",
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "Blog",
      item: "https://logoreview.org/blog",
    },
    {
      "@type": "ListItem",
      position: 3,
      name: "Why Your Logo Looks Cheap",
      item: canonical,
    },
  ],
};
const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.question,
    acceptedAnswer: { "@type": "Answer", text: f.answer },
  })),
};
export default function WhyYourLogoLooksCheapPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <Header />
      <main className="flex-1">
        <article className="mx-auto max-w-4xl px-5 pb-20 pt-10 md:px-8 md:pt-16">
          <nav
            aria-label="Breadcrumb"
            className="mb-10 text-sm text-muted-foreground"
          >
            <Link href="/" className="hover:text-graphite-ink">
              Home
            </Link>
            <span className="mx-2">/</span>
            <Link href="/blog" className="hover:text-graphite-ink">
              Blog
            </Link>
            <span className="mx-2">/</span>
            <span>Why your logo looks cheap</span>
          </nav>
          <header className="mb-12 border-b border-border pb-10">
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.18em] text-solar-amber">
              Logo Review Guide
            </p>
            <h1 className="max-w-3xl text-4xl font-bold leading-tight tracking-tight text-graphite-ink md:text-6xl">
              {title}
            </h1>
            <p className="mt-6 max-w-2xl text-xl leading-relaxed text-muted-foreground">
              {description}
            </p>
            <p className="mt-5 text-sm text-muted-foreground">
              A practical diagnosis for founders, brand leads, and designers
            </p>
          </header>
          <div className="blog-prose">
            <figure className="my-12 overflow-hidden rounded-2xl border border-border bg-whisper-gray shadow-sm">
              <Image
                src={heroImage}
                alt="A logo review board comparing typography, spacing, effects, and production details"
                width={1536}
                height={1024}
                className="h-auto w-full"
                sizes="(max-width: 896px) 100vw, 896px"
              />
              <figcaption className="px-5 py-3 text-sm text-muted-foreground">
                Review the visible details before assuming the whole identity
                needs replacing.
              </figcaption>
            </figure>
            {renderBlocks()}
            <section
              aria-labelledby="faq-heading"
              className="mt-16 border-t border-border pt-10"
            >
              <h2 id="faq-heading">Frequently asked questions</h2>
              <div className="mt-6 space-y-3">
                {faqs.map((f) => (
                  <details
                    key={f.question}
                    className="rounded-xl border border-border px-5 py-4"
                  >
                    <summary className="cursor-pointer font-semibold text-graphite-ink">
                      {f.question}
                    </summary>
                    <p className="mt-3 text-muted-foreground">{f.answer}</p>
                  </details>
                ))}
              </div>
            </section>
          </div>
        </article>
      </main>
      <Footer />
    </div>
  );
}
export { articleSchema, breadcrumbSchema };

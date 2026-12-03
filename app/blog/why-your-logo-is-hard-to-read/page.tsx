import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';

const canonical = 'https://logoreview.org/blog/why-your-logo-is-hard-to-read';
const title = 'Why Your Logo Is Hard to Read (and How to Improve It)';
const description = 'Is your logo hard to read? Learn how to diagnose typography, contrast, spacing, and scaling problems in an existing logo before choosing a focused fix.';
const heroImage = '/images/blog/why-your-logo-is-hard-to-read/logo-readability-review-board.png';
const diagnosticImage = '/images/blog/why-your-logo-is-hard-to-read/logo-readability-diagnostic-diagram.png';
const contrastImage = '/images/blog/why-your-logo-is-hard-to-read/logo-contrast-diagnostic.png';
const responsiveImage = '/images/blog/why-your-logo-is-hard-to-read/logo-responsive-versions.png';

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  keywords: ['why is my logo hard to read', 'logo readability', 'logo legibility', 'improve logo readability', 'logo review'],
  alternates: { canonical },
  openGraph: { type: 'article', url: canonical, title, description, images: [{ url: heroImage, width: 1536, height: 1024, alt: 'A logo readability review board showing an existing mark tested at different sizes and backgrounds' }] },
  twitter: { card: 'summary_large_image', title, description, images: [heroImage] },
};

const faqItems = [
  { question: 'How can I tell why my logo is hard to read?', answer: 'Test the mark at its smallest important size, on light and dark backgrounds, and in one colour. Note whether the failure comes from typography, contrast, scale, hierarchy, or the quality of the supplied files.' },
  { question: 'Should I change the typeface if my wordmark is difficult to read?', answer: 'Not necessarily. First test kerning, weight, counters, tracking, and the relationship between the icon and wordmark. A focused spacing or weight adjustment may solve the problem without replacing the typeface.' },
  { question: 'Does a readable logo need to be simple or monochrome?', answer: 'No. Readability depends on whether the chosen detail survives the context where the logo has a job. A detailed identity can remain distinctive when it has controlled responsive, one-colour, and small-size versions.' },
  { question: 'What should I test before redesigning an existing logo?', answer: 'Gather the real source files, define priority applications, run a first-read test, compare typography and contrast, check actual sizes and backgrounds, classify the observable failure, and make one focused change before retesting.' },
];

const articleMarkdown = `
# Why Your Logo Is Hard to Read (and How to Improve It)

If you are asking, “why is my logo hard to read?”, the problem may not be the idea behind it. A wordmark can become unclear because its letters are too close, its contrast is weak, its details collapse at small sizes, or the logo is being used in a context it was never prepared for.

Readability is a practical question: can people identify the mark, distinguish its parts, and understand the name where the brand actually appears? This guide is for reviewing an existing logo before deciding whether to adjust the artwork, create a responsive version, improve the files, or begin a broader identity project. It is not an inspiration gallery or a verdict on one sample logo.

## What makes a logo difficult to read?

Separate two related ideas. **Legibility** is whether the letters and forms can be distinguished. **Clarity** is whether the viewer knows what to look at first and can recognise the mark as one coherent identity. A logo may have readable letters but still feel confusing because the icon, wordmark, tagline, and effects compete for attention.

The context matters just as much as the artwork. A large presentation slide gives people room and time. A mobile header, browser icon, social avatar, invoice, product navigation bar, or storefront may offer far less. Review the logo in the conditions where it will be encountered, not only on the designer’s artboard.

## Five common causes of poor logo readability

### 1. The typography is too delicate or crowded

Thin strokes, narrow counters, decorative letterforms, and tight tracking can work at display size while disappearing in a compact application. Some words also contain difficult letter combinations where default kerning creates dark collisions or awkward gaps.

Inspect the wordmark one letter pair at a time. Look at weight, case, counter shapes, baseline, and spacing between the symbol and the name. Ask whether the wordmark still reads when reduced to the smallest important size. If it does not, possible fixes include adjusting kerning, increasing weight, opening selected counters, or preparing a wordmark-only version. Changing the typeface is not automatically the best first move.

### 2. The contrast is too weak for the background

A logo can be technically present but practically difficult to see when its colours are too similar to the background. This often happens with light marks on bright images, low-contrast neighbouring colours, or a palette that works in a presentation but not in a real interface.

Test the mark on white, near-black, brand-colour panels, and the image backgrounds used by the business. Check full colour, grayscale, one-colour, and reversed versions. Do not add a shadow or outline before checking whether the underlying colour relationship is the real issue. Prepare approved light and dark treatments so teams do not improvise them from one use to the next.

For surrounding interface text, controls, and content, consult the [W3C Web Content Accessibility Guidelines](https://www.w3.org/WAI/standards-guidelines/wcag/) as the authoritative accessibility reference. Logo treatment has specific considerations, but the text and interface around a logo still need to be usable.

### 3. Details disappear when the logo is reduced

Fine lines, enclosed shapes, small taglines, and close colour transitions may be visible in a large file but merge or vanish in a favicon, app icon, social profile, or mobile navigation bar. A blurry export can make the same problem worse.

Reduce the logo to the actual dimensions used in your priority contexts. Inspect the silhouette, counters, gaps, and relationship between icon and wordmark. If the primary lockup fails only at compact sizes while the large version remains useful, create a responsive system: a full lockup for spacious applications, a compact lockup for narrow spaces, and an icon-only version where the identity can support it. Do not force every version into one tiny arrangement.

### 4. The hierarchy is unclear

A tagline, border, decorative effect, symbol, and wordmark can all be individually visible yet collectively difficult to read. When every element has the same visual emphasis, the eye has no clear first read.

Show the logo briefly without explaining its concept. Record what a neutral viewer notices first and what disappears. Then review the visual hierarchy: which element identifies the brand, which element supports it, and which elements can be removed or separated in smaller uses? A tagline may belong below the main lockup rather than inside every logo file. A presentation effect may belong to a campaign treatment rather than the core mark.

### 5. The files are not ready for real use

Sometimes the design is readable, but the available asset is not. A compressed screenshot, accidental background, inconsistent padding, jagged edge, or incorrect colour version can make a sound logo look unclear.

Locate the editable vector master and inspect the delivery set. You may need transparent raster exports at relevant sizes, light and dark versions, a one-colour version, and clearly named files. Check the logo in the actual website header, email signature, document, product interface, or print layout. A clean source file is useful only if the people using it can find and apply the right version.

## A practical readability test

Use a repeatable sequence before changing the logo:

1. **Define the job.** List the audience, three priority applications, viewing conditions, and the smallest meaningful use.
2. **Gather the real files.** Include the vector master, wordmark, icon, colour variants, exports, and usage guidance. Record what is missing.
3. **Run a first-read test.** Show the mark briefly without its explanation. Note what people see first and which part they cannot read.
4. **Test type and spacing.** Inspect letter pairs, stroke weight, counters, alignment, clear space, and the icon-to-wordmark relationship.
5. **Remove the styling layer.** Compare full colour with grayscale, one-colour, and reversed versions. Identify what survives without effects.
6. **Check actual sizes.** Test a mobile header, social avatar, browser icon, document, and one larger application that matters to the brand.
7. **Check the background.** Use the real light, dark, coloured, and image contexts rather than a blank artboard.
8. **Classify the failure.** Mark it as typography, contrast, scale, hierarchy, file quality, system, or strategy.
9. **Choose one focused change.** Adjust the highest-impact problem first, then repeat the same tests.

Write observations that another person can verify, such as “the counter closes at the compact size” or “the wordmark blends into the image background.” Avoid stopping at “it feels hard to read.” A specific observation gives the next decision an owner and a test.

## Improve readability without flattening the identity

Start with the smallest intervention that addresses the observed failure. Correct spacing before replacing the typeface. Prepare a dark-background version before adding a permanent outline. Remove a disappearing tagline from a compact lockup before simplifying the entire symbol. Improve the export before judging the underlying artwork.

Preserve the features that help people recognise the mark: a useful silhouette, a distinctive proportion, a characteristic letterform, or a clear relationship between icon and name. Readability does not require every logo to be minimal, geometric, or monochrome. It requires the chosen detail to survive the context in which it has a job.

If the same problem appears across applications and the logo no longer fits the audience, offer, or category, a broader identity conversation may be appropriate. That is a different conclusion from discovering one missing file or one cramped lockup. Separating production, system, visual, and strategic problems helps prevent an unnecessary redesign.

For a broader framework, read the [Logo Evaluation Criteria](/evaluation-criteria). For a clearly labelled demonstration of context and trade-offs, compare the [Restaurant Logo Review example](/examples/restaurant-logo-review); it is a fictional sample, not a customer result. You can also continue with [How to Critique a Logo](/blog/how-to-critique-a-logo), [Logo Design Checklist](/blog/logo-design-checklist), and [Is My Logo Too Complicated?](/blog/is-my-logo-too-complicated).

When you have collected the mark and its real applications, [try the Logo Review Tool](/tools/logo-analysis) to organise a structured first pass. Treat the output as a discussion aid, then apply your audience, category, production constraints, and design judgement before deciding what to change. The next step may be an asset fix, a responsive variant, a typography refinement, or a deeper identity review.

A logo is hard to read when its forms, contrast, hierarchy, scale, or files prevent people from identifying it in the situations that matter. Find the observable cause, make one focused improvement, and retest the same mark in the same contexts before reaching for a full redesign.
`;

type ParsedBlock = { type: 'p' | 'h2' | 'h3' | 'ul' | 'ol'; text?: string; items?: string[] };

function parseMarkdown(markdown: string): ParsedBlock[] {
  const lines = markdown.split(/\r?\n/);
  const blocks: ParsedBlock[] = [];
  let i = 0;
  while (i < lines.length) {
    const line = lines[i].trim();
    if (!line) { i += 1; continue; }
    if (line === '# ' + title) { i += 1; continue; }
    if (line.startsWith('## ')) { blocks.push({ type: 'h2', text: line.slice(3) }); i += 1; continue; }
    if (line.startsWith('### ')) { blocks.push({ type: 'h3', text: line.slice(4) }); i += 1; continue; }
    if (/^\d+\. /.test(line) || line.startsWith('- ')) {
      const ordered = /^\d+\. /.test(line);
      const items: string[] = [];
      while (i < lines.length) {
        const current = lines[i].trim();
        const match = ordered ? current.match(/^\d+\.\s+(.*)$/) : current.match(/^-\s+(.*)$/);
        if (!match) break;
        items.push(match[1]); i += 1;
      }
      blocks.push({ type: ordered ? 'ol' : 'ul', items });
      continue;
    }
    const paragraph = [line]; i += 1;
    while (i < lines.length && lines[i].trim() && !/^(#|\d+\. |-)\s?/.test(lines[i].trim())) { paragraph.push(lines[i].trim()); i += 1; }
    blocks.push({ type: 'p', text: paragraph.join(' ') });
  }
  return blocks;
}

function renderInline(text: string): ReactNode[] {
  return text.split(/(\[[^\]]+\]\([^)]*\)|\*\*[^*]+\*\*|`[^`]+`)/g).map((part, index) => {
    const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (link) return link[2].startsWith('http') ? <a key={index} href={link[2]} target="_blank" rel="noreferrer" className="font-medium text-solar-amber underline underline-offset-4">{link[1]}</a> : <Link key={index} href={link[2]} className="font-medium text-solar-amber underline underline-offset-4">{link[1]}</Link>;
    const bold = part.match(/^\*\*([^*]+)\*\*$/);
    if (bold) return <strong key={index}>{bold[1]}</strong>;
    const code = part.match(/^`([^`]+)`$/);
    if (code) return <code key={index} className="rounded bg-whisper-gray px-1.5 py-0.5 text-[0.9em]">{code[1]}</code>;
    return part;
  });
}

function renderBlocks() {
  let firstH2Inserted = false;
  return parseMarkdown(articleMarkdown).map((block, index) => {
    if (block.type === 'h2' && !firstH2Inserted) { firstH2Inserted = true; return <div key={index}><figure className="my-10 overflow-hidden rounded-2xl border border-border bg-[#f7f1e8] shadow-sm"><Image src={diagnosticImage} alt="Diagram showing a fictional logo improved through spacing, contrast, hierarchy, and small-size readability tests" width={1672} height={941} className="h-auto w-full" sizes="(max-width: 896px) 100vw, 896px" /><figcaption className="px-5 py-3 text-sm text-muted-foreground">Readability is diagnosed by isolating the failure: spacing, contrast, hierarchy, and actual small-size performance.</figcaption></figure><h2>{renderInline(block.text ?? '')}</h2></div>; }
    if (block.type === 'h3' && block.text?.startsWith('2.')) return <div key={index}><figure className="my-10 overflow-hidden rounded-2xl border border-border bg-whisper-gray shadow-sm"><Image src={contrastImage} alt="Diagram showing a logo clearly visible on a suitable background, fading on a low-contrast background, and corrected with stronger contrast" width={1536} height={1024} className="h-auto w-full" sizes="(max-width: 896px) 100vw, 896px" /><figcaption className="px-5 py-3 text-sm text-muted-foreground">Contrast is a context test: the same mark can work on one background and disappear on another.</figcaption></figure><h3>{renderInline(block.text ?? '')}</h3></div>;
    if (block.type === 'h3' && block.text?.startsWith('3.')) return <div key={index}><figure className="my-10 overflow-hidden rounded-2xl border border-border bg-[#f7f1e8] shadow-sm"><Image src={responsiveImage} alt="Diagram showing a full logo lockup adapted into compact and icon-only versions for smaller contexts" width={1672} height={941} className="h-auto w-full" sizes="(max-width: 896px) 100vw, 896px" /><figcaption className="px-5 py-3 text-sm text-muted-foreground">Responsive versions preserve recognition by changing the lockup for the available space instead of shrinking everything together.</figcaption></figure><h3>{renderInline(block.text ?? '')}</h3></div>;
    if (block.type === 'h3') return <h3 key={index}>{renderInline(block.text ?? '')}</h3>;
    if (block.type === 'ul') return <ul key={index}>{block.items?.map((item, itemIndex) => <li key={itemIndex}>{renderInline(item)}</li>)}</ul>;
    if (block.type === 'ol') return <ol key={index}>{block.items?.map((item, itemIndex) => <li key={itemIndex}>{renderInline(item)}</li>)}</ol>;
    return <p key={index}>{renderInline(block.text ?? '')}</p>;
  });
}

const articleSchema = { '@context': 'https://schema.org', '@type': 'Article', headline: title, description, image: [`https://logoreview.org${heroImage}`, `https://logoreview.org${diagnosticImage}`], datePublished: '2026-10-31', dateModified: '2026-10-31', author: { '@type': 'Organization', name: 'Logo Review', url: 'https://logoreview.org' }, publisher: { '@type': 'Organization', name: 'Logo Review', url: 'https://logoreview.org' }, articleSection: 'Blog', mainEntityOfPage: { '@type': 'WebPage', '@id': canonical }, keywords: 'why is my logo hard to read, logo readability, logo legibility, improve logo readability, logo review', about: ['logo readability', 'logo legibility', 'logo typography', 'logo scalability'] };
const breadcrumbSchema = { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: 'https://logoreview.org/' }, { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://logoreview.org/blog' }, { '@type': 'ListItem', position: 3, name: 'Why Your Logo Is Hard to Read', item: canonical }] };
const faqSchema = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqItems.map(({ question, answer }) => ({ '@type': 'Question', name: question, acceptedAnswer: { '@type': 'Answer', text: answer } })) };

export default function WhyYourLogoIsHardToReadPage() {
  return <div className="flex min-h-screen flex-col bg-white">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
    <Header />
    <main className="flex-1"><article className="mx-auto max-w-4xl px-5 pb-20 pt-10 md:px-8 md:pt-16">
      <nav aria-label="Breadcrumb" className="mb-10 text-sm text-muted-foreground"><Link href="/" className="hover:text-graphite-ink">Home</Link><span className="mx-2">/</span><Link href="/blog" className="hover:text-graphite-ink">Blog</Link><span className="mx-2">/</span><span>Why your logo is hard to read</span></nav>
      <header className="mb-12 border-b border-border pb-10"><p className="mb-4 text-sm font-semibold uppercase tracking-[0.18em] text-solar-amber">Logo Review Guide</p><h1 className="max-w-3xl text-4xl font-bold leading-tight tracking-tight text-graphite-ink md:text-6xl">{title}</h1><p className="mt-6 max-w-2xl text-xl leading-relaxed text-muted-foreground">{description}</p><p className="mt-5 text-sm text-muted-foreground">A practical diagnosis for founders, brand leads, marketers, and designers reviewing an existing logo</p></header>
      <figure className="my-12 overflow-hidden rounded-2xl border border-border bg-whisper-gray shadow-sm"><Image src={heroImage} alt="A logo readability review board showing an existing mark tested at different sizes and backgrounds" width={1536} height={1024} className="h-auto w-full" sizes="(max-width: 896px) 100vw, 896px" /><figcaption className="px-5 py-3 text-sm text-muted-foreground">Test typography, contrast, hierarchy, and scale in the contexts where the logo has a job.</figcaption></figure>

      <div className="blog-prose">{renderBlocks()}</div>
      <section className="mt-14 rounded-2xl border border-border bg-whisper-gray px-7 py-9 md:px-10"><h2 className="mt-0 text-graphite-ink">Frequently asked questions</h2>{faqItems.map((item) => <details key={item.question} className="border-b border-border py-4 last:border-b-0"><summary className="cursor-pointer font-semibold text-graphite-ink">{item.question}</summary><p className="mb-0 mt-3 text-muted-foreground">{item.answer}</p></details>)}</section>
      <section className="mt-10 rounded-2xl bg-graphite-ink px-7 py-9 text-white md:px-10"><p className="text-sm font-semibold uppercase tracking-[0.18em] text-solar-amber">Next step</p><h2 className="mt-2 text-2xl font-bold">Turn a vague readability concern into a focused review.</h2><p className="mt-3 max-w-2xl text-white/75">Upload the mark and its real-world context to organise a structured first pass, then apply your audience and production requirements before deciding what to change.</p><Link href="/tools/logo-analysis" className="mt-6 inline-flex rounded-full bg-solar-amber px-5 py-3 font-semibold text-graphite-ink transition hover:brightness-105">Try the Logo Review Tool</Link></section>
    </article></main>
    <Footer />
  </div>;
}

export { articleSchema, breadcrumbSchema };

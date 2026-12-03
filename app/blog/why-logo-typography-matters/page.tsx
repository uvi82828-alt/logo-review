import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';

const canonical = 'https://logoreview.org/blog/why-logo-typography-matters';
const title = 'Why Logo Typography Matters: A Practical Review Guide';
const description = 'Learn why logo typography matters and how to review type choice, spacing, weight, legibility, and real-world use before revising a wordmark.';
const heroImage = '/images/blog/logo-critique/typography-spacing-review.png';

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  keywords: ['why logo typography matters', 'logo typography', 'logo font', 'wordmark typography', 'logo legibility', 'logo review'],
  alternates: { canonical },
  openGraph: { type: 'article', url: canonical, title, description, images: [{ url: heroImage, width: 1536, height: 1024, alt: 'A logo review board highlighting typography, spacing, and visual balance' }] },
  twitter: { card: 'summary_large_image', title, description, images: [heroImage] },
};

type Block = { kind: 'p' | 'h2' | 'ul' | 'ol'; text?: string; items?: string[] };
const blocks: Block[] = [
  { kind: 'p', text: 'Logo typography is not decoration added after the symbol. In a wordmark or lockup, the letterforms carry the brand name, set the visual tone, and determine whether the identity remains clear when it is reduced, printed, or placed beside real content.' },
  { kind: 'p', text: 'A typeface can look appropriate on a large artboard and fail in a mobile header. Tight spacing can make a familiar name feel cramped; a thin weight can disappear on a dark background; a generic choice can make a distinct symbol feel interchangeable. This guide shows how to review those issues before replacing the whole logo.' },
  { kind: 'h2', text: 'Typography gives a logo a voice' },
  { kind: 'p', text: 'Type choices communicate through shape, proportion, rhythm, and contrast. Rounded forms may suggest a softer tone, while high-contrast or sharply angled forms can create a more formal or editorial impression. These are signals, not guarantees: the same typeface behaves differently depending on the name, spacing, colour, symbol, and application.' },
  { kind: 'p', text: "Start with the brand's actual job. Write down the audience, category, intended character, and three places where the logo must work. Compare the current wordmark with that brief rather than asking whether the font is fashionable. A useful review asks whether the letters support the identity's position and remain appropriate as the business grows." },
  { kind: 'h2', text: 'Legibility is a design requirement' },
  { kind: 'p', text: 'A logo does not need to read like body copy, but viewers should be able to distinguish its letters and forms in the situations that matter. Inspect:' },
  { kind: 'ul', items: ['Counters and apertures: small openings can close when the wordmark is reduced or printed.', 'Stroke weight: thin strokes may disappear, while heavy strokes can fill counters and merge letters.', 'Letter shapes: similar forms, decorative alternates, and unusual joins deserve a closer look at normal viewing distance.', 'Width and proportions: an extremely condensed or extended wordmark may fit one layout and fail in another.', 'Case and punctuation: capitals, lowercase, numerals, and punctuation change the rhythm of the name.'] },
  { kind: 'p', text: 'Test the actual name in black on white, white on black, and the brand\'s common backgrounds. Compare it without shadows, gradients, outlines, or bevels. Effects can support a treatment, but they should not be doing the work of making unclear letters appear readable.' },
  { kind: 'h2', text: 'Spacing can change the meaning of a wordmark' },
  { kind: 'p', text: 'Even a suitable typeface can produce a weak logo when its spacing is left at default settings. Inspect difficult letter pairs for collisions, unintended holes, and dark patches. Then review tracking across the full name. More space is not automatically more premium, and tighter space is not automatically more confident; spacing should keep the wordmark coherent and support its intended tone.' },
  { kind: 'p', text: 'Also check the relationship between the symbol and the name. An icon with generous geometry can make a tightly set wordmark feel cramped. A small symbol beside a wide wordmark can make the lockup appear unbalanced. Compare optical alignment at normal viewing distance, not only mathematical guides at high zoom.' },
  { kind: 'h2', text: 'Weight and contrast must survive real use' },
  { kind: 'p', text: 'Review at the smallest important size, such as a mobile navigation bar, social avatar, browser tab, or product interface. Then test a larger application such as packaging, signage, or a presentation. Thin strokes and small counters often fail first, but a heavy weight can be just as problematic when it closes internal spaces.' },
  { kind: 'p', text: 'Test light, dark, coloured, and image backgrounds. Prepare approved light, dark, one-colour, and reversed treatments where the brand needs them. For surrounding interface text and controls, use the [W3C Web Content Accessibility Guidelines](https://www.w3.org/WAI/standards-guidelines/wcag/) as an authoritative reference; logo marks have different considerations, but nearby content still needs to remain usable.' },
  { kind: 'h2', text: 'Distinctive does not mean unusual' },
  { kind: 'p', text: 'A logo font should help the identity be recognisable without forcing every letter to become a novelty. Compare the wordmark beside five to ten relevant competitors at the same size. Look for category conventions, confusing similarities, and one ownable feature: perhaps a proportion, terminal, counter, or relationship to the symbol.' },
  { kind: 'p', text: 'If the wordmark feels generic, start by identifying what can be made specific without sacrificing clarity. A small, documented modification may be more useful than an exotic typeface that becomes difficult to read or reproduce. If letters are modified, record what changed and keep an editable vector master so the decision can be maintained consistently.' },
  { kind: 'h2', text: 'Test typography in context before changing it' },
  { kind: 'p', text: 'Create a simple review sheet using the real logo name. Include a desktop header, mobile header, social profile image, document or email signature, and one physical application relevant to the business. Show each version at its intended size with the actual surrounding content.' },
  { kind: 'p', text: 'Ask a neutral viewer what they noticed first and what they could read. Record observations such as “the final letters merge at mobile size” or “the wordmark loses contrast on the product image.” Specific observations point to a testable fix; “the font feels wrong” is only a starting signal.' },
  { kind: 'ol', items: ['Confirm the audience, brand direction, priority applications, and smallest meaningful size.', 'Check the source files, vector master, font information, licences, and existing usage rules.', 'Test letterforms, counters, weight, case, kerning, tracking, and icon relationship.', 'Correct production issues and background treatments before redrawing the wordmark.', 'Adjust spacing or weight with the smallest change that addresses the observed failure.', 'Compare a limited set of alternative typefaces only if the current choice still conflicts with the brief.', 'Retest the same applications and document the approved version set.'] },
  { kind: 'h2', text: 'Check the font licence and the handoff' },
  { kind: 'p', text: 'Before committing to a typeface, confirm that its licence covers the intended use and save the licence information with the project files. A font may have different terms for design work, distribution, web use, or other applications. The [Google Fonts FAQ](https://developers.google.com/fonts/faq) is a useful official reference for Google Fonts questions, but the specific licence remains the source of truth.' },
  { kind: 'p', text: 'Make the final system easy to use: name the full, compact, icon-only, light, dark, and one-colour versions clearly where they are needed. Keep the vector master and document any custom letterforms or spacing decisions.' },
  { kind: 'p', text: 'For a broader framework, use the [Logo Evaluation Criteria](/evaluation-criteria). To diagnose a specific readability issue, read [Why Your Logo Is Hard to Read](/blog/why-your-logo-is-hard-to-read). You can also compare [How to Choose a Font for Your Logo](/blog/how-to-choose-a-font-for-your-logo) and [How to Review a Logo Design](/blog/how-to-review-a-logo-design).' },
  { kind: 'p', text: 'When you have gathered the logo files and real applications, [try the Logo Review Tool](/tools/logo-analysis) to organise a structured first pass. Treat the output as review prompts, then apply your audience, category, licensing, and production constraints before approving a change.' },
  { kind: 'h2', text: 'Factual basis' },
  { kind: 'p', text: 'This guide is based on observable design-review practices: comparing letterforms and spacing, testing actual sizes and backgrounds, reviewing competitor context, checking font licences and source files, and separating production fixes from strategic changes. These are review prompts, not guarantees of recognition or business performance.' },
];

const faqItems = [
  { question: 'Why does typography matter in a logo?', answer: 'Typography carries the brand name, affects tone and distinctiveness, and determines whether the wordmark remains legible across sizes, backgrounds, and applications.' },
  { question: 'Should I change the font if my logo feels wrong?', answer: 'Not necessarily. First test spacing, weight, counters, contrast, and the relationship between the symbol and wordmark. A focused adjustment may solve the observed problem.' },
  { question: 'How do I test logo typography?', answer: 'Use the real name in actual priority contexts, including a desktop header, mobile header, social profile, document, and one physical application. Check intended sizes, backgrounds, one-colour use, and first-read clarity.' },
  { question: 'What should I check before choosing a logo font?', answer: 'Check brand fit, legibility, spacing, scalability, distinctiveness, licence terms, source-file access, and whether the type choice can be maintained consistently.' },
];

function renderInline(text: string) {
  return text.split(/(\[[^\]]+\]\([^)]*\))/g).map((part, index) => {
    const match = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (!match) return part;
    return match[2].startsWith('http') ? <a key={index} href={match[2]} target="_blank" rel="noreferrer" className="font-medium text-solar-amber underline underline-offset-4">{match[1]}</a> : <Link key={index} href={match[2]} className="font-medium text-solar-amber underline underline-offset-4">{match[1]}</Link>;
  });
}

function renderBlocks() {
  return blocks.map((block, index) => {
    if (block.kind === 'h2') return <h2 key={index}>{block.text}</h2>;
    if (block.kind === 'ul') return <ul key={index}>{block.items?.map((item, itemIndex) => <li key={itemIndex}>{renderInline(item)}</li>)}</ul>;
    if (block.kind === 'ol') return <ol key={index}>{block.items?.map((item, itemIndex) => <li key={itemIndex}>{renderInline(item)}</li>)}</ol>;
    return <p key={index}>{renderInline(block.text ?? '')}</p>;
  });
}

const articleSchema = { '@context': 'https://schema.org', '@type': 'Article', headline: title, description, image: [`https://logoreview.org${heroImage}`], datePublished: '2026-11-03', dateModified: '2026-11-03', author: { '@type': 'Organization', name: 'Logo Review', url: 'https://logoreview.org' }, publisher: { '@type': 'Organization', name: 'Logo Review', url: 'https://logoreview.org' }, articleSection: 'Blog', mainEntityOfPage: { '@type': 'WebPage', '@id': canonical }, keywords: 'why logo typography matters, logo typography, logo font, wordmark typography, logo legibility' };
const breadcrumbSchema = { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: 'https://logoreview.org/' }, { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://logoreview.org/blog' }, { '@type': 'ListItem', position: 3, name: 'Why Logo Typography Matters', item: canonical }] };
const faqSchema = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqItems.map(({ question, answer }) => ({ '@type': 'Question', name: question, acceptedAnswer: { '@type': 'Answer', text: answer } })) };

export default function WhyLogoTypographyMattersPage() {
  return <div className="flex min-h-screen flex-col bg-white"><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} /><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} /><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} /><Header /><main className="flex-1"><article className="mx-auto max-w-4xl px-5 pb-20 pt-10 md:px-8 md:pt-16"><nav aria-label="Breadcrumb" className="mb-10 text-sm text-muted-foreground"><Link href="/" className="hover:text-graphite-ink">Home</Link><span className="mx-2">/</span><Link href="/blog" className="hover:text-graphite-ink">Blog</Link><span className="mx-2">/</span><span>Why logo typography matters</span></nav><header className="mb-12 border-b border-border pb-10"><p className="mb-4 text-sm font-semibold uppercase tracking-[0.18em] text-solar-amber">Logo Review Guide</p><h1 className="max-w-3xl text-4xl font-bold leading-tight tracking-tight text-graphite-ink md:text-6xl">{title}</h1><p className="mt-6 max-w-2xl text-xl leading-relaxed text-muted-foreground">{description}</p><p className="mt-5 text-sm text-muted-foreground">A practical guide for founders, brand leads, marketers, and designers</p></header><figure className="my-12 overflow-hidden rounded-2xl border border-border bg-whisper-gray shadow-sm"><Image src={heroImage} alt="A logo review board highlighting typography, spacing, and visual balance" width={1536} height={1024} className="h-auto w-full" sizes="(max-width: 896px) 100vw, 896px" priority /><figcaption className="px-5 py-3 text-sm text-muted-foreground">Review typography, spacing, and visual balance in the contexts where the logo has a job.</figcaption></figure><div className="blog-prose">{renderBlocks()}</div><section className="mt-14 rounded-2xl border border-border bg-whisper-gray px-7 py-9 md:px-10"><h2 className="mt-0 text-graphite-ink">Frequently asked questions</h2>{faqItems.map((item) => <details key={item.question} className="border-b border-border py-4 last:border-b-0"><summary className="cursor-pointer font-semibold text-graphite-ink">{item.question}</summary><p className="mb-0 mt-3 text-muted-foreground">{item.answer}</p></details>)}</section><section className="mt-10 rounded-2xl bg-graphite-ink px-7 py-9 text-white md:px-10"><p className="text-sm font-semibold uppercase tracking-[0.18em] text-solar-amber">Next step</p><h2 className="mt-2 text-2xl font-bold">Turn a typography concern into a focused logo review.</h2><p className="mt-3 max-w-2xl text-white/75">Upload the mark and its real-world context to organise a structured first pass, then apply your audience and production requirements before deciding what to change.</p><Link href="/tools/logo-analysis" className="mt-6 inline-flex rounded-full bg-solar-amber px-5 py-3 font-semibold text-graphite-ink transition hover:brightness-105">Try the Logo Review Tool</Link></section></article></main><Footer /></div>;
}

export { articleSchema, breadcrumbSchema };

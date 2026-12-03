import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';

const canonical = 'https://logoreview.org/blog/what-makes-a-bad-logo';
const title = 'What Makes a Bad Logo? A Practical Logo Review Guide';
const description = 'What makes a bad logo? Learn to spot weak distinction, poor legibility, scaling problems, brand mismatch, and application issues with Logo Review.';
const heroImage = '/images/blog/bad-logo-review-studio-editorial.png';

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  keywords: ['what makes a bad logo', 'bad logo design', 'logo review', 'logo critique', 'logo evaluation'],
  alternates: { canonical },
  openGraph: { type: 'article', url: canonical, title, description, images: [{ url: heroImage, width: 1536, height: 1024, alt: 'Editorial branding studio scene showing abstract logo concepts being evaluated for clarity and scalability' }] },
  twitter: { card: 'summary_large_image', title, description, images: [heroImage] },
};

type Block = { kind: 'p' | 'h2' | 'h3' | 'ol' | 'ul'; text?: string; items?: string[] };
const blocks: Block[] = [
  { kind: 'p', text: 'What makes a bad logo is rarely just an unpopular colour or a style someone finds dated. A logo becomes a problem when it repeatedly fails a job the brand needs it to do: help people recognise the business, distinguish it from nearby alternatives, communicate an appropriate expectation, and remain usable across real applications.' },
  { kind: 'p', text: 'That distinction matters when you already have a logo and need to decide whether to keep it, refine it, or replace it. This guide is for founders, brand leads, and designers reviewing an existing mark. Use the patterns below to turn a vague reaction into a practical correction order.' },
  { kind: 'h2', text: 'The most common signs of a bad logo' },
  { kind: 'h3', text: '1. It looks interchangeable' },
  { kind: 'p', text: 'A logo can be clean, balanced, and professionally drawn while still looking like every other company in its category. Generic leaves, swooshes, shields, geometric initials, and familiar gradients are not automatically wrong. The problem appears when the mark offers no feature that a viewer could recognise after the brand name is removed.' },
  { kind: 'p', text: 'Place the logo beside five to ten direct competitors at the same size. Hide the names if possible. Notice which marks merge into the same visual group and whether yours has a repeatable distinction in its silhouette, proportions, letterforms, or colour relationship. Distinctiveness does not mean being strange; it means being identifiable without relying on a category label.' },
  { kind: 'h3', text: '2. The name is hard to read' },
  { kind: 'p', text: 'Poor legibility is a practical failure, not a matter of taste. Tight counters, thin strokes, awkward letter spacing, low contrast, or an over-small tagline can turn a wordmark into a soft line at the exact moment a customer needs to read it.' },
  { kind: 'p', text: 'Review the logo in a website header, social profile, invoice, presentation, mobile navigation, and other frequent placements. Inspect it at normal viewing distance, not only zoomed in on the original artboard. Test light and dark backgrounds. For supporting interface text and content, use the authoritative [W3C Web Content Accessibility Guidelines](https://www.w3.org/WAI/standards-guidelines/wcag/) reference for contrast and readable communication.' },
  { kind: 'h3', text: '3. It collapses when reduced' },
  { kind: 'p', text: 'A logo that only works large is not ready for a multi-channel identity. At small sizes, fine outlines vanish, separate shapes merge, counters close, and secondary text becomes noise. A detailed mark may look impressive on a presentation cover and fail as a favicon, app icon, social avatar, email signature, or product header.' },
  { kind: 'p', text: 'Preview the logo at the smallest sizes the business actually needs, then inspect it large enough for signage or a presentation. The core idea does not need to look identical at every size. It does need a recognisable relationship across versions. If necessary, create a compact lockup, icon-only mark, or simplified one-colour asset rather than shrinking the full composition indefinitely. An editable vector master, transparent exports, light and dark versions, and one-colour artwork also prevent production problems.' },
  { kind: 'h3', text: '4. It sends the wrong brand signal' },
  { kind: 'p', text: 'A logo does not need to explain the whole business, but it should not create a persistent mismatch with the audience, offer, or intended character. A playful type treatment may feel wrong for a serious professional service. A highly technical symbol may conflict with a human, approachable offer. A narrow product reference may become misleading if the company plans to expand.' },
  { kind: 'p', text: 'Review tone, typography, proportion, colour, and symbolism together. Ask what a reasonable viewer might expect from the business before reading the supporting copy. Avoid judging only by whether the style is fashionable. The useful question is whether the mark supports the expectations the brand needs to establish in its priority context. Literal symbolism can make an offer obvious but leave the brand indistinguishable.' },
  { kind: 'h3', text: '5. It works only in one ideal mock-up' },
  { kind: 'p', text: 'Inconsistent application often reveals a system problem rather than a single drawing problem. The logo may look fine on a white website but fail on a dark product screen, a printed receipt, packaging, signage, a one-colour document, or a busy photograph. Teams then add improvised outlines, drop shadows, containers, or distorted versions to make it fit.' },
  { kind: 'p', text: 'Collect the actual applications that matter and test the logo in each one. Check contrast, clear space, cropping, alignment, background treatment, and the relationship between the full lockup and icon. If every context requires a new workaround, the identity needs clearer variants and usage rules. Compare the [Restaurant Logo Review example](/examples/restaurant-logo-review) for a labelled demonstration of how storefronts, menus, receipts, and compact profiles change a review.' },
  { kind: 'h3', text: '6. It asks every detail to compete' },
  { kind: 'p', text: 'Over-complexity is not the same as richness. A logo becomes difficult when too many shapes, colours, outlines, gradients, words, or decorative details compete for the first read. Viewers may notice an illustration, border, and tagline before they can identify the name. At small sizes, the whole mark becomes a dense block.' },
  { kind: 'p', text: 'Test the logo in colour and in one colour. Remove optional details one at a time and note what improves. The goal is not to flatten every identity into a generic geometric mark. It is to establish hierarchy: the name or core symbol should be recognisable first, while supporting detail earns its place in the context where it can survive.' },
  { kind: 'h2', text: 'A practical review and fix sequence' },
  { kind: 'p', text: 'Review in an order that separates urgent usability problems from deeper identity decisions. Write down observations instead of relying on a general feeling that the logo is “bad.”' },
  { kind: 'ol', items: ['Define the job: audience, priority applications, viewing conditions, and whether the decision is keep, refine, or reconsider.', 'Gather real assets: vector master, exports, wordmark, icon, colour variants, usage guidance, and a list of what is missing.', 'Run a first-read test: show the mark briefly in colour and monochrome, then record what people notice first.', 'Check distinction: compare direct competitors at the same scale and identify both category similarities and a feature worth developing.', 'Test legibility and size: review wordmark, supporting text, icon, and full lockup from the smallest required use to a large display.', 'Test backgrounds and production: check light, dark, busy, reversed, and one-colour applications and verify exports.', 'Review brand fit: ask whether tone and visual signals match the audience, offer, and likely direction of the business.', 'Sort findings by action: separate production fixes, system gaps, visual refinements, and strategic concerns.', 'Retest the revision in the same contexts. A fix is useful only if it solves the original problem without creating a new one.'] },
  { kind: 'p', text: 'The [Logo Evaluation Criteria](/evaluation-criteria) page provides a broader reference for structured review. The [Logo Review Tool](/tools/logo-analysis) can help organise a first pass on an existing mark; treat its output as a discussion aid and apply your own audience, category, and application context before deciding.' },
  { kind: 'h2', text: 'Continue your logo review' },
  { kind: 'p', text: 'If you want a compact set of checks, read the [logo design checklist](/blog/logo-design-checklist). For a collaborative feedback process, see [how to critique a logo](/blog/how-to-critique-a-logo). To assess strengths as well as weaknesses, read [what makes a good logo](/blog/what-makes-a-good-logo). These related guides address review tasks rather than browsing inspiration or presenting a diagnosis of one specific logo.' },
  { kind: 'p', text: 'When you are ready to examine your own mark, [try the Logo Review Tool](/tools/logo-analysis). Start with evidence from the places customers will actually meet the brand, then choose the smallest correction that addresses the highest-impact failure.' },
  { kind: 'h2', text: 'Factual basis' },
  { kind: 'p', text: 'This guide uses practical design-review guidance: compare real category competitors, test actual sizes and backgrounds, inspect files and applications, and distinguish visual observations from strategic judgement. Its accessibility reference is the [W3C Web Content Accessibility Guidelines](https://www.w3.org/WAI/standards-guidelines/wcag/). Recommendations should be verified against the logo’s intended audience, production process, and brand requirements rather than treated as universal performance claims.' },
];

function renderInline(text: string) {
  return text.split(/(\[[^\]]+\]\([^)]*\)|\*\*[^*]+\*\*)/g).map((part, i) => {
    const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (link) return link[2].startsWith('http') ? <a key={i} href={link[2]} target="_blank" rel="noreferrer" className="font-medium text-solar-amber underline underline-offset-4">{link[1]}</a> : <Link key={i} href={link[2]} className="font-medium text-solar-amber underline underline-offset-4">{link[1]}</Link>;
    const bold = part.match(/^\*\*(.+)\*\*$/);
    return bold ? <strong key={i}>{bold[1]}</strong> : part;
  });
}

function renderBlocks() {
  return blocks.map((block, i) => {
    if (block.kind === 'h2') return <h2 key={i}>{block.text}</h2>;
    if (block.kind === 'h3') return <h3 key={i}>{block.text}</h3>;
    if (block.kind === 'ol' || block.kind === 'ul') { const List = block.kind; return <List key={i}>{block.items?.map((item, j) => <li key={j}>{renderInline(item)}</li>)}</List>; }
    return <p key={i}>{renderInline(block.text ?? '')}</p>;
  });
}

const articleSchema = { '@context': 'https://schema.org', '@type': 'Article', headline: 'What Makes a Bad Logo? A Practical Logo Review Guide', description, image: [`https://logoreview.org${heroImage}`], datePublished: '2026-10-23', dateModified: '2026-10-23', author: { '@type': 'Organization', name: 'Logo Review', url: 'https://logoreview.org' }, publisher: { '@type': 'Organization', name: 'Logo Review', url: 'https://logoreview.org' }, articleSection: 'Blog', mainEntityOfPage: { '@type': 'WebPage', '@id': canonical }, keywords: 'what makes a bad logo, bad logo design, logo review, logo critique, logo evaluation' };
const breadcrumbSchema = { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: 'https://logoreview.org/' }, { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://logoreview.org/blog' }, { '@type': 'ListItem', position: 3, name: 'What Makes a Bad Logo?', item: canonical }] };
const faqs = [
  { question: 'How can I tell whether a logo is genuinely bad or simply not my personal style?', answer: 'Judge the logo against its job: recognition, distinction, legibility, brand fit, and reliable use across real applications. Personal preference is useful feedback, but repeated failures in those practical tests are stronger evidence.' },
  { question: 'What should I test first when reviewing a weak logo?', answer: 'Start with the highest-impact use cases: website header, mobile view, social avatar, print, light and dark backgrounds, and the smallest required size. Then compare the mark with direct competitors at the same scale.' },
  { question: 'Does a bad logo always need to be replaced?', answer: 'No. Some problems are fixed with better spacing, contrast, simplified variants, cleaner exports, or clearer usage rules. Replace the identity only when the core distinction, meaning, or system cannot support the brand after sensible refinement.' },
  { question: 'Can a detailed logo still work?', answer: 'Yes, if the identity has a recognisable core and appropriate simplified versions. A detailed presentation mark should not be forced into a tiny icon; create compact, one-colour, and icon-only variants when the applications require them.' },
];
const faqSchema = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqs.map((faq) => ({ '@type': 'Question', name: faq.question, acceptedAnswer: { '@type': 'Answer', text: faq.answer } })) };

export default function WhatMakesABadLogoPage() {
  return <div className="flex min-h-screen flex-col bg-white"><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} /><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} /><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} /><Header /><main className="flex-1"><article className="mx-auto max-w-4xl px-5 pb-20 pt-10 md:px-8 md:pt-16"><nav aria-label="Breadcrumb" className="mb-10 text-sm text-muted-foreground"><Link href="/" className="hover:text-graphite-ink">Home</Link><span className="mx-2">/</span><Link href="/blog" className="hover:text-graphite-ink">Blog</Link><span className="mx-2">/</span><span>What makes a bad logo?</span></nav><header className="mb-12 border-b border-border pb-10"><p className="mb-4 text-sm font-semibold uppercase tracking-[0.18em] text-solar-amber">Logo Review Guide</p><h1 className="max-w-3xl text-4xl font-bold leading-tight tracking-tight text-graphite-ink md:text-6xl">{title}</h1><p className="mt-6 max-w-2xl text-xl leading-relaxed text-muted-foreground">{description}</p><p className="mt-5 text-sm text-muted-foreground">A practical guide for founders, brand leads, and designers</p></header><div className="blog-prose"><figure className="my-12 overflow-hidden rounded-2xl border border-border bg-whisper-gray shadow-sm"><Image src={heroImage} alt="Editorial branding studio scene showing abstract logo concepts being evaluated for clarity and scalability" width={1536} height={1024} className="h-auto w-full" sizes="(max-width: 896px) 100vw, 896px" /><figcaption className="px-5 py-3 text-sm text-muted-foreground">Original concept boards make the review criteria visible: distinction, legibility, scale, and application fit.</figcaption></figure>{renderBlocks()}<section aria-labelledby="faq-heading" className="mt-16"><h2 id="faq-heading">Frequently asked questions</h2><div className="mt-6 space-y-3">{faqs.map((faq) => <details key={faq.question} className="rounded-xl border border-border bg-white px-5 py-4"><summary className="cursor-pointer font-semibold text-graphite-ink">{faq.question}</summary><p className="mt-3 leading-relaxed text-muted-foreground">{faq.answer}</p></details>)}</div></section><section className="mt-16 rounded-2xl bg-graphite-ink p-8 text-white md:p-10"><h2 className="mt-0 text-white">Ready to review your logo?</h2><p className="mb-6 text-white/75">Get a structured first pass across clarity, contrast, scalability, and real-world use.</p><Link href="/tools/logo-analysis" className="inline-flex rounded-full bg-solar-amber px-6 py-3 font-semibold text-graphite-ink transition hover:bg-white">Try the Logo Review Tool</Link></section></div></article></main><Footer /></div>;
}

export { articleSchema, breadcrumbSchema };

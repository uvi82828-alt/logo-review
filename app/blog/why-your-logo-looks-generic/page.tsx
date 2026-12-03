import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';

const canonical = 'https://logoreview.org/blog/why-your-logo-looks-generic';
const title = 'Why Your Logo Looks Generic (and How to Make It More Distinctive)';
const seoTitle = 'Why Your Logo Looks Generic: Logo Review Checklist';
const description = 'Why does your logo look generic? Diagnose weak distinction, vague meaning, and poor application fit, then choose focused improvements for a more recognisable mark.';
const heroImage = '/images/blog/why-your-logo-looks-generic/generic-logo-diagnosis-board.png';

export const metadata: Metadata = {
  title: { absolute: seoTitle }, description,
  keywords: ['why your logo looks generic', 'generic logo', 'logo distinctiveness', 'logo differentiation', 'logo review', 'logo critique'],
  alternates: { canonical },
  openGraph: { type: 'article', url: canonical, title, description, images: [{ url: heroImage, width: 1536, height: 1024, alt: 'A logo review board comparing category similarity, distinctive features, and real-world applications' }] },
  twitter: { card: 'summary_large_image', title, description, images: [heroImage] },
};

type Block = { kind: 'p' | 'h2' | 'h3' | 'ol'; text?: string; items?: string[] };
const blocks: Block[] = [
  { kind: 'p', text: 'A logo can be polished, balanced, and professionally produced while still looking generic. The problem is not that it resembles one other logo in isolation. It is that, in the category where people encounter it, the mark does not give them a reliable reason to recognise it again.' },
  { kind: 'p', text: 'This often happens after a sensible design process. A team chooses a familiar symbol, a clean sans serif, a safe colour palette, and a style that feels appropriate for the market. Together, those decisions may communicate the category but not the brand. The useful question is not “How do we make it more unusual?” It is “Which observable feature could make this logo more identifiable without making it less clear or usable?”' },
  { kind: 'h2', text: 'What “generic” actually means in a logo review' },
  { kind: 'p', text: '“Generic” is often used as a vague reaction. For a useful diagnosis, define it more narrowly: the logo shares so many visible cues with nearby alternatives that a viewer has difficulty identifying it without the brand name or category context. Those cues can include the same symbol family, similar proportions, familiar geometric construction, interchangeable typography, repeated colour combinations, or an identical relationship between icon and wordmark.' },
  { kind: 'p', text: 'A leaf is not automatically generic. Neither is a circle, monogram, shield, gradient, or lowercase wordmark. The concern is the pattern of similarity and the absence of a feature that remains recognisable. This distinction prevents an overcorrection: a logo does not become stronger merely because it is strange or difficult to understand. Distinctiveness must work with clarity, legibility, meaning, and real applications.' },
  { kind: 'h2', text: 'Four reasons an existing logo may blend in' },
  { kind: 'h3', text: '1. It uses a category shortcut without a brand-specific treatment' },
  { kind: 'p', text: 'Many industries have visual shorthand: a leaf for sustainability, a spark for technology, a shield for security, or a speech bubble for communication. Such symbols can help a viewer understand the broad category quickly. They become weak when the treatment is interchangeable with dozens of competitors. Place five to ten direct competitors in a row at the same size, hide the names if possible, and record repeated shapes, type styles, colour relationships, and icon-to-wordmark arrangements. If the only answer is the colour, develop the structure, silhouette, letterform detail, or relationship between elements before adding decoration.' },
  { kind: 'h3', text: '2. The logo says what the category is, but not what this brand is like' },
  { kind: 'p', text: 'A literal symbol can explain an offer while leaving no room for personality. A generic cloud may suggest software; it does not necessarily suggest a careful workflow, a bold challenger, or a calm expert. Write down three to five qualities the brand needs to communicate in its priority context. Review type, proportion, colour, spacing, and symbolism as a system. Do they support those qualities, or merely confirm the category? A logo should create a coherent cue that the wider brand experience can reinforce, not illustrate every service.' },
  { kind: 'h3', text: '3. The distinctive detail disappears in actual use' },
  { kind: 'p', text: 'Sometimes a logo has a promising feature at large size, but that feature vanishes in a website header, social avatar, browser tab, invoice, or product interface. Thin strokes merge, counters close, and a small internal shape becomes noise. Test the logo at the smallest important size and on the backgrounds where people will encounter it. Check the icon, wordmark, and full lockup separately, including one-colour use. The answer may be a compact lockup, simplified symbol, or clearer wordmark—not a complete redesign.' },
  { kind: 'h3', text: '4. Every element is familiar, but the combination has no hierarchy' },
  { kind: 'p', text: 'A logo can accumulate safe decisions: a common icon, a popular typeface, a standard gradient, a rounded container, and a tagline. None is automatically wrong. When all elements compete equally, the viewer has no clear first read and the mark becomes a dense bundle of familiar parts. Remove or quieten one element at a time. Distinctiveness often comes from a deliberate relationship—an unusual proportion, a memorable cut in a letter, a specific overlap, or a consistent spacing rule—rather than another object.' },
  { kind: 'h2', text: 'A practical diagnosis before you redesign' },
  { kind: 'ol', items: ['Define the job: name the audience, priority applications, viewing conditions, and whether the decision is keep, refine, or reconsider.', 'Build a comparison row: collect direct competitors and adjacent alternatives at the same size and viewing conditions.', 'Run a first-read test: show the mark briefly without explaining the concept and record what stands out first.', 'Mark the repeatable feature: identify the silhouette, proportion, letterform, colour relationship, or construction detail that could carry recognition.', 'Test meaning and fit: ask what expectation the logo creates before supporting copy is read.', 'Test real applications: use the website header, social profile, mobile interface, documents, packaging, signage, or other priority contexts.', 'Choose the smallest useful change: separate production fixes, hierarchy changes, system variants, and strategic changes.', 'Retest the revision beside the same competitors and back in the same applications.'] },
  { kind: 'p', text: 'The [Logo Evaluation Criteria](/evaluation-criteria) page provides a broader framework for reviewing clarity, distinction, scalability, and application fit. Use it to keep the conversation specific rather than treating “generic” as a score or personal verdict.' },
  { kind: 'h2', text: 'How to make a logo more distinctive without making it worse' },
  { kind: 'p', text: 'Start with one high-value change. A more ownable silhouette may help more than an extra colour; an edited wordmark may be more memorable than a new symbol. Preserve what already works. If the logo is legible, scalable, and appropriate but blends in, explore focused directions: refine the shape, alter a proportion, create a specific letterform detail, simplify competing elements, or develop a responsive system. Test every direction in context.' },
  { kind: 'p', text: 'Avoid borrowing recognisability from another brand. Do not imitate a competitor’s signature shape, colour pairing, or construction and call the result differentiation. Distinction should come from the brand’s own positioning and a repeatable visual decision the team can apply consistently. For a labelled application example, compare the [Restaurant Logo Review example](/examples/restaurant-logo-review), a fictional sample rather than a customer result.' },
  { kind: 'h2', text: 'Use a review tool as a second opinion' },
  { kind: 'p', text: 'When your own comparison is complete, [try the Logo Review Tool](/tools/logo-analysis) to organise a structured first pass. Treat its output as prompts for discussion, not proof that a mark will perform a particular way. Apply your audience, category, production constraints, and real applications before deciding what to change. For adjacent reading, see [What Makes a Good Logo?](/blog/what-makes-a-good-logo), [How to Critique a Logo](/blog/how-to-critique-a-logo), and [Logo Design Checklist](/blog/logo-design-checklist).' },
  { kind: 'p', text: 'A generic-looking logo is not automatically a failed logo, and a distinctive logo is not automatically useful. The goal is a recognisable core, an appropriate signal, and enough flexibility for real use. Diagnose the source of similarity, make the smallest useful change, and test again.' },
  { kind: 'h2', text: 'Factual basis' },
  { kind: 'p', text: 'This guide uses observable design-review practices: comparing competitors at the same scale, testing a mark in colour and one colour, checking applications, and separating visual observations from strategic judgement. For surrounding interface text and content, consult the [W3C Web Content Accessibility Guidelines](https://www.w3.org/WAI/standards-guidelines/wcag/). Recommendations should be verified against the intended audience, brand requirements, and production process rather than treated as universal performance claims.' },
];

function renderInline(text: string) {
  return text.split(/(\[[^\]]+\]\([^)]*\)|\*\*[^*]+\*\*)/g).map((part, i) => {
    const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (link) return link[2].startsWith('http') ? <a key={i} href={link[2]} target="_blank" rel="noreferrer" className="font-medium text-solar-amber underline underline-offset-4">{link[1]}</a> : <Link key={i} href={link[2]} className="font-medium text-solar-amber underline underline-offset-4">{link[1]}</Link>;
    return part;
  });
}
function renderBlocks() {
  return blocks.map((block, i) => {
    if (block.kind === 'h2') return <h2 key={i}>{block.text}</h2>;
    if (block.kind === 'h3') return <h3 key={i}>{block.text}</h3>;
    if (block.kind === 'ol') return <ol key={i}>{block.items?.map((item, j) => <li key={j}>{renderInline(item)}</li>)}</ol>;
    return <p key={i}>{renderInline(block.text ?? '')}</p>;
  });
}

const articleSchema = { '@context': 'https://schema.org', '@type': 'Article', headline: title, description, image: [`https://logoreview.org${heroImage}`], datePublished: '2026-10-24', dateModified: '2026-10-24', author: { '@type': 'Organization', name: 'Logo Review', url: 'https://logoreview.org' }, publisher: { '@type': 'Organization', name: 'Logo Review', url: 'https://logoreview.org' }, articleSection: 'Blog', mainEntityOfPage: { '@type': 'WebPage', '@id': canonical }, keywords: 'why your logo looks generic, generic logo, logo distinctiveness, logo differentiation, logo review' };
const breadcrumbSchema = { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: 'https://logoreview.org/' }, { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://logoreview.org/blog' }, { '@type': 'ListItem', position: 3, name: 'Why Your Logo Looks Generic', item: canonical }] };
const faqs = [
  { question: 'Why does a logo look generic even when it is professionally designed?', answer: 'A professionally produced logo can still look generic when its symbol, typography, colour relationship, and proportions repeat familiar category patterns without a recognisable brand-specific feature.' },
  { question: 'How can I tell whether my logo is actually too generic?', answer: 'Place it beside five to ten direct competitors at the same size and hide the names. If the mark blends into the group and you cannot identify a repeatable silhouette, letterform, proportion, or colour relationship, it needs a stronger distinction.' },
  { question: 'Should I redesign a generic logo completely?', answer: 'Not necessarily. First separate production problems from identity problems. A focused change to the silhouette, wordmark, hierarchy, or responsive variant may improve recognition while preserving parts that already work.' },
  { question: 'Can a logo be distinctive and still easy to understand?', answer: 'Yes. Distinctiveness should work with clarity, legibility, meaning, and application fit. The goal is not unusual decoration; it is a memorable visual decision that survives real brand contexts.' },
];
const faqSchema = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqs.map(({ question, answer }) => ({ '@type': 'Question', name: question, acceptedAnswer: { '@type': 'Answer', text: answer } })) };

export default function WhyYourLogoLooksGenericPage() {
  return <div className="flex min-h-screen flex-col bg-white"><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} /><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} /><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} /><Header /><main className="flex-1"><article className="mx-auto max-w-4xl px-5 pb-20 pt-10 md:px-8 md:pt-16"><nav aria-label="Breadcrumb" className="mb-10 text-sm text-muted-foreground"><Link href="/" className="hover:text-graphite-ink">Home</Link><span className="mx-2">/</span><Link href="/blog" className="hover:text-graphite-ink">Blog</Link><span className="mx-2">/</span><span>Why your logo looks generic</span></nav><header className="mb-12 border-b border-border pb-10"><p className="mb-4 text-sm font-semibold uppercase tracking-[0.18em] text-solar-amber">Logo Review Guide</p><h1 className="max-w-3xl text-4xl font-bold leading-tight tracking-tight text-graphite-ink md:text-6xl">{title}</h1><p className="mt-6 max-w-2xl text-xl leading-relaxed text-muted-foreground">{description}</p><p className="mt-5 text-sm text-muted-foreground">A practical diagnosis for founders, brand leads, and designers</p></header><div className="blog-prose"><figure className="my-12 overflow-hidden rounded-2xl border border-border bg-whisper-gray shadow-sm"><Image src={heroImage} alt="A logo review board comparing category similarity, distinctive features, and real-world applications" width={1536} height={1024} className="h-auto w-full" sizes="(max-width: 896px) 100vw, 896px" /><figcaption className="px-5 py-3 text-sm text-muted-foreground">Compare marks at the same size before deciding what needs to change.</figcaption></figure>{renderBlocks()}<section aria-labelledby="faq-heading" className="mt-16 border-t border-border pt-10"><h2 id="faq-heading">Frequently asked questions</h2><div className="mt-6 space-y-3">{faqs.map((faq) => <details key={faq.question} className="rounded-xl border border-border px-5 py-4"><summary className="cursor-pointer font-semibold text-graphite-ink">{faq.question}</summary><p className="mt-3">{faq.answer}</p></details>)}</div></section></div></article></main><Footer /></div>;
}

export { articleSchema, breadcrumbSchema };

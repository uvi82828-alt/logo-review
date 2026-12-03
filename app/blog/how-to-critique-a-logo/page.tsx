import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';

const canonical = 'https://logoreview.org/blog/how-to-critique-a-logo';
const title = 'How to Critique a Logo: A Practical Review Framework';
const description = 'Learn how to critique a logo with a repeatable framework for clarity, relevance, distinctiveness, typography, scalability, and real-world use. Review your mark with evidence.';
const heroImage = '/images/blog/how-to-evaluate-a-logo-before-you-launch/logo-prelaunch-evaluation-board.png';
const comparisonImage = '/images/blog/logo-critique/competitor-comparison-board.png';

export const metadata: Metadata = {
  title: { absolute: `${title} | Logo Review` },
  description,
  keywords: ['how to critique a logo', 'logo critique', 'logo review framework', 'logo evaluation', 'logo design feedback', 'logo review tool'],
  alternates: { canonical },
  openGraph: { type: 'article', url: canonical, title, description, images: [{ url: heroImage, width: 1536, height: 1024, alt: 'Logo evaluation board showing a logo tested across digital and physical applications' }] },
  twitter: { card: 'summary_large_image', title, description, images: [heroImage] },
};

type Block = { kind: 'p' | 'h2'; text: string };
const faqs = [
  { question: 'What should I say first when critiquing a logo?', answer: 'Start with the logo’s job, audience, and main context. Describe what the viewer notices first and where the mark must work before suggesting visual changes.' },
  { question: 'How can I make logo feedback more specific?', answer: 'Tie each observation to something visible and actionable, such as a crowded silhouette, weak contrast, cramped spacing, or a wordmark that becomes unreadable at its smallest required size.' },
  { question: 'Should a logo critique include competitor comparisons?', answer: 'Yes. Comparing five to ten relevant competitors at the same scale helps reveal category conventions, confusing similarities, and distinctive features worth protecting.' },
  { question: 'Does every logo problem require a redesign?', answer: 'No. Missing variants, export quality, spacing, and contrast are often system or production fixes. A redesign conversation is more appropriate when the mark consistently misfits the audience or resembles a competitor.' },
];
const blocks: Block[] = [
  { kind: 'p', text: 'Logo critique is most useful when it turns an opinion into an observable decision. “I like it” may be a valid personal reaction, but it does not tell a designer what to change or a founder whether the mark is ready for customers. A useful critique asks what the logo needs to do, tests it in the situations where it will appear, and separates evidence from preference.' },
  { kind: 'p', text: 'This framework is for reviewing an existing logo with a designer, client, or internal team. It does not replace trademark or legal advice. Its purpose is to make visual feedback clearer, more specific, and easier to act on.' },
  { kind: 'h2', text: 'Start with the job, audience, and context' },
  { kind: 'p', text: 'Before judging the drawing, define the job. Who needs to recognise the brand? Where will the logo appear first: a product interface, packaging, storefront, pitch deck, social profile, or browser tab? What should the identity help customers expect—clarity, reliability, energy, expertise, or something else?' },
  { kind: 'p', text: 'Write a one-sentence brief before the review. For example: “This mark should help a small-business software product look clear and dependable in a crowded navigation bar.” The sentence is not a branding slogan. It is a filter for feedback. A design can be attractive yet wrong for its audience or application.' },
  { kind: 'p', text: 'Ask reviewers to describe the intended audience and context before showing the logo. This reduces the risk that a critique becomes a generic discussion of whether the mark feels modern or premium.' },
  { kind: 'h2', text: '1. Check clarity and first-read hierarchy' },
  { kind: 'p', text: 'Show the logo for a few seconds, then ask what the viewer noticed first. Do not expect them to guess the company or explain the concept perfectly. Look instead for a clean silhouette, a readable wordmark, and a sensible relationship between symbol and type.' },
  { kind: 'p', text: 'Check whether the eye knows where to begin. If every detail has equal emphasis, the mark may feel busy. If the symbol and wordmark compete, decide which needs priority in the intended context. Review the logo in colour and in one colour. If the idea disappears in black and white, colour may be carrying too much of the recognition load. Use [logo evaluation criteria](/evaluation-criteria) as a companion reference when you need a broader checklist.' },
  { kind: 'h2', text: '2. Test relevance without rewarding obvious symbolism' },
  { kind: 'p', text: 'A logo does not need to illustrate the product literally. A finance company does not need a coin, and an AI company does not need a circuit or robot. Literal symbols can be appropriate, but they should earn their place through a clear connection to the brand and audience.' },
  { kind: 'p', text: 'Ask three questions: Does the mark fit the category without blending into it? Does it support the brand’s intended character? Will it still make sense if the company expands its offer? Avoid feedback such as “make it more professional” unless you can explain which visual decision creates the mismatch—perhaps an overly playful type treatment, weak contrast, or an illustration that is too detailed for the product interface.' },
  { kind: 'p', text: 'Relevance is about fit, not about forcing a story onto every shape. A simple mark can work well when its use, language, and surrounding identity make the positioning clear.' },
  { kind: 'h2', text: '3. Compare distinctiveness with real competitors' },
  { kind: 'p', text: 'Place the logo beside five to ten direct or adjacent competitors at the same size. Hide the names if possible and look at the row as a customer might. Which marks are easy to confuse? Which one can you recall after the names are removed?' },
  { kind: 'p', text: 'Look for ownable features: a particular proportion, silhouette, letterform, colour relationship, or repeated shape. Do not confuse novelty with distinctiveness. A strange symbol that customers cannot read may be less useful than a restrained mark with one memorable feature.' },
  { kind: 'p', text: 'If the logo feels generic, identify the highest-value opportunity rather than requesting a completely different concept. A concrete [AI startup logo review](/examples/ai-startup-logo-review) can help illustrate how differentiation and usability interact.' },
  { kind: 'h2', text: '4. Inspect typography, spacing, and balance' },
  { kind: 'p', text: 'For a wordmark or lockup, review letter spacing, weight, alignment, case, and the space between symbol and type. Look for accidental tangencies, uneven counters, awkward joins, and a symbol that overwhelms the name. A logo can be mathematically aligned and still look visually off-balance, so inspect it at normal viewing distance as well as close up.' },
  { kind: 'p', text: 'Ask whether the type supports the audience and context, not whether the font is fashionable. Test the logo in a line of navigation, a social avatar, and a document header. If the wordmark becomes unreadable at the smallest useful size, define a compact or icon-only version rather than shrinking it indefinitely.' },
  { kind: 'p', text: 'Keep feedback concrete: “The gap between the symbol and first letter reads as a break” is more actionable than “the logo feels weird.”' },
  { kind: 'h2', text: '5. Test scalability, contrast, and variants' },
  { kind: 'p', text: 'Review the mark at 16px, 32px, 64px, and a larger display size. Thin strokes, small counters, and fine details often disappear before anyone notices in the original design file. Test light and dark backgrounds, monochrome, reversed colour, and a busy context if the brand will use photography.' },
  { kind: 'p', text: 'Check that the team has an editable vector master and practical exports. A useful identity system may need a full lockup, a compact lockup, an icon, one-colour artwork, and clear-space guidance. These are not signs that the primary logo failed; they are responses to different applications.' },
  { kind: 'p', text: 'For surrounding interface text and supporting information, use the [W3C Web Content Accessibility Guidelines](https://www.w3.org/WAI/standards-guidelines/wcag/) as the accessibility reference. Logos receive different treatment from ordinary text, but a brand experience still needs readable labels, controls, and content.' },
  { kind: 'h2', text: '6. Turn observations into a decision' },
  { kind: 'p', text: 'End the critique by sorting observations into three groups: Keep—strengths that should survive any refinement. Refine—production or system issues such as spacing, contrast, file formats, or small-size detail. Reconsider—strategic issues such as a strong resemblance to a competitor, a mismatch with the intended audience, or a category signal the business has outgrown.' },
  { kind: 'p', text: 'Choose the smallest change that addresses the highest-impact problem. If the mark is clear and distinctive but lacks variants, build the system. If the symbol works but the wordmark is cramped, adjust the typography. If the logo consistently attracts the wrong audience or cannot be distinguished in context, a broader redesign conversation may be justified.' },
  { kind: 'p', text: 'The [Logo Review Tool](/tools/logo-analysis) can provide a structured first pass across clarity, contrast, colour, scalability, typography, uniqueness, versatility, application, and commercial fit. Use its output as evidence to discuss—not as a replacement for context, judgement, or a designer’s craft.' },
  { kind: 'p', text: 'A strong logo critique does not produce the loudest opinion. It produces a shared understanding of what the logo must do, what currently gets in the way, and what to change next.' },
];

function renderInline(text: string) {
  return text.split(/(\[[^\]]+\]\([^)]*\)|\*\*[^*]+\*\*)/g).map((part, i) => {
    const match = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (match) return match[2].startsWith('http') ? <a key={i} href={match[2]} target="_blank" rel="noreferrer" className="font-medium text-solar-amber underline underline-offset-4">{match[1]}</a> : <Link key={i} href={match[2]} className="font-medium text-solar-amber underline underline-offset-4">{match[1]}</Link>;
    const bold = part.match(/^\*\*(.+)\*\*$/);
    return bold ? <strong key={i}>{bold[1]}</strong> : part;
  });
}

const articleSchema = { '@context': 'https://schema.org', '@type': 'Article', headline: title, description, image: [`https://logoreview.org${heroImage}`, `https://logoreview.org${comparisonImage}`], datePublished: '2026-09-23', dateModified: '2026-09-23', author: { '@type': 'Organization', name: 'Logo Review', url: 'https://logoreview.org' }, publisher: { '@type': 'Organization', name: 'Logo Review', url: 'https://logoreview.org' }, mainEntityOfPage: { '@type': 'WebPage', '@id': canonical }, keywords: 'how to critique a logo, logo critique, logo review framework, logo evaluation' };
const breadcrumbSchema = { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: 'https://logoreview.org/' }, { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://logoreview.org/blog' }, { '@type': 'ListItem', position: 3, name: title, item: canonical }] };
const faqSchema = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqs.map(f => ({ '@type': 'Question', name: f.question, acceptedAnswer: { '@type': 'Answer', text: f.answer } })) };

export default function HowToCritiqueALogoPage() {
  return <><div className="flex min-h-screen flex-col bg-white"><Header /><main className="flex-1"><article className="mx-auto max-w-4xl px-5 pb-20 pt-10 md:px-8 md:pt-16"><nav aria-label="Breadcrumb" className="mb-10 text-sm text-muted-foreground"><Link href="/" className="hover:text-graphite-ink">Home</Link><span className="mx-2">/</span><Link href="/blog" className="hover:text-graphite-ink">Blog</Link><span className="mx-2">/</span><span>How to critique a logo</span></nav><header className="mb-12 border-b border-border pb-10"><p className="mb-4 text-sm font-semibold uppercase tracking-[0.18em] text-solar-amber">Logo Review Guide</p><h1 className="max-w-3xl text-4xl font-bold leading-tight tracking-tight text-graphite-ink md:text-6xl">{title}</h1><p className="mt-6 max-w-2xl text-xl leading-relaxed text-muted-foreground">{description}</p><p className="mt-5 text-sm text-muted-foreground">A practical framework for designers, founders, and clients</p></header><div className="blog-prose"><figure className="my-12 overflow-hidden rounded-2xl border border-border bg-whisper-gray shadow-sm"><Image src={heroImage} alt="Logo evaluation board showing a logo tested across digital and physical applications" width={1536} height={1024} className="h-auto w-full" sizes="(max-width: 896px) 100vw, 896px" /><figcaption className="px-5 py-3 text-sm text-muted-foreground">A structured first pass for reviewing a logo across real-world criteria.</figcaption></figure><figure className="my-12 overflow-hidden rounded-2xl border border-border bg-whisper-gray shadow-sm"><Image src={comparisonImage} alt="Logo comparison board showing a mark beside competitor references and critique notes" width={1536} height={1024} className="h-auto w-full" sizes="(max-width: 896px) 100vw, 896px" /><figcaption className="px-5 py-3 text-sm text-muted-foreground">Compare the mark with nearby category signals before making a redesign decision.</figcaption></figure>{blocks.map((block, i) => block.kind === 'h2' ? <h2 key={i}>{block.text}</h2> : <p key={i}>{renderInline(block.text)}</p>)}<section className="mt-16"><h2>Frequently Asked Questions</h2><div className="space-y-4">{faqs.map((faq, i) => <details key={i} className="rounded-xl border border-border bg-whisper-gray/50 p-5"><summary className="cursor-pointer font-semibold text-graphite-ink">{faq.question}</summary><p className="mt-3 text-muted-foreground">{faq.answer}</p></details>)}</div></section></div></article></main><Footer /></div><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} /><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} /><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} /></>;
}

import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';

const canonical = 'https://logoreview.org/blog/how-to-know-if-your-logo-is-good';
const title = 'How to Know If Your Logo Is Good Checklist';
const description = 'How to know if your logo is good: a practical checklist for clarity, scalability, contrast, distinctiveness, and real-world use. Try the Logo Review Tool today.';
const heroImage = '/images/blog/logo-review-framework/color-and-contrast-review.png';
const applicationImage = '/images/blog/good-logo/real-world-brand-applications.png';

export const metadata: Metadata = {
  title: { absolute: `${title} | Logo Review` },
  description,
  keywords: ['how to know if your logo is good', 'logo evaluation', 'logo critique', 'professional logo review', 'logo design checklist', 'logo review tool'],
  alternates: { canonical },
  openGraph: { type: 'article', url: canonical, title, description, images: [{ url: heroImage, width: 1265, height: 1413, alt: 'Logo Analysis Tool page showing a logo review workflow and evaluation dimensions' }] },
  twitter: { card: 'summary_large_image', title, description, images: [heroImage] },
};

type Block = { kind: 'p' | 'h2' | 'img'; text?: string; src?: string; alt?: string };
type FAQ = { question: string; answer: string };

const faqs: FAQ[] = [
  { question: 'What makes a logo "good"?', answer: 'A good logo is clear at a glance, recognisable at small sizes, distinctive from competitors, and usable across all the backgrounds and contexts where your brand appears. Personal taste matters less than performance in real-world conditions.' },
  { question: 'How do I test if my logo is scalable?', answer: 'Export it at 16px (favicon size), 32px (app icon), 64px (social avatar), and a large display size. If thin strokes disappear or elements merge at small sizes, you may need a simplified variant — not necessarily a full redesign.' },
  { question: 'Should my logo work in black and white?', answer: 'Yes. If the shape loses its identity when colour is removed, colour is doing too much of the work. A strong logo should be recognisable in monochrome, on light and dark backgrounds, and in colour-blindness simulations.' },
  { question: 'How is this different from the Logo Review Tool?', answer: 'This checklist is a manual guide for evaluating your own logo. The Logo Review Tool automates the process across ten dimensions — visual clarity, contrast, colour harmony, scalability, typography, uniqueness, and more — and gives you a structured report in about 30 seconds.' },
  { question: 'Do I need a new logo if mine has issues?', answer: 'Not always. File quality, spacing, contrast, and missing variants are fixable production problems. Strategic issues — resembling a competitor, attracting the wrong audience, or no longer fitting your category — may require a broader redesign conversation.' },
];
const blocks: Block[] = [
  { kind: 'p', text: 'A logo can look polished in a presentation and still fail in the places your brand is actually seen: a browser tab, a mobile header, a dark-mode interface, or a crowded comparison page. If you already have a logo and are deciding whether to keep it, refine it, or replace it, start with performance rather than personal taste.' },
  { kind: 'p', text: 'A good logo is not simply attractive. It is clear, distinctive, usable, and appropriate for the brand it represents. The checklist below helps you make that judgment with less guesswork.' },
  { kind: 'img', src: heroImage, alt: 'Logo Analysis Tool page showing a logo review workflow and evaluation dimensions' },
  { kind: 'img', src: applicationImage, alt: 'Logo system reviewed across website, product, social, packaging, and storefront applications' },
  { kind: 'h2', text: '1. Check whether the logo is clear at a glance' },
  { kind: 'p', text: 'Show the logo to someone who did not help create it. Give them a few seconds, then ask what they noticed. You are not testing whether they can guess the company perfectly; you are checking whether the mark has a clean visual read.' },
  { kind: 'p', text: 'Look for a clear silhouette, understandable spacing, and a hierarchy between symbol and wordmark. Details that compete for attention make a logo harder to recognise. If the mark contains an abstract idea, it does not need to explain the entire business. It does need to be easy to see and remember.' },
  { kind: 'p', text: 'Review it in black and white as well as colour. If the shape loses its identity when colour is removed, colour may be doing too much of the work. This is a useful first pass before applying the more complete [logo evaluation criteria](/evaluation-criteria).' },
  { kind: 'h2', text: '2. Test it at the sizes your business actually needs' },
  { kind: 'p', text: 'Do not judge an existing logo only at the size in the original design file. Export or preview it at 16px, 32px, 64px, and a larger display size. Check a browser favicon, app icon, social avatar, website header, presentation slide, and printed document.' },
  { kind: 'p', text: 'At small sizes, thin strokes disappear, tight counters close up, and separate elements merge into noise. A good logo does not have to look identical at every size, but its essential shape should remain recognisable. If it needs a simplified icon or a compact lockup for small applications, that is a normal part of a useful identity system—not evidence that the original logo is automatically bad.' },
  { kind: 'p', text: 'Pay attention to file formats too. A logo that only exists as a compressed raster image will be difficult to resize cleanly. Keep an editable vector master and export versions suitable for light backgrounds, dark backgrounds, and one-colour use.' },
  { kind: 'h2', text: '3. Verify contrast and colour behaviour' },
  { kind: 'p', text: 'A strong colour palette supports recognition without making the logo unusable. Place the mark on the backgrounds where your customers will see it: white, near-black, a brand-colour panel, and a busy image if that is part of your product or marketing workflow.' },
  { kind: 'p', text: 'The wordmark should remain legible, and the symbol should not disappear into its surroundings. For text and interface content, use the [W3C Web Content Accessibility Guidelines](https://www.w3.org/WAI/standards-guidelines/wcag/) as the reference for accessible contrast rather than relying on what looks acceptable on one screen. Logos are treated differently from ordinary text in accessibility standards, but the surrounding brand system still needs readable text, controls, and supporting information.' },
  { kind: 'p', text: 'Also check colour vision simulations and a monochrome version. A logo does not need to avoid every colour combination, but it should not depend on a single subtle contrast relationship to be identifiable.' },
  { kind: 'h2', text: '4. Ask whether it is distinctive enough to own' },
  { kind: 'p', text: 'Many logos are competent but interchangeable. Generic gradients, familiar abstract swooshes, standard monograms, and category-default icons can make a brand look finished without making it memorable.' },
  { kind: 'p', text: 'Compare your mark with five to ten direct competitors at the same scale. Put them in a row without names if possible. Does your logo have a shape, proportion, letterform, or visual idea that you could recognise later? Distinctiveness is not the same as being unusual for its own sake. A strange logo that customers cannot read is not stronger than a simple one with a recognisable, consistently used feature.' },
  { kind: 'p', text: 'If the mark feels generic, first identify the one element worth developing. You may be able to improve it by simplifying the silhouette, adjusting the relationship between symbol and wordmark, or giving one shape a more consistent role across the brand.' },
  { kind: 'h2', text: '5. Review typography and balance' },
  { kind: 'p', text: 'For a wordmark, inspect letter spacing, weight, alignment, and the relationship between the type and symbol. The typeface should support the brand’s context without making unsupported claims about who the company is. A B2B product may need to feel dependable and contemporary; a consumer brand may need a different emphasis. The right question is whether the typography fits the audience and job, not whether the font is currently fashionable.' },
  { kind: 'p', text: 'Look at the logo from a distance and flip it horizontally or view it upside down for a moment. These quick checks can reveal uneven visual weight, awkward tangencies, or a symbol that feels too large for its wordmark. Optical balance matters more than whether every measurement is mathematically equal.' },
  { kind: 'h2', text: '6. Test the logo in real brand situations' },
  { kind: 'p', text: 'A logo is an identity component, not an isolated poster. Place it in a product navigation bar, sign-up screen, invoice, pitch deck, social profile, favicon, and a page next to competitor logos. Review both the full lockup and the icon-only version.' },
  { kind: 'p', text: 'Ask practical questions: Can a designer use it without inventing rules? Is there enough clear space? Are the minimum size and background rules documented? Does it still fit when the company adds a product line or enters a new market? A logo that looks good but creates friction in everyday use may need a system around it rather than a total redesign. For a concrete example, see the [SaaS startup logo review](/examples/saas-startup-logo-review).' },
  { kind: 'h2', text: '7. Separate fixable problems from strategic problems' },
  { kind: 'p', text: 'Not every weakness deserves a new logo. File quality, spacing, contrast, and missing variants are usually fixable production or system issues. A symbol that is too detailed can often be simplified. A wordmark that feels cramped may need optical adjustment.' },
  { kind: 'p', text: 'Strategic problems require a bigger conversation: the mark may attract the wrong audience, resemble a competitor too closely, or communicate a category the business no longer serves. Before changing it, write down what the logo must help customers understand and where it must work. This keeps a redesign from becoming an expensive reaction to a temporary preference.' },
  { kind: 'h2', text: 'Make the next decision with evidence' },
  { kind: 'p', text: 'You do not need a subjective score to start improving a logo. Collect the same mark at real sizes, on real backgrounds, beside competitors, and in the contexts where customers meet it. Note what fails first, then fix the highest-impact issue before polishing details.' },
  { kind: 'p', text: 'The [Logo Review Tool](/tools/logo-analysis) can help you organise that first pass across visual clarity, contrast and accessibility, colour harmony, scalability, shape and balance, typography, uniqueness, versatility, application, and commercial value. [Try the Logo Review Tool](/tools/logo-analysis) with your existing logo, then use the findings to decide whether you need a small refinement, a clearer usage system, or a broader identity review.' },
  { kind: 'p', text: 'For more practical reading, continue with [logo evaluation criteria](/evaluation-criteria), [logo inspiration examples](/inspiration), and [how Logo Review works](/about).' },
];

function renderInline(text: string) {
  return text.split(/(\[[^\]]+\]\([^)]*\)|\*\*[^*]+\*\*)/g).map((part, i) => { const match = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/); if (match) return match[2].startsWith('http') ? <a key={i} href={match[2]} target="_blank" rel="noreferrer" className="font-medium text-solar-amber underline underline-offset-4">{match[1]}</a> : <Link key={i} href={match[2]} className="font-medium text-solar-amber underline underline-offset-4">{match[1]}</Link>; const bold = part.match(/^\*\*(.+)\*\*$/); return bold ? <strong key={i}>{bold[1]}</strong> : part; });
}

const articleSchema = { '@context': 'https://schema.org', '@type': 'Article', headline: title, description, image: [`https://logoreview.org${heroImage}`, `https://logoreview.org${applicationImage}`], datePublished: '2026-09-21', dateModified: '2026-09-21', author: { '@type': 'Organization', name: 'Logo Review', url: 'https://logoreview.org' }, publisher: { '@type': 'Organization', name: 'Logo Review', url: 'https://logoreview.org' }, mainEntityOfPage: { '@type': 'WebPage', '@id': canonical }, keywords: 'how to know if your logo is good, logo evaluation, logo critique, professional logo review' };
const breadcrumbSchema = { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: 'https://logoreview.org/' }, { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://logoreview.org/blog' }, { '@type': 'ListItem', position: 3, name: title, item: canonical }] };

const faqSchema = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqs.map(f => ({ '@type': 'Question', name: f.question, acceptedAnswer: { '@type': 'Answer', text: f.answer } })) };

export default function LogoReviewGuidePage() {
  return <><div className="flex min-h-screen flex-col bg-white"><Header /><main className="flex-1"><article className="mx-auto max-w-4xl px-5 pb-20 pt-10 md:px-8 md:pt-16"><nav aria-label="Breadcrumb" className="mb-10 text-sm text-muted-foreground"><Link href="/" className="hover:text-graphite-ink">Home</Link><span className="mx-2">/</span><Link href="/blog" className="hover:text-graphite-ink">Blog</Link><span className="mx-2">/</span><span>Logo review guide</span></nav><header className="mb-12 border-b border-border pb-10"><p className="mb-4 text-sm font-semibold uppercase tracking-[0.18em] text-solar-amber">Logo Review Guide</p><h1 className="max-w-3xl text-4xl font-bold leading-tight tracking-tight text-graphite-ink md:text-6xl">{title}</h1><p className="mt-6 max-w-2xl text-xl leading-relaxed text-muted-foreground">{description}</p><p className="mt-5 text-sm text-muted-foreground">A practical guide for founders, brand owners, and marketing teams</p></header><div className="blog-prose"><div>{blocks.map((block, i) => block.kind === 'h2' ? <h2 key={i}>{block.text}</h2> : block.kind === 'img' ? <figure key={i} className="my-12 overflow-hidden rounded-2xl border border-border bg-whisper-gray shadow-sm"><Image src={block.src!} alt={block.alt!} width={block.src === heroImage ? 1265 : 1536} height={block.src === heroImage ? 1413 : 1024} className="h-auto w-full" sizes="(max-width: 896px) 100vw, 896px" /><figcaption className="px-5 py-3 text-sm text-muted-foreground">A structured first pass for reviewing a logo across real-world criteria.</figcaption></figure> : <p key={i}>{renderInline(block.text!)}</p>)}</div><section className="mt-16"><h2 className="text-2xl font-bold text-graphite-ink mb-8">Frequently Asked Questions</h2><div className="space-y-4">{faqs.map((faq, i) => <details key={i} className="border border-border rounded-lg bg-white p-4 group"><summary className="cursor-pointer font-semibold text-graphite-ink">{faq.question}</summary><p className="mt-3 text-muted-foreground">{faq.answer}</p></details>)}</div></section></div></article></main><Footer /></div>
  <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
  <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
  <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
  </>;
}

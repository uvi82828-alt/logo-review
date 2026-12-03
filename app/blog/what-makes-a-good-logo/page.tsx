import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';

const canonical = 'https://logoreview.org/blog/what-makes-a-good-logo';
const title = 'What Makes a Good Logo | Logo Review Guide';
const description = 'What makes a good logo? Review clarity, distinctiveness, legibility, scalability, and brand fit with this practical Logo Review guide before launch or redesign.';
const heroImage = '/images/blog/good-logo/scale-and-monochrome-test.png';
const scaleImage = '/images/blog/good-logo/scale-and-monochrome-test.png';
const workshopImage = '/images/blog/good-logo/clarity-brand-fit-workshop.png';

export const metadata: Metadata = {
  title: { absolute: `${title} | Logo Review` }, description,
  keywords: ['what makes a good logo', 'logo review', 'good logo design', 'logo evaluation', 'logo critique'],
  alternates: { canonical },
  openGraph: { type: 'article', url: canonical, title, description, images: [{ url: heroImage, width: 1265, height: 1413, alt: 'Logo Review Tool showing a structured logo analysis report for reviewing an existing logo' }] },
  twitter: { card: 'summary_large_image', title, description, images: [heroImage] },
};

type Block = { kind: 'p' | 'h2' | 'h3' | 'img'; text?: string; src?: string; alt?: string };
const faqs = [
  { question: 'What are the most important signs of a good logo?', answer: 'A good logo is clear at a glance, distinctive from nearby competitors, legible at useful sizes, scalable across applications, and appropriate for the brand’s audience and category.' },
  { question: 'Should a good logo work in black and white?', answer: 'It should retain a recognisable structure without depending entirely on colour. Monochrome testing reveals whether the shape, spacing, and hierarchy are doing enough of the recognition work.' },
  { question: 'How small should I test a logo?', answer: 'Test the smallest real contexts where the identity will appear, such as a favicon, app icon, mobile header, social avatar, and printed document. Prepare a compact variant if detail disappears.' },
  { question: 'Does a good logo need to explain the whole business?', answer: 'No. It needs to create a clear and appropriate first impression, not encode every product or company fact. The surrounding brand system provides the additional explanation.' },
];
const blocks: Block[] = [
  {
    "kind": "p",
    "text": "What makes a good logo is not a matter of whether everyone on the team likes the same style. A useful logo has a clear job: it helps people recognise a brand, distinguishes it from nearby alternatives, and remains usable wherever the business needs to show it."
  },
  {
    "kind": "p",
    "text": "That standard matters when you already have a logo and need to decide whether to keep it, refine it, or replace it. This guide is for founders, marketers, and designers evaluating an existing mark before launch or a redesign. It is not an inspiration gallery, and it is not a diagnosis of one specific sample. Start with the mark you have, the audience you need to reach, and the places where the identity must work."
  },
  {
    "kind": "h2",
    "text": "The five traits of a good logo"
  },
  {
    "kind": "p",
    "text": "A strong logo is usually clear, distinctive, legible, scalable, and appropriate to its brand context. These traits overlap, but they answer different questions. A logo can be distinctive yet difficult to read, or attractive in a presentation yet impossible to use on a small label."
  },
  {
    "kind": "h3",
    "text": "1. Clarity: does it have a first read?"
  },
  {
    "kind": "p",
    "text": "Show the logo briefly to someone who did not help create it. Ask what they noticed first, not whether they can explain the complete concept. The test is not whether a viewer guesses the company name perfectly. It is whether the shape, wordmark, and hierarchy produce a clean first impression."
  },
  {
    "kind": "p",
    "text": "A clear logo gives the eye somewhere to begin. The brand name should not be buried under an illustration, tagline, border, and competing detail. Review the mark in colour and in one colour; if its identity disappears when colour is removed, colour may be carrying too much of the recognition work."
  },
  {
    "kind": "p",
    "text": "Clarity does not require a literal symbol. It does require an understandable visual structure and a reason for each element to be present."
  },
  {
    "kind": "h3",
    "text": "2. Distinctiveness: can people tell it apart?"
  },
  {
    "kind": "p",
    "text": "A logo can be polished and still look interchangeable. Compare it with five to ten direct competitors at the same scale. If possible, hide the names and examine the row as a customer might. Look for a feature you could recognise later: a particular silhouette, proportion, letterform, or colour relationship."
  },
  {
    "kind": "p",
    "text": "Distinctiveness is not the same as novelty. An unusual mark that people cannot read or remember is not automatically stronger than a simple mark with one recognisable feature. The goal is to avoid blending into the category while remaining appropriate for the audience."
  },
  {
    "kind": "p",
    "text": "If the logo feels generic, identify the highest-value element to develop before requesting a total redesign. Simplifying the silhouette, changing the relationship between symbol and wordmark, or using one visual feature more consistently may create more separation than adding another decorative detail."
  },
  {
    "kind": "h3",
    "text": "3. Legibility: can people read it in context?"
  },
  {
    "kind": "p",
    "text": "Legibility is about the wordmark and any supporting text. Inspect typeface choice, weight, case, letter spacing, counters, and the gap between the symbol and the first letter. At a normal viewing distance, the name should not turn into a soft line or a collection of merged shapes."
  },
  {
    "kind": "p",
    "text": "Test the logo in a website header, navigation bar, social profile, invoice, presentation, and any other high-frequency setting. Do not judge only the original artboard. Tight counters can close, thin strokes can disappear, and a small tagline can become visual noise."
  },
  {
    "kind": "p",
    "text": "Logos are treated differently from ordinary text in accessibility standards, but the surrounding brand experience still needs readable labels, controls, and supporting copy. The [W3C Web Content Accessibility Guidelines](https://www.w3.org/WAI/standards-guidelines/wcag/) are the authoritative reference for interface and content contrast. Use them for the text and interface elements around the logo, and test the mark itself on the backgrounds where it will actually appear."
  },
  {
    "kind": "h3",
    "text": "4. Scalability: does the core idea survive at different sizes?"
  },
  {
    "kind": "p",
    "text": "Preview the logo at the smallest sizes your business needs: a favicon, app or social icon, mobile header, email signature, and printed document. Then inspect it at a large display size. A good logo does not have to look identical at every size, but its essential shape should remain recognisable."
  },
  {
    "kind": "p",
    "text": "Fine detail often becomes the first casualty. Separate elements merge, counters close, and delicate outlines vanish. That does not automatically mean the main logo is bad. It may mean the identity needs a compact lockup, icon-only version, or simplified one-colour asset for smaller applications."
  },
  {
    "kind": "p",
    "text": "Also check the files. An editable vector master and sensible exports make the identity easier to apply cleanly. Prepare versions for light and dark backgrounds, transparent use, and one-colour production where needed. A well-designed mark can still fail operationally if the only available file is a small compressed image."
  },
  {
    "kind": "h3",
    "text": "5. Brand fit: does it support the right expectation?"
  },
  {
    "kind": "p",
    "text": "A good logo is appropriate to the brand’s audience, category, offer, and stage of growth. It does not need to tell the whole company story, but it should not create a consistent mismatch. Ask what the viewer should reasonably expect from the business and whether the logo supports that expectation."
  },
  {
    "kind": "p",
    "text": "Review tone, proportion, typography, colour, and symbolism together. A mark can feel too playful for a serious service, too generic for a specialist offer, or too tied to a narrow product if the business plans to expand. These are strategic questions, not reasons to chase whichever style is fashionable this month."
  },
  {
    "kind": "p",
    "text": "Use the [Logo Evaluation Criteria](/evaluation-criteria) page for a broader view of the dimensions behind a structured review. For a clearly labelled demonstration of context, compare the [Restaurant Logo Review example](/examples/restaurant-logo-review). It discusses storefront distance, menus, and print use as a fictional sample—not as a client result."
  },
  {
    "kind": "h2",
    "text": "What a good logo is not"
  },
  {
    "kind": "p",
    "text": "A good logo is not necessarily complex, highly illustrative, or universally loved. Complexity can be useful in a large editorial illustration and unhelpful in a browser tab. A simple logo can be effective if it has a clear structure and a feature that is recognisable in consistent use."
  },
  {
    "kind": "p",
    "text": "It is also not a promise of business success. A logo cannot by itself prove quality, create trust in every situation, or replace a coherent product and brand experience. Avoid judging a mark by unsupported claims such as “this will increase sales.” Judge what you can observe: recognition, contrast, readability, differentiation, fit, and practical use."
  },
  {
    "kind": "p",
    "text": "Finally, a good logo is not one fixed lockup forced into every application. Different contexts may need a primary lockup, compact version, icon, or one-colour mark. The system should remain recognisably related while respecting the space and production conditions of each use."
  },
  {
    "kind": "h2",
    "text": "A practical pre-launch review sequence"
  },
  {
    "kind": "p",
    "text": "Use the same files and order for every review so the discussion stays evidence-based:"
  },
  {
    "kind": "p",
    "text": "1. **Write the job.** State the audience, the most important first-use context, and the decision you need to make: keep, refine, or reconsider."
  },
  {
    "kind": "p",
    "text": "2. **Collect real assets.** Include the vector master, current exports, wordmark, icon, colour versions, and any usage rules. Note what is missing."
  },
  {
    "kind": "p",
    "text": "3. **Run a first-read check.** View the mark briefly in colour and monochrome. Record what stands out and where the hierarchy breaks."
  },
  {
    "kind": "p",
    "text": "4. **Compare the category.** Place it beside direct competitors at the same size. Note both similarities and the feature that could remain recognisable."
  },
  {
    "kind": "p",
    "text": "5. **Test sizes and backgrounds.** Check small digital placements, large display use, light and dark backgrounds, one colour, and the materials that matter to the business."
  },
  {
    "kind": "p",
    "text": "6. **Review real applications.** Put the logo into a header, social avatar, document, packaging or signage mock-up, and any other priority touchpoint. Look for crowding and improvised fixes."
  },
  {
    "kind": "p",
    "text": "7. **Sort the findings.** Separate production issues, visual refinements, system gaps, and strategic concerns. Fix the highest-impact problem first."
  },
  {
    "kind": "p",
    "text": "8. **Assign the next action.** Record what changes, who owns it, and where the revision must be tested again."
  },
  {
    "kind": "p",
    "text": "The [Logo Review Tool](/tools/logo-analysis) can help organise a structured first pass on an existing logo. Treat any review output as a discussion aid, then apply your own audience, category, and application context before making a final decision."
  },
  {
    "kind": "h2",
    "text": "Continue the review"
  },
  {
    "kind": "p",
    "text": "For a more detailed set of checks, read the [logo design checklist](/blog/logo-design-checklist). If you need language for a collaborative critique, see [how to critique a logo](/blog/how-to-critique-a-logo). For another practical evaluation guide, read [how to know if your logo is good](/blog/how-to-know-if-your-logo-is-good)."
  },
  {
    "kind": "p",
    "text": "When you are ready to examine your own mark, [try the Logo Review Tool](/tools/logo-analysis). Start with the evidence from the contexts where your customers will actually meet the brand, and use the result to choose a proportionate next step—not an automatic redesign."
  },
  {
    "kind": "h2",
    "text": "Factual basis"
  },
  {
    "kind": "p",
    "text": "This guide’s advice about surrounding interface and content accessibility follows the [W3C Web Content Accessibility Guidelines](https://www.w3.org/WAI/standards-guidelines/wcag/). Recommendations about testing actual sizes, backgrounds, files, and applications are practical design-review guidance: they should be verified against the logo’s intended audience, production process, and brand requirements rather than treated as universal performance claims."
  }
];

function renderInline(text: string) {
  const token = /(\[[^\]]+\]\([^)]*\)|\*\*[^*]+\*\*)/g;
  return text.split(token).map((part, i) => {
    const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (link) return link[2].startsWith('http') ? <a key={i} href={link[2]} target="_blank" rel="noreferrer" className="font-medium text-solar-amber underline underline-offset-4">{link[1]}</a> : <Link key={i} href={link[2]} className="font-medium text-solar-amber underline underline-offset-4">{link[1]}</Link>;
    const bold = part.match(/^\*\*(.+)\*\*$/);
    return bold ? <strong key={i}>{bold[1]}</strong> : part;
  });
}

function renderBlocks() {
  const output: React.ReactNode[] = [];
  let listItems: React.ReactNode[] = [];
  const flushList = () => {
    if (listItems.length) output.push(<ol key={`review-list-${output.length}`}>{listItems}</ol>);
    listItems = [];
  };
  blocks.forEach((block, i) => {
    if (block.kind === 'p' && /^\d+\.\s/.test(block.text ?? '')) {
      listItems.push(<li key={i}>{renderInline((block.text ?? '').replace(/^\d+\.\s*/, ''))}</li>);
      return;
    }
    flushList();
    if (block.kind === 'h2') output.push(<h2 key={i}>{renderInline(block.text!)}</h2>);
    else if (block.kind === 'h3') output.push(<h3 key={i}>{renderInline(block.text!)}</h3>);
    else if (block.kind === 'img') output.push(<figure key={i} className="my-12 overflow-hidden rounded-2xl border border-border bg-whisper-gray shadow-sm"><Image src={block.src!} alt={block.alt!} width={1265} height={1413} className="h-auto w-full" sizes="(max-width: 896px) 100vw, 896px" /><figcaption className="px-5 py-3 text-sm text-muted-foreground">A structured first pass for reviewing a logo across real-world criteria.</figcaption></figure>);
    else output.push(<p key={i}>{renderInline(block.text!)}</p>);
  });
  flushList();
  return output;
}

const articleSchema = { '@context': 'https://schema.org', '@type': 'Article', headline: title, description, image: [`https://logoreview.org${heroImage}`, `https://logoreview.org${workshopImage}`], datePublished: '2026-10-19', dateModified: '2026-10-19', author: { '@type': 'Organization', name: 'Logo Review', url: 'https://logoreview.org' }, publisher: { '@type': 'Organization', name: 'Logo Review', url: 'https://logoreview.org' }, mainEntityOfPage: { '@type': 'WebPage', '@id': canonical }, keywords: 'what makes a good logo, logo review, good logo design, logo evaluation' };
const breadcrumbSchema = { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: 'https://logoreview.org/' }, { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://logoreview.org/blog' }, { '@type': 'ListItem', position: 3, name: title, item: canonical }] };
const faqSchema = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqs.map(f => ({ '@type': 'Question', name: f.question, acceptedAnswer: { '@type': 'Answer', text: f.answer } })) };

export default function WhatMakesAGoodLogoPage() {
  return <div className="flex min-h-screen flex-col bg-white"><Header /><main className="flex-1"><article className="mx-auto max-w-4xl px-5 pb-20 pt-10 md:px-8 md:pt-16"><nav aria-label="Breadcrumb" className="mb-10 text-sm text-muted-foreground"><Link href="/" className="hover:text-graphite-ink">Home</Link><span className="mx-2">/</span><Link href="/blog" className="hover:text-graphite-ink">Blog</Link><span className="mx-2">/</span><span>What makes a good logo?</span></nav><header className="mb-12 border-b border-border pb-10"><p className="mb-4 text-sm font-semibold uppercase tracking-[0.18em] text-solar-amber">Logo Review Guide</p><h1 className="max-w-3xl text-4xl font-bold leading-tight tracking-tight text-graphite-ink md:text-6xl">{title}</h1><p className="mt-6 max-w-2xl text-xl leading-relaxed text-muted-foreground">{description}</p><p className="mt-5 text-sm text-muted-foreground">A practical guide for founders, brand owners, and marketing teams</p></header><div className="blog-prose"><figure className="my-12 overflow-hidden rounded-2xl border border-border bg-whisper-gray shadow-sm"><Image src={scaleImage} alt="Logo shown at multiple sizes with monochrome variants for scale testing" width={1672} height={941} className="h-auto w-full" sizes="(max-width: 896px) 100vw, 896px" /><figcaption className="px-5 py-3 text-sm text-muted-foreground">A good logo keeps its essential shape as size and colour conditions change.</figcaption></figure><figure className="my-12 overflow-hidden rounded-2xl border border-border bg-whisper-gray shadow-sm"><Image src={workshopImage} alt="Brand workshop reviewing logo clarity, memorability, and brand fit" width={1536} height={1024} className="h-auto w-full" sizes="(max-width: 896px) 100vw, 896px" /><figcaption className="px-5 py-3 text-sm text-muted-foreground">Clarity and brand fit are tested against audience and category context.</figcaption></figure>{renderBlocks()}<section className="mt-16"><h2>Frequently Asked Questions</h2><div className="space-y-4">{faqs.map((faq, i) => <details key={i} className="rounded-xl border border-border bg-whisper-gray/50 p-5"><summary className="cursor-pointer font-semibold text-graphite-ink">{faq.question}</summary><p className="mt-3 text-muted-foreground">{faq.answer}</p></details>)}</div></section></div><section className="mt-16 rounded-2xl bg-graphite-ink px-6 py-10 text-white md:px-10"><h2 className="mt-0 border-0 p-0 text-2xl font-bold text-white">Ready to review your logo?</h2><p className="mt-4 max-w-2xl text-slate-200">Use a structured report to organise your first pass, then apply your own audience and category context.</p><Link href="/tools/logo-analysis" className="mt-6 inline-flex bg-solar-amber px-5 py-3 font-semibold text-graphite-ink">Try the Logo Review Tool</Link></section></article></main><Footer /><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} /><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} /><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} /></div>;
}

export { articleSchema, breadcrumbSchema };

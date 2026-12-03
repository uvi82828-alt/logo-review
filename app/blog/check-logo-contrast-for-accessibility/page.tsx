import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';

const canonical = 'https://logoreview.org/blog/check-logo-contrast-for-accessibility';
const title = 'How to Check Logo Contrast for Accessibility';
const description = 'Learn how to check a logo across light, dark, and mid-tone surfaces, separate brand-mark review from body-text rules, and document accessible variants before launch.';
const heroImage = '/images/blog/check-logo-contrast-for-accessibility/logo-contrast-review-surfaces.png';
const secondaryImage = '/images/blog/check-logo-contrast-for-accessibility/logo-contrast-swatch-review.png';

export const metadata: Metadata = {
  title: { absolute: `${title} | Logo Review` },
  description,
  keywords: ['logo contrast accessibility', 'check logo contrast', 'accessible logo design', 'logo contrast on backgrounds'],
  robots: { index: true, follow: true },
  alternates: { canonical },
  openGraph: { type: 'article', url: canonical, title, description, images: [{ url: heroImage, width: 1672, height: 941, alt: 'Printed logo marks reviewed across light, mid-tone, and dark surfaces' }] },
  twitter: { card: 'summary_large_image', title, description, images: [heroImage] },
};

const faqs = [
  ['Does a logo need to meet the same contrast ratio as body text?', 'Not automatically. WCAG contrast ratios for text and user-interface components are not a blanket pass/fail rule for every brand mark. A logo still needs to remain identifiable and usable in its real context, while nearby text, controls, and informative graphics may have separate requirements.'],
  ['What backgrounds should I use when checking a logo?', 'Check the actual light and dark surfaces where the mark will appear, plus a representative mid-tone or image-backed surface when relevant. Include borders, overlays, gradients, and hover or disabled states if they change the logo background.'],
  ['Should I make the logo darker to improve contrast?', 'Only if the darker treatment is an approved brand variant and still preserves the intended identity. Do not edit the master logo ad hoc for one screen; define an approved reversed, one-color, or simplified treatment and record where it is allowed.'],
  ['Is a black-and-white logo automatically accessible?', 'No. A monochrome mark can still disappear against a mid-tone surface, lose fine detail at small sizes, or become confusing when its internal shapes merge. Check recognition, spacing, edge clarity, and the actual display size as well as color separation.'],
  ['Can Logo Review replace an accessibility audit?', 'No. Logo Review helps you inspect the brand mark and its applications. It does not replace a complete WCAG audit of text, controls, focus states, semantics, or user flows. Use the logo check as one focused part of a broader accessibility review.'],
];

const articleSchema = { '@context': 'https://schema.org', '@type': 'Article', headline: title, description, image: [`https://logoreview.org${heroImage}`, `https://logoreview.org${secondaryImage}`], datePublished: '2026-11-27', dateModified: '2026-11-27', author: { '@type': 'Organization', name: 'Logo Review', url: 'https://logoreview.org' }, publisher: { '@type': 'Organization', name: 'Logo Review', url: 'https://logoreview.org' }, articleSection: 'Blog', mainEntityOfPage: { '@type': 'WebPage', '@id': canonical }, keywords: 'logo contrast accessibility, check logo contrast, accessible logo design' };
const breadcrumbSchema = { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: 'https://logoreview.org/' }, { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://logoreview.org/blog' }, { '@type': 'ListItem', position: 3, name: title, item: canonical }] };
const faqSchema = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqs.map(([question, answer]) => ({ '@type': 'Question', name: question, acceptedAnswer: { '@type': 'Answer', text: answer } })) };

const articleHtml = `
<p>Logo contrast is easy to oversimplify. A mark may look clear on a white artboard and become weak on a dark header, a gray card, a photo, or a gradient inside a real product. The goal is not to force every logo through the same text-contrast rule. The goal is to make sure people can identify the mark, distinguish its important shapes, and understand which approved treatment belongs on each surface.</p>
<p>This guide shows how to check logo contrast for accessibility without confusing a brand-mark review with a complete WCAG audit. You will compare the actual logo variants, backgrounds, sizes, and application states that people will encounter. For the broader evaluation framework, start with <a href="/evaluation-criteria">Logo Evaluation Criteria</a>; for theme-specific behavior, see <a href="/blog/review-logo-across-light-and-dark-ui">How to Review a Logo Across Light and Dark UI</a>.</p>
<h2 id="what-logo-contrast-review-is-actually-checking">What logo contrast review is actually checking</h2>
<p>A contrast review asks whether the logo remains visually separable from its immediate background. That includes more than the average darkness of the mark. Look at the outer silhouette, counters, internal gaps, thin strokes, small text in a wordmark, and any detail that carries recognition. A logo can have strong overall contrast while a fine feature disappears.</p>
<p>Keep three questions separate:</p>
<ul><li><strong>Recognition:</strong> can someone identify the mark and its intended variant?</li><li><strong>Separation:</strong> do the mark and its background remain distinct at the real display size?</li><li><strong>Context:</strong> are nearby text, controls, focus indicators, and informative graphics meeting their own accessibility requirements?</li></ul>
<p>This separation prevents a common mistake: claiming that a logo is accessible because one contrast calculator produced a passing number, or rejecting a usable brand mark because a body-text rule was applied without considering the logo-specific exception and context.</p>
<h2 id="collect-the-real-variants-and-surfaces">Collect the real variants and surfaces</h2>
<p>Before measuring anything, collect the assets that will actually ship. Include the primary logo, reversed or light variant, one-color versions, compact mark, and any approved wordmark treatment. Then list the surfaces: page header, navigation, footer, cards, sign-in screens, buttons or badges, image overlays, dark mode, and responsive layouts.</p>
<p>Do not test only a clean white and black swatch if the product uses warm gray, tinted panels, photographs, gradients, or translucent overlays. A logo that works on a solid background may fail when a hero image changes underneath it. Record the background token or image state beside each test so a future designer can reproduce the decision.</p>
<h2 id="test-the-mark-at-production-size">Test the mark at production size</h2>
<p>Zoomed artwork hides problems. Review the logo at the size users will see, then check a larger view for edge and construction issues. At small sizes, inspect whether counters close, narrow strokes vanish, the wordmark becomes a dark bar, or the symbol loses its distinctive negative space.</p>
<ul><li>Check the largest common placement and the smallest important placement.</li><li>Review normal, hover, selected, disabled, and loading states when the surrounding surface changes.</li><li>Check both the full lockup and the compact mark if responsive layouts swap between them.</li><li>Place the mark beside nearby text and controls; visual crowding can reduce practical recognition even when the colors are separated.</li></ul>
<figure class="my-10"><img src="${secondaryImage}" alt="Designer comparing the same logo across light, mid-tone, and dark contrast swatches" width="1672" height="941" loading="eager" class="h-auto w-full rounded-3xl border border-graphite-ink/10 shadow-sm" /><figcaption class="mt-3 text-sm leading-6 text-muted-foreground">A useful contrast review keeps the same approved mark visible across light, mid-tone, and dark surfaces instead of judging a single isolated swatch.</figcaption></figure>
<h2 id="use-contrast-tools-without-overclaiming">Use contrast tools without overclaiming</h2>
<p>A contrast analyzer is useful for documenting the relative luminance of a logo and its background, especially when you need to compare approved variants consistently. Treat the result as evidence for a design decision, not as a complete accessibility verdict. Note the sampled colors, the display state, the logo size, and whether the tested area is a brand mark, text, control, or informative graphic.</p>
<p>For a wordmark, test the smallest meaningful letterforms rather than sampling only the darkest average pixels. For a symbol, inspect the edges and internal gaps. If the logo sits over an image, sample the most difficult crop or add an approved surface treatment that stabilizes the background. Do not hide a contrast problem with an unapproved shadow, glow, or opaque box.</p>
<h2 id="choose-and-document-an-approved-treatment">Choose and document an approved treatment</h2>
<p>If a logo fails on a surface, the fix is usually a variant or placement decision, not a spontaneous redraw. Define whether the surface should use the primary mark, reversed mark, one-color mark, compact mark, or a protected container. Document the minimum clear space, background restrictions, and the smallest recommended size.</p>
<p>A good handoff records the decision in plain language: “Use the white reversed mark on the graphite header,” or “Do not place the full-color lockup directly over photography; use the light neutral panel.” That instruction is more useful than a detached score because it tells product and engineering teams what to ship.</p>
<h2 id="run-a-practical-accessibility-preflight">Run a practical accessibility preflight</h2>
<p>Before launch, compare the approved logo treatment against the real interface and then complete the surrounding accessibility checks. Confirm that the logo is not the only way users can understand a destination, that linked logos have an accessible name, that adjacent navigation text remains readable, and that focus indicators are not lost against the same background.</p>
<ol><li><strong>Inventory the variants.</strong> Confirm every tested file is an approved asset, not a manually recolored copy.</li><li><strong>Inventory the surfaces.</strong> Include light, dark, mid-tone, image-backed, responsive, and stateful contexts.</li><li><strong>Check production sizes.</strong> Inspect recognition, fine detail, wordmark legibility, and spacing.</li><li><strong>Measure consistently.</strong> Record the tool, sampled colors, state, and the result without calling it a full audit.</li><li><strong>Choose a treatment.</strong> Select an approved variant, protected surface, or placement change.</li><li><strong>Verify the surrounding UI.</strong> Review accessible names, text contrast, controls, focus states, and non-color cues separately.</li></ol>
<p>For related file and handoff checks, read <a href="/blog/logo-file-formats-delivery-guide">What Logo File Formats Should You Deliver?</a> and <a href="/blog/logo-handoff-package-contents">What Belongs in a Logo Handoff Package?</a>. You can also use the <a href="/tools/logo-analysis">Logo Review Tool</a> and compare the guidance with the <a href="/examples">logo review examples</a>.</p>
<h2 id="frequently-asked-questions">Frequently asked questions</h2>
${faqs.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join('')}
`;

const styledArticleHtml = articleHtml
  .replaceAll('<details><summary>', '<details class="group py-5"><summary class="cursor-pointer list-none pr-8 text-lg font-bold text-graphite-ink marker:hidden">')
  .replace(/<summary class="([^"]+)">([\s\S]*?)<\/summary>/g, '<summary class="$1">$2<span aria-hidden="true" class="float-right text-solar-amber group-open:rotate-45">+</span></summary>')
  .replace(/(<details[^>]*>[\s\S]*?<p>)\n?/g, '$1')
  .replace(/(<details[^>]*>[\s\S]*?<p>)([\s\S]*?)(<\/p>)/g, '$1<span class="mt-3 block max-w-2xl text-base leading-7">$2</span>$3')
  .replace('<h2 id="frequently-asked-questions">Frequently asked questions</h2><details', '<section id="faq" class="mt-16 scroll-mt-24"><h2 id="frequently-asked-questions">Frequently asked questions</h2><div class="mt-7 divide-y divide-graphite-ink/10 border-y border-graphite-ink/10"><details')
  .replace(/<\/details>\n?$/, '</details></div></section>')
  .replaceAll('<h2', '<h2 class="mt-14 text-3xl font-bold tracking-[-0.03em] text-graphite-ink sm:text-4xl"')
  .replaceAll('<h3', '<h3 class="mt-9 text-2xl font-bold text-graphite-ink"')
  .replaceAll('<p>', '<p class="mt-5 leading-8">')
  .replaceAll('<ul>', '<ul class="mt-5 list-disc pl-6">')
  .replaceAll('<ol>', '<ol class="mt-5 list-decimal pl-6">')
  .replaceAll('<li>', '<li class="my-2">');

export default function CheckLogoContrastForAccessibilityPage() {
  return <div className="flex min-h-screen flex-col bg-[#fbfaf8]"><Header /><main className="flex-1"><article className="mx-auto max-w-6xl px-5 pb-24 pt-8 sm:px-8 md:pt-12 lg:px-12">
    <nav aria-label="Breadcrumb" className="mb-8 flex flex-wrap items-center gap-2 text-sm text-muted-foreground"><Link href="/">Home</Link><span aria-hidden="true">/</span><Link href="/blog">Blog</Link><span aria-hidden="true">/</span><span>Logo contrast accessibility</span></nav>
    <header className="grid gap-10 border-b border-graphite-ink/10 pb-12 lg:grid-cols-[minmax(0,1fr)_minmax(20rem,32rem)] lg:items-center"><div><p className="mb-4 inline-flex rounded-full border border-solar-amber/30 bg-solar-amber/10 px-3 py-1 text-xs font-bold uppercase tracking-[0.18em] text-graphite-ink">Logo Review Guide</p><h1 className="max-w-4xl text-4xl font-bold leading-[1.08] tracking-[-0.04em] text-graphite-ink sm:text-5xl lg:text-6xl">{title}</h1><p className="mt-6 max-w-3xl text-lg leading-8 text-slate-gray sm:text-xl">{description}</p><div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted-foreground"><span>Accessibility preflight</span><span aria-hidden="true">·</span><span>10 min read</span><span aria-hidden="true">·</span><span>For brand and product teams</span></div></div><figure><Image src={heroImage} alt="Printed logo marks reviewed across light, mid-tone, and dark surfaces" width={1672} height={941} priority className="h-auto w-full rounded-3xl border border-graphite-ink/10 shadow-[0_18px_50px_rgba(24,24,27,0.12)]" /><figcaption className="mt-3 text-sm leading-6 text-muted-foreground">Contrast review starts with the approved mark and the real surfaces where people will encounter it.</figcaption></figure></header>
    <div className="mt-12 grid gap-12 lg:grid-cols-[13rem_minmax(0,1fr)]"><aside className="lg:sticky lg:top-24 lg:self-start"><p className="text-xs font-bold uppercase tracking-[0.18em] text-solar-amber">On this page</p><ul className="mt-4 space-y-3 text-sm text-slate-gray"><li><a href="#what-logo-contrast-review-is-actually-checking">What to check</a></li><li><a href="#collect-the-real-variants-and-surfaces">Variants and surfaces</a></li><li><a href="#test-the-mark-at-production-size">Production size</a></li><li><a href="#use-contrast-tools-without-overclaiming">Contrast tools</a></li><li><a href="#choose-and-document-an-approved-treatment">Approved treatment</a></li><li><a href="#run-a-practical-accessibility-preflight">Preflight</a></li><li><a href="#frequently-asked-questions">FAQ</a></li></ul></aside><div className="min-w-0 max-w-3xl text-[1.0625rem] leading-8 text-slate-gray"><div className="max-w-none prose-a:font-semibold prose-a:text-graphite-ink prose-a:underline prose-a:decoration-solar-amber prose-a:decoration-2 prose-a:underline-offset-4" dangerouslySetInnerHTML={{ __html: styledArticleHtml }} /></div></div>
  </article></main><Footer /><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} /><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} /><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} /></div>;
}

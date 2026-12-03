import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';

const canonical = 'https://logoreview.org/blog/why-does-my-logo-look-unprofessional';
const title = 'Why Does My Logo Look Unprofessional?';
const seoTitle = 'Why Does My Logo Look Unprofessional? | Logo Review';
const description = 'Why does your logo look unprofessional? Diagnose weak typography, spacing, consistency, exports, and real-world fit before deciding whether a redesign is needed.';
const heroImage = '/images/blog/why-your-logo-looks-cheap/logo-quality-review-board.png';

export const metadata: Metadata = {
  title: { absolute: seoTitle },
  description,
  keywords: ['why does my logo look unprofessional', 'unprofessional logo', 'logo looks amateur', 'logo design mistakes', 'logo review'],
  alternates: { canonical },
  openGraph: {
    type: 'article', url: canonical, title, description,
    images: [{ url: heroImage, width: 1536, height: 1024, alt: 'Logo review board comparing hierarchy, typography, spacing, and production quality' }],
  },
  twitter: { card: 'summary_large_image', title, description, images: [heroImage] },
};

type Block = { kind: 'p' | 'h2' | 'h3' | 'ol'; text?: string; items?: string[] };

const blocks: Block[] = [
  { kind: 'p', text: 'A logo can look unprofessional without having one obvious flaw. The impression often comes from several small signals: weak hierarchy, uncontrolled spacing, generic typography, poor contrast, incomplete file versions, or a visual style that does not fit the brand. Diagnose the visible cause before replacing the whole identity.' },
  { kind: 'h2', text: '“Unprofessional” is a reaction, not a diagnosis' },
  { kind: 'p', text: 'Treat the reaction as a useful starting signal. Ask what a viewer can actually see: Does the name disappear at small size? Does the icon overpower the wordmark? Does the file look blurry? Does the style promise a level of formality the product does not deliver? A specific observation gives you a testable next step.' },
  { kind: 'h2', text: 'Seven common reasons a logo looks amateur' },
  { kind: 'h3', text: '1. The hierarchy is unclear' },
  { kind: 'p', text: 'A logo should give the eye a sensible first read. If the symbol, name, tagline, and decorative details all compete, the mark can feel improvised. Test the primary lockup at its normal viewing distance and decide what should be noticed first. Reduce secondary detail or establish a clearer scale relationship before adding effects.' },
  { kind: 'h3', text: '2. The typography looks like untouched text' },
  { kind: 'p', text: 'A familiar typeface is not automatically a problem. The warning sign is a wordmark that looks typed rather than designed: default tracking, awkward kerning, inconsistent weight, or letterforms that conflict with the intended character. Inspect specific letter pairs and the relationship between the type and symbol. Small spacing or weight adjustments may be enough.' },
  { kind: 'h3', text: '3. Spacing and alignment are accidental' },
  { kind: 'p', text: 'A symbol can sit too high beside the name, a tagline can use a different visual axis, or clear space can change between exports. These details are easy to miss on an artboard and obvious in actual use. Check optical balance, not only bounding-box alignment, and define repeatable distances for each approved lockup.' },
  { kind: 'h3', text: '4. Colour and effects hide a weak core' },
  { kind: 'p', text: 'Shadows, outlines, gradients, and textures can make a presentation look finished while making the identity harder to reproduce. Remove the effects and test the mark in one colour, reversed use, and grayscale. If the silhouette or wordmark collapses, strengthen the underlying form before treating the effect as the solution.' },
  { kind: 'h3', text: '5. The files are not production-ready' },
  { kind: 'p', text: 'A good drawing can still look unprofessional when the only available asset is a blurry screenshot, a badly cropped raster, or a file with the wrong background. Keep an editable vector master and practical light, dark, one-colour, horizontal, stacked, and icon-only versions where the applications require them. Inspect exports at their real dimensions, not only zoomed in.' },
  { kind: 'h3', text: '6. The mark uses a familiar shortcut without a point of view' },
  { kind: 'p', text: 'A leaf, globe, shield, crown, swoosh, or abstract initial can signal a broad category while still looking interchangeable. Compare five to ten relevant competitors at the same size and hide the names if possible. Distinctiveness does not require making the logo strange; look for one ownable relationship—a silhouette, proportion, letterform, or construction rule—that survives in real use.' },
  { kind: 'h3', text: '7. The visual language does not fit the brand' },
  { kind: 'p', text: 'A playful display treatment may be wrong for a service that needs to communicate precision. A luxury-coded mark may feel disconnected from an accessible product. A highly detailed symbol may work on a poster but fail in a mobile header. Review the logo against the audience, offer, category, and priority applications rather than applying a universal idea of “professional.”' },
  { kind: 'h2', text: 'A practical diagnostic sequence' },
  { kind: 'ol', items: [
    'Define the logo’s job, audience, priority applications, and intended character.',
    'Show the mark briefly without explaining the concept. Record what is noticed first and what disappears.',
    'Test the primary lockup at small, medium, and large sizes, plus light, dark, and one-colour backgrounds.',
    'Inspect typography, spacing, visual weight, contrast, and the relationship between icon and name.',
    'Compare the mark beside relevant competitors at the same size. Look for interchangeable category cues.',
    'Check the actual source files, exports, transparency, padding, and colour versions.',
    'Sort findings into Keep, Refine, and Reconsider. Choose the smallest change that addresses the highest-impact issue.',
    'Retest the revision in the same applications and conditions.',
  ] },
  { kind: 'h2', text: 'When a redesign is—and is not—needed' },
  { kind: 'p', text: 'Fix the assets when the mark is sound but blurry, badly cropped, or missing useful variants. Refine the system when the main issue is typography, spacing, contrast, hierarchy, or application rules. Consider a broader identity change when the logo repeatedly mismatches the audience, cannot be distinguished in its category, or no longer represents the business it serves.' },
  { kind: 'p', text: 'The [Logo Evaluation Criteria](/evaluation-criteria) page offers a broader framework for clarity, distinctiveness, scalability, and application fit. For a structured second opinion, [try the Logo Review Tool](/tools/logo-analysis); treat its output as review prompts, not a guarantee of business performance.' },
  { kind: 'p', text: 'If the mark feels interchangeable, compare the diagnosis with [why a logo looks generic](/blog/why-your-logo-looks-generic). For a category-specific exercise, see the [restaurant logo review example](/examples/restaurant-logo-review).' },
  { kind: 'h2', text: 'Factual basis' },
  { kind: 'p', text: 'This guide uses observable design-review practices: first-read testing, size and one-colour checks, typography and spacing inspection, competitor comparison, application review, and production-file checks. The right decision still depends on the intended audience, brand requirements, and reproduction process.' },
];

const faqs = [
  { question: 'Why does my logo look unprofessional?', answer: 'The impression often comes from a combination of unclear hierarchy, uncontrolled typography or spacing, weak contrast, poor exports, or a mismatch between the visual language and the brand context.' },
  { question: 'What should I check first?', answer: 'Start with the logo’s job and first read, then test hierarchy, typography, spacing, contrast, and the smallest important application.' },
  { question: 'Do I need to redesign the logo completely?', answer: 'Not necessarily. Separate asset and production problems from system and identity problems, choose the smallest useful change, and retest it in context.' },
];

function renderInline(text: string) {
  return text.split(/(\[[^\]]+\]\([^)]*\))/g).map((part, index) => {
    const match = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (!match) return part;
    return <Link key={index} href={match[2]} className="font-medium text-solar-amber underline underline-offset-4">{match[1]}</Link>;
  });
}

function renderBlocks() {
  return blocks.map((block, index) => {
    if (block.kind === 'h2') return <h2 key={index}>{renderInline(block.text || '')}</h2>;
    if (block.kind === 'h3') return <h3 key={index}>{renderInline(block.text || '')}</h3>;
    if (block.kind === 'ol') return <ol key={index}>{block.items?.map((item) => <li key={item}>{renderInline(item)}</li>)}</ol>;
    return <p key={index}>{renderInline(block.text || '')}</p>;
  });
}

const articleSchema = {
  '@context': 'https://schema.org', '@type': 'Article', headline: title, description,
  image: [`https://logoreview.org${heroImage}`], datePublished: '2026-11-03', dateModified: '2026-11-03',
  author: { '@type': 'Organization', name: 'Logo Review', url: 'https://logoreview.org' },
  publisher: { '@type': 'Organization', name: 'Logo Review', url: 'https://logoreview.org' },
  articleSection: 'Blog', mainEntityOfPage: { '@type': 'WebPage', '@id': canonical },
  keywords: 'why does my logo look unprofessional, unprofessional logo, logo review',
};
const breadcrumbSchema = {
  '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://logoreview.org/' },
    { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://logoreview.org/blog' },
    { '@type': 'ListItem', position: 3, name: title, item: canonical },
  ],
};
const faqSchema = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqs.map((faq) => ({ '@type': 'Question', name: faq.question, acceptedAnswer: { '@type': 'Answer', text: faq.answer } })) };

export default function WhyDoesMyLogoLookUnprofessionalPage() {
  return <div className="flex min-h-screen flex-col bg-white">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
    <Header />
    <main className="flex-1"><article className="mx-auto max-w-4xl px-5 pb-20 pt-10 md:px-8 md:pt-16">
      <nav aria-label="Breadcrumb" className="mb-10 text-sm text-muted-foreground"><Link href="/" className="hover:text-graphite-ink">Home</Link><span className="mx-2">/</span><Link href="/blog" className="hover:text-graphite-ink">Blog</Link><span className="mx-2">/</span><span>Why does my logo look unprofessional?</span></nav>
      <header className="mb-12 border-b border-border pb-10"><p className="mb-4 text-sm font-semibold uppercase tracking-[0.18em] text-solar-amber">Logo Review Guide</p><h1 className="max-w-3xl text-4xl font-bold leading-tight tracking-tight text-graphite-ink md:text-6xl">{title}</h1><p className="mt-6 max-w-2xl text-xl leading-relaxed text-muted-foreground">{description}</p><p className="mt-5 text-sm text-muted-foreground">A practical diagnosis for founders, marketers, and designers</p></header>
      <div className="blog-prose"><figure className="my-12 overflow-hidden rounded-2xl border border-border bg-whisper-gray shadow-sm"><Image src={heroImage} alt="Logo review board comparing hierarchy, typography, spacing, and production quality" width={1536} height={1024} className="h-auto w-full" sizes="(max-width: 896px) 100vw, 896px" /><figcaption className="px-5 py-3 text-sm text-muted-foreground">Find the visible source of the impression before commissioning a complete redesign.</figcaption></figure>
        {renderBlocks()}
        <section aria-labelledby="faq-heading" className="mt-16 border-t border-border pt-10"><h2 id="faq-heading">Frequently asked questions</h2><div className="mt-6 space-y-3">{faqs.map((faq) => <details key={faq.question} className="rounded-xl border border-border bg-whisper-gray/40 px-5 py-4"><summary className="cursor-pointer font-semibold text-graphite-ink">{faq.question}</summary><p className="mt-3 text-muted-foreground">{faq.answer}</p></details>)}</div></section>
      </div>
    </article></main><Footer />
  </div>;
}

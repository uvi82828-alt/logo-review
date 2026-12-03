import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';

const canonical = 'https://logoreview.org/blog/logo-evaluation-criteria-explained';
const title = 'Logo Evaluation Criteria Explained: What to Check and Why';
const description = 'Learn logo evaluation criteria for clarity, contrast, typography, distinctiveness, scalability, and real-world brand use, with practical questions for each review.';
const heroImage = '/images/blog/logo-evaluation-criteria-explained/logo-evaluation-criteria-board.png';

export const metadata: Metadata = {
  title: { absolute: `${title} | Logo Review` },
  description,
  keywords: ['logo evaluation criteria', 'how to evaluate a logo', 'logo review framework', 'logo scoring', 'logo design checklist'],
  alternates: { canonical },
  openGraph: { type: 'article', url: canonical, title, description, images: [{ url: heroImage, width: 1536, height: 1024, alt: 'A logo evaluation board comparing an unbranded mark across clarity, contrast, typography, scale, and real-use applications' }] },
  twitter: { card: 'summary_large_image', title, description, images: [heroImage] },
};

const criteria = [
  ['Clarity', 'Does the logo read quickly? Check the first impression, hierarchy, and whether the core idea survives without an explanation.'],
  ['Contrast and accessibility', 'Test light, dark, mid-tone, and photographic backgrounds. Keep an effective one-color treatment for constrained uses.'],
  ['Colour', 'Remove colour and inspect the structure. The silhouette and hierarchy should not depend entirely on gradients or saturation.'],
  ['Typography', 'Review letterforms, spacing, weight, case, counters, and the relationship between the wordmark and symbol at realistic sizes.'],
  ['Distinctiveness', 'Compare the mark with five to ten relevant competitors at the same size, hiding names where possible.'],
  ['Balance and composition', 'Inspect optical weight, alignment, spacing, and whether the lockup feels settled in every orientation.'],
  ['Scalability', 'Test the smallest digital use, a normal header, a large display, and a one-inch print use when relevant.'],
  ['Versatility', 'Review light, dark, monochrome, image, and production-constrained versions so the identity remains recognisable.'],
  ['Application fit', 'Place it in the browser header, mobile icon, social avatar, document, packaging, or other touchpoints customers actually see.'],
  ['Commercial and brand fit', 'Return to the brief, audience, category, and future direction before recommending a strategic redesign.'],
] as const;

const faqs = [
  ['Should every logo receive a numerical score?', 'No. Scores can organise observations, but they should never replace evidence, context, or a clear description of what happens in a specific use case.'],
  ['Which logo criterion matters most?', 'It depends on the brand and its applications. Clarity and legibility are foundational, but a strategically indistinct logo or one that fails its core application may deserve priority.'],
  ['Do I need to redesign a logo that fails one test?', 'Not necessarily. A missing variant, spacing issue, export problem, or background treatment may need only a focused system fix.'],
  ['How often should a logo be reviewed?', 'Review it when the brand changes, new applications are introduced, or repeated production problems reveal that the current system is incomplete.'],
] as const;

const articleSchema = {
  '@context': 'https://schema.org', '@type': 'Article', headline: title, description,
  image: [`https://logoreview.org${heroImage}`], datePublished: '2026-11-03', dateModified: '2026-11-03',
  author: { '@type': 'Organization', name: 'Logo Review', url: 'https://logoreview.org' },
  publisher: { '@type': 'Organization', name: 'Logo Review', url: 'https://logoreview.org' },
  mainEntityOfPage: { '@type': 'WebPage', '@id': canonical }, articleSection: 'Blog',
  keywords: 'logo evaluation criteria, how to evaluate a logo, logo review framework, logo scoring, logo design checklist',
  about: ['logo evaluation', 'brand identity', 'logo usability', 'logo review'],
};
const breadcrumbSchema = {
  '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://logoreview.org/' },
    { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://logoreview.org/blog' },
    { '@type': 'ListItem', position: 3, name: title, item: canonical },
  ],
};
const faqSchema = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqs.map(([name, text]) => ({ '@type': 'Question', name, acceptedAnswer: { '@type': 'Answer', text } })) };

export default function LogoEvaluationCriteriaExplainedPage() {
  return <div className="flex min-h-screen flex-col bg-[#fbfaf8]"><Header /><main className="flex-1"><article className="mx-auto max-w-6xl px-5 pb-24 pt-8 sm:px-8 md:pt-12 lg:px-12">
    <nav aria-label="Breadcrumb" className="mb-8 flex flex-wrap items-center gap-2 text-sm text-muted-foreground"><Link href="/" className="hover:text-graphite-ink">Home</Link><span aria-hidden="true">/</span><Link href="/blog" className="hover:text-graphite-ink">Blog</Link><span aria-hidden="true">/</span><span className="text-graphite-ink/70">Logo evaluation criteria</span></nav>
    <header className="grid gap-10 border-b border-graphite-ink/10 pb-12 lg:grid-cols-[minmax(0,1fr)_minmax(20rem,32rem)] lg:items-center"><div><p className="mb-4 inline-flex rounded-full border border-solar-amber/30 bg-solar-amber/10 px-3 py-1 text-xs font-bold uppercase tracking-[0.18em] text-graphite-ink">Logo Review Guide</p><h1 className="max-w-4xl text-4xl font-bold leading-[1.08] tracking-[-0.04em] text-graphite-ink sm:text-5xl lg:text-6xl">{title}</h1><p className="mt-6 max-w-3xl text-lg leading-8 text-slate-gray sm:text-xl">{description}</p><div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted-foreground"><span>10 criteria</span><span aria-hidden="true">·</span><span>12 min read</span><span aria-hidden="true">·</span><span>For designers and founders</span></div></div><Image src={heroImage} alt="A logo evaluation board comparing an unbranded mark across clarity, contrast, typography, scale, and real-use applications" width={1536} height={1024} priority className="h-auto w-full rounded-3xl border border-graphite-ink/10 shadow-[0_18px_50px_rgba(24,24,27,0.12)]" /></header>
    <div className="mt-12 grid gap-12 lg:grid-cols-[13rem_minmax(0,1fr)]"><aside className="lg:sticky lg:top-24 lg:self-start"><p className="text-xs font-bold uppercase tracking-[0.18em] text-solar-amber">On this page</p><ul className="mt-4 space-y-3 text-sm text-slate-gray"><li><a href="#criteria" className="hover:text-graphite-ink">The 10 criteria</a></li><li><a href="#workflow" className="hover:text-graphite-ink">Review workflow</a></li><li><a href="#faq" className="hover:text-graphite-ink">FAQ</a></li></ul></aside><div className="min-w-0 max-w-3xl text-[1.0625rem] leading-8 text-slate-gray"><p className="text-xl leading-9 text-graphite-ink">A logo review becomes useful when “I like it” turns into observable questions. Logo evaluation criteria give designers, founders, and stakeholders a shared way to discuss what a mark does well, where it breaks down, and which change is worth making first.</p><p className="mt-6">This guide is a practical framework, not a replacement for a brand brief or audience research. Use the <Link href="/evaluation-criteria" className="font-semibold text-graphite-ink underline decoration-solar-amber decoration-2 underline-offset-4">full logo evaluation criteria reference</Link> alongside the real situations where your logo will appear.</p>
      <section id="criteria" className="mt-14 scroll-mt-24"><p className="text-sm font-bold uppercase tracking-[0.18em] text-solar-amber">The framework</p><h2 className="mt-3 text-3xl font-bold tracking-[-0.03em] text-graphite-ink sm:text-4xl">The 10 criteria to check</h2><p className="mt-5">Review these dimensions together. A polished presentation can hide a problem with size, context, or category distinction.</p><div className="mt-8 grid gap-4 sm:grid-cols-2">{criteria.map(([heading, text], index) => <div key={heading} className="rounded-2xl border border-graphite-ink/10 bg-white p-5 shadow-[0_10px_30px_rgba(24,24,27,0.04)]"><p className="text-xs font-bold uppercase tracking-[0.16em] text-solar-amber">{String(index + 1).padStart(2, '0')}</p><h3 className="mt-3 text-xl font-bold text-graphite-ink">{heading}</h3><p className="mt-2 text-base leading-7">{text}</p></div>)}</div></section>
      <section id="workflow" className="mt-16 scroll-mt-24"><h2 className="text-3xl font-bold tracking-[-0.03em] text-graphite-ink sm:text-4xl">How to use the criteria in a review</h2><p className="mt-5">Start by writing the logo’s job and its three most important applications. Collect evidence rather than isolated opinions, then sort findings into:</p><ul className="mt-5 list-disc space-y-3 pl-6"><li><strong className="text-graphite-ink">Keep:</strong> strengths that should survive refinement.</li><li><strong className="text-graphite-ink">Refine:</strong> focused issues such as spacing, contrast, exports, or small-size detail.</li><li><strong className="text-graphite-ink">Reconsider:</strong> strategic issues such as audience mismatch or competitor resemblance.</li></ul><p className="mt-6">Prioritise the smallest change that addresses the highest-impact problem. After the change, retest the weakest application—not only the presentation mockup. For a structured first pass, try the <Link href="/tools/logo-analysis" className="font-semibold text-graphite-ink underline decoration-solar-amber decoration-2 underline-offset-4">Logo Review Tool</Link>, then compare your findings with the <Link href="/blog/logo-design-checklist" className="font-semibold text-graphite-ink underline decoration-solar-amber decoration-2 underline-offset-4">logo design checklist</Link> and <Link href="/blog/how-to-review-a-logo-design" className="font-semibold text-graphite-ink underline decoration-solar-amber decoration-2 underline-offset-4">logo review guide</Link>.</p></section>
      <section className="mt-16 rounded-3xl bg-graphite-ink p-7 text-white sm:p-10"><p className="text-sm font-bold uppercase tracking-[0.18em] text-solar-amber">Evidence over opinion</p><h2 className="mt-3 text-3xl font-bold tracking-[-0.03em] sm:text-4xl">A score is only useful when it explains what to do next.</h2><p className="mt-5 max-w-2xl leading-8 text-white/75">Record the condition, the impact, and the smallest plausible fix. “The wordmark disappears below 24px on the mobile header” is more actionable than “the logo feels weak.”</p></section>
      <section id="faq" className="mt-16 scroll-mt-24"><h2 className="text-3xl font-bold tracking-[-0.03em] text-graphite-ink sm:text-4xl">Logo evaluation criteria FAQ</h2><div className="mt-7 divide-y divide-graphite-ink/10 border-y border-graphite-ink/10">{faqs.map(([question, answer]) => <details key={question} className="group py-5"><summary className="cursor-pointer list-none pr-8 text-lg font-bold text-graphite-ink marker:hidden">{question}<span aria-hidden="true" className="float-right text-solar-amber group-open:rotate-45">+</span></summary><p className="mt-3 max-w-2xl text-base leading-7">{answer}</p></details>)}</div></section>
      <section className="mt-14 border-t border-graphite-ink/10 pt-8"><h2 className="text-xl font-bold text-graphite-ink">Factual basis</h2><p className="mt-3 text-base leading-7">This guide uses observable identity-review practices: comparing a mark at real sizes and backgrounds, inspecting letterforms and spacing, checking alternate artwork, and testing the applications that matter to the brand. For surrounding interface content, consult the <a href="https://www.w3.org/WAI/standards-guidelines/wcag/" target="_blank" rel="noreferrer" className="font-semibold text-graphite-ink underline decoration-solar-amber decoration-2 underline-offset-4">W3C Web Content Accessibility Guidelines</a>; logos can require separate treatment, so validate the final use with the relevant requirements.</p></section>
    </div></div>
  </article></main><Footer /><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} /><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} /><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} /></div>;
}

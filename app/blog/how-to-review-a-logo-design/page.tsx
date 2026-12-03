import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';

const canonical = 'https://logoreview.org/blog/how-to-review-a-logo-design';
const title = 'How to Review a Logo Design: A Practical Checklist';
const description = 'Learn how to review a logo design with a clear process for clarity, distinctiveness, typography, scalability, contrast, and real-world brand use.';
const heroImage = '/images/blog/how-to-evaluate-a-logo-before-you-launch/logo-prelaunch-evaluation-board.png';

export const metadata: Metadata = {
  title: { absolute: `${title} | Logo Review` },
  description,
  keywords: ['how to review a logo design', 'logo review checklist', 'logo design feedback', 'logo evaluation', 'logo design critique'],
  alternates: { canonical },
  openGraph: { type: 'article', url: canonical, title, description, images: [{ url: heroImage, width: 1536, height: 1024, alt: 'Logo review board showing a logo tested across real-world applications' }] },
  twitter: { card: 'summary_large_image', title, description, images: [heroImage] },
};

const sections = [
  ['Start with the brief, not your personal taste', 'Before looking for flaws, write down the logo’s job. Who is the audience? What should the brand feel like? Where will the mark appear first: a website header, app icon, package, storefront, or social profile? A logo can be attractive and still be wrong for its audience or context. Use the brief as the filter for every later observation.'],
  ['1. Check the first read', 'Show the logo for a few seconds and ask what the viewer noticed first. Look for a clean silhouette, a readable wordmark, and a clear relationship between symbol and type. If every detail competes for attention, the logo may need stronger hierarchy. Replace “it feels off” with a visible observation such as “the symbol and wordmark have equal emphasis, so the eye has no clear starting point.”'],
  ['2. Test clarity and relevance', 'A logo does not need to illustrate the product literally, but it should support the brand’s intended character. Ask whether the mark fits the category without disappearing into it, whether the idea remains understandable without a long explanation, and whether it can still work if the business expands. Avoid rewarding an obvious symbol merely because its meaning is easy to describe.'],
  ['3. Compare it with real competitors', 'Place the logo beside five to ten direct or adjacent competitors at the same size. Hide the names and look at the row like a customer would. Which marks are easy to confuse? Which feature could customers remember? Distinctiveness is not the same as novelty: a restrained mark with one ownable proportion or letterform can outperform a strange but unreadable symbol.'],
  ['4. Inspect typography, spacing, and balance', 'For a wordmark or lockup, inspect letter spacing, weight, alignment, case, and the space between symbol and type. Look for accidental tangencies, uneven counters, awkward joins, and a symbol that overwhelms the name. Check the design at normal viewing distance as well as close up; mathematical alignment does not always create optical balance.'],
  ['5. Test size, contrast, and one-color use', 'Review the mark at 16px, 32px, 64px, and a larger display size. Test light and dark backgrounds, solid black, solid white, and a busy image if photography is part of the identity. Thin strokes, small counters, gradients, and fine details often disappear first. If the primary lockup fails at small sizes, define a compact or icon-only version instead of shrinking it indefinitely.'],
  ['6. Review the complete logo system', 'Check that the team has a vector master, practical exports, a full lockup, a compact lockup or symbol, one-color artwork, and clear-space guidance where the applications require them. These variants do not mean the primary logo failed; they let the identity work in different contexts. Compare proportions, line weights, spacing, and color behavior across every version.'],
  ['7. Put the logo into real applications', 'Review the mark in a website navigation bar, mobile or social avatar, document header, packaging or invoice, presentation, and physical sign if relevant. Screenshots of actual use are more useful than decorative mockups. Notice cropping, nearby content, contrast, clear space, and whether the logo still feels like the same identity.'],
  ['8. Turn observations into a decision', 'Sort findings into Keep, Refine, and Reconsider. Keep strengths that should survive refinement. Refine production or system issues such as spacing, contrast, exports, and small-size detail. Reconsider strategic issues such as competitor resemblance, audience mismatch, or a category signal the business has outgrown. Choose the smallest change that addresses the highest-impact problem, then retest the weakest application.'],
];

const faqs = [
  ['What should I check first when reviewing a logo?', 'Start with the logo’s job, audience, and smallest important use case. A clear brief prevents personal taste from becoming the only evaluation standard.'],
  ['Should a logo work in black and white?', 'Yes. A one-color test reveals weaknesses hidden by color separation and gives the brand a reliable option for documents, stamps, production, and constrained media.'],
  ['How many competitors should I compare?', 'Five to ten relevant competitors is a useful working range. Compare them at the same size and hide names when possible so you can judge recognition and confusion rather than reputation.'],
  ['Does every logo issue require a redesign?', 'No. Spacing, exports, contrast, and missing variants are often system or production fixes. A broader redesign is more appropriate when the mark consistently misfits the audience or resembles a competitor.'],
];

function InlineText({ text }: { text: string }) {
  return <>{text.split(/(\[[^\]]+\]\([^)]*\))/g).map((part, index) => {
    const match = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (!match) return part;
    return match[2].startsWith('http')
      ? <a key={index} href={match[2]} target="_blank" rel="noreferrer" className="font-medium text-solar-amber underline underline-offset-4">{match[1]}</a>
      : <Link key={index} href={match[2]} className="font-medium text-solar-amber underline underline-offset-4">{match[1]}</Link>;
  })}</>;
}

const articleSchema = { '@context': 'https://schema.org', '@type': 'Article', headline: title, description, image: [`https://logoreview.org${heroImage}`], datePublished: '2026-11-03', dateModified: '2026-11-03', author: { '@type': 'Organization', name: 'Logo Review', url: 'https://logoreview.org' }, publisher: { '@type': 'Organization', name: 'Logo Review', url: 'https://logoreview.org' }, mainEntityOfPage: { '@type': 'WebPage', '@id': canonical }, keywords: 'how to review a logo design, logo review checklist, logo design feedback' };
const breadcrumbSchema = { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: 'https://logoreview.org/' }, { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://logoreview.org/blog' }, { '@type': 'ListItem', position: 3, name: title, item: canonical }] };
const faqSchema = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqs.map(([question, answer]) => ({ '@type': 'Question', name: question, acceptedAnswer: { '@type': 'Answer', text: answer } })) };

export default function HowToReviewALogoDesignPage() {
  return <div className="flex min-h-screen flex-col bg-[#fbfaf8]"><Header /><main className="flex-1"><article className="mx-auto max-w-5xl px-5 pb-24 pt-8 sm:px-8 md:pt-14"><nav aria-label="Breadcrumb" className="mb-10 flex flex-wrap items-center gap-2 text-sm text-muted-foreground"><Link href="/" className="hover:text-graphite-ink">Home</Link><span aria-hidden="true">/</span><Link href="/blog" className="hover:text-graphite-ink">Blog</Link><span aria-hidden="true">/</span><span className="text-graphite-ink/70">Review a logo design</span></nav><header className="border-b border-graphite-ink/10 pb-12"><p className="mb-4 inline-flex rounded-full border border-solar-amber/30 bg-solar-amber/10 px-3 py-1 text-xs font-bold uppercase tracking-[0.18em] text-graphite-ink">Logo Review Guide</p><h1 className="max-w-4xl text-4xl font-bold leading-tight tracking-[-0.04em] text-graphite-ink sm:text-5xl lg:text-6xl">{title}</h1><p className="mt-6 max-w-3xl text-lg leading-8 text-slate-gray sm:text-xl">{description}</p><p className="mt-5 text-sm text-muted-foreground">A practical framework for designers, founders, and clients</p></header><figure className="my-10 overflow-hidden rounded-3xl border border-graphite-ink/10 bg-white shadow-[0_18px_45px_rgba(24,24,27,0.08)]"><Image src={heroImage} alt="Logo review board showing a logo tested across mobile, browser, packaging, and storefront applications" width={1536} height={1024} className="h-auto w-full" sizes="(max-width: 1024px) 100vw, 896px" priority /><figcaption className="px-5 py-4 text-sm text-muted-foreground sm:px-7">Review a logo in the contexts where customers will actually encounter it.</figcaption></figure><div className="blog-prose max-w-3xl">{sections.map(([heading, body]) => <section key={heading}><h2>{heading}</h2><p><InlineText text={body} /></p></section>)}<p>For a structured second opinion, use the <Link href="/tools/logo-analysis" className="font-medium text-solar-amber underline underline-offset-4">Logo Review Tool</Link> across clarity, contrast, color, scalability, typography, uniqueness, versatility, application, and commercial fit. Use the result as evidence to discuss—not as a replacement for context, judgment, or a designer’s craft.</p><section className="mt-16 border-t border-graphite-ink/10 pt-10"><h2>Logo review FAQ</h2><div className="space-y-4">{faqs.map(([question, answer]) => <details key={question} className="rounded-2xl border border-graphite-ink/10 bg-white p-5"><summary className="cursor-pointer font-semibold text-graphite-ink">{question}</summary><p className="mt-3 text-slate-gray">{answer}</p></details>)}</div></section></div></article></main><Footer /><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} /><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} /><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} /></div>;
}

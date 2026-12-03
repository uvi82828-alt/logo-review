import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';

const canonical = 'https://logoreview.org/blog/common-logo-design-mistakes';
const title = 'Common Logo Design Mistakes: A Practical Review Guide';
const description =
  'Learn how to spot common logo design mistakes in clarity, typography, spacing, scalability, distinctiveness, and real-world use—and choose the right fix.';
const heroImage = '/images/blog/bad-logo-review-studio-editorial.png';

export const metadata: Metadata = {
  title: { absolute: `${title} | Logo Review` },
  description,
  keywords: ['common logo design mistakes', 'logo design mistakes', 'bad logo design', 'logo critique', 'logo review'],
  alternates: { canonical },
  openGraph: {
    type: 'article',
    url: canonical,
    title,
    description,
    images: [{ url: heroImage, width: 1536, height: 1024, alt: 'Logo review workspace for diagnosing common design mistakes' }],
  },
  twitter: { card: 'summary_large_image', title, description, images: [heroImage] },
};

const sections = [
  ['1. Designing for personal taste instead of the brand job', 'A logo can be attractive and still be wrong for its audience, category, or first application. Start by writing down who needs to recognise it, what the brand should signal, and where the mark will appear most often. Use that brief to judge every later choice. For a broader process, see [how to review a logo design](/blog/how-to-review-a-logo-design).'],
  ['2. Trying to explain the business literally', 'A literal symbol can make a logo easy to describe but hard to own. Avoid adding more objects simply to tell the whole business story. Keep the strongest idea, then check whether the mark remains understandable without a paragraph of explanation. Relevance matters, but illustration is not the same as identity.'],
  ['3. Adding detail that disappears at small sizes', 'Fine lines, tiny text, narrow gaps, and intricate effects often collapse in a navigation bar, social avatar, favicon, or label. Test the logo at the smallest important size and decide whether it needs a simpler lockup or symbol. Do not solve every small-size problem by shrinking the primary logo further.'],
  ['4. Treating typography as an afterthought', 'A suitable typeface does not automatically create a strong wordmark. Inspect letter spacing, weight, cap height, alignment, counters, and the relationship between the symbol and name. Look for accidental tangencies and uneven optical balance. If the logo is difficult to read, compare the diagnosis with [why your logo is hard to read](/blog/why-your-logo-is-hard-to-read).'],
  ['5. Using effects to compensate for a weak idea', 'Gradients, outlines, shadows, bevels, and multiple colours can add surface interest while hiding a weak silhouette or unclear hierarchy. Test the mark in one colour first, then restore colour only when it supports recognition or the brand system. A logo should not depend on effects that disappear in practical production.'],
  ['6. Confusing category conventions with distinctiveness', 'A logo can look professional yet blend into a row of competitors. Compare it beside relevant brands at the same size, hide the names, and identify what a viewer could remember. Distinctiveness does not require being strange; one ownable proportion, letterform, or shape may be enough. See [why your logo looks generic](/blog/why-your-logo-looks-generic) for a focused diagnosis.'],
  ['7. Ignoring contrast and background behaviour', 'A logo that works on a white artboard may fail on a dark header, image, package, or sign. Check light and dark backgrounds, one-colour versions, and the real surfaces where customers will see it. Define a reliable alternate treatment instead of letting each application invent a new version.'],
  ['8. Delivering one file instead of a usable logo system', 'A final PNG is not a complete identity system. The team may need a vector master, practical exports, a full lockup, a compact or icon-only version, one-colour artwork, and usage guidance. Check that proportions, line weights, spacing, and colour behaviour remain consistent across variants.'],
  ['9. Reviewing mockups instead of real applications', 'A polished presentation can make almost any logo look finished. Review screenshots of the actual website header, app icon, document, packaging, profile image, or signage. Notice cropping, nearby content, contrast, clear space, and whether the mark still reads at normal viewing distance.'],
  ['10. Changing everything before finding the highest-impact issue', 'A long list of opinions is not a correction plan. Sort findings into Keep, Refine, and Reconsider. Refine production or system issues such as spacing, contrast, exports, and variants. Reconsider strategic issues such as audience mismatch or confusing similarity. Then make one focused change and retest the weakest application.'],
] as const;

const faqs = [
  { question: 'What is the most common logo design mistake?', answer: 'There is no single mistake for every brand, but unclear hierarchy and poor real-world testing are frequent causes of weak results. Judge the logo against its audience and smallest important application before changing decorative details.' },
  { question: 'Does a bad logo always need a redesign?', answer: 'No. Spacing, contrast, exports, missing variants, and small-size detail may be fixable without changing the core mark. Consider a broader redesign when the logo consistently misfits the audience, cannot be distinguished from competitors, or no longer represents the business.' },
  { question: 'How can I tell if my logo looks generic?', answer: 'Compare it beside relevant competitors at the same size and hide the names. Look for repeated symbols, type styles, proportions, and colour patterns, then identify one memorable feature that could become more ownable without adding unnecessary decoration.' },
  { question: 'Should every logo work in black and white?', answer: 'A one-colour test is a useful quality check because it reveals whether recognition depends on colour separation or effects. It also creates a dependable option for documents, stamps, production constraints, and limited applications.' },
];

function InlineText({ text }: { text: string }) {
  return (
    <>
      {text.split(/(\[[^\]]+\]\([^)]*\))/g).map((part, index) => {
        const match = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
        if (!match) return part;
        return (
          <Link key={index} href={match[2]} className="font-medium text-solar-amber underline underline-offset-4">
            {match[1]}
          </Link>
        );
      })}
    </>
  );
}

const articleSchema = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: title,
  description,
  image: [`https://logoreview.org${heroImage}`],
  datePublished: '2026-11-03',
  dateModified: '2026-11-03',
  author: { '@type': 'Organization', name: 'Logo Review', url: 'https://logoreview.org' },
  publisher: { '@type': 'Organization', name: 'Logo Review', url: 'https://logoreview.org' },
  articleSection: 'Blog',
  mainEntityOfPage: { '@type': 'WebPage', '@id': canonical },
  keywords: 'common logo design mistakes, logo design mistakes, bad logo design, logo critique',
};

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://logoreview.org/' },
    { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://logoreview.org/blog' },
    { '@type': 'ListItem', position: 3, name: title, item: canonical },
  ],
};

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: { '@type': 'Answer', text: faq.answer },
  })),
};

export default function CommonLogoDesignMistakesPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <Header />
      <main className="flex-1">
        <article className="mx-auto max-w-4xl px-5 pb-20 pt-10 md:px-8 md:pt-16">
          <nav aria-label="Breadcrumb" className="mb-10 text-sm text-muted-foreground">
            <Link href="/" className="hover:text-graphite-ink">Home</Link><span className="mx-2">/</span>
            <Link href="/blog" className="hover:text-graphite-ink">Blog</Link><span className="mx-2">/</span>
            <span>Common logo design mistakes</span>
          </nav>
          <header className="mb-12 border-b border-border pb-10">
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.18em] text-solar-amber">Logo Review Guide</p>
            <h1 className="max-w-3xl text-4xl font-bold leading-tight tracking-tight text-graphite-ink md:text-6xl">{title}</h1>
            <p className="mt-6 max-w-2xl text-xl leading-relaxed text-muted-foreground">{description}</p>
            <p className="mt-5 text-sm text-muted-foreground">A practical diagnosis guide for founders, marketers, designers, and brand teams</p>
          </header>
          <figure className="my-12 overflow-hidden rounded-2xl border border-border bg-whisper-gray shadow-sm">
            <Image src={heroImage} alt="Logo review workspace showing common design mistakes across typography, spacing, scale, and applications" width={1536} height={1024} className="h-auto w-full" sizes="(max-width: 896px) 100vw, 896px" priority />
            <figcaption className="px-5 py-3 text-sm text-muted-foreground">Find the highest-impact problem before changing the artwork.</figcaption>
          </figure>
          <div className="blog-prose">
            {sections.map(([heading, body]) => <section key={heading}><h2>{heading}</h2><p><InlineText text={body} /></p></section>)}
            <section>
              <h2>A practical order for fixing logo mistakes</h2>
              <ol>
                <li>Define the audience, logo job, priority applications, and smallest important use.</li>
                <li>Test typography, spacing, scale, contrast, and one-colour use in real contexts.</li>
                <li>Separate production, system, visual, and strategic findings.</li>
                <li>Choose the smallest change that addresses the highest-impact problem, then retest.</li>
              </ol>
            </section>
            <section>
              <h2>Frequently asked questions</h2>
              {faqs.map((faq) => <div key={faq.question}><h3>{faq.question}</h3><p>{faq.answer}</p></div>)}
            </section>
          </div>
          <section className="mt-16 rounded-2xl bg-graphite-ink px-6 py-10 text-white md:px-10">
            <h2 className="text-2xl font-bold md:text-3xl">Ready to review your own logo?</h2>
            <p className="mt-3 max-w-2xl text-slate-200">Use a structured first pass to identify the issue worth fixing before you invest in a full redesign.</p>
            <Link href="/tools/logo-analysis" className="mt-6 inline-flex rounded-full bg-solar-amber px-5 py-3 font-semibold text-graphite-ink transition hover:bg-amber-300">Try the Logo Review Tool</Link>
          </section>
        </article>
      </main>
      <Footer />
    </div>
  );
}

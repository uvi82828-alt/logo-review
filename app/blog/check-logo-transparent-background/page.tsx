import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';

const canonical = 'https://logoreview.org/blog/check-logo-transparent-background';
const title = 'How to Check If a Logo Has a Transparent Background';
const description = 'Learn how to verify logo transparency in PNG, SVG, and other exports before handing files to a client, uploading them, or placing them on a new background.';
const heroImage = '/images/blog/check-logo-transparent-background/logo-transparency-surfaces.png';
const secondaryImage = '/images/blog/check-logo-transparent-background/logo-transparency-editorial.png';

export const metadata: Metadata = {
  title: { absolute: `${title} | Logo Review` },
  description,
  keywords: ['check logo transparent background', 'logo transparency', 'transparent PNG logo', 'SVG transparency'],
  alternates: { canonical },
  openGraph: { type: 'article', url: canonical, title, description, images: [{ url: heroImage, width: 1536, height: 1024, alt: 'A logo export checked across light, dark, and colourful backgrounds' }] },
  twitter: { card: 'summary_large_image', title, description, images: [heroImage] },
};

const faqs = [
  { question: 'How can I tell if a PNG logo is really transparent?', answer: 'Open the PNG in a transparency-aware editor, place it over both a light and dark solid background, and inspect the edges and internal gaps. A filename or white thumbnail is not enough.' },
  { question: 'Does an SVG logo automatically have a transparent background?', answer: 'Not always. SVG supports transparent areas, but the file may contain a full-canvas rectangle, embedded image, or other background object. Test it over a coloured page background.' },
  { question: 'Why does my transparent logo look white in a file preview?', answer: 'Many previews display transparent pixels as white or use a checkerboard that is only part of the viewer interface. Download and test the original file over contrasting backgrounds.' },
  { question: 'Can a JPG logo have a transparent background?', answer: 'No. JPG does not support alpha transparency. Use PNG or SVG when the surface behind the logo must remain visible.' },
  { question: 'Should I deliver both transparent and background-specific logo files?', answer: 'Usually, yes, when those files serve different real uses. Keep a tested transparent PNG or SVG as the flexible asset, then provide approved light, dark, or flattened variants.' },
];

const articleSchema = { '@context': 'https://schema.org', '@type': 'Article', headline: title, description, image: [`https://logoreview.org${heroImage}`, `https://logoreview.org${secondaryImage}`], datePublished: '2026-11-13', dateModified: '2026-11-13', author: { '@type': 'Organization', name: 'Logo Review', url: 'https://logoreview.org' }, publisher: { '@type': 'Organization', name: 'Logo Review', url: 'https://logoreview.org' }, articleSection: 'Blog', mainEntityOfPage: { '@type': 'WebPage', '@id': canonical }, keywords: 'check logo transparent background, logo transparency, transparent PNG logo, SVG transparency' };
const breadcrumbSchema = { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: 'https://logoreview.org/' }, { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://logoreview.org/blog' }, { '@type': 'ListItem', position: 3, name: title, item: canonical }] };
const faqSchema = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqs.map(({ question, answer }) => ({ '@type': 'Question', name: question, acceptedAnswer: { '@type': 'Answer', text: answer } })) };

function Section({ title: heading, children }: { title: string; children: React.ReactNode }) {
  return <section><h2>{heading}</h2>{children}</section>;
}

export default function CheckLogoTransparentBackgroundPage() {
  return <div className="flex min-h-screen flex-col bg-white">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
    <Header /><main className="flex-1"><article className="mx-auto max-w-4xl px-5 pb-20 pt-10 md:px-8 md:pt-16">
      <nav aria-label="Breadcrumb" className="mb-10 text-sm text-muted-foreground"><Link href="/" className="hover:text-graphite-ink">Home</Link><span className="mx-2">/</span><Link href="/blog" className="hover:text-graphite-ink">Blog</Link><span className="mx-2">/</span><span>Transparent logo backgrounds</span></nav>
      <header className="mb-12 border-b border-border pb-10"><p className="mb-4 text-sm font-semibold uppercase tracking-[0.18em] text-solar-amber">Logo Review Guide</p><h1 className="max-w-3xl text-4xl font-bold leading-tight tracking-tight text-graphite-ink md:text-6xl">{title}</h1><p className="mt-6 max-w-2xl text-xl leading-relaxed text-muted-foreground">{description}</p><p className="mt-5 text-sm text-muted-foreground">A practical export check for founders, marketers, designers, and production partners</p></header>
      <figure className="mb-12 overflow-hidden rounded-2xl border border-border bg-whisper-gray shadow-sm"><Image src={heroImage} alt="A logo export checked across light, dark, and colourful backgrounds" width={1536} height={1024} priority className="h-auto w-full" sizes="(max-width: 896px) 100vw, 896px" /><figcaption className="px-5 py-3 text-sm text-muted-foreground">Test the actual logo file on more than one background.</figcaption></figure>
      <div className="blog-prose">
        <p>A logo can look like it has no background in one app and still contain a solid white rectangle. Before you hand off a logo, upload it to a website, or place it on packaging, verify the file itself rather than trusting a thumbnail or filename.</p>
        <p>This guide explains how to check transparency in PNG and SVG files, why viewer previews can be misleading, and what to test before calling an export ready.</p>
        <Section title="Start with the file format"><p>Transparency is a property of the file, not a promise in its name. A file called <code>logo-transparent.png</code> can still have a white background if it was exported incorrectly.</p><h3>PNG: inspect the alpha channel</h3><p>PNG supports an alpha channel, which stores how opaque each pixel is. Open the asset in a transparency-aware viewer, place it over a light and dark colour, and inspect the outside edge and the gaps inside letters or symbols.</p><ul><li>Look for a white rectangle, pale halo, or leftover background colour.</li><li>Confirm the dimensions and crop include the complete logo.</li><li>Inspect both 100% size and the smallest important placement.</li></ul><h3>SVG: inspect the artwork, not the artboard</h3><p>An SVG is normally transparent unless it includes a background rectangle or another full-canvas shape. Open it in a browser and vector editor, inspect its object list, and place it over a coloured page background. The white artboard in an editor may be interface chrome rather than part of the file.</p></Section>
        <Section title="Use more than one background"><p>A white background can hide a white box. Test at least a light surface, a near-black surface, and a saturated brand-colour or real image background. Do not add a shadow or container merely to disguise a failed export; deliver an approved reversed treatment when the placement needs one.</p></Section>
        <Section title="Do not rely on every preview"><p>File browsers, email attachments, cloud drives, and social platforms may flatten, fill, or simplify a preview. A checkerboard can be a viewer convention—or it can be pixels inside the image. Download the original file and test it in the destination workflow whenever possible.</p></Section>
        <Section title="Understand the limits of JPG"><p>JPG does not support an alpha channel. A JPG logo always has a background, even when that background is white. Use transparent PNG or SVG when the surface behind the mark must remain visible, and label a flattened JPG by its intended background.</p></Section>
        <Section title="Look for edge problems, not just the box"><p>A file can have transparent corners and still fail a handoff check. Zoom in around curves, small type, and diagonals. Watch for a pale fringe, cropped strokes, a hidden full-canvas rectangle, or details that disappear against the intended background. Some antialiasing is normal; an unintended halo is not.</p></Section>
        <Section title="A practical transparency handoff check"><ol><li><strong>Open the source export.</strong> Confirm filename, format, dimensions, and intended variant.</li><li><strong>Test light and dark backgrounds.</strong> Use real layout colours where possible.</li><li><strong>Inspect at 100% and smallest important size.</strong> Look for halos and disappearing details.</li><li><strong>Open it in the destination workflow.</strong> Test the CMS, website, design tool, or vendor portal.</li><li><strong>Compare against approved artwork.</strong> Check crop, colour, scale, and treatment.</li><li><strong>Label limitations.</strong> Name the background when a platform requires a flattened image.</li></ol><p>Keep the transparent master separate from platform-specific exports. A clear folder might include <code>logo-primary.svg</code>, <code>logo-primary-transparent.png</code>, and a clearly labelled <code>logo-primary-on-white.jpg</code>.</p><p>For a broader file-delivery review, read the <Link href="/blog/logo-file-formats-delivery-guide">logo file formats guide</Link>, use the <Link href="/blog/logo-design-checklist">logo design checklist</Link>, or see the <Link href="/evaluation-criteria">logo evaluation criteria</Link>. You can also try the <Link href="/tools/logo-analysis">Logo Review Tool</Link> and browse <Link href="/examples">logo review examples</Link>.</p></Section>
      </div>
      <figure className="my-12 overflow-hidden rounded-2xl border border-border bg-whisper-gray shadow-sm"><Image src={secondaryImage} alt="A designer comparing a transparent logo asset across light, dark, and colourful applications" width={1536} height={1024} className="h-auto w-full" sizes="(max-width: 896px) 100vw, 896px" /><figcaption className="px-5 py-3 text-sm text-muted-foreground">A final handoff check should reflect the places where the asset will be used.</figcaption></figure>
      <section id="faq" className="mt-14 rounded-2xl border border-border bg-whisper-gray px-7 py-9 md:px-10"><h2 className="mt-0 text-graphite-ink">Transparent logo background FAQ</h2>{faqs.map(({ question, answer }) => <details key={question} className="border-b border-border py-5 last:border-0"><summary className="cursor-pointer font-semibold text-graphite-ink">{question}</summary><p className="mb-0 mt-3 text-muted-foreground">{answer}</p></details>)}</section>
      <div className="blog-prose"><h2>Final check before upload</h2><p>Transparency is not confirmed until the logo behaves correctly outside the application where it was exported. Test the actual file on light and dark backgrounds, inspect its edges, verify the destination workflow, and keep the approved master separate from flattened variants.</p></div>
    </article></main><Footer /></div>;
}

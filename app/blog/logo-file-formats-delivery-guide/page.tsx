import type { Metadata } from 'next';
import { articleMarkdown } from './article-content';
import Image from 'next/image';
import Link from 'next/link';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';

const canonical = 'https://logoreview.org/blog/logo-file-formats-delivery-guide';
const title = 'Logo File Formats Explained: What to Deliver for Web, Print, and Editing';
const description = 'Learn which logo file formats to deliver for web, print, editing, and everyday brand use, including SVG, PNG, PDF, EPS, and source files.';
const heroImage = '/images/blog/logo-file-formats-delivery-guide/logo-file-formats-handoff.png';
const secondaryImage = '/images/blog/logo-file-formats-delivery-guide/logo-file-formats-checklist.png';

export const metadata: Metadata = {
  title: { absolute: `${title} | Logo Review` },
  description,
  keywords: ['logo file formats', 'logo delivery files', 'SVG logo', 'PNG logo', 'EPS logo', 'logo files for print'],
  alternates: { canonical },
  openGraph: { type: 'article', url: canonical, title, description, images: [{ url: heroImage, width: 1672, height: 941, alt: 'Editorial image for a guide to logo file delivery' }] },
  twitter: { card: 'summary_large_image', title, description, images: [heroImage] },
};

const faqs = [
  ['What is the best file format for a logo?', 'There is no single best format for every job. SVG is often a strong starting point for web use, PNG is convenient for transparent digital placement, and a vector AI, EPS, or PDF may be requested for editing or production. Keep the editable source and provide exports that match the actual applications.'],
  ['Should I deliver a PNG or SVG logo for a website?', 'Provide SVG when the site and workflow support it, and include a tested PNG fallback when they do not. Check how the SVG renders, whether the platform accepts it, and whether the logo needs separate light and dark treatments.'],
  ['Is EPS better than PDF for printing a logo?', 'Neither extension is automatically better. Printers and production vendors may prefer EPS, vector PDF, AI, or another format depending on their workflow. Ask the vendor what they require, then confirm the delivered file contains suitable vector artwork, colours, fonts, and transparency behaviour.'],
  ['Do I need to include the original logo source file?', 'Include the editable source when the recipient needs to maintain or adapt the identity, and document the application, fonts, linked assets, and approved layers. Keep it separate from everyday exports so people do not accidentally upload an unfinished working file.'],
  ['How many logo versions should a brand have?', 'Create the smallest approved set that covers the brand’s real applications: usually a primary lockup, a compact or icon version when needed, light and dark treatments, and one-colour artwork. More versions are not automatically better.'],
] as const;

const articleSchema = { '@context': 'https://schema.org', '@type': 'Article', headline: title, description, image: [`https://logoreview.org${heroImage}`, `https://logoreview.org${secondaryImage}`], datePublished: '2026-11-11', dateModified: '2026-11-11', author: { '@type': 'Organization', name: 'Logo Review', url: 'https://logoreview.org' }, publisher: { '@type': 'Organization', name: 'Logo Review', url: 'https://logoreview.org' }, mainEntityOfPage: { '@type': 'WebPage', '@id': canonical }, articleSection: 'Blog', keywords: 'logo file formats, logo delivery files, SVG logo, PNG logo, EPS logo, logo files for print' };
const breadcrumbSchema = { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: 'https://logoreview.org/' }, { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://logoreview.org/blog' }, { '@type': 'ListItem', position: 3, name: title, item: canonical }] };
const faqSchema = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqs.map(([question, answer]) => ({ '@type': 'Question', name: question, acceptedAnswer: { '@type': 'Answer', text: answer } })) };

function renderInline(text: string) {
  return text.split(/(\[[^\]]+\]\([^)]*\)|\*\*[^*]+\*\*|`[^`]+`)/g).map((part, index) => {
    const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (link) return <Link key={index} href={link[2]} className="font-semibold text-graphite-ink underline decoration-solar-amber decoration-2 underline-offset-4">{link[1]}</Link>;
    const bold = part.match(/^\*\*([^*]+)\*\*$/);
    if (bold) return <strong key={index}>{bold[1]}</strong>;
    const code = part.match(/^`([^`]+)`$/);
    if (code) return <code key={index} className="rounded bg-whisper-gray px-1.5 py-0.5 text-[.9em]">{code[1]}</code>;
    return part;
  });
}

function ArticleBody() {
  // Keep the source article as the single content source; this page only adds presentation.
  const markdown = `Logo handoff is more than one image in a download folder. The right logo file depends on what someone needs to do next: place the mark on a website, print it on packaging, edit the artwork, send it to a sign vendor, or use it on a dark background.

This guide explains the most common logo file formats and the job each one is suited to. It also gives you a practical delivery checklist so a founder, marketer, designer, or production partner can find the correct file without opening every export by trial and error.

## Start with the editable master

Keep the editable master separate from everyday exports. This is the file a designer uses to adjust artwork, create a new approved variant, or prepare a production-specific version.

Common editable formats include:

- **AI:** Adobe Illustrator’s native format.
- **PSD:** Adobe Photoshop’s native format, appropriate for layered raster artwork or mockup work.
- **Figma file:** Useful when the identity was created and maintained in Figma.
- **Affinity or other native source files:** Keep the native file when it is the actual working source.

An editable source file is not the same as a ready-to-use logo. Label the approved artwork clearly and include any font licensing or substitution notes that the next designer needs.

## Vector formats: the foundation for flexible output

Vector artwork is built from paths and shapes rather than a fixed grid of pixels. It can usually be scaled up or down without the soft edges associated with enlarging a small raster image.

### SVG for websites and digital interfaces

**SVG** is often the most practical vector format for websites, apps, and interface work. It can remain sharp at different display sizes and can support transparent backgrounds. Clean and test it before delivery, and provide a tested PNG fallback when a platform expects a raster image.

### EPS for print and production partners

**EPS** is a long-established vector format still requested by many printers, sign companies, embroidery vendors, and production teams. Confirm colour mode, fonts, placed images, strokes, and transparency behaviour before labelling it print-ready.

### PDF for review, sharing, and some print workflows

A **PDF** can preserve vector artwork, layout, and supporting notes in a format that is easy to preview and share. A PDF can also contain only a raster image or include an unsuitable colour profile, so confirm the vendor’s requirements.

## Raster formats: convenient pixels for specific uses

Raster files are made from pixels. They are convenient for platforms and documents that expect an image, but each export has a fixed pixel dimension.

### PNG for transparent digital placement

**PNG** is a dependable choice for website uploads, presentations, documents, and other digital placements that need a transparent background. Include separate light-background and dark-background versions when the artwork changes for contrast or visibility.

### JPG for photographs and simple backgrounds

**JPG** can be useful when a platform requires it or when a logo is being placed into a photographic composition. It does not support transparent backgrounds and uses lossy compression, so it is usually a poor choice for a standalone logo with fine edges.

### WebP and other platform-specific exports

Some web workflows use **WebP** or another modern image format to reduce file size. These should supplement—not replace—the approved vector and transparent PNG assets.

## Match the format to the job

| Need | Recommended starting point | What to confirm |
| --- | --- | --- |
| Website or app interface | SVG, with PNG fallback | Rendering, colour, and platform support |
| Transparent digital placement | PNG or SVG | Pixel dimensions and transparent edges |
| Large print or signage | Vector AI, EPS, or vector PDF | Vendor requirements, colour mode, and production method |
| Future editing | Native source file plus dependencies | Fonts, linked images, layers, and approved artwork |

This table is a starting point, not a production specification. Ask the vendor for requirements before exporting the final file.

## Include the variants people actually need

File format alone does not solve every placement problem. Identify approved variants such as a full lockup, symbol or icon-only mark, horizontal or stacked arrangements, full-colour, one-colour black, reversed white, transparent-background exports, and a minimum-size version when needed.

Do not invent variants during handoff. If a treatment has not been approved, label it as proposed or missing rather than presenting it as final artwork.

## Build a folder that answers practical questions

A clear folder structure is often more valuable than a large number of exports. Use filenames that describe the artwork, colour treatment, orientation, and intended use. Add a short read-me with approved files, source application, font or licensing notes, colour references, and a contact for questions.

## Run a handoff quality check

Before sending the files, open the exports in the applications your team or vendor will use. Check that the correct artwork is present, vector files remain scalable, transparent files have no accidental fringe, variants have enough contrast, the logo is not cropped or stretched, colours match the stated use, fonts and linked assets are packaged, and filenames make the intended use obvious.

For a broader review, use the [logo design checklist](/blog/logo-design-checklist) or [logo testing guide](/blog/how-to-test-a-logo-before-launch). You can also use the [Logo Review Tool](/tools/logo-analysis) as a structured discussion aid.

## Final handoff principle

A good logo delivery answers three questions quickly: which file should I use, where can I use it, and what must I avoid changing? Deliver the editable master, tested vector and raster exports, approved variants, and concise usage notes. Then review the files in the contexts that matter.`;
  const source = (articleMarkdown || markdown).replace(/^---[\s\S]*?---\s*/, '').replace(/^# Logo File Formats Explained: What to Deliver for Web, Print, and Editing\s*/, '');
  const lines = source.split('\n');
  const blocks: React.ReactNode[] = [];
  let i = 0;
  while (i < lines.length) {
    const line = lines[i].trim();
    if (!line) { i++; continue; }
    if (line.startsWith('## ')) { blocks.push(<h2 key={i}>{line.slice(3)}</h2>); i++; continue; }
    if (line.startsWith('### ')) { blocks.push(<h3 key={i}>{line.slice(4)}</h3>); i++; continue; }
    if (line.startsWith('| ')) { const rows: string[][] = []; while (i < lines.length && lines[i].trim().startsWith('|')) { const row = lines[i].trim().slice(1, -1).split('|').map((cell) => cell.trim()); if (!row.every((cell) => /^-+$/.test(cell))) rows.push(row); i++; } blocks.push(<div key={i} className="my-6 overflow-x-auto"><table><thead><tr>{rows[0]?.map((cell) => <th key={cell}>{cell}</th>)}</tr></thead><tbody>{rows.slice(1).map((row, r) => <tr key={r}>{row.map((cell, c) => <td key={c}>{renderInline(cell)}</td>)}</tr>)}</tbody></table></div>); continue; }
    if (line.startsWith('- ')) { const items: string[] = []; while (i < lines.length && lines[i].trim().startsWith('- ')) { items.push(lines[i].trim().slice(2)); i++; } blocks.push(<ul key={i}>{items.map((item) => <li key={item}>{renderInline(item)}</li>)}</ul>); continue; }
    const paragraph = [line]; i++; while (i < lines.length && lines[i].trim() && !lines[i].trim().startsWith('# ') && !lines[i].trim().startsWith('| ') && !lines[i].trim().startsWith('- ')) { paragraph.push(lines[i].trim()); i++; } blocks.push(<p key={i}>{renderInline(paragraph.join(' '))}</p>);
  }
  return <div className="blog-prose">{blocks}</div>;
}

export default function LogoFileFormatsDeliveryGuidePage() {
  return <div className="flex min-h-screen flex-col bg-[#fbfaf8]"><Header /><main className="flex-1"><article className="mx-auto max-w-5xl px-5 pb-24 pt-8 sm:px-8 md:pt-14"><nav aria-label="Breadcrumb" className="mb-10 flex flex-wrap items-center gap-2 text-sm text-muted-foreground"><Link href="/">Home</Link><span aria-hidden="true">/</span><Link href="/blog">Blog</Link><span aria-hidden="true">/</span><span>Logo file formats</span></nav><header className="mb-12 border-b border-border pb-10"><p className="mb-4 text-sm font-semibold uppercase tracking-[0.18em] text-solar-amber">Logo Review Guide</p><h1 className="max-w-4xl text-4xl font-bold leading-tight tracking-tight text-graphite-ink md:text-6xl">{title}</h1><p className="mt-6 max-w-3xl text-xl leading-relaxed text-muted-foreground">{description}</p><p className="mt-5 text-sm text-muted-foreground">A practical handoff guide for founders, brand leads, marketers, designers, and production partners</p></header><figure className="mb-12 overflow-hidden rounded-2xl border border-border bg-whisper-gray shadow-sm"><Image src={heroImage} alt="Editorial image for a logo file format handoff guide" width={1672} height={941} priority className="h-auto w-full" /><figcaption className="px-5 py-3 text-sm text-muted-foreground">A practical guide to preparing logo files for delivery.</figcaption></figure><ArticleBody /><figure className="my-12 overflow-hidden rounded-2xl border border-border bg-whisper-gray shadow-sm"><Image src={secondaryImage} alt="Editorial image for a logo delivery checklist" width={1536} height={1024} className="h-auto w-full" /><figcaption className="px-5 py-3 text-sm text-muted-foreground">Check each format in the setting where it will be used.</figcaption></figure><section id="faq" className="mt-14 rounded-2xl border border-border bg-whisper-gray px-7 py-9 md:px-10"><h2 className="mt-0 text-graphite-ink">Logo file formats FAQ</h2>{faqs.map(([question, answer]) => <details key={question} className="border-b border-border py-4 last:border-b-0"><summary className="cursor-pointer font-semibold text-graphite-ink">{question}</summary><p className="mb-0 mt-3 text-muted-foreground">{answer}</p></details>)}</section><section className="mt-10 rounded-2xl bg-graphite-ink px-7 py-9 text-white md:px-10"><p className="text-sm font-semibold uppercase tracking-[0.18em] text-solar-amber">Next step</p><h2 className="mt-2 text-2xl font-bold">Review the logo assets before they reach production.</h2><p className="mt-3 max-w-2xl text-white/75">Use the Logo Review Tool to organise a structured first pass, then apply your own brand, vendor, and production requirements.</p><Link href="/tools/logo-analysis" className="mt-6 inline-flex rounded-full bg-solar-amber px-5 py-3 font-semibold text-graphite-ink">Try the Logo Review Tool</Link></section></article></main><Footer /><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} /><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} /><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} /></div>;
}

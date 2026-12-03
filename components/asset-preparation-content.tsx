'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Check, ChevronDown, CircleCheck, FileImage, Layers3, ShieldCheck, Sparkles, Upload } from 'lucide-react';
import { useState } from 'react';

type ExampleKey = 'white' | 'colored' | 'manual';
type PreviewSurface = 'checker' | 'ink' | 'paper';

const examples: Array<{ key: ExampleKey; label: string; description: string }> = [
  { key: 'white', label: 'White Background', description: 'Remove a plain white background while keeping the logo mark intact.' },
  { key: 'colored', label: 'Colored Background', description: 'Prepare a cleaner testing copy from a logo placed on a solid color.' },
  { key: 'manual', label: 'Manual Refinement', description: 'Automatic when possible. Manual when needed.' },
];

function LogoMark({ variant, after = false, surface = 'checker' }: { variant: ExampleKey; after?: boolean; surface?: PreviewSurface }) {
  const source = after ? '/images/tools/asset-preparation/alpira-logo-transparent.png' : '/images/tools/asset-preparation/alpira-logo-original.jpg';
  const background = after
    ? surface === 'ink'
      ? 'bg-[#182B45]'
      : surface === 'paper'
        ? 'bg-[#F2E9D8]'
        : 'bg-[linear-gradient(45deg,#f0f0ed_25%,transparent_25%),linear-gradient(-45deg,#f0f0ed_25%,transparent_25%),linear-gradient(45deg,transparent_75%,#f0f0ed_75%),linear-gradient(-45deg,transparent_75%,#f0f0ed_75%)] bg-[length:28px_28px] bg-[position:0_0,0_14px,14px_-14px,-14px_0]'
    : variant === 'white'
      ? 'bg-white'
      : 'bg-[#B7D3CC]';

  return (
    <div className={`relative flex min-h-40 w-full items-center justify-center overflow-hidden ${background}`}>
      <Image
        src={source}
        alt={after ? 'Alpira logo on a transparent background' : 'Alpira logo on its original background'}
        width={1254}
        height={1254}
        unoptimized
        className={`h-40 w-40 object-contain sm:h-48 sm:w-48 ${!after && variant !== 'white' ? 'mix-blend-multiply' : ''}`}
      />
    </div>
  );
}

function ManualRefinementPanel() {
  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-3">
        <figure className="overflow-hidden border border-[#E9E2D5] bg-white">
          <figcaption className="border-b border-[#E9E2D5] px-4 py-3"><p className="text-xs font-semibold text-graphite-ink">01 · Original</p><p className="mt-1 text-[10px] uppercase tracking-[0.14em] text-muted-foreground">Source file</p></figcaption>
          <LogoMark variant="white" />
        </figure>
        <figure className="overflow-hidden border border-[#E9E2D5] bg-white">
          <figcaption className="border-b border-[#E9E2D5] px-4 py-3"><p className="text-xs font-semibold text-graphite-ink">02 · Auto Prepared</p><p className="mt-1 text-[10px] uppercase tracking-[0.14em] text-[#A66720]">Example issue</p></figcaption>
          <div className="relative">
            <LogoMark variant="white" after />
            <div className="pointer-events-none absolute right-[18%] top-[24%] h-7 w-10 rotate-12 rounded-full border border-[#A66720]/70 bg-[#F2E9D8]/80" aria-label="Illustration of remaining background residue" />
            <span className="absolute bottom-3 left-3 bg-white/90 px-2 py-1 text-[10px] font-semibold text-[#8A571E]">Background residue</span>
          </div>
        </figure>
        <figure className="overflow-hidden border border-[#E9E2D5] bg-white">
          <figcaption className="border-b border-[#E9E2D5] px-4 py-3"><p className="text-xs font-semibold text-graphite-ink">03 · Manually Refined</p><p className="mt-1 text-[10px] uppercase tracking-[0.14em] text-[#39724B]">Ready to export</p></figcaption>
          <div className="relative">
            <LogoMark variant="white" after surface="ink" />
            <div className="absolute bottom-3 left-3 flex gap-1.5 rounded-md border border-white/20 bg-[#182B45]/95 p-1.5 text-[10px] font-semibold text-white shadow-lg"><span className="rounded bg-solar-amber px-2 py-1 text-graphite-ink">Restore</span><span className="rounded bg-white/10 px-2 py-1">Remove</span></div>
            <div className="pointer-events-none absolute right-[28%] top-[34%] h-10 w-10 rounded-full border-2 border-solar-amber shadow-[0_0_0_5px_rgba(244,183,64,.18)]" aria-label="Illustration of an active refinement brush" />
          </div>
        </figure>
      </div>
      <div className="grid gap-4 border-y border-[#E9E2D5] py-5 md:grid-cols-2">
        <div><h3 className="text-sm font-semibold text-graphite-ink">Automatic preparation handles most simple logo backgrounds.</h3><p className="mt-2 text-sm leading-6 text-muted-foreground">When the result needs adjustment, use Restore and Remove tools to refine the prepared copy yourself.</p></div>
        <div className="grid gap-3 sm:grid-cols-2"><div><p className="text-sm font-semibold text-graphite-ink">Restore</p><p className="mt-1 text-sm leading-6 text-muted-foreground">Bring back logo details that were removed by mistake.</p></div><div><p className="text-sm font-semibold text-graphite-ink">Remove</p><p className="mt-1 text-sm leading-6 text-muted-foreground">Clean up remaining background areas manually.</p></div></div>
      </div>
    </div>
  );
}

function ExamplePanel({ example }: { example: ExampleKey }) {
  if (example === 'manual') return <ManualRefinementPanel />;
  const current = examples.find((item) => item.key === example) ?? examples[0];

  return (
    <div className="grid gap-5 md:grid-cols-2 md:gap-6">
      <figure className="overflow-hidden border border-[#E9E2D5] bg-white">
        <figcaption className="flex items-center justify-between border-b border-[#E9E2D5] px-4 py-3 text-xs font-semibold text-graphite-ink"><span>Before</span><span className="text-[10px] uppercase tracking-[0.14em] text-muted-foreground">Original preview</span></figcaption>
        <LogoMark variant={example} />
      </figure>
      <figure className="overflow-hidden border border-[#E9E2D5] bg-white">
        <figcaption className="flex items-center justify-between border-b border-[#E9E2D5] px-4 py-3 text-xs font-semibold text-graphite-ink"><span>After</span><span className="inline-flex items-center gap-1 text-[10px] uppercase tracking-[0.14em] text-[#39724B]"><Check className="h-3.5 w-3.5" aria-hidden="true" /> Edit-ready copy</span></figcaption>
        <LogoMark variant={example} after />
      </figure>
      <p className="text-sm leading-6 text-muted-foreground md:col-span-2">{current.description} The prepared copy can be reviewed before you export or continue editing it.</p>
    </div>
  );
}

const reasons = [
  { icon: Layers3, title: 'Flexible Backgrounds', text: 'Use your logo on different surfaces without an unwanted background box.' },
  { icon: CircleCheck, title: 'Automatic + Manual Control', text: 'Start with automatic preparation, then use Restore and Remove tools when your logo needs extra refinement.' },
  { icon: ShieldCheck, title: 'Preserve Your Original', text: 'Your original file stays unchanged while a separate prepared version is created.' },
];

const steps = [
  { number: '01', icon: Upload, title: 'Upload Your Logo', text: 'Upload your PNG, JPG, or SVG logo.' },
  { number: '02', icon: FileImage, title: 'Review the Prepared Asset', text: 'Compare your original logo with the prepared version.' },
  { number: '03', icon: Sparkles, title: 'Export Your Logo', text: 'Choose the version you want and export it for further use.' },
];

const readiness = [
  { title: 'Transparent Background', text: 'A transparent background lets your logo work across different surfaces without a visible background box.' },
  { title: 'Clean Edges', text: 'Clean edges help prevent unwanted halos and rough outlines on contrasting backgrounds.' },
  { title: 'Correct File Format', text: 'PNG supports transparency, while SVG is ideal for scalable vector artwork. JPG does not support transparency.' },
  { title: 'Appropriate Resolution', text: 'Your logo needs enough resolution and detail for its intended use.' },
];

const faqs = [
  { question: 'How do I make my logo background transparent?', answer: 'Upload a PNG, JPG, or SVG file. The tool prepares a separate transparent testing copy when it can confidently identify a removable plain background. You can review the result before exporting it.' },
  { question: 'Will my original logo be modified?', answer: 'No. Your original file remains unchanged. The tool creates a separate prepared version for review and export.' },
  { question: 'Can I remove the white background from a JPG logo?', answer: 'The tool can prepare a transparent copy from some JPG files with a plain white background. Results depend on the image structure, edge contrast, and background consistency, so review the prepared asset before using it.' },
  { question: 'What file formats are supported?', answer: 'You can upload PNG, JPG, JPEG, or SVG files up to 5 MB. Prepared exports are provided as a transparent PNG when a prepared asset is available.' },
  { question: 'Does preparing my logo improve its resolution?', answer: 'No. Asset Preparation does not upscale, increase resolution, or automatically vectorize your logo. It focuses on preparing a separate asset and reviewing transparency.' },
];

export function AssetPreparationContent() {
  const [activeExample, setActiveExample] = useState<ExampleKey>('white');

  return (
    <div className="bg-[#FCFBF9]">
      <section className="border-t border-[#E9E2D5] py-16 md:py-24" aria-labelledby="examples-heading">
        <div className="container">
          <div className="mx-auto max-w-3xl text-center"><p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-solar-amber">Visual examples</p><h2 id="examples-heading" className="mt-3 text-3xl font-semibold tracking-tight text-graphite-ink md:text-4xl">See What Logo Preparation Can Do</h2><p className="mt-4 text-base leading-7 text-muted-foreground">Turn logos with fixed backgrounds into cleaner, more flexible assets for testing and everyday use.</p></div>
          <div className="mx-auto mt-10 max-w-5xl">
            <div role="tablist" aria-label="Logo preparation examples" className="mb-7 flex gap-2 overflow-x-auto border-b border-[#E9E2D5] pb-2">
              {examples.map((example) => <button key={example.key} type="button" role="tab" aria-selected={activeExample === example.key} onClick={() => setActiveExample(example.key)} className={`min-h-11 shrink-0 px-4 text-sm font-semibold transition-colors ${activeExample === example.key ? 'border-b-2 border-solar-amber text-graphite-ink' : 'text-muted-foreground hover:text-graphite-ink'}`}>{example.label}</button>)}
            </div>
            <ExamplePanel example={activeExample} />
          </div>
        </div>
      </section>

      <section className="container py-16 md:py-24" aria-labelledby="why-prepare-heading">
        <div className="mx-auto max-w-3xl text-center"><p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-solar-amber">A cleaner starting point</p><h2 id="why-prepare-heading" className="mt-3 text-3xl font-semibold tracking-tight text-graphite-ink md:text-4xl">Why Prepare Your Logo?</h2></div>
        <div className="mt-10 grid gap-4 md:grid-cols-3">{reasons.map(({ icon: Icon, title, text }) => <article key={title} className="border border-[#E9E2D5] bg-white p-6"><Icon className="h-5 w-5 text-solar-amber" aria-hidden="true" /><h3 className="mt-5 text-base font-semibold text-graphite-ink">{title}</h3><p className="mt-2 text-sm leading-6 text-muted-foreground">{text}</p></article>)}</div>
      </section>

      <section className="bg-[#F7F4EE] py-16 md:py-24" aria-labelledby="how-it-works-heading">
        <div className="container"><div className="mx-auto max-w-3xl text-center"><p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-solar-amber">Simple workflow</p><h2 id="how-it-works-heading" className="mt-3 text-3xl font-semibold tracking-tight text-graphite-ink md:text-4xl">Prepare Your Logo in 3 Simple Steps</h2></div><div className="relative mt-12 grid gap-8 md:grid-cols-3 md:gap-10">{steps.map(({ number, icon: Icon, title, text }, index) => <article key={number} className="relative"><div className="flex items-center gap-4"><span className="flex h-10 w-10 items-center justify-center rounded-full bg-graphite-ink text-xs font-semibold text-white">{number}</span><Icon className="h-5 w-5 text-solar-amber" aria-hidden="true" /></div><h3 className="mt-5 text-base font-semibold text-graphite-ink">{title}</h3><p className="mt-2 text-sm leading-6 text-muted-foreground">{text}</p>{index < steps.length - 1 && <div className="absolute left-10 top-5 hidden h-px w-[calc(100%-2rem)] bg-[#D8D0C2] md:block" aria-hidden="true" />}</article>)}</div></div>
      </section>

      <section className="container py-16 md:py-24" aria-labelledby="ready-heading">
        <div className="max-w-3xl"><p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-solar-amber">File fundamentals</p><h2 id="ready-heading" className="mt-3 text-3xl font-semibold tracking-tight text-graphite-ink md:text-4xl">What Makes a Logo File Ready for Use?</h2><p className="mt-4 max-w-2xl text-base leading-7 text-muted-foreground">A prepared asset is easier to test and place, but readiness also depends on the file’s edges, format, and intended use.</p></div><div className="mt-10 divide-y divide-[#E9E2D5] border-y border-[#E9E2D5]">{readiness.map((item, index) => <article key={item.title} className="grid gap-3 py-6 md:grid-cols-[220px_1fr] md:gap-10"><div className="flex gap-3"><span className="text-xs font-semibold text-solar-amber">0{index + 1}</span><h3 className="text-base font-semibold text-graphite-ink">{item.title}</h3></div><p className="text-sm leading-6 text-muted-foreground">{item.text}</p></article>)}</div>
      </section>

      <section className="bg-graphite-ink py-16 text-white md:py-20" aria-labelledby="complete-check-cta-heading"><div className="container flex flex-col items-start justify-between gap-8 md:flex-row md:items-center"><div className="max-w-2xl"><p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-solar-amber">Next step</p><h2 id="complete-check-cta-heading" className="mt-3 text-3xl font-semibold tracking-tight md:text-4xl">Your Logo Is Prepared. Is It Ready to Launch?</h2><p className="mt-4 text-base leading-7 text-zinc-300">A clean logo file is only the beginning. Check how your logo performs at small sizes, on different backgrounds, in social avatars, and across real-world applications.</p></div><Link href="/tools/file-resolution-readiness" className="inline-flex min-h-12 shrink-0 items-center justify-center rounded-md bg-solar-amber px-6 py-3 text-sm font-semibold text-graphite-ink transition-colors hover:bg-solar-amber/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-solar-amber focus-visible:ring-offset-2 focus-visible:ring-offset-graphite-ink">Run Complete Logo Check <span className="ml-2" aria-hidden="true">→</span></Link></div></section>

      <section id="faq" className="container py-16 md:py-24" aria-labelledby="asset-faq-heading"><div className="mx-auto max-w-3xl"><p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-solar-amber">Questions</p><h2 id="asset-faq-heading" className="mt-3 text-3xl font-semibold tracking-tight text-graphite-ink md:text-4xl">Frequently Asked Questions</h2><div className="mt-8 divide-y divide-[#E9E2D5] border-y border-[#E9E2D5]">{faqs.map((faq, index) => <details key={faq.question} className="group py-5"><summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 text-left text-sm font-semibold text-graphite-ink [&::-webkit-details-marker]:hidden"><span>{faq.question}</span><ChevronDown className="h-5 w-5 shrink-0 text-muted-foreground transition-transform group-open:rotate-180" aria-hidden="true" /></summary><p className="max-w-2xl pr-8 text-sm leading-6 text-muted-foreground">{faq.answer}</p></details>)}</div></div></section>
    </div>
  );
}

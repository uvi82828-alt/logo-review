import Link from 'next/link';
import Image from 'next/image';
import { NovaFlowMark } from './SampleLogoReview';

export type LogoVariant = 'nova' | 'pinecrest' | 'velora' | 'brewbuddy' | 'naturahome' | 'greenlife' | 'pimomi' | 'northstar' | 'atlas' | 'marlow' | 'gradient' | 'poor-asset';

export function ExampleMark({ variant, compact = false }: { variant: LogoVariant; compact?: boolean }) {
  const size = compact ? 'h-14 w-14' : 'h-20 w-20';
  if (variant === 'nova') return <NovaFlowMark simplified className={`${size} text-[#18181B]`} />;
  if (variant === 'pinecrest') return <div className={`relative flex ${size} items-center justify-center rounded-full border-2 border-[#1D4D4F] text-[#1D4D4F]`}><span className="absolute top-1 text-[8px] font-bold tracking-[0.12em]">OUTDOOR</span><span className="text-xl font-bold tracking-[-0.08em]">PC</span><span className="absolute bottom-1 text-[7px] tracking-[0.1em]">EST. 1986</span></div>;
  if (variant === 'velora') return <div className={`flex ${size} items-center justify-center overflow-hidden rounded-xl bg-[#FBF5F3]`}><Image src="/images/examples/velora-beauty-studio.jpg" alt="Velora Beauty Studio elegant wordmark logo" width={720} height={720} className="h-full w-full object-contain" /></div>;
  if (variant === 'brewbuddy') return <div className={`flex ${size} items-center justify-center overflow-hidden rounded-xl bg-[#FFF7E8]`}><Image src="/images/examples/brewbuddy-mascot-logo.jpg" alt="BrewBuddy mascot logo" width={720} height={720} className="h-full w-full object-contain" /></div>;
  if (variant === 'naturahome') return <div className={`flex ${size} items-center justify-center overflow-hidden rounded-xl bg-[#F2F3EA]`}><Image src="/images/examples/naturahome-vertical-stacked-logo.jpg" alt="NaturaHome vertical stacked logo" width={720} height={720} className="h-full w-full object-contain" /></div>;
  if (variant === 'greenlife') return <div className={`flex ${size} items-center justify-center overflow-hidden rounded-xl bg-[#EEF6E6]`}><Image src="/images/examples/greenlife-multicolor-gradient-logo.jpg" alt="GreenLife multi-color gradient logo" width={720} height={720} className="h-full w-full object-contain" /></div>;
  if (variant === 'pimomi') return <div className={`flex ${size} items-center justify-center rounded-[30%] bg-[#F3A446] text-[#4B2E1D]`}><div className="relative"><span className="block text-2xl font-black tracking-[-0.12em]">pi</span><span className="absolute -right-2 -top-3 text-lg">•</span></div></div>;
  if (variant === 'northstar') return <div className={`flex ${size} flex-col items-center justify-center rounded-xl border-2 border-[#244B62] text-[#244B62]`}><span aria-hidden="true" className="mb-1 h-4 w-4 rotate-45 border-2 border-[#244B62]" /><span className="text-[8px] font-bold tracking-[0.14em]">NORTHSTAR</span><span className="text-[6px] tracking-[0.12em]">TRAIL CO.</span></div>;
  if (variant === 'atlas') return <div className={`flex ${size} items-center justify-center rounded-lg bg-[#D9B26F] text-[#3E3027]`}><div className="text-center"><div aria-hidden="true" className="mx-auto h-0 w-0 border-x-[10px] border-b-[14px] border-x-transparent border-b-[#3E3027]" /><span className="block text-[7px] font-bold tracking-[0.14em]">ATLAS</span><span className="block text-[6px] tracking-[0.12em]">MOUNTAIN GOODS</span></div></div>;
  if (variant === 'marlow') return <div className={`flex ${size} items-center justify-center border-y border-[#927A64] text-[#927A64]`}><span className="font-serif text-2xl font-light tracking-[0.08em]">marlow</span></div>;
  if (variant === 'gradient') return <div className={`flex ${size} items-center justify-center rounded-2xl bg-gradient-to-br from-[#4F46E5] via-[#B44AFF] to-[#F97316] text-white`}><span className="text-2xl font-black tracking-[-0.08em]">LUMA</span></div>;
  return <div className={`relative flex ${size} items-center justify-center rounded-md border border-dashed border-[#B45309] bg-[#E7E5E4] text-[#57534E]`}><span className="text-xl font-bold">PNG</span><span className="absolute bottom-1 text-[7px] tracking-[0.1em]">LOW RES</span></div>;
}

type ReviewExample = {
  name: string;
  type: string;
  score: string;
  label: string;
  issue: string;
  variant: LogoVariant;
};

const reviewExamples: ReviewExample[] = [
  { name: 'NovaFlow', type: 'Minimal SaaS Logo', score: '88', label: 'Ready', issue: 'Clean structure stays recognizable at small sizes.', variant: 'nova' },
  { name: 'Pinecrest', type: 'Complex Outdoor Badge', score: '78', label: 'Good', issue: 'Supporting illustration and secondary typography are too dense around the dominant wordmark.', variant: 'pinecrest' },
  { name: 'Velora', type: 'Elegant Wordmark', score: '82', label: 'Good', issue: 'The wordmark, sparkle accent, and widely spaced subtitle are not fully integrated.', variant: 'velora' },
  { name: 'BrewBuddy', type: 'Mascot Logo', score: '84', label: 'Good', issue: 'Mascot detail competes slightly with the primary BrewBuddy wordmark.', variant: 'brewbuddy' },
  { name: 'Pimomi', type: 'Mascot Logo', score: '79', label: 'Ready with warnings', issue: 'Character and wordmark compete in a compact header.', variant: 'pimomi' },
  { name: 'Northstar', type: 'Vertical Stacked Logo', score: '76', label: 'Ready with warnings', issue: 'Tagline becomes unreadable in a mobile header.', variant: 'northstar' },
  { name: 'Atlas & Co.', type: 'Long Horizontal Logo', score: '68', label: 'Not ready', issue: 'Long wordmark is cropped in a circular avatar.', variant: 'atlas' },
  { name: 'Marlow', type: 'Elegant Wordmark', score: '81', label: 'Ready with warnings', issue: 'Thin letterforms need a stronger dark-background version.', variant: 'marlow' },
  { name: 'Luma', type: 'Multi-color Logo', score: '74', label: 'Needs attention', issue: 'Recognition depends on color separation.', variant: 'gradient' },
];

function statusClass(label: string) {
  if (label === 'Ready') return 'bg-[#ECFDF3] text-[#166534]';
  if (label === 'Good') return 'bg-[#FFF7E6] text-[#B45309]';
  if (label === 'Not ready') return 'bg-[#FEF2F2] text-[#B91C1C]';
  if (label === 'Needs attention') return 'bg-[#FFF7E6] text-[#B45309]';
  return 'bg-[#FFF7E6] text-[#B45309]';
}

export function MoreLogoReviewExamples({ standalone = false }: { standalone?: boolean }) {
  return (
    <section className={`${standalone ? 'bg-[#FCFBF9]' : 'bg-white'} py-16 md:py-20`} aria-labelledby="more-review-examples-heading">
      <div className="container mx-auto max-w-6xl">
        <div className="mb-8"><p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#D97706]">Different structures, different findings</p><h2 id="more-review-examples-heading" className="mt-3 text-3xl font-bold tracking-tight text-[#18181B] md:text-4xl">More Logo Review Examples</h2><p className="mt-3 max-w-2xl text-base leading-7 text-zinc-600">From minimal SaaS marks to complex badges and long wordmarks, each structure creates a different real-world risk.</p></div>
        <div className="-mx-6 flex snap-x snap-mandatory gap-4 overflow-x-auto px-6 pb-4 sm:-mx-0 sm:px-0 md:grid md:grid-cols-2 lg:grid-cols-4 md:overflow-visible" style={{ WebkitOverflowScrolling: 'touch' }}>
          {reviewExamples.map((example) => (
            <article key={example.name} className="min-w-[82%] snap-start overflow-hidden rounded-2xl border border-[#E8E1D6] bg-[#FFFEFC] sm:min-w-[46%] md:min-w-0">
              <div className="flex h-40 items-center justify-center border-b border-[#E8E1D6] bg-[#F7F4EE]"><ExampleMark variant={example.variant} /></div>
              <div className="p-5"><div className="flex items-start justify-between gap-3"><div><h3 className="text-lg font-semibold text-[#18181B]">{example.name}</h3><p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.1em] text-[#B45309]">{example.type}</p></div><span className={`shrink-0 rounded-full px-2 py-1 text-[9px] font-semibold uppercase tracking-[0.08em] ${statusClass(example.label)}`}>{example.label}</span></div><p className="mt-5 text-2xl font-semibold tracking-tight text-[#18181B]"><span>{example.score}</span><span className="ml-1 text-sm font-medium text-zinc-500">· {example.label.toUpperCase()}</span></p><p className="mt-4 border-t border-[#E8E1D6] pt-4 text-sm leading-6 text-zinc-700"><span className="font-semibold text-[#18181B]">Top issue:</span> {example.issue}</p><Link href="/logo-review-examples" className="mt-5 inline-flex min-h-11 items-center text-sm font-semibold text-[#B45309] underline-offset-4 hover:underline">View Full Review <span aria-hidden="true" className="ml-1">→</span></Link></div>
            </article>
          ))}
        </div>
        {!standalone && <div className="mt-6 text-center"><Link href="/logo-review-examples" className="text-sm font-semibold text-[#B45309] underline-offset-4 hover:underline">View All Logo Review Examples <span aria-hidden="true">→</span></Link></div>}
      </div>
    </section>
  );
}

const checkExamples = [
  { title: 'Small Size', logo: 'Pinecrest', status: 'Fail', issue: 'Fine badge text disappears at favicon size.', variant: 'pinecrest' as LogoVariant },
  { title: 'Background Compatibility', logo: 'Velora', status: 'Warning', issue: 'Thin light elements lose contrast on some surfaces.', variant: 'velora' as LogoVariant },
  { title: 'Grayscale', logo: 'GreenLife', status: 'Pass', issue: 'The main shape remains recognizable without color.', variant: 'greenlife' as LogoVariant },
  { title: 'Social Avatar', logo: 'Pinecrest', status: 'Fail', issue: 'Important badge details become too small in an avatar.', variant: 'pinecrest' as LogoVariant },
  { title: 'Website Header', logo: 'NaturaHome', status: 'Warning', issue: 'The stacked composition becomes too small in a compact header.', variant: 'naturahome' as LogoVariant },
  { title: 'File Readiness', logo: 'BrewBuddy', status: 'Warning', issue: 'Raster master detected; a vector master is recommended.', variant: 'brewbuddy' as LogoVariant },
] as const;

function checkVisual(variant: LogoVariant, title: string) {
  if (title === 'Small Size') return <div className="flex h-20 items-center justify-center gap-3 bg-white"><div className="flex flex-col items-center gap-1"><ExampleMark variant={variant} compact /><span className="text-[8px] font-semibold uppercase tracking-[0.08em] text-zinc-500">Original</span></div><span className="text-2xl text-zinc-400">→</span><div className="flex flex-col items-center gap-1"><div className="flex h-7 w-7 items-center justify-center overflow-hidden rounded border border-[#B91C1C] bg-white"><ExampleMark variant={variant} compact /></div><span className="text-[8px] font-bold uppercase tracking-[0.08em] text-[#B91C1C]">16px / favicon</span></div></div>;
  if (title === 'Background Compatibility') return <div className="flex h-20 items-center justify-center gap-3 bg-[#F5F2EB]"><div className="flex flex-col items-center gap-1"><ExampleMark variant={variant} compact /><span className="text-[8px] font-semibold uppercase tracking-[0.08em] text-zinc-500">Light background</span></div><span className="text-2xl text-zinc-400">→</span><div className="flex flex-col items-center gap-1"><div className="flex h-12 w-20 items-center justify-center rounded-sm bg-[#D8D2C8]"><ExampleMark variant={variant} compact /></div><span className="text-[8px] font-bold uppercase tracking-[0.08em] text-[#B45309]">Contrast risk</span></div></div>;
  if (title === 'Grayscale') return <div className="flex h-20 items-center justify-center gap-3 bg-[#F5F2EB]"><div className="flex flex-col items-center gap-1"><ExampleMark variant={variant} compact /><span className="text-[8px] font-semibold uppercase tracking-[0.08em] text-zinc-500">Color logo</span></div><span className="text-2xl text-zinc-400">→</span><div className="flex flex-col items-center gap-1"><div className="grayscale"><ExampleMark variant={variant} compact /></div><span className="text-[8px] font-bold uppercase tracking-[0.08em] text-[#166534]">Grayscale</span></div></div>;
  if (title === 'Social Avatar') return <div className="flex h-20 items-center justify-center gap-3 bg-[#F5F2EB]"><div className="flex flex-col items-center gap-1"><ExampleMark variant={variant} compact /><span className="text-[8px] font-semibold uppercase tracking-[0.08em] text-zinc-500">Full logo</span></div><span className="text-2xl text-zinc-400">→</span><div className="flex flex-col items-center gap-1"><div className="flex h-12 w-12 items-center justify-center overflow-hidden rounded-full border border-[#B91C1C] bg-white"><ExampleMark variant={variant} compact /></div><span className="text-[8px] font-bold uppercase tracking-[0.08em] text-[#B91C1C]">Circular avatar</span></div></div>;
  if (title === 'Website Header') return <div className="flex h-20 items-center justify-center gap-3 bg-white"><div className="flex flex-col items-center gap-1"><ExampleMark variant={variant} compact /><span className="text-[8px] font-semibold uppercase tracking-[0.08em] text-zinc-500">Full logo</span></div><span className="text-2xl text-zinc-400">→</span><div className="flex flex-col items-center gap-1"><div className="flex h-10 w-24 items-center justify-center overflow-hidden border-b border-[#D97706] px-2"><ExampleMark variant={variant} compact /></div><span className="text-[8px] font-bold uppercase tracking-[0.08em] text-[#B45309]">Compact header</span></div></div>;
  return <div className="flex h-20 items-center justify-center gap-3 bg-[#F7F4EE]"><ExampleMark variant={variant} compact /><div className="rounded border border-[#B45309] bg-white px-3 py-2 text-left text-[8px] font-semibold leading-4 text-[#57534E]"><span className="block text-[10px] font-bold text-[#18181B]">PNG</span><span className="block">1200 × 800</span><span className="block">Raster only</span><span className="block text-[#B45309]">No SVG master</span></div></div>;
}

function checkStatusClass(status: string) {
  return status === 'Pass' ? 'bg-[#ECFDF3] text-[#166534]' : status === 'Fail' ? 'bg-[#FEF2F2] text-[#B91C1C]' : 'bg-[#FFF7E6] text-[#B45309]';
}

export function CompleteCheckExamples() {
  return <div className="mt-12" aria-labelledby="check-examples-heading"><div className="mb-5"><p className="text-[10px] font-semibold uppercase tracking-[0.1em] text-zinc-400">Different checks, different evidence</p><h3 id="check-examples-heading" className="mt-2 text-2xl font-semibold tracking-tight text-white">See the real-world test results</h3></div><div className="-mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-4 sm:-mx-0 sm:px-0 md:grid md:grid-cols-2 lg:grid-cols-3 md:overflow-visible" style={{ WebkitOverflowScrolling: 'touch' }}>{checkExamples.map((example) => <article key={example.title} className="min-w-[82%] snap-start overflow-hidden border border-white/15 bg-white/[0.06] sm:min-w-[46%] md:min-w-0"><div className="border-b border-white/10">{checkVisual(example.variant, example.title)}</div><div className="p-4"><p className="text-[10px] font-semibold uppercase tracking-[0.1em] text-[#FBBF24]">{example.logo}</p><div className="mt-2 flex items-center justify-between gap-2"><h4 className="text-sm font-semibold text-white">{example.title}</h4><span className={`rounded-full px-2 py-1 text-[9px] font-semibold uppercase tracking-[0.08em] ${checkStatusClass(example.status)}`}>{example.status}</span></div><p className="mt-3 text-sm leading-5 text-zinc-300">{example.issue}</p></div></article>)}</div></div>;
}

const readinessExamples = [
  { label: 'Ready', detail: '6/6 checks passed', tone: 'pass', variant: 'nova' as LogoVariant },
  { label: 'Ready with warnings', detail: 'Review 2 warnings', tone: 'warning', variant: 'pimomi' as LogoVariant },
  { label: 'Not ready', detail: 'Fix launch blockers', tone: 'fail', variant: 'pinecrest' as LogoVariant },
];

export function FinalReadinessExamples() {
  return <section className="mt-12 border-t border-white/10 pt-8 opacity-90" aria-labelledby="readiness-examples-heading"><div className="mb-4"><p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-zinc-500">Final outcome</p><h3 id="readiness-examples-heading" className="mt-2 text-xl font-semibold tracking-tight text-white">Every Complete Check ends with a clear launch decision</h3></div><div className="-mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-4 sm:-mx-0 sm:px-0 md:grid md:grid-cols-3 md:overflow-visible" style={{ WebkitOverflowScrolling: 'touch' }}>{readinessExamples.map((example) => <article key={example.label} className="min-w-[82%] snap-start border border-white/10 bg-white/[0.035] p-3 sm:min-w-[46%] md:min-w-0"><div className="flex items-center gap-3"><div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-[#F7F4EE]"><ExampleMark variant={example.variant} compact /></div><div><p className={`text-xs font-bold uppercase tracking-[0.1em] ${example.tone === 'pass' ? 'text-[#86EFAC]' : example.tone === 'warning' ? 'text-[#FCD34D]' : 'text-[#FCA5A5]'}`}>{example.label}</p><p className="mt-1 text-xs text-zinc-400">{example.detail}</p></div></div></article>)}</div></section>;
}

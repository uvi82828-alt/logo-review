"use client";

import Image from "next/image";
import Link from "next/link";
import { AlertCircle, CheckCircle2, ChevronDown, ChevronUp, CircleDot, FileText, Image as ImageIcon, Layers3, Lightbulb, Monitor, UserRound, XCircle } from "lucide-react";
import { useState } from "react";

const faqs = [
  ["What does Complete Logo Check test?", "It runs six real-world checks: small size, background compatibility, grayscale, social avatar, website header, and file readiness."],
  ["Will I get more than a pass or fail?", "Yes. The final report explains why a check passed or failed, what to change, and what you still need before launch."],
  ["How is this different from the free Logo Review?", "The free review focuses on design feedback. Complete Logo Check verifies how the logo behaves in real-world applications before you publish it."],
  ["Is this a subscription?", "No. Complete Logo Check is a one-time payment of $2.99 for one logo check."],
] as const;

const reportChecks = [
  ["Small Size", "FAIL", "Fine badge text disappears at favicon size."],
  ["Background Compatibility", "PASS", "The primary mark remains clear on light and dark surfaces."],
  ["Grayscale", "PASS", "The main shape remains recognizable without color."],
  ["Social Avatar", "WARNING", "Secondary badge details become difficult to read when cropped."],
  ["Website Header", "PASS", "The wordmark fits the desktop and mobile header scenarios."],
  ["File Readiness", "PASS", "The uploaded asset is usable for the tested export scenarios."],
] as const;

type ExampleTab = "Small Size" | "Background" | "Social Avatar";

const exampleTabs: ExampleTab[] = ["Small Size", "Background", "Social Avatar"];

function statusClass(status: string) {
  if (status === "PASS") return "bg-[#ECFDF3] text-[#166534]";
  if (status === "FAIL") return "bg-[#FEF2F2] text-[#B42318]";
  return "bg-[#FFF7E6] text-[#A16207]";
}

const realWorldChecks = [
  ["Small Size & Favicon", "Check clarity down to favicon size.", ImageIcon],
  ["Background Compatibility", "Test visibility on light and dark backgrounds.", ImageIcon],
  ["Grayscale", "Check whether the logo still works without color.", CircleDot],
  ["Social Avatar", "Test square and circular profile use.", UserRound],
  ["Website Header", "Check desktop and mobile header use.", Monitor],
  ["File Readiness", "Identify resolution, format, and file preparation issues.", FileText],
] as const;

export function WhyCheckBeforeLaunch() {
  const cards = [
    ["Catch problems early", "Find usability issues before your logo goes live.", AlertCircle],
    ["Avoid inconsistent branding", "Make sure your logo works across sizes, backgrounds, and platforms.", Layers3],
    ["Launch with confidence", "Know exactly what needs fixing before you publish or deliver your logo.", CheckCircle2],
  ] as const;

  return <section className="border-t border-[#E8E1D6] bg-[#FCFBF9] py-14 md:py-16" aria-labelledby="why-check-heading">
    <div className="container mx-auto max-w-6xl">
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#B45309]">Before you launch</p>
        <h2 id="why-check-heading" className="mt-3 text-2xl font-bold tracking-tight text-[#18181B] md:text-3xl">Why check your logo before you launch?</h2>
        <p className="mt-4 text-sm leading-6 text-zinc-600 md:text-base">A logo can look great at full size and still fail in real-world use. Small icons, dark backgrounds, social profiles, website headers, and incorrect files can reveal problems that are easy to miss during design.</p>
      </div>
      <div className="mt-8 grid gap-3 md:grid-cols-3">
        {cards.map(([title, description, Icon]) => <article key={title} className="rounded-xl border border-[#E8E1D6] bg-white p-5">
          <Icon className="h-5 w-5 text-[#B45309]" aria-hidden="true" />
          <h3 className="mt-4 text-sm font-semibold text-[#18181B]">{title}</h3>
          <p className="mt-2 text-sm leading-5 text-zinc-600">{description}</p>
        </article>)}
      </div>
    </div>
  </section>;
}

export function RealWorldChecks() {
  return <section className="bg-[#F7F4EE] py-14 md:py-16" aria-labelledby="real-world-checks-heading">
    <div className="container mx-auto max-w-6xl">
      <div className="mb-8 max-w-2xl">
        <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#B45309]">Complete Logo Check</p>
        <h2 id="real-world-checks-heading" className="mt-3 text-2xl font-bold tracking-tight text-[#18181B] md:text-3xl">6 real-world checks. One clear launch decision.</h2>
        <p className="mt-3 text-sm leading-6 text-zinc-600 md:text-base">Complete Logo Check tests how your logo performs in the situations where it will actually be used.</p>
      </div>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {realWorldChecks.map(([title, description, Icon]) => <article key={title} className="flex min-h-[118px] gap-4 rounded-xl border border-[#E1D5C3] bg-white p-5">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#FFF7E6] text-[#B45309]"><Icon className="h-4 w-4" aria-hidden="true" /></div>
          <div><h3 className="text-sm font-semibold leading-5 text-[#18181B]">{title}</h3><p className="mt-2 text-sm leading-5 text-zinc-600">{description}</p></div>
        </article>)}
      </div>
    </div>
  </section>;
}

export function RealExamplesSection() {
  const [activeExample, setActiveExample] = useState<ExampleTab>("Background");

  return <section className="bg-[#FCFBF9] py-16 md:py-24" aria-labelledby="real-example-heading">
    <div className="container mx-auto max-w-6xl">
      <div className="mb-8 max-w-2xl"><p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#B45309]">One complete journey</p><h2 id="real-example-heading" className="mt-3 text-3xl font-bold tracking-tight text-[#18181B] md:text-4xl">See real examples</h2><p className="mt-4 text-base leading-7 text-zinc-600">Explore how different real-world scenarios turn into a practical launch decision.</p></div>
      <div role="tablist" aria-label="Real example scenarios" className="mb-8 flex max-w-[760px] gap-3 overflow-x-auto pb-1">
        {exampleTabs.map((tab) => {
          const Icon = tab === "Small Size" ? ImageIcon : tab === "Background" ? ImageIcon : UserRound;
          const selected = activeExample === tab;
          return <button key={tab} type="button" role="tab" aria-selected={selected} onClick={() => setActiveExample(tab)} className={`flex min-h-12 shrink-0 items-center gap-3 rounded-full border px-5 text-sm font-semibold transition ${selected ? "border-[#E7B94E] bg-[#FFF8E7] text-[#18202A] shadow-[0_1px_2px_rgba(0,0,0,.03)]" : "border-[#E5E7EB] bg-white text-[#18202A] hover:border-[#D1D5DB]"}`}><Icon className={`h-5 w-5 ${selected ? "text-[#D99A22]" : "text-[#18202A]"}`} aria-hidden="true" />{tab === "Background" ? "Background Compatibility" : tab}</button>;
        })}
      </div>
      {activeExample === "Small Size" && <PinecrestSmallSizeExample />}
      {activeExample === "Background" && <MareaBackgroundExample />}
      {activeExample === "Social Avatar" && <NorthlineSocialAvatarExample />}
    </div>
  </section>;
}

export function CompleteCheckShowcase() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <>
      <section className="border-t border-[#E8E1D6] bg-[#F7F4EE] py-16 md:py-24" aria-labelledby="report-preview-heading">
        <div className="container mx-auto max-w-6xl">
          <div className="mx-auto mb-10 max-w-2xl text-center">
            <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#B45309]">The final report</p>
            <h2 id="report-preview-heading" className="mt-3 text-3xl font-bold tracking-tight text-[#18181B] md:text-4xl">See what you&apos;ll receive</h2>
            <p className="mt-4 text-base leading-7 text-zinc-600">One clear readiness decision, six evidence-based results, and the exact next steps before launch.</p>
          </div>

          <article className="mx-auto max-w-5xl overflow-hidden rounded-[24px] border border-[#2D2B29] bg-[#18181B] text-white shadow-[0_20px_60px_rgba(24,24,27,.14)]">
            <div className="border-b border-white/10 px-5 py-6 sm:px-8">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#FBBF24]">Complete Logo Check · Final Report</p>
                  <h3 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">Logo Readiness</h3>
                </div>
                <span className="whitespace-nowrap rounded-full bg-[#FFF7E6] px-3 py-2 text-[10px] font-bold uppercase tracking-[0.12em] text-[#A16207]">Ready with Warnings</span>
              </div>
              <p className="mt-4 max-w-2xl text-sm leading-6 text-zinc-300">Your logo is usable, but two real-world scenarios need attention before you launch.</p>
            </div>

            <div className="grid gap-8 px-5 py-7 sm:px-8 lg:grid-cols-[1.12fr_.88fr]">
              <div>
                <div className="flex items-center justify-between gap-4">
                  <h4 className="text-sm font-semibold text-white">6 checks completed</h4>
                  <span className="text-xs text-zinc-400">4 pass · 1 warning · 1 fail</span>
                </div>
                <div className="mt-4 overflow-hidden rounded-xl border border-white/10">
                  {reportChecks.map(([name, status, finding]) => (
                    <div key={name} className="grid gap-2 border-b border-white/10 px-4 py-3 last:border-b-0 sm:grid-cols-[1fr_auto] sm:items-center">
                      <div><p className="text-sm font-medium text-white">{name}</p><p className="mt-1 text-xs leading-5 text-zinc-400">{finding}</p></div>
                      <span className={`w-fit rounded-full px-2.5 py-1 text-[9px] font-bold tracking-[0.12em] ${statusClass(status)}`}>{status}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="space-y-5">
                <ReportList title="Issues Found" items={["Fine badge text disappears at favicon size.", "Secondary details lose clarity in a circular avatar."]} tone="warning" />
                <ReportList title="Recommendations" items={["Create a simplified favicon and compact avatar variant.", "Retest the revised exports at 16px and in a circular crop."]} tone="neutral" />
                <ReportList title="Before You Launch" items={["Resolve the failed small-size scenario.", "Approve the revised avatar and favicon exports."]} tone="green" />
                <ReportList title="What You Still Need" items={["Simplified favicon variant", "Compact social avatar variant"]} tone="amber" />
              </div>
            </div>
          </article>
        </div>
      </section>

      <section className="bg-[#18181B] px-6 py-16 text-center text-white md:py-20" aria-labelledby="complete-check-cta-heading">
        <div className="mx-auto max-w-3xl"><p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#FBBF24]">Complete Logo Check</p><h2 id="complete-check-cta-heading" className="mt-3 text-3xl font-semibold tracking-tight md:text-4xl">Check before you launch — not after.</h2><p className="mt-4 text-lg text-zinc-300">$2.99 · One-time payment</p><Link href="#complete-check-upload" className="mt-7 inline-flex min-h-12 items-center justify-center rounded-xl bg-[#FBBF24] px-6 py-3 text-sm font-bold text-[#18181B] transition hover:bg-[#FCD34D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FBBF24] focus-visible:ring-offset-2 focus-visible:ring-offset-[#18181B]">Run Complete Logo Check <span aria-hidden="true" className="ml-2">→</span></Link></div>
      </section>

      <section className="bg-[#F7F4EE] py-16 md:py-24" aria-labelledby="faq-heading"><div className="container mx-auto max-w-3xl"><h2 id="faq-heading" className="text-center text-3xl font-bold tracking-tight text-[#18181B] md:text-4xl">Frequently Asked Questions</h2><div className="mt-10 space-y-3">{faqs.map(([question, answer], index) => <div key={question} className="overflow-hidden rounded-xl border border-[#E1D5C3] bg-white"><button type="button" aria-expanded={openFaq === index} onClick={() => setOpenFaq(openFaq === index ? null : index)} className="flex min-h-14 w-full items-center justify-between gap-4 px-5 py-4 text-left"><span className="font-semibold text-[#18181B]">{question}</span>{openFaq === index ? <ChevronUp className="h-5 w-5 shrink-0 text-[#B45309]" aria-hidden="true" /> : <ChevronDown className="h-5 w-5 shrink-0 text-[#B45309]" aria-hidden="true" />}</button>{openFaq === index && <div className="border-t border-[#E8E1D6] px-5 py-4 text-sm leading-6 text-zinc-600">{answer}</div>}</div>)}</div></div></section>
    </>
  );
}

function ReportList({ title, items, tone }: { title: string; items: string[]; tone: "warning" | "neutral" | "green" | "amber" }) {
  const color = tone === "warning" ? "text-[#FCD34D]" : tone === "green" ? "text-[#86EFAC]" : tone === "amber" ? "text-[#FDBA74]" : "text-zinc-300";
  return <div><h4 className={`text-[10px] font-bold uppercase tracking-[0.16em] ${color}`}>{title}</h4><ul className="mt-2 space-y-2 text-xs leading-5 text-zinc-300">{items.map((item) => <li key={item} className="flex gap-2"><span className="mt-1 shrink-0 text-zinc-500">•</span><span>{item}</span></li>)}</ul></div>;
}

function ExampleStep({ label, title, className, children }: { label: string; title: string; className: string; children: React.ReactNode }) {
  return <article className={`rounded-2xl border border-[#E8E1D6] p-5 ${className}`}><p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#806F5C]">{label}</p><h3 className="mt-2 text-lg font-semibold tracking-tight text-[#18181B]">{title}</h3><div className="mt-4">{children}</div></article>;
}

function FlowArrow() { return <div className="hidden items-center justify-center text-2xl text-[#C89A5B] md:flex" aria-hidden="true">→</div>; }

function PinecrestSmallSizeExample() {
  return <div className="grid gap-4 md:grid-cols-[1fr_auto_1fr_auto_1fr] md:items-stretch"><ExampleStep label="Original Logo" title="Pinecrest" className="bg-[#F7F4EE]"><Image src="/images/examples/pinecrest-complex-badge.png" alt="Pinecrest original complex outdoor badge logo" width={520} height={420} className="h-48 w-full object-contain" /></ExampleStep><FlowArrow /><ExampleStep label="Small Size Test" title="16px favicon" className="bg-white"><div className="flex h-48 flex-col items-center justify-center gap-4"><div className="flex h-20 w-20 items-center justify-center rounded-2xl border-2 border-[#B42318] bg-[#F7F4EE]"><Image src="/images/examples/pinecrest-complex-badge.png" alt="Pinecrest logo at 16 pixel test size" width={16} height={16} className="h-4 w-4 object-contain" /></div><span className="rounded-full bg-[#FEF2F2] px-3 py-1 text-[10px] font-bold tracking-[0.14em] text-[#B42318]">FAIL</span></div></ExampleStep><FlowArrow /><div className="space-y-4"><GuidanceCard kind="fail" label="Why It Failed" title="Detail disappears">Fine badge text and the lower ribbon collapse into the mark at favicon size. The main name loses the clear hierarchy it has at full size.</GuidanceCard><GuidanceCard kind="recommend" label="Recommendation" title="Simplify for small use">Remove the smallest badge lettering and create a simplified favicon that keeps the pine and mountain silhouette.</GuidanceCard><GuidanceCard kind="launch" label="Before You Launch" title="Retest the revised export">Approve the simplified favicon only after it passes the 16px test and remains recognizable in browser tabs and app shortcuts.</GuidanceCard></div></div>;
}



function MareaMark({ dark = false, dim = false, small = false }: { dark?: boolean; dim?: boolean; small?: boolean }) {
  const ink = dim ? "#2D2924" : dark ? "#F5EBDD" : "#66503B";
  return (
    <div className={`text-center ${small ? "scale-[0.62]" : ""}`}>
      <svg viewBox="0 0 240 108" className="mx-auto w-[210px]" role="img" aria-label="MARÉA Beauty Studio">
        <g fill="none" stroke={ink} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M120 62 C116 49 116 35 120 20" />
          <path d="M120 49 C108 42 100 33 99 22 C111 24 120 31 120 43" />
          <path d="M120 51 C132 43 140 33 141 21 C129 24 120 32 120 44" />
          <path d="M120 62 C104 57 91 47 86 34 C102 35 114 42 120 54" />
          <path d="M120 62 C136 57 149 47 154 34 C138 35 126 42 120 54" />
        </g>
        <text x="120" y="86" textAnchor="middle" fill={ink} fontFamily="Georgia, 'Times New Roman', serif" fontSize="31" letterSpacing="5">MARÉA</text>
      </svg>
      <p className="-mt-1 text-[8px] font-medium uppercase tracking-[0.42em]" style={{ color: ink }}>BEAUTY STUDIO</p>
    </div>
  );
}

function MareaOriginalPanel() {
  return (
    <article className="overflow-hidden rounded-[18px] border border-[#E5DED4] bg-[#F9F7F3]">
      <div className="px-5 pb-3 pt-5">
        <p className="text-[10px] font-bold uppercase tracking-[0.19em] text-[#71695F]">Original Logo</p>
        <h3 className="mt-3 text-[18px] font-semibold tracking-tight text-[#1F2933]">MARÉA</h3>
      </div>
      <div className="mx-5 flex min-h-[236px] items-center justify-center rounded-[10px] bg-[#FFFDF9] px-5 py-8">
        <MareaMark />
      </div>
      <div className="mx-5 mt-5 border-t border-[#E5DED4] pt-4">
        <p className="text-[12px] text-[#8B8175]">Other variations</p>
        <div className="mt-3 grid grid-cols-2 gap-3 pb-5">
          <div className="flex h-[92px] items-center justify-center rounded-[9px] border border-[#E5DED4] bg-white"><MareaMark small /></div>
          <div className="flex h-[92px] items-center justify-center rounded-[9px] bg-[#4E4938]"><MareaMark dark small /></div>
        </div>
      </div>
    </article>
  );
}

function BackgroundPreview({ dark = false }: { dark?: boolean }) {
  return (
    <div className={`relative h-[140px] overflow-hidden rounded-[10px] ${dark ? "bg-[radial-gradient(ellipse_at_20%_20%,#435848_0%,#19251F_48%,#0F1513_100%)]" : "bg-[radial-gradient(ellipse_at_70%_10%,#FFF8E9_0%,#E5DDD1_48%,#CFC5B7_100%)]"}`}>
      <div className={`absolute -left-5 top-5 h-32 w-16 rotate-[28deg] rounded-[90%_0] border-l-[15px] ${dark ? "border-[#5B7966]/50" : "border-[#B6A487]/55"}`} />
      <div className={`absolute right-5 -top-8 h-36 w-20 -rotate-[32deg] rounded-[90%_0] border-l-[17px] ${dark ? "border-[#3B594B]/60" : "border-[#C3B49C]/60"}`} />
      <div className="absolute inset-0 flex items-center justify-center"><MareaMark dim={dark} small /></div>
    </div>
  );
}

function MareaBackgroundPanel() {
  return (
    <article className="overflow-hidden rounded-[18px] border border-[#E5DED4] bg-white">
      <div className="px-5 pb-3 pt-5">
        <p className="text-[10px] font-bold uppercase tracking-[0.19em] text-[#71695F]">Background Compatibility Test</p>
        <h3 className="mt-3 text-[18px] font-semibold tracking-tight text-[#1F2933]">Light vs dark background</h3>
      </div>
      <div className="mx-5 space-y-3 pb-5">
        <BackgroundPreview />
        <div className="flex items-center gap-2 text-[11px] font-medium text-[#65746C]"><CheckCircle2 className="h-5 w-5 fill-[#3FC56D] text-white" />Works well on light background</div>
        <BackgroundPreview dark />
        <div className="flex items-center gap-2 text-[11px] font-medium text-[#C45B5E]"><XCircle className="h-5 w-5 fill-[#EA4E58] text-white" />Poor visibility on dark background</div>
      </div>
    </article>
  );
}

function GuidanceCard({ kind, label, title, children }: { kind: "fail" | "recommend" | "launch"; label: string; title: string; children: React.ReactNode }) {
  const styles = { fail: "border-[#F2D8D8] bg-[#FFF0F0] text-[#EA4E58]", recommend: "border-[#F0DFC0] bg-[#FFF8E8] text-[#D89B22]", launch: "border-[#CFEAD9] bg-[#ECFFF2] text-[#42B879]" }[kind];
  const Icon = kind === "fail" ? AlertCircle : kind === "recommend" ? Lightbulb : FileText;
  return <article className={`rounded-[16px] border p-5 ${styles}`}><div className="flex gap-3"><Icon className="mt-0.5 h-7 w-7 shrink-0" /><div><p className="text-[10px] font-bold uppercase tracking-[0.2em]">{label}</p><h3 className="mt-2 text-[17px] font-bold leading-[1.22] text-[#18202A]">{title}</h3><div className="mt-4 text-[13px] leading-[1.55] text-[#59616B]">{children}</div></div></div></article>;
}

function MareaBackgroundExample() {
  return (
    <div className="grid gap-4 md:grid-cols-[1fr_24px_1.08fr_24px_1fr] md:items-start">
      <MareaOriginalPanel />
      <FlowArrow />
      <MareaBackgroundPanel />
      <FlowArrow />
      <div className="space-y-4">
        <GuidanceCard kind="fail" label="Why It Failed" title="Insufficient contrast on dark backgrounds">The thin lines and light color lose visibility on dark or image backgrounds, making the logo hard to read.</GuidanceCard>
        <GuidanceCard kind="recommend" label="Recommendation" title="Prepare a dark/reversed variant">Create a high-contrast version with darker colors or a reversed (light) variant for use on dark backgrounds and images.</GuidanceCard>
        <GuidanceCard kind="launch" label="Before You Launch" title="Export and test both variants">Prepare approved light and dark logo variants, and test them on your website, social media, and marketing materials to ensure clear visibility.</GuidanceCard>
      </div>
    </div>
  );
}

function NorthlineLogo({ iconOnly = false }: { iconOnly?: boolean }) {
  return (
    <div className={`flex items-center ${iconOnly ? "justify-center" : "gap-3"}`} aria-label="NORTHLINE ANALYTICS logo">
      <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-[11px] bg-[#1769D1] text-[34px] font-black leading-none tracking-[-0.12em] text-white">N</div>
      {!iconOnly && <div className="whitespace-nowrap text-left"><p className="text-[21px] font-bold leading-none tracking-[-0.04em] text-[#172B4D]">NORTHLINE</p><p className="mt-1 text-[8px] font-bold uppercase tracking-[0.42em] text-[#1769D1]">ANALYTICS</p></div>}
    </div>
  );
}

function AvatarCrop({ shape }: { shape: "square" | "circle" }) {
  return (
    <div className={`relative flex h-[92px] w-[92px] items-center justify-center overflow-hidden border-2 border-[#EA4E58] bg-[#F3F7FC] ${shape === "circle" ? "rounded-full" : "rounded-[10px]"}`}>
      <div className="absolute left-[-41px] flex w-[174px] items-center justify-center"><Image src="/images/examples/northline-analytics-logo.jpg" alt="NORTHLINE ANALYTICS horizontal logo in avatar crop" width={1280} height={427} className="h-[58px] w-[174px] object-cover" /></div>
      <span className="absolute bottom-1.5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-[#FFF0F0] px-2 py-0.5 text-[8px] font-bold uppercase tracking-[0.12em] text-[#C53E4A]">Cropped</span>
    </div>
  );
}

function NorthlineSocialAvatarExample() {
  return (
    <div className="grid gap-4 md:grid-cols-[1fr_auto_1.08fr_auto_1fr] md:items-stretch">
      <article className="overflow-hidden rounded-[18px] border border-[#E5E9F0] bg-[#F7FAFE]">
        <div className="px-5 pb-3 pt-5"><p className="text-[10px] font-bold uppercase tracking-[0.19em] text-[#65748B]">Original Logo</p><h3 className="mt-3 text-[18px] font-semibold tracking-tight text-[#172B4D]">NORTHLINE ANALYTICS</h3></div>
        <div className="mx-5 flex min-h-[236px] items-center justify-center rounded-[10px] bg-white px-4 py-8"><Image src="/images/examples/northline-analytics-logo.jpg" alt="NORTHLINE ANALYTICS original horizontal logo" width={1280} height={427} className="h-auto w-full max-w-[320px] object-contain" /></div>
        <div className="mx-5 border-t border-[#E5E9F0] px-0 py-4"><p className="text-[12px] text-[#8290A5]">Horizontal wordmark</p></div>
      </article>
      <FlowArrow />
      <article className="overflow-hidden rounded-[18px] border border-[#E5E9F0] bg-white">
        <div className="px-5 pb-3 pt-5"><p className="text-[10px] font-bold uppercase tracking-[0.19em] text-[#65748B]">Social Avatar Test</p><h3 className="mt-3 text-[18px] font-semibold tracking-tight text-[#172B4D]">Square / Circular Avatar</h3></div>
        <div className="mx-5 space-y-3 pb-5">
          <div className="rounded-[10px] border border-[#E5E9F0] bg-[#F7FAFE] p-3"><div className="mb-2 flex items-center justify-between"><span className="text-[10px] font-semibold text-[#65748B]">Full horizontal logo</span><span className="text-[9px] text-[#9AA6B7]">Input</span></div><div className="flex h-[42px] items-center justify-center rounded-md bg-white"><Image src="/images/examples/northline-analytics-logo.jpg" alt="NORTHLINE ANALYTICS logo input for avatar test" width={1280} height={427} className="h-[34px] w-[150px] object-contain" /></div></div>
          <div className="grid grid-cols-2 gap-3"><div className="rounded-[10px] border border-[#F1D1D4] bg-[#FFF8F8] p-2"><p className="mb-2 text-center text-[9px] font-semibold text-[#8C5A60]">Square crop</p><div className="flex justify-center"><AvatarCrop shape="square" /></div></div><div className="rounded-[10px] border border-[#F1D1D4] bg-[#FFF8F8] p-2"><p className="mb-2 text-center text-[9px] font-semibold text-[#8C5A60]">Circular crop</p><div className="flex justify-center"><AvatarCrop shape="circle" /></div></div></div>
          <div className="rounded-[10px] border border-[#BFE6CE] bg-[#F0FFF5] p-3"><div className="flex items-center justify-between"><span className="text-[10px] font-semibold text-[#32764D]">Icon-only avatar</span><span className="rounded-full bg-[#D8F8E3] px-2 py-1 text-[9px] font-bold uppercase tracking-[0.12em] text-[#267041]">Works</span></div><div className="mt-2 flex justify-center"><div className="flex h-[58px] w-[58px] items-center justify-center rounded-full bg-[#1769D1]"><span className="text-[34px] font-black leading-none tracking-[-0.12em] text-white">N</span></div></div></div>
          <div className="flex items-center gap-2 text-[11px] font-medium text-[#C45B5E]"><XCircle className="h-5 w-5 fill-[#EA4E58] text-white" />FAIL · Full logo is not usable as an avatar</div>
        </div>
      </article>
      <FlowArrow />
      <div className="space-y-4"><GuidanceCard kind="fail" label="Why It Failed" title="Wordmark is cropped or too small">The horizontal logo is too wide for a square or circular avatar. The brand text is cropped or becomes too small to recognize.</GuidanceCard><GuidanceCard kind="recommend" label="Recommendation" title="Create an icon-only avatar variant">Use the blue N icon by itself for social profiles and other square or circular avatar placements.</GuidanceCard><GuidanceCard kind="launch" label="Before You Launch" title="Export and test the N icon at platform sizes">Export an avatar version with only the blue N icon, then test it at common social platform avatar sizes.</GuidanceCard></div>
    </div>
  );
}

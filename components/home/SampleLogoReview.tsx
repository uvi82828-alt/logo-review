"use client";

import Link from "next/link";
import Image from "next/image";
import {
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
} from "lucide-react";
import { useRef, useState } from "react";
import { CompleteCheckExamples, FinalReadinessExamples } from "./LogoExamples";

export function NovaFlowMark({
  simplified = false,
  className = "",
}: {
  simplified?: boolean;
  className?: string;
}) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {!simplified && (
        <path
          d="M7.5 38C17 38 19.5 25 28 25 34 25 35 36 42 37 49 38 53 29 56.5 25"
          stroke="#F59E0B"
          strokeWidth="1.05"
          strokeLinecap="round"
          opacity=".86"
        />
      )}
      <path
        d="M14 16v28c0 6 7.2 8.1 10.6 3.2L42 19.2c3.5-5.1 9.9-3.1 9.9 2.9V48"
        stroke="currentColor"
        strokeWidth={simplified ? "8.5" : "7"}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {!simplified && (
        <>
          <path
            d="M30.4 27.1C32.7 29 34.1 32.1 36.3 34.5"
            stroke="#F59E0B"
            strokeWidth="1.05"
            strokeLinecap="round"
            opacity=".86"
          />
          <path
            d="M17.7 23.5v12.1"
            stroke="currentColor"
            strokeWidth="1.25"
            strokeLinecap="round"
            opacity=".45"
          />
        </>
      )}
    </svg>
  );
}

const dimensions = [
  [
    "Visual Clarity",
    "Good",
    "PINECREST is prominent and readable, while fine illustration details and small lettering create some visual density.",
  ],
  [
    "Composition & Balance",
    "Good",
    "The circular badge is symmetrical and stable, but the lower ribbons, compass, and curved text create a crowded secondary hierarchy.",
  ],
  [
    "Color & Contrast",
    "Strong",
    "The dark green, cream, gold, and orange palette provides clear separation and strong contrast.",
  ],
  [
    "Distinctiveness",
    "Good",
    "The layered lettering and illustrated scene add character, while the broader mountain-and-pine badge language remains familiar.",
  ],
];

type ReviewExample = {
  id: "pinecrest" | "velora" | "brewbuddy" | "naturahome" | "greenlife";
  name: string;
  type: string;
  image: string;
  alt: string;
  score: number;
  label?: "Strong" | "Good" | "Needs Attention";
  issue: string;
  improvement: string;
  accent: "pinecrest" | "velora" | "brewbuddy" | "naturahome" | "greenlife";
};

const reviewExamples: ReviewExample[] = [
  {
    id: "pinecrest",
    name: "Pinecrest",
    type: "Complex Badge",
    image: "/images/examples/pinecrest-complex-badge.png",
    alt: "Pinecrest Complex Outdoor Badge logo",
    score: 78,
    issue:
      "The supporting illustration and secondary typography are too dense around the dominant PINECREST wordmark.",
    improvement:
      "Remove some small tree/detail lines and reduce the emphasis of the lower badge text so “PINECREST” becomes the clear focal point.",
    accent: "pinecrest",
  },
  {
    id: "velora",
    name: "Velora",
    type: "Elegant Wordmark",
    image: "/images/examples/velora-beauty-studio.jpg",
    alt: "Velora Beauty Studio elegant wordmark logo",
    score: 82,
    issue:
      "The visual hierarchy between the primary wordmark, sparkle accent, and widely spaced subtitle is not fully integrated, which makes the supporting elements feel slightly detached.",
    improvement:
      "Increase the subtitle weight slightly, reduce its letter spacing by a small consistent amount, and tighten the gap beneath the wordmark so the subtitle feels anchored.",
    accent: "velora",
  },
  {
    id: "brewbuddy",
    name: "BrewBuddy",
    type: "Mascot",
    image: "/images/examples/brewbuddy-mascot-logo.jpg",
    alt: "BrewBuddy mascot logo",
    score: 84,
    issue:
      "The mascot contains enough highlights, facial details, clothing details, and outlines to compete slightly with the primary BrewBuddy wordmark.",
    improvement:
      "Remove a few minor interior lines, simplify overlapping outlines, and slightly reinforce the wordmark so BrewBuddy remains the primary focal point.",
    accent: "brewbuddy",
  },
  {
    // Verified real Free Logo Review: ana_3bca097d-db82-4a82-b38e-0520595a2ccb via logo-review-test, 2026-10-07.
    id: "naturahome",
    name: "NaturaHome",
    type: "Vertical Stacked Logo",
    image: "/images/examples/naturahome-vertical-stacked-logo.jpg",
    alt: "NaturaHome Vertical Stacked Logo",
    score: 83,
    issue: "The small tagline and interior illustration may lose clarity at reduced sizes.",
    improvement: "Create a simplified small-size emblem and remove or enlarge the tagline for compact applications.",
    accent: "naturahome",
  },
  {
    // Verified real Free Logo Review: ana_595690bc-3d7d-4465-90d4-48c4c72c4591 via logo-review-test, 2026-10-07.
    id: "greenlife",
    name: "GreenLife",
    type: "Multi-color / Gradient Logo",
    image: "/images/examples/greenlife-multicolor-gradient-logo.jpg",
    alt: "GreenLife multi-color gradient sustainability logo",
    score: 86,
    label: "Good",
    issue: "The symbol relies on common sustainability cues.",
    improvement: "Create a simplified small-size icon and test a more distinctive leaf or sun silhouette.",
    accent: "greenlife",
  },
];

const reviewSurface = {
  pinecrest: {
    card: "border-[#D9C5A7] bg-[#FBF8F2] shadow-[0_18px_50px_rgba(118,84,42,.12),0_2px_8px_rgba(24,24,27,.03)]",
    glow: "bg-[radial-gradient(circle_at_18%_12%,rgba(255,255,255,.8),transparent_34%),radial-gradient(circle_at_88%_90%,rgba(238,206,157,.18),transparent_36%)]",
    badge: "border-[#E1CFAF] bg-[#F7ECD8] text-[#79562D]",
    badgeDot: "bg-[#D2A35D]",
    image:
      "border-[#E1D5C3] bg-[radial-gradient(circle_at_50%_38%,#FFFDF9_0%,#F6EFE5_58%,#E9DED0_100%)]",
    frame: "border-[#DCCDB9]/80",
    progress: "from-[#8B765C] to-[#D2A35D]",
    focus: "focus-visible:ring-[#C89A5B]",
  },
  velora: {
    card: "border-[#E0C7CC] bg-[#FBF7F7] shadow-[0_18px_50px_rgba(145,82,94,.12),0_2px_8px_rgba(24,24,27,.03)]",
    glow: "bg-[radial-gradient(circle_at_18%_12%,rgba(255,255,255,.85),transparent_34%),radial-gradient(circle_at_88%_90%,rgba(229,191,198,.2),transparent_36%)]",
    badge: "border-[#E4C8CD] bg-[#F8E8EA] text-[#87515C]",
    badgeDot: "bg-[#C27A87]",
    image:
      "border-[#E2D2D3] bg-[radial-gradient(circle_at_50%_38%,#FFFDFB_0%,#FBF2F3_58%,#F0E2E4_100%)]",
    frame: "border-[#E0C7CC]/80",
    progress: "from-[#B56B78] to-[#D7A2A9]",
    focus: "focus-visible:ring-[#C27A87]",
  },
  brewbuddy: {
    card: "border-[#D9C5A7] bg-[#FBF8F2] shadow-[0_18px_50px_rgba(118,84,42,.12),0_2px_8px_rgba(24,24,27,.03)]",
    glow: "bg-[radial-gradient(circle_at_18%_12%,rgba(255,255,255,.8),transparent_34%),radial-gradient(circle_at_88%_90%,rgba(238,206,157,.18),transparent_36%)]",
    badge: "border-[#E1CFAF] bg-[#F7ECD8] text-[#79562D]",
    badgeDot: "bg-[#D2A35D]",
    image:
      "border-[#E1D5C3] bg-[radial-gradient(circle_at_50%_38%,#FFFDF9_0%,#F6EFE5_58%,#E9DED0_100%)]",
    frame: "border-[#DCCDB9]/80",
    progress: "from-[#C89A5B] to-[#A8783F]",
    focus: "focus-visible:ring-[#C89A5B]",
  },
  naturahome: {
    card: "border-[#D9C5A7] bg-[#FBF8F2] shadow-[0_18px_50px_rgba(118,84,42,.12),0_2px_8px_rgba(24,24,27,.03)]",
    glow: "bg-[radial-gradient(circle_at_18%_12%,rgba(255,255,255,.8),transparent_34%),radial-gradient(circle_at_88%_90%,rgba(238,206,157,.18),transparent_36%)]",
    badge: "border-[#E1CFAF] bg-[#F7ECD8] text-[#79562D]",
    badgeDot: "bg-[#6C9366]",
    image: "border-[#D7DCCF] bg-[radial-gradient(circle_at_50%_38%,#FFFDF9_0%,#F2F3EA_58%,#E3E7DB_100%)]",
    frame: "border-[#CAD3C0]/80",
    progress: "from-[#6C9366] to-[#B2A77A]",
    focus: "focus-visible:ring-[#6C9366]",
  },
  greenlife: {
    card: "border-[#C9D9B6] bg-[#F8FBF3] shadow-[0_18px_50px_rgba(71,111,55,.12),0_2px_8px_rgba(24,24,27,.03)]",
    glow: "bg-[radial-gradient(circle_at_18%_12%,rgba(255,255,255,.88),transparent_34%),radial-gradient(circle_at_88%_90%,rgba(188,220,125,.2),transparent_36%)]",
    badge: "border-[#D3E1C1] bg-[#EEF6E6] text-[#4E713E]",
    badgeDot: "bg-[#6BA34A]",
    image: "border-[#D4E0C8] bg-[radial-gradient(circle_at_50%_38%,#FFFFFF_0%,#F1F7EA_58%,#E0EBD5_100%)]",
    frame: "border-[#C8D9B9]/80",
    progress: "from-[#176B58] to-[#B8D64D]",
    focus: "focus-visible:ring-[#6BA34A]",
  },
} as const;

export default function SampleLogoReview() {
  const [activeId, setActiveId] = useState<ReviewExample["id"]>("pinecrest");
  const [isExpanded, setIsExpanded] = useState(false);
  const selectedExampleRef = useRef<HTMLButtonElement>(null);
  const active =
    reviewExamples.find((example) => example.id === activeId) ??
    reviewExamples[0];
  const surface = reviewSurface[active.accent];
  const activeIndex = reviewExamples.findIndex((example) => example.id === active.id);

  const selectExample = (example: ReviewExample) => {
    setActiveId(example.id);
    setIsExpanded(false);
    requestAnimationFrame(() => {
      selectedExampleRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "nearest",
        inline: "center",
      });
    });
  };

  const selectAdjacentExample = (direction: -1 | 1) => {
    const nextExample = reviewExamples[activeIndex + direction];
    if (nextExample) selectExample(nextExample);
  };

  return (
    <section
      className="bg-[#F7F4EE] py-16 md:py-24"
      aria-labelledby="sample-review-heading"
    >
      <div className="container mx-auto max-w-6xl">
        <div className="mx-auto mb-8 max-w-2xl text-center">
          <h2
            id="sample-review-heading"
            className="text-3xl font-bold tracking-tight text-graphite-ink md:text-4xl"
          >
            See What You&apos;ll Get
          </h2>
          <p className="mt-4 text-lg leading-7 text-muted-foreground">
            See the result first: a score, the top issue, and the next
            improvement.
          </p>
        </div>

        <div
          aria-label="Choose a logo review example"
          className="mx-auto mb-6 max-w-[1180px]"
        >
          <p className="mb-3 text-center text-[10px] font-semibold uppercase tracking-[0.18em] text-[#806F5C]">
            Choose an example
          </p>
          <div className="flex items-center gap-2 px-1 pb-2">
            <button
              type="button"
              aria-label="Previous logo review example"
              onClick={() => selectAdjacentExample(-1)}
              disabled={activeIndex <= 0}
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#E1D5C3] bg-[#FFFEFC] text-[#39322B] transition-colors hover:border-[#C89A5B] disabled:cursor-not-allowed disabled:opacity-35"
            >
              <ChevronLeft size={18} strokeWidth={1.8} aria-hidden="true" />
            </button>
            <div className="flex min-w-0 snap-x gap-3 overflow-x-auto pb-1">
            {reviewExamples.map((example) => {
              const selected = example.id === active.id;
              return (
                <button
                  key={example.id}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => selectExample(example)}
                  ref={selected ? selectedExampleRef : undefined}
                  className={`flex h-[68px] w-[188px] shrink-0 snap-start items-center gap-3 rounded-xl border px-3 text-left transition-colors ${selected ? "border-[#292725] bg-[#292725] text-white shadow-sm" : "border-[#E1D5C3] bg-[#FFFEFC] text-[#39322B] hover:border-[#C89A5B]"}`}
                >
                  <span
                    className={`flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-lg border ${selected ? "border-white/25 bg-white/10" : "border-[#E8E1D6] bg-[#F7F4EE]"}`}
                  >
                    <Image
                      src={example.image}
                      alt=""
                      width={44}
                      height={44}
                      className="h-full w-full object-contain"
                    />
                  </span>
                  <span className="min-w-0">
                    <span className="block whitespace-nowrap text-xs font-semibold">
                      {example.name}
                    </span>
                  </span>
                </button>
              );
            })}
            </div>
            <button
              type="button"
              aria-label="Next logo review example"
              onClick={() => selectAdjacentExample(1)}
              disabled={activeIndex >= reviewExamples.length - 1}
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#E1D5C3] bg-[#FFFEFC] text-[#39322B] transition-colors hover:border-[#C89A5B] disabled:cursor-not-allowed disabled:opacity-35"
            >
              <ChevronRight size={18} strokeWidth={1.8} aria-hidden="true" />
            </button>
          </div>
        </div>

        <article
          className={`relative mx-auto max-w-[1180px] overflow-hidden rounded-[26px] border p-3 sm:p-5 md:p-7 ${surface.card}`}
          aria-label={`${active.name} free logo review example`}
        >
          <div
            className={`pointer-events-none absolute inset-0 ${surface.glow}`}
            aria-hidden="true"
          />
          <div className="relative">
            <header className="flex items-center justify-between gap-4 px-1 pb-5 sm:px-2 sm:pb-6">
              <span
                className={`inline-flex min-h-10 items-center gap-2 rounded-full border px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.18em] shadow-[0_1px_2px_rgba(118,84,42,.06)] ${surface.badge}`}
              >
                <span
                  className={`flex h-4 w-4 items-center justify-center rounded-full ${surface.badgeDot} text-[11px] leading-none text-white`}
                  aria-hidden="true"
                >
                  ✦
                </span>
                Free Review Result
              </span>
              <span className="whitespace-nowrap text-[10px] font-semibold uppercase tracking-[0.2em] text-[#806F5C] sm:text-xs">
                EXAMPLE REVIEW
              </span>
            </header>
            <div className="grid items-stretch gap-6 md:grid-cols-[minmax(300px,1fr)_minmax(0,1.04fr)] md:gap-8 lg:gap-10">
              <figure className="flex min-w-0 flex-col">
                <div
                  className={`relative flex min-h-[310px] flex-1 items-center justify-center overflow-hidden rounded-[18px] border p-5 shadow-[inset_0_1px_0_rgba(255,255,255,.95)] sm:min-h-[370px] md:min-h-[400px] ${surface.image}`}
                >
                  <div
                    className={`absolute inset-4 rounded-[13px] border ${surface.frame}`}
                    aria-hidden="true"
                  />
                  <Image
                    src={active.image}
                    alt={active.alt}
                    width={720}
                    height={720}
                    className="relative z-10 max-h-full w-auto max-w-full rounded-lg object-contain mix-blend-multiply"
                  />
                </div>
                <figcaption className="mt-4 px-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#806F5C]">
                  {active.type} · {active.name}
                </figcaption>
              </figure>
              <div className="flex min-w-0 flex-col px-1 sm:px-2 md:py-1">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#806F5C]">
                      Logo score
                    </p>
                    <div className="mt-2 flex items-end gap-3">
                      <span className="font-serif text-[76px] font-medium leading-[.82] tracking-[-0.08em] text-[#292522] sm:text-[88px]">
                        {active.score}
                      </span>
                      <span className="mb-1 text-xl font-light text-[#8D8275]">
                        /100
                      </span>
                    </div>
                  </div>
                  <span className="mt-8 inline-flex shrink-0 items-center gap-2 rounded-full border border-[#D8E0D0] bg-[#EEF3EA] px-3.5 py-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#456446]">
                    <span
                      className="h-2 w-2 rounded-full bg-[#6C9366]"
                      aria-hidden="true"
                    />
                    {active.label ?? "Good"}
                  </span>
                </div>
                <div
                  className="mt-6 h-2 w-full overflow-hidden rounded-full bg-[#E4DED6]"
                  role="progressbar"
                  aria-label={`${active.name} logo review score`}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-valuenow={active.score}
                >
                  <div
                    className={`h-full rounded-full bg-gradient-to-r ${surface.progress}`}
                    style={{ width: `${active.score}%` }}
                  />
                </div>
                <div
                  className="my-6 h-px w-full bg-[#DED3C5]"
                  aria-hidden="true"
                />
                <div className="flex gap-3">
                  <span
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#E9C9BE] bg-[#F9E8E2] text-sm text-[#A65F4F]"
                    aria-hidden="true"
                  >
                    !
                  </span>
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#806F5C]">
                      Top issue
                    </p>
                    <p className="mt-2 max-w-xl font-serif text-[17px] leading-7 text-[#39322B]">
                      {active.issue}
                    </p>
                  </div>
                </div>
                <div className="mt-6 rounded-[15px] border border-[#E8D8B9] bg-[#FFF6E5] px-4 py-4 sm:px-5">
                  <div className="flex gap-3">
                    <span
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#E5C98D] bg-[#FBEAC7] text-base text-[#A77832]"
                      aria-hidden="true"
                    >
                      ✧
                    </span>
                    <div>
                      <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#85632F]">
                        How to improve
                      </p>
                      <p className="mt-2 font-serif text-[16px] leading-6 text-[#4A3B2B]">
                        {active.improvement}
                      </p>
                    </div>
                  </div>
                </div>
                {active.id === "pinecrest" ? (
                  <button
                    type="button"
                    aria-expanded={isExpanded}
                    aria-controls="sample-free-review-details"
                    onClick={() => setIsExpanded((expanded) => !expanded)}
                    className={`mt-6 inline-flex min-h-14 w-full items-center justify-center gap-3 rounded-full bg-[#292725] px-6 py-4 text-center font-serif text-base text-white shadow-[0_8px_18px_rgba(41,39,37,.16)] transition-transform hover:-translate-y-0.5 hover:bg-[#171615] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 ${surface.focus}`}
                  >
                    {isExpanded
                      ? "Hide Full Free Review"
                      : "View Full Free Review"}
                    {isExpanded ? (
                      <ChevronUp aria-hidden="true" className="h-5 w-5" />
                    ) : (
                      <ChevronDown aria-hidden="true" className="h-5 w-5" />
                    )}
                  </button>
                ) : (
                  <Link
                    href="/logo-review-examples"
                    className={`mt-6 inline-flex min-h-14 w-full items-center justify-center gap-3 rounded-full bg-[#292725] px-6 py-4 text-center font-serif text-base text-white shadow-[0_8px_18px_rgba(41,39,37,.16)] transition-transform hover:-translate-y-0.5 hover:bg-[#171615] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 ${surface.focus}`}
                  >
                    {active.id === "naturahome" || active.id === "greenlife" ? "View Full Free Review" : "View Full Review"}{" "}
                    <span aria-hidden="true" className="text-xl leading-none">
                      →
                    </span>
                  </Link>
                )}
              </div>
            </div>
          </div>
          {active.id === "pinecrest" && isExpanded && (
            <div
              id="sample-free-review-details"
              className="relative mt-8 space-y-8 border-t border-[#DCCDB9] pt-8"
            >
              {" "}
              <section aria-labelledby="sample-dimensions-heading">
                <div className="flex items-baseline gap-3">
                  <span className="text-xs font-medium text-[#D97706]">01</span>
                  <h3
                    id="sample-dimensions-heading"
                    className="text-xs font-semibold uppercase tracking-[0.12em] text-zinc-500"
                  >
                    Four Design Dimensions
                  </h3>
                </div>
                <div className="mt-4 grid gap-x-6 gap-y-4 sm:grid-cols-2">
                  {dimensions.map(([name, status, summary]) => (
                    <article
                      key={name}
                      className="border-t border-[#E8E1D6] pt-3"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <h4 className="text-sm font-semibold text-[#18181B]">
                          {name}
                        </h4>
                        <span
                          className={`shrink-0 rounded-full px-2 py-1 text-[9px] font-semibold uppercase tracking-[0.08em] ${status === "Good" || status === "Strong" ? "bg-[#ECFDF3] text-[#166534]" : "bg-[#FFF7E6] text-[#B45309]"}`}
                        >
                          {status}
                        </span>
                      </div>
                      <p className="mt-2 text-xs leading-5 text-zinc-600">
                        {summary}
                      </p>
                    </article>
                  ))}
                </div>
              </section>
              <section
                aria-labelledby="sample-issue-heading"
                className="rounded-2xl border border-[#F1E6D3] bg-[#FFF9ED] px-5 py-5 sm:px-7"
              >
                <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#B45309]">
                  02 — Priority
                </p>
                <h3
                  id="sample-issue-heading"
                  className="mt-2 text-xl font-semibold tracking-tight text-[#18181B]"
                >
                  Top Issue
                </h3>
                <p className="mt-3 text-base leading-7 text-zinc-700">
                  The supporting illustration and secondary typography are too
                  dense around the dominant PINECREST wordmark, weakening visual
                  simplicity.
                </p>
              </section>
              <section aria-labelledby="sample-actions-heading">
                <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-zinc-500">
                  03 — Design actions
                </p>
                <h3
                  id="sample-actions-heading"
                  className="mt-2 text-2xl font-semibold tracking-tight text-[#18181B]"
                >
                  Actionable Suggestions
                </h3>
                <div className="mt-4 divide-y divide-[#E8E1D6] border-y border-[#E8E1D6]">
                  <div className="py-4">
                    <p className="text-sm font-semibold text-[#18181B]">
                      What to change
                    </p>
                    <p className="mt-2 text-sm leading-6 text-zinc-700">
                      Reduce distant trees, mountain texture, shoreline
                      highlights, and minor decorative strokes in the lower
                      badge area.
                    </p>
                    <p className="mt-3 text-sm font-semibold text-[#18181B]">
                      Expected result
                    </p>
                    <p className="mt-2 text-sm leading-6 text-zinc-700">
                      The PINECREST wordmark will command attention more
                      decisively while the outdoor character remains intact.
                    </p>
                  </div>
                </div>
              </section>
              <section
                aria-labelledby="sample-risks-heading"
                className="border-t border-[#E8E1D6] pt-8"
              >
                <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-zinc-500">
                  04 — Before launch
                </p>
                <h3
                  id="sample-risks-heading"
                  className="mt-2 text-2xl font-semibold tracking-tight text-[#18181B]"
                >
                  Potential Real-world Risks
                </h3>
                <p className="mt-3 text-sm leading-6 text-zinc-600">
                  These are cautious signals inferred from the design. They have
                  not been verified in actual applications.
                </p>
                <ul className="mt-4 space-y-2 text-sm text-zinc-700">
                  <li>
                    <Check
                      aria-hidden="true"
                      className="mr-2 inline h-4 w-4 text-[#D97706]"
                    />
                    Fine details may merge at small sizes.
                  </li>
                  <li>
                    <Check
                      aria-hidden="true"
                      className="mr-2 inline h-4 w-4 text-[#D97706]"
                    />
                    The mark may need contrast variants for different
                    backgrounds.
                  </li>
                </ul>
              </section>
            </div>
          )}
        </article>

        <div className="mt-8 text-center">
          <Link
            href="/#logo-review"
            className="inline-flex min-h-12 items-center justify-center rounded-xl bg-[#18181B] px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-[#27272A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FBBF24] focus-visible:ring-offset-2"
          >
            Try Free Logo Review{" "}
            <span aria-hidden="true" className="ml-2 text-[#FBBF24]">
              →
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}

export function RealWorldFailureExamples() {
  const examples = [
    {
      test: "Small Size",
      brand: "Pinecrest",
      image: "/images/examples/pinecrest-complex-badge.png",
      alt: "Pinecrest full logo",
      status: "FAIL",
      issue: "Fine text disappears at favicon size.",
      kind: "favicon",
    },
    {
      test: "Social Avatar",
      brand: "BrewBuddy",
      image: "/images/examples/brewbuddy-mascot-logo.jpg",
      alt: "BrewBuddy full logo",
      status: "FAIL",
      issue: "The full wordmark no longer fits.",
      kind: "avatar",
    },
    {
      test: "Mobile Header",
      brand: "NaturaHome",
      image: "/images/examples/naturahome-vertical-stacked-logo.jpg",
      alt: "NaturaHome full logo",
      status: "WARNING",
      issue: "The stacked layout becomes too small.",
      kind: "header",
    },
  ] as const;
  return (
    <section
      className="bg-[#FCFBF9] py-16 md:py-20"
      aria-labelledby="failure-examples-heading"
    >
      <div className="container mx-auto max-w-6xl">
        <div className="mb-10 max-w-3xl">
          <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#D97706]">
            Real-world evidence
          </p>
          <h2
            id="failure-examples-heading"
            className="mt-3 text-3xl font-bold tracking-tight text-[#18181B] md:text-4xl"
          >
            A good-looking logo can still fail in real-world use.
          </h2>
          <p className="mt-5 max-w-2xl text-base leading-7 text-zinc-600 md:text-lg">
            A free review can spot potential issues. Complete Logo Check verifies
            what actually breaks.
          </p>
        </div>
        <div className="-mx-4 flex snap-x snap-mandatory gap-5 overflow-x-auto px-4 pb-4 [scrollbar-width:none] [-ms-overflow-style:none] md:mx-0 md:grid md:grid-cols-3 md:overflow-visible md:px-0 md:pb-0">
          {examples.map((example) => (
            <article
              key={example.test}
              className="min-w-[87%] basis-[87%] shrink-0 snap-start overflow-hidden rounded-2xl border border-[#E8E1D6] border-t-2 border-t-[#D97706] bg-white shadow-[0_10px_30px_rgba(41,39,37,.06)] md:min-w-0 md:basis-auto"
            >
              <div className="flex items-start justify-between gap-4 px-5 pt-5">
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#806F5C]">
                    Case type
                  </p>
                  <h3 className="mt-1 text-lg font-semibold tracking-tight text-[#18181B]">
                    {example.test}
                  </h3>
                  <p className="mt-1 text-sm text-zinc-500">{example.brand}</p>
                </div>
                <span
                  className={`whitespace-nowrap rounded-full px-2.5 py-1 text-[10px] font-bold tracking-[0.12em] ${example.status === "FAIL" ? "bg-[#FEE2E2] text-[#B42318]" : "bg-[#FEF3C7] text-[#A16207]"}`}
                >
                  {example.status}
                </span>
              </div>
              <div className="px-5 pt-5">
                <FailureScenarioPreview
                  kind={example.kind}
                  image={example.image}
                  alt={example.alt}
                />
              </div>
              <p className="min-h-[70px] px-5 pb-5 pt-4 text-sm leading-6 text-zinc-600">
                {example.issue}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function FailureScenarioPreview({
  kind,
  image,
  alt,
}: {
  kind: "favicon" | "avatar" | "header";
  image: string;
  alt: string;
}) {
  return (
    <div className="flex h-[250px] items-center gap-3 rounded-xl border border-[#E8E1D6] bg-[#F7F4EE] p-3">
      <div className="flex min-w-0 flex-1 flex-col items-center gap-2">
        <span className="whitespace-nowrap text-[10px] font-semibold uppercase tracking-[0.12em] text-[#806F5C]">
          Full logo
        </span>
        <div className="flex h-[196px] w-full items-center justify-center overflow-hidden rounded-lg border border-[#E1D5C3] bg-white p-2">
          <Image
            src={image}
            alt={alt}
            width={240}
            height={180}
            className="max-h-full w-full object-contain"
          />
        </div>
      </div>
      <span className="shrink-0 text-xl text-[#D97706]" aria-hidden="true">
        →
      </span>
      <div className="flex min-w-0 flex-1 flex-col items-center gap-2">
        <span className="whitespace-nowrap text-[10px] font-semibold uppercase tracking-[0.12em] text-[#806F5C]">
          Scenario preview
        </span>
        {kind === "favicon" && (
          <div className="relative flex h-[196px] w-full flex-col items-center justify-center gap-2 rounded-lg border-2 border-dashed border-[#E1D5C3] bg-white">
            <span className="absolute right-2 top-2 rounded bg-[#FEE2E2] px-1.5 py-1 text-[9px] font-bold tracking-[0.08em] text-[#B42318]">
              TOO SMALL
            </span>
            <span className="flex h-16 w-16 items-center justify-center rounded-[14px] border-2 border-[#B42318] bg-[#F5F5F4] shadow-sm">
              <Image
                src={image}
                alt=""
                width={16}
                height={16}
                className="h-4 w-4 object-contain"
              />
            </span>
            <span className="text-[11px] font-bold tracking-[0.12em] text-[#B42318]">
              16PX FAVICON
            </span>
          </div>
        )}
        {kind === "avatar" && (
          <div className="relative flex h-[196px] w-full flex-col items-center justify-center gap-2 rounded-lg border-2 border-dashed border-[#E1D5C3] bg-white">
            <span className="absolute right-2 top-2 rounded bg-[#FEE2E2] px-1.5 py-1 text-[9px] font-bold tracking-[0.08em] text-[#B42318]">
              CROPPED
            </span>
            <span className="flex h-32 w-32 items-center justify-center overflow-hidden rounded-full border-2 border-[#B42318] bg-[#F7F4EE]">
              <Image
                src={image}
                alt=""
                width={128}
                height={128}
                className="h-40 w-40 max-w-none object-cover"
              />
            </span>
            <span className="text-[11px] font-bold tracking-[0.12em] text-[#B42318]">
              CIRCULAR AVATAR
            </span>
          </div>
        )}
        {kind === "header" && (
          <div className="relative flex h-[196px] w-full flex-col items-center justify-center gap-2 rounded-lg border-2 border-dashed border-[#E1D5C3] bg-white px-2">
            <span className="absolute right-2 top-2 rounded bg-[#FEF3C7] px-1.5 py-1 text-[9px] font-bold tracking-[0.08em] text-[#A16207]">
              TOO SMALL
            </span>
            <div className="flex h-16 w-full items-center justify-center overflow-hidden border-y-2 border-[#A16207] bg-[#FCFBF9]">
              <Image
                src={image}
                alt=""
                width={150}
                height={56}
                className="max-h-14 w-auto max-w-full object-contain"
              />
            </div>
            <span className="text-[11px] font-bold tracking-[0.12em] text-[#A16207]">
              390×64 MOBILE HEADER
            </span>
          </div>
        )}
      </div>
    </div>
  );
}

const readinessChecks = [
  ["Small Size", "tiny"],
  ["Background", "background"],
  ["Grayscale", "grayscale"],
  ["Social Avatar", "avatar"],
  ["Website Header", "header"],
  ["File Readiness", "file"],
] as const;

function CheckPreview({ kind }: { kind: (typeof readinessChecks)[number][1] }) {
  if (kind === "tiny")
    return (
      <div className="flex h-20 items-center justify-center bg-white">
        <NovaFlowMark simplified className="h-4 w-4 text-[#18181B]" />
      </div>
    );
  if (kind === "background")
    return (
      <div className="flex h-20 items-center justify-center bg-[#292524]">
        <NovaFlowMark simplified className="h-12 w-12 text-white" />
      </div>
    );
  if (kind === "grayscale")
    return (
      <div className="flex h-20 items-center justify-center bg-[#E7E5E4] grayscale">
        <NovaFlowMark className="h-12 w-12 text-[#18181B]" />
      </div>
    );
  if (kind === "avatar")
    return (
      <div className="flex h-20 items-center justify-center bg-[#F4F1EA]">
        <div className="flex h-14 w-14 items-center justify-center overflow-hidden rounded-full border border-[#D97706] bg-white">
          <NovaFlowMark className="h-16 w-16 shrink-0 text-[#18181B]" />
        </div>
      </div>
    );
  if (kind === "header")
    return (
      <div className="flex h-20 items-center gap-2 bg-white px-3">
        <NovaFlowMark simplified className="h-8 w-8 shrink-0 text-[#18181B]" />
        <span className="text-[10px] font-semibold text-[#18181B]">
          NOVA FLOW
        </span>
      </div>
    );
  return (
    <div className="flex h-20 items-center justify-center gap-2 bg-[#F7F4EE] text-xs font-semibold text-[#18181B]">
      <span className="rounded border border-[#18181B] px-2 py-1">SVG</span>
      <span className="rounded border border-[#A8A29E] px-2 py-1 text-zinc-500">
        PNG
      </span>
    </div>
  );
}

export function CompleteCheckPreview() {
  return (
    <section
      id="complete-logo-check"
      className="bg-[#18181B] py-16 text-white md:py-20"
      aria-labelledby="complete-check-preview-heading"
    >
      <div className="container mx-auto max-w-6xl">
        <div className="mx-auto max-w-4xl">
          <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#FBBF24]">
            Complete Logo Check
          </p>
          <h2
            id="complete-check-preview-heading"
            className="mt-4 text-3xl font-semibold leading-tight tracking-tight md:text-5xl"
          >
            Know exactly what to fix before you launch.
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-7 text-zinc-300">
            A final readiness result, the problems that matter, and the exact
            variants or files still needed.
          </p>
          <div className="mt-10 rounded-2xl border border-white/15 bg-white/[0.06] p-4 sm:p-7">
            <div className="rounded-xl border border-[#FBBF24]/40 bg-[#FFFEFC] p-5 text-[#18181B] sm:p-8">
              <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#B45309]">
                Logo Readiness
              </p>
              <div className="mt-2 flex flex-wrap items-end gap-3">
                <h3 className="text-3xl font-semibold tracking-tight">
                  Ready with warnings
                </h3>
                <span className="mb-1 rounded-full bg-[#FFF7E6] px-2 py-1 text-[9px] font-semibold uppercase tracking-[0.1em] text-[#B45309]">
                  Review before launch
                </span>
              </div>
              <div className="mt-5 grid gap-x-5 gap-y-2 sm:grid-cols-2">
                {[
                  ["Small Size", "pass"],
                  ["Background", "pass"],
                  ["Grayscale", "pass"],
                  ["Social Avatar", "warning"],
                  ["Website Header", "pass"],
                  ["File Readiness", "warning"],
                ].map(([label, status]) => (
                  <div
                    key={label}
                    className="flex items-center gap-2 text-sm text-zinc-700"
                  >
                    <span
                      aria-hidden="true"
                      className={`flex h-5 w-5 items-center justify-center rounded-full text-xs font-bold ${status === "pass" ? "bg-[#ECFDF3] text-[#166534]" : "bg-[#FFF7E6] text-[#B45309]"}`}
                    >
                      {status === "pass" ? "✓" : "!"}
                    </span>
                    <span>{label}</span>
                  </div>
                ))}
              </div>
              <div className="mt-7 grid gap-4 border-t border-[#E8E1D6] pt-6 sm:grid-cols-2">
                <div className="rounded-xl border border-[#F3D38A] bg-[#FFFBEB] p-4">
                  <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#B45309]">
                    Before You Launch
                  </p>
                  <ul className="mt-3 space-y-2 text-sm font-semibold leading-6 text-[#18181B]">
                    <li className="flex gap-2"><span aria-hidden="true" className="text-[#B45309]">•</span><span>Create an icon-only social avatar</span></li>
                    <li className="flex gap-2"><span aria-hidden="true" className="text-[#B45309]">•</span><span>Remove the tagline from the compact header</span></li>
                  </ul>
                </div>
                <div className="rounded-xl border border-[#D7DEE8] bg-[#F8FAFC] p-4">
                  <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#475569]">
                    What You Still Need
                  </p>
                  <ul className="mt-3 space-y-2 text-sm font-semibold leading-6 text-[#18181B]">
                    <li className="flex gap-2"><span aria-hidden="true" className="text-[#475569]">•</span><span>Social avatar variant</span></li>
                    <li className="flex gap-2"><span aria-hidden="true" className="text-[#475569]">•</span><span>SVG master</span></li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
          <div className="mt-6 rounded-2xl border border-[#FBBF24]/35 bg-[#241F12] px-5 py-5 text-center sm:flex sm:items-center sm:justify-between sm:gap-5 sm:px-6">
            <div className="text-left">
              <p className="text-base font-semibold text-white">Ready to verify your logo?</p>
              <p className="mt-1 text-xs text-zinc-400">6 real-world checks · One-time payment</p>
            </div>
            <Link
              href="/tools/file-resolution-readiness"
              className="mt-4 inline-flex min-h-12 w-full items-center justify-center rounded-xl bg-[#FBBF24] px-5 py-3 text-sm font-bold text-[#18181B] transition duration-150 hover:bg-[#FCD34D] active:scale-[0.98] active:bg-[#F59E0B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FBBF24] focus-visible:ring-offset-2 focus-visible:ring-offset-[#241F12] sm:mt-0 sm:w-auto"
            >
              Run Complete Logo Check
              <span aria-hidden="true" className="ml-2">→</span>
            </Link>
          </div>
          <CompleteCheckExamples />
          <FinalReadinessExamples />
        </div>
      </div>
    </section>
  );
}

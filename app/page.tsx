'use client';

import Link from 'next/link';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { LogoAnalysisFlow } from '@/components/logo-analysis-flow';
import SampleLogoReview, { CompleteCheckPreview, RealWorldFailureExamples } from '@/components/home/SampleLogoReview';

import { PricingCards } from '@/app/pricing/pricing-cards';
import { CheckCircle2, ChevronDown, ChevronUp } from 'lucide-react';
import { useState } from 'react';
import { analytics } from '@/lib/analytics';

export default function HomePage() {
  const [openFAQ, setOpenFAQ] = useState<number | null>(null);


  const faqs = [
    { question: 'Is the free Logo Review really free?', answer: 'Yes. Upload a JPG, PNG, or SVG and get a concise first impression without registration.' },
    { question: 'What does Complete Logo Check add?', answer: 'It tests real-world readiness across small size, backgrounds, grayscale, social avatars, website headers, and file readiness—then shows what to fix before launch.' },
    { question: 'Do I need an account?', answer: 'No account is required for the free review. An account is needed to purchase and save a Complete Logo Check.' },
    { question: 'What file formats are supported?', answer: 'JPG, PNG, and SVG files up to 5MB are supported.' },
    { question: 'How long does a review take?', answer: 'Most reviews complete in under 30 seconds.' },
  ];

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      
      <main className="flex-1">
        {/* Hero Section with Tool Preview */}
        <section className="relative overflow-hidden bg-[#FCFBF9]">
          <div aria-hidden="true" className="pointer-events-none absolute right-[-8rem] top-[33rem] z-0 h-[19rem] w-[19rem] rounded-full blur-3xl lg:right-[8%] lg:top-16 lg:h-[31rem] lg:w-[31rem]" style={{ backgroundColor: 'rgba(217, 119, 6, 0.12)' }} />
          <div className="container relative z-10 py-4 md:py-24">
            <div className="grid gap-4 md:gap-12 lg:grid-cols-2 lg:gap-16">
              {/* Left: Value Proposition */}
              <div className="order-2 flex flex-col justify-center lg:order-1">
                <h1 className="mb-6 text-4xl font-bold leading-tight tracking-tight text-graphite-ink md:text-5xl lg:text-6xl">
                  Get a Free AI Logo Review in 30 Seconds
                </h1>
                <p className="mb-8 text-lg text-muted-foreground md:text-xl">
                  Get an overall score, key issues, and clear recommendations for your logo in about 30 seconds.
                </p>
                <Link href="/logo-checker" className="mb-6 inline-flex min-h-11 w-fit items-center justify-center rounded-xl bg-[#18181B] px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-[#27272A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FBBF24] focus-visible:ring-offset-2">
                  Try the Logo Checker <span aria-hidden="true" className="ml-2 text-[#FBBF24]">→</span>
                </Link>
                <div className="flex flex-wrap gap-4">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <CheckCircle2 className="h-5 w-5 text-success-green" />
                    <span>40 Credits per month</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <CheckCircle2 className="h-5 w-5 text-success-green" />
                    <span>No registration required</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <CheckCircle2 className="h-5 w-5 text-success-green" />
                    <span>Expert design recommendations</span>
                  </div>
                </div>
              </div>

              {/* Right: Upload Tool Preview */}
              <div id="logo-review" className="order-1 flex flex-col scroll-mt-24 lg:order-2">
                <LogoAnalysisFlow />
              </div>
            </div>
          </div>
        </section>

        <section className="bg-white py-12 md:py-16" aria-labelledby="logo-analysis-results-heading">
          <div className="container mx-auto max-w-5xl">
            <div className="mx-auto max-w-3xl">
              <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#D97706]">Logo analysis · reading a review</p>
              <h2 id="logo-analysis-results-heading" className="mt-3 text-3xl font-bold tracking-tight text-graphite-ink md:text-4xl">Start with the logo analysis results shown on the page</h2>
              <p className="mt-4 text-base leading-7 text-zinc-600">Read the overall score as a summary, then look at the displayed strengths, issues, and recommendations. Use those visible findings to decide what deserves a closer look for your intended use.</p>

              <h3 className="mt-8 text-xl font-semibold tracking-tight text-[#18181B]">Fictional example: choose a next step from the result</h3>
              <p className="mt-3 text-sm leading-6 text-zinc-600"><strong>Fictional demonstration, not a real review:</strong> if a result shown on the page notes that supporting details feel crowded around a wordmark, you could try simplifying a few details and then compare the revised design with the same concern in mind. This illustrates how to respond to that displayed observation; it does not report a new check or result.</p>

              <h3 className="mt-8 text-xl font-semibold tracking-tight text-[#18181B]">Demo boundary: not a customer testimonial or an unshown check</h3>
              <p className="mt-3 text-sm leading-6 text-zinc-600">This fictional demonstration is not a customer review or testimonial. It explains only the kind of result actually displayed on this page and does not imply that any unshown or unverified checks were performed.</p>

              <h3 className="mt-8 text-xl font-semibold tracking-tight text-[#18181B]">Return to the tool and review your own logo</h3>
              <p className="mt-3 text-sm leading-6 text-zinc-600">Upload your logo to see its own review results and consider the displayed findings in your brand context.</p>
              <Link href="#logo-review" className="mt-5 inline-flex min-h-11 items-center justify-center rounded-xl bg-[#18181B] px-5 py-3 text-sm font-bold text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FBBF24] focus-visible:ring-offset-2">Review your logo <span aria-hidden="true" className="ml-2 text-[#FBBF24]">→</span></Link>
            </div>
          </div>
        </section>

        <section className="bg-white py-12 md:py-16" aria-labelledby="logo-background-grayscale-heading">
          <div className="container mx-auto max-w-5xl">
            <div className="mx-auto max-w-3xl">
              <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#D97706]">Logo review · background and grayscale tests</p>
              <h2 id="logo-background-grayscale-heading" className="mt-3 text-3xl font-bold tracking-tight text-graphite-ink md:text-4xl">What a logo background test shows</h2>
              <p className="mt-4 text-base leading-7 text-zinc-600">Complete Logo Check places a transparent logo on four preview surfaces: white, light neutral, mid-gray, and dark. Its local visibility check reports a status for each surface; an optional AI review can add observations about clarity, lettering, symbol separation, visible edges, colors, and whether a reversed variant may be needed. A logo with a fixed image background may be skipped because the logo cannot be reliably separated automatically.</p>

              <h3 className="mt-8 text-xl font-semibold tracking-tight text-[#18181B]">Light and dark background examples</h3>
              <p className="mt-3 text-sm leading-6 text-zinc-600">The existing MARÉA example shows the mark working on a light surface and losing visibility on a dark one. This illustrates why the same artwork can have different results across surfaces; it is an example, not a claim that every logo will receive that outcome.</p>

              <h3 className="mt-8 text-xl font-semibold tracking-tight text-[#18181B]">How to understand a logo grayscale test result</h3>
              <p className="mt-3 text-sm leading-6 text-zinc-600">The grayscale check compares the original with a grayscale version and evaluates icon recognition, wordmark readability, and internal detail contrast. PASS means these remain clear; WARNING means the logo is recognizable but some detail loses contrast; FAIL means the icon or wordmark becomes materially unreadable or key structure disappears. These statuses describe this visual check, not print suitability or overall design quality.</p>

              <h3 className="mt-8 text-xl font-semibold tracking-tight text-[#18181B]">Turn a finding into a next step</h3>
              <p className="mt-3 text-sm leading-6 text-zinc-600">Use the specific surface or grayscale finding to decide what to review: for example, compare a surface-specific light or reversed variant on the affected background, or strengthen separation where grayscale details merge. Export and review the revised artwork in the same scenario; treat the result as evidence for your decision, not an automatic redesign.</p>

              <h3 className="mt-8 text-xl font-semibold tracking-tight text-[#18181B]">Return to the homepage to upload and check</h3>
              <p className="mt-3 text-sm leading-6 text-zinc-600">Use the AI Logo Review for design feedback and revision ideas. For the existing background and grayscale checks alongside the other real-world checks, choose Complete Logo Check.</p>
              <div className="mt-5 flex flex-wrap gap-3">
                <Link href="#logo-review" className="inline-flex min-h-11 items-center justify-center rounded-xl bg-[#18181B] px-5 py-3 text-sm font-bold text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FBBF24] focus-visible:ring-offset-2">Upload for AI Logo Review <span aria-hidden="true" className="ml-2 text-[#FBBF24]">→</span></Link>
                <Link href="/tools/file-resolution-readiness" className="inline-flex min-h-11 items-center justify-center rounded-xl border border-[#18181B] px-5 py-3 text-sm font-bold text-[#18181B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D97706] focus-visible:ring-offset-2">Run Complete Logo Check <span aria-hidden="true" className="ml-2">→</span></Link>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-white py-16 md:py-20" aria-labelledby="logo-scenarios-heading">
          <div className="container mx-auto max-w-5xl">
            <div className="mx-auto mb-10 max-w-3xl text-center">
              <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#D97706]">Logo checks for real work</p>
              <h2 id="logo-scenarios-heading" className="mt-3 text-3xl font-bold tracking-tight text-graphite-ink md:text-4xl">Choose a logo review for the task at hand</h2>
              <p className="mt-3 text-base leading-7 text-zinc-600">Use the AI Logo Review to discuss design feedback and revision priorities; use the real-world checks to inspect practical placements and file readiness before a decision.</p>
            </div>
            <div className="grid gap-5 md:grid-cols-3">
              <article className="rounded-2xl border border-[#E8E1D6] bg-[#FFFEFC] p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#B45309]">01 · Client revisions</p>
                <h3 className="mt-3 text-xl font-semibold tracking-tight text-[#18181B]">Give a client clear logo revision feedback</h3>
                <p className="mt-3 text-sm leading-6 text-zinc-600">When a client asks for revisions, use the AI Logo Review to assess clarity, composition, color, typography, and distinctiveness. Discuss the findings against the brief, separate observed issues from personal preference, and agree on the most useful changes to try.</p>
                <Link href="/logo-checker" className="mt-5 inline-flex min-h-11 items-center font-semibold text-[#B45309] underline underline-offset-4">Upload a logo for a review <span aria-hidden="true" className="ml-2">→</span></Link>
              </article>
              <article className="rounded-2xl border border-[#E8E1D6] bg-[#FFFEFC] p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#B45309]">02 · Before buying or printing</p>
                <h3 className="mt-3 text-xl font-semibold tracking-tight text-[#18181B]">Check a logo before you buy or print</h3>
                <p className="mt-3 text-sm leading-6 text-zinc-600">Before approving a purchase or print run, use the real-world checks to inspect small-size legibility, backgrounds, grayscale, and file readiness. These checks help flag issues to resolve before production; confirm final print specifications with your printer.</p>
                <Link href="/tools/file-resolution-readiness" className="mt-5 inline-flex min-h-11 items-center font-semibold text-[#B45309] underline underline-offset-4">Open the existing readiness check <span aria-hidden="true" className="ml-2">→</span></Link>
              </article>
              <article className="rounded-2xl border border-[#E8E1D6] bg-[#FFFEFC] p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#B45309]">03 · Taking over an existing brand</p>
                <h3 className="mt-3 text-xl font-semibold tracking-tight text-[#18181B]">Review a logo when you inherit an older brand</h3>
                <p className="mt-3 text-sm leading-6 text-zinc-600">When taking over an older brand, use brand logo analysis to review clarity, scalability, color, typography, accessibility, uniqueness, and competitor differentiation. Then use the AI Logo Review for focused design feedback, or real-world checks to see how the current mark performs in practical placements.</p>
                <Link href="/tools/brand-logo-analysis" className="mt-5 inline-flex min-h-11 items-center font-semibold text-[#B45309] underline underline-offset-4">Open brand logo analysis <span aria-hidden="true" className="ml-2">→</span></Link>
              </article>
            </div>
            <div className="mt-8 border-t border-[#E8E1D6] pt-6 text-center">
              <p className="mx-auto max-w-2xl text-sm leading-6 text-zinc-600">The homepage review is a quick AI design assessment for feedback and revision discussions. For checks across small sizes, backgrounds, grayscale, avatars, headers, and file readiness, use the existing real-world readiness tool.</p>
              <div className="mt-4 flex flex-wrap justify-center gap-3">
                <Link href="/logo-checker" className="inline-flex min-h-12 items-center justify-center rounded-xl bg-[#18181B] px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-[#27272A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FBBF24] focus-visible:ring-offset-2">Use the AI Logo Review <span aria-hidden="true" className="ml-2 text-[#FBBF24]">→</span></Link>
                <Link href="/tools/file-resolution-readiness" className="inline-flex min-h-12 items-center justify-center rounded-xl border border-[#18181B] px-6 py-3 text-sm font-bold text-[#18181B] transition-colors hover:bg-[#F7F4EE] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D97706] focus-visible:ring-offset-2">Run real-world checks <span aria-hidden="true" className="ml-2">→</span></Link>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-[#F7F4EE] py-16 md:py-20" aria-labelledby="logo-tester-workflow-heading">
          <div className="container mx-auto max-w-5xl">
            <div className="mx-auto mb-10 max-w-3xl text-center">
              <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#D97706]">A practical logo tester workflow</p>
              <h2 id="logo-tester-workflow-heading" className="mt-3 text-3xl font-bold tracking-tight text-graphite-ink md:text-4xl">Test your logo, understand the review, and choose what to change</h2>
              <p className="mt-3 text-base leading-7 text-zinc-600">Use the existing AI Logo Review as a structured first pass. Treat its findings as input for your design judgment and brand context.</p>
            </div>
            <ol className="grid gap-6 md:grid-cols-3">
              <li className="border-t border-[#DCD8D0] pt-5">
                <p className="text-xs font-semibold tracking-[0.12em] text-[#D97706]">01 · Submit your logo</p>
                <h3 className="mt-3 text-xl font-semibold tracking-tight text-[#18181B]">Upload the mark you want to test</h3>
                <p className="mt-3 text-sm leading-6 text-zinc-600">Submit a JPG, PNG, or SVG in the online review tool. Start with the version you are considering and the intended use in mind.</p>
              </li>
              <li className="border-t border-[#DCD8D0] pt-5">
                <p className="text-xs font-semibold tracking-[0.12em] text-[#D97706]">02 · Understand the score and findings</p>
                <h3 className="mt-3 text-xl font-semibold tracking-tight text-[#18181B]">Read the evidence behind the result</h3>
                <p className="mt-3 text-sm leading-6 text-zinc-600">Use the overall score as a summary, then review the reported strengths, potential issues, and recommendations across clarity, composition, color, and distinctiveness. Check which observations matter for your brief rather than treating a score as a verdict.</p>
              </li>
              <li className="border-t border-[#DCD8D0] pt-5">
                <p className="text-xs font-semibold tracking-[0.12em] text-[#D97706]">03 · Set revision priorities</p>
                <h3 className="mt-3 text-xl font-semibold tracking-tight text-[#18181B]">Choose the most useful next change</h3>
                <p className="mt-3 text-sm leading-6 text-zinc-600">Start with issues that affect recognition or clarity in the logo’s intended use. Separate actionable findings from subjective preferences, choose a focused change to try, and review the revised mark against the same goals.</p>
              </li>
            </ol>
            <div className="mt-8 border-t border-[#DCD8D0] pt-6 text-center">
              <p className="mx-auto max-w-2xl text-sm leading-6 text-zinc-600">Ready to submit a mark and work through its score and findings? Return to the existing online AI Logo Review.</p>
              <Link href="/logo-checker" className="mt-4 inline-flex min-h-12 items-center justify-center rounded-xl bg-[#18181B] px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-[#27272A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FBBF24] focus-visible:ring-offset-2">Open the online Logo Checker <span aria-hidden="true" className="ml-2 text-[#FBBF24]">→</span></Link>
            </div>
          </div>
        </section>

        <SampleLogoReview />
        <RealWorldFailureExamples />
        <CompleteCheckPreview />

        <section className="bg-[#F7F4EE] py-16 md:py-20" aria-labelledby="logo-check-scenarios-heading">
          <div className="container mx-auto max-w-5xl">
            <div className="mx-auto mb-10 max-w-2xl text-center">
              <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#D97706]">Logo checker scenarios</p>
              <h2 id="logo-check-scenarios-heading" className="mt-3 text-3xl font-bold tracking-tight text-graphite-ink md:text-4xl">Check your logo where it will actually appear</h2>
              <p className="mt-3 text-base leading-7 text-zinc-600">Choose a real-world check to see whether your logo is ready for common digital placements.</p>
            </div>
            <div className="grid gap-5 md:grid-cols-3">
              <article className="flex flex-col rounded-2xl border border-[#E8E1D6] bg-white p-6">
                <h3 className="text-xl font-semibold tracking-tight text-[#18181B]">Will it stay legible when small?</h3>
                <p className="mt-3 flex-1 text-sm leading-6 text-zinc-600">Review 128, 64, 32, and 16px versions to spot fine details or lettering that may lose clarity at compact sizes.</p>
                <Link href="/tools/file-resolution-readiness" className="mt-5 inline-flex min-h-11 items-center font-semibold text-[#B45309] underline underline-offset-4">Run the small-size check <span aria-hidden="true" className="ml-2">→</span></Link>
              </article>
              <article className="flex flex-col rounded-2xl border border-[#E8E1D6] bg-white p-6">
                <h3 className="text-xl font-semibold tracking-tight text-[#18181B]">Will it work as a social avatar?</h3>
                <p className="mt-3 flex-1 text-sm leading-6 text-zinc-600">Check a fixed square crop and circular mask for lost artwork, then review icon recognition and wordmark readability at 64px.</p>
                <Link href="/tools/file-resolution-readiness" className="mt-5 inline-flex min-h-11 items-center font-semibold text-[#B45309] underline underline-offset-4">Run the social-avatar check <span aria-hidden="true" className="ml-2">→</span></Link>
              </article>
              <article className="flex flex-col rounded-2xl border border-[#E8E1D6] bg-white p-6">
                <h3 className="text-xl font-semibold tracking-tight text-[#18181B]">Will it fit a website header?</h3>
                <p className="mt-3 flex-1 text-sm leading-6 text-zinc-600">Review fixed desktop and mobile navigation previews for logo height, horizontal space, wordmark visibility, and tagline fit.</p>
                <Link href="/tools/file-resolution-readiness" className="mt-5 inline-flex min-h-11 items-center font-semibold text-[#B45309] underline underline-offset-4">Run the website-header check <span aria-hidden="true" className="ml-2">→</span></Link>
              </article>
            </div>
          </div>
        </section>

        <section className="bg-white py-16 md:py-20" aria-labelledby="choose-check-heading">
          <div className="container mx-auto max-w-5xl">
            <div className="mx-auto mb-10 max-w-2xl text-center">
              <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#D97706]">Choose the answer you need</p>
              <h2 id="choose-check-heading" className="mt-3 text-3xl font-bold tracking-tight text-graphite-ink md:text-4xl">Choose the right check for your logo</h2>
              <p className="mt-3 text-base leading-7 text-zinc-600">Start with design feedback, or verify your logo before launch.</p>
            </div>
            <div className="grid gap-5 md:grid-cols-2">
              <article className="flex h-full flex-col rounded-2xl border border-[#E8E1D6] bg-[#FFFEFC] p-6 md:p-7">
                <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#57534E]">Free Logo Review</p>
                <h3 className="mt-4 text-2xl font-semibold tracking-tight text-[#18181B]">Improve your logo</h3>
                <p className="mt-2 text-sm font-medium italic text-zinc-500">How can I improve this logo?</p>
                <p className="mt-5 max-w-sm text-sm leading-6 text-zinc-600">Get a quick design assessment before you spend more time refining it.</p>
                <ul className="mt-5 space-y-2 text-sm text-zinc-700">
                  <li>✓ Design feedback</li><li>✓ Potential issues</li><li>✓ Improvement ideas</li>
                </ul>
                <div className="mt-auto pt-7"><p className="text-xl font-semibold text-[#18181B]">Free</p><Link href="#logo-review" className="mt-4 inline-flex min-h-11 w-full items-center justify-center rounded-xl border border-[#18181B] px-4 py-3 text-sm font-bold text-[#18181B] transition duration-150 hover:bg-[#F7F4EE] active:scale-[0.98] active:bg-[#EEEAE2] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D97706] focus-visible:ring-offset-2">Review My Logo Free <span aria-hidden="true" className="ml-2 transition-transform duration-150 group-active:translate-x-0.5">→</span></Link></div>
              </article>
              <article className="relative flex h-full flex-col rounded-2xl border border-[#F3D38A] border-t-2 border-t-[#FBBF24] bg-[#FFF9ED] p-6 md:p-7">
                <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#B45309]">Complete Logo Check</p>
                <h3 className="mt-4 text-2xl font-semibold tracking-tight text-[#18181B]">Verify before you launch</h3>
                <p className="mt-2 text-sm font-medium italic text-[#92400E]">Is this logo actually ready to launch?</p>
                <p className="mt-5 max-w-sm text-sm leading-6 text-zinc-700">Test how your logo actually performs in real-world use.</p>
                <ul className="mt-5 space-y-2 text-sm text-zinc-800">
                  <li>✓ 6 real-world checks</li><li>✓ Verified problems</li><li>✓ Exact fixes &amp; variants needed</li><li>✓ Ready / Warning / Not Ready result</li>
                </ul>
                <div className="mt-auto pt-7"><p className="text-xl font-semibold text-[#18181B]">$2.99 <span className="text-sm font-normal text-zinc-600">· One-time</span></p><Link href="/tools/file-resolution-readiness" className="mt-4 inline-flex min-h-11 w-full items-center justify-center rounded-xl bg-[#FBBF24] px-4 py-3 text-sm font-bold text-[#18181B] transition duration-150 hover:bg-[#FCD34D] active:scale-[0.98] active:bg-[#F59E0B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B45309] focus-visible:ring-offset-2">Run Complete Logo Check <span aria-hidden="true" className="ml-2">→</span></Link></div>
              </article>
            </div>
          </div>
        </section>

        {/* How It Works — Three Steps */}
        <section className="bg-[#F7F4EE] py-16 md:py-20" aria-labelledby="how-it-works-heading">
          <div className="container mx-auto max-w-[1120px]">
            <header className="mx-auto mb-10 max-w-2xl text-center"><h2 id="how-it-works-heading" className="text-3xl font-bold tracking-tight text-graphite-ink md:text-4xl">How Logo Review Works</h2><p className="mt-3 text-base leading-7 text-zinc-600">Start with a free review. Go deeper when you&apos;re ready to launch.</p></header>
            <div className="grid gap-5 md:grid-cols-3">{[['01', 'Upload your logo', ''], ['02', 'Get design feedback', 'See strengths, potential issues, and what to improve.'], ['03', 'Verify launch readiness when needed', 'Run real-world checks before you publish or deliver your logo.']].map(([number, title, description]) => <article key={number} className="border-t border-[#DCD8D0] pt-5"><p className="text-xs font-semibold tracking-[0.12em] text-[#D97706]">{number}</p><h3 className="mt-3 text-xl font-semibold tracking-tight text-[#18181B]">{title}</h3>{description && <p className="mt-3 text-sm leading-6 text-zinc-600">{description}</p>}</article>)}</div>
          </div>
        </section>

        <section className="bg-white py-16 md:py-20" aria-labelledby="logo-review-guide-heading">
          <div className="container mx-auto max-w-5xl">
            <div className="mx-auto max-w-3xl">
              <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#D97706]">A practical first pass</p>
              <h2 id="logo-review-guide-heading" className="mt-3 text-3xl font-bold tracking-tight text-graphite-ink md:text-4xl">A logo review checklist you can use</h2>
              <p className="mt-4 text-base leading-7 text-zinc-600">Wondering how to review a logo? Start with its intended audience and use, then look for observable evidence rather than relying on personal taste. These checks follow the design feedback and evaluation dimensions used in our existing review guidance.</p>
              <ol className="mt-8 space-y-5">
                <li className="border-t border-[#E8E1D6] pt-5"><h3 className="font-semibold text-[#18181B]">1. Check the first read and distinctiveness</h3><p className="mt-2 text-sm leading-6 text-zinc-600">View the mark briefly. Is the symbol or wordmark easy to recognize, and does it have a clear hierarchy? Compare it with relevant competitors at the same size to spot possible confusion, as described in our <Link href="/blog/how-to-review-a-logo-design" className="font-medium text-[#B45309] underline underline-offset-4">logo review guide</Link>.</p></li>
                <li className="border-t border-[#E8E1D6] pt-5"><h3 className="font-semibold text-[#18181B]">2. Test practical variations</h3><p className="mt-2 text-sm leading-6 text-zinc-600">Check small sizes, contrast on light and dark backgrounds, grayscale, typography, and balance. Consider the real places the logo will appear, such as a mobile header or social avatar. Our <Link href="/evaluation-criteria" className="font-medium text-[#B45309] underline underline-offset-4">evaluation criteria</Link> explain these review dimensions.</p></li>
                <li className="border-t border-[#E8E1D6] pt-5"><h3 className="font-semibold text-[#18181B]">3. Turn observations into useful feedback</h3><p className="mt-2 text-sm leading-6 text-zinc-600">Describe what you noticed, where it matters, and the smallest change that could address it. For more prompts, use the <Link href="/blog/logo-design-checklist" className="font-medium text-[#B45309] underline underline-offset-4">logo design checklist</Link>; then use the review tool for a structured first pass.</p></li>
              </ol>
              <p className="mt-6 text-sm leading-6 text-zinc-600">For logo design feedback on your own mark, upload it in the existing free review tool to receive an overall score, key issues, and recommendations. The result is a starting point for discussion, not a substitute for your brand context.</p>
              <Link href="#logo-review" className="mt-5 inline-flex min-h-11 items-center justify-center rounded-xl bg-[#18181B] px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-[#27272A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FBBF24] focus-visible:ring-offset-2">Use the logo review tool <span aria-hidden="true" className="ml-2 text-[#FBBF24]">→</span></Link>
            </div>
          </div>
        </section>

        {/* Pricing lead-in CTA */}
        <section className="bg-[#18181B] px-6 py-14 text-center text-white" aria-labelledby="pricing-cta-heading">
          <div className="mx-auto max-w-3xl">
            <h2 id="pricing-cta-heading" className="text-2xl font-semibold tracking-tight md:text-3xl">Is your logo actually ready to launch?</h2>
            <div className="mt-5 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-zinc-300"><span>6 real-world checks</span><span>Clear readiness result</span><span>Exact fixes before launch</span></div>
            <Link href="/tools/file-resolution-readiness" className="mt-7 inline-flex min-h-12 items-center justify-center rounded-xl bg-[#FBBF24] px-5 py-3 text-sm font-bold text-[#18181B] transition duration-150 hover:bg-[#FCD34D] active:scale-[0.98] active:bg-[#F59E0B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FBBF24] focus-visible:ring-offset-2 focus-visible:ring-offset-[#18181B]">Check My Logo <span aria-hidden="true" className="ml-2">→</span></Link>
          </div>
        </section>

        {/* Pricing Section */}
        <section className="py-16 md:py-24">
          <div className="container">
            <h2 className="mb-4 text-center text-3xl font-bold text-graphite-ink md:text-4xl">Choose the way you review logos</h2>
            <div className="mx-auto mb-10 grid max-w-3xl gap-4 md:grid-cols-2">
              <Link href="/tools/file-resolution-readiness" className="rounded-xl border-2 border-solar-amber bg-[#FFF9ED] p-5 text-left transition duration-150 hover:bg-[#FFF4D6] active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-solar-amber focus-visible:ring-offset-2">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-solar-amber">Just checking one logo?</p>
                <p className="mt-2 text-lg font-semibold text-graphite-ink">Complete Logo Check — $2.99 one-time</p>
              </Link>
              <Link href="/pricing" className="rounded-xl border border-border bg-white p-5 text-left transition-colors hover:border-solar-amber">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">Review logos regularly?</p>
                <p className="mt-2 text-lg font-semibold text-graphite-ink">See Plus &amp; Pro plans</p>
              </Link>
            </div>
            <PricingCards showComparison={false} />
            <div className="mt-8 text-center">
              <Link href="/pricing" className="font-medium text-solar-amber hover:underline">
                View full pricing details →
              </Link>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-16 md:py-24" id="faq">
          <div className="container">
            <h2 className="mb-12 text-center text-3xl font-bold text-graphite-ink md:text-4xl">
              Frequently Asked Questions
            </h2>
            <div className="mx-auto max-w-3xl space-y-4">
              {faqs.map((faq, index) => (
                <div
                  key={index}
                  className="rounded-lg border border-border bg-card overflow-hidden"
                >
                  <button
                    className="flex w-full items-center justify-between p-6 text-left"
                    onClick={() => {
                      const newOpen = openFAQ !== index;
                      setOpenFAQ(openFAQ === index ? null : index);
                      if (newOpen) {
                        analytics.trackFaqExpand(faq.question);
                      }
                    }}
                  >
                    <span className="font-semibold text-graphite-ink">
                      {faq.question}
                    </span>
                    {openFAQ === index ? (
                      <ChevronUp className="h-5 w-5 text-muted-foreground" />
                    ) : (
                      <ChevronDown className="h-5 w-5 text-muted-foreground" />
                    )}
                  </button>
                  {openFAQ === index && (
                    <div className="border-t border-border px-6 py-4 text-muted-foreground">
                      {faq.answer}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

      </main>

      <Footer />

      <section aria-label="Partner links" className="border-t border-gray-800 bg-graphite-ink py-6">
        <div className="container">
          <p className="mb-3 text-center text-xs font-semibold uppercase tracking-[0.18em] text-gray-400">Partner Links</p>
          <div className="flex gap-3 overflow-x-auto pb-2" style={{ WebkitOverflowScrolling: 'touch' }}>
            {[
              ['Business Chinese AI', 'https://businesschineseai.com'],
              ['ImageChat', 'https://imagechat.co'],
              ['AIMusicTest', 'https://aimusictest.com'],
            ].map(([name, href]) => (
              <a key={href} href={href} target="_blank" rel="noopener noreferrer" className="flex min-w-[190px] shrink-0 items-center gap-2 rounded-xl border border-gray-700 bg-gray-900/60 px-3 py-2 transition hover:border-solar-amber">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-solar-amber text-[10px] font-bold text-graphite-ink">{name === 'AIMusicTest' ? 'AI' : name === 'ImageChat' ? 'IC' : 'BC'}</span>
                <strong className="block whitespace-nowrap text-sm text-white">{name}</strong>
              </a>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

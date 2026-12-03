'use client';

import { useState } from 'react';
import Link from 'next/link';
import { UploadZone } from '@/components/upload-zone';
import { Check, Loader2, RefreshCw, ShieldCheck, Clock, Zap } from 'lucide-react';

type BrandLogoType = 'company' | 'personal' | 'other';
type ToolState = 'upload' | 'analyzing' | 'result';

type DimensionResult = {
  name: string;
  score: number;
  diagnosis: string;
  recommendation: string;
};

const brandDimensions = [
  {
    name: 'Visual Clarity',
    focus: 'Small-size recognition',
    why: 'A brand logo must stay recognizable from a favicon to a billboard. This test checks whether the core mark, lettering, and silhouette remain understandable when the logo is scaled down or seen quickly.',
  },
  {
    name: 'Scalability',
    focus: 'Adaptation across sizes and media',
    why: 'Strong brand logos work in digital headers, packaging, signage, and printed materials. This test evaluates whether details, spacing, and proportions survive both enlargement and reduction.',
  },
  {
    name: 'Color Harmony',
    focus: 'Color relationship and brand feel',
    why: 'Color drives a large part of brand recognition. This test reviews whether the palette feels intentional, balanced, and suitable for building a memorable brand identity.',
  },
  {
    name: 'Contrast & Accessibility',
    focus: 'Visibility for more users',
    why: 'Low contrast makes a logo hard to read and can exclude users with color-vision differences. This test checks visibility across light, dark, and constrained viewing contexts.',
  },
  {
    name: 'Typography',
    focus: 'Font choice and wordmark fit',
    why: 'Typography communicates personality before users read the brand story. This test examines font legibility, spacing, weight, and whether the typeface supports the intended brand voice.',
  },
  {
    name: 'Uniqueness',
    focus: 'Distinctiveness from common patterns',
    why: 'A generic logo is easy to forget and harder to protect. This test looks for overused shapes, predictable symbols, and opportunities to make the identity more ownable.',
  },
  {
    name: 'Versatility',
    focus: 'Use across backgrounds and formats',
    why: 'Brand systems need versions for black and white, reversed color, social avatars, documents, and merchandise. This test checks whether the logo can adapt without losing identity.',
  },
  {
    name: 'Shape & Balance',
    focus: 'Optical weight and composition',
    why: 'A logo can be mathematically centered but still feel visually off. This test evaluates balance, negative space, alignment, and how the eye moves through the mark.',
  },
  {
    name: 'Brand Alignment',
    focus: 'Fit with intended positioning',
    why: 'A logo should match the brand promise: premium, friendly, technical, bold, calm, or playful. This test checks whether the visual style reinforces the intended perception.',
  },
  {
    name: 'Competitor Differentiation',
    focus: 'Standing out in the market',
    why: 'A brand logo competes visually before customers compare features. This test assesses whether the identity is likely to stand apart from similar companies and category conventions.',
  },
];

const sampleResults: DimensionResult[] = [
  {
    name: 'Visual Clarity',
    score: 82,
    diagnosis: 'The main silhouette is readable, but fine internal details may soften at favicon size.',
    recommendation: 'Create a simplified small-size version and test it at 16px, 32px, and 64px before final rollout.',
  },
  {
    name: 'Color Harmony',
    score: 76,
    diagnosis: 'The palette feels cohesive, though the secondary color competes with the primary accent.',
    recommendation: 'Reduce the secondary color saturation or reserve it for supporting brand assets instead of the core mark.',
  },
  {
    name: 'Competitor Differentiation',
    score: 71,
    diagnosis: 'The visual direction is professional but uses patterns common in the category.',
    recommendation: 'Introduce one distinctive structural element, such as a custom letter detail or more ownable symbol geometry.',
  },
];

const faqs = [
  {
    q: 'What is brand logo analysis?',
    a: 'Brand logo analysis is a focused review of how well a company or organization logo performs as a long-term identity asset. It looks beyond appearance and checks clarity, scalability, color, typography, accessibility, market distinction, and brand fit.',
  },
  {
    q: 'How is this different from a general logo review?',
    a: 'A general logo review often gives broad design feedback. Brand logo analysis is built for business identity use cases, so it gives extra attention to competitive differentiation, recognition, multi-channel use, and whether the logo can support a full brand system.',
  },
  {
    q: 'Do I need to sign up to use the tool?',
    a: 'No. You can start with free logo analysis without creating an account. Signing in is only needed for premium analysis options, saved history, or expanded usage limits.',
  },
  {
    q: 'What file types can I upload?',
    a: 'You can upload JPG, PNG, or SVG files up to 5MB. For the most accurate review, use the cleanest version of your logo on a simple background.',
  },
  {
    q: 'Will this replace a professional designer?',
    a: 'No. The tool is designed to give fast, structured feedback and identify improvement opportunities. A designer can use the report to prioritize refinements and make stronger creative decisions.',
  },
  {
    q: 'What makes a strong company logo?',
    a: 'A strong company logo is clear, memorable, scalable, distinctive, and aligned with the brand’s positioning. It should work in color and monochrome, across small and large sizes, and in both digital and print contexts.',
  },
];

export function BrandLogoAnalysis() {
  const [logoType, setLogoType] = useState<BrandLogoType>('company');
  const [state, setState] = useState<ToolState>('upload');
  const [uploadedLogo, setUploadedLogo] = useState<string | null>(null);
  const [uploadedName, setUploadedName] = useState<string>('');

  const handleUpload = (file: File) => {
    const reader = new FileReader();
    reader.onload = (event) => {
      setUploadedLogo(event.target?.result as string);
      setUploadedName(file.name);
    };
    reader.readAsDataURL(file);
  };

  const handleAnalyze = () => {
    if (!uploadedLogo) {
      alert('Please upload a brand logo first.');
      return;
    }
    setState('analyzing');
    window.setTimeout(() => setState('result'), 1200);
  };

  const handleReset = () => {
    setState('upload');
    setUploadedLogo(null);
    setUploadedName('');
    setLogoType('company');
  };

  return (
    <div className="bg-background">
      <section className="border-b border-border bg-gradient-to-b from-solar-amber/10 via-background to-background py-10 md:py-14">
        <div className="container max-w-6xl">
          <div className="mb-8 text-center">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.24em] text-solar-amber">Brand Logo Analysis</p>
            <h1 className="mx-auto max-w-4xl text-3xl font-bold tracking-tight text-graphite-ink md:text-5xl">
              Expert 10-Dimension Test for Your Company Logo
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-base text-muted-foreground md:text-lg">
              Upload your brand logo and get structured feedback on clarity, scalability, color, typography, accessibility, uniqueness, and market differentiation.
            </p>
          </div>

          <div className="mx-auto max-w-4xl rounded-2xl border border-border bg-card p-4 shadow-xl md:p-8">
            {state === 'upload' && (
              <div className="space-y-6">
                <UploadZone onUpload={handleUpload} previewSrc={uploadedLogo} fileName={uploadedName} />

                {uploadedLogo && (
                  <div className="flex items-center gap-4 rounded-xl border border-solar-amber/30 bg-solar-amber/10 p-4">
                    <img src={uploadedLogo} alt="Uploaded brand logo preview" className="h-16 w-16 rounded-lg bg-white object-contain p-2" />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-semibold text-graphite-ink">{uploadedName}</p>
                      <p className="text-xs text-muted-foreground">Ready for brand logo analysis</p>
                    </div>
                    <Check className="h-5 w-5 flex-shrink-0 text-success-green" />
                  </div>
                )}

                <div>
                  <p className="mb-3 text-sm font-semibold text-graphite-ink">This is a brand logo for:</p>
                  <div className="grid gap-3 sm:grid-cols-3">
                    {[
                      { value: 'company', label: 'Company', desc: 'Business or organization identity' },
                      { value: 'personal', label: 'Personal', desc: 'Founder or creator brand' },
                      { value: 'other', label: 'Other', desc: 'Non-standard brand use case' },
                    ].map((option) => (
                      <button
                        key={option.value}
                        type="button"
                        onClick={() => setLogoType(option.value as BrandLogoType)}
                        className={`rounded-xl border p-4 text-left transition-all ${
                          logoType === option.value
                            ? 'border-solar-amber bg-solar-amber/10 ring-2 ring-solar-amber/20'
                            : 'border-border bg-background hover:border-solar-amber/50'
                        }`}
                      >
                        <span className="block text-sm font-bold text-graphite-ink">{option.label}</span>
                        <span className="mt-1 block text-xs text-muted-foreground">{option.desc}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleAnalyze}
                  className="flex min-h-[44px] w-full items-center justify-center rounded-xl bg-solar-amber px-6 py-4 text-sm font-bold uppercase tracking-widest text-graphite-ink transition-opacity hover:opacity-90"
                >
                  Analyze Brand Logo
                </button>

                <div className="grid gap-3 text-center text-xs font-medium text-muted-foreground sm:grid-cols-3">
                  <span className="flex items-center justify-center gap-2"><ShieldCheck className="h-4 w-4 text-success-green" /> No signup required</span>
                  <span className="flex items-center justify-center gap-2"><Zap className="h-4 w-4 text-success-green" /> 40 Credits per month</span>
                  <span className="flex items-center justify-center gap-2"><Clock className="h-4 w-4 text-success-green" /> About 30 seconds</span>
                </div>
              </div>
            )}

            {state === 'analyzing' && (
              <div className="py-10 text-center">
                {uploadedLogo && <img src={uploadedLogo} alt="Brand logo being analyzed" className="mx-auto mb-6 h-24 w-24 rounded-xl bg-white object-contain p-3 shadow" />}
                <Loader2 className="mx-auto mb-4 h-10 w-10 animate-spin text-solar-amber" />
                <h2 className="text-2xl font-bold text-graphite-ink">Analyzing your brand logo...</h2>
                <p className="mt-2 text-sm text-muted-foreground">Evaluating across 10 professional brand dimensions.</p>
                <div className="mx-auto mt-6 max-w-md space-y-2 text-left text-sm text-muted-foreground">
                  {brandDimensions.slice(0, 5).map((dimension, index) => (
                    <div key={dimension.name} className="flex items-center gap-2">
                      {index < 3 ? <Check className="h-4 w-4 text-success-green" /> : <Loader2 className="h-4 w-4 animate-spin text-solar-amber" />}
                      <span>{dimension.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {state === 'result' && (
              <div className="space-y-6">
                <div className="grid gap-6 md:grid-cols-[180px_1fr]">
                  {uploadedLogo && <img src={uploadedLogo} alt="Analyzed brand logo" className="h-40 w-full rounded-xl border border-border bg-white object-contain p-4" />}
                  <div>
                    <p className="text-sm font-semibold uppercase tracking-widest text-solar-amber">Sample Analysis Result</p>
                    <h2 className="mt-2 text-3xl font-bold text-graphite-ink">Overall Score: 76/100</h2>
                    <p className="mt-3 text-muted-foreground">
                      This preview shows how the Brand Logo Analysis report presents scores, diagnosis, and practical recommendations. For a full AI report, continue through the complete Logo Review analysis flow.
                    </p>
                    <div className="mt-5 flex flex-wrap gap-3">
                      <Link href="/#upload" className="rounded-lg bg-solar-amber px-5 py-3 text-sm font-bold text-graphite-ink hover:opacity-90">
                        Run Full AI Analysis
                      </Link>
                      <button type="button" onClick={handleReset} className="inline-flex items-center gap-2 rounded-lg border border-border px-5 py-3 text-sm font-semibold text-graphite-ink hover:bg-whisper-gray">
                        <RefreshCw className="h-4 w-4" /> Analyze Another
                      </button>
                    </div>
                  </div>
                </div>

                <div className="grid gap-4">
                  {sampleResults.map((result) => (
                    <div key={result.name} className="rounded-xl border border-border bg-background p-5">
                      <div className="mb-2 flex items-center justify-between gap-4">
                        <h3 className="font-bold text-graphite-ink">{result.name}</h3>
                        <span className="whitespace-nowrap rounded-full bg-solar-amber/10 px-3 py-1 text-sm font-bold text-solar-amber">{result.score}/100</span>
                      </div>
                      <p className="text-sm text-muted-foreground"><strong className="text-graphite-ink">Diagnosis:</strong> {result.diagnosis}</p>
                      <p className="mt-2 text-sm text-muted-foreground"><strong className="text-graphite-ink">Recommendation:</strong> {result.recommendation}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="py-14 md:py-20">
        <div className="container max-w-5xl">
          <div className="grid gap-10 md:grid-cols-[0.9fr_1.1fr] md:items-start">
            <div>
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-solar-amber">What it does</p>
              <h2 className="text-3xl font-bold text-graphite-ink">What Is Brand Logo Analysis?</h2>
              <p className="mt-4 text-muted-foreground">
                Brand logo analysis is a focused review of how well a logo performs as a company identity asset. It checks whether the design can be recognized quickly, scaled across media, reproduced in different formats, and remembered in a competitive market.
              </p>
              <p className="mt-4 text-muted-foreground">
                Unlike a generic logo check, this tool is tailored to brand and business use cases. It looks at the practical demands of a company logo: long-term recognition, category fit, visual distinction, accessibility, and whether the design can grow into a full brand system.
              </p>
            </div>
            <div className="rounded-2xl border border-border bg-whisper-gray p-6">
              <h3 className="mb-4 text-xl font-bold text-graphite-ink">When to Use This Tool</h3>
              <ul className="space-y-3 text-sm text-muted-foreground">
                {[
                  'Before launching a new company logo',
                  'When comparing multiple brand identity directions',
                  'Before investing in signage, packaging, or merchandise',
                  'When refreshing an outdated business logo',
                  'When checking whether a logo stands out from competitors',
                ].map((item) => (
                  <li key={item} className="flex gap-3"><Check className="mt-0.5 h-4 w-4 flex-shrink-0 text-success-green" /> {item}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-whisper-gray py-14 md:py-20">
        <div className="container max-w-6xl">
          <div className="mb-10 text-center">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-solar-amber">10 Expert Tests</p>
            <h2 className="text-3xl font-bold text-graphite-ink">Expert Tests for Brand Logos</h2>
            <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">Each dimension is designed around real brand identity usage, not decorative scoring.</p>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {brandDimensions.map((dimension, index) => (
              <div key={dimension.name} className="rounded-2xl border border-border bg-card p-5 shadow-sm">
                <div className="mb-3 flex items-start gap-3">
                  <span className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-solar-amber/10 text-sm font-bold text-solar-amber">{index + 1}</span>
                  <div>
                    <h3 className="font-bold text-graphite-ink">{dimension.name}</h3>
                    <p className="text-xs font-medium text-muted-foreground">{dimension.focus}</p>
                  </div>
                </div>
                <p className="text-sm leading-6 text-muted-foreground">{dimension.why}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-14 md:py-20">
        <div className="container max-w-5xl">
          <div className="rounded-2xl border border-border bg-card p-6 md:p-10">
            <h2 className="text-3xl font-bold text-graphite-ink">What Makes a Great Brand Logo?</h2>
            <div className="mt-6 grid gap-6 md:grid-cols-2">
              <div>
                <h3 className="mb-3 font-bold text-success-green">Strong brand logos usually have:</h3>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>Clear shapes that remain recognizable at small sizes</li>
                  <li>Intentional color choices that support brand memory</li>
                  <li>Typography that matches the brand personality</li>
                  <li>A structure that works in color, black, white, and reversed use</li>
                  <li>Distinctive details that avoid category sameness</li>
                </ul>
              </div>
              <div>
                <h3 className="mb-3 font-bold text-alert-red">Common issues to watch for:</h3>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>Too many details that disappear in icons or social avatars</li>
                  <li>Low contrast between text, symbols, and backgrounds</li>
                  <li>Generic symbols that look similar to competitors</li>
                  <li>Fonts that feel disconnected from the business positioning</li>
                  <li>No clear monochrome or small-format version</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-border bg-whisper-gray py-14 md:py-20">
        <div className="container max-w-4xl">
          <div className="mb-8 text-center">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-solar-amber">FAQ</p>
            <h2 className="text-3xl font-bold text-graphite-ink">Brand Logo Analysis FAQ</h2>
          </div>
          <div className="space-y-4">
            {faqs.map((faq) => (
              <details key={faq.q} className="group rounded-xl border border-border bg-card p-5">
                <summary className="cursor-pointer list-none font-bold text-graphite-ink">
                  <span className="flex items-center justify-between gap-4">
                    {faq.q}
                    <span className="text-solar-amber transition-transform group-open:rotate-45">+</span>
                  </span>
                </summary>
                <p className="mt-3 text-sm leading-6 text-muted-foreground">{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="py-14 md:py-20">
        <div className="container max-w-4xl text-center">
          <h2 className="text-3xl font-bold text-graphite-ink">Need another specialized logo test?</h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">Explore tools for app, product, personal, project, and event logos as they become available.</p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link href="/tools/logo-analysis" className="rounded-lg border border-border px-5 py-3 text-sm font-semibold text-graphite-ink hover:bg-whisper-gray">General Logo Analysis</Link>

          </div>
        </div>
      </section>
    </div>
  );
}

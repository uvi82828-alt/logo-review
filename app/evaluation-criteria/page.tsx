import type { Metadata } from 'next';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { CheckCircle2, AlertCircle, Info, HelpCircle } from 'lucide-react';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Logo Evaluation Criteria | 10 Dimensions for Logo Scoring',
  description: 'Learn how LogoReview.org evaluates logos across 10 professional dimensions. Understand scoring criteria for design, strategy, color, typography, and get actionable tips.',
  keywords: ['logo evaluation criteria', 'logo scoring system', 'logo analysis dimensions', 'logo design metrics', 'professional logo review'],
  alternates: { canonical: 'https://logoreview.org/evaluation-criteria' },
};

const dimensions = [
  {
    id: 'visual_clarity',
    name: 'Visual Clarity',
    description: 'How clearly your logo communicates at different sizes',
    criteria: {
      excellent: '90-100: Crystal clear at all sizes, from 16px favicon to large banners',
      good: '70-89: Clear at most sizes, minor clarity issues at small sizes',
      fair: '50-69: Readable at medium-large sizes, loses clarity when small',
      poor: 'Below 50: Difficult to read or recognize at most sizes',
    },
    tips: [
      'Test your logo at 16px, 32px, and 64px sizes',
      'Ensure key elements remain identifiable when scaled down',
      'Avoid intricate details that disappear at small sizes',
      'Use adequate spacing between elements',
    ],
    examples: {
      pass: ['Simple, bold shapes', 'Clear letter spacing', 'High contrast elements'],
      fail: ['Thin lines (< 2px)', 'Complex patterns', 'Crowded elements'],
    },
  },
  {
    id: 'contrast_accessibility',
    name: 'Contrast & Accessibility',
    description: 'Color contrast ratios and colorblind-friendly design',
    criteria: {
      excellent: '90-100: WCAG AAA contrast (7:1+), passes all colorblind simulations',
      good: '70-89: WCAG AA contrast (4.5:1+), passes most colorblind tests',
      fair: '50-69: Acceptable contrast but fails some accessibility tests',
      poor: 'Below 50: Low contrast, difficult for visually impaired users',
    },
    tips: [
      'Ensure 4.5:1 contrast ratio for text, 3:1 for large text',
      'Test with colorblind simulators (protanopia, deuteranopia, tritanopia)',
      'Don\'t rely solely on color to convey meaning',
      'Provide alternative visual cues (shapes, patterns)',
    ],
    examples: {
      pass: ['High contrast color pairs', 'Dark on light or vice versa', 'Pattern/shape differentiation'],
      fail: ['Low contrast (light on light)', 'Color-only differentiation', 'Red-green combinations only'],
    },
  },
  {
    id: 'color_harmony',
    name: 'Color Harmony',
    description: 'Application of color theory principles',
    criteria: {
      excellent: '90-100: Expert color palette with perfect harmony and brand alignment',
      good: '70-89: Cohesive colors, minor harmony issues',
      fair: '50-69: Acceptable colors but lacks cohesion or feels amateur',
      poor: 'Below 50: Clashing colors, overwhelming palette, or brand misalignment',
    },
    tips: [
      'Use 2-3 primary colors maximum for logo designs',
      'Apply color theory: complementary, analogous, triadic schemes',
      'Ensure colors align with brand personality and industry',
      'Test colors across different media (screen, print)',
    ],
    examples: {
      pass: ['Analogous palette (blue-purple)', 'Complementary accent', 'Consistent saturation'],
      fail: ['Too many colors (> 5)', 'Clashing hues', 'Inconsistent saturation/brilliance'],
    },
  },
  {
    id: 'scalability',
    name: 'Scalability',
    description: 'Adaptation across different media and sizes',
    criteria: {
      excellent: '90-100: Perfectly adapts to web, print, mobile, social, and merchandise',
      good: '70-89: Scales well to most media, minor adaptations needed',
      fair: '50-69: Works for some media but requires significant rework for others',
      poor: 'Below 50: Limited scalability, needs redesign for different applications',
    },
    tips: [
      'Create vector versions (SVG, AI) for infinite scaling',
      'Design responsive variants (full logo, icon, wordmark)',
      'Test on different backgrounds (light, dark, colored, photo)',
      'Ensure quality at 1-inch print size and 16px favicon',
    ],
    examples: {
      pass: ['Vector format available', 'Multiple layout variants', 'Clear at 1" print size'],
      fail: ['Raster-only formats', 'Single layout only', 'Pixelates when enlarged'],
    },
  },
  {
    id: 'shape_balance',
    name: 'Shape & Balance',
    description: 'Optical weight, symmetry, and visual equilibrium',
    criteria: {
      excellent: '90-100: Perfect optical balance, natural visual flow, intentional asymmetry if present',
      good: '70-89: Good balance with minor optical adjustments needed',
      fair: '50-69: Acceptable but feels slightly off-balance or awkward',
      poor: 'Below 50: Visually unbalanced, distracting asymmetry, or poor composition',
    },
    tips: [
      'Use optical corrections (not mathematical equality)',
      'Balance visual weight, not physical size',
      'Center based on visual mass, not bounding box',
      'Consider the logo as a whole, not individual elements',
    ],
    examples: {
      pass: ['Optically centered', 'Visual weight distributed evenly', 'Intentional asymmetry'],
      fail: ['Mathematically but not optically centered', 'Heavy elements one side', 'Random placement'],
    },
  },
  {
    id: 'typography',
    name: 'Typography',
    description: 'Font choice, readability, and brand alignment',
    criteria: {
      excellent: '90-100: Perfect font choice, excellent readability, strong brand alignment',
      good: '70-89: Good typography with minor refinements possible',
      fair: '50-69: Acceptable fonts but generic or slightly misaligned with brand',
      poor: 'Below 50: Poor font choice, readability issues, or brand mismatch',
    },
    tips: [
      'Choose fonts that reflect brand personality',
      'Ensure readability at all sizes',
      'Limit to 1-2 font families maximum',
      'Consider custom lettering or modifications for uniqueness',
    ],
    examples: {
      pass: ['Brand-appropriate style', 'Clear legibility', 'Consistent weight'],
      fail: ['Generic default fonts', 'Too many font styles', 'Poor letter spacing'],
    },
  },
  {
    id: 'uniqueness',
    name: 'Uniqueness',
    description: 'Distinctiveness compared to common logo patterns',
    criteria: {
      excellent: '90-100: Highly distinctive, memorable, avoids clichés entirely',
      good: '70-89: Memorable with some unique elements, minor similarity to common patterns',
      fair: '50-69: Recognizable but feels familiar, uses some common patterns',
      poor: 'Below 50: Generic, uses clichés, easily confused with other logos',
    },
    tips: [
      'Research competitor logos before designing',
      'Avoid overused elements (globes, swooshes, leaves)',
      'Add unique touches or custom details',
      'Test memorability: can someone recall it after 5 minutes?',
    ],
    examples: {
      pass: ['Custom icon design', 'Unique color combination', 'Original concept'],
      fail: ['Stock icons', 'Overused symbols', 'Copycat designs'],
    },
  },
  {
    id: 'versatility',
    name: 'Versatility',
    description: 'Adaptation across backgrounds and contexts',
    criteria: {
      excellent: '90-100: Works perfectly on any background, multiple color variants available',
      good: '70-89: Adapts well to most backgrounds, minor issues on some contexts',
      fair: '50-69: Works on some backgrounds but needs adjustments for others',
      poor: 'Below 50: Limited to specific backgrounds or contexts',
    },
    tips: [
      'Create light and dark variants',
      'Test on colored backgrounds, photos, and patterns',
      'Provide monochrome version',
      'Ensure logo works without color (black/white)',
    ],
    examples: {
      pass: ['Multiple color variants', 'Works on light/dark backgrounds', 'Monochrome version available'],
      fail: ['Single background only', 'Fails on dark backgrounds', 'No alternate versions'],
    },
  },
  {
    id: 'application',
    name: 'Application',
    description: 'Performance across real-world brand touchpoints and use cases',
    criteria: {
      excellent: '90-100: Works confidently across web, mobile, print, packaging, and signage',
      good: '70-89: Performs well across most use cases with minor adaptations',
      fair: '50-69: Works in familiar contexts but needs significant adaptation elsewhere',
      poor: 'Below 50: Fails or becomes impractical in common brand applications',
    },
    tips: [
      'Test the logo on websites, social profiles, print, packaging, and signage',
      'Prepare responsive lockups for horizontal, stacked, and icon-only use',
      'Check legibility in realistic production conditions',
      'Document minimum sizes and clear-space rules',
    ],
    examples: {
      pass: ['Clear in real layouts', 'Responsive lockups', 'Production-ready guidance'],
      fail: ['Only works in a presentation mockup', 'No small-size variant', 'Unclear usage rules'],
    },
  },
  {
    id: 'commercial_value',
    name: 'Commercial Value',
    description: 'Contribution to brand equity, trust, and marketing performance',
    criteria: {
      excellent: '90-100: Builds distinctive equity, trust, and long-term commercial value',
      good: '70-89: Supports the brand clearly with room to strengthen memorability',
      fair: '50-69: Communicates the category but provides limited strategic advantage',
      poor: 'Below 50: Weakens trust, differentiation, or the brand\'s commercial potential',
    },
    tips: [
      'Connect the mark to a clear positioning and audience promise',
      'Assess distinctiveness against direct competitors',
      'Check whether the identity can support future products and markets',
      'Use consistent brand assets to compound recognition over time',
    ],
    examples: {
      pass: ['Distinctive in category', 'Supports trust and preference', 'Scales with the business'],
      fail: ['Generic category signals', 'Short-term trend dependence', 'Limits future brand expansion'],
    },
  },
];

export default function EvaluationCriteriaPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-5xl mx-auto px-6 py-16">
          {/* Hero */}
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Logo Evaluation Criteria
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Understand how we analyze your logo across 10 professional design dimensions. 
              Each dimension is scored 0-100 with specific criteria and actionable improvement tips.
            </p>
          </div>

          {/* Scoring Guide */}
          <section className="bg-white rounded-3xl border border-gray-200 p-8 mb-16 shadow-sm">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Scoring Guide</h2>
            <div className="grid md:grid-cols-4 gap-6">
              <div className="text-center p-6 bg-green-50 rounded-2xl">
                <div className="text-3xl font-bold text-green-600 mb-2">90-100</div>
                <div className="text-sm font-semibold text-green-700 mb-2">Excellent</div>
                <p className="text-sm text-gray-600">Expert grade, minimal improvements needed</p>
              </div>
              <div className="text-center p-6 bg-blue-50 rounded-2xl">
                <div className="text-3xl font-bold text-blue-600 mb-2">70-89</div>
                <div className="text-sm font-semibold text-blue-700 mb-2">Good</div>
                <p className="text-sm text-gray-600">Solid design with room for refinement</p>
              </div>
              <div className="text-center p-6 bg-yellow-50 rounded-2xl">
                <div className="text-3xl font-bold text-yellow-600 mb-2">50-69</div>
                <div className="text-sm font-semibold text-yellow-700 mb-2">Fair</div>
                <p className="text-sm text-gray-600">Acceptable but needs significant improvement</p>
              </div>
              <div className="text-center p-6 bg-red-50 rounded-2xl">
                <div className="text-3xl font-bold text-red-600 mb-2">Below 50</div>
                <div className="text-sm font-semibold text-red-700 mb-2">Poor</div>
                <p className="text-sm text-gray-600">Major issues requiring redesign</p>
              </div>
            </div>
          </section>

          {/* Dimensions */}
          <section className="space-y-12">
            {dimensions.map((dim) => (
              <div key={dim.id} className="bg-white rounded-3xl border border-gray-200 p-8 shadow-sm">
                <div className="flex items-start gap-4 mb-6">
                  <div className="w-12 h-12 rounded-2xl bg-indigo-100 flex items-center justify-center shrink-0">
                    <HelpCircle className="w-6 h-6 text-indigo-600" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900 mb-2">{dim.name}</h2>
                    <p className="text-gray-600">{dim.description}</p>
                  </div>
                </div>

                {/* Criteria */}
                <div className="mb-8">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Scoring Criteria</h3>
                  <div className="space-y-3">
                    {Object.entries(dim.criteria).map(([level, desc]) => (
                      <div key={level} className="flex items-start gap-3">
                        <div className={`w-2 h-2 rounded-full mt-2 ${
                          level === 'excellent' ? 'bg-green-500' :
                          level === 'good' ? 'bg-blue-500' :
                          level === 'fair' ? 'bg-yellow-500' : 'bg-red-500'
                        }`} />
                        <p className="text-sm text-gray-700">{desc}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Tips */}
                <div className="mb-8">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Improvement Tips</h3>
                  <ul className="space-y-2">
                    {dim.tips.map((tip, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <CheckCircle2 className="w-5 h-5 text-green-600 shrink-0 mt-0.5" />
                        <span className="text-sm text-gray-700">{tip}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Examples */}
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="bg-green-50 rounded-2xl p-6">
                    <div className="flex items-center gap-2 mb-4">
                      <CheckCircle2 className="w-5 h-5 text-green-600" />
                      <h4 className="font-semibold text-green-900">What Works</h4>
                    </div>
                    <ul className="space-y-2">
                      {dim.examples.pass.map((ex, idx) => (
                        <li key={idx} className="text-sm text-green-800">✓ {ex}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="bg-red-50 rounded-2xl p-6">
                    <div className="flex items-center gap-2 mb-4">
                      <AlertCircle className="w-5 h-5 text-red-600" />
                      <h4 className="font-semibold text-red-900">What to Avoid</h4>
                    </div>
                    <ul className="space-y-2">
                      {dim.examples.fail.map((ex, idx) => (
                        <li key={idx} className="text-sm text-red-800">✗ {ex}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </section>

          {/* CTA */}
          <section className="mt-16 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-3xl p-8 text-center text-white">
            <h2 className="text-3xl font-bold mb-4">Ready to Analyze Your Logo?</h2>
            <p className="text-xl mb-8 opacity-90">
              Get detailed scores across all 10 dimensions with actionable improvement suggestions.
            </p>
            <Link
              href="/"
              className="inline-flex items-center gap-2 bg-white text-indigo-600 px-8 py-4 rounded-xl font-semibold hover:bg-gray-100 transition"
            >
              Analyze Your Logo Free
            </Link>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}

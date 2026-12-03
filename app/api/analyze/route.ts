/**
 * Logo Analysis API Endpoint v2
 * Expert 10-dimension analysis with brand context
 */

import { NextRequest, NextResponse } from 'next/server';
import OpenAI from 'openai';
import { z } from 'zod';
import { getCloudflareContext } from '@opennextjs/cloudflare';
import { type AiModelId, getProviderModelId } from '@/lib/ai-models';
import { createRuntimeAuth } from '@/lib/auth-runtime';
import { finalizeQuickReview, reserveQuickReview } from '@/lib/db/credits';
import { finalizeAnonymousQuickReview, getClientIp, reserveAnonymousQuickReview } from '@/lib/db/anonymous-quota';

// ============================================
// Input Validation Schema
// ============================================

const AnalyzeRequestSchema = z.object({
  // Logo image (required)
  logo: z.string().startsWith('data:image/'),
  format: z.string().toLowerCase().pipe(z.enum(['jpg', 'jpeg', 'png', 'svg'])),
  filename: z.string().max(255).optional(),
  
  // Model selection (default: luna)
  model: z.enum(['luna', 'terra']).default('luna'),
  
  // Brand information (required)
  brand_info: z.object({
    name: z.string().min(1).max(100).optional(),
    industry: z.string().min(1).max(100).optional(),
    product_service: z.string().min(1).max(500).optional(),
    positioning: z.string().min(1).max(500).optional(),
    target_audience: z.string().max(300).optional(),
    price_position: z.enum(['budget', 'mid-range', 'premium', 'luxury']).optional(),
    keywords: z.array(z.string()).max(5).optional(),
    competitors: z.array(z.string()).max(5).optional(),
    usage_scenarios: z.array(z.string()).max(7).optional(),
  }).optional(),
  focus_tags: z.array(z.enum(['visual_clarity', 'color_psychology', 'typography', 'recognition', 'uniqueness', 'composition'])).max(3).optional(),
  
  // Analysis goal (optional)
  analysis_goal: z.enum(['evaluate', 'redesign', 'trademark', 'competitor']).optional(),
  
  // Competitor logos (Terra only, optional)
  competitor_logos: z.array(z.string().startsWith('data:image/')).max(3).optional(),
});

// ============================================
// Type Definitions
// ============================================

type DimensionScore = {
  score: number;
  finding: string;
  issue?: string;
};

type FreeReviewStatus = 'strong' | 'good' | 'needs_attention';
type FreeReviewDimension = { status: FreeReviewStatus; summary: string };
type FreeSuggestion = {
  what_to_change: string;
  how_to_improve: string[];
  expected_result: string;
};

type TerraDimensionScore = {
  score: number;
  positioning_match?: string;
  industry_fit?: string;
  differentiation?: string;
  shapes_used?: string[];
  symbolism?: string;
  hidden_meaning?: string;
  proportion?: string;
  spacing?: string;
  visual_center?: string;
  primary?: string;
  psychology?: string;
  bw_test?: 'pass' | 'fail';
  print_test?: 'pass' | 'fail';
  font_type?: string;
  readability?: string;
  originality?: string;
  core_concept?: string;
  dual_meaning?: string;
  story_potential?: string;
  first_glance_test?: string;
  small_size_test?: 'pass' | 'fail';
  similarity_risk?: string;
  competitor_comparison?: string;
  scenes?: Record<string, 'pass' | 'fail'>;
  brand_equity?: string;
  marketing_potential?: string;
  issues: string[];
  recommendation?: string;
};

type LogoAnalysisResult = {
  overall_score: number;
  overall_label?: 'strong' | 'good' | 'needs_attention' | 'good';
  summary?: string;
  dimensions: Record<string, DimensionScore | TerraDimensionScore | FreeReviewDimension>;
  top_issue?: string;
  top_3_issues?: string[];
  quick_fixes?: string[];
  potential_risks?: string[];
  suggestions?: string[] | FreeSuggestion[] | Array<{
    priority: 'high' | 'medium' | 'low';
    dimension: string;
    title: string;
    description: string;
    actionable: string;
  }>;
  competitor_comparison?: {
    your_score: number;
    competitors: Array<{ name: string; score: number; your_gap: string }>;
    industry_avg: number;
    key_insights: string[];
  };
  application_testing?: Array<{
    scenario: string;
    status: 'pass' | 'warn' | 'fail';
    size: string;
    notes: string;
    fix?: string;
  }>;
  color_analysis?: {
    primary: { hex: string; rgb: string; psychology: string };
    secondary?: { hex: string; rgb: string; psychology: string };
    contrast_ratio: { on_white: string; wcag: string };
  };
  optimization_roadmap?: Array<{
    step: number;
    priority: 'high' | 'medium' | 'low';
    title: string;
    impact: string;
    effort: 'low' | 'medium' | 'high';
    action: string;
  }>;
};

// ============================================
// Model Configuration
// ============================================

const MODEL_CONFIG = {
  luna: {
    maxTokens: 2500,
    imageDetail: 'low' as const,
  },
  terra: {
    maxTokens: 4000,
    imageDetail: 'high' as const,
    competitorImageDetail: 'low' as const,
  },
};

// ============================================
// Prompt Templates
// ============================================

const LUNA_SYSTEM_PROMPT = `You are a professional logo reviewer. This is a free Logo Review that identifies design issues and potential risks, but it does NOT verify real-world usage scenarios.

Evaluate only the logo itself across exactly four design dimensions: Visual Clarity, Composition & Balance, Color & Contrast, and Distinctiveness. Do not claim to test or pass/fail any real-world scenario. In particular, do not state whether 16px, favicon, dark background, grayscale, social avatar, website header, print, or any other application is ready. Never claim that a logo is memorable; discuss only observable distinctiveness signals.

Use only these statuses: strong, good, needs_attention. Each dimension needs a concise 1-2 sentence summary. Color & Contrast must discuss visible harmony, separation, and contrast only; do not assign subjective meanings such as courage, warmth, or durability.

Return exactly one top issue, no more than three design-level suggestions, and 1-3 potential real-world risks phrased cautiously with may, could, needs testing, or has not been verified.

Every suggestion must use exactly this structure:
{
  "what_to_change": "A specific visible design problem to change",
  "how_to_improve": ["Concrete step 1", "Concrete step 2", "Concrete step 3"],
  "expected_result": "One sentence describing the visible improvement"
}
Use 2 or 3 practical steps in how_to_improve. Suggestions must focus only on design changes such as simplifying details, adjusting hierarchy, improving spacing, strengthening the primary wordmark, refining alignment, or improving visible contrast. Do not prescribe a social-avatar icon, website-header version, favicon, dark-background version, grayscale version, print version, SVG master export, or any other Complete Logo Check deliverable. Do not repeat the same recommendation. Output valid JSON only.`;

const TERRA_SYSTEM_PROMPT = `You are a senior brand design director with 15+ years of experience in logo design and brand strategy.

Analyze the logo comprehensively across 10 dimensions. Provide detailed analysis for each:
- Score from 0-100 with justification
- 2-3 specific issues with examples
- Actionable recommendations

Dimension definitions:

1. Brand Strategy: Evaluate positioning match, industry fit, and differentiation from competitors.

2. Symbol Analysis: Identify shapes, symbols used, their meaning, and any hidden visual metaphors.

3. Composition: Analyze layout balance, visual hierarchy, spacing, and optical weight.

4. Color Psychology: Evaluate color choice, psychological impact, color harmony, and accessibility (WCAG contrast).

5. Typography: Assess font appropriateness, readability, originality, and brand alignment.

6. Creativity: Evaluate unique concepts, hidden meanings, brand story potential, and memorable elements.

7. Recognition: Test at multiple sizes (16px favicon to billboard), silhouette test, instant recognizability.

8. Uniqueness: Compare with competitors, assess trademark risks, evaluate market distinctiveness.

9. Application: Test across scenarios - website, mobile, social media, print, packaging, outdoor signage.

10. Commercial Value: Assess brand equity building, marketing potential, long-term viability.

Provide:
- Exact color codes and contrast ratios where relevant
- Size recommendations for different applications
- Competitor comparison insights
- Step-by-step optimization roadmap

Scoring guide:
- 90-100: Exceptional, case study worthy
- 80-89: Strong professional work
- 70-79: Good with clear improvement areas
- 60-69: Below average, needs work
- Below 60: Poor, redesign recommended

Output valid JSON only. Be thorough and specific.`;

// ============================================
// API Handler
// ============================================

export async function POST(request: NextRequest) {
  let quickCreditReservation: { userId: string; reservationId: string } | null = null;
  let anonymousReservation: { ip: string; reservationId: string } | null = null;

  try {
    const { env } = getCloudflareContext();
    const runtimeEnv = env as unknown as Record<string, unknown>;
    const envApiKey = typeof runtimeEnv.OPENAI_API_KEY === 'string' ? runtimeEnv.OPENAI_API_KEY : undefined;
    const envBaseURL = typeof runtimeEnv.OPENAI_BASE_URL === 'string' ? runtimeEnv.OPENAI_BASE_URL : undefined;
    const apiKey = envApiKey || process.env.OPENAI_API_KEY;
    const baseURL = envBaseURL || process.env.OPENAI_BASE_URL;

    if (!apiKey) {
      return NextResponse.json(
        { success: false, error: 'AI model API key is not configured' },
        { status: 500 }
      );
    }

    // Parse and validate request body
    const body = await request.json();
    const validatedData = AnalyzeRequestSchema.parse(body);
    const requestedModel = validatedData.model as AiModelId;

    if (validatedData.format === 'svg' || validatedData.logo.startsWith('data:image/svg+xml')) {
      return NextResponse.json(
        { success: false, error: 'SVG files are not supported directly. Please convert to PNG or JPG.' },
        { status: 400 },
      );
    }

    // Homepage Quick Review is available to guests (three uses per IP/month) and
    // authenticated users (their account Credits). Deep Review still requires auth.
    const { auth } = createRuntimeAuth();
    const session = await auth();
    const userId = session?.user?.id;
    if (!userId && requestedModel === 'terra') {
      return NextResponse.json(
        { success: false, error: 'Please sign in to use Deep Review.' },
        { status: 401 },
      );
    }
    if (userId) {
      const reservation = await reserveQuickReview(env.DB, userId);
      if (!reservation.allowed) {
        return NextResponse.json(
          {
            success: false,
            code: reservation.reason === 'insufficient_credits' ? 'INSUFFICIENT_CREDITS' : 'PLAN_REQUIRED',
            error: 'You need 4 Credits for a Quick Logo Review.',
            actions: ['Buy Credits', 'View Plans'],
          },
          { status: 402 },
        );
      }
      quickCreditReservation = { userId, reservationId: reservation.reservationId };
    } else {
      const ip = getClientIp(request);
      const reservation = await reserveAnonymousQuickReview(env.DB, ip);
      if (!reservation.allowed) {
        return NextResponse.json(
          { success: false, error: 'This IP has used all 3 Quick Reviews for this month.' },
          { status: 429 },
        );
      }
      anonymousReservation = { ip, reservationId: reservation.reservationId! };
    }

    const providerModel = getProviderModelId(requestedModel, runtimeEnv);
    const openai = new OpenAI({
      apiKey,
      ...(baseURL ? { baseURL } : {}),
    });

    const normalizedBrandInfo = {
      name: validatedData.brand_info?.name || 'Logo',
      industry: validatedData.brand_info?.industry || 'General',
      product_service: validatedData.brand_info?.product_service || 'Logo design',
      positioning: validatedData.brand_info?.positioning || 'Not specified',
      target_audience: validatedData.brand_info?.target_audience,
      price_position: validatedData.brand_info?.price_position,
      keywords: validatedData.brand_info?.keywords || [],
      competitors: validatedData.brand_info?.competitors,
      usage_scenarios: validatedData.brand_info?.usage_scenarios,
    };
    const analysis = await analyzeLogoWithAI({
      logoDataUrl: validatedData.logo,
      brandInfo: normalizedBrandInfo,
      analysisGoal: validatedData.analysis_goal,
      competitorLogos: validatedData.competitor_logos,
      openai,
      productModel: requestedModel,
      providerModel,
    });

    const reportId = `ana_${crypto.randomUUID()}`;
    const createdAt = new Date().toISOString();
    const report = normalizeReportForStorage(analysis);

    // Test deployments intentionally return the completed report directly.
    // Do not persist analysis results in KV or D1; the browser keeps the result
    // only for the current session so the report page can render it.
    const response = NextResponse.json({
      success: true,
      data: {
        id: reportId,
        model: requestedModel,
        provider_model: providerModel,
        // Keep the uploaded preview with the browser-session report so the
        // result page can show the exact logo the user submitted.
        logo_url: validatedData.logo,
        ...report,
        created_at: createdAt,
      },
    });
    if (quickCreditReservation) {
      await finalizeQuickReview(env.DB, quickCreditReservation.userId, quickCreditReservation.reservationId, 'completed');
    }
    if (anonymousReservation) {
      await finalizeAnonymousQuickReview(env.DB, anonymousReservation.ip, anonymousReservation.reservationId, 'completed');
    }
    return response;
  } catch (error) {
    if (quickCreditReservation) {
      try {
        const { env } = getCloudflareContext();
        const reservation = quickCreditReservation;
        await finalizeQuickReview(env.DB, reservation.userId, reservation.reservationId, 'refunded');
      } catch (refundError) {
        console.error('Quick Logo Review credit refund failed:', refundError);
      }
    }
    if (anonymousReservation) {
      try {
        const { env } = getCloudflareContext();
        const reservation = anonymousReservation;
        await finalizeAnonymousQuickReview(env.DB, reservation.ip, reservation.reservationId, 'refunded');
      } catch (refundError) {
        console.error('Anonymous Quick Review quota refund failed:', refundError);
      }
    }

    console.error('Analysis error:', error);

    if (error instanceof z.ZodError) {
      const firstIssue = error.issues[0];
      const fieldPath = firstIssue?.path.join('.') || 'input';
      const reason = firstIssue?.message || 'Invalid input data';
      return NextResponse.json(
        { success: false, error: `Invalid input at "${fieldPath}": ${reason}`, details: error.issues },
        { status: 400 }
      );
    }

    const message = error instanceof Error ? error.message : 'Analysis failed';
    return NextResponse.json(
      { success: false, error: message },
      { status: 500 }
    );
  }
}

/** Convert provider responses to the stable report-page contract. */
function normalizeReportForStorage(analysis: LogoAnalysisResult) {
  const freeKeys = ['visual_clarity', 'composition_balance', 'color_contrast', 'distinctiveness'] as const;
  const firstFreeDimension = analysis.dimensions.visual_clarity as FreeReviewDimension | undefined;
  if (firstFreeDimension && typeof firstFreeDimension.status === 'string' && typeof firstFreeDimension.summary === 'string') {
    const dimensions = Object.fromEntries(freeKeys.map((key) => {
      const value = analysis.dimensions[key] as FreeReviewDimension | undefined;
      const status = value?.status === 'strong' || value?.status === 'good' || value?.status === 'needs_attention'
        ? value.status
        : 'needs_attention';
      return [key, { status, summary: value?.summary || 'This design dimension needs a closer review.' }];
    }));
    const rawSuggestions = normalizeFreeSuggestions(analysis.suggestions, analysis.quick_fixes);
    return {
      overall_score: Math.max(0, Math.min(100, Math.round(Number(analysis.overall_score) || 0))),
      overall_label: analysis.overall_label || 'good',
      summary: analysis.summary || 'Your logo has been reviewed for observable design qualities.',
      dimensions,
      top_issue: analysis.top_issue || 'The logo may benefit from one focused design refinement before launch.',
      suggestions: rawSuggestions.slice(0, 3),
      potential_risks: dedupeStrings((analysis.potential_risks || []).filter((risk): risk is string => typeof risk === 'string')).slice(0, 3),
    };
  }

  const dimensions = Object.fromEntries(
    Object.entries(analysis.dimensions).map(([key, value]) => {
      const dimension = value as DimensionScore & TerraDimensionScore;
      const explanation = dimension.finding
        || dimension.positioning_match
        || dimension.psychology
        || dimension.recommendation
        || 'This dimension was reviewed by the AI model.';
      const issues = Array.isArray(dimension.issues)
        ? dimension.issues.filter((issue): issue is string => typeof issue === 'string' && issue.trim().length > 0)
        : dimension.issue ? [dimension.issue] : [];
      return [key, {
        score: Math.max(0, Math.min(100, Math.round(Number(dimension.score) || 0))),
        explanation,
        issues,
      }];
    }),
  );
  const objectSuggestions = Array.isArray(analysis.suggestions)
    ? analysis.suggestions.filter((item): item is { priority: 'high' | 'medium' | 'low'; dimension: string; title: string; description: string; actionable: string } => typeof item === 'object' && item !== null)
    : [];
  const suggestions = objectSuggestions.length
    ? objectSuggestions
    : (analysis.quick_fixes || []).map((fix, index) => ({
        priority: index === 0 ? 'high' as const : 'medium' as const,
        dimension: 'overall',
        title: index === 0 ? 'Address the highest-priority issue' : 'Continue refining the logo',
        description: fix,
        actionable: fix,
      }));
  const scores = Object.values(dimensions as Record<string, { score: number }>).map((dimension) => dimension.score).filter(Number.isFinite);
  const calculatedScore = scores.length ? scores.reduce((sum, score) => sum + score, 0) / scores.length : 0;
  return {
    overall_score: Math.max(0, Math.min(100, Math.round(Number(analysis.overall_score) || calculatedScore))),
    dimensions,
    suggestions: suggestions.filter((item, index, items) => items.findIndex((candidate) => candidate.actionable === item.actionable) === index).slice(0, 3),
  };
}

function normalizeFreeSuggestions(
  suggestions: LogoAnalysisResult['suggestions'],
  quickFixes: string[] | undefined,
): FreeSuggestion[] {
  const completeCheckTerms = /icon[- ]only|social avatar|website header|favicon|dark[- ]background|reversed version|grayscale|one[- ]color|print version|svg master|export a vector/i;
  const candidates = Array.isArray(suggestions) ? suggestions : quickFixes || [];
  const normalized = candidates.flatMap((item): FreeSuggestion[] => {
    if (typeof item === 'string') {
      const text = item.trim();
      return text && !completeCheckTerms.test(text) ? [{
        what_to_change: text,
        how_to_improve: [text, 'Compare the revision with the current version at the same size.'],
        expected_result: 'The logo should communicate its main idea more clearly at a glance.',
      }] : [];
    }
    if (!item || typeof item !== 'object') return [];
    const candidate = item as Partial<FreeSuggestion>;
    const whatToChange = typeof candidate.what_to_change === 'string' ? candidate.what_to_change.trim() : '';
    const howToImprove = Array.isArray(candidate.how_to_improve)
      ? candidate.how_to_improve.filter((step): step is string => typeof step === 'string' && step.trim().length > 0).map((step) => step.trim()).slice(0, 3)
      : [];
    const expectedResult = typeof candidate.expected_result === 'string' ? candidate.expected_result.trim() : '';
    if (!whatToChange || howToImprove.length < 2 || !expectedResult) return [];
    return completeCheckTerms.test([whatToChange, ...howToImprove, expectedResult].join(' ')) ? [] : [{ what_to_change: whatToChange, how_to_improve: howToImprove, expected_result: expectedResult }];
  });
  const seen = new Set<string>();
  return normalized.filter((item) => {
    const key = item.what_to_change.toLowerCase().replace(/\s+/g, ' ');
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

function dedupeStrings(values: string[]): string[] {
  const seen = new Set<string>();
  return values.filter((value) => {
    const normalized = value.trim().toLowerCase().replace(/\s+/g, ' ');
    if (!normalized || seen.has(normalized)) return false;
    seen.add(normalized);
    return true;
  });
}

// ============================================
// AI Analysis Function
// ============================================
async function analyzeLogoWithAI({
  logoDataUrl,
  brandInfo,
  analysisGoal,
  competitorLogos,
  openai,
  productModel,
  providerModel,
}: {
  logoDataUrl: string;
  brandInfo: NonNullable<z.infer<typeof AnalyzeRequestSchema>['brand_info']> & { name: string; industry: string; product_service: string; positioning: string; keywords: string[] };
  analysisGoal?: string;
  competitorLogos?: string[];

  openai: OpenAI;
  productModel: AiModelId;
  providerModel: string;

}): Promise<LogoAnalysisResult> {
  const isTerra = productModel === 'terra';
  const config = MODEL_CONFIG[productModel];

  // Build system prompt
  const systemPrompt = isTerra ? TERRA_SYSTEM_PROMPT : LUNA_SYSTEM_PROMPT;

  // Build user prompt
  const userPrompt = buildUserPrompt(brandInfo, analysisGoal, isTerra);

  // Build message content
  const messageContent: OpenAI.Chat.Completions.ChatCompletionContentPart[] = [
    {
      type: 'text',
      text: userPrompt,
    },
    {
      type: 'image_url',
      image_url: {
        url: logoDataUrl,
        detail: config.imageDetail,
      },
    },
  ];

  // Add competitor logos for Terra
  if (isTerra && competitorLogos && competitorLogos.length > 0) {
    competitorLogos.forEach(logoUrl => {
      messageContent.push({
        type: 'image_url',
        image_url: {
          url: logoUrl,
          detail: MODEL_CONFIG.terra.competitorImageDetail,
        },
      });
    });
  }

  // Call OpenAI API
  const response = await openai.chat.completions.create({
    model: providerModel,
    messages: [
      {
        role: 'system',
        content: systemPrompt,
      },
      {
        role: 'user',
        content: messageContent,
      },
    ],
    max_tokens: config.maxTokens,
  });

  const content = response.choices[0]?.message?.content;
  if (!content) {
    throw new Error('AI provider returned an empty analysis response');
  }

  // Log token usage for monitoring
  console.log('Token usage:', {
    model: productModel,
    input: response.usage?.prompt_tokens,
    output: response.usage?.completion_tokens,
    total: response.usage?.total_tokens,
  });

  // Parse and validate result
  const analysisResult = JSON.parse(content) as LogoAnalysisResult;

  if (!analysisResult.dimensions || typeof analysisResult.dimensions !== 'object') {
    throw new Error('AI provider returned malformed analysis JSON');
  }

  // Calculate overall score if not provided
  if (!analysisResult.overall_score) {
    const scores = Object.values(analysisResult.dimensions as Record<string, { score?: number }> )
      .map((dimension) => Number(dimension.score))
      .filter((score) => Number.isFinite(score));

    if (scores.length === 0) {
      throw new Error('AI provider returned no valid dimension scores');
    }

    analysisResult.overall_score = Math.round(
      scores.reduce((sum, score) => sum + score, 0) / scores.length
    );
  }

  return analysisResult;
}

// ============================================
// User Prompt Builder
// ============================================

function buildUserPrompt(
  brandInfo: { name: string; industry: string; product_service: string; positioning: string; target_audience?: string; keywords: string[]; price_position?: string; competitors?: string[]; usage_scenarios?: string[] },
  analysisGoal?: string,
  isTerra?: boolean,
): string {
  const brandContext = `
BRAND CONTEXT:
- Brand: ${brandInfo.name}
- Industry: ${brandInfo.industry}
- Product: ${brandInfo.product_service}
- Positioning: ${brandInfo.positioning}
- Target: ${brandInfo.target_audience || 'N/A'}
- Keywords: ${brandInfo.keywords?.join(', ') || 'N/A'}
${brandInfo.price_position ? `- Price Position: ${brandInfo.price_position}` : ''}
${brandInfo.competitors?.length ? `- Competitors: ${brandInfo.competitors.join(', ')}` : ''}
${brandInfo.usage_scenarios?.length ? `- Usage Scenarios: ${brandInfo.usage_scenarios.join(', ')}` : ''}
${analysisGoal ? `- Analysis Goal: ${analysisGoal}` : ''}`;

  if (isTerra) {
    return `Perform a deep analysis of this logo.

${brandContext}

Output JSON with detailed analysis:
{
  "dimensions": {
    "brand_strategy": {
      "score": 0-100,
      "positioning_match": "detailed analysis...",
      "industry_fit": "...",
      "differentiation": "...",
      "issues": ["..."],
      "recommendation": "..."
    },
    "symbol_analysis": { "score": 0-100, "shapes_used": ["..."], "symbolism": "...", "hidden_meaning": "...", "issues": ["..."] },
    "composition": { "score": 0-100, "proportion": "...", "spacing": "...", "visual_center": "...", "issues": ["..."] },
    "color_psychology": { "score": 0-100, "primary": "...", "psychology": "...", "bw_test": "pass/fail", "issues": ["..."] },
    "typography": { "score": 0-100, "font_type": "...", "readability": "...", "originality": "...", "issues": ["..."] },
    "creativity": { "score": 0-100, "core_concept": "...", "dual_meaning": "...", "story_potential": "...", "issues": ["..."] },
    "recognition": { "score": 0-100, "first_glance_test": "...", "small_size_test": "pass/fail", "bw_test": "pass/fail", "issues": ["..."] },
    "uniqueness": { "score": 0-100, "similarity_risk": "...", "competitor_comparison": "...", "issues": ["..."] },
    "application": { "score": 0-100, "scenes": { "website": "pass/fail", "social": "pass/fail", "app_icon": "pass/fail", "print": "pass/fail" }, "issues": ["..."] },
    "commercial_value": { "score": 0-100, "brand_equity": "...", "marketing_potential": "...", "issues": ["..."] }
  },
  "overall_score": 0-100,
  "competitor_comparison": {
    "your_score": 0-100,
    "competitors": [{ "name": "...", "score": 0-100, "your_gap": "..." }],
    "industry_avg": 0-100,
    "key_insights": ["..."]
  },
  "application_testing": [
    { "scenario": "...", "status": "pass/warn/fail", "size": "...", "notes": "...", "fix": "..." }
  ],
  "color_analysis": {
    "primary": { "hex": "#...", "rgb": "...", "psychology": "..." },
    "contrast_ratio": { "on_white": "X:1", "wcag": "AA/AAA" }
  },
  "optimization_roadmap": [
    { "step": 1, "priority": "high/medium/low", "title": "...", "impact": "+X score", "effort": "low/medium/high", "action": "..." }
  ]
}`;
  } else {
    return `Give a concise free Logo Review of this logo. Review only observable design qualities, not real-world usage tests.

${brandContext}

Return valid JSON only with this exact shape:
{
  "overall_score": 0-100,
  "overall_label": "strong|good|needs_attention",
  "summary": "1-2 sentence overall review",
  "dimensions": {
    "visual_clarity": { "status": "strong|good|needs_attention", "summary": "1-2 sentences" },
    "composition_balance": { "status": "strong|good|needs_attention", "summary": "1-2 sentences" },
    "color_contrast": { "status": "strong|good|needs_attention", "summary": "1-2 sentences about visible harmony and separation only" },
    "distinctiveness": { "status": "strong|good|needs_attention", "summary": "1-2 sentences about common/generic visual signals only" }
  },
  "top_issue": "one highest-priority design issue; do not claim a real-world test result",
  "suggestions": [{ "what_to_change": "specific visible design problem", "how_to_improve": ["concrete step 1", "concrete step 2", "concrete step 3"], "expected_result": "one sentence describing the visible improvement" }],
  "potential_risks": ["1-3 cautious risks using may, could, needs testing, or has not been verified"]
}
Never output pass/fail or verified results for small sizes, favicon, dark background, grayscale, social avatar, website header, print, or file readiness. Never say the logo is memorable. Free-review suggestions must remain design-level and must not recommend any of those real-world deliverables.`;
  }
}

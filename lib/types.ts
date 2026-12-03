/**
 * Shared type definitions for LogoReview.org
 */

// ============================================
// Brand Information
// ============================================

export interface BrandInfo {
  name: string;
  industry: string;
  product_service: string;
  positioning?: string;
  target_audience?: string;
  price_position?: 'budget' | 'mid-range' | 'premium' | 'luxury';
  keywords?: string[];
  competitors?: string[];
  usage_scenarios?: string[];
}

export type AnalysisGoal = 'evaluate' | 'redesign' | 'trademark' | 'competitor';

// ============================================
// Dimension Scores
// ============================================

export interface LunaDimensionScore {
  score: number;
  finding: string;
  issue?: string;
}

export interface TerraDimensionScore {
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
}

// ============================================
// Analysis Result
// ============================================

export interface LunaAnalysisResult {
  id: string;
  model: 'luna';
  overall_score: number;
  dimensions: Record<string, LunaDimensionScore>;
  top_3_issues: string[];
  quick_fixes: string[];
  created_at: string;
}

export interface TerraAnalysisResult {
  id: string;
  model: 'terra';
  overall_score: number;
  dimensions: Record<string, TerraDimensionScore>;
  competitor_comparison?: {
    your_score: number;
    competitors: Array<{
      name: string;
      score: number;
      your_gap: string;
    }>;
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
    primary: {
      hex: string;
      rgb: string;
      psychology: string;
    };
    secondary?: {
      hex: string;
      rgb: string;
      psychology: string;
    };
    contrast_ratio: {
      on_white: string;
      wcag: string;
    };
  };
  optimization_roadmap?: Array<{
    step: number;
    priority: 'high' | 'medium' | 'low';
    title: string;
    impact: string;
    effort: 'low' | 'medium' | 'high';
    action: string;
  }>;
  created_at: string;
}

export type AnalysisResult = LunaAnalysisResult | TerraAnalysisResult;

// ============================================
// API Types
// ============================================

export interface AnalyzeRequest {
  logo: string;
  format: 'jpg' | 'jpeg' | 'png' | 'svg';
  filename?: string;
  model: 'luna' | 'terra';
  brand_info: BrandInfo;
  analysis_goal?: AnalysisGoal;
  competitor_logos?: string[];
}

export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: string;
  details?: Array<{ path: string[]; message: string }>;
}

// ============================================
// Industry Options
// ============================================

export const INDUSTRY_OPTIONS = [
  'Technology / Software',
  'Food & Beverage',
  'Fashion & Apparel',
  'Finance & Banking',
  'Healthcare & Medical',
  'Education',
  'Entertainment & Media',
  'Retail & E-commerce',
  'Real Estate',
  'Travel & Hospitality',
  'Automotive',
  'Energy & Environment',
  'Non-profit',
  'Other',
] as const;

// ============================================
// Usage Scenario Options
// ============================================

export const USAGE_SCENARIO_OPTIONS = [
  'Website',
  'Social Media',
  'Mobile App Icon',
  'Business Card',
  'Packaging',
  'Outdoor Advertising',
  'Store Signage',
] as const;

// ============================================
// Analysis Goal Options
// ============================================

export const ANALYSIS_GOAL_OPTIONS = [
  { value: 'evaluate', label: 'Evaluate existing logo' },
  { value: 'redesign', label: 'Plan a logo redesign' },
  { value: 'trademark', label: 'Check before trademark registration' },
  { value: 'competitor', label: 'Compare with competitors' },
] as const;

// ============================================
// Dimension Names
// ============================================

export const DIMENSION_NAMES: Record<string, string> = {
  brand_strategy: 'Brand Strategy',
  symbol_analysis: 'Symbol Analysis',
  composition: 'Composition',
  color_psychology: 'Color Psychology',
  typography: 'Typography',
  creativity: 'Creativity',
  recognition: 'Recognition',
  uniqueness: 'Uniqueness',
  application: 'Application',
  commercial_value: 'Commercial Value',
};

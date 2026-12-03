'use client';

import { useState } from 'react';
import { ChevronRight, ChevronLeft, Check, AlertCircle } from 'lucide-react';
import {
  INDUSTRY_OPTIONS,
  USAGE_SCENARIO_OPTIONS,
  ANALYSIS_GOAL_OPTIONS,
  type BrandInfo,
  type AnalysisGoal,
} from '@/lib/types';

interface BrandInfoFormProps {
  onSubmit: (data: { brandInfo: BrandInfo; analysisGoal?: AnalysisGoal }) => void;
  onBack: () => void;
  isLoading?: boolean;
  billingNotice?: string;
}

type FormData = {
  name: string;
  industry: string;
  product_service: string;
  positioning: string;
  target_audience: string;
  price_position?: 'budget' | 'mid-range' | 'premium' | 'luxury';
  keywords: string[];
  competitors: string[];
  usage_scenarios: string[];
  analysis_goal?: AnalysisGoal;
};

type Step = 1 | 2;

export function BrandInfoForm({ onSubmit, onBack, isLoading = false, billingNotice }: BrandInfoFormProps) {
  const [step, setStep] = useState<Step>(1);
  const [formData, setFormData] = useState<FormData>({
    name: '',
    industry: '',
    product_service: '',
    positioning: '',
    target_audience: '',
    keywords: [],
    competitors: [],
    usage_scenarios: [],
  });
  const [keywordInput, setKeywordInput] = useState('');
  const [competitorInput, setCompetitorInput] = useState('');
  const [errors, setErrors] = useState<Partial<Record<keyof FormData, string>>>({});

  const validateStep = (currentStep: Step): boolean => {
    const newErrors: Partial<Record<keyof FormData, string>> = {};

    if (currentStep === 1) {
      if (!formData.name.trim()) newErrors.name = 'Name is required';
      if (!formData.industry) newErrors.industry = 'Industry/Category is required';
      if (!formData.product_service.trim()) newErrors.product_service = 'Description is required';
      if (!formData.positioning.trim()) newErrors.positioning = 'Style/Vibe is required';
      else if (formData.positioning.trim().length < 5) newErrors.positioning = 'Please provide at least 5 characters';
      if (formData.keywords.length < 1) newErrors.keywords = 'Please add at least 1 keyword';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep(step)) {
      if (step < 2) {
        setStep(2);
      }
    }
  };

  const handlePrevious = () => {
    if (step > 1) {
      setStep(1);
    } else {
      onBack();
    }
  };

  const handleSubmit = () => {
    onSubmit({
      brandInfo: {
        name: formData.name,
        industry: formData.industry,
        product_service: formData.product_service,
        positioning: formData.positioning,
        target_audience: formData.target_audience || undefined,
        price_position: formData.price_position,
        keywords: formData.keywords.length > 0 ? formData.keywords : undefined,
        competitors: formData.competitors.length > 0 ? formData.competitors : undefined,
        usage_scenarios: formData.usage_scenarios.length > 0 ? formData.usage_scenarios : undefined,
      },
      analysisGoal: formData.analysis_goal,
    });
  };

  const handleSkip = () => {
    onSubmit({
      brandInfo: {
        name: formData.name,
        industry: formData.industry,
        product_service: formData.product_service,
        positioning: formData.positioning,
        keywords: formData.keywords,
      },
    });
  };

  const addKeyword = () => {
    const keyword = keywordInput.trim();
    if (keyword && !formData.keywords.includes(keyword) && formData.keywords.length < 5) {
      setFormData({ ...formData, keywords: [...formData.keywords, keyword] });
      setKeywordInput('');
    }
  };

  const removeKeyword = (keyword: string) => {
    setFormData({ ...formData, keywords: formData.keywords.filter((k) => k !== keyword) });
  };

  const addCompetitor = () => {
    const competitor = competitorInput.trim();
    if (competitor && !formData.competitors.includes(competitor) && formData.competitors.length < 5) {
      setFormData({ ...formData, competitors: [...formData.competitors, competitor] });
      setCompetitorInput('');
    }
  };

  const removeCompetitor = (competitor: string) => {
    setFormData({ ...formData, competitors: formData.competitors.filter((c) => c !== competitor) });
  };

  const toggleScenario = (scenario: string) => {
    if (formData.usage_scenarios.includes(scenario)) {
      setFormData({ ...formData, usage_scenarios: formData.usage_scenarios.filter((s) => s !== scenario) });
    } else if (formData.usage_scenarios.length < 7) {
      setFormData({ ...formData, usage_scenarios: [...formData.usage_scenarios, scenario] });
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto">
      {/* Progress indicator */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-2">
          {[1, 2].map((s) => (
            <div key={s} className="flex items-center">
              <div
                className={`
                  flex h-10 w-10 items-center justify-center rounded-full text-sm font-semibold
                  ${step >= s ? 'bg-solar-amber text-white' : 'bg-gray-200 text-gray-500'}
                `}
              >
                {step > s ? <Check className="h-5 w-5" /> : s}
              </div>
              {s < 2 && (
                <div className={`h-1 w-32 ${step > s ? 'bg-solar-amber' : 'bg-gray-200'}`} />
              )}
            </div>
          ))}
        </div>
        <div className="flex justify-between text-xs text-muted-foreground">
          <span>Basic Info (Required)</span>
          <span>Extra Details (Optional)</span>
        </div>
      </div>

      {/* Step 1: Basic Info (Required) */}
      {step === 1 && (
        <div className="space-y-5">
          {/* Helper text */}
          <div className="rounded-lg bg-solar-amber/10 px-4 py-3 text-sm text-foreground">
            <strong>Help AI analyze your logo better:</strong> These details allow us to provide context-aware feedback specific to your logo&apos;s purpose.
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label className="block text-sm font-medium text-foreground mb-1">
                Name <span className="text-alert-red">*</span>
              </label>
              <p className="text-xs text-muted-foreground mb-2">The name this logo represents</p>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="e.g., TechFlow, MyApp, DesignStudio"
                className="w-full rounded-lg border border-border bg-background px-4 py-2.5 text-foreground focus:outline-none focus:ring-2 focus:ring-solar-amber"
              />
              {errors.name && (
                <p className="mt-1 text-sm text-alert-red flex items-center gap-1">
                  <AlertCircle className="h-4 w-4" />
                  {errors.name}
                </p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-1">
                Industry/Category <span className="text-alert-red">*</span>
              </label>
              <p className="text-xs text-muted-foreground mb-2">Helps compare with industry standards</p>
              <select
                value={formData.industry}
                onChange={(e) => setFormData({ ...formData, industry: e.target.value })}
                className="w-full rounded-lg border border-border bg-background px-4 py-2.5 text-foreground focus:outline-none focus:ring-2 focus:ring-solar-amber"
              >
                <option value="">Select category...</option>
                {INDUSTRY_OPTIONS.map((industry) => (
                  <option key={industry} value={industry}>
                    {industry}
                  </option>
                ))}
              </select>
              {errors.industry && (
                <p className="mt-1 text-sm text-alert-red flex items-center gap-1">
                  <AlertCircle className="h-4 w-4" />
                  {errors.industry}
                </p>
              )}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-foreground mb-1">
              Description <span className="text-alert-red">*</span>
            </label>
            <p className="text-xs text-muted-foreground mb-2">What does this logo represent? (product, service, organization, etc.)</p>
            <textarea
              value={formData.product_service}
              onChange={(e) => setFormData({ ...formData, product_service: e.target.value })}
              placeholder="e.g., A productivity app for remote teams, a specialty coffee roaster, an indie game studio"
              rows={2}
              className="w-full rounded-lg border border-border bg-background px-4 py-2.5 text-foreground focus:outline-none focus:ring-2 focus:ring-solar-amber resize-none"
            />
            {errors.product_service && (
              <p className="mt-1 text-sm text-alert-red flex items-center gap-1">
                <AlertCircle className="h-4 w-4" />
                {errors.product_service}
              </p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-foreground mb-1">
              Style/Vibe <span className="text-alert-red">*</span>
            </label>
            <p className="text-xs text-muted-foreground mb-2">What personality should the logo convey?</p>
            <textarea
              value={formData.positioning}
              onChange={(e) => setFormData({ ...formData, positioning: e.target.value })}
              placeholder="e.g., Modern and minimalist, playful and friendly, professional and trustworthy"
              rows={2}
              className="w-full rounded-lg border border-border bg-background px-4 py-2.5 text-foreground focus:outline-none focus:ring-2 focus:ring-solar-amber resize-none"
            />
            {errors.positioning && (
              <p className="mt-1 text-sm text-alert-red flex items-center gap-1">
                <AlertCircle className="h-4 w-4" />
                {errors.positioning}
              </p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-foreground mb-1">
              Keywords <span className="text-alert-red">*</span> <span className="text-xs text-muted-foreground">(1-5)</span>
            </label>
            <p className="text-xs text-muted-foreground mb-2">Core attributes that describe the logo&apos;s identity</p>
            <div className="flex gap-2 mb-2 flex-wrap">
              {formData.keywords.map((keyword) => (
                <span
                  key={keyword}
                  className="inline-flex items-center gap-1 rounded-full bg-solar-amber/10 px-3 py-1 text-sm text-solar-amber"
                >
                  {keyword}
                  <button
                    type="button"
                    onClick={() => removeKeyword(keyword)}
                    className="hover:text-solar-amber/70"
                  >
                    ×
                  </button>
                </span>
              ))}
            </div>
            <div className="flex gap-2">
              <input
                type="text"
                value={keywordInput}
                onChange={(e) => setKeywordInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addKeyword())}
                placeholder="e.g., tech, innovative, bold, eco-friendly"
                className="flex-1 rounded-lg border border-border bg-background px-4 py-2 text-foreground focus:outline-none focus:ring-2 focus:ring-solar-amber"
                disabled={formData.keywords.length >= 5}
              />
              <button
                type="button"
                onClick={addKeyword}
                disabled={formData.keywords.length >= 5}
                className="rounded-lg bg-solar-amber px-4 py-2 text-sm font-medium text-white hover:bg-solar-amber/90 disabled:opacity-50"
              >
                Add
              </button>
            </div>
            {errors.keywords && (
              <p className="mt-1 text-sm text-alert-red flex items-center gap-1">
                <AlertCircle className="h-4 w-4" />
                {errors.keywords}
              </p>
            )}
          </div>
        </div>
      )}

      {/* Step 2: Additional Context (Optional) */}
      {step === 2 && (
        <div className="space-y-6">
          {/* Helper text */}
          <div className="rounded-lg bg-blue-50 px-4 py-3 text-sm text-foreground">
            <strong>Optional:</strong> Provide more context for deeper insights. Skip if you want quick results.
          </div>

          <div>
            <label className="block text-sm font-medium text-foreground mb-1">
              Who will see this logo? <span className="text-xs text-muted-foreground">(Optional)</span>
            </label>
            <p className="text-xs text-muted-foreground mb-2">Your target viewers or users</p>
            <textarea
              value={formData.target_audience}
              onChange={(e) => setFormData({ ...formData, target_audience: e.target.value })}
              placeholder="e.g., Young professionals aged 25-35, gamers, enterprise decision makers"
              rows={2}
              className="w-full rounded-lg border border-border bg-background px-4 py-2.5 text-foreground focus:outline-none focus:ring-2 focus:ring-solar-amber resize-none"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-foreground mb-1">
              Price Position <span className="text-xs text-muted-foreground">(Optional)</span>
            </label>
            <p className="text-xs text-muted-foreground mb-2">Does the logo match the price point?</p>
            <div className="flex gap-2">
              {(['budget', 'mid-range', 'premium', 'luxury'] as const).map((position) => (
                <button
                  key={position}
                  type="button"
                  onClick={() => setFormData({ ...formData, price_position: position })}
                  className={`
                    flex-1 rounded-lg border px-3 py-2 text-sm font-medium transition-all
                    ${formData.price_position === position
                      ? 'border-solar-amber bg-solar-amber/10 text-solar-amber'
                      : 'border-border bg-background text-muted-foreground hover:border-solar-amber/50'
                    }
                  `}
                >
                  {position.charAt(0).toUpperCase() + position.slice(1).replace('-', ' ')}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-foreground mb-1">
              Analysis Goal <span className="text-xs text-muted-foreground">(Optional)</span>
            </label>
            <div className="grid gap-2">
              {ANALYSIS_GOAL_OPTIONS.map((option) => (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => setFormData({ ...formData, analysis_goal: option.value })}
                  className={`
                    w-full rounded-lg border px-4 py-3 text-left text-sm transition-all
                    ${formData.analysis_goal === option.value
                      ? 'border-solar-amber bg-solar-amber/10'
                      : 'border-border bg-background hover:border-solar-amber/50'
                    }
                  `}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-foreground mb-1">
              Main Competitors <span className="text-xs text-muted-foreground">(Optional, up to 5)</span>
            </label>
            <div className="flex gap-2 mb-2 flex-wrap">
              {formData.competitors.map((competitor) => (
                <span
                  key={competitor}
                  className="inline-flex items-center gap-1 rounded-full bg-gray-100 px-3 py-1 text-sm text-gray-700"
                >
                  {competitor}
                  <button
                    type="button"
                    onClick={() => removeCompetitor(competitor)}
                    className="hover:text-gray-500"
                  >
                    ×
                  </button>
                </span>
              ))}
            </div>
            <div className="flex gap-2">
              <input
                type="text"
                value={competitorInput}
                onChange={(e) => setCompetitorInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addCompetitor())}
                placeholder="e.g., Apple, Samsung"
                className="flex-1 rounded-lg border border-border bg-background px-4 py-2 text-foreground focus:outline-none focus:ring-2 focus:ring-solar-amber"
                disabled={formData.competitors.length >= 5}
              />
              <button
                type="button"
                onClick={addCompetitor}
                disabled={formData.competitors.length >= 5}
                className="rounded-lg bg-gray-200 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-300 disabled:opacity-50"
              >
                Add
              </button>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-foreground mb-1">
              Usage Scenarios <span className="text-xs text-muted-foreground">(Optional)</span>
            </label>
            <div className="grid grid-cols-2 gap-2">
              {USAGE_SCENARIO_OPTIONS.map((scenario) => (
                <button
                  key={scenario}
                  type="button"
                  onClick={() => toggleScenario(scenario)}
                  className={`
                    rounded-lg border px-3 py-2 text-left text-sm transition-all
                    ${formData.usage_scenarios.includes(scenario)
                      ? 'border-solar-amber bg-solar-amber/10 text-solar-amber'
                      : 'border-border bg-background text-muted-foreground hover:border-solar-amber/50'
                    }
                  `}
                >
                  {scenario}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Navigation */}
      {billingNotice && (
        <p className="mt-6 rounded-lg border border-solar-amber/25 bg-solar-amber/10 px-4 py-3 text-xs leading-5 text-graphite-ink">
          {billingNotice}
        </p>
      )}
      <div className="mt-8 flex justify-between">
        <button
          type="button"
          onClick={handlePrevious}
          disabled={isLoading}
          className="flex items-center gap-2 rounded-lg border border-border bg-background px-6 py-3 text-sm font-medium text-foreground hover:bg-gray-50 disabled:opacity-50"
        >
          <ChevronLeft className="h-4 w-4" />
          {step === 1 ? 'Back to Upload' : 'Previous'}
        </button>

        {step === 1 ? (
          <button
            type="button"
            onClick={handleNext}
            disabled={isLoading}
            className="flex items-center gap-2 rounded-lg bg-solar-amber px-6 py-3 text-sm font-semibold text-white hover:bg-solar-amber/90 disabled:opacity-50"
          >
            Next
            <ChevronRight className="h-4 w-4" />
          </button>
        ) : (
          <div className="flex gap-3">
            <button
              type="button"
              onClick={handleSkip}
              disabled={isLoading}
              className="flex items-center gap-2 rounded-lg border border-border bg-background px-6 py-3 text-sm font-medium text-foreground hover:bg-gray-50 disabled:opacity-50"
            >
              Skip & Analyze
            </button>
            <button
              type="button"
              onClick={handleSubmit}
              disabled={isLoading}
              className="flex items-center gap-2 rounded-lg bg-solar-amber px-6 py-3 text-sm font-semibold text-white hover:bg-solar-amber/90 disabled:opacity-50"
            >
              {isLoading ? (
                <>
                  <div className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                  Analyzing...
                </>
              ) : (
                <>
                  Start Analysis
                  <ChevronRight className="h-4 w-4" />
                </>
              )}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

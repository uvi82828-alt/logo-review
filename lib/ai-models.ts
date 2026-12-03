/**
 * AI model configuration for logo analysis.
 *
 * Product names:
 * - Luna: faster, lower-cost analysis model
 * - Terra: deeper, premium analysis model
 *
 * Runtime model IDs can be overridden with environment variables so production
 * can point to any OpenAI-compatible provider/model without code changes.
 */

export const AI_MODEL_IDS = ['luna', 'terra'] as const;
export type AiModelId = (typeof AI_MODEL_IDS)[number];

export interface AiModelConfig {
  id: AiModelId;
  label: string;
  tagline: string;
  description: string;
  requiresPaidTier: boolean;
  defaultProviderModel: string;
}

export const AI_MODELS: Record<AiModelId, AiModelConfig> = {
  luna: {
    id: 'luna',
    label: 'Luna',
    tagline: 'Fast review',
    description: 'Quick AI logo analysis for everyday checks.',
    requiresPaidTier: false,
    defaultProviderModel: 'openai/gpt-5.6-luna',
  },
  terra: {
    id: 'terra',
    label: 'Terra',
    tagline: 'Deep review',
    description: 'More detailed AI logo analysis for professional decisions.',
    requiresPaidTier: true,
    defaultProviderModel: 'openai/gpt-5.6-terra',
  },
};

export function isAiModelId(value: unknown): value is AiModelId {
  return typeof value === 'string' && AI_MODEL_IDS.includes(value as AiModelId);
}

export function getProviderModelId(model: AiModelId, env?: Record<string, unknown>): string {
  const lunaOverride = typeof env?.LUNA_MODEL === 'string' ? env.LUNA_MODEL : undefined;
  const terraOverride = typeof env?.TERRA_MODEL === 'string' ? env.TERRA_MODEL : undefined;

  if (model === 'luna') {
    return lunaOverride || AI_MODELS.luna.defaultProviderModel;
  }

  return terraOverride || AI_MODELS.terra.defaultProviderModel;
}

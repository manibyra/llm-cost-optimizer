
import type { Model, TaskType } from './types';

// Pricing in USD per 1 million tokens.
// Pricing and model availability require verification.
export const PRICING_CHECKED = '2026-12-16';

export const MODELS: Model[] = [
  // OpenAI
  {
    id: 'gpt-6.3-astra',
    name: 'GPT-6.3 Astra',
    provider: 'OpenAI',
    input: 8,
    output: 40,
    cachedInput: 0.4,
    batchDiscount: 0.5,
    tier: 'frontier',
    tasks: ['chat', 'code', 'rag', 'agentic'],
    source: 'https://developers.openai.com/api/docs/pricing'
  },
  {
    id: 'gpt-6.2-sol',
    name: 'GPT-6.2 Sol',
    provider: 'OpenAI',
    input: 2,
    output: 10,
    cachedInput: 0.1,
    batchDiscount: 0.5,
    tier: 'balanced',
    tasks: ['chat', 'code', 'rag', 'summarisation'],
    source: 'https://developers.openai.com/api/docs/pricing'
  },
  {
    id: 'gpt-6-luna',
    name: 'GPT-6 Luna',
    provider: 'OpenAI',
    input: 0.1,
    output: 0.5,
    cachedInput: 0.01,
    batchDiscount: 0.5,
    tier: 'economy',
    tasks: ['classification', 'summarisation', 'chat'],
    source: 'https://developers.openai.com/api/docs/pricing'
  },

  // Anthropic
  {
    id: 'claude-fable-5-2',
    name: 'Claude Fable 5.2',
    provider: 'Anthropic',
    input: 8,
    output: 40,
    cachedInput: 0.2,
    batchDiscount: 0.5,
    tier: 'frontier',
    tasks: ['chat', 'code', 'rag', 'agentic'],
    source: 'https://platform.claude.com/docs/en/about-claude/pricing'
  },
  {
    id: 'claude-sonnet-5-5',
    name: 'Claude Sonnet 5.5',
    provider: 'Anthropic',
    input: 2,
    output: 10,
    cachedInput: 0.1,
    batchDiscount: 0.5,
    tier: 'balanced',
    tasks: ['chat', 'code', 'rag', 'summarisation'],
    source: 'https://platform.claude.com/docs/en/about-claude/pricing'
  },
  {
    id: 'claude-haiku-5-5',
    name: 'Claude Haiku 5.5',
    provider: 'Anthropic',
    input: 0.1,
    output: 0.5,
    cachedInput: 0.01,
    batchDiscount: 0.5,
    tier: 'economy',
    tasks: ['classification', 'summarisation', 'chat'],
    source: 'https://platform.claude.com/docs/en/about-claude/pricing'
  },

  // Google
  {
    id: 'gemini-3.1-pro',
    name: 'Gemini 3.1 Pro',
    provider: 'Google',
    input: 3.6,
    output: 21.6,
    cachedInput: 0.36,
    batchDiscount: 0.5,
    tier: 'frontier',
    tasks: ['chat', 'code', 'rag', 'agentic'],
    source: 'https://cloud.google.com/vertex-ai/generative-ai/pricing'
  },
  {
    id: 'gemini-3.8-flash',
    name: 'Gemini 3.8 Flash',
    provider: 'Google',
    input: 1.35,
    output: 8.1,
    cachedInput: 0.135,
    batchDiscount: 0.5,
    tier: 'balanced',
    tasks: ['chat', 'code', 'rag', 'summarisation'],
    source: 'https://cloud.google.com/vertex-ai/generative-ai/pricing'
  },
  {
    id: 'gemini-2.0-flash-lite',
    name: 'Gemini 2.0 Flash Lite',
    provider: 'Google',
    input: 0.075,
    output: 0.3,
    cachedInput: 0.01,
    batchDiscount: 0.5,
    tier: 'economy',
    tasks: ['classification', 'summarisation', 'chat'],
    source: 'https://ai.google.dev/gemini-api/docs/pricing'
  },

  // Mistral
  {
    id: 'mistral-large-4',
    name: 'Mistral Large 4',
    provider: 'Mistral',
    input: 0.7,
    output: 2.1,
    cachedInput: 0.07,
    tier: 'frontier',
    tasks: ['chat', 'code', 'rag', 'agentic'],
    source: 'https://docs.mistral.ai/inference/pricing'
  },
  {
    id: 'mistral-small-4',
    name: 'Mistral Small 4',
    provider: 'Mistral',
    input: 0.15,
    output: 0.6,
    cachedInput: 0.015,
    tier: 'balanced',
    tasks: ['chat', 'code', 'rag', 'summarisation'],
    source: 'https://docs.mistral.ai/inference/pricing'
  },
  {
    id: 'ministral-3-3b',
    name: 'Ministral 3 3B',
    provider: 'Mistral',
    input: 0.1,
    output: 0.1,
    cachedInput: 0.01,
    tier: 'economy',
    tasks: ['classification', 'summarisation', 'chat'],
    source: 'https://docs.mistral.ai/inference/pricing'
  },

  // DeepSeek
  {
    id: 'deepseek-v4-pro',
    name: 'DeepSeek V4-Pro',
    provider: 'DeepSeek',
    input: 0.66,
    output: 1.98,
    cachedInput: 0.022,
    tier: 'frontier',
    tasks: ['chat', 'code', 'rag', 'agentic'],
    source: 'https://deepseek.ai/pricing',
    notes: 'Off-peak rates; peak-hour pricing can double.'
  },
  {
    id: 'deepseek-v4.1-flash',
    name: 'DeepSeek V4.1-Flash',
    provider: 'DeepSeek',
    input: 0.15,
    output: 0.6,
    cachedInput: 0.003,
    tier: 'balanced',
    tasks: ['chat', 'code', 'rag', 'summarisation'],
    source: 'https://deepseek.ai/pricing',
    notes: 'Off-peak rates; peak-hour pricing can double.'
  },
  {
    id: 'deepseek-v4.1-flash-economy',
    name: 'DeepSeek V4.1-Flash (economy route)',
    provider: 'DeepSeek',
    input: 0.15,
    output: 0.6,
    cachedInput: 0.003,
    tier: 'economy',
    tasks: ['classification', 'summarisation', 'chat'],
    source: 'https://deepseek.ai/pricing'
  },

  // Groq
  {
    id: 'openai/gpt-oss-120b',
    name: 'GPT-OSS 120B',
    provider: 'Groq (open-weight)',
    input: 0.33,
    output: 0.71,
    batchDiscount: 0.5,
    tier: 'frontier',
    tasks: ['chat', 'code', 'rag', 'agentic'],
    source: 'https://console.groq.com/docs/models'
  },
  {
    id: 'qwen/qwen3.8-27b',
    name: 'Qwen 3.8 27B',
    provider: 'Groq (open-weight)',
    input: 0.8,
    output: 4,
    batchDiscount: 0.5,
    tier: 'balanced',
    tasks: ['chat', 'code', 'rag', 'summarisation'],
    source: 'https://console.groq.com/docs/models'
  },
  {
    id: 'openai/gpt-oss-20b',
    name: 'GPT-OSS 20B',
    provider: 'Groq (open-weight)',
    input: 0.17,
    output: 0.36,
    batchDiscount: 0.5,
    tier: 'economy',
    tasks: ['classification', 'summarisation', 'chat'],
    source: 'https://console.groq.com/docs/models'
  }
];

// Model quality ranking
export const tierRank = {
  economy: 0,
  balanced: 1,
  frontier: 2
} as const;

// Find a model using its ID
export function getModel(id: string) {
  return MODELS.find(m => m.id === id) ?? MODELS[0];
}

// Find suitable models based on task and quality
export function getCandidates(
  task: TaskType,
  quality: string
) {
  const min =
    quality === 'frontier'
      ? 2
      : quality === 'good'
        ? 1
        : 0;

  return MODELS
    .filter(
      m =>
        m.tasks.includes(task) &&
        tierRank[m.tier] >= min
    )
    .sort(
      (a, b) =>
        (a.input + a.output) -
        (b.input + b.output)
    );
}

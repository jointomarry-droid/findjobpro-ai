import { NextResponse, type NextRequest } from 'next/server'
import { AIProviderManager } from '@/ai/provider-manager'
import { resumeBuilderPrompt, resumeAnalyzerPrompt, careerCoachPrompt, interviewPrepPrompt, jobMatcherPrompt, salaryEstimatorPrompt, coverLetterPrompt } from '@/ai/prompts'
import type { AIProviderName, AIConfig } from '@/types/ai'

function getAIConfig(): AIConfig {
  return {
    defaultProvider: (process.env.AI_DEFAULT_PROVIDER as AIProviderName) || 'openai',
    providers: {
      openai: { apiKey: process.env.OPENAI_API_KEY || '' },
      anthropic: { apiKey: process.env.ANTHROPIC_API_KEY || '' },
      gemini: { apiKey: process.env.GEMINI_API_KEY || '' },
      deepseek: { apiKey: process.env.DEEPSEEK_API_KEY || '' },
      grok: { apiKey: process.env.GROK_API_KEY || '' },
      openrouter: { apiKey: process.env.OPENROUTER_API_KEY || '' },
      mistral: { apiKey: process.env.MISTRAL_API_KEY || '' },
      qwen: { apiKey: process.env.QWEN_API_KEY || '' },
      llama: { apiKey: process.env.LLAMA_API_KEY || '' },
      ollama: { apiKey: '', baseUrl: process.env.OLLAMA_BASE_URL || 'http://localhost:11434' },
    },
    fallbackEnabled: true,
  }
}

const FEATURE_PROMPTS: Record<string, string> = {
  'resume-build': resumeBuilderPrompt,
  'resume-analyze': resumeAnalyzerPrompt,
  'career-coach': careerCoachPrompt,
  'interview-prep': interviewPrepPrompt,
  'job-match': jobMatcherPrompt,
  'salary-estimate': salaryEstimatorPrompt,
  'cover-letter': coverLetterPrompt,
}

const FEATURE_MODELS: Record<string, string> = {
  'resume-build': 'gpt-4o',
  'resume-analyze': 'gpt-4o',
  'career-coach': 'gpt-4o',
  'interview-prep': 'gpt-4o',
  'job-match': 'gpt-4o-mini',
  'salary-estimate': 'gpt-4o-mini',
  'cover-letter': 'gpt-4o',
}

// POST /api/ai - AI provider abstraction layer
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { prompt, feature, provider, model, maxTokens = 4096, temperature = 0.7 } = body
    
    if (!prompt && !feature) {
      return NextResponse.json(
        { error: 'Prompt or feature is required' },
        { status: 400 }
      )
    }

    const config = getAIConfig()
    const manager = new AIProviderManager(config)
    const availableProviders = manager.getAvailableProviders()

    if (availableProviders.length === 0) {
      return NextResponse.json(
        { 
          error: 'No AI providers configured. Please add API keys to environment variables.',
          providers: config.providers,
        },
        { status: 503 }
      )
    }

    const selectedProvider = provider as AIProviderName || config.defaultProvider
    const selectedModel = model || FEATURE_MODELS[feature || ''] || 'gpt-4o'
    const systemPrompt = feature ? FEATURE_PROMPTS[feature] : undefined

    const messages = [
      ...(systemPrompt ? [{ role: 'system' as const, content: systemPrompt }] : []),
      { role: 'user' as const, content: prompt },
    ]

    const response = await manager.generate({
      provider: selectedProvider,
      model: selectedModel,
      messages,
      temperature,
      maxTokens,
      responseFormat: feature ? 'json' : 'text',
    })

    return NextResponse.json({
      id: `ai_${Date.now()}`,
      content: response.content,
      provider: response.provider,
      model: response.model,
      usage: {
        promptTokens: response.tokens.prompt,
        completionTokens: response.tokens.completion,
        totalTokens: response.tokens.total,
        cost: response.cost,
      },
      latency: response.latency,
      timestamp: new Date().toISOString(),
    })
  } catch (error) {
    console.error('AI API Error:', error)
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Internal server error' },
      { status: 500 }
    )
  }
}

// GET /api/ai/providers - Get available AI providers
export async function GET() {
  const config = getAIConfig()
  const manager = new AIProviderManager(config)
  const available = manager.getAvailableProviders()

  const providers = available.map(name => ({
    id: name,
    name: name.charAt(0).toUpperCase() + name.slice(1),
    models: manager.getProviderModels(name),
    status: 'active' as const,
    apiKeyConfigured: !!config.providers[name]?.apiKey,
  }))

  const allProviders = Object.keys(config.providers).map(name => ({
    id: name,
    name: name.charAt(0).toUpperCase() + name.slice(1),
    models: manager.getProviderModels(name as AIProviderName),
    status: providers.find(p => p.id === name) ? 'active' as const : 'inactive' as const,
    apiKeyConfigured: !!config.providers[name as AIProviderName]?.apiKey,
  }))
  
  return NextResponse.json({ 
    providers: allProviders,
    default: config.defaultProvider,
    fallbackEnabled: config.fallbackEnabled,
  })
}

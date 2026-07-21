import { NextResponse, type NextRequest } from 'next/server'
import { z } from 'zod'
import { prisma } from '@/lib/db'
import { getAuthUser } from '@/lib/auth'
import { AIProviderManager } from '@/ai/provider-manager'
import type { AIProviderName, AIConfig } from '@/types/ai'

const SYSTEM_PROMPTS: Record<string, string> = {
  'resume-builder': 'You are an expert resume writer. Create professional, ATS-optimized resumes based on the provided information. Use action verbs and quantified achievements.',
  'resume-analyzer': 'You are an ATS expert. Analyze resumes for compatibility, keywords, and formatting issues. Provide a score (0-100) and specific improvement suggestions.',
  'career-coach': 'You are a world-class career coach with 20+ years of experience. Provide personalized career guidance, skills gap analysis, and actionable advice.',
  'interview-prep': 'You are an experienced interviewer. Generate relevant technical and behavioral interview questions with model answers based on the role and company.',
  'job-matcher': 'You are an intelligent job matching algorithm. Analyze candidate profiles against job requirements and provide compatibility scores with detailed reasoning.',
  'cover-letter': 'You are a professional cover letter writer. Create personalized, compelling cover letters that match the candidate to the specific job.',
  'salary-estimator': 'You are a salary data analyst. Estimate salary ranges based on role, location, experience, and market data. Provide min/max ranges with reasoning.',
}

const FEATURE_MODELS: Record<string, { openai: string; anthropic: string }> = {
  'resume-builder': { openai: 'gpt-4o', anthropic: 'claude-sonnet-4-20250514' },
  'resume-analyzer': { openai: 'gpt-4o', anthropic: 'claude-sonnet-4-20250514' },
  'career-coach': { openai: 'gpt-4o', anthropic: 'claude-sonnet-4-20250514' },
  'interview-prep': { openai: 'gpt-4o', anthropic: 'claude-sonnet-4-20250514' },
  'job-matcher': { openai: 'gpt-4o', anthropic: 'claude-sonnet-4-20250514' },
  'cover-letter': { openai: 'gpt-4o', anthropic: 'claude-sonnet-4-20250514' },
  'salary-estimator': { openai: 'gpt-4o', anthropic: 'claude-sonnet-4-20250514' },
}

const AI_REQUEST_SCHEMA = z.object({
  prompt: z.string().min(1, 'Prompt is required').max(10000),
  feature: z.enum([
    'resume-builder',
    'resume-analyzer',
    'career-coach',
    'interview-prep',
    'job-matcher',
    'cover-letter',
    'salary-estimator',
  ]),
  provider: z.enum(['openai', 'anthropic']).optional().default('openai'),
})

const CREDIT_COST_PER_REQUEST = 1

function getAIConfig(): AIConfig {
  return {
    defaultProvider: 'openai',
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
    fallbackEnabled: false,
  }
}

function truncate(str: string, maxLength: number): string {
  if (str.length <= maxLength) return str
  return str.slice(0, maxLength) + '...'
}

// POST /api/ai - Process AI requests
export async function POST(request: NextRequest) {
  const user = await getAuthUser(request)

  if (!user) {
    return NextResponse.json(
      { error: 'Authentication required' },
      { status: 401 }
    )
  }

  try {
    const body = await request.json()
    const validationResult = AI_REQUEST_SCHEMA.safeParse(body)

    if (!validationResult.success) {
      const errors = validationResult.error.flatten().fieldErrors
      return NextResponse.json(
        { error: 'Validation failed', details: errors },
        { status: 400 }
      )
    }

    const { prompt, feature, provider } = validationResult.data

    // Check user's subscription and AI credits
    const subscription = await prisma.subscription.findUnique({
      where: { userId: user.id },
    })

    if (!subscription) {
      return NextResponse.json(
        { error: 'No subscription found. Please subscribe to use AI features.' },
        { status: 402 }
      )
    }

    if (subscription.aiCreditsRemaining <= 0) {
      return NextResponse.json(
        {
          error: 'AI credits exhausted. Please upgrade your plan.',
          creditsRemaining: 0,
          creditsTotal: subscription.aiCreditsTotal,
        },
        { status: 402 }
      )
    }

    // Check if the requested provider is configured
    const config = getAIConfig()
    const manager = new AIProviderManager(config)
    const availableProviders = manager.getAvailableProviders()

    if (!availableProviders.includes(provider)) {
      return NextResponse.json(
        {
          error: `Provider '${provider}' is not configured. Available: ${availableProviders.join(', ')}`,
        },
        { status: 400 }
      )
    }

    // Get model for feature and provider
    const modelConfig = FEATURE_MODELS[feature]
    const model = modelConfig[provider]

    // Get system prompt for feature
    const systemPrompt = SYSTEM_PROMPTS[feature]

    // Build messages array
    const messages = [
      ...(systemPrompt ? [{ role: 'system' as const, content: systemPrompt }] : []),
      { role: 'user' as const, content: prompt },
    ]

    // Call AI provider
    const startTime = Date.now()
    const response = await manager.generate({
      provider: provider as AIProviderName,
      model,
      messages,
      temperature: 0.7,
      maxTokens: 4096,
      responseFormat: 'json',
    })
    const latency = Date.now() - startTime

    // Deduct credit on success
    await prisma.subscription.update({
      where: { userId: user.id },
      data: { aiCreditsRemaining: { decrement: CREDIT_COST_PER_REQUEST } },
    })

    // Log usage to ai_history (truncate prompt and response)
    await prisma.aIHistory.create({
      data: {
        userId: user.id,
        featureType: feature,
        provider: response.provider,
        model: response.model,
        prompt: truncate(prompt, 500),
        response: truncate(response.content, 1000),
        tokensUsed: response.tokens.total,
        cost: response.cost,
      },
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
      creditsRemaining: subscription.aiCreditsRemaining - CREDIT_COST_PER_REQUEST,
      latency,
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

// GET /api/ai - List available providers
export async function GET() {
  const providers: { id: string; name: string; configured: boolean }[] = []

  if (process.env.OPENAI_API_KEY) {
    providers.push({ id: 'openai', name: 'OpenAI', configured: true })
  }
  if (process.env.ANTHROPIC_API_KEY) {
    providers.push({ id: 'anthropic', name: 'Anthropic', configured: true })
  }
  if (process.env.GEMINI_API_KEY) {
    providers.push({ id: 'gemini', name: 'Gemini', configured: true })
  }

  return NextResponse.json({ providers })
}

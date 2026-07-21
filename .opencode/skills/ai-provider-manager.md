# AI Provider Manager Skill

## Overview
Multi-provider AI abstraction layer supporting 10+ AI providers.

## Architecture
```typescript
// src/ai/index.ts
export { AIProviderManager } from './provider-manager'
export { AIProvider } from './providers/base'
```

## Provider Interface
```typescript
// src/ai/providers/base.ts
export interface AIProvider {
  name: string
  models: string[]
  
  generate(request: AIRequest): Promise<AIResponse>
  stream(request: AIRequest): AsyncGenerator<AIChunk>
  validateApiKey(key: string): Promise<boolean>
}

export interface AIRequest {
  model: string
  messages: AIMessage[]
  temperature?: number
  maxTokens?: number
  responseFormat?: 'text' | 'json'
}

export interface AIResponse {
  content: string
  model: string
  provider: string
  tokens: {
    prompt: number
    completion: number
    total: number
  }
  cost: number
  latency: number
}
```

## Provider Implementation Example
```typescript
// src/ai/providers/openai.ts
import OpenAI from 'openai'
import { AIProvider, AIRequest, AIResponse } from './base'

export class OpenAIProvider implements AIProvider {
  name = 'openai'
  models = ['gpt-5', 'gpt-4o', 'gpt-4o-mini']
  
  private client: OpenAI

  constructor(apiKey: string) {
    this.client = new OpenAI({ apiKey })
  }

  async generate(request: AIRequest): Promise<AIResponse> {
    const start = Date.now()
    
    const response = await this.client.chat.completions.create({
      model: request.model,
      messages: request.messages,
      temperature: request.temperature ?? 0.7,
      max_tokens: request.maxTokens ?? 4096,
      response_format: request.responseFormat === 'json' 
        ? { type: 'json_object' } 
        : undefined,
    })

    const latency = Date.now() - start
    const usage = response.usage!

    return {
      content: response.choices[0].message.content || '',
      model: request.model,
      provider: this.name,
      tokens: {
        prompt: usage.prompt_tokens,
        completion: usage.completion_tokens,
        total: usage.total_tokens,
      },
      cost: this.calculateCost(usage),
      latency,
    }
  }

  async *stream(request: AIRequest) {
    const stream = await this.client.chat.completions.create({
      model: request.model,
      messages: request.messages,
      stream: true,
    })

    for await (const chunk of stream) {
      const content = chunk.choices[0]?.delta?.content
      if (content) {
        yield { content, done: false }
      }
    }
    yield { content: '', done: true }
  }

  private calculateCost(usage: any): number {
    // Pricing per 1M tokens
    const pricing: Record<string, { input: number; output: number }> = {
      'gpt-5': { input: 2.50, output: 10.00 },
      'gpt-4o': { input: 2.50, output: 10.00 },
      'gpt-4o-mini': { input: 0.15, output: 0.60 },
    }
    const rates = pricing[request.model] || pricing['gpt-4o-mini']
    return (usage.prompt_tokens * rates.input + 
            usage.completion_tokens * rates.output) / 1_000_000
  }
}
```

## Usage in Application
```typescript
// src/ai/index.ts
import { AIProviderManager } from './provider-manager'

const ai = new AIProviderManager({
  defaultProvider: 'openai',
  providers: {
    openai: { apiKey: process.env.OPENAI_API_KEY },
    anthropic: { apiKey: process.env.ANTHROPIC_API_KEY },
    gemini: { apiKey: process.env.GEMINI_API_KEY },
  },
})

// Generate with fallback
const response = await ai.generate({
  provider: 'openai',
  model: 'gpt-5',
  messages: [
    { role: 'system', content: 'You are a career coach.' },
    { role: 'user', content: 'Help me optimize my resume for a software engineer role.' },
  ],
  temperature: 0.7,
  responseFormat: 'json',
})
```

## Token Counting
```typescript
// src/ai/utils/token-counter.ts
import { encoding_for_model } from 'tiktoken'

export function countTokens(text: string, model: string): number {
  const enc = encoding_for_model(model as any)
  const tokens = enc.encode(text)
  enc.free()
  return tokens.length
}
```

## Cost Tracking
```typescript
// src/ai/utils/cost-calculator.ts
export const AI_PRICING = {
  openai: {
    'gpt-5': { input: 2.50, output: 10.00 },
    'gpt-4o': { input: 2.50, output: 10.00 },
    'gpt-4o-mini': { input: 0.15, output: 0.60 },
  },
  anthropic: {
    'claude-4-opus': { input: 15.00, output: 75.00 },
    'claude-4-sonnet': { input: 3.00, output: 15.00 },
  },
  // ... more providers
}
```

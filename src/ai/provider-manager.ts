import { 
  AIProvider, 
  AIProviderName, 
  AIRequest, 
  AIResponse, 
  AIConfig,
  AIChunk,
  AI_MODEL_PRICING 
} from '@/types/ai'

export class AIProviderManager {
  private providers: Map<AIProviderName, AIProvider> = new Map()
  private config: AIConfig
  private fallbackOrder: AIProviderName[] = [
    'openai', 'anthropic', 'gemini', 'deepseek', 
    'openrouter', 'grok', 'mistral', 'qwen', 'llama', 'ollama'
  ]

  constructor(config: AIConfig) {
    this.config = config
    this.initializeProviders()
  }

  private initializeProviders() {
    // Initialize providers based on config
    for (const [name, providerConfig] of Object.entries(this.config.providers)) {
      if (providerConfig.apiKey) {
        const provider = this.createProvider(name as AIProviderName, providerConfig.apiKey, providerConfig.baseUrl)
        if (provider) {
          this.providers.set(name as AIProviderName, provider)
        }
      }
    }
  }

  private createProvider(name: AIProviderName, apiKey: string, baseUrl?: string): AIProvider | null {
    // Dynamic import for tree-shaking
    switch (name) {
      case 'openai':
        return this.createOpenAIProvider(apiKey)
      case 'anthropic':
        return this.createAnthropicProvider(apiKey)
      case 'gemini':
        return this.createGeminiProvider(apiKey)
      case 'deepseek':
        return this.createDeepSeekProvider(apiKey, baseUrl)
      case 'grok':
        return this.createGrokProvider(apiKey)
      case 'mistral':
        return this.createMistralProvider(apiKey)
      case 'qwen':
        return this.createQwenProvider(apiKey)
      case 'llama':
        return this.createLlamaProvider(apiKey, baseUrl)
      case 'ollama':
        return this.createOllamaProvider(baseUrl || 'http://localhost:11434')
      default:
        return null
    }
  }

  private createOpenAIProvider(apiKey: string): AIProvider {
    return {
      name: 'openai',
      models: ['gpt-5', 'gpt-4o', 'gpt-4o-mini'],
      async generate(request: AIRequest): Promise<AIResponse> {
        const start = Date.now()
        const response = await fetch('https://api.openai.com/v1/chat/completions', {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${apiKey}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            model: request.model,
            messages: request.messages,
            temperature: request.temperature ?? 0.7,
            max_tokens: request.maxTokens ?? 4096,
            response_format: request.responseFormat === 'json' ? { type: 'json_object' } : undefined,
          }),
        })

        const data = await response.json()
        const latency = Date.now() - start

        return {
          content: data.choices[0].message.content || '',
          model: request.model,
          provider: 'openai',
          tokens: {
            prompt: data.usage.prompt_tokens,
            completion: data.usage.completion_tokens,
            total: data.usage.total_tokens,
          },
          cost: calculateCost('openai', request.model, data.usage),
          latency,
        }
      },
      async validateApiKey(key: string): Promise<boolean> {
        try {
          const response = await fetch('https://api.openai.com/v1/models', {
            headers: { 'Authorization': `Bearer ${key}` },
          })
          return response.ok
        } catch {
          return false
        }
      },
    }
  }

  private createAnthropicProvider(apiKey: string): AIProvider {
    return {
      name: 'anthropic',
      models: ['claude-4-opus', 'claude-4-sonnet', 'claude-3-5-sonnet'],
      async generate(request: AIRequest): Promise<AIResponse> {
        const start = Date.now()
        const response = await fetch('https://api.anthropic.com/v1/messages', {
          method: 'POST',
          headers: {
            'x-api-key': apiKey,
            'anthropic-version': '2023-06-01',
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            model: request.model,
            messages: request.messages.filter(m => m.role !== 'system'),
            system: request.messages.find(m => m.role === 'system')?.content,
            max_tokens: request.maxTokens ?? 4096,
            temperature: request.temperature ?? 0.7,
          }),
        })

        const data = await response.json()
        const latency = Date.now() - start

        return {
          content: data.content[0].text || '',
          model: request.model,
          provider: 'anthropic',
          tokens: {
            prompt: data.usage.input_tokens,
            completion: data.usage.output_tokens,
            total: data.usage.input_tokens + data.usage.output_tokens,
          },
          cost: calculateCost('anthropic', request.model, {
            prompt_tokens: data.usage.input_tokens,
            completion_tokens: data.usage.output_tokens,
          }),
          latency,
        }
      },
      async validateApiKey(key: string): Promise<boolean> {
        try {
          const response = await fetch('https://api.anthropic.com/v1/messages', {
            method: 'POST',
            headers: {
              'x-api-key': key,
              'anthropic-version': '2023-06-01',
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({
              model: 'claude-3-5-sonnet-20241022',
              messages: [{ role: 'user', content: 'Hi' }],
              max_tokens: 10,
            }),
          })
          return response.ok || response.status === 400
        } catch {
          return false
        }
      },
    }
  }

  private createGeminiProvider(apiKey: string): AIProvider {
    return {
      name: 'gemini',
      models: ['gemini-2.0-flash', 'gemini-1.5-pro', 'gemini-1.5-flash'],
      async generate(request: AIRequest): Promise<AIResponse> {
        const start = Date.now()
        const response = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/${request.model}:generateContent?key=${apiKey}`,
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              contents: request.messages.map(m => ({
                role: m.role === 'assistant' ? 'model' : 'user',
                parts: [{ text: m.content }],
              })),
              generationConfig: {
                temperature: request.temperature ?? 0.7,
                maxOutputTokens: request.maxTokens ?? 4096,
              },
            }),
          }
        )

        const data = await response.json()
        const latency = Date.now() - start

        return {
          content: data.candidates?.[0]?.content?.parts?.[0]?.text || '',
          model: request.model,
          provider: 'gemini',
          tokens: {
            prompt: data.usageMetadata?.promptTokenCount || 0,
            completion: data.usageMetadata?.candidatesTokenCount || 0,
            total: data.usageMetadata?.totalTokenCount || 0,
          },
          cost: 0, // Gemini has free tier
          latency,
        }
      },
      async validateApiKey(key: string): Promise<boolean> {
        try {
          const response = await fetch(
            `https://generativelanguage.googleapis.com/v1beta/models?key=${key}`
          )
          return response.ok
        } catch {
          return false
        }
      },
    }
  }

  private createDeepSeekProvider(apiKey: string, baseUrl?: string): AIProvider {
    return {
      name: 'deepseek',
      models: ['deepseek-v3', 'deepseek-r1'],
      async generate(request: AIRequest): Promise<AIResponse> {
        const start = Date.now()
        const response = await fetch(`${baseUrl || 'https://api.deepseek.com'}/v1/chat/completions`, {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${apiKey}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            model: request.model,
            messages: request.messages,
            temperature: request.temperature ?? 0.7,
            max_tokens: request.maxTokens ?? 4096,
          }),
        })

        const data = await response.json()
        const latency = Date.now() - start

        return {
          content: data.choices[0].message.content || '',
          model: request.model,
          provider: 'deepseek',
          tokens: {
            prompt: data.usage.prompt_tokens,
            completion: data.usage.completion_tokens,
            total: data.usage.total_tokens,
          },
          cost: calculateCost('deepseek', request.model, data.usage),
          latency,
        }
      },
      async validateApiKey(): Promise<boolean> {
        return true
      },
    }
  }

  private createGrokProvider(apiKey: string): AIProvider {
    return {
      name: 'grok',
      models: ['grok-3', 'grok-2'],
      async generate(request: AIRequest): Promise<AIResponse> {
        const start = Date.now()
        const response = await fetch('https://api.x.ai/v1/chat/completions', {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${apiKey}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            model: request.model,
            messages: request.messages,
            temperature: request.temperature ?? 0.7,
            max_tokens: request.maxTokens ?? 4096,
          }),
        })

        const data = await response.json()
        const latency = Date.now() - start

        return {
          content: data.choices[0].message.content || '',
          model: request.model,
          provider: 'grok',
          tokens: {
            prompt: data.usage.prompt_tokens,
            completion: data.usage.completion_tokens,
            total: data.usage.total_tokens,
          },
          cost: calculateCost('grok', request.model, data.usage),
          latency,
        }
      },
      async validateApiKey(): Promise<boolean> {
        return true
      },
    }
  }

  private createMistralProvider(apiKey: string): AIProvider {
    return {
      name: 'mistral',
      models: ['mistral-large', 'mistral-medium'],
      async generate(request: AIRequest): Promise<AIResponse> {
        const start = Date.now()
        const response = await fetch('https://api.mistral.ai/v1/chat/completions', {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${apiKey}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            model: request.model,
            messages: request.messages,
            temperature: request.temperature ?? 0.7,
            max_tokens: request.maxTokens ?? 4096,
          }),
        })

        const data = await response.json()
        const latency = Date.now() - start

        return {
          content: data.choices[0].message.content || '',
          model: request.model,
          provider: 'mistral',
          tokens: {
            prompt: data.usage.prompt_tokens,
            completion: data.usage.completion_tokens,
            total: data.usage.total_tokens,
          },
          cost: calculateCost('mistral', request.model, data.usage),
          latency,
        }
      },
      async validateApiKey(): Promise<boolean> {
        return true
      },
    }
  }

  private createQwenProvider(apiKey: string): AIProvider {
    return {
      name: 'qwen',
      models: ['qwen-2.5-72b', 'qwen-2.5-7b'],
      async generate(request: AIRequest): Promise<AIResponse> {
        const start = Date.now()
        const response = await fetch('https://dashscope.aliyuncs.com/compatible-mode/v1/chat/completions', {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${apiKey}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            model: request.model,
            messages: request.messages,
            temperature: request.temperature ?? 0.7,
            max_tokens: request.maxTokens ?? 4096,
          }),
        })

        const data = await response.json()
        const latency = Date.now() - start

        return {
          content: data.choices[0].message.content || '',
          model: request.model,
          provider: 'qwen',
          tokens: {
            prompt: data.usage.prompt_tokens,
            completion: data.usage.completion_tokens,
            total: data.usage.total_tokens,
          },
          cost: calculateCost('qwen', request.model, data.usage),
          latency,
        }
      },
      async validateApiKey(): Promise<boolean> {
        return true
      },
    }
  }

  private createLlamaProvider(apiKey: string, baseUrl?: string): AIProvider {
    return {
      name: 'llama',
      models: ['llama-3.3-70b', 'llama-3.1-8b'],
      async generate(request: AIRequest): Promise<AIResponse> {
        const start = Date.now()
        const response = await fetch(`${baseUrl || 'https://api.together.xyz'}/v1/chat/completions`, {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${apiKey}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            model: `meta-llama/${request.model}-Turbolks`,
            messages: request.messages,
            temperature: request.temperature ?? 0.7,
            max_tokens: request.maxTokens ?? 4096,
          }),
        })

        const data = await response.json()
        const latency = Date.now() - start

        return {
          content: data.choices[0].message.content || '',
          model: request.model,
          provider: 'llama',
          tokens: {
            prompt: data.usage.prompt_tokens,
            completion: data.usage.completion_tokens,
            total: data.usage.total_tokens,
          },
          cost: calculateCost('llama', request.model, data.usage),
          latency,
        }
      },
      async validateApiKey(): Promise<boolean> {
        return true
      },
    }
  }

  private createOllamaProvider(baseUrl: string): AIProvider {
    return {
      name: 'ollama',
      models: ['llama3.3', 'mistral', 'codellama'],
      async generate(request: AIRequest): Promise<AIResponse> {
        const start = Date.now()
        const response = await fetch(`${baseUrl}/api/chat`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            model: request.model,
            messages: request.messages,
            options: {
              temperature: request.temperature ?? 0.7,
              num_predict: request.maxTokens ?? 4096,
            },
          }),
        })

        const data = await response.json()
        const latency = Date.now() - start

        return {
          content: data.message?.content || '',
          model: request.model,
          provider: 'ollama',
          tokens: {
            prompt: data.prompt_eval_count || 0,
            completion: data.eval_count || 0,
            total: (data.prompt_eval_count || 0) + (data.eval_count || 0),
          },
          cost: 0, // Local models are free
          latency,
        }
      },
      async validateApiKey(): Promise<boolean> {
        try {
          const response = await fetch(`${baseUrl}/api/tags`)
          return response.ok
        } catch {
          return false
        }
      },
    }
  }

  async generate(request: AIRequest): Promise<AIResponse> {
    const providerName = request.provider || this.config.defaultProvider
    const provider = this.providers.get(providerName)

    if (!provider) {
      if (this.config.fallbackEnabled) {
        return this.fallbackGenerate(request, new Error(`Provider ${providerName} not available`))
      }
      throw new Error(`Provider ${providerName} not available`)
    }

    try {
      return await provider.generate(request)
    } catch (error) {
      if (this.config.fallbackEnabled) {
        return this.fallbackGenerate(request, error as Error)
      }
      throw error
    }
  }

  async *stream(request: AIRequest): AsyncGenerator<AIChunk> {
    const providerName = request.provider || this.config.defaultProvider
    const provider = this.providers.get(providerName)

    if (!provider || !provider.stream) {
      throw new Error(`Streaming not supported for ${providerName}`)
    }

    yield* provider.stream(request)
  }

  private async fallbackGenerate(request: AIRequest, lastError: Error): Promise<AIResponse> {
    for (const providerName of this.fallbackOrder) {
      if (providerName === request.provider) continue

      const provider = this.providers.get(providerName)
      if (!provider) continue

      try {
        return await provider.generate(request)
      } catch {
        continue
      }
    }

    throw lastError
  }

  getAvailableProviders(): AIProviderName[] {
    return Array.from(this.providers.keys())
  }

  getProviderModels(provider: AIProviderName): string[] {
    return this.providers.get(provider)?.models || []
  }
}

function calculateCost(
  provider: string, 
  model: string, 
  usage: { prompt_tokens: number; completion_tokens: number }
): number {
  const pricing = AI_MODEL_PRICING[provider]?.[model]
  if (!pricing) return 0

  return (
    (usage.prompt_tokens * pricing.input + 
     usage.completion_tokens * pricing.output) / 1_000_000
  )
}

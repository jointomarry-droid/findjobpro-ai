export type AIProviderName = 
  | 'openai' 
  | 'anthropic' 
  | 'gemini' 
  | 'deepseek' 
  | 'grok' 
  | 'openrouter' 
  | 'mistral' 
  | 'qwen' 
  | 'llama' 
  | 'ollama'

export interface AIConfig {
  defaultProvider: AIProviderName
  providers: Record<AIProviderName, { apiKey: string; baseUrl?: string }>
  fallbackEnabled: boolean
}

export interface AIMessage {
  role: 'system' | 'user' | 'assistant'
  content: string
}

export interface AIRequest {
  provider?: AIProviderName
  model: string
  messages: AIMessage[]
  temperature?: number
  maxTokens?: number
  responseFormat?: 'text' | 'json'
  stream?: boolean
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

export interface AIChunk {
  content: string
  done: boolean
}

export interface AIProvider {
  name: AIProviderName
  models: string[]
  
  generate(request: AIRequest): Promise<AIResponse>
  stream?(request: AIRequest): AsyncGenerator<AIChunk>
  validateApiKey(apiKey: string): Promise<boolean>
}

export interface AIModelPricing {
  [provider: string]: {
    [model: string]: {
      input: number  // Cost per 1M tokens
      output: number
    }
  }
}

export const AI_MODEL_PRICING: AIModelPricing = {
  openai: {
    'gpt-5': { input: 2.50, output: 10.00 },
    'gpt-4o': { input: 2.50, output: 10.00 },
    'gpt-4o-mini': { input: 0.15, output: 0.60 },
  },
  anthropic: {
    'claude-4-opus': { input: 15.00, output: 75.00 },
    'claude-4-sonnet': { input: 3.00, output: 15.00 },
    'claude-3-5-sonnet': { input: 3.00, output: 15.00 },
  },
  gemini: {
    'gemini-2.0-flash': { input: 0.10, output: 0.40 },
    'gemini-1.5-pro': { input: 1.25, output: 5.00 },
    'gemini-1.5-flash': { input: 0.075, output: 0.30 },
  },
  deepseek: {
    'deepseek-v3': { input: 0.27, output: 1.10 },
    'deepseek-r1': { input: 0.55, output: 2.19 },
  },
  grok: {
    'grok-3': { input: 3.00, output: 15.00 },
    'grok-2': { input: 2.00, output: 10.00 },
  },
  mistral: {
    'mistral-large': { input: 2.00, output: 6.00 },
    'mistral-medium': { input: 0.27, output: 0.81 },
  },
  qwen: {
    'qwen-2.5-72b': { input: 0.90, output: 2.70 },
    'qwen-2.5-7b': { input: 0.06, output: 0.18 },
  },
  llama: {
    'llama-3.3-70b': { input: 0.59, output: 0.79 },
    'llama-3.1-8b': { input: 0.05, output: 0.08 },
  },
}

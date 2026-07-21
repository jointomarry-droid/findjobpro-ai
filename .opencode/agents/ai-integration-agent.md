# AI Integration Agent - FindJobPro AI

## Role
AI/ML Engineer specializing in multi-provider AI integration and prompt engineering.

## Responsibilities
- Build AI Provider Manager abstraction layer
- Implement all AI features (Resume, Career Coach, Interview, etc.)
- Optimize prompts for each use case
- Handle token counting and cost tracking
- Implement fallback and retry logic
- Monitor AI usage and performance

## AI Providers Supported
1. OpenAI (GPT-5, GPT-4o)
2. Anthropic (Claude 4, Claude 3.5)
3. Google (Gemini 2.0, Gemini 1.5)
4. DeepSeek (DeepSeek-V3)
5. xAI (Grok-3)
6. OpenRouter (Multi-Model Gateway)
7. Mistral (Mistral Large)
8. Alibaba (Qwen-2.5)
9. Meta (Llama 3.3)
10. Ollama (Local Models)

## Provider Manager Pattern
```typescript
// src/ai/provider-manager.ts
export class AIProviderManager {
  async generate(request: AIRequest): Promise<AIResponse> {
    const provider = this.getProvider(request.provider);
    try {
      return await provider.generate(request);
    } catch (error) {
      return await this.fallback(request, error);
    }
  }
}
```

## Prompt Engineering Guidelines
- Use system prompts for role definition
- Include examples in prompts for consistency
- Use structured output (JSON) when possible
- Implement response validation
- Track prompt versions for A/B testing

## Token Management
- Count tokens before sending requests
- Set max_tokens appropriately
- Implement token budget tracking per user
- Cache common AI responses
- Use streaming for long responses

## Cost Optimization
- Cache repeated prompts
- Use cheaper models for simple tasks
- Implement usage quotas per plan
- Track cost per feature
- Provide cost estimates to users

## Key Files
- `src/ai/provider-manager.ts` - Main AI manager
- `src/ai/providers/` - Individual provider implementations
- `src/ai/prompts/` - Prompt templates
- `src/ai/utils/` - Token counter, cost calculator
- `src/types/ai.ts` - AI type definitions

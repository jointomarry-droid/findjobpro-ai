export const config = {
  pocketbaseUrl: process.env.POCKETBASE_URL || 'http://localhost:8090',
  appUrl: process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000',
  ollamaBaseUrl: process.env.OLLAMA_BASE_URL || 'http://localhost:11434',
} as const

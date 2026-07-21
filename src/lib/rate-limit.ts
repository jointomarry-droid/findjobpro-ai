const rateLimitMap = new Map<string, { count: number; lastReset: number }>()

export interface RateLimitConfig {
  windowMs: number
  maxRequests: number
}

const defaultConfig: RateLimitConfig = {
  windowMs: 60 * 1000, // 1 minute
  maxRequests: 100,
}

export function checkRateLimit(
  identifier: string,
  config: RateLimitConfig = defaultConfig
): { allowed: boolean; remaining: number; resetIn: number } {
  const now = Date.now()
  const record = rateLimitMap.get(identifier)

  if (!record || now - record.lastReset > config.windowMs) {
    rateLimitMap.set(identifier, { count: 1, lastReset: now })
    return { allowed: true, remaining: config.maxRequests - 1, resetIn: config.windowMs }
  }

  if (record.count >= config.maxRequests) {
    const resetIn = config.windowMs - (now - record.lastReset)
    return { allowed: false, remaining: 0, resetIn }
  }

  record.count++
  return { allowed: true, remaining: config.maxRequests - record.count, resetIn: config.windowMs - (now - record.lastReset) }
}

export function getRateLimitHeaders(
  identifier: string,
  config: RateLimitConfig = defaultConfig
): Record<string, string> {
  const { allowed, remaining, resetIn } = checkRateLimit(identifier, config)
  return {
    'X-RateLimit-Limit': String(config.maxRequests),
    'X-RateLimit-Remaining': String(remaining),
    'X-RateLimit-Reset': String(Math.ceil(resetIn / 1000)),
    ...(allowed ? {} : { 'Retry-After': String(Math.ceil(resetIn / 1000)) }),
  }
}

// Cleanup old entries every 5 minutes
if (typeof setInterval !== 'undefined') {
  setInterval(() => {
    const now = Date.now()
    for (const [key, record] of rateLimitMap.entries()) {
      if (now - record.lastReset > 5 * 60 * 1000) {
        rateLimitMap.delete(key)
      }
    }
  }, 5 * 60 * 1000)
}

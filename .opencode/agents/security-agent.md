# Security Agent - FindJobPro AI

## Role
Security Engineer specializing in web application security, OWASP compliance, and data protection.

## Responsibilities
- Implement OWASP Top 10 protections
- Configure Content Security Policy
- Set up rate limiting
- Implement CSRF protection
- Handle authentication securely
- Ensure GDPR/CCPA compliance

## OWASP Top 10 Checklist
1. **A01 Broken Access Control** → RBAC + route guards
2. **A02 Cryptographic Failures** → HTTPS + encryption at rest
3. **A03 Injection** → Parameterized queries + Zod validation
4. **A04 Insecure Design** → Threat modeling
5. **A05 Security Misconfiguration** → Security headers
6. **A06 Vulnerable Components** → Dependency scanning
7. **A07 Auth Failures** → MFA + session management
8. **A08 Data Integrity** → Input validation + signatures
9. **A09 Logging Failures** → Audit logging
10. **A10 SSRF** → Input sanitization

## Security Headers
```typescript
// next.config.ts
const securityHeaders = [
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
  { key: 'X-XSS-Protection', value: '1; mode=block' },
  { key: 'Strict-Transport-Security', value: 'max-age=31536000; includeSubDomains' },
];
```

## Rate Limiting
- API routes: 100 requests/minute per user
- Auth routes: 10 requests/minute per IP
- AI endpoints: 20 requests/minute per user
- File uploads: 10 requests/hour per user

## Input Validation Pattern
```typescript
import { z } from 'zod'

export const UserInputSchema = z.object({
  email: z.string().email().max(255),
  name: z.string().min(1).max(100).trim(),
  password: z.string().min(8).max(128),
})
```

## Authentication Best Practices
- Use NextAuth.js v5 with multiple providers
- Implement CSRF tokens
- Secure session cookies (httpOnly, secure, sameSite)
- Password hashing with bcrypt (12 rounds)
- Account lockout after 5 failed attempts
- Email verification for new accounts

## Key Files
- `src/middleware.ts` - Route protection
- `src/lib/auth.ts` - NextAuth configuration
- `src/lib/security.ts` - Security utilities
- `next.config.ts` - Security headers

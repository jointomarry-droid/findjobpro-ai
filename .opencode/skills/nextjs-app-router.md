# Next.js App Router Skill

## Overview
Expert guidance on Next.js 15+ App Router patterns and best practices.

## File Conventions
```
page.tsx      → Route UI (required)
layout.tsx    → Shared layout (persists across routes)
loading.tsx   → Loading UI (Suspense boundary)
error.tsx     → Error boundary
not-found.tsx → 404 page
template.tsx  → Re-mount layout
default.tsx   → Parallel routes fallback
```

## Server vs Client Components

### Server Components (Default)
```typescript
// No 'use client' directive
// Can use async/await directly
// Cannot use hooks or browser APIs

export default async function JobsPage() {
  const jobs = await fetchJobs(); // Direct DB call
  return <JobList jobs={jobs} />;
}
```

### Client Components
```typescript
'use client'

import { useState } from 'react'

export function JobSearch() {
  const [query, setQuery] = useState('')
  return <input value={query} onChange={e => setQuery(e.target.value)} />
}
```

## Server Actions
```typescript
// src/app/actions/jobs.ts
'use server'

import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'

export async function createJob(formData: FormData) {
  const title = formData.get('title') as string
  // Validate, create in DB
  revalidatePath('/jobs')
  redirect('/jobs')
}
```

## Route Groups
```
(auth)/login      → /login (no 'auth' in URL)
(marketing)/about → /about
(platform)/jobs   → /jobs
```

## Parallel Routes
```
@analytics → /dashboard/analytics
@team      → /dashboard/team
layout.tsx renders both simultaneously
```

## Intercepting Routes
```
feed/      → /feed
feed/[id]  → /feed/1 (modal when navigating from /feed)
(..)feed/[id] → Intercept from same level
(...)feed/[id] → Intercept from any level
```

## Data Fetching Patterns
```typescript
// 1. Direct fetch (cached by default)
const data = await fetch('https://api.example.com/data')

// 2. Prisma (no caching by default)
const jobs = await prisma.job.findMany()

// 3. With revalidation
const data = await fetch(url, { next: { revalidate: 3600 } })

// 4. Dynamic (no cache)
const data = await fetch(url, { cache: 'no-store' })
```

## Metadata API
```typescript
// Static metadata
export const metadata: Metadata = {
  title: 'FindJobPro AI',
  description: 'AI-powered job platform',
}

// Dynamic metadata
export async function generateMetadata({ params }): Promise<Metadata> {
  const job = await getJob(params.slug)
  return { title: job.title }
}
```

## Common Patterns
```typescript
// Parallel data fetching
const [jobs, companies] = await Promise.all([
  getJobs(),
  getCompanies()
])

// Streaming with Suspense
<Suspense fallback={<JobSkeleton />}>
  <JobList />
</Suspense>

// Error handling
error.tsx → catches errors in page.tsx
loading.tsx → shows during data fetch
```

# PocketBase Setup Skill

## Overview
PocketBase integration for authentication, file storage, and admin dashboard.

## Installation
```bash
# Download PocketBase
curl -L https://github.com/pocketbase/pocketbase/releases/latest/download/pocketbase_0.22.0_windows_amd64.zip -o pocketbase.zip

# Extract and run
./pocketbase serve --http=0.0.0.0:8090
```

## Next.js Integration
```typescript
// src/server/db/pocketbase.ts
import PocketBase from 'pocketbase'

const globalForPocketBase = globalThis as unknown as {
  pocketbase: PocketBase | undefined
}

export const pocketbase = globalForPocketBase.pocketbase ?? new PocketBase(
  process.env.POCKETBASE_URL || 'http://localhost:8090'
)

// Auto-cancellation for browser
pocketbase.autoCancellation(false)

if (process.env.NODE_ENV !== 'production') {
  globalForPocketBase.pocketbase = pocketbase
}
```

## Authentication
```typescript
// Email/Password
await pocketbase.collection('users').authWithPassword('email@example.com', 'password')

// OAuth
const authData = await pocketbase.collection('users').authWithOAuth2({ provider: 'google' })

// Check auth state
const isAuth = pocketbase.authStore.isValid
const user = pocketbase.authStore.record
```

## File Uploads
```typescript
// Upload resume
const formData = new FormData()
formData.append('resume', file)
formData.append('userId', user.id)

await pocketbase.collection('resumes').create(formData)

// Upload with progress
const record = await pocketbase.collection('files').create(formData, {
  requestKey: 'unique-key',
})
```

## Real-time Subscriptions
```typescript
// Subscribe to changes
pocketbase.collection('jobs').subscribe('*', (e) => {
  console.log('Job changed:', e.action, e.record)
})

// Subscribe to specific record
pocketbase.collection('applications').subscribe(appId, (e) => {
  updateUI(e.record)
})
```

## Admin Dashboard
```typescript
// Access admin at http://localhost:8090/_/
// Collections to create:
// - users
// - companies
// - jobs
// - applications
// - resumes
// - subscriptions
```

## Environment Variables
```env
POCKETBASE_URL=http://localhost:8090
POCKETBASE_ADMIN_EMAIL=admin@findjobpro.ai
POCKETBASE_ADMIN_PASSWORD=your-secure-password
```

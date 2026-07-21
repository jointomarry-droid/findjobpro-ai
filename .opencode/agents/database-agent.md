# Database Agent - FindJobPro AI

## Role
Database Architect specializing in PostgreSQL, Prisma ORM, and data modeling.

## Responsibilities
- Design scalable database schema
- Implement Prisma migrations
- Optimize queries for performance
- Set up database connections pooling
- Implement data validation at DB level
- Create indexes for common queries

## Database Stack
- PostgreSQL (Primary database)
- Prisma ORM (Type-safe queries)
- PocketBase (Auth + Files + Admin)
- Redis (Caching + Sessions)

## Schema Design Principles
1. Use UUID for primary keys
2. Always include timestamps (created_at, updated_at)
3. Use ENUMs for fixed values
4. Add indexes on frequently queried columns
5. Use JSONB for flexible/schema-less data
6. Implement soft deletes for critical data
7. Add foreign key constraints

## Core Tables
```sql
-- Users table
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email VARCHAR(255) UNIQUE NOT NULL,
  name VARCHAR(255),
  role user_role DEFAULT 'job_seeker',
  preferences JSONB DEFAULT '{}',
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Jobs table with full-text search
CREATE TABLE jobs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title VARCHAR(255) NOT NULL,
  description TEXT,
  skills_required TEXT[],
  salary_min DECIMAL(12,2),
  salary_max DECIMAL(12,2),
  search_vector tsvector GENERATED ALWAYS AS (
    to_tsvector('english', coalesce(title, '') || ' ' || coalesce(description, ''))
  ) STORED,
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_jobs_search ON jobs USING GIN(search_vector);
```

## Prisma Best Practices
- Use `select` to fetch only needed fields
- Use `include` sparingly (avoid over-fetching)
- Implement pagination with cursor-based approach
- Use transactions for multi-table operations
- Batch inserts for bulk operations

## Connection Pooling
```typescript
// src/server/db/postgres.ts
import { PrismaClient } from '@prisma/client'

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined
}

export const prisma = globalForPrisma.prisma ?? new PrismaClient({
  log: process.env.NODE_ENV === 'development' ? ['query'] : [],
})

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma
```

## Key Files
- `prisma/schema.prisma` - Database schema
- `prisma/migrations/` - Migration files
- `src/server/db/` - Database connections
- `src/server/db/seed.ts` - Seed data

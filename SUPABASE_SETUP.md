# Supabase Manual Setup Guide

## Step 1: Run SQL Migrations
Go to **Supabase Dashboard → SQL Editor** and run these in order:

1. `prisma/migrations/002_idempotent_schema.sql` (tables)
2. `prisma/migrations/003_storage_buckets.sql` (storage)
3. `prisma/migrations/004_seed_data.sql` (test data)

## Step 2: Enable OAuth Providers
Go to **Supabase Dashboard → Authentication → Providers**:

### Google OAuth
1. Go to https://console.cloud.google.com/apis/credentials
2. Create OAuth 2.0 Client ID
3. Add authorized redirect URI: `https://crroudolktxpetlfuicp.supabase.co/auth/v1/callback`
4. Copy Client ID and Client Secret to Supabase

### GitHub OAuth
1. Go to https://github.com/settings/developers
2. Create new OAuth App
3. Authorization callback URL: `https://crroudolktxpetlfuicp.supabase.co/auth/v1/callback`
4. Copy Client ID and Client Secret to Supabase

## Step 3: Configure Redirect URLs
Go to **Authentication → URL Configuration**:
- Site URL: `https://findjobpro-ai.vercel.app`
- Redirect URLs: Add `https://findjobpro-ai.vercel.app/**`

## Step 4: Test Users
After running seed SQL, login with:
- `jobseeker@test.com` / `password123`
- `employer@test.com` / `password123`
- `admin@test.com` / `password123`

Note: The bcrypt hash used is `$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi` (for "password123"). If this doesn't match, use the Supabase Dashboard to manually create users with password "password123".

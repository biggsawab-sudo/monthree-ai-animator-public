# Monthree cloud save — Supabase

This is the secure database foundation for account-based cloud save. The studio currently stores projects, characters, scenes and storyboards in browser localStorage; applying this migration alone does **not** switch the UI to cloud sync or add sign-in.

## 1. Create a Supabase project

1. Open https://supabase.com/dashboard and create a project.
2. Wait for the database to finish provisioning.
3. Open **SQL Editor** in that project and run the contents of `supabase/migrations/20261227220000_studio_data.sql`.
4. In **Connect** or **Settings → API Keys**, copy the Project URL and the publishable key.

## 2. Configure Monthree

Create a local `.env.local` file (never commit it) with:

```env
NEXT_PUBLIC_SUPABASE_URL=https://YOUR_PROJECT_REF.supabase.co
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=sb_publishable_your_key
```

The publishable key is intended for client apps but must be used with Supabase Auth and the table's RLS policies. **Never put a Supabase secret/service-role key in a NEXT_PUBLIC variable or browser code.**

## 3. What the schema stores

The `public.studio_documents` table stores one JSON array per authenticated user and category:
- `projects`
- `characters`
- `scenes`
- `storyboards`

Each row belongs to the Auth user ID. RLS policies permit authenticated users to select, insert, update and delete only their own rows. A unique constraint allows one document per category per user.

## 4. Next integration milestone

After a Supabase project is connected, Monthree still needs:
- sign-up / sign-in / sign-out UI and session refresh for Next.js App Router;
- a cloud repository that loads and saves the four categories for the signed-in user;
- a safe local-to-cloud import flow so existing browser data is not overwritten;
- user-facing sync state and error handling.

Until that integration is completed, the existing localStorage remains the active save system. The migration is a database foundation, not a claim that cloud sync is already live.

## References

- Supabase Next.js quickstart: https://supabase.com/docs/guides/getting-started/quickstarts/nextjs
- Supabase data security and RLS: https://supabase.com/docs/guides/database/secure-data

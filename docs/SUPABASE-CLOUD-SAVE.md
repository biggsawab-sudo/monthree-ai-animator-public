# Monthree cloud save — Supabase

Monthree now has an account page at `/account` with email/password sign-up and sign-in, plus manual cloud backup and restore. It uses the schema below; local browser storage remains the normal working store for the studio pages.

## 1. Create a Supabase project

1. Open https://supabase.com/dashboard and create a project.
2. Wait for the database to finish provisioning.
3. Open **SQL Editor** in that project and run `supabase/migrations/20261227220000_studio_data.sql`.
4. In **Connect** or **Settings → API Keys**, copy the Project URL and publishable key.

## 2. Configure Monthree

Create a local `.env.local` file (never commit it) with:

```env
NEXT_PUBLIC_SUPABASE_URL=https://YOUR_PROJECT_REF.supabase.co
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=sb_publishable_your_key
```

The publishable key is intended for client apps but must be used with Supabase Auth and the table's RLS policies. **Never put a Supabase secret/service-role key in a NEXT_PUBLIC variable or browser code.**

## 3. Use account and cloud save

After environment variables are configured and the migration is applied:
1. Open Monthree and select **Compte & sauvegarde cloud** in the navigation, or go to `/account`.
2. Create an account or sign in with email and password.
3. Click **Sauvegarder sur le cloud** to back up the four categories from this browser.
4. On another device, sign in and click **Importer depuis le cloud**. Import replaces local entries in the matching categories on that device, after a confirmation dialog.

Cloud backup/restore is currently manual; the studio pages continue to save locally. Automatic background sync, sync status/conflict handling, and email-based password reset remain future integration work.

## 4. What the schema stores

The `public.studio_documents` table stores one JSON array per authenticated user and category:
- `projects`
- `characters`
- `scenes`
- `storyboards`

Each row belongs to the Auth user ID. RLS policies permit authenticated users to select, insert, update and delete only their own rows. A unique constraint allows one document per category per user.

## References

- Supabase Next.js quickstart: https://supabase.com/docs/guides/getting-started/quickstarts/nextjs
- Supabase data security and RLS: https://supabase.com/docs/guides/database/secure-data

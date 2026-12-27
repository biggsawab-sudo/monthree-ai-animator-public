-- Monthree cloud project data: one private JSON document per user and data category.
-- Apply in the Supabase SQL Editor or through the Supabase CLI after linking your project.
create table if not exists public.studio_documents (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  category text not null check (category in ('projects', 'characters', 'scenes', 'storyboards')),
  payload jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (user_id, category),
  check (jsonb_typeof(payload) = 'array')
);

alter table public.studio_documents enable row level security;

drop policy if exists "Users can read their own studio documents" on public.studio_documents;
create policy "Users can read their own studio documents"
  on public.studio_documents for select
  to authenticated
  using ((select auth.uid()) = user_id);

drop policy if exists "Users can create their own studio documents" on public.studio_documents;
create policy "Users can create their own studio documents"
  on public.studio_documents for insert
  to authenticated
  with check ((select auth.uid()) = user_id);

drop policy if exists "Users can update their own studio documents" on public.studio_documents;
create policy "Users can update their own studio documents"
  on public.studio_documents for update
  to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

drop policy if exists "Users can delete their own studio documents" on public.studio_documents;
create policy "Users can delete their own studio documents"
  on public.studio_documents for delete
  to authenticated
  using ((select auth.uid()) = user_id);

grant select, insert, update, delete on public.studio_documents to authenticated;

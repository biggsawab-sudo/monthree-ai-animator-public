create table if not exists public.monthree_billing_subscriptions (
  stripe_customer_id text primary key,
  stripe_subscription_id text unique,
  email text,
  plan text not null default 'creator' check (plan in ('creator','studio')),
  status text not null default 'incomplete',
  current_period_end timestamptz,
  updated_at timestamptz not null default now()
);
alter table public.monthree_billing_subscriptions enable row level security;
-- No public/client policies: only the server webhook uses the Supabase service-role key.

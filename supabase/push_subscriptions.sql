-- ============================================================
-- Zing Dentistry — Push Notification Subscriptions (Admin PWA)
-- Run this once in Supabase: Dashboard -> SQL Editor -> New Query
-- ============================================================

create table if not exists push_subscriptions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade,
  endpoint text not null unique,
  p256dh text not null,
  auth text not null,
  device_label text,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create index if not exists idx_push_subscriptions_user_id
  on push_subscriptions(user_id);

alter table push_subscriptions enable row level security;

create policy "Admin full access - push_subscriptions" on push_subscriptions
  for all
  using (auth.role() = 'authenticated')
  with check (auth.role() = 'authenticated');


create table if not exists public.x_posts (
  id uuid primary key default gen_random_uuid(),
  post_id text not null unique,
  post_url text not null,
  author_username text,
  post_text text not null,
  posted_at timestamptz,
  discovered_at timestamptz not null default now(),
  source_query text,
  raw_payload jsonb
);

create table if not exists public.x_intent_examples (
  id uuid primary key default gen_random_uuid(),
  text text not null,
  label text not null check (label in ('BUY_INTENT','SELL_INTENT','OTHER','AMBIGUOUS')),
  product text,
  notes text,
  source text not null default 'manual',
  verified boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.x_intent_predictions (
  id uuid primary key default gen_random_uuid(),
  post_id text not null unique references public.x_posts(post_id) on delete cascade,
  predicted_label text,
  confidence numeric,
  reason text,
  ai_output jsonb,
  final_label text,
  reviewed_by_human boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists public.x_reply_jobs (
  id uuid primary key default gen_random_uuid(),
  post_id text not null unique references public.x_posts(post_id) on delete cascade,
  account_profile text not null default 'main',
  reply_text text not null,
  status text not null default 'manual_review',
  attempt_count integer not null default 0,
  locked_by text,
  locked_until timestamptz,
  reply_url text,
  error_code text,
  error_message text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.x_posts enable row level security;
alter table public.x_intent_examples enable row level security;
alter table public.x_intent_predictions enable row level security;
alter table public.x_reply_jobs enable row level security;

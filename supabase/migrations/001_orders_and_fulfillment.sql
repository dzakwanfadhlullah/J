create extension if not exists pgcrypto;

create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  order_id text not null unique,
  public_token text not null unique,
  sku text not null,
  product_name text not null,
  variant_name text not null,
  amount integer not null check (amount > 0),
  customer_name text not null,
  customer_email text not null,
  customer_phone text not null,
  source text not null default 'website',
  source_post_id text,
  status text not null default 'PENDING_PAYMENT',
  fulfillment_status text not null default 'PENDING',
  payment_method text,
  delivery_message text,
  created_at timestamptz not null default now(),
  paid_at timestamptz,
  fulfilled_at timestamptz,
  expires_at timestamptz not null default (now() + interval '2 hours')
);

create index if not exists orders_status_idx on public.orders(status);
create index if not exists orders_source_post_idx on public.orders(source_post_id);

create table if not exists public.payment_events (
  id uuid primary key default gen_random_uuid(),
  order_id text not null references public.orders(order_id) on delete cascade,
  provider text not null,
  provider_event_id text not null unique,
  payload jsonb not null,
  created_at timestamptz not null default now()
);

create table if not exists public.inventory_items (
  id uuid primary key default gen_random_uuid(),
  sku text not null,
  secret_payload text not null,
  status text not null default 'AVAILABLE',
  order_id text references public.orders(order_id),
  created_at timestamptz not null default now(),
  claimed_at timestamptz
);

create index if not exists inventory_available_idx on public.inventory_items(sku, status);

create table if not exists public.deliveries (
  id uuid primary key default gen_random_uuid(),
  order_id text not null unique references public.orders(order_id) on delete cascade,
  inventory_item_id uuid references public.inventory_items(id),
  status text not null default 'PENDING',
  delivery_message text,
  attempts integer not null default 0,
  created_at timestamptz not null default now(),
  delivered_at timestamptz
);

-- Public status is intentionally limited to a token. Never expose service-role credentials.
alter table public.orders enable row level security;
alter table public.payment_events enable row level security;
alter table public.inventory_items enable row level security;
alter table public.deliveries enable row level security;

create or replace function public.claim_inventory_for_order(target_order_id text)
returns boolean
language plpgsql
security definer
set search_path = public
as $$
declare
  target_sku text;
  item inventory_items%rowtype;
begin
  select sku into target_sku from orders where order_id = target_order_id and status = 'FULFILLMENT_PENDING' for update;
  if target_sku is null then return false; end if;
  select * into item from inventory_items where sku = target_sku and status = 'AVAILABLE' order by created_at for update skip locked limit 1;
  if item.id is null then return false; end if;
  update inventory_items set status = 'CLAIMED', order_id = target_order_id, claimed_at = now() where id = item.id;
  insert into deliveries(order_id, inventory_item_id, status, delivery_message) values (target_order_id, item.id, 'READY', item.secret_payload)
    on conflict (order_id) do nothing;
  update orders set status = 'FULFILLED', fulfillment_status = 'READY', fulfilled_at = now() where order_id = target_order_id;
  return true;
end;
$$;

revoke all on function public.claim_inventory_for_order(text) from public, anon, authenticated;
grant execute on function public.claim_inventory_for_order(text) to service_role;

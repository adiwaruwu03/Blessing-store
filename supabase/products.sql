create extension if not exists "pgcrypto";

create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  price numeric not null check (price >= 0),
  category text not null,
  gender text not null check (gender in ('pria', 'wanita')),
  is_featured boolean not null default false,
  images text[] not null default '{}',
  description text not null default '',
  specifications jsonb,
  sizes text[] not null default '{}',
  colors text[] not null default '{}',
  created_at timestamptz not null default timezone('utc', now())
);

alter table public.products
  add column if not exists is_featured boolean not null default false;

create index if not exists products_gender_idx on public.products (gender);
create index if not exists products_category_idx on public.products (category);
create index if not exists products_is_featured_idx on public.products (is_featured);
create index if not exists products_created_at_idx on public.products (created_at desc);

alter table public.products enable row level security;

do $$
begin
  if not exists (
    select 1
    from pg_policies
    where schemaname = 'public'
      and tablename = 'products'
      and policyname = 'Allow public read access to products'
  ) then
    create policy "Allow public read access to products"
      on public.products
      for select
      using (true);
  end if;
end
$$;

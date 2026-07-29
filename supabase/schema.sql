-- Kaamil Interior Decor — Supabase schema
-- Run in the Supabase SQL editor (or `supabase db push`) on a fresh project.

create extension if not exists "pgcrypto";

/* ---------------------------------- enums ---------------------------------- */

do $$ begin
  create type user_role as enum ('client', 'admin');
exception when duplicate_object then null; end $$;

do $$ begin
  create type product_category as enum (
    'windows', 'sliding-partitions', 'doors', 'custom-furniture'
  );
exception when duplicate_object then null; end $$;

do $$ begin
  create type inquiry_kind as enum ('quote', 'consultation', 'chatbot');
exception when duplicate_object then null; end $$;

do $$ begin
  create type inquiry_status as enum ('new', 'contacted', 'scheduled', 'won', 'lost');
exception when duplicate_object then null; end $$;

do $$ begin
  create type order_status as enum (
    'quoted', 'confirmed', 'in_fabrication', 'installing', 'completed'
  );
exception when duplicate_object then null; end $$;

/* --------------------------------- profiles -------------------------------- */

create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  email text not null,
  full_name text,
  phone text,
  role user_role not null default 'client',
  created_at timestamptz not null default now()
);

-- Mirror new auth users into profiles.
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, email, full_name, phone)
  values (
    new.id,
    new.email,
    new.raw_user_meta_data ->> 'full_name',
    new.raw_user_meta_data ->> 'phone'
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- Helper used by every admin policy.
create or replace function public.is_admin()
returns boolean
language sql
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid() and role = 'admin'
  );
$$;

/* --------------------------------- products -------------------------------- */

create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null,
  category product_category not null,
  summary text not null default '',
  description text not null default '',
  price_from numeric(12, 2),
  currency text not null default 'USD',
  lead_time_weeks integer,
  image_url text not null,
  materials text[] not null default '{}',
  is_published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists products_category_idx on public.products (category);

/* ------------------------------ project gallery ---------------------------- */

create table if not exists public.project_gallery (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  category product_category not null,
  location text,
  year integer,
  description text,
  image_url text not null,
  sort_order integer not null default 1,
  is_published boolean not null default true,
  created_at timestamptz not null default now()
);

create index if not exists project_gallery_sort_idx
  on public.project_gallery (sort_order);

/* ------------------------------ lead inquiries ----------------------------- */

create table if not exists public.lead_inquiries (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  kind inquiry_kind not null default 'quote',
  status inquiry_status not null default 'new',
  full_name text not null,
  phone text not null,
  location text,
  message text,
  language text check (language in ('en', 'so')) default 'en',
  product_id uuid references public.products (id) on delete set null,
  project_id uuid references public.project_gallery (id) on delete set null,
  user_id uuid references auth.users (id) on delete set null
);

create index if not exists lead_inquiries_status_idx
  on public.lead_inquiries (status, created_at desc);

/* ----------------------------- orders & invoices --------------------------- */

create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  reference text not null unique,
  user_id uuid not null references auth.users (id) on delete cascade,
  status order_status not null default 'quoted',
  total_amount numeric(12, 2) not null default 0,
  balance_due numeric(12, 2) not null default 0,
  currency text not null default 'USD',
  items jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default now()
);

create index if not exists orders_user_idx on public.orders (user_id, created_at desc);

create table if not exists public.saved_designs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  title text not null,
  notes text,
  product_id uuid references public.products (id) on delete set null,
  image_url text,
  created_at timestamptz not null default now()
);

create index if not exists saved_designs_user_idx
  on public.saved_designs (user_id, created_at desc);

/* ------------------------------------ RLS ---------------------------------- */

alter table public.profiles enable row level security;
alter table public.products enable row level security;
alter table public.project_gallery enable row level security;
alter table public.lead_inquiries enable row level security;
alter table public.orders enable row level security;
alter table public.saved_designs enable row level security;

-- profiles: own row, admins see all.
drop policy if exists profiles_self_select on public.profiles;
create policy profiles_self_select on public.profiles
  for select using (id = auth.uid() or public.is_admin());

drop policy if exists profiles_self_update on public.profiles;
create policy profiles_self_update on public.profiles
  for update using (id = auth.uid()) with check (id = auth.uid());

-- catalogue: public read of published rows, admin write.
drop policy if exists products_public_select on public.products;
create policy products_public_select on public.products
  for select using (is_published or public.is_admin());

drop policy if exists products_admin_write on public.products;
create policy products_admin_write on public.products
  for all using (public.is_admin()) with check (public.is_admin());

drop policy if exists gallery_public_select on public.project_gallery;
create policy gallery_public_select on public.project_gallery
  for select using (is_published or public.is_admin());

drop policy if exists gallery_admin_write on public.project_gallery;
create policy gallery_admin_write on public.project_gallery
  for all using (public.is_admin()) with check (public.is_admin());

-- leads: anyone may submit, only admins (or the owner) may read.
drop policy if exists leads_public_insert on public.lead_inquiries;
create policy leads_public_insert on public.lead_inquiries
  for insert to anon, authenticated with check (true);

drop policy if exists leads_read on public.lead_inquiries;
create policy leads_read on public.lead_inquiries
  for select using (public.is_admin() or user_id = auth.uid());

drop policy if exists leads_admin_update on public.lead_inquiries;
create policy leads_admin_update on public.lead_inquiries
  for update using (public.is_admin()) with check (public.is_admin());

-- client portal data: owner or admin.
drop policy if exists orders_owner_select on public.orders;
create policy orders_owner_select on public.orders
  for select using (user_id = auth.uid() or public.is_admin());

drop policy if exists orders_admin_write on public.orders;
create policy orders_admin_write on public.orders
  for all using (public.is_admin()) with check (public.is_admin());

drop policy if exists designs_owner_all on public.saved_designs;
create policy designs_owner_all on public.saved_designs
  for all using (user_id = auth.uid() or public.is_admin())
  with check (user_id = auth.uid() or public.is_admin());

/* ---------------------------------- storage -------------------------------- */

insert into storage.buckets (id, name, public)
values ('gallery', 'gallery', true)
on conflict (id) do nothing;

drop policy if exists gallery_public_read on storage.objects;
create policy gallery_public_read on storage.objects
  for select using (bucket_id = 'gallery');

drop policy if exists gallery_admin_write on storage.objects;
create policy gallery_admin_write on storage.objects
  for all using (bucket_id = 'gallery' and public.is_admin())
  with check (bucket_id = 'gallery' and public.is_admin());

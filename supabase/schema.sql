-- ============================================================================
-- Kaamil Interior Decor — Supabase schema
-- Run in the Supabase SQL editor (or `supabase db push`).
-- ============================================================================

-- Extensions -----------------------------------------------------------------
create extension if not exists "pgcrypto";

-- Enums ----------------------------------------------------------------------
do $$ begin
  create type user_role as enum ('admin', 'client');
exception when duplicate_object then null; end $$;

do $$ begin
  create type project_category as enum ('windows', 'partitions', 'doors', 'furniture');
exception when duplicate_object then null; end $$;

do $$ begin
  create type inquiry_source as enum ('quote', 'chatbot', 'consultation');
exception when duplicate_object then null; end $$;

do $$ begin
  create type inquiry_status as enum ('new', 'contacted', 'won', 'lost');
exception when duplicate_object then null; end $$;

do $$ begin
  create type order_status as enum ('pending', 'in_production', 'delivered', 'cancelled');
exception when duplicate_object then null; end $$;

-- ----------------------------------------------------------------------------
-- profiles: one row per auth user (extends auth.users)
-- ----------------------------------------------------------------------------
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  phone text,
  role user_role not null default 'client',
  created_at timestamptz not null default now()
);

-- ----------------------------------------------------------------------------
-- products: catalog items for the e-commerce/quote flow
-- ----------------------------------------------------------------------------
create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text,
  category project_category not null,
  price_from numeric(12,2),
  image_url text,
  is_published boolean not null default true,
  created_at timestamptz not null default now()
);

-- ----------------------------------------------------------------------------
-- project_gallery: completed-installation portfolio items
-- ----------------------------------------------------------------------------
create table if not exists public.project_gallery (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  category project_category not null,
  image_url text not null,
  location text,
  sort_order int not null default 0,
  is_published boolean not null default true,
  created_at timestamptz not null default now()
);

-- ----------------------------------------------------------------------------
-- lead_inquiries: captured leads from quote form + chatbot
-- ----------------------------------------------------------------------------
create table if not exists public.lead_inquiries (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  phone text,
  location text,
  message text,
  source inquiry_source not null default 'quote',
  status inquiry_status not null default 'new',
  created_at timestamptz not null default now()
);

-- ----------------------------------------------------------------------------
-- orders: client order history (user dashboard)
-- ----------------------------------------------------------------------------
create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  reference text not null default ('KML-' || upper(substr(gen_random_uuid()::text, 1, 8))),
  summary text,
  total numeric(12,2) not null default 0,
  status order_status not null default 'pending',
  invoice_url text,
  created_at timestamptz not null default now()
);

-- ----------------------------------------------------------------------------
-- saved_designs: client-saved project designs (user dashboard)
-- ----------------------------------------------------------------------------
create table if not exists public.saved_designs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  gallery_id uuid references public.project_gallery(id) on delete set null,
  note text,
  created_at timestamptz not null default now()
);

-- ============================================================================
-- Auto-provision a profile row when a new auth user signs up
-- ============================================================================
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = public
as $$
begin
  insert into public.profiles (id, full_name, phone)
  values (new.id, new.raw_user_meta_data->>'full_name', new.raw_user_meta_data->>'phone')
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- Helper: is the current user an admin?
create or replace function public.is_admin()
returns boolean
language sql
security definer set search_path = public
as $$
  select exists (
    select 1 from public.profiles p
    where p.id = auth.uid() and p.role = 'admin'
  );
$$;

-- ============================================================================
-- Row Level Security
-- ============================================================================
alter table public.profiles       enable row level security;
alter table public.products        enable row level security;
alter table public.project_gallery enable row level security;
alter table public.lead_inquiries  enable row level security;
alter table public.orders          enable row level security;
alter table public.saved_designs   enable row level security;

-- profiles: users see/update their own; admins see all
drop policy if exists "profiles_select_own" on public.profiles;
create policy "profiles_select_own" on public.profiles
  for select using (auth.uid() = id or public.is_admin());

drop policy if exists "profiles_update_own" on public.profiles;
create policy "profiles_update_own" on public.profiles
  for update using (auth.uid() = id);

-- products / project_gallery: public can read published rows; admins manage all
drop policy if exists "products_public_read" on public.products;
create policy "products_public_read" on public.products
  for select using (is_published or public.is_admin());

drop policy if exists "products_admin_write" on public.products;
create policy "products_admin_write" on public.products
  for all using (public.is_admin()) with check (public.is_admin());

drop policy if exists "gallery_public_read" on public.project_gallery;
create policy "gallery_public_read" on public.project_gallery
  for select using (is_published or public.is_admin());

drop policy if exists "gallery_admin_write" on public.project_gallery;
create policy "gallery_admin_write" on public.project_gallery
  for all using (public.is_admin()) with check (public.is_admin());

-- lead_inquiries: anyone (incl. anon) can create; only admins can read/manage
drop policy if exists "leads_public_insert" on public.lead_inquiries;
create policy "leads_public_insert" on public.lead_inquiries
  for insert with check (true);

drop policy if exists "leads_admin_read" on public.lead_inquiries;
create policy "leads_admin_read" on public.lead_inquiries
  for select using (public.is_admin());

drop policy if exists "leads_admin_update" on public.lead_inquiries;
create policy "leads_admin_update" on public.lead_inquiries
  for update using (public.is_admin());

-- orders: owner reads own, admin reads all
drop policy if exists "orders_owner_read" on public.orders;
create policy "orders_owner_read" on public.orders
  for select using (auth.uid() = user_id or public.is_admin());

drop policy if exists "orders_admin_write" on public.orders;
create policy "orders_admin_write" on public.orders
  for all using (public.is_admin()) with check (public.is_admin());

-- saved_designs: owner full control
drop policy if exists "saved_owner_all" on public.saved_designs;
create policy "saved_owner_all" on public.saved_designs
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- ============================================================================
-- Storage bucket for gallery/product images
-- ============================================================================
insert into storage.buckets (id, name, public)
values ('project-images', 'project-images', true)
on conflict (id) do nothing;

drop policy if exists "images_public_read" on storage.objects;
create policy "images_public_read" on storage.objects
  for select using (bucket_id = 'project-images');

drop policy if exists "images_admin_write" on storage.objects;
create policy "images_admin_write" on storage.objects
  for all using (bucket_id = 'project-images' and public.is_admin())
  with check (bucket_id = 'project-images' and public.is_admin());

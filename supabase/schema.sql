-- Pet's Place — Milestone 1 schema
-- Run this once in the Supabase SQL Editor (Project -> SQL Editor -> New query -> paste -> Run).
-- Safe to re-run: guarded with "if not exists" / "or replace" where possible.

-- ========== EXTENSIONS ==========
create extension if not exists "pgcrypto";

-- ========== PROFILES ==========
-- One row per auth.users row. Holds the extra fields the brief asks for
-- (full name, phone, verified) that Supabase Auth doesn't store itself.
create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  email text not null,
  full_name text,
  phone text,
  verified boolean not null default false,
  created_at timestamptz not null default now()
);

alter table public.profiles enable row level security;

drop policy if exists "Profiles are viewable by everyone" on public.profiles;
create policy "Profiles are viewable by everyone"
  on public.profiles for select
  using (true);

drop policy if exists "Users can insert their own profile" on public.profiles;
create policy "Users can insert their own profile"
  on public.profiles for insert
  with check (auth.uid() = id);

drop policy if exists "Users can update their own profile" on public.profiles;
create policy "Users can update their own profile"
  on public.profiles for update
  using (auth.uid() = id);

-- Auto-create a profile row whenever someone signs up.
-- full_name / phone are passed in from the signup form as auth metadata.
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = public
as $$
begin
  insert into public.profiles (id, email, full_name, phone)
  values (
    new.id,
    new.email,
    new.raw_user_meta_data ->> 'full_name',
    new.raw_user_meta_data ->> 'phone'
  );
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- ========== ANIMAL LISTINGS (Marketplace) ==========
create table if not exists public.listings (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references public.profiles (id) on delete cascade,
  species text not null,
  breed text,
  name text not null,
  price numeric(10, 2),
  description text,
  location_text text,
  latitude double precision,
  longitude double precision,
  photos text[] not null default '{}',
  created_at timestamptz not null default now()
);

alter table public.listings enable row level security;

drop policy if exists "Listings are viewable by everyone" on public.listings;
create policy "Listings are viewable by everyone"
  on public.listings for select
  using (true);

drop policy if exists "Users can create their own listings" on public.listings;
create policy "Users can create their own listings"
  on public.listings for insert
  with check (auth.uid() = owner_id);

drop policy if exists "Owners can update their own listings" on public.listings;
create policy "Owners can update their own listings"
  on public.listings for update
  using (auth.uid() = owner_id);

drop policy if exists "Owners can delete their own listings" on public.listings;
create policy "Owners can delete their own listings"
  on public.listings for delete
  using (auth.uid() = owner_id);

-- ========== LOST & FOUND POSTS ==========
create table if not exists public.lost_found_posts (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references public.profiles (id) on delete cascade,
  status text not null check (status in ('lost', 'found')),
  species text not null,
  animal_name text,
  breed_description text,
  area_text text,
  date_occurred date,
  notes text,
  photos text[] not null default '{}',
  created_at timestamptz not null default now()
);

alter table public.lost_found_posts enable row level security;

drop policy if exists "Lost & found posts are viewable by everyone" on public.lost_found_posts;
create policy "Lost & found posts are viewable by everyone"
  on public.lost_found_posts for select
  using (true);

drop policy if exists "Users can create their own lost & found posts" on public.lost_found_posts;
create policy "Users can create their own lost & found posts"
  on public.lost_found_posts for insert
  with check (auth.uid() = owner_id);

drop policy if exists "Owners can update their own lost & found posts" on public.lost_found_posts;
create policy "Owners can update their own lost & found posts"
  on public.lost_found_posts for update
  using (auth.uid() = owner_id);

drop policy if exists "Owners can delete their own lost & found posts" on public.lost_found_posts;
create policy "Owners can delete their own lost & found posts"
  on public.lost_found_posts for delete
  using (auth.uid() = owner_id);

-- ========== FUNDRAISERS (Fund a Surgery) ==========
create table if not exists public.fundraisers (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references public.profiles (id) on delete cascade,
  animal_name text not null,
  story text,
  clinic_name text,
  goal_amount numeric(10, 2) not null,
  amount_raised numeric(10, 2) not null default 0,
  photos text[] not null default '{}',
  created_at timestamptz not null default now()
);

alter table public.fundraisers enable row level security;

drop policy if exists "Fundraisers are viewable by everyone" on public.fundraisers;
create policy "Fundraisers are viewable by everyone"
  on public.fundraisers for select
  using (true);

drop policy if exists "Users can create their own fundraisers" on public.fundraisers;
create policy "Users can create their own fundraisers"
  on public.fundraisers for insert
  with check (auth.uid() = owner_id);

drop policy if exists "Owners can update their own fundraisers" on public.fundraisers;
create policy "Owners can update their own fundraisers"
  on public.fundraisers for update
  using (auth.uid() = owner_id);

drop policy if exists "Owners can delete their own fundraisers" on public.fundraisers;
create policy "Owners can delete their own fundraisers"
  on public.fundraisers for delete
  using (auth.uid() = owner_id);

-- Simulated donations. Kept as their own table (rather than just bumping
-- amount_raised from the client) so there's an honest record of who gave what,
-- even though no real money moves in this milestone.
create table if not exists public.donations (
  id uuid primary key default gen_random_uuid(),
  fundraiser_id uuid not null references public.fundraisers (id) on delete cascade,
  donor_id uuid references public.profiles (id) on delete set null,
  donor_name text,
  amount numeric(10, 2) not null check (amount > 0),
  created_at timestamptz not null default now()
);

alter table public.donations enable row level security;

drop policy if exists "Donations are viewable by everyone" on public.donations;
create policy "Donations are viewable by everyone"
  on public.donations for select
  using (true);

-- Donations are never inserted directly by clients — only through the
-- add_donation() function below, so there's no insert policy here.

-- Atomically record a (simulated) donation and bump the fundraiser total.
-- SECURITY DEFINER lets it update amount_raised without giving every donor
-- a general UPDATE grant on the fundraisers table.
create or replace function public.add_donation(
  p_fundraiser_id uuid,
  p_amount numeric,
  p_donor_name text default null
)
returns public.fundraisers
language plpgsql
security definer set search_path = public
as $$
declare
  v_donor_id uuid := auth.uid();
  v_fundraiser public.fundraisers;
begin
  if p_amount is null or p_amount <= 0 then
    raise exception 'Donation amount must be greater than zero';
  end if;

  insert into public.donations (fundraiser_id, donor_id, donor_name, amount)
  values (p_fundraiser_id, v_donor_id, p_donor_name, p_amount);

  update public.fundraisers
  set amount_raised = amount_raised + p_amount
  where id = p_fundraiser_id
  returning * into v_fundraiser;

  return v_fundraiser;
end;
$$;

grant execute on function public.add_donation(uuid, numeric, text) to authenticated, anon;

-- ========== CONVERSATIONS + MESSAGES ==========
create table if not exists public.conversations (
  id uuid primary key default gen_random_uuid(),
  listing_id uuid references public.listings (id) on delete set null,
  buyer_id uuid not null references public.profiles (id) on delete cascade,
  seller_id uuid not null references public.profiles (id) on delete cascade,
  created_at timestamptz not null default now(),
  unique (listing_id, buyer_id, seller_id)
);

alter table public.conversations enable row level security;

drop policy if exists "Participants can view their conversations" on public.conversations;
create policy "Participants can view their conversations"
  on public.conversations for select
  using (auth.uid() = buyer_id or auth.uid() = seller_id);

drop policy if exists "Buyers can start a conversation" on public.conversations;
create policy "Buyers can start a conversation"
  on public.conversations for insert
  with check (auth.uid() = buyer_id and auth.uid() <> seller_id);

create table if not exists public.messages (
  id uuid primary key default gen_random_uuid(),
  conversation_id uuid not null references public.conversations (id) on delete cascade,
  sender_id uuid not null references public.profiles (id) on delete cascade,
  body text not null,
  created_at timestamptz not null default now()
);

alter table public.messages enable row level security;

drop policy if exists "Participants can view their messages" on public.messages;
create policy "Participants can view their messages"
  on public.messages for select
  using (
    exists (
      select 1 from public.conversations c
      where c.id = conversation_id
        and (auth.uid() = c.buyer_id or auth.uid() = c.seller_id)
    )
  );

drop policy if exists "Participants can send messages" on public.messages;
create policy "Participants can send messages"
  on public.messages for insert
  with check (
    auth.uid() = sender_id
    and exists (
      select 1 from public.conversations c
      where c.id = conversation_id
        and (auth.uid() = c.buyer_id or auth.uid() = c.seller_id)
    )
  );

-- ========== STORAGE (photos) ==========
-- One public bucket for all listing / lost & found / fundraiser photos,
-- organized by folder: listings/<listing_id>/..., lost-found/<post_id>/..., fundraisers/<fundraiser_id>/...
insert into storage.buckets (id, name, public)
values ('photos', 'photos', true)
on conflict (id) do nothing;

drop policy if exists "Photos are publicly readable" on storage.objects;
create policy "Photos are publicly readable"
  on storage.objects for select
  using (bucket_id = 'photos');

drop policy if exists "Authenticated users can upload photos" on storage.objects;
create policy "Authenticated users can upload photos"
  on storage.objects for insert
  with check (bucket_id = 'photos' and auth.role() = 'authenticated');

drop policy if exists "Authenticated users can update their own photos" on storage.objects;
create policy "Authenticated users can update their own photos"
  on storage.objects for update
  using (bucket_id = 'photos' and owner = auth.uid());

drop policy if exists "Authenticated users can delete their own photos" on storage.objects;
create policy "Authenticated users can delete their own photos"
  on storage.objects for delete
  using (bucket_id = 'photos' and owner = auth.uid());

-- ========== REALTIME (nice-to-have for the Messages tab) ==========
alter publication supabase_realtime add table public.messages;

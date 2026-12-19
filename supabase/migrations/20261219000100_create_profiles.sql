-- Optional app preferences. Supabase Auth owns identity and email.
-- Create the row on first save, not in a trigger on auth.users.
begin;

create table public.profiles (
  id uuid primary key default auth.uid() references auth.users(id) on delete cascade,
  display_name text not null check (char_length(btrim(display_name)) between 1 and 80),
  created_at timestamptz not null default now()
);

alter table public.profiles enable row level security;

revoke all on public.profiles from public, anon, authenticated;
grant select, insert (display_name), update (display_name)
  on public.profiles to authenticated;

create policy "Read own profile"
  on public.profiles for select to authenticated
  using ((select auth.uid()) = id);

create policy "Create own profile"
  on public.profiles for insert to authenticated
  with check ((select auth.uid()) = id);

create policy "Edit own profile"
  on public.profiles for update to authenticated
  using ((select auth.uid()) = id)
  with check ((select auth.uid()) = id);

commit;

-- Calculator Factory: persistent calculator catalog and role-based admin access.
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  role text not null default 'user' check (role in ('user','admin')),
  created_at timestamptz not null default now()
);

create table if not exists public.calculators (
  id text primary key,
  slug text not null unique,
  country_code text not null,
  tax_year integer not null,
  formula_id text not null,
  status text not null default 'draft' check (status in ('draft','tested','approved','published','archived')),
  locale_paths jsonb not null default '{}'::jsonb,
  locales jsonb not null default '{}'::jsonb,
  quality jsonb not null default '{}'::jsonb,
  rule_references jsonb not null default '[]'::jsonb,
  created_by uuid references auth.users(id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  published_at timestamptz
);

create index if not exists calculators_status_idx on public.calculators(status);
create index if not exists calculators_country_year_idx on public.calculators(country_code,tax_year);

alter table public.profiles enable row level security;
alter table public.calculators enable row level security;

drop policy if exists "Users can read own profile" on public.profiles;
create policy "Users can read own profile" on public.profiles for select to authenticated using (id = auth.uid());
drop policy if exists "Public can read published calculators" on public.calculators;
create policy "Public can read published calculators" on public.calculators for select to anon, authenticated using (status = 'published');
drop policy if exists "Admins can read all calculators" on public.calculators;
create policy "Admins can read all calculators" on public.calculators for select to authenticated using (
  exists (select 1 from public.profiles p where p.id = auth.uid() and p.role = 'admin')
);
drop policy if exists "Admins can insert calculators" on public.calculators;
create policy "Admins can insert calculators" on public.calculators for insert to authenticated with check (
  exists (select 1 from public.profiles p where p.id = auth.uid() and p.role = 'admin')
);
drop policy if exists "Admins can update calculators" on public.calculators;
create policy "Admins can update calculators" on public.calculators for update to authenticated using (
  exists (select 1 from public.profiles p where p.id = auth.uid() and p.role = 'admin')
) with check (
  exists (select 1 from public.profiles p where p.id = auth.uid() and p.role = 'admin')
);
drop policy if exists "Admins can delete calculators" on public.calculators;
create policy "Admins can delete calculators" on public.calculators for delete to authenticated using (
  exists (select 1 from public.profiles p where p.id = auth.uid() and p.role = 'admin')
);

-- Bootstrap an administrator only after creating that account in Supabase Auth:
-- insert into public.profiles (id, role) values ('AUTH_USER_UUID', 'admin')
-- on conflict (id) do update set role = 'admin';
-- Never expose the Supabase service-role key in frontend environment variables.

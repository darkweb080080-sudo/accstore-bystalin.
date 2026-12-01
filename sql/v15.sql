-- v15: GARANDLAR (blogerlar). Bir marta Run qiling.
create table if not exists public.garants(
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) between 1 and 80),
  link text not null check (char_length(link)<=300 and link ~* '^https?://'),
  avatar text not null default '',
  pos int not null default 0,
  created_at timestamptz not null default now()
);
alter table public.garants enable row level security;
drop policy if exists g_s on public.garants; drop policy if exists g_w on public.garants;
create policy g_s on public.garants for select using (true);
create policy g_w on public.garants for all using (is_staff()) with check (is_staff());
notify pgrst, 'reload schema';

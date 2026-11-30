-- v14: PUL ISHLASH bo'limi (reklama videolar, ulangan linklar, 2 ta karta). Bir marta Run qiling.
create table if not exists public.earn_ads(
  id uuid primary key default gen_random_uuid(),
  title text not null default '' check (char_length(title)<=120),
  video text not null,
  pos int not null default 0,
  created_at timestamptz not null default now()
);
alter table public.earn_ads enable row level security;
drop policy if exists ea_s on public.earn_ads; drop policy if exists ea_w on public.earn_ads;
create policy ea_s on public.earn_ads for select using (true);
create policy ea_w on public.earn_ads for all using (is_owner() or has_perm('ads')) with check (is_owner() or has_perm('ads'));

create table if not exists public.earn_cards(
  user_id uuid primary key references auth.users(id) on delete cascade,
  uz text not null default '' check (char_length(uz)<=40),
  visa text not null default '' check (char_length(visa)<=40),
  holder text not null default '' check (char_length(holder)<=80),
  updated_at timestamptz not null default now()
);
alter table public.earn_cards enable row level security;
drop policy if exists ec_s on public.earn_cards; drop policy if exists ec_i on public.earn_cards; drop policy if exists ec_u on public.earn_cards;
create policy ec_s on public.earn_cards for select using (user_id=auth.uid() or is_staff());
create policy ec_i on public.earn_cards for insert with check (user_id=auth.uid());
create policy ec_u on public.earn_cards for update using (user_id=auth.uid()) with check (user_id=auth.uid());

create table if not exists public.earn_links(
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  ad_id uuid references public.earn_ads(id) on delete set null,
  yt text not null default '' check (char_length(yt)<=300 and (yt='' or yt ~* '^https?://')),
  ig text not null default '' check (char_length(ig)<=300 and (ig='' or ig ~* '^https?://')),
  tt text not null default '' check (char_length(tt)<=300 and (tt='' or tt ~* '^https?://')),
  tg text not null default '' check (char_length(tg)<=40),
  status text not null default 'yangi' check (status in ('yangi','1k','tolandi','rad')),
  created_at timestamptz not null default now(),
  check (yt<>'' or ig<>'' or tt<>'')
);
create unique index if not exists el_one on public.earn_links(user_id,ad_id) where status='yangi';
alter table public.earn_links enable row level security;
drop policy if exists el_s on public.earn_links; drop policy if exists el_i on public.earn_links; drop policy if exists el_d on public.earn_links; drop policy if exists el_u on public.earn_links;
create policy el_s on public.earn_links for select using (user_id=auth.uid() or is_staff());
create policy el_i on public.earn_links for insert with check (user_id=auth.uid() and status='yangi' and not exists(select 1 from profiles p where p.id=auth.uid() and p.banned));
create policy el_d on public.earn_links for delete using (user_id=auth.uid() and status='yangi');
create policy el_u on public.earn_links for update using (is_staff()) with check (is_staff());
notify pgrst, 'reload schema';

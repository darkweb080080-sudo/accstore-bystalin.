-- v18: Telegram Mini App avtomatik kirish (Edge Function: tg-auth)
create table if not exists public.tg_links (
  tg_id bigint primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);
create unique index if not exists tg_links_user on public.tg_links(user_id);
alter table public.tg_links enable row level security;  -- siyosat yo'q: faqat Edge Function (service role) ishlatadi
alter table public.profiles add column if not exists tg_phone text;
alter table public.profiles add column if not exists tg_id bigint;
notify pgrst, 'reload schema';

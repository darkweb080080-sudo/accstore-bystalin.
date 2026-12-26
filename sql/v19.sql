-- v19: akkaunt savdo adminlari, "Akkauntimni sotish", admin kartalari, video postlar, baholash. Bir marta Run qiling.
alter table public.profiles add column if not exists phone_verified boolean not null default false;
alter table public.profiles add column if not exists tg_phone text;
alter table public.profiles add column if not exists tg_id bigint;
alter table public.profiles add column if not exists sale_admin boolean not null default false;
alter table public.profiles add column if not exists adm_phone text;
alter table public.profiles add column if not exists adm_tg text;

create or replace function public.is_sale() returns boolean language sql stable security definer set search_path=public as $$
  select coalesce((select p.sale_admin and not p.banned from profiles p where p.id=auth.uid()),false) or is_owner() $$;
grant execute on function public.is_sale() to anon, authenticated;

-- profil himoyasi: sale_admin faqat ega o'zgartiradi
create or replace function public.protect_profile() returns trigger language plpgsql as $$
begin
  if new.role='owner' and lower(coalesce(new.email,''))<>'darkweb080080@gmail.com' then new.role := old.role; if new.role='owner' then new.role:='user'; end if; end if;
  if current_user in ('authenticated','anon') then
    if not is_owner() then
      new.role := old.role; new.perms := old.perms; new.email := old.email; new.pp_admin := old.pp_admin; new.rent_admin := old.rent_admin; new.sale_admin := old.sale_admin;
      new.phone_verified := old.phone_verified; new.tg_phone := old.tg_phone; new.tg_id := old.tg_id;
    end if;
    if not has_perm('ban') then
      new.banned := old.banned; new.ban_reason := old.ban_reason;
      new.kyc_edit := old.kyc_edit;
      if old.kyc_status in ('tasdiq','kutilmoqda') and not old.kyc_edit then
        new.kyc := old.kyc; new.phone := old.phone; new.kyc_status := old.kyc_status;
      else
        if new.kyc_status is distinct from old.kyc_status and new.kyc_status <> 'kutilmoqda' then new.kyc_status := old.kyc_status; end if;
        if old.kyc_edit and new.kyc_status='kutilmoqda' then new.kyc_edit := false; end if;
      end if;
    end if;
    if old.role='owner' then new.banned := false; new.role := 'owner'; end if;
  end if;
  return new;
end $$;

create or replace function public.set_sale_admin(p_uid uuid, p_on boolean) returns void language plpgsql security definer set search_path=public as $$
begin
  if not is_owner() then raise exception 'forbidden'; end if;
  if p_on then
    update profiles set sale_admin=true, role=case when role='user' then 'admin' else role end where id=p_uid;
    insert into sellers(user_id) values(p_uid) on conflict do nothing;
  else
    update profiles set sale_admin=false where id=p_uid;
  end if;
  perform add_log('Savdo admini '||case when p_on then 'tayinlandi' else 'olindi' end||': '||substr(p_uid::text,1,8));
end $$;
revoke all on function public.set_sale_admin(uuid,boolean) from public, anon;
grant execute on function public.set_sale_admin(uuid,boolean) to authenticated;

-- ochiq ro'yxat: savdo adminlari (telefon va telegram bilan)
create or replace function public.sale_admins() returns table(id uuid, name text, nick text, avatar text, phone text, tg text, avg numeric, cnt int)
language sql stable security definer set search_path=public as $$
  select p.id, p.name, p.nick, p.avatar, p.adm_phone, p.adm_tg, r.avg, coalesce(r.cnt,0)
  from profiles p left join seller_ratings r on r.seller_id=p.id
  where p.sale_admin and not p.banned order by r.avg desc nulls last, p.name $$;
grant execute on function public.sale_admins() to anon, authenticated;

-- admin kartalari
create table if not exists public.admin_cards(
  id uuid primary key default gen_random_uuid(),
  admin_id uuid not null references auth.users(id) on delete cascade,
  label text not null check (char_length(label) between 1 and 30),
  number text not null check (char_length(number) between 4 and 60),
  holder text not null default '' check (char_length(holder)<=60),
  created_at timestamptz not null default now()
);
alter table public.admin_cards enable row level security;
drop policy if exists ac_r on public.admin_cards; drop policy if exists ac_w on public.admin_cards;
create policy ac_r on public.admin_cards for select using (true);
create policy ac_w on public.admin_cards for all using (admin_id=auth.uid() and is_staff()) with check (admin_id=auth.uid() and is_staff());

-- sotish so'rovlari
create table if not exists public.sell_requests(
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  admin_id uuid not null references auth.users(id) on delete cascade,
  phone text not null check (char_length(phone) between 7 and 30),
  location text not null check (char_length(location) between 2 and 200),
  passport text not null,
  photos text[] not null default '{}',
  video text,
  note text not null default '' check (char_length(note)<=500),
  status text not null default 'kutilmoqda' check (status in ('kutilmoqda','qabul','sotildi','rad')),
  stars int check (stars between 1 and 5),
  comment text check (char_length(comment)<=200),
  created_at timestamptz not null default now()
);
create index if not exists sell_requests_admin on public.sell_requests(admin_id);
alter table public.sell_requests enable row level security;
drop policy if exists sq_r on public.sell_requests; drop policy if exists sq_i on public.sell_requests; drop policy if exists sq_u on public.sell_requests;
create policy sq_r on public.sell_requests for select using (user_id=auth.uid() or admin_id=auth.uid() or is_owner());
create policy sq_i on public.sell_requests for insert with check (user_id=auth.uid() and array_length(photos,1)>=5 and exists(select 1 from profiles p where p.id=admin_id and p.sale_admin and not p.banned));
create policy sq_u on public.sell_requests for update using (admin_id=auth.uid() or is_owner());

create or replace function public.rate_request(p_id uuid, p_stars int, p_comment text) returns void language plpgsql security definer set search_path=public as $$
begin
  if p_stars is null or p_stars<1 or p_stars>5 then raise exception 'bad_stars'; end if;
  update sell_requests set stars=p_stars, comment=left(coalesce(p_comment,''),200) where id=p_id and user_id=auth.uid() and status='sotildi' and stars is null;
  if not found then raise exception 'forbidden'; end if;
end $$;
revoke all on function public.rate_request(uuid,int,text) from public, anon;
grant execute on function public.rate_request(uuid,int,text) to authenticated;

-- pasport rasmini tanlangan admin va ega ko'ra oladi
drop policy if exists kyc_sr on storage.objects;
create policy kyc_sr on storage.objects for select to authenticated using (bucket_id='kyc' and exists(select 1 from public.sell_requests r where r.passport=name and (r.admin_id=auth.uid() or is_owner())));

-- sotuvchi (xaridorni) baholashi: bitim tugagach
create table if not exists public.buyer_reviews(
  id uuid primary key default gen_random_uuid(),
  deal_id text not null unique references public.deals(id) on delete cascade,
  buyer_id uuid not null references auth.users(id) on delete cascade,
  seller_id uuid not null references auth.users(id) on delete cascade,
  stars int not null check (stars between 1 and 5),
  comment text not null default '' check (char_length(comment)<=200),
  created_at timestamptz not null default now()
);
alter table public.buyer_reviews enable row level security;
drop policy if exists br_s on public.buyer_reviews;
create policy br_s on public.buyer_reviews for select using (seller_id=auth.uid() or buyer_id=auth.uid() or is_staff());
create or replace function public.rate_buyer(p_deal text, p_stars int, p_comment text) returns void language plpgsql security definer set search_path=public as $$
declare d deals; sid uuid;
begin
  if p_stars is null or p_stars<1 or p_stars>5 then raise exception 'bad_stars'; end if;
  select * into d from deals where id=p_deal;
  if not found or d.status<>'yakunlangan' then raise exception 'forbidden'; end if;
  select seller_id into sid from accounts where id=d.account_id;
  if sid is distinct from auth.uid() then raise exception 'forbidden'; end if;
  insert into buyer_reviews(deal_id,buyer_id,seller_id,stars,comment) values(p_deal,d.buyer_id,sid,p_stars,left(coalesce(p_comment,''),200));
exception when unique_violation then raise exception 'already_rated';
end $$;
revoke all on function public.rate_buyer(text,int,text) from public, anon;
grant execute on function public.rate_buyer(text,int,text) to authenticated;

-- reyting: xaridor baholari + so'rov baholari
create or replace view public.seller_ratings as
  select seller_id, round(avg(stars)::numeric,1) as avg, count(*)::int as cnt from (
    select seller_id, stars from public.seller_reviews
    union all select admin_id, stars from public.sell_requests where stars is not null) x group by seller_id;
grant select on public.seller_ratings to anon, authenticated;

-- video postlar (faqat adminlar)
create table if not exists public.posts(
  id uuid primary key default gen_random_uuid(),
  author_id uuid not null references auth.users(id) on delete cascade,
  video text not null,
  caption text not null default '' check (char_length(caption)<=200),
  created_at timestamptz not null default now()
);
create index if not exists posts_author on public.posts(author_id, created_at desc);
alter table public.posts enable row level security;
drop policy if exists po_r on public.posts; drop policy if exists po_i on public.posts; drop policy if exists po_d on public.posts;
create policy po_r on public.posts for select using (true);
create policy po_i on public.posts for insert with check (author_id=auth.uid() and is_staff());
create policy po_d on public.posts for delete using (author_id=auth.uid() or is_owner());

-- admin e'lonlari tekshiruvsiz joylanadi
drop policy if exists a_ins on public.accounts;
create policy a_ins on public.accounts for insert with check (seller_id=auth.uid() and top=false
  and ((status='tekshiruvda' and (exists(select 1 from sellers s where s.user_id=auth.uid()) or is_staff())
        and exists(select 1 from profiles p where p.id=auth.uid() and not p.banned and p.kyc_status in ('kutilmoqda','tasdiq')))
    or (status='sotuvda' and is_staff() and exists(select 1 from profiles p where p.id=auth.uid() and not p.banned))));

-- chat: sr:<foydalanuvchi>:<admin>
create or replace function public.can_chat(t text) returns boolean language sql stable security definer set search_path=public as $$
  select case
    when auth.uid() is null then false
    when t like 'sup:%' then substr(t,5)=auth.uid()::text or is_staff()
    when t like 'dm:%' then is_staff() or split_part(t,':',3)=auth.uid()::text or exists(select 1 from accounts a where a.id=split_part(t,':',2) and a.seller_id=auth.uid())
    when t like 'pt:%' then is_staff() or split_part(t,':',2)=auth.uid()::text or split_part(t,':',3)=auth.uid()::text
    when t like 'pp:%' then is_pp() or split_part(t,':',2)=auth.uid()::text
    when t like 'rt:%' then is_rent() or split_part(t,':',2)=auth.uid()::text
    when t like 'sr:%' then split_part(t,':',2)=auth.uid()::text or split_part(t,':',3)=auth.uid()::text or is_owner()
    else false end $$;
notify pgrst, 'reload schema';

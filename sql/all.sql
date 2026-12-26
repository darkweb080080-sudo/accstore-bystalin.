-- ===== v3 =====
-- v3: profil (nik/rasm) + supercar + chat (o'qildi, rasm/video) + e'lon o'chirish. Bir marta Run qiling (qayta ishlatsa ham xavfsiz).
alter table public.profiles add column if not exists avatar text;
alter table public.profiles add column if not exists nick text;
alter table public.profiles drop constraint if exists nick_fmt;
alter table public.profiles add constraint nick_fmt check (nick is null or nick ~ '^[A-Za-z0-9_]{3,24}$');
alter table public.profiles drop constraint if exists name_len;
alter table public.profiles add constraint name_len check (name is null or char_length(name) <= 40);
create unique index if not exists profiles_nick_u on public.profiles (lower(nick)) where nick is not null;
create or replace view public.public_names as select id, name, nick, avatar from public.profiles;
grant select on public.public_names to anon, authenticated;

alter table public.accounts add column if not exists supercars int not null default 0;

alter table public.messages add column if not exists media text;
alter table public.messages add column if not exists mtype text;
alter table public.messages add column if not exists read_at timestamptz;
alter table public.messages drop constraint if exists messages_body_check;
alter table public.messages add constraint messages_body_check check (length(body) between 0 and 1000 and (length(body)>0 or media is not null));

create or replace function public.msg_fill() returns trigger language plpgsql security definer set search_path=public as $$
begin
  new.sender := auth.uid(); new.sender_name := (select coalesce(nick,name) from profiles where id=auth.uid());
  new.is_staff := is_staff(); new.read_at := null;
  new.flag := new.body ~* '(\+?\d[\d\s\-]{8,}\d)|https?://|t\.me/|(^|\s)@\w{3,}|binance|usdt|\d{4}[\s-]?\d{4}[\s-]?\d{4}[\s-]?\d{4}';
  return new;
end $$;

create or replace function public.mark_read(t text) returns void language plpgsql security definer set search_path=public as $$
begin
  if can_chat(t) then update messages set read_at=now() where thread=t and sender<>auth.uid() and read_at is null; end if;
end $$;
revoke all on function public.mark_read(text) from public, anon;
grant execute on function public.mark_read(text) to authenticated;

insert into storage.buckets(id,name,public,file_size_limit) values('chat','chat',true,31457280) on conflict (id) do update set file_size_limit=31457280;
drop policy if exists ch_r on storage.objects; drop policy if exists ch_w on storage.objects;
create policy ch_r on storage.objects for select using (bucket_id='chat');
create policy ch_w on storage.objects for insert to authenticated with check (bucket_id='chat' and (storage.foldername(name))[1]=auth.uid()::text);

create or replace function public.delete_account(p_id text) returns void language plpgsql security definer set search_path=public as $$
begin
  if not (is_owner() or has_perm('ads') or has_perm('ban')) then raise exception 'forbidden'; end if;
  begin
    delete from accounts where id=p_id;
  exception when foreign_key_violation then
    update accounts set status='rad', top=false where id=p_id;
  end;
  perform add_log('E''lon o''chirildi: '||p_id);
end $$;
revoke all on function public.delete_account(text) from public, anon;
grant execute on function public.delete_account(text) to authenticated;

-- ===== v4 =====
-- v4: akkaunt videosi (1 GB gacha). Bir marta Run qiling.
alter table public.accounts add column if not exists video text;
insert into storage.buckets(id,name,public,file_size_limit) values('videos','videos',true,1073741824) on conflict (id) do update set file_size_limit=1073741824;
drop policy if exists vd_r on storage.objects; drop policy if exists vd_w on storage.objects;
create policy vd_r on storage.objects for select using (bucket_id='videos');
create policy vd_w on storage.objects for insert to authenticated with check (bucket_id='videos' and (storage.foldername(name))[1]=auth.uid()::text);

-- ===== v5 =====
-- v5: PP savdo (mashhurlik) xizmati. Bir marta Run qiling (qayta ishlatsa ham xavfsiz).
alter table public.profiles add column if not exists pp_admin boolean not null default false;
create unique index if not exists profiles_one_pp on public.profiles ((true)) where pp_admin;

create or replace function public.is_pp() returns boolean language sql stable security definer set search_path=public as $$
  select exists(select 1 from profiles where id=auth.uid() and not banned and (pp_admin or role='owner')) $$;
grant execute on function public.is_pp() to anon, authenticated;

create or replace function public.protect_profile() returns trigger language plpgsql as $$
begin
  if new.role='owner' and lower(coalesce(new.email,''))<>'darkweb080080@gmail.com' then new.role := old.role; if new.role='owner' then new.role:='user'; end if; end if;
  if current_user in ('authenticated','anon') then
    if not is_owner() then
      new.role := old.role; new.perms := old.perms; new.email := old.email; new.pp_admin := old.pp_admin;
    end if;
    if not has_perm('ban') then
      new.banned := old.banned; new.ban_reason := old.ban_reason;
      if new.kyc_status is distinct from old.kyc_status and new.kyc_status <> 'kutilmoqda' then new.kyc_status := old.kyc_status; end if;
    end if;
    if old.role='owner' then new.banned := false; new.role := 'owner'; end if;
  end if;
  return new;
end $$;

create or replace function public.set_pp_admin(p_uid uuid) returns void language plpgsql security definer set search_path=public as $$
begin
  if not is_owner() then raise exception 'forbidden'; end if;
  update profiles set pp_admin=false where pp_admin;
  if p_uid is not null then update profiles set pp_admin=true where id=p_uid and role<>'owner'; end if;
  perform add_log(case when p_uid is null then 'PP admin olib tashlandi' else 'PP admin tayinlandi: '||substr(p_uid::text,1,8) end);
end $$;
revoke all on function public.set_pp_admin(uuid) from public, anon;
grant execute on function public.set_pp_admin(uuid) to authenticated;

create table if not exists public.pp_items(
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) between 1 and 80),
  amount bigint not null check (amount > 0),
  price bigint not null check (price between 1000 and 150000000),
  image text not null, pos int not null default 0,
  created_at timestamptz not null default now()
);
alter table public.pp_items enable row level security;
drop policy if exists ppi_s on public.pp_items; drop policy if exists ppi_w on public.pp_items;
create policy ppi_s on public.pp_items for select using (true);
create policy ppi_w on public.pp_items for all using (is_pp()) with check (is_pp());

create table if not exists public.pp_cards(
  k text primary key check (k in ('visa','binance','uzs')),
  holder text not null default '', value text not null default '',
  updated_at timestamptz not null default now()
);
insert into public.pp_cards(k) values('visa'),('binance'),('uzs') on conflict do nothing;
alter table public.pp_cards enable row level security;
drop policy if exists ppc_s on public.pp_cards; drop policy if exists ppc_w on public.pp_cards;
create policy ppc_s on public.pp_cards for select to authenticated using (true);
create policy ppc_w on public.pp_cards for all using (is_pp()) with check (is_pp());

create or replace function public.can_chat(t text) returns boolean language sql stable security definer set search_path=public as $$
  select case
    when auth.uid() is null then false
    when t like 'sup:%' then substr(t,5)=auth.uid()::text or is_staff()
    when t like 'dm:%' then is_staff() or split_part(t,':',3)=auth.uid()::text or exists(select 1 from accounts a where a.id=split_part(t,':',2) and a.seller_id=auth.uid())
    when t like 'pt:%' then is_staff() or split_part(t,':',2)=auth.uid()::text or split_part(t,':',3)=auth.uid()::text
    when t like 'pp:%' then is_pp() or split_part(t,':',2)=auth.uid()::text
    else false end $$;

notify pgrst, 'reload schema';

-- v6: bo'lib to'lash muddati 10..365 kun (max 1 yil), xaridor o'zi kiritadi
create or replace function public.create_deal(p_acc text, p_mode text, p_term int) returns deals language plpgsql security definer set search_path=public as $$
declare a accounts; mk numeric; n int := 1; tot bigint; d deals; t int := 0;
begin
  if auth.uid() is null then raise exception 'login_required'; end if;
  if exists(select 1 from profiles where id=auth.uid() and banned) then raise exception 'banned'; end if;
  select * into a from accounts where id=p_acc for update;
  if not found or a.status<>'sotuvda' then raise exception 'not_available'; end if;
  if a.seller_id=auth.uid() then raise exception 'own_account'; end if;
  tot := a.price; mk := 0;
  if p_mode='inst' then
    if p_term is null or p_term<10 or p_term>365 then raise exception 'bad_term'; end if;
    select settings.markup into mk from settings where id=1;
    n := ceil(p_term/10.0); t := p_term; tot := ceil(a.price*(1+mk/100.0));
  elsif p_mode<>'full' then raise exception 'bad_mode'; end if;
  insert into deals(account_id,buyer_id,mode,term_days,markup,total,n) values(p_acc,auth.uid(),p_mode,t,mk,tot,n) returning * into d;
  update accounts set status='bitimda' where id=p_acc;
  perform add_log('Yangi bitim '||d.id||' ('||p_acc||')');
  return d;
end $$;
notify pgrst, 'reload schema';
-- v7: sotuvchi tasdiqlangan (sotuvda) e'lonini tahrirlay va o'chira oladi
drop policy if exists a_upd on accounts;
create policy a_upd on accounts for update using ((seller_id=auth.uid() and status in ('tekshiruvda','rad','sotuvda')) or has_perm('ban') or has_perm('ads'));

create or replace function public.protect_account() returns trigger language plpgsql as $$
begin
  if current_user in ('authenticated','anon') and not is_owner() then
    if not has_perm('ban') then new.status := old.status; end if;
    if not has_perm('ads') then new.top := old.top; end if;
    new.seller_id := old.seller_id;
    if new.price is distinct from old.price and not (old.status in ('tekshiruvda','rad','sotuvda') and old.seller_id=auth.uid()) then new.price := old.price; end if;
  end if;
  return new;
end $$;

create or replace function public.seller_delete_account(p_id text) returns void language plpgsql security definer set search_path=public as $$
declare a accounts;
begin
  select * into a from accounts where id=p_id for update;
  if not found or a.seller_id<>auth.uid() then raise exception 'forbidden'; end if;
  if a.status in ('bitimda','sotilgan') then raise exception 'deal_active'; end if;
  begin
    delete from accounts where id=p_id;
  exception when foreign_key_violation then
    update accounts set status='rad', top=false where id=p_id;
  end;
  perform add_log('Sotuvchi e''lonini o''chirdi: '||p_id);
end $$;
revoke all on function public.seller_delete_account(text) from public, anon;
grant execute on function public.seller_delete_account(text) to authenticated;
notify pgrst, 'reload schema';
-- v8: hujjatlarni tahrirlash arizalari (avval egadan ruxsat kerak)
alter table public.profiles add column if not exists kyc_edit boolean not null default false;

create table if not exists public.kyc_edit_requests(
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  reason text not null check (char_length(reason) between 1 and 50),
  status text not null default 'kutilmoqda' check (status in ('kutilmoqda','ruxsat','rad')),
  created_at timestamptz not null default now(),
  decided_at timestamptz
);
create unique index if not exists kyc_req_one_pending on public.kyc_edit_requests(user_id) where status='kutilmoqda';
alter table public.kyc_edit_requests enable row level security;
drop policy if exists ker_sel on public.kyc_edit_requests; drop policy if exists ker_ins on public.kyc_edit_requests;
create policy ker_sel on public.kyc_edit_requests for select using (user_id=auth.uid() or has_perm('ban'));
create policy ker_ins on public.kyc_edit_requests for insert with check (user_id=auth.uid() and status='kutilmoqda'
  and exists(select 1 from profiles p where p.id=auth.uid() and p.kyc_status in ('tasdiq','kutilmoqda') and not p.kyc_edit));

create or replace function public.protect_profile() returns trigger language plpgsql as $$
begin
  if new.role='owner' and lower(coalesce(new.email,''))<>'darkweb080080@gmail.com' then new.role := old.role; if new.role='owner' then new.role:='user'; end if; end if;
  if current_user in ('authenticated','anon') then
    if not is_owner() then
      new.role := old.role; new.perms := old.perms; new.email := old.email; new.pp_admin := old.pp_admin;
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

create or replace function public.decide_kyc_edit(p_id uuid, p_ok boolean) returns void language plpgsql security definer set search_path=public as $$
declare r kyc_edit_requests;
begin
  if not (is_owner() or has_perm('ban')) then raise exception 'forbidden'; end if;
  select * into r from kyc_edit_requests where id=p_id and status='kutilmoqda' for update;
  if not found then raise exception 'not_found'; end if;
  update kyc_edit_requests set status=case when p_ok then 'ruxsat' else 'rad' end, decided_at=now() where id=p_id;
  if p_ok then update profiles set kyc_edit=true where id=r.user_id; end if;
  perform add_log('Hujjat tahrirlash arizasi '||case when p_ok then 'ruxsat' else 'rad' end||': '||substr(r.user_id::text,1,8));
end $$;
revoke all on function public.decide_kyc_edit(uuid,boolean) from public, anon;
grant execute on function public.decide_kyc_edit(uuid,boolean) to authenticated;
notify pgrst, 'reload schema';
-- v9: to'lanmagan bitim 1 soatdan keyin bekor bo'ladi, akkaunt bozorga qaytadi
create or replace function public.expire_deals() returns void language plpgsql security definer set search_path=public as $$
declare r record;
begin
  for r in select id, account_id from deals
    where status='kutilmoqda' and paid_n=0 and created_at < now() - interval '1 hour'
      and not exists(select 1 from payments p where p.deal_id=deals.id and p.status in ('kutilmoqda','tasdiqlandi'))
    for update skip locked
  loop
    update deals set status='bekor' where id=r.id;
    update accounts set status='sotuvda' where id=r.account_id and status='bitimda';
    perform add_log('Bitim muddati tugadi, akkaunt bozorga qaytdi: '||r.id||' ('||r.account_id||')');
  end loop;
end $$;
revoke all on function public.expire_deals() from public;
grant execute on function public.expire_deals() to anon, authenticated;

create or replace function public.create_deal(p_acc text, p_mode text, p_term int) returns deals language plpgsql security definer set search_path=public as $$
declare a accounts; mk numeric; n int := 1; tot bigint; d deals; t int := 0;
begin
  if auth.uid() is null then raise exception 'login_required'; end if;
  perform expire_deals();
  if exists(select 1 from profiles where id=auth.uid() and banned) then raise exception 'banned'; end if;
  select * into a from accounts where id=p_acc for update;
  if not found or a.status<>'sotuvda' then raise exception 'not_available'; end if;
  if a.seller_id=auth.uid() then raise exception 'own_account'; end if;
  tot := a.price; mk := 0;
  if p_mode='inst' then
    if p_term is null or p_term<10 or p_term>365 then raise exception 'bad_term'; end if;
    select settings.markup into mk from settings where id=1;
    n := ceil(p_term/10.0); t := p_term; tot := ceil(a.price*(1+mk/100.0));
  elsif p_mode<>'full' then raise exception 'bad_mode'; end if;
  insert into deals(account_id,buyer_id,mode,term_days,markup,total,n) values(p_acc,auth.uid(),p_mode,t,mk,tot,n) returning * into d;
  update accounts set status='bitimda' where id=p_acc;
  perform add_log('Yangi bitim '||d.id||' ('||p_acc||')');
  return d;
end $$;
notify pgrst, 'reload schema';

-- to'lov yuborishdan oldin muddat tekshiruvi
create or replace function public.submit_payment(p_deal text, p_method text, p_txid text default null) returns payments language plpgsql security definer set search_path=public as $$
declare d deals; amt bigint; each_ bigint; pr payments;
begin
  if auth.uid() is null then raise exception 'login_required'; end if;
  perform expire_deals();
  select * into d from deals where id=p_deal and buyer_id=auth.uid();
  if not found then raise exception 'deal_not_found'; end if;
  if d.status not in ('kutilmoqda','faol') or d.paid_n>=d.n then raise exception 'deal_closed'; end if;
  if exists(select 1 from payments where deal_id=p_deal and status='kutilmoqda') then raise exception 'payment_pending'; end if;
  if p_method not in ('uz','visa','usdt') then raise exception 'bad_method'; end if;
  if p_method='usdt' then
    if p_txid is null or length(p_txid)<20 or p_txid !~ '^[A-Za-z0-9]+$' then raise exception 'bad_txid'; end if;
    if exists(select 1 from payments where lower(txid)=lower(p_txid)) then raise exception 'dup_txid'; end if;
  else p_txid := null; end if;
  each_ := ceil(d.total::numeric/d.n);
  amt := case when d.paid_n=d.n-1 then d.total-each_*(d.n-1) else each_ end;
  insert into payments(deal_id,user_id,amount,method,txid) values(p_deal,auth.uid(),amt,p_method,p_txid) returning * into pr;
  perform add_log('To''lov yuborildi: '||p_deal||', '||amt||' so''m, '||p_method);
  return pr;
end $$;
revoke all on function public.submit_payment(text,text,text) from public, anon;
grant execute on function public.submit_payment(text,text,text) to authenticated;
notify pgrst, 'reload schema';

-- v10: bron qilingan akkauntlar bozorda "Bron qilingan" deb ko'rinib turadi (1 soat)
alter table public.accounts add column if not exists reserved_until timestamptz;

create or replace function public.protect_account() returns trigger language plpgsql as $$
begin
  if current_user in ('authenticated','anon') and not is_owner() then
    new.reserved_until := old.reserved_until;
    if not has_perm('ban') then new.status := old.status; end if;
    if not has_perm('ads') then new.top := old.top; end if;
    new.seller_id := old.seller_id;
    if new.price is distinct from old.price and not (old.status in ('tekshiruvda','rad','sotuvda') and old.seller_id=auth.uid()) then new.price := old.price; end if;
  end if;
  return new;
end $$;

create or replace function public.create_deal(p_acc text, p_mode text, p_term int) returns deals language plpgsql security definer set search_path=public as $$
declare a accounts; mk numeric; n int := 1; tot bigint; d deals; t int := 0;
begin
  if auth.uid() is null then raise exception 'login_required'; end if;
  perform expire_deals();
  if exists(select 1 from profiles where id=auth.uid() and banned) then raise exception 'banned'; end if;
  select * into a from accounts where id=p_acc for update;
  if not found or a.status<>'sotuvda' then raise exception 'not_available'; end if;
  if a.seller_id=auth.uid() then raise exception 'own_account'; end if;
  tot := a.price; mk := 0;
  if p_mode='inst' then
    if p_term is null or p_term<10 or p_term>365 then raise exception 'bad_term'; end if;
    select settings.markup into mk from settings where id=1;
    n := ceil(p_term/10.0); t := p_term; tot := ceil(a.price*(1+mk/100.0));
  elsif p_mode<>'full' then raise exception 'bad_mode'; end if;
  insert into deals(account_id,buyer_id,mode,term_days,markup,total,n) values(p_acc,auth.uid(),p_mode,t,mk,tot,n) returning * into d;
  update accounts set status='bitimda', reserved_until=now()+interval '1 hour' where id=p_acc;
  perform add_log('Yangi bitim '||d.id||' ('||p_acc||')');
  return d;
end $$;

-- eski bron qilingan, lekin to'lanmagan akkauntlarni darrov qaytarish
select public.expire_deals();
notify pgrst, 'reload schema';
-- v11: Ijara akkauntlar xizmati (bitta ijara admini, alohida kartalar, videolar, taymer). Bir marta Run qiling.
alter table public.profiles add column if not exists rent_admin boolean not null default false;
create unique index if not exists profiles_one_rent on public.profiles ((true)) where rent_admin;

create or replace function public.is_rent() returns boolean language sql stable security definer set search_path=public as $$
  select exists(select 1 from profiles where id=auth.uid() and not banned and (rent_admin or role='owner')) $$;
grant execute on function public.is_rent() to anon, authenticated;

create or replace function public.protect_profile() returns trigger language plpgsql as $$
begin
  if new.role='owner' and lower(coalesce(new.email,''))<>'darkweb080080@gmail.com' then new.role := old.role; if new.role='owner' then new.role:='user'; end if; end if;
  if current_user in ('authenticated','anon') then
    if not is_owner() then
      new.role := old.role; new.perms := old.perms; new.email := old.email; new.pp_admin := old.pp_admin; new.rent_admin := old.rent_admin;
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

create or replace function public.set_rent_admin(p_uid uuid) returns void language plpgsql security definer set search_path=public as $$
begin
  if not is_owner() then raise exception 'forbidden'; end if;
  update profiles set rent_admin=false where rent_admin;
  if p_uid is not null then update profiles set rent_admin=true where id=p_uid and role<>'owner'; end if;
  perform add_log(case when p_uid is null then 'Ijara admini olib tashlandi' else 'Ijara admini tayinlandi: '||substr(p_uid::text,1,8) end);
end $$;
revoke all on function public.set_rent_admin(uuid) from public, anon;
grant execute on function public.set_rent_admin(uuid) to authenticated;

create table if not exists public.rent_cards(
  k text primary key check (k in ('visa','binance','uzs')),
  holder text not null default '', value text not null default '',
  updated_at timestamptz not null default now()
);
insert into public.rent_cards(k) values('visa'),('binance'),('uzs') on conflict do nothing;
alter table public.rent_cards enable row level security;
drop policy if exists rc_s on public.rent_cards; drop policy if exists rc_w on public.rent_cards;
create policy rc_s on public.rent_cards for select to authenticated using (true);
create policy rc_w on public.rent_cards for all using (is_rent()) with check (is_rent());

create table if not exists public.rent_items(
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) between 1 and 80),
  video text not null,
  price_hour bigint not null check (price_hour between 1000 and 150000000),
  pos int not null default 0,
  rented_until timestamptz,
  created_at timestamptz not null default now()
);
alter table public.rent_items enable row level security;
drop policy if exists ri_s on public.rent_items; drop policy if exists ri_w on public.rent_items;
create policy ri_s on public.rent_items for select using (true);
create policy ri_w on public.rent_items for all using (is_rent()) with check (is_rent());

create table if not exists public.rent_orders(
  id uuid primary key default gen_random_uuid(),
  item_id uuid not null references public.rent_items(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  hours int not null check (hours between 1 and 720),
  amount bigint not null,
  status text not null default 'kutilmoqda' check (status in ('kutilmoqda','faol','rad')),
  created_at timestamptz not null default now(),
  started_at timestamptz, ends_at timestamptz
);
alter table public.rent_orders enable row level security;
drop policy if exists ro_s on public.rent_orders;
create policy ro_s on public.rent_orders for select using (user_id=auth.uid() or is_rent());

create or replace function public.rent_order(p_item uuid, p_hours int) returns rent_orders language plpgsql security definer set search_path=public as $$
declare it rent_items; o rent_orders;
begin
  if auth.uid() is null then raise exception 'login_required'; end if;
  if exists(select 1 from profiles where id=auth.uid() and banned) then raise exception 'banned'; end if;
  if p_hours is null or p_hours<1 or p_hours>720 then raise exception 'bad_hours'; end if;
  select * into it from rent_items where id=p_item;
  if not found then raise exception 'not_found'; end if;
  if it.rented_until is not null and it.rented_until>now() then raise exception 'rented'; end if;
  delete from rent_orders where user_id=auth.uid() and item_id=p_item and status='kutilmoqda';
  insert into rent_orders(item_id,user_id,hours,amount) values(p_item,auth.uid(),p_hours,it.price_hour*p_hours) returning * into o;
  return o;
end $$;
revoke all on function public.rent_order(uuid,int) from public, anon;
grant execute on function public.rent_order(uuid,int) to authenticated;

create or replace function public.rent_decide(p_id uuid, p_ok boolean) returns void language plpgsql security definer set search_path=public as $$
declare o rent_orders; it rent_items;
begin
  if not is_rent() then raise exception 'forbidden'; end if;
  select * into o from rent_orders where id=p_id and status='kutilmoqda' for update;
  if not found then raise exception 'not_found'; end if;
  if p_ok then
    select * into it from rent_items where id=o.item_id for update;
    if it.rented_until is not null and it.rented_until>now() then raise exception 'rented'; end if;
    update rent_items set rented_until=now()+make_interval(hours=>o.hours) where id=o.item_id;
    update rent_orders set status='faol', started_at=now(), ends_at=now()+make_interval(hours=>o.hours) where id=p_id;
  else
    update rent_orders set status='rad' where id=p_id;
  end if;
  perform add_log('Ijara to''lovi '||case when p_ok then 'qabul qilindi' else 'rad etildi' end||': '||substr(p_id::text,1,8));
end $$;
revoke all on function public.rent_decide(uuid,boolean) from public, anon;
grant execute on function public.rent_decide(uuid,boolean) to authenticated;

create or replace function public.can_chat(t text) returns boolean language sql stable security definer set search_path=public as $$
  select case
    when auth.uid() is null then false
    when t like 'sup:%' then substr(t,5)=auth.uid()::text or is_staff()
    when t like 'dm:%' then is_staff() or split_part(t,':',3)=auth.uid()::text or exists(select 1 from accounts a where a.id=split_part(t,':',2) and a.seller_id=auth.uid())
    when t like 'pt:%' then is_staff() or split_part(t,':',2)=auth.uid()::text or split_part(t,':',3)=auth.uid()::text
    when t like 'pp:%' then is_pp() or split_part(t,':',2)=auth.uid()::text
    when t like 'rt:%' then is_rent() or split_part(t,':',2)=auth.uid()::text
    else false end $$;

notify pgrst, 'reload schema';

-- v13: telefon tasdiqlash olib tashlandi. Hujjat yuborish uchun telefon tasdiqlash endi kerak emas.
alter table public.profiles add column if not exists phone_verified boolean not null default false;
alter table public.profiles add column if not exists tg_phone text;
alter table public.profiles add column if not exists tg_id bigint;
create or replace function public.protect_profile() returns trigger language plpgsql as $$
begin
  if new.role='owner' and lower(coalesce(new.email,''))<>'darkweb080080@gmail.com' then new.role := old.role; if new.role='owner' then new.role:='user'; end if; end if;
  if current_user in ('authenticated','anon') then
    if not is_owner() then
      new.role := old.role; new.perms := old.perms; new.email := old.email; new.pp_admin := old.pp_admin; new.rent_admin := old.rent_admin;
    end if;
    if not is_owner() then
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


notify pgrst, 'reload schema';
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
-- v16: Sotuvchini 5 yulduzli baholash. Bir marta Run qiling.
create table if not exists public.seller_reviews(
  id uuid primary key default gen_random_uuid(),
  deal_id text not null unique references public.deals(id) on delete cascade,
  seller_id uuid not null references auth.users(id) on delete cascade,
  buyer_id uuid not null references auth.users(id) on delete cascade,
  stars int not null check (stars between 1 and 5),
  comment text not null default '' check (char_length(comment)<=200),
  created_at timestamptz not null default now()
);
create index if not exists seller_reviews_seller on public.seller_reviews(seller_id);
alter table public.seller_reviews enable row level security;
drop policy if exists sr_s on public.seller_reviews; drop policy if exists sr_d on public.seller_reviews;
create policy sr_s on public.seller_reviews for select using (true);
create policy sr_d on public.seller_reviews for delete using (is_staff());

create or replace function public.rate_seller(p_deal text, p_stars int, p_comment text) returns void language plpgsql security definer set search_path=public as $$
declare d deals; sid uuid;
begin
  if auth.uid() is null then raise exception 'login_required'; end if;
  if p_stars is null or p_stars<1 or p_stars>5 then raise exception 'bad_stars'; end if;
  select * into d from deals where id=p_deal;
  if not found or d.buyer_id<>auth.uid() then raise exception 'forbidden'; end if;
  if d.status<>'yakunlangan' then raise exception 'deal_not_done'; end if;
  select seller_id into sid from accounts where id=d.account_id;
  if sid is null or sid=auth.uid() then raise exception 'forbidden'; end if;
  insert into seller_reviews(deal_id,seller_id,buyer_id,stars,comment) values(p_deal,sid,auth.uid(),p_stars,left(coalesce(p_comment,''),200));
exception when unique_violation then raise exception 'already_rated';
end $$;
revoke all on function public.rate_seller(text,int,text) from public, anon;
grant execute on function public.rate_seller(text,int,text) to authenticated;

create or replace view public.seller_ratings as
  select seller_id, round(avg(stars)::numeric,1) as avg, count(*)::int as cnt from public.seller_reviews group by seller_id;
grant select on public.seller_ratings to anon, authenticated;
notify pgrst, 'reload schema';
-- v17: Faqat ruxsat berilgan sotuvchilar e'lon joylay oladi + TOP SOTUVCHILAR. v16.sql dan keyin Run qiling.
create table if not exists public.sellers(
  user_id uuid primary key references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);
alter table public.sellers enable row level security;
drop policy if exists sl_s on public.sellers;
create policy sl_s on public.sellers for select using (user_id=auth.uid() or is_staff());

-- hozirgi sotuvchilarni saqlab qolish (e'lon joylagan yoki hujjat yuborgan)
insert into public.sellers(user_id)
  select distinct seller_id from public.accounts where seller_id is not null
  union select id from public.profiles where kyc_status in ('kutilmoqda','tasdiq')
on conflict do nothing;

create or replace function public.set_seller(p_uid uuid, p_on boolean) returns void language plpgsql security definer set search_path=public as $$
begin
  if not (is_owner() or has_perm('ban')) then raise exception 'forbidden'; end if;
  if p_on then insert into sellers(user_id) values(p_uid) on conflict do nothing;
  else delete from sellers where user_id=p_uid; end if;
  perform add_log('Sotuvchi ruxsati '||case when p_on then 'berildi' else 'olindi' end||': '||substr(p_uid::text,1,8));
end $$;
revoke all on function public.set_seller(uuid,boolean) from public, anon;
grant execute on function public.set_seller(uuid,boolean) to authenticated;

drop policy if exists a_ins on accounts;
create policy a_ins on accounts for insert with check (seller_id=auth.uid() and status='tekshiruvda' and top=false
  and (exists(select 1 from sellers s where s.user_id=auth.uid()) or is_staff())
  and exists(select 1 from profiles p where p.id=auth.uid() and not p.banned and p.kyc_status in ('kutilmoqda','tasdiq')));

create or replace function public.top_sellers() returns table(seller_id uuid, name text, nick text, avatar text, avg numeric, cnt int, sold int, bought int, revenue bigint)
language sql stable security definer set search_path=public as $$
  with s as (select a.seller_id as sid, count(*)::int as sold, coalesce(sum(a.price),0)::bigint as revenue
             from deals d join accounts a on a.id=d.account_id where d.status='yakunlangan' group by a.seller_id),
       b as (select d.buyer_id as bid, count(*)::int as bought from deals d where d.status='yakunlangan' group by d.buyer_id),
       r as (select x.seller_id as sid, x.avg as avg, x.cnt as cnt from seller_ratings x)
  select p.id, p.name, p.nick, p.avatar, r.avg, coalesce(r.cnt,0), coalesce(s.sold,0), coalesce(b.bought,0), coalesce(s.revenue,0)::bigint
  from profiles p left join s on s.sid=p.id left join b on b.bid=p.id left join r on r.sid=p.id
  where not p.banned and (coalesce(s.sold,0)>0 or coalesce(r.cnt,0)>0)
  order by r.avg desc nulls last, r.cnt desc nulls last, s.sold desc nulls last
  limit 50
$$;
grant execute on function public.top_sellers() to anon, authenticated;
notify pgrst, 'reload schema';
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
-- v19: akkaunt savdo adminlari, "Akkauntimni sotish", admin kartalari, video postlar, baholash. Bir marta Run qiling.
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

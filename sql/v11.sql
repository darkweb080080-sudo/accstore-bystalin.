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

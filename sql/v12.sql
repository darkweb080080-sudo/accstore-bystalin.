-- v12: Telegram bot orqali telefon tasdiqlash + email'siz telefon orqali kirish. Hujjat qo'shish/tahrirlash uchun tasdiqlangan telefon kerak.
-- Avval v8..v11 Run qilingan bo'lishi kerak (yoki all.sql ni Run qiling).
alter table public.profiles add column if not exists phone_verified boolean not null default false;
alter table public.profiles add column if not exists tg_phone text;
alter table public.profiles add column if not exists tg_id bigint;
alter table public.settings add column if not exists tg_bot text not null default '';
create unique index if not exists profiles_tgid_u on public.profiles(tg_id) where tg_id is not null;
create unique index if not exists profiles_tgphone_u on public.profiles(tg_phone) where tg_phone is not null;

create table if not exists public.tg_verifs(
  token text primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  tg_chat bigint,
  created_at timestamptz not null default now()
);
alter table public.tg_verifs enable row level security;

create table if not exists public.tg_logins(
  token text primary key,
  tg_chat bigint, email text, ready boolean not null default false, created boolean not null default false,
  created_at timestamptz not null default now()
);
alter table public.tg_logins enable row level security;

create or replace function public.tg_verif_start() returns text language plpgsql security definer set search_path=public as $$
declare tk text;
begin
  if auth.uid() is null then raise exception 'login_required'; end if;
  delete from tg_verifs where user_id=auth.uid() or created_at < now() - interval '1 day';
  tk := replace(gen_random_uuid()::text,'-','');
  insert into tg_verifs(token,user_id) values(tk,auth.uid());
  return tk;
end $$;
revoke all on function public.tg_verif_start() from public, anon;
grant execute on function public.tg_verif_start() to authenticated;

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
      if not (old.phone_verified or old.role='owner') and (new.kyc is distinct from old.kyc or (new.kyc_status is distinct from old.kyc_status and new.kyc_status='kutilmoqda')) then raise exception 'phone_required'; end if;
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


-- sotish/sotib olish telefon tasdiqlashni talab qilmaydi (oldingi holatga qaytarish)
drop policy if exists a_ins on accounts;
create policy a_ins on accounts for insert with check (seller_id=auth.uid() and status='tekshiruvda' and top=false
  and exists(select 1 from profiles p where p.id=auth.uid() and not p.banned and p.kyc_status in ('kutilmoqda','tasdiq')));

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

notify pgrst, 'reload schema';

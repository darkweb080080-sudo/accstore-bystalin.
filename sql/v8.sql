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

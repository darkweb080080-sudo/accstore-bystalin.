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

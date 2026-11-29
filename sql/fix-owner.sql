-- FIX: faqat darkweb080080@gmail.com ega bo'la oladi. Bir marta Run qiling.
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

update public.profiles set role='user' where role='owner' and lower(coalesce(email,''))<>'darkweb080080@gmail.com';
notify pgrst, 'reload schema';
-- Natija: kimlar admin/ega ekanini ko'rsatadi
select email, role, pp_admin from public.profiles where role<>'user' or pp_admin order by role;

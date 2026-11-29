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

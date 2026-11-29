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

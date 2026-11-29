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

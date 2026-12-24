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

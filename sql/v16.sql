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

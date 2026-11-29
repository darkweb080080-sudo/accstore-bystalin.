-- 1) Ko'ring: e'lonlar qaysi holatda?
select status, count(*) from public.accounts group by status order by 2 desc;

-- 2) To'lanmagan eski bitimlarni bekor qilib, akkauntlarni bozorga qaytaradi (v9.sql dan keyin)
select public.expire_deals();

-- 3) Faol bitimi YO'Q, lekin "bitimda" bo'lib qolib ketgan akkauntlarni qaytaradi
update public.accounts a set status='sotuvda'
where a.status='bitimda'
  and not exists (select 1 from public.deals d where d.account_id=a.id and d.status in ('kutilmoqda','faol','topshirish','yakunlangan'));

-- 4) Natija
select status, count(*) from public.accounts group by status order by 2 desc;

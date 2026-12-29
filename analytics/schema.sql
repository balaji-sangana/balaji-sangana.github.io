-- Run as the project administrator on a dedicated Supabase project.
begin;
create schema if not exists portfolio_private;
revoke all on schema portfolio_private from public, anon, authenticated;

create table if not exists portfolio_private.owner (
  singleton boolean primary key default true check (singleton),
  user_id uuid unique not null references auth.users(id) on delete cascade
);
create table if not exists portfolio_private.views (
  view_id uuid primary key,
  visitor uuid not null,
  path text not null,
  started timestamptz not null default now(),
  updated timestamptz not null default now(),
  elapsed integer not null default 0,
  visible boolean not null,
  seq integer not null
);
alter table portfolio_private.views enable row level security;
alter table portfolio_private.owner enable row level security;
revoke all on all tables in schema portfolio_private from public, anon, authenticated;
create index if not exists visits_by_start on portfolio_private.views(started);
create index if not exists visits_live on portfolio_private.views(updated) where visible;

-- Only the server sets timestamps. A view is counted once across heartbeats.
create or replace function public.portfolio_visit(
  p_view uuid, p_visitor uuid, p_path text, p_elapsed integer, p_visible boolean, p_seq integer
) returns void language plpgsql security definer set search_path = '' as $$
begin
  if p_view is null or p_visitor is null or p_visible is null or
     p_seq is null or p_seq not between 1 and 1000000 or
     p_elapsed is null or p_elapsed not between 0 and 86400 or
     p_path is null or p_path not in (
       '/', '/about.html','/contact.html','/education.html','/experience.html',
       '/projects.html','/research.html','/resume.html','/skills.html',
       '/research/adidas-session-management.html','/research/bis-html-injection.html',
       '/research/certping-jwt.html','/research/codetantra-session-management.html',
       '/research/cvcorp-student-portal.html','/research/graphy-session-management.html',
       '/research/ibef-reflected-xss.html','/research/ppac-reflected-xss.html',
       '/research/qwikbus-account-security.html','/research/savetrip-payment-validation.html',
       '/research/ttd-sqli.html','/research/w3c-session-management.html','/research/zepto-session-management.html'
     ) then return;
  end if;
  insert into portfolio_private.views as v(view_id,visitor,path,elapsed,visible,seq)
  values(p_view,p_visitor,p_path,least(20,p_elapsed),p_visible,p_seq)
  on conflict (view_id) do update set updated=now(), seq=p_seq, visible=p_visible,
    elapsed=greatest(v.elapsed,least(p_elapsed,v.elapsed+45,
        floor(extract(epoch from (now()-v.started)))::int+20))
  where v.visitor=p_visitor and v.path=p_path and p_seq>v.seq;
end;
$$;
revoke all on function public.portfolio_visit(uuid,uuid,text,integer,boolean,integer) from public, anon, authenticated;
grant execute on function public.portfolio_visit(uuid,uuid,text,integer,boolean,integer) to anon;

-- Enrolment may proceed only for a previously provisioned, confirmed owner.
create or replace function public.portfolio_owner() returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (
    select 1 from portfolio_private.owner o
    join auth.users u on u.id=o.user_id
    join auth.sessions s on s.user_id=u.id
    where o.user_id=auth.uid() and u.email_confirmed_at is not null
      and lower(u.email)='balajisangana731@gmail.com'
      and s.id::text=(auth.jwt()->>'session_id')
  );
$$;
revoke all on function public.portfolio_owner() from public, anon, authenticated;
grant execute on function public.portfolio_owner() to authenticated;

-- No visitor IDs are returned. Live means visible and heard from in the last 50 s.
create or replace function public.portfolio_stats(p_days integer)
returns jsonb language plpgsql stable security definer set search_path = '' as $$
declare
  result jsonb;
  since_time timestamptz;
begin
  if not public.portfolio_owner() or (auth.jwt()->>'aal') is distinct from 'aal2'
    or not exists (select 1 from auth.mfa_factors f where f.user_id=auth.uid()
      and f.factor_type='totp' and f.status='verified') then
    raise exception 'Owner verification required' using errcode='42501';
  end if;
  if p_days is null or p_days not in (1,7,30) then raise exception 'Invalid period'; end if;
  since_time := date_trunc('day',now(),'Asia/Kolkata') - (p_days-1)*interval '1 day';
  with period as (
    select path, visitor, elapsed, (started at time zone 'Asia/Kolkata')::date as day
    from portfolio_private.views where started>=since_time
  ), live as (
    select visitor,path from portfolio_private.views
    where visible and updated>now()-interval '50 seconds'
  ), per_page as (
    select path, count(*) as views, count(distinct visitor) as visitors,
      round(avg(elapsed)) as seconds from period group by path
  ), open_pages as (
    select path,count(distinct visitor) as active from live group by path
  ), combined as (
    select path,coalesce(views,0) as views,coalesce(visitors,0) as visitors,
      coalesce(seconds,0) as seconds,coalesce(active,0) as active
    from per_page full join open_pages using(path)
  ), daily as (
    select day,count(*) as views,count(distinct visitor) as visitors from period group by day
  )
  select jsonb_build_object(
    'active',(select count(distinct visitor) from live),
    'views',(select count(*) from period),
    'visitors',(select count(distinct visitor) from period),
    'seconds',(select coalesce(round(avg(elapsed)),0) from period),
    'today',(now() at time zone 'Asia/Kolkata')::date,
    'pages',coalesce((select jsonb_agg(to_jsonb(c) order by views desc,path) from combined c),'[]'::jsonb),
    'days',coalesce((select jsonb_agg(to_jsonb(d) order by day) from daily d),'[]'::jsonb)
  ) into result;
  return result;
end;
$$;
revoke all on function public.portfolio_stats(integer) from public, anon, authenticated;
grant execute on function public.portfolio_stats(integer) to authenticated;
commit;

-- Run after schema.sql, enabling Cron, and creating the confirmed owner.
begin;
do $$
declare owner_uuid uuid;
begin
  select id into strict owner_uuid from auth.users
    where lower(email)='balajisangana731@gmail.com' and email_confirmed_at is not null;
  insert into portfolio_private.owner(user_id) values(owner_uuid)
    on conflict (singleton) do update set user_id=excluded.user_id;
end;
$$;
select cron.schedule('portfolio-retention','10 0 * * *',
  $$delete from portfolio_private.views where started < now() - interval '30 days'$$);
commit;

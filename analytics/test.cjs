const {PGlite}=require('@electric-sql/pglite'),fs=require('fs'),assert=require('node:assert/strict')
;(async()=>{
 const db=new PGlite()
 try {
 const schema=fs.readFileSync('analytics/schema.sql','utf8')
 const uid='00000000-0000-4000-8000-000000000000'
 const user2='00000000-0000-4000-8000-000000000001'
 const sid='00000000-0000-4000-8000-000000000002'
 const vid='00000000-0000-4000-8000-000000000003'
 await db.exec(`create schema auth; create role anon nologin; create role authenticated nologin;
 create table auth.users(id uuid primary key,email text,email_confirmed_at timestamptz);
 create table auth.sessions(id uuid,user_id uuid);
 create table auth.mfa_factors(user_id uuid,factor_type text,status text);
 create function auth.uid() returns uuid language sql stable as $$select current_setting('test.uid',true)::uuid$$;
 create function auth.jwt() returns jsonb language sql stable as $$select current_setting('test.jwt',true)::jsonb$$;
 insert into auth.users values('${uid}','balajisangana731@gmail.com',now()),('${user2}','other@example.invalid',now());
 insert into auth.sessions values('${sid}','${uid}'),('${user2}','${user2}');
 create schema cron;
 create function cron.schedule(text,text,text) returns integer language sql as $$select 1$$;`)
 await db.exec(schema)
 await db.exec(fs.readFileSync('analytics/setup.sql','utf8'))
 let denied=async sql=>assert.rejects(()=>db.query(sql),e=>e.code==='42501')
 const stats='select public.portfolio_stats(7) as data'
 const report=async()=> (await db.query(stats)).rows[0].data
 const hit=(id,path,seq,seconds,show)=>db.query('select public.portfolio_visit($1,$2,$3,$4,$5,$6)',[id,vid,path,seconds,show,seq])
 await db.exec('set role anon')
 await denied('select * from portfolio_private.views')
 await denied('select * from portfolio_private.owner')
 await denied('select public.portfolio_owner()')
 await denied(stats)
 await hit(uid,'/',1,0,true)
 await hit(uid,'/',2,12,false)
 await hit(uid,'/',1,0,true)
 await hit(user2,'/research.html',1,6,true)
 await hit(sid,'/contact.html?sensitive=1',1,0,true)
 await db.exec(`reset role; set role authenticated;set test.uid='${uid}';set test.jwt='{"aal":"aal1","session_id":"${sid}"}';`)
 assert.equal((await db.query('select public.portfolio_owner() as ok')).rows[0].ok,true)
 await denied(stats)
 await db.exec(`set test.jwt='{"aal":"aal2","session_id":"${sid}"}';`)
 await denied(stats)
 await db.exec(`reset role;insert into auth.mfa_factors values('${uid}','totp','verified'),('${user2}','totp','verified');set role authenticated;set test.uid='${user2}';set test.jwt='{"aal":"aal2","session_id":"${user2}"}';`)
 await denied(stats)
 await db.exec(`set test.uid='${uid}';set test.jwt='{"aal":"aal2","session_id":"${sid}"}';`)
 await denied('select * from portfolio_private.views')
 let d=await report()
 console.log(d)
 assert.equal(d.views,2);assert.equal(d.visitors,1);assert.equal(d.active,1);assert.equal(d.seconds,9)
 assert.equal(d.pages.find(i=>i.path==='/').active,0)
 assert(!JSON.stringify(d).includes(vid))
 await db.exec(`reset role;update portfolio_private.views set updated=now()-interval '51 seconds';set role authenticated`)
 assert.equal((await report()).active,0)
 await db.exec('reset role;delete from auth.sessions;set role authenticated')
 await denied(stats)
 console.log('PostgreSQL access and aggregation tests passed')
 }finally{await db.close()}
})().catch(e=>{console.error(e.message,e.position,e.where);process.exitCode=1})

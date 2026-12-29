(() => {
  'use strict';
  const el = id => document.getElementById(id);
  const cfg = window.portfolioConfig;
  if (!cfg || !/^https:\/\/[a-z0-9-]+\.supabase\.co$/.test(cfg.url) ||
      !cfg.publishableKey.startsWith('sb_publishable_') || !window.supabase ||
      location.origin !== cfg.site || window.top !== window.self) {
    el('offline').hidden = false;
    return;
  }

  const client = window.supabase.createClient(cfg.url, cfg.publishableKey, {
    auth:{ persistSession:false, detectSessionInUrl:false, autoRefreshToken:true }
  });
  let factor, poll, idle, lastPages = [], generation = 0;
  const format = new Intl.NumberFormat('en-IN');
  const duration = n => n < 60 ? n+'s' : Math.floor(n/60)+'m '+n%60+'s';
  const count = value => format.format(value);
  const node = (tag,text) => {
    const item = document.createElement(tag);
    item.textContent = text;
    return item;
  };
  function pageLink(path) {
    if (!Object.hasOwn(pageNames,path)) return node('span','Unlisted page');
    const a = node('a',pageNames[path]);
    a.href = path;
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    return a;
  }

  function table() {
    const filter = el('filter').value.trim().toLowerCase();
    const rows = el('rows');
    rows.replaceChildren();
    for (const item of lastPages) {
      if (!(item.path+' '+pageNames[item.path]).toLowerCase().includes(filter)) continue;
      const tr = rows.insertRow();
      tr.insertCell().append(pageLink(item.path));
      for (const [title,value] of [
        ['Visitors',count(item.visitors)],['Views',count(item.views)],
        ['Avg. time',item.views ? duration(item.seconds) : '—'],['Active',count(item.active)]
      ]) {
        const td = tr.insertCell();
        td.dataset.label = title;
        td.textContent = value;
      }
    }
    el('empty').hidden = rows.childElementCount !== 0;
    el('empty').textContent = filter ? 'No matching pages.' : 'No visits recorded for this period.';
  }

  function chart(stats, period) {
    const bars = el('bars');
    bars.replaceChildren();
    const byDay = new Map(stats.days.map(x => [x.day,x.views]));
    const max = Math.max(1,...byDay.values());
    const dates = [];
    for (let i = period-1; i >= 0; i--) {
      const day = new Date(Date.parse(stats.today+'T00:00:00Z')-i*86400000);
      const label = day.toLocaleDateString('en-GB',{day:'numeric',month:'short',timeZone:'UTC'});
      const n = byDay.get(day.toISOString().slice(0,10)) || 0;
      dates.push(label);
      const bar = node('div',period <= 7 ? count(n) : '');
      bar.title = label+' · '+count(n)+' views';
      bar.setAttribute('role','img');
      bar.setAttribute('aria-label',bar.title);
      bar.tabIndex = 0;
      const svg = document.createElementNS('http://www.w3.org/2000/svg','svg');
      const rect = document.createElementNS(svg.namespaceURI,'rect');
      svg.setAttribute('height',String(Math.max(1,Math.round(n/max*132))));
      rect.setAttribute('width','100%');
      rect.setAttribute('height','100%');
      rect.setAttribute('rx','3');
      svg.append(rect);
      bar.append(svg);
      bars.append(bar);
    }
    el('dates').replaceChildren(node('span',dates[0]),node('span',period===1?'':dates.at(-1)));
  }

  function render(stats,period) {
    for (const name of ['visitors','views','active']) el(name).textContent = count(stats[name]);
    el('avg').textContent = stats.views ? duration(stats.seconds) : '—';
    chart(stats,period);
    lastPages = stats.pages;
    table();
    const open = el('current');
    open.replaceChildren();
    for (const row of stats.pages.filter(x=>x.active).sort((a,b)=>b.active-a.active)) {
      const item = document.createElement('li');
      item.append(pageLink(row.path),node('b',count(row.active)));
      open.append(item);
    }
    if (!open.childElementCount) open.append(node('li','No visible pages right now.'));
  }

  function touch() {
    clearTimeout(idle);
    if (factor || !el('dashboard').hidden)
      idle = setTimeout(()=>lock('Signed out after 15 minutes of inactivity.'),900000);
  }
  async function lock(message='') {
    generation++;
    clearTimeout(idle);
    clearInterval(poll);
    factor = null;
    lastPages = [];
    el('dashboard').hidden = el('logout').hidden = el('second').hidden = true;
    el('gate').hidden = el('password').hidden = false;
    el('password').reset();
    el('second').reset();
    el('qr').removeAttribute('src');
    el('qr').hidden = true;
    for (const name of ['rows','bars','current','dates','visitors','views','avg','active','sync'])
      el(name).replaceChildren();
    el('filter').value = '';
    el('message').textContent = message;
    const submit = el('password').querySelector('button');
    submit.disabled = true;
    try { await client.auth.signOut({scope:'local'}); } finally { submit.disabled = false; }
  }

  async function refresh() {
    const ticket = ++generation;
    const days = Number(el('range').value);
    el('reload').disabled = true;
    try {
      const {data,error,status} = await client.rpc('portfolio_stats',{p_days:days});
      if (generation !== ticket) return;
      if (status===401 || status===403 || error?.code === '42501') {
        await lock('Sign in again to access analytics.');
        return;
      }
      if (error || !data) throw new Error();
      render(data,days);
      el('sync').textContent = 'Updated '+new Date().toLocaleTimeString('en-IN',{timeZone:'Asia/Kolkata'})+' IST · Refreshes every 20 seconds';
    } catch {
      if (generation===ticket) el('sync').textContent = 'Could not refresh data. Check your connection and retry.';
    } finally {
      if (ticket===generation) el('reload').disabled = false;
    }
  }

  el('password').hidden = false;
  el('password').addEventListener('submit',async event=>{
    event.preventDefault();
    const submit = el('password').querySelector('button');
    submit.disabled = true;
    el('message').textContent = '';
    try {
      const signin = client.auth.signInWithPassword({email:el('email').value.trim(),password:el('pass').value});
      el('pass').value = '';
      const login = await signin;
      if (login.error) throw new Error();
      const owner = await client.rpc('portfolio_owner');
      if (owner.error || owner.data !== true) throw new Error();
      const {data,error} = await client.auth.mfa.listFactors();
      if (error) throw new Error();
      const verified = data.totp.find(f=>f.status==='verified');
      if (verified) {
        factor = verified.id;
        el('factor-title').textContent = 'Verify it’s you';
        el('instruction').textContent = 'Enter the current six-digit code from your authenticator app.';
      } else {
        for (const pending of data.all.filter(f=>f.factor_type==='totp' && f.status==='unverified'))
          await client.auth.mfa.unenroll({factorId:pending.id});
        const setup = await client.auth.mfa.enroll({factorType:'totp',friendlyName:'Portfolio analytics',issuer:'Balaji Sangana'});
        if (setup.error) throw new Error();
        factor = setup.data.id;
        el('factor-title').textContent = 'Set up your authenticator';
        el('instruction').textContent = 'Scan this private QR code with your authenticator, then enter the six-digit code below.';
        el('qr').src = setup.data.totp.qr_code;
        el('qr').hidden = false;
      }
      el('password').hidden = true;
      el('second').hidden = false;
      el('otp').focus();
      touch();
    } catch {
      await lock('Unable to sign in. Check your credentials and owner access.');
    } finally { submit.disabled = false; }
  });
  el('second').addEventListener('submit',async event=>{
    event.preventDefault();
    const submit = el('second').querySelector('button');
    submit.disabled = true;
    const ticket = generation;
    try {
      const {error} = await client.auth.mfa.challengeAndVerify({factorId:factor,code:el('otp').value});
      if (ticket!==generation) return;
      if (error) throw new Error();
      el('qr').removeAttribute('src');
      el('qr').hidden = true;
      el('message').textContent = '';
      el('gate').hidden = true;
      el('dashboard').hidden = el('logout').hidden = false;
      touch();
      await refresh();
      if (!el('dashboard').hidden) poll = setInterval(()=>{
        if (!document.hidden && !el('reload').disabled) refresh();
      },20000);
    } catch {
      el('message').textContent = 'Verification failed. Try the next code from your authenticator.';
    } finally {
      submit.disabled = false;
      el('otp').value = '';
    }
  });
  for (const id of ['logout','cancel']) el(id).addEventListener('click',()=>lock());
  el('filter').addEventListener('input',table);
  el('reload').addEventListener('click',refresh);
  el('range').addEventListener('change',refresh);
  for (const type of ['pointerdown','keydown','scroll']) document.addEventListener(type,touch,{passive:true});
  document.addEventListener('visibilitychange',()=>{
    if (!document.hidden && !el('dashboard').hidden) refresh();
  });
  window.addEventListener('pagehide',()=>{ if (factor) lock(); });
})();

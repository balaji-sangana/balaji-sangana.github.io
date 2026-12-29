(() => {
  'use strict';
  const cfg = window.portfolioConfig;
  if (!cfg || !/^https:\/\/[a-z0-9-]+\.supabase\.co$/.test(cfg.url) ||
      !cfg.publishableKey.startsWith('sb_publishable_') || location.origin !== cfg.site ||
      !crypto.randomUUID || navigator.globalPrivacyControl || navigator.doNotTrack === '1') return;

  const prefKey = 'bs-analytics-choice-v1';
  const idKey = 'bs-analytics-browser-v1';
  const button = document.querySelector('[data-preferences]');
  if (!button) return;
  function choice() {
    try { return localStorage.getItem(prefKey); } catch { return 'deny'; }
  }
  const prompt = document.createElement('aside');
  prompt.className = 'visit-prompt';
  prompt.setAttribute('aria-label', 'Optional analytics');
  prompt.innerHTML = `
    <strong>Allow visit statistics?</strong>
    <p>Help me see which pages people read and how long they’re visible. I use a random browser ID for up to 30 days. You can change this in the footer.</p>
    <div><button class="btn outline" value="deny">Decline</button>
    <button class="btn primary" value="allow">Allow</button></div>`;
  document.body.append(prompt);
  const path = location.pathname === '/index.html' ? '/' : location.pathname;
  let view, id, seq = 0, ms = 0, clock = null, timer;
  function send(visible) {
    if (!view || choice() !== 'allow') return;
    const now = performance.now();
    if (clock !== null) ms += Math.min(30000, Math.max(0, now - clock));
    clock = visible ? now : null;
    fetch(cfg.url + '/rest/v1/rpc/portfolio_visit', {
      method:'POST', keepalive:true, credentials:'omit', referrerPolicy:'no-referrer',
      headers:{apikey:cfg.publishableKey, 'Content-Type':'application/json'},
      body:JSON.stringify({p_view:view, p_visitor:id, p_path:path, p_visible:visible,
                           p_seq:++seq, p_elapsed:Math.min(86400,Math.floor(ms/1000))})
    }).catch(() => {});
  }
  function pause() {
    clearInterval(timer);
    if (clock !== null) send(false);
    clock = null;
  }
  function resume() {
    if (document.visibilityState !== 'visible' || choice() !== 'allow' || clock !== null) return;
    try {
      let saved = JSON.parse(localStorage.getItem(idKey));
      if (!saved?.id || !(saved.until > Date.now())) {
        saved = {id:crypto.randomUUID(), until:Date.now()+30*86400000};
        localStorage.setItem(idKey, JSON.stringify(saved));
      }
      if (!view || id !== saved.id) {
        id = saved.id;
        view = crypto.randomUUID();
        seq = ms = 0;
      }
      send(true);
      timer = setInterval(() => {
        if (document.visibilityState === 'visible') send(true);
        else pause();
      }, 20000);
    } catch { pause(); }
  }
  function apply() {
    const allowed = choice() === 'allow';
    prompt.hidden = choice() !== null;
    if (allowed) resume();
    else { pause(); id = view = null; }
  }
  button.hidden = false;
  button.addEventListener('click', () => {
    prompt.hidden = false;
    prompt.querySelector('button').focus();
  });
  prompt.addEventListener('click', event => {
    const pick = event.target.closest('button')?.value;
    if (!pick) return;
    try {
      if (pick === 'deny') { pause(); localStorage.removeItem(idKey); }
      localStorage.setItem(prefKey, pick);
    } catch { prompt.hidden = true; return; }
    apply();
  });
  window.addEventListener('storage', e => { if (!e.key || e.key === prefKey) apply(); });
  window.addEventListener('pagehide', pause);
  window.addEventListener('pageshow', resume);
  document.addEventListener('visibilitychange', () => document.hidden ? pause() : resume());
  apply();
})();

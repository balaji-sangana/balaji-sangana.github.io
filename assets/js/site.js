// Local portfolio search index
const entries = [
  [
    "Research",
    "research.html",
    "Explore 5 GitHub advisories and 13 case studies on application and system security.",
    "research vulnerabilities reports findings case studies"
  ],
  [
    "QwikBus · Account security",
    "research/qwikbus-account-security.html",
    "Password resets and OTP verification · Three findings resolved according to QwikBus.",
    "qwikbus password otp registration account recovery authentication"
  ],
  [
    "Open-source contributions",
    "index.html#open-source",
    "Pull requests for Open-SAE-J1939 and rust-delharc, and a bug report for NASA F Prime.",
    "open source contributions github nasa fprime open-source"
  ],
  [
    "High-severity findings",
    "research.html?topic=High",
    "Two GitHub advisories and four case studies covering path traversal, SQL injection, XSS and JWTs.",
    "severity high ratings sql xss jwt"
  ],
  [
    "GitHub security advisories",
    "research.html?topic=Advisories",
    "Five advisories in silent, asar-rs and RAR · Four reporter credits and one analyst credit.",
    "github ghsa advisories advisory disclosure open source vulnerabilities"
  ],
  [
    "Projects",
    "projects.html",
    "Government web security, college ERP and DVAT & Domain Recon.",
    "projects built builds portfolio"
  ],
  [
    "Experience",
    "experience.html",
    "Security research and penetration testing at BeeS Software Solutions, freelance work and four internships.",
    "experience employer job work career internships bees"
  ],
  [
    "Technical skills",
    "skills.html",
    "Web and API security, Burp Suite, OWASP ZAP, Python, JavaScript, PHP, React and database platforms.",
    "skills tools expertise technology languages programming"
  ],
  [
    "About Balaji",
    "about.html",
    "Balaji Sangana is a security researcher based in India. He works across web and mobile applications, APIs, servers and operating systems.",
    "about who balaji profile location"
  ],
  [
    "Responsible disclosure",
    "about.html",
    "NCIIPC acknowledged a government portal disclosure. Balaji has also submitted reports to CERT-In.",
    "disclosure recognition nciipc cert-in"
  ],
  [
    "Contact",
    "contact.html",
    "balajisangana731@gmail.com · LinkedIn and GitHub profiles.",
    "email contact reach linkedin github hire"
  ],
  [
    "Résumé",
    "resume.html",
    "View or download the one-page résumé as a PDF.",
    "resume cv pdf download"
  ],
  [
    "Education",
    "education.html",
    "B.Tech, Computer Science Engineering (IoT) · CGPA 6.98. Dropped out of the IIT Madras B.Sc. program. Ethical Hacking Essentials from EC-Council Learning.",
    "education college degree certification cgpa iitm madras"
  ],
  [
    "Home",
    "index.html",
    "Balaji Sangana · Security Researcher",
    "home"
  ],
  [
    "Tirumala Tirupati Devasthanams · SQL injection",
    "research/ttd-sqli.html",
    "SQL injection in the TTD web application · Reported",
    "tirumala tirupati devasthanams sql injection"
  ],
  [
    "PPAC · Cross-site scripting",
    "research/ppac-reflected-xss.html",
    "Reflected XSS in a public portal · Acknowledged",
    "ppac cross-site scripting"
  ],
  [
    "CertPing · API security",
    "research/certping-jwt.html",
    "JWT remained valid after logout · Fixed",
    "certping api security"
  ],
  [
    "IBEF · Cross-site scripting",
    "research/ibef-reflected-xss.html",
    "Reflected XSS in a web application · Acknowledged",
    "ibef cross-site scripting"
  ],
  [
    "SaveTrip · Payment security",
    "research/savetrip-payment-validation.html",
    "Payment validation in the booking process · Confirmed",
    "savetrip payment validation booking travel retest"
  ],
  [
    "CVCorp · Request security",
    "research/cvcorp-student-portal.html",
    "CSRF protection in the CVCorp student portal · Fixed",
    "cvcorp cross-site request forgery CSRF cross-origin student portal education"
  ],
  [
    "W3C · Session management",
    "research/w3c-session-management.html",
    "W3C sessions remained valid after logout · Fixed",
    "w3c session management"
  ],
  [
    "adidas · Session management",
    "research/adidas-session-management.html",
    "Signing out of adidas left the session active · Acknowledged",
    "adidas session management"
  ],
  [
    "BIS · HTML injection",
    "research/bis-html-injection.html",
    "HTML injection in a web application · Reported",
    "bis html injection"
  ],
  [
    "Zepto · Session management",
    "research/zepto-session-management.html",
    "Zepto account access persisted after sign-out · Duplicate",
    "zepto session management"
  ],
  [
    "CodeTantra · Session management",
    "research/codetantra-session-management.html",
    "Incomplete session invalidation at CodeTantra · Reported",
    "codetantra session management"
  ],
  [
    "Graphy · Session management",
    "research/graphy-session-management.html",
    "Graphy logout failed to end the session · Remediation",
    "graphy session management"
  ],
  [
    "silent · Path traversal in the static file handler",
    "https://github.com/silent-rs/silent/security/advisories/GHSA-gfx2-6gm8-r22c",
    "GHSA-gfx2-6gm8-r22c · High (CVSS 7.5) · Reporter · Fixed in 2.13.0",
    "silent-rs/silent GHSA-gfx2-6gm8-r22c CWE-22 static file directory traversal arbitrary file read github advisory"
  ],
  [
    "asar-rs · Path traversal during archive reads and writes",
    "https://github.com/Absolucy/asar-rs/security/advisories/GHSA-8x24-vv43-ggqm",
    "GHSA-8x24-vv43-ggqm · High (CVSS 7.1) · Reporter · Fixed in 0.3.1",
    "Absolucy/asar-rs GHSA-8x24-vv43-ggqm CWE-22 path traversal archive extraction write read github advisory"
  ],
  [
    "asar-rs · Archive links could point outside the destination",
    "https://github.com/Absolucy/asar-rs/security/advisories/GHSA-xwm9-9h77-4frg",
    "GHSA-xwm9-9h77-4frg · Medium (CVSS 6.3) · Analyst · Fixed in 0.3.1",
    "Absolucy/asar-rs GHSA-xwm9-9h77-4frg CWE-59 symlink symbolic links link resolution archive extraction github advisory"
  ],
  [
    "silent · Windows path validation bypass in the static file handler",
    "https://github.com/silent-rs/silent/security/advisories/GHSA-pc5p-3x9h-22p8",
    "GHSA-pc5p-3x9h-22p8 · Medium (CVSS 5.9) · Reporter · Fixed in 2.16.4",
    "silent-rs/silent GHSA-pc5p-3x9h-22p8 CWE-22 drive names static file handler path traversal validation github advisory"
  ],
  [
    "RAR · Path traversal during RAR extraction",
    "https://github.com/Roba1993/RAR/security/advisories/GHSA-rv4j-vgr7-jmgj",
    "GHSA-rv4j-vgr7-jmgj · Medium (CVSS 5.5) · Reporter · Fixed in 0.6.0",
    "Roba1993/RAR GHSA-rv4j-vgr7-jmgj CWE-22 archive extraction write github advisory"
  ],
  [
    "Government web security",
    "projects.html#shield",
    "I reported authentication and access control issues in a government portal. NCIIPC acknowledged the disclosure.",
    "security assessment"
  ],
  [
    "College ERP system",
    "projects.html#code",
    "I built and deployed 8+ modules for administrators, department heads and staff. Each role has its own permissions.",
    "full-stack development"
  ],
  [
    "DVAT & Domain Recon",
    "projects.html#terminal",
    "I built Python tools to automate repetitive checks before security assessments.",
    "python tooling"
  ]
];

const $ = selector => document.querySelector(selector);
const $$ = selector => [...document.querySelectorAll(selector)];
const root = new URL('../../', document.currentScript.src);
const menu = $('.menu');
const nav = $('#nav');
const dialog = $('#finder');

function setMenu(open) {
  menu.setAttribute('aria-expanded', String(open));
  menu.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  nav.classList.toggle('open', open);
}

menu.hidden = false;
document.body.classList.add('interactive');
menu.addEventListener('click', e => {
  const open = !nav.classList.contains('open');
  setMenu(open);
  if (open && !e.detail) nav.querySelector('a').focus();
});
document.addEventListener('click', e => {
  if (!menu.contains(e.target)) setMenu(false);
});
document.addEventListener('focusin', e => {
  if (!e.target.closest('.bar')) setMenu(false);
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && nav.classList.contains('open')) {
    setMenu(false);
    menu.focus();
  }
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault();
    if (dialog.open) dialog.close();
    else openFinder();
  }
});
window.addEventListener('pageshow', () => setMenu(false));

// The assistant matches local portfolio content. Questions never leave this page.
const input = $('#finder input');
const answers = $('.answers');
const normalize = value => value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
function find() {
  const query = normalize(input.value.trim());
  const words = query.split(/[^a-z0-9-]+/).filter(w =>
    w && !['where','what','his','does','how','can','is','the','s','a','has','i','you','he','me','to','are','did','do','use','about','tell','my','by','has','in','get','of','and','show','for','it'].includes(w)
  );
  const topics = words.filter(w => w !== 'balaji' && w !== 'sangana');
  const terms = topics.length ? topics : words;
  const ranked = entries.map(([label, dest, summary, keys]) => {
    const title = normalize(label);
    const keywords = normalize(keys).split(' ');
    const body = normalize(summary);
    const score = terms.reduce((total, term) => total + (
      title === term ? 14 : keywords.includes(term) ? 9 : title.includes(term) ? 7 :
      keywords.some(k => k.startsWith(term)) ? 4 : body.includes(term) ? 1 : 0
    ), 0);
    return {label, dest, summary, score};
  });
  const hits = !query ? ranked.slice(0, 8) :
    ranked.filter(i => i.score || normalize(i.label).includes(query)).sort((a,b) => b.score - a.score);
  answers.replaceChildren();
  if (!hits.length) {
    const note = document.createElement('p');
    note.textContent = 'No results. Try “skills”, “W3C” or “résumé”.';
    answers.append(note);
  }
  for (const hit of hits) {
    const item = document.createElement('a');
    item.href = new URL(hit.dest, root);
    const title = document.createElement('strong');
    title.textContent = hit.label;
    const desc = document.createElement('span');
    desc.textContent = hit.summary;
    item.append(title, desc);
    item.addEventListener('click', () => dialog.close());
    answers.append(item);
  }
  answers.scrollTop = 0;
}
function openFinder() {
  setMenu(false);
  input.value = '';
  find();
  dialog.showModal();
  input.focus();
}
$$('[data-find]').forEach(button => {
  button.hidden = false;
  button.addEventListener('click', openFinder);
});
input.addEventListener('input', find);
dialog.querySelector('button').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', e => {
  if (e.target === dialog) dialog.close();
});
dialog.addEventListener('keydown', e => {
  const results = [...answers.querySelectorAll('a')];
  if (!results.length) return;
  const pos = results.indexOf(document.activeElement);
  if (e.key === 'Enter' && document.activeElement === input) {
    e.preventDefault();
    results[0].click();
  }
  if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
    e.preventDefault();
    const index = pos + (e.key === 'ArrowDown' ? 1 : -1);
    (results[index] || input).focus();
  }
});

if ($('.filters')) {
  const choices = $$('[data-topic]');
  const studies = $$('.study');
  const query = $('.query input');
  const url = new URL(location.href);
  let selected = choices.find(b => b.dataset.topic === url.searchParams.get('topic')) || choices[0];
  query.value = url.searchParams.get('q') || '';
  function filter() {
    const topic = selected.dataset.topic;
    const text = query.value.trim();
    let advisories = 0;
    let cases = 0;
    for (const button of choices) button.setAttribute('aria-pressed', String(selected === button));
    for (const study of studies) {
      const content = normalize((study.dataset.keywords || '') + ' ' + study.dataset.org + " " + study.textContent + ' ' + study.getAttribute('href'));
      const matches = topic === 'All' || topic === study.dataset.group || topic === study.dataset.severity;
      study.hidden = !matches ||
        !normalize(text).split(/\s+/).every(term => content.includes(term));
      if (study.hidden) continue;
      if (study.dataset.group === 'Advisories') advisories++;
      else cases++;
    }
    const totals = [];
    if (advisories) totals.push(advisories + (advisories === 1 ? ' GitHub advisory' : ' GitHub advisories'));
    if (cases) totals.push(cases + (cases === 1 ? ' case study' : ' case studies'));
    $('.count').textContent = totals.join(' · ') || '0 results';
    $('.empty').hidden = totals.length > 0;
    if (location.protocol !== 'file:') {
      if (text) url.searchParams.set('q', text);
      else url.searchParams.delete('q');
      if (topic !== 'All') url.searchParams.set('topic', topic);
      else url.searchParams.delete('topic');
      history.replaceState(null, '', url);
    }
  }
  choices.forEach(b => b.addEventListener('click', () => { selected = b; filter(); }));
  query.addEventListener('input', filter);
  $('.empty button').addEventListener('click', () => {
    query.value = '';
    selected = choices[0];
    filter();
    query.focus();
  });
  $('.filters').hidden = false;
  filter();
}

if ($('.reading') && document.referrer) {
  const from = new URL(document.referrer);
  if (from.origin === location.origin && from.pathname === new URL('research.html', root).pathname) {
    $('.back').href = from;
  }
}
const copy = $('[data-copy]');
if (copy) {
  copy.hidden = false;
  copy.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(copy.dataset.copy);
      $('.feedback').textContent = 'Email address copied.';
    } catch {
      const range = document.createRange();
      range.selectNodeContents($('.address'));
      const selection = getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      $('.feedback').textContent = 'Email selected. Use Copy on your device.';
    }
  });
}

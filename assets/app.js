/* Ayyam Site v1.0.0
   Changed: Initial release - site logic, interactive iPhone home screen, live ayyam.js runner. */
(function () {
  'use strict';
  const $ = (s, r) => (r || document).querySelector(s), $$ = (s, r) => [...(r || document).querySelectorAll(s)];
  const KEY = 'ayyam.ui.v1';
  // iOS widget point sizes per screen: [medium/large width, medium height, large height, small side]
  const DEVICES = {
    '375x667': { n: 'iPhone SE / 8', w: 375, h: 667, sizes: [321, 148, 324, 148], home: true },
    '390x844': { n: 'iPhone 14', w: 390, h: 844, sizes: [338, 158, 354, 158] },
    '393x852': { n: 'iPhone 15', w: 393, h: 852, sizes: [338, 158, 354, 158] },
    '430x932': { n: 'iPhone 15 Pro Max', w: 430, h: 932, sizes: [364, 170, 382, 170] }
  };
  const def = { lang: /^bn/i.test(navigator.language) ? 'bn' : 'en', theme: 'system', size: 'medium', wlang: null, wtheme: 'auto', cd: 'live', device: '390x844', param: '', geo: false };
  let S = Object.assign({}, def);
  try { Object.assign(S, JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) {}
  if (!S.wlang) S.wlang = S.lang;
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };

  /* ---------- theme + language ---------- */
  const mq = matchMedia('(prefers-color-scheme: dark)');
  const isDark = () => S.theme === 'dark' || (S.theme === 'system' && mq.matches);
  function applyTheme() {
    document.documentElement.dataset.theme = isDark() ? 'dark' : 'light';
    const m = $('meta[name=theme-color]'); if (m) m.content = isDark() ? '#0b0c0f' : '#f7f7f5';
  }
  function applyLang() {
    const t = I18N[S.lang]; document.documentElement.lang = S.lang;
    $$('[data-i]').forEach(e => { if (t[e.dataset.i] != null) e.textContent = t[e.dataset.i]; });
    $$('[data-i-ph]').forEach(e => { e.placeholder = t[e.dataset.iPh] || ''; });
    renderData(); updateStatus();
  }
  function table(head, rows) {
    return `<table><thead><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map((c, i) => `<td>${i === 0 ? `<code>${c}</code>` : c}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
  }
  function renderData() {
    const l = S.lang, t = I18N[l], D = DATA, idx = l === 'bn' ? 2 : 1;
    $('#features-grid').innerHTML = D.features[l].map((f, i) => `<article class="card"><span class="no">${String(i + 1).padStart(2, '0')}</span><h3>${f[0]}</h3><p>${f[1]}</p></article>`).join('');
    $('#steps').innerHTML = D.steps[l].map((s, i) => `<li><span class="num">${i + 1}</span><div><h3>${s[0]}</h3><p>${s[1]}</p></div></li>`).join('');
    $('#params-table').innerHTML = table([t.tb_param, t.tb_effect], D.params.map(p => [p[0], p[idx]]));
    $('#config-table').innerHTML = table([t.tb_option, t.tb_effect], D.config.map(p => [p[0], p[idx]]));
    $('#faq-list').innerHTML = D.faq[l].map(q => `<details><summary>${q[0]}</summary><p>${q[1]}</p></details>`).join('');
  }

  /* ---------- segmented controls ---------- */
  function syncSegs() {
    $$('[data-seg]').forEach(b => b.setAttribute('aria-pressed', String(S[b.dataset.seg] === b.dataset.val)));
    const cd = $$('[data-seg=cd]'); cd.forEach(b => { b.disabled = S.wlang !== 'bn'; });
    $('#geo').checked = !!S.geo; $('#param').value = S.param; $('#device').value = S.device;
  }
  $$('[data-seg]').forEach(b => b.addEventListener('click', () => {
    const k = b.dataset.seg; S[k] = b.dataset.val;
    if (k === 'lang') S.wlang = S.lang;
    save(); syncSegs();
    if (k === 'lang') applyLang();
    if (k === 'theme') applyTheme();
    if (k === 'size') buildPhone();
    schedule(k === 'size' ? 0 : 50);
  }));
  $('#device').innerHTML = Object.keys(DEVICES).map(k => `<option value="${k}">${DEVICES[k].n}</option>`).join('');
  $('#device').addEventListener('change', e => { S.device = e.target.value; save(); buildPhone(); schedule(0); });
  $('#param-form').addEventListener('submit', e => { e.preventDefault(); S.param = $('#param').value.trim(); save(); schedule(0); });
  $('#geo').addEventListener('change', e => { S.geo = e.target.checked; save(); schedule(0, true); });
  $('#reset').addEventListener('click', () => { Object.keys(localStorage).filter(k => k.indexOf('ayyam.fs') === 0).forEach(k => localStorage.removeItem(k)); schedule(0, true); });
  mq.addEventListener('change', () => { if (S.theme === 'system') { applyTheme(); schedule(0); } });

  /* ---------- source ---------- */
  let SRC = null, VER = '', SRC_ERR = false;
  async function loadSource() {
    try {
      const r = await fetch('ayyam.js?_=' + Date.now(), { cache: 'no-store' });
      if (!r.ok) throw new Error('HTTP ' + r.status);
      SRC = await r.text(); SRC_ERR = false;
      const m = /const VERSION\s*=\s*["']([^"']+)["']/.exec(SRC) || /Ayyam v([\d.]+)/.exec(SRC); VER = m ? m[1] : '';
      $$('.ver').forEach(e => { e.textContent = VER ? 'v' + VER : ''; });
    } catch (e) { SRC = null; SRC_ERR = true; }
  }
  $('#copy').addEventListener('click', async e => {
    if (!SRC) await loadSource(); if (!SRC) return;
    try { await navigator.clipboard.writeText(SRC); } catch (x) { const t = document.createElement('textarea'); t.value = SRC; document.body.appendChild(t); t.select(); document.execCommand('copy'); t.remove(); }
    const b = e.currentTarget, o = b.dataset.i; b.textContent = I18N[S.lang].copied; setTimeout(() => { b.textContent = I18N[S.lang][o]; }, 1500);
  });

  /* ---------- phone ---------- */
  const TILES = [['Clock', 'M12 7v5l3 2'], ['Notes', 'M7 8h10M7 12h10M7 16h6'], ['Maps', 'M12 6a4 4 0 0 1 4 4c0 3-4 8-4 8s-4-5-4-8a4 4 0 0 1 4-4z'], ['Photos', 'M12 6v12M6 12h12M8 8l8 8M16 8l-8 8'],
    ['Music', 'M10 16V7l7-2v9'], ['Files', 'M6 8h5l2 2h5v7H6z'], ['Books', 'M6 7h5v10H6zM13 7h5v10h-5z'], ['Tools', 'M8 16l8-8M14 7l3 3'], ['Weather', 'M8 15a3 3 0 0 1 0-6 4 4 0 0 1 8 1 2.5 2.5 0 0 1 0 5z'], ['Camera', 'M7 9h10v8H7zM10 9l1-2h2l1 2'],
    ['Mail', 'M6 8h12v8H6zM6 8l6 5 6-5'], ['Health', 'M12 17s-5-3-5-7a2.7 2.7 0 0 1 5-1 2.7 2.7 0 0 1 5 1c0 4-5 7-5 7z'], ['Wallet', 'M6 9h12v8H6zM6 9l9-2'], ['Stocks', 'M6 16l4-4 3 3 5-6'], ['Home', 'M7 12l5-4 5 4v5H7z'], ['Compass', 'M12 7l3 5-3 5-3-5z'], ['Translate', 'M7 8h6M10 8v1M8 12c2 0 4-2 4-4M12 15l3-6 3 6'], ['Voice', 'M12 7v8M9 10v3M15 10v3'], ['Timer', 'M12 8v4l2 2M10 6h4'], ['Fitness', 'M7 12h10M8 9v6M16 9v6']];
  const DOCK = [['Phone', 'M8 7l3 2-1 3 3 3 3-1 2 3-3 2c-6 0-9-5-9-10z'], ['Messages', 'M6 8h12v7H11l-3 3v-3H6z'], ['Browser', 'M12 6a6 6 0 1 0 0 12 6 6 0 0 0 0-12zM6 12h12M12 6c3 3 3 9 0 12'], ['Camera', 'M7 9h10v8H7zM10 9l1-2h2l1 2']];
  const glyph = d => `<svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="#fff" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`;
  const tile = (t, i, x, y, lbl) => `<div class="app" style="left:${x}px;top:${y}px"><div class="tile" style="--h:${(i * 47 + 205) % 360}">${glyph(t[1])}</div>${lbl ? `<span>${t[0]}</span>` : ''}</div>`;
  let phone = null;
  function buildPhone() {
    const D = DEVICES[S.device] || DEVICES['390x844'], SZ = D.sizes, W = SZ[0], m = (D.w - W) / 2, top = D.home ? 38 : 62, P = 92;
    const colX = i => m + i * (W - 60) / 3, fam = S.size;
    const wh = fam === 'small' ? [SZ[3], SZ[3]] : fam === 'medium' ? [W, SZ[1]] : [W, SZ[2]];
    const rowStart = fam === 'small' ? 0 : fam === 'medium' ? 2 : 4, last = Math.floor((D.h - 150 - top) / P);
    let html = '', k = 0;
    for (let r = 0; r < last; r++) for (let c = 0; c < 4; c++) {
      const blocked = (fam === 'small' && r < 2 && c < 2) || (r < rowStart && fam !== 'small');
      if (!blocked) { html += tile(TILES[k % TILES.length], k, colX(c), top + r * P, true); k++; }
    }
    html += DOCK.map((t, i) => tile(t, i + 7, colX(i), D.h - 112, false)).join('');
    const el = $('#phone'); el.className = 'phone' + (D.home ? ' hb' : '');
    el.style.setProperty('--pw', D.w + 'px'); el.style.setProperty('--ph', D.h + 'px');
    el.innerHTML = `<div class="screen"><div class="wall"></div>
      <div class="sbar"><b id="sclock"></b><i></i><span>${'<svg width="17" height="11" viewBox="0 0 17 11" fill="currentColor"><rect x="0" y="7" width="3" height="4" rx=".8"/><rect x="4.7" y="5" width="3" height="6" rx=".8"/><rect x="9.4" y="2.5" width="3" height="8.5" rx=".8"/><rect x="14" y="0" width="3" height="11" rx=".8"/></svg><svg width="25" height="12" viewBox="0 0 25 12" fill="none" stroke="currentColor"><rect x=".5" y=".5" width="21" height="11" rx="3.2" opacity=".5"/><rect x="2" y="2" width="16" height="8" rx="2" fill="currentColor" stroke="none"/></svg>'}</span></div>
      ${D.home ? '' : '<div class="island"></div>'}
      <div class="apps" aria-hidden="true">${html}</div>
      <div class="dock" style="left:${m - 10}px;width:${W + 20}px"></div>
      <div class="dots" aria-hidden="true"><i class="on"></i><i></i><i></i></div>
      <button class="wslot" id="wslot" style="left:${m}px;top:${top}px;width:${wh[0]}px;height:${wh[1]}px" aria-label="Ayyam widget"></button>
      ${D.home ? '<div class="hbtn"></div>' : '<div class="hind"></div>'}</div>`;
    $('#wslot').addEventListener('click', () => run('app'));
    phone = el; fitPhone(); tickClock();
  }
  function fitPhone() {
    const D = DEVICES[S.device] || DEVICES['390x844'], wrap = $('#phone-wrap'); if (!wrap) return;
    const b = 14, aw = wrap.parentElement.clientWidth, s = Math.max(.45, Math.min(1.1, aw / (D.w + 2 * b), (innerHeight - 90) / (D.h + 2 * b)));
    wrap.style.setProperty('--s', s); wrap.style.width = (D.w + 2 * b) * s + 'px'; wrap.style.height = (D.h + 2 * b) * s + 'px';
  }
  addEventListener('resize', fitPhone);
  function tickClock() { const c = $('#sclock'); if (c) { const d = new Date(); c.textContent = d.getHours() % 12 || 12; c.textContent += ':' + String(d.getMinutes()).padStart(2, '0'); } }
  setInterval(tickClock, 10000);

  /* ---------- runner ---------- */
  let busy = false, again = false, timer = null, st = { run: null, next: null, err: '' };
  const fmt = d => d ? d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }) : '–';
  function updateStatus() {
    const t = I18N[S.lang], e = $('#status'); if (!e) return;
    if (SRC_ERR) { e.className = 'status bad'; e.textContent = t.st_missing; return; }
    if (st.err) { e.className = 'status bad'; e.textContent = t.st_err + ': ' + st.err; return; }
    e.className = 'status'; e.textContent = `${t.st_ver} ayyam.js ${VER ? 'v' + VER : ''} · ${t.st_run} ${fmt(st.run)} · ${t.st_next} ${fmt(st.next)}`;
  }
  function schedule(ms, force) { clearTimeout(timer); timer = setTimeout(() => run('widget', force), ms); }
  async function run(mode, force) {
    if (busy) { again = true; return; }
    busy = true;
    try {
      if (force || !SRC) await loadSource();
      if (!SRC) { updateStatus(); return; }
      const D = DEVICES[S.device] || DEVICES['390x844'];
      const param = [S.wlang, S.wtheme, S.wlang === 'bn' ? S.cd : '', S.param].filter(Boolean).join(',');
      const rt = AyyamRuntime.create({ mode, family: S.size, param, dark: isDark(), useGeo: S.geo, device: { w: D.w, h: D.h, sizes: D.sizes },
        onRerun: () => schedule(100, true) });
      st.err = '';
      try { await rt.run(SRC); } catch (e) { st.err = String(e && e.message || e); console.error(e); }
      st.run = new Date();
      if (mode === 'widget' && rt.widget) {
        const slot = $('#wslot'), wh = [slot.offsetWidth, slot.offsetHeight], el = AyyamRuntime.render(rt.widget, wh[0], wh[1]);
        slot.replaceChildren(el); el._fit();
        const ra = rt.widget.refreshAfterDate; st.next = new Date(Math.max(Date.now() + 20000, ra ? ra.getTime() : 0));
        clearTimeout(run._t); run._t = setTimeout(() => schedule(0), st.next - Date.now());
      }
    } finally { busy = false; updateStatus(); if (again) { again = false; schedule(0); } }
  }

  /* ---------- nav, repo links ---------- */
  const h = location.hostname, rp = location.pathname.split('/')[1];
  if (/\.github\.io$/.test(h)) { const u = `https://github.com/${h.split('.')[0]}/${rp || h}`; $$('.gh').forEach(a => { a.href = u; a.hidden = false; }); }
  $('#menu').addEventListener('click', () => document.body.classList.toggle('nav-open'));
  $$('.nav a').forEach(a => a.addEventListener('click', () => document.body.classList.remove('nav-open')));

  applyTheme(); applyLang(); syncSegs(); buildPhone();
  Promise.all([document.fonts.load('500 10px Inter'), document.fonts.load('500 10px "Noto Sans Bengali"')].map(p => p.catch(() => 0))).then(() => run('widget', true));
})();

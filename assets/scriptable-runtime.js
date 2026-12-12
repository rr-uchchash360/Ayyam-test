/* Ayyam Site v1.0.0
   Changed: Initial release - Scriptable API emulation that runs the real ayyam.js in the browser. */
(function (g) {
  'use strict';
  const PX = 3;
  const SYS = '-apple-system,BlinkMacSystemFont,"SF Pro Text","Inter","Noto Sans Bengali","Hind Siliguri",system-ui,sans-serif';
  const ROUND = 'ui-rounded,"SF Pro Rounded","Inter","Noto Sans Bengali","Hind Siliguri",system-ui,sans-serif';
  const MONO = '"SF Mono",ui-monospace,Menlo,Consolas,"Roboto Mono",monospace';
  const RERUN = 'scriptable:///run/ayyam';

  /* ---------- value types ---------- */
  class Size { constructor(w, h) { this.width = w; this.height = h; } }
  class Point { constructor(x, y) { this.x = x; this.y = y; } }
  class Rect { constructor(x, y, w, h) { this.x = x; this.y = y; this.width = w; this.height = h; } }
  class Color {
    constructor(hex, a) {
      let h = String(hex).replace('#', '');
      if (h.length === 3) h = h.replace(/./g, '$&$&');
      this.r = parseInt(h.slice(0, 2), 16) || 0; this.g = parseInt(h.slice(2, 4), 16) || 0; this.b = parseInt(h.slice(4, 6), 16) || 0;
      this.alpha = a == null ? 1 : a; this.hex = '#' + h.slice(0, 6);
    }
    get css() { return `rgba(${this.r},${this.g},${this.b},${this.alpha})`; }
    static gray() { return new Color('#8e8e93'); }
    static white() { return new Color('#ffffff'); }
    static black() { return new Color('#000000'); }
    static clear() { return new Color('#000000', 0); }
  }
  class FontBase {
    constructor(size, weight, kind) { this.size = size; this.weight = weight; this.kind = kind || ''; }
    get family() { return this.kind === 'rounded' ? ROUND : this.kind === 'monospaced' ? MONO : SYS; }
  }
  const WEIGHTS = { ultralight: 100, thin: 200, light: 300, regular: 400, medium: 500, semibold: 600, bold: 700, heavy: 800, black: 900 };
  const Font = new Proxy(FontBase, {
    get(t, p) {
      if (typeof p === 'string') {
        const m = /^(ultralight|thin|light|medium|semibold|bold|heavy|black)?(rounded|monospaced)?systemfont$/i.exec(p);
        if (m) return size => new FontBase(size, WEIGHTS[(m[1] || 'regular').toLowerCase()], (m[2] || '').toLowerCase());
      }
      return t[p];
    }
  });

  /* ---------- images, drawing ---------- */
  class SCImage { constructor(url, w, h) { this.url = url; this.size = new Size(w, h); } }
  class Path {
    constructor() { this.ops = []; }
    addRoundedRect(r, rx) { this.ops.push([r, rx]); }
  }
  function rrect(x, r, rad) {
    const w = r.width, h = r.height, k = Math.max(0, Math.min(rad || 0, w / 2, h / 2));
    x.moveTo(r.x + k, r.y);
    x.arcTo(r.x + w, r.y, r.x + w, r.y + h, k); x.arcTo(r.x + w, r.y + h, r.x, r.y + h, k);
    x.arcTo(r.x, r.y + h, r.x, r.y, k); x.arcTo(r.x, r.y, r.x + w, r.y, k); x.closePath();
  }
  class DrawContext {
    constructor() { this.size = new Size(100, 100); this.opaque = true; this.respectScreenScale = false;
      this._p = []; this._font = new FontBase(10, 400); this._tc = new Color('#000'); this._fc = new Color('#000'); this._sc = new Color('#000'); this._lw = 1; this._cv = null; }
    _x() {
      if (!this._cv) {
        const cv = document.createElement('canvas');
        cv.width = Math.max(1, Math.ceil(this.size.width * PX)); cv.height = Math.max(1, Math.ceil(this.size.height * PX));
        this._cv = cv; this._c = cv.getContext('2d'); if (this._c) this._c.scale(PX, PX);
      }
      return this._c;
    }
    addPath(p) { this._p.push(p); }
    setFillColor(c) { this._fc = c; } setStrokeColor(c) { this._sc = c; } setLineWidth(w) { this._lw = w; }
    setFont(f) { this._font = f; } setTextColor(c) { this._tc = c; }
    _trace(x) { x.beginPath(); this._p.forEach(p => p.ops.forEach(o => rrect(x, o[0], o[1]))); }
    fillPath() { const x = this._x(); if (!x) return; this._trace(x); x.fillStyle = this._fc.css; x.fill(); this._p = []; }
    strokePath() { const x = this._x(); if (!x) return; this._trace(x); x.strokeStyle = this._sc.css; x.lineWidth = this._lw; x.stroke(); this._p = []; }
    fillEllipse(r) { const x = this._x(); if (!x) return; x.beginPath(); x.ellipse(r.x + r.width / 2, r.y + r.height / 2, r.width / 2, r.height / 2, 0, 0, 7); x.fillStyle = this._fc.css; x.fill(); }
    drawText(t, pt) { const x = this._x(); if (!x) return; x.font = `${this._font.weight} ${this._font.size}px ${this._font.family}`; x.fillStyle = this._tc.css; x.textBaseline = 'top'; x.fillText(String(t), pt.x, pt.y); }
    getImage() { this._x(); return new SCImage(this._cv.toDataURL ? this._cv.toDataURL() : '', this.size.width, this.size.height); }
  }

  /* ---------- SF Symbol substitutes (inline SVG) ---------- */
  const st = (d, w) => `<path d="${d}" fill="none" stroke="currentColor" stroke-width="${w || 1.8}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const CLOUD = '<circle cx="8" cy="14" r="4"/><circle cx="13" cy="11.5" r="5"/><circle cx="17.5" cy="14.5" r="3.5"/><rect x="8" y="14" width="9.5" height="4"/>';
  const UP = n => `<g transform="translate(0 ${n})">${CLOUD}</g>`;
  const CRES = 'M20 14.5A8.5 8.5 0 1 1 9.5 4a7 7 0 0 0 10.5 10.5z';
  const RAYS = 'M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9L7 7M17 17l2.1 2.1M19.1 4.9L17 7M7 17l-2.1 2.1';
  const MOONS = ['', 'M12 3A9 9 0 0 1 12 21A5 9 0 0 0 12 3Z', 'M12 3A9 9 0 0 1 12 21Z', 'M12 3A9 9 0 0 1 12 21A5 9 0 0 1 12 3Z',
    'full', 'M12 3A9 9 0 0 0 12 21A5 9 0 0 0 12 3Z', 'M12 3A9 9 0 0 0 12 21Z', 'M12 3A9 9 0 0 0 12 21A5 9 0 0 1 12 3Z'];
  const moon = i => `<circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="1.5"/>` +
    (MOONS[i] === 'full' ? '<circle cx="12" cy="12" r="9"/>' : MOONS[i] ? `<path d="${MOONS[i]}"/>` : '');
  const DROPS = (n) => st(n, 1.7);
  const ICONS = {
    'sun.max.fill': `<circle cx="12" cy="12" r="4.5"/>${st(RAYS, 2)}`,
    'moon.fill': `<path d="${CRES}"/>`, 'moon': st(CRES, 1.6),
    'moon.stars.fill': `<path d="${CRES}"/><path d="M18 2.5l.8 1.8 1.8.8-1.8.8-.8 1.8-.8-1.8-1.8-.8 1.8-.8z"/>`,
    'cloud.sun.fill': `<circle cx="8" cy="8" r="3.2"/>${st('M8 1.8v1.2M1.8 8H3M3.6 3.6l.9.9M12.4 3.6l-.9.9', 1.5)}<g transform="translate(3 3) scale(.85)">${CLOUD}</g>`,
    'cloud.moon.fill': `<path transform="translate(-2 -2) scale(.55)" d="${CRES}"/><g transform="translate(3 3) scale(.85)">${CLOUD}</g>`,
    'cloud.fill': UP(2),
    'cloud.fog.fill': UP(-2) + st('M5 20h14M8 23h8', 1.7),
    'cloud.drizzle.fill': UP(-2) + '<circle cx="8" cy="21" r="1"/><circle cx="12" cy="22.5" r="1"/><circle cx="16" cy="21" r="1"/>',
    'cloud.rain.fill': UP(-3) + DROPS('M8 18.5l-1 3M12 18.5l-1 3M16 18.5l-1 3'),
    'cloud.heavyrain.fill': UP(-3) + DROPS('M7 18l-1.4 4M11 18l-1.4 4M15 18l-1.4 4M19 18l-1.4 4'),
    'cloud.sleet.fill': UP(-3) + DROPS('M8 18.5l-1 3M16 18.5l-1 3') + '<circle cx="12" cy="21" r="1.1"/>',
    'cloud.snow.fill': UP(-3) + '<circle cx="8" cy="20" r="1.2"/><circle cx="12" cy="22" r="1.2"/><circle cx="16" cy="20" r="1.2"/>',
    'cloud.bolt.rain.fill': UP(-4) + '<path d="M12.8 14.5l-3.3 4.8h2.4l-1 3.7 3.9-5.3h-2.5z"/>',
    'icloud.slash': st('M7 18.5a4 4 0 0 1-.5-7.97A5.5 5.5 0 0 1 17 9a4.7 4.7 0 0 1 .5 9.5z', 1.6) + st('M4 4l16 16', 2),
    'mappin.and.ellipse': '<path fill-rule="evenodd" d="M12 2.5a6.5 6.5 0 0 0-6.5 6.5c0 4.7 6.5 12 6.5 12s6.5-7.3 6.5-12A6.5 6.5 0 0 0 12 2.5zm0 9a2.6 2.6 0 1 1 0-5.2 2.6 2.6 0 0 1 0 5.2z"/>',
    'arrow.up': st('M12 20V5M6 11l6-6 6 6', 2.4), 'arrow.down': st('M12 4v15M6 13l6 6 6-6', 2.4),
    'nosign': '<circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" stroke-width="2"/>' + st('M6 6l12 12', 2),
    'sparkles': '<path d="M10 5l1.9 5.1L17 12l-5.1 1.9L10 19l-1.9-5.1L3 12l5.1-1.9z"/><path d="M18 3l.9 2.1L21 6l-2.1.9L18 9l-.9-2.1L15 6l2.1-.9z"/>'
  };
  ['new.moon', 'waxing.crescent', 'first.quarter', 'waxing.gibbous', 'full.moon', 'waning.gibbous', 'last.quarter', 'waning.crescent']
    .forEach((n, i) => { ICONS['moonphase.' + n] = moon(i); });
  class SFSymbol {
    constructor(n) { this.name = n; this.image = { sym: n }; }
    static named(n) { return ICONS[n] ? new SFSymbol(n) : null; }
    applyFont() {}
  }
  const svg = n => `<svg viewBox="0 0 24 24" width="100%" height="100%" fill="currentColor" aria-hidden="true">${ICONS[n] || ''}</svg>`;

  /* ---------- widget tree ---------- */
  class WText {
    constructor(t) { this.kind = 'text'; this.text = String(t); this.lineLimit = 0; this.minimumScaleFactor = 1; this._al = 'left'; }
    leftAlignText() { this._al = 'left'; } centerAlignText() { this._al = 'center'; } rightAlignText() { this._al = 'right'; }
  }
  class WDate extends WText {
    constructor(d) { super(''); this.kind = 'date'; this.date = d; this._style = 'time'; }
    applyTimerStyle() { this._style = 'timer'; } applyTimeStyle() { this._style = 'time'; } applyDateStyle() { this._style = 'date'; } applyRelativeStyle() { this._style = 'timer'; }
  }
  class WImage { constructor(img) { this.kind = 'image'; this.image = img; this.imageSize = null; this.tintColor = null; } }
  class WSpacer { constructor(l) { this.kind = 'spacer'; this.length = l; } }
  class WStack {
    constructor() { this.kind = 'stack'; this.dir = 'h'; this.kids = []; this.size = null; this.pad = null; this.align = 'top'; this.spacing = 0;
      this.backgroundColor = null; this.backgroundImage = null; this.cornerRadius = 0; }
    addStack() { const s = new WStack(); this.kids.push(s); return s; }
    addText(t) { const n = new WText(t); this.kids.push(n); return n; }
    addDate(d) { const n = new WDate(d); this.kids.push(n); return n; }
    addImage(i) { const n = new WImage(i); this.kids.push(n); return n; }
    addSpacer(l) { const n = new WSpacer(l); this.kids.push(n); return n; }
    layoutHorizontally() { this.dir = 'h'; } layoutVertically() { this.dir = 'v'; }
    centerAlignContent() { this.align = 'center'; } topAlignContent() { this.align = 'top'; } bottomAlignContent() { this.align = 'bottom'; }
    setPadding(t, l, b, r) { this.pad = [t, l, b, r]; }
  }
  class ListWidget extends WStack {
    constructor() { super(); this.dir = 'v'; this.refreshAfterDate = null; }
    async presentSmall() { return present(this, 'small'); } async presentMedium() { return present(this, 'medium'); } async presentLarge() { return present(this, 'large'); }
  }

  /* ---------- widget tree -> DOM ---------- */
  const fmtTimer = ms => {
    const s = Math.floor(Math.abs(ms) / 1000), h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60), sec = s % 60, p = v => String(v).padStart(2, '0');
    return h > 0 ? `${h}:${p(m)}:${p(sec)}` : `${m}:${p(sec)}`;
  };
  const dateText = n => n._style === 'timer' ? fmtTimer(n.date.getTime() - Date.now())
    : n._style === 'date' ? n.date.toLocaleDateString() : n.date.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
  const hasMainSpacer = n => n.kind === 'stack' && n.kids.some(k => k.kind === 'spacer');
  function build(n, parent) {
    let el;
    if (n.kind === 'spacer') {
      el = document.createElement('div');
      el.style.flex = n.length > 0 ? `0 0 ${n.length}px` : '1 1 0';
      if (n.length > 0) el.style[parent.dir === 'h' ? 'minWidth' : 'minHeight'] = n.length + 'px';
      return el;
    }
    if (n.kind === 'text' || n.kind === 'date') {
      el = document.createElement('div'); el.className = 'ws-t' + (n.kind === 'date' && n._style === 'timer' ? ' ws-tm' : '');
      const f = n.font || new FontBase(17, 400), sp = document.createElement('span');
      sp.textContent = n.kind === 'date' ? dateText(n) : n.text; el.appendChild(sp);
      if (n.kind === 'date') { el._date = n; }
      Object.assign(el.style, { font: `${f.weight} ${f.size}px ${f.family}`, color: n.textColor ? n.textColor.css : '#fff', textAlign: n._al });
      if (f.kind === 'monospaced') el.style.fontVariantNumeric = 'tabular-nums';
      el.dataset.min = n.minimumScaleFactor || 1; el.dataset.fs = f.size;
      if (n.lineLimit === 1) el.style.whiteSpace = 'nowrap';
      else if (n.lineLimit > 1) { el.style.display = '-webkit-box'; el.style.webkitLineClamp = n.lineLimit; el.style.webkitBoxOrient = 'vertical'; }
      return el;
    }
    if (n.kind === 'image') {
      el = document.createElement('div'); el.className = 'ws-i';
      const s = n.imageSize || (n.image.size ? n.image.size : new Size(16, 16));
      el.style.width = s.width + 'px'; el.style.height = s.height + 'px'; el.style.flex = 'none';
      if (n.image.sym) { el.innerHTML = svg(n.image.sym); el.style.color = n.tintColor ? n.tintColor.css : '#fff'; }
      else el.style.background = `url(${n.image.url}) center/100% 100% no-repeat`;
      return el;
    }
    el = document.createElement('div'); el.className = 'ws-s';
    const h = n.dir === 'h', S = el.style;
    S.flexDirection = h ? 'row' : 'column';
    S.alignItems = n.align === 'center' ? 'center' : n.align === 'bottom' ? 'flex-end' : 'flex-start';
    if (n.spacing) S.gap = n.spacing + 'px';
    if (n.pad) S.padding = `${n.pad[0]}px ${n.pad[3]}px ${n.pad[2]}px ${n.pad[1]}px`;
    if (n.backgroundColor) S.background = n.backgroundColor.css;
    if (n.backgroundImage) S.background = `url(${n.backgroundImage.url}) center/100% 100% no-repeat`;
    if (n.cornerRadius) S.borderRadius = n.cornerRadius + 'px';
    const fw = n.size && n.size.width > 0, fh = n.size && n.size.height > 0;
    if (fw) S.width = n.size.width + 'px'; if (fh) S.height = n.size.height + 'px';
    S.flex = (fw || fh) ? '0 0 auto' : (hasMainSpacer(n) && parent && parent.dir === n.dir ? '1 1 auto' : '0 1 auto');
    if (hasMainSpacer(n) && parent && parent.dir !== n.dir) S.alignSelf = 'stretch';
    n.kids.forEach(k => el.appendChild(build(k, n)));
    return el;
  }
  function fit(root) {
    root.querySelectorAll('.ws-t').forEach(el => {
      const min = +el.dataset.min; if (!(min < 1)) return;
      const sp = el.firstChild, cw = el.clientWidth, w = sp.offsetWidth;
      if (cw > 0 && w > cw + 0.5) el.style.fontSize = (+el.dataset.fs * Math.max(min, cw / w)) + 'px';
    });
  }
  function render(widget, w, h) {
    const el = document.createElement('div'); el.className = 'ws-root';
    el.style.width = w + 'px'; el.style.height = h + 'px';
    el.style.background = widget.backgroundColor ? widget.backgroundColor.css : '#fff';
    const inner = build(widget, null); inner.style.width = '100%'; inner.style.height = '100%'; inner.style.justifyContent = 'center'; inner.style.alignItems = 'center';
    inner.style.flex = 'none'; el.appendChild(inner);
    el._fit = () => fit(el); return el;
  }
  setInterval(() => document.querySelectorAll('.ws-tm').forEach(e => { const t = dateText(e._date); if (e.firstChild.textContent !== t) e.firstChild.textContent = t; }), 500);

  /* ---------- overlays: Alert, UITable, present* ---------- */
  function overlay(fill) {
    return new Promise(res => {
      const ov = document.createElement('div'); ov.className = 'ov';
      const card = document.createElement('div'); card.className = 'ov-card'; ov.appendChild(card);
      const done = v => { ov.remove(); res(v); };
      fill(card, done); ov.addEventListener('mousedown', e => { if (e.target === ov && ov._dismiss) done(ov._dismiss()); });
      document.body.appendChild(ov); if (ov._after) ov._after(); card._ov = ov;
    });
  }
  class Alert {
    constructor() { this.title = ''; this.message = ''; this._a = []; this._c = null; }
    addAction(t) { this._a.push(t); } addCancelAction(t) { this._c = t; }
    presentAlert() {
      return overlay((card, done) => {
        card.innerHTML = '<h3></h3><p></p><div class="ov-btns"></div>';
        card.querySelector('h3').textContent = this.title; card.querySelector('p').textContent = this.message;
        const b = card.querySelector('.ov-btns');
        this._a.forEach((t, i) => { const x = document.createElement('button'); x.textContent = t; x.onclick = () => done(i); b.appendChild(x); });
        if (this._c != null) { const x = document.createElement('button'); x.textContent = this._c; x.className = 'sec'; x.onclick = () => done(-1); b.appendChild(x); }
      });
    }
  }
  class UITableRow {
    constructor() { this.height = 44; this.cells = []; this.isHeader = false; this.backgroundColor = null; }
    addText(title, sub) { const c = { title: title, sub: sub || '', widthWeight: 1, _al: 'left' }; c.rightAligned = () => { c._al = 'right'; }; c.leftAligned = () => { c._al = 'left'; }; c.centerAligned = () => { c._al = 'center'; }; this.cells.push(c); return c; }
  }
  class UITable {
    constructor() { this.rows = []; this.showSeparators = false; }
    addRow(r) { this.rows.push(r); }
    present() {
      return overlay((card, done) => {
        card.classList.add('ov-table');
        const x = document.createElement('button'); x.className = 'ov-x'; x.textContent = '\u00d7'; x.onclick = () => done(); card.appendChild(x);
        const box = document.createElement('div'); box.className = 'ut'; card.appendChild(box);
        this.rows.forEach(r => {
          const d = document.createElement('div'); d.className = 'ut-r' + (r.isHeader ? ' ut-h' : ''); d.style.minHeight = r.height + 'px';
          if (r.backgroundColor) d.style.background = r.backgroundColor.css;
          r.cells.forEach(c => {
            const e = document.createElement('div'); e.style.flex = `${c.widthWeight} 1 0`; e.style.textAlign = c._al;
            const t = document.createElement('div'); t.textContent = c.title; t.className = 'ut-t';
            if (c.titleFont) { t.style.fontSize = c.titleFont.size + 'px'; t.style.fontWeight = c.titleFont.weight; }
            if (c.titleColor) t.style.color = c.titleColor.css; e.appendChild(t);
            if (c.sub) { const s = document.createElement('div'); s.textContent = c.sub; s.className = 'ut-s'; if (c.subtitleColor) s.style.color = c.subtitleColor.css; e.appendChild(s); }
            d.appendChild(e);
          }); box.appendChild(d);
        });
      });
    }
  }
  function present(widget, fam) {
    const S = g.__ayyamDevice.sizes, W = fam === 'small' ? S[3] : S[0], H = fam === 'small' ? S[3] : fam === 'medium' ? S[1] : S[2];
    return overlay((card, done) => {
      card.classList.add('ov-widget');
      const x = document.createElement('button'); x.className = 'ov-x'; x.textContent = '\u00d7'; x.onclick = () => done(); card.appendChild(x);
      const w = render(widget, W, H); card.appendChild(w); requestAnimationFrame(() => w._fit());
      card._ov._dismiss = () => undefined;
    });
  }

  /* ---------- platform objects ---------- */
  function vfs() {
    const K = 'ayyam.fs.v1', load = () => { try { const o = JSON.parse(localStorage.getItem(K)); if (o && o.f) return o; } catch (e) {} return { f: {}, d: { '/Documents': 1 } }; };
    const save = o => localStorage.setItem(K, JSON.stringify(o)), norm = p => '/' + String(p).split('/').filter(Boolean).join('/');
    return {
      documentsDirectory: () => '/Documents', joinPath: (a, b) => norm(a + '/' + b),
      fileExists: p => { const o = load(); p = norm(p); return p in o.f || p in o.d; },
      createDirectory: p => { const o = load(); o.d[norm(p)] = 1; save(o); },
      listContents: d => { const o = load(); d = norm(d) + '/'; const s = new Set(); Object.keys(Object.assign({}, o.f, o.d)).forEach(k => { if (k.startsWith(d) && k.length > d.length) s.add(k.slice(d.length).split('/')[0]); }); return [...s]; },
      modificationDate: p => { const o = load(), f = o.f[norm(p)]; return f ? new Date(f.m) : null; },
      remove: p => { const o = load(); p = norm(p); delete o.f[p]; delete o.d[p]; save(o); },
      readString: p => { const o = load(), f = o.f[norm(p)]; if (!f) throw new Error('No such file'); return f.c; },
      writeString: (p, s) => { const o = load(); o.f[norm(p)] = { c: String(s), m: Date.now() }; save(o); }
    };
  }
  class SCRequest {
    constructor(url) { this.url = url; this.timeoutInterval = 60; this.headers = {}; this.method = 'GET'; }
    async loadJSON() {
      const ac = new AbortController(), t = setTimeout(() => ac.abort(), this.timeoutInterval * 1000);
      try { const r = await fetch(this.url, { headers: this.headers, signal: ac.signal }); if (!r.ok) throw new Error('HTTP ' + r.status); return await r.json(); }
      finally { clearTimeout(t); }
    }
  }
  class Timer {
    constructor() { this.timeInterval = 0; this.repeats = false; this._h = null; }
    schedule(cb) { this.invalidate(); this._h = (this.repeats ? setInterval : setTimeout)(cb, this.timeInterval); }
    invalidate() { if (this._h != null) { clearTimeout(this._h); clearInterval(this._h); this._h = null; } }
  }
  const noop = () => {};

  /* ---------- runtime factory ---------- */
  function create(o) {
    const out = { widget: null, completed: false };
    const sz = new Size(o.device.w, o.device.h);
    const Location = {
      setAccuracyToBest: noop, setAccuracyToNearestTenMeters: noop, setAccuracyToHundredMeters: noop, setAccuracyToKilometer: noop, setAccuracyToThreeKilometers: noop,
      current: () => new Promise((res, rej) => {
        if (!o.useGeo || !navigator.geolocation) return rej(new Error('location off'));
        navigator.geolocation.getCurrentPosition(p => res({ latitude: p.coords.latitude, longitude: p.coords.longitude, horizontalAccuracy: p.coords.accuracy }),
          e => rej(new Error(e.message || 'location denied')), { enableHighAccuracy: false, timeout: 7000, maximumAge: 60000 });
      }),
      reverseGeocode: async (lat, lon, locale) => {
        const lang = String(locale || 'en').split('_')[0];
        const j = await new SCRequest(`https://nominatim.openstreetmap.org/reverse?format=jsonv2&zoom=12&lat=${lat}&lon=${lon}&accept-language=${lang}`).loadJSON();
        const a = (j && j.address) || {};
        return [{ locality: a.city || a.town || a.village || a.suburb || a.hamlet || '', subAdministrativeArea: a.county || '', administrativeArea: a.state || '', country: a.country || '' }];
      }
    };
    const scope = {
      args: { widgetParameter: o.param }, config: { runsInWidget: o.mode === 'widget', widgetFamily: o.family },
      Script: { setWidget: w => { out.widget = w; }, complete: () => { out.completed = true; }, name: () => 'Ayyam' },
      Device: { screenSize: () => sz, isUsingDarkAppearance: () => !!o.dark },
      FileManager: { local: vfs, iCloud: () => { throw new Error('iCloud unavailable in browser'); } },
      Request: SCRequest, Timer, Location, Color, Font, Size, Rect, Point, Path, DrawContext, SFSymbol, ListWidget, Alert, UITable, UITableRow,
      Safari: { open: async url => { if (url === RERUN) o.onRerun(); else window.open(url, '_blank', 'noopener'); } },
      URLScheme: { forRunningScript: () => RERUN }
    };
    g.__ayyamDevice = { sizes: o.device.sizes };
    out.run = src => new Function('__S', 'with(__S){return (async function(){\n' + src + '\n})();}')(scope);
    return out;
  }
  g.AyyamRuntime = { create, render, svg, ICONS };
})(window);

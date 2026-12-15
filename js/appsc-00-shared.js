/* WhiskyBossPad appsc shared framework. Copyright (c) WhiskyBoss, All Rights Reserved. */
(function () {
  'use strict';
  if (typeof WBP === 'undefined') { globalThis.WBP = {}; }
  var S = {};
  S.clamp = function (v, a, b) { return Math.max(a, Math.min(b, v)); };
  S.lerp = function (a, b, t) { return a + (b - a) * t; };
  S.round = function (v, d) { var p = Math.pow(10, d || 0); return Math.round(v * p) / p; };
  S.deg2rad = function (d) { return d * Math.PI / 180; };
  S.rad2deg = function (r) { return r * 180 / Math.PI; };
  S.norm360 = function (d) { d = d % 360; return d < 0 ? d + 360 : d; };
  S.angDiff = function (a, b) { var d = S.norm360(a - b); return d > 180 ? d - 360 : d; };
  S.hash = function (str) {
    var h = 2166136261 >>> 0, i;
    str = String(str);
    for (i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619) >>> 0; }
    return h >>> 0;
  };
  S.rng = function (seed) {
    var a = (typeof seed === 'string' ? S.hash(seed) : (seed >>> 0)) || 123456789;
    return function () {
      a |= 0; a = a + 0x6D2B79F5 | 0;
      var t = Math.imul(a ^ a >>> 15, 1 | a);
      t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
  };
  S.pick = function (rng, arr) { return arr[Math.floor(rng() * arr.length) % arr.length]; };
  S.shuffle = function (rng, arr) {
    var a = arr.slice(), i, j, t;
    for (i = a.length - 1; i > 0; i--) { j = Math.floor(rng() * (i + 1)); t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  };
  S.uid = function (p) { return (p || 'id') + '-' + Date.now().toString(36) + '-' + Math.floor(Math.random() * 1e9).toString(36); };
  S.pad = function (n, w) { n = String(n); while (n.length < (w || 2)) n = '0' + n; return n; };
  S.fmtTime = function (sec) {
    sec = Math.max(0, Math.floor(sec || 0));
    var h = Math.floor(sec / 3600), m = Math.floor(sec % 3600 / 60), s = sec % 60;
    return h > 0 ? h + ':' + S.pad(m) + ':' + S.pad(s) : m + ':' + S.pad(s);
  };
  S.fmtClock = function (ts) {
    var d = new Date(ts || Date.now());
    return S.pad(d.getHours()) + ':' + S.pad(d.getMinutes());
  };
  S.fmtDate = function (ts) {
    var d = new Date(ts || Date.now());
    return d.getFullYear() + '/' + S.pad(d.getMonth() + 1) + '/' + S.pad(d.getDate());
  };
  S.fmtDateTime = function (ts) { return S.fmtDate(ts) + ' ' + S.fmtClock(ts); };
  S.relTime = function (ts, now) {
    var diff = ((now || Date.now()) - ts) / 1000;
    if (diff < 60) return '剛剛';
    if (diff < 3600) return Math.floor(diff / 60) + ' 分鐘前';
    if (diff < 86400) return Math.floor(diff / 3600) + ' 小時前';
    if (diff < 86400 * 30) return Math.floor(diff / 86400) + ' 天前';
    return S.fmtDate(ts);
  };
  S.fmtNum = function (v, d) {
    if (!isFinite(v)) return '—';
    return Number(v).toLocaleString('en-US', { minimumFractionDigits: d || 0, maximumFractionDigits: d || 0 });
  };
  S.fmtMoney = function (v, cur) {
    var sign = v < 0 ? '-' : '';
    return sign + (cur || '$') + S.fmtNum(Math.abs(v), 2);
  };
  S.fmtPct = function (v, d) { return (v >= 0 ? '+' : '') + Number(v).toFixed(d == null ? 2 : d) + '%'; };
  S.esc = function (s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  };
  S.debounce = function (fn, ms) {
    var t = null;
    return function () {
      var args = arguments, self = this;
      clearTimeout(t);
      t = setTimeout(function () { fn.apply(self, args); }, ms || 200);
    };
  };
  S.throttle = function (fn, ms) {
    var last = 0, timer = null;
    return function () {
      var now = Date.now(), args = arguments, self = this;
      if (now - last >= ms) { last = now; fn.apply(self, args); }
      else if (!timer) timer = setTimeout(function () { timer = null; last = Date.now(); fn.apply(self, args); }, ms - (now - last));
    };
  };
  S.levenshtein = function (a, b) {
    a = String(a); b = String(b);
    var m = a.length, n = b.length, dp = [], i, j;
    for (i = 0; i <= m; i++) { dp[i] = [i]; }
    for (j = 0; j <= n; j++) dp[0][j] = j;
    for (i = 1; i <= m; i++) for (j = 1; j <= n; j++) {
      dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    }
    return dp[m][n];
  };
  S.mean = function (a) { return a.length ? a.reduce(function (x, y) { return x + y; }, 0) / a.length : 0; };
  S.median = function (a) {
    if (!a.length) return 0;
    var s = a.slice().sort(function (x, y) { return x - y; }), m = Math.floor(s.length / 2);
    return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2;
  };
  S.stdev = function (a) {
    if (a.length < 2) return 0;
    var mu = S.mean(a);
    return Math.sqrt(S.mean(a.map(function (x) { return (x - mu) * (x - mu); })));
  };
  S.min = function (a) { return a.length ? Math.min.apply(null, a) : 0; };
  S.max = function (a) { return a.length ? Math.max.apply(null, a) : 0; };
  S.sum = function (a) { return a.reduce(function (x, y) { return x + y; }, 0); };
  S.groupBy = function (arr, fn) {
    var out = {};
    arr.forEach(function (x) { var k = fn(x); (out[k] = out[k] || []).push(x); });
    return out;
  };
  S.sortBy = function (arr, fn, dir) {
    return arr.slice().sort(function (a, b) {
      var x = fn(a), y = fn(b);
      return (x < y ? -1 : x > y ? 1 : 0) * (dir === -1 ? -1 : 1);
    });
  };
  S.unique = function (arr) {
    var seen = {}, out = [];
    arr.forEach(function (x) { if (!seen[x]) { seen[x] = 1; out.push(x); } });
    return out;
  };
  S.storage = function (ctx, app) {
    var mem = {};
    return {
      get: function (key, def) {
        var k = 'appsc:' + app + ':' + key;
        try {
          if (ctx && ctx.storage && ctx.storage.get) {
            var v = ctx.storage.get(k, undefined);
            return v === undefined || v === null ? def : v;
          }
        } catch (e) { /* fall through */ }
        return k in mem ? mem[k] : def;
      },
      set: function (key, val) {
        var k = 'appsc:' + app + ':' + key;
        mem[k] = val;
        try { if (ctx && ctx.storage && ctx.storage.set) ctx.storage.set(k, val); } catch (e) { /* ignore */ }
        return val;
      },
      remove: function (key) {
        var k = 'appsc:' + app + ':' + key;
        delete mem[k];
        try { if (ctx && ctx.storage && ctx.storage.set) ctx.storage.set(k, null); } catch (e) { /* ignore */ }
      }
    };
  };
  /* ---------- DOM helpers (only called from open(), never at load) ---------- */
  S.h = function (tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  };
  S.add = function (parent) {
    for (var i = 1; i < arguments.length; i++) if (arguments[i]) parent.appendChild(arguments[i]);
    return parent;
  };
  S.clear = function (e) { while (e && e.firstChild) e.removeChild(e.firstChild); return e; };
  S.btn = function (label, fn, cls) {
    var b = S.h('button', 'ac-btn ' + (cls || ''), label);
    b.type = 'button';
    if (fn) b.addEventListener('click', fn);
    return b;
  };
  S.iconBtn = function (icon, title, fn, cls) {
    var b = S.btn(icon, fn, 'ac-icon-btn ' + (cls || ''));
    b.title = title || icon;
    b.setAttribute('aria-label', title || icon);
    return b;
  };
  S.input = function (placeholder, value, cls) {
    var i = S.h('input', 'ac-input ' + (cls || ''));
    i.type = 'text'; i.placeholder = placeholder || '';
    if (value != null) i.value = value;
    return i;
  };
  S.searchInput = function (placeholder, fn) {
    var wrap = S.h('div', 'ac-search');
    var icon = S.h('span', 'ac-search-icon', '⌕');
    var i = S.input(placeholder || '搜尋', '', 'ac-search-input');
    i.addEventListener('input', S.debounce(function () { fn(i.value.trim()); }, 120));
    S.add(wrap, icon, i);
    wrap.input = i;
    return wrap;
  };
  S.select = function (options, value, fn, cls) {
    var s = S.h('select', 'ac-select ' + (cls || ''));
    options.forEach(function (o) {
      var opt = document.createElement('option');
      if (typeof o === 'object') { opt.value = o.value; opt.textContent = o.label; }
      else { opt.value = o; opt.textContent = o; }
      s.appendChild(opt);
    });
    if (value != null) s.value = value;
    if (fn) s.addEventListener('change', function () { fn(s.value); });
    return s;
  };
  S.range = function (min, max, step, value, fn, cls) {
    var r = S.h('input', 'ac-range ' + (cls || ''));
    r.type = 'range'; r.min = min; r.max = max; r.step = step; r.value = value;
    if (fn) r.addEventListener('input', function () { fn(parseFloat(r.value)); });
    return r;
  };
  S.toggle = function (label, value, fn) {
    var wrap = S.h('label', 'ac-toggle-row');
    var text = S.h('span', 'ac-toggle-label', label);
    var sw = S.h('button', 'ac-switch' + (value ? ' ac-on' : ''));
    sw.type = 'button';
    sw.setAttribute('role', 'switch');
    sw.setAttribute('aria-checked', value ? 'true' : 'false');
    var knob = S.h('span', 'ac-switch-knob');
    sw.appendChild(knob);
    var state = !!value;
    sw.addEventListener('click', function () {
      state = !state;
      sw.classList.toggle('ac-on', state);
      sw.setAttribute('aria-checked', state ? 'true' : 'false');
      if (fn) fn(state);
    });
    S.add(wrap, text, sw);
    wrap.getValue = function () { return state; };
    wrap.setValue = function (v) {
      state = !!v;
      sw.classList.toggle('ac-on', state);
      sw.setAttribute('aria-checked', state ? 'true' : 'false');
    };
    return wrap;
  };
  S.field = function (label, control, hint) {
    var f = S.h('div', 'ac-field');
    S.add(f, S.h('label', 'ac-field-label', label), control);
    if (hint) f.appendChild(S.h('div', 'ac-field-hint', hint));
    return f;
  };
  S.chip = function (label, fn, active) {
    var c = S.btn(label, fn, 'ac-chip' + (active ? ' ac-chip-active' : ''));
    return c;
  };
  S.badge = function (text, cls) { return S.h('span', 'ac-badge ' + (cls || ''), text); };
  S.empty = function (icon, title, sub) {
    var e = S.h('div', 'ac-empty');
    S.add(e, S.h('div', 'ac-empty-icon', icon || '○'), S.h('div', 'ac-empty-title', title || '尚無內容'));
    if (sub) e.appendChild(S.h('div', 'ac-empty-sub', sub));
    return e;
  };
  S.card = function (cls) { return S.h('div', 'ac-card ' + (cls || '')); };
  S.sectionTitle = function (text, action) {
    var row = S.h('div', 'ac-section-head');
    row.appendChild(S.h('h3', 'ac-section-title', text));
    if (action) row.appendChild(action);
    return row;
  };
  S.kv = function (k, v, cls) {
    var row = S.h('div', 'ac-kv ' + (cls || ''));
    S.add(row, S.h('span', 'ac-kv-k', k), S.h('span', 'ac-kv-v', v));
    return row;
  };
  S.stat = function (label, value, sub, cls) {
    var e = S.h('div', 'ac-stat ' + (cls || ''));
    S.add(e, S.h('div', 'ac-stat-value', value), S.h('div', 'ac-stat-label', label));
    if (sub) e.appendChild(S.h('div', 'ac-stat-sub', sub));
    return e;
  };
  S.progress = function (ratio, cls) {
    var outer = S.h('div', 'ac-progress ' + (cls || ''));
    var inner = S.h('div', 'ac-progress-fill');
    inner.style.width = (S.clamp(ratio, 0, 1) * 100).toFixed(1) + '%';
    outer.appendChild(inner);
    outer.setRatio = function (r) { inner.style.width = (S.clamp(r, 0, 1) * 100).toFixed(1) + '%'; };
    return outer;
  };
  S.tabs = function (items, active, fn) {
    var bar = S.h('div', 'ac-tabs');
    items.forEach(function (it) {
      var id = typeof it === 'object' ? it.id : it;
      var label = typeof it === 'object' ? it.label : it;
      var b = S.btn(label, function () {
        Array.prototype.forEach.call(bar.children, function (c) { c.classList.remove('ac-tab-active'); });
        b.classList.add('ac-tab-active');
        fn(id);
      }, 'ac-tab' + (id === active ? ' ac-tab-active' : ''));
      b.dataset.tab = id;
      bar.appendChild(b);
    });
    return bar;
  };
  S.segmented = function (items, active, fn) {
    var bar = S.h('div', 'ac-segmented');
    items.forEach(function (it) {
      var id = typeof it === 'object' ? it.id : it;
      var label = typeof it === 'object' ? it.label : it;
      var b = S.btn(label, function () {
        Array.prototype.forEach.call(bar.children, function (c) { c.classList.remove('ac-seg-active'); });
        b.classList.add('ac-seg-active');
        fn(id);
      }, 'ac-seg' + (id === active ? ' ac-seg-active' : ''));
      bar.appendChild(b);
    });
    return bar;
  };
  S.layout = function (appCls) {
    var root = S.h('div', 'ac-app ' + (appCls || ''));
    var side = S.h('aside', 'ac-sidebar');
    var main = S.h('section', 'ac-main');
    S.add(root, side, main);
    return { root: root, side: side, main: main };
  };
  S.header = function (title, sub, actions) {
    var head = S.h('div', 'ac-header');
    var left = S.h('div', 'ac-header-left');
    S.add(left, S.h('h2', 'ac-header-title', title));
    if (sub) left.appendChild(S.h('div', 'ac-header-sub', sub));
    head.appendChild(left);
    if (actions) {
      var right = S.h('div', 'ac-header-actions');
      (Array.isArray(actions) ? actions : [actions]).forEach(function (a) { if (a) right.appendChild(a); });
      head.appendChild(right);
    }
    return head;
  };
  S.listItem = function (opts) {
    var item = S.h('button', 'ac-list-item' + (opts.active ? ' ac-list-active' : ''));
    item.type = 'button';
    if (opts.icon) item.appendChild(S.h('span', 'ac-list-icon', opts.icon));
    if (opts.avatar) {
      var av = S.h('span', 'ac-avatar', opts.avatar);
      if (opts.hue != null) av.style.background = 'hsl(' + opts.hue + ',65%,55%)';
      item.appendChild(av);
    }
    var body = S.h('span', 'ac-list-body');
    S.add(body, S.h('span', 'ac-list-title', opts.title || ''));
    if (opts.sub) body.appendChild(S.h('span', 'ac-list-sub', opts.sub));
    item.appendChild(body);
    if (opts.meta) item.appendChild(S.h('span', 'ac-list-meta', opts.meta));
    if (opts.badge) item.appendChild(S.badge(opts.badge, opts.badgeCls));
    if (opts.onClick) item.addEventListener('click', opts.onClick);
    return item;
  };
  S.modal = function (host, title, build) {
    var overlay = S.h('div', 'ac-modal-overlay');
    var box = S.h('div', 'ac-modal');
    var head = S.h('div', 'ac-modal-head');
    var closeBtn = S.iconBtn('✕', '關閉', function () { close(); });
    S.add(head, S.h('h3', 'ac-modal-title', title), closeBtn);
    var body = S.h('div', 'ac-modal-body');
    S.add(box, head, body);
    overlay.appendChild(box);
    overlay.addEventListener('click', function (e) { if (e.target === overlay) close(); });
    function close() { if (overlay.parentNode) overlay.parentNode.removeChild(overlay); }
    var result = build(body, close);
    host.appendChild(overlay);
    return { overlay: overlay, body: body, close: close, result: result };
  };
  S.toast = function (host, text, ms) {
    var t = S.h('div', 'ac-toast', text);
    host.appendChild(t);
    setTimeout(function () {
      t.classList.add('ac-toast-out');
      setTimeout(function () { if (t.parentNode) t.parentNode.removeChild(t); }, 300);
    }, ms || 2200);
    return t;
  };
  S.confirm = function (host, title, message, okLabel, fn) {
    S.modal(host, title, function (body, close) {
      body.appendChild(S.h('p', 'ac-modal-text', message));
      var row = S.h('div', 'ac-btn-row');
      S.add(row,
        S.btn('取消', close, 'ac-btn-ghost'),
        S.btn(okLabel || '確定', function () { close(); fn(); }, 'ac-btn-danger'));
      body.appendChild(row);
    });
  };
  S.prompt = function (host, title, label, value, fn) {
    S.modal(host, title, function (body, close) {
      var input = S.input(label, value || '');
      body.appendChild(S.field(label, input));
      var row = S.h('div', 'ac-btn-row');
      S.add(row,
        S.btn('取消', close, 'ac-btn-ghost'),
        S.btn('儲存', function () { var v = input.value.trim(); close(); if (v) fn(v); }, 'ac-btn-primary'));
      body.appendChild(row);
      setTimeout(function () { input.focus(); input.select(); }, 50);
      input.addEventListener('keydown', function (e) {
        if (e.key === 'Enter') { var v = input.value.trim(); close(); if (v) fn(v); }
      });
    });
  };
  S.avatarEl = function (initials, hue, size) {
    var a = S.h('span', 'ac-avatar', initials || '?');
    a.style.background = 'linear-gradient(135deg,hsl(' + (hue || 210) + ',70%,55%),hsl(' + ((hue || 210) + 50) + ',70%,42%))';
    if (size) { a.style.width = size + 'px'; a.style.height = size + 'px'; a.style.fontSize = Math.round(size * 0.38) + 'px'; }
    return a;
  };
  S.initials = function (name) {
    var parts = String(name || '?').trim().split(/\s+/);
    if (/[\u4e00-\u9fff]/.test(name)) return String(name).slice(-2);
    return parts.map(function (p) { return p[0]; }).join('').slice(0, 2).toUpperCase();
  };
  S.fitCanvas = function (canvas, w, h) {
    var dpr = (typeof window !== 'undefined' && window.devicePixelRatio) || 1;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    canvas.style.width = w + 'px';
    canvas.style.height = h + 'px';
    var ctx = canvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return ctx;
  };
  S.canvasSize = function (canvas, fallbackW, fallbackH) {
    var r = canvas.parentNode ? canvas.parentNode.getBoundingClientRect() : null;
    var w = r && r.width > 40 ? r.width : (fallbackW || 640);
    var h = r && r.height > 40 ? r.height : (fallbackH || 400);
    return { w: Math.floor(w), h: Math.floor(h) };
  };
  S.roundRect = function (ctx, x, y, w, h, r) {
    r = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  };
  S.download = function (filename, content, type) {
    try {
      var blob = content instanceof Blob ? content : new Blob([content], { type: type || 'text/plain;charset=utf-8' });
      var url = URL.createObjectURL(blob);
      var a = document.createElement('a');
      a.href = url; a.download = filename;
      document.body.appendChild(a); a.click();
      setTimeout(function () { URL.revokeObjectURL(url); a.remove(); }, 400);
      return true;
    } catch (e) { return false; }
  };
  S.copyText = function (text) {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) { navigator.clipboard.writeText(text); return true; }
    } catch (e) { /* ignore */ }
    return false;
  };
  S.speak = function (text, lang, rate) {
    try {
      if (typeof speechSynthesis === 'undefined') return false;
      speechSynthesis.cancel();
      var u = new SpeechSynthesisUtterance(text);
      u.lang = lang || 'en-US';
      u.rate = rate || 0.95;
      speechSynthesis.speak(u);
      return true;
    } catch (e) { return false; }
  };
  /* ---------- audio helpers ---------- */
  var audioCtx = null;
  S.audio = function () {
    if (audioCtx) { if (audioCtx.resume) audioCtx.resume(); return audioCtx; }
    var AC = typeof window !== 'undefined' && (window.AudioContext || window.webkitAudioContext);
    if (!AC) return null;
    audioCtx = new AC();
    return audioCtx;
  };
  S.tone = function (freq, dur, opts) {
    opts = opts || {};
    var ctx = S.audio();
    if (!ctx) return null;
    var t0 = ctx.currentTime + (opts.delay || 0);
    var osc = ctx.createOscillator();
    var gain = ctx.createGain();
    osc.type = opts.type || 'sine';
    osc.frequency.setValueAtTime(freq, t0);
    if (opts.slideTo) osc.frequency.exponentialRampToValueAtTime(Math.max(20, opts.slideTo), t0 + dur);
    var vol = opts.volume == null ? 0.18 : opts.volume;
    gain.gain.setValueAtTime(0.0001, t0);
    gain.gain.exponentialRampToValueAtTime(Math.max(0.0002, vol), t0 + Math.min(0.03, dur * 0.2));
    gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    var dest = opts.destination || ctx.destination;
    if (opts.filterFreq) {
      var f = ctx.createBiquadFilter();
      f.type = opts.filterType || 'lowpass';
      f.frequency.value = opts.filterFreq;
      osc.connect(f); f.connect(gain);
    } else osc.connect(gain);
    gain.connect(dest);
    osc.start(t0); osc.stop(t0 + dur + 0.05);
    return { osc: osc, gain: gain, stop: function () { try { osc.stop(); } catch (e) { /* ignore */ } } };
  };
  S.chord = function (freqs, dur, opts) {
    opts = opts || {};
    return freqs.map(function (f, i) {
      return S.tone(f, dur, { type: opts.type || 'triangle', volume: (opts.volume || 0.12) / Math.sqrt(freqs.length), delay: (opts.delay || 0) + i * (opts.strum || 0), filterFreq: opts.filterFreq });
    });
  };
  S.noise = function (dur, opts) {
    opts = opts || {};
    var ctx = S.audio();
    if (!ctx) return null;
    var len = Math.floor(ctx.sampleRate * dur);
    var buf = ctx.createBuffer(1, len, ctx.sampleRate);
    var data = buf.getChannelData(0);
    var rng = S.rng(opts.seed || 'noise');
    var last = 0;
    for (var i = 0; i < len; i++) {
      var white = rng() * 2 - 1;
      last = last * (opts.smooth || 0.7) + white * (1 - (opts.smooth || 0.7));
      data[i] = last * (opts.volume || 0.2);
    }
    var src = ctx.createBufferSource();
    src.buffer = buf;
    var gain = ctx.createGain();
    gain.gain.value = 1;
    if (opts.filterFreq) {
      var f = ctx.createBiquadFilter();
      f.type = opts.filterType || 'bandpass';
      f.frequency.value = opts.filterFreq;
      f.Q.value = opts.q || 0.8;
      src.connect(f); f.connect(gain);
    } else src.connect(gain);
    gain.connect(opts.destination || ctx.destination);
    src.start(ctx.currentTime + (opts.delay || 0));
    return src;
  };
  S.noteFreq = function (midi) { return 440 * Math.pow(2, (midi - 69) / 12); };
  S.NOTE_NAMES = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
  S.noteName = function (midi) { return S.NOTE_NAMES[((midi % 12) + 12) % 12] + (Math.floor(midi / 12) - 1); };
  S.melody = function (notes, stepDur, opts) {
    opts = opts || {};
    var handles = [];
    notes.forEach(function (n, i) {
      if (n == null || n === 0) return;
      var freq = typeof n === 'number' && n > 20 ? n : S.noteFreq(n);
      handles.push(S.tone(freq, stepDur * (opts.legato || 0.92), {
        type: opts.type || 'sine', volume: opts.volume || 0.16,
        delay: (opts.delay || 0) + i * stepDur, filterFreq: opts.filterFreq
      }));
    });
    return handles;
  };
  /* ---------- chart helpers ---------- */
  S.drawAxes = function (ctx, w, h, pad, min, max, fmt) {
    ctx.save();
    ctx.strokeStyle = 'rgba(128,140,160,0.25)';
    ctx.fillStyle = 'rgba(140,150,170,0.95)';
    ctx.font = '11px system-ui, sans-serif';
    ctx.lineWidth = 1;
    for (var i = 0; i <= 4; i++) {
      var y = pad.t + (h - pad.t - pad.b) * i / 4;
      var v = max - (max - min) * i / 4;
      ctx.beginPath(); ctx.moveTo(pad.l, y); ctx.lineTo(w - pad.r, y); ctx.stroke();
      ctx.textAlign = 'right';
      ctx.fillText(fmt ? fmt(v) : v.toFixed(1), pad.l - 6, y + 4);
    }
    ctx.restore();
  };
  S.drawLine = function (ctx, pts, color, width, fill) {
    if (pts.length < 2) return;
    ctx.save();
    if (fill) {
      ctx.beginPath();
      ctx.moveTo(pts[0].x, pts[0].y);
      pts.forEach(function (p) { ctx.lineTo(p.x, p.y); });
      ctx.lineTo(pts[pts.length - 1].x, fill.baseY);
      ctx.lineTo(pts[0].x, fill.baseY);
      ctx.closePath();
      ctx.fillStyle = fill.color;
      ctx.fill();
    }
    ctx.beginPath();
    ctx.moveTo(pts[0].x, pts[0].y);
    pts.forEach(function (p) { ctx.lineTo(p.x, p.y); });
    ctx.strokeStyle = color;
    ctx.lineWidth = width || 2;
    ctx.lineJoin = 'round';
    ctx.stroke();
    ctx.restore();
  };
  S.sparkline = function (canvas, values, color, w, h) {
    w = w || 120; h = h || 36;
    var ctx = S.fitCanvas(canvas, w, h);
    if (!values.length) return;
    var min = S.min(values), max = S.max(values), span = max - min || 1;
    var pts = values.map(function (v, i) {
      return { x: 2 + (w - 4) * i / Math.max(1, values.length - 1), y: 3 + (h - 6) * (1 - (v - min) / span) };
    });
    S.drawLine(ctx, pts, color || '#34c759', 1.8, { baseY: h - 2, color: (color || '#34c759') + '22' });
  };
  S.waveform = function (canvas, peaks, opts) {
    opts = opts || {};
    var w = opts.w || 560, h = opts.h || 90;
    var ctx = S.fitCanvas(canvas, w, h);
    ctx.clearRect(0, 0, w, h);
    var n = peaks.length, bw = w / Math.max(1, n);
    var progress = opts.progress == null ? -1 : opts.progress;
    for (var i = 0; i < n; i++) {
      var amp = S.clamp(Math.abs(peaks[i]), 0.02, 1);
      var bh = amp * (h - 8);
      var played = progress >= 0 && i / n <= progress;
      ctx.fillStyle = played ? (opts.playedColor || '#ff9500') : (opts.color || 'rgba(150,160,180,0.75)');
      var x = i * bw;
      S.roundRect(ctx, x + bw * 0.18, (h - bh) / 2, Math.max(1.5, bw * 0.64), bh, 2);
      ctx.fill();
    }
    if (progress >= 0) {
      ctx.fillStyle = opts.playedColor || '#ff9500';
      ctx.fillRect(progress * w - 1, 2, 2, h - 4);
    }
  };
  S.genPeaks = function (seed, count, shape) {
    var rng = S.rng(seed), peaks = [], env = 0.5, i;
    for (i = 0; i < count; i++) {
      var t = i / count;
      var target = 0.35 + 0.55 * Math.abs(Math.sin(t * Math.PI * (shape || 5) + rng()));
      env = env * 0.72 + target * 0.28;
      var pause = rng() < 0.06 ? 0.12 : 1;
      peaks.push(S.clamp(env * (0.45 + rng() * 0.85) * pause, 0.03, 1));
    }
    return peaks;
  };
  S.register = function (def) {
    if (typeof WBP !== 'undefined' && WBP.registerApp) WBP.registerApp(def);
  };
  S.ctxNotify = function (ctx, title, body) {
    try { if (ctx && ctx.notify) ctx.notify(title, body); } catch (e) { /* ignore */ }
  };
  WBP.AppsCShared = S;
})();

/* WhiskyBossPad appsa common — Copyright (c) WhiskyBoss, All Rights Reserved. */
(function (g) {
  'use strict';
  g.WBP = g.WBP || {};
  var WBP = g.WBP;

  /* ---------- seeded RNG (mulberry32) ---------- */
  function rng(seed) {
    var a = (seed >>> 0) || 1;
    return function () {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function hashStr(s) {
    var h = 2166136261;
    s = String(s);
    for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
    return h >>> 0;
  }
  function pick(rand, arr) { return arr[Math.floor(rand() * arr.length) % arr.length]; }
  function clamp(v, lo, hi) { return v < lo ? lo : (v > hi ? hi : v); }
  function lerp(a, b, t) { return a + (b - a) * t; }
  function pad2(n) { return (n < 10 ? '0' : '') + n; }
  function uid(prefix) {
    return (prefix || 'id') + '-' + Date.now().toString(36) + '-' +
      Math.floor(Math.random() * 1e9).toString(36);
  }
  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }
  function debounce(fn, ms) {
    var t = null;
    return function () {
      var args = arguments, self = this;
      clearTimeout(t);
      t = setTimeout(function () { fn.apply(self, args); }, ms || 200);
    };
  }
  function throttle(fn, ms) {
    var last = 0, timer = null;
    return function () {
      var now = Date.now(), args = arguments, self = this;
      if (now - last >= ms) { last = now; fn.apply(self, args); }
      else {
        clearTimeout(timer);
        timer = setTimeout(function () { last = Date.now(); fn.apply(self, args); }, ms - (now - last));
      }
    };
  }

  /* ---------- dates ---------- */
  var WEEKDAYS_ZH = ['日', '一', '二', '三', '四', '五', '六'];
  var WEEKDAYS_EN = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  var MONTHS_EN = ['January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'];
  function fmtDate(d) {
    return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate());
  }
  function fmtTime(d, withSec) {
    var s = pad2(d.getHours()) + ':' + pad2(d.getMinutes());
    return withSec ? s + ':' + pad2(d.getSeconds()) : s;
  }
  function fmtDateZh(d) {
    return d.getFullYear() + '年' + (d.getMonth() + 1) + '月' + d.getDate() +
      '日（週' + WEEKDAYS_ZH[d.getDay()] + '）';
  }
  function parseDate(s) {
    var m = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(s || ''));
    if (!m) return null;
    return new Date(+m[1], +m[2] - 1, +m[3]);
  }
  function addDays(d, n) {
    var x = new Date(d.getFullYear(), d.getMonth(), d.getDate());
    x.setDate(x.getDate() + n);
    return x;
  }
  function addMonths(d, n) {
    var x = new Date(d.getFullYear(), d.getMonth() + n, 1);
    var last = daysInMonth(x.getFullYear(), x.getMonth());
    x.setDate(Math.min(d.getDate(), last));
    return x;
  }
  function daysInMonth(y, m) { return new Date(y, m + 1, 0).getDate(); }
  function isLeap(y) { return (y % 4 === 0 && y % 100 !== 0) || y % 400 === 0; }
  function dayOfYear(d) {
    var start = new Date(d.getFullYear(), 0, 0);
    return Math.floor((d - start) / 86400000);
  }
  function sameDay(a, b) {
    return a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() &&
      a.getDate() === b.getDate();
  }
  function startOfWeek(d, weekStart) {
    var ws = weekStart || 0;
    var diff = (d.getDay() - ws + 7) % 7;
    return addDays(d, -diff);
  }
  function relativeDay(d, now) {
    now = now || new Date();
    var a = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    var b = new Date(d.getFullYear(), d.getMonth(), d.getDate());
    var diff = Math.round((b - a) / 86400000);
    if (diff === 0) return '今天';
    if (diff === 1) return '明天';
    if (diff === -1) return '昨天';
    if (diff > 1 && diff < 7) return diff + ' 天後';
    if (diff < -1 && diff > -7) return (-diff) + ' 天前';
    return fmtDate(d);
  }
  function relativeTime(ts, now) {
    now = now || Date.now();
    var diff = Math.floor((now - ts) / 1000);
    if (diff < 60) return '剛剛';
    if (diff < 3600) return Math.floor(diff / 60) + ' 分鐘前';
    if (diff < 86400) return Math.floor(diff / 3600) + ' 小時前';
    if (diff < 86400 * 30) return Math.floor(diff / 86400) + ' 天前';
    return fmtDate(new Date(ts));
  }
  function durationText(sec) {
    sec = Math.max(0, Math.round(sec));
    var h = Math.floor(sec / 3600), m = Math.floor((sec % 3600) / 60), s = sec % 60;
    if (h > 0) return h + ':' + pad2(m) + ':' + pad2(s);
    return pad2(m) + ':' + pad2(s);
  }
  function durationZh(sec) {
    sec = Math.max(0, Math.round(sec));
    var h = Math.floor(sec / 3600), m = Math.floor((sec % 3600) / 60), s = sec % 60;
    var parts = [];
    if (h) parts.push(h + ' 小時');
    if (m) parts.push(m + ' 分');
    if (s || !parts.length) parts.push(s + ' 秒');
    return parts.join(' ');
  }

  /* ---------- storage wrapper (ctx.storage or WBP.storage or memory) ---------- */
  var memStore = {};
  function store(ctx) {
    var s = (ctx && ctx.storage) || WBP.storage || null;
    return {
      get: function (key, def) {
        try {
          if (s && typeof s.get === 'function') {
            var v = s.get('appsa:' + key, undefined);
            return v === undefined || v === null ? def : v;
          }
        } catch (e) { /* fall through */ }
        return key in memStore ? memStore[key] : def;
      },
      set: function (key, val) {
        memStore[key] = val;
        try { if (s && typeof s.set === 'function') s.set('appsa:' + key, val); } catch (e) { /* quota */ }
      },
      remove: function (key) {
        delete memStore[key];
        try {
          if (s && typeof s.remove === 'function') s.remove('appsa:' + key);
          else if (s && typeof s.set === 'function') s.set('appsa:' + key, null);
        } catch (e) { /* ignore */ }
      }
    };
  }
  function notify(ctx, title, body) {
    try {
      if (ctx && typeof ctx.notify === 'function') ctx.notify(title, body);
      else if (typeof WBP.notify === 'function') WBP.notify(title, body);
    } catch (e) { /* ignore */ }
  }
  function busEmit(ctx, topic, payload) {
    try {
      var bus = (ctx && ctx.bus) || WBP.bus;
      if (bus && typeof bus.emit === 'function') bus.emit(topic, payload);
    } catch (e) { /* ignore */ }
  }

  /* ---------- DOM helpers ---------- */
  function el(tag, cls, text) {
    if (WBP.ui && typeof WBP.ui.el === 'function' && tag !== 'canvas') {
      var n = WBP.ui.el(tag, cls, text);
      if (n && n.nodeType === 1) return n;
    }
    var node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text != null) node.textContent = text;
    return node;
  }
  function btn(label, cls, fn) {
    var b = el('button', 'wbp-a-btn ' + (cls || ''), label);
    b.type = 'button';
    if (fn) b.addEventListener('click', fn);
    return b;
  }
  function iconBtn(icon, title, fn) {
    var b = btn(icon, 'wbp-a-iconbtn', fn);
    b.title = title || '';
    b.setAttribute('aria-label', title || icon);
    return b;
  }
  function clear(node) { while (node && node.firstChild) node.removeChild(node.firstChild); }
  function appShell(elRoot, cls, title, subtitle) {
    clear(elRoot);
    var root = el('div', 'wbp-a-app ' + (cls || ''));
    var head = el('div', 'wbp-a-head');
    var titles = el('div', 'wbp-a-titles');
    titles.appendChild(el('div', 'wbp-a-title', title));
    if (subtitle) titles.appendChild(el('div', 'wbp-a-subtitle', subtitle));
    head.appendChild(titles);
    var tools = el('div', 'wbp-a-tools');
    head.appendChild(tools);
    var body = el('div', 'wbp-a-body');
    root.appendChild(head);
    root.appendChild(body);
    elRoot.appendChild(root);
    return { root: root, head: head, tools: tools, body: body, titles: titles };
  }
  function searchBox(placeholder, onInput) {
    var wrap = el('div', 'wbp-a-search');
    wrap.appendChild(el('span', 'wbp-a-search-icon', '🔍'));
    var input = el('input', 'wbp-a-search-input');
    input.type = 'search';
    input.placeholder = placeholder || '搜尋';
    input.addEventListener('input', debounce(function () { onInput(input.value); }, 160));
    wrap.appendChild(input);
    var clearBtn = iconBtn('✕', '清除', function () { input.value = ''; onInput(''); input.focus(); });
    wrap.appendChild(clearBtn);
    wrap.input = input;
    return wrap;
  }
  function segmented(options, value, onChange) {
    var wrap = el('div', 'wbp-a-seg');
    var buttons = {};
    options.forEach(function (opt) {
      var b = btn(opt.label, 'wbp-a-seg-btn' + (opt.value === value ? ' active' : ''), function () {
        Object.keys(buttons).forEach(function (k) { buttons[k].classList.remove('active'); });
        b.classList.add('active');
        onChange(opt.value);
      });
      buttons[opt.value] = b;
      wrap.appendChild(b);
    });
    wrap.setValue = function (v) {
      Object.keys(buttons).forEach(function (k) {
        buttons[k].classList.toggle('active', k === String(v));
      });
    };
    return wrap;
  }
  function chip(label, active, fn) {
    return btn(label, 'wbp-a-chip' + (active ? ' active' : ''), fn);
  }
  function toggle(label, value, onChange) {
    var wrap = el('label', 'wbp-a-toggle');
    wrap.appendChild(el('span', 'wbp-a-toggle-label', label));
    var input = el('input', 'wbp-a-toggle-input');
    input.type = 'checkbox';
    input.checked = !!value;
    input.addEventListener('change', function () { onChange(input.checked); });
    wrap.appendChild(input);
    wrap.appendChild(el('span', 'wbp-a-toggle-track'));
    wrap.input = input;
    return wrap;
  }
  function slider(label, min, max, value, step, onInput, fmt) {
    var wrap = el('div', 'wbp-a-slider');
    var lab = el('label', 'wbp-a-slider-label', label);
    var val = el('span', 'wbp-a-slider-value', fmt ? fmt(value) : String(value));
    lab.appendChild(val);
    var input = el('input', 'wbp-a-slider-input');
    input.type = 'range'; input.min = min; input.max = max; input.step = step || 1; input.value = value;
    input.addEventListener('input', function () {
      var v = parseFloat(input.value);
      val.textContent = fmt ? fmt(v) : String(v);
      onInput(v);
    });
    wrap.appendChild(lab);
    wrap.appendChild(input);
    wrap.input = input;
    return wrap;
  }
  function selectBox(options, value, onChange) {
    var sel = el('select', 'wbp-a-select');
    options.forEach(function (opt) {
      var o = el('option', '', opt.label);
      o.value = opt.value;
      if (String(opt.value) === String(value)) o.selected = true;
      sel.appendChild(o);
    });
    sel.addEventListener('change', function () { onChange(sel.value); });
    return sel;
  }
  function emptyState(icon, title, hint) {
    var wrap = el('div', 'wbp-a-empty');
    wrap.appendChild(el('div', 'wbp-a-empty-icon', icon));
    wrap.appendChild(el('div', 'wbp-a-empty-title', title));
    if (hint) wrap.appendChild(el('div', 'wbp-a-empty-hint', hint));
    return wrap;
  }
  function toast(root, text) {
    var t = el('div', 'wbp-a-toast', text);
    root.appendChild(t);
    setTimeout(function () { t.classList.add('show'); }, 10);
    setTimeout(function () {
      t.classList.remove('show');
      setTimeout(function () { if (t.parentNode) t.parentNode.removeChild(t); }, 350);
    }, 2400);
    return t;
  }
  function modal(root, title) {
    var back = el('div', 'wbp-a-modal-back');
    var box = el('div', 'wbp-a-modal');
    var head = el('div', 'wbp-a-modal-head');
    head.appendChild(el('div', 'wbp-a-modal-title', title));
    var closeBtn = iconBtn('✕', '關閉', function () { close(); });
    head.appendChild(closeBtn);
    var body = el('div', 'wbp-a-modal-body');
    var foot = el('div', 'wbp-a-modal-foot');
    box.appendChild(head); box.appendChild(body); box.appendChild(foot);
    back.appendChild(box);
    back.addEventListener('click', function (ev) { if (ev.target === back) close(); });
    root.appendChild(back);
    function close() { if (back.parentNode) back.parentNode.removeChild(back); }
    return { back: back, box: box, body: body, foot: foot, close: close };
  }
  function confirmBox(root, title, message, onOk) {
    var m = modal(root, title);
    m.body.appendChild(el('p', 'wbp-a-confirm-msg', message));
    m.foot.appendChild(btn('取消', '', function () { m.close(); }));
    m.foot.appendChild(btn('確定', 'danger', function () { m.close(); onOk(); }));
    return m;
  }
  function field(label, input) {
    var wrap = el('div', 'wbp-a-field');
    wrap.appendChild(el('label', 'wbp-a-field-label', label));
    wrap.appendChild(input);
    return wrap;
  }
  function textInput(value, placeholder) {
    var input = el('input', 'wbp-a-input');
    input.type = 'text';
    input.value = value || '';
    input.placeholder = placeholder || '';
    return input;
  }
  function avatar(name, emoji, size) {
    var a = el('div', 'wbp-a-avatar', emoji || (name || '?').charAt(0));
    var hue = hashStr(name || '?') % 360;
    a.style.background = 'hsl(' + hue + ',55%,72%)';
    if (size) { a.style.width = size + 'px'; a.style.height = size + 'px'; a.style.fontSize = Math.round(size * 0.5) + 'px'; }
    return a;
  }

  /* ---------- canvas helpers ---------- */
  function fitCanvas(canvas, w, h) {
    var dpr = (typeof window !== 'undefined' && window.devicePixelRatio) || 1;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    canvas.style.width = w + 'px';
    canvas.style.height = h + 'px';
    var ctx2 = canvas.getContext('2d');
    ctx2.setTransform(dpr, 0, 0, dpr, 0, 0);
    return ctx2;
  }
  function roundRect(ctx2, x, y, w, h, r) {
    r = Math.min(r, w / 2, h / 2);
    ctx2.beginPath();
    ctx2.moveTo(x + r, y);
    ctx2.arcTo(x + w, y, x + w, y + h, r);
    ctx2.arcTo(x + w, y + h, x, y + h, r);
    ctx2.arcTo(x, y + h, x, y, r);
    ctx2.arcTo(x, y, x + w, y, r);
    ctx2.closePath();
  }
  function lineChart(canvas, series, opts) {
    opts = opts || {};
    var w = opts.width || 560, h = opts.height || 180;
    var ctx2 = fitCanvas(canvas, w, h);
    var all = [];
    series.forEach(function (s) { all = all.concat(s.values); });
    var min = opts.min != null ? opts.min : Math.min.apply(null, all);
    var max = opts.max != null ? opts.max : Math.max.apply(null, all);
    if (max === min) { max += 1; min -= 1; }
    var padL = 36, padR = 12, padT = 14, padB = 24;
    var iw = w - padL - padR, ih = h - padT - padB;
    ctx2.clearRect(0, 0, w, h);
    ctx2.font = '11px system-ui, sans-serif';
    for (var gi = 0; gi <= 4; gi++) {
      var gy = padT + ih - (ih * gi / 4);
      var gv = min + (max - min) * gi / 4;
      ctx2.strokeStyle = 'rgba(128,140,160,0.25)';
      ctx2.beginPath(); ctx2.moveTo(padL, gy); ctx2.lineTo(w - padR, gy); ctx2.stroke();
      ctx2.fillStyle = 'rgba(140,150,170,0.95)';
      ctx2.textAlign = 'right';
      ctx2.fillText((opts.fmt ? opts.fmt(gv) : Math.round(gv)), padL - 5, gy + 4);
    }
    series.forEach(function (s) {
      var n = s.values.length;
      function px(i) { return padL + (n <= 1 ? iw / 2 : iw * i / (n - 1)); }
      function py(v) { return padT + ih - ih * (v - min) / (max - min); }
      if (s.fill) {
        ctx2.beginPath();
        s.values.forEach(function (v, i) { i ? ctx2.lineTo(px(i), py(v)) : ctx2.moveTo(px(i), py(v)); });
        ctx2.lineTo(px(n - 1), padT + ih); ctx2.lineTo(px(0), padT + ih); ctx2.closePath();
        ctx2.fillStyle = s.fill; ctx2.fill();
      }
      ctx2.beginPath();
      s.values.forEach(function (v, i) { i ? ctx2.lineTo(px(i), py(v)) : ctx2.moveTo(px(i), py(v)); });
      ctx2.strokeStyle = s.color || '#4a90d9';
      ctx2.lineWidth = s.width || 2.5;
      ctx2.lineJoin = 'round';
      ctx2.stroke();
      if (s.dots) {
        ctx2.fillStyle = s.color || '#4a90d9';
        s.values.forEach(function (v, i) {
          ctx2.beginPath(); ctx2.arc(px(i), py(v), 3, 0, Math.PI * 2); ctx2.fill();
        });
      }
    });
    if (opts.labels) {
      ctx2.fillStyle = 'rgba(140,150,170,0.95)';
      ctx2.textAlign = 'center';
      var step = Math.ceil(opts.labels.length / 8);
      opts.labels.forEach(function (lab, i) {
        if (i % step) return;
        var x = padL + (opts.labels.length <= 1 ? iw / 2 : iw * i / (opts.labels.length - 1));
        ctx2.fillText(lab, x, h - 6);
      });
    }
    return { min: min, max: max };
  }
  function barChart(canvas, values, labels, opts) {
    opts = opts || {};
    var w = opts.width || 560, h = opts.height || 180;
    var ctx2 = fitCanvas(canvas, w, h);
    var max = opts.max != null ? opts.max : Math.max.apply(null, values.concat([1]));
    var padL = 36, padR = 12, padT = 14, padB = 24;
    var iw = w - padL - padR, ih = h - padT - padB;
    ctx2.clearRect(0, 0, w, h);
    ctx2.font = '11px system-ui, sans-serif';
    for (var gi = 0; gi <= 4; gi++) {
      var gy = padT + ih - (ih * gi / 4);
      ctx2.strokeStyle = 'rgba(128,140,160,0.25)';
      ctx2.beginPath(); ctx2.moveTo(padL, gy); ctx2.lineTo(w - padR, gy); ctx2.stroke();
      ctx2.fillStyle = 'rgba(140,150,170,0.95)';
      ctx2.textAlign = 'right';
      ctx2.fillText(String(Math.round(max * gi / 4)), padL - 5, gy + 4);
    }
    var bw = iw / values.length;
    values.forEach(function (v, i) {
      var bh = ih * clamp(v / max, 0, 1);
      var x = padL + i * bw + bw * 0.18;
      ctx2.fillStyle = (opts.colors && opts.colors[i]) || opts.color || '#4a90d9';
      roundRect(ctx2, x, padT + ih - bh, bw * 0.64, Math.max(bh, 2), 4);
      ctx2.fill();
      if (labels && labels[i] != null) {
        ctx2.fillStyle = 'rgba(140,150,170,0.95)';
        ctx2.textAlign = 'center';
        ctx2.fillText(labels[i], padL + i * bw + bw / 2, h - 6);
      }
      if (opts.valueLabels) {
        ctx2.fillStyle = 'rgba(200,210,225,0.95)';
        ctx2.textAlign = 'center';
        ctx2.fillText(String(v), padL + i * bw + bw / 2, padT + ih - bh - 4);
      }
    });
  }
  function sparkline(canvas, values, color) {
    var w = 120, h = 36;
    var ctx2 = fitCanvas(canvas, w, h);
    var min = Math.min.apply(null, values), max = Math.max.apply(null, values);
    if (max === min) max += 1;
    ctx2.beginPath();
    values.forEach(function (v, i) {
      var x = 2 + (w - 4) * i / Math.max(1, values.length - 1);
      var y = h - 3 - (h - 6) * (v - min) / (max - min);
      i ? ctx2.lineTo(x, y) : ctx2.moveTo(x, y);
    });
    ctx2.strokeStyle = color || '#4a90d9';
    ctx2.lineWidth = 2;
    ctx2.stroke();
  }

  /* ---------- procedural scene painting (camera fallback + photos) ---------- */
  function drawScene(ctx2, w, h, scene, t) {
    var rand = rng(scene.seed || 1);
    var skyHue = scene.skyHue != null ? scene.skyHue : 210;
    var groundHue = scene.groundHue != null ? scene.groundHue : 120;
    var accentHue = scene.accentHue != null ? scene.accentHue : 30;
    var type = scene.type || 'mountain';
    var grad = ctx2.createLinearGradient(0, 0, 0, h);
    var night = type === 'night';
    grad.addColorStop(0, 'hsl(' + skyHue + ',70%,' + (night ? 12 : 62) + '%)');
    grad.addColorStop(0.62, 'hsl(' + ((skyHue + 40) % 360) + ',75%,' + (night ? 22 : 78) + '%)');
    grad.addColorStop(1, 'hsl(' + groundHue + ',45%,' + (night ? 14 : 42) + '%)');
    ctx2.fillStyle = grad;
    ctx2.fillRect(0, 0, w, h);
    // sun / moon
    var sunX = (scene.sunX != null ? scene.sunX : 0.72) * w;
    var sunY = (scene.sunY != null ? scene.sunY : 0.26) * h;
    var sunR = Math.min(w, h) * 0.075;
    var glow = ctx2.createRadialGradient(sunX, sunY, sunR * 0.4, sunX, sunY, sunR * 4);
    glow.addColorStop(0, night ? 'rgba(220,230,255,0.55)' : 'rgba(255,230,160,0.75)');
    glow.addColorStop(1, 'rgba(255,230,160,0)');
    ctx2.fillStyle = glow;
    ctx2.fillRect(sunX - sunR * 4, sunY - sunR * 4, sunR * 8, sunR * 8);
    ctx2.fillStyle = night ? '#e8eef8' : '#fff3c4';
    ctx2.beginPath(); ctx2.arc(sunX, sunY, sunR, 0, Math.PI * 2); ctx2.fill();
    if (night) {
      ctx2.fillStyle = 'rgba(255,255,255,0.9)';
      for (var si = 0; si < 90; si++) {
        var sx = rand() * w, sy = rand() * h * 0.55;
        ctx2.globalAlpha = 0.35 + rand() * 0.65;
        ctx2.fillRect(sx, sy, 1.8, 1.8);
      }
      ctx2.globalAlpha = 1;
    }
    // clouds
    ctx2.fillStyle = night ? 'rgba(180,195,220,0.16)' : 'rgba(255,255,255,0.75)';
    for (var ci = 0; ci < 6; ci++) {
      var cx = ((rand() * 1.2 - 0.1) + (t ? (t * 0.004 * (ci + 1)) % 1.3 : 0)) * w;
      var cy = (0.08 + rand() * 0.3) * h;
      var cr = (0.05 + rand() * 0.06) * w;
      for (var cj = 0; cj < 4; cj++) {
        ctx2.beginPath();
        ctx2.arc(cx + (cj - 1.5) * cr * 0.75, cy + Math.sin(cj * 2.1) * cr * 0.18,
          cr * (0.62 + rand() * 0.35), 0, Math.PI * 2);
        ctx2.fill();
      }
    }
    // distant ridge / skyline
    var horizon = h * 0.62;
    ctx2.fillStyle = 'hsla(' + groundHue + ',38%,' + (night ? 18 : 46) + '%,0.75)';
    ctx2.beginPath();
    ctx2.moveTo(0, horizon);
    var peaks = 9;
    for (var pi = 0; pi <= peaks; pi++) {
      var px = w * pi / peaks;
      var py = horizon - (0.08 + rand() * 0.24) * h * (type === 'city' ? 0.25 : 1);
      ctx2.lineTo(px, py);
      ctx2.lineTo(px + w / peaks / 2, horizon - rand() * 0.05 * h);
    }
    ctx2.lineTo(w, horizon);
    ctx2.closePath(); ctx2.fill();
    if (type === 'city' || type === 'night') {
      for (var bi = 0; bi < 26; bi++) {
        var bw2 = w * (0.03 + rand() * 0.045);
        var bh2 = h * (0.16 + rand() * 0.34);
        var bx = rand() * (w - bw2);
        ctx2.fillStyle = 'hsl(' + skyHue + ',28%,' + (night ? 16 + rand() * 8 : 34 + rand() * 16) + '%)';
        ctx2.fillRect(bx, horizon + h * 0.1 - bh2, bw2, bh2);
        ctx2.fillStyle = night ? 'rgba(255,214,120,0.95)' : 'rgba(220,238,255,0.8)';
        var cols = Math.max(2, Math.floor(bw2 / 11)), rows = Math.max(3, Math.floor(bh2 / 15));
        for (var wx = 0; wx < cols; wx++) for (var wy = 0; wy < rows; wy++) {
          if (rand() < 0.45) ctx2.fillRect(bx + 4 + wx * 11, horizon + h * 0.1 - bh2 + 6 + wy * 15, 5, 7);
        }
      }
    }
    // foreground ground / water
    var water = ['beach', 'lake', 'harbor', 'island', 'sunset'].indexOf(type) >= 0;
    var gGrad = ctx2.createLinearGradient(0, horizon, 0, h);
    if (water) {
      gGrad.addColorStop(0, 'hsl(' + skyHue + ',65%,' + (night ? 20 : 52) + '%)');
      gGrad.addColorStop(1, 'hsl(' + ((skyHue + 30) % 360) + ',70%,' + (night ? 12 : 36) + '%)');
    } else if (type === 'snow') {
      gGrad.addColorStop(0, '#eef4fb'); gGrad.addColorStop(1, '#c9d9ec');
    } else if (type === 'desert' || type === 'canyon') {
      gGrad.addColorStop(0, 'hsl(36,72%,62%)'); gGrad.addColorStop(1, 'hsl(24,62%,42%)');
    } else {
      gGrad.addColorStop(0, 'hsl(' + groundHue + ',48%,' + (night ? 16 : 40) + '%)');
      gGrad.addColorStop(1, 'hsl(' + groundHue + ',52%,' + (night ? 10 : 27) + '%)');
    }
    ctx2.fillStyle = gGrad;
    ctx2.beginPath();
    ctx2.moveTo(0, horizon + h * 0.06);
    for (var gx = 0; gx <= 8; gx++) {
      ctx2.lineTo(w * gx / 8, horizon + h * 0.06 + Math.sin(gx * 1.7 + (scene.seed || 0)) * h * 0.018);
    }
    ctx2.lineTo(w, h); ctx2.lineTo(0, h); ctx2.closePath(); ctx2.fill();
    if (water) {
      ctx2.strokeStyle = 'rgba(255,255,255,0.4)';
      ctx2.lineWidth = 1.6;
      for (var wi = 0; wi < 26; wi++) {
        var wy2 = horizon + h * 0.1 + rand() * h * 0.26;
        var wx2 = rand() * w, wl = 18 + rand() * 70;
        ctx2.beginPath(); ctx2.moveTo(wx2, wy2); ctx2.lineTo(wx2 + wl, wy2); ctx2.stroke();
      }
      // sun reflection
      ctx2.fillStyle = 'rgba(255,236,170,0.35)';
      for (var ri = 0; ri < 14; ri++) {
        var ry = horizon + h * 0.09 + ri * h * 0.02;
        var rw = sunR * (0.7 + ri * 0.16) * (0.7 + rand() * 0.6);
        ctx2.fillRect(sunX - rw / 2, ry, rw, 3);
      }
    }
    // trees / cacti / flowers
    var flora = ['forest', 'garden', 'meadow', 'temple', 'mountain', 'waterfall'].indexOf(type) >= 0;
    if (flora || type === 'desert') {
      for (var ti = 0; ti < 20; ti++) {
        var tx = rand() * w, ty = horizon + h * (0.12 + rand() * 0.24);
        var th = h * (0.07 + rand() * 0.11) * (0.6 + (ty - horizon) / h);
        if (type === 'desert') {
          ctx2.strokeStyle = 'hsl(130,38%,32%)';
          ctx2.lineWidth = Math.max(3, th * 0.12);
          ctx2.beginPath(); ctx2.moveTo(tx, ty); ctx2.lineTo(tx, ty - th); ctx2.stroke();
          ctx2.beginPath(); ctx2.moveTo(tx, ty - th * 0.6);
          ctx2.lineTo(tx - th * 0.28, ty - th * 0.6); ctx2.lineTo(tx - th * 0.28, ty - th * 0.85); ctx2.stroke();
          ctx2.beginPath(); ctx2.moveTo(tx, ty - th * 0.45);
          ctx2.lineTo(tx + th * 0.28, ty - th * 0.45); ctx2.lineTo(tx + th * 0.28, ty - th * 0.72); ctx2.stroke();
        } else {
          ctx2.fillStyle = 'hsl(26,42%,26%)';
          ctx2.fillRect(tx - 2, ty - th * 0.35, 4, th * 0.35);
          ctx2.fillStyle = 'hsl(' + ((groundHue + rand() * 40 - 20 + 360) % 360) + ',52%,' + (night ? 18 : 32) + '%)';
          ctx2.beginPath();
          ctx2.moveTo(tx, ty - th);
          ctx2.lineTo(tx - th * 0.34, ty - th * 0.3);
          ctx2.lineTo(tx + th * 0.34, ty - th * 0.3);
          ctx2.closePath(); ctx2.fill();
          ctx2.beginPath(); ctx2.arc(tx, ty - th * 0.62, th * 0.3, 0, Math.PI * 2); ctx2.fill();
        }
      }
    }
    if (type === 'garden' || type === 'meadow') {
      for (var fi = 0; fi < 70; fi++) {
        ctx2.fillStyle = 'hsl(' + ((accentHue + rand() * 90) % 360) + ',85%,68%)';
        ctx2.beginPath();
        ctx2.arc(rand() * w, horizon + h * 0.14 + rand() * h * 0.24, 2.4 + rand() * 2.6, 0, Math.PI * 2);
        ctx2.fill();
      }
    }
    if (type === 'temple') {
      var tw = w * 0.2, txp = w * 0.5 - tw / 2, typ = horizon - h * 0.05;
      ctx2.fillStyle = 'hsl(8,55%,34%)';
      ctx2.fillRect(txp + tw * 0.18, typ - h * 0.2, tw * 0.64, h * 0.2);
      ctx2.fillStyle = 'hsl(220,30%,24%)';
      for (var tier = 0; tier < 3; tier++) {
        var tyw = tw * (1 - tier * 0.2), tyy = typ - h * 0.2 - tier * h * 0.075;
        ctx2.beginPath();
        ctx2.moveTo(w * 0.5 - tyw / 2, tyy);
        ctx2.quadraticCurveTo(w * 0.5, tyy - h * 0.07, w * 0.5 + tyw / 2, tyy);
        ctx2.lineTo(w * 0.5 + tyw * 0.38, tyy + h * 0.028);
        ctx2.lineTo(w * 0.5 - tyw * 0.38, tyy + h * 0.028);
        ctx2.closePath(); ctx2.fill();
      }
      ctx2.fillStyle = 'rgba(255,214,120,0.95)';
      ctx2.fillRect(w * 0.5 - 7, typ - h * 0.13, 14, h * 0.13);
    }
    if (type === 'waterfall') {
      var wfx = w * 0.46, wfw = w * 0.09;
      var wfGrad = ctx2.createLinearGradient(0, horizon - h * 0.3, 0, horizon + h * 0.2);
      wfGrad.addColorStop(0, 'rgba(235,248,255,0.95)');
      wfGrad.addColorStop(1, 'rgba(170,220,250,0.75)');
      ctx2.fillStyle = wfGrad;
      ctx2.fillRect(wfx, horizon - h * 0.32, wfw, h * 0.5);
      ctx2.fillStyle = 'rgba(255,255,255,0.65)';
      for (var mi = 0; mi < 12; mi++) {
        ctx2.beginPath();
        ctx2.arc(wfx + rand() * wfw, horizon + h * 0.18 + rand() * h * 0.03, 8 + rand() * 16, 0, Math.PI * 2);
        ctx2.fill();
      }
    }
    // birds
    if (!night) {
      ctx2.strokeStyle = 'rgba(40,50,70,0.75)';
      ctx2.lineWidth = 2;
      for (var bdi = 0; bdi < 7; bdi++) {
        var bdx = rand() * w, bdy = h * (0.1 + rand() * 0.22), bs = 7 + rand() * 8;
        ctx2.beginPath();
        ctx2.arc(bdx - bs / 2, bdy, bs / 2, Math.PI * 1.15, Math.PI * 1.95);
        ctx2.arc(bdx + bs / 2, bdy, bs / 2, Math.PI * 1.05, Math.PI * 1.85);
        ctx2.stroke();
      }
    }
  }
  function sceneThumb(scene, w, h) {
    var c = el('canvas', 'wbp-a-thumb');
    var ctx2 = fitCanvas(c, w || 220, h || 165);
    drawScene(ctx2, w || 220, h || 165, scene, 0);
    return c;
  }
  function filterCss(f, extra) {
    if (!f) return 'none';
    var b = f.brightness, c = f.contrast, s = f.saturate;
    if (extra) {
      b *= extra.brightness || 1; c *= extra.contrast || 1; s *= extra.saturate || 1;
    }
    return 'brightness(' + b.toFixed(3) + ') contrast(' + c.toFixed(3) +
      ') saturate(' + s.toFixed(3) + ') sepia(' + (f.sepia || 0) + ')' +
      (f.warmth ? ' hue-rotate(' + Math.round(f.warmth * -14) + 'deg)' : '');
  }

  /* ---------- WebAudio beeps / alarm tones ---------- */
  var audioCtx = null;
  function ensureAudio() {
    if (typeof window === 'undefined') return null;
    var AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    if (!audioCtx) audioCtx = new AC();
    if (audioCtx.state === 'suspended') audioCtx.resume();
    return audioCtx;
  }
  function tone(freq, durMs, wave, gainVal, whenMs) {
    var ac = ensureAudio();
    if (!ac) return false;
    var osc = ac.createOscillator();
    var gain = ac.createGain();
    osc.type = wave || 'sine';
    osc.frequency.value = freq;
    var t0 = ac.currentTime + (whenMs || 0) / 1000;
    gain.gain.setValueAtTime(0.0001, t0);
    gain.gain.exponentialRampToValueAtTime(gainVal || 0.16, t0 + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, t0 + durMs / 1000);
    osc.connect(gain); gain.connect(ac.destination);
    osc.start(t0); osc.stop(t0 + durMs / 1000 + 0.05);
    return true;
  }
  function playMelody(notes, wave, tempoMs, repeats) {
    var ok = false;
    repeats = repeats || 1;
    for (var r = 0; r < repeats; r++) {
      for (var i = 0; i < notes.length; i++) {
        ok = tone(notes[i], tempoMs * 0.92, wave, 0.16, (r * notes.length + i) * tempoMs) || ok;
      }
    }
    return ok;
  }
  function shutterSound() {
    tone(2100, 45, 'square', 0.07, 0);
    tone(1250, 70, 'square', 0.09, 70);
  }
  function popSound() { tone(660, 90, 'sine', 0.1, 0); tone(990, 110, 'sine', 0.08, 70); }

  /* ---------- search / sort helpers ---------- */
  function normalize(s) {
    return String(s || '').toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g, '');
  }
  function matchesQuery(haystacks, query) {
    var q = normalize(query).trim();
    if (!q) return true;
    var terms = q.split(/\s+/);
    var hay = haystacks.map(normalize).join(' ');
    return terms.every(function (t) { return hay.indexOf(t) >= 0; });
  }
  function scoreQuery(haystacks, query) {
    var q = normalize(query).trim();
    if (!q) return 0;
    var score = 0;
    haystacks.forEach(function (h, idx) {
      var hn = normalize(h);
      if (hn === q) score += 100 - idx * 5;
      else if (hn.indexOf(q) === 0) score += 60 - idx * 5;
      else if (hn.indexOf(q) >= 0) score += 30 - idx * 3;
    });
    return score;
  }
  function groupBy(arr, keyFn) {
    var out = {}, order = [];
    arr.forEach(function (item) {
      var k = keyFn(item);
      if (!(k in out)) { out[k] = []; order.push(k); }
      out[k].push(item);
    });
    return order.map(function (k) { return { key: k, items: out[k] }; });
  }
  function unique(arr) {
    var seen = {}, out = [];
    arr.forEach(function (x) { if (!seen[x]) { seen[x] = 1; out.push(x); } });
    return out;
  }
  function shuffle(arr, rand) {
    var a = arr.slice();
    rand = rand || Math.random;
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(rand() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }
  function stats(values) {
    if (!values.length) return { count: 0, sum: 0, avg: 0, min: 0, max: 0, median: 0 };
    var sorted = values.slice().sort(function (a, b) { return a - b; });
    var sum = values.reduce(function (a, b) { return a + b; }, 0);
    var mid = Math.floor(sorted.length / 2);
    return {
      count: values.length, sum: sum, avg: sum / values.length,
      min: sorted[0], max: sorted[sorted.length - 1],
      median: sorted.length % 2 ? sorted[mid] : (sorted[mid - 1] + sorted[mid]) / 2
    };
  }
  function downloadText(filename, text, mime) {
    if (typeof document === 'undefined') return false;
    var blob = new Blob([text], { type: mime || 'text/plain;charset=utf-8' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url; a.download = filename;
    document.body.appendChild(a); a.click();
    setTimeout(function () { URL.revokeObjectURL(url); a.remove(); }, 400);
    return true;
  }
  function downloadDataUrl(filename, dataUrl) {
    if (typeof document === 'undefined') return false;
    var a = document.createElement('a');
    a.href = dataUrl; a.download = filename;
    document.body.appendChild(a); a.click();
    setTimeout(function () { a.remove(); }, 400);
    return true;
  }
  function data() { return WBP.AppsAData || {}; }

  WBP.AppsACommon = {
    rng: rng, hashStr: hashStr, pick: pick, clamp: clamp, lerp: lerp, pad2: pad2,
    uid: uid, esc: esc, debounce: debounce, throttle: throttle,
    WEEKDAYS_ZH: WEEKDAYS_ZH, WEEKDAYS_EN: WEEKDAYS_EN, MONTHS_EN: MONTHS_EN,
    fmtDate: fmtDate, fmtTime: fmtTime, fmtDateZh: fmtDateZh, parseDate: parseDate,
    addDays: addDays, addMonths: addMonths, daysInMonth: daysInMonth, isLeap: isLeap,
    dayOfYear: dayOfYear, sameDay: sameDay, startOfWeek: startOfWeek,
    relativeDay: relativeDay, relativeTime: relativeTime,
    durationText: durationText, durationZh: durationZh,
    store: store, notify: notify, busEmit: busEmit,
    el: el, btn: btn, iconBtn: iconBtn, clear: clear, appShell: appShell,
    searchBox: searchBox, segmented: segmented, chip: chip, toggle: toggle,
    slider: slider, selectBox: selectBox, emptyState: emptyState, toast: toast,
    modal: modal, confirmBox: confirmBox, field: field, textInput: textInput,
    avatar: avatar, fitCanvas: fitCanvas, roundRect: roundRect,
    lineChart: lineChart, barChart: barChart, sparkline: sparkline,
    drawScene: drawScene, sceneThumb: sceneThumb, filterCss: filterCss,
    ensureAudio: ensureAudio, tone: tone, playMelody: playMelody,
    shutterSound: shutterSound, popSound: popSound,
    normalize: normalize, matchesQuery: matchesQuery, scoreQuery: scoreQuery,
    groupBy: groupBy, unique: unique, shuffle: shuffle, stats: stats,
    downloadText: downloadText, downloadDataUrl: downloadDataUrl, data: data
  };
})(typeof window !== 'undefined' ? window : globalThis);

/* WhiskyBossPad gamesc shared utilities. Copyright (c) WhiskyBoss, All Rights Reserved. */
(function () {
  'use strict';
  if (typeof WBP === 'undefined') {
    globalThis.WBP = {};
  }
  var S = {};

  S.clamp = function (v, lo, hi) {
    if (v < lo) return lo;
    if (v > hi) return hi;
    return v;
  };
  S.lerp = function (a, b, t) {
    return a + (b - a) * t;
  };
  S.dist = function (x1, y1, x2, y2) {
    var dx = x2 - x1;
    var dy = y2 - y1;
    return Math.sqrt(dx * dx + dy * dy);
  };
  S.dist2 = function (x1, y1, x2, y2) {
    var dx = x2 - x1;
    var dy = y2 - y1;
    return dx * dx + dy * dy;
  };
  S.angleTo = function (x1, y1, x2, y2) {
    return Math.atan2(y2 - y1, x2 - x1);
  };
  S.wrapAngle = function (a) {
    while (a > Math.PI) a -= Math.PI * 2;
    while (a < -Math.PI) a += Math.PI * 2;
    return a;
  };
  S.rand = function (rng, lo, hi) {
    return lo + rng() * (hi - lo);
  };
  S.randInt = function (rng, lo, hi) {
    return Math.floor(S.rand(rng, lo, hi + 1));
  };
  S.pick = function (rng, arr) {
    if (!arr.length) return null;
    return arr[Math.floor(rng() * arr.length) % arr.length];
  };
  S.shuffle = function (rng, arr) {
    var out = arr.slice();
    for (var i = out.length - 1; i > 0; i--) {
      var j = Math.floor(rng() * (i + 1));
      var t = out[i];
      out[i] = out[j];
      out[j] = t;
    }
    return out;
  };
  S.makeRng = function (seed) {
    var s = (seed >>> 0) || 123456789;
    return function () {
      s ^= s << 13;
      s ^= s >>> 17;
      s ^= s << 5;
      s >>>= 0;
      return s / 4294967296;
    };
  };
  S.formatTime = function (sec) {
    sec = Math.max(0, Math.floor(sec));
    var m = Math.floor(sec / 60);
    var s = sec % 60;
    return m + ':' + (s < 10 ? '0' : '') + s;
  };
  S.formatNum = function (n) {
    if (Math.abs(n) >= 1000000) return (n / 1000000).toFixed(1) + 'M';
    if (Math.abs(n) >= 10000) return (n / 1000).toFixed(1) + 'k';
    return String(Math.round(n));
  };
  S.percent = function (v, total) {
    if (!total) return 0;
    return Math.round(100 * v / total);
  };
  S.esc = function (s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  };

  /* ---- storage: ctx.storage > WBP.storage > localStorage > memory ---- */
  var memStore = {};
  S.storageFor = function (ctx) {
    if (ctx && ctx.storage && ctx.storage.get && ctx.storage.set) return ctx.storage;
    if (typeof WBP !== 'undefined' && WBP.storage && WBP.storage.get) return WBP.storage;
    return {
      get: function (key, def) {
        try {
          if (typeof localStorage !== 'undefined') {
            var raw = localStorage.getItem('wbp:' + key);
            if (raw != null) return JSON.parse(raw);
          }
        } catch (e) { /* private mode */ }
        return key in memStore ? memStore[key] : def;
      },
      set: function (key, val) {
        memStore[key] = val;
        try {
          if (typeof localStorage !== 'undefined') {
            localStorage.setItem('wbp:' + key, JSON.stringify(val));
          }
        } catch (e) { /* ignore */ }
      }
    };
  };
  S.loadSave = function (ctx, key, defaults) {
    var store = S.storageFor(ctx);
    var saved = null;
    try { saved = store.get(key, null); } catch (e) { saved = null; }
    var out = {};
    var k;
    for (k in defaults) out[k] = defaults[k];
    if (saved && typeof saved === 'object') {
      for (k in saved) out[k] = saved[k];
    }
    return out;
  };
  S.saveSave = function (ctx, key, value) {
    try { S.storageFor(ctx).set(key, value); } catch (e) { /* ignore */ }
  };
  S.notify = function (ctx, title, body) {
    if (ctx && ctx.notify) { ctx.notify(title, body); return; }
    if (typeof WBP !== 'undefined' && WBP.notify) WBP.notify(title, body);
  };

  /* ---- WebAudio synth: no assets, all tones generated ---- */
  var audioCtx = null;
  var muted = false;
  S.setMuted = function (m) { muted = !!m; };
  S.isMuted = function () { return muted; };
  S.ensureAudio = function () {
    if (audioCtx) {
      if (audioCtx.state === 'suspended' && audioCtx.resume) audioCtx.resume();
      return audioCtx;
    }
    try {
      var AC = (typeof window !== 'undefined') &&
        (window.AudioContext || window.webkitAudioContext);
      if (!AC) return null;
      audioCtx = new AC();
    } catch (e) {
      audioCtx = null;
    }
    return audioCtx;
  };
  S.tone = function (freq, dur, type, vol, slideTo, delay) {
    if (muted) return;
    var ac = S.ensureAudio();
    if (!ac) return;
    try {
      var t0 = ac.currentTime + (delay || 0);
      var osc = ac.createOscillator();
      var gain = ac.createGain();
      osc.type = type || 'sine';
      osc.frequency.setValueAtTime(freq, t0);
      if (slideTo) {
        osc.frequency.exponentialRampToValueAtTime(Math.max(20, slideTo), t0 + dur);
      }
      gain.gain.setValueAtTime(vol || 0.12, t0);
      gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
      osc.connect(gain);
      gain.connect(ac.destination);
      osc.start(t0);
      osc.stop(t0 + dur + 0.02);
    } catch (e) { /* audio unavailable */ }
  };
  S.noise = function (dur, vol, filterFreq) {
    if (muted) return;
    var ac = S.ensureAudio();
    if (!ac) return;
    try {
      var len = Math.floor(ac.sampleRate * dur);
      var buffer = ac.createBuffer(1, len, ac.sampleRate);
      var data = buffer.getChannelData(0);
      for (var i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / len);
      var src = ac.createBufferSource();
      src.buffer = buffer;
      var filter = ac.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.value = filterFreq || 800;
      var gain = ac.createGain();
      gain.gain.value = vol || 0.15;
      src.connect(filter);
      filter.connect(gain);
      gain.connect(ac.destination);
      src.start();
    } catch (e) { /* ignore */ }
  };
  S.sfx = {
    click: function () { S.tone(660, 0.06, 'triangle', 0.08); },
    select: function () { S.tone(880, 0.08, 'sine', 0.1); },
    success: function () {
      S.tone(523, 0.12, 'triangle', 0.12);
      S.tone(659, 0.12, 'triangle', 0.12, null, 0.09);
      S.tone(784, 0.2, 'triangle', 0.12, null, 0.18);
    },
    fail: function () { S.tone(220, 0.3, 'sawtooth', 0.07, 110); },
    alarm: function () {
      S.tone(980, 0.14, 'square', 0.05);
      S.tone(980, 0.14, 'square', 0.05, null, 0.2);
    },
    sonar: function () { S.tone(1250, 0.5, 'sine', 0.09, 900); },
    splash: function () { S.noise(0.35, 0.12, 600); },
    crash: function () { S.noise(0.4, 0.2, 400); S.tone(90, 0.4, 'sine', 0.18, 45); },
    jump: function () { S.tone(340, 0.16, 'square', 0.06, 680); },
    collect: function () { S.tone(1046, 0.1, 'sine', 0.11); S.tone(1568, 0.16, 'sine', 0.09, null, 0.07); },
    discover: function () {
      S.tone(659, 0.12, 'triangle', 0.12);
      S.tone(880, 0.12, 'triangle', 0.12, null, 0.1);
      S.tone(1318, 0.28, 'triangle', 0.12, null, 0.2);
    },
    honk: function () { S.tone(370, 0.18, 'square', 0.05); },
    siren: function () {
      S.tone(700, 0.22, 'triangle', 0.07, 1050);
      S.tone(1050, 0.22, 'triangle', 0.07, 700, 0.22);
    },
    flip: function () { S.tone(500, 0.2, 'sine', 0.1, 1000); },
    paint: function () { S.noise(0.12, 0.06, 1800); }
  };

  /* ---- DOM helpers (only called from open(), never at load) ---- */
  S.el = function (tag, cls, text) {
    var node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text != null) node.textContent = text;
    return node;
  };
  S.button = function (label, cls, fn) {
    var b = S.el('button', 'gamesc-btn ' + (cls || ''), label);
    b.type = 'button';
    b.addEventListener('click', function (ev) {
      S.ensureAudio();
      S.sfx.click();
      if (fn) fn(ev);
    });
    return b;
  };
  S.bar = function (label, frac, cls) {
    var wrap = S.el('div', 'gamesc-barwrap');
    var lab = S.el('span', 'gamesc-barlabel', label);
    var track = S.el('div', 'gamesc-bartrack');
    var fill = S.el('div', 'gamesc-barfill ' + (cls || ''));
    fill.style.width = Math.round(S.clamp(frac, 0, 1) * 100) + '%';
    track.appendChild(fill);
    wrap.appendChild(lab);
    wrap.appendChild(track);
    wrap._fill = fill;
    wrap._label = lab;
    return wrap;
  };
  S.setBar = function (bar, frac, label) {
    if (!bar) return;
    if (bar._fill) bar._fill.style.width = Math.round(S.clamp(frac, 0, 1) * 100) + '%';
    if (label != null && bar._label) bar._label.textContent = label;
  };
  S.statChip = function (label, value) {
    var chip = S.el('div', 'gamesc-chip');
    chip.appendChild(S.el('span', 'gamesc-chiplabel', label));
    var v = S.el('strong', 'gamesc-chipvalue', String(value));
    chip.appendChild(v);
    chip._value = v;
    return chip;
  };
  S.setChip = function (chip, value) {
    if (chip && chip._value) chip._value.textContent = String(value);
  };

  /* Full game shell: header, canvas area, side panel, overlay menu. */
  S.shell = function (el, opts) {
    el.innerHTML = '';
    var root = S.el('div', 'gamesc-root ' + (opts.theme || ''));
    var header = S.el('div', 'gamesc-header');
    var title = S.el('div', 'gamesc-title', opts.icon + ' ' + opts.title);
    var subtitle = S.el('div', 'gamesc-subtitle', opts.subtitle || '');
    var titleWrap = S.el('div', 'gamesc-titlewrap');
    titleWrap.appendChild(title);
    titleWrap.appendChild(subtitle);
    header.appendChild(titleWrap);
    var headerBtns = S.el('div', 'gamesc-headerbtns');
    header.appendChild(headerBtns);
    root.appendChild(header);

    var main = S.el('div', 'gamesc-main');
    var stage = S.el('div', 'gamesc-stage');
    var canvas = document.createElement('canvas');
    canvas.className = 'gamesc-canvas';
    canvas.width = opts.width || 960;
    canvas.height = opts.height || 600;
    canvas.setAttribute('tabindex', '0');
    stage.appendChild(canvas);
    var overlay = S.el('div', 'gamesc-overlay');
    stage.appendChild(overlay);
    main.appendChild(stage);
    var side = S.el('div', 'gamesc-side');
    main.appendChild(side);
    root.appendChild(main);
    el.appendChild(root);

    var muteBtn = S.button(muted ? '🔇 Sound off' : '🔊 Sound on', 'gamesc-small', function () {
      S.setMuted(!S.isMuted());
      muteBtn.textContent = S.isMuted() ? '🔇 Sound off' : '🔊 Sound on';
    });
    headerBtns.appendChild(muteBtn);

    return {
      root: root,
      header: header,
      headerBtns: headerBtns,
      stage: stage,
      canvas: canvas,
      ctx2d: canvas.getContext('2d'),
      overlay: overlay,
      side: side,
      showOverlay: function (node) {
        overlay.innerHTML = '';
        if (node) {
          overlay.appendChild(node);
          overlay.style.display = 'flex';
        } else {
          overlay.style.display = 'none';
        }
      },
      hideOverlay: function () {
        overlay.innerHTML = '';
        overlay.style.display = 'none';
      }
    };
  };

  S.menuPanel = function (heading, lines, buttons) {
    var panel = S.el('div', 'gamesc-panel gamesc-menu');
    panel.appendChild(S.el('h2', 'gamesc-paneltitle', heading));
    (lines || []).forEach(function (line) {
      panel.appendChild(S.el('p', 'gamesc-paneltext', line));
    });
    var row = S.el('div', 'gamesc-btnrow');
    (buttons || []).forEach(function (b) {
      row.appendChild(S.button(b.label, b.cls || 'gamesc-primary', b.fn));
    });
    panel.appendChild(row);
    return panel;
  };

  S.tutorialPanel = function (heading, steps, onDone) {
    var panel = S.el('div', 'gamesc-panel gamesc-tutorial');
    panel.appendChild(S.el('h2', 'gamesc-paneltitle', heading));
    var list = S.el('ol', 'gamesc-steps');
    steps.forEach(function (step) {
      list.appendChild(S.el('li', '', step));
    });
    panel.appendChild(list);
    var row = S.el('div', 'gamesc-btnrow');
    row.appendChild(S.button('Got it — play', 'gamesc-primary', onDone));
    panel.appendChild(row);
    return panel;
  };

  /* Touch / mouse / keyboard input tracker with cleanup. */
  S.input = function (canvas) {
    var state = {
      keys: {},
      pointer: { x: 0, y: 0, down: false, id: null },
      taps: [],
      destroyed: false
    };
    function toLocal(ev) {
      var rect = canvas.getBoundingClientRect();
      var cx = (ev.touches && ev.touches[0]) ? ev.touches[0].clientX : ev.clientX;
      var cy = (ev.touches && ev.touches[0]) ? ev.touches[0].clientY : ev.clientY;
      return {
        x: (cx - rect.left) * canvas.width / Math.max(1, rect.width),
        y: (cy - rect.top) * canvas.height / Math.max(1, rect.height)
      };
    }
    function onDown(ev) {
      S.ensureAudio();
      var p = toLocal(ev);
      state.pointer.x = p.x;
      state.pointer.y = p.y;
      state.pointer.down = true;
      state.taps.push({ x: p.x, y: p.y, t: Date.now() });
      if (ev.cancelable) ev.preventDefault();
      canvas.focus && canvas.focus();
    }
    function onMove(ev) {
      var p = toLocal(ev);
      state.pointer.x = p.x;
      state.pointer.y = p.y;
      if (state.pointer.down && ev.cancelable) ev.preventDefault();
    }
    function onUp(ev) {
      state.pointer.down = false;
      if (ev.cancelable) ev.preventDefault();
    }
    function onKeyDown(ev) {
      state.keys[ev.key.toLowerCase()] = true;
      state.keys[ev.code] = true;
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', ' '].indexOf(ev.key) >= 0) {
        ev.preventDefault();
      }
    }
    function onKeyUp(ev) {
      state.keys[ev.key.toLowerCase()] = false;
      state.keys[ev.code] = false;
    }
    canvas.addEventListener('pointerdown', onDown);
    canvas.addEventListener('pointermove', onMove);
    canvas.addEventListener('pointerup', onUp);
    canvas.addEventListener('pointercancel', onUp);
    canvas.addEventListener('touchstart', onDown, { passive: false });
    canvas.addEventListener('touchmove', onMove, { passive: false });
    canvas.addEventListener('touchend', onUp, { passive: false });
    if (typeof window !== 'undefined') {
      window.addEventListener('keydown', onKeyDown);
      window.addEventListener('keyup', onKeyUp);
    }
    state.axis = function () {
      var x = 0;
      var y = 0;
      if (state.keys['a'] || state.keys['arrowleft']) x -= 1;
      if (state.keys['d'] || state.keys['arrowright']) x += 1;
      if (state.keys['w'] || state.keys['arrowup']) y -= 1;
      if (state.keys['s'] || state.keys['arrowdown']) y += 1;
      return { x: x, y: y };
    };
    state.pressed = function (key) {
      return !!state.keys[key.toLowerCase()];
    };
    state.consumeTaps = function () {
      var taps = state.taps;
      state.taps = [];
      return taps;
    };
    state.destroy = function () {
      state.destroyed = true;
      canvas.removeEventListener('pointerdown', onDown);
      canvas.removeEventListener('pointermove', onMove);
      canvas.removeEventListener('pointerup', onUp);
      canvas.removeEventListener('pointercancel', onUp);
      canvas.removeEventListener('touchstart', onDown);
      canvas.removeEventListener('touchmove', onMove);
      canvas.removeEventListener('touchend', onUp);
      if (typeof window !== 'undefined') {
        window.removeEventListener('keydown', onKeyDown);
        window.removeEventListener('keyup', onKeyUp);
      }
    };
    return state;
  };

  /* On-screen D-pad + action buttons for tablet play. */
  S.touchPad = function (labels) {
    var wrap = S.el('div', 'gamesc-touchpad');
    var held = {};
    function makeBtn(key, label) {
      var b = S.el('button', 'gamesc-padbtn', label);
      b.type = 'button';
      function down(ev) { held[key] = true; b.classList.add('active'); ev.preventDefault(); }
      function up(ev) { held[key] = false; b.classList.remove('active'); ev.preventDefault(); }
      b.addEventListener('pointerdown', down);
      b.addEventListener('pointerup', up);
      b.addEventListener('pointerleave', up);
      b.addEventListener('touchstart', down, { passive: false });
      b.addEventListener('touchend', up, { passive: false });
      wrap.appendChild(b);
      return b;
    }
    Object.keys(labels).forEach(function (key) {
      makeBtn(key, labels[key]);
    });
    wrap._held = held;
    wrap.isHeld = function (key) { return !!held[key]; };
    wrap.axis = function () {
      return {
        x: (held.right ? 1 : 0) - (held.left ? 1 : 0),
        y: (held.down ? 1 : 0) - (held.up ? 1 : 0)
      };
    };
    return wrap;
  };

  /* Simple particle system used by all four games. */
  S.particles = function (max) {
    var list = [];
    var cap = max || 400;
    return {
      list: list,
      spawn: function (x, y, opts) {
        opts = opts || {};
        var count = opts.count || 12;
        for (var i = 0; i < count && list.length < cap; i++) {
          var ang = (opts.angle != null ? opts.angle : Math.random() * Math.PI * 2) +
            (Math.random() - 0.5) * (opts.spread || Math.PI * 2);
          var speed = (opts.speed || 90) * (0.4 + Math.random() * 0.9);
          list.push({
            x: x, y: y,
            vx: Math.cos(ang) * speed,
            vy: Math.sin(ang) * speed,
            life: 0,
            ttl: (opts.ttl || 0.8) * (0.6 + Math.random() * 0.8),
            size: (opts.size || 3) * (0.6 + Math.random()),
            color: opts.color || '#ffffff',
            gravity: opts.gravity || 0,
            drag: opts.drag || 0.98
          });
        }
      },
      step: function (dt) {
        for (var i = list.length - 1; i >= 0; i--) {
          var p = list[i];
          p.life += dt;
          if (p.life >= p.ttl) { list.splice(i, 1); continue; }
          p.vy += p.gravity * dt;
          p.vx *= Math.pow(p.drag, dt * 60);
          p.vy *= Math.pow(p.drag, dt * 60);
          p.x += p.vx * dt;
          p.y += p.vy * dt;
        }
      },
      draw: function (g) {
        for (var i = 0; i < list.length; i++) {
          var p = list[i];
          g.globalAlpha = Math.max(0, 1 - p.life / p.ttl);
          g.fillStyle = p.color;
          g.beginPath();
          g.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          g.fill();
        }
        g.globalAlpha = 1;
      },
      clear: function () { list.length = 0; },
      count: function () { return list.length; }
    };
  };

  /* RAF loop with fixed-step accumulator and clean shutdown. */
  S.loop = function (stepFn, drawFn) {
    var raf = 0;
    var last = 0;
    var acc = 0;
    var running = true;
    var STEP = 1 / 60;
    function frame(ts) {
      if (!running) return;
      if (!last) last = ts;
      var dt = Math.min(0.1, (ts - last) / 1000);
      last = ts;
      acc += dt;
      var guard = 0;
      while (acc >= STEP && guard < 5) {
        stepFn(STEP);
        acc -= STEP;
        guard++;
      }
      if (guard >= 5) acc = 0;
      drawFn(dt);
      raf = requestAnimationFrame(frame);
    }
    raf = requestAnimationFrame(frame);
    return {
      stop: function () {
        running = false;
        if (raf) cancelAnimationFrame(raf);
        raf = 0;
      },
      isRunning: function () { return running; }
    };
  };

  /* Achievement checker shared by games. */
  S.checkAchievements = function (defs, stats, unlocked, onUnlock) {
    var newly = [];
    defs.forEach(function (def) {
      if (unlocked[def.id]) return;
      var value = stats[def.metric] != null ? stats[def.metric] : stats.value;
      if (value != null && value >= def.threshold) {
        unlocked[def.id] = Date.now();
        newly.push(def);
        if (onUnlock) onUnlock(def);
      }
    });
    return newly;
  };

  S.roundRect = function (g, x, y, w, h, r) {
    r = Math.min(r, w / 2, h / 2);
    g.beginPath();
    g.moveTo(x + r, y);
    g.arcTo(x + w, y, x + w, y + h, r);
    g.arcTo(x + w, y + h, x, y + h, r);
    g.arcTo(x, y + h, x, y, r);
    g.arcTo(x, y, x + w, y, r);
    g.closePath();
  };
  S.text = function (g, str, x, y, size, color, align, weight) {
    g.fillStyle = color || '#fff';
    g.font = (weight || '600') + ' ' + (size || 16) + 'px system-ui, sans-serif';
    g.textAlign = align || 'left';
    g.textBaseline = 'middle';
    g.fillText(str, x, y);
  };

  /* ---- extra shared helpers: charts, controls, colour, easing ---- */
  S.easing = {
    linear: function (t) { return t; },
    easeOut: function (t) { return 1 - Math.pow(1 - t, 3); },
    easeInOut: function (t) { return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2; },
    bounce: function (t) {
      if (t < 0.5) return 4 * t * t;
      return 1 - Math.pow(-2 * t + 2, 2) / 2;
    }
  };
  S.hexToRgb = function (hex) {
    var h = String(hex || '#ffffff').replace('#', '');
    if (h.length === 3) h = h.split('').map(function (c) { return c + c; }).join('');
    var n = parseInt(h, 16);
    return { r: (n >> 16) & 255, g: (n >> 8) & 255, b: n & 255 };
  };
  S.rgba = function (hex, alpha) {
    var c = S.hexToRgb(hex);
    return 'rgba(' + c.r + ',' + c.g + ',' + c.b + ',' + alpha + ')';
  };
  S.mixColor = function (a, b, t) {
    var ca = S.hexToRgb(a);
    var cb = S.hexToRgb(b);
    function ch(x, y) { return Math.round(x + (y - x) * t); }
    return 'rgb(' + ch(ca.r, cb.r) + ',' + ch(ca.g, cb.g) + ',' + ch(ca.b, cb.b) + ')';
  };
  S.aabbOverlap = function (a, b) {
    return Math.abs(a.x - b.x) * 2 < (a.w + b.w) &&
      Math.abs(a.y - b.y) * 2 < (a.h + b.h);
  };
  S.pointInRect = function (x, y, rect) {
    return x >= rect.x && x <= rect.x + rect.w && y >= rect.y && y <= rect.y + rect.h;
  };
  /* Rolling history buffer for charts (traffic congestion, depth profile…). */
  S.history = function (capacity) {
    var data = [];
    var cap = capacity || 240;
    return {
      data: data,
      push: function (value) {
        data.push(value);
        if (data.length > cap) data.splice(0, data.length - cap);
      },
      clear: function () { data.length = 0; },
      max: function () { return data.length ? Math.max.apply(null, data) : 0; },
      min: function () { return data.length ? Math.min.apply(null, data) : 0; },
      avg: function () {
        if (!data.length) return 0;
        return data.reduce(function (a, b) { return a + b; }, 0) / data.length;
      },
      last: function () { return data.length ? data[data.length - 1] : 0; }
    };
  };
  /* Draw a small line chart into a 2d context. series: [{data,color,label}] */
  S.lineChart = function (g, x, y, w, h, series, opts) {
    opts = opts || {};
    g.save();
    g.fillStyle = opts.background || 'rgba(0,0,0,0.25)';
    S.roundRect(g, x, y, w, h, 8);
    g.fill();
    var max = opts.max || 0;
    var min = opts.min || 0;
    series.forEach(function (s) {
      s.data.forEach(function (v) {
        if (v > max) max = v;
        if (v < min) min = v;
      });
    });
    if (max === min) max = min + 1;
    // gridlines
    g.strokeStyle = 'rgba(255,255,255,0.12)';
    g.lineWidth = 1;
    for (var i = 1; i < 4; i++) {
      var gy = y + h * i / 4;
      g.beginPath();
      g.moveTo(x + 6, gy);
      g.lineTo(x + w - 6, gy);
      g.stroke();
    }
    series.forEach(function (s) {
      if (s.data.length < 2) return;
      g.strokeStyle = s.color || '#8dffb0';
      g.lineWidth = 2;
      g.beginPath();
      s.data.forEach(function (v, idx) {
        var px = x + 6 + (w - 12) * idx / Math.max(1, s.data.length - 1);
        var py = y + h - 8 - (h - 22) * (v - min) / (max - min);
        if (idx === 0) g.moveTo(px, py);
        else g.lineTo(px, py);
      });
      g.stroke();
      if (s.fill) {
        g.lineTo(x + w - 6, y + h - 6);
        g.lineTo(x + 6, y + h - 6);
        g.closePath();
        g.fillStyle = s.fill;
        g.fill();
      }
    });
    if (opts.title) {
      S.text(g, opts.title, x + 10, y + 13, 12, 'rgba(255,255,255,0.85)', 'left', '700');
    }
    var legendX = x + w - 10;
    series.forEach(function (s) {
      if (!s.label) return;
      S.text(g, s.label, legendX, y + 13, 11, s.color || '#fff', 'right', '700');
      legendX -= 74;
    });
    g.restore();
  };
  /* Mini canvas widget for side panels. */
  S.miniCanvas = function (width, height, cls) {
    var canvas = document.createElement('canvas');
    canvas.width = width || 308;
    canvas.height = height || 110;
    canvas.className = 'gamesc-minicanvas ' + (cls || '');
    return canvas;
  };
  S.slider = function (label, min, max, value, step, onChange) {
    var wrap = S.el('label', 'gamesc-sliderwrap');
    var lab = S.el('span', 'gamesc-sliderlabel', label + ': ' + value);
    var input = document.createElement('input');
    input.type = 'range';
    input.className = 'gamesc-slider';
    input.min = min;
    input.max = max;
    input.step = step || 1;
    input.value = value;
    input.addEventListener('input', function () {
      lab.textContent = label + ': ' + input.value;
      if (onChange) onChange(Number(input.value));
    });
    wrap.appendChild(lab);
    wrap.appendChild(input);
    wrap._input = input;
    wrap.setValue = function (v) {
      input.value = v;
      lab.textContent = label + ': ' + v;
    };
    return wrap;
  };
  S.toggle = function (label, initial, onChange) {
    var btn = S.button(label + ': ' + (initial ? 'ON' : 'OFF'), 'gamesc-toggle', function () {
      state = !state;
      btn.textContent = label + ': ' + (state ? 'ON' : 'OFF');
      btn.classList.toggle('active', state);
      if (onChange) onChange(state);
    });
    var state = !!initial;
    btn.classList.toggle('active', state);
    btn.getValue = function () { return state; };
    btn.setValue = function (v) {
      state = !!v;
      btn.textContent = label + ': ' + (state ? 'ON' : 'OFF');
      btn.classList.toggle('active', state);
    };
    return btn;
  };
  S.select = function (label, options, value, onChange) {
    var wrap = S.el('label', 'gamesc-selectwrap');
    wrap.appendChild(S.el('span', 'gamesc-sliderlabel', label));
    var sel = document.createElement('select');
    sel.className = 'gamesc-select';
    options.forEach(function (opt) {
      var o = document.createElement('option');
      o.value = opt.value;
      o.textContent = opt.label;
      if (opt.value === value) o.selected = true;
      sel.appendChild(o);
    });
    sel.addEventListener('change', function () {
      if (onChange) onChange(sel.value);
    });
    wrap.appendChild(sel);
    return wrap;
  };
  S.kvTable = function (rows) {
    var table = S.el('div', 'gamesc-kvtable');
    rows.forEach(function (row) {
      var line = S.el('div', 'gamesc-kvrow');
      line.appendChild(S.el('span', 'gamesc-kvkey', row[0]));
      line.appendChild(S.el('strong', 'gamesc-kvvalue', String(row[1])));
      table.appendChild(line);
    });
    return table;
  };
  S.progressRing = function (g, x, y, radius, frac, color, label) {
    g.save();
    g.lineWidth = 8;
    g.strokeStyle = 'rgba(255,255,255,0.15)';
    g.beginPath();
    g.arc(x, y, radius, 0, Math.PI * 2);
    g.stroke();
    g.strokeStyle = color || '#8dffb0';
    g.lineCap = 'round';
    g.beginPath();
    g.arc(x, y, radius, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * S.clamp(frac, 0, 1));
    g.stroke();
    if (label) S.text(g, label, x, y, 15, '#fff', 'center', '800');
    g.restore();
  };
  S.toast = function (rootEl, text) {
    var toast = S.el('div', 'gamesc-toast', text);
    rootEl.appendChild(toast);
    setTimeout(function () {
      toast.classList.add('show');
    }, 20);
    setTimeout(function () {
      toast.classList.remove('show');
      setTimeout(function () {
        if (toast.parentNode) toast.parentNode.removeChild(toast);
      }, 350);
    }, 2600);
    return toast;
  };
  S.confirmPanel = function (heading, text, confirmLabel, onConfirm, onCancel) {
    return S.menuPanel(heading, [text], [
      { label: confirmLabel, cls: 'gamesc-warn', fn: onConfirm },
      { label: 'Cancel', fn: onCancel }
    ]);
  };
  S.starsRating = function (frac) {
    if (frac >= 0.9) return '★★★';
    if (frac >= 0.6) return '★★☆';
    if (frac >= 0.3) return '★☆☆';
    return '☆☆☆';
  };
  S.exportCode = function (obj) {
    try {
      var json = JSON.stringify(obj);
      if (typeof btoa !== 'undefined') {
        return btoa(unescape(encodeURIComponent(json)));
      }
      return 'u:' + encodeURIComponent(json);
    } catch (e) {
      return '';
    }
  };
  S.importCode = function (code) {
    try {
      var text = String(code).trim();
      if (text.indexOf('u:') === 0) {
        return JSON.parse(decodeURIComponent(text.slice(2)));
      }
      if (typeof atob === 'undefined') return null;
      return JSON.parse(decodeURIComponent(escape(atob(text))));
    } catch (e) {
      return null;
    }
  };

  WBP.GamesCShared = S;
})();

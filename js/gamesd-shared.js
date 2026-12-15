/* WhiskyBossPad gamesd — shared utilities, audio, particles, tutorial. Copyright © WhiskyBoss, All Rights Reserved. Original content, zero dependencies. */

(function (root) {
  "use strict";
  var WBP = root.WBP || (root.WBP = {});
  function clamp(v, lo, hi) { return v < lo ? lo : (v > hi ? hi : v); }
  function lerp(a, b, t) { return a + (b - a) * t; }
  function dist2(ax, ay, bx, by) { var dx = ax - bx, dy = ay - by; return dx * dx + dy * dy; }
  function dist(ax, ay, bx, by) { return Math.sqrt(dist2(ax, ay, bx, by)); }
  function hashSeed(str) {
    var h = 2166136261 >>> 0, s = String(str == null ? "whiskyboss" : str);
    for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
    return h >>> 0;
  }
  function rng(seed) {
    var a = (typeof seed === "number" ? seed >>> 0 : hashSeed(seed)) || 2654435769;
    function next() {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    }
    next.range = function (lo, hi) { return lo + next() * (hi - lo); };
    next.int = function (lo, hi) { return lo + Math.floor(next() * (hi - lo + 1)); };
    next.pick = function (arr) { return arr[Math.floor(next() * arr.length)]; };
    next.chance = function (p) { return next() < p; };
    next.shuffle = function (arr) {
      var a2 = arr.slice();
      for (var i = a2.length - 1; i > 0; i--) { var j = Math.floor(next() * (i + 1)); var t = a2[i]; a2[i] = a2[j]; a2[j] = t; }
      return a2;
    };
    next.gauss = function (mean, sd) {
      var u = Math.max(1e-9, next()), v = next();
      return mean + sd * Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
    };
    next.state = function () { return a >>> 0; };
    return next;
  }
  function fmtNum(n) {
    if (n == null || isNaN(n)) return "0";
    var neg = n < 0; n = Math.abs(n);
    var s;
    if (n >= 1e9) s = (n / 1e9).toFixed(2) + "B";
    else if (n >= 1e6) s = (n / 1e6).toFixed(2) + "M";
    else if (n >= 1e4) s = (n / 1e3).toFixed(1) + "k";
    else s = String(Math.round(n));
    return (neg ? "-" : "") + s;
  }
  function fmtMoney(n) { return "$" + fmtNum(n); }
  function fmtClock(minutes) {
    minutes = ((Math.floor(minutes) % 1440) + 1440) % 1440;
    var h = Math.floor(minutes / 60), m = minutes % 60;
    return (h < 10 ? "0" : "") + h + ":" + (m < 10 ? "0" : "") + m;
  }
  function deepClone(o) { return o == null ? o : JSON.parse(JSON.stringify(o)); }
  function weightedPick(rand, entries) {
    var total = 0, i;
    for (i = 0; i < entries.length; i++) total += Math.max(0, entries[i].weight || 0);
    if (total <= 0) return entries.length ? entries[0] : null;
    var roll = rand() * total;
    for (i = 0; i < entries.length; i++) { roll -= Math.max(0, entries[i].weight || 0); if (roll <= 0) return entries[i]; }
    return entries[entries.length - 1];
  }
  function byId(list) { var m = {}; (list || []).forEach(function (x) { m[x.id] = x; }); return m; }
  function el(tag, cls, text) {
    if (WBP.ui && WBP.ui.el) { try { return WBP.ui.el(tag, cls, text); } catch (e) { /* fall through */ } }
    var node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text != null) node.textContent = text;
    return node;
  }
  function button(label, cls, fn) {
    var b = el("button", cls || "gd-btn", label);
    b.type = "button";
    if (fn) b.addEventListener("click", function (ev) { ev.preventDefault(); fn(ev); });
    return b;
  }
  function clear(node) { while (node && node.firstChild) node.removeChild(node.firstChild); return node; }
  function storageFor(ctx, prefix) {
    var store = (ctx && ctx.storage) || WBP.storage || null;
    var mem = {};
    return {
      get: function (key, def) {
        try { if (store && store.get) { var v = store.get(prefix + key, def); return v == null ? def : v; } } catch (e) {}
        return Object.prototype.hasOwnProperty.call(mem, key) ? mem[key] : def;
      },
      set: function (key, val) {
        mem[key] = val;
        try { if (store && store.set) store.set(prefix + key, val); } catch (e) {}
      },
      remove: function (key) {
        delete mem[key];
        try { if (store && store.remove) store.remove(prefix + key); else if (store && store.set) store.set(prefix + key, null); } catch (e) {}
      }
    };
  }
  /* ---------- WebAudio synth: no assets, all oscillators/noise ---------- */
  var SCALES = {
    major: [0, 2, 4, 5, 7, 9, 11], minor: [0, 2, 3, 5, 7, 8, 10],
    pentatonic: [0, 2, 4, 7, 9], dorian: [0, 2, 3, 5, 7, 9, 10],
    lydian: [0, 2, 4, 6, 7, 9, 11], wholeTone: [0, 2, 4, 6, 8, 10],
    hirajoshi: [0, 2, 3, 7, 8], blues: [0, 3, 5, 6, 7, 10]
  };
  var NOTE_NAMES = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"];
  function midiToFreq(m) { return 440 * Math.pow(2, (m - 69) / 12); }
  function noteName(m) { return NOTE_NAMES[((m % 12) + 12) % 12] + (Math.floor(m / 12) - 1); }
  var SFX = {
    click:      { wave: "triangle", notes: [76], dur: 0.07, gain: 0.10, slide: -4 },
    confirm:    { wave: "triangle", notes: [72, 76, 79], dur: 0.11, gain: 0.12, gap: 0.07 },
    cancel:     { wave: "triangle", notes: [67, 62], dur: 0.12, gain: 0.10, gap: 0.08 },
    error:      { wave: "square",   notes: [46, 45], dur: 0.16, gain: 0.06, gap: 0.10 },
    chop:       { wave: "noise",    notes: [50], dur: 0.10, gain: 0.20, filter: 900 },
    mine:       { wave: "noise",    notes: [72], dur: 0.14, gain: 0.16, filter: 3200 },
    splash:     { wave: "noise",    notes: [60], dur: 0.35, gain: 0.14, filter: 700, sweep: 2400 },
    catchFish:  { wave: "sine",     notes: [69, 76, 81, 88], dur: 0.13, gain: 0.13, gap: 0.08 },
    craft:      { wave: "triangle", notes: [64, 69, 76], dur: 0.12, gain: 0.12, gap: 0.09 },
    build:      { wave: "triangle", notes: [57, 61, 64, 69], dur: 0.14, gain: 0.12, gap: 0.10 },
    eat:        { wave: "sine",     notes: [62, 66], dur: 0.10, gain: 0.10, gap: 0.09 },
    hurt:       { wave: "sawtooth", notes: [55, 50], dur: 0.18, gain: 0.08, gap: 0.10 },
    levelup:    { wave: "triangle", notes: [72, 76, 79, 84, 88], dur: 0.16, gain: 0.13, gap: 0.09 },
    rescue:     { wave: "triangle", notes: [69, 72, 76, 81, 84, 88, 93], dur: 0.22, gain: 0.14, gap: 0.13 },
    trainArrive:{ wave: "sine",     notes: [76, 72], dur: 0.28, gain: 0.11, gap: 0.22 },
    trainDepart:{ wave: "sine",     notes: [72, 76], dur: 0.28, gain: 0.11, gap: 0.22 },
    coin:       { wave: "square",   notes: [88, 93], dur: 0.09, gain: 0.05, gap: 0.06 },
    buildLine:  { wave: "triangle", notes: [60, 64, 67, 72], dur: 0.13, gain: 0.11, gap: 0.08 },
    station:    { wave: "triangle", notes: [67, 72, 76], dur: 0.12, gain: 0.11, gap: 0.08 },
    cardFlip:   { wave: "noise",    notes: [80], dur: 0.16, gain: 0.10, filter: 4200, sweep: 900 },
    shuffle:    { wave: "noise",    notes: [74], dur: 0.45, gain: 0.08, filter: 2600, sweep: 5000 },
    chime:      { wave: "sine",     notes: [84, 88, 91], dur: 0.55, gain: 0.10, gap: 0.16 },
    bell:       { wave: "sine",     notes: [76], dur: 1.10, gain: 0.14, partials: [2.01, 2.74, 3.76] },
    sparkle:    { wave: "sine",     notes: [91, 95, 98, 103], dur: 0.30, gain: 0.07, gap: 0.07 },
    thunder:    { wave: "noise",    notes: [36], dur: 0.90, gain: 0.22, filter: 220 },
    rainLoop:   { wave: "noise",    notes: [60], dur: 1.20, gain: 0.05, filter: 1400 },
    waveLoop:   { wave: "noise",    notes: [48], dur: 1.60, gain: 0.07, filter: 480, sweep: 900 },
    pop:        { wave: "sine",     notes: [79], dur: 0.08, gain: 0.12, slide: 12 },
    unlock:     { wave: "triangle", notes: [72, 79, 84], dur: 0.14, gain: 0.12, gap: 0.09 },
    quest:      { wave: "triangle", notes: [69, 74, 78, 81], dur: 0.15, gain: 0.12, gap: 0.10 }
  };
  function AudioEngine() {
    this.ctx = null; this.master = null; this.muted = false; this.musicTimer = null; this.musicStep = 0;
  }
  AudioEngine.prototype.ensure = function () {
    if (this.ctx) { if (this.ctx.state === "suspended") this.ctx.resume(); return true; }
    var AC = root.AudioContext || root.webkitAudioContext;
    if (!AC) return false;
    try {
      this.ctx = new AC();
      this.master = this.ctx.createGain(); this.master.gain.value = 0.9;
      var comp = this.ctx.createDynamicsCompressor();
      this.master.connect(comp); comp.connect(this.ctx.destination);
      return true;
    } catch (e) { return false; }
  };
  AudioEngine.prototype.tone = function (midi, when, dur, wave, gain, slide, partials) {
    var ctx = this.ctx, osc = ctx.createOscillator(), g = ctx.createGain();
    osc.type = wave || "sine"; osc.frequency.setValueAtTime(midiToFreq(midi), when);
    if (slide) osc.frequency.exponentialRampToValueAtTime(Math.max(30, midiToFreq(midi + slide)), when + dur);
    g.gain.setValueAtTime(0.0001, when);
    g.gain.exponentialRampToValueAtTime(Math.max(0.0002, gain), when + 0.015);
    g.gain.exponentialRampToValueAtTime(0.0001, when + dur);
    osc.connect(g); g.connect(this.master); osc.start(when); osc.stop(when + dur + 0.05);
    var self = this;
    (partials || []).forEach(function (p, i) {
      var o2 = ctx.createOscillator(), g2 = ctx.createGain();
      o2.type = "sine"; o2.frequency.value = midiToFreq(midi) * p;
      g2.gain.setValueAtTime(gain * 0.35 / (i + 1), when);
      g2.gain.exponentialRampToValueAtTime(0.0001, when + dur * 0.7);
      o2.connect(g2); g2.connect(self.master); o2.start(when); o2.stop(when + dur);
    });
  };
  AudioEngine.prototype.noise = function (when, dur, gain, filterFreq, sweepTo) {
    var ctx = this.ctx, len = Math.max(1, Math.floor(ctx.sampleRate * dur));
    var buf = ctx.createBuffer(1, len, ctx.sampleRate), data = buf.getChannelData(0);
    for (var i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / len * 0.4);
    var src = ctx.createBufferSource(); src.buffer = buf;
    var filt = ctx.createBiquadFilter(); filt.type = "lowpass";
    filt.frequency.setValueAtTime(filterFreq || 1200, when);
    if (sweepTo) filt.frequency.exponentialRampToValueAtTime(sweepTo, when + dur);
    var g = ctx.createGain();
    g.gain.setValueAtTime(gain, when);
    g.gain.exponentialRampToValueAtTime(0.0001, when + dur);
    src.connect(filt); filt.connect(g); g.connect(this.master);
    src.start(when); src.stop(when + dur + 0.05);
  };
  AudioEngine.prototype.play = function (name) {
    if (this.muted || !this.ensure()) return;
    var spec = SFX[name] || SFX.click, t = this.ctx.currentTime + 0.01;
    var gap = spec.gap || 0;
    for (var i = 0; i < spec.notes.length; i++) {
      if (spec.wave === "noise") this.noise(t + i * gap, spec.dur, spec.gain, spec.filter, spec.sweep);
      else this.tone(spec.notes[i], t + i * gap, spec.dur, spec.wave, spec.gain, spec.slide, spec.partials);
    }
  };
  AudioEngine.prototype.startMusic = function (opts) {
    this.stopMusic();
    if (this.muted || !this.ensure()) return;
    if (this.ctx.state !== "running") {
      /* browsers block audio before a user gesture: defer until first tap */
      var self = this;
      this._pendingMusic = opts;
      if (!this._gestureHook && typeof document !== "undefined") {
        this._gestureHook = function () {
          document.removeEventListener("pointerdown", self._gestureHook);
          self._gestureHook = null;
          if (self._pendingMusic && !self.muted) {
            var pending = self._pendingMusic;
            self._pendingMusic = null;
            self.ensure();
            self.startMusic(pending);
          }
        };
        document.addEventListener("pointerdown", this._gestureHook);
      }
      return;
    }
    opts = opts || {};
    var scale = SCALES[opts.scale] || SCALES.pentatonic;
    var rootNote = opts.root || 57, tempo = opts.tempo || 420, wave = opts.wave || "triangle";
    var rand = rng(opts.seed || "music"), self = this, degree = 4;
    var chordRoots = opts.chords || [0, -4, 5, -2];
    function step() {
      if (!self.ctx || self.muted) return;
      var t = self.ctx.currentTime + 0.03, bar = Math.floor(self.musicStep / 8);
      if (self.musicStep % 8 === 0) {
        var cr = rootNote + chordRoots[bar % chordRoots.length];
        [0, 4, 7].forEach(function (iv) { self.tone(cr + iv, t, tempo * 7.5 / 1000, "sine", 0.035); });
        self.tone(cr - 12, t, tempo * 7.5 / 1000, "sine", 0.05);
      }
      if (rand.chance(0.78)) {
        degree = clamp(degree + rand.int(-2, 2), 0, scale.length * 2 - 1);
        var midi = rootNote + 12 + scale[degree % scale.length] + 12 * Math.floor(degree / scale.length);
        self.tone(midi, t, tempo * 1.6 / 1000, wave, 0.055);
      }
      self.musicStep++;
    }
    step();
    this.musicTimer = setInterval(step, tempo);
  };
  AudioEngine.prototype.stopMusic = function () {
    this._pendingMusic = null;
    if (this.musicTimer) { clearInterval(this.musicTimer); this.musicTimer = null; }
  };
  AudioEngine.prototype.setMuted = function (m) {
    this.muted = !!m;
    if (this.muted) this.stopMusic();
    if (this.master) this.master.gain.value = this.muted ? 0 : 0.9;
  };
  AudioEngine.prototype.destroy = function () {
    this.stopMusic();
    if (this.ctx && this.ctx.close) { try { this.ctx.close(); } catch (e) {} }
    this.ctx = null;
  };
  /* ---------- particles (canvas, pooled) ---------- */
  function Particles(max) { this.max = max || 420; this.list = []; }
  Particles.prototype.burst = function (x, y, opts) {
    opts = opts || {};
    var n = opts.count || 18, colors = opts.colors || ["#ffd166", "#ffffff"];
    for (var i = 0; i < n && this.list.length < this.max; i++) {
      var ang = (opts.angle != null ? opts.angle : Math.random() * Math.PI * 2) + (Math.random() - 0.5) * (opts.spread || Math.PI * 2);
      var sp = (opts.speed || 90) * (0.35 + Math.random() * 0.9);
      this.list.push({
        x: x, y: y, vx: Math.cos(ang) * sp, vy: Math.sin(ang) * sp - (opts.lift || 0),
        life: 0, ttl: (opts.ttl || 0.8) * (0.5 + Math.random()),
        size: (opts.size || 3) * (0.5 + Math.random()),
        color: colors[Math.floor(Math.random() * colors.length)],
        gravity: opts.gravity != null ? opts.gravity : 160, shape: opts.shape || "circle",
        rot: Math.random() * Math.PI, vr: (Math.random() - 0.5) * 8
      });
    }
  };
  Particles.prototype.update = function (dt) {
    for (var i = this.list.length - 1; i >= 0; i--) {
      var p = this.list[i]; p.life += dt;
      if (p.life >= p.ttl) { this.list.splice(i, 1); continue; }
      p.vy += p.gravity * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.rot += p.vr * dt;
      p.vx *= (1 - 0.9 * dt);
    }
  };
  Particles.prototype.draw = function (ctx) {
    for (var i = 0; i < this.list.length; i++) {
      var p = this.list[i], a = 1 - p.life / p.ttl;
      ctx.save(); ctx.globalAlpha = Math.max(0, a); ctx.fillStyle = p.color;
      ctx.translate(p.x, p.y); ctx.rotate(p.rot);
      if (p.shape === "rect") ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6);
      else if (p.shape === "star") {
        ctx.beginPath();
        for (var k = 0; k < 5; k++) {
          var ang = k * Math.PI * 4 / 5 - Math.PI / 2;
          var px = Math.cos(ang) * p.size, py = Math.sin(ang) * p.size;
          if (k === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
        }
        ctx.closePath(); ctx.fill();
      } else { ctx.beginPath(); ctx.arc(0, 0, p.size / 2, 0, Math.PI * 2); ctx.fill(); }
      ctx.restore();
    }
  };
  Particles.prototype.clear = function () { this.list.length = 0; };
  /* ---------- tutorial overlay ---------- */
  function showTutorial(host, steps, onDone, audio) {
    var idx = 0;
    var overlay = el("div", "gd-tutorial-overlay");
    var card = el("div", "gd-tutorial-card");
    var title = el("h3", "gd-tutorial-title");
    var body = el("p", "gd-tutorial-body");
    var dots = el("div", "gd-tutorial-dots");
    var row = el("div", "gd-row gd-row-end");
    var skip = button("Skip 跳過", "gd-btn gd-btn-ghost", function () { finish(); });
    var next = button("Next 下一步", "gd-btn gd-btn-primary", function () {
      if (audio) audio.play("click");
      idx++; if (idx >= steps.length) finish(); else render();
    });
    row.appendChild(skip); row.appendChild(next);
    card.appendChild(title); card.appendChild(body); card.appendChild(dots); card.appendChild(row);
    overlay.appendChild(card); host.appendChild(overlay);
    function render() {
      title.textContent = steps[idx].title;
      body.textContent = steps[idx].body;
      clear(dots);
      steps.forEach(function (_, i) { dots.appendChild(el("span", "gd-dot" + (i === idx ? " gd-dot-on" : ""))); });
      next.textContent = idx === steps.length - 1 ? "Start 開始" : "Next 下一步";
    }
    function finish() { if (overlay.parentNode) overlay.parentNode.removeChild(overlay); if (onDone) onDone(); }
    render();
    return { close: finish };
  }
  function toast(host, text, kind) {
    var t = el("div", "gd-toast gd-toast-" + (kind || "info"), text);
    host.appendChild(t);
    setTimeout(function () { t.classList.add("gd-toast-show"); }, 16);
    setTimeout(function () {
      t.classList.remove("gd-toast-show");
      setTimeout(function () { if (t.parentNode) t.parentNode.removeChild(t); }, 320);
    }, 2600);
    return t;
  }
  function meter(label, value, max, cls) {
    var wrap = el("div", "gd-meter");
    var head = el("div", "gd-meter-head");
    head.appendChild(el("span", "gd-meter-label", label));
    head.appendChild(el("span", "gd-meter-value", Math.round(value) + "/" + Math.round(max)));
    var track = el("div", "gd-meter-track");
    var fill = el("div", "gd-meter-fill " + (cls || ""));
    fill.style.width = clamp(max ? value / max * 100 : 0, 0, 100) + "%";
    track.appendChild(fill); wrap.appendChild(head); wrap.appendChild(track);
    wrap._fill = fill; wrap._value = head.lastChild;
    wrap.update = function (v, m) {
      fill.style.width = clamp(m ? v / m * 100 : 0, 0, 100) + "%";
      wrap._value.textContent = Math.round(v) + "/" + Math.round(m);
      fill.classList.toggle("gd-meter-low", m && v / m < 0.25);
    };
    return wrap;
  }
  function tabs(host, defs, onSelect) {
    var bar = el("div", "gd-tabs"), btns = {};
    defs.forEach(function (d) {
      var b = button(d.label, "gd-tab", function () { select(d.id); });
      btns[d.id] = b; bar.appendChild(b);
    });
    host.appendChild(bar);
    function select(id) {
      Object.keys(btns).forEach(function (k) { btns[k].classList.toggle("gd-tab-on", k === id); });
      if (onSelect) onSelect(id);
    }
    return { select: select, bar: bar };
  }
  function confirmDialog(host, title, body, yesLabel, onYes) {
    var overlay = el("div", "gd-tutorial-overlay");
    var card = el("div", "gd-tutorial-card");
    card.appendChild(el("h3", "gd-tutorial-title", title));
    card.appendChild(el("p", "gd-tutorial-body", body));
    var row = el("div", "gd-row gd-row-end");
    row.appendChild(button("Cancel 取消", "gd-btn gd-btn-ghost", function () { close(); }));
    row.appendChild(button(yesLabel || "Confirm 確認", "gd-btn gd-btn-danger", function () { close(); if (onYes) onYes(); }));
    card.appendChild(row); overlay.appendChild(card); host.appendChild(overlay);
    function close() { if (overlay.parentNode) overlay.parentNode.removeChild(overlay); }
    return { close: close };
  }
  /* grid pathfinding shared by castaway (tiles) — A* */
  function astar(width, height, start, goal, passable, costFn) {
    var open = [], came = {}, gScore = {}, closed = {};
    function key(x, y) { return x + "," + y; }
    function h(x, y) { return Math.abs(x - goal.x) + Math.abs(y - goal.y); }
    gScore[key(start.x, start.y)] = 0;
    open.push({ x: start.x, y: start.y, f: h(start.x, start.y) });
    var dirs = [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]];
    var guard = 0;
    while (open.length && guard++ < width * height * 4) {
      var bestI = 0;
      for (var i = 1; i < open.length; i++) if (open[i].f < open[bestI].f) bestI = i;
      var cur = open.splice(bestI, 1)[0], ck = key(cur.x, cur.y);
      if (closed[ck]) continue;
      closed[ck] = true;
      if (cur.x === goal.x && cur.y === goal.y) {
        var path = [{ x: cur.x, y: cur.y }], k = ck;
        while (came[k]) { path.unshift(came[k]); k = key(came[k].x, came[k].y); }
        return path;
      }
      for (var d = 0; d < dirs.length; d++) {
        var nx = cur.x + dirs[d][0], ny = cur.y + dirs[d][1];
        if (nx < 0 || ny < 0 || nx >= width || ny >= height) continue;
        if (!passable(nx, ny)) continue;
        var step = (dirs[d][0] && dirs[d][1]) ? 1.4142 : 1;
        if (costFn) step *= costFn(nx, ny);
        var ng = (gScore[ck] || 0) + step, nk = key(nx, ny);
        if (gScore[nk] == null || ng < gScore[nk]) {
          gScore[nk] = ng; came[nk] = { x: cur.x, y: cur.y };
          open.push({ x: nx, y: ny, f: ng + h(nx, ny) });
        }
      }
    }
    return null;
  }
  /* Dijkstra over a weighted graph {nodeId: [{to, w, meta}]} */
  function dijkstra(graph, start, goal) {
    var distMap = {}, prev = {}, visited = {}, queue = [{ id: start, d: 0 }];
    distMap[start] = 0;
    while (queue.length) {
      queue.sort(function (a, b) { return a.d - b.d; });
      var cur = queue.shift();
      if (visited[cur.id]) continue;
      visited[cur.id] = true;
      if (goal != null && cur.id === goal) break;
      var edges = graph[cur.id] || [];
      for (var i = 0; i < edges.length; i++) {
        var nd = cur.d + edges[i].w;
        if (distMap[edges[i].to] == null || nd < distMap[edges[i].to]) {
          distMap[edges[i].to] = nd;
          prev[edges[i].to] = { from: cur.id, edge: edges[i] };
          queue.push({ id: edges[i].to, d: nd });
        }
      }
    }
    return { dist: distMap, prev: prev };
  }
  function reconstructPath(prev, start, goal) {
    if (start === goal) return { nodes: [start], edges: [] };
    if (!prev[goal]) return null;
    var nodes = [goal], edges = [], cur = goal, guard = 0;
    while (cur !== start && guard++ < 10000) {
      var p = prev[cur]; if (!p) return null;
      edges.unshift(p.edge); nodes.unshift(p.from); cur = p.from;
    }
    return { nodes: nodes, edges: edges };
  }
  WBP.GamesD = {
    clamp: clamp, lerp: lerp, dist: dist, dist2: dist2, hashSeed: hashSeed, rng: rng,
    fmtNum: fmtNum, fmtMoney: fmtMoney, fmtClock: fmtClock, deepClone: deepClone,
    weightedPick: weightedPick, byId: byId, el: el, button: button, clear: clear,
    storageFor: storageFor, SCALES: SCALES, SFX: SFX, midiToFreq: midiToFreq, noteName: noteName,
    AudioEngine: AudioEngine, Particles: Particles, showTutorial: showTutorial, toast: toast,
    meter: meter, tabs: tabs, confirmDialog: confirmDialog, astar: astar,
    dijkstra: dijkstra, reconstructPath: reconstructPath, VERSION: "1.0.0"
  };
})(typeof window !== "undefined" ? window : globalThis);

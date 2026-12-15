
/* WhiskyBossPad gamesa shared core: math, rng, audio synth, particles, UI shell.
   Copyright (c) WhiskyBoss, All Rights Reserved. */
(function (g) {
  'use strict';
  g.WBP = g.WBP || {};
  var WBP = g.WBP;

  /* ---------- math ---------- */
  function clamp(v, a, b) { return v < a ? a : (v > b ? b : v); }
  function clamp01(v) { return clamp(v, 0, 1); }
  function lerp(a, b, t) { return a + (b - a) * t; }
  function invLerp(a, b, v) { return b === a ? 0 : (v - a) / (b - a); }
  function remap(v, a, b, c, d) { return lerp(c, d, clamp01(invLerp(a, b, v))); }
  function dist(x1, y1, x2, y2) { var dx = x2 - x1, dy = y2 - y1; return Math.sqrt(dx * dx + dy * dy); }
  function dist2(x1, y1, x2, y2) { var dx = x2 - x1, dy = y2 - y1; return dx * dx + dy * dy; }
  function angleTo(x1, y1, x2, y2) { return Math.atan2(y2 - y1, x2 - x1); }
  function angleDiff(a, b) {
    var d = (a - b) % (Math.PI * 2);
    if (d > Math.PI) d -= Math.PI * 2;
    if (d < -Math.PI) d += Math.PI * 2;
    return d;
  }
  function wrap(v, n) { return ((v % n) + n) % n; }
  function sign(v) { return v > 0 ? 1 : (v < 0 ? -1 : 0); }
  function approach(v, target, step) {
    if (v < target) return Math.min(target, v + step);
    return Math.max(target, v - step);
  }
  function smoothstep(a, b, v) { var t = clamp01(invLerp(a, b, v)); return t * t * (3 - 2 * t); }
  function fmtTime(sec) {
    sec = Math.max(0, Math.ceil(sec));
    var m = Math.floor(sec / 60), s = sec % 60;
    return m + ':' + (s < 10 ? '0' : '') + s;
  }
  function fmtNum(n) {
    if (Math.abs(n) >= 1000000) return (n / 1000000).toFixed(2) + 'M';
    if (Math.abs(n) >= 10000) return (n / 1000).toFixed(1) + 'k';
    return String(Math.round(n));
  }
  var EASING = {
    linear: function (t) { return t; },
    inQuad: function (t) { return t * t; },
    outQuad: function (t) { return 1 - (1 - t) * (1 - t); },
    inOutQuad: function (t) { return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2; },
    inCubic: function (t) { return t * t * t; },
    outCubic: function (t) { return 1 - Math.pow(1 - t, 3); },
    inOutCubic: function (t) { return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; },
    outBack: function (t) { var c = 1.70158; return 1 + (c + 1) * Math.pow(t - 1, 3) + c * Math.pow(t - 1, 2); },
    outElastic: function (t) {
      if (t === 0 || t === 1) return t;
      return Math.pow(2, -10 * t) * Math.sin((t * 10 - 0.75) * (2 * Math.PI / 3)) + 1;
    },
    outBounce: function (t) {
      var n1 = 7.5625, d1 = 2.75;
      if (t < 1 / d1) return n1 * t * t;
      if (t < 2 / d1) return n1 * (t -= 1.5 / d1) * t + 0.75;
      if (t < 2.5 / d1) return n1 * (t -= 2.25 / d1) * t + 0.9375;
      return n1 * (t -= 2.625 / d1) * t + 0.984375;
    },
    inSine: function (t) { return 1 - Math.cos(t * Math.PI / 2); },
    outSine: function (t) { return Math.sin(t * Math.PI / 2); },
    inOutSine: function (t) { return -(Math.cos(Math.PI * t) - 1) / 2; }
  };

  /* ---------- seeded rng ---------- */
  function rng(seed) {
    var s = (seed >>> 0) || 1;
    function next() {
      s |= 0; s = (s + 0x6D2B79F5) | 0;
      var t = Math.imul(s ^ (s >>> 15), 1 | s);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    }
    next.range = function (a, b) { return a + next() * (b - a); };
    next.int = function (a, b) { return a + Math.floor(next() * (b - a + 1)); };
    next.pick = function (arr) { return arr[Math.floor(next() * arr.length)]; };
    next.chance = function (p) { return next() < p; };
    next.shuffle = function (arr) {
      var a = arr.slice();
      for (var i = a.length - 1; i > 0; i--) {
        var j = Math.floor(next() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t;
      }
      return a;
    };
    next.sign = function () { return next() < 0.5 ? -1 : 1; };
    next.gauss = function (mean, sd) {
      var u = Math.max(1e-9, next()), v = next();
      return mean + sd * Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
    };
    return next;
  }
  function hashSeed(str) {
    var h = 2166136261;
    for (var i = 0; i < String(str).length; i++) {
      h ^= String(str).charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }

  /* ---------- value noise (deterministic, tileable-ish) ---------- */
  function makeNoise(seed) {
    var perm = new Uint8Array(512), r = rng(seed), p = [];
    var i, j, t;
    for (i = 0; i < 256; i++) p.push(i);
    for (i = 255; i > 0; i--) { j = Math.floor(r() * (i + 1)); t = p[i]; p[i] = p[j]; p[j] = t; }
    for (i = 0; i < 512; i++) perm[i] = p[i & 255];
    function grad(h, x, y) {
      switch (h & 7) {
        case 0: return x + y; case 1: return x - y;
        case 2: return -x + y; case 3: return -x - y;
        case 4: return x; case 5: return -x;
        case 6: return y; default: return -y;
      }
    }
    function fade(t) { return t * t * t * (t * (t * 6 - 15) + 10); }
    function noise2(x, y) {
      var X = Math.floor(x) & 255, Y = Math.floor(y) & 255;
      x -= Math.floor(x); y -= Math.floor(y);
      var u = fade(x), v = fade(y);
      var a = perm[X] + Y, b = perm[X + 1] + Y;
      return lerp(
        lerp(grad(perm[a], x, y), grad(perm[b], x - 1, y), u),
        lerp(grad(perm[a + 1], x, y - 1), grad(perm[b + 1], x - 1, y - 1), u), v) * 0.7071;
    }
    noise2.fbm = function (x, y, oct) {
      var sum = 0, amp = 0.5, f = 1, norm = 0;
      for (var o = 0; o < (oct || 4); o++) {
        sum += amp * noise2(x * f, y * f);
        norm += amp; amp *= 0.5; f *= 2.03;
      }
      return sum / norm;
    };
    return noise2;
  }

  /* ---------- colour ---------- */
  function hexRgb(hex) {
    var n = parseInt(hex.slice(1), 16);
    return { r: (n >> 16) & 255, g: (n >> 8) & 255, b: n & 255 };
  }
  function rgbCss(r, g2, b, a) {
    if (a === undefined) return 'rgb(' + (r | 0) + ',' + (g2 | 0) + ',' + (b | 0) + ')';
    return 'rgba(' + (r | 0) + ',' + (g2 | 0) + ',' + (b | 0) + ',' + a + ')';
  }
  function lerpColor(c1, c2, t) {
    var a = hexRgb(c1), b = hexRgb(c2);
    return rgbCss(lerp(a.r, b.r, t), lerp(a.g, b.g, t), lerp(a.b, b.b, t));
  }
  function shade(hex, amt) {
    var c = hexRgb(hex);
    return rgbCss(clamp(c.r + amt, 0, 255), clamp(c.g + amt, 0, 255), clamp(c.b + amt, 0, 255));
  }
  function hsl(h, s, l, a) {
    if (a === undefined) return 'hsl(' + (h % 360) + ',' + s + '%,' + l + '%)';
    return 'hsla(' + (h % 360) + ',' + s + '%,' + l + '%,' + a + ')';
  }
  var PALETTES = {
    sunset: ['#2b1055', '#7597de', '#ff7e5f', '#feb47b', '#ffe8c9'],
    ocean: ['#02111b', '#0b3954', '#087e8b', '#bfd7ea', '#ff6663'],
    forest: ['#0d2818', '#1b4332', '#2d6a4f', '#74c69d', '#d8f3dc'],
    neon: ['#0f0f1a', '#ff2e88', '#00e5ff', '#ffe600', '#7c4dff'],
    magma: ['#12002f', '#5c164e', '#c33c54', '#ff8c42', '#ffd23f'],
    ice: ['#0a1a2f', '#145da0', '#2e8bc0', '#b1d4e0', '#ffffff'],
    desert: ['#3d2b1f', '#8a5a44', '#c08552', '#e6ccb2', '#fff1e0'],
    candy: ['#5a189a', '#ff70a6', '#ff9770', '#ffd670', '#e9ff70'],
    mono: ['#111111', '#444444', '#777777', '#aaaaaa', '#eeeeee'],
    aurora: ['#04121e', '#0b3d5c', '#0fa3a3', '#7bf1a8', '#e0fff4']
  };

  /* ---------- grid + pathfinding ---------- */
  function inBounds(x, y, w, h) { return x >= 0 && y >= 0 && x < w && y < h; }
  function floodFill(w, h, sx, sy, passable, limit) {
    var seen = new Uint8Array(w * h), out = [], stack = [[sx, sy]];
    limit = limit || w * h;
    while (stack.length && out.length < limit) {
      var cur = stack.pop(), x = cur[0], y = cur[1];
      if (!inBounds(x, y, w, h)) continue;
      var idx = y * w + x;
      if (seen[idx] || !passable(x, y)) continue;
      seen[idx] = 1; out.push([x, y]);
      stack.push([x + 1, y], [x - 1, y], [x, y + 1], [x, y - 1]);
    }
    return out;
  }
  function astar(w, h, sx, sy, tx, ty, passable, costFn) {
    if (!passable(tx, ty)) return null;
    var open = [], came = {}, gScore = {}, closed = {};
    function key(x, y) { return y * w + x; }
    function heur(x, y) { return Math.abs(x - tx) + Math.abs(y - ty); }
    open.push({ x: sx, y: sy, f: heur(sx, sy) });
    gScore[key(sx, sy)] = 0;
    var dirs = [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]];
    var guard = w * h * 4;
    while (open.length && guard-- > 0) {
      var bi = 0;
      for (var i = 1; i < open.length; i++) if (open[i].f < open[bi].f) bi = i;
      var cur = open.splice(bi, 1)[0];
      if (cur.x === tx && cur.y === ty) {
        var path = [[cur.x, cur.y]], k = key(cur.x, cur.y);
        while (came[k]) { path.unshift(came[k]); k = key(came[k][0], came[k][1]); }
        return path;
      }
      closed[key(cur.x, cur.y)] = 1;
      for (var d = 0; d < dirs.length; d++) {
        var nx = cur.x + dirs[d][0], ny = cur.y + dirs[d][1];
        if (!inBounds(nx, ny, w, h) || !passable(nx, ny)) continue;
        if (d >= 4 && (!passable(cur.x + dirs[d][0], cur.y) || !passable(cur.x, cur.y + dirs[d][1]))) continue;
        var nk = key(nx, ny);
        if (closed[nk]) continue;
        var step = (d >= 4 ? 1.4142 : 1) * (costFn ? costFn(nx, ny) : 1);
        var ng = (gScore[key(cur.x, cur.y)] || 0) + step;
        if (gScore[nk] === undefined || ng < gScore[nk]) {
          gScore[nk] = ng;
          came[nk] = [cur.x, cur.y];
          open.push({ x: nx, y: ny, f: ng + heur(nx, ny) });
        }
      }
    }
    return null;
  }
  function lineCells(x0, y0, x1, y1) {
    var cells = [], dx = Math.abs(x1 - x0), dy = Math.abs(y1 - y0);
    var sx = x0 < x1 ? 1 : -1, sy = y0 < y1 ? 1 : -1, err = dx - dy, x = x0, y = y0, guard = 10000;
    while (guard-- > 0) {
      cells.push([x, y]);
      if (x === x1 && y === y1) break;
      var e2 = 2 * err;
      if (e2 > -dy) { err -= dy; x += sx; }
      if (e2 < dx) { err += dx; y += sy; }
    }
    return cells;
  }

  /* ---------- particles ---------- */
  function ParticlePool(max) {
    this.max = max || 800;
    this.list = [];
  }
  ParticlePool.prototype.spawn = function (o) {
    if (this.list.length >= this.max) this.list.shift();
    this.list.push({
      x: o.x, y: o.y, vx: o.vx || 0, vy: o.vy || 0,
      life: o.life || 1, maxLife: o.life || 1,
      size: o.size || 3, color: o.color || '#ffffff',
      grav: o.grav || 0, drag: o.drag === undefined ? 0.98 : o.drag,
      shape: o.shape || 'circle', text: o.text || null, grow: o.grow || 0
    });
  };
  ParticlePool.prototype.burst = function (x, y, n, opts) {
    opts = opts || {};
    for (var i = 0; i < n; i++) {
      var a = Math.random() * Math.PI * 2;
      var sp = (opts.speed || 90) * (0.3 + Math.random() * 0.7);
      this.spawn({
        x: x, y: y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - (opts.up || 0),
        life: (opts.life || 0.7) * (0.5 + Math.random()),
        size: (opts.size || 3) * (0.6 + Math.random() * 0.8),
        color: Array.isArray(opts.color) ? opts.color[i % opts.color.length] : (opts.color || '#fff'),
        grav: opts.grav || 0, shape: opts.shape || 'circle'
      });
    }
  };
  ParticlePool.prototype.update = function (dt) {
    for (var i = this.list.length - 1; i >= 0; i--) {
      var p = this.list[i];
      p.life -= dt;
      if (p.life <= 0) { this.list.splice(i, 1); continue; }
      p.vy += p.grav * dt;
      var dr = Math.pow(p.drag, dt * 60);
      p.vx *= dr; p.vy *= dr;
      p.x += p.vx * dt; p.y += p.vy * dt;
      p.size = Math.max(0.2, p.size + p.grow * dt);
    }
  };
  ParticlePool.prototype.draw = function (ctx) {
    for (var i = 0; i < this.list.length; i++) {
      var p = this.list[i], a = clamp01(p.life / p.maxLife);
      ctx.globalAlpha = a;
      ctx.fillStyle = p.color;
      if (p.text) {
        ctx.font = 'bold ' + Math.round(p.size * 4) + 'px system-ui,sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(p.text, p.x, p.y);
      } else if (p.shape === 'rect') {
        ctx.fillRect(p.x - p.size / 2, p.y - p.size / 2, p.size, p.size);
      } else if (p.shape === 'ring') {
        ctx.strokeStyle = p.color; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2); ctx.stroke();
      } else if (p.shape === 'star') {
        ctx.beginPath();
        for (var s = 0; s < 10; s++) {
          var ang = s * Math.PI / 5 - Math.PI / 2;
          var rad = s % 2 ? p.size * 0.45 : p.size;
          var px = p.x + Math.cos(ang) * rad, py = p.y + Math.sin(ang) * rad;
          if (s === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
        }
        ctx.closePath(); ctx.fill();
      } else {
        ctx.beginPath(); ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2); ctx.fill();
      }
    }
    ctx.globalAlpha = 1;
  };
  ParticlePool.prototype.clear = function () { this.list.length = 0; };

  /* ---------- tweens ---------- */
  function Tweens() { this.list = []; }
  Tweens.prototype.add = function (dur, fn, ease, done) {
    this.list.push({ t: 0, dur: dur, fn: fn, ease: EASING[ease] || EASING.outCubic, done: done });
  };
  Tweens.prototype.update = function (dt) {
    for (var i = this.list.length - 1; i >= 0; i--) {
      var tw = this.list[i];
      tw.t += dt;
      var k = clamp01(tw.t / tw.dur);
      tw.fn(tw.ease(k));
      if (k >= 1) { this.list.splice(i, 1); if (tw.done) tw.done(); }
    }
  };
  Tweens.prototype.clear = function () { this.list.length = 0; };

  /* ---------- WebAudio synth ---------- */
  var SCALES = {
    major: [0, 2, 4, 5, 7, 9, 11], minor: [0, 2, 3, 5, 7, 8, 10],
    penta: [0, 2, 4, 7, 9], pentaMinor: [0, 3, 5, 7, 10],
    dorian: [0, 2, 3, 5, 7, 9, 10], lydian: [0, 2, 4, 6, 7, 9, 11],
    blues: [0, 3, 5, 6, 7, 10], whole: [0, 2, 4, 6, 8, 10],
    hirajoshi: [0, 2, 3, 7, 8], insen: [0, 1, 5, 7, 10]
  };
  function noteFreq(midi) { return 440 * Math.pow(2, (midi - 69) / 12); }
  function AudioSynth() {
    this.ctx = null; this.master = null; this.muted = false; this.volume = 0.5;
  }
  AudioSynth.prototype.ensure = function () {
    if (this.ctx) { if (this.ctx.state === 'suspended') this.ctx.resume(); return true; }
    var AC = g.AudioContext || g.webkitAudioContext;
    if (!AC) return false;
    try {
      this.ctx = new AC();
      this.master = this.ctx.createGain();
      this.master.gain.value = this.muted ? 0 : this.volume;
      var comp = this.ctx.createDynamicsCompressor();
      this.master.connect(comp); comp.connect(this.ctx.destination);
      return true;
    } catch (e) { return false; }
  };
  AudioSynth.prototype.setMuted = function (m) {
    this.muted = !!m;
    if (this.master) this.master.gain.value = this.muted ? 0 : this.volume;
  };
  AudioSynth.prototype.tone = function (freq, dur, opts) {
    if (!this.ensure()) return;
    opts = opts || {};
    var t0 = this.ctx.currentTime + (opts.delay || 0);
    var osc = this.ctx.createOscillator(), gain = this.ctx.createGain();
    osc.type = opts.type || 'sine';
    osc.frequency.setValueAtTime(freq, t0);
    if (opts.slideTo) osc.frequency.exponentialRampToValueAtTime(Math.max(20, opts.slideTo), t0 + dur);
    var peak = opts.gain === undefined ? 0.18 : opts.gain;
    var atk = opts.attack === undefined ? 0.008 : opts.attack;
    gain.gain.setValueAtTime(0.0001, t0);
    gain.gain.exponentialRampToValueAtTime(Math.max(0.0002, peak), t0 + atk);
    gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    var node = gain;
    if (opts.filter) {
      var f = this.ctx.createBiquadFilter();
      f.type = opts.filterType || 'lowpass'; f.frequency.value = opts.filter;
      gain.connect(f); node = f;
    }
    osc.connect(gain); node.connect(this.master);
    osc.start(t0); osc.stop(t0 + dur + 0.05);
  };
  AudioSynth.prototype.noise = function (dur, opts) {
    if (!this.ensure()) return;
    opts = opts || {};
    var t0 = this.ctx.currentTime + (opts.delay || 0);
    var len = Math.max(1, Math.floor(this.ctx.sampleRate * dur));
    var buf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
    var data = buf.getChannelData(0);
    for (var i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / len);
    var src = this.ctx.createBufferSource(); src.buffer = buf;
    var f = this.ctx.createBiquadFilter();
    f.type = opts.filterType || 'bandpass';
    f.frequency.value = opts.freq || 1200; f.Q.value = opts.q || 0.8;
    var gain = this.ctx.createGain();
    gain.gain.setValueAtTime(opts.gain || 0.15, t0);
    gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    src.connect(f); f.connect(gain); gain.connect(this.master);
    src.start(t0);
  };
  AudioSynth.prototype.note = function (midi, dur, opts) { this.tone(noteFreq(midi), dur || 0.25, opts); };
  AudioSynth.prototype.chord = function (rootMidi, intervals, dur, opts) {
    for (var i = 0; i < intervals.length; i++) {
      var o = {}; for (var k in (opts || {})) o[k] = opts[k];
      o.delay = (o.delay || 0) + i * 0.03;
      this.note(rootMidi + intervals[i], dur || 0.6, o);
    }
  };
  AudioSynth.prototype.arp = function (rootMidi, scaleName, count, stepDur, opts) {
    var scale = SCALES[scaleName] || SCALES.penta;
    for (var i = 0; i < count; i++) {
      var deg = scale[i % scale.length] + 12 * Math.floor(i / scale.length);
      var o = {}; for (var k in (opts || {})) o[k] = opts[k];
      o.delay = (o.delay || 0) + i * (stepDur || 0.12);
      this.note(rootMidi + deg, 0.35, o);
    }
  };
  AudioSynth.prototype.sfx = function (name) {
    switch (name) {
      case 'click': this.tone(660, 0.06, { type: 'triangle', gain: 0.08 }); break;
      case 'select': this.tone(880, 0.09, { type: 'triangle', gain: 0.1 }); break;
      case 'back': this.tone(440, 0.09, { type: 'triangle', gain: 0.08, slideTo: 330 }); break;
      case 'win': this.arp(72, 'major', 8, 0.09, { type: 'triangle', gain: 0.14 }); break;
      case 'lose': this.arp(60, 'minor', 5, 0.16, { type: 'sawtooth', gain: 0.06, filter: 900 }); break;
      case 'coin': this.note(88, 0.1, { type: 'square', gain: 0.05 }); this.note(93, 0.22, { type: 'square', gain: 0.05, delay: 0.07 }); break;
      case 'pop': this.tone(300, 0.12, { slideTo: 900, gain: 0.12 }); break;
      case 'splash': this.noise(0.35, { freq: 700, gain: 0.12, filterType: 'lowpass' }); break;
      case 'fire': this.noise(0.5, { freq: 500, gain: 0.08, filterType: 'lowpass' }); break;
      case 'boom': this.noise(0.7, { freq: 160, gain: 0.3, filterType: 'lowpass' }); this.tone(70, 0.6, { slideTo: 32, gain: 0.3 }); break;
      case 'ping': this.tone(1320, 0.9, { gain: 0.14 }); this.tone(2640, 0.5, { gain: 0.04 }); break;
      case 'echo': this.tone(990, 0.7, { gain: 0.07, delay: 0.18 }); this.tone(740, 0.7, { gain: 0.04, delay: 0.36 }); break;
      case 'alarm': this.tone(880, 0.16, { type: 'square', gain: 0.06 }); this.tone(880, 0.16, { type: 'square', gain: 0.06, delay: 0.2 }); break;
      case 'chop': this.noise(0.08, { freq: 2400, gain: 0.16, filterType: 'highpass' }); break;
      case 'sizzle': this.noise(0.6, { freq: 5200, gain: 0.05, filterType: 'highpass' }); break;
      case 'ding': this.tone(1568, 0.8, { gain: 0.12 }); this.tone(2093, 0.6, { gain: 0.05 }); break;
      case 'whoosh': this.noise(0.4, { freq: 900, gain: 0.1 }); break;
      case 'launch': this.tone(180, 0.7, { type: 'sawtooth', slideTo: 720, gain: 0.07, filter: 1600 }); break;
      case 'orbit': this.chord(64, [0, 7, 12, 16], 1.1, { type: 'sine', gain: 0.09 }); break;
      case 'hurt': this.tone(220, 0.25, { type: 'sawtooth', slideTo: 110, gain: 0.12, filter: 1200 }); break;
      case 'heal': this.arp(69, 'penta', 4, 0.1, { gain: 0.1 }); break;
      case 'unlock': this.chord(67, [0, 4, 7, 12], 0.7, { type: 'triangle', gain: 0.11 }); break;
      case 'tick': this.tone(1200, 0.04, { type: 'square', gain: 0.035 }); break;
      case 'error': this.tone(160, 0.22, { type: 'square', gain: 0.07 }); break;
      default: this.tone(520, 0.08, { gain: 0.06 });
    }
  };
  var sharedAudio = new AudioSynth();

  /* ---------- storage / scores ---------- */
  function makeStore(ctx, prefix) {
    var mem = {};
    function rawGet(k, def) {
      try {
        if (ctx && ctx.storage && ctx.storage.get) return ctx.storage.get(prefix + k, def);
        if (WBP.storage && WBP.storage.get) return WBP.storage.get(prefix + k, def);
      } catch (e) { /* fall through */ }
      return (k in mem) ? mem[k] : def;
    }
    function rawSet(k, v) {
      mem[k] = v;
      try {
        if (ctx && ctx.storage && ctx.storage.set) ctx.storage.set(prefix + k, v);
        else if (WBP.storage && WBP.storage.set) WBP.storage.set(prefix + k, v);
      } catch (e) { /* ignore */ }
    }
    return {
      get: rawGet, set: rawSet,
      best: function (k) { return rawGet('best:' + k, 0) || 0; },
      recordBest: function (k, v) {
        var b = rawGet('best:' + k, 0) || 0;
        if (v > b) { rawSet('best:' + k, v); return true; }
        return false;
      },
      unlocked: function () { return Math.max(1, rawGet('unlocked', 1) || 1); },
      unlockTo: function (n) { if (n > this.unlocked()) rawSet('unlocked', n); },
      stars: function () { return rawGet('stars', {}) || {}; },
      setStars: function (id, n) {
        var s = this.stars();
        if (!s[id] || n > s[id]) { s[id] = n; rawSet('stars', s); }
      },
      totalStars: function () {
        var s = this.stars(), t = 0;
        for (var k in s) t += s[k];
        return t;
      }
    };
  }

  /* ---------- DOM shell (browser only; never called at load) ---------- */
  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text !== undefined && text !== null) n.textContent = text;
    return n;
  }
  function button(label, fn, cls) {
    var b = el('button', 'ga-btn ' + (cls || ''), label);
    b.type = 'button';
    b.addEventListener('click', function (ev) { ev.preventDefault(); sharedAudio.sfx('click'); fn(ev); });
    return b;
  }
  function slider(label, min, max, val, step, fn) {
    var wrapEl = el('label', 'ga-slider');
    var lab = el('span', 'ga-slider-label', label);
    var input = document.createElement('input');
    input.type = 'range'; input.min = min; input.max = max; input.value = val; input.step = step || 1;
    var valEl = el('span', 'ga-slider-val', String(val));
    input.addEventListener('input', function () { valEl.textContent = input.value; fn(parseFloat(input.value)); });
    wrapEl.appendChild(lab); wrapEl.appendChild(input); wrapEl.appendChild(valEl);
    wrapEl.input = input; wrapEl.setVal = function (v) { input.value = v; valEl.textContent = v; };
    return wrapEl;
  }
  function toggle(label, val, fn) {
    var b = button((val ? '☑ ' : '☐ ') + label, function () {
      val = !val; b.textContent = (val ? '☑ ' : '☐ ') + label; fn(val);
    }, 'ga-toggle');
    b.setVal = function (v) { val = !!v; b.textContent = (val ? '☑ ' : '☐ ') + label; };
    return b;
  }
  function makeShell(host, opts) {
    opts = opts || {};
    host.innerHTML = '';
    var root = el('div', 'ga-root ' + (opts.theme || ''));
    var top = el('div', 'ga-topbar');
    var title = el('div', 'ga-title', (opts.icon || '') + ' ' + (opts.title || 'Game'));
    var hud = el('div', 'ga-hud');
    var topBtns = el('div', 'ga-topbtns');
    top.appendChild(title); top.appendChild(hud); top.appendChild(topBtns);
    var main = el('div', 'ga-main');
    var stage = el('div', 'ga-stage');
    var canvas = document.createElement('canvas');
    canvas.className = 'ga-canvas';
    canvas.width = opts.width || 960;
    canvas.height = opts.height || 640;
    canvas.setAttribute('tabindex', '0');
    stage.appendChild(canvas);
    var side = el('div', 'ga-side');
    main.appendChild(stage); main.appendChild(side);
    var bottom = el('div', 'ga-bottombar');
    var overlay = el('div', 'ga-overlay ga-hidden');
    root.appendChild(top); root.appendChild(main); root.appendChild(bottom); root.appendChild(overlay);
    host.appendChild(root);
    function showOverlay(buildFn) {
      overlay.innerHTML = '';
      var card = el('div', 'ga-card');
      buildFn(card);
      overlay.appendChild(card);
      overlay.classList.remove('ga-hidden');
      return card;
    }
    function hideOverlay() { overlay.classList.add('ga-hidden'); overlay.innerHTML = ''; }
    function menuCard(card, heading, sub) {
      card.appendChild(el('h2', 'ga-card-title', heading));
      if (sub) card.appendChild(el('p', 'ga-card-sub', sub));
      var col = el('div', 'ga-menu-col');
      card.appendChild(col);
      return col;
    }
    function levelGrid(card, levels, unlocked, stars, onPick) {
      var grid = el('div', 'ga-level-grid');
      levels.forEach(function (lv, i) {
        var locked = i + 1 > unlocked;
        var st = stars[lv.id] || 0;
        var label = locked ? '🔒' : String(i + 1);
        var b = button(label, function () { if (!locked) onPick(i); }, 'ga-level-btn' + (locked ? ' ga-locked' : ''));
        b.title = lv.name;
        if (st) b.appendChild(el('span', 'ga-level-stars', '★'.repeat(st)));
        grid.appendChild(b);
      });
      card.appendChild(grid);
      return grid;
    }
    function tutorialCard(card, titleText, steps, onDone) {
      card.appendChild(el('h2', 'ga-card-title', titleText));
      var list = el('ol', 'ga-tutorial');
      steps.forEach(function (s) { list.appendChild(el('li', '', s)); });
      card.appendChild(list);
      var col = el('div', 'ga-menu-col');
      col.appendChild(button('Got it — play!', onDone, 'ga-btn-primary'));
      card.appendChild(col);
    }
    function toast(text) {
      var t = el('div', 'ga-toast', text);
      root.appendChild(t);
      setTimeout(function () { t.classList.add('ga-toast-show'); }, 10);
      setTimeout(function () { t.classList.remove('ga-toast-show'); }, 2400);
      setTimeout(function () { if (t.parentNode) t.parentNode.removeChild(t); }, 2900);
    }
    return {
      root: root, top: top, title: title, hud: hud, topBtns: topBtns,
      main: main, stage: stage, canvas: canvas, ctx2d: canvas.getContext('2d'),
      side: side, bottom: bottom, overlay: overlay,
      showOverlay: showOverlay, hideOverlay: hideOverlay,
      menuCard: menuCard, levelGrid: levelGrid, tutorialCard: tutorialCard,
      toast: toast,
      setHud: function (html) { hud.innerHTML = html; }
    };
  }
  function pointerPos(canvas, ev) {
    var r = canvas.getBoundingClientRect();
    var cx = (ev.touches && ev.touches[0]) ? ev.touches[0].clientX : ev.clientX;
    var cy = (ev.touches && ev.touches[0]) ? ev.touches[0].clientY : ev.clientY;
    return {
      x: (cx - r.left) * canvas.width / Math.max(1, r.width),
      y: (cy - r.top) * canvas.height / Math.max(1, r.height)
    };
  }
  function bindPointer(canvas, handlers, disposers) {
    var down = false, last = null;
    function pd(ev) {
      ev.preventDefault(); canvas.focus && canvas.focus();
      down = true; last = pointerPos(canvas, ev);
      if (handlers.down) handlers.down(last, ev);
    }
    function pm(ev) {
      if (!down && !handlers.hover) return;
      var p = pointerPos(canvas, ev);
      if (handlers.move) handlers.move(p, last, down, ev);
      last = p;
    }
    function pu(ev) {
      if (!down) return;
      down = false;
      if (handlers.up) handlers.up(last, ev);
    }
    var pairs = [
      ['pointerdown', pd], ['pointermove', pm], ['pointerup', pu], ['pointercancel', pu],
      ['touchstart', pd], ['touchmove', pm], ['touchend', pu]
    ];
    pairs.forEach(function (pr) {
      canvas.addEventListener(pr[0], pr[1], { passive: false });
      disposers.push(function () { canvas.removeEventListener(pr[0], pr[1]); });
    });
    return { isDown: function () { return down; } };
  }
  function bindKeys(handlers, disposers) {
    function kd(ev) { if (handlers.down) handlers.down(ev); }
    function ku(ev) { if (handlers.up) handlers.up(ev); }
    g.addEventListener('keydown', kd);
    g.addEventListener('keyup', ku);
    disposers.push(function () { g.removeEventListener('keydown', kd); g.removeEventListener('keyup', ku); });
  }
  function rafLoop(stepFn) {
    var raf = 0, last = 0, running = true, paused = false;
    function frame(ts) {
      if (!running) return;
      var dt = last ? Math.min(0.05, (ts - last) / 1000) : 0.016;
      last = ts;
      if (!paused) stepFn(dt, ts / 1000);
      raf = requestAnimationFrame(frame);
    }
    raf = requestAnimationFrame(frame);
    return {
      stop: function () { running = false; cancelAnimationFrame(raf); },
      setPaused: function (p) { paused = !!p; last = 0; },
      isPaused: function () { return paused; }
    };
  }
  function roundRect(ctx, x, y, w, h, r) {
    r = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }
  function drawText(ctx, text, x, y, opts) {
    opts = opts || {};
    ctx.font = (opts.bold ? 'bold ' : '') + (opts.size || 16) + 'px system-ui,sans-serif';
    ctx.textAlign = opts.align || 'left';
    ctx.textBaseline = opts.baseline || 'alphabetic';
    if (opts.shadow) { ctx.shadowColor = 'rgba(0,0,0,.6)'; ctx.shadowBlur = 4; }
    ctx.fillStyle = opts.color || '#ffffff';
    ctx.fillText(text, x, y);
    ctx.shadowBlur = 0;
  }
  function progressBar(ctx, x, y, w, h, frac, color, bg) {
    ctx.fillStyle = bg || 'rgba(255,255,255,.15)';
    roundRect(ctx, x, y, w, h, h / 2); ctx.fill();
    if (frac > 0) {
      ctx.fillStyle = color || '#7bf1a8';
      roundRect(ctx, x, y, Math.max(h, w * clamp01(frac)), h, h / 2); ctx.fill();
    }
  }
  function starRating(score, thresholds) {
    var s = 0;
    for (var i = 0; i < thresholds.length; i++) if (score >= thresholds[i]) s = i + 1;
    return s;
  }

  /* ---------- gestures (touch + mouse unified) ---------- */
  function GestureTracker() {
    this.points = [];
    this.startTime = 0;
    this.active = false;
  }
  GestureTracker.prototype.begin = function (x, y, t) {
    this.points = [{ x: x, y: y, t: t }];
    this.startTime = t;
    this.active = true;
  };
  GestureTracker.prototype.move = function (x, y, t) {
    if (!this.active) return;
    this.points.push({ x: x, y: y, t: t });
    if (this.points.length > 120) this.points.shift();
  };
  GestureTracker.prototype.end = function (x, y, t) {
    if (!this.active) return { type: 'none' };
    this.active = false;
    this.points.push({ x: x, y: y, t: t });
    var first = this.points[0];
    var dx = x - first.x, dy = y - first.y;
    var d = Math.sqrt(dx * dx + dy * dy);
    var dur = Math.max(1, t - this.startTime);
    var speed = d / dur * 1000;
    if (d < 12 && dur < 280) return { type: 'tap', x: x, y: y };
    if (d < 12 && dur >= 480) return { type: 'longpress', x: x, y: y, duration: dur };
    if (speed > 420 && d > 56) {
      var dir = Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'right' : 'left') : (dy > 0 ? 'down' : 'up');
      return { type: 'swipe', dir: dir, dx: dx, dy: dy, speed: speed };
    }
    return { type: 'drag', dx: dx, dy: dy, points: this.points.slice() };
  };
  GestureTracker.prototype.pathLength = function () {
    var total = 0;
    for (var i = 1; i < this.points.length; i++) {
      total += dist(this.points[i - 1].x, this.points[i - 1].y, this.points[i].x, this.points[i].y);
    }
    return total;
  };

  /* ---------- screen shake + floating text ---------- */
  function ScreenShake() { this.trauma = 0; this.t = 0; }
  ScreenShake.prototype.add = function (amount) {
    this.trauma = clamp01(this.trauma + amount);
  };
  ScreenShake.prototype.update = function (dt) {
    this.t += dt;
    this.trauma = Math.max(0, this.trauma - dt * 1.6);
    var s = this.trauma * this.trauma;
    return {
      x: s * 18 * Math.sin(this.t * 71),
      y: s * 14 * Math.cos(this.t * 83),
      rot: s * 0.02 * Math.sin(this.t * 59)
    };
  };
  function FloatingTexts() { this.list = []; }
  FloatingTexts.prototype.add = function (x, y, text, color, size) {
    this.list.push({ x: x, y: y, text: text, color: color || '#ffffff', size: size || 18, life: 1.4, maxLife: 1.4 });
  };
  FloatingTexts.prototype.update = function (dt) {
    for (var i = this.list.length - 1; i >= 0; i--) {
      var f = this.list[i];
      f.life -= dt;
      f.y -= 42 * dt;
      if (f.life <= 0) this.list.splice(i, 1);
    }
  };
  FloatingTexts.prototype.draw = function (ctx) {
    var self = this;
    this.list.forEach(function (f) {
      ctx.globalAlpha = clamp01(f.life / f.maxLife);
      drawText(ctx, f.text, f.x, f.y, { size: f.size, bold: true, align: 'center', color: f.color, shadow: true });
      ctx.globalAlpha = 1;
      void self;
    });
  };

  /* ---------- achievement tracker ---------- */
  function AchievementTracker(store, defs, onUnlock) {
    this.store = store;
    this.defs = defs || [];
    this.onUnlock = onUnlock || function () {};
    this.unlocked = store ? (store.get('achievements', {}) || {}) : {};
  }
  AchievementTracker.prototype.unlock = function (id) {
    if (this.unlocked[id]) return false;
    var def = null;
    this.defs.forEach(function (d) { if (d.id === id) def = d; });
    if (!def) return false;
    this.unlocked[id] = Date.now();
    if (this.store) this.store.set('achievements', this.unlocked);
    this.onUnlock(def);
    sharedAudio.sfx('unlock');
    return true;
  };
  AchievementTracker.prototype.has = function (id) { return !!this.unlocked[id]; };
  AchievementTracker.prototype.count = function () { return Object.keys(this.unlocked).length; };
  AchievementTracker.prototype.progress = function () {
    return this.defs.length ? this.count() / this.defs.length : 0;
  };

  /* ---------- tiny music sequencer (background loops per game) ---------- */
  var MUSIC_PATTERNS = {
    painter: { root: 62, scale: 'penta', tempo: 112, wave: 'triangle',
      notes: [0, -1, 2, -1, 4, -1, 2, 1, 0, -1, 2, -1, 5, 4, 2, -1] },
    cave: { root: 50, scale: 'insen', tempo: 72, wave: 'sine',
      notes: [0, -1, -1, 3, -1, -1, 1, -1, 0, -1, -1, -1, 4, -1, 3, -1] },
    kitchen: { root: 65, scale: 'major', tempo: 132, wave: 'square',
      notes: [0, 2, 4, 2, 5, 4, 2, 1, 0, 2, 4, 7, 5, 4, 2, -1] },
    orbit: { root: 57, scale: 'lydian', tempo: 84, wave: 'sine',
      notes: [0, -1, 4, -1, 7, -1, 4, 2, 0, -1, 2, -1, 5, -1, 4, -1] },
    victory: { root: 72, scale: 'major', tempo: 140, wave: 'triangle',
      notes: [0, 2, 4, 7, 9, 7, 4, 2, 0, 2, 4, 7, 11, 9, 7, 4] },
    tension: { root: 48, scale: 'minor', tempo: 96, wave: 'sawtooth',
      notes: [0, 0, -1, 1, 0, 0, -1, 3, 0, 0, -1, 1, 5, 3, 1, 0] }
  };
  function Sequencer(audio) {
    this.audio = audio || sharedAudio;
    this.playing = false;
    this.pattern = null;
    this.step = 0;
    this.timer = null;
  }
  Sequencer.prototype.play = function (name) {
    this.stop();
    var pat = MUSIC_PATTERNS[name];
    if (!pat) return false;
    this.pattern = pat;
    this.playing = true;
    this.step = 0;
    var self = this;
    var stepMs = 60000 / pat.tempo / 2;
    this.timer = setInterval(function () {
      if (!self.playing) return;
      var scale = SCALES[pat.scale] || SCALES.penta;
      var deg = pat.notes[self.step % pat.notes.length];
      if (deg >= 0) {
        var midi = pat.root + scale[deg % scale.length] + 12 * Math.floor(deg / scale.length);
        self.audio.note(midi, stepMs / 1000 * 1.8, { type: pat.wave, gain: 0.045, filter: 2400 });
        if (self.step % 8 === 0) {
          self.audio.note(pat.root - 12, stepMs / 1000 * 6, { type: 'sine', gain: 0.05 });
        }
      }
      self.step++;
    }, stepMs);
    return true;
  };
  Sequencer.prototype.stop = function () {
    this.playing = false;
    if (this.timer) { clearInterval(this.timer); this.timer = null; }
  };

  /* ---------- fps meter + quality governor ---------- */
  function FpsMeter() {
    this.frames = 0;
    this.elapsed = 0;
    this.fps = 60;
  }
  FpsMeter.prototype.tick = function (dt) {
    this.frames++;
    this.elapsed += dt;
    if (this.elapsed >= 0.5) {
      this.fps = Math.round(this.frames / this.elapsed);
      this.frames = 0;
      this.elapsed = 0;
    }
    return this.fps;
  };
  FpsMeter.prototype.quality = function () {
    if (this.fps >= 50) return 'high';
    if (this.fps >= 30) return 'medium';
    return 'low';
  };

  /* ---------- colour-blind friendly palettes ---------- */
  var ACCESSIBLE_PALETTES = {
    deuteranopia: ['#0072B2', '#E69F00', '#009E73', '#F0E442', '#CC79A7'],
    protanopia: ['#0072B2', '#E69F00', '#56B4E9', '#F0E442', '#D55E00'],
    tritanopia: ['#D55E00', '#009E73', '#CC79A7', '#0072B2', '#E69F00'],
    highContrast: ['#000000', '#ffffff', '#ffd23f', '#00e5ff', '#ff2e88']
  };
  function paletteColor(name, i) {
    var pal = ACCESSIBLE_PALETTES[name] || PALETTES.neon;
    return pal[((i % pal.length) + pal.length) % pal.length];
  }

  /* ---------- save slots ---------- */
  function SaveSlots(store, prefix) {
    this.store = store;
    this.prefix = prefix || 'slot:';
  }
  SaveSlots.prototype.save = function (slot, data) {
    this.store.set(this.prefix + slot, { savedAt: Date.now(), data: data });
  };
  SaveSlots.prototype.load = function (slot) {
    var entry = this.store.get(this.prefix + slot, null);
    return entry ? entry.data : null;
  };
  SaveSlots.prototype.info = function (slot) {
    var entry = this.store.get(this.prefix + slot, null);
    return entry ? { savedAt: entry.savedAt, exists: true } : { exists: false };
  };
  SaveSlots.prototype.erase = function (slot) {
    this.store.set(this.prefix + slot, null);
  };
  SaveSlots.prototype.list = function (count) {
    var out = [];
    for (var i = 0; i < (count || 3); i++) out.push(this.info(i));
    return out;
  };

  WBP.GamesaCore = {
    clamp: clamp, clamp01: clamp01, lerp: lerp, invLerp: invLerp, remap: remap,
    dist: dist, dist2: dist2, angleTo: angleTo, angleDiff: angleDiff, wrap: wrap,
    sign: sign, approach: approach, smoothstep: smoothstep,
    fmtTime: fmtTime, fmtNum: fmtNum, EASING: EASING,
    rng: rng, hashSeed: hashSeed, makeNoise: makeNoise,
    hexRgb: hexRgb, rgbCss: rgbCss, lerpColor: lerpColor, shade: shade, hsl: hsl,
    PALETTES: PALETTES, inBounds: inBounds, floodFill: floodFill, astar: astar,
    lineCells: lineCells, ParticlePool: ParticlePool, Tweens: Tweens,
    SCALES: SCALES, noteFreq: noteFreq, AudioSynth: AudioSynth, audio: sharedAudio,
    makeStore: makeStore, el: el, button: button, slider: slider, toggle: toggle,
    makeShell: makeShell, pointerPos: pointerPos, bindPointer: bindPointer,
    bindKeys: bindKeys, rafLoop: rafLoop, roundRect: roundRect, drawText: drawText,
    progressBar: progressBar, starRating: starRating,
    GestureTracker: GestureTracker, ScreenShake: ScreenShake,
    FloatingTexts: FloatingTexts, AchievementTracker: AchievementTracker,
    MUSIC_PATTERNS: MUSIC_PATTERNS, Sequencer: Sequencer, FpsMeter: FpsMeter,
    ACCESSIBLE_PALETTES: ACCESSIBLE_PALETTES, paletteColor: paletteColor,
    SaveSlots: SaveSlots
  };
})(typeof window !== 'undefined' ? window : globalThis);

/* WhiskyBossPad — core-utils.js
   Pure logic: math, date, colour, units, weather/battery models, search.
   Copyright © 2026 WhiskyBoss. All Rights Reserved.
   Fingerprint: WHISKYBOSSPAD-1003-152369230D615122 */
'use strict';

(function (global) {
  var WBP = global.WBP || (global.WBP = {});
  var U = WBP.Utils = WBP.Utils || {};

  /* ---------- numbers ---------- */
  U.clamp = function (v, lo, hi) { return Math.min(hi, Math.max(lo, Number(v) || 0)); };
  U.lerp = function (a, b, t) { return a + (b - a) * t; };
  U.inverseLerp = function (a, b, v) { return b === a ? 0 : (v - a) / (b - a); };
  U.mapRange = function (v, a, b, c, d) { return c + U.inverseLerp(a, b, v) * (d - c); };
  U.roundTo = function (v, digits) {
    var f = Math.pow(10, digits || 0);
    return Math.round(v * f) / f;
  };
  U.floorTo = function (v, step) { return Math.floor(v / step) * step; };
  U.ceilTo = function (v, step) { return Math.ceil(v / step) * step; };
  U.sign = function (v) { return v > 0 ? 1 : (v < 0 ? -1 : 0); };
  U.degToRad = function (d) { return d * Math.PI / 180; };
  U.radToDeg = function (r) { return r * 180 / Math.PI; };
  U.normalizeAngle = function (d) { return ((d % 360) + 360) % 360; };
  U.angleDiff = function (a, b) {
    var d = U.normalizeAngle(a - b);
    return d > 180 ? d - 360 : d;
  };
  U.gcd = function (a, b) {
    a = Math.abs(Math.floor(a)); b = Math.abs(Math.floor(b));
    while (b) { var t = b; b = a % b; a = t; }
    return a;
  };
  U.lcm = function (a, b) { return a === 0 || b === 0 ? 0 : Math.abs(a * b) / U.gcd(a, b); };
  U.isPrime = function (n) {
    if (n < 2) return false;
    for (var i = 2; i * i <= n; i++) if (n % i === 0) return false;
    return true;
  };
  U.factorial = function (n) {
    var r = 1;
    for (var i = 2; i <= n; i++) r *= i;
    return r;
  };
  U.fibonacci = function (n) {
    var a = 0, b = 1, i, t;
    for (i = 0; i < n; i++) { t = a + b; a = b; b = t; }
    return a;
  };
  U.sum = function (arr) { return arr.reduce(function (s, v) { return s + v; }, 0); };
  U.mean = function (arr) { return arr.length ? U.sum(arr) / arr.length : 0; };
  U.median = function (arr) {
    if (!arr.length) return 0;
    var s = arr.slice().sort(function (a, b) { return a - b; });
    var mid = Math.floor(s.length / 2);
    return s.length % 2 ? s[mid] : (s[mid - 1] + s[mid]) / 2;
  };
  U.mode = function (arr) {
    var counts = {}, best = null, bestN = 0;
    arr.forEach(function (v) {
      counts[v] = (counts[v] || 0) + 1;
      if (counts[v] > bestN) { bestN = counts[v]; best = v; }
    });
    return best;
  };
  U.variance = function (arr) {
    var m = U.mean(arr);
    return U.mean(arr.map(function (v) { return (v - m) * (v - m); }));
  };
  U.stdDev = function (arr) { return Math.sqrt(U.variance(arr)); };
  U.min = function (arr) { return Math.min.apply(null, arr); };
  U.max = function (arr) { return Math.max.apply(null, arr); };
  U.range = function (arr) { return arr.length ? U.max(arr) - U.min(arr) : 0; };
  U.percentile = function (arr, p) {
    if (!arr.length) return 0;
    var s = arr.slice().sort(function (a, b) { return a - b; });
    var idx = U.clamp(p, 0, 100) / 100 * (s.length - 1);
    var lo = Math.floor(idx), hi = Math.ceil(idx);
    return s[lo] + (s[hi] - s[lo]) * (idx - lo);
  };
  U.movingAverage = function (arr, windowSize) {
    var out = [], i;
    for (i = 0; i < arr.length; i++) {
      out.push(U.mean(arr.slice(Math.max(0, i - windowSize + 1), i + 1)));
    }
    return out;
  };
  U.linearRegression = function (points) {
    var n = points.length;
    if (!n) return { slope: 0, intercept: 0 };
    var mx = U.mean(points.map(function (p) { return p[0]; }));
    var my = U.mean(points.map(function (p) { return p[1]; }));
    var num = 0, den = 0;
    points.forEach(function (p) {
      num += (p[0] - mx) * (p[1] - my);
      den += (p[0] - mx) * (p[0] - mx);
    });
    var slope = den === 0 ? 0 : num / den;
    return { slope: slope, intercept: my - slope * mx };
  };
  U.compoundInterest = function (principal, rate, years, perYear) {
    perYear = perYear || 1;
    return principal * Math.pow(1 + rate / perYear, perYear * years);
  };
  U.loanPayment = function (principal, annualRate, months) {
    var r = annualRate / 12;
    if (r === 0) return principal / months;
    return principal * r / (1 - Math.pow(1 + r, -months));
  };
  U.bmi = function (kg, cm) {
    var m = cm / 100;
    return m > 0 ? kg / (m * m) : 0;
  };
  U.bmiCategory = function (bmi) {
    if (bmi < 18.5) return '過輕';
    if (bmi < 24) return '正常';
    if (bmi < 27) return '過重';
    return '肥胖';
  };

  /* ---------- formatting ---------- */
  U.formatNumber = function (n, digits) {
    return Number(n).toLocaleString('en-US', {
      minimumFractionDigits: digits || 0, maximumFractionDigits: digits || 0
    });
  };
  U.formatCompact = function (n) {
    var abs = Math.abs(n);
    if (abs >= 1e8) return U.roundTo(n / 1e8, 1) + '億';
    if (abs >= 1e4) return U.roundTo(n / 1e4, 1) + '萬';
    if (abs >= 1e3) return U.roundTo(n / 1e3, 1) + 'K';
    return String(Math.round(n));
  };
  U.formatBytes = function (bytes) {
    var units = ['B', 'KB', 'MB', 'GB', 'TB'], i = 0, v = Number(bytes) || 0;
    while (v >= 1024 && i < units.length - 1) { v /= 1024; i++; }
    return U.roundTo(v, v >= 100 ? 0 : 1) + ' ' + units[i];
  };
  U.formatDuration = function (seconds) {
    seconds = Math.max(0, Math.floor(seconds));
    var h = Math.floor(seconds / 3600), m = Math.floor(seconds % 3600 / 60), s = seconds % 60;
    function pad(x) { return (x < 10 ? '0' : '') + x; }
    return h > 0 ? h + ':' + pad(m) + ':' + pad(s) : m + ':' + pad(s);
  };
  U.formatPercent = function (ratio, digits) {
    return U.roundTo(ratio * 100, digits || 0) + '%';
  };
  U.formatCurrency = function (amount, currency) {
    var symbols = { TWD: 'NT$', USD: 'US$', JPY: '¥', EUR: '€', KRW: '₩', HKD: 'HK$' };
    return (symbols[currency] || (currency + ' ')) + U.formatNumber(Math.round(amount));
  };
  U.pluralize = function (n, singular, plural) {
    return n + ' ' + (n === 1 ? singular : (plural || singular + 's'));
  };
  U.ordinal = function (n) {
    var s = ['th', 'st', 'nd', 'rd'], v = n % 100;
    return n + (s[(v - 20) % 10] || s[v] || s[0]);
  };

  /* ---------- strings ---------- */
  U.capitalize = function (s) {
    s = String(s || '');
    return s.charAt(0).toUpperCase() + s.slice(1);
  };
  U.titleCase = function (s) {
    return String(s || '').split(/\s+/).map(U.capitalize).join(' ');
  };
  U.slugify = function (s) {
    return String(s || '').toLowerCase().trim()
      .replace(/[^a-z0-9\u4e00-\u9fff]+/g, '-').replace(/^-+|-+$/g, '');
  };
  U.truncate = function (s, max) {
    s = String(s || '');
    return s.length <= max ? s : s.slice(0, Math.max(0, max - 1)) + '…';
  };
  U.padStart = function (s, len, ch) {
    s = String(s);
    while (s.length < len) s = (ch || '0') + s;
    return s;
  };
  U.reverseString = function (s) { return String(s).split('').reverse().join(''); };
  U.wordCount = function (s) {
    var t = String(s || '').trim();
    return t ? t.split(/\s+/).length : 0;
  };
  U.charCount = function (s) { return Array.from(String(s || '')).length; };
  U.escapeHtml = function (s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;')
      .replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  };
  U.levenshtein = function (a, b) {
    a = String(a); b = String(b);
    var dp = [], i, j;
    for (i = 0; i <= a.length; i++) { dp[i] = [i]; }
    for (j = 0; j <= b.length; j++) dp[0][j] = j;
    for (i = 1; i <= a.length; i++) {
      for (j = 1; j <= b.length; j++) {
        dp[i][j] = Math.min(
          dp[i - 1][j] + 1, dp[i][j - 1] + 1,
          dp[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      }
    }
    return dp[a.length][b.length];
  };
  U.similarity = function (a, b) {
    var maxLen = Math.max(String(a).length, String(b).length);
    return maxLen === 0 ? 1 : 1 - U.levenshtein(a, b) / maxLen;
  };
  U.fuzzyScore = function (query, text) {
    query = String(query || '').toLowerCase();
    text = String(text || '').toLowerCase();
    if (!query) return 0;
    if (text === query) return 100;
    if (text.indexOf(query) === 0) return 90;
    var idx = text.indexOf(query);
    if (idx > 0) return 75 - Math.min(20, idx);
    var qi = 0, score = 0, i;
    for (i = 0; i < text.length && qi < query.length; i++) {
      if (text[i] === query[qi]) { score += 4; qi++; }
    }
    if (qi === query.length) return 30 + Math.min(30, score);
    return Math.round(U.similarity(query, text) * 25);
  };
  U.initials = function (name) {
    return String(name || '').split(/\s+/).slice(0, 2)
      .map(function (w) { return w.charAt(0).toUpperCase(); }).join('');
  };
  U.maskEmail = function (email) {
    var parts = String(email || '').split('@');
    if (parts.length !== 2) return email;
    return parts[0].charAt(0) + '***@' + parts[1];
  };
  U.isEmail = function (s) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(s || '')); };
  U.isUrl = function (s) { return /^https?:\/\/[^\s]+\.[^\s]+$/.test(String(s || '')); };

  /* ---------- arrays / objects ---------- */
  U.unique = function (arr) {
    var seen = {}, out = [];
    arr.forEach(function (v) {
      var k = typeof v + ':' + v;
      if (!seen[k]) { seen[k] = true; out.push(v); }
    });
    return out;
  };
  U.chunk = function (arr, size) {
    var out = [], i;
    for (i = 0; i < arr.length; i += size) out.push(arr.slice(i, i + size));
    return out;
  };
  U.groupBy = function (arr, keyFn) {
    var out = {};
    arr.forEach(function (item) {
      var k = typeof keyFn === 'function' ? keyFn(item) : item[keyFn];
      if (!out[k]) out[k] = [];
      out[k].push(item);
    });
    return out;
  };
  U.sortBy = function (arr, keyFn, desc) {
    return arr.slice().sort(function (a, b) {
      var va = typeof keyFn === 'function' ? keyFn(a) : a[keyFn];
      var vb = typeof keyFn === 'function' ? keyFn(b) : b[keyFn];
      var cmp = va < vb ? -1 : (va > vb ? 1 : 0);
      return desc ? -cmp : cmp;
    });
  };
  U.intersection = function (a, b) {
    return U.unique(a.filter(function (v) { return b.indexOf(v) >= 0; }));
  };
  U.difference = function (a, b) {
    return a.filter(function (v) { return b.indexOf(v) < 0; });
  };
  U.union = function (a, b) { return U.unique(a.concat(b)); };
  U.flatten = function (arr) {
    return arr.reduce(function (out, v) {
      return out.concat(Array.isArray(v) ? U.flatten(v) : [v]);
    }, []);
  };
  U.zip = function (a, b) {
    var out = [], i;
    for (i = 0; i < Math.min(a.length, b.length); i++) out.push([a[i], b[i]]);
    return out;
  };
  U.rangeArray = function (start, end, step) {
    step = step || 1;
    var out = [], i;
    if (step > 0) for (i = start; i < end; i += step) out.push(i);
    else for (i = start; i > end; i += step) out.push(i);
    return out;
  };
  U.pick = function (obj, keys) {
    var out = {};
    keys.forEach(function (k) { if (k in obj) out[k] = obj[k]; });
    return out;
  };
  U.omit = function (obj, keys) {
    var out = {};
    Object.keys(obj).forEach(function (k) {
      if (keys.indexOf(k) < 0) out[k] = obj[k];
    });
    return out;
  };
  U.deepEqual = function (a, b) {
    return JSON.stringify(a) === JSON.stringify(b);
  };
  U.binarySearch = function (sorted, target) {
    var lo = 0, hi = sorted.length - 1;
    while (lo <= hi) {
      var mid = Math.floor((lo + hi) / 2);
      if (sorted[mid] === target) return mid;
      if (sorted[mid] < target) lo = mid + 1; else hi = mid - 1;
    }
    return -1;
  };

  /* ---------- data structures ---------- */
  U.LRU = function (capacity) {
    this.capacity = capacity || 50;
    this.map = {};
    this.order = [];
  };
  U.LRU.prototype.get = function (key) {
    if (!(key in this.map)) return undefined;
    this.order = this.order.filter(function (k) { return k !== key; });
    this.order.push(key);
    return this.map[key];
  };
  U.LRU.prototype.set = function (key, value) {
    if (key in this.map) {
      this.order = this.order.filter(function (k) { return k !== key; });
    }
    this.map[key] = value;
    this.order.push(key);
    while (this.order.length > this.capacity) {
      delete this.map[this.order.shift()];
    }
  };
  U.LRU.prototype.has = function (key) { return key in this.map; };
  U.LRU.prototype.size = function () { return this.order.length; };
  U.LRU.prototype.clear = function () { this.map = {}; this.order = []; };

  U.Queue = function () { this.items = []; };
  U.Queue.prototype.enqueue = function (v) { this.items.push(v); };
  U.Queue.prototype.dequeue = function () { return this.items.shift(); };
  U.Queue.prototype.peek = function () { return this.items[0]; };
  U.Queue.prototype.size = function () { return this.items.length; };
  U.Queue.prototype.isEmpty = function () { return this.items.length === 0; };

  U.Stack = function () { this.items = []; };
  U.Stack.prototype.push = function (v) { this.items.push(v); };
  U.Stack.prototype.pop = function () { return this.items.pop(); };
  U.Stack.prototype.peek = function () { return this.items[this.items.length - 1]; };
  U.Stack.prototype.size = function () { return this.items.length; };

  U.MinHeap = function () { this.items = []; };
  U.MinHeap.prototype.push = function (v) {
    this.items.push(v);
    var i = this.items.length - 1;
    while (i > 0) {
      var parent = Math.floor((i - 1) / 2);
      if (this.items[parent] <= this.items[i]) break;
      var t = this.items[parent];
      this.items[parent] = this.items[i];
      this.items[i] = t;
      i = parent;
    }
  };
  U.MinHeap.prototype.pop = function () {
    if (!this.items.length) return undefined;
    var top = this.items[0];
    var last = this.items.pop();
    if (this.items.length) {
      this.items[0] = last;
      var i = 0;
      for (;;) {
        var l = i * 2 + 1, r = l + 1, smallest = i;
        if (l < this.items.length && this.items[l] < this.items[smallest]) smallest = l;
        if (r < this.items.length && this.items[r] < this.items[smallest]) smallest = r;
        if (smallest === i) break;
        var t = this.items[i];
        this.items[i] = this.items[smallest];
        this.items[smallest] = t;
        i = smallest;
      }
    }
    return top;
  };
  U.MinHeap.prototype.size = function () { return this.items.length; };

  U.Trie = function () { this.root = { children: {}, end: false }; };
  U.Trie.prototype.insert = function (word) {
    var node = this.root;
    String(word).toLowerCase().split('').forEach(function (ch) {
      if (!node.children[ch]) node.children[ch] = { children: {}, end: false };
      node = node.children[ch];
    });
    node.end = true;
  };
  U.Trie.prototype.has = function (word) {
    var node = this.root, i, ch;
    word = String(word).toLowerCase();
    for (i = 0; i < word.length; i++) {
      ch = word[i];
      if (!node.children[ch]) return false;
      node = node.children[ch];
    }
    return node.end;
  };
  U.Trie.prototype.withPrefix = function (prefix, limit) {
    var node = this.root, i, out = [];
    prefix = String(prefix).toLowerCase();
    for (i = 0; i < prefix.length; i++) {
      if (!node.children[prefix[i]]) return out;
      node = node.children[prefix[i]];
    }
    (function walk(n, path) {
      if (out.length >= (limit || 20)) return;
      if (n.end) out.push(path);
      Object.keys(n.children).sort().forEach(function (ch) {
        walk(n.children[ch], path + ch);
      });
    })(node, prefix);
    return out;
  };

  /* ---------- colour ---------- */
  U.hexToRgb = function (hex) {
    hex = String(hex).replace('#', '');
    if (hex.length === 3) hex = hex.split('').map(function (c) { return c + c; }).join('');
    var n = parseInt(hex, 16);
    return { r: (n >> 16) & 255, g: (n >> 8) & 255, b: n & 255 };
  };
  U.rgbToHex = function (r, g, b) {
    function part(v) {
      var s = U.clamp(Math.round(v), 0, 255).toString(16);
      return s.length === 1 ? '0' + s : s;
    }
    return '#' + part(r) + part(g) + part(b);
  };
  U.rgbToHsl = function (r, g, b) {
    r /= 255; g /= 255; b /= 255;
    var max = Math.max(r, g, b), min = Math.min(r, g, b);
    var h = 0, s = 0, l = (max + min) / 2;
    if (max !== min) {
      var d = max - min;
      s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
      if (max === r) h = (g - b) / d + (g < b ? 6 : 0);
      else if (max === g) h = (b - r) / d + 2;
      else h = (r - g) / d + 4;
      h *= 60;
    }
    return { h: Math.round(h), s: Math.round(s * 100), l: Math.round(l * 100) };
  };
  U.hslToRgb = function (h, s, l) {
    h = U.normalizeAngle(h) / 360; s /= 100; l /= 100;
    function hue2rgb(p, q, t) {
      if (t < 0) t += 1;
      if (t > 1) t -= 1;
      if (t < 1 / 6) return p + (q - p) * 6 * t;
      if (t < 1 / 2) return q;
      if (t < 2 / 3) return p + (q - p) * (2 / 3 - t) * 6;
      return p;
    }
    if (s === 0) {
      var v = Math.round(l * 255);
      return { r: v, g: v, b: v };
    }
    var q = l < 0.5 ? l * (1 + s) : l + s - l * s;
    var p = 2 * l - q;
    return {
      r: Math.round(hue2rgb(p, q, h + 1 / 3) * 255),
      g: Math.round(hue2rgb(p, q, h) * 255),
      b: Math.round(hue2rgb(p, q, h - 1 / 3) * 255)
    };
  };
  U.hslString = function (h, s, l, a) {
    return a === undefined
      ? 'hsl(' + h + ',' + s + '%,' + l + '%)'
      : 'hsla(' + h + ',' + s + '%,' + l + '%,' + a + ')';
  };
  U.mixColors = function (hexA, hexB, t) {
    var a = U.hexToRgb(hexA), b = U.hexToRgb(hexB);
    return U.rgbToHex(U.lerp(a.r, b.r, t), U.lerp(a.g, b.g, t), U.lerp(a.b, b.b, t));
  };
  U.contrastText = function (hex) {
    var c = U.hexToRgb(hex);
    var luminance = (0.299 * c.r + 0.587 * c.g + 0.114 * c.b) / 255;
    return luminance > 0.6 ? '#111111' : '#ffffff';
  };
  U.gradientCss = function (stops, angle) {
    return 'linear-gradient(' + (angle || 135) + 'deg,' + stops.join(',') + ')';
  };

  /* ---------- units ---------- */
  U.convert = function (value, fromCode, toCode) {
    var units = (WBP.Data && WBP.Data.UNITS) || [];
    var from = null, to = null;
    units.forEach(function (u) {
      if (u.code === fromCode) from = u;
      if (u.code === toCode) to = u;
    });
    if (!from || !to || from.category !== to.category) return null;
    if (from.category === 'fuel') return null;
    return value * from.factor / to.factor;
  };
  U.celsiusToFahrenheit = function (c) { return c * 9 / 5 + 32; };
  U.fahrenheitToCelsius = function (f) { return (f - 32) * 5 / 9; };
  U.kmToMiles = function (km) { return km * 0.621371; };
  U.milesToKm = function (mi) { return mi / 0.621371; };
  U.kgToLb = function (kg) { return kg * 2.20462; };
  U.lbToKg = function (lb) { return lb / 2.20462; };

  /* ---------- geo ---------- */
  U.haversineKm = function (lat1, lon1, lat2, lon2) {
    var R = 6371;
    var dLat = U.degToRad(lat2 - lat1), dLon = U.degToRad(lon2 - lon1);
    var a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(U.degToRad(lat1)) * Math.cos(U.degToRad(lat2)) *
      Math.sin(dLon / 2) * Math.sin(dLon / 2);
    return 2 * R * Math.asin(Math.sqrt(a));
  };
  U.bearingDeg = function (lat1, lon1, lat2, lon2) {
    var dLon = U.degToRad(lon2 - lon1);
    var y = Math.sin(dLon) * Math.cos(U.degToRad(lat2));
    var x = Math.cos(U.degToRad(lat1)) * Math.sin(U.degToRad(lat2)) -
      Math.sin(U.degToRad(lat1)) * Math.cos(U.degToRad(lat2)) * Math.cos(dLon);
    return U.normalizeAngle(U.radToDeg(Math.atan2(y, x)));
  };
  U.compassPoint = function (deg) {
    var points = ['北', '東北', '東', '東南', '南', '西南', '西', '西北'];
    return points[Math.round(U.normalizeAngle(deg) / 45) % 8];
  };
  U.compassPoint16 = function (deg) {
    var points = ['N', 'NNE', 'NE', 'ENE', 'E', 'ESE', 'SE', 'SSE',
      'S', 'SSW', 'SW', 'WSW', 'W', 'WNW', 'NW', 'NNW'];
    return points[Math.round(U.normalizeAngle(deg) / 22.5) % 16];
  };

  /* ---------- date / time ---------- */
  var WEEKDAYS_ZH = ['星期日', '星期一', '星期二', '星期三', '星期四', '星期五', '星期六'];
  var WEEKDAYS_SHORT = ['日', '一', '二', '三', '四', '五', '六'];
  U.weekdayZh = function (date) { return WEEKDAYS_ZH[date.getDay()]; };
  U.weekdayShort = function (date) { return WEEKDAYS_SHORT[date.getDay()]; };
  U.pad2 = function (n) { return (n < 10 ? '0' : '') + n; };
  U.formatTime = function (date, use24h) {
    var h = date.getHours(), m = U.pad2(date.getMinutes());
    if (use24h === false) {
      var suffix = h < 12 ? '上午' : '下午';
      var h12 = h % 12 === 0 ? 12 : h % 12;
      return suffix + ' ' + h12 + ':' + m;
    }
    return U.pad2(h) + ':' + m;
  };
  U.formatTimeWithSeconds = function (date) {
    return U.formatTime(date, true) + ':' + U.pad2(date.getSeconds());
  };
  U.formatDateZh = function (date) {
    return date.getFullYear() + '年' + (date.getMonth() + 1) + '月' + date.getDate() + '日 ' +
      U.weekdayZh(date);
  };
  U.formatDateShort = function (date) {
    return (date.getMonth() + 1) + '/' + date.getDate() + '（' + U.weekdayShort(date) + '）';
  };
  U.relativeTime = function (timestamp, base) {
    var diff = (base || Date.now()) - timestamp;
    var abs = Math.abs(diff);
    var suffix = diff >= 0 ? '前' : '後';
    if (abs < 60000) return '剛剛';
    if (abs < 3600000) return Math.floor(abs / 60000) + ' 分鐘' + suffix;
    if (abs < 86400000) return Math.floor(abs / 3600000) + ' 小時' + suffix;
    if (abs < 2592000000) return Math.floor(abs / 86400000) + ' 天' + suffix;
    return U.formatDateShort(new Date(timestamp));
  };
  U.isToday = function (date, base) {
    base = base || new Date();
    return date.getFullYear() === base.getFullYear() &&
      date.getMonth() === base.getMonth() && date.getDate() === base.getDate();
  };
  U.addDays = function (date, days) {
    var d = new Date(date);
    d.setDate(d.getDate() + days);
    return d;
  };
  U.daysInMonth = function (year, month) {
    return new Date(year, month + 1, 0).getDate();
  };
  U.isLeapYear = function (year) {
    return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
  };
  U.dayOfYear = function (date) {
    var start = new Date(date.getFullYear(), 0, 0);
    return Math.floor((date - start) / 86400000);
  };
  U.weekNumber = function (date) {
    var d = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()));
    var dayNum = d.getUTCDay() || 7;
    d.setUTCDate(d.getUTCDate() + 4 - dayNum);
    var yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
    return Math.ceil(((d - yearStart) / 86400000 + 1) / 7);
  };
  U.calendarGrid = function (year, month, weekStartsMonday) {
    var first = new Date(year, month, 1);
    var startDay = first.getDay();
    if (weekStartsMonday) startDay = (startDay + 6) % 7;
    var days = U.daysInMonth(year, month);
    var prevDays = U.daysInMonth(year, month - 1);
    var cells = [], i;
    for (i = startDay - 1; i >= 0; i--) {
      cells.push({ day: prevDays - i, monthOffset: -1, date: new Date(year, month - 1, prevDays - i) });
    }
    for (i = 1; i <= days; i++) {
      cells.push({ day: i, monthOffset: 0, date: new Date(year, month, i) });
    }
    var next = 1;
    while (cells.length % 7 !== 0 || cells.length < 42) {
      cells.push({ day: next, monthOffset: 1, date: new Date(year, month + 1, next) });
      next++;
      if (cells.length >= 42) break;
    }
    return U.chunk(cells, 7);
  };
  U.greeting = function (date) {
    var h = (date || new Date()).getHours();
    if (h < 5) return '夜深了';
    if (h < 12) return '早安';
    if (h < 18) return '午安';
    return '晚安';
  };
  U.timeInOffset = function (date, tzOffsetHours) {
    var utc = date.getTime() + date.getTimezoneOffset() * 60000;
    return new Date(utc + tzOffsetHours * 3600000);
  };
  U.moonPhase = function (date) {
    var synodic = 29.53058867;
    var known = Date.UTC(2000, 0, 6, 18, 14);
    var age = ((date.getTime() - known) / 86400000) % synodic;
    if (age < 0) age += synodic;
    var illumination = (1 - Math.cos(2 * Math.PI * age / synodic)) / 2;
    var names = ['新月', '眉月', '上弦月', '盈凸月', '滿月', '虧凸月', '下弦月', '殘月'];
    var idx = Math.floor(age / synodic * 8) % 8;
    return { age: age, illumination: illumination, name: names[idx] };
  };
  U.sunTimesApprox = function (date, lat) {
    var day = U.dayOfYear(date);
    var decl = -23.44 * Math.cos(U.degToRad(360 / 365 * (day + 10)));
    var cosH = -Math.tan(U.degToRad(lat)) * Math.tan(U.degToRad(decl));
    cosH = U.clamp(cosH, -1, 1);
    var halfDay = U.radToDeg(Math.acos(cosH)) / 15;
    return { sunrise: 12 - halfDay, sunset: 12 + halfDay, dayLength: halfDay * 2, simulated: true };
  };

  /* ---------- simulated weather / battery (labelled 示意 in UI) ---------- */
  var CONDITIONS = [
    { id: 'sunny', label: '晴', glyph: '☀', weight: 34 },
    { id: 'cloudy', label: '多雲', glyph: '☁', weight: 28 },
    { id: 'rainy', label: '雨', glyph: '☂', weight: 18 },
    { id: 'stormy', label: '雷陣雨', glyph: '⚡', weight: 6 },
    { id: 'foggy', label: '霧', glyph: '≋', weight: 5 },
    { id: 'windy', label: '強風', glyph: '≫', weight: 6 },
    { id: 'snowy', label: '雪', glyph: '❄', weight: 3 }
  ];
  U.WEATHER_CONDITIONS = CONDITIONS;
  U.weatherFor = function (cityName, date) {
    date = date || new Date();
    var city = WBP.Data ? WBP.Data.cityByName(cityName) : { name: cityName, lat: 25, tzOffset: 8 };
    var seed = city.name + ':' + date.getFullYear() + '-' + date.getMonth() + '-' + date.getDate();
    var rand = WBP.rng(seed);
    var weights = CONDITIONS.map(function (c) {
      var w = c.weight;
      if (Math.abs(city.lat) < 23 && c.id === 'snowy') w = 0;
      if (Math.abs(city.lat) > 55 && c.id === 'snowy') w = 18;
      return w;
    });
    var condition = rand.weighted(CONDITIONS, weights);
    var seasonal = Math.cos((U.dayOfYear(date) - 200) / 365 * 2 * Math.PI) *
      (city.lat >= 0 ? 1 : -1);
    var baseTemp = 28 - Math.abs(city.lat) * 0.42 + seasonal * 7;
    var high = Math.round(baseTemp + rand.float(1, 5));
    var low = Math.round(high - rand.float(4, 10));
    var hourly = [];
    for (var h = 0; h < 24; h++) {
      var curve = Math.sin((h - 6) / 24 * 2 * Math.PI);
      hourly.push({
        hour: h,
        temp: Math.round(U.lerp(low, high, 0.5 + curve * 0.5) + rand.float(-1, 1)),
        rainChance: condition.id === 'rainy' || condition.id === 'stormy'
          ? Math.round(rand.float(40, 90)) : Math.round(rand.float(0, 25)),
        condition: condition.id
      });
    }
    return {
      city: city.name, condition: condition, high: high, low: low,
      current: hourly[date.getHours()].temp,
      humidity: Math.round(rand.float(35, 92)),
      windKmh: Math.round(rand.float(2, condition.id === 'windy' ? 55 : 28)),
      uvIndex: Math.round(rand.float(0, condition.id === 'sunny' ? 11 : 5)),
      rainChance: hourly[date.getHours()].rainChance,
      hourly: hourly, simulated: true
    };
  };
  U.weatherForecast = function (cityName, days, start) {
    start = start || new Date();
    var out = [], i;
    for (i = 0; i < (days || 7); i++) out.push(U.weatherFor(cityName, U.addDays(start, i)));
    return out;
  };
  U.batteryModel = function (state, minutes, opts) {
    opts = opts || {};
    var level = U.clamp(state.level, 0, 100);
    if (opts.charging) {
      var rate = level < 80 ? 1.1 : 0.45;
      if (opts.chargeLimit && level >= opts.chargeLimit) return { level: level, charging: true, full: true };
      level = Math.min(opts.chargeLimit || 100, level + rate * minutes);
    } else {
      var drain = 0.08;
      if (opts.screenOn) drain += 0.16 * (opts.brightness || 0.8);
      if (opts.appCategory === 'Games') drain += 0.22;
      if (opts.flashlight) drain += 0.3;
      if (opts.batterySaver) drain *= 0.55;
      if (opts.airplane) drain *= 0.7;
      level = Math.max(0, level - drain * minutes);
    }
    return {
      level: U.roundTo(level, 1), charging: !!opts.charging,
      low: level <= 20, critical: level <= 10,
      minutesRemaining: opts.charging ? null : Math.round(level / 0.25)
    };
  };
  U.batteryHealth = function (cycles) {
    return U.roundTo(U.clamp(100 - cycles * 0.012, 72, 100), 0);
  };

  /* ---------- home layout / split / gesture logic ---------- */
  U.paginate = function (items, perPage) {
    return U.chunk(items, Math.max(1, perPage));
  };
  U.homeLayout = function (apps, opts) {
    opts = opts || {};
    var columns = opts.columns || 6, rows = opts.rows || 4, dockSize = opts.dockSize || 6;
    var dockIds = opts.dockIds || [];
    var byId = {};
    apps.forEach(function (a) { byId[a.id] = a; });
    var dock = dockIds.filter(function (id) { return byId[id]; })
      .map(function (id) { return byId[id]; }).slice(0, dockSize);
    if (!dock.length) dock = apps.slice(0, Math.min(dockSize, apps.length));
    var dockSet = {};
    dock.forEach(function (a) { dockSet[a.id] = true; });
    var rest = apps.filter(function (a) { return !dockSet[a.id]; });
    var order = opts.order || [];
    if (order.length) {
      var pos = {};
      order.forEach(function (id, i) { pos[id] = i; });
      rest.sort(function (a, b) {
        return (pos[a.id] === undefined ? 9999 : pos[a.id]) -
          (pos[b.id] === undefined ? 9999 : pos[b.id]);
      });
    }
    return { dock: dock, pages: U.paginate(rest, columns * rows), columns: columns, rows: rows };
  };
  U.clampSplitRatio = function (ratio) { return U.clamp(ratio, 0.3, 0.7); };
  U.splitWidths = function (totalWidth, ratio, dividerWidth) {
    ratio = U.clampSplitRatio(ratio);
    dividerWidth = dividerWidth || 10;
    var left = Math.round((totalWidth - dividerWidth) * ratio);
    return { left: left, right: totalWidth - dividerWidth - left, divider: dividerWidth };
  };
  U.classifySwipe = function (dx, dy, durationMs) {
    var absX = Math.abs(dx), absY = Math.abs(dy);
    var distance = Math.sqrt(dx * dx + dy * dy);
    if (distance < 24) return 'tap';
    if (absY > absX * 1.4) return dy < 0 ? 'swipe-up' : 'swipe-down';
    if (absX > absY * 1.4) return dx < 0 ? 'swipe-left' : 'swipe-right';
    if (dx > 0 && dy < 0) return 'swipe-up-right';
    if (dx < 0 && dy < 0) return 'swipe-up-left';
    if (dx > 0 && dy > 0) return 'swipe-down-right';
    return 'swipe-down-left';
  };
  U.swipeVelocity = function (dx, dy, durationMs) {
    if (!durationMs) return 0;
    return Math.sqrt(dx * dx + dy * dy) / durationMs;
  };
  U.isLongPress = function (durationMs, distance) {
    return durationMs >= 550 && distance < 12;
  };

  /* ---------- search ---------- */
  var Search = WBP.Search = WBP.Search || {};
  Search.scoreItem = function (query, item) {
    var q = String(query || '').trim().toLowerCase();
    if (!q) return 0;
    var best = 0;
    [item.title, item.subtitle, item.keywords].forEach(function (field) {
      if (!field) return;
      var text = Array.isArray(field) ? field.join(' ') : String(field);
      best = Math.max(best, U.fuzzyScore(q, text));
      text.split(/\s+/).forEach(function (word) {
        best = Math.max(best, U.fuzzyScore(q, word) - 2);
      });
    });
    var syn = (WBP.Data && WBP.Data.SEARCH_SYNONYMS) || {};
    if (syn[q] && item.appId === syn[q]) best = Math.max(best, 85);
    return best;
  };
  Search.rank = function (query, items, limit) {
    return items.map(function (item) {
      return { item: item, score: Search.scoreItem(query, item) };
    }).filter(function (r) { return r.score >= 28; })
      .sort(function (a, b) { return b.score - a.score; })
      .slice(0, limit || 30)
      .map(function (r) { return r.item; });
  };
  Search.buildIndex = function () {
    var items = [];
    if (WBP.registry) {
      WBP.registry.list({ includeHidden: true }).forEach(function (app) {
        items.push({
          kind: 'app', appId: app.id, title: app.name, icon: app.icon,
          subtitle: app.category, keywords: [app.id, app.category, app.description || '']
        });
      });
    }
    if (WBP.Data && WBP.settings.get('spotlightSettings')) {
      WBP.Data.SETTINGS_SCHEMA.forEach(function (s) {
        items.push({
          kind: 'setting', appId: 'settings', title: s.label,
          subtitle: '設定 · ' + s.category, keywords: [s.key, s.category, s.help],
          settingKey: s.key
        });
      });
    }
    if (WBP.Data && WBP.settings.get('spotlightHelp', true)) {
      WBP.Data.HELP_TOPICS.forEach(function (h) {
        items.push({
          kind: 'help', appId: 'settings', title: h.title,
          subtitle: '說明 · ' + h.category, keywords: h.keywords, helpId: h.id
        });
      });
    }
    if (WBP.fs && WBP.settings.get('spotlightFiles')) {
      WBP.fs.walk(function (node, path) {
        if (node.type === 'file') {
          items.push({
            kind: 'file', appId: 'files', title: path.split('/').pop(),
            subtitle: path, keywords: [path], path: path
          });
        }
      });
    }
    return items;
  };
  Search.query = function (query, limit) {
    return Search.rank(query, Search.buildIndex(), limit);
  };
  Search.suggestions = function (recents, limit) {
    var base = ['天氣', '行事曆', '備忘錄', '桌布', '電池', '分割畫面', 'App Store', '專注模式'];
    return U.unique((recents || []).concat(base)).slice(0, limit || 8);
  };

  /* ---------- notification logic ---------- */
  U.groupNotifications = function (list) {
    var groups = U.groupBy(list, function (n) { return n.appId || 'system'; });
    return Object.keys(groups).map(function (key) {
      return { appId: key, items: groups[key], latest: groups[key][0].time };
    }).sort(function (a, b) { return b.latest - a.latest; });
  };
  U.shouldShowNotification = function (settings, appId, focusMode) {
    if (settings.airplane && appId !== 'system') return false;
    if (settings['notify_' + appId] === false) return false;
    var focus = WBP.Data ? WBP.Data.focusById(focusMode || settings.focusMode) : null;
    if (focus && focus.silenceNotifications && appId !== 'system') {
      var app = WBP.registry ? WBP.registry.get(appId) : null;
      if (!app || focus.allowCategories.indexOf(app.category) < 0) return false;
    }
    return true;
  };
})(typeof window !== 'undefined' ? window : globalThis);

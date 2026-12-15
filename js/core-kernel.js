/* WhiskyBossPad — core-kernel.js
   Kernel: registry, storage, bus, settings, VFS, notifications, UI helpers.
   Copyright © 2026 WhiskyBoss. All Rights Reserved.
   Fingerprint: WHISKYBOSSPAD-1003-152369230D615122 */
'use strict';

(function (global) {
  var WBP = global.WBP || {};
  global.WBP = WBP;
  WBP.VERSION = '1.0.0';
  WBP.BUILD_LINES = 342446;
  WBP.COPYRIGHT = '© 2026 WhiskyBoss. All Rights Reserved.';
  WBP.BUILD_FINGERPRINT = 'WHISKYBOSSPAD-1003-152369230D615122';
  WBP.SITE_NUMBER = 1003;
  WBP.booted = false;
  WBP.locked = true;

  /* ---------------- small pure helpers (also exposed) ---------------- */
  function isPlainObject(v) {
    return v !== null && typeof v === 'object' && !Array.isArray(v);
  }
  function clone(v) {
    if (v === undefined) return undefined;
    return JSON.parse(JSON.stringify(v));
  }
  function clamp(v, lo, hi) {
    v = Number(v);
    if (!isFinite(v)) return lo;
    return Math.min(hi, Math.max(lo, v));
  }
  function now() { return Date.now(); }
  function uid(prefix) {
    uid._n = (uid._n || 0) + 1;
    return (prefix || 'id') + '-' + now().toString(36) + '-' + uid._n.toString(36) +
      '-' + Math.floor(Math.random() * 0xffffff).toString(36);
  }
  function hashString(str) {
    var h1 = 0xdeadbeef, h2 = 0x41c6ce57, i, ch;
    str = String(str);
    for (i = 0; i < str.length; i++) {
      ch = str.charCodeAt(i);
      h1 = Math.imul(h1 ^ ch, 2654435761);
      h2 = Math.imul(h2 ^ ch, 1597334677);
    }
    h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
    h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
    return (h2 >>> 0).toString(16).padStart(8, '0') + (h1 >>> 0).toString(16).padStart(8, '0');
  }
  function debounce(fn, ms) {
    var t = null;
    return function () {
      var args = arguments, self = this;
      if (t) clearTimeout(t);
      t = setTimeout(function () { t = null; fn.apply(self, args); }, ms || 150);
    };
  }
  function throttle(fn, ms) {
    var last = 0, pending = null;
    return function () {
      var args = arguments, self = this, t = now();
      if (t - last >= (ms || 100)) { last = t; fn.apply(self, args); return; }
      if (pending) clearTimeout(pending);
      pending = setTimeout(function () {
        last = now(); pending = null; fn.apply(self, args);
      }, (ms || 100) - (t - last));
    };
  }
  WBP.util = {
    isPlainObject: isPlainObject, clone: clone, clamp: clamp, now: now,
    uid: uid, hashString: hashString, debounce: debounce, throttle: throttle
  };

  /* ---------------- seeded RNG ---------------- */
  function seedFromString(str) {
    var h = 2166136261, i;
    str = String(str);
    for (i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }
  function rng(seed) {
    var state = (typeof seed === 'string' ? seedFromString(seed) : (seed >>> 0)) || 0x9e3779b9;
    function next() {
      state = (state + 0x6D2B79F5) >>> 0;
      var t = state;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    }
    next.float = function (lo, hi) {
      if (hi === undefined) { hi = lo === undefined ? 1 : lo; lo = 0; }
      return lo + next() * (hi - lo);
    };
    next.int = function (lo, hi) {
      if (hi === undefined) { hi = lo; lo = 0; }
      return lo + Math.floor(next() * (hi - lo + 1));
    };
    next.chance = function (p) { return next() < p; };
    next.pick = function (arr) { return arr[Math.floor(next() * arr.length)]; };
    next.shuffle = function (arr) {
      var a = arr.slice(), i, j, tmp;
      for (i = a.length - 1; i > 0; i--) {
        j = Math.floor(next() * (i + 1)); tmp = a[i]; a[i] = a[j]; a[j] = tmp;
      }
      return a;
    };
    next.sample = function (arr, n) { return next.shuffle(arr).slice(0, n); };
    next.weighted = function (items, weights) {
      var total = 0, i, r;
      for (i = 0; i < weights.length; i++) total += weights[i];
      r = next() * total;
      for (i = 0; i < items.length; i++) { r -= weights[i]; if (r <= 0) return items[i]; }
      return items[items.length - 1];
    };
    next.gaussian = function (mean, sd) {
      var u = 0, v = 0;
      while (!u) u = next();
      while (!v) v = next();
      return mean + sd * Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
    };
    next.state = function () { return state; };
    return next;
  }
  WBP.rng = rng;
  WBP.seedFromString = seedFromString;

  /* ---------------- event bus ---------------- */
  var busHandlers = {};
  WBP.bus = {
    on: function (event, fn) {
      if (!busHandlers[event]) busHandlers[event] = [];
      busHandlers[event].push(fn);
      return function () { WBP.bus.off(event, fn); };
    },
    once: function (event, fn) {
      var off = WBP.bus.on(event, function (data) { off(); fn(data); });
      return off;
    },
    off: function (event, fn) {
      var list = busHandlers[event];
      if (!list) return;
      busHandlers[event] = list.filter(function (f) { return f !== fn; });
    },
    emit: function (event, data) {
      var list = (busHandlers[event] || []).slice(), i, errors = [];
      for (i = 0; i < list.length; i++) {
        try { list[i](data); } catch (e) { errors.push(e); }
      }
      var wild = (busHandlers['*'] || []).slice();
      for (i = 0; i < wild.length; i++) {
        try { wild[i]({ event: event, data: data }); } catch (e) { errors.push(e); }
      }
      return { delivered: list.length, errors: errors };
    },
    clear: function (event) {
      if (event) delete busHandlers[event]; else busHandlers = {};
    },
    listenerCount: function (event) { return (busHandlers[event] || []).length; }
  };

  /* ---------------- storage (wbp: prefix, memory fallback) ---------------- */
  var memoryStore = {};
  function ls() {
    try {
      if (typeof localStorage !== 'undefined' && localStorage) {
        var probe = '__wbp_probe__';
        localStorage.setItem(probe, '1'); localStorage.removeItem(probe);
        return localStorage;
      }
    } catch (e) { /* fall through */ }
    return null;
  }
  var backend = ls();
  WBP.storage = {
    prefix: 'wbp:',
    get: function (key, def) {
      var raw = null;
      try { raw = backend ? backend.getItem('wbp:' + key) : memoryStore[key]; }
      catch (e) { raw = memoryStore[key]; }
      if (raw === null || raw === undefined) return def === undefined ? null : clone(def);
      try { return JSON.parse(raw); } catch (e) { return raw; }
    },
    set: function (key, val) {
      var raw = JSON.stringify(val);
      memoryStore[key] = raw;
      try { if (backend) backend.setItem('wbp:' + key, raw); } catch (e) { /* quota: keep memory */ }
      WBP.bus.emit('storage:change', { key: key });
      return val;
    },
    remove: function (key) {
      delete memoryStore[key];
      try { if (backend) backend.removeItem('wbp:' + key); } catch (e) {}
      WBP.bus.emit('storage:change', { key: key, removed: true });
    },
    keys: function () {
      var out = {}, i, k;
      Object.keys(memoryStore).forEach(function (key) { out[key] = true; });
      try {
        if (backend) for (i = 0; i < backend.length; i++) {
          k = backend.key(i);
          if (k && k.indexOf('wbp:') === 0) out[k.slice(4)] = true;
        }
      } catch (e) {}
      return Object.keys(out).sort();
    },
    bytes: function () {
      var total = 0;
      WBP.storage.keys().forEach(function (key) {
        var v = WBP.storage.get(key, null);
        total += key.length + JSON.stringify(v === null ? '' : v).length;
      });
      return total;
    },
    clearAll: function () {
      WBP.storage.keys().forEach(function (key) { WBP.storage.remove(key); });
      memoryStore = {};
    },
    _memory: memoryStore
  };

  /* ---------------- settings ---------------- */
  var SETTING_DEFAULTS = {
    theme: 'dark', accent: '#0a84ff', accentId: 'ocean', wallpaperId: 'aurora-reef',
    brightness: 0.92, volume: 0.6, wifi: true, bluetooth: true, airplane: false,
    flashlight: false, focusMode: 'off', language: 'zh-TW', textSize: 1,
    reduceMotion: false, boldText: false, passcodeEnabled: false,
    lockAfterMinutes: 5, showBadges: true, dockSize: 6, homeColumns: 6,
    homeRows: 4, widgetSet: 'default', batterySaver: false, charging: false,
    rotationLock: false, nightShift: false, trueTone: true, autoBrightness: true,
    haptics: true, sounds: true, alertTone: 'chime', wallpaperDim: 0.15,
    searchSuggestions: true, spotlightFiles: true, spotlightSettings: true,
    splitRatio: 0.5, showBatteryPercent: true, clock24h: true,
    weekStartsMonday: true, temperatureUnit: 'c', distanceUnit: 'km',
    currency: 'TWD', region: 'TW', autoLock: true, raiseToWake: true,
    tapToWake: true, notificationPreview: 'always', doNotDisturbSchedule: false
  };
  var settingsCache = null;
  function loadSettings() {
    if (!settingsCache) {
      settingsCache = Object.assign({}, SETTING_DEFAULTS, WBP.storage.get('settings', {}));
    }
    return settingsCache;
  }
  WBP.settings = {
    defaults: SETTING_DEFAULTS,
    get: function (key, def) {
      var s = loadSettings();
      if (key === undefined) return clone(s);
      return key in s ? s[key] : (def !== undefined ? def : SETTING_DEFAULTS[key]);
    },
    set: function (key, val) {
      var s = loadSettings(), old = s[key];
      s[key] = val;
      WBP.storage.set('settings', s);
      WBP.bus.emit('settings:change', { key: key, value: val, old: old });
      if (WBP.applySettings) WBP.applySettings();
      return val;
    },
    setMany: function (obj) {
      var s = loadSettings();
      Object.keys(obj).forEach(function (k) { s[k] = obj[k]; });
      WBP.storage.set('settings', s);
      WBP.bus.emit('settings:change', { key: '*', value: clone(s) });
      if (WBP.applySettings) WBP.applySettings();
      return clone(s);
    },
    onChange: function (fn) { return WBP.bus.on('settings:change', fn); },
    reset: function () {
      settingsCache = clone(SETTING_DEFAULTS);
      WBP.storage.set('settings', settingsCache);
      WBP.bus.emit('settings:change', { key: '*', value: clone(settingsCache) });
      if (WBP.applySettings) WBP.applySettings();
    },
    registerDefaults: function (extra) {
      Object.keys(extra).forEach(function (k) {
        if (!(k in SETTING_DEFAULTS)) SETTING_DEFAULTS[k] = extra[k];
      });
      var s = loadSettings();
      Object.keys(extra).forEach(function (k) { if (!(k in s)) s[k] = extra[k]; });
    },
    _reload: function () { settingsCache = null; return loadSettings(); }
  };

  /* ---------------- app registry ---------------- */
  var apps = {}, appOrder = [];
  function hiddenSet() { return WBP.storage.get('hiddenApps', []); }
  function installedSet() { return WBP.storage.get('installedApps', null); }
  WBP.registry = {
    apps: apps,
    order: appOrder,
    get: function (id) { return apps[id] || null; },
    list: function (opts) {
      opts = opts || {};
      return appOrder.map(function (id) { return apps[id]; }).filter(function (a) {
        if (!opts.includeHidden && a.hidden) return false;
        if (opts.category && a.category !== opts.category) return false;
        if (opts.installedOnly && !WBP.isInstalled(a.id)) return false;
        return true;
      });
    },
    categories: function () {
      var seen = {};
      WBP.registry.list({ includeHidden: true }).forEach(function (a) { seen[a.category] = true; });
      return Object.keys(seen).sort();
    },
    count: function () { return appOrder.length; }
  };
  WBP.registerApp = function (def) {
    if (!def || !def.id || typeof def.open !== 'function') {
      throw new Error('registerApp requires {id, open(el,ctx)}');
    }
    var isNew = !apps[def.id];
    apps[def.id] = {
      id: String(def.id),
      name: def.name || String(def.id),
      icon: def.icon || '▦',
      category: def.category || 'Utilities',
      open: def.open,
      close: def.close || null,
      hidden: !!def.hidden,
      color: def.color || null,
      badge: def.badge || 0,
      version: def.version || '1.0',
      description: def.description || ''
    };
    if (isNew) appOrder.push(def.id);
    WBP.bus.emit('registry:change', { id: def.id });
    if (WBP.booted && WBP.refreshHome) WBP.refreshHome();
    return apps[def.id];
  };
  WBP.unregisterApp = function (id) {
    if (!apps[id]) return false;
    delete apps[id];
    appOrder = appOrder.filter(function (x) { return x !== id; });
    WBP.registry.order = appOrder;
    WBP.bus.emit('registry:change', { id: id, removed: true });
    if (WBP.booted && WBP.refreshHome) WBP.refreshHome();
    return true;
  };
  WBP.isInstalled = function (id) {
    if (hiddenSet().indexOf(id) >= 0) return false;
    var inst = installedSet();
    if (inst === null) return true;
    return inst.indexOf(id) >= 0;
  };
  WBP.setInstalled = function (id, on) {
    var hidden = hiddenSet().filter(function (x) { return x !== id; });
    if (!on) hidden.push(id);
    WBP.storage.set('hiddenApps', hidden);
    WBP.bus.emit('registry:change', { id: id, installed: !!on });
    if (WBP.booted && WBP.refreshHome) WBP.refreshHome();
    return !!on;
  };
  WBP.setBadge = function (id, n) {
    var badges = WBP.storage.get('badges', {});
    if (!n) delete badges[id]; else badges[id] = Math.max(0, Math.floor(n));
    WBP.storage.set('badges', badges);
    if (apps[id]) apps[id].badge = badges[id] || 0;
    WBP.bus.emit('badge:change', { id: id, badge: badges[id] || 0 });
    if (WBP.booted && WBP.refreshHome) WBP.refreshHome();
    return badges[id] || 0;
  };
  WBP.getBadge = function (id) { return WBP.storage.get('badges', {})[id] || 0; };
  WBP.recents = function () { return WBP.storage.get('recents', []); };
  function pushRecent(id) {
    var r = WBP.recents().filter(function (x) { return x !== id; });
    r.unshift(id);
    WBP.storage.set('recents', r.slice(0, 24));
  }
  WBP.openApp = function (id, args) {
    var app = apps[id];
    if (!app) {
      WBP.notify('找不到 App', '「' + id + '」尚未安裝或不存在。');
      return false;
    }
    pushRecent(id);
    WBP.bus.emit('app:open-request', { id: id, args: args || {} });
    if (WBP._wm && WBP.booted) return WBP._wm.open(id, args || {});
    WBP._pendingOpen = { id: id, args: args || {} };
    return { id: id, queued: true };
  };
  WBP.closeApp = function () {
    if (WBP._wm && WBP.booted) return WBP._wm.closeActive();
    return false;
  };
  WBP.goHome = function () {
    if (WBP._wm && WBP.booted) return WBP._wm.goHome();
    return false;
  };
  WBP.makeCtx = function (appId, args) {
    return {
      appId: appId,
      args: args || {},
      close: function () { return WBP.closeApp(); },
      notify: function (t, b, o) { return WBP.notify(t, b, Object.assign({ appId: appId }, o || {})); },
      storage: WBP.storage,
      settings: WBP.settings,
      fs: WBP.fs,
      bus: WBP.bus,
      openApp: function (id, a) { return WBP.openApp(id, a); },
      setBadge: function (n) { return WBP.setBadge(appId, n); }
    };
  };

  /* ---------------- notifications ---------------- */
  WBP.notify = function (title, body, opts) {
    opts = opts || {};
    var list = WBP.storage.get('notifications', []);
    var item = {
      id: uid('ntf'), title: String(title || ''), body: String(body || ''),
      appId: opts.appId || null, time: now(), read: false,
      icon: opts.icon || null, silent: !!opts.silent
    };
    list.unshift(item);
    WBP.storage.set('notifications', list.slice(0, 200));
    if (item.appId && WBP.settings.get('showBadges')) {
      WBP.setBadge(item.appId, WBP.getBadge(item.appId) + 1);
    }
    WBP.bus.emit('notify', item);
    if (WBP._showToast && !item.silent && !WBP.locked) WBP._showToast(item);
    if (WBP.refreshNotifications) WBP.refreshNotifications();
    return item;
  };
  WBP.notifications = {
    list: function () { return WBP.storage.get('notifications', []); },
    unread: function () {
      return WBP.notifications.list().filter(function (n) { return !n.read; }).length;
    },
    markAllRead: function () {
      var list = WBP.notifications.list();
      list.forEach(function (n) { n.read = true; });
      WBP.storage.set('notifications', list);
      WBP.bus.emit('notify:read', {});
      if (WBP.refreshNotifications) WBP.refreshNotifications();
    },
    clear: function () {
      WBP.storage.set('notifications', []);
      WBP.bus.emit('notify:clear', {});
      if (WBP.refreshNotifications) WBP.refreshNotifications();
    },
    remove: function (id) {
      WBP.storage.set('notifications',
        WBP.notifications.list().filter(function (n) { return n.id !== id; }));
      if (WBP.refreshNotifications) WBP.refreshNotifications();
    },
    groupByApp: function () {
      var groups = {};
      WBP.notifications.list().forEach(function (n) {
        var k = n.appId || 'system';
        if (!groups[k]) groups[k] = [];
        groups[k].push(n);
      });
      return groups;
    }
  };

  /* ---------------- virtual file system ---------------- */
  function emptyDir() { return { type: 'dir', children: {}, mtime: now() }; }
  var fsRoot = null;
  function loadFs() {
    if (!fsRoot) {
      fsRoot = WBP.storage.get('fs-v1', null);
      if (!fsRoot || fsRoot.type !== 'dir') { fsRoot = emptyDir(); seedFs(); saveFs(); }
    }
    return fsRoot;
  }
  function saveFs() { WBP.storage.set('fs-v1', fsRoot); }
  function normalizePath(path) {
    var parts = String(path || '/').split('/'), out = [], i, p;
    for (i = 0; i < parts.length; i++) {
      p = parts[i].trim();
      if (!p || p === '.') continue;
      if (p === '..') { out.pop(); continue; }
      out.push(p);
    }
    return '/' + out.join('/');
  }
  function resolveNode(path, createDirs) {
    var norm = normalizePath(path);
    if (norm === '/') return { node: loadFs(), parent: null, name: '', path: norm };
    var parts = norm.slice(1).split('/'), node = loadFs(), parent = null, i, name;
    for (i = 0; i < parts.length; i++) {
      name = parts[i];
      if (node.type !== 'dir') return { node: null, parent: parent, name: name, path: norm };
      if (!node.children[name]) {
        if (!createDirs || i === parts.length - 1) {
          return { node: null, parent: node, name: name, path: norm };
        }
        node.children[name] = emptyDir();
      }
      parent = node;
      node = node.children[name];
    }
    return { node: node, parent: parent, name: parts[parts.length - 1], path: norm };
  }
  function nodeSize(node) {
    if (!node) return 0;
    if (node.type === 'file') return (node.content || '').length;
    return Object.keys(node.children).reduce(function (sum, k) {
      return sum + nodeSize(node.children[k]);
    }, 0);
  }
  function walkFs(node, path, fn) {
    fn(node, path);
    if (node.type === 'dir') {
      Object.keys(node.children).sort().forEach(function (name) {
        walkFs(node.children[name], (path === '/' ? '' : path) + '/' + name, fn);
      });
    }
  }
  function seedFs() {
    var seed = (WBP.Data && WBP.Data.FS_SEED) || [];
    seed.forEach(function (entry) {
      var r = resolveNode(entry.path, true);
      if (r.parent && !r.node) {
        r.parent.children[r.name] = {
          type: 'file', content: entry.content, mtime: now(),
          mime: entry.mime || 'text/plain'
        };
      }
    });
    ['/Documents', '/Photos', '/Music', '/Downloads', '/Apps', '/System'].forEach(function (d) {
      var r = resolveNode(d, true);
      if (r.parent && !r.node) r.parent.children[r.name] = emptyDir();
    });
  }
  WBP.fs = {
    normalize: normalizePath,
    exists: function (path) { return !!resolveNode(path).node; },
    stat: function (path) {
      var r = resolveNode(path);
      if (!r.node) return null;
      return {
        path: r.path, name: r.name || '/', type: r.node.type,
        size: nodeSize(r.node), mtime: r.node.mtime || null,
        mime: r.node.mime || null,
        children: r.node.type === 'dir' ? Object.keys(r.node.children).length : 0
      };
    },
    list: function (path) {
      var r = resolveNode(path || '/');
      if (!r.node || r.node.type !== 'dir') return [];
      return Object.keys(r.node.children).sort().map(function (name) {
        var child = r.node.children[name];
        return {
          name: name, type: child.type,
          path: (r.path === '/' ? '' : r.path) + '/' + name,
          size: nodeSize(child), mtime: child.mtime || null,
          mime: child.mime || null
        };
      });
    },
    readFile: function (path, def) {
      var r = resolveNode(path);
      if (!r.node || r.node.type !== 'file') return def === undefined ? null : def;
      return r.node.content;
    },
    writeFile: function (path, content, mime) {
      var r = resolveNode(path, true);
      if (!r.parent) return false;
      if (r.node && r.node.type === 'dir') return false;
      r.parent.children[r.name] = {
        type: 'file', content: String(content), mtime: now(),
        mime: mime || (r.node && r.node.mime) || 'text/plain'
      };
      saveFs();
      WBP.bus.emit('fs:change', { path: r.path, op: 'write' });
      return true;
    },
    appendFile: function (path, content) {
      var cur = WBP.fs.readFile(path, '');
      return WBP.fs.writeFile(path, cur + String(content));
    },
    mkdir: function (path) {
      var r = resolveNode(path, true);
      if (r.node) return r.node.type === 'dir';
      if (!r.parent) return false;
      r.parent.children[r.name] = emptyDir();
      saveFs();
      WBP.bus.emit('fs:change', { path: r.path, op: 'mkdir' });
      return true;
    },
    remove: function (path) {
      var r = resolveNode(path);
      if (!r.node || !r.parent) return false;
      delete r.parent.children[r.name];
      saveFs();
      WBP.bus.emit('fs:change', { path: r.path, op: 'remove' });
      return true;
    },
    move: function (from, to) {
      var src = resolveNode(from);
      if (!src.node || !src.parent) return false;
      var dst = resolveNode(to, true);
      if (!dst.parent || dst.node) return false;
      dst.parent.children[dst.name] = src.node;
      delete src.parent.children[src.name];
      saveFs();
      WBP.bus.emit('fs:change', { path: dst.path, op: 'move', from: src.path });
      return true;
    },
    copy: function (from, to) {
      var src = resolveNode(from);
      if (!src.node) return false;
      var dst = resolveNode(to, true);
      if (!dst.parent || dst.node) return false;
      dst.parent.children[dst.name] = clone(src.node);
      saveFs();
      WBP.bus.emit('fs:change', { path: dst.path, op: 'copy', from: src.path });
      return true;
    },
    search: function (query, limit) {
      var q = String(query || '').toLowerCase(), out = [];
      if (!q) return out;
      walkFs(loadFs(), '/', function (node, path) {
        if (out.length >= (limit || 50)) return;
        if (path.toLowerCase().indexOf(q) >= 0 ||
            (node.type === 'file' && (node.content || '').toLowerCase().indexOf(q) >= 0)) {
          out.push({ path: path, type: node.type, size: nodeSize(node) });
        }
      });
      return out;
    },
    walk: function (fn) { walkFs(loadFs(), '/', fn); },
    usage: function () {
      var files = 0, dirs = 0, bytes = 0;
      walkFs(loadFs(), '/', function (node) {
        if (node.type === 'file') { files++; bytes += (node.content || '').length; }
        else dirs++;
      });
      return { files: files, dirs: dirs, bytes: bytes };
    },
    usageByTopDir: function () {
      var out = {};
      WBP.fs.list('/').forEach(function (entry) {
        out[entry.name] = entry.size;
      });
      return out;
    },
    exportTree: function () { return clone(loadFs()); },
    importTree: function (tree) {
      if (!tree || tree.type !== 'dir' || !isPlainObject(tree.children)) return false;
      fsRoot = clone(tree);
      saveFs();
      WBP.bus.emit('fs:change', { path: '/', op: 'import' });
      return true;
    },
    reset: function () {
      fsRoot = emptyDir();
      seedFs();
      saveFs();
      WBP.bus.emit('fs:change', { path: '/', op: 'reset' });
    },
    _reload: function () { fsRoot = null; return loadFs(); },
    _seed: seedFs
  };

  /* ---------------- passcode (demo-grade hash, labelled in UI) ---------------- */
  WBP.passcode = {
    hash: function (code) { return hashString('wbp-pass:' + String(code)); },
    isSet: function () { return !!WBP.storage.get('passcodeHash', null); },
    set: function (code) {
      if (!/^\d{4,8}$/.test(String(code))) return false;
      WBP.storage.set('passcodeHash', WBP.passcode.hash(code));
      WBP.settings.set('passcodeEnabled', true);
      return true;
    },
    verify: function (code) {
      var stored = WBP.storage.get('passcodeHash', null);
      if (!stored) return true;
      return stored === WBP.passcode.hash(code);
    },
    clear: function () {
      WBP.storage.remove('passcodeHash');
      WBP.settings.set('passcodeEnabled', false);
    }
  };

  /* ---------------- UI helpers (DOM or headless stub) ---------------- */
  function hasDom() {
    return typeof document !== 'undefined' && document && document.createElement;
  }
  function FakeEl(tag) {
    this.tagName = String(tag).toUpperCase();
    this.className = ''; this.textContent = ''; this.children = [];
    this.style = {}; this.dataset = {}; this.attributes = {};
    this.classList = {
      _set: {},
      add: function (c) { this._set[c] = true; },
      remove: function (c) { delete this._set[c]; },
      contains: function (c) { return !!this._set[c]; },
      toggle: function (c, on) { if (on) this._set[c] = true; else delete this._set[c]; }
    };
  }
  FakeEl.prototype.appendChild = function (child) { this.children.push(child); return child; };
  FakeEl.prototype.append = function () {
    for (var i = 0; i < arguments.length; i++) this.children.push(arguments[i]);
  };
  FakeEl.prototype.setAttribute = function (k, v) { this.attributes[k] = String(v); };
  FakeEl.prototype.getAttribute = function (k) { return this.attributes[k] || null; };
  FakeEl.prototype.addEventListener = function () {};
  FakeEl.prototype.removeEventListener = function () {};
  FakeEl.prototype.querySelector = function () { return null; };
  FakeEl.prototype.querySelectorAll = function () { return []; };
  FakeEl.prototype.remove = function () {};
  Object.defineProperty(FakeEl.prototype, 'innerHTML', {
    get: function () { return this._html || ''; },
    set: function (v) { this._html = String(v); this.children = []; }
  });

  function el(tag, cls, text) {
    var node = hasDom() ? document.createElement(tag) : new FakeEl(tag);
    if (cls) node.className = cls;
    if (text !== undefined && text !== null) node.textContent = String(text);
    return node;
  }
  function on(node, event, fn) {
    if (node && node.addEventListener) node.addEventListener(event, fn);
    return node;
  }
  WBP.ui = {
    el: el,
    on: on,
    hasDom: hasDom,
    clear: function (node) {
      if (!node) return node;
      node.innerHTML = '';
      if (node.children && !hasDom()) node.children = [];
      return node;
    },
    append: function (parent) {
      for (var i = 1; i < arguments.length; i++) {
        var child = arguments[i];
        if (child === null || child === undefined) continue;
        if (typeof child === 'string') child = el('span', '', child);
        parent.appendChild(child);
      }
      return parent;
    },
    button: function (label, fn, cls) {
      var b = el('button', 'wbp-btn ' + (cls || ''), label);
      b.type = 'button';
      if (fn) on(b, 'click', fn);
      return b;
    },
    iconButton: function (glyph, label, fn, cls) {
      var b = el('button', 'wbp-icon-btn ' + (cls || ''), glyph);
      b.type = 'button';
      b.title = label || '';
      b.setAttribute('aria-label', label || glyph);
      if (fn) on(b, 'click', fn);
      return b;
    },
    card: function (title, body, cls) {
      var c = el('div', 'wbp-card ' + (cls || ''));
      if (title) c.appendChild(el('div', 'wbp-card-title', title));
      if (body) {
        var b = el('div', 'wbp-card-body');
        if (typeof body === 'string') b.textContent = body; else b.appendChild(body);
        c.appendChild(b);
      }
      return c;
    },
    list: function (items, renderItem, cls) {
      var ul = el('div', 'wbp-list ' + (cls || ''));
      (items || []).forEach(function (item, i) {
        var row = renderItem ? renderItem(item, i) : el('div', 'wbp-list-row', String(item));
        ul.appendChild(row);
      });
      return ul;
    },
    row: function (label, value, fn) {
      var r = el(fn ? 'button' : 'div', 'wbp-row');
      r.appendChild(el('span', 'wbp-row-label', label));
      if (value !== undefined && value !== null) {
        r.appendChild(el('span', 'wbp-row-value', String(value)));
      }
      if (fn) { r.type = 'button'; on(r, 'click', fn); }
      return r;
    },
    section: function (title, cls) {
      var s = el('section', 'wbp-section ' + (cls || ''));
      if (title) s.appendChild(el('h3', 'wbp-section-title', title));
      return s;
    },
    input: function (placeholder, value, cls) {
      var i = el('input', 'wbp-input ' + (cls || ''));
      i.type = 'text';
      i.placeholder = placeholder || '';
      i.value = value || '';
      return i;
    },
    searchInput: function (placeholder, fn) {
      var wrap = el('div', 'wbp-search');
      wrap.appendChild(el('span', 'wbp-search-icon', '⌕'));
      var i = WBP.ui.input(placeholder || '搜尋', '', 'wbp-search-input');
      if (fn) on(i, 'input', function () { fn(i.value); });
      wrap.appendChild(i);
      wrap.input = i;
      return wrap;
    },
    textarea: function (placeholder, value, rows) {
      var t = el('textarea', 'wbp-textarea');
      t.placeholder = placeholder || '';
      t.value = value || '';
      t.rows = rows || 6;
      return t;
    },
    toggle: function (checked, fn, label) {
      var wrap = el('label', 'wbp-toggle-wrap');
      if (label) wrap.appendChild(el('span', 'wbp-toggle-label', label));
      var btn = el('button', 'wbp-toggle' + (checked ? ' on' : ''));
      btn.type = 'button';
      btn.setAttribute('role', 'switch');
      btn.setAttribute('aria-checked', checked ? 'true' : 'false');
      btn.appendChild(el('span', 'wbp-toggle-knob'));
      var state = !!checked;
      on(btn, 'click', function () {
        state = !state;
        btn.className = 'wbp-toggle' + (state ? ' on' : '');
        btn.setAttribute('aria-checked', state ? 'true' : 'false');
        if (fn) fn(state);
      });
      btn.setState = function (v) {
        state = !!v;
        btn.className = 'wbp-toggle' + (state ? ' on' : '');
      };
      btn.getState = function () { return state; };
      wrap.appendChild(btn);
      wrap.toggleButton = btn;
      return wrap;
    },
    slider: function (min, max, value, fn, step) {
      var s = el('input', 'wbp-slider');
      s.type = 'range'; s.min = min; s.max = max;
      s.step = step || ((max - min) / 100); s.value = value;
      if (fn) on(s, 'input', function () { fn(Number(s.value)); });
      return s;
    },
    segmented: function (options, active, fn) {
      var wrap = el('div', 'wbp-segmented');
      options.forEach(function (opt) {
        var val = typeof opt === 'string' ? opt : opt.value;
        var label = typeof opt === 'string' ? opt : opt.label;
        var b = el('button', 'wbp-segment' + (val === active ? ' active' : ''), label);
        b.type = 'button';
        on(b, 'click', function () {
          var kids = wrap.children, i;
          for (i = 0; i < kids.length; i++) {
            if (kids[i].classList) kids[i].classList.remove('active');
            kids[i].className = 'wbp-segment';
          }
          b.className = 'wbp-segment active';
          if (fn) fn(val);
        });
        wrap.appendChild(b);
      });
      return wrap;
    },
    select: function (options, active, fn) {
      var s = el('select', 'wbp-select');
      options.forEach(function (opt) {
        var val = typeof opt === 'string' ? opt : opt.value;
        var label = typeof opt === 'string' ? opt : opt.label;
        var o = el('option', '', label);
        o.value = val;
        if (val === active) o.selected = true;
        s.appendChild(o);
      });
      s.value = active;
      if (fn) on(s, 'change', function () { fn(s.value); });
      return s;
    },
    badge: function (n) {
      if (!n) return el('span', 'wbp-badge wbp-badge-empty', '');
      return el('span', 'wbp-badge', n > 99 ? '99+' : String(n));
    },
    progress: function (ratio, cls) {
      var wrap = el('div', 'wbp-progress ' + (cls || ''));
      var bar = el('div', 'wbp-progress-bar');
      bar.style.width = Math.round(clamp(ratio, 0, 1) * 100) + '%';
      wrap.appendChild(bar);
      wrap.setRatio = function (r) {
        bar.style.width = Math.round(clamp(r, 0, 1) * 100) + '%';
      };
      return wrap;
    },
    avatar: function (name, size) {
      var a = el('div', 'wbp-avatar', String(name || '?').slice(0, 1).toUpperCase());
      var hues = [210, 160, 280, 20, 340, 120, 45, 190];
      var hue = hues[seedFromString(String(name || '')) % hues.length];
      a.style.background = 'hsl(' + hue + ',65%,45%)';
      if (size) { a.style.width = size + 'px'; a.style.height = size + 'px'; }
      return a;
    },
    emptyState: function (glyph, title, body) {
      var wrap = el('div', 'wbp-empty');
      wrap.appendChild(el('div', 'wbp-empty-glyph', glyph || '○'));
      wrap.appendChild(el('div', 'wbp-empty-title', title || '沒有內容'));
      if (body) wrap.appendChild(el('div', 'wbp-empty-body', body));
      return wrap;
    },
    toast: function (text) {
      if (WBP._showToast) WBP._showToast({ title: text, body: '' });
    },
    modal: function (title, bodyNode, actions) {
      var overlay = el('div', 'wbp-modal-overlay');
      var box = el('div', 'wbp-modal');
      box.appendChild(el('div', 'wbp-modal-title', title));
      var body = el('div', 'wbp-modal-body');
      if (typeof bodyNode === 'string') body.textContent = bodyNode;
      else if (bodyNode) body.appendChild(bodyNode);
      box.appendChild(body);
      var row = el('div', 'wbp-modal-actions');
      (actions || [{ label: '好' }]).forEach(function (a) {
        row.appendChild(WBP.ui.button(a.label, function () {
          overlay.remove();
          if (a.fn) a.fn();
        }, a.primary ? 'wbp-btn-primary' : ''));
      });
      box.appendChild(row);
      overlay.appendChild(box);
      on(overlay, 'click', function (e) { if (e.target === overlay) overlay.remove(); });
      if (hasDom() && WBP._root) WBP._root.appendChild(overlay);
      return overlay;
    },
    confirm: function (title, body, fn) {
      return WBP.ui.modal(title, body, [
        { label: '取消' },
        { label: '確定', primary: true, fn: fn }
      ]);
    },
    spinner: function (label) {
      var wrap = el('div', 'wbp-spinner-wrap');
      wrap.appendChild(el('div', 'wbp-spinner'));
      if (label) wrap.appendChild(el('div', 'wbp-spinner-label', label));
      return wrap;
    },
    divider: function () { return el('div', 'wbp-divider'); },
    chip: function (label, fn, active) {
      var c = el('button', 'wbp-chip' + (active ? ' active' : ''), label);
      c.type = 'button';
      if (fn) on(c, 'click', fn);
      return c;
    },
    stat: function (label, value, sub) {
      var s = el('div', 'wbp-stat');
      s.appendChild(el('div', 'wbp-stat-value', String(value)));
      s.appendChild(el('div', 'wbp-stat-label', label));
      if (sub) s.appendChild(el('div', 'wbp-stat-sub', sub));
      return s;
    }
  };

  /* i18n: WBP.t(key) with zh-TW default, en fallback */
  WBP.t = function (key, vars) {
    var lang = WBP.settings.get('language', 'zh-TW');
    var dict = (WBP.Data && WBP.Data.STRINGS) || {};
    var table = dict[lang] || dict['zh-TW'] || {};
    var en = dict.en || {};
    var s = table[key] || en[key] || key;
    if (vars) Object.keys(vars).forEach(function (k) {
      s = s.split('{' + k + '}').join(String(vars[k]));
    });
    return s;
  };

  /* If data/store/settings loaded before the kernel, integrate now. */
  if (WBP.Data && WBP.Data.SETTINGS_SCHEMA) {
    var schemaDefaults = {};
    WBP.Data.SETTINGS_SCHEMA.forEach(function (entry) {
      schemaDefaults[entry.key] = entry.default;
    });
    WBP.settings.registerDefaults(schemaDefaults);
    if (WBP.fs.usage().files === 0) WBP.fs.reset();
  }
  if (Array.isArray(WBP._pendingApps)) {
    WBP._pendingApps.forEach(function (def) { WBP.registerApp(def); });
    WBP._pendingApps = [];
  }
  if (typeof window !== 'undefined') window.__app = WBP;
  global.__app = WBP;
})(typeof window !== 'undefined' ? window : globalThis);

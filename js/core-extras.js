/* WhiskyBossPad — core-extras.js
   Markdown, CSV, schedules, automation, backup, diagnostics, a11y.
   Copyright © 2026 WhiskyBoss. All Rights Reserved.
   Fingerprint: WHISKYBOSSPAD-1003-152369230D615122 */
'use strict';

(function (global) {
  var WBP = global.WBP || (global.WBP = {});
  var U = WBP.Utils;

  /* ---------- markdown (small, safe subset) ---------- */
  var Md = WBP.Markdown = {};
  Md.renderInline = function (text) {
    var html = U.escapeHtml(text);
    html = html.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
    html = html.replace(/\*([^*]+)\*/g, '<em>$1</em>');
    html = html.replace(/`([^`]+)`/g, '<code>$1</code>');
    html = html.replace(/~~([^~]+)~~/g, '<del>$1</del>');
    return html;
  };
  Md.render = function (source) {
    var lines = String(source || '').split('\n');
    var out = [], inList = false, inCode = false;
    function closeList() { if (inList) { out.push('</ul>'); inList = false; } }
    lines.forEach(function (line) {
      if (line.indexOf('```') === 0) {
        closeList();
        out.push(inCode ? '</code></pre>' : '<pre><code>');
        inCode = !inCode;
        return;
      }
      if (inCode) { out.push(U.escapeHtml(line)); return; }
      var heading = line.match(/^(#{1,4})\s+(.*)$/);
      if (heading) {
        closeList();
        var level = heading[1].length;
        out.push('<h' + level + '>' + Md.renderInline(heading[2]) + '</h' + level + '>');
        return;
      }
      var item = line.match(/^\s*[-*]\s+(.*)$/);
      if (item) {
        if (!inList) { out.push('<ul>'); inList = true; }
        out.push('<li>' + Md.renderInline(item[1]) + '</li>');
        return;
      }
      var numbered = line.match(/^\s*\d+[.)]\s+(.*)$/);
      if (numbered) {
        if (!inList) { out.push('<ul>'); inList = true; }
        out.push('<li>' + Md.renderInline(numbered[1]) + '</li>');
        return;
      }
      if (line.indexOf('> ') === 0) {
        closeList();
        out.push('<blockquote>' + Md.renderInline(line.slice(2)) + '</blockquote>');
        return;
      }
      if (/^(-{3,}|\*{3,})$/.test(line.trim())) {
        closeList();
        out.push('<hr>');
        return;
      }
      closeList();
      if (line.trim()) out.push('<p>' + Md.renderInline(line) + '</p>');
    });
    closeList();
    if (inCode) out.push('</code></pre>');
    return out.join('\n');
  };
  Md.strip = function (source) {
    return String(source || '')
      .replace(/```[\s\S]*?```/g, ' ')
      .replace(/[#>*_`~-]/g, ' ')
      .replace(/\s+/g, ' ').trim();
  };
  Md.headings = function (source) {
    var out = [];
    String(source || '').split('\n').forEach(function (line) {
      var m = line.match(/^(#{1,4})\s+(.*)$/);
      if (m) out.push({ level: m[1].length, text: m[2].trim() });
    });
    return out;
  };
  Md.readingMinutes = function (source) {
    var chars = Md.strip(source).length;
    return Math.max(1, Math.round(chars / 450));
  };

  /* ---------- CSV ---------- */
  var Csv = WBP.Csv = {};
  Csv.parse = function (text) {
    var rows = [], row = [], field = '', inQuotes = false, i, ch;
    text = String(text || '');
    for (i = 0; i < text.length; i++) {
      ch = text[i];
      if (inQuotes) {
        if (ch === '"') {
          if (text[i + 1] === '"') { field += '"'; i++; }
          else inQuotes = false;
        } else field += ch;
      } else if (ch === '"') inQuotes = true;
      else if (ch === ',') { row.push(field); field = ''; }
      else if (ch === '\n') { row.push(field); rows.push(row); row = []; field = ''; }
      else if (ch !== '\r') field += ch;
    }
    if (field !== '' || row.length) { row.push(field); rows.push(row); }
    return rows.filter(function (r) { return r.length > 1 || r[0] !== ''; });
  };
  Csv.stringify = function (rows) {
    return rows.map(function (row) {
      return row.map(function (cell) {
        var s = String(cell === null || cell === undefined ? '' : cell);
        return /[",\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
      }).join(',');
    }).join('\n');
  };
  Csv.toObjects = function (text) {
    var rows = Csv.parse(text);
    if (!rows.length) return [];
    var headers = rows[0];
    return rows.slice(1).map(function (row) {
      var obj = {};
      headers.forEach(function (h, i) { obj[h] = row[i]; });
      return obj;
    });
  };

  /* ---------- semver / text stats ---------- */
  U.parseSemver = function (v) {
    var parts = String(v || '0.0.0').replace(/^v/, '').split('.');
    return {
      major: parseInt(parts[0], 10) || 0,
      minor: parseInt(parts[1], 10) || 0,
      patch: parseInt(parts[2], 10) || 0
    };
  };
  U.compareSemver = function (a, b) {
    var pa = U.parseSemver(a), pb = U.parseSemver(b);
    if (pa.major !== pb.major) return pa.major - pb.major;
    if (pa.minor !== pb.minor) return pa.minor - pb.minor;
    return pa.patch - pb.patch;
  };
  U.textStats = function (text) {
    text = String(text || '');
    var words = text.trim() ? text.trim().split(/\s+/) : [];
    var sentences = text.split(/[.!?。！？]+/).filter(function (s) { return s.trim(); });
    var freq = {};
    words.forEach(function (w) {
      var key = w.toLowerCase().replace(/[^a-z0-9\u4e00-\u9fff]/g, '');
      if (key) freq[key] = (freq[key] || 0) + 1;
    });
    var top = Object.keys(freq).map(function (k) { return { word: k, count: freq[k] }; })
      .sort(function (a, b) { return b.count - a.count; }).slice(0, 10);
    return {
      characters: Array.from(text).length,
      words: words.length,
      sentences: sentences.length,
      lines: text ? text.split('\n').length : 0,
      avgWordLength: words.length
        ? U.roundTo(U.sum(words.map(function (w) { return w.length; })) / words.length, 2) : 0,
      topWords: top,
      readingMinutes: Math.max(1, Math.round(Array.from(text).length / 450))
    };
  };
  U.contrastRatio = function (hexA, hexB) {
    function luminance(hex) {
      var c = U.hexToRgb(hex);
      function channel(v) {
        v /= 255;
        return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
      }
      return 0.2126 * channel(c.r) + 0.7152 * channel(c.g) + 0.0722 * channel(c.b);
    }
    var la = luminance(hexA), lb = luminance(hexB);
    var lighter = Math.max(la, lb), darker = Math.min(la, lb);
    return U.roundTo((lighter + 0.05) / (darker + 0.05), 2);
  };
  U.palette = function (baseHex, count) {
    var rgb = U.hexToRgb(baseHex);
    var hsl = U.rgbToHsl(rgb.r, rgb.g, rgb.b);
    var out = [], i;
    for (i = 0; i < (count || 5); i++) {
      var c = U.hslToRgb(hsl.h + i * 32, U.clamp(hsl.s, 35, 90),
        U.clamp(hsl.l + (i - 2) * 8, 18, 82));
      out.push(U.rgbToHex(c.r, c.g, c.b));
    }
    return out;
  };
  U.shades = function (baseHex, count) {
    var rgb = U.hexToRgb(baseHex);
    var hsl = U.rgbToHsl(rgb.r, rgb.g, rgb.b);
    var out = [], i;
    for (i = 0; i < (count || 9); i++) {
      var c = U.hslToRgb(hsl.h, hsl.s, 92 - i * (80 / ((count || 9) - 1)));
      out.push(U.rgbToHex(c.r, c.g, c.b));
    }
    return out;
  };

  /* ---------- schedule (cron subset) ---------- */
  var Schedule = WBP.Schedule = {};
  Schedule.parseField = function (field, min, max) {
    var values = {};
    String(field).split(',').forEach(function (part) {
      var step = 1, range = part;
      if (part.indexOf('/') >= 0) {
        var bits = part.split('/');
        range = bits[0];
        step = parseInt(bits[1], 10) || 1;
      }
      var lo = min, hi = max;
      if (range !== '*') {
        if (range.indexOf('-') >= 0) {
          var ends = range.split('-');
          lo = parseInt(ends[0], 10); hi = parseInt(ends[1], 10);
        } else {
          lo = hi = parseInt(range, 10);
        }
      }
      for (var v = lo; v <= hi; v += step) values[v] = true;
    });
    return Object.keys(values).map(Number).sort(function (a, b) { return a - b; });
  };
  Schedule.parse = function (expr) {
    var parts = String(expr || '').trim().split(/\s+/);
    if (parts.length !== 5) return null;
    return {
      minutes: Schedule.parseField(parts[0], 0, 59),
      hours: Schedule.parseField(parts[1], 0, 23),
      daysOfMonth: Schedule.parseField(parts[2], 1, 31),
      months: Schedule.parseField(parts[3], 1, 12),
      daysOfWeek: Schedule.parseField(parts[4], 0, 6),
      expr: expr
    };
  };
  Schedule.matches = function (expr, date) {
    var s = typeof expr === 'string' ? Schedule.parse(expr) : expr;
    if (!s) return false;
    return s.minutes.indexOf(date.getMinutes()) >= 0 &&
      s.hours.indexOf(date.getHours()) >= 0 &&
      s.daysOfMonth.indexOf(date.getDate()) >= 0 &&
      s.months.indexOf(date.getMonth() + 1) >= 0 &&
      s.daysOfWeek.indexOf(date.getDay()) >= 0;
  };
  Schedule.nextRun = function (expr, from) {
    var s = Schedule.parse(expr);
    if (!s) return null;
    var d = new Date(from || Date.now());
    d.setSeconds(0, 0);
    d.setMinutes(d.getMinutes() + 1);
    for (var i = 0; i < 60 * 24 * 366; i++) {
      if (Schedule.matches(s, d)) return d;
      d.setMinutes(d.getMinutes() + 1);
    }
    return null;
  };
  Schedule.describe = function (expr) {
    var s = Schedule.parse(expr);
    if (!s) return '無效排程';
    function fmt(list, unit) {
      return list.length > 6 ? '每' + unit : list.join('、') + unit;
    }
    return fmt(s.months, '月') + ' ' + fmt(s.daysOfMonth, '日') + ' ' +
      s.hours.map(function (h) { return U.pad2(h); }).join('、') + ':' +
      s.minutes.map(function (m) { return U.pad2(m); }).join('、');
  };

  /* ---------- automation engine ---------- */
  var Automation = WBP.Automation = {};
  Automation.TRIGGERS = [
    { id: 'time', label: '指定時間', description: '每天固定時間執行' },
    { id: 'unlock', label: '解鎖時', description: '裝置解鎖後執行' },
    { id: 'lock', label: '鎖定時', description: '裝置鎖定後執行' },
    { id: 'battery-low', label: '電量低於 20%', description: '模擬電量過低時執行' },
    { id: 'app-open', label: '開啟 App 時', description: '指定 App 開啟後執行' },
    { id: 'focus-on', label: '專注模式開啟', description: '進入專注模式時執行' }
  ];
  Automation.ACTIONS = [
    { id: 'notify', label: '傳送通知' },
    { id: 'open-app', label: '開啟 App' },
    { id: 'set-setting', label: '變更設定' },
    { id: 'set-focus', label: '切換專注模式' },
    { id: 'set-theme', label: '切換外觀' },
    { id: 'flashlight', label: '手電筒開關' }
  ];
  Automation.list = function () { return WBP.storage.get('automations', []); };
  Automation.save = function (rules) {
    WBP.storage.set('automations', rules);
    WBP.bus.emit('automation:change', { count: rules.length });
    return rules;
  };
  Automation.add = function (rule) {
    var rules = Automation.list();
    var entry = {
      id: WBP.util.uid('auto'),
      name: rule.name || '未命名自動化',
      trigger: rule.trigger || 'unlock',
      action: rule.action || 'notify',
      value: rule.value || '',
      enabled: rule.enabled !== false,
      runs: 0, lastRun: null
    };
    rules.push(entry);
    Automation.save(rules);
    return entry;
  };
  Automation.remove = function (id) {
    Automation.save(Automation.list().filter(function (r) { return r.id !== id; }));
  };
  Automation.toggle = function (id, enabled) {
    var rules = Automation.list();
    rules.forEach(function (r) { if (r.id === id) r.enabled = !!enabled; });
    Automation.save(rules);
  };
  Automation.runAction = function (rule) {
    if (rule.action === 'notify') {
      WBP.notify(rule.name, rule.value || '自動化已執行（示意）。');
    } else if (rule.action === 'open-app') {
      if (WBP.registry.get(rule.value)) WBP.openApp(rule.value);
    } else if (rule.action === 'set-setting') {
      var bits = String(rule.value).split('=');
      if (bits.length === 2) {
        var raw = bits[1];
        var parsed = raw === 'true' ? true : raw === 'false' ? false
          : isNaN(Number(raw)) ? raw : Number(raw);
        WBP.settings.set(bits[0], parsed);
      }
    } else if (rule.action === 'set-focus') {
      WBP.settings.set('focusMode', rule.value || 'work');
    } else if (rule.action === 'set-theme') {
      WBP.settings.set('theme', rule.value === 'light' ? 'light' : 'dark');
    } else if (rule.action === 'flashlight') {
      WBP.settings.set('flashlight', rule.value === 'on');
    }
    return true;
  };
  Automation.fire = function (trigger, context) {
    context = context || {};
    var rules = Automation.list();
    var ran = 0;
    rules.forEach(function (rule) {
      if (!rule.enabled || rule.trigger !== trigger) return;
      if (trigger === 'app-open' && rule.value && context.appId &&
          rule.action === 'open-app') return;
      Automation.runAction(rule);
      rule.runs++;
      rule.lastRun = Date.now();
      ran++;
    });
    if (ran) Automation.save(rules);
    return ran;
  };
  Automation.seedDefaults = function () {
    if (Automation.list().length) return Automation.list();
    Automation.add({ name: '早安提醒', trigger: 'unlock', action: 'notify',
      value: '查看今天的行事曆與天氣（示意）。', enabled: false });
    Automation.add({ name: '低電量省電', trigger: 'battery-low', action: 'set-setting',
      value: 'batterySaver=true', enabled: true });
    Automation.add({ name: '工作專注', trigger: 'focus-on', action: 'notify',
      value: '專注模式已開啟，通知將靜音。', enabled: false });
    return Automation.list();
  };

  /* ---------- backup snapshots ---------- */
  var Backup = WBP.Backup = {};
  Backup.list = function () {
    return WBP.storage.get('backups', []).map(function (b) {
      return { id: b.id, label: b.label, time: b.time, bytes: b.bytes, checksum: b.checksum };
    });
  };
  Backup.create = function (label) {
    var data = WBP.SettingsLogic ? WBP.SettingsLogic.exportData() : {};
    var json = JSON.stringify(data);
    var entry = {
      id: WBP.util.uid('backup'),
      label: label || ('備份 ' + new Date().toLocaleString('zh-TW')),
      time: Date.now(), bytes: json.length,
      checksum: WBP.util.hashString(json), data: data
    };
    var all = WBP.storage.get('backups', []);
    all.unshift(entry);
    WBP.storage.set('backups', all.slice(0, 8));
    return { id: entry.id, label: entry.label, time: entry.time, bytes: entry.bytes };
  };
  Backup.restore = function (id) {
    var found = WBP.storage.get('backups', []).filter(function (b) { return b.id === id; })[0];
    if (!found || !WBP.SettingsLogic) return false;
    var json = JSON.stringify(found.data);
    if (WBP.util.hashString(json) !== found.checksum) return false;
    return WBP.SettingsLogic.importData(found.data);
  };
  Backup.remove = function (id) {
    WBP.storage.set('backups',
      WBP.storage.get('backups', []).filter(function (b) { return b.id !== id; }));
  };
  Backup.verify = function (id) {
    var found = WBP.storage.get('backups', []).filter(function (b) { return b.id === id; })[0];
    if (!found) return false;
    return WBP.util.hashString(JSON.stringify(found.data)) === found.checksum;
  };

  /* ---------- diagnostics ---------- */
  var Diagnostics = WBP.Diagnostics = {};
  Diagnostics.run = function () {
    var checks = [];
    function check(name, fn) {
      var started = Date.now();
      try {
        var detail = fn();
        checks.push({ name: name, ok: detail !== false, detail: String(detail || '正常'),
          ms: Date.now() - started });
      } catch (e) {
        checks.push({ name: name, ok: false, detail: String(e && e.message || e),
          ms: Date.now() - started });
      }
    }
    check('App 註冊表', function () {
      return WBP.registry.count() + ' 個 App 已註冊';
    });
    check('核心 App', function () {
      return WBP.registry.get('settings') && WBP.registry.get('store')
        ? 'settings / store 存在' : false;
    });
    check('本機儲存', function () {
      WBP.storage.set('__diag__', 1);
      var okValue = WBP.storage.get('__diag__') === 1;
      WBP.storage.remove('__diag__');
      return okValue ? WBP.storage.keys().length + ' 個鍵' : false;
    });
    check('虛擬檔案系統', function () {
      var usage = WBP.fs.usage();
      return usage.files + ' 個檔案 · ' + U.formatBytes(usage.bytes);
    });
    check('設定完整性', function () {
      var missing = WBP.Data.SETTINGS_SCHEMA.filter(function (s) {
        return WBP.settings.get(s.key) === undefined;
      });
      return missing.length ? false : WBP.Data.SETTINGS_SCHEMA.length + ' 項設定完整';
    });
    check('桌布目錄', function () {
      var ids = WBP.Data.WALLPAPERS.map(function (w) { return w.id; });
      return new Set(ids).size === ids.length
        ? ids.length + ' 張桌布，ID 無重複' : false;
    });
    check('搜尋索引', function () {
      var index = WBP.Search.buildIndex();
      return index.length + ' 筆索引項目';
    });
    check('通知中心', function () {
      return WBP.notifications.list().length + ' 則通知';
    });
    check('電池模型（模擬）', function () {
      var b = WBP.battery();
      return b.level + '% · 健康度 ' + b.health + '%';
    });
    check('建置指紋', function () {
      return /^WHISKYBOSSPAD-1003-[0-9A-F]{16}$/.test(WBP.BUILD_FINGERPRINT)
        ? WBP.BUILD_FINGERPRINT : false;
    });
    check('版權聲明', function () {
      return WBP.COPYRIGHT === '© 2026 WhiskyBoss. All Rights Reserved.'
        ? WBP.COPYRIGHT : false;
    });
    check('自動化規則', function () {
      return Automation.list().length + ' 條規則';
    });
    check('備份快照', function () {
      return Backup.list().length + ' 份備份';
    });
    var passed = checks.filter(function (c) { return c.ok; }).length;
    return {
      checks: checks, passed: passed, total: checks.length,
      healthy: passed === checks.length, time: Date.now()
    };
  };

  /* ---------- accessibility helpers ---------- */
  var A11y = WBP.A11y = { announcements: [] };
  A11y.announce = function (text) {
    A11y.announcements.push({ text: String(text), time: Date.now() });
    if (A11y.announcements.length > 30) A11y.announcements.shift();
    WBP.bus.emit('a11y:announce', { text: String(text) });
    if (typeof document !== 'undefined' && WBP._screen) {
      var live = WBP._screen.querySelector('.wbp-live-region');
      if (!live) {
        live = WBP.ui.el('div', 'wbp-live-region');
        live.setAttribute('aria-live', 'polite');
        WBP._screen.appendChild(live);
      }
      live.textContent = String(text);
    }
    return text;
  };
  A11y.describeApp = function (app) {
    var badge = WBP.getBadge(app.id);
    return app.name + '，' + app.category + (badge ? '，' + badge + ' 則未讀' : '');
  };
  A11y.contrastGrade = function (ratio) {
    if (ratio >= 7) return 'AAA';
    if (ratio >= 4.5) return 'AA';
    if (ratio >= 3) return 'AA 大字';
    return '不足';
  };

  /* wire automation triggers */
  WBP.bus.on('unlock', function () { Automation.fire('unlock'); });
  WBP.bus.on('lock', function () { Automation.fire('lock'); });
  WBP.bus.on('app:opened', function (data) {
    Automation.fire('app-open', { appId: data && data.id });
  });
  WBP.bus.on('battery:change', function (battery) {
    if (battery && battery.level <= 20 && !battery.charging) {
      Automation.fire('battery-low');
    }
  });
  WBP.bus.on('settings:change', function (data) {
    if (data && data.key === 'focusMode' && data.value !== 'off') {
      Automation.fire('focus-on');
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);

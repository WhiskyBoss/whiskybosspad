/* WhiskyBossPad — core-settings.js
   Settings app (id: settings).
   Copyright © 2026 WhiskyBoss. All Rights Reserved.
   Fingerprint: WHISKYBOSSPAD-1003-152369230D615122 */
'use strict';

(function (global) {
  var WBP = global.WBP || (global.WBP = {});
  var U = WBP.Utils;
  function el() { return WBP.ui.el.apply(null, arguments); }
  function on(node, event, fn) { return WBP.ui.on(node, event, fn); }

  var Logic = WBP.SettingsLogic = {};
  Logic.storageReport = function () {
    var fsUsage = WBP.fs.usage();
    var storageBytes = WBP.storage.bytes();
    var byDir = WBP.fs.usageByTopDir();
    var apps = WBP.registry.list({ includeHidden: true }).map(function (app) {
      var meta = WBP.Data.storeMetaFor(app);
      return { id: app.id, name: app.name, sizeMB: meta.sizeMB, installed: WBP.isInstalled(app.id) };
    }).sort(function (a, b) { return b.sizeMB - a.sizeMB; });
    var appMB = apps.filter(function (a) { return a.installed; })
      .reduce(function (sum, a) { return sum + a.sizeMB; }, 0);
    var capacityGB = 256;
    var usedGB = appMB / 1024 + fsUsage.bytes / 1073741824 + storageBytes / 1073741824 + 18.4;
    return {
      capacityGB: capacityGB, usedGB: U.roundTo(usedGB, 2),
      freeGB: U.roundTo(capacityGB - usedGB, 2),
      fsUsage: fsUsage, storageBytes: storageBytes, byDir: byDir,
      apps: apps, simulated: true
    };
  };
  Logic.exportData = function () {
    return {
      exportedAt: new Date().toISOString(),
      fingerprint: WBP.BUILD_FINGERPRINT,
      settings: WBP.settings.get(),
      hiddenApps: WBP.storage.get('hiddenApps', []),
      homeOrder: WBP.storage.get('homeOrder', []),
      dockIds: WBP.storage.get('dockIds', []),
      badges: WBP.storage.get('badges', {}),
      notifications: WBP.notifications.list(),
      fs: WBP.fs.exportTree()
    };
  };
  Logic.importData = function (data) {
    if (!data || typeof data !== 'object') return false;
    if (data.settings) WBP.settings.setMany(data.settings);
    if (Array.isArray(data.hiddenApps)) WBP.storage.set('hiddenApps', data.hiddenApps);
    if (Array.isArray(data.homeOrder)) WBP.storage.set('homeOrder', data.homeOrder);
    if (Array.isArray(data.dockIds)) WBP.storage.set('dockIds', data.dockIds);
    if (data.badges) WBP.storage.set('badges', data.badges);
    if (Array.isArray(data.notifications)) WBP.storage.set('notifications', data.notifications);
    if (data.fs) WBP.fs.importTree(data.fs);
    if (WBP.refreshHome) WBP.refreshHome();
    return true;
  };
  Logic.resetOptions = [
    { id: 'settings', label: '重置所有設定', description: '還原偏好設定，保留檔案與 App。' },
    { id: 'home', label: '重置主畫面佈局', description: '還原圖示順序、Dock 與隱藏狀態。' },
    { id: 'notifications', label: '清除通知與標記', description: '移除通知中心內容與 App 標記。' },
    { id: 'files', label: '重置虛擬檔案系統', description: '還原內建範例檔案。' },
    { id: 'all', label: '清除所有內容和設定', description: '清除 WhiskyBossPad 本機資料（示意裝置）。' }
  ];
  Logic.performReset = function (id) {
    if (id === 'settings') WBP.settings.reset();
    else if (id === 'home') {
      WBP.storage.remove('homeOrder');
      WBP.storage.remove('dockIds');
      WBP.storage.set('hiddenApps', []);
      if (WBP.refreshHome) WBP.refreshHome();
    } else if (id === 'notifications') {
      WBP.notifications.clear();
      WBP.storage.set('badges', {});
      if (WBP.refreshHome) WBP.refreshHome();
    } else if (id === 'files') WBP.fs.reset();
    else if (id === 'all') {
      WBP.storage.clearAll();
      WBP.settings._reload();
      WBP.fs._reload();
      if (WBP.refreshHome) WBP.refreshHome();
      if (WBP.applySettings) WBP.applySettings();
    } else return false;
    WBP.bus.emit('reset', { id: id });
    return true;
  };

  function schemaRow(entry, rerender) {
    var value = WBP.settings.get(entry.key);
    var row = el('div', 'wbp-setting-row');
    var text = el('div', 'wbp-setting-text');
    text.appendChild(el('span', 'wbp-setting-label', entry.label));
    if (entry.help) text.appendChild(el('span', 'wbp-setting-help', entry.help));
    row.appendChild(text);
    var control = el('div', 'wbp-setting-control');
    if (entry.type === 'toggle') {
      control.appendChild(WBP.ui.toggle(!!value, function (v) {
        WBP.settings.set(entry.key, v);
        if (entry.key === 'passcodeEnabled' && v && !WBP.passcode.isSet()) {
          WBP.notify('尚未設定密碼', '請在「密碼」頁面設定 4–8 位數字密碼。');
        }
      }));
    } else if (entry.type === 'range') {
      var valueLabel = el('span', 'wbp-setting-value',
        entry.max <= 1 ? Math.round(value * 100) + '%' : String(U.roundTo(value, 2)));
      control.appendChild(WBP.ui.slider(entry.min, entry.max, value, function (v) {
        WBP.settings.set(entry.key, v);
        valueLabel.textContent = entry.max <= 1
          ? Math.round(v * 100) + '%' : String(U.roundTo(v, 2));
      }, entry.step));
      control.appendChild(valueLabel);
    } else if (entry.type === 'segment') {
      control.appendChild(WBP.ui.segmented(entry.options.map(function (o) {
        return { value: o, label: optionLabel(o) };
      }), value, function (v) { WBP.settings.set(entry.key, v); }));
    } else if (entry.type === 'select') {
      control.appendChild(WBP.ui.select(entry.options.map(function (o) {
        return { value: o, label: optionLabel(o) };
      }), value, function (v) {
        WBP.settings.set(entry.key, v);
        if (entry.key === 'alertTone') WBP.playTone(v === 'chime' ? 'chime' : 'tone-1');
      }));
    }
    row.appendChild(control);
    return row;
  }
  function optionLabel(value) {
    var labels = {
      dark: '深色', light: '淺色', off: '關閉', work: '工作', personal: '個人',
      sleep: '睡眠', driving: '駕駛', reading: '閱讀', gaming: '遊戲', study: '學習',
      always: '永遠', unlocked: '解鎖時', never: '永不', auto: '自動', app: '依 App',
      temporary: '暫時', persistent: '持續', contacts: '僅聯絡人', everyone: '所有人',
      ask: '詢問', flat: '平坦', bass: '低音', vocal: '人聲', treble: '高音',
      c: '°C', f: '°F', km: '公里', mi: '英里', none: '無', gray: '灰階',
      'red-green': '紅綠', 'blue-yellow': '藍黃', default: '預設', minimal: '簡約',
      info: '資訊'
    };
    return labels[value] || value;
  }
  function schemaPane(category, rerender) {
    var wrap = el('div', 'wbp-settings-pane');
    wrap.appendChild(el('h2', 'wbp-app-heading', category));
    var entries = WBP.Data.schemaByCategory(category);
    var section = WBP.ui.section('');
    entries.forEach(function (entry) { section.appendChild(schemaRow(entry, rerender)); });
    wrap.appendChild(section);
    return wrap;
  }

  function wallpaperPane(rerender) {
    var wrap = el('div', 'wbp-settings-pane');
    wrap.appendChild(el('h2', 'wbp-app-heading', '桌布'));
    wrap.appendChild(el('div', 'wbp-muted-note',
      '共 ' + WBP.Data.WALLPAPERS.length + ' 張原創漸層桌布，點按立即套用。'));
    var search = WBP.ui.searchInput('搜尋桌布', function (v) { renderGrid(v, '全部'); });
    wrap.appendChild(search);
    var categories = ['全部'].concat(U.unique(WBP.Data.WALLPAPERS.map(function (w) {
      return w.category;
    })));
    var chips = el('div', 'wbp-chip-row');
    categories.forEach(function (cat) {
      chips.appendChild(WBP.ui.chip(cat, function () { renderGrid(search.input.value, cat); },
        cat === '全部'));
    });
    wrap.appendChild(chips);
    var grid = el('div', 'wbp-wallpaper-grid');
    wrap.appendChild(grid);
    function renderGrid(query, category) {
      WBP.ui.clear(grid);
      var current = WBP.settings.get('wallpaperId');
      WBP.Data.WALLPAPERS.filter(function (w) {
        if (category !== '全部' && w.category !== category) return false;
        if (query && w.name.toLowerCase().indexOf(query.toLowerCase()) < 0) return false;
        return true;
      }).slice(0, 120).forEach(function (wall) {
        var btn = el('button', 'wbp-wallpaper-card' + (wall.id === current ? ' active' : ''));
        btn.type = 'button';
        btn.style.background = U.gradientCss(wall.stops, wall.angle);
        btn.appendChild(el('span', 'wbp-wallpaper-name', wall.name));
        if (wall.id === current) btn.appendChild(el('span', 'wbp-wallpaper-check', '✓'));
        on(btn, 'click', function () {
          WBP.settings.set('wallpaperId', wall.id);
          renderGrid(query, category);
        });
        grid.appendChild(btn);
      });
    }
    renderGrid('', '全部');
    var dim = WBP.Data.schemaFor('wallpaperDim');
    if (dim) wrap.appendChild(schemaRow(dim, rerender));
    return wrap;
  }

  function appearancePane(rerender) {
    var wrap = el('div', 'wbp-settings-pane');
    wrap.appendChild(el('h2', 'wbp-app-heading', '外觀'));
    ['theme', 'textSize', 'boldText', 'reduceMotion', 'iconLabels', 'widgetSet'].forEach(function (key) {
      var entry = WBP.Data.schemaFor(key);
      if (entry) wrap.appendChild(schemaRow(entry, rerender));
    });
    wrap.appendChild(el('h3', 'wbp-section-title', '強調色'));
    var grid = el('div', 'wbp-accent-grid');
    WBP.Data.ACCENTS.forEach(function (accent) {
      var btn = el('button', 'wbp-accent-swatch' +
        (WBP.settings.get('accentId') === accent.id ? ' active' : ''));
      btn.type = 'button';
      btn.title = accent.name;
      btn.style.background = accent.value;
      btn.appendChild(el('span', 'wbp-accent-name', accent.name));
      on(btn, 'click', function () {
        WBP.settings.setMany({ accentId: accent.id, accent: accent.value });
        rerender({});
      });
      grid.appendChild(btn);
    });
    wrap.appendChild(grid);
    wrap.appendChild(el('h3', 'wbp-section-title', '自訂顏色'));
    var colorGrid = el('div', 'wbp-color-grid');
    WBP.Data.COLORS.slice(0, 96).forEach(function (color) {
      var btn = el('button', 'wbp-color-swatch');
      btn.type = 'button';
      btn.title = color.name;
      btn.style.background = color.value;
      on(btn, 'click', function () {
        WBP.settings.set('accent', color.value);
        WBP.notify('強調色已更新', color.name);
      });
      colorGrid.appendChild(btn);
    });
    wrap.appendChild(colorGrid);
    wrap.appendChild(el('h3', 'wbp-section-title', '字體（示意）'));
    WBP.Data.FONTS.forEach(function (font) {
      var row = WBP.ui.row(font.name, WBP.settings.get('fontId') === font.id ? '✓' : '',
        function () {
          WBP.settings.set('fontId', font.id);
          rerender({});
        });
      row.style.fontFamily = font.stack;
      wrap.appendChild(row);
    });
    return wrap;
  }

  function aboutPane() {
    var wrap = el('div', 'wbp-settings-pane');
    wrap.appendChild(el('h2', 'wbp-app-heading', '關於本機'));
    var hero = el('div', 'wbp-about-hero');
    hero.appendChild(el('div', 'wbp-about-glyph', '▦'));
    hero.appendChild(el('div', 'wbp-about-name', 'WhiskyBossPad'));
    hero.appendChild(el('div', 'wbp-muted-note', 'Site #1003 · 平板 OS（瀏覽器）'));
    wrap.appendChild(hero);
    var rows = [
      ['裝置名稱', 'WhiskyBossPad'],
      ['機型', 'WhiskyBossPad 13"（示意）'],
      ['版本', WBP.VERSION],
      ['程式碼行數', WBP.BUILD_LINES ? U.formatNumber(WBP.BUILD_LINES) : '整合時填入'],
      ['建置指紋', WBP.BUILD_FINGERPRINT],
      ['版權', WBP.COPYRIGHT],
      ['已註冊 App', String(WBP.registry.count())],
      ['桌布數量', String(WBP.Data.WALLPAPERS.length)],
      ['設定項目', String(WBP.Data.SETTINGS_SCHEMA.length)],
      ['虛擬檔案', String(WBP.fs.usage().files)],
      ['序號', 'WBP1003-' + WBP.BUILD_FINGERPRINT.slice(-6) + '（示意）']
    ];
    var section = WBP.ui.section('');
    rows.forEach(function (row) { section.appendChild(WBP.ui.row(row[0], row[1])); });
    wrap.appendChild(section);
    wrap.appendChild(el('div', 'wbp-muted-note',
      '所有模擬/示意資料皆有標示；股市內容非投資建議，天氣為模擬資料。'));
    var changelog = WBP.ui.section('版本紀錄');
    WBP.Data.CHANGELOG.slice(-6).reverse().forEach(function (entry) {
      changelog.appendChild(WBP.ui.card('版本 ' + entry.version,
        entry.changes.join('；')));
    });
    wrap.appendChild(changelog);
    return wrap;
  }

  function storagePane(rerender) {
    var report = Logic.storageReport();
    var wrap = el('div', 'wbp-settings-pane');
    wrap.appendChild(el('h2', 'wbp-app-heading', '儲存空間'));
    wrap.appendChild(el('div', 'wbp-muted-note',
      '容量為示意；實際資料儲存在瀏覽器本機。'));
    var stats = el('div', 'wbp-stat-row');
    stats.appendChild(WBP.ui.stat('總容量', report.capacityGB + ' GB'));
    stats.appendChild(WBP.ui.stat('已使用', report.usedGB + ' GB'));
    stats.appendChild(WBP.ui.stat('可用', report.freeGB + ' GB'));
    wrap.appendChild(stats);
    wrap.appendChild(WBP.ui.progress(report.usedGB / report.capacityGB, 'wbp-storage-bar'));
    var dirs = WBP.ui.section('虛擬檔案系統');
    Object.keys(report.byDir).forEach(function (name) {
      dirs.appendChild(WBP.ui.row('/' + name, U.formatBytes(report.byDir[name])));
    });
    dirs.appendChild(WBP.ui.row('檔案總數', String(report.fsUsage.files)));
    dirs.appendChild(WBP.ui.row('本機儲存資料', U.formatBytes(report.storageBytes)));
    wrap.appendChild(dirs);
    var apps = WBP.ui.section('App 大小（示意）');
    report.apps.slice(0, 20).forEach(function (app) {
      apps.appendChild(WBP.ui.row(app.name,
        app.sizeMB + ' MB' + (app.installed ? '' : ' · 已隱藏')));
    });
    wrap.appendChild(apps);
    var backup = WBP.ui.section('備份與還原');
    var exportArea = WBP.ui.textarea('匯出的 JSON 會出現在這裡', '', 6);
    backup.appendChild(WBP.ui.button('匯出資料', function () {
      exportArea.value = JSON.stringify(Logic.exportData());
      WBP.notify('匯出完成', '資料已產生於下方文字框。');
    }, 'wbp-btn-primary'));
    backup.appendChild(exportArea);
    backup.appendChild(WBP.ui.button('從文字框匯入', function () {
      try {
        var data = JSON.parse(exportArea.value);
        if (Logic.importData(data)) {
          WBP.notify('匯入完成', '設定與檔案已還原。');
          rerender({});
        } else WBP.notify('匯入失敗', '資料格式不正確。');
      } catch (e) {
        WBP.notify('匯入失敗', 'JSON 解析錯誤。');
      }
    }));
    wrap.appendChild(backup);
    return wrap;
  }

  function batteryPane(rerender) {
    var battery = WBP.battery();
    var wrap = el('div', 'wbp-settings-pane');
    wrap.appendChild(el('h2', 'wbp-app-heading', '電池'));
    wrap.appendChild(el('div', 'wbp-muted-note', '電池數據為模擬（示意）。'));
    var stats = el('div', 'wbp-stat-row');
    stats.appendChild(WBP.ui.stat('電量', battery.level + '%',
      battery.charging ? '充電中' : '使用中'));
    stats.appendChild(WBP.ui.stat('健康度', battery.health + '%'));
    stats.appendChild(WBP.ui.stat('循環次數', String(battery.cycles)));
    wrap.appendChild(stats);
    wrap.appendChild(WBP.ui.progress(battery.level / 100, 'wbp-storage-bar'));
    WBP.Data.schemaByCategory('Battery').forEach(function (entry) {
      wrap.appendChild(schemaRow(entry, rerender));
    });
    var drain = WBP.ui.section('App 耗電排行（模擬）');
    Object.keys(WBP.Data.BATTERY_PROFILES).map(function (id) {
      var app = WBP.registry.get(id);
      return { name: app ? app.name : id, drain: WBP.Data.BATTERY_PROFILES[id].drainPerHour };
    }).sort(function (a, b) { return b.drain - a.drain; }).slice(0, 12)
      .forEach(function (item) {
        drain.appendChild(WBP.ui.row(item.name, item.drain + '% / 小時'));
      });
    wrap.appendChild(drain);
    return wrap;
  }

  function passcodePane(rerender) {
    var wrap = el('div', 'wbp-settings-pane');
    wrap.appendChild(el('h2', 'wbp-app-heading', '密碼'));
    wrap.appendChild(el('div', 'wbp-muted-note',
      '示意密碼鎖：雜湊僅存於本機瀏覽器，非真正安全機制。'));
    wrap.appendChild(WBP.ui.row('目前狀態',
      WBP.passcode.isSet() ? '已設定密碼' : '未設定密碼'));
    var input = WBP.ui.input('輸入 4–8 位數字密碼', '');
    input.type = 'password';
    input.inputMode = 'numeric';
    wrap.appendChild(input);
    var confirm = WBP.ui.input('再次輸入密碼', '');
    confirm.type = 'password';
    confirm.inputMode = 'numeric';
    wrap.appendChild(confirm);
    wrap.appendChild(WBP.ui.button('設定密碼', function () {
      if (input.value !== confirm.value) {
        WBP.notify('密碼不一致', '兩次輸入的密碼不同。');
        return;
      }
      if (WBP.passcode.set(input.value)) {
        WBP.notify('密碼已設定', '鎖定後解鎖需要輸入密碼。');
        rerender({});
      } else {
        WBP.notify('密碼格式錯誤', '請輸入 4–8 位數字。');
      }
    }, 'wbp-btn-primary'));
    if (WBP.passcode.isSet()) {
      wrap.appendChild(WBP.ui.button('關閉密碼', function () {
        WBP.passcode.clear();
        WBP.notify('密碼已關閉', '解鎖不再需要密碼。');
        rerender({});
      }, 'wbp-btn-danger'));
    }
    ['passcodeEnabled', 'biometricUnlock', 'autoLock', 'lockAfterMinutes'].forEach(function (key) {
      var entry = WBP.Data.schemaFor(key);
      if (entry) wrap.appendChild(schemaRow(entry, rerender));
    });
    return wrap;
  }

  function privacyPane(rerender) {
    var wrap = el('div', 'wbp-settings-pane');
    wrap.appendChild(el('h2', 'wbp-app-heading', '隱私權與權限'));
    WBP.Data.schemaByCategory('Privacy & Security').forEach(function (entry) {
      wrap.appendChild(schemaRow(entry, rerender));
    });
    wrap.appendChild(el('h3', 'wbp-section-title', 'App 權限（示意）'));
    WBP.registry.list({ includeHidden: true }).slice(0, 30).forEach(function (app) {
      var perms = WBP.Data.PERMISSIONS[app.id] || {};
      var granted = WBP.Data.PERMISSION_NAMES.filter(function (p) {
        var key = 'perm_' + app.id + '_' + p;
        var value = WBP.settings.get(key);
        return value === undefined ? perms[p] : value;
      });
      var section = WBP.ui.section(app.icon + ' ' + app.name);
      if (!granted.length && !Object.keys(perms).length) {
        section.appendChild(el('div', 'wbp-muted-note', '未要求任何權限。'));
      }
      WBP.Data.PERMISSION_NAMES.forEach(function (perm) {
        var key = 'perm_' + app.id + '_' + perm;
        var current = WBP.settings.get(key);
        if (current === undefined) current = !!perms[perm];
        var row = el('div', 'wbp-setting-row');
        row.appendChild(el('span', 'wbp-setting-label', perm));
        row.appendChild(WBP.ui.toggle(current, function (v) {
          WBP.settings.set(key, v);
        }));
        section.appendChild(row);
      });
      wrap.appendChild(section);
    });
    return wrap;
  }

  function focusPane(rerender) {
    var wrap = el('div', 'wbp-settings-pane');
    wrap.appendChild(el('h2', 'wbp-app-heading', '專注模式'));
    WBP.Data.FOCUS_MODES.forEach(function (mode) {
      var row = WBP.ui.row('☾ ' + mode.name,
        WBP.settings.get('focusMode') === mode.id ? '使用中 ✓' :
          (mode.silenceNotifications ? '靜音通知' : ''),
        function () {
          WBP.settings.set('focusMode', mode.id);
          WBP.refreshStatusBar();
          rerender({});
        });
      wrap.appendChild(row);
    });
    WBP.Data.schemaByCategory('Focus & Screen Time').forEach(function (entry) {
      if (entry.key !== 'focusMode') wrap.appendChild(schemaRow(entry, rerender));
    });
    return wrap;
  }

  function helpPane(rerender, helpId) {
    var wrap = el('div', 'wbp-settings-pane');
    wrap.appendChild(el('h2', 'wbp-app-heading', '說明與快速鍵'));
    var search = WBP.ui.searchInput('搜尋說明主題', function (v) { renderTopics(v); });
    wrap.appendChild(search);
    var topics = el('div', 'wbp-help-topics');
    wrap.appendChild(topics);
    function renderTopics(query) {
      WBP.ui.clear(topics);
      var list = query ? WBP.Data.helpSearch(query) : WBP.Data.HELP_TOPICS.slice(0, 24);
      if (helpId) {
        var found = WBP.Data.HELP_TOPICS.filter(function (h) { return h.id === helpId; });
        if (found.length) list = found.concat(list);
      }
      if (!list.length) topics.appendChild(WBP.ui.emptyState('?', '沒有說明主題', '換個關鍵字試試。'));
      list.slice(0, 30).forEach(function (topic) {
        topics.appendChild(WBP.ui.card(topic.title, topic.body));
      });
    }
    renderTopics('');
    var shortcuts = WBP.ui.section('鍵盤快速鍵');
    WBP.Data.SHORTCUTS.forEach(function (s) {
      shortcuts.appendChild(WBP.ui.row(s.action, s.keys));
    });
    wrap.appendChild(shortcuts);
    var gestures = WBP.ui.section('手勢');
    WBP.Data.GESTURES.forEach(function (g) {
      gestures.appendChild(WBP.ui.row(g.name, g.description));
    });
    wrap.appendChild(gestures);
    return wrap;
  }

  function resetPane(rerender) {
    var wrap = el('div', 'wbp-settings-pane');
    wrap.appendChild(el('h2', 'wbp-app-heading', '重置'));
    Logic.resetOptions.forEach(function (option) {
      var card = WBP.ui.card(option.label, option.description);
      card.appendChild(WBP.ui.button(option.label, function () {
        WBP.ui.confirm(option.label, option.description + ' 確定要繼續嗎？', function () {
          Logic.performReset(option.id);
          WBP.notify('重置完成', option.label);
          rerender({});
        });
      }, option.id === 'all' ? 'wbp-btn-danger' : ''));
      wrap.appendChild(card);
    });
    return wrap;
  }

  var PANES = [
    { id: 'about', label: '關於本機', glyph: '▦' },
    { id: 'wallpaper', label: '桌布', glyph: '❀' },
    { id: 'appearance', label: '外觀', glyph: '◐' },
    { id: 'Display & Brightness', label: '顯示與亮度', glyph: '☀' },
    { id: 'Sound & Haptics', label: '聲音與觸覺', glyph: '♪' },
    { id: 'Connectivity', label: '連線', glyph: '≋' },
    { id: 'Notifications', label: '通知', glyph: '🔔' },
    { id: 'App Notifications', label: 'App 通知', glyph: '▦' },
    { id: 'focus', label: '專注模式', glyph: '☾' },
    { id: 'privacy', label: '隱私權與權限', glyph: '🔒' },
    { id: 'passcode', label: '密碼', glyph: '⚿' },
    { id: 'Accessibility', label: '輔助使用', glyph: '♿' },
    { id: 'battery', label: '電池', glyph: '▭' },
    { id: 'storage', label: '儲存空間', glyph: '▤' },
    { id: 'General', label: '一般', glyph: '⚙' },
    { id: 'Keyboard & Input', label: '鍵盤與輸入', glyph: '⌨' },
    { id: 'Search & Spotlight', label: '搜尋', glyph: '⌕' },
    { id: 'Multitasking', label: '多工處理', glyph: '◫' },
    { id: 'Background Refresh', label: '背景更新', glyph: '⟳' },
    { id: 'help', label: '說明與快速鍵', glyph: '?' },
    { id: 'reset', label: '重置', glyph: '↺' }
  ].concat((WBP.SettingsExtra && WBP.SettingsExtra.panes) || [])
    .concat((WBP.Services && WBP.Services.panes) || []);

  function openSettings(root, ctx) {
    var state = { pane: 'about', helpId: ctx.args && ctx.args.helpId };
    if (ctx.args && ctx.args.settingKey) {
      var entry = WBP.Data.schemaFor(ctx.args.settingKey);
      if (entry) state.pane = entry.category;
    }
    if (ctx.args && ctx.args.pane) state.pane = ctx.args.pane;
    if (state.helpId) state.pane = 'help';
    function render(patch) {
      Object.assign(state, patch || {});
      WBP.ui.clear(root);
      var layout = el('div', 'wbp-settings-layout');
      var sidebar = el('div', 'wbp-settings-sidebar');
      sidebar.appendChild(el('h2', 'wbp-app-heading', '設定'));
      var search = WBP.ui.searchInput('搜尋設定', function (v) {
        if (!v.trim()) return;
        var results = WBP.Search.query(v, 1);
        if (results.length && results[0].settingKey) {
          var found = WBP.Data.schemaFor(results[0].settingKey);
          if (found) render({ pane: found.category });
        }
      });
      sidebar.appendChild(search);
      PANES.forEach(function (pane) {
        var btn = el('button', 'wbp-sidebar-item' +
          (state.pane === pane.id ? ' active' : ''), pane.glyph + ' ' + pane.label);
        btn.type = 'button';
        on(btn, 'click', function () { render({ pane: pane.id }); });
        sidebar.appendChild(btn);
      });
      layout.appendChild(sidebar);
      var main = el('div', 'wbp-settings-main');
      if (state.pane === 'about') main.appendChild(aboutPane());
      else if (state.pane === 'wallpaper') main.appendChild(wallpaperPane(render));
      else if (state.pane === 'appearance') main.appendChild(appearancePane(render));
      else if (state.pane === 'storage') main.appendChild(storagePane(render));
      else if (state.pane === 'battery') main.appendChild(batteryPane(render));
      else if (state.pane === 'passcode') main.appendChild(passcodePane(render));
      else if (state.pane === 'privacy') main.appendChild(privacyPane(render));
      else if (state.pane === 'focus') main.appendChild(focusPane(render));
      else if (state.pane === 'help') main.appendChild(helpPane(render, state.helpId));
      else if (state.pane === 'reset') main.appendChild(resetPane(render));
      else if (WBP.SettingsExtra && WBP.SettingsExtra.render(state.pane, render)) {
        main.appendChild(WBP.SettingsExtra.render(state.pane, render));
      } else if (WBP.Services && WBP.Services.render(state.pane, render)) {
        main.appendChild(WBP.Services.render(state.pane, render));
      } else main.appendChild(schemaPane(state.pane, render));
      layout.appendChild(main);
      root.appendChild(layout);
    }
    render({});
    return null;
  }

  if (typeof WBP !== 'undefined') {
    var settingsDef = {
      id: 'settings', name: '設定', icon: '⚙️', category: 'Utilities',
      color: '#636366', description: '桌布、外觀、通知、隱私、儲存空間與系統偏好。',
      open: openSettings
    };
    if (WBP.registerApp) WBP.registerApp(settingsDef);
    else (WBP._pendingApps = WBP._pendingApps || []).push(settingsDef);
  }
})(typeof window !== 'undefined' ? window : globalThis);

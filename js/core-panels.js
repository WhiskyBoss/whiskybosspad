/* WhiskyBossPad — core-panels.js
   App Library, Today view, widget picker, setup assistant, extra Settings panes.
   Copyright © 2026 WhiskyBoss. All Rights Reserved.
   Fingerprint: WHISKYBOSSPAD-1003-152369230D615122 */
'use strict';

(function (global) {
  var WBP = global.WBP || (global.WBP = {});
  var U = WBP.Utils;
  function el() { return WBP.ui.el.apply(null, arguments); }
  function on(node, event, fn) { return WBP.ui.on(node, event, fn); }
  function overlayPanel(panel, cls) {
    if (!WBP._panelLayer) return null;
    WBP.closePanels();
    var overlay = el('div', 'wbp-panel-overlay open ' + (cls || ''));
    overlay.appendChild(panel);
    on(overlay, 'click', function (e) { if (e.target === overlay) WBP.closePanels(); });
    WBP._panelLayer.appendChild(overlay);
    WBP._openPanel = overlay;
    return overlay;
  }
  function appTile(app, fn) {
    var btn = el('button', 'wbp-library-item');
    btn.type = 'button';
    var glyph = el('span', 'wbp-app-glyph', app.icon || '▦');
    glyph.style.background = WBP.categoryColor(app);
    btn.appendChild(glyph);
    btn.appendChild(el('span', 'wbp-library-name', app.name));
    var badge = WBP.getBadge(app.id);
    if (badge) btn.appendChild(WBP.ui.badge(badge));
    on(btn, 'click', function () { fn(app); });
    return btn;
  }

  /* ---------- App Library ---------- */
  WBP.openAppLibrary = function () {
    var panel = el('div', 'wbp-app-library');
    panel.appendChild(el('div', 'wbp-panel-title', 'App 資料庫'));
    var search = WBP.ui.searchInput('搜尋 App', function (v) { render(v); });
    panel.appendChild(search);
    var body = el('div', 'wbp-library-body');
    panel.appendChild(body);
    function render(query) {
      WBP.ui.clear(body);
      var apps = WBP.registry.list({ installedOnly: true }).filter(function (app) {
        return !query || app.name.toLowerCase().indexOf(query.toLowerCase()) >= 0 ||
          app.id.indexOf(query.toLowerCase()) >= 0;
      });
      var recents = WBP.recents().slice(0, 8)
        .map(function (id) { return WBP.registry.get(id); }).filter(Boolean);
      if (!query && recents.length) {
        body.appendChild(el('h3', 'wbp-section-title', '最近使用'));
        var recentGrid = el('div', 'wbp-library-grid');
        recents.forEach(function (app) {
          recentGrid.appendChild(appTile(app, openFromLibrary));
        });
        body.appendChild(recentGrid);
      }
      var groups = U.groupBy(apps, 'category');
      Object.keys(groups).sort().forEach(function (category) {
        body.appendChild(el('h3', 'wbp-section-title',
          category + '（' + groups[category].length + '）'));
        var grid = el('div', 'wbp-library-grid');
        groups[category].forEach(function (app) {
          grid.appendChild(appTile(app, openFromLibrary));
        });
        body.appendChild(grid);
      });
      if (!apps.length) {
        body.appendChild(WBP.ui.emptyState('▦', '沒有符合的 App', '換個關鍵字試試。'));
      }
    }
    function openFromLibrary(app) {
      WBP.closePanels();
      WBP.openApp(app.id);
    }
    render('');
    overlayPanel(panel, 'wbp-panel-center');
  };

  /* ---------- Today view ---------- */
  WBP.openTodayView = function () {
    var now = new Date();
    var panel = el('div', 'wbp-today-view');
    panel.appendChild(el('div', 'wbp-panel-title', U.formatDateZh(now)));
    panel.appendChild(el('div', 'wbp-muted-note', U.greeting(now) + ' · 以下含模擬/示意資料'));
    var grid = el('div', 'wbp-today-grid');
    ['clock', 'weather', 'calendar', 'battery', 'health', 'storage', 'moon', 'countdown']
      .forEach(function (type) {
        grid.appendChild(WBP.WidgetLogic.render(type, 'medium'));
      });
    panel.appendChild(grid);
    var notes = WBP.notifications.list().slice(0, 5);
    panel.appendChild(el('h3', 'wbp-section-title', '通知'));
    if (!notes.length) panel.appendChild(WBP.ui.emptyState('🔔', '沒有通知', ''));
    notes.forEach(function (n) {
      panel.appendChild(WBP.ui.card(n.title, n.body + ' · ' + U.relativeTime(n.time)));
    });
    var tips = WBP.Data.TIPS;
    var tip = tips[U.dayOfYear(now) % tips.length];
    panel.appendChild(el('h3', 'wbp-section-title', '今日小提示'));
    panel.appendChild(WBP.ui.card('💡 ' + tip.category, tip.text));
    overlayPanel(panel, 'wbp-panel-left');
  };

  /* ---------- widget picker ---------- */
  WBP.openWidgetPicker = function () {
    var panel = el('div', 'wbp-widget-picker');
    panel.appendChild(el('div', 'wbp-panel-title', '小工具'));
    panel.appendChild(el('div', 'wbp-muted-note',
      '選擇主畫面上方的小工具組合，或預覽全部 ' + WBP.Data.WIDGET_CATALOG.length + ' 種小工具。'));
    var sets = el('div', 'wbp-chip-row');
    Object.keys(WBP.WidgetLogic.sets).forEach(function (name) {
      sets.appendChild(WBP.ui.chip(name, function () {
        WBP.settings.set('widgetSet', name);
        WBP.refreshHome();
        WBP.notify('小工具組合已更新', name);
      }, WBP.settings.get('widgetSet') === name));
    });
    panel.appendChild(sets);
    var grid = el('div', 'wbp-today-grid');
    var seen = {};
    WBP.Data.WIDGET_CATALOG.forEach(function (widget) {
      if (widget.size !== 'medium' || seen[widget.type]) return;
      seen[widget.type] = true;
      grid.appendChild(WBP.WidgetLogic.render(widget.type, 'medium'));
    });
    panel.appendChild(grid);
    overlayPanel(panel, 'wbp-panel-center');
  };

  /* ---------- icon context menu ---------- */
  WBP.openIconMenu = function (appId) {
    var app = WBP.registry.get(appId);
    if (!app) return;
    var panel = el('div', 'wbp-icon-menu');
    var head = el('div', 'wbp-icon-menu-head');
    var glyph = el('span', 'wbp-app-glyph', app.icon || '▦');
    glyph.style.background = WBP.categoryColor(app);
    head.appendChild(glyph);
    var text = el('div', 'wbp-icon-menu-text');
    text.appendChild(el('div', 'wbp-icon-menu-name', app.name));
    text.appendChild(el('div', 'wbp-muted-note', app.category));
    head.appendChild(text);
    panel.appendChild(head);
    var actions = [
      ['開啟', function () { WBP.openApp(appId); }],
      ['分割畫面開啟', function () { WBP.splitView(appId); }],
      ['加入 Dock', function () {
        var dock = WBP.storage.get('dockIds',
          ['settings', 'store', 'notes', 'calendar', 'clock', 'weather']);
        if (dock.indexOf(appId) < 0) {
          dock.push(appId);
          WBP.storage.set('dockIds', dock.slice(-8));
          WBP.refreshHome();
        }
        WBP.notify('已加入 Dock', app.name);
      }],
      ['清除標記', function () { WBP.setBadge(appId, 0); }],
      ['在 App Store 查看', function () { WBP.openApp('store', { appId: appId }); }],
      ['隱藏 App', function () {
        WBP.setInstalled(appId, false);
        WBP.notify('已隱藏', app.name + ' 可在 App Store 重新顯示。');
      }]
    ];
    actions.forEach(function (entry) {
      if (entry[0] === '隱藏 App' && (appId === 'settings' || appId === 'store')) return;
      panel.appendChild(WBP.ui.row(entry[0], '›', function () {
        WBP.closePanels();
        entry[1]();
      }));
    });
    overlayPanel(panel, 'wbp-panel-center');
  };

  /* ---------- setup assistant ---------- */
  WBP.openSetupAssistant = function () {
    var steps = [
      { id: 'welcome', title: '歡迎使用 WhiskyBossPad',
        body: '這是瀏覽器中的平板 OS：主畫面、控制中心、分割畫面與 App Store 一應俱全。模擬資料皆有標示。' },
      { id: 'theme', title: '選擇外觀', body: '深色或淺色，隨時可在設定更改。' },
      { id: 'wallpaper', title: '選擇桌布', body: '從原創漸層桌布中挑一張。' },
      { id: 'widgets', title: '小工具組合', body: '主畫面上方顯示時鐘、天氣、行事曆與電池。' },
      { id: 'passcode', title: '密碼（選用）', body: '示意密碼鎖，雜湊僅存於本機。' },
      { id: 'done', title: '完成', body: '長按圖示編輯主畫面，Ctrl/⌘+K 搜尋，右上角開控制中心。' }
    ];
    var index = 0;
    var panel = el('div', 'wbp-setup');
    function render() {
      WBP.ui.clear(panel);
      var step = steps[index];
      panel.appendChild(el('div', 'wbp-setup-progress',
        '步驟 ' + (index + 1) + ' / ' + steps.length));
      panel.appendChild(WBP.ui.progress((index + 1) / steps.length));
      panel.appendChild(el('h2', 'wbp-setup-title', step.title));
      panel.appendChild(el('p', 'wbp-setup-body', step.body));
      var content = el('div', 'wbp-setup-content');
      if (step.id === 'theme') {
        content.appendChild(WBP.ui.segmented([
          { value: 'dark', label: '深色' }, { value: 'light', label: '淺色' }
        ], WBP.settings.get('theme'), function (v) {
          WBP.settings.set('theme', v);
        }));
        var accents = el('div', 'wbp-accent-grid');
        WBP.Data.ACCENTS.slice(0, 12).forEach(function (accent) {
          var btn = el('button', 'wbp-accent-swatch');
          btn.type = 'button';
          btn.style.background = accent.value;
          btn.appendChild(el('span', 'wbp-accent-name', accent.name));
          on(btn, 'click', function () {
            WBP.settings.setMany({ accentId: accent.id, accent: accent.value });
          });
          accents.appendChild(btn);
        });
        content.appendChild(accents);
      } else if (step.id === 'wallpaper') {
        var grid = el('div', 'wbp-wallpaper-grid');
        WBP.Data.WALLPAPERS.slice(0, 12).forEach(function (wall) {
          var btn = el('button', 'wbp-wallpaper-card');
          btn.type = 'button';
          btn.style.background = U.gradientCss(wall.stops, wall.angle);
          btn.appendChild(el('span', 'wbp-wallpaper-name', wall.name));
          on(btn, 'click', function () { WBP.settings.set('wallpaperId', wall.id); });
          grid.appendChild(btn);
        });
        content.appendChild(grid);
      } else if (step.id === 'widgets') {
        content.appendChild(WBP.ui.segmented(
          Object.keys(WBP.WidgetLogic.sets).map(function (name) {
            return { value: name, label: name };
          }),
          WBP.settings.get('widgetSet'),
          function (v) {
            WBP.settings.set('widgetSet', v);
            WBP.refreshHome();
          }));
      } else if (step.id === 'passcode') {
        var input = WBP.ui.input('4–8 位數字密碼（可跳過）', '');
        input.type = 'password';
        input.inputMode = 'numeric';
        content.appendChild(input);
        content.appendChild(WBP.ui.button('設定密碼', function () {
          if (WBP.passcode.set(input.value)) WBP.notify('密碼已設定', '鎖定後需要密碼解鎖。');
          else WBP.notify('密碼格式錯誤', '請輸入 4–8 位數字。');
        }));
      } else if (step.id === 'done') {
        content.appendChild(el('div', 'wbp-muted-note', WBP.COPYRIGHT));
        content.appendChild(el('div', 'wbp-muted-note', WBP.BUILD_FINGERPRINT));
      }
      panel.appendChild(content);
      var nav = el('div', 'wbp-setup-nav');
      if (index > 0) {
        nav.appendChild(WBP.ui.button('上一步', function () { index--; render(); }));
      }
      nav.appendChild(el('span', 'wbp-window-spacer'));
      if (index < steps.length - 1) {
        nav.appendChild(WBP.ui.button('下一步', function () { index++; render(); },
          'wbp-btn-primary'));
      } else {
        nav.appendChild(WBP.ui.button('開始使用', function () {
          WBP.storage.set('setupDone', true);
          WBP.closePanels();
          WBP.refreshHome();
        }, 'wbp-btn-primary'));
      }
      panel.appendChild(nav);
    }
    render();
    overlayPanel(panel, 'wbp-panel-center');
  };

  /* ---------- settings extra panes ---------- */
  var Extra = WBP.SettingsExtra = {};
  Extra.panes = [
    { id: 'languages', label: '語言與地區', glyph: '文' },
    { id: 'tones', label: '提示音', glyph: '♪' },
    { id: 'widgets', label: '小工具', glyph: '▦' },
    { id: 'home-layout', label: '主畫面與 Dock', glyph: '⌂' },
    { id: 'automation', label: '自動化', glyph: '⬢' },
    { id: 'backup', label: '備份快照', glyph: '▤' },
    { id: 'diagnostics', label: '系統診斷', glyph: '♥' },
    { id: 'setup', label: '設定輔助程式', glyph: '✦' }
  ];
  Extra.render = function (paneId, rerender) {
    if (paneId === 'languages') return languagesPane(rerender);
    if (paneId === 'tones') return tonesPane(rerender);
    if (paneId === 'widgets') return widgetsPane(rerender);
    if (paneId === 'home-layout') return homeLayoutPane(rerender);
    if (paneId === 'automation') return automationPane(rerender);
    if (paneId === 'backup') return backupPane(rerender);
    if (paneId === 'diagnostics') return diagnosticsPane(rerender);
    if (paneId === 'setup') return setupPane(rerender);
    return null;
  };
  function heading(wrap, title, note) {
    wrap.appendChild(el('h2', 'wbp-app-heading', title));
    if (note) wrap.appendChild(el('div', 'wbp-muted-note', note));
  }
  function languagesPane(rerender) {
    var wrap = el('div', 'wbp-settings-pane');
    heading(wrap, '語言與地區', '介面完整支援繁體中文與 English；其他語言為示意選項。');
    var search = WBP.ui.searchInput('搜尋語言', function (v) { renderList(v); });
    wrap.appendChild(search);
    var list = el('div', 'wbp-language-list');
    wrap.appendChild(list);
    function renderList(query) {
      WBP.ui.clear(list);
      WBP.Data.LANGUAGES.filter(function (lang) {
        return !query || lang.nativeName.indexOf(query) >= 0 ||
          lang.englishName.toLowerCase().indexOf(query.toLowerCase()) >= 0 ||
          lang.code.indexOf(query.toLowerCase()) >= 0;
      }).forEach(function (lang) {
        list.appendChild(WBP.ui.row(lang.nativeName,
          (WBP.settings.get('language') === lang.code ? '✓ ' : '') + lang.englishName,
          function () {
            WBP.settings.set('language', lang.code);
            rerender({});
          }));
      });
    }
    renderList('');
    return wrap;
  }
  function tonesPane(rerender) {
    var wrap = el('div', 'wbp-settings-pane');
    heading(wrap, '提示音', '點按預覽（WebAudio 合成）；選擇後設為提示音。');
    WBP.Data.TONES.forEach(function (tone) {
      var row = el('div', 'wbp-setting-row');
      var text = el('div', 'wbp-setting-text');
      text.appendChild(el('span', 'wbp-setting-label', tone.name));
      text.appendChild(el('span', 'wbp-setting-help',
        tone.notes.length + ' 個音 · ' + tone.wave));
      row.appendChild(text);
      var actions = el('div', 'wbp-setting-control');
      actions.appendChild(WBP.ui.button('▶ 預覽', function () {
        if (!WBP.playTone(tone.id)) WBP.notify('無法播放', '此瀏覽器不支援 WebAudio。');
      }, 'wbp-btn-small'));
      actions.appendChild(WBP.ui.button(
        WBP.settings.get('alertTone') === tone.id ? '使用中 ✓' : '設為提示音',
        function () {
          WBP.settings.set('alertTone', tone.id);
          rerender({});
        }, 'wbp-btn-small'));
      row.appendChild(actions);
      wrap.appendChild(row);
    });
    return wrap;
  }
  function widgetsPane(rerender) {
    var wrap = el('div', 'wbp-settings-pane');
    heading(wrap, '小工具', '共 ' + WBP.Data.WIDGET_CATALOG.length + ' 種小工具（36 類型 × 3 尺寸）。');
    var sets = el('div', 'wbp-chip-row');
    Object.keys(WBP.WidgetLogic.sets).forEach(function (name) {
      sets.appendChild(WBP.ui.chip(name, function () {
        WBP.settings.set('widgetSet', name);
        WBP.refreshHome();
        rerender({});
      }, WBP.settings.get('widgetSet') === name));
    });
    wrap.appendChild(sets);
    var grid = el('div', 'wbp-today-grid');
    var seen = {};
    WBP.Data.WIDGET_CATALOG.forEach(function (widget) {
      if (widget.size !== 'medium' || seen[widget.type]) return;
      seen[widget.type] = true;
      grid.appendChild(WBP.WidgetLogic.render(widget.type, 'medium'));
    });
    wrap.appendChild(grid);
    return wrap;
  }
  function homeLayoutPane(rerender) {
    var wrap = el('div', 'wbp-settings-pane');
    heading(wrap, '主畫面與 Dock', '調整欄列數、Dock 內容與圖示順序。');
    ['homeColumns', 'homeRows', 'dockSize', 'iconLabels', 'showBadges'].forEach(function (key) {
      var entry = WBP.Data.schemaFor(key);
      if (!entry) return;
      var row = el('div', 'wbp-setting-row');
      row.appendChild(el('span', 'wbp-setting-label', entry.label));
      if (entry.type === 'toggle') {
        row.appendChild(WBP.ui.toggle(!!WBP.settings.get(key), function (v) {
          WBP.settings.set(key, v);
          WBP.refreshHome();
        }));
      } else {
        row.appendChild(WBP.ui.slider(entry.min, entry.max, WBP.settings.get(key),
          function (v) {
            WBP.settings.set(key, Math.round(v));
            WBP.refreshHome();
          }, entry.step));
      }
      wrap.appendChild(row);
    });
    wrap.appendChild(el('h3', 'wbp-section-title', 'Dock App'));
    var dock = WBP.storage.get('dockIds',
      ['settings', 'store', 'notes', 'calendar', 'clock', 'weather']);
    WBP.registry.list({ installedOnly: true }).forEach(function (app) {
      var row = el('div', 'wbp-setting-row');
      row.appendChild(el('span', 'wbp-setting-label', app.icon + ' ' + app.name));
      row.appendChild(WBP.ui.toggle(dock.indexOf(app.id) >= 0, function (onOff) {
        var current = WBP.storage.get('dockIds', dock);
        if (onOff && current.indexOf(app.id) < 0) current.push(app.id);
        if (!onOff) current = current.filter(function (id) { return id !== app.id; });
        WBP.storage.set('dockIds', current.slice(-8));
        WBP.refreshHome();
      }));
      wrap.appendChild(row);
    });
    wrap.appendChild(WBP.ui.button('重置主畫面佈局', function () {
      WBP.SettingsLogic.performReset('home');
      rerender({});
    }));
    return wrap;
  }
  function automationPane(rerender) {
    var wrap = el('div', 'wbp-settings-pane');
    heading(wrap, '自動化', '觸發條件成立時自動執行動作（示意引擎，本機執行）。');
    WBP.Automation.seedDefaults();
    WBP.Automation.list().forEach(function (rule) {
      var card = WBP.ui.card(rule.name,
        rule.trigger + ' → ' + rule.action +
        (rule.value ? '（' + rule.value + '）' : '') +
        ' · 已執行 ' + rule.runs + ' 次');
      var actions = el('div', 'wbp-store-card-actions');
      actions.appendChild(WBP.ui.toggle(rule.enabled, function (v) {
        WBP.Automation.toggle(rule.id, v);
      }, '啟用'));
      actions.appendChild(WBP.ui.button('立即執行', function () {
        WBP.Automation.runAction(rule);
      }, 'wbp-btn-small'));
      actions.appendChild(WBP.ui.button('刪除', function () {
        WBP.Automation.remove(rule.id);
        rerender({});
      }, 'wbp-btn-small wbp-btn-danger'));
      card.appendChild(actions);
      wrap.appendChild(card);
    });
    wrap.appendChild(el('h3', 'wbp-section-title', '新增自動化'));
    var nameInput = WBP.ui.input('名稱', '');
    wrap.appendChild(nameInput);
    var triggerSelect = WBP.ui.select(WBP.Automation.TRIGGERS.map(function (t) {
      return { value: t.id, label: t.label };
    }), 'unlock');
    wrap.appendChild(triggerSelect);
    var actionSelect = WBP.ui.select(WBP.Automation.ACTIONS.map(function (a) {
      return { value: a.id, label: a.label };
    }), 'notify');
    wrap.appendChild(actionSelect);
    var valueInput = WBP.ui.input('值（通知內容 / App id / 設定 key=value）', '');
    wrap.appendChild(valueInput);
    wrap.appendChild(WBP.ui.button('新增', function () {
      WBP.Automation.add({
        name: nameInput.value || '未命名自動化',
        trigger: triggerSelect.value,
        action: actionSelect.value,
        value: valueInput.value
      });
      rerender({});
    }, 'wbp-btn-primary'));
    return wrap;
  }
  function backupPane(rerender) {
    var wrap = el('div', 'wbp-settings-pane');
    heading(wrap, '備份快照', '在本機保存設定、檔案與主畫面佈局快照（最多 8 份）。');
    wrap.appendChild(WBP.ui.button('立即備份', function () {
      var created = WBP.Backup.create();
      WBP.notify('備份完成', created.label);
      rerender({});
    }, 'wbp-btn-primary'));
    var list = WBP.Backup.list();
    if (!list.length) wrap.appendChild(WBP.ui.emptyState('▤', '尚無備份', '點按「立即備份」建立第一份。'));
    list.forEach(function (backup) {
      var card = WBP.ui.card(backup.label,
        new Date(backup.time).toLocaleString('zh-TW') + ' · ' +
        U.formatBytes(backup.bytes) + ' · 校驗 ' + backup.checksum.slice(0, 8));
      var actions = el('div', 'wbp-store-card-actions');
      actions.appendChild(WBP.ui.button('還原', function () {
        WBP.ui.confirm('還原備份', '將覆蓋目前設定與檔案，確定嗎？', function () {
          if (WBP.Backup.restore(backup.id)) {
            WBP.notify('還原完成', backup.label);
            rerender({});
          } else WBP.notify('還原失敗', '校驗不通過或資料損壞。');
        });
      }, 'wbp-btn-small'));
      actions.appendChild(WBP.ui.button('驗證', function () {
        WBP.notify('備份驗證', WBP.Backup.verify(backup.id) ? '校驗通過。' : '校驗失敗。');
      }, 'wbp-btn-small'));
      actions.appendChild(WBP.ui.button('刪除', function () {
        WBP.Backup.remove(backup.id);
        rerender({});
      }, 'wbp-btn-small wbp-btn-danger'));
      card.appendChild(actions);
      wrap.appendChild(card);
    });
    return wrap;
  }
  function diagnosticsPane(rerender) {
    var wrap = el('div', 'wbp-settings-pane');
    heading(wrap, '系統診斷', '檢查註冊表、儲存、檔案系統、搜尋索引與建置資訊。');
    var resultBox = el('div', 'wbp-diagnostics-results');
    wrap.appendChild(WBP.ui.button('執行診斷', function () {
      var result = WBP.Diagnostics.run();
      WBP.ui.clear(resultBox);
      resultBox.appendChild(el('div', 'wbp-diagnostics-summary',
        (result.healthy ? '✓ 系統健康' : '⚠ 發現問題') + ' · ' +
        result.passed + ' / ' + result.total + ' 項通過'));
      result.checks.forEach(function (check) {
        resultBox.appendChild(WBP.ui.row(
          (check.ok ? '✓ ' : '✕ ') + check.name,
          check.detail + ' · ' + check.ms + 'ms'));
      });
    }, 'wbp-btn-primary'));
    wrap.appendChild(resultBox);
    return wrap;
  }
  function setupPane(rerender) {
    var wrap = el('div', 'wbp-settings-pane');
    heading(wrap, '設定輔助程式', '重新執行首次設定精靈（外觀、桌布、小工具、密碼）。');
    wrap.appendChild(WBP.ui.button('開始設定輔助程式', function () {
      WBP.openSetupAssistant();
    }, 'wbp-btn-primary'));
    wrap.appendChild(el('h3', 'wbp-section-title', '快速入口'));
    [['App 資料庫', function () { WBP.openAppLibrary(); }],
     ['今日檢視', function () { WBP.openTodayView(); }],
     ['小工具挑選器', function () { WBP.openWidgetPicker(); }],
     ['控制中心', function () { WBP.openControlCenter(); }],
     ['通知中心', function () { WBP.openNotificationCenter(); }],
     ['Spotlight', function () { WBP.openSpotlight(); }]].forEach(function (entry) {
      wrap.appendChild(WBP.ui.row(entry[0], '›', entry[1]));
    });
    return wrap;
  }
})(typeof window !== 'undefined' ? window : globalThis);

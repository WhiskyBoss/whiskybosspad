/* WhiskyBossPad — core-shell.js
   Boot, status bar, lock screen, home screen, Spotlight.
   Copyright © 2026 WhiskyBoss. All Rights Reserved.
   Fingerprint: WHISKYBOSSPAD-1003-152369230D615122 */
'use strict';

(function (global) {
  var WBP = global.WBP || (global.WBP = {});
  var U = WBP.Utils;
  function el() { return WBP.ui.el.apply(null, arguments); }
  function on(node, event, fn) { return WBP.ui.on(node, event, fn); }
  var state = {
    page: 0, editing: false, spotlightOpen: false,
    passcodeBuffer: '', passcodeAttempts: 0, clockTimer: null, batteryTimer: null
  };
  WBP._shellState = state;

  function categoryColor(app) {
    if (app.color) return app.color;
    var meta = WBP.Data && WBP.Data.CATEGORY_META[app.category];
    return meta ? meta.color : '#0a84ff';
  }
  WBP.categoryColor = categoryColor;

  WBP.applySettings = function () {
    if (!WBP._screen) return;
    var s = WBP.settings.get();
    var screen = WBP._screen;
    var accent = WBP.Data ? WBP.Data.accentById(s.accentId) : null;
    var accentValue = s.accent || (accent && accent.value) || '#0a84ff';
    screen.className = 'wbp-screen' +
      (s.theme === 'light' ? ' wbp-theme-light' : ' wbp-theme-dark') +
      (s.reduceMotion ? ' wbp-reduce-motion' : '') +
      (s.boldText ? ' wbp-bold-text' : '') +
      (s.reduceTransparency ? ' wbp-reduce-transparency' : '') +
      (s.increaseContrast ? ' wbp-increase-contrast' : '') +
      (s.flashlight ? ' wbp-flashlight-on' : '') +
      (WBP.locked ? ' wbp-is-locked' : '');
    if (screen.style.setProperty) {
      screen.style.setProperty('--wbp-accent', accentValue);
      screen.style.setProperty('--wbp-wallpaper-dim', String(s.wallpaperDim));
      screen.style.setProperty('--wbp-text-scale', String(s.textSize));
    }
    screen.style.fontSize = Math.round(16 * (s.textSize || 1)) + 'px';
    var filters = ['brightness(' + (s.brightness || 0.92) + ')'];
    if (s.nightShift) filters.push('sepia(0.35)');
    if (s.colorFilter === 'gray') filters.push('grayscale(1)');
    if (s.colorFilter === 'red-green') filters.push('hue-rotate(35deg)');
    if (s.colorFilter === 'blue-yellow') filters.push('hue-rotate(-35deg)');
    if (WBP._brightnessLayer) WBP._brightnessLayer.style.filter = filters.join(' ');
    if (WBP._wallpaper) {
      var wall = WBP.Data ? WBP.Data.wallpaperById(s.wallpaperId) : null;
      if (wall) {
        WBP._wallpaper.style.background = U.gradientCss(wall.stops, wall.angle);
        WBP._wallpaper.className = 'wbp-wallpaper wbp-wallpaper-' + wall.style +
          ' wbp-wallpaper-id-' + wall.id;
      }
    }
    if (WBP._flashlight) {
      WBP._flashlight.style.opacity = s.flashlight ? '1' : '0';
    }
    WBP.refreshStatusBar();
  };

  /* ---------- status bar ---------- */
  WBP.refreshStatusBar = function () {
    var bar = WBP._statusBar;
    if (!bar) return;
    var now = new Date();
    var s = WBP.settings.get();
    var battery = WBP.battery ? WBP.battery() : { level: 82, charging: false };
    WBP.ui.clear(bar);
    var left = el('button', 'wbp-status-left');
    left.type = 'button';
    left.appendChild(el('span', 'wbp-status-time',
      U.formatTime(now, s.clock24h)));
    left.appendChild(el('span', 'wbp-status-date', U.formatDateShort(now)));
    if (s.focusMode && s.focusMode !== 'off') {
      var focus = WBP.Data.focusById(s.focusMode);
      left.appendChild(el('span', 'wbp-status-focus', '☾ ' + focus.name));
    }
    on(left, 'click', function () {
      if (WBP.openNotificationCenter) WBP.openNotificationCenter();
    });
    bar.appendChild(left);
    bar.appendChild(el('span', 'wbp-status-spacer'));
    var right = el('div', 'wbp-status-right');
    var unread = WBP.notifications.unread();
    var bell = WBP.ui.iconButton(unread ? '🔔' : '○', '通知中心', function () {
      if (WBP.openNotificationCenter) WBP.openNotificationCenter();
    }, 'wbp-status-btn');
    if (unread) bell.appendChild(WBP.ui.badge(unread));
    right.appendChild(bell);
    right.appendChild(el('span', 'wbp-status-icon',
      s.airplane ? '✈' : (s.wifi ? '≋' : '∅')));
    right.appendChild(el('span', 'wbp-status-icon', s.bluetooth ? 'ᛒ' : ''));
    var batteryWrap = el('span', 'wbp-status-battery');
    if (s.showBatteryPercent) {
      batteryWrap.appendChild(el('span', 'wbp-status-battery-pct', battery.level + '%'));
    }
    var shell = el('span', 'wbp-battery-shell');
    var fill = el('span', 'wbp-battery-fill' +
      (battery.level <= 20 && !battery.charging ? ' low' : '') +
      (battery.charging ? ' charging' : ''));
    fill.style.width = battery.level + '%';
    shell.appendChild(fill);
    batteryWrap.appendChild(shell);
    if (battery.charging) batteryWrap.appendChild(el('span', 'wbp-status-icon', '↯'));
    right.appendChild(batteryWrap);
    right.appendChild(WBP.ui.iconButton('⌕', 'Spotlight 搜尋', function () {
      WBP.openSpotlight();
    }, 'wbp-status-btn'));
    right.appendChild(WBP.ui.iconButton('⚙', '控制中心', function () {
      if (WBP.openControlCenter) WBP.openControlCenter();
    }, 'wbp-status-btn'));
    right.appendChild(WBP.ui.iconButton('🔒', '鎖定', function () { WBP.lock(); },
      'wbp-status-btn'));
    bar.appendChild(right);
  };

  /* ---------- home screen ---------- */
  function visibleApps() {
    return WBP.registry.list({ installedOnly: true });
  }
  function appIcon(app, inDock) {
    var wrap = el('div', 'wbp-app-icon-wrap' + (state.editing ? ' jiggle' : ''));
    var btn = el('button', 'wbp-app-icon' + (inDock ? ' wbp-dock-icon' : ''));
    btn.type = 'button';
    btn.setAttribute('aria-label', app.name);
    btn.dataset.appId = app.id;
    var glyph = el('span', 'wbp-app-glyph', app.icon || '▦');
    glyph.style.background = 'linear-gradient(145deg,' + categoryColor(app) + ',' +
      U.mixColors('#222244', categoryColor(app).indexOf('#') === 0 ? categoryColor(app) : '#0a84ff', 0.55) + ')';
    btn.appendChild(glyph);
    var badge = WBP.settings.get('showBadges') &&
      WBP.settings.get('badge_' + app.id) !== false ? WBP.getBadge(app.id) : 0;
    if (badge) btn.appendChild(WBP.ui.badge(badge));
    wrap.appendChild(btn);
    if (WBP.settings.get('iconLabels') !== false && !inDock) {
      wrap.appendChild(el('span', 'wbp-app-name', app.name));
    }
    if (state.editing && app.id !== 'settings' && app.id !== 'store') {
      var hide = el('button', 'wbp-icon-hide', '−');
      hide.type = 'button';
      hide.setAttribute('aria-label', '隱藏 ' + app.name);
      on(hide, 'click', function (e) {
        e.stopPropagation();
        WBP.setInstalled(app.id, false);
        WBP.notify('已隱藏 App', app.name + ' 可在 App Store 重新顯示。');
      });
      wrap.appendChild(hide);
    }
    var pressTimer = null, pressStart = 0, moved = false;
    on(btn, 'pointerdown', function (e) {
      pressStart = Date.now(); moved = false;
      pressTimer = setTimeout(function () {
        if (!moved) WBP.setEditing(true);
      }, 550);
      btn._startX = e.clientX; btn._startY = e.clientY;
    });
    on(btn, 'pointermove', function (e) {
      if (Math.abs(e.clientX - (btn._startX || 0)) > 12 ||
          Math.abs(e.clientY - (btn._startY || 0)) > 12) {
        moved = true;
        if (pressTimer) clearTimeout(pressTimer);
      }
    });
    on(btn, 'pointerup', function () { if (pressTimer) clearTimeout(pressTimer); });
    on(btn, 'pointercancel', function () { if (pressTimer) clearTimeout(pressTimer); });
    on(btn, 'contextmenu', function (e) {
      e.preventDefault();
      if (WBP.openIconMenu) WBP.openIconMenu(app.id);
      else WBP.setEditing(true);
    });
    on(btn, 'click', function () {
      if (state.editing) return;
      if (Date.now() - pressStart > 550 && pressStart) return;
      WBP.openApp(app.id);
    });
    if (state.editing) {
      btn.draggable = true;
      on(btn, 'dragstart', function (e) {
        if (e.dataTransfer) e.dataTransfer.setData('text/plain', app.id);
      });
      on(wrap, 'dragover', function (e) { e.preventDefault(); });
      on(wrap, 'drop', function (e) {
        e.preventDefault();
        var draggedId = e.dataTransfer && e.dataTransfer.getData('text/plain');
        if (draggedId && draggedId !== app.id) WBP.reorderHome(draggedId, app.id);
      });
    }
    return wrap;
  }
  WBP.reorderHome = function (draggedId, targetId) {
    var order = WBP.storage.get('homeOrder', []);
    var ids = visibleApps().map(function (a) { return a.id; });
    if (!order.length) order = ids.slice();
    order = order.filter(function (id) { return ids.indexOf(id) >= 0; });
    ids.forEach(function (id) { if (order.indexOf(id) < 0) order.push(id); });
    var from = order.indexOf(draggedId), to = order.indexOf(targetId);
    if (from < 0 || to < 0) return false;
    order.splice(from, 1);
    order.splice(to, 0, draggedId);
    WBP.storage.set('homeOrder', order);
    WBP.refreshHome();
    return true;
  };
  WBP.setEditing = function (onOff) {
    state.editing = !!onOff;
    WBP.refreshHome();
  };
  WBP.homePage = function (page) {
    if (page !== undefined) state.page = page;
    return state.page;
  };
  WBP.refreshHome = function () {
    var home = WBP._home;
    if (!home) return;
    var apps = visibleApps();
    var layout = U.homeLayout(apps, {
      columns: WBP.settings.get('homeColumns'),
      rows: WBP.settings.get('homeRows'),
      dockSize: WBP.settings.get('dockSize'),
      dockIds: WBP.storage.get('dockIds', ['settings', 'store', 'notes', 'calendar', 'clock', 'weather']),
      order: WBP.storage.get('homeOrder', [])
    });
    if (state.page >= layout.pages.length) state.page = Math.max(0, layout.pages.length - 1);
    WBP.ui.clear(home);
    if (state.editing) {
      var editBar = el('div', 'wbp-edit-bar');
      editBar.appendChild(el('span', 'wbp-edit-hint', '編輯主畫面：拖曳排序、點 − 隱藏 App'));
      editBar.appendChild(WBP.ui.button('完成', function () { WBP.setEditing(false); },
        'wbp-btn-primary'));
      home.appendChild(editBar);
    }
    if (WBP.WidgetLogic) home.appendChild(WBP.WidgetLogic.renderStrip());
    var viewport = el('div', 'wbp-pages-viewport');
    var track = el('div', 'wbp-pages-track');
    track.style.transform = 'translateX(' + (-state.page * 100) + '%)';
    if (!layout.pages.length) {
      var emptyPage = el('div', 'wbp-page');
      emptyPage.appendChild(WBP.ui.emptyState('▦', '沒有 App', '前往 App Store 顯示 App。'));
      track.appendChild(emptyPage);
    }
    layout.pages.forEach(function (pageApps) {
      var page = el('div', 'wbp-page');
      page.style.gridTemplateColumns = 'repeat(' + layout.columns + ',1fr)';
      pageApps.forEach(function (app) { page.appendChild(appIcon(app, false)); });
      track.appendChild(page);
    });
    viewport.appendChild(track);
    var startX = null, startY = null, startTime = 0;
    on(viewport, 'pointerdown', function (e) {
      startX = e.clientX; startY = e.clientY; startTime = Date.now();
    });
    on(viewport, 'pointerup', function (e) {
      if (startX === null || state.editing) return;
      var dx = e.clientX - startX, dy = e.clientY - startY;
      var gesture = U.classifySwipe(dx, dy, Date.now() - startTime);
      if (gesture === 'swipe-left' && state.page < layout.pages.length - 1) state.page++;
      if (gesture === 'swipe-right' && state.page > 0) state.page--;
      if (gesture === 'swipe-down' && dy > 90) WBP.openSpotlight();
      startX = null;
      WBP.refreshHome();
    });
    home.appendChild(viewport);
    var footer = el('div', 'wbp-home-footer');
    var searchPill = el('button', 'wbp-search-pill', '⌕ 搜尋');
    searchPill.type = 'button';
    on(searchPill, 'click', function () { WBP.openSpotlight(); });
    footer.appendChild(searchPill);
    var dots = el('div', 'wbp-page-dots');
    layout.pages.forEach(function (_, i) {
      var dot = el('button', 'wbp-page-dot' + (i === state.page ? ' active' : ''));
      dot.type = 'button';
      dot.setAttribute('aria-label', '第 ' + (i + 1) + ' 頁');
      on(dot, 'click', function () { state.page = i; WBP.refreshHome(); });
      dots.appendChild(dot);
    });
    footer.appendChild(dots);
    footer.appendChild(el('span', 'wbp-home-page-label',
      layout.pages.length ? (state.page + 1) + ' / ' + layout.pages.length : ''));
    home.appendChild(footer);
    var dock = el('div', 'wbp-dock');
    layout.dock.forEach(function (app) { dock.appendChild(appIcon(app, true)); });
    home.appendChild(dock);
  };

  /* ---------- spotlight ---------- */
  WBP.openSpotlight = function () {
    if (!WBP._spotlight) return;
    state.spotlightOpen = true;
    WBP._spotlight.className = 'wbp-spotlight open';
    renderSpotlight('');
    var input = WBP._spotlight.querySelector('.wbp-spotlight-input');
    if (input && input.focus) setTimeout(function () { input.focus(); }, 30);
  };
  WBP.closeSpotlight = function () {
    state.spotlightOpen = false;
    if (WBP._spotlight) WBP._spotlight.className = 'wbp-spotlight';
  };
  function openSearchItem(item) {
    WBP.closeSpotlight();
    var recents = WBP.storage.get('recentSearchesList', []);
    recents = [item.title].concat(recents.filter(function (x) { return x !== item.title; }));
    WBP.storage.set('recentSearchesList', recents.slice(0, 12));
    if (item.kind === 'setting' || item.kind === 'help') {
      WBP.openApp('settings', { settingKey: item.settingKey, helpId: item.helpId });
    } else if (item.kind === 'file') {
      WBP.openApp('files', { path: item.path });
    } else if (WBP.registry.get(item.appId)) {
      WBP.openApp(item.appId);
    } else {
      WBP.notify(item.title, item.subtitle || '');
    }
  }
  function renderSpotlight(query) {
    var box = WBP._spotlight;
    if (!box) return;
    var previous = box.querySelector('.wbp-spotlight-input');
    var value = query !== undefined ? query : (previous ? previous.value : '');
    WBP.ui.clear(box);
    var panel = el('div', 'wbp-spotlight-panel');
    var search = WBP.ui.searchInput('搜尋 App、設定、檔案、說明', function (v) {
      renderSpotlightResults(v);
    });
    search.input.className += ' wbp-spotlight-input';
    search.input.value = value;
    on(search.input, 'keydown', function (e) {
      if (e.key === 'Enter') {
        var results = WBP.Search.query(search.input.value, 1);
        if (results.length) openSearchItem(results[0]);
      }
      if (e.key === 'Escape') WBP.closeSpotlight();
    });
    panel.appendChild(search);
    var resultsBox = el('div', 'wbp-spotlight-results');
    panel.appendChild(resultsBox);
    box.appendChild(panel);
    on(box, 'click', function (e) { if (e.target === box) WBP.closeSpotlight(); });
    function renderSpotlightResults(q) {
      WBP.ui.clear(resultsBox);
      if (!q.trim()) {
        if (WBP.settings.get('searchSuggestions')) {
          resultsBox.appendChild(el('div', 'wbp-spotlight-heading', '建議'));
          var chips = el('div', 'wbp-chip-row');
          WBP.Search.suggestions(WBP.storage.get('recentSearchesList', [])).forEach(function (s) {
            chips.appendChild(WBP.ui.chip(s, function () {
              search.input.value = s;
              renderSpotlightResults(s);
            }));
          });
          resultsBox.appendChild(chips);
        }
        var recentApps = WBP.recents().slice(0, 6)
          .map(function (id) { return WBP.registry.get(id); })
          .filter(Boolean);
        if (recentApps.length) {
          resultsBox.appendChild(el('div', 'wbp-spotlight-heading', '最近使用'));
          recentApps.forEach(function (app) {
            resultsBox.appendChild(searchRow({
              kind: 'app', appId: app.id, title: app.name,
              subtitle: app.category, icon: app.icon
            }));
          });
        }
        return;
      }
      var results = WBP.Search.query(q, 30);
      if (!results.length) {
        resultsBox.appendChild(WBP.ui.emptyState('⌕', '沒有結果', '換個關鍵字試試。'));
        return;
      }
      var groups = U.groupBy(results, 'kind');
      var labels = { app: 'App', setting: '設定', help: '說明', file: '檔案' };
      ['app', 'setting', 'help', 'file'].forEach(function (kind) {
        if (!groups[kind]) return;
        resultsBox.appendChild(el('div', 'wbp-spotlight-heading', labels[kind]));
        groups[kind].slice(0, 8).forEach(function (item) {
          resultsBox.appendChild(searchRow(item));
        });
      });
    }
    function searchRow(item) {
      var row = el('button', 'wbp-spotlight-row');
      row.type = 'button';
      var glyph = el('span', 'wbp-spotlight-glyph', item.icon || '⌕');
      var app = item.appId && WBP.registry.get(item.appId);
      if (app) glyph.style.background = categoryColor(app);
      row.appendChild(glyph);
      var text = el('span', 'wbp-spotlight-text');
      text.appendChild(el('span', 'wbp-spotlight-title', item.title));
      text.appendChild(el('span', 'wbp-spotlight-subtitle', item.subtitle || ''));
      row.appendChild(text);
      on(row, 'click', function () { openSearchItem(item); });
      return row;
    }
    renderSpotlightResults(value);
    if (value) {
      var input = box.querySelector('.wbp-spotlight-input');
      if (input && input.focus) input.focus();
    }
  }

  /* ---------- lock screen ---------- */
  function renderLock() {
    var lock = WBP._lock;
    if (!lock) return;
    var now = new Date();
    WBP.ui.clear(lock);
    lock.className = 'wbp-lock' + (WBP.locked ? ' visible' : '');
    var content = el('div', 'wbp-lock-content');
    content.appendChild(el('div', 'wbp-lock-date', U.formatDateZh(now)));
    content.appendChild(el('div', 'wbp-lock-clock',
      U.formatTime(now, WBP.settings.get('clock24h'))));
    content.appendChild(el('div', 'wbp-lock-greeting',
      U.greeting(now) + ' · WhiskyBossPad'));
    var notes = WBP.notifications.list().slice(0, 4);
    if (notes.length && WBP.settings.get('lockScreenNotifications') !== false) {
      var list = el('div', 'wbp-lock-notifications');
      notes.forEach(function (n) {
        var card = el('div', 'wbp-lock-notification');
        card.appendChild(el('div', 'wbp-lock-notification-title', n.title));
        var body = WBP.settings.get('notificationPreview') === 'never'
          ? '通知' : n.body;
        card.appendChild(el('div', 'wbp-lock-notification-body', body));
        card.appendChild(el('div', 'wbp-lock-notification-time', U.relativeTime(n.time)));
        list.appendChild(card);
      });
      content.appendChild(list);
    }
    if (WBP.settings.get('passcodeEnabled') && WBP.passcode.isSet()) {
      content.appendChild(renderPasscodePad());
    } else {
      var hint = el('button', 'wbp-lock-hint', '向上滑動或點按解鎖');
      hint.type = 'button';
      on(hint, 'click', function () { WBP.unlock(); });
      content.appendChild(hint);
    }
    var shortcuts = el('div', 'wbp-lock-shortcuts');
    shortcuts.appendChild(WBP.ui.iconButton('⚡', '手電筒', function () {
      WBP.settings.set('flashlight', !WBP.settings.get('flashlight'));
    }, 'wbp-lock-shortcut'));
    shortcuts.appendChild(WBP.ui.iconButton('◍', '相機', function () {
      WBP.unlock();
      if (WBP.registry.get('camera')) WBP.openApp('camera');
    }, 'wbp-lock-shortcut'));
    content.appendChild(shortcuts);
    lock.appendChild(content);
    var startY = null;
    on(lock, 'pointerdown', function (e) { startY = e.clientY; });
    on(lock, 'pointerup', function (e) {
      if (startY === null) return;
      var dy = e.clientY - startY;
      startY = null;
      if (dy < -60 && !(WBP.settings.get('passcodeEnabled') && WBP.passcode.isSet())) {
        WBP.unlock();
      }
    });
  }
  function renderPasscodePad() {
    var wrap = el('div', 'wbp-passcode');
    wrap.appendChild(el('div', 'wbp-passcode-title', '輸入密碼'));
    var dots = el('div', 'wbp-passcode-dots');
    var maxLen = 8;
    for (var i = 0; i < Math.max(4, state.passcodeBuffer.length); i++) {
      dots.appendChild(el('span',
        'wbp-passcode-dot' + (i < state.passcodeBuffer.length ? ' filled' : '')));
    }
    wrap.appendChild(dots);
    if (state.passcodeAttempts > 0) {
      wrap.appendChild(el('div', 'wbp-passcode-error',
        '密碼錯誤（已嘗試 ' + state.passcodeAttempts + ' 次）'));
    }
    var pad = el('div', 'wbp-passcode-pad');
    ['1', '2', '3', '4', '5', '6', '7', '8', '9', '', '0', '⌫'].forEach(function (key) {
      if (!key) { pad.appendChild(el('span', 'wbp-passcode-spacer')); return; }
      var btn = el('button', 'wbp-passcode-key', key);
      btn.type = 'button';
      on(btn, 'click', function () {
        if (key === '⌫') {
          state.passcodeBuffer = state.passcodeBuffer.slice(0, -1);
        } else if (state.passcodeBuffer.length < maxLen) {
          state.passcodeBuffer += key;
        }
        if (state.passcodeBuffer.length >= 4 && WBP.passcode.verify(state.passcodeBuffer)) {
          state.passcodeBuffer = '';
          state.passcodeAttempts = 0;
          WBP.unlock();
          return;
        }
        if (state.passcodeBuffer.length >= maxLen) {
          state.passcodeAttempts++;
          state.passcodeBuffer = '';
          if (WBP._lock) {
            WBP._lock.classList.add('shake');
            setTimeout(function () { WBP._lock.classList.remove('shake'); }, 450);
          }
        }
        renderLock();
      });
      pad.appendChild(btn);
    });
    wrap.appendChild(pad);
    wrap.appendChild(el('div', 'wbp-passcode-note',
      '示意密碼鎖：雜湊僅存於本機瀏覽器，非真正安全機制。'));
    return wrap;
  }
  WBP.renderLock = renderLock;
  WBP.lock = function () {
    WBP.locked = true;
    state.passcodeBuffer = '';
    if (WBP.closePanels) WBP.closePanels();
    WBP.closeSpotlight();
    renderLock();
    WBP.applySettings();
    WBP.bus.emit('lock', {});
  };
  WBP.unlock = function () {
    WBP.locked = false;
    renderLock();
    WBP.applySettings();
    WBP.bus.emit('unlock', {});
    if (WBP._pendingOpen) {
      var pending = WBP._pendingOpen;
      WBP._pendingOpen = null;
      WBP.openApp(pending.id, pending.args);
    }
  };

  /* ---------- boot ---------- */
  WBP.boot = function (mount) {
    if (typeof document === 'undefined') return WBP;
    var pad = mount || document.getElementById('pad');
    if (!pad) {
      pad = document.createElement('div');
      pad.id = 'pad';
      document.body.appendChild(pad);
    }
    WBP.ui.clear(pad);
    pad.className = 'wbp-pad';
    var frame = el('div', 'wbp-frame');
    var screen = el('div', 'wbp-screen wbp-theme-dark');
    WBP._screen = screen;
    WBP._root = screen;
    var brightnessLayer = el('div', 'wbp-brightness-layer');
    WBP._brightnessLayer = brightnessLayer;
    var wallpaper = el('div', 'wbp-wallpaper');
    WBP._wallpaper = wallpaper;
    brightnessLayer.appendChild(wallpaper);
    brightnessLayer.appendChild(el('div', 'wbp-wallpaper-dim'));
    var home = el('div', 'wbp-home');
    WBP._home = home;
    brightnessLayer.appendChild(home);
    var windowLayer = el('div', 'wbp-window-layer');
    WBP._windowLayer = windowLayer;
    brightnessLayer.appendChild(windowLayer);
    var lock = el('div', 'wbp-lock visible');
    WBP._lock = lock;
    brightnessLayer.appendChild(lock);
    var panelLayer = el('div', 'wbp-panel-layer');
    WBP._panelLayer = panelLayer;
    brightnessLayer.appendChild(panelLayer);
    var spotlight = el('div', 'wbp-spotlight');
    WBP._spotlight = spotlight;
    brightnessLayer.appendChild(spotlight);
    var switcher = el('div', 'wbp-switcher');
    WBP._switcher = switcher;
    brightnessLayer.appendChild(switcher);
    var toastLayer = el('div', 'wbp-toast-layer');
    WBP._toastLayer = toastLayer;
    brightnessLayer.appendChild(toastLayer);
    var flashlight = el('div', 'wbp-flashlight-overlay');
    WBP._flashlight = flashlight;
    brightnessLayer.appendChild(flashlight);
    screen.appendChild(brightnessLayer);
    var statusBar = el('div', 'wbp-statusbar');
    WBP._statusBar = statusBar;
    screen.appendChild(statusBar);
    var homeBar = el('div', 'wbp-homebar');
    homeBar.setAttribute('aria-label', '主畫面指示條');
    WBP._homeBar = homeBar;
    screen.appendChild(homeBar);
    frame.appendChild(screen);
    frame.appendChild(el('div', 'wbp-frame-camera'));
    pad.appendChild(frame);
    WBP.booted = true;
    WBP.locked = true;
    if (WBP._initWindowManager) WBP._initWindowManager();
    if (WBP._initPanels) WBP._initPanels();
    WBP.applySettings();
    WBP.refreshHome();
    renderLock();
    WBP.refreshStatusBar();
    if (state.clockTimer) clearInterval(state.clockTimer);
    state.clockTimer = setInterval(function () {
      WBP.refreshStatusBar();
      if (WBP.locked) renderLock();
    }, 15000);
    if (state.batteryTimer) clearInterval(state.batteryTimer);
    state.batteryTimer = setInterval(function () {
      WBP.tickBattery(1, true);
      WBP.refreshStatusBar();
    }, 60000);
    WBP.bus.emit('boot', {});
    if (!WBP.storage.get('welcomed', false)) {
      WBP.storage.set('welcomed', true);
      WBP.notify('歡迎使用 WhiskyBossPad',
        '向上滑動解鎖，長按圖示編輯主畫面。示意資料皆有標示。');
    }
    return WBP;
  };
})(typeof window !== 'undefined' ? window : globalThis);

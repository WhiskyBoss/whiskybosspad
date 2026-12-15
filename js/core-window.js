/* WhiskyBossPad — core-window.js
   Window manager, split view, app switcher, gestures, keyboard.
   Copyright © 2026 WhiskyBoss. All Rights Reserved.
   Fingerprint: WHISKYBOSSPAD-1003-152369230D615122 */
'use strict';

(function (global) {
  var WBP = global.WBP || (global.WBP = {});
  var U = WBP.Utils;
  function el() { return WBP.ui.el.apply(null, arguments); }
  function on(node, event, fn) { return WBP.ui.on(node, event, fn); }

  var wm = {
    panes: [], activeIndex: 0, ratio: 0.5, visible: false, switcherOpen: false
  };
  WBP._wmState = wm;

  function destroyPane(pane) {
    if (!pane) return;
    try {
      if (typeof pane.cleanup === 'function') pane.cleanup();
      else if (pane.cleanup && pane.cleanup.destroy) pane.cleanup.destroy();
      else if (pane.app && pane.app.close) pane.app.close();
    } catch (e) { /* app cleanup errors must not break the shell */ }
    WBP.bus.emit('app:close', { id: pane.appId });
  }
  function renderPanes() {
    var layer = WBP._windowLayer;
    if (!layer) return;
    WBP.ui.clear(layer);
    layer.className = 'wbp-window-layer' + (wm.visible && wm.panes.length ? ' visible' : '') +
      (wm.panes.length > 1 ? ' split' : '');
    if (!wm.panes.length) return;
    wm.panes.forEach(function (pane, index) {
      var win = el('div', 'wbp-window' + (index === wm.activeIndex ? ' active' : ''));
      if (wm.panes.length > 1) {
        var ratio = index === 0 ? wm.ratio : 1 - wm.ratio;
        win.style.flex = '0 0 calc(' + (ratio * 100) + '% - 5px)';
      }
      var header = el('div', 'wbp-window-header');
      var title = el('button', 'wbp-window-title',
        (pane.app.icon || '▦') + ' ' + pane.app.name);
      title.type = 'button';
      on(title, 'click', function () { wm.activeIndex = index; renderPanes(); });
      header.appendChild(title);
      header.appendChild(el('span', 'wbp-window-spacer'));
      if (WBP.settings.get('splitEnabled') !== false) {
        header.appendChild(WBP.ui.iconButton('◫', '分割畫面', function () {
          wm.activeIndex = index;
          WBP.openSplitPicker();
        }, 'wbp-window-btn'));
      }
      if (wm.panes.length > 1) {
        header.appendChild(WBP.ui.iconButton('⇄', '交換窗格', function () {
          WBP.swapPanes();
        }, 'wbp-window-btn'));
      }
      header.appendChild(WBP.ui.iconButton('▦', 'App 切換器', function () {
        WBP.openSwitcher();
      }, 'wbp-window-btn'));
      header.appendChild(WBP.ui.iconButton('⌂', '回主畫面', function () {
        WBP.goHome();
      }, 'wbp-window-btn'));
      header.appendChild(WBP.ui.iconButton('✕', '關閉 App', function () {
        WBP.closePane(index);
      }, 'wbp-window-btn'));
      win.appendChild(header);
      var content = el('div', 'wbp-window-content');
      content.appendChild(pane.contentEl);
      win.appendChild(content);
      on(win, 'pointerdown', function () {
        if (wm.activeIndex !== index) { wm.activeIndex = index; renderPanes(); }
      });
      layer.appendChild(win);
      if (index === 0 && wm.panes.length > 1) {
        layer.appendChild(renderDivider());
      }
    });
  }
  function renderDivider() {
    var divider = el('div', 'wbp-split-divider');
    divider.setAttribute('role', 'separator');
    divider.setAttribute('aria-label', '拖曳調整分割比例');
    divider.appendChild(el('span', 'wbp-split-grip', '⋮'));
    on(divider, 'pointerdown', function (e) {
      e.preventDefault();
      var layer = WBP._windowLayer;
      var rect = layer.getBoundingClientRect ? layer.getBoundingClientRect() : { left: 0, width: 1000 };
      function move(ev) {
        wm.ratio = U.clampSplitRatio((ev.clientX - rect.left) / rect.width);
        WBP.settings.set('splitRatio', wm.ratio);
        renderPanes();
      }
      function up() {
        document.removeEventListener('pointermove', move);
        document.removeEventListener('pointerup', up);
      }
      document.addEventListener('pointermove', move);
      document.addEventListener('pointerup', up);
    });
    on(divider, 'dblclick', function () {
      wm.ratio = 0.5;
      WBP.settings.set('splitRatio', 0.5);
      renderPanes();
    });
    return divider;
  }
  function launchPane(appId, args) {
    var app = WBP.registry.get(appId);
    if (!app) return null;
    var contentEl = el('div', 'wbp-app-root wbp-app-' + appId);
    var pane = { appId: appId, app: app, contentEl: contentEl, cleanup: null, args: args || {} };
    try {
      pane.cleanup = app.open(contentEl, WBP.makeCtx(appId, args || {})) || null;
    } catch (e) {
      contentEl.appendChild(WBP.ui.emptyState('⚠', app.name + ' 發生錯誤',
        String(e && e.message || e)));
      WBP.bus.emit('app:error', { id: appId, error: String(e && e.message || e) });
    }
    if (WBP.getBadge(appId)) WBP.setBadge(appId, 0);
    return pane;
  }

  WBP._wm = {
    open: function (appId, args, opts) {
      opts = opts || {};
      if (WBP.locked) WBP.unlock();
      var existing = -1;
      wm.panes.forEach(function (pane, i) { if (pane.appId === appId) existing = i; });
      if (existing >= 0 && !opts.fresh) {
        wm.activeIndex = existing;
        wm.visible = true;
        renderPanes();
        return { id: appId, resumed: true };
      }
      var pane = launchPane(appId, args);
      if (!pane) return false;
      if (opts.split && wm.panes.length) {
        if (wm.panes.length >= 2) {
          var replaceIndex = wm.activeIndex === 0 ? 1 : 0;
          destroyPane(wm.panes[replaceIndex]);
          wm.panes[replaceIndex] = pane;
          wm.activeIndex = replaceIndex;
        } else {
          wm.panes.push(pane);
          wm.activeIndex = wm.panes.length - 1;
        }
      } else if (wm.panes.length > 1 && !opts.replaceAll) {
        destroyPane(wm.panes[wm.activeIndex]);
        wm.panes[wm.activeIndex] = pane;
      } else {
        wm.panes.forEach(destroyPane);
        wm.panes = [pane];
        wm.activeIndex = 0;
      }
      wm.visible = true;
      renderPanes();
      WBP.bus.emit('app:opened', { id: appId, panes: wm.panes.length });
      return { id: appId, panes: wm.panes.length };
    },
    closeActive: function () { return WBP.closePane(wm.activeIndex); },
    goHome: function () {
      wm.visible = false;
      renderPanes();
      if (WBP.setEditing) WBP.setEditing(false);
      WBP.bus.emit('home', {});
      return true;
    },
    activeAppCategory: function () {
      var pane = wm.panes[wm.activeIndex];
      return pane ? pane.app.category : null;
    },
    state: wm
  };
  WBP.closePane = function (index) {
    if (index < 0 || index >= wm.panes.length) return false;
    destroyPane(wm.panes[index]);
    wm.panes.splice(index, 1);
    wm.activeIndex = Math.max(0, Math.min(wm.activeIndex, wm.panes.length - 1));
    if (!wm.panes.length) wm.visible = false;
    renderPanes();
    return true;
  };
  WBP.swapPanes = function () {
    if (wm.panes.length < 2) return false;
    var tmp = wm.panes[0];
    wm.panes[0] = wm.panes[1];
    wm.panes[1] = tmp;
    wm.ratio = 1 - wm.ratio;
    wm.activeIndex = wm.activeIndex === 0 ? 1 : 0;
    renderPanes();
    return true;
  };
  WBP.splitView = function (appId, args) {
    if (!wm.panes.length) return WBP.openApp(appId, args);
    return WBP._wm.open(appId, args || {}, { split: true });
  };
  WBP.openSplitPicker = function () {
    if (!WBP._panelLayer) return;
    WBP.closePanels();
    var overlay = el('div', 'wbp-panel-overlay open');
    var panel = el('div', 'wbp-split-picker');
    panel.appendChild(el('div', 'wbp-panel-title', '選擇要並排開啟的 App'));
    var grid = el('div', 'wbp-split-picker-grid');
    WBP.registry.list({ installedOnly: true }).forEach(function (app) {
      var btn = el('button', 'wbp-split-picker-item');
      btn.type = 'button';
      var glyph = el('span', 'wbp-app-glyph', app.icon || '▦');
      glyph.style.background = WBP.categoryColor(app);
      btn.appendChild(glyph);
      btn.appendChild(el('span', 'wbp-split-picker-name', app.name));
      on(btn, 'click', function () {
        WBP.closePanels();
        WBP.splitView(app.id);
      });
      grid.appendChild(btn);
    });
    panel.appendChild(grid);
    panel.appendChild(WBP.ui.button('取消', function () { WBP.closePanels(); }));
    overlay.appendChild(panel);
    on(overlay, 'click', function (e) { if (e.target === overlay) WBP.closePanels(); });
    WBP._panelLayer.appendChild(overlay);
    WBP._openPanel = overlay;
  };

  /* ---------- app switcher ---------- */
  WBP.openSwitcher = function () {
    var box = WBP._switcher;
    if (!box) return;
    wm.switcherOpen = true;
    WBP.ui.clear(box);
    box.className = 'wbp-switcher open';
    var panel = el('div', 'wbp-switcher-panel');
    panel.appendChild(el('div', 'wbp-panel-title', 'App 切換器'));
    var cards = el('div', 'wbp-switcher-cards');
    var runningIds = wm.panes.map(function (p) { return p.appId; });
    var ids = U.unique(runningIds.concat(WBP.recents()));
    if (!ids.length) {
      cards.appendChild(WBP.ui.emptyState('▦', '沒有最近使用的 App', '從主畫面開啟 App 後會出現在這裡。'));
    }
    ids.slice(0, 12).forEach(function (id) {
      var app = WBP.registry.get(id);
      if (!app) return;
      var card = el('div', 'wbp-switcher-card');
      var head = el('div', 'wbp-switcher-card-head');
      var glyph = el('span', 'wbp-app-glyph', app.icon || '▦');
      glyph.style.background = WBP.categoryColor(app);
      head.appendChild(glyph);
      head.appendChild(el('span', 'wbp-switcher-card-name', app.name));
      if (runningIds.indexOf(id) >= 0) {
        head.appendChild(WBP.ui.iconButton('✕', '關閉 ' + app.name, function (e) {
          e.stopPropagation();
          var idx = runningIds.indexOf(id);
          if (idx >= 0) WBP.closePane(idx);
          WBP.openSwitcher();
        }, 'wbp-window-btn'));
      }
      card.appendChild(head);
      var preview = el('button', 'wbp-switcher-preview',
        runningIds.indexOf(id) >= 0 ? '執行中 · 點按返回' : '點按開啟');
      preview.type = 'button';
      preview.style.background = 'linear-gradient(150deg,' + WBP.categoryColor(app) + ',#1c1c2e)';
      on(preview, 'click', function () {
        WBP.closeSwitcher();
        WBP.openApp(id);
      });
      card.appendChild(preview);
      cards.appendChild(card);
    });
    panel.appendChild(cards);
    panel.appendChild(WBP.ui.button('回主畫面', function () {
      WBP.closeSwitcher();
      WBP.goHome();
    }));
    box.appendChild(panel);
    on(box, 'click', function (e) { if (e.target === box) WBP.closeSwitcher(); });
  };
  WBP.closeSwitcher = function () {
    wm.switcherOpen = false;
    if (WBP._switcher) WBP._switcher.className = 'wbp-switcher';
  };

  /* ---------- gestures + keyboard ---------- */
  WBP._initWindowManager = function () {
    wm.ratio = U.clampSplitRatio(WBP.settings.get('splitRatio') || 0.5);
    renderPanes();
    var bar = WBP._homeBar;
    if (bar) {
      var startY = null, startX = null, startTime = 0;
      on(bar, 'pointerdown', function (e) {
        startY = e.clientY; startX = e.clientX; startTime = Date.now();
      });
      on(bar, 'pointerup', function (e) {
        if (startY === null) return;
        var dy = e.clientY - startY, dx = e.clientX - startX;
        var duration = Date.now() - startTime;
        startY = null;
        if (!WBP.settings.get('gestureNavigation')) return;
        if (dy < -70 && duration > 650) WBP.openSwitcher();
        else if (dy < -45) {
          if (WBP.locked) WBP.unlock();
          else WBP.goHome();
        } else if (Math.abs(dx) > 70) {
          var recents = WBP.recents();
          var current = wm.panes[wm.activeIndex];
          var next = recents.filter(function (id) {
            return !current || id !== current.appId;
          })[0];
          if (next) WBP.openApp(next);
        } else if (Math.abs(dy) < 8 && Math.abs(dx) < 8) {
          if (WBP.locked) WBP.unlock(); else WBP.goHome();
        }
      });
    }
    if (typeof document !== 'undefined' && !WBP._keyboardBound) {
      WBP._keyboardBound = true;
      document.addEventListener('keydown', function (e) {
        var mod = e.ctrlKey || e.metaKey;
        var key = String(e.key || '').toLowerCase();
        var typing = e.target && /INPUT|TEXTAREA|SELECT/.test(e.target.tagName || '');
        if (key === 'escape') {
          if (WBP._openPanel) WBP.closePanels();
          else if (wm.switcherOpen) WBP.closeSwitcher();
          else if (WBP._shellState && WBP._shellState.spotlightOpen) WBP.closeSpotlight();
          else if (WBP._shellState && WBP._shellState.editing) WBP.setEditing(false);
          else WBP.goHome();
          return;
        }
        if (typing) return;
        if (mod && key === 'k') { e.preventDefault(); WBP.openSpotlight(); }
        else if (mod && key === 'l') { e.preventDefault(); WBP.lock(); }
        else if (mod && key === 'h') { e.preventDefault(); WBP.goHome(); }
        else if (mod && key === ',') { e.preventDefault(); WBP.openApp('settings'); }
        else if (mod && e.shiftKey && key === 'c') {
          e.preventDefault();
          if (WBP.openControlCenter) WBP.openControlCenter();
        } else if (mod && e.shiftKey && key === 'n') {
          e.preventDefault();
          if (WBP.openNotificationCenter) WBP.openNotificationCenter();
        } else if (mod && e.shiftKey && key === 's') {
          e.preventDefault(); WBP.openApp('store');
        } else if (mod && e.shiftKey && key === 'd') {
          e.preventDefault();
          WBP.settings.set('theme', WBP.settings.get('theme') === 'dark' ? 'light' : 'dark');
        } else if (mod && key === '\\') {
          e.preventDefault(); WBP.openSplitPicker();
        } else if (mod && key === 'w') {
          e.preventDefault(); WBP.closeApp();
        } else if (e.altKey && /^[1-8]$/.test(key)) {
          var dockIds = WBP.storage.get('dockIds',
            ['settings', 'store', 'notes', 'calendar', 'clock', 'weather']);
          var target = dockIds[Number(key) - 1];
          if (target && WBP.registry.get(target)) { e.preventDefault(); WBP.openApp(target); }
        } else if (e.altKey && /^[a-z]$/.test(key)) {
          var apps = WBP.registry.list({ installedOnly: true });
          var idx = key.charCodeAt(0) - 97;
          if (apps[idx]) { e.preventDefault(); WBP.openApp(apps[idx].id); }
        } else if (key === 'arrowleft' && !wm.visible) {
          WBP.homePage(Math.max(0, WBP.homePage() - 1));
          WBP.refreshHome();
        } else if (key === 'arrowright' && !wm.visible) {
          WBP.homePage(WBP.homePage() + 1);
          WBP.refreshHome();
        }
      });
    }
  };
  WBP.WMLogic = {
    clampSplitRatio: U.clampSplitRatio,
    splitWidths: U.splitWidths,
    classifySwipe: U.classifySwipe
  };
})(typeof window !== 'undefined' ? window : globalThis);

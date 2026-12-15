/* WhiskyBossPad — core-control.js
   Control Center, Notification Center, toasts, tones.
   Copyright © 2026 WhiskyBoss. All Rights Reserved.
   Fingerprint: WHISKYBOSSPAD-1003-152369230D615122 */
'use strict';

(function (global) {
  var WBP = global.WBP || (global.WBP = {});
  var U = WBP.Utils;
  function el() { return WBP.ui.el.apply(null, arguments); }
  function on(node, event, fn) { return WBP.ui.on(node, event, fn); }

  WBP.closePanels = function () {
    if (WBP._panelLayer) WBP.ui.clear(WBP._panelLayer);
    WBP._openPanel = null;
  };
  function openPanel(panel, cls) {
    if (!WBP._panelLayer) return null;
    WBP.closePanels();
    var overlay = el('div', 'wbp-panel-overlay open ' + (cls || ''));
    overlay.appendChild(panel);
    on(overlay, 'click', function (e) { if (e.target === overlay) WBP.closePanels(); });
    WBP._panelLayer.appendChild(overlay);
    WBP._openPanel = overlay;
    return overlay;
  }

  /* ---------- toast ---------- */
  WBP._showToast = function (item) {
    var layer = WBP._toastLayer;
    if (!layer) return;
    var toast = el('button', 'wbp-toast');
    toast.type = 'button';
    var app = item.appId && WBP.registry.get(item.appId);
    var glyph = el('span', 'wbp-toast-glyph', item.icon || (app ? app.icon : '🔔'));
    if (app) glyph.style.background = WBP.categoryColor(app);
    toast.appendChild(glyph);
    var text = el('span', 'wbp-toast-text');
    text.appendChild(el('span', 'wbp-toast-title', item.title));
    if (item.body) text.appendChild(el('span', 'wbp-toast-body', item.body));
    toast.appendChild(text);
    on(toast, 'click', function () {
      toast.remove();
      if (item.appId && WBP.registry.get(item.appId)) WBP.openApp(item.appId);
    });
    layer.appendChild(toast);
    setTimeout(function () {
      toast.className += ' leaving';
      setTimeout(function () { toast.remove(); }, 300);
    }, 4200);
  };

  /* ---------- tone preview (WebAudio, guarded) ---------- */
  WBP.playTone = function (toneId) {
    var tone = WBP.Data ? WBP.Data.toneById(toneId) : null;
    if (!tone || typeof window === 'undefined') return false;
    var AudioCtor = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtor) return false;
    try {
      var ctx = WBP._audioCtx || (WBP._audioCtx = new AudioCtor());
      var gain = ctx.createGain();
      gain.gain.value = 0.12 * (WBP.settings.get('volume') || 0.6);
      gain.connect(ctx.destination);
      var t = ctx.currentTime;
      tone.notes.forEach(function (freq, i) {
        var osc = ctx.createOscillator();
        osc.type = tone.wave || 'sine';
        osc.frequency.value = freq;
        osc.connect(gain);
        osc.start(t);
        osc.stop(t + (tone.durations[i] || 0.16));
        t += tone.durations[i] || 0.16;
      });
      return true;
    } catch (e) { return false; }
  };

  /* ---------- control center ---------- */
  var TOGGLE_DEFS = [
    { id: 'wifi', label: 'Wi-Fi', glyph: '≋', key: 'wifi' },
    { id: 'bluetooth', label: 'Bluetooth', glyph: 'ᛒ', key: 'bluetooth' },
    { id: 'airplane', label: '飛航模式', glyph: '✈', key: 'airplane' },
    { id: 'cellular', label: '行動數據', glyph: '▂▄▆', key: 'cellularData' },
    { id: 'dark', label: '深色模式', glyph: '◐', key: 'theme' },
    { id: 'flashlight', label: '手電筒', glyph: '⚡', key: 'flashlight' },
    { id: 'focus', label: '專注模式', glyph: '☾', key: 'focusMode' },
    { id: 'rotation', label: '鎖定旋轉', glyph: '⟳', key: 'rotationLock' },
    { id: 'nightshift', label: '夜覽', glyph: '◑', key: 'nightShift' },
    { id: 'battery', label: '低耗電', glyph: '▭', key: 'batterySaver' },
    { id: 'charging', label: '充電（模擬）', glyph: '↯', key: 'charging' },
    { id: 'hotspot', label: '個人熱點', glyph: '◎', key: 'hotspot' },
    { id: 'vpn', label: 'VPN', glyph: '⬢', key: 'vpn' },
    { id: 'haptics', label: '觸覺回饋', glyph: '≣', key: 'haptics' },
    { id: 'sounds', label: '音效', glyph: '♪', key: 'sounds' },
    { id: 'mirror', label: '螢幕鏡像', glyph: '▭', key: null, note: '示意功能' }
  ];
  function toggleState(def) {
    if (def.key === 'theme') return WBP.settings.get('theme') === 'dark';
    if (def.key === 'focusMode') return WBP.settings.get('focusMode') !== 'off';
    if (!def.key) return false;
    return !!WBP.settings.get(def.key);
  }
  function flipToggle(def) {
    if (def.key === 'theme') {
      WBP.settings.set('theme', WBP.settings.get('theme') === 'dark' ? 'light' : 'dark');
    } else if (def.key === 'focusMode') {
      WBP.settings.set('focusMode', WBP.settings.get('focusMode') === 'off' ? 'work' : 'off');
    } else if (def.key) {
      WBP.settings.set(def.key, !WBP.settings.get(def.key));
      if (def.key === 'airplane' && WBP.settings.get('airplane')) {
        WBP.notify('飛航模式已開啟', 'Wi-Fi 與藍牙模擬中斷（示意）。');
      }
      if (def.key === 'flashlight') WBP.applySettings();
    } else {
      WBP.notify(def.label, (def.note || '示意功能') + '：此功能為模擬。');
    }
    WBP.refreshStatusBar();
    WBP.openControlCenter();
  }
  WBP.openControlCenter = function () {
    var panel = el('div', 'wbp-control-center');
    panel.appendChild(el('div', 'wbp-panel-title', '控制中心'));
    var grid = el('div', 'wbp-cc-grid');
    TOGGLE_DEFS.forEach(function (def) {
      var active = toggleState(def);
      var btn = el('button', 'wbp-cc-toggle' + (active ? ' active' : ''));
      btn.type = 'button';
      btn.appendChild(el('span', 'wbp-cc-glyph', def.glyph));
      btn.appendChild(el('span', 'wbp-cc-label', def.label));
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
      on(btn, 'click', function () { flipToggle(def); });
      grid.appendChild(btn);
    });
    panel.appendChild(grid);
    var sliders = el('div', 'wbp-cc-sliders');
    sliders.appendChild(sliderRow('☀', '亮度', WBP.settings.get('brightness'), function (v) {
      WBP.settings.set('brightness', v);
    }));
    sliders.appendChild(sliderRow('♪', '音量', WBP.settings.get('volume'), function (v) {
      WBP.settings.set('volume', v);
    }));
    panel.appendChild(sliders);
    var music = el('div', 'wbp-cc-music');
    music.appendChild(el('div', 'wbp-cc-music-title', '♪ WhiskyBoss Radio（示意）'));
    var controls = el('div', 'wbp-cc-music-controls');
    ['⏮', '▶', '⏭'].forEach(function (glyph) {
      controls.appendChild(WBP.ui.iconButton(glyph, '音樂控制', function () {
        if (WBP.registry.get('music')) { WBP.closePanels(); WBP.openApp('music'); }
        else WBP.notify('音樂', '示意播放控制。');
      }, 'wbp-cc-music-btn'));
    });
    music.appendChild(controls);
    panel.appendChild(music);
    var focusRow = el('div', 'wbp-cc-focus');
    focusRow.appendChild(el('span', 'wbp-cc-focus-label', '專注模式'));
    var focusSelect = WBP.ui.select(
      WBP.Data.FOCUS_MODES.slice(0, 8).map(function (f) {
        return { value: f.id, label: f.name };
      }),
      WBP.settings.get('focusMode'),
      function (v) {
        WBP.settings.set('focusMode', v);
        WBP.refreshStatusBar();
      });
    focusRow.appendChild(focusSelect);
    panel.appendChild(focusRow);
    var battery = WBP.battery();
    panel.appendChild(el('div', 'wbp-cc-battery',
      '電池 ' + battery.level + '% · 健康度 ' + battery.health + '%（模擬）'));
    var actions = el('div', 'wbp-cc-actions');
    actions.appendChild(WBP.ui.button('設定', function () {
      WBP.closePanels(); WBP.openApp('settings');
    }));
    actions.appendChild(WBP.ui.button('App Store', function () {
      WBP.closePanels(); WBP.openApp('store');
    }));
    actions.appendChild(WBP.ui.button('鎖定', function () {
      WBP.closePanels(); WBP.lock();
    }));
    panel.appendChild(actions);
    var quick = el('div', 'wbp-cc-actions');
    [['App 資料庫', function () { WBP.openAppLibrary(); }],
     ['今日檢視', function () { WBP.openTodayView(); }],
     ['小工具', function () { WBP.openWidgetPicker(); }],
     ['語音助理', function () { WBP.openVoiceAssistant(); }],
     ['鍵盤', function () { WBP.openKeyboardDemo(); }],
     ['剪貼簿', function () { WBP.openClipboard(); }],
     ['標記', function () { WBP.openAnnotator(); }],
     ['快速閱讀', function () { WBP.openReader(); }],
     ['截圖', function () { WBP.Capture.screenshot(); }]].forEach(function (entry) {
      quick.appendChild(WBP.ui.button(entry[0], function () {
        WBP.closePanels();
        entry[1]();
      }, 'wbp-btn-small'));
    });
    panel.appendChild(quick);
    openPanel(panel, 'wbp-panel-right');
  };
  function sliderRow(glyph, label, value, fn) {
    var row = el('div', 'wbp-cc-slider-row');
    row.appendChild(el('span', 'wbp-cc-slider-glyph', glyph));
    var wrap = el('div', 'wbp-cc-slider-wrap');
    wrap.appendChild(el('span', 'wbp-cc-slider-label', label));
    wrap.appendChild(WBP.ui.slider(0.05, 1, value, fn, 0.01));
    row.appendChild(wrap);
    return row;
  }

  /* ---------- notification center ---------- */
  WBP.openNotificationCenter = function () {
    var panel = el('div', 'wbp-notification-center');
    var head = el('div', 'wbp-nc-head');
    head.appendChild(el('div', 'wbp-panel-title', '通知中心'));
    head.appendChild(el('span', 'wbp-window-spacer'));
    head.appendChild(WBP.ui.button('全部已讀', function () {
      WBP.notifications.markAllRead();
      WBP.openNotificationCenter();
    }, 'wbp-btn-small'));
    head.appendChild(WBP.ui.button('清除全部', function () {
      WBP.notifications.clear();
      WBP.openNotificationCenter();
    }, 'wbp-btn-small'));
    panel.appendChild(head);
    var list = WBP.notifications.list();
    if (!list.length) {
      panel.appendChild(WBP.ui.emptyState('🔔', '沒有通知', '新的通知會出現在這裡。'));
    } else {
      U.groupNotifications(list).forEach(function (group) {
        var app = WBP.registry.get(group.appId);
        panel.appendChild(el('div', 'wbp-nc-group-title',
          (app ? app.icon + ' ' + app.name : '系統') + ' · ' + group.items.length));
        group.items.forEach(function (n) {
          var card = el('div', 'wbp-nc-card' + (n.read ? '' : ' unread'));
          var main = el('button', 'wbp-nc-main');
          main.type = 'button';
          main.appendChild(el('span', 'wbp-nc-title', n.title));
          main.appendChild(el('span', 'wbp-nc-body', n.body));
          main.appendChild(el('span', 'wbp-nc-time', U.relativeTime(n.time)));
          on(main, 'click', function () {
            WBP.notifications.markAllRead();
            WBP.closePanels();
            if (n.appId && WBP.registry.get(n.appId)) WBP.openApp(n.appId);
          });
          card.appendChild(main);
          card.appendChild(WBP.ui.iconButton('✕', '移除通知', function () {
            WBP.notifications.remove(n.id);
            WBP.openNotificationCenter();
          }, 'wbp-window-btn'));
          panel.appendChild(card);
        });
      });
    }
    openPanel(panel, 'wbp-panel-left');
    WBP.notifications.markAllRead();
    WBP.refreshStatusBar();
  };
  WBP.refreshNotifications = function () {
    WBP.refreshStatusBar();
    if (WBP.locked && WBP.renderLock) WBP.renderLock();
  };
  WBP._initPanels = function () { WBP.closePanels(); };
  WBP.ControlLogic = {
    toggles: TOGGLE_DEFS,
    toggleState: toggleState,
    shouldShow: U.shouldShowNotification
  };
})(typeof window !== 'undefined' ? window : globalThis);

/* WhiskyBossPad — core-screentime.js
   Screen time tracking, weekly report, app limits.
   Copyright © 2026 WhiskyBoss. All Rights Reserved.
   Fingerprint: WHISKYBOSSPAD-1003-152369230D615122 */
'use strict';

(function (global) {
  var WBP = global.WBP || (global.WBP = {});
  var U = WBP.Utils;
  function el() { return WBP.ui.el.apply(null, arguments); }
  function on(node, event, fn) { return WBP.ui.on(node, event, fn); }

  /* ---------- screen time tracker (local, simulated device usage) ---------- */
  var ScreenTime = WBP.ScreenTime = { currentApp: null, since: null };
  function todayKey(date) {
    date = date || new Date();
    return date.getFullYear() + '-' + U.pad2(date.getMonth() + 1) + '-' +
      U.pad2(date.getDate());
  }
  ScreenTime.data = function () { return WBP.storage.get('screen-time', {}); };
  ScreenTime.record = function (appId, seconds, date) {
    if (!appId || seconds <= 0) return;
    var data = ScreenTime.data();
    var key = todayKey(date);
    if (!data[key]) data[key] = { apps: {}, pickups: 0, unlocks: 0 };
    data[key].apps[appId] = (data[key].apps[appId] || 0) + Math.round(seconds);
    var keys = Object.keys(data).sort();
    while (keys.length > 30) {
      delete data[keys.shift()];
    }
    WBP.storage.set('screen-time', data);
  };
  ScreenTime.recordPickup = function () {
    var data = ScreenTime.data();
    var key = todayKey();
    if (!data[key]) data[key] = { apps: {}, pickups: 0, unlocks: 0 };
    data[key].pickups++;
    data[key].unlocks++;
    WBP.storage.set('screen-time', data);
  };
  ScreenTime.flush = function () {
    if (ScreenTime.currentApp && ScreenTime.since) {
      ScreenTime.record(ScreenTime.currentApp,
        (Date.now() - ScreenTime.since) / 1000);
    }
    ScreenTime.currentApp = null;
    ScreenTime.since = null;
  };
  ScreenTime.report = function (date) {
    var key = todayKey(date);
    var day = ScreenTime.data()[key] || { apps: {}, pickups: 0, unlocks: 0 };
    var apps = Object.keys(day.apps).map(function (appId) {
      var app = WBP.registry.get(appId);
      return {
        appId: appId, name: app ? app.name : appId,
        category: app ? app.category : 'Utilities',
        seconds: day.apps[appId]
      };
    }).sort(function (a, b) { return b.seconds - a.seconds; });
    var total = apps.reduce(function (sum, a) { return sum + a.seconds; }, 0);
    var byCategory = {};
    apps.forEach(function (a) {
      byCategory[a.category] = (byCategory[a.category] || 0) + a.seconds;
    });
    return {
      date: key, totalSeconds: total, apps: apps, byCategory: byCategory,
      pickups: day.pickups, unlocks: day.unlocks,
      firstPickup: day.pickups ? '07:12（示意）' : null
    };
  };
  ScreenTime.weekly = function () {
    var out = [];
    for (var i = 6; i >= 0; i--) {
      var date = U.addDays(new Date(), -i);
      var report = ScreenTime.report(date);
      out.push({
        date: report.date, label: U.weekdayShort(date),
        totalSeconds: report.totalSeconds
      });
    }
    return out;
  };
  ScreenTime.limitFor = function (appId) {
    return WBP.storage.get('app-limits', {})[appId] || null;
  };
  ScreenTime.setLimit = function (appId, minutes) {
    var limits = WBP.storage.get('app-limits', {});
    if (!minutes) delete limits[appId];
    else limits[appId] = minutes;
    WBP.storage.set('app-limits', limits);
  };
  ScreenTime.overLimit = function () {
    var report = ScreenTime.report();
    return report.apps.filter(function (a) {
      var limit = ScreenTime.limitFor(a.appId);
      return limit && a.seconds > limit * 60;
    });
  };
  WBP.bus.on('app:opened', function (data) {
    ScreenTime.flush();
    ScreenTime.currentApp = data && data.id;
    ScreenTime.since = Date.now();
  });
  WBP.bus.on('home', function () { ScreenTime.flush(); });
  WBP.bus.on('lock', function () { ScreenTime.flush(); });
  WBP.bus.on('unlock', function () { ScreenTime.recordPickup(); });

  WBP.openScreenTime = function () {
    if (!WBP._panelLayer) return;
    WBP.closePanels();
    ScreenTime.flush();
    var panel = el('div', 'wbp-screentime-panel');
    panel.appendChild(el('div', 'wbp-panel-title', '螢幕使用時間'));
    panel.appendChild(el('div', 'wbp-muted-note',
      '本機統計 App 使用時間；首次拿起時間為示意。'));
    var report = ScreenTime.report();
    var stats = el('div', 'wbp-stat-row');
    stats.appendChild(WBP.ui.stat('今日總計',
      Math.floor(report.totalSeconds / 3600) + ' 小時 ' +
      Math.floor(report.totalSeconds % 3600 / 60) + ' 分'));
    stats.appendChild(WBP.ui.stat('拿起次數', String(report.pickups)));
    stats.appendChild(WBP.ui.stat('解鎖次數', String(report.unlocks)));
    panel.appendChild(stats);
    var weekly = ScreenTime.weekly();
    var maxSeconds = Math.max.apply(null, weekly.map(function (d) {
      return d.totalSeconds;
    }).concat([60]));
    var bars = el('div', 'wbp-screentime-bars');
    weekly.forEach(function (day) {
      var column = el('div', 'wbp-screentime-column');
      var bar = el('div', 'wbp-screentime-bar');
      bar.style.height = Math.max(4, day.totalSeconds / maxSeconds * 110) + 'px';
      bar.title = day.date + ' · ' + U.formatDuration(day.totalSeconds);
      column.appendChild(bar);
      column.appendChild(el('span', 'wbp-screentime-day', day.label));
      bars.appendChild(column);
    });
    panel.appendChild(bars);
    panel.appendChild(el('h3', 'wbp-section-title', 'App 使用排行'));
    if (!report.apps.length) {
      panel.appendChild(WBP.ui.emptyState('◷', '尚無使用紀錄', '開啟 App 後會開始統計。'));
    }
    report.apps.slice(0, 12).forEach(function (app) {
      var limit = ScreenTime.limitFor(app.appId);
      panel.appendChild(WBP.ui.row(app.name,
        U.formatDuration(app.seconds) + (limit ? ' / 上限 ' + limit + ' 分' : '')));
    });
    var over = ScreenTime.overLimit();
    if (over.length) {
      panel.appendChild(el('div', 'wbp-screentime-warning',
        '⚠ 已超過限額：' + over.map(function (a) { return a.name; }).join('、')));
    }
    panel.appendChild(WBP.ui.button('關閉', function () { WBP.closePanels(); }));
    var overlay = el('div', 'wbp-panel-overlay open wbp-panel-center');
    overlay.appendChild(panel);
    on(overlay, 'click', function (e) { if (e.target === overlay) WBP.closePanels(); });
    WBP._panelLayer.appendChild(overlay);
    WBP._openPanel = overlay;
  };
})(typeof window !== 'undefined' ? window : globalThis);

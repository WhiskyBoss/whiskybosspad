/* WhiskyBossPad — core-widgets.js
   Home-screen widgets and battery state.
   Copyright © 2026 WhiskyBoss. All Rights Reserved.
   Fingerprint: WHISKYBOSSPAD-1003-152369230D615122 */
'use strict';

(function (global) {
  var WBP = global.WBP || (global.WBP = {});
  var U = WBP.Utils;
  var el = function () { return WBP.ui.el.apply(null, arguments); };

  function batteryState() {
    var saved = WBP.storage.get('battery', null);
    if (!saved) {
      saved = { level: 82, cycles: 214, lastTick: Date.now() };
      WBP.storage.set('battery', saved);
    }
    return saved;
  }
  WBP.battery = function () {
    var s = batteryState();
    return {
      level: Math.round(s.level), cycles: s.cycles,
      health: U ? U.batteryHealth(s.cycles) : 97,
      charging: !!WBP.settings.get('charging'),
      saver: !!WBP.settings.get('batterySaver'), simulated: true
    };
  };
  WBP.tickBattery = function (minutes, screenOn) {
    var s = batteryState();
    var result = U.batteryModel(s, minutes || 1, {
      charging: WBP.settings.get('charging'),
      chargeLimit: WBP.settings.get('chargeLimit'),
      screenOn: screenOn !== false,
      brightness: WBP.settings.get('brightness'),
      flashlight: WBP.settings.get('flashlight'),
      batterySaver: WBP.settings.get('batterySaver'),
      airplane: WBP.settings.get('airplane'),
      appCategory: WBP._wm && WBP._wm.activeAppCategory ? WBP._wm.activeAppCategory() : null
    });
    s.level = result.level;
    s.lastTick = Date.now();
    WBP.storage.set('battery', s);
    WBP.bus.emit('battery:change', WBP.battery());
    if (result.low && !result.charging && !s._lowWarned) {
      s._lowWarned = true;
      WBP.storage.set('battery', s);
      WBP.notify('電池電量低', '目前電量 ' + Math.round(s.level) + '%（模擬）。', { appId: 'settings' });
    }
    if (result.level > 25 && s._lowWarned) {
      s._lowWarned = false;
      WBP.storage.set('battery', s);
    }
    return WBP.battery();
  };

  var Logic = WBP.WidgetLogic = {};
  Logic.dataFor = function (type, now) {
    now = now || new Date();
    var weather = U.weatherFor('Taipei', now);
    var battery = WBP.battery();
    var holidays = WBP.Data ? WBP.Data.holidaysOn(now.getMonth() + 1, now.getDate(), WBP.settings.get('region')) : [];
    var usage = WBP.fs.usage();
    var unread = WBP.notifications.unread();
    var recents = WBP.recents();
    switch (type) {
      case 'clock':
        return { title: U.formatTime(now, WBP.settings.get('clock24h')),
          value: U.weekdayZh(now), sub: U.formatDateZh(now), glyph: '◷' };
      case 'weather':
        return { title: '台北 ' + weather.current + '°', value: weather.condition.label,
          sub: '最高 ' + weather.high + '° · 最低 ' + weather.low + '° · 模擬資料',
          glyph: weather.condition.glyph };
      case 'calendar':
        return { title: String(now.getDate()), value: U.weekdayZh(now),
          sub: holidays.length ? holidays.map(function (h) { return h.name; }).join('、') : '今天沒有節日',
          glyph: '▦' };
      case 'battery':
        return { title: battery.level + '%', value: battery.charging ? '充電中' : '電池',
          sub: '健康度 ' + battery.health + '% · 模擬', glyph: '▭', ratio: battery.level / 100 };
      case 'worldclock': {
        var cities = ['Tokyo', 'London', 'New York'];
        return { title: '世界時鐘', value: cities.map(function (name) {
            var city = WBP.Data.cityByName(name);
            return name + ' ' + U.formatTime(U.timeInOffset(now, city.tzOffset), true);
          }).join(' · '), sub: '示意時區', glyph: '◎' };
      }
      case 'photos':
        return { title: '精選照片', value: '回憶', sub: '示意照片圖庫', glyph: '❀' };
      case 'music':
        return { title: '正在播放', value: 'WhiskyBoss Radio', sub: '示意播放清單', glyph: '♪' };
      case 'notes': {
        var notes = WBP.fs.list('/Documents/Notes');
        return { title: '備忘錄', value: notes.length + ' 則筆記',
          sub: notes.length ? notes[0].name : '尚無筆記', glyph: '✎' };
      }
      case 'reminders':
        return { title: '提醒事項', value: unread + ' 則未讀通知', sub: '點按查看通知中心', glyph: '☑' };
      case 'stocks':
        return { title: '股市', value: '自選股（示意）', sub: '非投資建議', glyph: '↗' };
      case 'health': {
        var rand = WBP.rng('health:' + now.toDateString());
        return { title: U.formatNumber(rand.int(3200, 11800)) + ' 步', value: '今日活動',
          sub: '心率 ' + rand.int(58, 92) + ' bpm · 示意', glyph: '♥' };
      }
      case 'files':
        return { title: '檔案', value: usage.files + ' 個檔案',
          sub: U.formatBytes(usage.bytes) + ' 已使用', glyph: '▤' };
      case 'mail':
        return { title: '郵件', value: unread + ' 封未讀', sub: '示意信箱', glyph: '✉' };
      case 'messages':
        return { title: '訊息', value: '最近對話', sub: '示意訊息', glyph: '💬' };
      case 'maps':
        return { title: '地圖', value: '台北市', sub: '附近地點（示意）', glyph: '⌖' };
      case 'podcasts':
        return { title: 'Podcasts', value: '最新節目', sub: '示意節目清單', glyph: '🎙' };
      case 'books':
        return { title: '圖書', value: '繼續閱讀', sub: '閱讀進度（示意）', glyph: '▦' };
      case 'wallet':
        return { title: '錢包', value: 'NT$ 12,480', sub: '示意餘額', glyph: '▤' };
      case 'timer':
        return { title: '計時器', value: '10:00', sub: '點按開始倒數', glyph: '◷' };
      case 'alarm':
        return { title: '鬧鐘', value: '07:00', sub: '明天 · 示意', glyph: '⏰' };
      case 'sun': {
        var sun = U.sunTimesApprox(now, 25.03);
        return { title: '日出日落', value: '日落 ' + Math.floor(sun.sunset) + ':' +
            U.pad2(Math.round((sun.sunset % 1) * 60)),
          sub: '日照 ' + U.roundTo(sun.dayLength, 1) + ' 小時 · 模擬', glyph: '☀' };
      }
      case 'moon': {
        var moon = U.moonPhase(now);
        return { title: moon.name, value: Math.round(moon.illumination * 100) + '% 照亮',
          sub: '月齡 ' + U.roundTo(moon.age, 1) + ' 天 · 模擬', glyph: '☾' };
      }
      case 'airquality': {
        var aqi = WBP.rng('aqi:' + now.toDateString()).int(28, 132);
        return { title: 'AQI ' + aqi, value: aqi <= 50 ? '良好' : (aqi <= 100 ? '普通' : '對敏感族群不健康'),
          sub: '模擬資料', glyph: '≋' };
      }
      case 'uv':
        return { title: 'UV ' + weather.uvIndex, value: weather.uvIndex >= 6 ? '注意防曬' : '紫外線',
          sub: '模擬資料', glyph: '☀' };
      case 'storage':
        return { title: U.formatBytes(usage.bytes), value: '儲存空間',
          sub: usage.files + ' 個檔案 · ' + usage.dirs + ' 個資料夾', glyph: '▭' };
      case 'screentime': {
        var mins = WBP.rng('screen:' + now.toDateString()).int(95, 420);
        return { title: Math.floor(mins / 60) + ' 小時 ' + (mins % 60) + ' 分',
          value: '螢幕使用時間', sub: '示意統計', glyph: '◷' };
      }
      case 'focus': {
        var focus = WBP.Data.focusById(WBP.settings.get('focusMode'));
        return { title: focus.name, value: '專注模式',
          sub: focus.silenceNotifications ? '通知已靜音' : '通知正常', glyph: '☾' };
      }
      case 'shortcuts':
        return { title: '捷徑', value: '快速動作', sub: '自動化流程', glyph: '⬢' };
      case 'translate':
        return { title: '翻譯', value: '你好 → Hello', sub: '示意翻譯', glyph: '文' };
      case 'calculator':
        return { title: '計算機', value: '0', sub: '快速計算', glyph: '±' };
      case 'compass':
        return { title: '指南針', value: '北 0°', sub: '示意方位', glyph: '🧭' };
      case 'voice':
        return { title: '語音備忘錄', value: '點按錄音', sub: '示意錄音', glyph: '●' };
      case 'news':
        return { title: '新聞', value: '今日頭條', sub: '示意新聞', glyph: '☰' };
      case 'sports':
        return { title: '運動', value: '賽事比分', sub: '示意比分', glyph: '⚾' };
      case 'travel':
        return { title: '旅行', value: '下一趟行程', sub: '示意行程', glyph: '✈' };
      case 'countdown': {
        var newYear = new Date(now.getFullYear() + 1, 0, 1);
        var days = Math.ceil((newYear - now) / 86400000);
        return { title: days + ' 天', value: '距離新年', sub: '倒數日', glyph: '◷' };
      }
      default:
        return { title: type, value: '小工具', sub: '示意資料', glyph: '▦',
          recents: recents.length };
    }
  };
  Logic.sets = {
    default: ['clock', 'weather', 'calendar', 'battery'],
    minimal: ['clock', 'battery'],
    info: ['weather', 'calendar', 'health', 'storage'],
    none: []
  };
  Logic.appForType = {
    clock: 'clock', weather: 'weather', calendar: 'calendar', battery: 'settings',
    worldclock: 'clock', photos: 'photos', music: 'music', notes: 'notes',
    stocks: 'stocks', health: 'health', files: 'files', mail: 'mail',
    messages: 'messages', maps: 'maps', podcasts: 'podcasts', books: 'books',
    wallet: 'wallet', timer: 'clock', alarm: 'clock', storage: 'settings',
    focus: 'settings', shortcuts: 'shortcuts', translate: 'translate',
    calculator: 'calculator', compass: 'compass', voice: 'voicememos'
  };
  Logic.render = function (type, size) {
    var data = Logic.dataFor(type);
    var card = el('button', 'wbp-widget wbp-widget-' + (size || 'medium') +
      ' wbp-widget-type-' + type);
    card.type = 'button';
    var head = el('div', 'wbp-widget-head');
    head.appendChild(el('span', 'wbp-widget-glyph', data.glyph || '▦'));
    head.appendChild(el('span', 'wbp-widget-title', data.title));
    card.appendChild(head);
    card.appendChild(el('div', 'wbp-widget-value', data.value));
    card.appendChild(el('div', 'wbp-widget-sub', data.sub));
    if (data.ratio !== undefined) card.appendChild(WBP.ui.progress(data.ratio, 'wbp-widget-progress'));
    card.setAttribute('aria-label', data.title + ' ' + data.value);
    WBP.ui.on(card, 'click', function () {
      if (type === 'reminders' && WBP.openNotificationCenter) {
        WBP.openNotificationCenter();
        return;
      }
      var appId = Logic.appForType[type];
      if (appId && WBP.registry.get(appId)) WBP.openApp(appId);
      else WBP.notify(data.title, data.value + '（示意）');
    });
    return card;
  };
  Logic.renderStrip = function () {
    var setName = WBP.settings.get('widgetSet', 'default');
    var types = Logic.sets[setName] || Logic.sets.default;
    var strip = el('div', 'wbp-widget-strip wbp-widget-set-' + setName);
    types.forEach(function (type) { strip.appendChild(Logic.render(type, 'medium')); });
    return strip;
  };
})(typeof window !== 'undefined' ? window : globalThis);

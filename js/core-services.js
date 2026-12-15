/* WhiskyBossPad — core-services.js
   Voice commands, recurrence, network sim, updates, share sheet, file picker.
   Copyright © 2026 WhiskyBoss. All Rights Reserved.
   Fingerprint: WHISKYBOSSPAD-1003-152369230D615122 */
'use strict';

(function (global) {
  var WBP = global.WBP || (global.WBP = {});
  var U = WBP.Utils;
  function el() { return WBP.ui.el.apply(null, arguments); }
  function on(node, event, fn) { return WBP.ui.on(node, event, fn); }

  /* ---------- voice commands (parser + guarded speech APIs) ---------- */
  var Voice = WBP.Voice = {};
  Voice.INTENTS = [
    { id: 'open-app', patterns: [/開啟(.+)/, /打開(.+)/, /open (.+)/i], label: '開啟 App' },
    { id: 'lock', patterns: [/鎖定/, /lock/i], label: '鎖定裝置' },
    { id: 'home', patterns: [/回主畫面/, /主畫面/, /go home/i], label: '回主畫面' },
    { id: 'search', patterns: [/搜尋(.+)/, /search (.+)/i], label: '搜尋' },
    { id: 'flashlight-on', patterns: [/開手電筒/, /flashlight on/i], label: '開手電筒' },
    { id: 'flashlight-off', patterns: [/關手電筒/, /flashlight off/i], label: '關手電筒' },
    { id: 'dark-on', patterns: [/深色模式/, /dark mode/i], label: '深色模式' },
    { id: 'light-on', patterns: [/淺色模式/, /light mode/i], label: '淺色模式' },
    { id: 'brightness-up', patterns: [/調亮/, /brightness up/i], label: '調亮螢幕' },
    { id: 'brightness-down', patterns: [/調暗/, /brightness down/i], label: '調暗螢幕' },
    { id: 'volume-up', patterns: [/大聲一點/, /volume up/i], label: '提高音量' },
    { id: 'volume-down', patterns: [/小聲一點/, /volume down/i], label: '降低音量' },
    { id: 'battery', patterns: [/電池/, /電量/, /battery/i], label: '查詢電量' },
    { id: 'time', patterns: [/幾點/, /現在時間/, /what time/i], label: '查詢時間' },
    { id: 'weather', patterns: [/天氣/, /weather/i], label: '查詢天氣' },
    { id: 'control-center', patterns: [/控制中心/, /control center/i], label: '控制中心' },
    { id: 'notifications', patterns: [/通知/, /notifications/i], label: '通知中心' },
    { id: 'split', patterns: [/分割畫面/, /split view/i], label: '分割畫面' }
  ];
  Voice.parse = function (utterance) {
    var text = String(utterance || '').trim();
    for (var i = 0; i < Voice.INTENTS.length; i++) {
      var intent = Voice.INTENTS[i];
      for (var j = 0; j < intent.patterns.length; j++) {
        var match = text.match(intent.patterns[j]);
        if (match) {
          return { intent: intent.id, label: intent.label,
            argument: match[1] ? match[1].trim() : null, utterance: text };
        }
      }
    }
    return { intent: 'unknown', label: '無法辨識', argument: null, utterance: text };
  };
  Voice.findApp = function (name) {
    if (!name) return null;
    var syn = (WBP.Data && WBP.Data.SEARCH_SYNONYMS) || {};
    if (syn[name.toLowerCase()] && WBP.registry.get(syn[name.toLowerCase()])) {
      return WBP.registry.get(syn[name.toLowerCase()]);
    }
    var best = null, bestScore = 0;
    WBP.registry.list({ includeHidden: true }).forEach(function (app) {
      var score = Math.max(U.fuzzyScore(name, app.name), U.fuzzyScore(name, app.id));
      if (score > bestScore) { bestScore = score; best = app; }
    });
    return bestScore >= 45 ? best : null;
  };
  Voice.execute = function (utterance) {
    var parsed = Voice.parse(utterance);
    var response = '';
    switch (parsed.intent) {
      case 'open-app': {
        var app = Voice.findApp(parsed.argument);
        if (app) { WBP.openApp(app.id); response = '正在開啟' + app.name + '。'; }
        else response = '找不到「' + parsed.argument + '」。';
        break;
      }
      case 'lock': WBP.lock(); response = '已鎖定。'; break;
      case 'home': WBP.goHome(); response = '回到主畫面。'; break;
      case 'search': {
        var results = WBP.Search.query(parsed.argument || '', 1);
        if (results.length && WBP.registry.get(results[0].appId)) {
          WBP.openApp(results[0].appId);
          response = '找到「' + results[0].title + '」。';
        } else response = '沒有搜尋結果。';
        break;
      }
      case 'flashlight-on': WBP.settings.set('flashlight', true); response = '手電筒已開啟。'; break;
      case 'flashlight-off': WBP.settings.set('flashlight', false); response = '手電筒已關閉。'; break;
      case 'dark-on': WBP.settings.set('theme', 'dark'); response = '已切換深色模式。'; break;
      case 'light-on': WBP.settings.set('theme', 'light'); response = '已切換淺色模式。'; break;
      case 'brightness-up':
        WBP.settings.set('brightness', U.clamp(WBP.settings.get('brightness') + 0.15, 0.25, 1));
        response = '亮度已提高。'; break;
      case 'brightness-down':
        WBP.settings.set('brightness', U.clamp(WBP.settings.get('brightness') - 0.15, 0.25, 1));
        response = '亮度已降低。'; break;
      case 'volume-up':
        WBP.settings.set('volume', U.clamp(WBP.settings.get('volume') + 0.15, 0, 1));
        response = '音量已提高。'; break;
      case 'volume-down':
        WBP.settings.set('volume', U.clamp(WBP.settings.get('volume') - 0.15, 0, 1));
        response = '音量已降低。'; break;
      case 'battery': {
        var b = WBP.battery();
        response = '電量 ' + b.level + '%（模擬）。'; break;
      }
      case 'time':
        response = '現在是 ' + U.formatTime(new Date(), WBP.settings.get('clock24h')) + '。';
        break;
      case 'weather': {
        var w = U.weatherFor('Taipei');
        response = '台北' + w.condition.label + '，' + w.current + ' 度（模擬資料）。';
        break;
      }
      case 'control-center':
        if (WBP.openControlCenter) WBP.openControlCenter();
        response = '控制中心。'; break;
      case 'notifications':
        if (WBP.openNotificationCenter) WBP.openNotificationCenter();
        response = '通知中心。'; break;
      case 'split':
        if (WBP.openSplitPicker) WBP.openSplitPicker();
        response = '選擇要並排開啟的 App。'; break;
      default:
        response = '我還不會「' + parsed.utterance + '」，試試「開啟設定」或「現在幾點」。';
    }
    WBP.bus.emit('voice:command', { parsed: parsed, response: response });
    return { parsed: parsed, response: response };
  };
  Voice.speak = function (text) {
    if (typeof window === 'undefined' || !window.speechSynthesis) return false;
    try {
      var utterance = new window.SpeechSynthesisUtterance(String(text));
      utterance.lang = WBP.settings.get('language') === 'en' ? 'en-US' : 'zh-TW';
      utterance.volume = WBP.settings.get('volume');
      window.speechSynthesis.speak(utterance);
      return true;
    } catch (e) { return false; }
  };
  Voice.listen = function (onResult, onError) {
    if (typeof window === 'undefined') return false;
    var Ctor = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!Ctor) return false;
    try {
      var recognition = new Ctor();
      recognition.lang = WBP.settings.get('language') === 'en' ? 'en-US' : 'zh-TW';
      recognition.interimResults = false;
      recognition.onresult = function (event) {
        var transcript = event.results[0][0].transcript;
        if (onResult) onResult(transcript);
      };
      recognition.onerror = function (event) { if (onError) onError(event.error); };
      recognition.start();
      return true;
    } catch (e) { return false; }
  };
  WBP.openVoiceAssistant = function () {
    if (!WBP._panelLayer) return;
    WBP.closePanels();
    var panel = el('div', 'wbp-voice-panel');
    panel.appendChild(el('div', 'wbp-panel-title', '語音助理（示意）'));
    panel.appendChild(el('div', 'wbp-muted-note',
      '輸入或說出指令，例如「開啟設定」「現在幾點」「調亮」。'));
    var input = WBP.ui.input('輸入指令…', '');
    panel.appendChild(input);
    var responseBox = el('div', 'wbp-voice-response', '有什麼可以幫你？');
    panel.appendChild(responseBox);
    function run(text) {
      var result = Voice.execute(text);
      responseBox.textContent = result.response;
      if (WBP.settings.get('sounds')) Voice.speak(result.response);
    }
    var actions = el('div', 'wbp-cc-actions');
    actions.appendChild(WBP.ui.button('執行', function () { run(input.value); },
      'wbp-btn-primary'));
    actions.appendChild(WBP.ui.button('🎙 說話', function () {
      var started = Voice.listen(function (transcript) {
        input.value = transcript;
        run(transcript);
      }, function () {
        responseBox.textContent = '語音辨識無法使用，請改用輸入。';
      });
      if (!started) responseBox.textContent = '此瀏覽器不支援語音辨識，請改用輸入。';
      else responseBox.textContent = '聆聽中…';
    }));
    panel.appendChild(actions);
    var examples = el('div', 'wbp-chip-row');
    ['開啟設定', '現在幾點', '電池電量', '今天天氣', '開啟深色模式', '搜尋備忘錄']
      .forEach(function (example) {
        examples.appendChild(WBP.ui.chip(example, function () {
          input.value = example;
          run(example);
        }));
      });
    panel.appendChild(examples);
    var overlay = el('div', 'wbp-panel-overlay open wbp-panel-center');
    overlay.appendChild(panel);
    on(overlay, 'click', function (e) { if (e.target === overlay) WBP.closePanels(); });
    WBP._panelLayer.appendChild(overlay);
    WBP._openPanel = overlay;
  };

  /* ---------- calendar recurrence engine ---------- */
  var Recurrence = WBP.Recurrence = {};
  Recurrence.expand = function (event, rangeStart, rangeEnd) {
    var out = [];
    var start = new Date(event.start);
    var duration = (event.end || event.start) - event.start;
    var rule = event.rule || { freq: 'none' };
    var cursor = new Date(start);
    var guard = 0;
    while (cursor <= rangeEnd && guard < 1000) {
      guard++;
      if (cursor >= rangeStart) {
        out.push({
          title: event.title, start: cursor.getTime(),
          end: cursor.getTime() + duration, recurring: rule.freq !== 'none'
        });
      }
      if (rule.freq === 'none') break;
      if (rule.count && out.length >= rule.count) break;
      if (rule.until && cursor.getTime() > rule.until) break;
      var interval = rule.interval || 1;
      if (rule.freq === 'daily') cursor = U.addDays(cursor, interval);
      else if (rule.freq === 'weekly') cursor = U.addDays(cursor, 7 * interval);
      else if (rule.freq === 'monthly') {
        cursor = new Date(cursor);
        cursor.setMonth(cursor.getMonth() + interval);
      } else if (rule.freq === 'yearly') {
        cursor = new Date(cursor);
        cursor.setFullYear(cursor.getFullYear() + interval);
      } else break;
    }
    return out;
  };
  Recurrence.conflicts = function (events) {
    var sorted = events.slice().sort(function (a, b) { return a.start - b.start; });
    var pairs = [];
    for (var i = 0; i < sorted.length; i++) {
      for (var j = i + 1; j < sorted.length; j++) {
        if (sorted[j].start < sorted[i].end) pairs.push([sorted[i], sorted[j]]);
        else break;
      }
    }
    return pairs;
  };
  Recurrence.freeSlots = function (events, dayStart, dayEnd, minMinutes) {
    var busy = events
      .filter(function (e) { return e.end > dayStart && e.start < dayEnd; })
      .map(function (e) {
        return { start: Math.max(e.start, dayStart), end: Math.min(e.end, dayEnd) };
      })
      .sort(function (a, b) { return a.start - b.start; });
    var slots = [], cursor = dayStart;
    busy.forEach(function (block) {
      if (block.start - cursor >= (minMinutes || 30) * 60000) {
        slots.push({ start: cursor, end: block.start,
          minutes: Math.round((block.start - cursor) / 60000) });
      }
      cursor = Math.max(cursor, block.end);
    });
    if (dayEnd - cursor >= (minMinutes || 30) * 60000) {
      slots.push({ start: cursor, end: dayEnd,
        minutes: Math.round((dayEnd - cursor) / 60000) });
    }
    return slots;
  };
  Recurrence.describe = function (rule) {
    if (!rule || rule.freq === 'none') return '不重複';
    var labels = { daily: '每天', weekly: '每週', monthly: '每月', yearly: '每年' };
    var text = labels[rule.freq] || rule.freq;
    if (rule.interval && rule.interval > 1) text += '（每 ' + rule.interval + ' 次）';
    if (rule.count) text += '，共 ' + rule.count + ' 次';
    return text;
  };

  /* ---------- network simulation ---------- */
  var Network = WBP.Network = {};
  var SSID_PARTS = ['WhiskyBoss', 'Home', 'Office', 'Cafe', 'Studio', 'Guest', 'Lab',
    'Library', 'Hotel', 'Airport', 'Campus', 'Family', 'Workshop', 'Garden'];
  Network.scanWifi = function (seed) {
    var rand = WBP.rng('wifi:' + (seed || new Date().toDateString()));
    var networks = [];
    for (var i = 0; i < 14; i++) {
      networks.push({
        ssid: rand.pick(SSID_PARTS) + '-' + rand.int(2, 99) + (rand.chance(0.4) ? '-5G' : ''),
        signal: rand.int(18, 98),
        secured: rand.chance(0.8),
        band: rand.chance(0.55) ? '5 GHz' : '2.4 GHz',
        channel: rand.pick([1, 6, 11, 36, 44, 149, 157])
      });
    }
    return networks.sort(function (a, b) { return b.signal - a.signal; });
  };
  Network.bluetoothDevices = function (seed) {
    var rand = WBP.rng('bt:' + (seed || 'default'));
    var kinds = [
      { kind: '耳機', glyph: '🎧' }, { kind: '鍵盤', glyph: '⌨' },
      { kind: '滑鼠', glyph: '🖱' }, { kind: '喇叭', glyph: '🔊' },
      { kind: '手錶', glyph: '⌚' }, { kind: '觸控筆', glyph: '✎' },
      { kind: '手把', glyph: '🎮' }, { kind: '印表機', glyph: '🖨' }
    ];
    return kinds.map(function (entry, i) {
      return {
        id: 'bt-' + i, name: 'WhiskyBoss ' + entry.kind, kind: entry.kind,
        glyph: entry.glyph, battery: rand.int(15, 100),
        connected: i < 2, signal: rand.int(40, 99)
      };
    });
  };
  Network.status = function () {
    var s = WBP.settings.get();
    return {
      airplane: !!s.airplane,
      wifi: !!s.wifi && !s.airplane,
      ssid: s.wifi && !s.airplane ? (WBP.storage.get('wifiSsid', 'WhiskyBoss-5G')) : null,
      bluetooth: !!s.bluetooth && !s.airplane,
      cellular: !!s.cellularData && !s.airplane,
      vpn: !!s.vpn, hotspot: !!s.hotspot, simulated: true
    };
  };
  Network.connectWifi = function (ssid) {
    WBP.storage.set('wifiSsid', ssid);
    WBP.settings.set('wifi', true);
    WBP.settings.set('airplane', false);
    WBP.refreshStatusBar();
    WBP.notify('Wi-Fi 已連接', ssid + '（模擬）');
    return Network.status();
  };

  /* ---------- software update (simulated) ---------- */
  var Update = WBP.Update = { state: 'idle', progress: 0 };
  Update.check = function () {
    var latest = WBP.Data.CHANGELOG[WBP.Data.CHANGELOG.length - 1];
    var available = U.compareSemver(latest.version, WBP.VERSION) > 0;
    Update.state = available ? 'available' : 'up-to-date';
    return {
      available: available, current: WBP.VERSION,
      latest: latest.version, changes: latest.changes, simulated: true
    };
  };
  Update.install = function (onProgress, onDone) {
    var info = Update.check();
    if (!info.available) {
      if (onDone) onDone(info);
      return false;
    }
    Update.state = 'downloading';
    Update.progress = 0;
    var timer = setInterval(function () {
      Update.progress = Math.min(100, Update.progress + 9);
      if (onProgress) onProgress(Update.progress);
      if (Update.progress >= 100) {
        clearInterval(timer);
        Update.state = 'installed';
        WBP.storage.set('installedVersion', info.latest);
        WBP.notify('軟體更新完成', '已更新至 ' + info.latest + '（模擬）。');
        if (onDone) onDone(info);
      }
    }, 120);
    return true;
  };

  /* ---------- share sheet + file picker ---------- */
  WBP.openShareSheet = function (payload) {
    payload = payload || {};
    if (!WBP._panelLayer) return;
    WBP.closePanels();
    var panel = el('div', 'wbp-share-sheet');
    panel.appendChild(el('div', 'wbp-panel-title', '分享'));
    panel.appendChild(WBP.ui.card(payload.title || '分享內容',
      payload.text || payload.url || ''));
    var targets = [
      ['💬', '訊息', 'messages'], ['✉', '郵件', 'mail'],
      ['✎', '備忘錄', 'notes'], ['▤', '檔案', 'files'],
      ['🛍️', 'App Store', 'store']
    ];
    var grid = el('div', 'wbp-share-grid');
    targets.forEach(function (target) {
      var btn = el('button', 'wbp-share-target');
      btn.type = 'button';
      btn.appendChild(el('span', 'wbp-share-glyph', target[0]));
      btn.appendChild(el('span', 'wbp-share-label', target[1]));
      on(btn, 'click', function () {
        WBP.closePanels();
        if (WBP.registry.get(target[2])) {
          WBP.openApp(target[2], { shared: payload });
        } else {
          WBP.notify('分享', '已分享至' + target[1] + '（示意）。');
        }
      });
      grid.appendChild(btn);
    });
    panel.appendChild(grid);
    var actions = el('div', 'wbp-cc-actions');
    actions.appendChild(WBP.ui.button('複製文字', function () {
      var text = payload.text || payload.url || payload.title || '';
      if (typeof navigator !== 'undefined' && navigator.clipboard) {
        navigator.clipboard.writeText(text);
      }
      WBP.notify('已複製', U.truncate(text, 60));
      WBP.closePanels();
    }));
    actions.appendChild(WBP.ui.button('取消', function () { WBP.closePanels(); }));
    panel.appendChild(actions);
    var overlay = el('div', 'wbp-panel-overlay open wbp-panel-center');
    overlay.appendChild(panel);
    on(overlay, 'click', function (e) { if (e.target === overlay) WBP.closePanels(); });
    WBP._panelLayer.appendChild(overlay);
    WBP._openPanel = overlay;
  };
  WBP.openFilePicker = function (options, onPick) {
    options = options || {};
    if (!WBP._panelLayer) return;
    WBP.closePanels();
    var panel = el('div', 'wbp-file-picker');
    panel.appendChild(el('div', 'wbp-panel-title', options.title || '選擇檔案'));
    var pathLabel = el('div', 'wbp-muted-note', '/');
    panel.appendChild(pathLabel);
    var list = el('div', 'wbp-file-picker-list');
    panel.appendChild(list);
    function render(path) {
      pathLabel.textContent = path;
      WBP.ui.clear(list);
      if (path !== '/') {
        list.appendChild(WBP.ui.row('← 上一層', '', function () {
          var parent = path.split('/').slice(0, -1).join('/') || '/';
          render(parent);
        }));
      }
      WBP.fs.list(path).forEach(function (entry) {
        list.appendChild(WBP.ui.row(
          (entry.type === 'dir' ? '📁 ' : '📄 ') + entry.name,
          entry.type === 'dir' ? entry.path : U.formatBytes(entry.size),
          function () {
            if (entry.type === 'dir') render(entry.path);
            else {
              WBP.closePanels();
              if (onPick) onPick(entry.path, WBP.fs.readFile(entry.path));
            }
          }));
      });
    }
    render(options.startPath || '/Documents');
    panel.appendChild(WBP.ui.button('取消', function () { WBP.closePanels(); }));
    var overlay = el('div', 'wbp-panel-overlay open wbp-panel-center');
    overlay.appendChild(panel);
    on(overlay, 'click', function (e) { if (e.target === overlay) WBP.closePanels(); });
    WBP._panelLayer.appendChild(overlay);
    WBP._openPanel = overlay;
  };

  /* ---------- settings panes for services ---------- */
  var Services = WBP.Services = {};
  Services.panes = [
    { id: 'network', label: 'Wi-Fi 與藍牙', glyph: '≋' },
    { id: 'update', label: '軟體更新', glyph: '⟳' },
    { id: 'voice', label: '語音助理', glyph: '🎙' }
  ];
  Services.render = function (paneId, rerender) {
    if (paneId === 'network') return networkPane(rerender);
    if (paneId === 'update') return updatePane(rerender);
    if (paneId === 'voice') return voicePane(rerender);
    return null;
  };
  function networkPane(rerender) {
    var wrap = el('div', 'wbp-settings-pane');
    wrap.appendChild(el('h2', 'wbp-app-heading', 'Wi-Fi 與藍牙'));
    wrap.appendChild(el('div', 'wbp-muted-note', '網路與裝置皆為模擬（示意）。'));
    var status = Network.status();
    wrap.appendChild(WBP.ui.row('目前 Wi-Fi', status.ssid || '未連接'));
    wrap.appendChild(el('h3', 'wbp-section-title', '可用網路'));
    Network.scanWifi().forEach(function (network) {
      wrap.appendChild(WBP.ui.row(
        (network.secured ? '🔒 ' : '') + network.ssid,
        network.band + ' · 訊號 ' + network.signal + '%',
        function () {
          Network.connectWifi(network.ssid);
          rerender({});
        }));
    });
    wrap.appendChild(el('h3', 'wbp-section-title', '藍牙裝置'));
    Network.bluetoothDevices().forEach(function (device) {
      wrap.appendChild(WBP.ui.row(device.glyph + ' ' + device.name,
        (device.connected ? '已連接 · ' : '') + '電池 ' + device.battery + '%'));
    });
    return wrap;
  }
  function updatePane(rerender) {
    var wrap = el('div', 'wbp-settings-pane');
    wrap.appendChild(el('h2', 'wbp-app-heading', '軟體更新'));
    wrap.appendChild(el('div', 'wbp-muted-note', '更新流程為模擬（示意）。'));
    var info = Update.check();
    wrap.appendChild(WBP.ui.row('目前版本', info.current));
    wrap.appendChild(WBP.ui.row('最新版本', info.latest));
    wrap.appendChild(WBP.ui.row('狀態', info.available ? '有可用更新' : '已是最新版本'));
    var changes = WBP.ui.section('更新內容');
    info.changes.forEach(function (change) {
      changes.appendChild(WBP.ui.row(change, ''));
    });
    wrap.appendChild(changes);
    var progress = WBP.ui.progress(0, 'wbp-storage-bar');
    wrap.appendChild(progress);
    if (info.available) {
      wrap.appendChild(WBP.ui.button('下載並安裝（模擬）', function () {
        Update.install(function (pct) { progress.setRatio(pct / 100); },
          function () { rerender({}); });
      }, 'wbp-btn-primary'));
    }
    return wrap;
  }
  function voicePane(rerender) {
    var wrap = el('div', 'wbp-settings-pane');
    wrap.appendChild(el('h2', 'wbp-app-heading', '語音助理'));
    wrap.appendChild(el('div', 'wbp-muted-note',
      '指令解析在本機執行；語音辨識/合成視瀏覽器支援（示意）。'));
    wrap.appendChild(WBP.ui.button('開啟語音助理', function () {
      WBP.openVoiceAssistant();
    }, 'wbp-btn-primary'));
    wrap.appendChild(el('h3', 'wbp-section-title', '支援指令'));
    Voice.INTENTS.forEach(function (intent) {
      wrap.appendChild(WBP.ui.row(intent.label, intent.id));
    });
    return wrap;
  }
})(typeof window !== 'undefined' ? window : globalThis);

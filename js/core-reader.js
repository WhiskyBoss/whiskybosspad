/* WhiskyBossPad — core-reader.js
   RSVP speed reader, bookmarks, built-in dictionary.
   Copyright © 2026 WhiskyBoss. All Rights Reserved.
   Fingerprint: WHISKYBOSSPAD-1003-152369230D615122 */
'use strict';

(function (global) {
  var WBP = global.WBP || (global.WBP = {});
  var U = WBP.Utils;
  function el() { return WBP.ui.el.apply(null, arguments); }
  function on(node, event, fn) { return WBP.ui.on(node, event, fn); }

  /* ---------- RSVP speed reading ---------- */
  var Reader = WBP.Reader = {};
  Reader.tokenize = function (text) {
    var tokens = [];
    String(text || '').split(/\s+/).forEach(function (word) {
      if (!word) return;
      if (/^[\u4e00-\u9fff]+$/.test(word) && word.length > 4) {
        for (var i = 0; i < word.length; i += 2) tokens.push(word.slice(i, i + 2));
      } else tokens.push(word);
    });
    return tokens;
  };
  Reader.createSession = function (text, wpm) {
    var tokens = Reader.tokenize(text);
    var index = 0;
    var playing = false;
    var timer = null;
    var session = {
      tokens: tokens,
      wpm: wpm || 300,
      index: function () { return index; },
      current: function () { return tokens[index] || ''; },
      progress: function () { return tokens.length ? index / tokens.length : 1; },
      next: function () {
        if (index < tokens.length - 1) index++;
        return session.current();
      },
      previous: function () {
        if (index > 0) index--;
        return session.current();
      },
      seek: function (ratio) {
        index = U.clamp(Math.floor(ratio * tokens.length), 0, Math.max(0, tokens.length - 1));
        return session.current();
      },
      intervalMs: function () { return 60000 / session.wpm; },
      estimatedMinutes: function () { return tokens.length / session.wpm; },
      play: function (onToken, onDone) {
        if (playing) return;
        playing = true;
        timer = setInterval(function () {
          if (index >= tokens.length - 1) {
            session.pause();
            if (onDone) onDone();
            return;
          }
          index++;
          if (onToken) onToken(session.current(), session.progress());
        }, session.intervalMs());
      },
      pause: function () {
        playing = false;
        if (timer) clearInterval(timer);
        timer = null;
      },
      isPlaying: function () { return playing; }
    };
    return session;
  };
  Reader.bookmarks = function () { return WBP.storage.get('reader-bookmarks', []); };
  Reader.addBookmark = function (title, position, note) {
    var bookmarks = Reader.bookmarks();
    bookmarks.unshift({
      id: WBP.util.uid('bm'), title: title, position: position,
      note: note || '', time: Date.now()
    });
    WBP.storage.set('reader-bookmarks', bookmarks.slice(0, 50));
    return bookmarks[0];
  };
  Reader.removeBookmark = function (id) {
    WBP.storage.set('reader-bookmarks',
      Reader.bookmarks().filter(function (b) { return b.id !== id; }));
  };

  /* ---------- small built-in dictionary (original glosses) ---------- */
  var DICTIONARY = {
    tablet: '平板電腦；藥片。', whisky: '威士忌，以穀物蒸餾的烈酒。',
    browser: '瀏覽器，用來開啟網頁的程式。', widget: '小工具，顯示摘要資訊的介面元件。',
    gesture: '手勢，以觸控動作操作裝置。', wallpaper: '桌布，主畫面背景圖案。',
    notification: '通知，App 傳送的提醒訊息。', automation: '自動化，依條件自動執行工作。',
    backup: '備份，資料的複本以便還原。', privacy: '隱私，個人資料的保護。',
    battery: '電池，供電裝置。', storage: '儲存空間，存放資料的容量。',
    settings: '設定，調整裝置偏好的地方。', calendar: '行事曆，記錄行程與日期。',
    weather: '天氣，大氣的短期狀態。', compass: '指南針，指示方位的工具。',
    library: '圖書館；資料庫。', archive: '封存；檔案庫。',
    journey: '旅程，長途旅行。', horizon: '地平線；眼界。',
    lantern: '燈籠，照明器具。', meadow: '草地，長滿草的平地。',
    harbor: '港口，船隻停靠處。', summit: '山頂；高峰會。',
    glacier: '冰河，緩慢移動的冰體。', monsoon: '季風，季節性風向變化。',
    orchard: '果園，種植果樹的地方。', canyon: '峽谷，深而窄的山谷。',
    lagoon: '潟湖，近海的淺水湖。', nebula: '星雲，星際氣體與塵埃。'
  };
  Reader.define = function (word) {
    var key = String(word || '').trim().toLowerCase();
    if (DICTIONARY[key]) return { word: key, definition: DICTIONARY[key], found: true };
    var suggestions = Object.keys(DICTIONARY).filter(function (candidate) {
      return U.similarity(key, candidate) > 0.55;
    }).slice(0, 5);
    return { word: key, definition: null, found: false, suggestions: suggestions };
  };
  Reader.dictionaryWords = function () { return Object.keys(DICTIONARY).sort(); };

  /* ---------- reader panel ---------- */
  WBP.openReader = function (initialText) {
    if (!WBP._panelLayer) return;
    WBP.closePanels();
    var panel = el('div', 'wbp-reader-panel');
    panel.appendChild(el('div', 'wbp-panel-title', '快速閱讀'));
    var input = WBP.ui.textarea('貼上要閱讀的文字…',
      initialText || 'WhiskyBossPad 是瀏覽器中的平板作業系統，包含主畫面、小工具、控制中心、分割畫面與 App Store。所有模擬資料皆有標示。', 4);
    panel.appendChild(input);
    var display = el('div', 'wbp-reader-display', '準備開始');
    panel.appendChild(display);
    var progress = WBP.ui.progress(0);
    panel.appendChild(progress);
    var session = null;
    var wpmLabel = el('span', 'wbp-setting-value', '300 wpm');
    var wpmSlider = WBP.ui.slider(120, 900, 300, function (v) {
      wpmLabel.textContent = Math.round(v) + ' wpm';
      if (session) session.wpm = Math.round(v);
    }, 10);
    var wpmRow = el('div', 'wbp-cc-slider-row');
    wpmRow.appendChild(el('span', 'wbp-cc-slider-label', '速度'));
    wpmRow.appendChild(wpmSlider);
    wpmRow.appendChild(wpmLabel);
    panel.appendChild(wpmRow);
    function ensureSession() {
      if (!session) {
        session = Reader.createSession(input.value, 300);
        display.textContent = session.current() || '沒有文字';
      }
      return session;
    }
    var actions = el('div', 'wbp-cc-actions');
    actions.appendChild(WBP.ui.button('▶ 播放', function () {
      var s = ensureSession();
      s.play(function (token, ratio) {
        display.textContent = token;
        progress.setRatio(ratio);
      }, function () {
        display.textContent = '閱讀完成';
        progress.setRatio(1);
      });
    }, 'wbp-btn-primary'));
    actions.appendChild(WBP.ui.button('⏸ 暫停', function () {
      if (session) session.pause();
    }));
    actions.appendChild(WBP.ui.button('↺ 重來', function () {
      if (session) session.pause();
      session = null;
      progress.setRatio(0);
      ensureSession();
    }));
    actions.appendChild(WBP.ui.button('朗讀', function () {
      if (!WBP.Voice.speak(input.value)) {
        WBP.notify('無法朗讀', '此瀏覽器不支援語音合成。');
      }
    }));
    panel.appendChild(actions);
    var dictRow = el('div', 'wbp-cc-slider-row');
    var dictInput = WBP.ui.input('查英文單字（示意辭典）', '');
    dictRow.appendChild(dictInput);
    dictRow.appendChild(WBP.ui.button('查詢', function () {
      var result = Reader.define(dictInput.value);
      display.textContent = result.found
        ? result.word + '：' + result.definition
        : '找不到「' + result.word + '」' +
          (result.suggestions.length ? '，你是指 ' + result.suggestions.join('、') + '？' : '');
    }));
    panel.appendChild(dictRow);
    var overlay = el('div', 'wbp-panel-overlay open wbp-panel-center');
    overlay.appendChild(panel);
    on(overlay, 'click', function (e) {
      if (e.target === overlay) {
        if (session) session.pause();
        WBP.closePanels();
      }
    });
    WBP._panelLayer.appendChild(overlay);
    WBP._openPanel = overlay;
  };
})(typeof window !== 'undefined' ? window : globalThis);

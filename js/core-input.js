/* WhiskyBossPad — core-input.js
   On-screen keyboard, clipboard history, text replacements, emoji.
   Copyright © 2026 WhiskyBoss. All Rights Reserved.
   Fingerprint: WHISKYBOSSPAD-1003-152369230D615122 */
'use strict';

(function (global) {
  var WBP = global.WBP || (global.WBP = {});
  var U = WBP.Utils;
  function el() { return WBP.ui.el.apply(null, arguments); }
  function on(node, event, fn) { return WBP.ui.on(node, event, fn); }

  /* ---------- clipboard history ---------- */
  var Clipboard = WBP.Clipboard = {};
  Clipboard.history = function () { return WBP.storage.get('clipboard-history', []); };
  Clipboard.push = function (text) {
    text = String(text || '');
    if (!text) return Clipboard.history();
    var history = Clipboard.history().filter(function (item) { return item.text !== text; });
    history.unshift({ text: text, time: Date.now() });
    WBP.storage.set('clipboard-history', history.slice(0, 30));
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      try { navigator.clipboard.writeText(text); } catch (e) { /* ignore */ }
    }
    return Clipboard.history();
  };
  Clipboard.clear = function () { WBP.storage.set('clipboard-history', []); };
  Clipboard.latest = function () {
    var history = Clipboard.history();
    return history.length ? history[0].text : '';
  };

  /* ---------- text replacements ---------- */
  var Replacements = WBP.TextReplacements = {};
  Replacements.DEFAULTS = [
    { shortcut: 'omw', phrase: 'On my way!' },
    { shortcut: 'ty', phrase: 'Thank you!' },
    { shortcut: 'addr', phrase: '台北市（示意地址）' },
    { shortcut: 'mail', phrase: 'hello@example.com（示意）' },
    { shortcut: 'wbp', phrase: 'WhiskyBossPad' }
  ];
  Replacements.list = function () {
    return WBP.storage.get('text-replacements', Replacements.DEFAULTS);
  };
  Replacements.add = function (shortcut, phrase) {
    var list = Replacements.list().filter(function (r) { return r.shortcut !== shortcut; });
    list.push({ shortcut: shortcut, phrase: phrase });
    WBP.storage.set('text-replacements', list);
    return list;
  };
  Replacements.remove = function (shortcut) {
    WBP.storage.set('text-replacements',
      Replacements.list().filter(function (r) { return r.shortcut !== shortcut; }));
  };
  Replacements.expand = function (text) {
    if (!WBP.settings.get('shortcutExpansion')) return text;
    var out = String(text);
    Replacements.list().forEach(function (r) {
      out = out.split(' ' + r.shortcut + ' ').join(' ' + r.phrase + ' ');
      if (out.endsWith(' ' + r.shortcut)) {
        out = out.slice(0, -r.shortcut.length) + r.phrase;
      }
    });
    return out;
  };

  /* ---------- emoji catalog ---------- */
  var Emoji = WBP.Emoji = {};
  Emoji.CATEGORIES = [
    { id: 'faces', label: '表情', items: '😀😁😂🤣😊😍😎🤔😴😷🥳😇🙂🙃😉😌😋😜🤪😏😔😢😭😱🥺😤😡🤯🥶🥵'.match(/./gu) },
    { id: 'gestures', label: '手勢', items: '👍👎👏🙌🙏🤝✌️🤞🤟👌👊✊🤚🖐️👋🤙💪🦾🖖👆👇👈👉☝️✋🤏'.match(/./gu) },
    { id: 'hearts', label: '愛心', items: '❤️🧡💛💚💙💜🖤🤍🤎💔❣️💕💞💓💗💖💘💝💟♥️'.match(/./gu) },
    { id: 'animals', label: '動物', items: '🐶🐱🐭🐹🐰🦊🐻🐼🐨🐯🦁🐮🐷🐸🐵🐔🐧🐦🦉🦄🐴🐢🐙🦋🐝'.match(/./gu) },
    { id: 'food', label: '食物', items: '🍎🍐🍊🍋🍉🍇🍓🫐🍒🍑🥭🍍🥥🥝🍅🥑🍆🥔🥕🌽🍞🧀🍔🍟🍕🍜🍣🍰☕🍵'.match(/./gu) },
    { id: 'travel', label: '旅行', items: '🚗🚕🚌🚎🏎️🚓🚑🚒🚲🛴🏍️✈️🚀🚁⛵🚢🚂🚇🗺️🧭🏖️🏝️🏔️🌋🗼🗽'.match(/./gu) },
    { id: 'objects', label: '物品', items: '⌚📱💻⌨️🖥️📷📸🎥📺📻🎙️⏰⌛📡🔋🔌💡🔦📚✏️📌📎✂️🔒🔑🔨⚙️🧲'.match(/./gu) },
    { id: 'symbols', label: '符號', items: '⭐🌟✨⚡🔥💧🌈☀️🌙☁️❄️☃️⛄🌊🍀🌸🌺🌻🌹🌷🌱🌲🌳'.match(/./gu) }
  ];
  Emoji.search = function (query) {
    var q = String(query || '').toLowerCase();
    return Emoji.CATEGORIES.filter(function (cat) {
      return !q || cat.label.indexOf(q) >= 0 || cat.id.indexOf(q) >= 0;
    });
  };
  Emoji.recent = function () { return WBP.storage.get('recent-emoji', []); };
  Emoji.recordUse = function (emoji) {
    var recent = Emoji.recent().filter(function (e) { return e !== emoji; });
    recent.unshift(emoji);
    WBP.storage.set('recent-emoji', recent.slice(0, 24));
  };

  /* ---------- on-screen keyboard ---------- */
  WBP.createKeyboard = function (options) {
    options = options || {};
    var layoutId = options.layout || 'zhuyin';
    var shift = false;
    var wrap = el('div', 'wbp-keyboard');
    function currentLayout() {
      var found = WBP.Data.KEYBOARDS.filter(function (k) { return k.id === layoutId; })[0];
      return found || WBP.Data.KEYBOARDS[1];
    }
    function emit(text) {
      if (options.onKey) options.onKey(text);
    }
    function render() {
      WBP.ui.clear(wrap);
      var toolbar = el('div', 'wbp-keyboard-toolbar');
      WBP.Data.KEYBOARDS.forEach(function (layout) {
        toolbar.appendChild(WBP.ui.chip(layout.name, function () {
          layoutId = layout.id;
          render();
        }, layout.id === layoutId));
      });
      wrap.appendChild(toolbar);
      var layout = currentLayout();
      layout.rows.forEach(function (row) {
        var rowEl = el('div', 'wbp-keyboard-row');
        Array.from(row).forEach(function (ch) {
          var label = shift && /[a-z]/.test(ch) ? ch.toUpperCase() : ch;
          var key = el('button', 'wbp-key', label);
          key.type = 'button';
          on(key, 'click', function () {
            emit(label);
            if (shift && options.autoUnshift !== false) { shift = false; render(); }
          });
          rowEl.appendChild(key);
        });
        wrap.appendChild(rowEl);
      });
      var bottom = el('div', 'wbp-keyboard-row wbp-keyboard-bottom');
      var shiftKey = el('button', 'wbp-key wbp-key-wide' + (shift ? ' active' : ''), '⇧');
      shiftKey.type = 'button';
      on(shiftKey, 'click', function () { shift = !shift; render(); });
      bottom.appendChild(shiftKey);
      var space = el('button', 'wbp-key wbp-key-space', '空白');
      space.type = 'button';
      on(space, 'click', function () { emit(' '); });
      bottom.appendChild(space);
      var backspace = el('button', 'wbp-key wbp-key-wide', '⌫');
      backspace.type = 'button';
      on(backspace, 'click', function () { emit('\b'); });
      bottom.appendChild(backspace);
      var enter = el('button', 'wbp-key wbp-key-wide wbp-key-enter', '↵');
      enter.type = 'button';
      on(enter, 'click', function () { emit('\n'); });
      bottom.appendChild(enter);
      wrap.appendChild(bottom);
      if (options.emoji !== false) {
        var emojiRow = el('div', 'wbp-keyboard-emoji');
        Emoji.CATEGORIES[0].items.slice(0, 16).forEach(function (emoji) {
          var btn = el('button', 'wbp-key wbp-key-emoji', emoji);
          btn.type = 'button';
          on(btn, 'click', function () {
            Emoji.recordUse(emoji);
            emit(emoji);
          });
          emojiRow.appendChild(btn);
        });
        wrap.appendChild(emojiRow);
      }
    }
    render();
    wrap.setLayout = function (id) { layoutId = id; render(); };
    return wrap;
  };
  WBP.openKeyboardDemo = function () {
    if (!WBP._panelLayer) return;
    WBP.closePanels();
    var panel = el('div', 'wbp-keyboard-panel');
    panel.appendChild(el('div', 'wbp-panel-title', '螢幕鍵盤'));
    var input = WBP.ui.textarea('在這裡輸入…', '', 3);
    panel.appendChild(input);
    panel.appendChild(WBP.createKeyboard({
      onKey: function (key) {
        if (key === '\b') input.value = Array.from(input.value).slice(0, -1).join('');
        else input.value += key;
        input.value = Replacements.expand(input.value);
      }
    }));
    var actions = el('div', 'wbp-cc-actions');
    actions.appendChild(WBP.ui.button('複製', function () {
      Clipboard.push(input.value);
      WBP.notify('已複製', U.truncate(input.value, 50));
    }));
    actions.appendChild(WBP.ui.button('關閉', function () { WBP.closePanels(); }));
    panel.appendChild(actions);
    var overlay = el('div', 'wbp-panel-overlay open wbp-panel-center');
    overlay.appendChild(panel);
    on(overlay, 'click', function (e) { if (e.target === overlay) WBP.closePanels(); });
    WBP._panelLayer.appendChild(overlay);
    WBP._openPanel = overlay;
  };
  WBP.openClipboard = function () {
    if (!WBP._panelLayer) return;
    WBP.closePanels();
    var panel = el('div', 'wbp-clipboard-panel');
    panel.appendChild(el('div', 'wbp-panel-title', '剪貼簿'));
    var history = Clipboard.history();
    if (!history.length) {
      panel.appendChild(WBP.ui.emptyState('📋', '剪貼簿是空的', '複製文字後會出現在這裡。'));
    }
    history.forEach(function (item) {
      panel.appendChild(WBP.ui.row(U.truncate(item.text, 60),
        U.relativeTime(item.time), function () {
          Clipboard.push(item.text);
          WBP.notify('已複製', U.truncate(item.text, 50));
          WBP.closePanels();
        }));
    });
    var actions = el('div', 'wbp-cc-actions');
    actions.appendChild(WBP.ui.button('螢幕鍵盤', function () { WBP.openKeyboardDemo(); }));
    actions.appendChild(WBP.ui.button('清除全部', function () {
      Clipboard.clear();
      WBP.openClipboard();
    }));
    panel.appendChild(actions);
    var overlay = el('div', 'wbp-panel-overlay open wbp-panel-center');
    overlay.appendChild(panel);
    on(overlay, 'click', function (e) { if (e.target === overlay) WBP.closePanels(); });
    WBP._panelLayer.appendChild(overlay);
    WBP._openPanel = overlay;
  };
})(typeof window !== 'undefined' ? window : globalThis);

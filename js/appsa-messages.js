/* WhiskyBossPad Messages — Copyright (c) WhiskyBoss, All Rights Reserved. */
(function (g) {
  'use strict';
  g.WBP = g.WBP || {};
  var WBP = g.WBP;
  function C() { return WBP.AppsACommon; }
  function D() { return WBP.AppsAData || {}; }
  function clamp(v, lo, hi) { return v < lo ? lo : (v > hi ? hi : v); }

  /* ================= pure logic ================= */
  function detectIntent(text, keywords) {
    var t = String(text || '').toLowerCase().trim();
    if (!t) return 'generic';
    if (/^(hi|hello|hey|yo|哈囉|你好|嗨|早安|午安|晚安|good morning|good evening)\b/.test(t) ||
        /^(哈囉|你好|嗨|早安|午安)/.test(t)) {
      if (/晚安|good ?night/.test(t)) return 'bye';
      return 'greeting';
    }
    if (/how are you|how'?s it going|你好嗎|最近如何|還好嗎/.test(t)) return 'howareyou';
    if (/thank|謝謝|感恩/.test(t)) return 'thanks';
    if (/\b(bye|goodbye|see you|good ?night)\b|掰掰|再見|晚安/.test(t)) return 'bye';
    var best = 'generic', bestScore = 0;
    keywords = keywords || {};
    Object.keys(keywords).forEach(function (intent) {
      var score = 0;
      keywords[intent].forEach(function (kw) {
        if (t.indexOf(kw.toLowerCase()) >= 0) score += kw.length > 3 ? 2 : 1;
      });
      if (score > bestScore) { bestScore = score; best = intent; }
    });
    if (bestScore > 0) return best;
    if (t.indexOf('?') >= 0 || t.indexOf('？') >= 0 || /嗎|呢$|什麼|怎麼|為什麼|哪/.test(t)) {
      return 'question';
    }
    return 'generic';
  }
  function sentimentScore(text) {
    var positive = ['love', 'great', 'happy', 'amazing', 'awesome', 'thanks', 'good',
      '開心', '喜歡', '太好了', '棒', '愛', '謝謝', '讚', '😊', '❤️', '🎉'];
    var negative = ['sad', 'bad', 'hate', 'tired', 'stressed', 'angry', 'awful',
      '難過', '討厭', '累', '生氣', '糟', '😢', '😡', '💔'];
    var t = String(text || '').toLowerCase();
    var score = 0;
    positive.forEach(function (w) { if (t.indexOf(w) >= 0) score++; });
    negative.forEach(function (w) { if (t.indexOf(w) >= 0) score--; });
    return clamp(score, -5, 5);
  }
  function fillTemplate(template, friend, userName) {
    return String(template)
      .replace(/\{name\}/g, userName || 'friend')
      .replace(/\{food\}/g, friend && friend.favouriteFood ? friend.favouriteFood : 'noodles')
      .replace(/\{city\}/g, friend && friend.city ? friend.city : 'Taipei')
      .replace(/\{friend\}/g, friend ? friend.name : '');
  }
  function generateReply(friend, userText, data, rand, context) {
    data = data || D();
    rand = rand || Math.random;
    context = context || {};
    var intent = detectIntent(userText, data.keywords);
    var sentiment = sentimentScore(userText);
    if (sentiment <= -2 && intent === 'generic') intent = 'sad';
    if (sentiment >= 2 && intent === 'generic') intent = 'happy';
    var bank = (data.replies && (data.replies[intent] || data.replies.generic)) || ['Okay!'];
    var recent = context.recentReplies || [];
    var candidates = bank.filter(function (line) { return recent.indexOf(line) < 0; });
    if (!candidates.length) candidates = bank;
    var line = candidates[Math.floor(rand() * candidates.length) % candidates.length];
    var prefix = '';
    var suffix = '';
    var prefixes = (data.personalityPrefix || {})[friend.personality] || [''];
    var suffixes = (data.personalitySuffix || {})[friend.personality] || [''];
    prefix = prefixes[Math.floor(rand() * prefixes.length) % prefixes.length];
    suffix = suffixes[Math.floor(rand() * suffixes.length) % suffixes.length];
    var text = prefix + fillTemplate(line, friend, context.userName) + suffix;
    // Verbose friends sometimes add a follow-up question about their topics.
    if (friend.verbosity >= 3 && rand() < 0.45 && intent !== 'bye') {
      var topic = friend.topics[Math.floor(rand() * friend.topics.length) % friend.topics.length];
      var followUps = {
        food: ' By the way, tried any good ' + friend.favouriteFood + ' lately?',
        travel: ' Also — any trips planned from ' + friend.city + '?',
        music: ' Also, heard anything good lately?',
        movies: ' Movie night soon, by the way?',
        work: ' How is work treating you, anyway?',
        whisky: ' Dram this weekend, by the way?',
        sport: ' Training this week?',
        books: ' Reading anything good?',
        tech: ' Seen that new update, by the way?',
        art: ' Sketching anything new?',
        nature: ' Been outside much lately?',
        family: ' How is the family, by the way?',
        garden: ' The garden says hi, by the way.',
        history: ' Found a fun fact today, remind me to share it.',
        games: ' Game night soon?',
        health: ' Sleeping okay these days?',
        fashion: ' That outfit idea worked, by the way.'
      };
      if (followUps[topic]) text += followUps[topic];
    }
    if (rand() < 0.12) text += ' ' + friend.emoji;
    return { text: text, intent: intent, sentiment: sentiment };
  }
  function typingDelayMs(friend, replyText, rand) {
    rand = rand || Math.random;
    var base = friend.replyDelayMs || 1500;
    var perChar = 28;
    return Math.round(clamp(base * (0.6 + rand() * 0.7) + replyText.length * perChar, 700, 9000));
  }
  function seedConversations(friends, now) {
    now = now || Date.now();
    var openers = [
      'Hey! Did you see the photos from the weekend?',
      'Lunch tomorrow? I found a new noodle place.',
      'That playlist you sent is on repeat here.',
      'Guess what — I finally booked the trip!',
      'Movie night at mine on Friday?',
      'The garden tomatoes are finally red.',
      'Work was wild today. Tell you later.',
      'Found a whisky bar we have to try.',
      'Training done. Legs are noodles now.',
      'Look at this sunset from the harbor!',
      'Book club pick for next month?',
      'Happy Friday! Any plans?'
    ];
    return friends.slice(0, 14).map(function (friend, i) {
      var started = now - (i + 1) * 3600000 * 7;
      var messages = [
        {
          id: 'seed-' + friend.id + '-1', from: friend.id,
          text: openers[i % openers.length], ts: started,
          kind: 'text', reactions: []
        },
        {
          id: 'seed-' + friend.id + '-2', from: 'me',
          text: ['Sounds great!', 'Yes please!', 'Ha, classic.', 'Tell me more!'][i % 4],
          ts: started + 600000, kind: 'text', reactions: []
        },
        {
          id: 'seed-' + friend.id + '-3', from: friend.id,
          text: friend.catchphrase, ts: started + 1200000,
          kind: 'text', reactions: i % 5 === 0 ? [{ emoji: '❤️', by: 'me' }] : []
        }
      ];
      return {
        id: 'conv-' + friend.id,
        type: 'dm',
        friendId: friend.id,
        memberIds: [friend.id],
        title: friend.name,
        messages: messages,
        unread: i < 3 ? 1 : 0,
        pinned: i === 0,
        muted: false,
        lastTs: started + 1200000
      };
    }).concat([{
      id: 'conv-group-weekend',
      type: 'group',
      friendId: null,
      memberIds: friends.slice(0, 5).map(function (f) { return f.id; }),
      title: 'Weekend Crew 週末團',
      messages: [
        { id: 'g1', from: friends[0].id, text: 'Saturday hike, who is in?', ts: now - 7200000, kind: 'text', reactions: [] },
        { id: 'g2', from: friends[1].id, text: 'In. Bringing the camera.', ts: now - 7000000, kind: 'text', reactions: [] },
        { id: 'g3', from: friends[3].id, text: 'I will bring snacks. Obviously.', ts: now - 6800000, kind: 'text', reactions: [{ emoji: '🎉', by: 'me' }] }
      ],
      unread: 2, pinned: false, muted: false, lastTs: now - 6800000
    }]);
  }
  function conversationSummary(conv, friendsById) {
    var last = conv.messages[conv.messages.length - 1];
    var senderName = '';
    if (last && last.from !== 'me' && friendsById[last.from]) {
      senderName = friendsById[last.from].name + ': ';
    } else if (last && last.from === 'me') {
      senderName = '你: ';
    }
    return {
      title: conv.title,
      preview: last ? senderName + (last.kind === 'sticker' ? '[貼圖] ' + last.text :
        last.kind === 'photo' ? '[照片]' : last.text) : '',
      lastTs: last ? last.ts : conv.lastTs || 0,
      unread: conv.unread || 0
    };
  }
  function searchConversations(convs, friendsById, query) {
    var q = String(query || '').toLowerCase().trim();
    if (!q) return convs;
    return convs.filter(function (conv) {
      if (conv.title.toLowerCase().indexOf(q) >= 0) return true;
      return conv.messages.some(function (m) {
        return m.text.toLowerCase().indexOf(q) >= 0;
      }) || conv.memberIds.some(function (id) {
        var f = friendsById[id];
        return f && (f.name.toLowerCase().indexOf(q) >= 0 || f.nameZh.indexOf(q) >= 0);
      });
    });
  }
  function searchMessages(conv, query) {
    var q = String(query || '').toLowerCase().trim();
    if (!q) return [];
    return conv.messages.filter(function (m) {
      return m.text.toLowerCase().indexOf(q) >= 0;
    });
  }
  function pickGroupSpeakers(conv, friendsById, userText, rand) {
    rand = rand || Math.random;
    var members = conv.memberIds.map(function (id) { return friendsById[id]; })
      .filter(Boolean);
    if (!members.length) return [];
    var intent = detectIntent(userText, D().keywords);
    var scored = members.map(function (f) {
      var score = rand() * 2;
      if (f.topics.indexOf(intent) >= 0) score += 3;
      if (f.online) score += 1;
      score += f.verbosity * 0.4;
      return { friend: f, score: score };
    }).sort(function (a, b) { return b.score - a.score; });
    var count = rand() < 0.35 ? 2 : 1;
    if (userText.length > 60 && rand() < 0.3) count = 3;
    return scored.slice(0, Math.min(count, members.length))
      .map(function (s) { return s.friend; });
  }
  function conversationStats(conv) {
    var mine = 0, theirs = 0, chars = 0, emojis = 0;
    conv.messages.forEach(function (m) {
      if (m.from === 'me') mine++; else theirs++;
      chars += m.text.length;
      var match = m.text.match(/[\u{1F300}-\u{1FAFF}\u2600-\u27BF]/gu);
      if (match) emojis += match.length;
    });
    return {
      total: conv.messages.length, mine: mine, theirs: theirs,
      avgLength: conv.messages.length ? Math.round(chars / conv.messages.length) : 0,
      emojis: emojis
    };
  }
  function unreadTotal(convs) {
    return convs.reduce(function (sum, conv) {
      return sum + (conv.muted ? 0 : (conv.unread || 0));
    }, 0);
  }
  function sortConversations(convs) {
    return convs.slice().sort(function (a, b) {
      if (!!a.pinned !== !!b.pinned) return a.pinned ? -1 : 1;
      var at = a.messages.length ? a.messages[a.messages.length - 1].ts : a.lastTs || 0;
      var bt = b.messages.length ? b.messages[b.messages.length - 1].ts : b.lastTs || 0;
      return bt - at;
    });
  }
  var QUICK_REPLIES = [
    '👍 Sounds good', '😂 Haha', '❤️ Love it', '🙏 Thank you',
    '🤔 Let me think', '🎉 Yay!', '😴 So tired', '🍜 Hungry now',
    '📍 On my way', '⏰ Running late', '✅ Done', '👀 Interesting'
  ];
  var REACTION_EMOJI = ['❤️', '😂', '😮', '😢', '👍', '🎉', '🥃', '🔥'];

  WBP.AppsAMessages = {
    detectIntent: detectIntent, sentimentScore: sentimentScore,
    fillTemplate: fillTemplate, generateReply: generateReply,
    typingDelayMs: typingDelayMs, seedConversations: seedConversations,
    conversationSummary: conversationSummary,
    searchConversations: searchConversations, searchMessages: searchMessages,
    pickGroupSpeakers: pickGroupSpeakers, conversationStats: conversationStats,
    unreadTotal: unreadTotal, sortConversations: sortConversations,
    QUICK_REPLIES: QUICK_REPLIES, REACTION_EMOJI: REACTION_EMOJI
  };

  /* ================= UI ================= */
  function open(el, ctx) {
    var c = C(), store = c.store(ctx);
    var friends = D().friends || [];
    var friendsById = {};
    friends.forEach(function (f) { friendsById[f.id] = f; });
    var convs = store.get('messages:convs', null);
    if (!convs || !convs.length) {
      convs = seedConversations(friends);
      store.set('messages:convs', convs);
    }
    var prefs = store.get('messages:prefs', {
      autoReply: true, sound: true, enterToSend: true, showIntent: false
    });
    var state = { activeId: convs[0] && convs[0].id, query: '', threadQuery: '' };
    var shell = c.appShell(el, 'wbp-a-messages', '💬 訊息 Messages',
      '模擬朋友會依個性與話題回覆（示意）');
    var layout = c.el('div', 'wbp-a-msg-layout');
    var listPane = c.el('div', 'wbp-a-msg-listpane');
    var threadPane = c.el('div', 'wbp-a-msg-threadpane');
    layout.appendChild(listPane);
    layout.appendChild(threadPane);
    shell.body.appendChild(layout);
    var timers = [], destroyed = false;

    function save() { store.set('messages:convs', convs); }
    function activeConv() {
      var found = null;
      convs.forEach(function (conv) { if (conv.id === state.activeId) found = conv; });
      return found;
    }
    function later(fn, ms) {
      var t = setTimeout(function () { if (!destroyed) fn(); }, ms);
      timers.push(t);
      return t;
    }

    /* ---------- conversation list ---------- */
    function renderList() {
      c.clear(listPane);
      var head = c.el('div', 'wbp-a-msg-listhead');
      head.appendChild(c.el('div', 'wbp-a-toolbar-title',
        '對話 · 未讀 ' + unreadTotal(convs)));
      head.appendChild(c.btn('✏️ 新對話', 'primary', newConversation));
      head.appendChild(c.btn('👥 新群組', '', newGroup));
      listPane.appendChild(head);
      listPane.appendChild(c.searchBox('搜尋對話或訊息…', function (q) {
        state.query = q; renderListItems();
      }));
      var items = c.el('div', 'wbp-a-msg-items');
      listPane.appendChild(items);
      listPane._items = items;
      renderListItems();
      var foot = c.el('div', 'wbp-a-msg-listfoot');
      foot.appendChild(c.toggle('朋友自動回覆', prefs.autoReply, function (v) {
        prefs.autoReply = v; store.set('messages:prefs', prefs);
      }));
      foot.appendChild(c.toggle('顯示意圖偵測', prefs.showIntent, function (v) {
        prefs.showIntent = v; store.set('messages:prefs', prefs); renderThread();
      }));
      listPane.appendChild(foot);
    }
    function renderListItems() {
      var items = listPane._items;
      if (!items) return;
      c.clear(items);
      var visible = sortConversations(searchConversations(convs, friendsById, state.query));
      if (!visible.length) {
        items.appendChild(c.emptyState('💬', '找不到對話', '換個關鍵字試試'));
        return;
      }
      visible.forEach(function (conv) {
        var summary = conversationSummary(conv, friendsById);
        var friend = conv.type === 'dm' ? friendsById[conv.friendId] : null;
        var row = c.el('div', 'wbp-a-msg-row' + (conv.id === state.activeId ? ' active' : ''));
        row.appendChild(c.avatar(conv.title, conv.type === 'group' ? '👥' : (friend && friend.emoji), 46));
        var mid = c.el('div', 'wbp-a-msg-rowmid');
        var top = c.el('div', 'wbp-a-msg-rowtop');
        top.appendChild(c.el('span', 'wbp-a-msg-name',
          (conv.pinned ? '📌 ' : '') + conv.title + (conv.muted ? ' 🔕' : '')));
        top.appendChild(c.el('span', 'wbp-a-msg-time', c.relativeTime(summary.lastTs)));
        mid.appendChild(top);
        mid.appendChild(c.el('div', 'wbp-a-msg-preview', summary.preview));
        if (friend) {
          mid.appendChild(c.el('div', 'wbp-a-msg-presence',
            friend.online ? '🟢 在線上' : '⚪ 離線 · ' + friend.city));
        }
        row.appendChild(mid);
        if (summary.unread) {
          row.appendChild(c.el('span', 'wbp-a-badge', String(summary.unread)));
        }
        row.addEventListener('click', function () {
          state.activeId = conv.id;
          conv.unread = 0;
          save();
          renderList();
          renderThread();
        });
        row.addEventListener('contextmenu', function (ev) {
          ev.preventDefault();
          convMenu(conv);
        });
        items.appendChild(row);
      });
    }
    function convMenu(conv) {
      var m = c.modal(shell.root, conv.title);
      var stats = conversationStats(conv);
      m.body.appendChild(c.el('p', 'wbp-a-note',
        '共 ' + stats.total + ' 則訊息（我 ' + stats.mine + ' / 對方 ' + stats.theirs +
        '），平均長度 ' + stats.avgLength + ' 字，表情符號 ' + stats.emojis + ' 個。'));
      var hourCounts = new Array(24).fill(0);
      conv.messages.forEach(function (msg) {
        hourCounts[new Date(msg.ts).getHours()]++;
      });
      m.body.appendChild(c.el('div', 'wbp-a-section-title', '訊息時段分布'));
      var hourChart = c.el('canvas', 'wbp-a-chart');
      m.body.appendChild(hourChart);
      c.barChart(hourChart, hourCounts,
        hourCounts.map(function (v, hour) {
          return hour % 3 === 0 ? String(hour) : '';
        }), { width: 480, height: 140, color: '#9b7ede' });
      var topWords = {};
      conv.messages.forEach(function (msg) {
        msg.text.toLowerCase().split(/[^a-z0-9\u4e00-\u9fff]+/)
          .forEach(function (word) {
            if (word.length >= 2) topWords[word] = (topWords[word] || 0) + 1;
          });
      });
      var wordList = Object.keys(topWords)
        .sort(function (a, b) { return topWords[b] - topWords[a]; })
        .slice(0, 8);
      if (wordList.length) {
        m.body.appendChild(c.el('div', 'wbp-a-note',
          '常用詞：' + wordList.map(function (word) {
            return word + ' ×' + topWords[word];
          }).join('、')));
      }
      m.body.appendChild(c.btn(conv.pinned ? '取消置頂' : '📌 置頂對話', 'wbp-a-list-btn', function () {
        conv.pinned = !conv.pinned; save(); m.close(); renderList();
      }));
      m.body.appendChild(c.btn(conv.muted ? '取消靜音' : '🔕 靜音對話', 'wbp-a-list-btn', function () {
        conv.muted = !conv.muted; save(); m.close(); renderList();
      }));
      m.body.appendChild(c.btn('標記為未讀', 'wbp-a-list-btn', function () {
        conv.unread = Math.max(1, conv.unread || 0); save(); m.close(); renderList();
      }));
      m.body.appendChild(c.btn('清除對話紀錄', 'wbp-a-list-btn danger', function () {
        conv.messages = []; save(); m.close(); renderList(); renderThread();
      }));
      m.body.appendChild(c.btn('刪除對話', 'wbp-a-list-btn danger', function () {
        convs = convs.filter(function (x) { return x.id !== conv.id; });
        if (state.activeId === conv.id) state.activeId = convs[0] && convs[0].id;
        save(); m.close(); renderList(); renderThread();
      }));
      m.foot.appendChild(c.btn('關閉', '', function () { m.close(); }));
    }
    function newConversation() {
      var m = c.modal(shell.root, '新對話');
      m.body.appendChild(c.searchBox('搜尋朋友…', function (q) { renderFriends(q); }));
      var list = c.el('div', 'wbp-a-friend-list');
      m.body.appendChild(list);
      function renderFriends(q) {
        c.clear(list);
        friends.filter(function (f) {
          return !q || f.name.toLowerCase().indexOf(q.toLowerCase()) >= 0 ||
            f.nameZh.indexOf(q) >= 0;
        }).forEach(function (f) {
          var row = c.el('div', 'wbp-a-friend-row');
          row.appendChild(c.avatar(f.name, f.emoji, 40));
          var info = c.el('div', 'wbp-a-friend-info');
          info.appendChild(c.el('div', 'wbp-a-friend-name', f.name + ' ' + f.nameZh));
          info.appendChild(c.el('div', 'wbp-a-friend-bio', f.bio));
          row.appendChild(info);
          row.appendChild(c.el('span', '', f.online ? '🟢' : '⚪'));
          row.addEventListener('click', function () {
            var existing = null;
            convs.forEach(function (conv) {
              if (conv.type === 'dm' && conv.friendId === f.id) existing = conv;
            });
            if (!existing) {
              existing = {
                id: 'conv-' + f.id + '-' + Date.now().toString(36),
                type: 'dm', friendId: f.id, memberIds: [f.id], title: f.name,
                messages: [], unread: 0, pinned: false, muted: false,
                lastTs: Date.now()
              };
              convs.unshift(existing);
              save();
            }
            state.activeId = existing.id;
            m.close();
            renderList(); renderThread();
          });
          list.appendChild(row);
        });
      }
      renderFriends('');
      m.foot.appendChild(c.btn('取消', '', function () { m.close(); }));
    }
    function newGroup() {
      var m = c.modal(shell.root, '新群組');
      var nameInput = c.textInput('', '群組名稱');
      m.body.appendChild(c.field('名稱', nameInput));
      var chosen = {};
      var list = c.el('div', 'wbp-a-friend-list');
      friends.forEach(function (f) {
        var row = c.el('label', 'wbp-a-friend-row');
        var check = document.createElement('input');
        check.type = 'checkbox';
        check.addEventListener('change', function () { chosen[f.id] = check.checked; });
        row.appendChild(check);
        row.appendChild(c.avatar(f.name, f.emoji, 36));
        row.appendChild(c.el('span', 'wbp-a-friend-name', f.name + ' ' + f.nameZh));
        list.appendChild(row);
      });
      m.body.appendChild(list);
      m.foot.appendChild(c.btn('取消', '', function () { m.close(); }));
      m.foot.appendChild(c.btn('建立群組', 'primary', function () {
        var memberIds = Object.keys(chosen).filter(function (id) { return chosen[id]; });
        if (memberIds.length < 2) {
          c.toast(shell.root, '請至少選 2 位朋友');
          return;
        }
        var conv = {
          id: 'conv-group-' + Date.now().toString(36),
          type: 'group', friendId: null, memberIds: memberIds,
          title: nameInput.value.trim() || '新群組',
          messages: [{
            id: c.uid('m'), from: memberIds[0],
            text: '大家好！新群組成立 🎉', ts: Date.now(),
            kind: 'text', reactions: []
          }],
          unread: 0, pinned: false, muted: false, lastTs: Date.now()
        };
        convs.unshift(conv);
        state.activeId = conv.id;
        save();
        m.close();
        renderList(); renderThread();
      }));
    }

    /* ---------- thread ---------- */
    function renderThread() {
      c.clear(threadPane);
      var conv = activeConv();
      if (!conv) {
        threadPane.appendChild(c.emptyState('💬', '選擇一個對話', '或建立新對話'));
        return;
      }
      var friend = conv.type === 'dm' ? friendsById[conv.friendId] : null;
      var head = c.el('div', 'wbp-a-msg-threadhead');
      head.appendChild(c.avatar(conv.title, conv.type === 'group' ? '👥' : (friend && friend.emoji), 42));
      var headInfo = c.el('div', 'wbp-a-msg-headinfo');
      headInfo.appendChild(c.el('div', 'wbp-a-msg-name', conv.title));
      headInfo.appendChild(c.el('div', 'wbp-a-msg-presence',
        conv.type === 'group'
          ? conv.memberIds.map(function (id) {
              return friendsById[id] ? friendsById[id].name : id;
            }).join('、')
          : (friend ? (friend.online ? '🟢 在線上' : '⚪ 離線') + ' · ' + friend.bio : '')));
      head.appendChild(headInfo);
      head.appendChild(c.btn('ℹ️ 資訊', '', function () { convMenu(conv); }));
      head.appendChild(c.btn('📞 通話', '', function () {
        if (ctx && ctx.openApp) ctx.openApp('facetime', { name: conv.title });
        else c.toast(shell.root, 'FaceTime app 尚未載入');
      }));
      threadPane.appendChild(head);

      var searchRow = c.el('div', 'wbp-a-msg-searchrow');
      searchRow.appendChild(c.searchBox('在此對話中搜尋…', function (q) {
        state.threadQuery = q;
        renderMessages(conv);
      }));
      threadPane.appendChild(searchRow);

      var messagesEl = c.el('div', 'wbp-a-msg-messages');
      threadPane.appendChild(messagesEl);
      threadPane._messages = messagesEl;
      renderMessages(conv);

      var quick = c.el('div', 'wbp-a-msg-quick');
      QUICK_REPLIES.forEach(function (q) {
        quick.appendChild(c.chip(q, false, function () { sendMessage(q, 'text'); }));
      });
      threadPane.appendChild(quick);

      var composer = c.el('div', 'wbp-a-msg-composer');
      var emojiBtn = c.iconBtn('😀', '表情與貼圖', function () { togglePicker(); });
      var attachBtn = c.iconBtn('📷', '傳送照片（示意場景）', function () { sendPhoto(); });
      var voiceBtn = c.iconBtn('🎤', '語音訊息（模擬）', function () { sendVoice(); });
      var input = c.el('textarea', 'wbp-a-msg-input');
      input.rows = 1;
      input.placeholder = '傳訊息給 ' + conv.title + '…';
      var sendBtn = c.btn('傳送', 'primary', function () {
        var text = input.value.trim();
        if (!text) return;
        input.value = '';
        sendMessage(text, 'text');
      });
      input.addEventListener('keydown', function (ev) {
        if (ev.key === 'Enter' && !ev.shiftKey && prefs.enterToSend) {
          ev.preventDefault();
          sendBtn.click();
        }
      });
      composer.appendChild(emojiBtn);
      composer.appendChild(attachBtn);
      composer.appendChild(voiceBtn);
      composer.appendChild(input);
      composer.appendChild(sendBtn);
      threadPane.appendChild(composer);
      threadPane._input = input;

      var picker = c.el('div', 'wbp-a-msg-picker');
      picker.style.display = 'none';
      threadPane.appendChild(picker);
      threadPane._picker = picker;
      function togglePicker() {
        var showing = picker.style.display !== 'none';
        picker.style.display = showing ? 'none' : 'block';
        if (!showing && !picker.firstChild) buildPicker(picker, input);
      }
    }
    function buildPicker(picker, input) {
      var tabs = c.segmented([
        { value: 'emoji', label: '😀 表情' },
        { value: 'stickers', label: '貼圖' }
      ], 'emoji', function (v) { showTab(v); });
      picker.appendChild(tabs);
      var grid = c.el('div', 'wbp-a-emoji-grid');
      picker.appendChild(grid);
      function showTab(tab) {
        c.clear(grid);
        if (tab === 'emoji') {
          var groups = c.groupBy(D().emoji || [], function (e) { return e.group; });
          groups.forEach(function (group) {
            grid.appendChild(c.el('div', 'wbp-a-emoji-group', group.key));
            var row = c.el('div', 'wbp-a-emoji-row');
            group.items.forEach(function (e) {
              row.appendChild(c.btn(e.char, 'wbp-a-emoji-btn', function () {
                input.value += e.char;
                input.focus();
              }));
            });
            grid.appendChild(row);
          });
        } else {
          (D().stickers || []).forEach(function (s) {
            grid.appendChild(c.btn(s, 'wbp-a-sticker-btn', function () {
              sendMessage(s, 'sticker');
              picker.style.display = 'none';
            }));
          });
        }
      }
      showTab('emoji');
    }
    function messageBubble(conv, msg) {
      var mine = msg.from === 'me';
      var wrap = c.el('div', 'wbp-a-bubble-wrap' + (mine ? ' mine' : ''));
      if (!mine) {
        var sender = friendsById[msg.from];
        wrap.appendChild(c.avatar(sender ? sender.name : '?', sender && sender.emoji, 30));
      }
      var col = c.el('div', 'wbp-a-bubble-col');
      if (!mine && conv.type === 'group') {
        col.appendChild(c.el('div', 'wbp-a-bubble-sender',
          friendsById[msg.from] ? friendsById[msg.from].name : msg.from));
      }
      var bubble = c.el('div', 'wbp-a-bubble' + (mine ? ' mine' : '') +
        (msg.kind === 'sticker' ? ' sticker' : ''));
      if (msg.kind === 'photo' && msg.scene) {
        bubble.appendChild(c.sceneThumb(msg.scene, 240, 180));
        bubble.appendChild(c.el('div', 'wbp-a-bubble-caption', msg.text));
      } else if (msg.kind === 'voice') {
        bubble.appendChild(voiceWaveform(msg));
        bubble.appendChild(c.el('span', '', ' ' + c.durationText(msg.durationSec || 5)));
      } else {
        bubble.textContent = msg.text;
      }
      if (state.threadQuery &&
          msg.text.toLowerCase().indexOf(state.threadQuery.toLowerCase()) >= 0) {
        bubble.classList.add('highlight');
      }
      col.appendChild(bubble);
      var meta = c.el('div', 'wbp-a-bubble-meta',
        c.fmtTime(new Date(msg.ts)) + (mine ? ' · 已傳送' : '') +
        (msg.edited ? ' · 已編輯' : ''));
      col.appendChild(meta);
      if (msg.reactions && msg.reactions.length) {
        var reactRow = c.el('div', 'wbp-a-reactions');
        msg.reactions.forEach(function (r) {
          reactRow.appendChild(c.el('span', 'wbp-a-reaction', r.emoji));
        });
        col.appendChild(reactRow);
      }
      wrap.appendChild(col);
      bubble.addEventListener('click', function () { messageMenu(conv, msg); });
      return wrap;
    }
    function voiceWaveform(msg) {
      var canvas = c.el('canvas', 'wbp-a-voice-wave');
      var ctx2 = c.fitCanvas(canvas, 140, 28);
      var rand = c.rng(c.hashStr(msg.id));
      ctx2.fillStyle = msg.from === 'me' ? '#fff' : '#4a90d9';
      for (var i = 0; i < 28; i++) {
        var h = 4 + rand() * 22;
        ctx2.fillRect(2 + i * 5, (28 - h) / 2, 3, h);
      }
      return canvas;
    }
    function messageMenu(conv, msg) {
      var m = c.modal(shell.root, '訊息選項');
      m.body.appendChild(c.el('p', 'wbp-a-note', msg.text));
      var reactRow = c.el('div', 'wbp-a-react-picker');
      REACTION_EMOJI.forEach(function (emoji) {
        reactRow.appendChild(c.btn(emoji, 'wbp-a-emoji-btn', function () {
          msg.reactions = msg.reactions || [];
          var existing = null;
          msg.reactions.forEach(function (r) { if (r.by === 'me') existing = r; });
          if (existing) existing.emoji = emoji;
          else msg.reactions.push({ emoji: emoji, by: 'me' });
          save(); m.close(); renderMessages(conv);
        }));
      });
      m.body.appendChild(reactRow);
      m.body.appendChild(c.btn('📋 複製文字', 'wbp-a-list-btn', function () {
        if (navigator.clipboard) navigator.clipboard.writeText(msg.text);
        m.close();
        c.toast(shell.root, '已複製');
      }));
      if (msg.from === 'me') {
        m.body.appendChild(c.btn('✏️ 編輯訊息', 'wbp-a-list-btn', function () {
          m.close();
          var editModal = c.modal(shell.root, '編輯訊息');
          var input = c.textInput(msg.text, '');
          editModal.body.appendChild(c.field('內容', input));
          editModal.foot.appendChild(c.btn('取消', '', function () { editModal.close(); }));
          editModal.foot.appendChild(c.btn('儲存', 'primary', function () {
            msg.text = input.value;
            msg.edited = true;
            save(); editModal.close(); renderMessages(conv); renderList();
          }));
        }));
        m.body.appendChild(c.btn('🗑️ 收回訊息', 'wbp-a-list-btn danger', function () {
          conv.messages = conv.messages.filter(function (x) { return x.id !== msg.id; });
          save(); m.close(); renderMessages(conv); renderList();
        }));
      }
      m.foot.appendChild(c.btn('關閉', '', function () { m.close(); }));
    }
    function renderMessages(conv) {
      var box = threadPane._messages;
      if (!box) return;
      c.clear(box);
      if (!conv.messages.length) {
        box.appendChild(c.emptyState('👋', '打聲招呼吧',
          '模擬朋友會依個性回覆你的訊息'));
        return;
      }
      var lastDay = '';
      conv.messages.forEach(function (msg) {
        var day = c.fmtDate(new Date(msg.ts));
        if (day !== lastDay) {
          lastDay = day;
          box.appendChild(c.el('div', 'wbp-a-day-divider',
            c.relativeDay(new Date(msg.ts)) + ' ' + day));
        }
        box.appendChild(messageBubble(conv, msg));
      });
      box.scrollTop = box.scrollHeight;
    }
    function showTyping(conv, friend) {
      var box = threadPane._messages;
      if (!box || state.activeId !== conv.id) return null;
      var row = c.el('div', 'wbp-a-bubble-wrap typing-row');
      row.appendChild(c.avatar(friend.name, friend.emoji, 30));
      var bubble = c.el('div', 'wbp-a-bubble typing');
      bubble.appendChild(c.el('span', 'wbp-a-typing-dot', '●'));
      bubble.appendChild(c.el('span', 'wbp-a-typing-dot', '●'));
      bubble.appendChild(c.el('span', 'wbp-a-typing-dot', '●'));
      row.appendChild(bubble);
      row.appendChild(c.el('span', 'wbp-a-typing-label', friend.name + ' 正在輸入…'));
      box.appendChild(row);
      box.scrollTop = box.scrollHeight;
      return row;
    }

    /* ---------- sending + simulated replies ---------- */
    function pushMessage(conv, msg) {
      conv.messages.push(msg);
      conv.lastTs = msg.ts;
      save();
      if (state.activeId === conv.id) renderMessages(conv);
      renderList();
    }
    function sendMessage(text, kind, extra) {
      var conv = activeConv();
      if (!conv) return;
      var msg = {
        id: c.uid('m'), from: 'me', text: text, ts: Date.now(),
        kind: kind || 'text', reactions: []
      };
      if (extra) Object.keys(extra).forEach(function (k) { msg[k] = extra[k]; });
      pushMessage(conv, msg);
      if (prefs.sound) c.popSound();
      if (!prefs.autoReply) return;
      var speakers = conv.type === 'group'
        ? pickGroupSpeakers(conv, friendsById, text)
        : [friendsById[conv.friendId]].filter(Boolean);
      var delaySoFar = 0;
      speakers.forEach(function (friend, i) {
        var recent = conv.messages.filter(function (m) { return m.from === friend.id; })
          .slice(-6).map(function (m) { return m.text; });
        var reply = generateReply(friend, text, D(), Math.random, { recentReplies: recent });
        var wait = typingDelayMs(friend, reply.text) + delaySoFar;
        delaySoFar = wait + 600;
        later(function () {
          var typingRow = showTyping(conv, friend);
          later(function () {
            if (typingRow && typingRow.parentNode) {
              typingRow.parentNode.removeChild(typingRow);
            }
            var replyMsg = {
              id: c.uid('m'), from: friend.id, text: reply.text,
              ts: Date.now(), kind: 'text', reactions: []
            };
            if (state.activeId !== conv.id) conv.unread = (conv.unread || 0) + 1;
            pushMessage(conv, replyMsg);
            if (prefs.showIntent) {
              c.toast(shell.root, '意圖：' + reply.intent + ' · 情緒 ' + reply.sentiment);
            }
            if (state.activeId !== conv.id && !conv.muted) {
              c.notify(ctx, friend.name, reply.text);
            }
            if (prefs.sound) c.tone(880, 90, 'sine', 0.05);
          }, Math.min(wait, 5200));
        }, 500 + i * 900);
      });
    }
    function sendPhoto() {
      var scenes = D().scenes || [];
      var scene = scenes[Math.floor(Math.random() * scenes.length)] || {};
      sendMessage('📷 ' + (scene.titleZh || '照片'), 'photo', { scene: scene });
    }
    function sendVoice() {
      sendMessage('🎤 語音訊息（模擬）', 'voice', {
        durationSec: 3 + Math.floor(Math.random() * 22)
      });
    }

    shell.tools.appendChild(c.btn('✏️ 新對話', '', newConversation));
    shell.tools.appendChild(c.btn('⬇ 匯出對話', '', function () {
      var conv = activeConv();
      if (!conv) return;
      var lines = conv.messages.map(function (m) {
        var who = m.from === 'me' ? 'Me' :
          (friendsById[m.from] ? friendsById[m.from].name : m.from);
        return '[' + new Date(m.ts).toISOString() + '] ' + who + ': ' + m.text;
      });
      c.downloadText(conv.title + '-chat.txt', lines.join('\n'));
    }));

    shell.tools.appendChild(c.btn('⬇ 匯出全部對話', '', function () {
      var payload = convs.map(function (conv) {
        return {
          title: conv.title,
          type: conv.type,
          stats: conversationStats(conv),
          messages: conv.messages.map(function (msg) {
            return {
              from: msg.from === 'me' ? 'Me' :
                (friendsById[msg.from] ? friendsById[msg.from].name : msg.from),
              text: msg.text,
              ts: new Date(msg.ts).toISOString(),
              kind: msg.kind
            };
          })
        };
      });
      c.downloadText('messages-export.json',
        JSON.stringify(payload, null, 2), 'application/json');
    }));
    renderList();
    renderThread();
    // Simulated incoming message shortly after opening.
    later(function () {
      if (!prefs.autoReply) return;
      var online = friends.filter(function (f) { return f.online; });
      var friend = online[Math.floor(Math.random() * online.length)];
      if (!friend) return;
      var conv = null;
      convs.forEach(function (x) {
        if (x.type === 'dm' && x.friendId === friend.id) conv = x;
      });
      if (!conv || conv.id === state.activeId) return;
      var reply = generateReply(friend, 'hi', D(), Math.random, {});
      conv.messages.push({
        id: c.uid('m'), from: friend.id, text: reply.text,
        ts: Date.now(), kind: 'text', reactions: []
      });
      conv.unread = (conv.unread || 0) + 1;
      save();
      renderList();
      if (!conv.muted) c.notify(ctx, friend.name, reply.text);
    }, 45000);

    return function destroy() {
      destroyed = true;
      timers.forEach(function (t) { clearTimeout(t); });
    };
  }

  if (typeof WBP.registerApp === 'function') {
    WBP.registerApp({
      id: 'messages', name: '訊息', icon: '💬', category: 'Social', open: open
    });
  }
})(typeof window !== 'undefined' ? window : globalThis);

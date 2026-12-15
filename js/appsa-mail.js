/* WhiskyBossPad Mail — Copyright (c) WhiskyBoss, All Rights Reserved. */
(function (g) {
  'use strict';
  g.WBP = g.WBP || {};
  var WBP = g.WBP;
  function C() { return WBP.AppsACommon; }
  function D() { return WBP.AppsAData || {}; }

  /* ================= pure logic ================= */
  var FOLDERS = [
    { id: 'inbox', label: '收件匣', icon: '📥' },
    { id: 'starred', label: '已加星號', icon: '⭐' },
    { id: 'sent', label: '已寄出', icon: '📤' },
    { id: 'drafts', label: '草稿', icon: '📝' },
    { id: 'archive', label: '封存', icon: '🗄️' },
    { id: 'trash', label: '垃圾桶', icon: '🗑️' },
    { id: 'all', label: '所有郵件', icon: '📬' }
  ];
  function mailTimestamp(mail, now) {
    if (mail.ts) return mail.ts;
    now = now || new Date();
    var d = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    d.setDate(d.getDate() - (mail.daysAgo || 0));
    var parts = String(mail.time || '09:00').split(':');
    d.setHours(+parts[0] || 9, +parts[1] || 0, 0, 0);
    return d.getTime();
  }
  function seedMailbox(seed, now) {
    return (seed || []).map(function (m) {
      var copy = {};
      Object.keys(m).forEach(function (k) { copy[k] = m[k]; });
      copy.ts = mailTimestamp(m, now);
      copy.labels = (m.labels || []).slice();
      return copy;
    });
  }
  function parseSearchQuery(query) {
    var result = {
      terms: [], from: null, subject: null, label: null,
      unreadOnly: false, starredOnly: false, attachmentOnly: false,
      before: null, after: null, folder: null
    };
    var tokens = String(query || '').match(/"[^"]+"|\S+/g) || [];
    tokens.forEach(function (token) {
      var t = token.replace(/^"|"$/g, '');
      var lower = t.toLowerCase();
      if (lower.indexOf('from:') === 0) result.from = t.slice(5);
      else if (lower.indexOf('subject:') === 0) result.subject = t.slice(8);
      else if (lower.indexOf('label:') === 0) result.label = t.slice(6);
      else if (lower.indexOf('in:') === 0) result.folder = t.slice(3).toLowerCase();
      else if (lower.indexOf('before:') === 0) result.before = t.slice(7);
      else if (lower.indexOf('after:') === 0) result.after = t.slice(6);
      else if (lower === 'is:unread') result.unreadOnly = true;
      else if (lower === 'is:read') result.unreadOnly = false;
      else if (lower === 'is:starred') result.starredOnly = true;
      else if (lower === 'has:attachment') result.attachmentOnly = true;
      else result.terms.push(t);
    });
    return result;
  }
  function mailMatches(mail, parsed, now) {
    var hay = [mail.from, mail.fromEmail, mail.subject, mail.body, mail.kind]
      .join(' ').toLowerCase();
    for (var i = 0; i < parsed.terms.length; i++) {
      if (hay.indexOf(parsed.terms[i].toLowerCase()) < 0) return false;
    }
    if (parsed.from &&
        (mail.from + ' ' + mail.fromEmail).toLowerCase()
          .indexOf(parsed.from.toLowerCase()) < 0) return false;
    if (parsed.subject &&
        mail.subject.toLowerCase().indexOf(parsed.subject.toLowerCase()) < 0) return false;
    if (parsed.label && (mail.labels || []).indexOf(parsed.label) < 0) return false;
    if (parsed.unreadOnly && mail.read) return false;
    if (parsed.starredOnly && !mail.starred) return false;
    if (parsed.attachmentOnly && !mail.hasAttachment) return false;
    var ts = mailTimestamp(mail, now);
    if (parsed.before && ts >= new Date(parsed.before).getTime()) return false;
    if (parsed.after && ts <= new Date(parsed.after).getTime()) return false;
    return true;
  }
  function filterMail(mails, opts) {
    opts = opts || {};
    var parsed = parseSearchQuery(opts.query || '');
    var folder = parsed.folder || opts.folder || 'inbox';
    var list = mails.filter(function (m) {
      if (opts.label && (m.labels || []).indexOf(opts.label) < 0) return false;
      if (folder === 'starred') {
        if (!m.starred || m.folder === 'trash') return false;
      } else if (folder === 'all') {
        if (m.folder === 'trash') return false;
      } else if (m.folder !== folder) {
        return false;
      }
      return mailMatches(m, parsed, opts.now);
    });
    var sort = opts.sort || 'newest';
    list.sort(function (a, b) {
      if (sort === 'oldest') return mailTimestamp(a) - mailTimestamp(b);
      if (sort === 'sender') return String(a.from).localeCompare(String(b.from));
      if (sort === 'subject') return String(a.subject).localeCompare(String(b.subject));
      if (sort === 'unread-first') {
        return (a.read ? 1 : 0) - (b.read ? 1 : 0) ||
          mailTimestamp(b) - mailTimestamp(a);
      }
      if (sort === 'priority') {
        var rank = { high: 0, normal: 1, low: 2 };
        return (rank[a.priority] || 1) - (rank[b.priority] || 1) ||
          mailTimestamp(b) - mailTimestamp(a);
      }
      return mailTimestamp(b) - mailTimestamp(a);
    });
    return list;
  }
  function folderCounts(mails) {
    var counts = {};
    FOLDERS.forEach(function (f) { counts[f.id] = { total: 0, unread: 0 }; });
    mails.forEach(function (m) {
      if (counts[m.folder]) {
        counts[m.folder].total++;
        if (!m.read) counts[m.folder].unread++;
      }
      if (m.starred && m.folder !== 'trash') {
        counts.starred.total++;
        if (!m.read) counts.starred.unread++;
      }
      if (m.folder !== 'trash') {
        counts.all.total++;
        if (!m.read) counts.all.unread++;
      }
    });
    return counts;
  }
  function labelCounts(mails) {
    var counts = {};
    mails.forEach(function (m) {
      if (m.folder === 'trash') return;
      (m.labels || []).forEach(function (label) {
        counts[label] = (counts[label] || 0) + 1;
      });
    });
    return counts;
  }
  function validateCompose(draft) {
    var errors = [];
    var emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    var recipients = String(draft.to || '').split(/[,;]/)
      .map(function (s) { return s.trim(); }).filter(Boolean);
    if (!recipients.length) errors.push('請填寫收件人');
    recipients.forEach(function (r) {
      if (!emailRe.test(r)) errors.push('收件人格式不正確：' + r);
    });
    String(draft.cc || '').split(/[,;]/).map(function (s) { return s.trim(); })
      .filter(Boolean).forEach(function (r) {
        if (!emailRe.test(r)) errors.push('副本格式不正確：' + r);
      });
    if (!String(draft.subject || '').trim()) errors.push('請填寫主旨');
    if (!String(draft.body || '').trim()) errors.push('內文是空的');
    return { ok: errors.length === 0, errors: errors, recipients: recipients };
  }
  function spamScore(mail) {
    var score = 0;
    var text = (mail.subject + ' ' + mail.body).toLowerCase();
    var signals = [
      ['free money', 3], ['winner', 3], ['urgent!!!', 2], ['click now', 3],
      ['限時免費', 2], ['中獎', 3], ['保證獲利', 3], ['!!!', 1],
      ['password', 1], ['verify your account', 2], ['crypto', 1]
    ];
    signals.forEach(function (s) {
      if (text.indexOf(s[0]) >= 0) score += s[1];
    });
    var caps = (mail.subject.match(/[A-Z]/g) || []).length;
    if (mail.subject.length > 8 && caps / mail.subject.length > 0.6) score += 2;
    if ((mail.subject.match(/!/g) || []).length >= 3) score += 1;
    return score;
  }
  function applyRules(mail, rules) {
    var actions = [];
    (rules || []).forEach(function (rule) {
      if (!rule.enabled) return;
      var hay = '';
      if (rule.field === 'from') hay = mail.from + ' ' + mail.fromEmail;
      else if (rule.field === 'subject') hay = mail.subject;
      else hay = mail.from + ' ' + mail.subject + ' ' + mail.body;
      if (hay.toLowerCase().indexOf(String(rule.contains).toLowerCase()) < 0) return;
      if (rule.action === 'label' && mail.labels.indexOf(rule.value) < 0) {
        mail.labels.push(rule.value);
        actions.push('加標籤 ' + rule.value);
      } else if (rule.action === 'archive') {
        mail.folder = 'archive';
        actions.push('封存');
      } else if (rule.action === 'star') {
        mail.starred = true;
        actions.push('加星號');
      } else if (rule.action === 'read') {
        mail.read = true;
        actions.push('標記已讀');
      } else if (rule.action === 'trash') {
        mail.folder = 'trash';
        actions.push('移至垃圾桶');
      }
    });
    return actions;
  }
  function threadGroups(mails) {
    var groups = {};
    var order = [];
    mails.forEach(function (m) {
      var key = m.subject.replace(/^(re|fwd?):\s*/i, '').toLowerCase();
      if (!groups[key]) { groups[key] = []; order.push(key); }
      groups[key].push(m);
    });
    return order.map(function (k) {
      return { subject: groups[k][0].subject, mails: groups[k] };
    }).sort(function (a, b) {
      return Math.max.apply(null, b.mails.map(mailTimestamp)) -
        Math.max.apply(null, a.mails.map(mailTimestamp));
    });
  }
  function mailboxStats(mails) {
    var senders = {};
    var kinds = {};
    mails.forEach(function (m) {
      if (m.folder === 'trash') return;
      senders[m.from] = (senders[m.from] || 0) + 1;
      kinds[m.kind || 'other'] = (kinds[m.kind || 'other'] || 0) + 1;
    });
    function top(map) {
      return Object.keys(map)
        .map(function (k) { return { name: k, count: map[k] }; })
        .sort(function (a, b) { return b.count - a.count; });
    }
    return {
      total: mails.filter(function (m) { return m.folder !== 'trash'; }).length,
      unread: mails.filter(function (m) { return !m.read && m.folder === 'inbox'; }).length,
      starred: mails.filter(function (m) { return m.starred; }).length,
      attachments: mails.filter(function (m) { return m.hasAttachment; }).length,
      senders: top(senders),
      kinds: top(kinds)
    };
  }
  function quoteForReply(mail) {
    var date = new Date(mailTimestamp(mail)).toLocaleString();
    return '\n\n--- On ' + date + ', ' + mail.from + ' <' + mail.fromEmail + '> wrote:\n' +
      mail.body.split('\n').map(function (line) { return '> ' + line; }).join('\n');
  }
  function snippet(mail, length) {
    var text = String(mail.body || '').replace(/\s+/g, ' ').trim();
    length = length || 90;
    return text.length > length ? text.slice(0, length) + '…' : text;
  }
  var DEFAULT_RULES = [
    { id: 'rule-1', field: 'from', contains: 'bossbank', action: 'label', value: 'Finance', enabled: true },
    { id: 'rule-2', field: 'subject', contains: 'booking', action: 'label', value: 'Travel', enabled: true },
    { id: 'rule-3', field: 'from', contains: 'whiskyboss', action: 'star', value: '', enabled: true },
    { id: 'rule-4', field: 'subject', contains: 'receipt', action: 'label', value: 'Receipts', enabled: true }
  ];

  WBP.AppsAMail = {
    FOLDERS: FOLDERS, mailTimestamp: mailTimestamp, seedMailbox: seedMailbox,
    parseSearchQuery: parseSearchQuery, mailMatches: mailMatches,
    filterMail: filterMail, folderCounts: folderCounts, labelCounts: labelCounts,
    validateCompose: validateCompose, spamScore: spamScore,
    applyRules: applyRules, threadGroups: threadGroups,
    mailboxStats: mailboxStats, quoteForReply: quoteForReply,
    snippet: snippet, DEFAULT_RULES: DEFAULT_RULES
  };

  /* ================= UI ================= */
  function open(el, ctx) {
    var c = C(), store = c.store(ctx);
    var mails = store.get('mail:box', null);
    if (!mails || !mails.length) {
      mails = seedMailbox(D().mailSeed || []);
      store.set('mail:box', mails);
    }
    var rules = store.get('mail:rules', DEFAULT_RULES);
    var prefs = store.get('mail:prefs', {
      signature: '— Sent from WhiskyBossPad', sort: 'newest',
      autoIncoming: true, previewPane: true
    });
    var state = {
      folder: 'inbox', label: null, query: '', sort: prefs.sort || 'newest',
      activeId: null, selected: {}, selecting: false
    };
    var shell = c.appShell(el, 'wbp-a-mail', '✉️ 郵件 Mail',
      '模擬信箱（示意）· 支援 from: label: is:unread has:attachment 搜尋');
    var layout = c.el('div', 'wbp-a-mail-layout');
    var sidebar = c.el('div', 'wbp-a-mail-side');
    var listPane = c.el('div', 'wbp-a-mail-listpane');
    var readPane = c.el('div', 'wbp-a-mail-readpane');
    layout.appendChild(sidebar);
    layout.appendChild(listPane);
    layout.appendChild(readPane);
    shell.body.appendChild(layout);
    var timers = [], destroyed = false;

    function save() { store.set('mail:box', mails); }
    function later(fn, ms) {
      var t = setTimeout(function () { if (!destroyed) fn(); }, ms);
      timers.push(t);
    }
    function findMail(id) {
      var found = null;
      mails.forEach(function (m) { if (m.id === id) found = m; });
      return found;
    }
    function currentList() {
      return filterMail(mails, {
        folder: state.folder, label: state.label,
        query: state.query, sort: state.sort
      });
    }

    /* ---------- sidebar ---------- */
    function renderSidebar() {
      c.clear(sidebar);
      sidebar.appendChild(c.btn('✏️ 撰寫郵件', 'primary wbp-a-mail-compose-btn', function () {
        compose({});
      }));
      var counts = folderCounts(mails);
      FOLDERS.forEach(function (folder) {
        var b = c.btn('', 'wbp-a-side-item' +
          (state.folder === folder.id && !state.label ? ' active' : ''), function () {
          state.folder = folder.id;
          state.label = null;
          state.selected = {};
          render();
        });
        b.appendChild(c.el('span', 'wbp-a-side-label', folder.icon + ' ' + folder.label));
        var count = counts[folder.id];
        b.appendChild(c.el('span', 'wbp-a-side-count',
          count.unread ? count.unread + ' 未讀' : String(count.total)));
        sidebar.appendChild(b);
      });
      sidebar.appendChild(c.el('div', 'wbp-a-section-title', '標籤 Labels'));
      var labels = labelCounts(mails);
      (D().mailLabels || []).forEach(function (label) {
        var b = c.btn('', 'wbp-a-side-item' + (state.label === label ? ' active' : ''), function () {
          state.label = state.label === label ? null : label;
          state.folder = 'all';
          render();
        });
        b.appendChild(c.el('span', 'wbp-a-side-label', '🏷️ ' + label));
        b.appendChild(c.el('span', 'wbp-a-side-count', String(labels[label] || 0)));
        sidebar.appendChild(b);
      });
      sidebar.appendChild(c.btn('⚙️ 篩選規則', 'wbp-a-side-add', rulesEditor));
      sidebar.appendChild(c.btn('📊 信箱統計', 'wbp-a-side-add', statsModal));
      sidebar.appendChild(c.btn('📩 模擬新郵件', 'wbp-a-side-add', function () {
        receiveSimulated(true);
      }));
      var stats = mailboxStats(mails);
      var box = c.el('div', 'wbp-a-mail-stats');
      box.appendChild(c.el('div', 'wbp-a-section-title', '概覽'));
      [
        ['郵件總數', stats.total], ['未讀', stats.unread],
        ['星號', stats.starred], ['附件', stats.attachments]
      ].forEach(function (row) {
        var r = c.el('div', 'wbp-a-kv');
        r.appendChild(c.el('span', 'wbp-a-k', row[0]));
        r.appendChild(c.el('span', 'wbp-a-v', String(row[1])));
        box.appendChild(r);
      });
      sidebar.appendChild(box);
    }

    /* ---------- list ---------- */
    function renderList() {
      c.clear(listPane);
      var list = currentList();
      var head = c.el('div', 'wbp-a-mail-listhead');
      var folderLabel = state.label ? '🏷️ ' + state.label :
        FOLDERS.filter(function (f) { return f.id === state.folder; })[0].label;
      head.appendChild(c.el('div', 'wbp-a-toolbar-title',
        folderLabel + ' · ' + list.length + ' 封'));
      head.appendChild(c.selectBox([
        { value: 'newest', label: '最新' }, { value: 'oldest', label: '最舊' },
        { value: 'sender', label: '寄件人' }, { value: 'subject', label: '主旨' },
        { value: 'unread-first', label: '未讀優先' }, { value: 'priority', label: '優先級' }
      ], state.sort, function (v) {
        state.sort = v; prefs.sort = v;
        store.set('mail:prefs', prefs);
        renderList();
      }));
      listPane.appendChild(head);
      listPane.appendChild(c.searchBox('搜尋或 from:… label:… is:unread', function (q) {
        state.query = q;
        renderListItems();
      }));
      var bulk = c.el('div', 'wbp-a-mail-bulk');
      bulk.appendChild(c.btn(state.selecting ? '完成' : '選取', '', function () {
        state.selecting = !state.selecting;
        if (!state.selecting) state.selected = {};
        renderList();
      }));
      if (state.selecting) {
        bulk.appendChild(c.btn('全選', '', function () {
          list.forEach(function (m) { state.selected[m.id] = true; });
          renderListItems();
        }));
        bulk.appendChild(c.btn('標記已讀', '', function () { bulkAction('read'); }));
        bulk.appendChild(c.btn('封存', '', function () { bulkAction('archive'); }));
        bulk.appendChild(c.btn('刪除', 'danger', function () { bulkAction('trash'); }));
      } else {
        bulk.appendChild(c.btn('全部標記已讀', '', function () {
          list.forEach(function (m) { m.read = true; });
          save(); render();
        }));
      }
      listPane.appendChild(bulk);
      var quickRow = c.el('div', 'wbp-a-chiprow');
      [
        { label: '未讀', query: 'is:unread' },
        { label: '⭐ 星號', query: 'is:starred' },
        { label: '📎 附件', query: 'has:attachment' },
        { label: '🔴 高優先', query: '' },
        { label: '清除篩選', query: null }
      ].forEach(function (item) {
        quickRow.appendChild(c.chip(item.label,
          state.query === item.query && item.query !== null, function () {
            if (item.label === '🔴 高優先') {
              state.query = '';
              state.sort = 'priority';
            } else {
              state.query = item.query || '';
            }
            renderList();
          }));
      });
      listPane.appendChild(quickRow);

      var items = c.el('div', 'wbp-a-mail-items');
      listPane.appendChild(items);
      listPane._items = items;
      renderListItems();
    }
    function bulkAction(action) {
      var ids = Object.keys(state.selected).filter(function (id) { return state.selected[id]; });
      ids.forEach(function (id) {
        var mail = findMail(id);
        if (!mail) return;
        if (action === 'read') mail.read = true;
        else if (action === 'archive') mail.folder = 'archive';
        else if (action === 'trash') mail.folder = 'trash';
      });
      state.selected = {};
      save();
      render();
      c.toast(shell.root, ids.length + ' 封郵件已處理');
    }
    function renderListItems() {
      var items = listPane._items;
      if (!items) return;
      c.clear(items);
      var list = currentList();
      if (!list.length) {
        items.appendChild(c.emptyState('📭', '這個資料夾是空的',
          state.query ? '沒有符合搜尋的郵件' : '新郵件會出現在這裡'));
        return;
      }
      list.forEach(function (mail) {
        var row = c.el('div', 'wbp-a-mail-row' +
          (mail.read ? '' : ' unread') +
          (mail.id === state.activeId ? ' active' : '') +
          (state.selected[mail.id] ? ' selected' : ''));
        if (state.selecting) {
          row.appendChild(c.el('span', 'wbp-a-mail-check',
            state.selected[mail.id] ? '☑' : '☐'));
        }
        row.appendChild(c.avatar(mail.from, null, 38));
        var mid = c.el('div', 'wbp-a-mail-rowmid');
        var top = c.el('div', 'wbp-a-mail-rowtop');
        top.appendChild(c.el('span', 'wbp-a-mail-from',
          (mail.priority === 'high' ? '🔴 ' : '') + mail.from));
        top.appendChild(c.el('span', 'wbp-a-mail-time',
          c.relativeTime(mailTimestamp(mail))));
        mid.appendChild(top);
        mid.appendChild(c.el('div', 'wbp-a-mail-subject',
          (mail.starred ? '⭐ ' : '') + mail.subject +
          (mail.hasAttachment ? ' 📎' : '')));
        mid.appendChild(c.el('div', 'wbp-a-mail-snippet', snippet(mail, 72)));
        if (mail.labels && mail.labels.length) {
          var labelRow = c.el('div', 'wbp-a-mail-labels');
          mail.labels.forEach(function (label) {
            labelRow.appendChild(c.el('span', 'wbp-a-label-chip', label));
          });
          mid.appendChild(labelRow);
        }
        row.appendChild(mid);
        var star = c.iconBtn(mail.starred ? '⭐' : '☆', '星號', function (ev) {
          ev.stopPropagation();
          mail.starred = !mail.starred;
          save(); render();
        });
        row.appendChild(star);
        row.addEventListener('click', function () {
          if (state.selecting) {
            state.selected[mail.id] = !state.selected[mail.id];
            renderListItems();
            return;
          }
          state.activeId = mail.id;
          mail.read = true;
          save();
          renderSidebar();
          renderListItems();
          renderReader();
        });
        items.appendChild(row);
      });
    }

    /* ---------- reader ---------- */
    function renderReader() {
      c.clear(readPane);
      var mail = findMail(state.activeId);
      if (!mail) {
        readPane.appendChild(c.emptyState('✉️', '選擇一封郵件',
          '點左側列表閱讀內容'));
        return;
      }
      var head = c.el('div', 'wbp-a-mail-readhead');
      head.appendChild(c.el('div', 'wbp-a-mail-readsubject', mail.subject));
      var meta = c.el('div', 'wbp-a-mail-readmeta');
      meta.appendChild(c.avatar(mail.from, null, 42));
      var metaText = c.el('div', '');
      metaText.appendChild(c.el('div', 'wbp-a-mail-from',
        mail.from + ' <' + mail.fromEmail + '>'));
      metaText.appendChild(c.el('div', 'wbp-a-mail-time',
        '寄給 ' + (mail.to || 'me@whiskybosspad.example') + ' · ' +
        new Date(mailTimestamp(mail)).toLocaleString() +
        (mail.priority === 'high' ? ' · 🔴 高優先級' : '')));
      meta.appendChild(metaText);
      head.appendChild(meta);
      if (mail.labels && mail.labels.length) {
        var labelRow = c.el('div', 'wbp-a-mail-labels');
        mail.labels.forEach(function (label) {
          labelRow.appendChild(c.el('span', 'wbp-a-label-chip', '🏷️ ' + label));
        });
        head.appendChild(labelRow);
      }
      var score = spamScore(mail);
      if (score >= 3) {
        head.appendChild(c.el('div', 'wbp-a-mail-spamwarn',
          '⚠️ 這封郵件帶有垃圾郵件特徵（評分 ' + score + '，示意偵測），請小心連結。'));
      }
      readPane.appendChild(head);

      var actions = c.el('div', 'wbp-a-mail-actions');
      actions.appendChild(c.btn('↩ 回覆', 'primary', function () {
        compose({
          to: mail.fromEmail,
          subject: /^re:/i.test(mail.subject) ? mail.subject : 'Re: ' + mail.subject,
          body: quoteForReply(mail)
        });
      }));
      actions.appendChild(c.btn('↪ 轉寄', '', function () {
        compose({
          subject: 'Fwd: ' + mail.subject,
          body: '\n\n--- Forwarded message ---\nFrom: ' + mail.from +
            ' <' + mail.fromEmail + '>\nSubject: ' + mail.subject + '\n\n' + mail.body
        });
      }));
      actions.appendChild(c.btn(mail.starred ? '⭐ 取消星號' : '☆ 加星號', '', function () {
        mail.starred = !mail.starred; save(); render();
      }));
      actions.appendChild(c.btn('🗄️ 封存', '', function () {
        mail.folder = 'archive'; save(); render();
        c.toast(shell.root, '已封存');
      }));
      actions.appendChild(c.btn('🏷️ 標籤', '', function () { labelPicker(mail); }));
      actions.appendChild(c.btn(mail.folder === 'trash' ? '還原' : '🗑️ 刪除', 'danger', function () {
        mail.folder = mail.folder === 'trash' ? 'inbox' : 'trash';
        save(); render();
      }));
      readPane.appendChild(actions);

      var body = c.el('div', 'wbp-a-mail-body');
      mail.body.split('\n').forEach(function (line) {
        body.appendChild(c.el('p', '', line || ' '));
      });
      readPane.appendChild(body);

      if (mail.hasAttachment) {
        var att = c.el('div', 'wbp-a-mail-attachment');
        att.appendChild(c.el('span', '', '📎 ' + (mail.attachmentName || 'attachment')));
        att.appendChild(c.btn('下載（示意）', '', function () {
          c.downloadText(mail.attachmentName || 'attachment.txt',
            'Simulated attachment from ' + mail.from + '\nSubject: ' + mail.subject);
        }));
        readPane.appendChild(att);
      }
      var thread = threadGroups(mails).filter(function (group) {
        return group.mails.some(function (m) { return m.id === mail.id; });
      })[0];
      if (thread && thread.mails.length > 1) {
        var threadBox = c.el('div', 'wbp-a-mail-thread');
        threadBox.appendChild(c.el('div', 'wbp-a-section-title',
          '同一討論串 · ' + thread.mails.length + ' 封'));
        thread.mails.forEach(function (m) {
          var row = c.btn('', 'wbp-a-list-btn', function () {
            state.activeId = m.id; m.read = true; save(); render();
          });
          row.textContent = m.from + ' — ' + snippet(m, 60);
          threadBox.appendChild(row);
        });
        readPane.appendChild(threadBox);
      }
    }
    function labelPicker(mail) {
      var m = c.modal(shell.root, '標籤');
      (D().mailLabels || []).forEach(function (label) {
        var active = (mail.labels || []).indexOf(label) >= 0;
        m.body.appendChild(c.btn((active ? '☑ ' : '☐ ') + label, 'wbp-a-list-btn', function () {
          mail.labels = mail.labels || [];
          if (active) mail.labels = mail.labels.filter(function (l) { return l !== label; });
          else mail.labels.push(label);
          save(); m.close(); render();
        }));
      });
      m.foot.appendChild(c.btn('關閉', '', function () { m.close(); }));
    }

    /* ---------- compose ---------- */
    function compose(draft) {
      draft = draft || {};
      var m = c.modal(shell.root, draft.id ? '編輯草稿' : '撰寫郵件');
      m.box.classList.add('wbp-a-compose-modal');
      var toInput = c.textInput(draft.to || '', '收件人 email（逗號分隔）');
      var ccInput = c.textInput(draft.cc || '', '副本（選填）');
      var subjectInput = c.textInput(draft.subject || '', '主旨');
      var bodyInput = c.el('textarea', 'wbp-a-compose-body');
      bodyInput.rows = 12;
      bodyInput.value = draft.body || ('\n\n' + prefs.signature);
      var errorBox = c.el('div', 'wbp-a-compose-errors');
      m.body.appendChild(c.field('收件人', toInput));
      m.body.appendChild(c.field('副本', ccInput));
      m.body.appendChild(c.field('主旨', subjectInput));
      m.body.appendChild(c.field('內文', bodyInput));
      var attachRow = c.el('div', 'wbp-a-btnrow');
      var attached = draft.attachmentName || '';
      var attachLabel = c.el('span', 'wbp-a-note', attached ? '📎 ' + attached : '無附件');
      attachRow.appendChild(c.btn('📎 附加檔案（示意）', '', function () {
        attached = ['photo.jpg', 'report.pdf', 'notes.txt', 'invoice.pdf']
          [Math.floor(Math.random() * 4)];
        attachLabel.textContent = '📎 ' + attached;
      }));
      attachRow.appendChild(attachLabel);
      m.body.appendChild(attachRow);
      m.body.appendChild(errorBox);
      function collect() {
        return {
          to: toInput.value, cc: ccInput.value,
          subject: subjectInput.value, body: bodyInput.value,
          attachmentName: attached
        };
      }
      var autosave = setInterval(function () {
        var d = collect();
        if (d.to || d.subject || d.body.trim()) {
          store.set('mail:autosave', d);
        }
      }, 4000);
      function closeCompose() {
        clearInterval(autosave);
        m.close();
      }
      m.foot.appendChild(c.btn('捨棄', 'danger', function () {
        store.set('mail:autosave', null);
        closeCompose();
      }));
      m.foot.appendChild(c.btn('存草稿', '', function () {
        var d = collect();
        var mail = {
          id: draft.id || c.uid('mail'), from: 'Me',
          fromEmail: 'me@whiskybosspad.example', to: d.to, cc: d.cc,
          subject: d.subject || '(無主旨)', body: d.body, kind: 'draft',
          folder: 'drafts', read: true, starred: false, labels: [],
          hasAttachment: !!attached, attachmentName: attached,
          priority: 'normal', ts: Date.now()
        };
        mails = mails.filter(function (x) { return x.id !== mail.id; });
        mails.unshift(mail);
        save();
        closeCompose();
        state.folder = 'drafts';
        render();
        c.toast(shell.root, '草稿已儲存');
      }));
      m.foot.appendChild(c.btn('📤 寄出（模擬）', 'primary', function () {
        var d = collect();
        var validation = validateCompose(d);
        c.clear(errorBox);
        if (!validation.ok) {
          validation.errors.forEach(function (err) {
            errorBox.appendChild(c.el('div', 'wbp-a-error', '⚠️ ' + err));
          });
          return;
        }
        var mail = {
          id: c.uid('mail'), from: 'Me',
          fromEmail: 'me@whiskybosspad.example', to: d.to, cc: d.cc,
          subject: d.subject, body: d.body, kind: 'sent',
          folder: 'sent', read: true, starred: false, labels: [],
          hasAttachment: !!attached, attachmentName: attached,
          priority: 'normal', ts: Date.now()
        };
        mails.unshift(mail);
        if (draft.id) {
          mails = mails.filter(function (x) { return x.id !== draft.id; });
        }
        save();
        store.set('mail:autosave', null);
        closeCompose();
        state.folder = 'sent';
        state.activeId = mail.id;
        render();
        c.toast(shell.root, '郵件已寄出（模擬，不會真的送出）');
        c.notify(ctx, '郵件', '已寄出：' + d.subject);
        later(function () {
          receiveSimulated(false, 'Re: ' + d.subject);
        }, 9000);
      }));
      toInput.focus();
    }

    /* ---------- rules / stats / incoming ---------- */
    function rulesEditor() {
      var m = c.modal(shell.root, '篩選規則');
      m.body.appendChild(c.el('p', 'wbp-a-note',
        '新郵件（模擬）會依規則自動加標籤、封存或加星號。'));
      function renderRules() {
        var list = m.body.querySelector('.wbp-a-rules-list');
        if (list) list.remove();
        list = c.el('div', 'wbp-a-rules-list');
        rules.forEach(function (rule, index) {
          var row = c.el('div', 'wbp-a-rule-row');
          row.appendChild(c.toggle('', rule.enabled, function (v) {
            rule.enabled = v;
            store.set('mail:rules', rules);
          }));
          row.appendChild(c.el('span', 'wbp-a-rule-text',
            '若 ' + rule.field + ' 包含「' + rule.contains + '」→ ' +
            rule.action + (rule.value ? ' ' + rule.value : '')));
          row.appendChild(c.iconBtn('🗑️', '刪除規則', function () {
            rules.splice(index, 1);
            store.set('mail:rules', rules);
            renderRules();
          }));
          list.appendChild(row);
        });
        m.body.appendChild(list);
      }
      renderRules();
      var fieldSel = c.selectBox([
        { value: 'from', label: '寄件人' },
        { value: 'subject', label: '主旨' },
        { value: 'any', label: '任何欄位' }
      ], 'from', function () {});
      var containsInput = c.textInput('', '包含文字');
      var actionSel = c.selectBox([
        { value: 'label', label: '加標籤' }, { value: 'archive', label: '封存' },
        { value: 'star', label: '加星號' }, { value: 'read', label: '標記已讀' },
        { value: 'trash', label: '移至垃圾桶' }
      ], 'label', function () {});
      var valueSel = c.selectBox(
        (D().mailLabels || []).map(function (l) { return { value: l, label: l }; }),
        'Important', function () {});
      m.body.appendChild(c.field('欄位', fieldSel));
      m.body.appendChild(c.field('包含', containsInput));
      m.body.appendChild(c.field('動作', actionSel));
      m.body.appendChild(c.field('標籤值', valueSel));
      m.body.appendChild(c.btn('＋ 新增規則', 'primary', function () {
        if (!containsInput.value.trim()) return;
        rules.push({
          id: c.uid('rule'), field: fieldSel.value,
          contains: containsInput.value.trim(), action: actionSel.value,
          value: actionSel.value === 'label' ? valueSel.value : '',
          enabled: true
        });
        store.set('mail:rules', rules);
        containsInput.value = '';
        renderRules();
      }));
      m.foot.appendChild(c.btn('套用到現有郵件', '', function () {
        var changed = 0;
        mails.forEach(function (mail) {
          if (applyRules(mail, rules).length) changed++;
        });
        save(); render();
        c.toast(shell.root, '規則已套用，' + changed + ' 封郵件被處理');
      }));
      m.foot.appendChild(c.btn('關閉', '', function () { m.close(); }));
    }
    function statsModal() {
      var m = c.modal(shell.root, '信箱統計');
      var stats = mailboxStats(mails);
      m.body.appendChild(c.el('div', 'wbp-a-section-title', '最常往來寄件人'));
      var senderChart = c.el('canvas', 'wbp-a-chart');
      m.body.appendChild(senderChart);
      var topSenders = stats.senders.slice(0, 8);
      c.barChart(senderChart,
        topSenders.map(function (s) { return s.count; }),
        topSenders.map(function (s) { return s.name.split(' ')[0]; }),
        { width: 520, height: 180, valueLabels: true });
      m.body.appendChild(c.el('div', 'wbp-a-section-title', '郵件類型'));
      stats.kinds.forEach(function (kind) {
        var row = c.el('div', 'wbp-a-kv');
        row.appendChild(c.el('span', 'wbp-a-k', kind.name));
        row.appendChild(c.el('span', 'wbp-a-v', kind.count + ' 封'));
        m.body.appendChild(row);
      });
      m.foot.appendChild(c.btn('關閉', '', function () { m.close(); }));
    }
    function receiveSimulated(manual, subjectOverride) {
      var templates = D().mailIncoming || [];
      if (!templates.length) return;
      var template = templates[Math.floor(Math.random() * templates.length)];
      var mail = {
        id: c.uid('mail'), from: template.from, fromEmail: template.fromEmail,
        to: 'me@whiskybosspad.example',
        subject: subjectOverride || template.subject,
        body: template.body, kind: template.kind, folder: 'inbox',
        read: false, starred: false, labels: [],
        hasAttachment: Math.random() < 0.2,
        attachmentName: 'attachment.pdf',
        priority: Math.random() < 0.15 ? 'high' : 'normal',
        ts: Date.now()
      };
      var actions = applyRules(mail, rules);
      mails.unshift(mail);
      save();
      render();
      c.notify(ctx, '✉️ ' + mail.from, mail.subject);
      if (manual) {
        c.toast(shell.root, '收到模擬郵件：' + mail.subject +
          (actions.length ? '（規則：' + actions.join('、') + '）' : ''));
      }
      if (prefs.sound !== false) c.popSound();
    }

    function render() {
      renderSidebar();
      renderList();
      renderReader();
    }
    shell.tools.appendChild(c.btn('✏️ 撰寫', 'primary', function () { compose({}); }));
    shell.tools.appendChild(c.btn('📩 收信（模擬）', '', function () {
      receiveSimulated(true);
    }));
    var autosave = store.get('mail:autosave', null);
    render();
    if (autosave && (autosave.subject || autosave.to)) {
      c.toast(shell.root, '有一封未寄出的草稿自動儲存，點「撰寫」可重新開始');
    }
    if (prefs.autoIncoming) {
      later(function () { receiveSimulated(false); }, 60000);
    }
    return function destroy() {
      destroyed = true;
      timers.forEach(function (t) { clearTimeout(t); });
    };
  }

  if (typeof WBP.registerApp === 'function') {
    WBP.registerApp({
      id: 'mail', name: '郵件', icon: '✉️', category: 'Productivity', open: open
    });
  }
})(typeof window !== 'undefined' ? window : globalThis);

/* WhiskyBossPad — core-store.js
   App Store app (id: store).
   Copyright © 2026 WhiskyBoss. All Rights Reserved.
   Fingerprint: WHISKYBOSSPAD-1003-152369230D615122 */
'use strict';

(function (global) {
  var WBP = global.WBP || (global.WBP = {});
  var U = WBP.Utils;
  function el() { return WBP.ui.el.apply(null, arguments); }
  function on(node, event, fn) { return WBP.ui.on(node, event, fn); }

  var Logic = WBP.StoreLogic = {};
  Logic.allApps = function () {
    return WBP.registry.list({ includeHidden: true }).map(function (app) {
      return { app: app, meta: WBP.Data.storeMetaFor(app), installed: WBP.isInstalled(app.id) };
    });
  };
  Logic.filter = function (items, query, category) {
    return items.filter(function (item) {
      if (category && category !== '全部' && item.meta.category !== category) return false;
      if (query) {
        var hay = (item.app.name + ' ' + item.app.id + ' ' + item.meta.blurb + ' ' +
          item.meta.category).toLowerCase();
        if (hay.indexOf(String(query).toLowerCase()) < 0 &&
            U.fuzzyScore(query, item.app.name) < 40) return false;
      }
      return true;
    });
  };
  Logic.sort = function (items, mode) {
    var copy = items.slice();
    if (mode === 'rating') copy.sort(function (a, b) { return b.meta.rating - a.meta.rating; });
    else if (mode === 'popular') copy.sort(function (a, b) { return b.meta.ratingCount - a.meta.ratingCount; });
    else if (mode === 'size') copy.sort(function (a, b) { return a.meta.sizeMB - b.meta.sizeMB; });
    else if (mode === 'name') copy.sort(function (a, b) { return a.app.name.localeCompare(b.app.name); });
    else if (mode === 'updated') copy.sort(function (a, b) { return a.meta.updatedDaysAgo - b.meta.updatedDaysAgo; });
    return copy;
  };
  Logic.updates = function (items) {
    return items.filter(function (item) {
      return item.installed && item.meta.updatedDaysAgo <= 30;
    }).sort(function (a, b) { return a.meta.updatedDaysAgo - b.meta.updatedDaysAgo; });
  };
  Logic.toggleInstall = function (appId) {
    var next = !WBP.isInstalled(appId);
    WBP.setInstalled(appId, next);
    return next;
  };
  Logic.wishlist = function () { return WBP.storage.get('store-wishlist', []); };
  Logic.toggleWishlist = function (appId) {
    var list = Logic.wishlist();
    var index = list.indexOf(appId);
    if (index >= 0) list.splice(index, 1); else list.push(appId);
    WBP.storage.set('store-wishlist', list);
    return index < 0;
  };
  Logic.charts = function (items, limit) {
    return Logic.sort(items, 'popular').slice(0, limit || 10);
  };

  function appCard(item, rerender) {
    var app = item.app, meta = item.meta;
    var card = el('div', 'wbp-store-card');
    var head = el('button', 'wbp-store-card-head');
    head.type = 'button';
    var glyph = el('span', 'wbp-app-glyph wbp-store-glyph', app.icon || '▦');
    glyph.style.background = WBP.categoryColor(app);
    head.appendChild(glyph);
    var text = el('span', 'wbp-store-card-text');
    text.appendChild(el('span', 'wbp-store-card-name', app.name));
    text.appendChild(el('span', 'wbp-store-card-meta',
      meta.category + ' · ★ ' + meta.rating + ' · ' + meta.sizeMB + ' MB'));
    head.appendChild(text);
    on(head, 'click', function () { rerender({ view: 'detail', appId: app.id }); });
    card.appendChild(head);
    card.appendChild(el('div', 'wbp-store-card-blurb', meta.blurb));
    var actions = el('div', 'wbp-store-card-actions');
    if (item.installed) {
      actions.appendChild(WBP.ui.button('開啟', function () { WBP.openApp(app.id); },
        'wbp-btn-primary wbp-btn-small'));
      if (app.id !== 'settings' && app.id !== 'store') {
        actions.appendChild(WBP.ui.button('隱藏', function () {
          Logic.toggleInstall(app.id);
          WBP.notify('已隱藏', app.name + ' 已從主畫面移除，可在此重新顯示。');
          rerender({});
        }, 'wbp-btn-small'));
      }
    } else {
      actions.appendChild(WBP.ui.button('取得', function () {
        Logic.toggleInstall(app.id);
        WBP.notify('已安裝', app.name + ' 已加入主畫面（示意安裝）。', { appId: 'store' });
        rerender({});
      }, 'wbp-btn-primary wbp-btn-small'));
    }
    var wished = Logic.wishlist().indexOf(app.id) >= 0;
    actions.appendChild(WBP.ui.button(wished ? '♥ 已收藏' : '♡ 收藏', function () {
      Logic.toggleWishlist(app.id);
      rerender({});
    }, 'wbp-btn-small wbp-wishlist-btn' + (wished ? ' active' : '')));
    card.appendChild(actions);
    return card;
  }

  function detailView(item, rerender) {
    var app = item.app, meta = item.meta;
    var wrap = el('div', 'wbp-store-detail');
    wrap.appendChild(WBP.ui.button('← 返回', function () { rerender({ view: 'browse' }); },
      'wbp-btn-small'));
    var hero = el('div', 'wbp-store-hero');
    var glyph = el('span', 'wbp-app-glyph wbp-store-hero-glyph', app.icon || '▦');
    glyph.style.background = WBP.categoryColor(app);
    hero.appendChild(glyph);
    var heroText = el('div', 'wbp-store-hero-text');
    heroText.appendChild(el('h2', 'wbp-store-hero-name', app.name));
    heroText.appendChild(el('div', 'wbp-store-hero-meta',
      meta.developer + ' · ' + meta.category + ' · ' + meta.ageRating));
    heroText.appendChild(el('div', 'wbp-store-hero-blurb', meta.blurb));
    var actions = el('div', 'wbp-store-card-actions');
    if (item.installed) {
      actions.appendChild(WBP.ui.button('開啟', function () { WBP.openApp(app.id); },
        'wbp-btn-primary'));
      if (app.id !== 'settings' && app.id !== 'store') {
        actions.appendChild(WBP.ui.button('隱藏 App', function () {
          Logic.toggleInstall(app.id);
          rerender({});
        }));
      }
    } else {
      actions.appendChild(WBP.ui.button('取得', function () {
        Logic.toggleInstall(app.id);
        rerender({});
      }, 'wbp-btn-primary'));
    }
    heroText.appendChild(actions);
    hero.appendChild(heroText);
    wrap.appendChild(hero);
    var stats = el('div', 'wbp-stat-row');
    stats.appendChild(WBP.ui.stat('評分', '★ ' + meta.rating, U.formatCompact(meta.ratingCount) + ' 則'));
    stats.appendChild(WBP.ui.stat('大小', meta.sizeMB + ' MB'));
    stats.appendChild(WBP.ui.stat('版本', meta.version, meta.updatedDaysAgo + ' 天前更新'));
    stats.appendChild(WBP.ui.stat('年齡', meta.ageRating));
    wrap.appendChild(stats);
    var shots = el('div', 'wbp-store-shots');
    meta.screenshots.forEach(function (caption) {
      var shot = el('div', 'wbp-store-shot', caption);
      shot.style.background = 'linear-gradient(150deg,' + WBP.categoryColor(app) + ',#1c1c2e)';
      shots.appendChild(shot);
    });
    wrap.appendChild(shots);
    var features = WBP.ui.section('功能特色');
    var chips = el('div', 'wbp-chip-row');
    meta.features.forEach(function (f) { chips.appendChild(WBP.ui.chip(f)); });
    features.appendChild(chips);
    wrap.appendChild(features);
    var history = WBP.ui.section('版本紀錄');
    meta.versionHistory.forEach(function (v) {
      history.appendChild(WBP.ui.row('版本 ' + v.version,
        v.daysAgo + ' 天前 · ' + v.notes));
    });
    wrap.appendChild(history);
    var reviews = WBP.ui.section('評論（示意）');
    meta.reviews.forEach(function (r) {
      reviews.appendChild(WBP.ui.card(
        r.author + ' · ' + '★'.repeat(r.stars), r.text));
    });
    wrap.appendChild(reviews);
    var privacy = WBP.ui.section('App 隱私');
    meta.privacy.forEach(function (p) { privacy.appendChild(WBP.ui.row(p, '✓')); });
    privacy.appendChild(el('div', 'wbp-muted-note',
      '商店資料為示意；所有 App 皆在本機瀏覽器執行。'));
    wrap.appendChild(privacy);
    var related = Logic.allApps().filter(function (other) {
      return other.app.id !== app.id && other.meta.category === meta.category;
    }).slice(0, 4);
    if (related.length) {
      var relSection = WBP.ui.section('你可能也喜歡');
      var grid = el('div', 'wbp-store-grid');
      related.forEach(function (other) { grid.appendChild(appCard(other, rerender)); });
      relSection.appendChild(grid);
      wrap.appendChild(relSection);
    }
    return wrap;
  }

  function openStore(root, ctx) {
    var state = {
      view: 'browse', category: '全部', query: '', sort: 'popular',
      appId: ctx.args && ctx.args.appId
    };
    if (state.appId) state.view = 'detail';
    function render(patch) {
      Object.assign(state, patch || {});
      WBP.ui.clear(root);
      var layout = el('div', 'wbp-store-layout');
      var sidebar = el('div', 'wbp-store-sidebar');
      sidebar.appendChild(el('h2', 'wbp-app-heading', 'App Store'));
      sidebar.appendChild(el('div', 'wbp-muted-note', '示意商店 · 安裝即顯示於主畫面'));
      [['browse', '探索'], ['charts', '排行榜'], ['wishlist', '願望清單'], ['updates', '更新'],
       ['installed', '已安裝'], ['hidden', '已隱藏']].forEach(function (entry) {
        var btn = el('button', 'wbp-sidebar-item' +
          (state.view === entry[0] ? ' active' : ''), entry[1]);
        btn.type = 'button';
        on(btn, 'click', function () { render({ view: entry[0] }); });
        sidebar.appendChild(btn);
      });
      sidebar.appendChild(el('div', 'wbp-sidebar-heading', '分類'));
      var categories = ['全部'].concat(WBP.Data.STORE_CATEGORIES.map(function (c) { return c.name; }));
      categories.forEach(function (cat) {
        var btn = el('button', 'wbp-sidebar-item' +
          (state.category === cat && state.view === 'browse' ? ' active' : ''), cat);
        btn.type = 'button';
        on(btn, 'click', function () { render({ view: 'browse', category: cat }); });
        sidebar.appendChild(btn);
      });
      layout.appendChild(sidebar);
      var main = el('div', 'wbp-store-main');
      var items = Logic.allApps();
      if (state.view === 'detail' && state.appId) {
        var item = items.filter(function (i) { return i.app.id === state.appId; })[0];
        if (item) main.appendChild(detailView(item, render));
        else main.appendChild(WBP.ui.emptyState('▦', '找不到 App', state.appId));
      } else {
        var search = WBP.ui.searchInput('搜尋 App', function (v) {
          state.query = v;
          renderResults();
        });
        search.input.value = state.query;
        main.appendChild(search);
        var toolbar = el('div', 'wbp-store-toolbar');
        toolbar.appendChild(WBP.ui.segmented([
          { value: 'popular', label: '熱門' }, { value: 'rating', label: '評分' },
          { value: 'updated', label: '最近更新' }, { value: 'name', label: '名稱' },
          { value: 'size', label: '大小' }
        ], state.sort, function (v) { render({ sort: v }); }));
        main.appendChild(toolbar);
        var results = el('div', 'wbp-store-results');
        main.appendChild(results);
        function renderResults() {
          WBP.ui.clear(results);
          var list = items;
          if (state.view === 'charts') list = Logic.charts(list, 20);
          else if (state.view === 'wishlist') list = list.filter(function (i) {
              return Logic.wishlist().indexOf(i.app.id) >= 0;
            });
          else if (state.view === 'updates') list = Logic.updates(list);
          else if (state.view === 'installed') list = list.filter(function (i) { return i.installed; });
          else if (state.view === 'hidden') list = list.filter(function (i) { return !i.installed; });
          else list = Logic.filter(list, state.query, state.category);
          if (state.view !== 'charts') list = Logic.sort(list, state.sort);
          if (state.view === 'browse' && !state.query && state.category === '全部') {
            WBP.Data.STORE_COLLECTIONS.forEach(function (collection) {
              var section = WBP.ui.section(collection.title);
              section.appendChild(el('div', 'wbp-muted-note', collection.subtitle));
              var grid = el('div', 'wbp-store-grid');
              collection.appIds.forEach(function (id) {
                var found = items.filter(function (i) { return i.app.id === id; })[0];
                if (found) grid.appendChild(appCard(found, render));
              });
              section.appendChild(grid);
              results.appendChild(section);
            });
          }
          var heading = {
            browse: state.category === '全部' ? '全部 App' : state.category,
            charts: '排行榜', wishlist: '願望清單', updates: '可用更新', installed: '已安裝', hidden: '已隱藏'
          }[state.view];
          results.appendChild(el('h3', 'wbp-section-title',
            heading + '（' + list.length + '）'));
          if (!list.length) {
            results.appendChild(WBP.ui.emptyState('▦', '沒有符合的 App',
              state.view === 'hidden' ? '隱藏的 App 會出現在這裡。' : '換個搜尋關鍵字試試。'));
          }
          var grid = el('div', 'wbp-store-grid');
          list.forEach(function (item) { grid.appendChild(appCard(item, render)); });
          results.appendChild(grid);
        }
        renderResults();
      }
      layout.appendChild(main);
      root.appendChild(layout);
    }
    render({});
    var off = WBP.bus.on('registry:change', function () { render({}); });
    return function () { off(); };
  }

  if (typeof WBP !== 'undefined') {
    var storeDef = {
      id: 'store', name: 'App Store', icon: '🛍️', category: 'Utilities',
      color: '#0a84ff', description: '瀏覽、安裝或隱藏 WhiskyBossPad App（示意商店）。',
      open: openStore
    };
    if (WBP.registerApp) WBP.registerApp(storeDef);
    else (WBP._pendingApps = WBP._pendingApps || []).push(storeDef);
  }
})(typeof window !== 'undefined' ? window : globalThis);

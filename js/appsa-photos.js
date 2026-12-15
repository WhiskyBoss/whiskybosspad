/* WhiskyBossPad Photos — Copyright (c) WhiskyBoss, All Rights Reserved. */
(function (g) {
  'use strict';
  g.WBP = g.WBP || {};
  var WBP = g.WBP;
  function C() { return WBP.AppsACommon; }
  function D() { return WBP.AppsAData || {}; }
  function clamp(v, lo, hi) { return v < lo ? lo : (v > hi ? hi : v); }

  /* ================= pure logic ================= */
  function photoDate(photo, now) {
    if (photo.takenAt) return new Date(photo.takenAt);
    now = now || new Date();
    var d = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    d.setDate(d.getDate() - (photo.daysAgo || 0));
    return d;
  }
  function seedLibrary(scenes, now) {
    return (scenes || []).map(function (s) {
      var copy = {};
      Object.keys(s).forEach(function (k) { copy[k] = s[k]; });
      copy.source = 'seed';
      copy.takenAt = photoDate(s, now).getTime();
      copy.deleted = false;
      copy.edit = null;
      return copy;
    });
  }
  function mergeLibrary(seed, user, overrides) {
    var byId = {};
    var out = [];
    seed.concat(user || []).forEach(function (p) {
      if (byId[p.id]) return;
      byId[p.id] = p;
      out.push(p);
    });
    overrides = overrides || {};
    out.forEach(function (p) {
      var o = overrides[p.id];
      if (!o) return;
      if (o.favorite != null) p.favorite = o.favorite;
      if (o.deleted != null) p.deleted = o.deleted;
      if (o.album) p.album = o.album;
      if (o.edit) p.edit = o.edit;
      if (o.titleZh) p.titleZh = o.titleZh;
      if (o.tags) p.tags = o.tags;
    });
    return out;
  }
  function visiblePhotos(photos, opts) {
    opts = opts || {};
    var list = photos.filter(function (p) {
      if (opts.trash) return !!p.deleted;
      if (p.deleted) return false;
      if (opts.album && opts.album !== 'All' && p.album !== opts.album) return false;
      if (opts.favoritesOnly && !p.favorite) return false;
      if (opts.type && p.type !== opts.type) return false;
      if (opts.place && p.place !== opts.place) return false;
      if (opts.year && photoDate(p).getFullYear() !== opts.year) return false;
      if (opts.query) {
        var hay = [p.title, p.titleZh, p.place, p.album, p.type]
          .concat(p.tags || []).join(' ').toLowerCase();
        var terms = opts.query.toLowerCase().split(/\s+/).filter(Boolean);
        for (var i = 0; i < terms.length; i++) {
          if (hay.indexOf(terms[i]) < 0) return false;
        }
      }
      return true;
    });
    var sort = opts.sort || 'newest';
    list.sort(function (a, b) {
      if (sort === 'oldest') return photoDate(a) - photoDate(b);
      if (sort === 'title') return String(a.title).localeCompare(String(b.title));
      if (sort === 'place') return String(a.place).localeCompare(String(b.place));
      if (sort === 'favorites') {
        return (b.favorite ? 1 : 0) - (a.favorite ? 1 : 0) || photoDate(b) - photoDate(a);
      }
      return photoDate(b) - photoDate(a);
    });
    return list;
  }
  function albumSummaries(photos) {
    var map = {};
    var order = [];
    photos.forEach(function (p) {
      if (p.deleted) return;
      var name = p.album || 'Unsorted';
      if (!map[name]) {
        map[name] = { name: name, count: 0, cover: p, favorites: 0, newest: 0 };
        order.push(name);
      }
      map[name].count++;
      if (p.favorite) map[name].favorites++;
      var t = photoDate(p).getTime();
      if (t > map[name].newest) { map[name].newest = t; map[name].cover = p; }
    });
    return order.map(function (n) { return map[n]; })
      .sort(function (a, b) { return b.count - a.count; });
  }
  function groupByMonth(photos) {
    var groups = {};
    var order = [];
    photos.forEach(function (p) {
      var d = photoDate(p);
      var key = d.getFullYear() + '-' + (d.getMonth() + 1);
      if (!groups[key]) {
        groups[key] = {
          key: key,
          label: d.getFullYear() + ' 年 ' + (d.getMonth() + 1) + ' 月',
          items: []
        };
        order.push(key);
      }
      groups[key].items.push(p);
    });
    return order.map(function (k) { return groups[k]; });
  }
  function memoriesOnThisDay(photos, now) {
    now = now || new Date();
    return photos.filter(function (p) {
      if (p.deleted) return false;
      var d = photoDate(p, now);
      return d.getMonth() === now.getMonth() && d.getDate() === now.getDate() &&
        d.getFullYear() !== now.getFullYear();
    });
  }
  function libraryStats(photos) {
    var alive = photos.filter(function (p) { return !p.deleted; });
    var places = {}, types = {}, years = {};
    alive.forEach(function (p) {
      places[p.place] = (places[p.place] || 0) + 1;
      types[p.type] = (types[p.type] || 0) + 1;
      var y = photoDate(p).getFullYear();
      years[y] = (years[y] || 0) + 1;
    });
    function top(map) {
      return Object.keys(map).map(function (k) { return { name: k, count: map[k] }; })
        .sort(function (a, b) { return b.count - a.count; });
    }
    return {
      total: alive.length,
      favorites: alive.filter(function (p) { return p.favorite; }).length,
      trashed: photos.length - alive.length,
      userPhotos: alive.filter(function (p) { return p.source !== 'seed'; }).length,
      places: top(places), types: top(types), years: top(years),
      albums: albumSummaries(photos).length
    };
  }
  function findDuplicates(photos) {
    var seen = {};
    var dupes = [];
    photos.forEach(function (p) {
      if (p.deleted) return;
      var key = p.seed + '|' + p.title;
      if (seen[key]) dupes.push({ original: seen[key], duplicate: p });
      else seen[key] = p;
    });
    return dupes;
  }
  var CROP_ASPECTS = [
    { id: 'free', label: '自由', ratio: 0 },
    { id: '1:1', label: '1:1', ratio: 1 },
    { id: '4:3', label: '4:3', ratio: 4 / 3 },
    { id: '3:2', label: '3:2', ratio: 3 / 2 },
    { id: '16:9', label: '16:9', ratio: 16 / 9 },
    { id: '9:16', label: '9:16', ratio: 9 / 16 }
  ];
  function cropRect(srcW, srcH, aspectId, zoom, offsetX, offsetY) {
    var ratio = 0;
    CROP_ASPECTS.forEach(function (a) { if (a.id === aspectId) ratio = a.ratio; });
    zoom = clamp(zoom || 1, 1, 4);
    var w = srcW / zoom, h = srcH / zoom;
    if (ratio) {
      if (w / h > ratio) w = h * ratio;
      else h = w / ratio;
    }
    var cx = srcW / 2 + (offsetX || 0) * srcW * 0.25;
    var cy = srcH / 2 + (offsetY || 0) * srcH * 0.25;
    return {
      x: clamp(cx - w / 2, 0, srcW - w),
      y: clamp(cy - h / 2, 0, srcH - h),
      w: w, h: h
    };
  }
  function defaultEdit() {
    return {
      filterId: 'filter-0', brightness: 1, contrast: 1, saturate: 1,
      rotate: 0, flipH: false, flipV: false,
      cropAspect: 'free', cropZoom: 1, cropX: 0, cropY: 0, straighten: 0
    };
  }
  function normalizeEdit(edit) {
    var e = defaultEdit();
    if (!edit) return e;
    Object.keys(e).forEach(function (k) {
      if (edit[k] != null) e[k] = edit[k];
    });
    e.brightness = clamp(e.brightness, 0.4, 1.8);
    e.contrast = clamp(e.contrast, 0.4, 1.8);
    e.saturate = clamp(e.saturate, 0, 2.4);
    e.rotate = ((e.rotate % 360) + 360) % 360;
    e.cropZoom = clamp(e.cropZoom, 1, 4);
    e.straighten = clamp(e.straighten, -15, 15);
    return e;
  }
  function editTransformCss(edit) {
    var e = normalizeEdit(edit);
    var parts = [];
    if (e.rotate) parts.push('rotate(' + e.rotate + 'deg)');
    if (e.straighten) parts.push('rotate(' + e.straighten + 'deg)');
    if (e.flipH) parts.push('scaleX(-1)');
    if (e.flipV) parts.push('scaleY(-1)');
    if (e.cropZoom !== 1) parts.push('scale(' + e.cropZoom + ')');
    return parts.length ? parts.join(' ') : 'none';
  }
  function slideshowOrder(photos, mode, seed) {
    var list = photos.slice();
    if (mode === 'favorites-first') {
      list.sort(function (a, b) {
        return (b.favorite ? 1 : 0) - (a.favorite ? 1 : 0);
      });
    } else if (mode === 'shuffle') {
      var rand = C() ? C().rng(seed || 7) : Math.random;
      for (var i = list.length - 1; i > 0; i--) {
        var j = Math.floor(rand() * (i + 1));
        var t = list[i]; list[i] = list[j]; list[j] = t;
      }
    } else if (mode === 'oldest') {
      list.sort(function (a, b) { return photoDate(a) - photoDate(b); });
    }
    return list;
  }
  function exportManifest(photos) {
    return photos.filter(function (p) { return !p.deleted; }).map(function (p) {
      return {
        id: p.id, title: p.title, titleZh: p.titleZh, place: p.place,
        album: p.album, favorite: !!p.favorite, tags: p.tags || [],
        takenAt: new Date(photoDate(p)).toISOString(), exif: p.exif || '',
        source: p.source || 'seed'
      };
    });
  }
  function suggestTags(photo) {
    var base = [photo.type, String(photo.place || '').toLowerCase().replace(/\s+/g, '-')];
    var season = ['winter', 'winter', 'spring', 'spring', 'spring', 'summer',
      'summer', 'summer', 'autumn', 'autumn', 'autumn', 'winter'][photoDate(photo).getMonth()];
    base.push(season);
    if (photo.favorite) base.push('favourite');
    return base.filter(function (t, i) { return t && base.indexOf(t) === i; });
  }

  WBP.AppsAPhotos = {
    photoDate: photoDate, seedLibrary: seedLibrary, mergeLibrary: mergeLibrary,
    visiblePhotos: visiblePhotos, albumSummaries: albumSummaries,
    groupByMonth: groupByMonth, memoriesOnThisDay: memoriesOnThisDay,
    libraryStats: libraryStats, findDuplicates: findDuplicates,
    CROP_ASPECTS: CROP_ASPECTS, cropRect: cropRect, defaultEdit: defaultEdit,
    normalizeEdit: normalizeEdit, editTransformCss: editTransformCss,
    slideshowOrder: slideshowOrder, exportManifest: exportManifest,
    suggestTags: suggestTags
  };

  /* ================= UI ================= */
  function open(el, ctx) {
    var c = C(), store = c.store(ctx);
    var seed = seedLibrary(D().scenes || []);
    var overrides = store.get('photos:overrides', {});
    var customAlbums = store.get('photos:albums', []);
    var prefs = store.get('photos:prefs', {
      view: 'library', sort: 'newest', thumbSize: 150,
      slideshowSec: 3, groupByMonth: true
    });
    var photos = [];
    function reload() {
      var user = store.get('photos:user', []);
      photos = mergeLibrary(seedLibrary(D().scenes || []), user, overrides);
    }
    reload();

    var state = {
      view: prefs.view || 'library', album: 'All', query: '',
      favoritesOnly: false, type: '', place: '', sort: prefs.sort || 'newest',
      selected: {}, selecting: false, currentId: null
    };
    var shell = c.appShell(el, 'wbp-a-photos', '🖼️ 照片 Photos',
      '生成場景示意圖庫 + 相機拍攝的照片');
    var layout = c.el('div', 'wbp-a-photos-layout');
    var sidebar = c.el('div', 'wbp-a-photos-side');
    var main = c.el('div', 'wbp-a-photos-main');
    layout.appendChild(sidebar);
    layout.appendChild(main);
    shell.body.appendChild(layout);
    var slideshowTimer = null, destroyed = false;

    function saveOverrides() { store.set('photos:overrides', overrides); }
    function savePrefs() {
      prefs.view = state.view; prefs.sort = state.sort;
      store.set('photos:prefs', prefs);
    }
    function setOverride(id, patch) {
      overrides[id] = overrides[id] || {};
      Object.keys(patch).forEach(function (k) { overrides[id][k] = patch[k]; });
      saveOverrides();
      reload();
    }
    function findPhoto(id) {
      var found = null;
      photos.forEach(function (p) { if (p.id === id) found = p; });
      return found;
    }
    function photoNode(photo, w, h) {
      var wrap = c.el('div', 'wbp-a-photo-media');
      var edit = normalizeEdit(photo.edit);
      var filters = D().filters || [];
      var filter = filters[0];
      filters.forEach(function (f) { if (f.id === edit.filterId) filter = f; });
      if (photo.dataUrl) {
        var img = document.createElement('img');
        img.src = photo.dataUrl;
        img.alt = photo.title;
        img.style.filter = filter ? c.filterCss(filter, edit) : 'none';
        img.style.transform = editTransformCss(edit);
        wrap.appendChild(img);
      } else {
        var thumb = c.sceneThumb(photo, w, h);
        thumb.style.filter = filter ? c.filterCss(filter, edit) : 'none';
        thumb.style.transform = editTransformCss(edit);
        wrap.appendChild(thumb);
      }
      return wrap;
    }

    /* ---------- sidebar ---------- */
    function renderSidebar() {
      c.clear(sidebar);
      var stats = libraryStats(photos);
      var navItems = [
        { id: 'library', label: '📚 圖庫', count: stats.total },
        { id: 'albums', label: '📁 相簿', count: stats.albums },
        { id: 'favorites', label: '❤️ 我的最愛', count: stats.favorites },
        { id: 'memories', label: '✨ 回憶（那年今日）', count: memoriesOnThisDay(photos).length },
        { id: 'places', label: '📍 地點', count: stats.places.length },
        { id: 'trash', label: '🗑️ 最近刪除', count: stats.trashed }
      ];
      navItems.forEach(function (item) {
        var b = c.btn('', 'wbp-a-side-item' + (state.view === item.id ? ' active' : ''), function () {
          state.view = item.id;
          state.album = 'All';
          savePrefs();
          render();
        });
        b.appendChild(c.el('span', 'wbp-a-side-label', item.label));
        b.appendChild(c.el('span', 'wbp-a-side-count', String(item.count)));
        sidebar.appendChild(b);
      });
      sidebar.appendChild(c.el('div', 'wbp-a-section-title', '相簿 Albums'));
      var allBtn = c.btn('', 'wbp-a-side-item' + (state.album === 'All' && state.view === 'library' ? ' active' : ''), function () {
        state.view = 'library'; state.album = 'All'; render();
      });
      allBtn.appendChild(c.el('span', 'wbp-a-side-label', '全部照片'));
      allBtn.appendChild(c.el('span', 'wbp-a-side-count', String(stats.total)));
      sidebar.appendChild(allBtn);
      albumSummaries(photos).forEach(function (a) {
        var b = c.btn('', 'wbp-a-side-item' + (state.album === a.name ? ' active' : ''), function () {
          state.view = 'library'; state.album = a.name; render();
        });
        b.appendChild(c.el('span', 'wbp-a-side-label', '📁 ' + a.name));
        b.appendChild(c.el('span', 'wbp-a-side-count', String(a.count)));
        sidebar.appendChild(b);
      });
      customAlbums.forEach(function (name) {
        if (albumSummaries(photos).some(function (a) { return a.name === name; })) return;
        var b = c.btn('', 'wbp-a-side-item', function () {
          state.view = 'library'; state.album = name; render();
        });
        b.appendChild(c.el('span', 'wbp-a-side-label', '📁 ' + name + '（空）'));
        sidebar.appendChild(b);
      });
      sidebar.appendChild(c.btn('＋ 新增相簿', 'wbp-a-side-add', function () {
        var m = c.modal(shell.root, '新增相簿');
        var input = c.textInput('', '相簿名稱');
        m.body.appendChild(c.field('名稱', input));
        m.foot.appendChild(c.btn('取消', '', function () { m.close(); }));
        m.foot.appendChild(c.btn('建立', 'primary', function () {
          var name = input.value.trim();
          if (!name) return;
          if (customAlbums.indexOf(name) < 0) customAlbums.push(name);
          store.set('photos:albums', customAlbums);
          m.close();
          state.view = 'library'; state.album = name;
          render();
          c.toast(shell.root, '已建立相簿「' + name + '」');
        }));
        input.focus();
      }));
      var statBox = c.el('div', 'wbp-a-photos-stats');
      statBox.appendChild(c.el('div', 'wbp-a-section-title', '圖庫統計'));
      [
        ['照片總數', stats.total], ['我的最愛', stats.favorites],
        ['相機拍攝', stats.userPhotos], ['地點', stats.places.length],
        ['重複照片', findDuplicates(photos).length]
      ].forEach(function (row) {
        var r = c.el('div', 'wbp-a-kv');
        r.appendChild(c.el('span', 'wbp-a-k', row[0]));
        r.appendChild(c.el('span', 'wbp-a-v', String(row[1])));
        statBox.appendChild(r);
      });
      sidebar.appendChild(statBox);
    }

    /* ---------- toolbar ---------- */
    function currentList() {
      if (state.view === 'trash') return visiblePhotos(photos, { trash: true, query: state.query, sort: state.sort });
      if (state.view === 'favorites') {
        return visiblePhotos(photos, { favoritesOnly: true, query: state.query, sort: state.sort });
      }
      if (state.view === 'memories') {
        var mem = memoriesOnThisDay(photos);
        return mem.length ? mem : visiblePhotos(photos, { sort: 'oldest' }).slice(0, 12);
      }
      return visiblePhotos(photos, {
        album: state.album, query: state.query, sort: state.sort,
        type: state.type, place: state.place
      });
    }
    function renderToolbar(list) {
      var bar = c.el('div', 'wbp-a-toolbar');
      var titles = {
        library: state.album === 'All' ? '全部照片' : state.album,
        albums: '相簿', favorites: '我的最愛', memories: '回憶',
        places: '地點', trash: '最近刪除'
      };
      bar.appendChild(c.el('div', 'wbp-a-toolbar-title',
        (titles[state.view] || '照片') + ' · ' + list.length + ' 張'));
      bar.appendChild(c.searchBox('搜尋標題、地點、標籤…', function (q) {
        state.query = q; renderMain();
      }));
      bar.appendChild(c.selectBox([
        { value: 'newest', label: '最新優先' }, { value: 'oldest', label: '最舊優先' },
        { value: 'title', label: '依標題' }, { value: 'place', label: '依地點' },
        { value: 'favorites', label: '最愛優先' }
      ], state.sort, function (v) { state.sort = v; savePrefs(); renderMain(); }));
      bar.appendChild(c.btn(state.selecting ? '完成選取' : '選取', '', function () {
        state.selecting = !state.selecting;
        if (!state.selecting) state.selected = {};
        renderMain();
      }));
      bar.appendChild(c.btn('▶ 幻燈片', 'primary', function () { startSlideshow(list); }));
      return bar;
    }
    function selectionBar(list) {
      var ids = Object.keys(state.selected).filter(function (id) { return state.selected[id]; });
      if (!state.selecting) return null;
      var bar = c.el('div', 'wbp-a-selection-bar');
      bar.appendChild(c.el('span', '', '已選 ' + ids.length + ' 張'));
      bar.appendChild(c.btn('全選', '', function () {
        list.forEach(function (p) { state.selected[p.id] = true; });
        renderMain();
      }));
      bar.appendChild(c.btn('❤️ 最愛', '', function () {
        ids.forEach(function (id) { setOverride(id, { favorite: true }); });
        render();
      }));
      bar.appendChild(c.btn('📁 移至相簿', '', function () { moveToAlbum(ids); }));
      bar.appendChild(c.btn(state.view === 'trash' ? '還原' : '🗑️ 刪除', 'danger', function () {
        ids.forEach(function (id) {
          setOverride(id, { deleted: state.view !== 'trash' });
        });
        state.selected = {};
        render();
        c.toast(shell.root, state.view === 'trash' ? '已還原照片' : '已移至最近刪除');
      }));
      bar.appendChild(c.btn('⬇ 匯出清單', '', function () {
        var chosen = photos.filter(function (p) { return state.selected[p.id]; });
        c.downloadText('photos-manifest.json',
          JSON.stringify(exportManifest(chosen.length ? chosen : list), null, 2),
          'application/json');
      }));
      return bar;
    }
    function moveToAlbum(ids) {
      if (!ids.length) { c.toast(shell.root, '請先選取照片'); return; }
      var m = c.modal(shell.root, '移至相簿');
      var names = c.unique(albumSummaries(photos).map(function (a) { return a.name; })
        .concat(customAlbums).concat(['Camera Roll', 'Travel', 'Family', 'Nature', 'City']));
      names.forEach(function (name) {
        m.body.appendChild(c.btn('📁 ' + name, 'wbp-a-list-btn', function () {
          ids.forEach(function (id) { setOverride(id, { album: name }); });
          m.close();
          state.selected = {};
          render();
          c.toast(shell.root, ids.length + ' 張照片已移至「' + name + '」');
        }));
      });
      m.foot.appendChild(c.btn('取消', '', function () { m.close(); }));
    }

    /* ---------- grid / albums / places ---------- */
    function photoCard(photo) {
      var card = c.el('div', 'wbp-a-photo-card' + (state.selected[photo.id] ? ' selected' : ''));
      card.appendChild(photoNode(photo, prefs.thumbSize, Math.round(prefs.thumbSize * 0.75)));
      if (photo.favorite) card.appendChild(c.el('span', 'wbp-a-photo-fav', '❤️'));
      if (state.selecting) {
        card.appendChild(c.el('span', 'wbp-a-photo-check', state.selected[photo.id] ? '☑' : '☐'));
      }
      var meta = c.el('div', 'wbp-a-photo-meta');
      meta.appendChild(c.el('div', 'wbp-a-photo-title', photo.titleZh || photo.title));
      meta.appendChild(c.el('div', 'wbp-a-photo-sub',
        photo.place + ' · ' + c.fmtDate(photoDate(photo))));
      card.appendChild(meta);
      card.addEventListener('click', function () {
        if (state.selecting) {
          state.selected[photo.id] = !state.selected[photo.id];
          renderMain();
        } else {
          openViewer(photo.id, currentList());
        }
      });
      return card;
    }
    function renderGrid(list) {
      var wrap = c.el('div', 'wbp-a-photos-scroll');
      if (!list.length) {
        wrap.appendChild(c.emptyState('🖼️', '沒有照片',
          state.view === 'trash' ? '刪除的照片會先放在這裡' : '換個搜尋關鍵字，或到相機拍一張'));
        if (state.view !== 'trash') {
          wrap.appendChild(c.btn('📷 開啟相機', 'primary', function () {
            if (ctx && ctx.openApp) ctx.openApp('camera');
          }));
        }
        return wrap;
      }
      if (state.view === 'memories' && !memoriesOnThisDay(photos).length) {
        wrap.appendChild(c.el('div', 'wbp-a-note', '今天沒有「那年今日」的照片，以下是圖庫中最早的回憶（示意）。'));
      }
      if (prefs.groupByMonth && state.view === 'library' && !state.query) {
        groupByMonth(list).forEach(function (group) {
          wrap.appendChild(c.el('div', 'wbp-a-section-title',
            group.label + ' · ' + group.items.length + ' 張'));
          var grid = c.el('div', 'wbp-a-photo-grid');
          grid.style.setProperty('--thumb', prefs.thumbSize + 'px');
          group.items.forEach(function (p) { grid.appendChild(photoCard(p)); });
          wrap.appendChild(grid);
        });
      } else {
        var grid2 = c.el('div', 'wbp-a-photo-grid');
        grid2.style.setProperty('--thumb', prefs.thumbSize + 'px');
        list.forEach(function (p) { grid2.appendChild(photoCard(p)); });
        wrap.appendChild(grid2);
      }
      return wrap;
    }
    function renderAlbums() {
      var wrap = c.el('div', 'wbp-a-photos-scroll');
      var grid = c.el('div', 'wbp-a-album-grid');
      albumSummaries(photos).forEach(function (a) {
        var card = c.el('div', 'wbp-a-album-card');
        card.appendChild(photoNode(a.cover, 240, 170));
        card.appendChild(c.el('div', 'wbp-a-album-name', a.name));
        card.appendChild(c.el('div', 'wbp-a-album-sub',
          a.count + ' 張 · ❤️ ' + a.favorites));
        card.addEventListener('click', function () {
          state.view = 'library'; state.album = a.name; render();
        });
        grid.appendChild(card);
      });
      customAlbums.forEach(function (name) {
        if (albumSummaries(photos).some(function (a) { return a.name === name; })) return;
        var card = c.el('div', 'wbp-a-album-card empty-album');
        card.appendChild(c.el('div', 'wbp-a-album-empty-icon', '📁'));
        card.appendChild(c.el('div', 'wbp-a-album-name', name));
        card.appendChild(c.el('div', 'wbp-a-album-sub', '0 張'));
        grid.appendChild(card);
      });
      wrap.appendChild(grid);
      return wrap;
    }
    function renderPlaces() {
      var wrap = c.el('div', 'wbp-a-photos-scroll');
      var stats = libraryStats(photos);
      stats.places.forEach(function (place) {
        var row = c.el('div', 'wbp-a-place-row');
        var first = visiblePhotos(photos, { place: place.name })[0];
        if (first) row.appendChild(photoNode(first, 96, 72));
        var info = c.el('div', 'wbp-a-place-info');
        info.appendChild(c.el('div', 'wbp-a-place-name', '📍 ' + place.name));
        info.appendChild(c.el('div', 'wbp-a-place-sub', place.count + ' 張照片'));
        row.appendChild(info);
        row.appendChild(c.btn('查看', '', function () {
          state.view = 'library'; state.place = place.name; state.album = 'All'; render();
        }));
        row.appendChild(c.btn('🗺️ 地圖', '', function () {
          if (ctx && ctx.openApp) ctx.openApp('maps', { query: place.name });
        }));
        wrap.appendChild(row);
      });
      if (state.place) {
        wrap.insertBefore(c.btn('✕ 清除地點篩選：' + state.place, '', function () {
          state.place = ''; render();
        }), wrap.firstChild);
      }
      return wrap;
    }
    function renderMain() {
      c.clear(main);
      var list = currentList();
      main.appendChild(renderToolbar(list));
      var selBar = selectionBar(list);
      if (selBar) main.appendChild(selBar);
      var sizeRow = c.el('div', 'wbp-a-photos-sizerow');
      sizeRow.appendChild(c.slider('縮圖大小', 90, 240, prefs.thumbSize, 10, function (v) {
        prefs.thumbSize = v; store.set('photos:prefs', prefs); renderMain();
      }, function (v) { return v + 'px'; }));
      sizeRow.appendChild(c.toggle('依月份分組', prefs.groupByMonth, function (v) {
        prefs.groupByMonth = v; store.set('photos:prefs', prefs); renderMain();
      }));
      sizeRow.appendChild(c.slider('幻燈片間隔', 1, 10, prefs.slideshowSec, 1, function (v) {
        prefs.slideshowSec = v; store.set('photos:prefs', prefs);
      }, function (v) { return v + ' 秒'; }));
      main.appendChild(sizeRow);
      var filterRow = c.el('div', 'wbp-a-chiprow');
      filterRow.appendChild(c.chip('全部類型', !state.type, function () {
        state.type = ''; renderMain();
      }));
      c.unique(photos.map(function (photo) { return photo.type; }))
        .slice(0, 12).forEach(function (type) {
          var sample = photos.filter(function (photo) {
            return photo.type === type;
          })[0];
          filterRow.appendChild(c.chip(
            (sample.icon || '') + ' ' + (sample.typeZh || type),
            state.type === type, function () {
              state.type = state.type === type ? '' : type;
              state.view = 'library';
              renderMain();
            }));
        });
      if (state.place) {
        filterRow.appendChild(c.chip('📍 ' + state.place + ' ✕', true, function () {
          state.place = ''; renderMain();
        }));
      }
      main.appendChild(filterRow);

      if (state.view === 'albums') main.appendChild(renderAlbums());
      else if (state.view === 'places') main.appendChild(renderPlaces());
      else main.appendChild(renderGrid(list));
    }
    function render() { renderSidebar(); renderMain(); }

    /* ---------- viewer + editor ---------- */
    function openViewer(id, list) {
      var index = 0;
      list.forEach(function (p, i) { if (p.id === id) index = i; });
      var m = c.modal(shell.root, '照片');
      m.box.classList.add('wbp-a-viewer-modal');
      var stage = c.el('div', 'wbp-a-viewer-stage');
      var info = c.el('div', 'wbp-a-viewer-info');
      m.body.appendChild(stage);
      m.body.appendChild(info);
      function show() {
        var photo = list[index];
        if (!photo) return;
        state.currentId = photo.id;
        c.clear(stage);
        stage.appendChild(photoNode(photo, 720, 520));
        var nav = c.el('div', 'wbp-a-viewer-nav');
        nav.appendChild(c.iconBtn('‹', '上一張', function () {
          index = (index - 1 + list.length) % list.length; show();
        }));
        nav.appendChild(c.el('span', '', (index + 1) + ' / ' + list.length));
        nav.appendChild(c.iconBtn('›', '下一張', function () {
          index = (index + 1) % list.length; show();
        }));
        stage.appendChild(nav);
        c.clear(info);
        info.appendChild(c.el('div', 'wbp-a-viewer-title', photo.titleZh || photo.title));
        var rows = [
          ['檔名', photo.title],
          ['地點', photo.place],
          ['日期', c.fmtDateZh(photoDate(photo))],
          ['相簿', photo.album],
          ['類型', (photo.icon || '') + ' ' + (photo.typeZh || photo.type)],
          ['EXIF', photo.exif || '—'],
          ['標籤', (photo.tags || []).join('、') || '—'],
          ['來源', photo.source === 'seed' ? '生成場景（示意）' : '相機拍攝']
        ];
        rows.forEach(function (r) {
          var row = c.el('div', 'wbp-a-kv');
          row.appendChild(c.el('span', 'wbp-a-k', r[0]));
          row.appendChild(c.el('span', 'wbp-a-v', String(r[1])));
          info.appendChild(row);
        });
        var actions = c.el('div', 'wbp-a-viewer-actions');
        actions.appendChild(c.btn(photo.favorite ? '💔 取消最愛' : '❤️ 我的最愛', '', function () {
          setOverride(photo.id, { favorite: !photo.favorite });
          list = currentList();
          render();
          show();
        }));
        actions.appendChild(c.btn('✏️ 編輯', 'primary', function () {
          openEditor(photo, function () { list = currentList(); render(); show(); });
        }));
        actions.appendChild(c.btn('📁 相簿', '', function () { moveToAlbum([photo.id]); }));
        actions.appendChild(c.btn('🏷️ 建議標籤', '', function () {
          var tags = suggestTags(photo);
          setOverride(photo.id, { tags: tags });
          c.toast(shell.root, '標籤：' + tags.join('、'));
          list = currentList(); show();
        }));
        actions.appendChild(c.btn('⬇ 下載', '', function () {
          downloadPhoto(photo);
        }));
        actions.appendChild(c.btn(photo.deleted ? '還原' : '🗑️ 刪除', 'danger', function () {
          setOverride(photo.id, { deleted: !photo.deleted });
          m.close();
          render();
          c.toast(shell.root, photo.deleted ? '已還原' : '已移至最近刪除');
        }));
        info.appendChild(actions);
      }
      show();
      m.foot.appendChild(c.btn('▶ 幻燈片', '', function () {
        m.close(); startSlideshow(list, index);
      }));
      m.foot.appendChild(c.btn('關閉', '', function () { m.close(); }));
    }
    function downloadPhoto(photo) {
      if (photo.dataUrl) {
        c.downloadDataUrl(photo.title.replace(/\.[^.]+$/, '') + '.jpg', photo.dataUrl);
        return;
      }
      var canvas = document.createElement('canvas');
      canvas.width = 1280; canvas.height = 960;
      var ctx2 = canvas.getContext('2d');
      c.drawScene(ctx2, 1280, 960, photo, 0);
      var edit = normalizeEdit(photo.edit);
      try {
        var img = ctx2.getImageData(0, 0, 1280, 960);
        var filters = D().filters || [];
        var filter = filters[0];
        filters.forEach(function (f) { if (f.id === edit.filterId) filter = f; });
        if (WBP.AppsACamera && filter) {
          WBP.AppsACamera.applyFilterToPixels(img.data, filter, edit);
          ctx2.putImageData(img, 0, 0);
        }
      } catch (e) { /* keep raw scene */ }
      c.downloadDataUrl(photo.title.replace(/\.[^.]+$/, '') + '.png',
        canvas.toDataURL('image/png'));
      c.toast(shell.root, '已下載（生成場景示意圖）');
    }
    function openEditor(photo, onDone) {
      var edit = normalizeEdit(photo.edit);
      var m = c.modal(shell.root, '編輯照片');
      m.box.classList.add('wbp-a-editor-modal');
      var preview = c.el('div', 'wbp-a-editor-preview');
      var controls = c.el('div', 'wbp-a-editor-controls');
      m.body.appendChild(preview);
      m.body.appendChild(controls);
      function refreshPreview() {
        c.clear(preview);
        var draft = {};
        Object.keys(photo).forEach(function (k) { draft[k] = photo[k]; });
        draft.edit = edit;
        preview.appendChild(photoNode(draft, 560, 420));
        var rect = cropRect(1600, 1200, edit.cropAspect, edit.cropZoom, edit.cropX, edit.cropY);
        preview.appendChild(c.el('div', 'wbp-a-note',
          '裁切範圍 ' + Math.round(rect.w) + '×' + Math.round(rect.h) +
          ' @ (' + Math.round(rect.x) + ',' + Math.round(rect.y) + ')'));
      }
      controls.appendChild(c.el('div', 'wbp-a-section-title', '濾鏡'));
      var strip = c.el('div', 'wbp-a-cam-filters');
      (D().filters || []).forEach(function (f) {
        var item = c.el('button', 'wbp-a-cam-filter' + (f.id === edit.filterId ? ' active' : ''));
        var demo = c.sceneThumb(photo, 72, 54);
        demo.style.filter = c.filterCss(f);
        item.appendChild(demo);
        item.appendChild(c.el('span', '', f.nameZh));
        item.addEventListener('click', function () {
          edit.filterId = f.id;
          strip.querySelectorAll('.wbp-a-cam-filter').forEach(function (n) {
            n.classList.remove('active');
          });
          item.classList.add('active');
          refreshPreview();
        });
        strip.appendChild(item);
      });
      controls.appendChild(strip);
      controls.appendChild(c.slider('亮度', 0.4, 1.8, edit.brightness, 0.02, function (v) {
        edit.brightness = v; refreshPreview();
      }, function (v) { return Math.round(v * 100) + '%'; }));
      controls.appendChild(c.slider('對比', 0.4, 1.8, edit.contrast, 0.02, function (v) {
        edit.contrast = v; refreshPreview();
      }, function (v) { return Math.round(v * 100) + '%'; }));
      controls.appendChild(c.slider('飽和度', 0, 2.4, edit.saturate, 0.02, function (v) {
        edit.saturate = v; refreshPreview();
      }, function (v) { return Math.round(v * 100) + '%'; }));
      controls.appendChild(c.slider('拉直角度', -15, 15, edit.straighten, 0.5, function (v) {
        edit.straighten = v; refreshPreview();
      }, function (v) { return v + '°'; }));
      var rotateRow = c.el('div', 'wbp-a-btnrow');
      rotateRow.appendChild(c.btn('↺ 左轉', '', function () {
        edit.rotate = (edit.rotate + 270) % 360; refreshPreview();
      }));
      rotateRow.appendChild(c.btn('↻ 右轉', '', function () {
        edit.rotate = (edit.rotate + 90) % 360; refreshPreview();
      }));
      rotateRow.appendChild(c.btn('⇋ 水平翻轉', '', function () {
        edit.flipH = !edit.flipH; refreshPreview();
      }));
      rotateRow.appendChild(c.btn('⇵ 垂直翻轉', '', function () {
        edit.flipV = !edit.flipV; refreshPreview();
      }));
      controls.appendChild(rotateRow);
      controls.appendChild(c.field('裁切比例', c.selectBox(
        CROP_ASPECTS.map(function (a) { return { value: a.id, label: a.label }; }),
        edit.cropAspect, function (v) { edit.cropAspect = v; refreshPreview(); })));
      controls.appendChild(c.slider('裁切縮放', 1, 4, edit.cropZoom, 0.1, function (v) {
        edit.cropZoom = v; refreshPreview();
      }, function (v) { return v.toFixed(1) + '×'; }));
      controls.appendChild(c.slider('裁切水平偏移', -1, 1, edit.cropX, 0.05, function (v) {
        edit.cropX = v; refreshPreview();
      }, function (v) { return v.toFixed(2); }));
      controls.appendChild(c.slider('裁切垂直偏移', -1, 1, edit.cropY, 0.05, function (v) {
        edit.cropY = v; refreshPreview();
      }, function (v) { return v.toFixed(2); }));
      var titleInput = c.textInput(photo.titleZh || '', '照片標題');
      controls.appendChild(c.field('標題', titleInput));
      refreshPreview();
      m.foot.appendChild(c.btn('還原原圖', '', function () {
        edit = defaultEdit();
        refreshPreview();
        c.toast(shell.root, '已還原編輯（尚未儲存）');
      }));
      m.foot.appendChild(c.btn('取消', '', function () { m.close(); }));
      m.foot.appendChild(c.btn('儲存', 'primary', function () {
        setOverride(photo.id, { edit: edit, titleZh: titleInput.value.trim() || photo.titleZh });
        m.close();
        c.toast(shell.root, '編輯已儲存');
        if (onDone) onDone();
      }));
    }

    /* ---------- slideshow ---------- */
    function startSlideshow(list, startIndex) {
      if (!list.length) { c.toast(shell.root, '沒有可播放的照片'); return; }
      var order = slideshowOrder(list, 'favorites-first');
      var index = startIndex || 0;
      var overlay = c.el('div', 'wbp-a-slideshow');
      var stage = c.el('div', 'wbp-a-slideshow-stage');
      var caption = c.el('div', 'wbp-a-slideshow-caption');
      var controls = c.el('div', 'wbp-a-slideshow-controls');
      var playing = true;
      function show() {
        var photo = order[index % order.length];
        c.clear(stage);
        stage.appendChild(photoNode(photo, 960, 640));
        caption.textContent = (photo.titleZh || photo.title) + ' · ' + photo.place +
          ' · ' + c.fmtDate(photoDate(photo)) + '（' + (index % order.length + 1) +
          '/' + order.length + '）';
      }
      function next() { index = (index + 1) % order.length; show(); }
      function prev() { index = (index - 1 + order.length) % order.length; show(); }
      function schedule() {
        clearInterval(slideshowTimer);
        if (playing) slideshowTimer = setInterval(next, prefs.slideshowSec * 1000);
      }
      var playBtn = c.btn('⏸ 暫停', '', function () {
        playing = !playing;
        playBtn.textContent = playing ? '⏸ 暫停' : '▶ 播放';
        schedule();
      });
      controls.appendChild(c.btn('‹ 上一張', '', prev));
      controls.appendChild(playBtn);
      controls.appendChild(c.btn('下一張 ›', '', next));
      controls.appendChild(c.selectBox([
        { value: 'favorites-first', label: '最愛優先' },
        { value: 'newest', label: '最新優先' },
        { value: 'oldest', label: '最舊優先' },
        { value: 'shuffle', label: '隨機' }
      ], 'favorites-first', function (v) {
        order = slideshowOrder(list, v, Date.now() % 100000);
        index = 0; show();
      }));
      controls.appendChild(c.btn('✕ 結束', 'danger', closeShow));
      overlay.appendChild(stage);
      overlay.appendChild(caption);
      overlay.appendChild(controls);
      shell.root.appendChild(overlay);
      function closeShow() {
        clearInterval(slideshowTimer);
        if (overlay.parentNode) overlay.parentNode.removeChild(overlay);
        document.removeEventListener('keydown', onShowKey);
      }
      function onShowKey(ev) {
        if (ev.key === 'Escape') closeShow();
        else if (ev.key === 'ArrowRight') next();
        else if (ev.key === 'ArrowLeft') prev();
        else if (ev.code === 'Space') { ev.preventDefault(); playBtn.click(); }
      }
      document.addEventListener('keydown', onShowKey);
      show();
      schedule();
    }

    shell.tools.appendChild(c.btn('📷 相機', '', function () {
      if (ctx && ctx.openApp) ctx.openApp('camera');
    }));
    shell.tools.appendChild(c.btn('⬇ 匯出全部清單', '', function () {
      c.downloadText('photos-manifest.json',
        JSON.stringify(exportManifest(photos), null, 2), 'application/json');
    }));
    if (ctx && ctx.bus && typeof ctx.bus.on === 'function') {
      ctx.bus.on('photos:new', function () { if (!destroyed) { reload(); render(); } });
    }
    render();
    return function destroy() {
      destroyed = true;
      clearInterval(slideshowTimer);
    };
  }

  if (typeof WBP.registerApp === 'function') {
    WBP.registerApp({
      id: 'photos', name: '照片', icon: '🖼️', category: 'Media', open: open
    });
  }
})(typeof window !== 'undefined' ? window : globalThis);

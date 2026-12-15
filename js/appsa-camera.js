/* WhiskyBossPad Camera — Copyright (c) WhiskyBoss, All Rights Reserved. */
(function (g) {
  'use strict';
  g.WBP = g.WBP || {};
  var WBP = g.WBP;
  function C() { return WBP.AppsACommon; }
  function D() { return WBP.AppsAData || {}; }
  function clamp(v, lo, hi) { return v < lo ? lo : (v > hi ? hi : v); }

  /* ================= pure logic ================= */
  var MODES = [
    { id: 'photo', label: '照片', icon: '📷' },
    { id: 'portrait', label: '人像', icon: '🧑' },
    { id: 'pano', label: '全景', icon: '🌄' },
    { id: 'night', label: '夜間', icon: '🌙' },
    { id: 'burst', label: '連拍', icon: '💥' },
    { id: 'timelapse', label: '縮時', icon: '⏩' },
    { id: 'video', label: '錄影', icon: '🎥' },
    { id: 'slowmo', label: '慢動作', icon: '🐌' }
  ];
  var ASPECTS = [
    { id: '4:3', w: 4, h: 3 }, { id: '16:9', w: 16, h: 9 },
    { id: '1:1', w: 1, h: 1 }, { id: '3:2', w: 3, h: 2 }, { id: 'full', w: 0, h: 0 }
  ];
  function aspectRect(viewW, viewH, aspectId) {
    var a = null;
    ASPECTS.forEach(function (x) { if (x.id === aspectId) a = x; });
    if (!a || !a.w) return { x: 0, y: 0, w: viewW, h: viewH };
    var target = a.w / a.h;
    var w = viewW, h = viewW / target;
    if (h > viewH) { h = viewH; w = viewH * target; }
    return { x: (viewW - w) / 2, y: (viewH - h) / 2, w: w, h: h };
  }
  function zoomCropRect(srcW, srcH, zoom, focusX, focusY) {
    zoom = clamp(zoom || 1, 1, 10);
    var w = srcW / zoom, h = srcH / zoom;
    var cx = clamp(focusX == null ? 0.5 : focusX, 0, 1) * srcW;
    var cy = clamp(focusY == null ? 0.5 : focusY, 0, 1) * srcH;
    return {
      x: clamp(cx - w / 2, 0, srcW - w),
      y: clamp(cy - h / 2, 0, srcH - h),
      w: w, h: h, zoom: zoom
    };
  }
  function exposureValue(aperture, shutterSec, iso) {
    // EV100 = log2(N^2 / t); adjusted for ISO
    if (!aperture || !shutterSec) return 0;
    return Math.log2((aperture * aperture) / shutterSec) - Math.log2((iso || 100) / 100);
  }
  function suggestExposure(brightness01, mode) {
    // brightness 0..1 (scene luminance) -> aperture/shutter/iso triplet
    var ev = 2 + clamp(brightness01, 0, 1) * 13; // EV 2 (dark) .. 15 (bright sun)
    var aperture = mode === 'portrait' ? 1.8 : (ev > 11 ? 5.6 : (ev > 8 ? 2.8 : 1.8));
    var iso = ev < 5 ? 1600 : (ev < 7 ? 800 : (ev < 9 ? 400 : (ev < 11 ? 200 : 100)));
    if (mode === 'night') { aperture = 1.8; iso = Math.max(iso, 800); }
    var shutter = (aperture * aperture) / Math.pow(2, ev + Math.log2(iso / 100));
    shutter = clamp(shutter, 1 / 4000, mode === 'night' ? 2 : 1 / 15);
    return {
      aperture: aperture, iso: iso, shutterSec: shutter,
      shutterLabel: shutter >= 1 ? shutter.toFixed(1) + 's' : '1/' + Math.round(1 / shutter),
      ev: Math.round(ev * 10) / 10
    };
  }
  function histogramFromPixels(data, bins) {
    bins = bins || 32;
    var hist = new Array(bins).fill(0);
    var total = 0, sum = 0;
    for (var i = 0; i + 3 < data.length; i += 16) { // sample every 4th pixel
      var lum = 0.2126 * data[i] + 0.7152 * data[i + 1] + 0.0722 * data[i + 2];
      var b = Math.min(bins - 1, Math.floor(lum / 256 * bins));
      hist[b]++; total++; sum += lum;
    }
    return {
      bins: hist, total: total,
      mean: total ? sum / total / 255 : 0,
      clippedShadows: total ? hist[0] / total : 0,
      clippedHighlights: total ? hist[bins - 1] / total : 0
    };
  }
  function applyFilterToPixels(data, filter, extra) {
    // In-place RGBA adjustment mirroring the CSS filter params.
    var b = filter.brightness, c = filter.contrast, s = filter.saturate;
    if (extra) {
      b *= extra.brightness || 1; c *= extra.contrast || 1; s *= extra.saturate || 1;
    }
    var sep = filter.sepia || 0, warm = filter.warmth || 0;
    for (var i = 0; i + 3 < data.length; i += 4) {
      var r = data[i], gg = data[i + 1], bl = data[i + 2];
      r = ((r / 255 - 0.5) * c + 0.5) * 255 * b;
      gg = ((gg / 255 - 0.5) * c + 0.5) * 255 * b;
      bl = ((bl / 255 - 0.5) * c + 0.5) * 255 * b;
      var lum = 0.2126 * r + 0.7152 * gg + 0.0722 * bl;
      r = lum + (r - lum) * s;
      gg = lum + (gg - lum) * s;
      bl = lum + (bl - lum) * s;
      if (sep) {
        var sr = 0.393 * r + 0.769 * gg + 0.189 * bl;
        var sg = 0.349 * r + 0.686 * gg + 0.168 * bl;
        var sb = 0.272 * r + 0.534 * gg + 0.131 * bl;
        r = r + (sr - r) * sep;
        gg = gg + (sg - gg) * sep;
        bl = bl + (sb - bl) * sep;
      }
      if (warm) { r += warm * 26; bl -= warm * 26; }
      data[i] = clamp(r, 0, 255);
      data[i + 1] = clamp(gg, 0, 255);
      data[i + 2] = clamp(bl, 0, 255);
    }
    return data;
  }
  function vignetteAlpha(x, y, w, h, strength) {
    if (!strength) return 0;
    var dx = (x / w - 0.5) * 2, dy = (y / h - 0.5) * 2;
    var d = Math.sqrt(dx * dx + dy * dy) / Math.SQRT2;
    return clamp((d - 0.45) * strength * 1.6, 0, 0.85);
  }
  function gridLines(w, h, kind) {
    var lines = [];
    if (kind === 'thirds') {
      [1 / 3, 2 / 3].forEach(function (f) {
        lines.push({ x1: w * f, y1: 0, x2: w * f, y2: h });
        lines.push({ x1: 0, y1: h * f, x2: w, y2: h * f });
      });
    } else if (kind === 'golden') {
      [0.382, 0.618].forEach(function (f) {
        lines.push({ x1: w * f, y1: 0, x2: w * f, y2: h });
        lines.push({ x1: 0, y1: h * f, x2: w, y2: h * f });
      });
    } else if (kind === 'cross') {
      lines.push({ x1: w / 2, y1: 0, x2: w / 2, y2: h });
      lines.push({ x1: 0, y1: h / 2, x2: w, y2: h / 2 });
    } else if (kind === 'square') {
      for (var i = 1; i < 4; i++) {
        lines.push({ x1: w * i / 4, y1: 0, x2: w * i / 4, y2: h });
        lines.push({ x1: 0, y1: h * i / 4, x2: w, y2: h * i / 4 });
      }
    }
    return lines;
  }
  function captureFilename(date, mode, index) {
    var p = function (n) { return (n < 10 ? '0' : '') + n; };
    return 'IMG_' + date.getFullYear() + p(date.getMonth() + 1) + p(date.getDate()) +
      '_' + p(date.getHours()) + p(date.getMinutes()) + p(date.getSeconds()) +
      (mode && mode !== 'photo' ? '_' + mode.toUpperCase() : '') +
      (index ? '_' + index : '') + '.jpg';
  }
  function makePhotoRecord(opts) {
    var now = opts.date || new Date();
    return {
      id: opts.id || ('photo-' + now.getTime().toString(36) + '-' + Math.floor(Math.random() * 1e6).toString(36)),
      title: opts.title || captureFilename(now, opts.mode),
      titleZh: opts.titleZh || '相機拍攝',
      type: opts.sceneType || 'city',
      place: opts.place || 'WhiskyBossPad Camera',
      seed: opts.seed != null ? opts.seed : Math.floor(Math.random() * 100000),
      skyHue: opts.skyHue != null ? opts.skyHue : 210,
      groundHue: opts.groundHue != null ? opts.groundHue : 120,
      accentHue: opts.accentHue != null ? opts.accentHue : 30,
      sunX: opts.sunX != null ? opts.sunX : 0.72,
      sunY: opts.sunY != null ? opts.sunY : 0.26,
      tags: opts.tags || ['camera'],
      album: opts.album || 'Camera Roll',
      daysAgo: 0,
      takenAt: now.getTime(),
      favorite: false,
      filterId: opts.filterId || 'filter-0',
      dataUrl: opts.dataUrl || null,
      exif: opts.exif || 'PadCam Pro',
      source: opts.source || 'camera'
    };
  }
  function levelAngle(gamma, beta) {
    // deviceorientation gamma = left/right tilt
    var roll = clamp(gamma || 0, -45, 45);
    return { roll: roll, pitch: clamp(beta || 0, -90, 90), level: Math.abs(roll) < 1.5 };
  }
  function timelapsePlan(durationSec, intervalSec, fps) {
    var frames = Math.max(1, Math.floor(durationSec / Math.max(0.1, intervalSec)));
    return {
      frames: frames,
      outputSec: Math.round(frames / (fps || 30) * 10) / 10,
      speedup: Math.round(durationSec / Math.max(0.1, frames / (fps || 30)))
    };
  }
  function burstPlan(count, fps) {
    return { count: count, durationSec: Math.round(count / (fps || 10) * 100) / 100 };
  }
  function panoStitchPlan(viewFovDeg, overlap, totalDeg) {
    var step = viewFovDeg * (1 - clamp(overlap, 0, 0.9));
    var shots = Math.max(2, Math.ceil((totalDeg - viewFovDeg) / step) + 1);
    return { shots: shots, stepDeg: Math.round(step * 10) / 10 };
  }
  function storageEstimate(photoCount, avgKb) {
    var mb = photoCount * (avgKb || 2400) / 1024;
    return { mb: Math.round(mb * 10) / 10, gb: Math.round(mb / 1024 * 100) / 100 };
  }

  WBP.AppsACamera = {
    MODES: MODES, ASPECTS: ASPECTS, aspectRect: aspectRect, zoomCropRect: zoomCropRect,
    exposureValue: exposureValue, suggestExposure: suggestExposure,
    histogramFromPixels: histogramFromPixels, applyFilterToPixels: applyFilterToPixels,
    vignetteAlpha: vignetteAlpha, gridLines: gridLines, captureFilename: captureFilename,
    makePhotoRecord: makePhotoRecord, levelAngle: levelAngle,
    timelapsePlan: timelapsePlan, burstPlan: burstPlan, panoStitchPlan: panoStitchPlan,
    storageEstimate: storageEstimate
  };

  /* ================= UI ================= */
  function open(el, ctx) {
    var c = C(), store = c.store(ctx);
    var prefs = store.get('camera:prefs', {
      mode: 'photo', filterId: 'filter-0', grid: 'thirds', aspect: '4:3',
      flash: 'off', timerSec: 0, zoom: 1, exposure: 0, sceneIdx: 0,
      facing: 'environment', mirror: false, sound: true, saveToFs: true
    });
    var shell = c.appShell(el, 'wbp-a-camera', '📷 相機 Camera', '真實鏡頭（需授權）或生成場景示意');
    var filters = D().filters || [{ id: 'filter-0', name: 'Original', nameZh: '原圖', brightness: 1, contrast: 1, saturate: 1, sepia: 0, warmth: 0, vignette: 0 }];
    var scenes = D().scenes || [];
    var stream = null, usingCamera = false, destroyed = false;
    var rafId = null, focus = { x: 0.5, y: 0.5 }, recording = null, countdownTimer = null;
    var captured = store.get('photos:user', []);

    var layout = c.el('div', 'wbp-a-cam-layout');
    var stageWrap = c.el('div', 'wbp-a-cam-stage');
    var video = document.createElement('video');
    video.className = 'wbp-a-cam-video';
    video.playsInline = true; video.muted = true; video.autoplay = true;
    var canvas = c.el('canvas', 'wbp-a-cam-canvas');
    var overlay = c.el('canvas', 'wbp-a-cam-overlay');
    var focusBox = c.el('div', 'wbp-a-cam-focus');
    var statusBar = c.el('div', 'wbp-a-cam-status');
    var countdownEl = c.el('div', 'wbp-a-cam-countdown');
    var flashEl = c.el('div', 'wbp-a-cam-flash');
    stageWrap.appendChild(video);
    stageWrap.appendChild(canvas);
    stageWrap.appendChild(overlay);
    stageWrap.appendChild(focusBox);
    stageWrap.appendChild(statusBar);
    stageWrap.appendChild(countdownEl);
    stageWrap.appendChild(flashEl);

    var side = c.el('div', 'wbp-a-cam-side');
    layout.appendChild(stageWrap);
    layout.appendChild(side);
    shell.body.appendChild(layout);

    function currentFilter() {
      var f = filters[0];
      filters.forEach(function (x) { if (x.id === prefs.filterId) f = x; });
      return f;
    }
    function currentScene() {
      return scenes.length ? scenes[prefs.sceneIdx % scenes.length] : {
        seed: 42, type: 'mountain', skyHue: 210, groundHue: 120, accentHue: 30,
        sunX: 0.72, sunY: 0.26, title: 'Demo Scene', titleZh: '示意場景', place: 'Pad'
      };
    }
    function savePrefs() { store.set('camera:prefs', prefs); }
    function setStatus(text) { statusBar.textContent = text; }

    /* ---- mode strip ---- */
    var modeStrip = c.el('div', 'wbp-a-cam-modes');
    var modeBtns = {};
    MODES.forEach(function (m) {
      var b = c.btn(m.icon + ' ' + m.label, 'wbp-a-cam-mode' + (prefs.mode === m.id ? ' active' : ''), function () {
        prefs.mode = m.id; savePrefs(); refreshModes(); updateInfo();
      });
      modeBtns[m.id] = b;
      modeStrip.appendChild(b);
    });
    function refreshModes() {
      MODES.forEach(function (m) { modeBtns[m.id].classList.toggle('active', prefs.mode === m.id); });
    }
    side.appendChild(modeStrip);

    /* ---- shutter row ---- */
    var shutterRow = c.el('div', 'wbp-a-cam-shutter-row');
    var thumbBtn = c.el('button', 'wbp-a-cam-thumb');
    thumbBtn.title = '開啟照片';
    thumbBtn.addEventListener('click', function () {
      if (ctx && ctx.openApp) ctx.openApp('photos');
      else if (WBP.openApp) WBP.openApp('photos');
    });
    var shutter = c.el('button', 'wbp-a-cam-shutter');
    shutter.setAttribute('aria-label', '快門');
    shutter.addEventListener('click', onShutter);
    var flipBtn = c.iconBtn('🔄', '切換鏡頭 / 場景', function () {
      if (usingCamera) {
        prefs.facing = prefs.facing === 'environment' ? 'user' : 'environment';
        savePrefs(); startCamera();
      } else {
        prefs.sceneIdx = (prefs.sceneIdx + 1) % Math.max(1, scenes.length);
        savePrefs(); updateInfo();
      }
    });
    shutterRow.appendChild(thumbBtn);
    shutterRow.appendChild(shutter);
    shutterRow.appendChild(flipBtn);
    side.appendChild(shutterRow);
    function refreshThumb() {
      c.clear(thumbBtn);
      var last = captured[captured.length - 1];
      if (last && last.dataUrl) {
        var img = document.createElement('img');
        img.src = last.dataUrl; img.alt = last.title;
        thumbBtn.appendChild(img);
      } else if (last) {
        thumbBtn.appendChild(c.sceneThumb(last, 56, 56));
      } else {
        thumbBtn.textContent = '🖼️';
      }
    }
    refreshThumb();

    /* ---- controls ---- */
    var controls = c.el('div', 'wbp-a-cam-controls');
    side.appendChild(controls);
    var zoomSlider = c.slider('變焦 Zoom', 1, 5, prefs.zoom, 0.1, function (v) {
      prefs.zoom = v; savePrefs(); applyViewTransform();
    }, function (v) { return v.toFixed(1) + '×'; });
    controls.appendChild(zoomSlider);
    var expSlider = c.slider('曝光補償 EV', -2, 2, prefs.exposure, 0.1, function (v) {
      prefs.exposure = v; savePrefs(); applyViewTransform();
    }, function (v) { return (v > 0 ? '+' : '') + v.toFixed(1); });
    controls.appendChild(expSlider);

    var optRow = c.el('div', 'wbp-a-cam-optrow');
    optRow.appendChild(c.field('比例', c.selectBox(
      ASPECTS.map(function (a) { return { value: a.id, label: a.id }; }), prefs.aspect,
      function (v) { prefs.aspect = v; savePrefs(); })));
    optRow.appendChild(c.field('格線', c.selectBox([
      { value: 'off', label: '關閉' }, { value: 'thirds', label: '三分法' },
      { value: 'golden', label: '黃金分割' }, { value: 'cross', label: '十字' },
      { value: 'square', label: '九宮格+' }
    ], prefs.grid, function (v) { prefs.grid = v; savePrefs(); })));
    optRow.appendChild(c.field('閃光', c.selectBox([
      { value: 'off', label: '關' }, { value: 'on', label: '開' }, { value: 'auto', label: '自動' }
    ], prefs.flash, function (v) { prefs.flash = v; savePrefs(); })));
    optRow.appendChild(c.field('計時', c.selectBox([
      { value: '0', label: '關' }, { value: '3', label: '3 秒' }, { value: '10', label: '10 秒' }
    ], String(prefs.timerSec), function (v) { prefs.timerSec = +v; savePrefs(); })));
    controls.appendChild(optRow);

    var toggleRow = c.el('div', 'wbp-a-cam-toggles');
    toggleRow.appendChild(c.toggle('鏡像', prefs.mirror, function (v) {
      prefs.mirror = v; savePrefs(); applyViewTransform();
    }));
    toggleRow.appendChild(c.toggle('快門聲', prefs.sound, function (v) {
      prefs.sound = v; savePrefs();
    }));
    toggleRow.appendChild(c.toggle('存入檔案', prefs.saveToFs, function (v) {
      prefs.saveToFs = v; savePrefs();
    }));
    controls.appendChild(toggleRow);

    var sceneRow = c.el('div', 'wbp-a-cam-scenerow');
    var sceneSel = c.selectBox(
      scenes.slice(0, 80).map(function (s, i) { return { value: String(i), label: s.icon + ' ' + s.titleZh }; }),
      String(prefs.sceneIdx % Math.max(1, scenes.length)),
      function (v) { prefs.sceneIdx = +v; savePrefs(); updateInfo(); });
    sceneRow.appendChild(c.field('示意場景（無鏡頭時）', sceneSel));
    sceneRow.appendChild(c.btn('🎲 隨機場景', '', function () {
      prefs.sceneIdx = Math.floor(Math.random() * Math.max(1, scenes.length));
      sceneSel.value = String(prefs.sceneIdx);
      savePrefs(); updateInfo();
    }));
    controls.appendChild(sceneRow);

    var camBtnRow = c.el('div', 'wbp-a-cam-btnrow');
    var startBtn = c.btn('📹 啟用真實鏡頭', 'primary', function () { startCamera(); });
    var stopBtn = c.btn('⏹ 停止鏡頭', '', function () { stopCamera(); setStatus('已停止鏡頭，顯示生成場景（示意）'); });
    camBtnRow.appendChild(startBtn);
    camBtnRow.appendChild(stopBtn);
    controls.appendChild(camBtnRow);

    /* ---- filters strip ---- */
    side.appendChild(c.el('div', 'wbp-a-section-title', '濾鏡 Filters'));
    var filterStrip = c.el('div', 'wbp-a-cam-filters');
    var filterBtns = {};
    filters.forEach(function (f) {
      var item = c.el('button', 'wbp-a-cam-filter' + (f.id === prefs.filterId ? ' active' : ''));
      var demo = c.sceneThumb(currentScene(), 72, 54);
      demo.style.filter = c.filterCss(f);
      item.appendChild(demo);
      item.appendChild(c.el('span', '', f.nameZh));
      item.title = f.name;
      item.addEventListener('click', function () {
        prefs.filterId = f.id; savePrefs();
        Object.keys(filterBtns).forEach(function (k) {
          filterBtns[k].classList.toggle('active', k === f.id);
        });
        applyViewTransform(); updateInfo();
      });
      filterBtns[f.id] = item;
      filterStrip.appendChild(item);
    });
    side.appendChild(filterStrip);

    /* ---- info / histogram ---- */
    var infoBox = c.el('div', 'wbp-a-cam-info');
    side.appendChild(infoBox);
    var histCanvas = c.el('canvas', 'wbp-a-cam-hist');
    side.appendChild(c.el('div', 'wbp-a-section-title', '直方圖 Histogram'));
    side.appendChild(histCanvas);
    var planBox = c.el('div', 'wbp-a-cam-plan');
    side.appendChild(planBox);
    function updateInfo() {
      var scene = currentScene();
      var f = currentFilter();
      var exp = suggestExposure(0.55 + prefs.exposure * 0.12, prefs.mode);
      c.clear(infoBox);
      var rows = [
        ['來源', usingCamera ? '真實鏡頭（' + prefs.facing + '）' : '生成場景（示意）：' + scene.titleZh],
        ['模式', MODES.filter(function (m) { return m.id === prefs.mode; })[0].label],
        ['濾鏡', f.name + ' ' + f.nameZh],
        ['建議曝光', 'f/' + exp.aperture + ' · ' + exp.shutterLabel + ' · ISO ' + exp.iso + ' · EV ' + exp.ev],
        ['已拍攝', captured.length + ' 張（本機儲存）'],
        ['估計容量', storageEstimate(captured.length).mb + ' MB']
      ];
      rows.forEach(function (r) {
        var row = c.el('div', 'wbp-a-kv');
        row.appendChild(c.el('span', 'wbp-a-k', r[0]));
        row.appendChild(c.el('span', 'wbp-a-v', r[1]));
        infoBox.appendChild(row);
      });
      c.clear(planBox);
      var tl = timelapsePlan(600, 2, 30);
      var pano = panoStitchPlan(62, 0.3, 180);
      var burst = burstPlan(10, 10);
      planBox.appendChild(c.el('div', 'wbp-a-note',
        '縮時示意：10 分鐘每 2 秒一張 → ' + tl.frames + ' 幀 / ' + tl.outputSec + ' 秒影片（' + tl.speedup + '×）。' +
        '全景 180° 約需 ' + pano.shots + ' 張（步進 ' + pano.stepDeg + '°）。連拍 10 張約 ' + burst.durationSec + ' 秒。'));
    }

    function applyViewTransform() {
      var f = currentFilter();
      var extra = { brightness: Math.pow(2, prefs.exposure * 0.5) };
      var css = c.filterCss(f, extra);
      var transform = 'scale(' + prefs.zoom + ')' + (prefs.mirror ? ' scaleX(-1)' : '');
      video.style.filter = css; video.style.transform = transform;
      canvas.style.filter = css; canvas.style.transform = transform;
    }
    applyViewTransform();

    /* ---- stage sizing + render loop ---- */
    function stageSize() {
      var r = stageWrap.getBoundingClientRect();
      return { w: Math.max(320, Math.floor(r.width)), h: Math.max(300, Math.floor(r.height)) };
    }
    function drawOverlay(w, h) {
      var octx = c.fitCanvas(overlay, w, h);
      octx.clearRect(0, 0, w, h);
      var rect = aspectRect(w, h, prefs.aspect);
      octx.fillStyle = 'rgba(0,0,0,0.45)';
      if (rect.y > 0) { octx.fillRect(0, 0, w, rect.y); octx.fillRect(0, rect.y + rect.h, w, h - rect.y - rect.h); }
      if (rect.x > 0) { octx.fillRect(0, 0, rect.x, h); octx.fillRect(rect.x + rect.w, 0, w - rect.x - rect.w, h); }
      if (prefs.grid !== 'off') {
        octx.strokeStyle = 'rgba(255,255,255,0.55)';
        octx.lineWidth = 1;
        gridLines(rect.w, rect.h, prefs.grid).forEach(function (ln) {
          octx.beginPath();
          octx.moveTo(rect.x + ln.x1, rect.y + ln.y1);
          octx.lineTo(rect.x + ln.x2, rect.y + ln.y2);
          octx.stroke();
        });
      }
      // level indicator (simulated gentle sway when no sensor)
      var sway = Math.sin(Date.now() / 2400) * 2.2;
      var lvl = levelAngle(sway, 0);
      octx.save();
      octx.translate(w / 2, h - 34);
      octx.rotate(lvl.roll * Math.PI / 180);
      octx.strokeStyle = lvl.level ? '#7ac74f' : 'rgba(255,255,255,0.8)';
      octx.lineWidth = 2;
      octx.beginPath(); octx.moveTo(-46, 0); octx.lineTo(-12, 0);
      octx.moveTo(12, 0); octx.lineTo(46, 0); octx.stroke();
      octx.restore();
      octx.strokeStyle = 'rgba(255,255,255,0.5)';
      octx.beginPath(); octx.moveTo(w / 2 - 8, h - 34); octx.lineTo(w / 2 + 8, h - 34); octx.stroke();
      if (recording) {
        octx.fillStyle = '#ff4d4d';
        octx.beginPath(); octx.arc(26, 26, 8, 0, Math.PI * 2); octx.fill();
        octx.fillStyle = '#fff';
        octx.font = 'bold 15px system-ui, sans-serif';
        octx.fillText(c.durationText((Date.now() - recording.startedAt) / 1000), 44, 32);
      }
    }
    var frameCount = 0;
    function renderLoop() {
      if (destroyed) return;
      var size = stageSize();
      if (!usingCamera) {
        var ctx2 = c.fitCanvas(canvas, size.w, size.h);
        c.drawScene(ctx2, size.w, size.h, currentScene(), Date.now() / 1000);
      }
      drawOverlay(size.w, size.h);
      frameCount++;
      if (frameCount % 30 === 0) updateHistogram(size);
      rafId = requestAnimationFrame(renderLoop);
    }
    function updateHistogram(size) {
      try {
        var probe = document.createElement('canvas');
        probe.width = 96; probe.height = 72;
        var pctx = probe.getContext('2d');
        if (usingCamera && video.videoWidth) pctx.drawImage(video, 0, 0, 96, 72);
        else pctx.drawImage(canvas, 0, 0, 96, 72);
        var img = pctx.getImageData(0, 0, 96, 72);
        var hist = histogramFromPixels(img.data, 32);
        var maxBin = Math.max.apply(null, hist.bins.concat([1]));
        var hctx = c.fitCanvas(histCanvas, 300, 84);
        hctx.clearRect(0, 0, 300, 84);
        hist.bins.forEach(function (v, i) {
          var bh = 70 * v / maxBin;
          hctx.fillStyle = i === 0 || i === 31 ? '#e56363' : 'rgba(140,180,230,0.9)';
          hctx.fillRect(4 + i * 9.1, 76 - bh, 7.5, bh);
        });
        hctx.fillStyle = 'rgba(160,170,190,0.95)';
        hctx.font = '10px system-ui, sans-serif';
        hctx.fillText('平均亮度 ' + Math.round(hist.mean * 100) + '% · 暗部截斷 ' +
          Math.round(hist.clippedShadows * 100) + '% · 亮部截斷 ' +
          Math.round(hist.clippedHighlights * 100) + '%', 4, 12);
      } catch (e) { /* tainted or not ready */ }
    }
    renderLoop();
    updateInfo();
    setStatus('生成場景預覽（示意）— 按「啟用真實鏡頭」使用裝置相機');

    /* ---- camera stream ---- */
    function startCamera() {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        setStatus('此瀏覽器不支援 getUserMedia，繼續使用生成場景（示意）');
        c.toast(shell.root, '不支援真實鏡頭，使用示意場景');
        return;
      }
      stopStreamOnly();
      setStatus('正在請求鏡頭授權…');
      navigator.mediaDevices.getUserMedia({
        video: { facingMode: prefs.facing, width: { ideal: 1920 }, height: { ideal: 1440 } },
        audio: prefs.mode === 'video'
      }).then(function (s) {
        if (destroyed) { s.getTracks().forEach(function (t) { t.stop(); }); return; }
        stream = s; usingCamera = true;
        video.srcObject = s;
        video.style.display = 'block';
        canvas.style.display = 'none';
        setStatus('真實鏡頭已啟用（' + prefs.facing + '）');
        updateInfo();
      }).catch(function (err) {
        usingCamera = false;
        video.style.display = 'none';
        canvas.style.display = 'block';
        setStatus('鏡頭授權被拒或不可用（' + (err && err.name) + '），使用生成場景（示意）');
        c.toast(shell.root, '無法使用鏡頭，已切換示意場景');
        updateInfo();
      });
    }
    function stopStreamOnly() {
      if (stream) { stream.getTracks().forEach(function (t) { t.stop(); }); stream = null; }
    }
    function stopCamera() {
      stopStreamOnly();
      usingCamera = false;
      video.srcObject = null;
      video.style.display = 'none';
      canvas.style.display = 'block';
      updateInfo();
    }
    video.style.display = 'none';

    /* ---- capture ---- */
    function grabFrame() {
      var size = stageSize();
      var rect = aspectRect(size.w, size.h, prefs.aspect);
      var outW = Math.round(rect.w), outH = Math.round(rect.h);
      var out = document.createElement('canvas');
      out.width = outW; out.height = outH;
      var octx = out.getContext('2d');
      var crop = zoomCropRect(size.w, size.h, prefs.zoom, focus.x, focus.y);
      if (usingCamera && video.videoWidth) {
        var vcrop = zoomCropRect(video.videoWidth, video.videoHeight, prefs.zoom, focus.x, focus.y);
        octx.save();
        if (prefs.mirror) { octx.translate(outW, 0); octx.scale(-1, 1); }
        octx.drawImage(video, vcrop.x, vcrop.y, vcrop.w, vcrop.h, 0, 0, outW, outH);
        octx.restore();
      } else {
        octx.save();
        if (prefs.mirror) { octx.translate(outW, 0); octx.scale(-1, 1); }
        octx.drawImage(canvas, crop.x, crop.y, crop.w, crop.h, 0, 0, outW, outH);
        octx.restore();
      }
      try {
        var img = octx.getImageData(0, 0, outW, outH);
        applyFilterToPixels(img.data, currentFilter(),
          { brightness: Math.pow(2, prefs.exposure * 0.5) });
        octx.putImageData(img, 0, 0);
      } catch (e) { /* keep unfiltered frame */ }
      var f = currentFilter();
      if (f.vignette) {
        var vg = octx.createRadialGradient(outW / 2, outH / 2, Math.min(outW, outH) * 0.35,
          outW / 2, outH / 2, Math.max(outW, outH) * 0.72);
        vg.addColorStop(0, 'rgba(0,0,0,0)');
        vg.addColorStop(1, 'rgba(0,0,0,' + (f.vignette * 0.9) + ')');
        octx.fillStyle = vg;
        octx.fillRect(0, 0, outW, outH);
      }
      if (prefs.flash === 'on' || (prefs.flash === 'auto' && prefs.mode === 'night')) {
        flashEl.classList.add('fire');
        setTimeout(function () { flashEl.classList.remove('fire'); }, 220);
      }
      return out;
    }
    function saveCapture(outCanvas, index) {
      var scene = currentScene();
      var now = new Date();
      var exp = suggestExposure(0.55 + prefs.exposure * 0.12, prefs.mode);
      var dataUrl = null;
      try { dataUrl = outCanvas.toDataURL('image/jpeg', 0.82); } catch (e) { dataUrl = null; }
      // Keep storage light: drop dataUrl if the roll gets large.
      if (captured.length > 40) dataUrl = null;
      var record = makePhotoRecord({
        date: now, mode: prefs.mode,
        title: captureFilename(now, prefs.mode, index),
        titleZh: usingCamera ? '相機拍攝' : scene.titleZh + '（示意場景）',
        sceneType: scene.type, place: usingCamera ? 'Camera' : scene.place,
        seed: scene.seed, skyHue: scene.skyHue, groundHue: scene.groundHue,
        accentHue: scene.accentHue, sunX: scene.sunX, sunY: scene.sunY,
        tags: ['camera', prefs.mode], filterId: prefs.filterId, dataUrl: dataUrl,
        exif: 'PadCam Pro f/' + exp.aperture + ' ISO' + exp.iso + ' ' + exp.shutterLabel +
          ' · ' + currentFilter().name,
        source: usingCamera ? 'camera' : 'camera-scene'
      });
      captured.push(record);
      store.set('photos:user', captured);
      c.busEmit(ctx, 'photos:new', record);
      c.busEmit(ctx, 'camera:capture', record);
      if (prefs.saveToFs && ctx && ctx.fs) {
        try {
          if (typeof ctx.fs.mkdir === 'function') ctx.fs.mkdir('/Photos');
          if (typeof ctx.fs.writeFile === 'function') {
            ctx.fs.writeFile('/Photos/' + record.title,
              dataUrl || ('scene:' + record.seed), 'image/jpeg');
          } else if (typeof ctx.fs.write === 'function') {
            ctx.fs.write('/Photos/' + record.title, dataUrl || ('scene:' + record.seed));
          }
        } catch (e) { /* VFS optional */ }
      }
      refreshThumb();
      updateInfo();
      return record;
    }
    function doCapture() {
      if (prefs.sound) c.shutterSound();
      if (prefs.mode === 'burst') {
        var n = 5, i = 0;
        var iv = setInterval(function () {
          saveCapture(grabFrame(), ++i);
          if (i >= n) {
            clearInterval(iv);
            c.toast(shell.root, '連拍完成：' + n + ' 張已存入照片');
            c.notify(ctx, '相機', '連拍 ' + n + ' 張已存入照片');
          }
        }, 180);
        return;
      }
      if (prefs.mode === 'pano') {
        var plan = panoStitchPlan(62, 0.3, 180);
        var shot = 0;
        var piv = setInterval(function () {
          prefs.sceneIdx = (prefs.sceneIdx + 1) % Math.max(1, scenes.length);
          saveCapture(grabFrame(), ++shot);
          setStatus('全景拍攝中 ' + shot + '/' + plan.shots + '（示意拼接）');
          if (shot >= plan.shots) {
            clearInterval(piv);
            setStatus('全景完成（示意拼接 ' + plan.shots + ' 張）');
            c.toast(shell.root, '全景完成，已存入照片');
          }
        }, 420);
        return;
      }
      var record = saveCapture(grabFrame(), 0);
      c.toast(shell.root, '已儲存 ' + record.title);
      c.notify(ctx, '相機', '照片已存入「照片」：' + record.title);
    }
    function onShutter() {
      if (prefs.mode === 'video' || prefs.mode === 'timelapse' || prefs.mode === 'slowmo') {
        if (recording) {
          var secs = (Date.now() - recording.startedAt) / 1000;
          var recMode = recording.mode;
          recording = null;
          shutter.classList.remove('recording');
          saveCapture(grabFrame(), 0);
          c.toast(shell.root, '錄影結束（' + c.durationText(secs) + '，封面幀已存入照片）');
          setStatus(recMode + ' 錄製完成，長度 ' + c.durationText(secs));
        } else {
          recording = { startedAt: Date.now(), mode: prefs.mode };
          shutter.classList.add('recording');
          setStatus('錄影中… 再按快門停止');
          if (prefs.sound) c.popSound();
        }
        return;
      }
      if (prefs.timerSec > 0) {
        var remain = prefs.timerSec;
        countdownEl.textContent = remain;
        countdownEl.classList.add('show');
        clearInterval(countdownTimer);
        countdownTimer = setInterval(function () {
          remain--;
          if (remain <= 0) {
            clearInterval(countdownTimer);
            countdownEl.classList.remove('show');
            doCapture();
          } else {
            countdownEl.textContent = remain;
            if (prefs.sound) c.tone(880, 90, 'sine', 0.08);
          }
        }, 1000);
        return;
      }
      doCapture();
    }

    /* ---- recent captures + composition tips ---- */
    var recentBox = c.el('div', 'wbp-a-cam-recent');
    side.appendChild(recentBox);
    function renderRecent() {
      c.clear(recentBox);
      recentBox.appendChild(c.el('div', 'wbp-a-section-title',
        '最近拍攝 · ' + captured.length + ' 張'));
      if (!captured.length) {
        recentBox.appendChild(c.el('div', 'wbp-a-note',
          '還沒有照片，按快門拍第一張吧。'));
        return;
      }
      var strip = c.el('div', 'wbp-a-cam-filters');
      captured.slice(-12).reverse().forEach(function (photo) {
        var item = c.el('button', 'wbp-a-cam-filter');
        if (photo.dataUrl) {
          var img = document.createElement('img');
          img.src = photo.dataUrl;
          img.alt = photo.title;
          img.style.width = '100%';
          img.style.borderRadius = '8px';
          item.appendChild(img);
        } else {
          item.appendChild(c.sceneThumb(photo, 72, 54));
        }
        item.appendChild(c.el('span', '', photo.title.slice(4, 12)));
        item.title = photo.title + ' · ' + (photo.exif || '');
        item.addEventListener('click', function () {
          if (ctx && ctx.openApp) ctx.openApp('photos');
        });
        strip.appendChild(item);
      });
      recentBox.appendChild(strip);
      recentBox.appendChild(c.btn('🗑️ 清除全部拍攝紀錄', 'danger', function () {
        c.confirmBox(shell.root, '清除拍攝紀錄',
          '確定刪除 ' + captured.length + ' 張相機照片？此動作無法復原。',
          function () {
            captured = [];
            store.set('photos:user', captured);
            refreshThumb();
            updateInfo();
            renderRecent();
            c.busEmit(ctx, 'photos:new', null);
          });
      }));
    }
    var tipsBox = c.el('div', 'wbp-a-cam-tips');
    tipsBox.appendChild(c.el('div', 'wbp-a-section-title', '構圖小提示'));
    [
      '三分法：把地平線放在上或下三分之一處。',
      '引導線：道路、河岸能把視線帶向主體。',
      '留白：主體前方留更多空間，畫面更呼吸。',
      '黃金時刻：日出後與日落前光線最柔和。',
      '點按畫面可指定對焦點，滾輪調整變焦。',
      '空白鍵快門、F 切換鏡頭、＋/－ 變焦。'
    ].forEach(function (tip) {
      tipsBox.appendChild(c.el('div', 'wbp-a-note', '• ' + tip));
    });
    side.appendChild(tipsBox);
    var originalSaveCapture = saveCapture;
    saveCapture = function (outCanvas, index) {
      var record = originalSaveCapture(outCanvas, index);
      renderRecent();
      return record;
    };
    renderRecent();

    /* ---- interactions: tap focus, wheel zoom, keys ---- */
    stageWrap.addEventListener('pointerdown', function (ev) {
      var r = stageWrap.getBoundingClientRect();
      focus.x = clamp((ev.clientX - r.left) / r.width, 0, 1);
      focus.y = clamp((ev.clientY - r.top) / r.height, 0, 1);
      focusBox.style.left = (focus.x * 100) + '%';
      focusBox.style.top = (focus.y * 100) + '%';
      focusBox.classList.remove('show');
      void focusBox.offsetWidth;
      focusBox.classList.add('show');
      setStatus('對焦點 ' + Math.round(focus.x * 100) + '%, ' + Math.round(focus.y * 100) + '%');
    });
    stageWrap.addEventListener('wheel', function (ev) {
      ev.preventDefault();
      prefs.zoom = clamp(prefs.zoom + (ev.deltaY < 0 ? 0.2 : -0.2), 1, 5);
      zoomSlider.input.value = prefs.zoom;
      savePrefs(); applyViewTransform();
    }, { passive: false });
    function onKey(ev) {
      if (ev.code === 'Space' && !/INPUT|SELECT|TEXTAREA/.test(document.activeElement.tagName)) {
        ev.preventDefault(); onShutter();
      } else if (ev.key === 'f' || ev.key === 'F') flipBtn.click();
      else if (ev.key === '+' || ev.key === '=') {
        prefs.zoom = clamp(prefs.zoom + 0.2, 1, 5); applyViewTransform();
      } else if (ev.key === '-') {
        prefs.zoom = clamp(prefs.zoom - 0.2, 1, 5); applyViewTransform();
      }
    }
    document.addEventListener('keydown', onKey);

    shell.tools.appendChild(c.btn('🖼️ 照片', '', function () {
      if (ctx && ctx.openApp) ctx.openApp('photos');
    }));
    shell.tools.appendChild(c.btn('⬇ 匯出清單', '', function () {
      var manifest = captured.map(function (p) {
        return { title: p.title, takenAt: p.takenAt, filter: p.filterId, exif: p.exif, source: p.source };
      });
      c.downloadText('camera-roll.json', JSON.stringify(manifest, null, 2), 'application/json');
    }));

    return function destroy() {
      destroyed = true;
      if (rafId) cancelAnimationFrame(rafId);
      clearInterval(countdownTimer);
      stopStreamOnly();
      document.removeEventListener('keydown', onKey);
    };
  }

  if (typeof WBP.registerApp === 'function') {
    WBP.registerApp({
      id: 'camera', name: '相機', icon: '📷', category: 'Media', open: open
    });
  }
})(typeof window !== 'undefined' ? window : globalThis);

/* WhiskyBossPad — core-capture.js
   Screenshot/recording state, annotation canvas and geometry.
   Copyright © 2026 WhiskyBoss. All Rights Reserved.
   Fingerprint: WHISKYBOSSPAD-1003-152369230D615122 */
'use strict';

(function (global) {
  var WBP = global.WBP || (global.WBP = {});
  var U = WBP.Utils;
  function el() { return WBP.ui.el.apply(null, arguments); }
  function on(node, event, fn) { return WBP.ui.on(node, event, fn); }

  /* ---------- screenshot / recording state (simulated capture) ---------- */
  var Capture = WBP.Capture = { recording: false, startedAt: null, timer: null };
  Capture.screenshot = function (label) {
    var active = WBP._wmState && WBP._wmState.panes[WBP._wmState.activeIndex];
    var entry = {
      id: WBP.util.uid('shot'),
      label: label || '截圖',
      time: Date.now(),
      appId: active ? active.appId : 'home',
      theme: WBP.settings.get('theme'),
      wallpaperId: WBP.settings.get('wallpaperId'),
      simulated: true
    };
    var shots = WBP.storage.get('screenshots', []);
    shots.unshift(entry);
    WBP.storage.set('screenshots', shots.slice(0, 40));
    WBP.fs.writeFile('/Photos/Screenshots/' + entry.id + '.txt',
      'WhiskyBossPad screenshot (simulated)\n' +
      'App: ' + entry.appId + '\nTheme: ' + entry.theme +
      '\nWallpaper: ' + entry.wallpaperId +
      '\nTime: ' + new Date(entry.time).toISOString() + '\n');
    WBP.notify('已截圖', '截圖已存至照片（示意）。');
    WBP.bus.emit('capture:screenshot', entry);
    return entry;
  };
  Capture.screenshots = function () { return WBP.storage.get('screenshots', []); };
  Capture.startRecording = function () {
    if (Capture.recording) return false;
    Capture.recording = true;
    Capture.startedAt = Date.now();
    WBP.bus.emit('capture:record-start', {});
    WBP.notify('螢幕錄影開始', '錄影為模擬（示意）。');
    return true;
  };
  Capture.stopRecording = function () {
    if (!Capture.recording) return null;
    Capture.recording = false;
    var entry = {
      id: WBP.util.uid('rec'), startedAt: Capture.startedAt,
      endedAt: Date.now(),
      durationMs: Date.now() - Capture.startedAt, simulated: true
    };
    var recordings = WBP.storage.get('recordings', []);
    recordings.unshift(entry);
    WBP.storage.set('recordings', recordings.slice(0, 20));
    Capture.startedAt = null;
    WBP.bus.emit('capture:record-stop', entry);
    WBP.notify('螢幕錄影完成', '長度 ' + U.formatDuration(entry.durationMs / 1000) + '（示意）。');
    return entry;
  };
  Capture.recordings = function () { return WBP.storage.get('recordings', []); };

  /* ---------- annotation geometry ---------- */
  var Annotate = WBP.Annotate = {};
  Annotate.smoothStroke = function (points, factor) {
    if (points.length < 3) return points.slice();
    factor = factor === undefined ? 0.35 : factor;
    var out = [points[0]];
    for (var i = 1; i < points.length; i++) {
      var prev = out[out.length - 1];
      out.push({
        x: U.lerp(prev.x, points[i].x, 1 - factor),
        y: U.lerp(prev.y, points[i].y, 1 - factor)
      });
    }
    return out;
  };
  Annotate.strokeLength = function (points) {
    var total = 0;
    for (var i = 1; i < points.length; i++) {
      total += Math.hypot(points[i].x - points[i - 1].x, points[i].y - points[i - 1].y);
    }
    return total;
  };
  Annotate.boundingBox = function (points) {
    if (!points.length) return null;
    var xs = points.map(function (p) { return p.x; });
    var ys = points.map(function (p) { return p.y; });
    return {
      x: U.min(xs), y: U.min(ys),
      width: U.max(xs) - U.min(xs), height: U.max(ys) - U.min(ys)
    };
  };
  Annotate.simplify = function (points, tolerance) {
    if (points.length <= 2) return points.slice();
    tolerance = tolerance || 2;
    function perpendicularDistance(point, lineStart, lineEnd) {
      var dx = lineEnd.x - lineStart.x, dy = lineEnd.y - lineStart.y;
      var length = Math.hypot(dx, dy) || 1;
      return Math.abs(dy * point.x - dx * point.y +
        lineEnd.x * lineStart.y - lineEnd.y * lineStart.x) / length;
    }
    function simplifyRange(start, end, keep) {
      var maxDistance = 0, index = -1;
      for (var i = start + 1; i < end; i++) {
        var distance = perpendicularDistance(points[i], points[start], points[end]);
        if (distance > maxDistance) { maxDistance = distance; index = i; }
      }
      if (maxDistance > tolerance && index > 0) {
        keep[index] = true;
        simplifyRange(start, index, keep);
        simplifyRange(index, end, keep);
      }
    }
    var keep = {};
    keep[0] = true;
    keep[points.length - 1] = true;
    simplifyRange(0, points.length - 1, keep);
    return points.filter(function (_, i) { return keep[i]; });
  };
  Annotate.arrowHead = function (from, to, size) {
    size = size || 14;
    var angle = Math.atan2(to.y - from.y, to.x - from.x);
    return [
      { x: to.x - size * Math.cos(angle - Math.PI / 7),
        y: to.y - size * Math.sin(angle - Math.PI / 7) },
      { x: to.x - size * Math.cos(angle + Math.PI / 7),
        y: to.y - size * Math.sin(angle + Math.PI / 7) }
    ];
  };
  WBP.openAnnotator = function () {
    if (!WBP._panelLayer) return;
    WBP.closePanels();
    var panel = el('div', 'wbp-annotator');
    panel.appendChild(el('div', 'wbp-panel-title', '標記畫布'));
    panel.appendChild(el('div', 'wbp-muted-note', '在畫布上拖曳繪圖，可清除或儲存至檔案。'));
    var canvas = el('canvas', 'wbp-annotate-canvas');
    canvas.width = 760;
    canvas.height = 440;
    panel.appendChild(canvas);
    var strokes = [];
    var current = null;
    var color = '#ff453a';
    var colors = el('div', 'wbp-chip-row');
    ['#ff453a', '#0a84ff', '#30d158', '#ffd60a', '#bf5af2', '#ffffff'].forEach(function (c) {
      var btn = el('button', 'wbp-color-swatch');
      btn.type = 'button';
      btn.style.background = c;
      btn.title = c;
      on(btn, 'click', function () { color = c; });
      colors.appendChild(btn);
    });
    panel.appendChild(colors);
    function drawAll() {
      if (!canvas.getContext) return;
      var ctx = canvas.getContext('2d');
      ctx.fillStyle = '#16161f';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      strokes.forEach(function (stroke) {
        ctx.strokeStyle = stroke.color;
        ctx.lineWidth = 4;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.beginPath();
        stroke.points.forEach(function (point, i) {
          if (i === 0) ctx.moveTo(point.x, point.y);
          else ctx.lineTo(point.x, point.y);
        });
        ctx.stroke();
      });
    }
    function pointerPoint(e) {
      var rect = canvas.getBoundingClientRect
        ? canvas.getBoundingClientRect() : { left: 0, top: 0, width: 760, height: 440 };
      return {
        x: (e.clientX - rect.left) / rect.width * canvas.width,
        y: (e.clientY - rect.top) / rect.height * canvas.height
      };
    }
    on(canvas, 'pointerdown', function (e) {
      current = { color: color, points: [pointerPoint(e)] };
      strokes.push(current);
      drawAll();
    });
    on(canvas, 'pointermove', function (e) {
      if (!current) return;
      current.points.push(pointerPoint(e));
      drawAll();
    });
    on(canvas, 'pointerup', function () {
      if (current) current.points = Annotate.smoothStroke(current.points);
      current = null;
      drawAll();
    });
    var actions = el('div', 'wbp-cc-actions');
    actions.appendChild(WBP.ui.button('復原', function () {
      strokes.pop();
      drawAll();
    }));
    actions.appendChild(WBP.ui.button('清除', function () {
      strokes = [];
      drawAll();
    }));
    actions.appendChild(WBP.ui.button('儲存筆畫資料', function () {
      var path = '/Documents/Annotation-' + Date.now() + '.json';
      WBP.fs.writeFile(path, JSON.stringify({ strokes: strokes }, null, 2),
        'application/json');
      WBP.notify('已儲存', path);
    }, 'wbp-btn-primary'));
    actions.appendChild(WBP.ui.button('截圖（示意）', function () {
      Capture.screenshot('標記畫布');
    }));
    panel.appendChild(actions);
    drawAll();
    var overlay = el('div', 'wbp-panel-overlay open wbp-panel-center');
    overlay.appendChild(panel);
    on(overlay, 'click', function (e) { if (e.target === overlay) WBP.closePanels(); });
    WBP._panelLayer.appendChild(overlay);
    WBP._openPanel = overlay;
  };
})(typeof window !== 'undefined' ? window : globalThis);

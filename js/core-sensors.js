/* WhiskyBossPad — core-sensors.js
   Simulated sensors and print/export center.
   Copyright © 2026 WhiskyBoss. All Rights Reserved.
   Fingerprint: WHISKYBOSSPAD-1003-152369230D615122 */
'use strict';

(function (global) {
  var WBP = global.WBP || (global.WBP = {});
  var U = WBP.Utils;
  function el() { return WBP.ui.el.apply(null, arguments); }
  function on(node, event, fn) { return WBP.ui.on(node, event, fn); }

  /* ---------- simulated sensors (labelled 示意 in UI) ---------- */
  var Sensors = WBP.Sensors = {};
  Sensors.reading = function (kind, timestamp) {
    var t = (timestamp || Date.now()) / 1000;
    var rand = WBP.rng('sensor:' + kind + ':' + Math.floor(t / 5));
    switch (kind) {
      case 'accelerometer':
        return {
          x: U.roundTo(Math.sin(t * 0.7) * 0.4 + rand.float(-0.05, 0.05), 3),
          y: U.roundTo(Math.cos(t * 0.5) * 0.3 + rand.float(-0.05, 0.05), 3),
          z: U.roundTo(9.81 + Math.sin(t * 1.3) * 0.2, 3), unit: 'm/s²', simulated: true
        };
      case 'gyroscope':
        return {
          alpha: U.roundTo((t * 6) % 360, 1),
          beta: U.roundTo(Math.sin(t * 0.4) * 18, 1),
          gamma: U.roundTo(Math.cos(t * 0.6) * 24, 1), unit: 'deg', simulated: true
        };
      case 'ambientLight': {
        var hour = new Date(timestamp || Date.now()).getHours();
        var daylight = Math.max(0, Math.sin((hour - 6) / 12 * Math.PI));
        return { lux: Math.round(40 + daylight * 850 + rand.float(-30, 30)),
          unit: 'lux', simulated: true };
      }
      case 'proximity':
        return { near: rand.chance(0.12), distanceCm: rand.int(1, 40),
          unit: 'cm', simulated: true };
      case 'barometer':
        return { pressureHpa: U.roundTo(1013 + Math.sin(t / 3600) * 8 + rand.float(-1, 1), 1),
          altitudeM: rand.int(8, 42), unit: 'hPa', simulated: true };
      case 'magnetometer': {
        var heading = U.normalizeAngle(t * 4 + rand.float(-3, 3));
        return { heading: U.roundTo(heading, 1), point: U.compassPoint(heading),
          fieldMicroTesla: U.roundTo(rand.float(38, 52), 1), simulated: true };
      }
      case 'batteryTemperature':
        return { celsius: U.roundTo(29 + Math.sin(t / 900) * 3 + rand.float(-0.4, 0.4), 1),
          unit: '°C', simulated: true };
      default:
        return { simulated: true };
    }
  };
  Sensors.KINDS = [
    { id: 'accelerometer', label: '加速度計', glyph: '↕' },
    { id: 'gyroscope', label: '陀螺儀', glyph: '⟳' },
    { id: 'ambientLight', label: '環境光', glyph: '☀' },
    { id: 'proximity', label: '距離感測', glyph: '◎' },
    { id: 'barometer', label: '氣壓計', glyph: '≋' },
    { id: 'magnetometer', label: '磁力計 / 指南針', glyph: '🧭' },
    { id: 'batteryTemperature', label: '電池溫度', glyph: '🌡' }
  ];
  Sensors.describe = function (kind, reading) {
    reading = reading || Sensors.reading(kind);
    switch (kind) {
      case 'accelerometer':
        return 'x ' + reading.x + ' · y ' + reading.y + ' · z ' + reading.z + ' ' + reading.unit;
      case 'gyroscope':
        return 'α ' + reading.alpha + '° · β ' + reading.beta + '° · γ ' + reading.gamma + '°';
      case 'ambientLight': return reading.lux + ' lux';
      case 'proximity': return (reading.near ? '接近' : '遠離') + ' · ' + reading.distanceCm + ' cm';
      case 'barometer': return reading.pressureHpa + ' hPa · 海拔約 ' + reading.altitudeM + ' m';
      case 'magnetometer': return reading.point + ' ' + reading.heading + '° · ' + reading.fieldMicroTesla + ' µT';
      case 'batteryTemperature': return reading.celsius + ' °C';
      default: return '';
    }
  };
  WBP.openSensors = function () {
    if (!WBP._panelLayer) return;
    WBP.closePanels();
    var panel = el('div', 'wbp-sensors-panel');
    panel.appendChild(el('div', 'wbp-panel-title', '感測器（模擬）'));
    panel.appendChild(el('div', 'wbp-muted-note', '以下讀數皆為模擬資料（示意），每秒更新。'));
    var body = el('div', 'wbp-sensors-body');
    panel.appendChild(body);
    function render() {
      WBP.ui.clear(body);
      Sensors.KINDS.forEach(function (kind) {
        body.appendChild(WBP.ui.row(kind.glyph + ' ' + kind.label,
          Sensors.describe(kind.id)));
      });
      var battery = WBP.battery();
      body.appendChild(WBP.ui.row('▭ 電池', battery.level + '% · 健康度 ' + battery.health + '%'));
    }
    render();
    var timer = setInterval(render, 1000);
    panel.appendChild(WBP.ui.button('關閉', function () {
      clearInterval(timer);
      WBP.closePanels();
    }));
    var overlay = el('div', 'wbp-panel-overlay open wbp-panel-center');
    overlay.appendChild(panel);
    on(overlay, 'click', function (e) {
      if (e.target === overlay) {
        clearInterval(timer);
        WBP.closePanels();
      }
    });
    WBP._panelLayer.appendChild(overlay);
    WBP._openPanel = overlay;
  };

  /* ---------- print / export center ---------- */
  var Print = WBP.Print = {};
  Print.documentHtml = function (title, bodyMarkdown) {
    var body = WBP.Markdown ? WBP.Markdown.render(bodyMarkdown) : U.escapeHtml(bodyMarkdown);
    return '<!DOCTYPE html>\n<html lang="zh-TW">\n<head>\n<meta charset="utf-8">\n' +
      '<title>' + U.escapeHtml(title) + '</title>\n' +
      '<style>body{font-family:sans-serif;line-height:1.65;margin:40px;color:#1c1c1e}' +
      'h1{font-size:26px}code{background:#eee;padding:1px 5px;border-radius:5px}' +
      'footer{margin-top:48px;color:#888;font-size:12px}</style>\n</head>\n<body>\n' +
      '<h1>' + U.escapeHtml(title) + '</h1>\n' + body +
      '\n<footer>' + WBP.COPYRIGHT + ' · ' + WBP.BUILD_FINGERPRINT + '</footer>\n' +
      '</body>\n</html>';
  };
  Print.saveToFiles = function (title, bodyMarkdown) {
    var path = '/Documents/' + U.slugify(title || 'document') + '.html';
    WBP.fs.writeFile(path, Print.documentHtml(title, bodyMarkdown), 'text/html');
    return path;
  };
  Print.print = function (title, bodyMarkdown) {
    if (typeof window === 'undefined' || !window.open) return false;
    var win = window.open('', '_blank');
    if (!win) return false;
    win.document.write(Print.documentHtml(title, bodyMarkdown));
    win.document.close();
    win.focus();
    win.print();
    return true;
  };
  WBP.openPrintCenter = function () {
    if (!WBP._panelLayer) return;
    WBP.closePanels();
    var panel = el('div', 'wbp-print-panel');
    panel.appendChild(el('div', 'wbp-panel-title', '列印與匯出'));
    var titleInput = WBP.ui.input('文件標題', 'WhiskyBossPad 文件');
    panel.appendChild(titleInput);
    var bodyInput = WBP.ui.textarea('Markdown 內容…',
      '# 標題\n\n這是 **WhiskyBossPad** 匯出的文件。\n\n- 第一點\n- 第二點\n\n> 模擬/示意資料皆有標示。', 8);
    panel.appendChild(bodyInput);
    var preview = el('div', 'wbp-print-preview wbp-markdown');
    panel.appendChild(preview);
    function renderPreview() {
      preview.innerHTML = WBP.Markdown.render(bodyInput.value);
    }
    on(bodyInput, 'input', renderPreview);
    renderPreview();
    var actions = el('div', 'wbp-cc-actions');
    actions.appendChild(WBP.ui.button('列印', function () {
      if (!Print.print(titleInput.value, bodyInput.value)) {
        WBP.notify('無法列印', '瀏覽器封鎖了列印視窗，可改用匯出 HTML。');
      }
    }, 'wbp-btn-primary'));
    actions.appendChild(WBP.ui.button('匯出 HTML 至檔案', function () {
      var path = Print.saveToFiles(titleInput.value, bodyInput.value);
      WBP.notify('已匯出', path);
    }));
    actions.appendChild(WBP.ui.button('複製 Markdown', function () {
      WBP.Clipboard.push(bodyInput.value);
      WBP.notify('已複製', 'Markdown 已複製到剪貼簿。');
    }));
    panel.appendChild(actions);
    var overlay = el('div', 'wbp-panel-overlay open wbp-panel-center');
    overlay.appendChild(panel);
    on(overlay, 'click', function (e) { if (e.target === overlay) WBP.closePanels(); });
    WBP._panelLayer.appendChild(overlay);
    WBP._openPanel = overlay;
  };
})(typeof window !== 'undefined' ? window : globalThis);

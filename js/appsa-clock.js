/* WhiskyBossPad Clock — Copyright (c) WhiskyBoss, All Rights Reserved. */
(function (g) {
  'use strict';
  g.WBP = g.WBP || {};
  var WBP = g.WBP;
  function C() { return WBP.AppsACommon; }
  function D() { return WBP.AppsAData || {}; }
  function clamp(v, lo, hi) { return v < lo ? lo : (v > hi ? hi : v); }

  /* ================= pure logic ================= */
  function cityLocalTime(city, now) {
    now = now || new Date();
    var utcMs = now.getTime() + now.getTimezoneOffset() * 60000;
    return new Date(utcMs + city.utcOffset * 3600000);
  }
  function offsetLabel(offset) {
    var sign = offset >= 0 ? '+' : '-';
    var abs = Math.abs(offset);
    var hours = Math.floor(abs);
    var minutes = Math.round((abs - hours) * 60);
    return 'UTC' + sign + hours + (minutes ? ':' + (minutes < 10 ? '0' : '') + minutes : '');
  }
  function offsetDiffLabel(city, homeOffset) {
    var diff = city.utcOffset - homeOffset;
    if (diff === 0) return '與本地相同時間';
    var abs = Math.abs(diff);
    var hours = Math.floor(abs);
    var minutes = Math.round((abs - hours) * 60);
    var text = (hours ? hours + ' 小時' : '') +
      (minutes ? ' ' + minutes + ' 分' : '');
    return diff > 0 ? '比本地快 ' + text.trim() : '比本地慢 ' + text.trim();
  }
  function dayPeriod(hour) {
    if (hour < 5) return { label: '深夜', icon: '🌙' };
    if (hour < 8) return { label: '清晨', icon: '🌅' };
    if (hour < 12) return { label: '上午', icon: '☀️' };
    if (hour < 14) return { label: '中午', icon: '🌞' };
    if (hour < 18) return { label: '下午', icon: '🌤️' };
    if (hour < 21) return { label: '傍晚', icon: '🌇' };
    return { label: '夜晚', icon: '🌃' };
  }
  function isBusinessHour(hour, weekday) {
    return weekday >= 1 && weekday <= 5 && hour >= 9 && hour < 18;
  }
  function analogAngles(date) {
    var seconds = date.getSeconds() + date.getMilliseconds() / 1000;
    var minutes = date.getMinutes() + seconds / 60;
    var hours = (date.getHours() % 12) + minutes / 60;
    return {
      hourDeg: hours * 30,
      minuteDeg: minutes * 6,
      secondDeg: seconds * 6
    };
  }
  function stopwatchStats(laps) {
    if (!laps.length) {
      return { count: 0, fastest: null, slowest: null, average: 0, total: 0 };
    }
    var splits = laps.map(function (lap) { return lap.splitMs; });
    var total = laps[laps.length - 1].totalMs;
    return {
      count: laps.length,
      fastest: Math.min.apply(null, splits),
      slowest: Math.max.apply(null, splits),
      average: Math.round(splits.reduce(function (a, b) { return a + b; }, 0) / splits.length),
      total: total
    };
  }
  function formatStopwatch(ms) {
    ms = Math.max(0, Math.round(ms));
    var minutes = Math.floor(ms / 60000);
    var seconds = Math.floor((ms % 60000) / 1000);
    var centis = Math.floor((ms % 1000) / 10);
    var pad = function (n) { return (n < 10 ? '0' : '') + n; };
    return pad(minutes) + ':' + pad(seconds) + '.' + pad(centis);
  }
  function timerRemaining(timer, nowMs) {
    if (!timer.running) return timer.remainingMs;
    return Math.max(0, timer.endsAt - nowMs);
  }
  function nextAlarmOccurrence(alarm, now) {
    now = now || new Date();
    if (!alarm.enabled) return null;
    for (var add = 0; add < 8; add++) {
      var candidate = new Date(now.getFullYear(), now.getMonth(),
        now.getDate() + add, alarm.hour, alarm.minute, 0, 0);
      if (candidate <= now) continue;
      if (!alarm.days || !alarm.days.length) return candidate;
      if (alarm.days.indexOf(candidate.getDay()) >= 0) return candidate;
    }
    return null;
  }
  function alarmDue(alarm, now, lastFiredKey) {
    if (!alarm.enabled) return false;
    if (now.getHours() !== alarm.hour || now.getMinutes() !== alarm.minute) {
      return false;
    }
    if (alarm.days && alarm.days.length && alarm.days.indexOf(now.getDay()) < 0) {
      return false;
    }
    var key = alarm.id + '|' + now.getFullYear() + '-' + now.getMonth() + '-' +
      now.getDate() + ' ' + alarm.hour + ':' + alarm.minute;
    return key !== lastFiredKey;
  }
  function describeAlarmDays(days) {
    if (!days || !days.length) return '只響一次';
    if (days.length === 7) return '每天';
    var weekdays = [1, 2, 3, 4, 5];
    var weekend = [0, 6];
    function sameSet(a, b) {
      return a.length === b.length && a.every(function (x) { return b.indexOf(x) >= 0; });
    }
    if (sameSet(days, weekdays)) return '平日（週一至週五）';
    if (sameSet(days, weekend)) return '週末';
    var names = ['日', '一', '二', '三', '四', '五', '六'];
    return '週' + days.slice().sort().map(function (d) { return names[d]; }).join('、');
  }
  function meetingOverlap(cities, date) {
    // For each UTC hour, count cities in business hours.
    var rows = [];
    for (var utcHour = 0; utcHour < 24; utcHour++) {
      var available = cities.filter(function (city) {
        var localHour = ((utcHour + city.utcOffset) % 24 + 24) % 24;
        return localHour >= 9 && localHour < 18;
      });
      rows.push({
        utcHour: utcHour,
        count: available.length,
        cities: available.map(function (city) { return city.name; })
      });
    }
    return rows;
  }
  function bestMeetingHours(cities) {
    var rows = meetingOverlap(cities);
    var max = Math.max.apply(null, rows.map(function (r) { return r.count; }));
    return rows.filter(function (r) { return r.count === max; });
  }
  function bedtimePlan(wakeHour, wakeMinute, cycles) {
    var wakeMinutes = wakeHour * 60 + wakeMinute;
    var plans = [];
    (cycles || [6, 5, 4]).forEach(function (cycleCount) {
      var sleepMinutes = cycleCount * 90 + 15; // +15 min to fall asleep
      var bed = ((wakeMinutes - sleepMinutes) % 1440 + 1440) % 1440;
      plans.push({
        cycles: cycleCount,
        sleepHours: Math.round(sleepMinutes / 60 * 10) / 10,
        bedHour: Math.floor(bed / 60),
        bedMinute: bed % 60
      });
    });
    return plans;
  }
  function countdownTo(target, now) {
    var diff = Math.max(0, target - now);
    var days = Math.floor(diff / 86400000);
    var hours = Math.floor(diff % 86400000 / 3600000);
    var minutes = Math.floor(diff % 3600000 / 60000);
    var seconds = Math.floor(diff % 60000 / 1000);
    return { days: days, hours: hours, minutes: minutes, seconds: seconds, totalMs: diff };
  }

  WBP.AppsAClock = {
    cityLocalTime: cityLocalTime, offsetLabel: offsetLabel,
    offsetDiffLabel: offsetDiffLabel, dayPeriod: dayPeriod,
    isBusinessHour: isBusinessHour, analogAngles: analogAngles,
    stopwatchStats: stopwatchStats, formatStopwatch: formatStopwatch,
    timerRemaining: timerRemaining, nextAlarmOccurrence: nextAlarmOccurrence,
    alarmDue: alarmDue, describeAlarmDays: describeAlarmDays,
    meetingOverlap: meetingOverlap, bestMeetingHours: bestMeetingHours,
    bedtimePlan: bedtimePlan, countdownTo: countdownTo
  };

  /* ================= UI ================= */
  function open(el, ctx) {
    var c = C(), store = c.store(ctx);
    var cities = D().cities || [];
    var prefs = store.get('clock:prefs', {
      tab: 'world', use24h: true, showSeconds: true,
      worldIds: ['city-1', 'city-25', 'city-105', 'city-145', 'city-185']
    });
    if (ctx && ctx.args && ctx.args.cityId &&
        prefs.worldIds.indexOf(ctx.args.cityId) < 0) {
      prefs.worldIds.unshift(ctx.args.cityId);
    }
    var alarms = store.get('clock:alarms', [
      {
        id: 'alarm-1', hour: 7, minute: 30, label: '起床', days: [1, 2, 3, 4, 5],
        enabled: true, sound: 'chime', snoozeMin: 9
      },
      {
        id: 'alarm-2', hour: 21, minute: 0, label: '威士忌時間 🥃', days: [5, 6],
        enabled: false, sound: 'gentle', snoozeMin: 5
      }
    ]);
    var state = { tab: prefs.tab || 'world', query: '' };
    var shell = c.appShell(el, 'wbp-a-clock', '🕐 時鐘 Clock',
      '世界時鐘 · 碼錶 · 計時器 · 鬧鐘（時區為標準時差示意，未含夏令時間）');
    var tabs = c.segmented([
      { value: 'world', label: '🌍 世界時鐘' },
      { value: 'stopwatch', label: '⏱️ 碼錶' },
      { value: 'timer', label: '⏲️ 計時器' },
      { value: 'alarms', label: '⏰ 鬧鐘' }
    ], state.tab, function (v) {
      state.tab = v;
      prefs.tab = v;
      store.set('clock:prefs', prefs);
      render();
    });
    shell.tools.appendChild(tabs);
    var main = c.el('div', 'wbp-a-clock-main');
    shell.body.appendChild(main);
    var intervals = [], destroyed = false, lastFiredKey = null;
    function every(fn, ms) {
      var id = setInterval(function () { if (!destroyed) fn(); }, ms);
      intervals.push(id);
      return id;
    }
    function fmtClock(date) {
      if (prefs.use24h) {
        return c.fmtTime(date, prefs.showSeconds);
      }
      var hour = date.getHours();
      var suffix = hour < 12 ? ' AM' : ' PM';
      var hour12 = hour % 12 || 12;
      return hour12 + ':' + c.pad2(date.getMinutes()) +
        (prefs.showSeconds ? ':' + c.pad2(date.getSeconds()) : '') + suffix;
    }
    function drawAnalog(canvas, date, size) {
      var ctx2 = c.fitCanvas(canvas, size, size);
      var center = size / 2;
      var radius = size / 2 - 6;
      var period = dayPeriod(date.getHours());
      ctx2.clearRect(0, 0, size, size);
      ctx2.fillStyle = date.getHours() >= 6 && date.getHours() < 18
        ? '#fdfaf2' : '#1d2738';
      ctx2.beginPath();
      ctx2.arc(center, center, radius, 0, Math.PI * 2);
      ctx2.fill();
      ctx2.strokeStyle = 'rgba(130,140,160,0.7)';
      ctx2.lineWidth = 2;
      ctx2.stroke();
      for (var i = 0; i < 60; i++) {
        var angle = i / 60 * Math.PI * 2;
        var inner = i % 5 === 0 ? radius - 13 : radius - 7;
        ctx2.strokeStyle = date.getHours() >= 6 && date.getHours() < 18
          ? 'rgba(60,60,60,0.75)' : 'rgba(220,230,245,0.8)';
        ctx2.lineWidth = i % 5 === 0 ? 2.4 : 1;
        ctx2.beginPath();
        ctx2.moveTo(center + Math.sin(angle) * inner, center - Math.cos(angle) * inner);
        ctx2.lineTo(center + Math.sin(angle) * (radius - 3),
          center - Math.cos(angle) * (radius - 3));
        ctx2.stroke();
      }
      ctx2.font = Math.round(size * 0.16) + 'px system-ui, sans-serif';
      ctx2.textAlign = 'center';
      ctx2.fillText(period.icon, center, center - radius * 0.38);
      var angles = analogAngles(date);
      function hand(deg, length, width, color) {
        var rad = deg * Math.PI / 180;
        ctx2.strokeStyle = color;
        ctx2.lineWidth = width;
        ctx2.lineCap = 'round';
        ctx2.beginPath();
        ctx2.moveTo(center, center);
        ctx2.lineTo(center + Math.sin(rad) * length,
          center - Math.cos(rad) * length);
        ctx2.stroke();
      }
      var ink = date.getHours() >= 6 && date.getHours() < 18 ? '#222' : '#eef3fb';
      hand(angles.hourDeg, radius * 0.52, Math.max(3, size * 0.035), ink);
      hand(angles.minuteDeg, radius * 0.78, Math.max(2, size * 0.024), ink);
      if (prefs.showSeconds) {
        hand(angles.secondDeg, radius * 0.86, 1.4, '#e07b39');
      }
      ctx2.fillStyle = '#e07b39';
      ctx2.beginPath();
      ctx2.arc(center, center, Math.max(3, size * 0.03), 0, Math.PI * 2);
      ctx2.fill();
    }

    /* ---------- world clock ---------- */
    function renderWorld() {
      c.clear(main);
      var controls = c.el('div', 'wbp-a-clock-controls');
      controls.appendChild(c.searchBox('搜尋城市加入世界時鐘…', function (q) {
        state.query = q;
        renderCityPicker();
      }));
      controls.appendChild(c.toggle('24 小時制', prefs.use24h, function (v) {
        prefs.use24h = v;
        store.set('clock:prefs', prefs);
        renderWorld();
      }));
      controls.appendChild(c.toggle('顯示秒針', prefs.showSeconds, function (v) {
        prefs.showSeconds = v;
        store.set('clock:prefs', prefs);
        renderWorld();
      }));
      main.appendChild(controls);
      var picker = c.el('div', 'wbp-a-clock-picker');
      main.appendChild(picker);
      main._picker = picker;
      var grid = c.el('div', 'wbp-a-world-grid');
      main.appendChild(grid);
      var meetingBox = c.el('div', 'wbp-a-meeting-box');
      main.appendChild(meetingBox);

      function renderCityPicker() {
        c.clear(picker);
        if (!state.query) return;
        var q = state.query.toLowerCase();
        var found = cities.filter(function (city) {
          return (city.name + ' ' + city.country).toLowerCase().indexOf(q) >= 0;
        }).slice(0, 18);
        found.forEach(function (city) {
          var added = prefs.worldIds.indexOf(city.id) >= 0;
          picker.appendChild(c.btn(
            (added ? '✓ ' : '＋ ') + city.name + ' · ' + city.country +
            ' (' + offsetLabel(city.utcOffset) + ')', 'wbp-a-list-btn', function () {
              if (added) {
                prefs.worldIds = prefs.worldIds.filter(function (id) { return id !== city.id; });
              } else {
                prefs.worldIds.push(city.id);
              }
              store.set('clock:prefs', prefs);
              renderWorld();
            }));
        });
        if (!found.length) {
          picker.appendChild(c.emptyState('🌍', '找不到城市', ''));
        }
      }
      function renderGrid() {
        c.clear(grid);
        var now = new Date();
        var homeOffset = -now.getTimezoneOffset() / 60;
        prefs.worldIds.forEach(function (id) {
          var city = cities.filter(function (x) { return x.id === id; })[0];
          if (!city) return;
          var local = cityLocalTime(city, now);
          var period = dayPeriod(local.getHours());
          var card = c.el('div', 'wbp-a-world-card');
          var canvas = c.el('canvas', 'wbp-a-analog');
          card.appendChild(canvas);
          drawAnalog(canvas, local, 132);
          card.appendChild(c.el('div', 'wbp-a-world-city', city.name));
          card.appendChild(c.el('div', 'wbp-a-world-country',
            city.country + ' · ' + offsetLabel(city.utcOffset)));
          card.appendChild(c.el('div', 'wbp-a-world-time', fmtClock(local)));
          card.appendChild(c.el('div', 'wbp-a-world-sub',
            period.icon + ' ' + period.label + ' · 週' +
            c.WEEKDAYS_ZH[local.getDay()] + ' ' + c.fmtDate(local)));
          card.appendChild(c.el('div', 'wbp-a-world-sub',
            offsetDiffLabel(city, homeOffset) +
            (isBusinessHour(local.getHours(), local.getDay()) ? ' · 💼 上班時間' : '')));
          var actions = c.el('div', 'wbp-a-btnrow');
          actions.appendChild(c.btn('🌤️ 天氣', '', function () {
            if (ctx && ctx.openApp) ctx.openApp('weather');
          }));
          actions.appendChild(c.iconBtn('✕', '移除', function () {
            prefs.worldIds = prefs.worldIds.filter(function (x) { return x !== id; });
            store.set('clock:prefs', prefs);
            renderWorld();
          }));
          card.appendChild(actions);
          grid.appendChild(card);
        });
        if (!prefs.worldIds.length) {
          grid.appendChild(c.emptyState('🌍', '尚未加入城市', '用上方搜尋加入'));
        }
        renderMeeting(now);
      }
      function renderMeeting(now) {
        c.clear(meetingBox);
        var chosen = prefs.worldIds.map(function (id) {
          return cities.filter(function (x) { return x.id === id; })[0];
        }).filter(Boolean);
        if (chosen.length < 2) return;
        meetingBox.appendChild(c.el('div', 'wbp-a-section-title',
          '跨時區會議規劃（上班時間 9–18 重疊）'));
        var best = bestMeetingHours(chosen);
        if (best.length && best[0].count > 0) {
          var homeOffset = -now.getTimezoneOffset() / 60;
          meetingBox.appendChild(c.el('div', 'wbp-a-note',
            '最佳時段：本地時間 ' + best.map(function (row) {
              var localHour = ((row.utcHour + homeOffset) % 24 + 24) % 24;
              return Math.floor(localHour) + ':00';
            }).join('、') + '，可涵蓋 ' + best[0].count + '/' + chosen.length +
            ' 個城市的上班時間（' + best[0].cities.join('、') + '）。'));
        }
        var chart = c.el('canvas', 'wbp-a-chart');
        meetingBox.appendChild(chart);
        var rows = meetingOverlap(chosen, now);
        c.barChart(chart, rows.map(function (r) { return r.count; }),
          rows.map(function (r) { return r.utcHour % 3 === 0 ? r.utcHour + '' : ''; }),
          { width: 720, height: 150, color: '#38b2ac' });
        meetingBox.appendChild(c.el('div', 'wbp-a-note',
          '橫軸為 UTC 小時，柱高為處於上班時間的城市數（標準時差示意）。'));
      }
      renderGrid();
      var id = every(renderGrid, 1000);
      main._cleanup = function () { clearInterval(id); };
    }

    /* ---------- stopwatch ---------- */
    var stopwatch = { running: false, startedAt: 0, elapsedMs: 0, laps: [] };
    function renderStopwatch() {
      c.clear(main);
      var wrap = c.el('div', 'wbp-a-stopwatch');
      var display = c.el('div', 'wbp-a-stopwatch-display', '00:00.00');
      wrap.appendChild(display);
      var controls = c.el('div', 'wbp-a-btnrow center');
      var startBtn = c.btn('▶ 開始', 'primary big', function () {
        if (stopwatch.running) {
          stopwatch.elapsedMs += Date.now() - stopwatch.startedAt;
          stopwatch.running = false;
          startBtn.textContent = '▶ 繼續';
          lapBtn.disabled = true;
        } else {
          stopwatch.startedAt = Date.now();
          stopwatch.running = true;
          startBtn.textContent = '⏸ 暫停';
          lapBtn.disabled = false;
        }
      });
      var lapBtn = c.btn('🏁 計圈', 'big', function () {
        var total = currentElapsed();
        var previous = stopwatch.laps.length
          ? stopwatch.laps[stopwatch.laps.length - 1].totalMs : 0;
        stopwatch.laps.push({
          index: stopwatch.laps.length + 1,
          totalMs: total,
          splitMs: total - previous
        });
        renderLaps();
      });
      lapBtn.disabled = !stopwatch.running;
      var resetBtn = c.btn('↺ 重置', 'big', function () {
        stopwatch = { running: false, startedAt: 0, elapsedMs: 0, laps: [] };
        startBtn.textContent = '▶ 開始';
        lapBtn.disabled = true;
        display.textContent = '00:00.00';
        renderLaps();
      });
      controls.appendChild(startBtn);
      controls.appendChild(lapBtn);
      controls.appendChild(resetBtn);
      wrap.appendChild(controls);
      var statsBox = c.el('div', 'wbp-a-stopwatch-stats');
      wrap.appendChild(statsBox);
      var lapList = c.el('div', 'wbp-a-lap-list');
      wrap.appendChild(lapList);
      wrap.appendChild(c.btn('⬇ 匯出圈速 CSV', '', function () {
        var lines = ['lap,split,total'];
        stopwatch.laps.forEach(function (lap) {
          lines.push(lap.index + ',' + formatStopwatch(lap.splitMs) + ',' +
            formatStopwatch(lap.totalMs));
        });
        c.downloadText('stopwatch-laps.csv', lines.join('\n'), 'text/csv');
      }));
      main.appendChild(wrap);
      function currentElapsed() {
        return stopwatch.elapsedMs +
          (stopwatch.running ? Date.now() - stopwatch.startedAt : 0);
      }
      function renderLaps() {
        c.clear(lapList);
        c.clear(statsBox);
        var stats = stopwatchStats(stopwatch.laps);
        if (stats.count) {
          statsBox.appendChild(c.el('div', 'wbp-a-note',
            '共 ' + stats.count + ' 圈 · 最快 ' + formatStopwatch(stats.fastest) +
            ' · 最慢 ' + formatStopwatch(stats.slowest) +
            ' · 平均 ' + formatStopwatch(stats.average)));
        }
        stopwatch.laps.slice().reverse().forEach(function (lap) {
          var row = c.el('div', 'wbp-a-lap-row' +
            (lap.splitMs === stats.fastest ? ' fastest' : '') +
            (lap.splitMs === stats.slowest && stats.count > 1 ? ' slowest' : ''));
          row.appendChild(c.el('span', '', '第 ' + lap.index + ' 圈'));
          row.appendChild(c.el('span', '', '分段 ' + formatStopwatch(lap.splitMs)));
          row.appendChild(c.el('span', '', '累計 ' + formatStopwatch(lap.totalMs)));
          if (lap.splitMs === stats.fastest && stats.count > 1) {
            row.appendChild(c.el('span', 'wbp-a-badge', '最快'));
          }
          lapList.appendChild(row);
        });
      }
      renderLaps();
      var id = every(function () {
        display.textContent = formatStopwatch(currentElapsed());
      }, 31);
      main._cleanup = function () { clearInterval(id); };
    }

    /* ---------- timer ---------- */
    var timers = store.get('clock:timers', []);
    function renderTimer() {
      c.clear(main);
      var wrap = c.el('div', 'wbp-a-timer-wrap');
      wrap.appendChild(c.el('div', 'wbp-a-section-title', '快速計時器'));
      var presetGrid = c.el('div', 'wbp-a-timer-presets');
      (D().timerPresets || []).forEach(function (preset) {
        var card = c.btn('', 'wbp-a-timer-preset', function () {
          addTimer(preset.nameZh, preset.seconds);
        });
        card.appendChild(c.el('div', 'wbp-a-timer-preset-name', preset.nameZh));
        card.appendChild(c.el('div', 'wbp-a-timer-preset-sub',
          preset.name + ' · ' + c.durationZh(preset.seconds)));
        presetGrid.appendChild(card);
      });
      wrap.appendChild(presetGrid);

      var custom = c.el('div', 'wbp-a-timer-custom');
      custom.appendChild(c.el('div', 'wbp-a-section-title', '自訂計時器'));
      var labelInput = c.textInput('', '名稱（例如：烤蛋糕）');
      var hoursInput = c.textInput('0', '時');
      var minutesInput = c.textInput('5', '分');
      var secondsInput = c.textInput('0', '秒');
      [hoursInput, minutesInput, secondsInput].forEach(function (input) {
        input.type = 'number';
        input.min = '0';
        input.classList.add('wbp-a-time-input');
      });
      var customRow = c.el('div', 'wbp-a-timer-customrow');
      customRow.appendChild(c.field('名稱', labelInput));
      customRow.appendChild(c.field('時', hoursInput));
      customRow.appendChild(c.field('分', minutesInput));
      customRow.appendChild(c.field('秒', secondsInput));
      customRow.appendChild(c.btn('▶ 開始計時', 'primary', function () {
        var total = (+hoursInput.value || 0) * 3600 +
          (+minutesInput.value || 0) * 60 + (+secondsInput.value || 0);
        if (total <= 0) {
          c.toast(shell.root, '請設定大於 0 的時間');
          return;
        }
        addTimer(labelInput.value.trim() || '計時器', total);
      }));
      custom.appendChild(customRow);
      wrap.appendChild(custom);

      var activeBox = c.el('div', 'wbp-a-timer-active');
      wrap.appendChild(activeBox);
      main.appendChild(wrap);

      function saveTimers() { store.set('clock:timers', timers); }
      function addTimer(label, seconds) {
        timers.push({
          id: c.uid('timer'), label: label, totalMs: seconds * 1000,
          remainingMs: seconds * 1000, running: true,
          endsAt: Date.now() + seconds * 1000, done: false
        });
        saveTimers();
        renderActive();
        c.toast(shell.root, '計時器「' + label + '」已開始');
      }
      function renderActive() {
        c.clear(activeBox);
        activeBox.appendChild(c.el('div', 'wbp-a-section-title',
          '進行中的計時器 · ' + timers.length));
        if (!timers.length) {
          activeBox.appendChild(c.emptyState('⏲️', '沒有計時器', '點上方預設或自訂一個'));
          return;
        }
        timers.forEach(function (timer) {
          var remaining = timerRemaining(timer, Date.now());
          var card = c.el('div', 'wbp-a-timer-card' + (timer.done ? ' done' : ''));
          var ring = c.el('canvas', 'wbp-a-timer-ring');
          card.appendChild(ring);
          drawRing(ring, timer.totalMs ? remaining / timer.totalMs : 0,
            timer.done ? '完成' : c.durationText(remaining / 1000));
          var info = c.el('div', 'wbp-a-timer-info');
          info.appendChild(c.el('div', 'wbp-a-timer-label', timer.label));
          info.appendChild(c.el('div', 'wbp-a-timer-sub',
            '總長 ' + c.durationZh(timer.totalMs / 1000) +
            (timer.done ? ' · ✅ 已完成' : timer.running ? ' · 倒數中' : ' · 已暫停')));
          card.appendChild(info);
          var actions = c.el('div', 'wbp-a-btnrow');
          if (!timer.done) {
            actions.appendChild(c.btn(timer.running ? '⏸ 暫停' : '▶ 繼續', '', function () {
              if (timer.running) {
                timer.remainingMs = timerRemaining(timer, Date.now());
                timer.running = false;
              } else {
                timer.endsAt = Date.now() + timer.remainingMs;
                timer.running = true;
              }
              saveTimers();
              renderActive();
            }));
            actions.appendChild(c.btn('+1 分', '', function () {
              timer.totalMs += 60000;
              if (timer.running) timer.endsAt += 60000;
              else timer.remainingMs += 60000;
              saveTimers();
              renderActive();
            }));
          }
          actions.appendChild(c.btn('✕ 刪除', 'danger', function () {
            timers = timers.filter(function (t) { return t.id !== timer.id; });
            saveTimers();
            renderActive();
          }));
          card.appendChild(actions);
          activeBox.appendChild(card);
        });
      }
      function drawRing(canvas, fraction, label) {
        var size = 104;
        var ctx2 = c.fitCanvas(canvas, size, size);
        ctx2.clearRect(0, 0, size, size);
        ctx2.strokeStyle = 'rgba(140,150,170,0.3)';
        ctx2.lineWidth = 9;
        ctx2.beginPath();
        ctx2.arc(size / 2, size / 2, 42, 0, Math.PI * 2);
        ctx2.stroke();
        ctx2.strokeStyle = fraction <= 0 ? '#4caf50' : '#e07b39';
        ctx2.lineCap = 'round';
        ctx2.beginPath();
        ctx2.arc(size / 2, size / 2, 42, -Math.PI / 2,
          -Math.PI / 2 + clamp(fraction, 0, 1) * Math.PI * 2);
        ctx2.stroke();
        ctx2.fillStyle = 'currentColor';
        ctx2.font = 'bold 16px system-ui, sans-serif';
        ctx2.textAlign = 'center';
        ctx2.fillText(label, size / 2, size / 2 + 6);
      }
      renderActive();
      var id = every(function () {
        var changed = false;
        timers.forEach(function (timer) {
          if (timer.running && !timer.done &&
              timerRemaining(timer, Date.now()) <= 0) {
            timer.done = true;
            timer.running = false;
            timer.remainingMs = 0;
            changed = true;
            c.notify(ctx, '⏲️ 計時器完成', timer.label);
            c.toast(shell.root, '⏲️「' + timer.label + '」時間到！');
            var sound = (D().alarmSounds || [])[0];
            if (sound) c.playMelody(sound.notes, sound.wave, sound.tempoMs, 2);
          }
        });
        if (changed) store.set('clock:timers', timers);
        renderActive();
      }, 500);
      main._cleanup = function () { clearInterval(id); };
    }

    /* ---------- alarms ---------- */
    function saveAlarms() { store.set('clock:alarms', alarms); }
    function renderAlarms() {
      c.clear(main);
      var wrap = c.el('div', 'wbp-a-alarms');
      var head = c.el('div', 'wbp-a-btnrow');
      head.appendChild(c.el('div', 'wbp-a-toolbar-title',
        '鬧鐘 · ' + alarms.filter(function (a) { return a.enabled; }).length + ' 個啟用中'));
      head.appendChild(c.btn('＋ 新增鬧鐘', 'primary', function () {
        editAlarm({
          id: c.uid('alarm'), hour: 8, minute: 0, label: '鬧鐘',
          days: [], enabled: true, sound: 'chime', snoozeMin: 9
        }, true);
      }));
      wrap.appendChild(head);
      var now = new Date();
      alarms.slice().sort(function (a, b) {
        return a.hour * 60 + a.minute - (b.hour * 60 + b.minute);
      }).forEach(function (alarm) {
        var card = c.el('div', 'wbp-a-alarm-card' + (alarm.enabled ? '' : ' disabled'));
        var info = c.el('div', 'wbp-a-alarm-info');
        info.appendChild(c.el('div', 'wbp-a-alarm-time',
          c.pad2(alarm.hour) + ':' + c.pad2(alarm.minute)));
        var next = nextAlarmOccurrence(alarm, now);
        info.appendChild(c.el('div', 'wbp-a-alarm-sub',
          alarm.label + ' · ' + describeAlarmDays(alarm.days) +
          (next ? ' · 下次 ' + c.relativeDay(next, now) + ' ' +
            c.pad2(next.getHours()) + ':' + c.pad2(next.getMinutes()) +
            '（' + c.durationZh((next - now) / 1000) + '後）' : '')));
        card.appendChild(info);
        card.appendChild(c.toggle('', alarm.enabled, function (v) {
          alarm.enabled = v;
          saveAlarms();
          renderAlarms();
        }));
        card.appendChild(c.btn('✏️ 編輯', '', function () { editAlarm(alarm, false); }));
        card.appendChild(c.btn('🔊 試聽', '', function () { playAlarmSound(alarm); }));
        card.appendChild(c.iconBtn('🗑️', '刪除', function () {
          alarms = alarms.filter(function (a) { return a.id !== alarm.id; });
          saveAlarms();
          renderAlarms();
        }));
        wrap.appendChild(card);
      });
      if (!alarms.length) {
        wrap.appendChild(c.emptyState('⏰', '沒有鬧鐘', '點「新增鬧鐘」建立'));
      }
      var bedtime = c.el('div', 'wbp-a-bedtime');
      bedtime.appendChild(c.el('div', 'wbp-a-section-title', '🌙 睡眠週期建議'));
      var wakeInput = c.textInput('07:30', 'HH:MM');
      wakeInput.type = 'time';
      wakeInput.value = '07:30';
      var bedtimeResult = c.el('div', 'wbp-a-bedtime-result');
      function renderBedtime() {
        c.clear(bedtimeResult);
        var parts = String(wakeInput.value || '07:30').split(':');
        bedtimePlan(+parts[0] || 7, +parts[1] || 30).forEach(function (plan) {
          bedtimeResult.appendChild(c.el('div', 'wbp-a-note',
            '睡 ' + plan.cycles + ' 個週期（約 ' + plan.sleepHours +
            ' 小時）：請在 ' + c.pad2(plan.bedHour) + ':' +
            c.pad2(plan.bedMinute) + ' 前上床'));
        });
      }
      wakeInput.addEventListener('change', renderBedtime);
      bedtime.appendChild(c.field('起床時間', wakeInput));
      bedtime.appendChild(bedtimeResult);
      renderBedtime();
      wrap.appendChild(bedtime);
      var countdownBox = c.el('div', 'wbp-a-bedtime');
      countdownBox.appendChild(c.el('div', 'wbp-a-section-title', '🎉 倒數日'));
      var year = now.getFullYear();
      var targets = [
        { label: '跨年夜', date: new Date(year, 11, 31, 23, 59) },
        { label: '元旦', date: new Date(year + 1, 0, 1) },
        { label: '情人節', date: new Date(now > new Date(year, 1, 14) ? year + 1 : year, 1, 14) },
        { label: '聖誕節', date: new Date(now > new Date(year, 11, 25) ? year + 1 : year, 11, 25) },
        { label: '夏至', date: new Date(now > new Date(year, 5, 21) ? year + 1 : year, 5, 21) },
        { label: '冬至', date: new Date(now > new Date(year, 11, 21) ? year + 1 : year, 11, 21) }
      ];
      targets.forEach(function (target) {
        var diff = countdownTo(target.date.getTime(), now.getTime());
        var row = c.el('div', 'wbp-a-kv');
        row.appendChild(c.el('span', 'wbp-a-k',
          target.label + ' ' + c.fmtDate(target.date)));
        row.appendChild(c.el('span', 'wbp-a-v',
          '還有 ' + diff.days + ' 天 ' + diff.hours + ' 小時 ' +
          diff.minutes + ' 分'));
        countdownBox.appendChild(row);
      });
      var customCountdown = store.get('clock:countdown', null);
      if (customCountdown) {
        var customDiff = countdownTo(customCountdown.ts, now.getTime());
        countdownBox.appendChild(c.el('div', 'wbp-a-note',
          '⭐ ' + customCountdown.label + '：還有 ' + customDiff.days +
          ' 天 ' + customDiff.hours + ' 小時'));
      }
      var cdLabel = c.textInput('', '自訂倒數名稱');
      var cdDate = c.textInput('', 'YYYY-MM-DD');
      cdDate.type = 'date';
      var cdRow = c.el('div', 'wbp-a-timer-customrow');
      cdRow.appendChild(c.field('名稱', cdLabel));
      cdRow.appendChild(c.field('日期', cdDate));
      cdRow.appendChild(c.btn('設定倒數', 'primary', function () {
        var parsed = c.parseDate(cdDate.value);
        if (!parsed || !cdLabel.value.trim()) {
          c.toast(shell.root, '請填寫名稱與日期');
          return;
        }
        store.set('clock:countdown', {
          label: cdLabel.value.trim(), ts: parsed.getTime()
        });
        renderAlarms();
      }));
      countdownBox.appendChild(cdRow);
      wrap.appendChild(countdownBox);
      main.appendChild(wrap);
    }
    function playAlarmSound(alarm) {
      var sound = null;
      (D().alarmSounds || []).forEach(function (s) {
        if (s.id === alarm.sound) sound = s;
      });
      if (!sound) sound = (D().alarmSounds || [])[0];
      if (sound) c.playMelody(sound.notes, sound.wave, sound.tempoMs, 2);
    }
    function editAlarm(alarm, isNew) {
      var draft = JSON.parse(JSON.stringify(alarm));
      var m = c.modal(shell.root, isNew ? '新增鬧鐘' : '編輯鬧鐘');
      var timeInput = c.textInput('', 'HH:MM');
      timeInput.type = 'time';
      timeInput.value = c.pad2(draft.hour) + ':' + c.pad2(draft.minute);
      var labelInput = c.textInput(draft.label, '標籤');
      m.body.appendChild(c.field('時間', timeInput));
      m.body.appendChild(c.field('標籤', labelInput));
      m.body.appendChild(c.el('div', 'wbp-a-section-title', '重複'));
      var dayRow = c.el('div', 'wbp-a-day-picker');
      var dayNames = ['日', '一', '二', '三', '四', '五', '六'];
      dayNames.forEach(function (name, day) {
        var b = c.chip('週' + name, draft.days.indexOf(day) >= 0, function () {
          if (draft.days.indexOf(day) >= 0) {
            draft.days = draft.days.filter(function (d) { return d !== day; });
          } else {
            draft.days.push(day);
          }
          b.classList.toggle('active', draft.days.indexOf(day) >= 0);
        });
        dayRow.appendChild(b);
      });
      m.body.appendChild(dayRow);
      var quickRow = c.el('div', 'wbp-a-btnrow');
      quickRow.appendChild(c.btn('每天', '', function () {
        draft.days = [0, 1, 2, 3, 4, 5, 6];
        m.close(); editAlarm(draft, isNew);
      }));
      quickRow.appendChild(c.btn('平日', '', function () {
        draft.days = [1, 2, 3, 4, 5];
        m.close(); editAlarm(draft, isNew);
      }));
      quickRow.appendChild(c.btn('只響一次', '', function () {
        draft.days = [];
        m.close(); editAlarm(draft, isNew);
      }));
      m.body.appendChild(quickRow);
      m.body.appendChild(c.field('鈴聲', c.selectBox(
        (D().alarmSounds || []).map(function (s) {
          return { value: s.id, label: s.nameZh };
        }), draft.sound, function (v) {
          draft.sound = v;
          playAlarmSound(draft);
        })));
      m.body.appendChild(c.field('貪睡分鐘', c.selectBox([
        { value: '5', label: '5 分鐘' }, { value: '9', label: '9 分鐘' },
        { value: '15', label: '15 分鐘' }
      ], String(draft.snoozeMin || 9), function (v) {
        draft.snoozeMin = +v;
      })));
      m.foot.appendChild(c.btn('取消', '', function () { m.close(); }));
      m.foot.appendChild(c.btn('儲存', 'primary', function () {
        var parts = String(timeInput.value || '08:00').split(':');
        draft.hour = clamp(+parts[0] || 0, 0, 23);
        draft.minute = clamp(+parts[1] || 0, 0, 59);
        draft.label = labelInput.value.trim() || '鬧鐘';
        draft.enabled = true;
        if (isNew) alarms.push(draft);
        else {
          alarms = alarms.map(function (a) { return a.id === draft.id ? draft : a; });
        }
        saveAlarms();
        m.close();
        renderAlarms();
        var next = nextAlarmOccurrence(draft, new Date());
        if (next) {
          c.toast(shell.root, '鬧鐘將在 ' + c.durationZh((next - Date.now()) / 1000) + '後響起');
        }
      }));
    }
    function checkAlarms() {
      var now = new Date();
      alarms.forEach(function (alarm) {
        if (!alarmDue(alarm, now, lastFiredKey)) return;
        lastFiredKey = alarm.id + '|' + now.getFullYear() + '-' + now.getMonth() +
          '-' + now.getDate() + ' ' + alarm.hour + ':' + alarm.minute;
        playAlarmSound(alarm);
        c.notify(ctx, '⏰ ' + alarm.label,
          c.pad2(alarm.hour) + ':' + c.pad2(alarm.minute));
        var m = c.modal(shell.root, '⏰ ' + alarm.label);
        m.box.classList.add('wbp-a-alarm-modal');
        m.body.appendChild(c.el('div', 'wbp-a-alarm-bigtime',
          c.pad2(alarm.hour) + ':' + c.pad2(alarm.minute)));
        m.foot.appendChild(c.btn('😴 貪睡 ' + (alarm.snoozeMin || 9) + ' 分', '', function () {
          var snoozeAt = new Date(Date.now() + (alarm.snoozeMin || 9) * 60000);
          alarms.push({
            id: c.uid('alarm'), hour: snoozeAt.getHours(),
            minute: snoozeAt.getMinutes(), label: alarm.label + '（貪睡）',
            days: [], enabled: true, sound: alarm.sound,
            snoozeMin: alarm.snoozeMin
          });
          saveAlarms();
          m.close();
          if (state.tab === 'alarms') renderAlarms();
        }));
        m.foot.appendChild(c.btn('停止', 'primary', function () { m.close(); }));
        if (!alarm.days || !alarm.days.length) {
          alarm.enabled = false;
          saveAlarms();
        }
      });
    }
    every(checkAlarms, 1000);

    function render() {
      if (main._cleanup) { main._cleanup(); main._cleanup = null; }
      if (state.tab === 'world') renderWorld();
      else if (state.tab === 'stopwatch') renderStopwatch();
      else if (state.tab === 'timer') renderTimer();
      else renderAlarms();
    }
    render();
    return function destroy() {
      destroyed = true;
      intervals.forEach(function (id) { clearInterval(id); });
      if (main._cleanup) main._cleanup();
    };
  }

  if (typeof WBP.registerApp === 'function') {
    WBP.registerApp({
      id: 'clock', name: '時鐘', icon: '🕐', category: 'Utilities', open: open
    });
  }
})(typeof window !== 'undefined' ? window : globalThis);

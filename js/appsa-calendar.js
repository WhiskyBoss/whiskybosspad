/* WhiskyBossPad Calendar — Copyright (c) WhiskyBoss, All Rights Reserved. */
(function (g) {
  'use strict';
  g.WBP = g.WBP || {};
  var WBP = g.WBP;
  function C() { return WBP.AppsACommon; }
  function D() { return WBP.AppsAData || {}; }
  function clamp(v, lo, hi) { return v < lo ? lo : (v > hi ? hi : v); }

  /* ================= pure logic ================= */
  function monthGrid(year, month, weekStart) {
    var c = C();
    var first = new Date(year, month, 1);
    var start = c ? c.startOfWeek(first, weekStart || 0) : first;
    var weeks = [];
    for (var w = 0; w < 6; w++) {
      var week = [];
      for (var d = 0; d < 7; d++) {
        var date = new Date(start.getFullYear(), start.getMonth(),
          start.getDate() + w * 7 + d);
        week.push({
          date: date,
          inMonth: date.getMonth() === month,
          isToday: c ? c.sameDay(date, new Date()) : false
        });
      }
      weeks.push(week);
    }
    // Trim a fully out-of-month last week.
    if (weeks[5].every(function (cell) { return !cell.inMonth; })) weeks.pop();
    return weeks;
  }
  function weekDates(date, weekStart) {
    var c = C();
    var start = c.startOfWeek(date, weekStart || 0);
    var out = [];
    for (var i = 0; i < 7; i++) out.push(c.addDays(start, i));
    return out;
  }
  function eventStart(event) {
    var c = C();
    var date = c.parseDate(event.date) || new Date();
    var parts = String(event.startTime || '09:00').split(':');
    date.setHours(+parts[0] || 0, +parts[1] || 0, 0, 0);
    return date;
  }
  function eventEnd(event) {
    var c = C();
    var date = c.parseDate(event.endDate || event.date) || new Date();
    var parts = String(event.endTime || event.startTime || '10:00').split(':');
    date.setHours(+parts[0] || 0, +parts[1] || 0, 0, 0);
    if (date <= eventStart(event)) {
      date = new Date(eventStart(event).getTime() + 3600000);
    }
    return date;
  }
  function expandRecurrence(event, rangeStart, rangeEnd) {
    var c = C();
    var occurrences = [];
    var first = eventStart(event);
    var durationMs = eventEnd(event) - first;
    if (!event.recurrence || event.recurrence === 'none') {
      if (first <= rangeEnd && new Date(first.getTime() + durationMs) >= rangeStart) {
        occurrences.push({ event: event, start: first, end: new Date(first.getTime() + durationMs) });
      }
      return occurrences;
    }
    var cursor = new Date(first);
    var guard = 0;
    var until = event.recurrenceUntil ? c.parseDate(event.recurrenceUntil) : null;
    while (cursor <= rangeEnd && guard < 600) {
      guard++;
      if (until && cursor > until) break;
      var end = new Date(cursor.getTime() + durationMs);
      if (end >= rangeStart) {
        occurrences.push({ event: event, start: new Date(cursor), end: end });
      }
      if (event.recurrence === 'daily') {
        cursor = c.addDays(cursor, event.recurrenceInterval || 1);
        cursor.setHours(first.getHours(), first.getMinutes(), 0, 0);
      } else if (event.recurrence === 'weekly') {
        cursor = c.addDays(cursor, 7 * (event.recurrenceInterval || 1));
        cursor.setHours(first.getHours(), first.getMinutes(), 0, 0);
      } else if (event.recurrence === 'monthly') {
        cursor = c.addMonths(cursor, event.recurrenceInterval || 1);
        cursor.setHours(first.getHours(), first.getMinutes(), 0, 0);
      } else if (event.recurrence === 'yearly') {
        cursor = new Date(cursor.getFullYear() + (event.recurrenceInterval || 1),
          cursor.getMonth(), cursor.getDate(),
          first.getHours(), first.getMinutes(), 0, 0);
      } else if (event.recurrence === 'weekdays') {
        do {
          cursor = c.addDays(cursor, 1);
        } while (cursor.getDay() === 0 || cursor.getDay() === 6);
        cursor.setHours(first.getHours(), first.getMinutes(), 0, 0);
      } else {
        break;
      }
    }
    return occurrences;
  }
  function occurrencesInRange(events, rangeStart, rangeEnd) {
    var out = [];
    (events || []).forEach(function (event) {
      out = out.concat(expandRecurrence(event, rangeStart, rangeEnd));
    });
    out.sort(function (a, b) { return a.start - b.start; });
    return out;
  }
  function eventsOnDay(events, date) {
    var c = C();
    var start = new Date(date.getFullYear(), date.getMonth(), date.getDate());
    var end = c.addDays(start, 1);
    return occurrencesInRange(events, start, end).filter(function (occ) {
      return occ.start < end && occ.end > start;
    });
  }
  function findConflicts(events, candidate, excludeId) {
    var start = eventStart(candidate);
    var end = eventEnd(candidate);
    var rangeStart = new Date(start.getTime() - 86400000);
    var rangeEnd = new Date(end.getTime() + 86400000 * 30);
    return occurrencesInRange(events.filter(function (e) {
      return e.id !== excludeId;
    }), rangeStart, rangeEnd).filter(function (occ) {
      return occ.start < end && occ.end > start && !occ.event.allDay;
    });
  }
  function freeSlots(events, date, workStartHour, workEndHour, minMinutes) {
    var dayEvents = eventsOnDay(events, date)
      .filter(function (occ) { return !occ.event.allDay; })
      .sort(function (a, b) { return a.start - b.start; });
    var cursor = new Date(date.getFullYear(), date.getMonth(), date.getDate(),
      workStartHour || 9, 0);
    var dayEnd = new Date(date.getFullYear(), date.getMonth(), date.getDate(),
      workEndHour || 18, 0);
    var slots = [];
    dayEvents.forEach(function (occ) {
      if (occ.start > cursor) {
        var minutes = (Math.min(occ.start, dayEnd) - cursor) / 60000;
        if (minutes >= (minMinutes || 30)) {
          slots.push({ start: new Date(cursor), end: new Date(Math.min(occ.start, dayEnd)), minutes: minutes });
        }
      }
      if (occ.end > cursor) cursor = new Date(occ.end);
    });
    if (cursor < dayEnd) {
      var tailMinutes = (dayEnd - cursor) / 60000;
      if (tailMinutes >= (minMinutes || 30)) {
        slots.push({ start: new Date(cursor), end: dayEnd, minutes: tailMinutes });
      }
    }
    return slots;
  }
  function holidaysOnDay(holidays, date, regions) {
    var c = C();
    var key = c.fmtDate(date);
    return (holidays || []).filter(function (holiday) {
      if (holiday.date !== key) return false;
      if (regions && regions.length && regions.indexOf(holiday.region) < 0) return false;
      return true;
    });
  }
  function holidaysInMonth(holidays, year, month) {
    var prefix = year + '-' + (month + 1 < 10 ? '0' : '') + (month + 1) + '-';
    return (holidays || []).filter(function (holiday) {
      return holiday.date.indexOf(prefix) === 0;
    }).sort(function (a, b) { return a.date < b.date ? -1 : 1; });
  }
  function searchEvents(events, query) {
    var q = String(query || '').toLowerCase().trim();
    if (!q) return events;
    return events.filter(function (event) {
      var hay = [event.title, event.location, event.notes, event.category]
        .join(' ').toLowerCase();
      return q.split(/\s+/).every(function (term) {
        return hay.indexOf(term) >= 0;
      });
    });
  }
  function upcomingReminders(events, now, withinHours) {
    var rangeEnd = new Date(now.getTime() + (withinHours || 48) * 3600000);
    return occurrencesInRange(events, now, rangeEnd)
      .filter(function (occ) {
        var remindAt = occ.start.getTime() -
          (occ.event.remindMinutes || 0) * 60000;
        return remindAt <= now.getTime() + 3600000 && occ.start >= now;
      })
      .map(function (occ) {
        return {
          event: occ.event, start: occ.start,
          remindAt: new Date(occ.start.getTime() -
            (occ.event.remindMinutes || 0) * 60000)
        };
      });
  }
  function calendarStats(events, year, month) {
    var start = new Date(year, month, 1);
    var end = new Date(year, month + 1, 1);
    var occs = occurrencesInRange(events, start, end);
    var byCategory = {};
    var busyMinutes = 0;
    occs.forEach(function (occ) {
      byCategory[occ.event.category] = (byCategory[occ.event.category] || 0) + 1;
      busyMinutes += Math.max(0, (occ.end - occ.start) / 60000);
    });
    return {
      occurrences: occs.length,
      busyHours: Math.round(busyMinutes / 60 * 10) / 10,
      byCategory: Object.keys(byCategory).map(function (k) {
        return { name: k, count: byCategory[k] };
      }).sort(function (a, b) { return b.count - a.count; })
    };
  }
  function toICalendar(events) {
    function fmt(date) {
      var pad = function (n) { return (n < 10 ? '0' : '') + n; };
      return date.getFullYear() + pad(date.getMonth() + 1) + pad(date.getDate()) +
        'T' + pad(date.getHours()) + pad(date.getMinutes()) + '00';
    }
    function escText(text) {
      return String(text || '').replace(/\\/g, '\\\\')
        .replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\n/g, '\\n');
    }
    var lines = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//WhiskyBossPad//Calendar//ZH'];
    events.forEach(function (event) {
      lines.push('BEGIN:VEVENT');
      lines.push('UID:' + event.id + '@whiskybosspad');
      lines.push('DTSTAMP:' + fmt(new Date()));
      lines.push('DTSTART:' + fmt(eventStart(event)));
      lines.push('DTEND:' + fmt(eventEnd(event)));
      lines.push('SUMMARY:' + escText(event.title));
      if (event.location) lines.push('LOCATION:' + escText(event.location));
      if (event.notes) lines.push('DESCRIPTION:' + escText(event.notes));
      if (event.recurrence && event.recurrence !== 'none') {
        var freq = {
          daily: 'DAILY', weekly: 'WEEKLY', monthly: 'MONTHLY',
          yearly: 'YEARLY', weekdays: 'WEEKLY;BYDAY=MO,TU,WE,TH,FR'
        }[event.recurrence];
        if (freq) lines.push('RRULE:FREQ=' + freq);
      }
      lines.push('END:VEVENT');
    });
    lines.push('END:VCALENDAR');
    return lines.join('\r\n');
  }
  function parseICalendar(text) {
    var events = [];
    var blocks = String(text || '').split('BEGIN:VEVENT').slice(1);
    blocks.forEach(function (block, index) {
      function field(name) {
        var match = new RegExp('^' + name + '[^:]*:(.*)$', 'm').exec(block);
        return match ? match[1].trim() : '';
      }
      function parseStamp(stamp) {
        var m = /(\d{4})(\d{2})(\d{2})T(\d{2})(\d{2})/.exec(stamp);
        if (!m) return null;
        return {
          date: m[1] + '-' + m[2] + '-' + m[3],
          time: m[4] + ':' + m[5]
        };
      }
      var start = parseStamp(field('DTSTART'));
      var end = parseStamp(field('DTEND'));
      if (!start) return;
      events.push({
        id: 'imported-' + Date.now().toString(36) + '-' + index,
        title: field('SUMMARY') || '(無標題)',
        date: start.date, startTime: start.time,
        endDate: end ? end.date : start.date,
        endTime: end ? end.time : start.time,
        location: field('LOCATION'), notes: field('DESCRIPTION'),
        category: 'personal', allDay: false,
        recurrence: 'none', remindMinutes: 15
      });
    });
    return events;
  }
  function seedEvents(now) {
    var c = C();
    function day(offset) { return c.fmtDate(c.addDays(now, offset)); }
    return [
      {
        id: 'evt-1', title: '團隊週會', date: day(1), startTime: '10:00',
        endTime: '11:00', location: '會議室 A', notes: '帶上週進度報告',
        category: 'work', allDay: false, recurrence: 'weekly', remindMinutes: 15
      },
      {
        id: 'evt-2', title: '威士忌品飲夜 🥃', date: day(3), startTime: '19:30',
        endTime: '21:30', location: 'Harbor Whisky Bar', notes: '雪莉桶專場',
        category: 'whisky', allDay: false, recurrence: 'none', remindMinutes: 60
      },
      {
        id: 'evt-3', title: '晨跑', date: day(0), startTime: '06:30',
        endTime: '07:15', location: '河濱公園', notes: '',
        category: 'sport', allDay: false, recurrence: 'weekdays', remindMinutes: 10
      },
      {
        id: 'evt-4', title: '媽媽生日', date: day(9), startTime: '12:00',
        endTime: '14:00', location: '家裡', notes: '訂蛋糕',
        category: 'birthday', allDay: true, recurrence: 'yearly', remindMinutes: 1440
      },
      {
        id: 'evt-5', title: '牙醫回診', date: day(5), startTime: '15:00',
        endTime: '15:40', location: '安心牙醫', notes: '帶健保卡',
        category: 'health', allDay: false, recurrence: 'none', remindMinutes: 120
      },
      {
        id: 'evt-6', title: '京都旅行', date: day(18), startTime: '09:00',
        endDate: day(21), endTime: '18:00', location: 'Kyoto', notes: '賞楓',
        category: 'travel', allDay: false, recurrence: 'none', remindMinutes: 1440
      },
      {
        id: 'evt-7', title: '繳房租', date: day(2), startTime: '09:00',
        endTime: '09:15', location: '線上轉帳', notes: '',
        category: 'finance', allDay: false, recurrence: 'monthly', remindMinutes: 60
      },
      {
        id: 'evt-8', title: '攝影外拍', date: day(6), startTime: '16:30',
        endTime: '18:30', location: '港灣區', notes: '黃金時刻',
        category: 'social', allDay: false, recurrence: 'none', remindMinutes: 30
      }
    ];
  }

  WBP.AppsACalendar = {
    monthGrid: monthGrid, weekDates: weekDates,
    eventStart: eventStart, eventEnd: eventEnd,
    expandRecurrence: expandRecurrence,
    occurrencesInRange: occurrencesInRange, eventsOnDay: eventsOnDay,
    findConflicts: findConflicts, freeSlots: freeSlots,
    holidaysOnDay: holidaysOnDay, holidaysInMonth: holidaysInMonth,
    searchEvents: searchEvents, upcomingReminders: upcomingReminders,
    calendarStats: calendarStats, toICalendar: toICalendar,
    parseICalendar: parseICalendar, seedEvents: seedEvents
  };

  /* ================= UI ================= */
  function open(el, ctx) {
    var c = C(), store = c.store(ctx);
    var events = store.get('calendar:events', null);
    if (!events) {
      events = seedEvents(new Date());
      store.set('calendar:events', events);
    }
    var prefs = store.get('calendar:prefs', {
      view: 'month', weekStart: 0, showHolidays: true,
      hiddenCategories: []
    });
    var state = {
      view: prefs.view || 'month',
      cursor: new Date(),
      selectedDate: new Date(),
      query: ''
    };
    var shell = c.appShell(el, 'wbp-a-calendar', '📅 行事曆 Calendar',
      '事件儲存在本機 · 節日為示意資料');
    var toolbar = c.el('div', 'wbp-a-cal-toolbar');
    var main = c.el('div', 'wbp-a-cal-main');
    shell.body.appendChild(toolbar);
    shell.body.appendChild(main);
    var destroyed = false, reminderTimer = null, notifiedKeys = {};

    function saveEvents() { store.set('calendar:events', events); }
    function savePrefs() {
      prefs.view = state.view;
      store.set('calendar:prefs', prefs);
    }
    function categoryInfo(id) {
      var found = { id: id, nameZh: id, color: '#4a90d9' };
      (D().eventCategories || []).forEach(function (cat) {
        if (cat.id === id) found = cat;
      });
      return found;
    }
    function visibleEvents() {
      return searchEvents(events, state.query).filter(function (event) {
        return prefs.hiddenCategories.indexOf(event.category) < 0;
      });
    }
    function periodLabel() {
      var cursor = state.cursor;
      if (state.view === 'month') {
        return cursor.getFullYear() + ' 年 ' + (cursor.getMonth() + 1) + ' 月';
      }
      if (state.view === 'week') {
        var days = weekDates(cursor, prefs.weekStart);
        return c.fmtDate(days[0]) + ' – ' + c.fmtDate(days[6]);
      }
      if (state.view === 'day') return c.fmtDateZh(cursor);
      return '即將到來';
    }
    function movePeriod(direction) {
      if (state.view === 'month') {
        state.cursor = c.addMonths(state.cursor, direction);
      } else if (state.view === 'week') {
        state.cursor = c.addDays(state.cursor, direction * 7);
      } else if (state.view === 'day') {
        state.cursor = c.addDays(state.cursor, direction);
      } else {
        state.cursor = c.addDays(state.cursor, direction * 14);
      }
      render();
    }

    function renderToolbar() {
      c.clear(toolbar);
      toolbar.appendChild(c.btn('今天', '', function () {
        state.cursor = new Date();
        state.selectedDate = new Date();
        render();
      }));
      toolbar.appendChild(c.iconBtn('‹', '上一個', function () { movePeriod(-1); }));
      toolbar.appendChild(c.iconBtn('›', '下一個', function () { movePeriod(1); }));
      toolbar.appendChild(c.el('div', 'wbp-a-cal-period', periodLabel()));
      toolbar.appendChild(c.segmented([
        { value: 'month', label: '月' }, { value: 'week', label: '週' },
        { value: 'day', label: '日' }, { value: 'agenda', label: '議程' }
      ], state.view, function (v) {
        state.view = v; savePrefs(); render();
      }));
      toolbar.appendChild(c.searchBox('搜尋事件…', function (q) {
        state.query = q;
        if (q) state.view = 'agenda';
        render();
      }));
      toolbar.appendChild(c.btn('＋ 新增事件', 'primary', function () {
        editEvent({
          id: c.uid('evt'), title: '', date: c.fmtDate(state.selectedDate),
          startTime: '09:00', endTime: '10:00', location: '', notes: '',
          category: 'personal', allDay: false, recurrence: 'none',
          remindMinutes: 15
        }, true);
      }));
    }
    function renderCategoryFilter(parent) {
      var row = c.el('div', 'wbp-a-chiprow');
      (D().eventCategories || []).forEach(function (cat) {
        var hidden = prefs.hiddenCategories.indexOf(cat.id) >= 0;
        var chip = c.chip(cat.nameZh, !hidden, function () {
          if (hidden) {
            prefs.hiddenCategories = prefs.hiddenCategories.filter(function (id) {
              return id !== cat.id;
            });
          } else {
            prefs.hiddenCategories.push(cat.id);
          }
          savePrefs();
          render();
        });
        chip.style.borderColor = cat.color;
        if (!hidden) chip.style.background = cat.color + '33';
        row.appendChild(chip);
      });
      row.appendChild(c.toggle('顯示節日（示意）', prefs.showHolidays, function (v) {
        prefs.showHolidays = v; savePrefs(); render();
      }));
      row.appendChild(c.toggle('週一為首日', prefs.weekStart === 1, function (v) {
        prefs.weekStart = v ? 1 : 0; savePrefs(); render();
      }));
      parent.appendChild(row);
    }
    function eventChip(occ) {
      var cat = categoryInfo(occ.event.category);
      var chip = c.el('div', 'wbp-a-cal-event');
      chip.style.background = cat.color;
      chip.textContent = (occ.event.allDay ? '' :
        c.pad2(occ.start.getHours()) + ':' + c.pad2(occ.start.getMinutes()) + ' ') +
        occ.event.title;
      chip.title = occ.event.title + (occ.event.location ? ' @ ' + occ.event.location : '');
      chip.addEventListener('click', function (ev) {
        ev.stopPropagation();
        showEvent(occ.event, occ);
      });
      return chip;
    }
    function holidayChips(date, parent) {
      if (!prefs.showHolidays) return;
      holidaysOnDay(D().holidays || [], date).slice(0, 2).forEach(function (holiday) {
        var chip = c.el('div', 'wbp-a-cal-holiday', '🎌 ' + holiday.nameZh);
        chip.title = holiday.name + '（示意節日）';
        parent.appendChild(chip);
      });
    }

    /* ---------- month view ---------- */
    function renderMonth() {
      var wrap = c.el('div', 'wbp-a-cal-month');
      var header = c.el('div', 'wbp-a-cal-weekhead');
      var dayNames = prefs.weekStart === 1
        ? ['一', '二', '三', '四', '五', '六', '日']
        : ['日', '一', '二', '三', '四', '五', '六'];
      dayNames.forEach(function (name) {
        header.appendChild(c.el('div', 'wbp-a-cal-weekday', '週' + name));
      });
      wrap.appendChild(header);
      var weeks = monthGrid(state.cursor.getFullYear(),
        state.cursor.getMonth(), prefs.weekStart);
      var visible = visibleEvents();
      weeks.forEach(function (week) {
        var row = c.el('div', 'wbp-a-cal-week');
        week.forEach(function (cell) {
          var cellEl = c.el('div', 'wbp-a-cal-cell' +
            (cell.inMonth ? '' : ' outside') +
            (cell.isToday ? ' today' : '') +
            (c.sameDay(cell.date, state.selectedDate) ? ' selected' : ''));
          cellEl.appendChild(c.el('div', 'wbp-a-cal-daynum',
            String(cell.date.getDate())));
          holidayChips(cell.date, cellEl);
          var dayEvents = eventsOnDay(visible, cell.date);
          dayEvents.slice(0, 3).forEach(function (occ) {
            cellEl.appendChild(eventChip(occ));
          });
          if (dayEvents.length > 3) {
            cellEl.appendChild(c.el('div', 'wbp-a-cal-more',
              '還有 ' + (dayEvents.length - 3) + ' 個…'));
          }
          cellEl.addEventListener('click', function () {
            state.selectedDate = cell.date;
            render();
          });
          cellEl.addEventListener('dblclick', function () {
            editEvent({
              id: c.uid('evt'), title: '', date: c.fmtDate(cell.date),
              startTime: '09:00', endTime: '10:00', location: '', notes: '',
              category: 'personal', allDay: false, recurrence: 'none',
              remindMinutes: 15
            }, true);
          });
          row.appendChild(cellEl);
        });
        wrap.appendChild(row);
      });
      main.appendChild(wrap);
      renderDayDetail(state.selectedDate);
      renderYearHeatmap();
      var stats = calendarStats(events, state.cursor.getFullYear(),
        state.cursor.getMonth());
      main.appendChild(c.el('div', 'wbp-a-note',
        '本月共 ' + stats.occurrences + ' 個事件（' + stats.busyHours +
        ' 小時）' + (stats.byCategory.length
          ? '，最多：' + categoryInfo(stats.byCategory[0].name).nameZh +
            '（' + stats.byCategory[0].count + '）' : '')));
      if (prefs.showHolidays) {
        var monthHolidays = holidaysInMonth(D().holidays || [],
          state.cursor.getFullYear(), state.cursor.getMonth());
        if (monthHolidays.length) {
          var box = c.el('div', 'wbp-a-cal-holidays');
          box.appendChild(c.el('div', 'wbp-a-section-title', '本月節日（示意）'));
          monthHolidays.forEach(function (holiday) {
            box.appendChild(c.el('div', 'wbp-a-note',
              holiday.date + ' 🎌 ' + holiday.nameZh + ' ' + holiday.name +
              (holiday.publicHoliday ? '（公眾假期示意）' : '')));
          });
          main.appendChild(box);
        }
      }
    }
    function renderYearHeatmap() {
      var year = state.cursor.getFullYear();
      var box = c.el('div', 'wbp-a-cal-holidays');
      box.appendChild(c.el('div', 'wbp-a-section-title',
        year + ' 年事件熱力圖'));
      var canvas = c.el('canvas', 'wbp-a-chart');
      box.appendChild(canvas);
      var occs = occurrencesInRange(visibleEvents(),
        new Date(year, 0, 1), new Date(year + 1, 0, 1));
      var counts = {};
      occs.forEach(function (occ) {
        var key = c.fmtDate(occ.start);
        counts[key] = (counts[key] || 0) + 1;
      });
      var width = 760, cell = 13, gap = 3;
      var ctx2 = c.fitCanvas(canvas, width, 150);
      ctx2.clearRect(0, 0, width, 150);
      ctx2.font = '10px system-ui, sans-serif';
      var firstDay = new Date(year, 0, 1);
      var startOffset = firstDay.getDay();
      for (var dayIndex = 0; dayIndex < 366; dayIndex++) {
        var date = c.addDays(firstDay, dayIndex);
        if (date.getFullYear() !== year) break;
        var week = Math.floor((dayIndex + startOffset) / 7);
        var weekday = date.getDay();
        var x = 28 + week * (cell + gap);
        var y = 18 + weekday * (cell + gap);
        if (x + cell > width) break;
        var count = counts[c.fmtDate(date)] || 0;
        var holiday = prefs.showHolidays &&
          holidaysOnDay(D().holidays || [], date).length > 0;
        ctx2.fillStyle = count === 0
          ? (holiday ? 'rgba(229,99,99,0.35)' : 'rgba(140,150,170,0.18)')
          : 'hsla(24,82%,' + Math.max(34, 62 - count * 8) + '%,0.95)';
        c.roundRect(ctx2, x, y, cell, cell, 3);
        ctx2.fill();
        if (date.getDate() === 1) {
          ctx2.fillStyle = 'rgba(150,160,180,0.95)';
          ctx2.fillText((date.getMonth() + 1) + '月', x, 12);
        }
      }
      box.appendChild(c.el('div', 'wbp-a-note',
        '顏色越深代表當天事件越多；淡紅色為示意節日。全年共 ' +
        occs.length + ' 個事件。'));
      main.appendChild(box);
    }
    function renderDayDetail(date) {
      var box = c.el('div', 'wbp-a-cal-daydetail');
      box.appendChild(c.el('div', 'wbp-a-section-title',
        c.fmtDateZh(date) + ' 的事件'));
      var dayEvents = eventsOnDay(visibleEvents(), date);
      if (!dayEvents.length) {
        box.appendChild(c.el('div', 'wbp-a-note', '這天沒有事件，雙擊日期可新增。'));
      }
      dayEvents.forEach(function (occ) {
        box.appendChild(eventRow(occ));
      });
      var slots = freeSlots(visibleEvents(), date, 9, 18, 45);
      if (slots.length) {
        box.appendChild(c.el('div', 'wbp-a-note',
          '🕐 空檔（9–18 時）：' + slots.map(function (slot) {
            return c.fmtTime(slot.start) + '–' + c.fmtTime(slot.end);
          }).join('、')));
      }
      main.appendChild(box);
    }
    function eventRow(occ) {
      var cat = categoryInfo(occ.event.category);
      var row = c.el('div', 'wbp-a-cal-eventrow');
      var bar = c.el('div', 'wbp-a-cal-eventbar');
      bar.style.background = cat.color;
      row.appendChild(bar);
      var info = c.el('div', 'wbp-a-cal-eventinfo');
      info.appendChild(c.el('div', 'wbp-a-cal-eventtitle', occ.event.title));
      info.appendChild(c.el('div', 'wbp-a-cal-eventsub',
        (occ.event.allDay ? '全天' :
          c.fmtTime(occ.start) + '–' + c.fmtTime(occ.end)) +
        (occ.event.location ? ' · 📍 ' + occ.event.location : '') +
        ' · ' + cat.nameZh +
        (occ.event.recurrence !== 'none' ? ' · 🔁 ' + occ.event.recurrence : '')));
      row.appendChild(info);
      row.addEventListener('click', function () { showEvent(occ.event, occ); });
      return row;
    }

    /* ---------- week / day views ---------- */
    function renderTimeGrid(days) {
      var wrap = c.el('div', 'wbp-a-cal-timegrid');
      var header = c.el('div', 'wbp-a-cal-timehead');
      header.appendChild(c.el('div', 'wbp-a-cal-hourlabel', ''));
      days.forEach(function (date) {
        var cell = c.el('div', 'wbp-a-cal-timeheadcell' +
          (c.sameDay(date, new Date()) ? ' today' : ''));
        cell.appendChild(c.el('div', '', '週' + c.WEEKDAYS_ZH[date.getDay()]));
        cell.appendChild(c.el('div', 'wbp-a-cal-daynum', String(date.getDate())));
        holidayChips(date, cell);
        header.appendChild(cell);
      });
      wrap.appendChild(header);
      var body = c.el('div', 'wbp-a-cal-timebody');
      var hourHeight = 44;
      for (var hour = 0; hour < 24; hour++) {
        var row = c.el('div', 'wbp-a-cal-hourrow');
        row.appendChild(c.el('div', 'wbp-a-cal-hourlabel',
          c.pad2(hour) + ':00'));
        days.forEach(function () {
          row.appendChild(c.el('div', 'wbp-a-cal-hourcell'));
        });
        body.appendChild(row);
      }
      var overlay = c.el('div', 'wbp-a-cal-timeoverlay');
      overlay.style.left = '56px';
      var visible = visibleEvents();
      days.forEach(function (date, dayIndex) {
        eventsOnDay(visible, date).forEach(function (occ) {
          if (occ.event.allDay) return;
          var startMinutes = occ.start.getHours() * 60 + occ.start.getMinutes();
          var duration = Math.max(24, (occ.end - occ.start) / 60000);
          var block = c.el('div', 'wbp-a-cal-timeblock');
          var cat = categoryInfo(occ.event.category);
          block.style.background = cat.color;
          block.style.top = (startMinutes / 60 * hourHeight) + 'px';
          block.style.height = (duration / 60 * hourHeight) + 'px';
          block.style.left = (dayIndex / days.length * 100) + '%';
          block.style.width = 'calc(' + (100 / days.length) + '% - 4px)';
          block.textContent = c.fmtTime(occ.start) + ' ' + occ.event.title;
          block.title = occ.event.title;
          block.addEventListener('click', function () {
            showEvent(occ.event, occ);
          });
          overlay.appendChild(block);
        });
      });
      var now = new Date();
      var todayIndex = -1;
      days.forEach(function (date, i) {
        if (c.sameDay(date, now)) todayIndex = i;
      });
      if (todayIndex >= 0) {
        var nowLine = c.el('div', 'wbp-a-cal-nowline');
        nowLine.style.top = ((now.getHours() * 60 + now.getMinutes()) / 60 *
          hourHeight) + 'px';
        overlay.appendChild(nowLine);
      }
      body.appendChild(overlay);
      wrap.appendChild(body);
      main.appendChild(wrap);
      requestAnimationFrame(function () {
        body.scrollTop = Math.max(0, (now.getHours() - 2) * hourHeight);
      });
    }
    function renderWeek() {
      renderTimeGrid(weekDates(state.cursor, prefs.weekStart));
    }
    function renderDay() {
      renderTimeGrid([state.cursor]);
      renderDayDetail(state.cursor);
    }
    function renderAgenda() {
      var start = state.query
        ? new Date(state.cursor.getFullYear() - 1, 0, 1)
        : new Date(state.cursor.getFullYear(), state.cursor.getMonth(),
            state.cursor.getDate());
      var end = c.addDays(start, state.query ? 730 : 60);
      var occs = occurrencesInRange(visibleEvents(), start, end).slice(0, 120);
      if (!occs.length) {
        main.appendChild(c.emptyState('📅', '沒有即將到來的事件',
          state.query ? '換個搜尋關鍵字' : '點「新增事件」建立'));
        return;
      }
      var groups = c.groupBy(occs, function (occ) {
        return c.fmtDate(occ.start);
      });
      groups.forEach(function (group) {
        var date = group.items[0].start;
        main.appendChild(c.el('div', 'wbp-a-section-title',
          c.relativeDay(date) + ' · ' + c.fmtDateZh(date)));
        if (prefs.showHolidays) {
          holidaysOnDay(D().holidays || [], date).forEach(function (holiday) {
            main.appendChild(c.el('div', 'wbp-a-note',
              '🎌 ' + holiday.nameZh + '（示意節日）'));
          });
        }
        group.items.forEach(function (occ) {
          main.appendChild(eventRow(occ));
        });
      });
    }

    /* ---------- event detail / editor ---------- */
    function showEvent(event, occ) {
      var m = c.modal(shell.root, event.title);
      var cat = categoryInfo(event.category);
      var rows = [
        ['時間', event.allDay ? '全天 ' + event.date :
          c.fmtDateZh(occ ? occ.start : eventStart(event)) + ' ' +
          c.fmtTime(occ ? occ.start : eventStart(event)) + '–' +
          c.fmtTime(occ ? occ.end : eventEnd(event))],
        ['地點', event.location || '—'],
        ['分類', cat.nameZh],
        ['重複', event.recurrence === 'none' ? '不重複' : event.recurrence],
        ['提醒', event.remindMinutes ? '提前 ' + event.remindMinutes + ' 分鐘' : '無'],
        ['備註', event.notes || '—']
      ];
      rows.forEach(function (row) {
        var r = c.el('div', 'wbp-a-kv');
        r.appendChild(c.el('span', 'wbp-a-k', row[0]));
        r.appendChild(c.el('span', 'wbp-a-v', row[1]));
        m.body.appendChild(r);
      });
      m.foot.appendChild(c.btn('🗑️ 刪除', 'danger', function () {
        c.confirmBox(shell.root, '刪除事件',
          '確定刪除「' + event.title + '」？重複事件會整串刪除。', function () {
            events = events.filter(function (e) { return e.id !== event.id; });
            saveEvents();
            m.close();
            render();
          });
      }));
      m.foot.appendChild(c.btn('⧉ 複製事件', '', function () {
        var copy = JSON.parse(JSON.stringify(event));
        copy.id = c.uid('evt');
        copy.title = event.title + '（複本）';
        events.push(copy);
        saveEvents();
        m.close();
        render();
        c.toast(shell.root, '已複製事件');
      }));
      m.foot.appendChild(c.btn('✏️ 編輯', 'primary', function () {
        m.close();
        editEvent(JSON.parse(JSON.stringify(event)), false);
      }));
      m.foot.appendChild(c.btn('關閉', '', function () { m.close(); }));
    }
    function editEvent(draft, isNew) {
      var m = c.modal(shell.root, isNew ? '新增事件' : '編輯事件');
      m.box.classList.add('wbp-a-event-modal');
      var titleInput = c.textInput(draft.title, '事件標題');
      var dateInput = c.textInput(draft.date, 'YYYY-MM-DD');
      dateInput.type = 'date';
      dateInput.value = draft.date;
      var endDateInput = c.textInput(draft.endDate || draft.date, 'YYYY-MM-DD');
      endDateInput.type = 'date';
      endDateInput.value = draft.endDate || draft.date;
      var startInput = c.textInput(draft.startTime, 'HH:MM');
      startInput.type = 'time';
      startInput.value = draft.startTime;
      var endInput = c.textInput(draft.endTime, 'HH:MM');
      endInput.type = 'time';
      endInput.value = draft.endTime;
      var locationInput = c.textInput(draft.location, '地點');
      var notesInput = c.el('textarea', 'wbp-a-input');
      notesInput.rows = 3;
      notesInput.value = draft.notes || '';
      var errorBox = c.el('div', 'wbp-a-compose-errors');
      m.body.appendChild(c.field('標題', titleInput));
      m.body.appendChild(c.toggle('全天事件', draft.allDay, function (v) {
        draft.allDay = v;
      }));
      var dateRow = c.el('div', 'wbp-a-form-row');
      dateRow.appendChild(c.field('開始日期', dateInput));
      dateRow.appendChild(c.field('開始時間', startInput));
      m.body.appendChild(dateRow);
      var endRow = c.el('div', 'wbp-a-form-row');
      endRow.appendChild(c.field('結束日期', endDateInput));
      endRow.appendChild(c.field('結束時間', endInput));
      m.body.appendChild(endRow);
      m.body.appendChild(c.field('地點', locationInput));
      m.body.appendChild(c.field('分類', c.selectBox(
        (D().eventCategories || []).map(function (cat) {
          return { value: cat.id, label: cat.nameZh };
        }), draft.category, function (v) { draft.category = v; })));
      m.body.appendChild(c.field('重複', c.selectBox([
        { value: 'none', label: '不重複' }, { value: 'daily', label: '每天' },
        { value: 'weekdays', label: '平日' }, { value: 'weekly', label: '每週' },
        { value: 'monthly', label: '每月' }, { value: 'yearly', label: '每年' }
      ], draft.recurrence, function (v) { draft.recurrence = v; })));
      m.body.appendChild(c.field('提醒', c.selectBox([
        { value: '0', label: '無' }, { value: '10', label: '提前 10 分鐘' },
        { value: '15', label: '提前 15 分鐘' }, { value: '30', label: '提前 30 分鐘' },
        { value: '60', label: '提前 1 小時' }, { value: '1440', label: '提前 1 天' }
      ], String(draft.remindMinutes || 0), function (v) {
        draft.remindMinutes = +v;
      })));
      m.body.appendChild(c.field('備註', notesInput));
      m.body.appendChild(errorBox);
      m.foot.appendChild(c.btn('取消', '', function () { m.close(); }));
      m.foot.appendChild(c.btn('儲存', 'primary', function () {
        draft.title = titleInput.value.trim();
        draft.date = dateInput.value;
        draft.endDate = endDateInput.value;
        draft.startTime = startInput.value || '09:00';
        draft.endTime = endInput.value || '10:00';
        draft.location = locationInput.value.trim();
        draft.notes = notesInput.value;
        c.clear(errorBox);
        if (!draft.title) {
          errorBox.appendChild(c.el('div', 'wbp-a-error', '⚠️ 請填寫標題'));
          return;
        }
        if (!draft.date) {
          errorBox.appendChild(c.el('div', 'wbp-a-error', '⚠️ 請選擇日期'));
          return;
        }
        if (eventEnd(draft) <= eventStart(draft) && !draft.allDay) {
          errorBox.appendChild(c.el('div', 'wbp-a-error',
            '⚠️ 結束時間必須晚於開始時間'));
          return;
        }
        var conflicts = draft.allDay ? [] :
          findConflicts(events, draft, isNew ? null : draft.id);
        function commit() {
          if (isNew) events.push(draft);
          else {
            events = events.map(function (e) {
              return e.id === draft.id ? draft : e;
            });
          }
          saveEvents();
          state.selectedDate = c.parseDate(draft.date) || state.selectedDate;
          state.cursor = state.selectedDate;
          m.close();
          render();
          c.toast(shell.root, '事件已儲存');
          c.busEmit(ctx, 'calendar:event', draft);
        }
        if (conflicts.length) {
          errorBox.appendChild(c.el('div', 'wbp-a-error',
            '⚠️ 與「' + conflicts[0].event.title + '」時間重疊，再按一次儲存仍可建立。'));
          if (draft._conflictWarned) commit();
          draft._conflictWarned = true;
          return;
        }
        commit();
      }));
      titleInput.focus();
    }

    function render() {
      renderToolbar();
      c.clear(main);
      renderCategoryFilter(main);
      if (state.view === 'month') renderMonth();
      else if (state.view === 'week') renderWeek();
      else if (state.view === 'day') renderDay();
      else renderAgenda();
    }
    shell.tools.appendChild(c.btn('⬇ 匯出 .ics', '', function () {
      c.downloadText('whiskybosspad-calendar.ics',
        toICalendar(events), 'text/calendar');
    }));
    shell.tools.appendChild(c.btn('⬆ 匯入 .ics', '', function () {
      var input = document.createElement('input');
      input.type = 'file';
      input.accept = '.ics,text/calendar';
      input.addEventListener('change', function () {
        var file = input.files && input.files[0];
        if (!file) return;
        file.text().then(function (text) {
          var imported = parseICalendar(text);
          if (!imported.length) {
            c.toast(shell.root, '找不到可匯入的事件');
            return;
          }
          events = events.concat(imported);
          saveEvents();
          render();
          c.toast(shell.root, '已匯入 ' + imported.length + ' 個事件');
        });
      });
      input.click();
    }));
    render();
    reminderTimer = setInterval(function () {
      if (destroyed) return;
      upcomingReminders(events, new Date(), 2).forEach(function (reminder) {
        var key = reminder.event.id + '|' + reminder.start.getTime();
        if (notifiedKeys[key]) return;
        if (reminder.remindAt <= new Date()) {
          notifiedKeys[key] = true;
          c.notify(ctx, '📅 ' + reminder.event.title,
            c.fmtTime(reminder.start) +
            (reminder.event.location ? ' @ ' + reminder.event.location : ''));
        }
      });
    }, 30000);
    return function destroy() {
      destroyed = true;
      clearInterval(reminderTimer);
    };
  }

  if (typeof WBP.registerApp === 'function') {
    WBP.registerApp({
      id: 'calendar', name: '行事曆', icon: '📅', category: 'Productivity', open: open
    });
  }
})(typeof window !== 'undefined' ? window : globalThis);

/* WhiskyBossPad Maps — Copyright (c) WhiskyBoss, All Rights Reserved.
   Procedural 示意地圖: fictional city, not for navigation. */
(function (g) {
  'use strict';
  g.WBP = g.WBP || {};
  var WBP = g.WBP;
  function C() { return WBP.AppsACommon; }
  function D() { return WBP.AppsAData || {}; }
  function clamp(v, lo, hi) { return v < lo ? lo : (v > hi ? hi : v); }

  /* ================= pure logic: procedural city ================= */
  var GRID_MIN = -42, GRID_MAX = 42;
  var CELL_KM = 0.22; // one grid cell ≈ 220 m (示意)
  function seededRand(seed) {
    return C() ? C().rng(seed) : Math.random;
  }
  function riverXAt(y) {
    // Meandering river running north-south.
    return Math.round(-14 + Math.sin(y * 0.11) * 5 + Math.sin(y * 0.031) * 3);
  }
  function isRiver(x, y) {
    return Math.abs(x - riverXAt(y)) <= 1;
  }
  function isBridge(x, y) {
    return isRiver(x, y) && (y % 14 === 0 || y === 4 || y === -18);
  }
  function isLake(x, y) {
    var dx = x - 18, dy = y - 18;
    return dx * dx / 64 + dy * dy / 36 <= 1;
  }
  function isPark(x, y, parks) {
    for (var i = 0; i < parks.length; i++) {
      var p = parks[i];
      var dx = x - p.x, dy = y - p.y;
      if (dx * dx + dy * dy <= p.r * p.r) return p;
    }
    return null;
  }
  function generateCity(seed) {
    var rand = seededRand(seed || 1003);
    var parks = [];
    for (var i = 0; i < 14; i++) {
      parks.push({
        x: Math.round(-36 + rand() * 72),
        y: Math.round(-36 + rand() * 72),
        r: 3 + Math.floor(rand() * 5),
        name: ['Central Park', 'Riverside Green', 'Botanical Garden', 'Hill Park',
          'Lake Park', 'Old Tree Park', 'Sunset Lawn', 'Maple Grove'][i % 8] +
          (i >= 8 ? ' ' + (Math.floor(i / 8) + 1) : '')
      });
    }
    var avenues = [];
    for (var a = -40; a <= 40; a += 8) avenues.push(a);
    var streets = [];
    for (var s = -40; s <= 40; s += 4) streets.push(s);
    return {
      seed: seed || 1003,
      parks: parks,
      avenues: avenues,
      streets: streets,
      bridges: [-28, -18, -14, 0, 4, 14, 28],
      harbour: { x: -34, y: 16, r: 9 }
    };
  }
  function cellType(city, x, y) {
    if (x < GRID_MIN || x > GRID_MAX || y < GRID_MIN || y > GRID_MAX) return 'outside';
    if (isBridge(x, y)) return 'bridge';
    if (isRiver(x, y)) return 'river';
    if (isLake(x, y)) return 'lake';
    var hd = Math.hypot(x - city.harbour.x, y - city.harbour.y);
    if (hd <= city.harbour.r && x < -26) return 'harbour';
    if (city.avenues.indexOf(x) >= 0 || city.avenues.indexOf(y) >= 0) return 'avenue';
    if (city.streets.indexOf(x) >= 0 || city.streets.indexOf(y) >= 0) return 'street';
    if (isPark(x, y, city.parks)) return 'park';
    return 'block';
  }
  function cellCost(city, x, y, mode) {
    var type = cellType(city, x, y);
    if (type === 'outside' || type === 'river' || type === 'lake' || type === 'harbour') {
      return Infinity;
    }
    var costs = {
      walk: { avenue: 1.1, street: 1, bridge: 1.2, park: 1.35, block: 2.6 },
      bike: { avenue: 1, street: 0.95, bridge: 1.15, park: 1.8, block: 4 },
      drive: { avenue: 0.55, street: 0.85, bridge: 0.9, park: Infinity, block: Infinity },
      transit: { avenue: 0.7, street: 1.1, bridge: 0.9, park: Infinity, block: Infinity }
    };
    var table = costs[mode] || costs.walk;
    return table[type] != null ? table[type] : 2;
  }
  function nearestPassable(city, x, y, mode) {
    x = clamp(Math.round(x), GRID_MIN, GRID_MAX);
    y = clamp(Math.round(y), GRID_MIN, GRID_MAX);
    if (cellCost(city, x, y, mode) < Infinity) return { x: x, y: y };
    for (var r = 1; r <= 14; r++) {
      for (var dx = -r; dx <= r; dx++) {
        for (var dy = -r; dy <= r; dy++) {
          if (Math.max(Math.abs(dx), Math.abs(dy)) !== r) continue;
          var nx = x + dx, ny = y + dy;
          if (cellCost(city, nx, ny, mode) < Infinity) return { x: nx, y: ny };
        }
      }
    }
    return { x: 0, y: 0 };
  }

  /* ================= A* routing ================= */
  function astar(city, start, goal, mode) {
    mode = mode || 'walk';
    var s = nearestPassable(city, start.x, start.y, mode);
    var t = nearestPassable(city, goal.x, goal.y, mode);
    var key = function (x, y) { return x + ',' + y; };
    var open = [{ x: s.x, y: s.y, g: 0, f: 0 }];
    var cameFrom = {};
    var gScore = {};
    var closed = {};
    gScore[key(s.x, s.y)] = 0;
    var dirs = [
      { dx: 1, dy: 0 }, { dx: -1, dy: 0 }, { dx: 0, dy: 1 }, { dx: 0, dy: -1 },
      { dx: 1, dy: 1 }, { dx: 1, dy: -1 }, { dx: -1, dy: 1 }, { dx: -1, dy: -1 }
    ];
    function heuristic(x, y) {
      var dx = Math.abs(x - t.x), dy = Math.abs(y - t.y);
      return Math.max(dx, dy) + 0.4142 * Math.min(dx, dy);
    }
    var iterations = 0;
    while (open.length) {
      iterations++;
      if (iterations > 30000) break;
      var bestIdx = 0;
      for (var i = 1; i < open.length; i++) {
        if (open[i].f < open[bestIdx].f) bestIdx = i;
      }
      var current = open.splice(bestIdx, 1)[0];
      var cKey = key(current.x, current.y);
      if (closed[cKey]) continue;
      closed[cKey] = true;
      if (current.x === t.x && current.y === t.y) {
        var path = [{ x: current.x, y: current.y }];
        var nodeKey = cKey;
        while (cameFrom[nodeKey]) {
          var prev = cameFrom[nodeKey];
          path.unshift({ x: prev.x, y: prev.y });
          nodeKey = key(prev.x, prev.y);
        }
        return {
          path: path, cost: gScore[cKey], iterations: iterations,
          start: s, goal: t, found: true
        };
      }
      for (var d = 0; d < dirs.length; d++) {
        var nx = current.x + dirs[d].dx;
        var ny = current.y + dirs[d].dy;
        var stepCost = cellCost(city, nx, ny, mode);
        if (stepCost === Infinity) continue;
        var diagonal = dirs[d].dx !== 0 && dirs[d].dy !== 0;
        if (diagonal) {
          // Prevent cutting corners through water/buildings.
          if (cellCost(city, current.x + dirs[d].dx, current.y, mode) === Infinity &&
              cellCost(city, current.x, current.y + dirs[d].dy, mode) === Infinity) {
            continue;
          }
          stepCost *= Math.SQRT2;
        }
        var tentative = gScore[cKey] + stepCost;
        var nKey = key(nx, ny);
        if (gScore[nKey] == null || tentative < gScore[nKey]) {
          gScore[nKey] = tentative;
          cameFrom[nKey] = { x: current.x, y: current.y };
          open.push({
            x: nx, y: ny, g: tentative,
            f: tentative + heuristic(nx, ny) * 0.55
          });
        }
      }
    }
    return { path: [], cost: Infinity, iterations: iterations, start: s, goal: t, found: false };
  }
  function pathDistanceKm(path) {
    var cells = 0;
    for (var i = 1; i < path.length; i++) {
      cells += Math.hypot(path[i].x - path[i - 1].x, path[i].y - path[i - 1].y);
    }
    return cells * CELL_KM;
  }
  var MODE_SPEEDS = { walk: 4.8, bike: 15, drive: 32, transit: 24 };
  var MODE_LABELS = {
    walk: '🚶 步行', bike: '🚲 單車', drive: '🚗 開車', transit: '🚌 大眾運輸'
  };
  function routeSummary(path, mode, traffic) {
    var km = pathDistanceKm(path);
    var speed = MODE_SPEEDS[mode] || 4.8;
    if (mode === 'drive' && traffic) speed *= (1 - clamp(traffic, 0, 0.8));
    var minutes = km / speed * 60;
    if (mode === 'transit') minutes += 6; // waiting time (示意)
    return {
      km: Math.round(km * 100) / 100,
      minutes: Math.max(1, Math.round(minutes)),
      calories: mode === 'walk' ? Math.round(km * 62) :
        mode === 'bike' ? Math.round(km * 32) : 0,
      co2Kg: mode === 'drive' ? Math.round(km * 0.19 * 100) / 100 :
        mode === 'transit' ? Math.round(km * 0.04 * 100) / 100 : 0,
      steps: mode === 'walk' ? Math.round(km * 1350) : 0
    };
  }
  function compassDirection(dx, dy) {
    var angle = Math.atan2(-dy, dx) * 180 / Math.PI;
    var dirs = ['東', '東北', '北', '西北', '西', '西南', '南', '東南'];
    var idx = Math.round(((angle + 360) % 360) / 45) % 8;
    return dirs[idx];
  }
  function turnInstruction(prevDir, nextDir) {
    var diff = ((nextDir - prevDir + 540) % 360) - 180;
    if (Math.abs(diff) < 25) return '直行';
    if (diff >= 25 && diff < 70) return '靠右前行';
    if (diff >= 70 && diff < 115) return '右轉';
    if (diff >= 115) return '迴轉（右）';
    if (diff <= -25 && diff > -70) return '靠左前行';
    if (diff <= -70 && diff > -115) return '左轉';
    return '迴轉（左）';
  }
  function generateDirections(path, streets, fromName, toName) {
    if (!path || path.length < 2) return [];
    // Simplify collinear points.
    var points = [path[0]];
    for (var i = 1; i < path.length - 1; i++) {
      var a = points[points.length - 1], b = path[i], cc = path[i + 1];
      var cross = (b.x - a.x) * (cc.y - b.y) - (b.y - a.y) * (cc.x - b.x);
      if (Math.abs(cross) > 0.01) points.push(b);
    }
    points.push(path[path.length - 1]);
    var streetNames = (streets || []).map(function (s) { return s.name; });
    var steps = [];
    var prevBearing = null;
    for (var j = 0; j < points.length - 1; j++) {
      var p = points[j], q = points[j + 1];
      var dx = q.x - p.x, dy = q.y - p.y;
      var distKm = Math.hypot(dx, dy) * CELL_KM;
      if (distKm < 0.03 && j > 0) continue;
      var bearing = (Math.atan2(dx, -dy) * 180 / Math.PI + 360) % 360;
      var street = streetNames.length
        ? streetNames[Math.abs(Math.round(p.x * 3 + p.y * 7)) % streetNames.length]
        : '示意道路';
      var instruction;
      if (j === 0) {
        instruction = '從「' + (fromName || '起點') + '」出發，向' +
          compassDirection(dx, dy) + '沿 ' + street + ' 前行';
      } else {
        instruction = turnInstruction(prevBearing, bearing) + '進入 ' + street +
          '，向' + compassDirection(dx, dy) + '前行';
      }
      steps.push({
        instruction: instruction,
        distanceKm: Math.round(distKm * 100) / 100,
        bearing: Math.round(bearing),
        at: { x: p.x, y: p.y }
      });
      prevBearing = bearing;
    }
    steps.push({
      instruction: '抵達「' + (toName || '目的地') + '」',
      distanceKm: 0, bearing: prevBearing || 0,
      at: points[points.length - 1]
    });
    return steps;
  }
  function searchPlaces(places, query, center, limit) {
    var q = String(query || '').toLowerCase().trim();
    var scored = (places || []).map(function (place) {
      var score = 0;
      var hay = [place.name, place.nameZh, place.category, place.categoryZh,
        place.district, place.districtZh, place.street]
        .concat(place.tags || []).join(' ').toLowerCase();
      if (q) {
        q.split(/\s+/).forEach(function (term) {
          if (place.name.toLowerCase() === term) score += 100;
          else if (place.name.toLowerCase().indexOf(term) === 0) score += 60;
          else if (hay.indexOf(term) >= 0) score += 30;
          else score -= 50;
        });
      }
      score += place.rating * 4 + place.popularity * 0.08;
      if (center) {
        var dist = Math.hypot(place.x - center.x, place.y - center.y) * CELL_KM;
        score -= dist * 2.2;
        place._distKm = Math.round(dist * 100) / 100;
      }
      return { place: place, score: score };
    }).filter(function (entry) { return !q || entry.score > 0; });
    scored.sort(function (a, b) { return b.score - a.score; });
    return scored.slice(0, limit || 30).map(function (entry) { return entry.place; });
  }
  function nearbyPlaces(places, center, radiusKm, category) {
    return (places || []).map(function (place) {
      var dist = Math.hypot(place.x - center.x, place.y - center.y) * CELL_KM;
      return { place: place, distKm: Math.round(dist * 100) / 100 };
    }).filter(function (entry) {
      return entry.distKm <= radiusKm &&
        (!category || entry.place.category === category);
    }).sort(function (a, b) { return a.distKm - b.distKm; });
  }
  function isOpenAt(place, hour) {
    var open = place.openHour, close = place.closeHour;
    if (open === 0 && close === 24) return true;
    if (close <= open) return hour >= open || hour < close; // overnight
    return hour >= open && hour < close;
  }
  function trafficLevel(hour, seed) {
    var rand = seededRand((seed || 1) + hour * 131);
    var peak = Math.exp(-Math.pow(hour - 8.5, 2) / 4) +
      Math.exp(-Math.pow(hour - 18, 2) / 5);
    return clamp(0.12 + peak * 0.55 + rand() * 0.15, 0, 0.92);
  }
  function gridToLatLon(x, y) {
    // Fictional anchor near Taipei for display only (示意座標).
    return {
      lat: Math.round((25.033 + (-y) * CELL_KM / 111) * 100000) / 100000,
      lon: Math.round((121.565 + x * CELL_KM / 101) * 100000) / 100000
    };
  }

  WBP.AppsAMaps = {
    GRID_MIN: GRID_MIN, GRID_MAX: GRID_MAX, CELL_KM: CELL_KM,
    riverXAt: riverXAt, isRiver: isRiver, isBridge: isBridge, isLake: isLake,
    generateCity: generateCity, cellType: cellType, cellCost: cellCost,
    nearestPassable: nearestPassable, astar: astar,
    pathDistanceKm: pathDistanceKm, routeSummary: routeSummary,
    compassDirection: compassDirection, turnInstruction: turnInstruction,
    generateDirections: generateDirections, searchPlaces: searchPlaces,
    nearbyPlaces: nearbyPlaces, isOpenAt: isOpenAt,
    trafficLevel: trafficLevel, gridToLatLon: gridToLatLon,
    MODE_SPEEDS: MODE_SPEEDS, MODE_LABELS: MODE_LABELS
  };

  /* ================= UI ================= */
  function open(el, ctx) {
    var c = C(), store = c.store(ctx);
    var city = generateCity(1003);
    var places = D().places || [];
    var prefs = store.get('maps:prefs', {
      mode: 'walk', showTraffic: false, showParks: true,
      showLabels: true, category: '', showRings: false
    });
    var favorites = store.get('maps:favorites', []);
    var history = store.get('maps:history', []);
    var view = { cx: 0, cy: 0, scale: 11 }; // pixels per cell
    var state = {
      query: '', selected: null, from: null, to: null,
      route: null, directions: [], picking: null
    };
    var shell = c.appShell(el, 'wbp-a-maps', '🗺️ 地圖 Maps',
      '示意地圖（虛構城市 Whisky Bay），不可用於導航');
    var layout = c.el('div', 'wbp-a-maps-layout');
    var side = c.el('div', 'wbp-a-maps-side');
    var mapWrap = c.el('div', 'wbp-a-maps-wrap');
    var canvas = c.el('canvas', 'wbp-a-maps-canvas');
    var mapBadge = c.el('div', 'wbp-a-maps-badge', '示意地圖 · Whisky Bay（虛構）');
    var zoomControls = c.el('div', 'wbp-a-maps-zoom');
    mapWrap.appendChild(canvas);
    mapWrap.appendChild(mapBadge);
    mapWrap.appendChild(zoomControls);
    layout.appendChild(side);
    layout.appendChild(mapWrap);
    shell.body.appendChild(layout);
    var destroyed = false;

    function savePrefs() { store.set('maps:prefs', prefs); }
    function worldToScreen(x, y, w, h) {
      return {
        x: w / 2 + (x - view.cx) * view.scale,
        y: h / 2 + (y - view.cy) * view.scale
      };
    }
    function screenToWorld(px, py, w, h) {
      return {
        x: view.cx + (px - w / 2) / view.scale,
        y: view.cy + (py - h / 2) / view.scale
      };
    }
    function visiblePlaces() {
      var list = searchPlaces(places, state.query, { x: view.cx, y: view.cy }, 400);
      if (prefs.category) {
        list = list.filter(function (p) { return p.category === prefs.category; });
      }
      return list;
    }

    /* ---------- map rendering ---------- */
    function draw() {
      var rect = mapWrap.getBoundingClientRect();
      var w = Math.max(360, Math.floor(rect.width));
      var h = Math.max(360, Math.floor(rect.height));
      var ctx2 = c.fitCanvas(canvas, w, h);
      ctx2.fillStyle = '#e9e4d8';
      ctx2.fillRect(0, 0, w, h);
      var tl = screenToWorld(0, 0, w, h);
      var br = screenToWorld(w, h, w, h);
      var x0 = Math.max(GRID_MIN, Math.floor(tl.x) - 1);
      var x1 = Math.min(GRID_MAX, Math.ceil(br.x) + 1);
      var y0 = Math.max(GRID_MIN, Math.floor(tl.y) - 1);
      var y1 = Math.min(GRID_MAX, Math.ceil(br.y) + 1);
      var hour = new Date().getHours();
      var traffic = trafficLevel(hour, 7);
      for (var y = y0; y <= y1; y++) {
        for (var x = x0; x <= x1; x++) {
          var type = cellType(city, x, y);
          var p = worldToScreen(x - 0.5, y - 0.5, w, h);
          var size = view.scale + 1;
          if (type === 'river' || type === 'lake' || type === 'harbour') {
            ctx2.fillStyle = '#a8cdea';
          } else if (type === 'park') {
            ctx2.fillStyle = prefs.showParks ? '#b7dcb0' : '#e9e4d8';
          } else if (type === 'avenue') {
            ctx2.fillStyle = prefs.showTraffic
              ? 'hsl(' + Math.round(45 - traffic * 45) + ',85%,68%)'
              : '#f7c873';
          } else if (type === 'street') {
            ctx2.fillStyle = '#ffffff';
          } else if (type === 'bridge') {
            ctx2.fillStyle = '#d9b380';
          } else {
            var blockRand = c.rng(c.hashStr(x + ':' + y))();
            ctx2.fillStyle = blockRand < 0.5 ? '#efe9dc' : '#e6dfd0';
          }
          ctx2.fillRect(p.x, p.y, size, size);
        }
      }
      // district labels
      if (prefs.showLabels && view.scale >= 7) {
        ctx2.font = 'bold 12px system-ui, sans-serif';
        ctx2.textAlign = 'center';
        (D().districts || []).forEach(function (district) {
          var p = worldToScreen(district.x, district.y, w, h);
          if (p.x < -60 || p.x > w + 60 || p.y < 0 || p.y > h) return;
          ctx2.fillStyle = 'rgba(90,80,60,0.75)';
          ctx2.fillText(district.nameZh, p.x, p.y);
        });
      }
      // park names
      if (prefs.showParks && view.scale >= 10) {
        ctx2.font = '11px system-ui, sans-serif';
        ctx2.textAlign = 'center';
        ctx2.fillStyle = 'rgba(46,100,50,0.85)';
        city.parks.forEach(function (park) {
          var p = worldToScreen(park.x, park.y, w, h);
          ctx2.fillText('🌳 ' + park.name, p.x, p.y);
        });
      }
      // route
      if (state.route && state.route.path.length > 1) {
        ctx2.strokeStyle = '#2f6fed';
        ctx2.lineWidth = Math.max(3, view.scale * 0.42);
        ctx2.lineJoin = 'round';
        ctx2.lineCap = 'round';
        ctx2.beginPath();
        state.route.path.forEach(function (point, i) {
          var p = worldToScreen(point.x, point.y, w, h);
          if (i === 0) ctx2.moveTo(p.x, p.y);
          else ctx2.lineTo(p.x, p.y);
        });
        ctx2.stroke();
        ctx2.strokeStyle = 'rgba(255,255,255,0.75)';
        ctx2.lineWidth = 1.6;
        ctx2.setLineDash([6, 7]);
        ctx2.stroke();
        ctx2.setLineDash([]);
      }
      // place pins
      var pins = visiblePlaces().slice(0, view.scale >= 12 ? 90 : 45);
      pins.forEach(function (place) {
        var p = worldToScreen(place.x, place.y, w, h);
        if (p.x < -20 || p.x > w + 20 || p.y < -20 || p.y > h + 20) return;
        var isSelected = state.selected && state.selected.id === place.id;
        ctx2.fillStyle = isSelected ? '#d64545' : '#e07b39';
        ctx2.beginPath();
        ctx2.arc(p.x, p.y - 7, isSelected ? 11 : 8, 0, Math.PI * 2);
        ctx2.fill();
        ctx2.beginPath();
        ctx2.moveTo(p.x - 6, p.y - 3);
        ctx2.lineTo(p.x + 6, p.y - 3);
        ctx2.lineTo(p.x, p.y + 7);
        ctx2.closePath();
        ctx2.fill();
        ctx2.font = (isSelected ? 13 : 10) + 'px system-ui, sans-serif';
        ctx2.textAlign = 'center';
        ctx2.fillText(place.icon, p.x, p.y - 3);
        if (isSelected || view.scale >= 16) {
          ctx2.font = 'bold 11px system-ui, sans-serif';
          ctx2.fillStyle = 'rgba(40,36,28,0.92)';
          ctx2.fillText(place.name, p.x, p.y + 20);
        }
      });
      // from/to markers
      [['from', '#2e9e5b', 'A'], ['to', '#d64545', 'B']].forEach(function (spec) {
        var point = state[spec[0]];
        if (!point) return;
        var p = worldToScreen(point.x, point.y, w, h);
        ctx2.fillStyle = spec[1];
        ctx2.beginPath();
        ctx2.arc(p.x, p.y, 13, 0, Math.PI * 2);
        ctx2.fill();
        ctx2.fillStyle = '#fff';
        ctx2.font = 'bold 13px system-ui, sans-serif';
        ctx2.textAlign = 'center';
        ctx2.fillText(spec[2], p.x, p.y + 4.5);
      });
      // reachable-area rings around start / selected place
      if (prefs.showRings) {
        var ringCenter = state.from || state.selected || { x: view.cx, y: view.cy };
        var ringSpeed = MODE_SPEEDS[prefs.mode] || 4.8;
        [10, 20, 30].forEach(function (minutes) {
          var radiusKm = ringSpeed * minutes / 60;
          var radiusPx = radiusKm / CELL_KM * view.scale;
          var center = worldToScreen(ringCenter.x, ringCenter.y, w, h);
          ctx2.strokeStyle = 'rgba(47,111,237,0.55)';
          ctx2.fillStyle = 'rgba(47,111,237,0.05)';
          ctx2.lineWidth = 1.6;
          ctx2.setLineDash([7, 6]);
          ctx2.beginPath();
          ctx2.arc(center.x, center.y, radiusPx, 0, Math.PI * 2);
          ctx2.fill();
          ctx2.stroke();
          ctx2.setLineDash([]);
          ctx2.fillStyle = 'rgba(35,80,170,0.9)';
          ctx2.font = 'bold 11px system-ui, sans-serif';
          ctx2.textAlign = 'center';
          ctx2.fillText(minutes + ' 分鐘圈（' + MODE_LABELS[prefs.mode] + '）',
            center.x, center.y - radiusPx - 5);
        });
      }
      // compass + scale bar
      ctx2.fillStyle = 'rgba(255,255,255,0.88)';
      ctx2.beginPath();
      ctx2.arc(w - 38, 38, 24, 0, Math.PI * 2);
      ctx2.fill();
      ctx2.fillStyle = '#d64545';
      ctx2.beginPath();
      ctx2.moveTo(w - 38, 20);
      ctx2.lineTo(w - 31, 40);
      ctx2.lineTo(w - 45, 40);
      ctx2.closePath();
      ctx2.fill();
      ctx2.fillStyle = '#333';
      ctx2.font = 'bold 11px system-ui, sans-serif';
      ctx2.textAlign = 'center';
      ctx2.fillText('N', w - 38, 56);
      var scaleKm = view.scale * 5 * CELL_KM;
      ctx2.fillStyle = 'rgba(255,255,255,0.88)';
      ctx2.fillRect(14, h - 30, view.scale * 5, 16);
      ctx2.fillStyle = '#333';
      ctx2.font = '11px system-ui, sans-serif';
      ctx2.fillText(scaleKm.toFixed(1) + ' km（示意）', 14 + view.scale * 2.5, h - 18);
    }
    zoomControls.appendChild(c.iconBtn('＋', '放大', function () {
      view.scale = clamp(view.scale * 1.3, 4, 34); draw();
    }));
    zoomControls.appendChild(c.iconBtn('－', '縮小', function () {
      view.scale = clamp(view.scale / 1.3, 4, 34); draw();
    }));
    zoomControls.appendChild(c.iconBtn('◎', '回到市中心', function () {
      view.cx = 0; view.cy = 0; view.scale = 11; draw();
    }));
    zoomControls.appendChild(c.iconBtn('📍', '我的位置（示意）', function () {
      view.cx = 2; view.cy = 3;
      state.from = { x: 2, y: 3, name: '我的位置（示意）' };
      draw(); renderSide();
      c.toast(shell.root, '已定位到示意位置');
    }));

    /* ---------- interactions ---------- */
    var drag = null;
    canvas.addEventListener('pointerdown', function (ev) {
      drag = { x: ev.clientX, y: ev.clientY, cx: view.cx, cy: view.cy, moved: false };
      canvas.setPointerCapture(ev.pointerId);
    });
    canvas.addEventListener('pointermove', function (ev) {
      if (!drag) return;
      var dx = ev.clientX - drag.x, dy = ev.clientY - drag.y;
      if (Math.abs(dx) + Math.abs(dy) > 4) drag.moved = true;
      view.cx = clamp(drag.cx - dx / view.scale, GRID_MIN, GRID_MAX);
      view.cy = clamp(drag.cy - dy / view.scale, GRID_MIN, GRID_MAX);
      draw();
    });
    canvas.addEventListener('pointerup', function (ev) {
      var wasDrag = drag && drag.moved;
      drag = null;
      if (wasDrag) return;
      var rect = canvas.getBoundingClientRect();
      var world = screenToWorld(ev.clientX - rect.left, ev.clientY - rect.top,
        rect.width, rect.height);
      if (state.picking) {
        var snapped = nearestPassable(city, world.x, world.y, prefs.mode);
        state[state.picking] = {
          x: snapped.x, y: snapped.y,
          name: state.picking === 'from' ? '地圖選點（起點）' : '地圖選點（終點）'
        };
        state.picking = null;
        planRoute();
        draw(); renderSide();
        return;
      }
      var nearest = null, bestDist = 1.6;
      visiblePlaces().forEach(function (place) {
        var dist = Math.hypot(place.x - world.x, place.y - world.y);
        if (dist < bestDist) { bestDist = dist; nearest = place; }
      });
      if (nearest) selectPlace(nearest, false);
    });
    canvas.addEventListener('wheel', function (ev) {
      ev.preventDefault();
      view.scale = clamp(view.scale * (ev.deltaY < 0 ? 1.16 : 0.86), 4, 34);
      draw();
    }, { passive: false });

    /* ---------- sidebar ---------- */
    function selectPlace(place, center) {
      state.selected = place;
      if (center) { view.cx = place.x; view.cy = place.y; }
      if (history.indexOf(place.id) < 0) {
        history.unshift(place.id);
        history = history.slice(0, 12);
        store.set('maps:history', history);
      }
      draw();
      renderSide();
    }
    function planRoute() {
      if (!state.from || !state.to) {
        state.route = null;
        state.directions = [];
        return;
      }
      state.route = astar(city, state.from, state.to, prefs.mode);
      state.directions = generateDirections(
        state.route.path, D().streets || [],
        state.from.name, state.to.name);
    }
    function placeCard(place) {
      var card = c.el('div', 'wbp-a-place-card' +
        (state.selected && state.selected.id === place.id ? ' active' : ''));
      var top = c.el('div', 'wbp-a-place-cardtop');
      top.appendChild(c.el('span', 'wbp-a-place-icon', place.icon));
      var info = c.el('div', 'wbp-a-place-cardinfo');
      info.appendChild(c.el('div', 'wbp-a-place-name', place.name));
      info.appendChild(c.el('div', 'wbp-a-place-sub',
        place.categoryZh + ' · ' + place.districtZh + ' · ⭐ ' + place.rating +
        ' (' + place.reviews + ')' +
        (place._distKm != null ? ' · ' + place._distKm + ' km' : '')));
      top.appendChild(info);
      var isFav = favorites.indexOf(place.id) >= 0;
      top.appendChild(c.iconBtn(isFav ? '❤️' : '🤍', '收藏', function (ev) {
        ev.stopPropagation();
        if (isFav) favorites = favorites.filter(function (id) { return id !== place.id; });
        else favorites.push(place.id);
        store.set('maps:favorites', favorites);
        renderSide();
      }));
      card.appendChild(top);
      card.addEventListener('click', function () { selectPlace(place, true); });
      return card;
    }
    function renderSide() {
      c.clear(side);
      side.appendChild(c.searchBox('搜尋地點、分類、標籤…（示意資料）', function (q) {
        state.query = q;
        draw();
        renderResults();
      }));
      var catRow = c.el('div', 'wbp-a-chiprow');
      catRow.appendChild(c.chip('全部', !prefs.category, function () {
        prefs.category = ''; savePrefs(); draw(); renderSide();
      }));
      (D().placeCategories || []).slice(0, 14).forEach(function (cat) {
        catRow.appendChild(c.chip(cat.icon + ' ' + cat.nameZh,
          prefs.category === cat.id, function () {
            prefs.category = prefs.category === cat.id ? '' : cat.id;
            savePrefs(); draw(); renderSide();
          }));
      });
      side.appendChild(catRow);

      var layerRow = c.el('div', 'wbp-a-maps-layers');
      layerRow.appendChild(c.toggle('路況（模擬）', prefs.showTraffic, function (v) {
        prefs.showTraffic = v; savePrefs(); draw();
      }));
      layerRow.appendChild(c.toggle('公園', prefs.showParks, function (v) {
        prefs.showParks = v; savePrefs(); draw();
      }));
      layerRow.appendChild(c.toggle('街區標籤', prefs.showLabels, function (v) {
        prefs.showLabels = v; savePrefs(); draw();
      }));
      layerRow.appendChild(c.toggle('可達圈', prefs.showRings, function (v) {
        prefs.showRings = v; savePrefs(); draw();
      }));
      side.appendChild(layerRow);

      if (prefs.showTraffic) {
        var hour = new Date().getHours();
        side.appendChild(c.el('div', 'wbp-a-note',
          '模擬路況：' + hour + ':00 壅塞程度 ' +
          Math.round(trafficLevel(hour, 7) * 100) + '%（示意）'));
      }

      /* route planner */
      var planner = c.el('div', 'wbp-a-route-planner');
      planner.appendChild(c.el('div', 'wbp-a-section-title', '路線規劃（A*）'));
      planner.appendChild(c.segmented([
        { value: 'walk', label: '🚶 步行' }, { value: 'bike', label: '🚲 單車' },
        { value: 'drive', label: '🚗 開車' }, { value: 'transit', label: '🚌 運輸' }
      ], prefs.mode, function (v) {
        prefs.mode = v; savePrefs(); planRoute(); draw(); renderSide();
      }));
      [['from', 'A 起點'], ['to', 'B 終點']].forEach(function (spec) {
        var row = c.el('div', 'wbp-a-route-row');
        var point = state[spec[0]];
        row.appendChild(c.el('span', 'wbp-a-route-label', spec[1]));
        row.appendChild(c.el('span', 'wbp-a-route-value',
          point ? point.name + ' (' + point.x + ',' + point.y + ')' : '未設定'));
        row.appendChild(c.btn('地圖選點', '', function () {
          state.picking = spec[0];
          c.toast(shell.root, '點地圖選擇' + spec[1]);
        }));
        if (state.selected) {
          row.appendChild(c.btn('用所選地點', '', function () {
            state[spec[0]] = {
              x: state.selected.x, y: state.selected.y, name: state.selected.name
            };
            planRoute(); draw(); renderSide();
          }));
        }
        planner.appendChild(row);
      });
      var plannerBtns = c.el('div', 'wbp-a-btnrow');
      plannerBtns.appendChild(c.btn('⇅ 交換起訖', '', function () {
        var tmp = state.from; state.from = state.to; state.to = tmp;
        planRoute(); draw(); renderSide();
      }));
      plannerBtns.appendChild(c.btn('清除路線', '', function () {
        state.from = null; state.to = null;
        state.route = null; state.directions = [];
        draw(); renderSide();
      }));
      planner.appendChild(plannerBtns);
      if (state.route) {
        if (state.route.found) {
          var summary = routeSummary(state.route.path, prefs.mode,
            trafficLevel(new Date().getHours(), 7));
          planner.appendChild(c.el('div', 'wbp-a-route-summary',
            MODE_LABELS[prefs.mode] + ' · ' + summary.km + ' km · 約 ' +
            summary.minutes + ' 分鐘' +
            (summary.calories ? ' · ' + summary.calories + ' kcal' : '') +
            (summary.steps ? ' · ' + summary.steps + ' 步' : '') +
            (summary.co2Kg ? ' · CO₂ ' + summary.co2Kg + ' kg' : '')));
          var dirList = c.el('ol', 'wbp-a-directions');
          state.directions.forEach(function (step) {
            var item = c.el('li', 'wbp-a-direction');
            item.appendChild(c.el('span', '', step.instruction));
            if (step.distanceKm) {
              item.appendChild(c.el('span', 'wbp-a-direction-dist',
                step.distanceKm + ' km'));
            }
            item.addEventListener('click', function () {
              view.cx = step.at.x; view.cy = step.at.y;
              view.scale = Math.max(view.scale, 14);
              draw();
            });
            dirList.appendChild(item);
          });
          planner.appendChild(dirList);
        } else {
          planner.appendChild(c.el('div', 'wbp-a-error',
            '找不到路線（可能被河流阻隔，請換交通方式或選點）。'));
        }
      }
      side.appendChild(planner);

      /* selected place detail */
      if (state.selected) {
        side.appendChild(placeDetail(state.selected));
      }
      var results = c.el('div', 'wbp-a-maps-results');
      side.appendChild(results);
      side._results = results;
      renderResults();

      if (favorites.length) {
        side.appendChild(c.el('div', 'wbp-a-section-title', '❤️ 收藏地點'));
        favorites.forEach(function (id) {
          var place = places.filter(function (p) { return p.id === id; })[0];
          if (place) side.appendChild(placeCard(place));
        });
      }
      side.appendChild(c.el('div', 'wbp-a-section-title', '街區探索（示意）'));
      (D().districts || []).forEach(function (district) {
        var count = places.filter(function (place) {
          return place.district === district.name;
        }).length;
        var row = c.btn('', 'wbp-a-district-row', function () {
          view.cx = district.x;
          view.cy = district.y;
          view.scale = Math.max(view.scale, 12);
          state.query = district.name;
          draw();
          renderSide();
        });
        var swatch = c.el('span', 'wbp-a-district-swatch');
        swatch.style.background = district.color;
        row.appendChild(swatch);
        var info = c.el('span', 'wbp-a-district-info');
        info.appendChild(c.el('span', 'wbp-a-district-name',
          district.nameZh + ' ' + district.name));
        info.appendChild(c.el('span', 'wbp-a-district-sub',
          count + ' 個地點 · 中心 (' + district.x + ', ' + district.y + ')'));
        row.appendChild(info);
        side.appendChild(row);
      });
      if (history.length) {
        side.appendChild(c.el('div', 'wbp-a-section-title', '最近查看'));
        history.slice(0, 5).forEach(function (id) {
          var place = places.filter(function (p) { return p.id === id; })[0];
          if (place) side.appendChild(placeCard(place));
        });
      }
    }
    function renderResults() {
      var results = side._results;
      if (!results) return;
      c.clear(results);
      var list = visiblePlaces().slice(0, 24);
      results.appendChild(c.el('div', 'wbp-a-section-title',
        (state.query ? '搜尋結果' : '附近地點（示意）') + ' · ' + list.length));
      if (!list.length) {
        results.appendChild(c.emptyState('🗺️', '找不到地點', '試試「咖啡」「公園」「whisky」'));
        return;
      }
      list.forEach(function (place) { results.appendChild(placeCard(place)); });
    }
    function placeDetail(place) {
      var box = c.el('div', 'wbp-a-place-detail');
      box.appendChild(c.el('div', 'wbp-a-place-detail-title',
        place.icon + ' ' + place.name));
      box.appendChild(c.el('div', 'wbp-a-place-sub', place.nameZh));
      box.appendChild(c.el('p', 'wbp-a-place-desc', place.description));
      var hour = new Date().getHours();
      var latLon = gridToLatLon(place.x, place.y);
      var rows = [
        ['地址', place.address],
        ['電話', place.phone],
        ['評分', '⭐ ' + place.rating + '（' + place.reviews + ' 則評論，示意）'],
        ['價位', place.priceHigh ? 'NT$' + place.priceLow + '–' + place.priceHigh : '免費'],
        ['營業時間', place.openHour + ':00–' + place.closeHour + ':00' +
          (isOpenAt(place, hour) ? ' · 🟢 營業中' : ' · 🔴 休息中')],
        ['座標', latLon.lat + ', ' + latLon.lon + '（示意）'],
        ['標籤', (place.tags || []).join('、')]
      ];
      rows.forEach(function (row) {
        var r = c.el('div', 'wbp-a-kv');
        r.appendChild(c.el('span', 'wbp-a-k', row[0]));
        r.appendChild(c.el('span', 'wbp-a-v', row[1]));
        box.appendChild(r);
      });
      if (WBP.AppsAGeo) {
        var geo = WBP.AppsAGeo;
        var centerLatLon = gridToLatLon(view.cx, view.cy);
        var distKm = geo.haversineKm(centerLatLon.lat, centerLatLon.lon,
          latLon.lat, latLon.lon);
        var bearing = geo.initialBearingDeg(centerLatLon.lat, centerLatLon.lon,
          latLon.lat, latLon.lon);
        var geoRow = c.el('div', 'wbp-a-kv');
        geoRow.appendChild(c.el('span', 'wbp-a-k', '距地圖中心'));
        geoRow.appendChild(c.el('span', 'wbp-a-v',
          geo.formatDistance(distKm) + ' · ' + geo.compassPoint(bearing) +
          '方 ' + Math.round(bearing) + '°（示意）'));
        box.appendChild(geoRow);
        var coordRow = c.el('div', 'wbp-a-kv');
        coordRow.appendChild(c.el('span', 'wbp-a-k', '座標格式'));
        coordRow.appendChild(c.el('span', 'wbp-a-v',
          geo.formatLatLon(latLon.lat, latLon.lon)));
        box.appendChild(coordRow);
      }
      var actions = c.el('div', 'wbp-a-btnrow');
      actions.appendChild(c.btn('🧭 規劃路線到這裡', 'primary', function () {
        if (!state.from) state.from = { x: 2, y: 3, name: '我的位置（示意）' };
        state.to = { x: place.x, y: place.y, name: place.name };
        planRoute(); draw(); renderSide();
      }));
      actions.appendChild(c.btn('📷 相關照片', '', function () {
        if (ctx && ctx.openApp) ctx.openApp('photos');
      }));
      actions.appendChild(c.btn('💬 分享給朋友', '', function () {
        if (ctx && ctx.openApp) ctx.openApp('messages');
        c.toast(shell.root, '已開啟訊息（示意分享：' + place.name + '）');
      }));
      box.appendChild(actions);
      var nearby = nearbyPlaces(places, place, 1.2)
        .filter(function (entry) { return entry.place.id !== place.id; })
        .slice(0, 5);
      if (nearby.length) {
        box.appendChild(c.el('div', 'wbp-a-section-title', '附近 1.2 km 內'));
        nearby.forEach(function (entry) {
          var row = c.btn('', 'wbp-a-list-btn', function () {
            selectPlace(entry.place, true);
          });
          row.textContent = entry.place.icon + ' ' + entry.place.name +
            ' · ' + entry.distKm + ' km';
          box.appendChild(row);
        });
      }
      return box;
    }

    shell.tools.appendChild(c.btn('◎ 市中心', '', function () {
      view.cx = 0; view.cy = 0; view.scale = 11; draw();
    }));
    shell.tools.appendChild(c.btn('🎲 隨機地點', '', function () {
      var place = places[Math.floor(Math.random() * places.length)];
      if (place) selectPlace(place, true);
    }));
    if (ctx && ctx.args && ctx.args.query) {
      state.query = ctx.args.query;
      var found = searchPlaces(places, state.query, { x: 0, y: 0 }, 1)[0];
      if (found) state.selected = found;
    }
    renderSide();
    requestAnimationFrame(function () { if (!destroyed) draw(); });
    var resizeHandler = c.debounce(function () { if (!destroyed) draw(); }, 160);
    window.addEventListener('resize', resizeHandler);
    return function destroy() {
      destroyed = true;
      window.removeEventListener('resize', resizeHandler);
    };
  }

  if (typeof WBP.registerApp === 'function') {
    WBP.registerApp({
      id: 'maps', name: '地圖', icon: '🗺️', category: 'Navigation', open: open
    });
  }
})(typeof window !== 'undefined' ? window : globalThis);

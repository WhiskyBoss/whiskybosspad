/* WhiskyBossPad gamesd — Metro Architect pure logic. Copyright © WhiskyBoss, All Rights Reserved. */
(function (root) {
  "use strict";
  var WBP = root.WBP || (root.WBP = {});
  var G = WBP.GamesD || {};
  var clamp = G.clamp || function (v, a, b) { return Math.max(a, Math.min(b, v)); };
  var D = WBP.MetroData || { DISTRICT_TYPES: [], BUILDINGS: [], STATION_NAMES: [], LINE_COLORS: [], SCENARIOS: [], UPGRADES: [], TRAINS: [], PASSENGERS: [], EVENTS: [], POLICIES: [] };
  var DISTRICT = {}, SCENARIO = {}, UPGRADE = {}, TRAIN = {};
  D.DISTRICT_TYPES.forEach(function (d) { DISTRICT[d.id] = d; });
  D.SCENARIOS.forEach(function (s) { SCENARIO[s.id] = s; });
  D.UPGRADES.forEach(function (u) { UPGRADE[u.id] = u; });
  D.TRAINS.forEach(function (t) { TRAIN[t.id] = t; });
  function rng(seed) { return G.rng(seed); }
  var COSTS = { stationM: 18, trackPerCellM: 4.5, tunnelPerCellM: 9, bridgePerCellM: 7, trainM: 14, demolishM: 3 };
  function generateCity(seed, gridW, gridH) {
    gridW = gridW || 16; gridH = gridH || 12;
    var rand = rng(seed == null ? "metro" : seed);
    var districts = [];
    var cx = gridW / 2, cy = gridH / 2;
    /* river: a wandering vertical band */
    var riverX = Math.floor(gridW * (0.3 + rand() * 0.4));
    var river = {};
    var rx = riverX;
    for (var y = 0; y < gridH; y++) { river[rx + "," + y] = true; if (rand() < 0.45) rx = clamp(rx + (rand() < 0.5 ? -1 : 1), 1, gridW - 2); }
    var namePool = rand.shuffle(D.STATION_NAMES.slice());
    var ni = 0;
    for (var yy = 0; yy < gridH; yy++) for (var xx = 0; xx < gridW; xx++) {
      var dCenter = Math.sqrt(Math.pow(xx - cx, 2) + Math.pow(yy - cy, 2)) / Math.max(gridW, gridH);
      var roll = rand();
      var type;
      if (river[xx + "," + yy]) type = "park";
      else if (dCenter < 0.16) type = roll < 0.5 ? "downtown" : "financial";
      else if (dCenter < 0.3) type = ["oldTown", "shopping", "arts", "market", "residential"][Math.floor(rand() * 5)];
      else if (dCenter < 0.45) type = ["residential", "university", "hospital", "techHub", "officePark", "gardenCity"][Math.floor(rand() * 6)];
      else type = ["suburb", "industrial", "warehouse", "residential", "park", "gardenCity"][Math.floor(rand() * 6)];
      /* special anchors */
      if (xx === gridW - 1 && yy === 0) type = "airport";
      if (xx === 0 && yy === gridH - 1) type = "port";
      if (xx === Math.floor(cx) && yy === gridH - 1) type = "stadium";
      if (xx === 0 && yy === 0) type = "university";
      var def = DISTRICT[type] || D.DISTRICT_TYPES[0];
      var density = clamp(1.25 - dCenter * 1.1, 0.35, 1.3) * (0.75 + rand() * 0.55);
      districts.push({
        x: xx, y: yy, type: type, name: namePool[ni++ % namePool.length],
        population: Math.round(def.basePopulation * density), jobs: Math.round(def.baseJobs * density),
        water: !!river[xx + "," + yy], landValue: def.landValue, growth: def.growthRate
      });
    }
    return { seed: String(seed), gridW: gridW, gridH: gridH, districts: districts, river: river };
  }
  function districtAt(state, x, y) {
    if (x < 0 || y < 0 || x >= state.city.gridW || y >= state.city.gridH) return null;
    return state.city.districts[y * state.city.gridW + x];
  }
  function createGame(scenarioId, seed) {
    var sc = SCENARIO[scenarioId] || D.SCENARIOS[0];
    var city = generateCity(seed == null ? sc.seed : seed, sc.gridW, sc.gridH);
    return {
      version: 1, scenarioId: sc.id, scenario: sc, city: city,
      budgetM: sc.budgetM, day: 1, year: 1, fare: sc.fare,
      stations: [], lines: [], nextStationId: 1, nextLineId: 1,
      upgrades: {}, policies: {}, log: [],
      stats: { totalRiders: 0, totalRevenueM: 0, totalSpentM: 0, peakDaily: 0, daysSimulated: 0 },
      lastSim: null, satisfaction: 50, won: false, bankrupt: false, event: null
    };
  }
  function log(state, text) {
    state.log.unshift({ day: state.day, year: state.year, text: text });
    if (state.log.length > 160) state.log.length = 160;
  }
  function stationById(state, id) {
    for (var i = 0; i < state.stations.length; i++) if (state.stations[i].id === id) return state.stations[i];
    return null;
  }
  function stationAt(state, x, y) {
    for (var i = 0; i < state.stations.length; i++) if (state.stations[i].x === x && state.stations[i].y === y) return state.stations[i];
    return null;
  }
  function lineById(state, id) {
    for (var i = 0; i < state.lines.length; i++) if (state.lines[i].id === id) return state.lines[i];
    return null;
  }
  function cellDistance(a, b) { return Math.abs(a.x - b.x) + Math.abs(a.y - b.y); }
  function segmentCostM(state, a, b) {
    var cells = Math.max(1, cellDistance(a, b));
    var crossesWater = false;
    var steps = cells * 2;
    for (var i = 0; i <= steps; i++) {
      var x = Math.round(a.x + (b.x - a.x) * i / steps), y = Math.round(a.y + (b.y - a.y) * i / steps);
      var d = districtAt(state, x, y);
      if (d && d.water) crossesWater = true;
    }
    var per = crossesWater ? COSTS.bridgePerCellM : COSTS.trackPerCellM;
    return Math.round(cells * per * 10) / 10;
  }
  function addStation(state, x, y, name) {
    var d = districtAt(state, x, y);
    if (!d) return { ok: false, reason: "outside the city" };
    if (stationAt(state, x, y)) return { ok: false, reason: "a station already stands here" };
    if (d.water) return { ok: false, reason: "cannot build a station in the river" };
    var cost = COSTS.stationM * (d.type === "downtown" || d.type === "financial" ? 1.6 : 1);
    if (state.budgetM < cost && state.scenarioId !== "sandbox") return { ok: false, reason: "insufficient budget ($" + cost + "M needed)" };
    state.budgetM -= cost; state.stats.totalSpentM += cost;
    var st = { id: state.nextStationId++, x: x, y: y, name: name || d.name, districtType: d.type,
               builtDay: state.day, riders: 0, lines: [] };
    state.stations.push(st);
    log(state, "🚉 Station opened: " + st.name + " (" + (DISTRICT[d.type] ? DISTRICT[d.type].name : d.type) + ") — $" + cost + "M.");
    return { ok: true, station: st, costM: cost };
  }
  function removeStation(state, stationId) {
    var st = stationById(state, stationId);
    if (!st) return { ok: false, reason: "no such station" };
    state.lines.forEach(function (line) {
      line.stationIds = line.stationIds.filter(function (id) { return id !== stationId; });
    });
    state.lines = state.lines.filter(function (l) { return l.stationIds.length >= 2; });
    state.stations = state.stations.filter(function (s) { return s.id !== stationId; });
    state.budgetM -= COSTS.demolishM;
    refreshStationLines(state);
    log(state, "🧨 Demolished " + st.name + " station.");
    return { ok: true };
  }
  function refreshStationLines(state) {
    state.stations.forEach(function (s) { s.lines = []; });
    state.lines.forEach(function (line) {
      line.stationIds.forEach(function (id) { var s = stationById(state, id); if (s && s.lines.indexOf(line.id) < 0) s.lines.push(line.id); });
    });
  }
  function createLine(state, stationIds, opts) {
    opts = opts || {};
    stationIds = (stationIds || []).filter(function (id, i, arr) { return stationById(state, id) && arr.indexOf(id) === i; });
    if (stationIds.length < 2) return { ok: false, reason: "a line needs at least 2 stations" };
    var cost = 0;
    for (var i = 0; i < stationIds.length - 1; i++) {
      cost += segmentCostM(state, stationById(state, stationIds[i]), stationById(state, stationIds[i + 1]));
    }
    var trains = opts.trains || 3;
    cost += trains * COSTS.trainM;
    if (state.budgetM < cost && state.scenarioId !== "sandbox") return { ok: false, reason: "insufficient budget ($" + Math.round(cost) + "M needed)" };
    state.budgetM -= cost; state.stats.totalSpentM += cost;
    var colorDef = D.LINE_COLORS[(state.nextLineId - 1) % D.LINE_COLORS.length];
    var line = { id: state.nextLineId++, name: opts.name || (colorDef.name + " Line"), color: opts.color || colorDef.color,
                 stationIds: stationIds.slice(), trains: trains, trainType: opts.trainType || "train3",
                 loop: !!opts.loop, riders: 0, revenueM: 0 };
    state.lines.push(line);
    refreshStationLines(state);
    log(state, "🚇 " + line.name + " opened with " + stationIds.length + " stations and " + trains + " trains — $" + Math.round(cost) + "M.");
    return { ok: true, line: line, costM: cost };
  }
  function extendLine(state, lineId, stationId, atStart) {
    var line = lineById(state, lineId), st = stationById(state, stationId);
    if (!line || !st) return { ok: false, reason: "line or station missing" };
    if (line.stationIds.indexOf(stationId) >= 0) return { ok: false, reason: "station already on this line" };
    var endId = atStart ? line.stationIds[0] : line.stationIds[line.stationIds.length - 1];
    var cost = segmentCostM(state, stationById(state, endId), st);
    if (state.budgetM < cost && state.scenarioId !== "sandbox") return { ok: false, reason: "insufficient budget" };
    state.budgetM -= cost; state.stats.totalSpentM += cost;
    if (atStart) line.stationIds.unshift(stationId); else line.stationIds.push(stationId);
    refreshStationLines(state);
    log(state, "🚇 " + line.name + " extended to " + st.name + " — $" + Math.round(cost) + "M.");
    return { ok: true, costM: cost };
  }
  function addTrains(state, lineId, count) {
    var line = lineById(state, lineId);
    if (!line) return { ok: false, reason: "no such line" };
    count = count || 1;
    var cost = count * COSTS.trainM;
    if (state.budgetM < cost && state.scenarioId !== "sandbox") return { ok: false, reason: "insufficient budget" };
    state.budgetM -= cost; state.stats.totalSpentM += cost;
    line.trains += count;
    log(state, "🚆 " + count + " train(s) added to " + line.name + " (now " + line.trains + ").");
    return { ok: true, trains: line.trains, costM: cost };
  }
  function buyUpgrade(state, upgradeId) {
    var u = UPGRADE[upgradeId];
    if (!u) return { ok: false, reason: "unknown upgrade" };
    if (state.upgrades[upgradeId]) return { ok: false, reason: "already owned" };
    if (u.tier > 1 && !state.upgrades[u.baseId + (u.tier - 1)]) return { ok: false, reason: "buy level " + (u.tier - 1) + " first" };
    if (state.budgetM < u.costM && state.scenarioId !== "sandbox") return { ok: false, reason: "insufficient budget" };
    state.budgetM -= u.costM; state.stats.totalSpentM += u.costM;
    state.upgrades[upgradeId] = true;
    log(state, u.icon + " Upgrade installed: " + u.name + ".");
    return { ok: true, upgrade: u };
  }
  function togglePolicy(state, policyId) {
    var found = null;
    D.POLICIES.forEach(function (p) { if (p.id === policyId) found = p; });
    if (!found) return { ok: false, reason: "unknown policy" };
    state.policies[policyId] = !state.policies[policyId];
    log(state, found.icon + " Policy " + (state.policies[policyId] ? "adopted" : "repealed") + ": " + found.name + ".");
    return { ok: true, active: state.policies[policyId] };
  }
  /* network graph: nodes are station ids; riding an edge costs minutes,
     transferring adds a penalty. Dijkstra via shared helper. */
  function buildGraph(state, transferPenalty) {
    transferPenalty = transferPenalty == null ? 6 : transferPenalty;
    var graph = {};
    state.stations.forEach(function (s) { graph[s.id] = []; });
    state.lines.forEach(function (line) {
      var ids = line.stationIds;
      var pairs = [];
      for (var i = 0; i < ids.length - 1; i++) pairs.push([ids[i], ids[i + 1]]);
      if (line.loop && ids.length > 2) pairs.push([ids[ids.length - 1], ids[0]]);
      pairs.forEach(function (pair) {
        var a = stationById(state, pair[0]), b = stationById(state, pair[1]);
        if (!a || !b) return;
        var minutes = 2 + cellDistance(a, b) * 1.6;
        graph[a.id].push({ to: b.id, w: minutes, lineId: line.id });
        graph[b.id].push({ to: a.id, w: minutes, lineId: line.id });
      });
    });
    /* transfer penalty approximated by inflating edges from interchange stations */
    state.stations.forEach(function (s) {
      if (s.lines.length > 1) graph[s.id].forEach(function (e) { e.w += transferPenalty * 0.25; });
    });
    return graph;
  }
  function findRoute(state, fromId, toId) {
    if (!stationById(state, fromId) || !stationById(state, toId)) return null;
    if (fromId === toId) return { nodes: [fromId], edges: [], minutes: 0, transfers: 0, linesUsed: [] };
    var graph = buildGraph(state);
    var res = G.dijkstra(graph, fromId, toId);
    if (res.dist[toId] == null) return null;
    var path = G.reconstructPath(res.prev, fromId, toId);
    if (!path) return null;
    var linesUsed = [], transfers = 0, lastLine = null;
    path.edges.forEach(function (e) {
      if (linesUsed.indexOf(e.lineId) < 0) linesUsed.push(e.lineId);
      if (lastLine != null && e.lineId !== lastLine) transfers++;
      lastLine = e.lineId;
    });
    return { nodes: path.nodes, edges: path.edges, minutes: Math.round(res.dist[toId] * 10) / 10,
             transfers: transfers, linesUsed: linesUsed,
             stationNames: path.nodes.map(function (id) { var s = stationById(state, id); return s ? s.name : "?"; }) };
  }
  function stationCatchment(state, station) {
    /* population/jobs within walking distance (radius 1.6 cells, decayed) */
    var pop = 0, jobs = 0;
    state.city.districts.forEach(function (d) {
      var dist = Math.sqrt(Math.pow(d.x - station.x, 2) + Math.pow(d.y - station.y, 2));
      if (dist <= 1.7) {
        var w = 1 - dist / 2.4;
        pop += d.population * w; jobs += d.jobs * w;
      }
    });
    return { population: Math.round(pop), jobs: Math.round(jobs) };
  }
  function coverage(state) {
    if (!state.stations.length) return { population: 0, jobs: 0, popPercent: 0, jobsPercent: 0 };
    var covered = {}, pop = 0, jobs = 0, totalPop = 0, totalJobs = 0;
    state.city.districts.forEach(function (d) { totalPop += d.population; totalJobs += d.jobs; });
    state.stations.forEach(function (s) {
      state.city.districts.forEach(function (d) {
        var dist = Math.sqrt(Math.pow(d.x - s.x, 2) + Math.pow(d.y - s.y, 2));
        var key = d.x + "," + d.y;
        if (dist <= 1.7 && !covered[key]) { covered[key] = true; pop += d.population; jobs += d.jobs; }
      });
    });
    return { population: pop, jobs: jobs, totalPopulation: totalPop, totalJobs: totalJobs,
             popPercent: Math.round(pop / Math.max(1, totalPop) * 100),
             jobsPercent: Math.round(jobs / Math.max(1, totalJobs) * 100) };
  }
  function lineCapacity(state, line) {
    var train = TRAIN[line.trainType] || D.TRAINS[3] || { capacity: 300 };
    var bonus = 1;
    Object.keys(state.upgrades).forEach(function (id) { if (UPGRADE[id]) bonus += UPGRADE[id].capacityBonus || 0; });
    /* trains per hour each direction, 18 service hours */
    var cycleMinutes = 0;
    for (var i = 0; i < line.stationIds.length - 1; i++) {
      var a = stationById(state, line.stationIds[i]), b = stationById(state, line.stationIds[i + 1]);
      if (a && b) cycleMinutes += 2 + cellDistance(a, b) * 1.6;
    }
    cycleMinutes = Math.max(12, cycleMinutes * 2);
    var headway = cycleMinutes / Math.max(1, line.trains);
    var perHour = 60 / headway * train.capacity * bonus;
    return { dailyCapacity: Math.round(perHour * 18 * 2), headwayMinutes: Math.round(headway * 10) / 10, trainCapacity: train.capacity };
  }
  function simulateDay(state, rand) {
    rand = rand || rng(state.scenarioId + ":day:" + state.day + ":" + state.year);
    var cov = coverage(state);
    var result = { day: state.day, year: state.year, riders: 0, revenueM: 0, costsM: 0,
                   satisfaction: 50, coverage: cov, unserved: 0, crowding: 0, routes: [] };
    if (!state.lines.length || state.stations.length < 2) {
      result.satisfaction = 38;
      state.satisfaction = 38;
      state.lastSim = result;
      return result;
    }
    /* origin-destination demand between station catchments (gravity model) */
    var catches = state.stations.map(function (s) { return stationCatchment(state, s); });
    var graph = buildGraph(state);
    var totalDemand = 0, served = 0, weightedMinutes = 0, transfersTotal = 0;
    var lineLoad = {};
    state.lines.forEach(function (l) { lineLoad[l.id] = 0; });
    var stationRiders = {};
    for (var i = 0; i < state.stations.length; i++) {
      var from = state.stations[i];
      var res = G.dijkstra(graph, from.id);
      for (var j = 0; j < state.stations.length; j++) {
        if (i === j) continue;
        var to = state.stations[j];
        var distCells = Math.max(1, cellDistance(from, to));
        var demand = (catches[i].population * 0.16 + catches[i].jobs * 0.05) *
                     (catches[j].jobs / 9000 + catches[j].population / 16000) / Math.pow(distCells, 0.85);
        demand *= 0.9 + rand() * 0.2;
        totalDemand += demand;
        if (res.dist[to.id] == null) { result.unserved += demand; continue; }
        var minutes = res.dist[to.id];
        var carMinutes = distCells * 3.4 + 8;
        var attractiveness = clamp(carMinutes / Math.max(4, minutes) * 0.62, 0.08, 0.92);
        var fareFactor = clamp(1.25 - state.fare * 0.11, 0.45, 1.15);
        var riders = demand * attractiveness * fareFactor;
        served += riders;
        weightedMinutes += riders * minutes;
        var path = G.reconstructPath(res.prev, from.id, to.id);
        if (path) {
          var lastLine = null;
          path.edges.forEach(function (e) {
            lineLoad[e.lineId] = (lineLoad[e.lineId] || 0) + riders;
            if (lastLine != null && e.lineId !== lastLine) transfersTotal += riders;
            lastLine = e.lineId;
          });
          path.nodes.forEach(function (id) { stationRiders[id] = (stationRiders[id] || 0) + riders; });
        }
      }
    }
    /* capacity / crowding */
    var crowdingSum = 0, crowdingN = 0;
    state.lines.forEach(function (line) {
      var cap = lineCapacity(state, line);
      var load = lineLoad[line.id] || 0;
      var ratio = cap.dailyCapacity ? load / cap.dailyCapacity : 0;
      line.riders = Math.round(load);
      line.crowding = Math.round(ratio * 100) / 100;
      line.headwayMinutes = cap.headwayMinutes;
      crowdingSum += ratio; crowdingN++;
    });
    result.crowding = crowdingN ? Math.round(crowdingSum / crowdingN * 100) / 100 : 0;
    /* event + policy factors */
    var eventFactor = 1, eventSat = 0;
    if (state.event) { eventFactor = state.event.ridershipFactor; eventSat = state.event.satisfactionDelta; }
    var policyRiders = 1, policyRevenue = 1, policySat = 0;
    D.POLICIES.forEach(function (p) {
      if (state.policies[p.id]) { policyRiders *= p.ridershipFactor; policyRevenue *= p.revenueFactor; policySat += p.satisfaction; }
    });
    served = served * eventFactor * policyRiders;
    result.riders = Math.round(served);
    result.avgMinutes = served ? Math.round(weightedMinutes / Math.max(1, served / (eventFactor * policyRiders)) * 10) / 10 : 0;
    result.transfersPerRider = served ? Math.round(transfersTotal / Math.max(1, served) * 100) / 100 : 0;
    result.unserved = Math.round(result.unserved);
    result.demand = Math.round(totalDemand);
    /* money */
    var fareRevenueM = result.riders * state.fare * policyRevenue / 1e6;
    var upkeepM = 0;
    state.lines.forEach(function (line) {
      var train = TRAIN[line.trainType] || { upkeepM: 1 };
      upkeepM += line.trains * train.upkeepM / 30 + line.stationIds.length * 0.012;
    });
    Object.keys(state.upgrades).forEach(function (id) { if (UPGRADE[id]) upkeepM += UPGRADE[id].upkeepM / 30; });
    result.revenueM = Math.round(fareRevenueM * 1000) / 1000;
    result.costsM = Math.round(upkeepM * 1000) / 1000;
    result.netM = Math.round((result.revenueM - result.costsM) * 1000) / 1000;
    state.budgetM += result.netM;
    state.stats.totalRiders += result.riders;
    state.stats.totalRevenueM += result.revenueM;
    state.stats.peakDaily = Math.max(state.stats.peakDaily, result.riders);
    state.stats.daysSimulated++;
    state.stations.forEach(function (s) { s.riders = Math.round(stationRiders[s.id] || 0); });
    /* satisfaction model */
    var sat = 52;
    sat += cov.popPercent * 0.22;
    sat += clamp((14 - result.avgMinutes) * 0.7, -10, 8);
    sat -= clamp((result.crowding - 0.75) * 26, 0, 22);
    sat -= result.transfersPerRider * 4;
    sat -= clamp((state.fare - 2.5) * 3.2, -4, 14);
    sat += eventSat + policySat;
    Object.keys(state.upgrades).forEach(function (id) { if (UPGRADE[id]) sat += UPGRADE[id].satisfaction * 0.55; });
    var avgHeadway = 0;
    state.lines.forEach(function (l) { avgHeadway += l.headwayMinutes || 10; });
    avgHeadway = state.lines.length ? avgHeadway / state.lines.length : 15;
    sat += clamp((9 - avgHeadway) * 0.9, -9, 7);
    result.satisfaction = Math.round(clamp(sat, 2, 99));
    result.avgHeadway = Math.round(avgHeadway * 10) / 10;
    state.satisfaction = result.satisfaction;
    state.lastSim = result;
    if (state.budgetM < 0 && state.scenarioId !== "sandbox") {
      state.bankrupt = true;
      log(state, "💸 The metro authority is bankrupt. The city council takes over.");
    }
    var sc = state.scenario;
    if (sc.targetDailyRiders && result.riders >= sc.targetDailyRiders && result.satisfaction >= sc.targetSatisfaction && !state.won) {
      state.won = true;
      log(state, "🏆 Scenario complete! " + result.riders.toLocaleString() + " daily riders at " + result.satisfaction + "% satisfaction.");
    }
    return result;
  }
  function advanceDays(state, days) {
    var results = [];
    for (var i = 0; i < (days || 1); i++) {
      if (state.bankrupt) break;
      /* city growth near stations (transit-oriented development) */
      var growth = state.scenario.growth || 0.015;
      state.city.districts.forEach(function (d) {
        var nearStation = state.stations.some(function (s) { return Math.abs(s.x - d.x) + Math.abs(s.y - d.y) <= 1; });
        var g = 1 + growth / 365 * (nearStation ? 2.4 : 1);
        d.population = Math.round(d.population * g);
        d.jobs = Math.round(d.jobs * (1 + growth / 365 * (nearStation ? 1.8 : 0.7)));
      });
      /* random event roughly every 9 days */
      var rand = rng(state.scenarioId + ":ev:" + state.year + ":" + state.day);
      if (rand() < 0.11 && D.EVENTS.length) {
        state.event = D.EVENTS[Math.floor(rand() * D.EVENTS.length)];
        log(state, state.event.icon + " " + state.event.name + " — " + state.event.desc);
      } else if (rand() < 0.5) state.event = null;
      results.push(simulateDay(state));
      state.day++;
      if (state.day > 365) { state.day = 1; state.year++; log(state, "📅 Year " + state.year + " begins. Budget $" + Math.round(state.budgetM) + "M."); }
    }
    return results;
  }
  function networkStats(state) {
    var trackCells = 0;
    state.lines.forEach(function (line) {
      for (var i = 0; i < line.stationIds.length - 1; i++) {
        var a = stationById(state, line.stationIds[i]), b = stationById(state, line.stationIds[i + 1]);
        if (a && b) trackCells += cellDistance(a, b);
      }
    });
    var trains = state.lines.reduce(function (s, l) { return s + l.trains; }, 0);
    var interchanges = state.stations.filter(function (s) { return s.lines.length > 1; }).length;
    return { stations: state.stations.length, lines: state.lines.length, trains: trains,
             trackKm: trackCells * 0.8, interchanges: interchanges, coverage: coverage(state) };
  }
  function serialize(state) { return JSON.stringify(state); }
  function deserialize(json) {
    try {
      var s = typeof json === "string" ? JSON.parse(json) : json;
      if (!s || !s.city || !s.stations || !s.lines) return null;
      if (!s.scenario) s.scenario = SCENARIO[s.scenarioId] || D.SCENARIOS[0];
      return s;
    } catch (e) { return null; }
  }
  WBP.Metro = {
    data: D, COSTS: COSTS, generateCity: generateCity, createGame: createGame, districtAt: districtAt,
    stationById: stationById, stationAt: stationAt, lineById: lineById, segmentCostM: segmentCostM,
    addStation: addStation, removeStation: removeStation, createLine: createLine, extendLine: extendLine,
    addTrains: addTrains, buyUpgrade: buyUpgrade, togglePolicy: togglePolicy, buildGraph: buildGraph,
    findRoute: findRoute, stationCatchment: stationCatchment, coverage: coverage, lineCapacity: lineCapacity,
    simulateDay: simulateDay, advanceDays: advanceDays, networkStats: networkStats,
    serialize: serialize, deserialize: deserialize, log: log
  };
})(typeof window !== "undefined" ? window : globalThis);

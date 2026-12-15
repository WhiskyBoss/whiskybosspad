/* WhiskyBossPad gamesc Traffic God. Copyright (c) WhiskyBoss, All Rights Reserved.
   Control traffic lights on a city grid simulation: cars pathfind between
   entries and exits, congestion builds, emergency vehicles demand priority.
   Simulated data: 模擬資料. */
(function () {
  'use strict';
  if (typeof WBP === 'undefined') { globalThis.WBP = {}; }
  var S = WBP.GamesCShared;
  var D = WBP.TrafficGodData || { LEVELS: [], VEHICLES: [], EVENTS: [], ACHIEVEMENTS: [] };
  var M = {};

  M.DIRS = [
    { name: 'E', dx: 1, dy: 0, axis: 'EW' },
    { name: 'S', dx: 0, dy: 1, axis: 'NS' },
    { name: 'W', dx: -1, dy: 0, axis: 'EW' },
    { name: 'N', dx: 0, dy: -1, axis: 'NS' }
  ];
  M.SPACING = 130; // metres between intersections
  M.MARGIN = 90; // entry/exit run-up

  M.levelById = function (id) {
    for (var i = 0; i < D.LEVELS.length; i++) {
      if (D.LEVELS[i].id === id) return D.LEVELS[i];
    }
    return D.LEVELS[0] || null;
  };
  M.nodeId = function (col, row) { return col + ',' + row; };
  M.nodePos = function (sim, col, row) {
    return {
      x: M.MARGIN + col * M.SPACING,
      y: M.MARGIN + row * M.SPACING
    };
  };
  M.worldSize = function (level) {
    return {
      w: M.MARGIN * 2 + (level.cols - 1) * M.SPACING,
      h: M.MARGIN * 2 + (level.rows - 1) * M.SPACING
    };
  };
  /* BFS shortest path on the intersection grid (Manhattan graph).
     Returns array of {col,row} including start and goal, or null. */
  M.findPath = function (cols, rows, start, goal) {
    if (start.col === goal.col && start.row === goal.row) return [start];
    var key = function (c, r) { return c + ',' + r; };
    var prev = {};
    var seen = {};
    var queue = [start];
    seen[key(start.col, start.row)] = true;
    while (queue.length) {
      var cur = queue.shift();
      var neighbours = [
        { col: cur.col + 1, row: cur.row },
        { col: cur.col - 1, row: cur.row },
        { col: cur.col, row: cur.row + 1 },
        { col: cur.col, row: cur.row - 1 }
      ];
      for (var i = 0; i < neighbours.length; i++) {
        var n = neighbours[i];
        if (n.col < 0 || n.row < 0 || n.col >= cols || n.row >= rows) continue;
        var k = key(n.col, n.row);
        if (seen[k]) continue;
        seen[k] = true;
        prev[k] = cur;
        if (n.col === goal.col && n.row === goal.row) {
          var path = [n];
          var step = cur;
          while (step) {
            path.unshift(step);
            step = prev[key(step.col, step.row)];
          }
          return path;
        }
        queue.push(n);
      }
    }
    return null;
  };
  /* A* variant used when congestion weights are supplied. */
  M.findPathWeighted = function (cols, rows, start, goal, weightFn) {
    var key = function (c, r) { return c + ',' + r; };
    var open = [{ col: start.col, row: start.row, g: 0, f: 0 }];
    var cameFrom = {};
    var gScore = {};
    gScore[key(start.col, start.row)] = 0;
    function heuristic(c, r) {
      return Math.abs(c - goal.col) + Math.abs(r - goal.row);
    }
    var guard = 0;
    while (open.length && guard++ < 10000) {
      open.sort(function (a, b) { return a.f - b.f; });
      var cur = open.shift();
      if (cur.col === goal.col && cur.row === goal.row) {
        var path = [{ col: cur.col, row: cur.row }];
        var k = key(cur.col, cur.row);
        while (cameFrom[k]) {
          var p = cameFrom[k];
          path.unshift({ col: p.col, row: p.row });
          k = key(p.col, p.row);
        }
        return path;
      }
      var neighbours = [
        { col: cur.col + 1, row: cur.row },
        { col: cur.col - 1, row: cur.row },
        { col: cur.col, row: cur.row + 1 },
        { col: cur.col, row: cur.row - 1 }
      ];
      for (var i = 0; i < neighbours.length; i++) {
        var n = neighbours[i];
        if (n.col < 0 || n.row < 0 || n.col >= cols || n.row >= rows) continue;
        var cost = 1 + (weightFn ? weightFn(n.col, n.row) : 0);
        var tentative = (gScore[key(cur.col, cur.row)] || 0) + cost;
        var nk = key(n.col, n.row);
        if (gScore[nk] == null || tentative < gScore[nk]) {
          gScore[nk] = tentative;
          cameFrom[nk] = cur;
          open.push({ col: n.col, row: n.row, g: tentative, f: tentative + heuristic(n.col, n.row) });
        }
      }
    }
    return null;
  };

  /* ---------- simulation ---------- */
  M.createSim = function (level, seed) {
    level = level || D.LEVELS[0];
    var rng = S ? S.makeRng(seed || level.seed || 42) : Math.random;
    var intersections = [];
    for (var r = 0; r < level.rows; r++) {
      for (var c = 0; c < level.cols; c++) {
        intersections.push({
          col: c, row: r,
          phase: (c + r) % 2 === 0 ? 'EW' : 'NS',
          timer: 6 + rng() * 8,
          greenTime: 11,
          yellow: 0,
          pendingPhase: null,
          queueNS: 0,
          queueEW: 0,
          served: 0
        });
      }
    }
    return {
      level: level,
      rng: rng,
      time: 0,
      cars: [],
      intersections: intersections,
      spawnTimer: 0.4,
      nextCarId: 1,
      throughput: 0,
      emergencyCleared: 0,
      emergencyWaitTotal: 0,
      totalWait: 0,
      waitSamples: 0,
      spawned: 0,
      honks: 0,
      nearMisses: 0,
      autoLights: true,
      speedMultiplier: 1,
      status: 'running', // running | won | lost
      message: 'Tap an intersection to flip its lights. Keep traffic flowing!',
      eventTimer: 30 + rng() * 30,
      activeEvent: null,
      score: 0
    };
  };
  M.intersectionAt = function (sim, col, row) {
    return sim.intersections[row * sim.level.cols + col] || null;
  };
  M.lightFor = function (sim, col, row, axis) {
    var inter = M.intersectionAt(sim, col, row);
    if (!inter) return 'green';
    if (inter.yellow > 0) return inter.phase === axis ? 'yellow' : 'red';
    return inter.phase === axis ? 'green' : 'red';
  };
  /* Player toggles an intersection: current green goes yellow, then flips. */
  M.toggleLight = function (sim, col, row) {
    var inter = M.intersectionAt(sim, col, row);
    if (!inter || inter.yellow > 0) return false;
    inter.yellow = 1.4;
    inter.pendingPhase = inter.phase === 'EW' ? 'NS' : 'EW';
    return true;
  };
  M.setGreenTime = function (sim, seconds) {
    sim.intersections.forEach(function (inter) {
      inter.greenTime = S ? S.clamp(seconds, 5, 30) : seconds;
    });
  };
  function entryPoints(level) {
    var entries = [];
    var c, r;
    for (c = 0; c < level.cols; c++) {
      entries.push({ col: c, row: 0, dir: 1 }); // from north heading south
      entries.push({ col: c, row: level.rows - 1, dir: 3 }); // from south heading north
    }
    for (r = 0; r < level.rows; r++) {
      entries.push({ col: 0, row: r, dir: 0 }); // from west heading east
      entries.push({ col: level.cols - 1, row: r, dir: 2 }); // from east heading west
    }
    return entries;
  }
  M.entryPoints = entryPoints;
  M.spawnCar = function (sim) {
    var level = sim.level;
    var entries = entryPoints(level);
    var entry = entries[Math.floor(sim.rng() * entries.length) % entries.length];
    var exit = entries[Math.floor(sim.rng() * entries.length) % entries.length];
    var guard = 0;
    while ((exit.col === entry.col && exit.row === entry.row) && guard++ < 12) {
      exit = entries[Math.floor(sim.rng() * entries.length) % entries.length];
    }
    var path = M.findPath(level.cols, level.rows,
      { col: entry.col, row: entry.row }, { col: exit.col, row: exit.row });
    if (!path) return null;
    var isEmergency = sim.rng() < (level.emergencyRate || 0.03);
    var pool = D.VEHICLES.filter(function (v) { return v.emergency === isEmergency; });
    if (!pool.length) pool = D.VEHICLES;
    var def = pool[Math.floor(sim.rng() * pool.length) % pool.length];
    var startPos = M.nodePos(sim, entry.col, entry.row);
    var dir = M.DIRS[entry.dir];
    var car = {
      id: sim.nextCarId++,
      def: def,
      emergency: isEmergency,
      x: startPos.x - dir.dx * (M.MARGIN - 12) + laneOffset(entry.dir).x,
      y: startPos.y - dir.dy * (M.MARGIN - 12) + laneOffset(entry.dir).y,
      dir: entry.dir,
      speed: def.maxSpeed * 0.55,
      path: path,
      pathIndex: 0,
      exitDir: exit.dir === 0 ? 2 : exit.dir === 2 ? 0 : exit.dir === 1 ? 3 : 1,
      waitTime: 0,
      travelTime: 0,
      honkCooldown: 0,
      color: def.color,
      done: false,
      enteredAt: sim.time
    };
    // do not spawn on top of another car
    for (var i = 0; i < sim.cars.length; i++) {
      var other = sim.cars[i];
      if (Math.abs(other.x - car.x) < 16 && Math.abs(other.y - car.y) < 16) return null;
    }
    sim.cars.push(car);
    sim.spawned += 1;
    return car;
  };
  function laneOffset(dirIndex) {
    // right-hand traffic: offset to the right of travel direction
    var d = M.DIRS[dirIndex];
    return { x: -d.dy * 9, y: d.dx * 9 };
  }
  M.laneOffset = laneOffset;
  function waypointFor(sim, car) {
    if (car.pathIndex < car.path.length) {
      var node = car.path[car.pathIndex];
      var pos = M.nodePos(sim, node.col, node.row);
      var off = laneOffset(car.dir);
      return { x: pos.x + off.x, y: pos.y + off.y, node: node, isExit: false };
    }
    // heading out of the city
    var last = car.path[car.path.length - 1];
    var lastPos = M.nodePos(sim, last.col, last.row);
    var d = M.DIRS[car.exitDir];
    var off2 = laneOffset(car.exitDir);
    return {
      x: lastPos.x + d.dx * (M.MARGIN + 30) + off2.x,
      y: lastPos.y + d.dy * (M.MARGIN + 30) + off2.y,
      node: null, isExit: true
    };
  }
  /* Distance to the stop line of the next intersection, if the light
     facing this car is not green. Returns Infinity when clear. */
  M.stopDistance = function (sim, car) {
    if (car.pathIndex >= car.path.length) return Infinity;
    var node = car.path[car.pathIndex];
    var axis = M.DIRS[car.dir].axis;
    var light = M.lightFor(sim, node.col, node.row, axis);
    if (light === 'green') return Infinity;
    var pos = M.nodePos(sim, node.col, node.row);
    var d = M.DIRS[car.dir];
    // stop line is 22 m before the centre, along travel direction
    var stopX = pos.x - d.dx * 22 + laneOffset(car.dir).x;
    var stopY = pos.y - d.dy * 22 + laneOffset(car.dir).y;
    var along = (stopX - car.x) * d.dx + (stopY - car.y) * d.dy;
    if (along < -6) return Infinity; // already in the junction: clear it
    if (light === 'yellow' && along < 26 && car.speed > 7) return Infinity; // committed
    return Math.max(0, along);
  };
  /* Gap to the car ahead in the same lane/direction. */
  M.gapAhead = function (sim, car) {
    var d = M.DIRS[car.dir];
    var best = Infinity;
    var leader = null;
    for (var i = 0; i < sim.cars.length; i++) {
      var other = sim.cars[i];
      if (other === car || other.dir !== car.dir) continue;
      var along = (other.x - car.x) * d.dx + (other.y - car.y) * d.dy;
      var lateral = Math.abs((other.x - car.x) * d.dy - (other.y - car.y) * d.dx);
      if (along > 0 && lateral < 7 && along < best) {
        best = along;
        leader = other;
      }
    }
    return { gap: best === Infinity ? Infinity : best - (leader.def.lengthM + car.def.lengthM) / 2 - 3, leader: leader };
  };
  M.congestion = function (sim) {
    if (!sim.cars.length) return 0;
    var stopped = sim.cars.filter(function (c) { return c.speed < 1.2; }).length;
    return stopped / sim.cars.length;
  };
  M.averageWait = function (sim) {
    if (!sim.throughput) {
      if (!sim.cars.length) return 0;
      var sum = sim.cars.reduce(function (a, c) { return a + c.waitTime; }, 0);
      return sum / sim.cars.length;
    }
    return sim.totalWait / sim.throughput;
  };

  M.step = function (sim, dt) {
    if (!sim || sim.status !== 'running') return sim;
    dt = Math.min(dt || 0.016, 0.05) * (sim.speedMultiplier || 1);
    sim.time += dt;
    var level = sim.level;

    // --- events change demand ---
    sim.eventTimer -= dt;
    if (sim.eventTimer <= 0 && !sim.activeEvent) {
      var ev = D.EVENTS[Math.floor(sim.rng() * D.EVENTS.length) % D.EVENTS.length];
      if (ev) {
        sim.activeEvent = { def: ev, timer: ev.durationSec };
        sim.message = 'City event: ' + ev.title + ' — demand ×' + ev.spawnMultiplier.toFixed(2);
      }
      sim.eventTimer = 45 + sim.rng() * 40;
    }
    if (sim.activeEvent) {
      sim.activeEvent.timer -= dt;
      if (sim.activeEvent.timer <= 0) sim.activeEvent = null;
    }

    // --- spawning ---
    sim.spawnTimer -= dt;
    var demand = level.spawnRate * (sim.activeEvent ? sim.activeEvent.def.spawnMultiplier : 1);
    if (level.rain) demand *= 0.9;
    if (sim.spawnTimer <= 0) {
      sim.spawnTimer = Math.max(0.25, 1 / Math.max(0.05, demand)) * (0.6 + sim.rng() * 0.8);
      if (sim.cars.length < 90) M.spawnCar(sim);
    }

    // --- lights ---
    sim.intersections.forEach(function (inter) {
      inter.queueNS = 0;
      inter.queueEW = 0;
    });
    sim.cars.forEach(function (car) {
      if (car.pathIndex < car.path.length && car.speed < 2) {
        var node = car.path[car.pathIndex];
        var inter = M.intersectionAt(sim, node.col, node.row);
        if (inter) {
          if (M.DIRS[car.dir].axis === 'NS') inter.queueNS += 1;
          else inter.queueEW += 1;
        }
      }
    });
    sim.intersections.forEach(function (inter) {
      if (inter.yellow > 0) {
        inter.yellow -= dt;
        if (inter.yellow <= 0 && inter.pendingPhase) {
          inter.phase = inter.pendingPhase;
          inter.pendingPhase = null;
          inter.timer = inter.greenTime;
        }
        return;
      }
      inter.timer -= dt;
      if (sim.autoLights) {
        var queueGreen = inter.phase === 'NS' ? inter.queueNS : inter.queueEW;
        var queueRed = inter.phase === 'NS' ? inter.queueEW : inter.queueNS;
        // adaptive: extend green while its queue is long, cut short if empty
        if (inter.timer <= 0 || (queueGreen === 0 && queueRed >= 3 && inter.timer < inter.greenTime - 4)) {
          M.toggleLight(sim, inter.col, inter.row);
        }
      } else if (inter.timer <= 0) {
        inter.timer = inter.greenTime; // manual mode: hold until player taps
      }
      // emergency pre-emption hint: if an emergency vehicle waits at red,
      // auto mode flips quickly; manual mode relies on the player.
      if (sim.autoLights) {
        var emergencyWaiting = sim.cars.some(function (car) {
          return car.emergency && car.pathIndex < car.path.length &&
            car.path[car.pathIndex].col === inter.col &&
            car.path[car.pathIndex].row === inter.row &&
            M.lightFor(sim, inter.col, inter.row, M.DIRS[car.dir].axis) === 'red';
        });
        if (emergencyWaiting && inter.yellow <= 0) {
          M.toggleLight(sim, inter.col, inter.row);
        }
      }
    });

    // --- cars ---
    for (var i = sim.cars.length - 1; i >= 0; i--) {
      var car = sim.cars[i];
      car.travelTime += dt;
      car.honkCooldown = Math.max(0, car.honkCooldown - dt);
      var desired = car.def.maxSpeed * (level.rain ? 0.78 : 1) * (level.schoolZone ? 0.85 : 1);
      if (car.emergency) desired *= 1.25;

      var stopDist = car.emergency && car.speed > 9
        ? Math.max(M.stopDistance(sim, car), 0) // emergencies still slow for red
        : M.stopDistance(sim, car);
      var gapInfo = M.gapAhead(sim, car);
      var targetSpeed = desired;
      // car-following: keep a safe gap (simple IDM-flavoured rule)
      if (gapInfo.gap < 26) {
        var leaderSpeed = gapInfo.leader ? gapInfo.leader.speed : 0;
        targetSpeed = Math.min(targetSpeed,
          Math.max(0, leaderSpeed + (gapInfo.gap - 7) * 0.55));
        if (gapInfo.gap < 2.5) targetSpeed = 0;
      }
      if (stopDist < 40) {
        targetSpeed = Math.min(targetSpeed, Math.max(0, stopDist * 0.42));
        if (stopDist < 1.2) targetSpeed = 0;
      }
      if (car.speed < targetSpeed) {
        car.speed = Math.min(targetSpeed, car.speed + car.def.accel * dt);
      } else {
        car.speed = Math.max(targetSpeed, car.speed - car.def.brake * dt);
      }
      if (car.speed < 0.6) {
        car.waitTime += dt;
        if (car.waitTime > car.def.patienceSec && car.honkCooldown <= 0) {
          car.honkCooldown = 6;
          sim.honks += 1;
        }
      }
      var d = M.DIRS[car.dir];
      car.x += d.dx * car.speed * dt * 3.2; // world scale
      car.y += d.dy * car.speed * dt * 3.2;

      // waypoint arrival / turning
      var wp = waypointFor(sim, car);
      var distWp = Math.abs(wp.x - car.x) + Math.abs(wp.y - car.y);
      if (distWp < 14) {
        if (wp.isExit) {
          car.done = true;
          sim.throughput += 1;
          sim.totalWait += car.waitTime;
          if (car.emergency) {
            sim.emergencyCleared += 1;
            sim.emergencyWaitTotal += car.waitTime;
            sim.message = '🚑 Emergency vehicle cleared in ' +
              Math.round(car.travelTime) + 's (waited ' + Math.round(car.waitTime) + 's).';
          }
          var inter2 = M.intersectionAt(sim, car.path[car.path.length - 1].col,
            car.path[car.path.length - 1].row);
          if (inter2) inter2.served += 1;
          sim.cars.splice(i, 1);
          continue;
        }
        car.pathIndex += 1;
        if (car.pathIndex < car.path.length) {
          var next = car.path[car.pathIndex];
          var cur = car.path[car.pathIndex - 1];
          var dc = next.col - cur.col;
          var dr = next.row - cur.row;
          car.dir = dc === 1 ? 0 : dc === -1 ? 2 : dr === 1 ? 1 : 3;
          // snap onto the new lane to avoid drift
          var pos = M.nodePos(sim, cur.col, cur.row);
          var off = laneOffset(car.dir);
          car.x = pos.x + off.x;
          car.y = pos.y + off.y;
          car.speed = Math.min(car.speed, car.def.maxSpeed * 0.55);
        } else {
          car.dir = car.exitDir;
          var lastPos = M.nodePos(sim, car.path[car.path.length - 1].col,
            car.path[car.path.length - 1].row);
          var off2 = laneOffset(car.dir);
          car.x = lastPos.x + off2.x;
          car.y = lastPos.y + off2.y;
        }
      }
    }

    // near-miss detection inside junctions (conflicting axes too close)
    for (var a = 0; a < sim.cars.length; a++) {
      for (var b = a + 1; b < sim.cars.length; b++) {
        var ca = sim.cars[a];
        var cb = sim.cars[b];
        if (M.DIRS[ca.dir].axis === M.DIRS[cb.dir].axis) continue;
        if (Math.abs(ca.x - cb.x) < 9 && Math.abs(ca.y - cb.y) < 9 &&
            ca.speed > 4 && cb.speed > 4) {
          if (!ca._nearMissAt || sim.time - ca._nearMissAt > 4) {
            ca._nearMissAt = sim.time;
            sim.nearMisses += 1;
            ca.speed *= 0.4;
            cb.speed *= 0.4;
          }
        }
      }
    }

    sim.score = Math.max(0, Math.round(
      sim.throughput * 100 +
      sim.emergencyCleared * 350 -
      M.averageWait(sim) * 22 -
      sim.honks * 6 -
      sim.nearMisses * 45 -
      M.congestion(sim) * 180
    ));

    // --- level outcome ---
    if (sim.time >= level.durationSec) {
      var avgWait = M.averageWait(sim);
      if (sim.throughput >= level.targetThroughput && avgWait <= level.maxAvgWaitSec) {
        sim.status = 'won';
        sim.message = 'Level complete! ' + sim.throughput + ' vehicles cleared, avg wait ' +
          avgWait.toFixed(1) + 's.';
      } else {
        sim.status = 'lost';
        sim.message = 'Gridlock wins this time: ' + sim.throughput + '/' +
          level.targetThroughput + ' cleared, avg wait ' + avgWait.toFixed(1) +
          's (goal ≤ ' + level.maxAvgWaitSec + 's).';
      }
    }
    return sim;
  };

  M.defaultSave = function () {
    return {
      unlockedLevel: 1,
      completed: {},
      bestScores: {},
      totalThroughput: 0,
      totalEmergencies: 0,
      achievements: {},
      tutorialSeen: false
    };
  };
  M.recordResult = function (save, sim) {
    var level = sim.level;
    var index = D.LEVELS.findIndex(function (l) { return l.id === level.id; });
    save.totalThroughput += sim.throughput;
    save.totalEmergencies += sim.emergencyCleared;
    if (!save.bestScores[level.id] || sim.score > save.bestScores[level.id]) {
      save.bestScores[level.id] = sim.score;
    }
    if (sim.status === 'won') {
      save.completed[level.id] = true;
      save.unlockedLevel = Math.max(save.unlockedLevel, Math.min(D.LEVELS.length, index + 2));
    }
    var newly = [];
    if (S) {
      newly = S.checkAchievements(D.ACHIEVEMENTS, {
        throughput: save.totalThroughput,
        emergencies: save.totalEmergencies * 50,
        perfectLevels: Object.keys(save.completed).length * 50,
        value: save.totalThroughput
      }, save.achievements, null);
    }
    return newly;
  };

  M.busiestIntersection = function (sim) {
    var best = null;
    sim.intersections.forEach(function (inter) {
      var load = inter.queueNS + inter.queueEW;
      if (!best || load > best.load) best = { intersection: inter, load: load };
    });
    return best;
  };
  M.statsSnapshot = function (sim) {
    return {
      time: Math.round(sim.time),
      cars: sim.cars.length,
      throughput: sim.throughput,
      congestion: Math.round(M.congestion(sim) * 100),
      avgWait: Math.round(M.averageWait(sim) * 10) / 10,
      emergencies: sim.emergencyCleared,
      honks: sim.honks,
      nearMisses: sim.nearMisses,
      score: sim.score
    };
  };
  /* Demand forecast: expected spawns in the next minute at current settings. */
  M.demandForecast = function (sim) {
    var demand = sim.level.spawnRate;
    if (sim.activeEvent) demand *= sim.activeEvent.def.spawnMultiplier;
    if (sim.level.rain) demand *= 0.9;
    return Math.round(demand * 60);
  };
  /* Grade a finished (or running) sim against its level goals. */
  M.grade = function (sim) {
    var level = sim.level;
    var throughFrac = sim.throughput / Math.max(1, level.targetThroughput);
    var waitFrac = M.averageWait(sim) / Math.max(1, level.maxAvgWaitSec);
    var score = throughFrac * 0.7 + Math.max(0, 1 - waitFrac) * 0.3;
    if (score >= 1.05) return 'S';
    if (score >= 0.9) return 'A';
    if (score >= 0.75) return 'B';
    if (score >= 0.55) return 'C';
    return 'D';
  };

  WBP.TrafficGod = M;

  /* ---------- UI ---------- */
  function openApp(el, ctx) {
    var save = S.loadSave(ctx, 'gamesc-traffic', M.defaultSave());
    var levelIndex = 0;
    var sim = M.createSim(D.LEVELS[0]);
    var mode = 'menu'; // menu | playing | paused | done
    var shell = S.shell(el, {
      icon: '🚦', title: 'Traffic God',
      subtitle: 'You control the lights. The city controls you. (模擬)',
      theme: 'gamesc-theme-traffic', width: 960, height: 600
    });
    var g = shell.ctx2d;
    var input = S.input(shell.canvas);
    var particles = S.particles(300);

    var timeChip = S.statChip('Time', '0:00');
    var throughChip = S.statChip('Cleared', '0/0');
    var waitChip = S.statChip('Avg wait', '0s');
    var scoreChip = S.statChip('Score', 0);
    var chipRow = S.el('div', 'gamesc-chiprow');
    [timeChip, throughChip, waitChip, scoreChip].forEach(function (c) { chipRow.appendChild(c); });
    shell.side.appendChild(chipRow);
    var congestionBar = S.bar('Congestion', 0, 'gamesc-fill-traffic');
    var goalBar = S.bar('Goal', 0, 'gamesc-fill-goal');
    shell.side.appendChild(congestionBar);
    shell.side.appendChild(goalBar);
    var messageBox = S.el('div', 'gamesc-message', sim.message);
    shell.side.appendChild(messageBox);
    var levelBox = S.el('div', 'gamesc-infobox', '');
    shell.side.appendChild(levelBox);
    var congestionHistory = S.history(300);
    var throughputHistory = S.history(300);
    var chartCanvas = S.miniCanvas(308, 104);
    shell.side.appendChild(chartCanvas);
    var chartCtx = chartCanvas.getContext('2d');
    var chartTimer = 0;
    var inspectorBox = S.el('div', 'gamesc-infobox',
      'Tap an intersection to flip it; its queues appear here.');
    shell.side.appendChild(inspectorBox);
    function drawChart() {
      var cg = chartCtx;
      cg.clearRect(0, 0, 308, 104);
      S.lineChart(cg, 2, 2, 304, 100, [
        { data: congestionHistory.data, color: '#ff8a80', label: 'congestion %', fill: 'rgba(255,138,128,0.15)' },
        { data: throughputHistory.data, color: '#69f0ae', label: 'cleared' }
      ], { title: 'City flow · grade ' + M.grade(sim) + ' · forecast ' +
        M.demandForecast(sim) + ' cars/min' });
    }
    function showInspector(inter) {
      if (!inter) return;
      inspectorBox.innerHTML = '';
      inspectorBox.appendChild(S.el('strong', '',
        'Intersection ' + (inter.col + 1) + ',' + (inter.row + 1)));
      inspectorBox.appendChild(S.kvTable([
        ['Green now', inter.phase + (inter.yellow > 0 ? ' (yellow)' : '')],
        ['Queue N–S', inter.queueNS],
        ['Queue E–W', inter.queueEW],
        ['Green time', inter.greenTime + 's'],
        ['Phase timer', Math.max(0, inter.timer).toFixed(1) + 's']
      ]));
    }

    var controls = S.el('div', 'gamesc-controls');
    var autoBtn = S.button('🤖 Auto lights: ON', '', function () {
      sim.autoLights = !sim.autoLights;
      autoBtn.textContent = '🤖 Auto lights: ' + (sim.autoLights ? 'ON' : 'OFF (manual)');
      autoBtn.classList.toggle('active', sim.autoLights);
    });
    autoBtn.classList.add('active');
    var speedBtn = S.button('⏩ Speed ×1', '', function () {
      sim.speedMultiplier = sim.speedMultiplier >= 3 ? 1 : sim.speedMultiplier + 1;
      speedBtn.textContent = '⏩ Speed ×' + sim.speedMultiplier;
    });
    var greenBtn = S.button('🟢 Green time: 11s', '', function () {
      var current = sim.intersections[0] ? sim.intersections[0].greenTime : 11;
      var next = current >= 20 ? 7 : current + 4;
      M.setGreenTime(sim, next);
      greenBtn.textContent = '🟢 Green time: ' + next + 's';
    });
    var pauseBtn = S.button('⏸ Pause', '', function () { togglePause(); });
    var restartBtn = S.button('↺ Restart level', '', function () { startLevel(levelIndex); });
    [autoBtn, speedBtn, greenBtn, pauseBtn, restartBtn].forEach(function (b) {
      controls.appendChild(b);
    });
    shell.side.appendChild(controls);
    shell.side.appendChild(S.el('p', 'gamesc-hint',
      'Tap / click an intersection to flip its lights (yellow first). ' +
      'Keys: A auto · Space pause · 1/2/3 speed · E flip busiest junction. ' +
      'Emergency vehicles (🚑🚒🚓) hate waiting — give them green!'));

    var levelList = S.el('div', 'gamesc-scrollpanel');
    shell.side.appendChild(S.el('h3', '', 'Levels'));
    shell.side.appendChild(levelList);
    function renderLevels() {
      levelList.innerHTML = '';
      D.LEVELS.slice(0, 30).forEach(function (level, i) {
        var unlocked = i < save.unlockedLevel;
        var row = S.el('button', 'gamesc-itemrow' + (i === levelIndex ? ' known' : ''));
        row.type = 'button';
        row.disabled = !unlocked;
        row.appendChild(S.el('span', 'gamesc-itemicon', save.completed[level.id] ? '✅' : unlocked ? '🚦' : '🔒'));
        row.appendChild(S.el('span', 'gamesc-itemname', (i + 1) + '. ' + level.name));
        row.appendChild(S.el('span', 'gamesc-listmeta',
          level.cols + '×' + level.rows + ' · clear ' + level.targetThroughput +
          (save.bestScores[level.id] ? ' · best ' + save.bestScores[level.id] : '')));
        row.addEventListener('click', function () { startLevel(i); });
        levelList.appendChild(row);
      });
      if (D.LEVELS.length > 30) {
        levelList.appendChild(S.el('p', 'gamesc-paneltext',
          '…plus ' + (D.LEVELS.length - 30) + ' more levels unlock as you progress.'));
      }
    }
    function persist() { S.saveSave(ctx, 'gamesc-traffic', save); }
    function refreshSide() {
      var level = sim.level;
      S.setChip(timeChip, S.formatTime(Math.max(0, level.durationSec - sim.time)));
      S.setChip(throughChip, sim.throughput + '/' + level.targetThroughput);
      S.setChip(waitChip, M.averageWait(sim).toFixed(1) + 's');
      S.setChip(scoreChip, sim.score);
      S.setBar(congestionBar, M.congestion(sim),
        'Congestion ' + Math.round(M.congestion(sim) * 100) + '% · ' + sim.cars.length + ' cars');
      S.setBar(goalBar, sim.throughput / Math.max(1, level.targetThroughput),
        'Goal ' + sim.throughput + '/' + level.targetThroughput +
        ' · avg wait ≤ ' + level.maxAvgWaitSec + 's');
      messageBox.textContent = sim.message;
      levelBox.textContent = 'Level ' + (levelIndex + 1) + ': ' + level.name + ' — ' +
        level.description + (level.rain ? ' 🌧 Rain: slower traffic.' : '') +
        (level.night ? ' 🌙 Night shift.' : '') +
        (level.schoolZone ? ' 🏫 School zone.' : '') +
        ' Emergencies cleared: ' + sim.emergencyCleared + ' · honks ' + sim.honks +
        ' · near misses ' + sim.nearMisses;
    }
    function startLevel(index) {
      levelIndex = S.clamp(index, 0, D.LEVELS.length - 1);
      sim = M.createSim(D.LEVELS[levelIndex]);
      mode = 'playing';
      shell.hideOverlay();
      particles.clear();
      congestionHistory.clear();
      throughputHistory.clear();
      autoBtn.textContent = '🤖 Auto lights: ON';
      autoBtn.classList.add('active');
      speedBtn.textContent = '⏩ Speed ×1';
      greenBtn.textContent = '🟢 Green time: 11s';
      renderLevels();
      refreshSide();
      shell.canvas.focus && shell.canvas.focus();
    }
    function endLevel() {
      mode = 'done';
      var newly = M.recordResult(save, sim);
      persist();
      if (sim.status === 'won') S.sfx.success(); else S.sfx.fail();
      S.notify(ctx, 'Traffic God', sim.message + ' Score ' + sim.score + '.');
      var lines = [
        sim.message,
        'Throughput ' + sim.throughput + ' · avg wait ' + M.averageWait(sim).toFixed(1) +
          's · emergencies ' + sim.emergencyCleared + ' · honks ' + sim.honks +
          ' · near misses ' + sim.nearMisses,
        'Score ' + sim.score + ' · best ' + (save.bestScores[sim.level.id] || sim.score)
      ];
      if (newly.length) {
        lines.push('Achievements: ' + newly.map(function (a) { return a.name; }).join(', '));
      }
      var buttons = [{ label: '↺ Retry', fn: function () { startLevel(levelIndex); } }];
      if (sim.status === 'won' && levelIndex + 1 < D.LEVELS.length) {
        buttons.unshift({ label: '▶ Next level', fn: function () { startLevel(levelIndex + 1); } });
      }
      buttons.push({ label: 'Menu', fn: showMenu });
      shell.showOverlay(S.menuPanel(sim.status === 'won' ? '🏆 Traffic flowing!' : '🚧 Gridlock', lines, buttons));
      renderLevels();
      refreshSide();
    }
    function togglePause() {
      if (mode === 'playing') {
        mode = 'paused';
        shell.showOverlay(S.menuPanel('⏸ Paused', ['The city holds its breath.'], [
          { label: 'Resume', fn: function () { mode = 'playing'; shell.hideOverlay(); } },
          { label: 'Restart level', fn: function () { startLevel(levelIndex); } },
          { label: 'Menu', fn: showMenu }
        ]));
      } else if (mode === 'paused') {
        mode = 'playing';
        shell.hideOverlay();
      }
    }
    function showMenu() {
      mode = 'menu';
      shell.showOverlay(S.menuPanel('🚦 Traffic God', [
        'Cars pathfind across a living city grid. You are the traffic lights.',
        'Flip junctions, tune green times, prioritise ambulances, and beat the clock:',
        'clear the target number of vehicles with a low average wait. ' +
          Object.keys(save.completed).length + ' levels completed so far.'
      ], [
        { label: '▶ Play level ' + (levelIndex + 1), fn: function () { startLevel(levelIndex); } },
        { label: 'How to play', fn: showTutorial }
      ]));
    }
    function showTutorial() {
      shell.showOverlay(S.tutorialPanel('How to play — Traffic God', [
        'Cars spawn at the city edge and pathfind to an exit. They stop at red lights and queue behind each other.',
        'Tap any intersection to flip it: green → yellow → the other direction gets green.',
        'Auto lights adapt to queues; turn auto OFF for full manual godhood (harder, higher score pride).',
        'Longer green times favour throughput; shorter cycles favour fairness and low waits.',
        'Emergency vehicles (🚑 🚒 🚓) drive faster and score big — flip their junction green early.',
        'Win by clearing the target vehicles before time runs out with average wait under the goal.',
        'Rain slows everyone, school zones cap speeds, and city events spike demand.'
      ], function () {
        save.tutorialSeen = true;
        persist();
        shell.hideOverlay();
        if (mode === 'menu') showMenu();
      }));
    }
    shell.headerBtns.appendChild(S.button('☰ Menu', 'gamesc-small', showMenu));
    shell.headerBtns.appendChild(S.button('❓ Help', 'gamesc-small', showTutorial));

    /* ---------- drawing ---------- */
    function viewTransform() {
      var size = M.worldSize(sim.level);
      var scale = Math.min(920 / size.w, 560 / size.h);
      return {
        scale: scale,
        ox: (960 - size.w * scale) / 2,
        oy: (600 - size.h * scale) / 2 + 14
      };
    }
    function toScreen(x, y) {
      var t = viewTransform();
      return { x: t.ox + x * t.scale, y: t.oy + y * t.scale, scale: t.scale };
    }
    function drawCity() {
      var level = sim.level;
      g.fillStyle = level.night ? '#10182b' : '#20301f';
      g.fillRect(0, 0, 960, 600);
      var t = viewTransform();
      var size = M.worldSize(level);
      // city blocks with buildings
      for (var r = 0; r < level.rows - 1; r++) {
        for (var c = 0; c < level.cols - 1; c++) {
          var p1 = M.nodePos(sim, c, r);
          var p2 = M.nodePos(sim, c + 1, r + 1);
          var a = toScreen(p1.x + 26, p1.y + 26);
          var b = toScreen(p2.x - 26, p2.y - 26);
          g.fillStyle = level.night ? '#1c2742' : '#2e4a2c';
          g.fillRect(a.x, a.y, b.x - a.x, b.y - a.y);
          // deterministic pseudo-buildings
          for (var i = 0; i < 4; i++) {
            var seed = (c * 31 + r * 57 + i * 13) % 97;
            var bx = a.x + (seed % 5) * (b.x - a.x) / 6 + 4;
            var by = a.y + ((seed >> 2) % 5) * (b.y - a.y) / 6 + 4;
            var bw = Math.max(8, (b.x - a.x) / 5);
            var bh = Math.max(8, (b.y - a.y) / 5);
            g.fillStyle = level.night ? '#2b3a5f' : '#8d9db6';
            g.fillRect(bx, by, bw, bh);
            g.fillStyle = level.night ? 'rgba(255,220,130,0.9)' : 'rgba(255,255,255,0.55)';
            g.fillRect(bx + 3, by + 3, 4, 4);
            g.fillRect(bx + bw - 7, by + bh - 7, 4, 4);
          }
        }
      }
      // roads
      g.fillStyle = '#333a45';
      var roadW = 38 * t.scale;
      for (var rr = 0; rr < level.rows; rr++) {
        var y = toScreen(0, M.nodePos(sim, 0, rr).y).y;
        g.fillRect(t.ox - 10, y - roadW / 2, size.w * t.scale + 20, roadW);
      }
      for (var cc = 0; cc < level.cols; cc++) {
        var x = toScreen(M.nodePos(sim, cc, 0).x, 0).x;
        g.fillRect(x - roadW / 2, t.oy - 10, roadW, size.h * t.scale + 20);
      }
      // lane dashes
      g.strokeStyle = 'rgba(255,235,160,0.75)';
      g.lineWidth = 2;
      g.setLineDash([10, 12]);
      for (var r2 = 0; r2 < level.rows; r2++) {
        var yy = toScreen(0, M.nodePos(sim, 0, r2).y).y;
        g.beginPath();
        g.moveTo(t.ox - 8, yy);
        g.lineTo(t.ox + size.w * t.scale + 8, yy);
        g.stroke();
      }
      for (var c2 = 0; c2 < level.cols; c2++) {
        var xx = toScreen(M.nodePos(sim, c2, 0).x, 0).x;
        g.beginPath();
        g.moveTo(xx, t.oy - 8);
        g.lineTo(xx, t.oy + size.h * t.scale + 8);
        g.stroke();
      }
      g.setLineDash([]);
      if (level.rain) {
        g.strokeStyle = 'rgba(170,210,255,0.5)';
        g.lineWidth = 1.5;
        for (var i2 = 0; i2 < 70; i2++) {
          var rx = (i2 * 131 + Date.now() * 0.25) % 960;
          var ry = (i2 * 83 + Date.now() * 0.55) % 600;
          g.beginPath();
          g.moveTo(rx, ry);
          g.lineTo(rx - 5, ry + 13);
          g.stroke();
        }
      }
    }
    function drawLights() {
      sim.intersections.forEach(function (inter) {
        var pos = M.nodePos(sim, inter.col, inter.row);
        var s = toScreen(pos.x, pos.y);
        var scale = s.scale;
        // queue indicators
        if (inter.queueNS + inter.queueEW >= 4) {
          g.fillStyle = 'rgba(255,90,90,0.85)';
          g.beginPath();
          g.arc(s.x + 26 * scale, s.y - 26 * scale, 9, 0, Math.PI * 2);
          g.fill();
          S.text(g, String(inter.queueNS + inter.queueEW), s.x + 26 * scale, s.y - 26 * scale, 11, '#fff', 'center', '800');
        }
        // signal heads: NS pair and EW pair
        drawSignal(s.x - 24 * scale, s.y - 24 * scale, M.lightFor(sim, inter.col, inter.row, 'NS'));
        drawSignal(s.x + 24 * scale, s.y + 24 * scale, M.lightFor(sim, inter.col, inter.row, 'EW'));
        // phase timer arc
        g.strokeStyle = 'rgba(255,255,255,0.5)';
        g.lineWidth = 3;
        g.beginPath();
        g.arc(s.x, s.y, 15 * scale + 6, -Math.PI / 2,
          -Math.PI / 2 + Math.PI * 2 * S.clamp(inter.timer / Math.max(1, inter.greenTime), 0, 1));
        g.stroke();
      });
    }
    function drawSignal(x, y, state) {
      g.fillStyle = '#14181f';
      S.roundRect(g, x - 8, y - 12, 16, 24, 4);
      g.fill();
      var colors = { red: '#5a1f1f', yellow: '#5a4a1f', green: '#1f4a2a' };
      var lit = { red: '#ff5252', yellow: '#ffd740', green: '#69f0ae' };
      ['red', 'yellow', 'green'].forEach(function (name, i) {
        g.fillStyle = state === name ? lit[name] : colors[name];
        g.beginPath();
        g.arc(x, y - 7 + i * 7, 3.2, 0, Math.PI * 2);
        g.fill();
      });
    }
    function drawCars() {
      sim.cars.forEach(function (car) {
        var s = toScreen(car.x, car.y);
        var scale = s.scale;
        var len = Math.max(13, car.def.lengthM * 4.4 * scale);
        var wid = Math.max(8, len * 0.48);
        g.save();
        g.translate(s.x, s.y);
        g.rotate(car.dir * Math.PI / 2);
        if (car.emergency) {
          var flash = Math.floor(Date.now() / 180) % 2 === 0;
          g.fillStyle = flash ? 'rgba(255,60,60,0.4)' : 'rgba(60,120,255,0.4)';
          g.beginPath();
          g.arc(0, 0, len * 0.95, 0, Math.PI * 2);
          g.fill();
        }
        g.fillStyle = car.color;
        S.roundRect(g, -len / 2, -wid / 2, len, wid, 4);
        g.fill();
        g.fillStyle = 'rgba(20,30,45,0.85)';
        S.roundRect(g, -len * 0.12, -wid * 0.36, len * 0.34, wid * 0.72, 3);
        g.fill();
        g.fillStyle = '#fff6c9';
        g.fillRect(len / 2 - 3, -wid / 2 + 2, 3, 3);
        g.fillRect(len / 2 - 3, wid / 2 - 5, 3, 3);
        if (car.speed < 0.6 && car.waitTime > car.def.patienceSec * 0.7) {
          S.text(g, '💢', 0, -wid, 13, '#fff', 'center');
        }
        g.restore();
      });
    }
    function draw() {
      drawCity();
      drawCars();
      drawLights();
      particles.draw(g);
      g.fillStyle = 'rgba(8,14,24,0.62)';
      g.fillRect(0, 0, 960, 42);
      var level = sim.level;
      S.text(g, '🚦 ' + level.name, 16, 21, 16, '#fff', 'left', '800');
      S.text(g, '⏱ ' + S.formatTime(Math.max(0, level.durationSec - sim.time)), 380, 21, 15, '#fff');
      S.text(g, 'Cleared ' + sim.throughput + '/' + level.targetThroughput, 500, 21, 15, '#8dffb0');
      S.text(g, 'Avg wait ' + M.averageWait(sim).toFixed(1) + 's', 700, 21, 15,
        M.averageWait(sim) > level.maxAvgWaitSec ? '#ff8a80' : '#fff');
      if (sim.activeEvent) {
        S.text(g, '⚠ ' + sim.activeEvent.def.title, 944, 21, 14, '#ffd166', 'right');
      }
    }

    var honkTimer = 0;
    var loop = S.loop(function (dt) {
      particles.step(dt);
      var taps = input.consumeTaps();
      taps.forEach(function (tap) {
        if (mode !== 'playing') return;
        // find nearest intersection
        var best = null;
        var bestDist = 1e9;
        sim.intersections.forEach(function (inter) {
          var pos = M.nodePos(sim, inter.col, inter.row);
          var s = toScreen(pos.x, pos.y);
          var d = Math.abs(s.x - tap.x) + Math.abs(s.y - tap.y);
          if (d < bestDist) { bestDist = d; best = inter; }
        });
        if (best && bestDist < 120) {
          showInspector(best);
          if (M.toggleLight(sim, best.col, best.row)) {
            S.sfx.select();
            var pos2 = M.nodePos(sim, best.col, best.row);
            var s2 = toScreen(pos2.x, pos2.y);
            particles.spawn(s2.x, s2.y, { count: 14, color: '#ffd166', speed: 90 });
          }
        }
      });
      if (input.pressed('a')) { input.keys['a'] = false; autoBtn.click(); }
      if (input.pressed(' ')) { input.keys[' '] = false; togglePause(); }
      if (input.pressed('1')) sim.speedMultiplier = 1;
      if (input.pressed('2')) sim.speedMultiplier = 2;
      if (input.pressed('3')) sim.speedMultiplier = 3;
      if (input.pressed('e')) {
        input.keys['e'] = false;
        var busiest = sim.intersections.slice().sort(function (a, b) {
          return (b.queueNS + b.queueEW) - (a.queueNS + a.queueEW);
        })[0];
        if (busiest) M.toggleLight(sim, busiest.col, busiest.row);
      }
      if (mode !== 'playing') return;
      var honksBefore = sim.honks;
      M.step(sim, dt);
      chartTimer -= dt;
      if (chartTimer <= 0) {
        chartTimer = 0.5;
        congestionHistory.push(Math.round(M.congestion(sim) * 100));
        throughputHistory.push(sim.throughput);
        var busy = M.busiestIntersection(sim);
        if (busy && busy.load >= 4) showInspector(busy.intersection);
      }
      if (sim.honks > honksBefore) {
        honkTimer -= dt;
        if (honkTimer <= 0) { honkTimer = 1.2; S.sfx.honk(); }
      }
      var emergencyWaiting = sim.cars.some(function (c) { return c.emergency && c.speed < 1; });
      if (emergencyWaiting && Math.random() < dt * 0.5) S.sfx.siren();
      refreshSide();
      if (sim.status !== 'running') endLevel();
    }, function () { draw(); drawChart(); });

    renderLevels();
    refreshSide();
    if (!save.tutorialSeen) showTutorial(); else showMenu();

    return {
      destroy: function () {
        loop.stop();
        input.destroy();
        persist();
      }
    };
  }

  if (typeof WBP !== 'undefined' && WBP.registerApp) {
    WBP.registerApp({
      id: 'traffic-god',
      name: 'Traffic God',
      icon: '🚦',
      category: 'games',
      open: openApp
    });
  }
  M.open = openApp;
})();

/* WhiskyBossPad gamesc Deep Sea Pressure. Copyright (c) WhiskyBoss, All Rights Reserved.
   Descend a submersible: hull pressure, oxygen, battery/light, creature catalogue,
   depth zones, upgrades, rescue events. Simulated data: 示意/模擬. */
(function () {
  'use strict';
  if (typeof WBP === 'undefined') { globalThis.WBP = {}; }
  var S = WBP.GamesCShared;
  var D = WBP.DeepSeaData || { ZONES: [], CREATURES: [], UPGRADES: [], MISSIONS: [], EVENTS: [], ACHIEVEMENTS: [] };
  var M = {};

  /* ---------- pure physics / physiology model (testable) ---------- */
  // Seawater pressure: ~1 atm at surface + 1 atm per 10.06 m.
  M.pressureAtDepth = function (depthM) {
    if (depthM <= 0) return 1;
    return 1 + depthM / 10.06;
  };
  M.depthForPressure = function (atm) {
    return Math.max(0, (atm - 1) * 10.06);
  };
  M.zoneAtDepth = function (depthM) {
    for (var i = 0; i < D.ZONES.length; i++) {
      var z = D.ZONES[i];
      if (depthM >= z.minDepth && depthM < z.maxDepth) return z;
    }
    return D.ZONES[D.ZONES.length - 1] || null;
  };
  M.lightAtDepth = function (depthM, lampPower) {
    var ambient = Math.exp(-depthM / 180);
    var lamp = (lampPower || 0) * 0.9;
    return S ? S.clamp(ambient + lamp, 0, 1) : Math.min(1, ambient + lamp);
  };
  M.tempAtDepth = function (depthM) {
    var z = M.zoneAtDepth(depthM);
    if (!z) return 4;
    var span = Math.max(1, z.maxDepth - z.minDepth);
    var frac = (depthM - z.minDepth) / span;
    var next = D.ZONES[D.ZONES.indexOf(z) + 1];
    var endTemp = next ? next.tempC : z.tempC - 0.3;
    return z.tempC + (endTemp - z.tempC) * frac;
  };
  // Hull rating in atm for a hull tier; stress = pressure / rating.
  M.hullRating = function (hullTier) {
    return 25 * Math.pow(1.55, hullTier || 0);
  };
  M.hullStress = function (depthM, hullTier) {
    return M.pressureAtDepth(depthM) / M.hullRating(hullTier);
  };
  M.maxSafeDepth = function (hullTier) {
    return Math.floor(M.depthForPressure(M.hullRating(hullTier)));
  };
  // Oxygen use per second: base crew metabolism, rising with exertion and
  // with CO2 scrubber inefficiency at depth; emergency reserve below 15%.
  M.oxygenRate = function (opts) {
    opts = opts || {};
    var crew = opts.crew || 3;
    var exertion = opts.exertion || 0; // 0..1 motor/arm activity
    var scrubberTier = opts.scrubberTier || 0;
    var base = 0.055 * crew;
    var activity = base * exertion * 1.8;
    var efficiency = 1 - Math.min(0.45, scrubberTier * 0.05);
    return (base + activity) * efficiency;
  };
  M.batteryRate = function (opts) {
    opts = opts || {};
    var rate = 0.02; // hotel load: computers, pumps
    rate += (opts.lamp || 0) * 0.22;
    rate += (opts.sonar || 0) * 0.1;
    rate += Math.abs(opts.thrust || 0) * 0.3;
    rate += (opts.arm || 0) * 0.12;
    return rate;
  };
  M.buoyancyAccel = function (ballast, depthM) {
    // ballast -1 (full blow, rise) .. 1 (flooded, sink); water denser deeper
    var densityFactor = 1 + depthM / 30000;
    return ballast * 14 * densityFactor;
  };
  M.creaturesNear = function (depthM, radius) {
    radius = radius == null ? 250 : radius;
    return D.CREATURES.filter(function (c) {
      return Math.abs(c.depth - depthM) <= radius;
    });
  };
  M.creatureById = function (id) {
    for (var i = 0; i < D.CREATURES.length; i++) {
      if (D.CREATURES[i].id === id) return D.CREATURES[i];
    }
    return null;
  };
  M.upgradeById = function (id) {
    for (var i = 0; i < D.UPGRADES.length; i++) {
      if (D.UPGRADES[i].id === id) return D.UPGRADES[i];
    }
    return null;
  };
  M.tierOf = function (owned, category) {
    var tier = 0;
    (owned || []).forEach(function (id) {
      var u = M.upgradeById(id);
      if (u && u.category === category && u.tier > tier) tier = u.tier;
    });
    return tier;
  };
  M.canBuy = function (save, upgrade) {
    if (!upgrade) return { ok: false, reason: 'Unknown upgrade' };
    if (save.owned.indexOf(upgrade.id) >= 0) return { ok: false, reason: 'Already installed' };
    if (upgrade.requires && save.owned.indexOf(upgrade.requires) < 0) {
      return { ok: false, reason: 'Requires previous tier' };
    }
    if (save.credits < upgrade.cost) return { ok: false, reason: 'Not enough credits' };
    if (save.bestDepth < upgrade.unlockDepth) {
      return { ok: false, reason: 'Reach ' + upgrade.unlockDepth + ' m first' };
    }
    return { ok: true };
  };
  M.buyUpgrade = function (save, upgradeId) {
    var u = M.upgradeById(upgradeId);
    var check = M.canBuy(save, u);
    if (!check.ok) return check;
    save.credits -= u.cost;
    save.owned.push(u.id);
    return { ok: true, upgrade: u };
  };

  /* ---------- dive state ---------- */
  M.createState = function (save, seed) {
    save = save || M.defaultSave();
    var rng = S ? S.makeRng(seed || (Date.now() % 100000)) : Math.random;
    var tiers = {};
    ['hull', 'oxygen', 'battery', 'light', 'sonar', 'motor', 'arm', 'lab'].forEach(function (c) {
      tiers[c] = M.tierOf(save.owned, c);
    });
    return {
      rng: rng,
      time: 0,
      depth: 0,
      x: 0, // metres east of drop point
      vx: 0,
      vy: 0, // m/s, positive = descending
      ballast: 0,
      hull: 100,
      oxygen: 100 + tiers.oxygen * 14,
      oxygenMax: 100 + tiers.oxygen * 14,
      battery: 100 + tiers.battery * 16,
      batteryMax: 100 + tiers.battery * 16,
      lamp: 0.6,
      sonarOn: false,
      sonarPing: 0,
      tiers: tiers,
      creditsEarned: 0,
      samples: 0,
      photographed: {},
      cataloguedThisDive: [],
      rescues: 0,
      eventsSeen: [],
      activeEvent: null,
      eventTimer: 18 + rng() * 20,
      rescueTarget: null,
      mission: null,
      missionDone: false,
      creatures: [],
      spawnTimer: 0,
      status: 'diving', // diving | surfaced | lost
      message: 'Dive started. Watch oxygen, battery and hull stress.',
      alarmCooldown: 0,
      maxDepthThisDive: 0,
      score: 0
    };
  };
  M.defaultSave = function () {
    return {
      credits: 250,
      owned: [],
      bestDepth: 0,
      dives: 0,
      totalRescues: 0,
      catalogue: {},
      missionsDone: {},
      achievements: {},
      bestScore: 0,
      history: [],
      tutorialSeen: false
    };
  };
  M.spawnCreature = function (state) {
    var near = M.creaturesNear(state.depth, 400);
    if (!near.length) return null;
    var def = near[Math.floor(state.rng() * near.length) % near.length];
    var side = state.rng() < 0.5 ? -1 : 1;
    var creature = {
      def: def,
      x: state.x + side * (60 + state.rng() * 160),
      depth: Math.max(0, def.depth + (state.rng() - 0.5) * 80),
      vx: -side * def.speed * (0.5 + state.rng()),
      phase: state.rng() * Math.PI * 2,
      state: def.behavior,
      scared: 0,
      catalogued: false
    };
    state.creatures.push(creature);
    return creature;
  };
  M.maybeEvent = function (state) {
    var zone = M.zoneAtDepth(state.depth);
    if (!zone) return null;
    var pool = D.EVENTS.filter(function (e) { return e.zone === zone.id; });
    if (!pool.length) return null;
    var ev = pool[Math.floor(state.rng() * pool.length) % pool.length];
    state.activeEvent = { def: ev, timer: ev.durationSec, resolved: false };
    state.eventsSeen.push(ev.id);
    if (ev.kind === 'rescue') {
      state.rescueTarget = {
        x: state.x + (state.rng() < 0.5 ? -1 : 1) * (120 + state.rng() * 200),
        depth: Math.min(11000, state.depth + 80 + state.rng() * 300),
        progress: 0,
        needed: Math.max(4, 10 - state.tiers.arm)
      };
    }
    return state.activeEvent;
  };
  M.resolveEvent = function (state, intervene) {
    var active = state.activeEvent;
    if (!active || active.resolved) return null;
    active.resolved = true;
    var ev = active.def;
    var result = { title: ev.title, reward: 0 };
    if (intervene) {
      state.oxygen = Math.max(0, state.oxygen + ev.oxygenDelta);
      state.hull = Math.max(0, Math.min(100, state.hull + ev.hullDelta));
      result.reward = ev.reward;
      state.creditsEarned += ev.reward;
      state.message = ev.title + ': you intervened. +' + ev.reward + ' credits.';
    } else {
      state.message = ev.title + ': you kept your distance.';
      if (ev.kind === 'rescue') state.rescueTarget = null;
    }
    state.activeEvent = null;
    return result;
  };

  /* Core simulation step. input: {thrustX, thrustY, lamp, sonar, photo, sample} */
  M.step = function (state, input, dt) {
    if (!state || state.status !== 'diving') return state;
    input = input || {};
    dt = Math.min(dt || 0.016, 0.1);
    state.time += dt;
    var tiers = state.tiers;
    var motorPower = 1 + tiers.motor * 0.16;

    // --- movement: ballast + thrust, drag, currents by zone ---
    var zone = M.zoneAtDepth(state.depth);
    var current = zone ? Math.sin(state.time * 0.05 + zone.minDepth) * (0.4 + zone.hazard) : 0;
    if (state.activeEvent && state.activeEvent.def.kind === 'current') {
      state.vy += 2.2 * dt;
    }
    var targetBallast = S ? S.clamp(input.thrustY || 0, -1, 1) : (input.thrustY || 0);
    state.ballast += (targetBallast - state.ballast) * Math.min(1, dt * 1.6);
    state.vy += M.buoyancyAccel(state.ballast, state.depth) * dt * 0.14 * motorPower;
    state.vx += ((input.thrustX || 0) * 9 * motorPower + current) * dt;
    state.vx *= Math.pow(0.55, dt);
    state.vy *= Math.pow(0.6, dt);
    var maxVy = 16 + tiers.motor * 1.2;
    state.vy = S ? S.clamp(state.vy, -maxVy, maxVy) : state.vy;
    state.vx = S ? S.clamp(state.vx, -14, 14) : state.vx;
    state.depth += state.vy * dt * 6; // game scale: metres per second amplified
    state.x += state.vx * dt * 4;
    if (state.depth < 0) {
      state.depth = 0;
      state.vy = Math.max(0, state.vy);
      if (state.time > 8 && state.maxDepthThisDive > 40) {
        state.status = 'surfaced';
        state.message = 'Surfaced safely. Dive complete.';
      }
    }
    if (state.depth > 11000) state.depth = 11000;
    state.maxDepthThisDive = Math.max(state.maxDepthThisDive, state.depth);

    // --- resources ---
    if (input.lamp != null) state.lamp = S.clamp(input.lamp, 0, 1);
    state.sonarOn = !!input.sonar;
    var exertion = Math.min(1, Math.abs(input.thrustX || 0) + Math.abs(input.thrustY || 0));
    state.oxygen -= M.oxygenRate({ crew: 3, exertion: exertion, scrubberTier: tiers.oxygen }) * dt * 3.2;
    state.battery -= M.batteryRate({
      lamp: state.lamp * (1 - tiers.light * 0.03),
      sonar: state.sonarOn ? 1 : 0,
      thrust: exertion,
      arm: input.sample ? 1 : 0
    }) * dt * 3.2;
    if (state.sonarOn) state.sonarPing = (state.sonarPing + dt) % 2.4;
    if (state.battery <= 0) {
      state.battery = 0;
      state.lamp = 0;
      state.sonarOn = false;
      state.message = 'Battery empty: lights and sonar offline. Surface now!';
    }

    // --- hull stress damage ---
    var stress = M.hullStress(state.depth, tiers.hull);
    state.stress = stress;
    if (stress > 1) {
      state.hull -= (stress - 1) * 14 * dt;
      state.message = 'HULL OVERSTRESS at ' + Math.round(state.depth) + ' m — ascend!';
    } else if (stress > 0.88) {
      state.hull -= (stress - 0.88) * 1.6 * dt;
    }
    if (state.activeEvent && state.activeEvent.def.kind === 'leak') {
      state.hull -= 0.7 * dt;
    }
    if (state.hull <= 0) {
      state.hull = 0;
      state.status = 'lost';
      state.message = 'Hull failure. The deep keeps its secrets.';
    }
    if (state.oxygen <= 0) {
      state.oxygen = 0;
      state.status = 'lost';
      state.message = 'Oxygen exhausted.';
    }
    state.oxygen = Math.max(0, state.oxygen);
    state.hull = Math.max(0, Math.min(100, state.hull));

    // --- creatures ---
    state.spawnTimer -= dt;
    if (state.spawnTimer <= 0) {
      state.spawnTimer = 1.6 + state.rng() * 2.4;
      if (state.creatures.length < 14) M.spawnCreature(state);
    }
    var lampRange = 60 + state.lamp * (120 + tiers.light * 22);
    var sonarRange = state.sonarOn ? 260 + tiers.sonar * 45 : 0;
    for (var i = state.creatures.length - 1; i >= 0; i--) {
      var c = state.creatures[i];
      c.phase += dt * (1 + c.def.speed * 0.3);
      var dx = c.x - state.x;
      var dy = c.depth - state.depth;
      var dist = Math.sqrt(dx * dx + dy * dy);
      c.visible = dist < lampRange || dist < sonarRange || state.depth < 220;
      if (c.def.behavior === 'school' || c.def.behavior === 'migrate') {
        c.x += c.vx * dt * 6;
        c.depth += Math.sin(c.phase) * dt * 4;
      } else if (c.def.behavior === 'hunt' || c.def.behavior === 'ambush') {
        if (dist < 200 && state.lamp > 0.4) {
          c.x += (dx > 0 ? -1 : 1) * c.def.speed * dt * 5;
        } else {
          c.x += c.vx * dt * 3;
        }
      } else if (c.def.behavior === 'glow' || c.def.behavior === 'pulse') {
        c.depth += Math.sin(c.phase * 0.7) * dt * 6;
        c.x += c.vx * dt * 2;
      } else {
        c.x += c.vx * dt * 4;
        c.depth += Math.cos(c.phase) * dt * 3;
      }
      if (c.def.danger > 0.82 && dist < 26) {
        state.hull -= 2.4 * dt;
        state.message = 'A ' + c.def.name + ' is ramming the hull!';
      }
      if (Math.abs(dx) > 700 || Math.abs(dy) > 900) state.creatures.splice(i, 1);
    }

    // --- photograph / sample nearest visible creature ---
    if (input.photo || input.sample) {
      var best = null;
      var bestDist = 1e9;
      state.creatures.forEach(function (c) {
        var d = Math.abs(c.x - state.x) + Math.abs(c.depth - state.depth);
        if (c.visible && d < bestDist) { best = c; bestDist = d; }
      });
      if (best && bestDist < 320) {
        if (!best.catalogued) {
          best.catalogued = true;
          state.photographed[best.def.id] = true;
          state.cataloguedThisDive.push(best.def.id);
          var value = Math.round(best.def.researchValue * (1 + tiers.lab * 0.18));
          state.creditsEarned += value;
          state.message = 'Catalogued ' + best.def.name + ' (+' + value + ' credits).';
          state.lastCatalogued = best.def;
        } else if (input.sample) {
          state.samples += 1;
          state.creditsEarned += 18 + tiers.lab * 4;
          state.message = 'Sample taken from ' + best.def.name + '.';
        }
      } else {
        state.message = 'Nothing in range. Use lights or sonar to find creatures.';
      }
    }

    // --- events & rescue ---
    state.eventTimer -= dt;
    if (state.eventTimer <= 0 && !state.activeEvent && state.depth > 120) {
      state.eventTimer = 26 + state.rng() * 30;
      var ev = M.maybeEvent(state);
      if (ev) state.message = 'Event: ' + ev.def.title + ' — ' + ev.def.description;
    }
    if (state.activeEvent) {
      state.activeEvent.timer -= dt;
      if (state.activeEvent.timer <= 0) M.resolveEvent(state, false);
    }
    if (state.rescueTarget) {
      var rt = state.rescueTarget;
      var rdx = rt.x - state.x;
      var rdy = rt.depth - state.depth;
      if (Math.abs(rdx) < 45 && Math.abs(rdy) < 45) {
        rt.progress += dt;
        state.message = 'Transferring oxygen… ' + Math.ceil(rt.needed - rt.progress) + 's — hold position!';
        if (rt.progress >= rt.needed) {
          state.rescues += 1;
          state.creditsEarned += 650;
          state.message = 'Rescue complete! +650 credits. The crew waves through the viewport.';
          state.rescueTarget = null;
          if (state.activeEvent && state.activeEvent.def.kind === 'rescue') {
            state.activeEvent = null;
          }
        }
      } else {
        rt.progress = Math.max(0, rt.progress - dt * 0.5);
      }
    }

    // --- mission ---
    if (state.mission && !state.missionDone) {
      var m = state.mission;
      if (Math.abs(state.depth - m.targetDepth) < 60) {
        if (m.kind === 'rescue' && state.rescues === 0) {
          // wait for rescue
        } else {
          state.missionDone = true;
          state.creditsEarned += m.reward;
          state.message = 'Mission complete: ' + m.title + ' (+' + m.reward + ').';
        }
      }
    }

    state.score = Math.round(
      state.maxDepthThisDive * 0.6 +
      state.cataloguedThisDive.length * 220 +
      state.rescues * 800 +
      state.samples * 40 +
      state.creditsEarned * 0.4 +
      (state.status === 'surfaced' ? 500 : 0)
    );
    return state;
  };

  M.finishDive = function (save, state) {
    save.dives += 1;
    save.bestDepth = Math.max(save.bestDepth, Math.floor(state.maxDepthThisDive));
    save.totalRescues += state.rescues;
    if (state.status === 'surfaced') {
      save.credits += state.creditsEarned;
    } else {
      save.credits += Math.floor(state.creditsEarned * 0.25);
    }
    state.cataloguedThisDive.forEach(function (id) { save.catalogue[id] = true; });
    if (state.mission && state.missionDone) save.missionsDone[state.mission.id] = true;
    save.bestScore = Math.max(save.bestScore, state.score);
    if (!Array.isArray(save.history)) save.history = [];
    save.history.push({
      depth: Math.floor(state.maxDepthThisDive),
      score: state.score,
      catalogued: state.cataloguedThisDive.length,
      rescues: state.rescues,
      surfaced: state.status === 'surfaced',
      time: Math.round(state.time)
    });
    if (save.history.length > 40) save.history.splice(0, save.history.length - 40);
    var stats = {
      maxDepth: save.bestDepth,
      creatures: Object.keys(save.catalogue).length * 10,
      rescues: save.totalRescues * 100,
      missions: Object.keys(save.missionsDone).length * 100,
      samples: state.samples * 10,
      value: save.bestDepth
    };
    var newly = [];
    if (S) {
      newly = S.checkAchievements(D.ACHIEVEMENTS, stats, save.achievements, null);
    }
    return { newly: newly, stats: stats };
  };
  M.catalogueProgress = function (save) {
    var found = Object.keys(save.catalogue || {}).length;
    return { found: found, total: D.CREATURES.length, percent: D.CREATURES.length ? Math.round(100 * found / D.CREATURES.length) : 0 };
  };
  M.filterCreatures = function (query, zoneId, rarity) {
    var q = (query || '').toLowerCase();
    return D.CREATURES.filter(function (c) {
      if (zoneId && zoneId !== 'all' && c.zone !== zoneId) return false;
      if (rarity && rarity !== 'all' && c.rarity !== rarity) return false;
      if (q && c.name.toLowerCase().indexOf(q) < 0 && c.trait.toLowerCase().indexOf(q) < 0) return false;
      return true;
    });
  };
  M.availableMissions = function (save) {
    return D.MISSIONS.filter(function (m) {
      return !save.missionsDone[m.id] && save.bestDepth >= m.targetDepth - 900;
    }).slice(0, 24);
  };

  WBP.DeepSea = M;

  /* ---------- UI ---------- */
  function openApp(el, ctx) {
    var save = S.loadSave(ctx, 'gamesc-deepsea', M.defaultSave());
    var shell = S.shell(el, {
      icon: '🛥️', title: 'Deep Sea Pressure',
      subtitle: 'Hull · oxygen · light — how deep dare you go? (模擬)',
      theme: 'gamesc-theme-deep', width: 960, height: 600
    });
    var g = shell.ctx2d;
    var input = S.input(shell.canvas);
    var particles = S.particles(500);
    var state = null;
    var mode = 'menu'; // menu | diving | paused | done
    var view = 'dive'; // dive | catalogue | upgrades | missions
    var selectedMission = null;
    var lampLevel = 0.6;
    var sonarHeld = false;
    var photoQueued = false;
    var sampleQueued = false;

    var depthChip = S.statChip('Depth', '0 m');
    var creditChip = S.statChip('Credits', save.credits);
    var scoreChip = S.statChip('Score', 0);
    var chipRow = S.el('div', 'gamesc-chiprow');
    chipRow.appendChild(depthChip);
    chipRow.appendChild(creditChip);
    chipRow.appendChild(scoreChip);
    shell.side.appendChild(chipRow);

    var oxygenBar = S.bar('Oxygen', 1, 'gamesc-fill-oxygen');
    var batteryBar = S.bar('Battery', 1, 'gamesc-fill-battery');
    var hullBar = S.bar('Hull', 1, 'gamesc-fill-hull');
    var stressBar = S.bar('Hull stress', 0, 'gamesc-fill-stress');
    [oxygenBar, batteryBar, hullBar, stressBar].forEach(function (b) { shell.side.appendChild(b); });

    var messageBox = S.el('div', 'gamesc-message', 'Welcome aboard, Captain.');
    shell.side.appendChild(messageBox);
    var zoneBox = S.el('div', 'gamesc-infobox', '');
    shell.side.appendChild(zoneBox);
    var depthHistory = S.history(360);
    var oxygenHistory = S.history(360);
    var chartCanvas = S.miniCanvas(308, 104);
    shell.side.appendChild(chartCanvas);
    var chartCtx = chartCanvas.getContext('2d');
    var chartTimer = 0;
    function drawChart() {
      var cg = chartCtx;
      cg.clearRect(0, 0, 308, 104);
      S.lineChart(cg, 2, 2, 304, 100, [
        { data: depthHistory.data, color: '#57c7ff', label: 'depth', fill: 'rgba(87,199,255,0.16)' },
        { data: oxygenHistory.data.map(function (v) { return v * 18; }), color: '#8dffb0', label: 'oxygen' }
      ], { title: 'Dive profile' });
      if (save.history && save.history.length) {
        var last = save.history[save.history.length - 1];
        S.text(cg, 'Last dive: ' + last.depth + ' m · ' + last.score + ' pts',
          10, 94, 11, 'rgba(255,255,255,0.75)');
      }
    }

    var controls = S.el('div', 'gamesc-controls');
    var lampBtn = S.button('💡 Lamp: 60%', '', function () {
      lampLevel = lampLevel >= 0.95 ? 0 : lampLevel + 0.35;
      lampBtn.textContent = '💡 Lamp: ' + Math.round(lampLevel * 100) + '%';
    });
    var sonarBtn = S.button('📡 Sonar ping', '', function () {
      sonarHeld = !sonarHeld;
      sonarBtn.classList.toggle('active', sonarHeld);
      if (sonarHeld) S.sfx.sonar();
    });
    var photoBtn = S.button('📷 Catalogue', 'gamesc-primary', function () { photoQueued = true; });
    var sampleBtn = S.button('🧪 Sample', '', function () { sampleQueued = true; });
    var eventBtn = S.button('⚠️ Intervene in event', 'gamesc-warn', function () {
      if (state && state.activeEvent) {
        var r = M.resolveEvent(state, true);
        if (r) { S.sfx.success(); refreshSide(); }
      }
    });
    var pauseBtn = S.button('⏸ Pause', '', function () { togglePause(); });
    [lampBtn, sonarBtn, photoBtn, sampleBtn, eventBtn, pauseBtn].forEach(function (b) {
      controls.appendChild(b);
    });
    shell.side.appendChild(controls);

    var pad = S.touchPad({ up: '▲ Rise', left: '◀', right: '▶', down: '▼ Dive' });
    shell.side.appendChild(pad);
    shell.side.appendChild(S.el('p', 'gamesc-hint',
      'Keys: WASD / arrows to steer · L lamp · F sonar · Space catalogue · P pause. ' +
      'Surface after 40 m to bank full credits; a lost sub banks only 25%.'));

    var tabRow = S.el('div', 'gamesc-tabrow');
    var tabBtns = {};
    ['dive', 'catalogue', 'upgrades', 'missions'].forEach(function (name) {
      var b = S.button(name[0].toUpperCase() + name.slice(1), 'gamesc-tab', function () {
        view = name;
        renderPanel();
      });
      tabBtns[name] = b;
      tabRow.appendChild(b);
    });
    shell.side.appendChild(tabRow);
    var panel = S.el('div', 'gamesc-scrollpanel');
    shell.side.appendChild(panel);

    function persist() { S.saveSave(ctx, 'gamesc-deepsea', save); }
    function refreshSide() {
      S.setChip(creditChip, save.credits + (state ? ' (+' + state.creditsEarned + ')' : ''));
      if (state) {
        S.setChip(depthChip, Math.round(state.depth) + ' m');
        S.setChip(scoreChip, state.score);
        S.setBar(oxygenBar, state.oxygen / state.oxygenMax,
          'Oxygen ' + Math.round(state.oxygen) + '/' + state.oxygenMax);
        S.setBar(batteryBar, state.battery / state.batteryMax,
          'Battery ' + Math.round(state.battery) + '/' + state.batteryMax);
        S.setBar(hullBar, state.hull / 100, 'Hull ' + Math.round(state.hull) + '%');
        S.setBar(stressBar, Math.min(1, state.stress || 0),
          'Stress ' + Math.round((state.stress || 0) * 100) + '% · ' +
          M.pressureAtDepth(state.depth).toFixed(0) + ' atm');
        messageBox.textContent = state.message;
        var zone = M.zoneAtDepth(state.depth);
        zoneBox.textContent = zone
          ? zone.name + ' · ' + M.tempAtDepth(state.depth).toFixed(1) + '°C · safe depth ' +
            M.maxSafeDepth(state.tiers.hull) + ' m · catalogued ' +
            state.cataloguedThisDive.length + ' · rescues ' + state.rescues
          : '';
        eventBtn.style.display = state.activeEvent ? '' : 'none';
      }
    }
    function renderPanel() {
      Object.keys(tabBtns).forEach(function (k) {
        tabBtns[k].classList.toggle('active', k === view);
      });
      panel.innerHTML = '';
      if (view === 'catalogue') renderCatalogue();
      else if (view === 'upgrades') renderUpgrades();
      else if (view === 'missions') renderMissions();
      else renderDiveInfo();
    }
    function renderDiveInfo() {
      var prog = M.catalogueProgress(save);
      panel.appendChild(S.el('h3', '', 'Captain\u2019s log'));
      panel.appendChild(S.el('p', 'gamesc-paneltext',
        'Dives: ' + save.dives + ' · Best depth: ' + save.bestDepth + ' m · Rescues: ' +
        save.totalRescues + ' · Best score: ' + save.bestScore));
      panel.appendChild(S.el('p', 'gamesc-paneltext',
        'Creature catalogue: ' + prog.found + '/' + prog.total + ' (' + prog.percent + '%)'));
      panel.appendChild(S.el('p', 'gamesc-paneltext',
        'Zones: ' + D.ZONES.map(function (z) { return z.name + ' ' + z.minDepth + '–' + z.maxDepth + ' m'; }).join(' · ')));
      if (save.history && save.history.length) {
        panel.appendChild(S.el('h3', '', 'Recent dives'));
        panel.appendChild(S.kvTable(save.history.slice(-6).reverse().map(function (h, i) {
          return ['Dive -' + (i + 1), h.depth + ' m · ' + h.score + ' pts · ' +
            (h.surfaced ? 'surfaced' : 'lost')];
        })));
      }
      if (state && state.lastCatalogued) {
        var c = state.lastCatalogued;
        panel.appendChild(S.el('p', 'gamesc-paneltext',
          'Last catalogued: ' + c.name + ' — ' + c.description));
      }
    }
    function renderCatalogue() {
      panel.appendChild(S.el('h3', '', 'Creature catalogue (示意)'));
      var search = document.createElement('input');
      search.className = 'gamesc-search';
      search.placeholder = 'Search name or trait…';
      panel.appendChild(search);
      var list = S.el('div', 'gamesc-list');
      panel.appendChild(list);
      function fill() {
        list.innerHTML = '';
        var found = M.filterCreatures(search.value, 'all', 'all').slice(0, 80);
        if (!found.length) list.appendChild(S.el('p', 'gamesc-paneltext', 'No matches.'));
        found.forEach(function (c) {
          var known = !!save.catalogue[c.id] || (state && state.photographed[c.id]);
          var row = S.el('div', 'gamesc-listrow' + (known ? ' known' : ''));
          row.appendChild(S.el('strong', '', known ? c.name : '??? ' + c.rarity));
          row.appendChild(S.el('span', 'gamesc-listmeta',
            c.depth + ' m · ' + c.zone + ' · ' + c.researchValue + ' cr'));
          if (known) row.appendChild(S.el('p', 'gamesc-paneltext', c.description));
          row.addEventListener('click', function () {
            if (known) {
              messageBox.textContent = c.name + ' — ' + c.sizeM + ' m, eats ' + c.diet +
                ', behaviour: ' + c.behavior + ', trait: ' + c.trait +
                ', danger ' + Math.round(c.danger * 100) + '%, value ' + c.researchValue + ' cr.';
            } else {
              messageBox.textContent = 'Undiscovered ' + c.rarity + ' creature near ' +
                c.depth + ' m in the ' + c.zone + ' zone. Photograph it to catalogue.';
            }
          });
          list.appendChild(row);
        });
      }
      search.addEventListener('input', fill);
      fill();
    }
    function renderUpgrades() {
      panel.appendChild(S.el('h3', '', 'Submersible upgrades · ' + save.credits + ' credits'));
      var cats = {};
      D.UPGRADES.forEach(function (u) {
        (cats[u.category] = cats[u.category] || []).push(u);
      });
      Object.keys(cats).forEach(function (cat) {
        var tier = M.tierOf(save.owned, cat);
        var next = cats[cat][tier]; // tiers are 1-based, array index = next tier-1
        var row = S.el('div', 'gamesc-listrow');
        row.appendChild(S.el('strong', '', cat.toUpperCase() + ' Mk ' + tier));
        if (next) {
          var check = M.canBuy(save, next);
          row.appendChild(S.el('span', 'gamesc-listmeta',
            'Next: ' + next.name + ' · ' + next.cost + ' cr · ' + next.description +
            (check.ok ? '' : ' (' + check.reason + ')')));
          var buy = S.button('Install', 'gamesc-small', function () {
            var r = M.buyUpgrade(save, next.id);
            if (r.ok) {
              S.sfx.success();
              persist();
              S.notify(ctx, 'Deep Sea Pressure', next.name + ' installed.');
            } else {
              S.sfx.fail();
            }
            refreshSide();
            renderPanel();
          });
          buy.disabled = !check.ok;
          row.appendChild(buy);
        } else {
          row.appendChild(S.el('span', 'gamesc-listmeta', 'Fully upgraded.'));
        }
        panel.appendChild(row);
      });
      panel.appendChild(S.el('p', 'gamesc-paneltext',
        'Hull Mk ' + M.tierOf(save.owned, 'hull') + ' is rated to ' +
        M.maxSafeDepth(M.tierOf(save.owned, 'hull')) + ' m. Deeper zones need stronger hulls.'));
    }
    function renderMissions() {
      panel.appendChild(S.el('h3', '', 'Missions'));
      var missions = M.availableMissions(save);
      if (!missions.length) {
        panel.appendChild(S.el('p', 'gamesc-paneltext', 'No missions available — dive deeper to unlock more.'));
      }
      missions.forEach(function (m) {
        var row = S.el('div', 'gamesc-listrow' + (selectedMission === m ? ' known' : ''));
        row.appendChild(S.el('strong', '', m.title));
        row.appendChild(S.el('span', 'gamesc-listmeta',
          m.targetDepth + ' m · ' + m.reward + ' cr · ' + m.kind));
        row.appendChild(S.el('p', 'gamesc-paneltext', m.description));
        row.appendChild(S.button(selectedMission === m ? 'Selected' : 'Select for next dive', 'gamesc-small', function () {
          selectedMission = m;
          renderPanel();
        }));
        panel.appendChild(row);
      });
    }

    function startDive() {
      state = M.createState(save);
      state.mission = selectedMission;
      mode = 'diving';
      shell.hideOverlay();
      particles.clear();
      depthHistory.clear();
      oxygenHistory.clear();
      S.sfx.splash();
      refreshSide();
      shell.canvas.focus && shell.canvas.focus();
    }
    function endDive() {
      mode = 'done';
      var result = M.finishDive(save, state);
      persist();
      if (state.status === 'surfaced') S.sfx.success(); else S.sfx.crash();
      S.notify(ctx, 'Deep Sea Pressure',
        (state.status === 'surfaced' ? 'Surfaced' : 'Sub lost') + ' · max depth ' +
        Math.round(state.maxDepthThisDive) + ' m · score ' + state.score);
      var lines = [
        state.message,
        'Max depth ' + Math.round(state.maxDepthThisDive) + ' m · catalogued ' +
          state.cataloguedThisDive.length + ' · rescues ' + state.rescues +
          ' · samples ' + state.samples,
        'Credits banked: ' + (state.status === 'surfaced' ? state.creditsEarned : Math.floor(state.creditsEarned * 0.25)) +
          ' · Score ' + state.score + ' · Best ' + save.bestScore
      ];
      if (result.newly.length) {
        lines.push('Achievements: ' + result.newly.map(function (a) { return a.name; }).join(', '));
      }
      shell.showOverlay(S.menuPanel(
        state.status === 'surfaced' ? '🌊 Dive complete' : '💥 Dive lost', lines, [
          { label: 'Dive again', fn: startDive },
          { label: 'Upgrades', fn: function () { view = 'upgrades'; renderPanel(); showMenu(); } },
          { label: 'Menu', fn: showMenu }
        ]));
      refreshSide();
      renderPanel();
    }
    function togglePause() {
      if (mode === 'diving') {
        mode = 'paused';
        shell.showOverlay(S.menuPanel('⏸ Paused', ['The deep waits for no one — except now.'], [
          { label: 'Resume', fn: function () { mode = 'diving'; shell.hideOverlay(); } },
          { label: 'Abort dive (surface)', fn: function () {
            if (state) { state.status = 'surfaced'; endDive(); }
          } }
        ]));
      } else if (mode === 'paused') {
        mode = 'diving';
        shell.hideOverlay();
      }
    }
    function showMenu() {
      mode = 'menu';
      var prog = M.catalogueProgress(save);
      shell.showOverlay(S.menuPanel('🛥️ Deep Sea Pressure', [
        'Pilot a submersible into the trench. Manage hull pressure, oxygen, battery and lamp light.',
        'Catalogue ' + D.CREATURES.length + ' creatures (' + prog.found + ' found), answer rescue beacons,',
        'complete missions and buy upgrades to survive the hadal deep. Best depth: ' + save.bestDepth + ' m.'
      ], [
        { label: '▶ Start dive', fn: startDive },
        { label: 'How to play', fn: showTutorial },
        { label: 'Catalogue', fn: function () { view = 'catalogue'; renderPanel(); } }
      ]));
    }
    function showTutorial() {
      shell.showOverlay(S.tutorialPanel('How to play — Deep Sea Pressure', [
        'Steer with WASD / arrow keys, the touch pad, or by holding a pointer on the water.',
        'Pressure rises ~1 atm every 10 m. If hull stress passes 100%, the hull takes damage — ascend!',
        'Oxygen drains faster when you thrust hard. Battery powers lamp, sonar and motors.',
        'Lamp light reveals creatures nearby; sonar sees farther but costs battery and scares shy species.',
        'Press Space (or 📷) near a visible creature to catalogue it for research credits.',
        'Rescue beacons: reach the stranded sub and hold position to transfer oxygen.',
        'Return to the surface to bank full credits, then spend them on hull/oxygen/light upgrades.',
        'Events (leaks, currents, vent plumes…) appear as you dive — intervene for rewards, at a cost.'
      ], function () {
        save.tutorialSeen = true;
        persist();
        showMenu();
      }));
    }
    shell.headerBtns.appendChild(S.button('☰ Menu', 'gamesc-small', showMenu));
    shell.headerBtns.appendChild(S.button('❓ Help', 'gamesc-small', showTutorial));

    /* ---------- drawing ---------- */
    function drawBackground() {
      var depth = state ? state.depth : 0;
      var zone = M.zoneAtDepth(depth);
      var grad = g.createLinearGradient(0, 0, 0, 600);
      var top = zone ? zone.color : '#123a6d';
      grad.addColorStop(0, top);
      grad.addColorStop(1, '#020814');
      g.fillStyle = grad;
      g.fillRect(0, 0, 960, 600);
      // marine snow
      g.fillStyle = 'rgba(255,255,255,0.5)';
      for (var i = 0; i < 70; i++) {
        var sx = (i * 137 + (state ? state.time * 6 : 0)) % 960;
        var sy = (i * 89 + depth * 0.35) % 600;
        g.fillRect(sx, sy, 2, 2);
      }
      // depth ruler
      g.fillStyle = 'rgba(255,255,255,0.16)';
      g.fillRect(928, 0, 2, 600);
      for (var d = 0; d <= 11000; d += 1000) {
        var y = 20 + (d / 11000) * 560;
        g.fillRect(920, y, 10, 2);
        S.text(g, (d / 1000) + 'k', 916, y, 10, 'rgba(255,255,255,0.7)', 'right');
      }
      var markerY = 20 + (depth / 11000) * 560;
      g.fillStyle = '#ffd166';
      g.beginPath();
      g.arc(929, markerY, 5, 0, Math.PI * 2);
      g.fill();
      if (depth < 260) {
        // sun rays near surface
        g.fillStyle = 'rgba(255,240,180,' + (0.16 * (1 - depth / 260)) + ')';
        for (var r = 0; r < 5; r++) {
          g.beginPath();
          g.moveTo(120 + r * 180, 0);
          g.lineTo(220 + r * 180, 0);
          g.lineTo(320 + r * 180, 600);
          g.lineTo(160 + r * 180, 600);
          g.fill();
        }
      }
    }
    function drawCreature(c, camX, camDepth) {
      var x = 480 + (c.x - camX) * 1.6;
      var y = 300 + (c.depth - camDepth) * 1.6;
      if (x < -80 || x > 1040 || y < -80 || y > 680) return;
      var size = S.clamp(8 + c.def.sizeM * 7, 8, 64);
      var bob = Math.sin(c.phase) * 4;
      g.save();
      g.translate(x, y + bob);
      if (c.vx < 0) g.scale(-1, 1);
      var hue = (c.def.depth / 40 + c.def.sizeM * 30) % 360;
      g.fillStyle = c.visible ? 'hsl(' + hue + ',65%,62%)' : 'rgba(160,200,230,0.35)';
      // body
      g.beginPath();
      g.ellipse(0, 0, size, size * 0.45, 0, 0, Math.PI * 2);
      g.fill();
      // tail
      g.beginPath();
      g.moveTo(-size * 0.9, 0);
      g.lineTo(-size * 1.5, -size * 0.5 + Math.sin(c.phase * 2) * 4);
      g.lineTo(-size * 1.5, size * 0.5 + Math.sin(c.phase * 2) * 4);
      g.closePath();
      g.fill();
      // eye
      g.fillStyle = '#06202e';
      g.beginPath();
      g.arc(size * 0.55, -size * 0.12, Math.max(2, size * 0.1), 0, Math.PI * 2);
      g.fill();
      if (c.def.trait.indexOf('bioluminescent') >= 0 || c.def.behavior === 'glow') {
        g.fillStyle = 'rgba(140,255,220,0.9)';
        for (var i = 0; i < 4; i++) {
          g.beginPath();
          g.arc(-size * 0.5 + i * size * 0.35, size * 0.25, 2.5, 0, Math.PI * 2);
          g.fill();
        }
      }
      g.restore();
      if (c.visible) {
        S.text(g, (c.catalogued ? '✓ ' : '') + c.def.name, x, y - size - 12, 12,
          c.catalogued ? '#8dffb0' : '#eaf6ff', 'center');
      }
    }
    function drawSub() {
      var x = 480;
      var y = 300 + Math.sin(state.time * 1.4) * 3;
      // lamp cone
      if (state.lamp > 0) {
        var cone = g.createRadialGradient(x, y, 10, x, y, 130 + state.lamp * 190);
        cone.addColorStop(0, 'rgba(255,246,200,' + (0.4 * state.lamp) + ')');
        cone.addColorStop(1, 'rgba(255,246,200,0)');
        g.fillStyle = cone;
        g.beginPath();
        g.arc(x, y, 130 + state.lamp * 190, 0, Math.PI * 2);
        g.fill();
      }
      if (state.sonarOn) {
        g.strokeStyle = 'rgba(120,255,220,0.55)';
        g.lineWidth = 2;
        g.beginPath();
        g.arc(x, y, 40 + state.sonarPing * 150, 0, Math.PI * 2);
        g.stroke();
      }
      // hull
      g.fillStyle = '#f4b942';
      S.roundRect(g, x - 52, y - 24, 104, 48, 24);
      g.fill();
      g.fillStyle = '#d98e1b';
      S.roundRect(g, x - 52, y + 8, 104, 16, 8);
      g.fill();
      // sail + viewport
      g.fillStyle = '#f4b942';
      S.roundRect(g, x - 14, y - 42, 34, 22, 8);
      g.fill();
      g.fillStyle = '#bfe9ff';
      g.beginPath();
      g.arc(x + 28, y - 2, 13, 0, Math.PI * 2);
      g.fill();
      g.strokeStyle = '#7a5210';
      g.lineWidth = 3;
      g.stroke();
      // propeller
      g.strokeStyle = '#cfd8dc';
      g.lineWidth = 4;
      var spin = state.time * (4 + Math.abs(state.vx) * 2);
      g.beginPath();
      g.moveTo(x - 58, y - Math.sin(spin) * 18);
      g.lineTo(x - 58, y + Math.sin(spin) * 18);
      g.stroke();
      // manipulator arm
      g.strokeStyle = '#90a4ae';
      g.lineWidth = 5;
      g.beginPath();
      g.moveTo(x + 30, y + 20);
      g.lineTo(x + 58, y + 38);
      g.lineTo(x + 76, y + 30);
      g.stroke();
      if (state.stress > 0.9) {
        S.text(g, '⚠ HULL STRESS', x, y - 64, 16, '#ff6b6b', 'center', '800');
      }
    }
    function drawRescue() {
      if (!state.rescueTarget) return;
      var rt = state.rescueTarget;
      var x = 480 + (rt.x - state.x) * 1.6;
      var y = 300 + (rt.depth - state.depth) * 1.6;
      var pulse = 0.6 + Math.sin(state.time * 5) * 0.4;
      g.fillStyle = 'rgba(255,90,90,' + pulse + ')';
      g.beginPath();
      g.arc(S.clamp(x, 30, 900), S.clamp(y, 30, 570), 10, 0, Math.PI * 2);
      g.fill();
      S.text(g, '🆘 ' + Math.round(Math.abs(rt.depth - state.depth)) + ' m',
        S.clamp(x, 60, 880), S.clamp(y, 30, 570) - 22, 14, '#ffb3b3', 'center', '800');
      if (x > -60 && x < 1020 && y > -60 && y < 660) {
        g.fillStyle = '#b0bec5';
        S.roundRect(g, x - 44, y - 18, 88, 36, 18);
        g.fill();
        g.fillStyle = '#37474f';
        S.text(g, 'SOS', x, y, 14, '#fff', 'center', '800');
      }
    }
    function draw() {
      drawBackground();
      if (!state) {
        S.text(g, '🛥️', 480, 260, 90, '#fff', 'center');
        S.text(g, 'Deep Sea Pressure', 480, 350, 34, '#eaf6ff', 'center', '800');
        return;
      }
      state.creatures.forEach(function (c) { drawCreature(c, state.x, state.depth); });
      drawRescue();
      drawSub();
      particles.draw(g);
      // HUD strip
      g.fillStyle = 'rgba(2,12,24,0.55)';
      g.fillRect(0, 0, 960, 44);
      S.text(g, 'Depth ' + Math.round(state.depth) + ' m', 16, 22, 17, '#fff', 'left', '800');
      S.text(g, M.pressureAtDepth(state.depth).toFixed(0) + ' atm', 210, 22, 15, '#bfe9ff');
      S.text(g, 'O₂ ' + Math.round(state.oxygen), 330, 22, 15,
        state.oxygen < 25 ? '#ff6b6b' : '#8dffb0');
      S.text(g, '🔋 ' + Math.round(state.battery), 450, 22, 15, '#ffe08a');
      S.text(g, 'Hull ' + Math.round(state.hull) + '%', 570, 22, 15,
        state.hull < 35 ? '#ff6b6b' : '#fff');
      S.text(g, '⏱ ' + S.formatTime(state.time), 720, 22, 15, '#fff');
      if (state.mission && !state.missionDone) {
        S.text(g, '🎯 ' + state.mission.title + ' @ ' + state.mission.targetDepth + ' m',
          480, 578, 14, '#ffd166', 'center');
      }
      if (state.activeEvent) {
        g.fillStyle = 'rgba(80,20,20,0.65)';
        S.roundRect(g, 230, 52, 500, 40, 10);
        g.fill();
        S.text(g, '⚠ ' + state.activeEvent.def.title + ' — press Intervene or wait (' +
          Math.ceil(state.activeEvent.timer) + 's)', 480, 72, 14, '#ffd9d9', 'center');
      }
    }

    var alarmTimer = 0;
    var loop = S.loop(function (dt) {
      if (mode !== 'diving' || !state) return;
      var axis = input.axis();
      var padAxis = pad.axis();
      var thrustX = S.clamp(axis.x + padAxis.x, -1, 1);
      var thrustY = S.clamp(axis.y + padAxis.y, -1, 1);
      if (input.pointer.down) {
        thrustX = S.clamp((input.pointer.x - 480) / 220, -1, 1);
        thrustY = S.clamp((input.pointer.y - 300) / 180, -1, 1);
      }
      if (input.pressed('l')) { lampLevel = lampLevel >= 0.95 ? 0 : lampLevel + 0.02; }
      var photo = photoQueued || input.pressed(' ');
      var sample = sampleQueued;
      photoQueued = false;
      sampleQueued = false;
      var beforeCatalogued = state.cataloguedThisDive.length;
      M.step(state, {
        thrustX: thrustX,
        thrustY: thrustY,
        lamp: lampLevel,
        sonar: sonarHeld || input.pressed('f'),
        photo: photo,
        sample: sample
      }, dt);
      if (state.cataloguedThisDive.length > beforeCatalogued) {
        S.sfx.collect();
        particles.spawn(480, 300, { count: 26, color: '#8dffb0', speed: 130 });
        renderPanel();
      }
      if (Math.random() < 0.25) {
        particles.spawn(430 + Math.random() * 40, 285, {
          count: 1, color: 'rgba(200,240,255,0.8)', speed: 18, angle: -Math.PI / 2,
          spread: 0.5, ttl: 1.6, size: 2.4
        });
      }
      particles.step(dt);
      chartTimer -= dt;
      if (chartTimer <= 0) {
        chartTimer = 0.5;
        depthHistory.push(Math.round(state.depth));
        oxygenHistory.push(Math.round(state.oxygen));
      }
      alarmTimer -= dt;
      if ((state.stress > 0.95 || state.oxygen < 18) && alarmTimer <= 0) {
        alarmTimer = 2.4;
        S.sfx.alarm();
      }
      if (input.pressed('p')) {
        input.keys['p'] = false;
        togglePause();
      }
      refreshSide();
      if (state.status !== 'diving') endDive();
    }, function () { draw(); drawChart(); });

    renderPanel();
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
      id: 'deep-sea',
      name: 'Deep Sea Pressure',
      icon: '🛥️',
      category: 'games',
      open: openApp
    });
  }
  M.open = openApp;
})();

/* WhiskyBossPad gamesc Dream Jumper. Copyright (c) WhiskyBoss, All Rights Reserved.
   A platformer where gravity direction flips by colour zones you enter,
   paint, or switch. Levels, collectibles and dream-logic hazards included. */
(function () {
  'use strict';
  if (typeof WBP === 'undefined') { globalThis.WBP = {}; }
  var S = WBP.GamesCShared;
  var D = WBP.DreamJumperData || { LEVELS: [], HAZARDS: [], COLLECTIBLES: [], LORE: [], ACHIEVEMENTS: [], GRAVITY_ZONES: {} };
  var M = {};

  M.TILE = 32;
  M.GRAVITY = 1500; // px/s^2 at full strength
  M.MOVE_SPEED = 255;
  M.JUMP_SPEED = 560;
  M.MAX_FALL = 780;

  M.ZONE_ORDER = ['r', 'b', 'g', 'y', 'o', 'p'];
  M.zoneDef = function (code) {
    return D.GRAVITY_ZONES[code] || D.GRAVITY_ZONES.r ||
      { name: 'Red - Down', gx: 0, gy: 1, color: '#e74c3c' };
  };
  /* Gravity vector (px/s^2) for a zone code. Purple flips current gravity
     rather than fixing a direction, handled in step(). */
  M.gravityForZone = function (code) {
    var def = M.zoneDef(code);
    return { x: def.gx * M.GRAVITY, y: def.gy * M.GRAVITY };
  };
  M.levelById = function (id) {
    for (var i = 0; i < D.LEVELS.length; i++) {
      if (D.LEVELS[i].id === id) return D.LEVELS[i];
    }
    return D.LEVELS[0] || null;
  };
  M.parseLevel = function (level) {
    var solids = {};
    var zones = {};
    var stars = [];
    var hazards = [];
    var start = { x: M.TILE * 1.5, y: M.TILE * 1.5 };
    var goal = { x: M.TILE * 3, y: M.TILE * 3 };
    level.rows.forEach(function (row, ty) {
      for (var tx = 0; tx < row.length; tx++) {
        var ch = row[tx];
        var key = tx + ',' + ty;
        if (ch === '#') solids[key] = true;
        else if (ch === 'P') start = { x: (tx + 0.5) * M.TILE, y: (ty + 0.5) * M.TILE };
        else if (ch === 'G') goal = { x: (tx + 0.5) * M.TILE, y: (ty + 0.5) * M.TILE, tx: tx, ty: ty };
        else if (ch === '*') stars.push({ tx: tx, ty: ty, x: (tx + 0.5) * M.TILE, y: (ty + 0.5) * M.TILE, taken: false });
        else if (ch === '^') hazards.push({ tx: tx, ty: ty, x: (tx + 0.5) * M.TILE, y: (ty + 0.5) * M.TILE });
        else if (M.ZONE_ORDER.indexOf(ch) >= 0) zones[key] = ch;
      }
    });
    return { solids: solids, zones: zones, stars: stars, hazards: hazards, start: start, goal: goal };
  };
  M.isSolid = function (parsed, level, tx, ty) {
    if (tx < 0 || ty < 0 || tx >= level.width || ty >= level.height) return true;
    return !!parsed.solids[tx + ',' + ty];
  };
  M.zoneAt = function (state, x, y) {
    var tx = Math.floor(x / M.TILE);
    var ty = Math.floor(y / M.TILE);
    var painted = state.painted[tx + ',' + ty];
    if (painted) return painted;
    return state.parsed.zones[tx + ',' + ty] || null;
  };

  M.createState = function (level, seed) {
    level = level || D.LEVELS[0];
    var parsed = M.parseLevel(level);
    var rng = S ? S.makeRng(seed || 99) : Math.random;
    // wandering dream hazards (echo bats etc.) seeded per level
    var wanderers = [];
    var hazardCount = Math.min(6, 1 + Math.floor(D.LEVELS.indexOf(level) / 8));
    for (var i = 0; i < hazardCount; i++) {
      var def = D.HAZARDS[Math.floor(rng() * D.HAZARDS.length) % D.HAZARDS.length];
      wanderers.push({
        def: def,
        x: (4 + rng() * (level.width - 8)) * M.TILE,
        y: (3 + rng() * (level.height - 6)) * M.TILE,
        phase: rng() * Math.PI * 2,
        baseX: 0, baseY: 0
      });
      wanderers[i].baseX = wanderers[i].x;
      wanderers[i].baseY = wanderers[i].y;
    }
    return {
      level: level,
      parsed: parsed,
      rng: rng,
      time: 0,
      player: {
        x: parsed.start.x, y: parsed.start.y,
        vx: 0, vy: 0,
        w: 24, h: 30,
        grounded: false,
        facing: 1,
        coyote: 0,
        jumpBuffer: 0,
        invulnerable: 0,
        dead: false
      },
      gravityCode: 'r',
      gravity: M.gravityForZone('r'),
      painted: {},
      paintLeft: level.gravityMode === 'paint' ? 90 : 40,
      selectedColor: 'r',
      starsCollected: 0,
      deaths: 0,
      health: 3,
      checkpoint: { x: parsed.start.x, y: parsed.start.y },
      wanderers: wanderers,
      status: 'playing', // playing | won
      message: level.description,
      score: 0,
      flips: 0,
      lastZone: null
    };
  };

  function rectTiles(state, x, y, w, h) {
    var tiles = [];
    var x0 = Math.floor((x - w / 2) / M.TILE);
    var x1 = Math.floor((x + w / 2 - 0.01) / M.TILE);
    var y0 = Math.floor((y - h / 2) / M.TILE);
    var y1 = Math.floor((y + h / 2 - 0.01) / M.TILE);
    for (var ty = y0; ty <= y1; ty++) {
      for (var tx = x0; tx <= x1; tx++) tiles.push({ tx: tx, ty: ty });
    }
    return tiles;
  }
  function collides(state, x, y, w, h) {
    var tiles = rectTiles(state, x, y, w, h);
    for (var i = 0; i < tiles.length; i++) {
      if (M.isSolid(state.parsed, state.level, tiles[i].tx, tiles[i].ty)) return tiles[i];
    }
    return null;
  }
  M.collides = collides;

  /* Determine the active gravity for this frame.
     - switch mode: player-chosen colour rules everywhere
     - paint/zones mode: the zone tile under the player rules
     - purple flips the previous gravity once on entry */
  M.updateGravity = function (state, input) {
    var mode = state.level.gravityMode;
    var code = null;
    if (input && input.setGravity && M.ZONE_ORDER.indexOf(input.setGravity) >= 0) {
      state.selectedColor = input.setGravity;
      if (mode === 'switch') code = input.setGravity;
    }
    if (mode === 'switch') {
      code = code || state.selectedColor || 'r';
    } else {
      code = M.zoneAt(state, state.player.x, state.player.y) || state.gravityCode || 'r';
    }
    if (code === 'p' && state.lastZone !== 'p') {
      // purple: invert current gravity
      state.gravity = { x: -state.gravity.x || 0, y: -state.gravity.y || -M.GRAVITY };
      if (state.gravity.x === 0 && state.gravity.y === 0) {
        state.gravity = { x: 0, y: -M.GRAVITY };
      }
      state.gravityCode = 'p';
      state.flips += 1;
      state.message = '🟣 Purple flip! Gravity inverted.';
    } else if (code !== 'p') {
      var next = M.gravityForZone(code);
      if (next.x !== state.gravity.x || next.y !== state.gravity.y) {
        state.flips += 1;
        state.message = M.zoneDef(code).name + ' gravity.';
      }
      state.gravity = next;
      state.gravityCode = code;
    }
    state.lastZone = code;
    return state.gravity;
  };

  M.paintAt = function (state, tx, ty, color) {
    if (M.ZONE_ORDER.indexOf(color) < 0) return false;
    if (tx < 0 || ty < 0 || tx >= state.level.width || ty >= state.level.height) return false;
    if (M.isSolid(state.parsed, state.level, tx, ty)) return false;
    var key = tx + ',' + ty;
    if (state.painted[key] === color) return false;
    if (state.paintLeft <= 0) return false;
    state.painted[key] = color;
    state.paintLeft -= 1;
    return true;
  };
  M.erasePaint = function (state, tx, ty) {
    var key = tx + ',' + ty;
    if (state.painted[key]) {
      delete state.painted[key];
      state.paintLeft += 1;
      return true;
    }
    return false;
  };

  function respawn(state, cause) {
    state.deaths += 1;
    state.health -= 1;
    state.message = cause + ' The dream resets you… (' + Math.max(0, state.health) + ' stability left)';
    if (state.health <= 0) {
      state.health = 3;
      state.time += 15; // time penalty instead of hard game over
      state.message = cause + ' Dream collapsed! +15s penalty, stability restored.';
    }
    state.player.x = state.checkpoint.x;
    state.player.y = state.checkpoint.y;
    state.player.vx = 0;
    state.player.vy = 0;
    state.player.invulnerable = 1.6;
    state.gravityCode = 'r';
    state.gravity = M.gravityForZone('r');
    state.lastZone = null;
  }
  M.respawn = respawn;

  /* Core platformer step. input: {move:-1..1, jump:bool, setGravity, paint:{tx,ty,color}} */
  M.step = function (state, input, dt) {
    if (!state || state.status !== 'playing') return state;
    input = input || {};
    dt = Math.min(dt || 0.016, 0.033);
    state.time += dt;
    var p = state.player;
    p.invulnerable = Math.max(0, p.invulnerable - dt);

    if (input.paint) {
      M.paintAt(state, input.paint.tx, input.paint.ty, input.paint.color || state.selectedColor);
    }
    var gravity = M.updateGravity(state, input);
    var gLen = Math.sqrt(gravity.x * gravity.x + gravity.y * gravity.y) || 1;
    var gDir = { x: gravity.x / gLen, y: gravity.y / gLen };
    // "sideways" axis perpendicular to gravity, for running
    var side = { x: gDir.y, y: -gDir.x };
    var move = S ? S.clamp(input.move || 0, -1, 1) : (input.move || 0);
    if (move !== 0) p.facing = move > 0 ? 1 : -1;

    // decompose velocity into gravity-axis and side-axis components
    var vGrav = p.vx * gDir.x + p.vy * gDir.y;
    var vSide = p.vx * side.x + p.vy * side.y;

    // running: accelerate toward target side speed (snappier on ground)
    var targetSide = move * M.MOVE_SPEED;
    var accel = p.grounded ? 2600 : 1500;
    if (vSide < targetSide) vSide = Math.min(targetSide, vSide + accel * dt);
    else vSide = Math.max(targetSide, vSide - accel * dt);
    if (move === 0 && p.grounded) {
      var friction = 2400 * dt;
      vSide = Math.abs(vSide) <= friction ? 0 : vSide - Math.sign(vSide) * friction;
    }

    // gravity accelerates along its axis, capped at terminal velocity
    vGrav += gLen * dt;
    var terminal = M.MAX_FALL * (gLen / M.GRAVITY);
    if (vGrav > terminal) vGrav = terminal;

    // jumping: opposite gravity, with coyote time + input buffering
    if (p.grounded) p.coyote = 0.12;
    else p.coyote = Math.max(0, p.coyote - dt);
    if (input.jump) p.jumpBuffer = 0.12;
    else p.jumpBuffer = Math.max(0, p.jumpBuffer - dt);
    if (p.jumpBuffer > 0 && (p.grounded || p.coyote > 0)) {
      vGrav = -M.JUMP_SPEED * Math.sqrt(gLen / M.GRAVITY);
      p.grounded = false;
      p.coyote = 0;
      p.jumpBuffer = 0;
      state.justJumped = true;
    } else {
      state.justJumped = false;
    }
    // variable jump height: release early to fall sooner (only vs gravity)
    if (!input.jump && vGrav < -220) {
      vGrav += 2600 * dt;
    }

    p.vx = gDir.x * vGrav + side.x * vSide;
    p.vy = gDir.y * vGrav + side.y * vSide;

    // --- integrate with axis-separated tile collision ---
    var wasGrounded = p.grounded;
    p.grounded = false;
    // X axis
    p.x += p.vx * dt;
    var hitX = collides(state, p.x, p.y, p.w, p.h);
    if (hitX) {
      if (p.vx > 0) p.x = hitX.tx * M.TILE - p.w / 2 - 0.01;
      else if (p.vx < 0) p.x = (hitX.tx + 1) * M.TILE + p.w / 2 + 0.01;
      if (gDir.x !== 0 && Math.sign(p.vx) === Math.sign(gDir.x)) p.grounded = true;
      p.vx = 0;
    }
    // Y axis
    p.y += p.vy * dt;
    var hitY = collides(state, p.x, p.y, p.w, p.h);
    if (hitY) {
      if (p.vy > 0) p.y = hitY.ty * M.TILE - p.h / 2 - 0.01;
      else if (p.vy < 0) p.y = (hitY.ty + 1) * M.TILE + p.h / 2 + 0.01;
      if (gDir.y !== 0 && Math.sign(p.vy) === Math.sign(gDir.y)) p.grounded = true;
      p.vy = 0;
    }
    // grounded probe: solid tile just along gravity direction
    if (!p.grounded) {
      var probeX = p.x + gDir.x * 3;
      var probeY = p.y + gDir.y * 3;
      if (collides(state, probeX, probeY, p.w, p.h)) p.grounded = true;
    }
    if (p.grounded && !wasGrounded) state.justLanded = true;
    else state.justLanded = false;

    // --- stars ---
    state.parsed.stars.forEach(function (star) {
      if (star.taken) return;
      if (Math.abs(star.x - p.x) < 26 && Math.abs(star.y - p.y) < 30) {
        star.taken = true;
        state.starsCollected += 1;
        state.health = Math.min(3, state.health + 0); // stars feed score, not health
        state.message = '⭐ Lucid star ' + state.starsCollected + '/' + state.parsed.stars.length;
        state.justCollected = star;
      }
    });

    // --- static hazards ---
    if (p.invulnerable <= 0) {
      for (var i = 0; i < state.parsed.hazards.length; i++) {
        var hz = state.parsed.hazards[i];
        if (Math.abs(hz.x - p.x) < 20 && Math.abs(hz.y - p.y) < 24) {
          respawn(state, '🌵 Dream thorns!');
          break;
        }
      }
    }
    // --- wandering hazards ---
    state.wanderers.forEach(function (w) {
      w.phase += dt * (0.8 + w.def.speed * 0.4);
      if (w.def.behavior === 'patrol') {
        w.x = w.baseX + Math.sin(w.phase) * 90;
      } else if (w.def.behavior === 'orbit') {
        w.x = w.baseX + Math.cos(w.phase) * 60;
        w.y = w.baseY + Math.sin(w.phase) * 60;
      } else if (w.def.behavior === 'chase') {
        var dx = p.x - w.x;
        var dy = p.y - w.y;
        var dist = Math.sqrt(dx * dx + dy * dy) || 1;
        if (dist < 260) {
          w.x += dx / dist * 62 * dt;
          w.y += dy / dist * 62 * dt;
        } else {
          w.y = w.baseY + Math.sin(w.phase) * 30;
        }
      } else if (w.def.behavior === 'fall') {
        w.y = w.baseY + Math.abs(Math.sin(w.phase * 0.7)) * 110;
      } else {
        w.y = w.baseY + Math.sin(w.phase) * 36;
        w.x = w.baseX + Math.cos(w.phase * 0.6) * 40;
      }
      if (p.invulnerable <= 0 && Math.abs(w.x - p.x) < 24 && Math.abs(w.y - p.y) < 28) {
        respawn(state, '🦇 ' + w.def.name + ' caught you!');
      }
    });

    // --- checkpoint at halfway stars / goal ---
    var goal = state.parsed.goal;
    if (Math.abs(goal.x - p.x) < 30 && Math.abs(goal.y - p.y) < 36) {
      state.status = 'won';
      var parBonus = Math.max(0, Math.round((state.level.parTimeSec - state.time) * 12));
      state.score = Math.max(100,
        1000 + state.starsCollected * 300 + parBonus -
        state.deaths * 150 - Math.round(state.time) * 4);
      state.message = '🌙 Dream complete in ' + state.time.toFixed(1) + 's with ' +
        state.starsCollected + '/' + state.parsed.stars.length + ' stars.';
    } else {
      state.score = Math.max(0,
        state.starsCollected * 300 - state.deaths * 100 - Math.round(state.time) * 2);
    }
    return state;
  };

  M.defaultSave = function () {
    return {
      unlockedLevel: 1,
      completed: {},
      bestTimes: {},
      starsByLevel: {},
      totalStars: 0,
      achievements: {},
      ghosts: {},
      tutorialSeen: false
    };
  };
  M.recordResult = function (save, state) {
    var level = state.level;
    var index = D.LEVELS.findIndex(function (l) { return l.id === level.id; });
    if (state.status === 'won') {
      save.completed[level.id] = true;
      save.unlockedLevel = Math.max(save.unlockedLevel,
        Math.min(D.LEVELS.length, index + 2));
      if (!save.bestTimes[level.id] || state.time < save.bestTimes[level.id]) {
        save.bestTimes[level.id] = Math.round(state.time * 10) / 10;
      }
      if (state.ghostRun && state.ghostRun.points.length > 4) {
        if (!save.ghosts) save.ghosts = {};
        var prevGhost = save.ghosts[level.id];
        if (!prevGhost || state.ghostRun.time < prevGhost.time) {
          save.ghosts[level.id] = state.ghostRun;
        }
      }
      var prevStars = save.starsByLevel[level.id] || 0;
      if (state.starsCollected > prevStars) {
        save.totalStars += state.starsCollected - prevStars;
        save.starsByLevel[level.id] = state.starsCollected;
      }
    }
    var newly = [];
    if (S) {
      newly = S.checkAchievements(D.ACHIEVEMENTS, {
        levels: Object.keys(save.completed).length,
        stars: save.totalStars,
        noDeath: state.deaths === 0 && state.status === 'won' ? 999 : 0,
        value: Object.keys(save.completed).length
      }, save.achievements, null);
    }
    return newly;
  };

  /* Ghost replay: sample player positions, replay the best run. */
  M.createGhostRecorder = function (intervalSec) {
    var points = [];
    var timer = 0;
    var interval = intervalSec || 0.12;
    return {
      points: points,
      sample: function (state, dt) {
        timer -= dt;
        if (timer <= 0) {
          timer = interval;
          points.push([Math.round(state.player.x), Math.round(state.player.y)]);
          if (points.length > 4000) points.splice(0, points.length - 4000);
        }
      },
      finish: function (state) {
        return { time: Math.round(state.time * 10) / 10, points: points.slice() };
      }
    };
  };
  M.ghostPositionAt = function (ghost, timeSec, intervalSec) {
    if (!ghost || !ghost.points || !ghost.points.length) return null;
    var interval = intervalSec || 0.12;
    var idx = Math.min(ghost.points.length - 1, Math.floor(timeSec / interval));
    var point = ghost.points[idx];
    return { x: point[0], y: point[1], index: idx };
  };
  M.levelStats = function (save) {
    var completed = Object.keys(save.completed || {}).length;
    var bestTimes = Object.values(save.bestTimes || {});
    return {
      completed: completed,
      total: D.LEVELS.length,
      totalStars: save.totalStars || 0,
      maxStars: D.LEVELS.reduce(function (a, l) { return a + l.stars; }, 0),
      fastest: bestTimes.length ? Math.min.apply(null, bestTimes) : null,
      percent: D.LEVELS.length ? Math.round(100 * completed / D.LEVELS.length) : 0
    };
  };

  WBP.DreamJumper = M;

  /* ---------- UI ---------- */
  function openApp(el, ctx) {
    var save = S.loadSave(ctx, 'gamesc-dream', M.defaultSave());
    var levelIndex = 0;
    var state = M.createState(D.LEVELS[0]);
    var mode = 'menu'; // menu | playing | paused | done
    var shell = S.shell(el, {
      icon: '🌙', title: 'Dream Jumper',
      subtitle: 'Colour decides which way is down',
      theme: 'gamesc-theme-dream', width: 960, height: 600
    });
    var g = shell.ctx2d;
    var input = S.input(shell.canvas);
    var particles = S.particles(500);
    var camera = { x: 0, y: 0 };
    var paintMode = false;
    var ghostRecorder = M.createGhostRecorder(0.12);

    var timeChip = S.statChip('Time', '0.0s');
    var starChip = S.statChip('Stars', '0/0');
    var healthChip = S.statChip('Stability', '❤️❤️❤️');
    var scoreChip = S.statChip('Score', 0);
    var chipRow = S.el('div', 'gamesc-chiprow');
    [timeChip, starChip, healthChip, scoreChip].forEach(function (c) { chipRow.appendChild(c); });
    shell.side.appendChild(chipRow);
    var gravityBox = S.el('div', 'gamesc-infobox', '');
    shell.side.appendChild(gravityBox);
    var messageBox = S.el('div', 'gamesc-message', state.message);
    shell.side.appendChild(messageBox);

    shell.side.appendChild(S.el('h3', '', 'Gravity colours'));
    var colorRow = S.el('div', 'gamesc-colorrow');
    var colorBtns = {};
    M.ZONE_ORDER.forEach(function (code) {
      var def = M.zoneDef(code);
      var b = S.el('button', 'gamesc-colorbtn', code.toUpperCase());
      b.type = 'button';
      b.style.background = def.color;
      b.title = def.name;
      b.addEventListener('click', function () {
        S.ensureAudio();
        state.selectedColor = code;
        if (state.level.gravityMode === 'switch') {
          M.updateGravity(state, { setGravity: code });
          S.sfx.flip();
        }
        refreshSide();
      });
      colorBtns[code] = b;
      colorRow.appendChild(b);
    });
    shell.side.appendChild(colorRow);
    var paintBtn = S.button('🎨 Paint mode: OFF', '', function () {
      paintMode = !paintMode;
      paintBtn.textContent = '🎨 Paint mode: ' + (paintMode ? 'ON (drag on world)' : 'OFF');
      paintBtn.classList.toggle('active', paintMode);
    });
    var pauseBtn = S.button('⏸ Pause', '', function () { togglePause(); });
    var restartBtn = S.button('↺ Restart dream', '', function () { startLevel(levelIndex); });
    var controls = S.el('div', 'gamesc-controls');
    [paintBtn, pauseBtn, restartBtn].forEach(function (b) { controls.appendChild(b); });
    shell.side.appendChild(controls);

    var pad = S.touchPad({ left: '◀', jump: '⬆ Jump', right: '▶' });
    shell.side.appendChild(pad);
    shell.side.appendChild(S.el('p', 'gamesc-hint',
      'Keys: A/D or ←/→ run (relative to gravity) · Space/W jump · ' +
      '1–6 choose colour · F paint mode · P pause. ' +
      '🔴 down 🔵 up 🟢 left 🟡 right 🟠 floaty 🟣 flip'));

    var loreBox = S.el('div', 'gamesc-infobox', '');
    shell.side.appendChild(loreBox);
    shell.side.appendChild(S.el('h3', '', 'Dreams'));
    var levelList = S.el('div', 'gamesc-scrollpanel');
    shell.side.appendChild(levelList);

    function renderLevels() {
      levelList.innerHTML = '';
      D.LEVELS.forEach(function (level, i) {
        var unlocked = i < save.unlockedLevel;
        var row = S.el('button', 'gamesc-itemrow' + (i === levelIndex ? ' known' : ''));
        row.type = 'button';
        row.disabled = !unlocked;
        row.appendChild(S.el('span', 'gamesc-itemicon',
          save.completed[level.id] ? '🌟' : unlocked ? '🌙' : '🔒'));
        row.appendChild(S.el('span', 'gamesc-itemname', (i + 1) + '. ' + level.name));
        row.appendChild(S.el('span', 'gamesc-listmeta',
          level.gravityMode + ' · ⭐' + (save.starsByLevel[level.id] || 0) + '/' + level.stars +
          (save.bestTimes[level.id] ? ' · ' + save.bestTimes[level.id] + 's' : '')));
        row.addEventListener('click', function () { startLevel(i); });
        levelList.appendChild(row);
      });
    }
    function persist() { S.saveSave(ctx, 'gamesc-dream', save); }
    function refreshSide() {
      S.setChip(timeChip, state.time.toFixed(1) + 's');
      S.setChip(starChip, state.starsCollected + '/' + state.parsed.stars.length);
      S.setChip(healthChip, '❤️'.repeat(Math.max(0, state.health)) + '🖤'.repeat(Math.max(0, 3 - state.health)));
      S.setChip(scoreChip, state.score);
      var def = M.zoneDef(state.gravityCode);
      gravityBox.textContent = 'Gravity: ' + def.name + ' · mode: ' + state.level.gravityMode +
        ' · paint left: ' + state.paintLeft + ' · flips: ' + state.flips +
        ' · deaths: ' + state.deaths;
      gravityBox.style.borderColor = def.color;
      messageBox.textContent = state.message;
      M.ZONE_ORDER.forEach(function (code) {
        colorBtns[code].classList.toggle('active',
          code === state.selectedColor || code === state.gravityCode);
      });
      var lore = D.LORE[levelIndex % Math.max(1, D.LORE.length)];
      loreBox.textContent = lore ? '📖 ' + lore.title + ' — ' + lore.text : '';
    }
    function startLevel(index) {
      levelIndex = S.clamp(index, 0, D.LEVELS.length - 1);
      state = M.createState(D.LEVELS[levelIndex]);
      ghostRecorder = M.createGhostRecorder(0.12);
      mode = 'playing';
      paintMode = state.level.gravityMode === 'paint';
      paintBtn.textContent = '🎨 Paint mode: ' + (paintMode ? 'ON (drag on world)' : 'OFF');
      paintBtn.classList.toggle('active', paintMode);
      shell.hideOverlay();
      particles.clear();
      camera.x = state.player.x - 480;
      camera.y = state.player.y - 300;
      renderLevels();
      refreshSide();
      shell.canvas.focus && shell.canvas.focus();
    }
    function endLevel() {
      mode = 'done';
      state.ghostRun = ghostRecorder.finish(state);
      var newly = M.recordResult(save, state);
      persist();
      S.sfx.success();
      particles.spawn(480, 300, { count: 70, color: '#ffd166', speed: 240, ttl: 1.4 });
      S.notify(ctx, 'Dream Jumper', state.message + ' Score ' + state.score + '.');
      var lines = [
        state.message,
        'Stars ' + state.starsCollected + '/' + state.parsed.stars.length +
          ' · deaths ' + state.deaths + ' · gravity flips ' + state.flips +
          ' · par ' + state.level.parTimeSec + 's',
        'Score ' + state.score + ' · total stars ' + save.totalStars
      ];
      if (newly.length) {
        lines.push('Achievements: ' + newly.map(function (a) { return a.name; }).join(', '));
      }
      var buttons = [{ label: '↺ Replay', fn: function () { startLevel(levelIndex); } }];
      if (levelIndex + 1 < D.LEVELS.length) {
        buttons.unshift({ label: '▶ Next dream', fn: function () { startLevel(levelIndex + 1); } });
      }
      buttons.push({ label: 'Menu', fn: showMenu });
      shell.showOverlay(S.menuPanel('🌙 Dream complete', lines, buttons));
      renderLevels();
      refreshSide();
    }
    function togglePause() {
      if (mode === 'playing') {
        mode = 'paused';
        shell.showOverlay(S.menuPanel('⏸ Paused', ['The dream holds still.'], [
          { label: 'Resume', fn: function () { mode = 'playing'; shell.hideOverlay(); } },
          { label: 'Restart dream', fn: function () { startLevel(levelIndex); } },
          { label: 'Menu', fn: showMenu }
        ]));
      } else if (mode === 'paused') {
        mode = 'playing';
        shell.hideOverlay();
      }
    }
    function showMenu() {
      mode = 'menu';
      shell.showOverlay(S.menuPanel('🌙 Dream Jumper', [
        'In this dream, colour decides which way is down.',
        'Run through blue to fall up, paint green to fall left,',
        'or switch gravity yourself — reach the door, grab the lucid stars.',
        M.levelStats(save).completed + '/' + D.LEVELS.length + ' dreams complete · ⭐ ' +
          M.levelStats(save).totalStars + '/' + M.levelStats(save).maxStars +
          (M.levelStats(save).fastest ? ' · fastest ' + M.levelStats(save).fastest + 's' : '')
      ], [
        { label: '▶ Play dream ' + (levelIndex + 1), fn: function () { startLevel(levelIndex); } },
        { label: 'How to play', fn: showTutorial }
      ]));
    }
    function showTutorial() {
      shell.showOverlay(S.tutorialPanel('How to play — Dream Jumper', [
        'Run with A/D or ←/→ and jump with Space. Movement is relative to gravity: if gravity pulls left, you run on walls.',
        '🔴 Red = down · 🔵 Blue = up · 🟢 Green = left · 🟡 Yellow = right · 🟠 Orange = floaty · 🟣 Purple = flip.',
        'Zone dreams: stepping into a coloured region changes gravity.',
        'Paint dreams: choose a colour, enable paint mode, drag on the world to paint gravity tiles (limited paint).',
        'Switch dreams: press 1–6 or tap a colour to set gravity anywhere, any time.',
        'Collect ⭐ lucid stars, avoid 🌵 thorns and wandering nightmare creatures, reach the 🚪 door.',
        'Falling into hazards costs stability; losing all three adds a 15-second penalty.'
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
    var themePalettes = [
      ['#1b2a5e', '#3a4a8f'], ['#3e2a5e', '#6a4a8f'], ['#123a3a', '#1f6a6a'],
      ['#5e2a3a', '#8f4a5a'], ['#2a4a1e', '#4a7a34'], ['#4a3a12', '#7a5f1f']
    ];
    function draw() {
      var palette = themePalettes[levelIndex % themePalettes.length];
      var grad = g.createLinearGradient(0, 0, 0, 600);
      grad.addColorStop(0, palette[0]);
      grad.addColorStop(1, palette[1]);
      g.fillStyle = grad;
      g.fillRect(0, 0, 960, 600);
      // dream stars / clouds (parallax)
      g.fillStyle = 'rgba(255,255,255,0.8)';
      for (var i = 0; i < 80; i++) {
        var sx = (i * 149 - camera.x * 0.25) % 960;
        if (sx < 0) sx += 960;
        var sy = (i * 83 - camera.y * 0.15) % 600;
        if (sy < 0) sy += 600;
        g.globalAlpha = 0.35 + (i % 5) * 0.12;
        g.fillRect(sx, sy, 2.4, 2.4);
      }
      g.globalAlpha = 1;
      g.fillStyle = 'rgba(255,255,255,0.10)';
      for (var c = 0; c < 7; c++) {
        var cx = (c * 271 - camera.x * 0.4) % 1100;
        if (cx < -140) cx += 1100;
        var cy = 70 + (c * 97) % 420;
        g.beginPath();
        g.ellipse(cx, cy, 86, 26, 0, 0, Math.PI * 2);
        g.ellipse(cx + 52, cy + 8, 62, 20, 0, 0, Math.PI * 2);
        g.fill();
      }
      g.save();
      g.translate(-Math.round(camera.x), -Math.round(camera.y));
      var level = state.level;
      var tx0 = Math.max(0, Math.floor(camera.x / M.TILE) - 1);
      var tx1 = Math.min(level.width - 1, Math.ceil((camera.x + 960) / M.TILE) + 1);
      var ty0 = Math.max(0, Math.floor(camera.y / M.TILE) - 1);
      var ty1 = Math.min(level.height - 1, Math.ceil((camera.y + 600) / M.TILE) + 1);
      // gravity zones + paint
      for (var ty = ty0; ty <= ty1; ty++) {
        for (var tx = tx0; tx <= tx1; tx++) {
          var key = tx + ',' + ty;
          var zone = state.painted[key] || state.parsed.zones[key];
          if (zone) {
            g.fillStyle = M.zoneDef(zone).color + (state.painted[key] ? '55' : '38');
            g.fillRect(tx * M.TILE, ty * M.TILE, M.TILE, M.TILE);
            // gravity arrow glyphs
            var def = M.zoneDef(zone);
            if ((tx + ty) % 2 === 0) {
              g.fillStyle = M.zoneDef(zone).color + 'aa';
              var ax = tx * M.TILE + 16;
              var ay = ty * M.TILE + 16;
              g.beginPath();
              g.moveTo(ax + def.gx * 8, ay + def.gy * 8);
              g.lineTo(ax - def.gy * 5 - def.gx * 5, ay - def.gx * 5 - def.gy * 5);
              g.lineTo(ax + def.gy * 5 - def.gx * 5, ay + def.gx * 5 - def.gy * 5);
              g.closePath();
              g.fill();
            }
          }
        }
      }
      // solids
      for (var sy2 = ty0; sy2 <= ty1; sy2++) {
        for (var sx2 = tx0; sx2 <= tx1; sx2++) {
          if (!state.parsed.solids[sx2 + ',' + sy2]) continue;
          var x = sx2 * M.TILE;
          var y = sy2 * M.TILE;
          g.fillStyle = '#2c2440';
          g.fillRect(x, y, M.TILE, M.TILE);
          g.fillStyle = '#4a3d6e';
          g.fillRect(x, y, M.TILE, 7);
          g.fillStyle = 'rgba(255,255,255,0.14)';
          g.fillRect(x + 3, y + 11, 9, 4);
          g.fillRect(x + 19, y + 21, 8, 4);
        }
      }
      // hazards
      state.parsed.hazards.forEach(function (hz) {
        g.fillStyle = '#c0392b';
        for (var s = -1; s <= 1; s++) {
          g.beginPath();
          g.moveTo(hz.x + s * 11 - 6, hz.y + 14);
          g.lineTo(hz.x + s * 11, hz.y - 13);
          g.lineTo(hz.x + s * 11 + 6, hz.y + 14);
          g.closePath();
          g.fill();
        }
      });
      // stars
      state.parsed.stars.forEach(function (star) {
        if (star.taken) return;
        var bob = Math.sin(Date.now() * 0.004 + star.tx) * 4;
        S.text(g, '⭐', star.x, star.y + bob, 24, '#ffd166', 'center');
      });
      // goal door
      var goal = state.parsed.goal;
      var glow = 0.55 + Math.sin(Date.now() * 0.005) * 0.25;
      g.fillStyle = 'rgba(255,209,102,' + glow * 0.35 + ')';
      g.beginPath();
      g.arc(goal.x, goal.y, 44, 0, Math.PI * 2);
      g.fill();
      S.text(g, '🚪', goal.x, goal.y, 42, '#fff', 'center');
      // wanderers
      state.wanderers.forEach(function (w) {
        var flap = Math.sin(w.phase * 6) * 6;
        g.fillStyle = '#1a1226';
        g.beginPath();
        g.ellipse(w.x, w.y, 15, 11, 0, 0, Math.PI * 2);
        g.fill();
        g.beginPath();
        g.moveTo(w.x - 8, w.y);
        g.lineTo(w.x - 30, w.y - 12 - flap);
        g.lineTo(w.x - 24, w.y + 6);
        g.closePath();
        g.moveTo(w.x + 8, w.y);
        g.lineTo(w.x + 30, w.y - 12 - flap);
        g.lineTo(w.x + 24, w.y + 6);
        g.closePath();
        g.fill();
        g.fillStyle = '#ff5252';
        g.beginPath();
        g.arc(w.x - 5, w.y - 2, 2.6, 0, Math.PI * 2);
        g.arc(w.x + 5, w.y - 2, 2.6, 0, Math.PI * 2);
        g.fill();
      });
      // best-run ghost
      var ghost = save.ghosts && save.ghosts[state.level.id];
      if (ghost && mode === 'playing') {
        var gp = M.ghostPositionAt(ghost, state.time, 0.12);
        if (gp) {
          g.globalAlpha = 0.4;
          S.text(g, '👻', gp.x, gp.y, 30, '#fff', 'center');
          g.globalAlpha = 1;
        }
      }
      drawPlayer();
      g.restore();
      particles.draw(g);
      // HUD
      g.fillStyle = 'rgba(10,6,28,0.6)';
      g.fillRect(0, 0, 960, 42);
      S.text(g, '🌙 ' + state.level.name, 16, 21, 16, '#fff', 'left', '800');
      S.text(g, '⏱ ' + state.time.toFixed(1) + 's', 420, 21, 15, '#fff');
      S.text(g, '⭐ ' + state.starsCollected + '/' + state.parsed.stars.length, 540, 21, 15, '#ffd166');
      var def2 = M.zoneDef(state.gravityCode);
      g.fillStyle = def2.color;
      g.beginPath();
      g.arc(680, 21, 9, 0, Math.PI * 2);
      g.fill();
      S.text(g, def2.name, 698, 21, 14, '#fff');
      if (paintMode) {
        S.text(g, '🎨 paint ' + state.paintLeft, 944, 21, 14, '#8dffb0', 'right');
      }
    }
    function drawPlayer() {
      var p = state.player;
      if (p.invulnerable > 0 && Math.floor(Date.now() / 110) % 2 === 0) {
        g.globalAlpha = 0.35;
      }
      // orient the sleeper toward gravity: "up" is opposite gravity
      var angle = Math.atan2(state.gravity.y, state.gravity.x) - Math.PI / 2;
      g.save();
      g.translate(p.x, p.y);
      g.rotate(angle);
      g.scale(p.facing, 1);
      // pyjama body
      g.fillStyle = '#7e9ff2';
      S.roundRect(g, -11, -4, 22, 19, 8);
      g.fill();
      g.fillStyle = '#ffd9b3';
      g.beginPath();
      g.arc(0, -11, 10, 0, Math.PI * 2);
      g.fill();
      // night cap
      g.fillStyle = '#5a4a9e';
      g.beginPath();
      g.moveTo(-10, -15);
      g.quadraticCurveTo(2, -30, 16, -20);
      g.quadraticCurveTo(4, -17, 10, -12);
      g.lineTo(-10, -12);
      g.closePath();
      g.fill();
      g.fillStyle = '#fff';
      g.beginPath();
      g.arc(16, -20, 4, 0, Math.PI * 2);
      g.fill();
      // eye + scarf
      g.fillStyle = '#26304a';
      g.beginPath();
      g.arc(4, -11, 2, 0, Math.PI * 2);
      g.fill();
      g.fillStyle = '#ff8a65';
      var flutter = Math.sin(Date.now() * 0.012) * 4;
      g.beginPath();
      g.moveTo(-8, -2);
      g.lineTo(-24, 2 + flutter);
      g.lineTo(-22, 9 + flutter);
      g.lineTo(-8, 6);
      g.closePath();
      g.fill();
      // feet
      g.fillStyle = '#4a3d6e';
      var step = p.grounded && Math.abs(p.vx) + Math.abs(p.vy) > 30
        ? Math.sin(Date.now() * 0.02) * 5 : 0;
      g.fillRect(-10 + step, 14, 8, 5);
      g.fillRect(3 - step, 14, 8, 5);
      g.restore();
      g.globalAlpha = 1;
    }

    var loop = S.loop(function (dt) {
      particles.step(dt);
      if (input.pressed('p')) { input.keys['p'] = false; togglePause(); }
      if (input.pressed('f')) { input.keys['f'] = false; paintBtn.click(); }
      M.ZONE_ORDER.forEach(function (code, i) {
        if (input.pressed(String(i + 1))) {
          state.selectedColor = code;
          if (state.level.gravityMode === 'switch') S.sfx.flip();
        }
      });
      if (mode !== 'playing') return;
      var axis = input.axis();
      var padAxis = pad.axis();
      var move = S.clamp(axis.x + padAxis.x, -1, 1);
      // in sideways gravity, W/S also run along the wall
      if (Math.abs(state.gravity.x) > Math.abs(state.gravity.y)) {
        move = S.clamp(move + axis.y * Math.sign(state.gravity.x || 1), -1, 1);
      }
      var jump = input.pressed(' ') || input.pressed('w') ||
        input.pressed('arrowup') || pad.isHeld('jump');
      var stepInput = { move: move, jump: jump };
      if (state.level.gravityMode === 'switch') {
        stepInput.setGravity = state.selectedColor;
      }
      if (paintMode && input.pointer.down) {
        var tx = Math.floor((input.pointer.x + camera.x) / M.TILE);
        var ty = Math.floor((input.pointer.y + camera.y) / M.TILE);
        if (M.paintAt(state, tx, ty, state.selectedColor)) {
          S.sfx.paint();
          particles.spawn(input.pointer.x, input.pointer.y, {
            count: 5, color: M.zoneDef(state.selectedColor).color, speed: 55, ttl: 0.45
          });
        }
      }
      ghostRecorder.sample(state, dt);
      var starsBefore = state.starsCollected;
      var deathsBefore = state.deaths;
      M.step(state, stepInput, dt);
      if (state.justJumped) {
        S.sfx.jump();
        particles.spawn(state.player.x - camera.x, state.player.y - camera.y + 14, {
          count: 8, color: 'rgba(255,255,255,0.8)', speed: 70, ttl: 0.4
        });
      }
      if (state.starsCollected > starsBefore) {
        S.sfx.collect();
        particles.spawn(state.player.x - camera.x, state.player.y - camera.y, {
          count: 26, color: '#ffd166', speed: 150
        });
      }
      if (state.deaths > deathsBefore) {
        S.sfx.fail();
        particles.spawn(480, 300, { count: 30, color: '#ff8a80', speed: 170 });
      }
      // camera follow with lookahead toward gravity
      var targetX = state.player.x - 480 + state.gravity.x * 0.05;
      var targetY = state.player.y - 300 + state.gravity.y * 0.05;
      var maxCamX = Math.max(0, state.level.width * M.TILE - 960);
      var maxCamY = Math.max(0, state.level.height * M.TILE - 600);
      camera.x += (S.clamp(targetX, 0, maxCamX) - camera.x) * Math.min(1, dt * 6);
      camera.y += (S.clamp(targetY, 0, maxCamY) - camera.y) * Math.min(1, dt * 6);
      refreshSide();
      if (state.status === 'won') endLevel();
    }, draw);

    renderLevels();
    refreshSide();
    camera.x = state.player.x - 480;
    camera.y = state.player.y - 300;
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
      id: 'dream-jumper',
      name: 'Dream Jumper',
      icon: '🌙',
      category: 'games',
      open: openApp
    });
  }
  M.open = openApp;
})();

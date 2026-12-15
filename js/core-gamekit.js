/* WhiskyBossPad — core-gamekit.js
   Shared game utilities: loop, particles, tilemap, A*, input, saves, achievements.
   Copyright © 2026 WhiskyBoss. All Rights Reserved.
   Fingerprint: WHISKYBOSSPAD-1003-152369230D615122 */
'use strict';

(function (global) {
  var WBP = global.WBP || (global.WBP = {});
  var U = WBP.Utils;
  var Kit = WBP.GameKit = {};

  /* ---------- vectors ---------- */
  Kit.vec = function (x, y) { return { x: x || 0, y: y || 0 }; };
  Kit.vecAdd = function (a, b) { return { x: a.x + b.x, y: a.y + b.y }; };
  Kit.vecSub = function (a, b) { return { x: a.x - b.x, y: a.y - b.y }; };
  Kit.vecScale = function (a, s) { return { x: a.x * s, y: a.y * s }; };
  Kit.vecLength = function (a) { return Math.sqrt(a.x * a.x + a.y * a.y); };
  Kit.vecNormalize = function (a) {
    var len = Kit.vecLength(a) || 1;
    return { x: a.x / len, y: a.y / len };
  };
  Kit.vecDot = function (a, b) { return a.x * b.x + a.y * b.y; };
  Kit.vecDistance = function (a, b) { return Kit.vecLength(Kit.vecSub(a, b)); };
  Kit.vecAngle = function (a) { return Math.atan2(a.y, a.x); };
  Kit.vecFromAngle = function (angle, length) {
    return { x: Math.cos(angle) * length, y: Math.sin(angle) * length };
  };
  Kit.vecRotate = function (a, angle) {
    var cos = Math.cos(angle), sin = Math.sin(angle);
    return { x: a.x * cos - a.y * sin, y: a.x * sin + a.y * cos };
  };
  Kit.vecLerp = function (a, b, t) {
    return { x: U.lerp(a.x, b.x, t), y: U.lerp(a.y, b.y, t) };
  };

  /* ---------- collision ---------- */
  Kit.circleCircle = function (a, b) {
    return Kit.vecDistance(a, b) < a.r + b.r;
  };
  Kit.rectRect = function (a, b) {
    return a.x < b.x + b.w && a.x + a.w > b.x &&
      a.y < b.y + b.h && a.y + a.h > b.y;
  };
  Kit.pointInRect = function (p, r) {
    return p.x >= r.x && p.x <= r.x + r.w && p.y >= r.y && p.y <= r.y + r.h;
  };
  Kit.pointInCircle = function (p, c) {
    return Kit.vecDistance(p, c) <= c.r;
  };
  Kit.circleRect = function (circle, rect) {
    var closestX = U.clamp(circle.x, rect.x, rect.x + rect.w);
    var closestY = U.clamp(circle.y, rect.y, rect.y + rect.h);
    var dx = circle.x - closestX, dy = circle.y - closestY;
    return dx * dx + dy * dy < circle.r * circle.r;
  };
  Kit.segmentIntersect = function (p1, p2, p3, p4) {
    function cross(o, a, b) {
      return (a.x - o.x) * (b.y - o.y) - (a.y - o.y) * (b.x - o.x);
    }
    var d1 = cross(p3, p4, p1), d2 = cross(p3, p4, p2);
    var d3 = cross(p1, p2, p3), d4 = cross(p1, p2, p4);
    return ((d1 > 0 && d2 < 0) || (d1 < 0 && d2 > 0)) &&
      ((d3 > 0 && d4 < 0) || (d3 < 0 && d4 > 0));
  };

  /* ---------- game loop ---------- */
  Kit.createLoop = function (update, render, options) {
    options = options || {};
    var running = false, last = 0, rafId = null, accumulator = 0;
    var stepMs = 1000 / (options.fps || 60);
    var stats = { frames: 0, updates: 0, fps: 0, frameMs: 0 };
    function frame(timestamp) {
      if (!running) return;
      if (!last) last = timestamp;
      var delta = Math.min(250, timestamp - last);
      last = timestamp;
      stats.frameMs = delta;
      stats.fps = delta > 0 ? Math.round(1000 / delta) : 0;
      if (options.fixedStep) {
        accumulator += delta;
        while (accumulator >= stepMs) {
          update(stepMs / 1000);
          stats.updates++;
          accumulator -= stepMs;
        }
      } else {
        update(delta / 1000);
        stats.updates++;
      }
      if (render) render(delta / 1000);
      stats.frames++;
      rafId = requestFrame(frame);
    }
    function requestFrame(fn) {
      if (typeof requestAnimationFrame !== 'undefined') return requestAnimationFrame(fn);
      return setTimeout(function () { fn(Date.now()); }, 16);
    }
    return {
      start: function () {
        if (running) return;
        running = true;
        last = 0;
        rafId = requestFrame(frame);
      },
      stop: function () {
        running = false;
        if (rafId !== null && typeof cancelAnimationFrame !== 'undefined') {
          cancelAnimationFrame(rafId);
        }
        if (rafId !== null) clearTimeout(rafId);
        rafId = null;
      },
      isRunning: function () { return running; },
      stats: stats,
      stepOnce: function (dt) {
        update(dt || stepMs / 1000);
        if (render) render(dt || stepMs / 1000);
        stats.frames++;
        stats.updates++;
      }
    };
  };

  /* ---------- particles ---------- */
  Kit.createParticles = function (options) {
    options = options || {};
    var particles = [];
    var rand = WBP.rng(options.seed || 'particles');
    return {
      emit: function (x, y, count, overrides) {
        overrides = overrides || {};
        for (var i = 0; i < count; i++) {
          var angle = overrides.angle !== undefined
            ? overrides.angle + rand.float(-0.5, 0.5)
            : rand.float(0, Math.PI * 2);
          var speed = rand.float(overrides.minSpeed || 20, overrides.maxSpeed || 160);
          particles.push({
            x: x, y: y,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            life: 0,
            ttl: rand.float(overrides.minTtl || 0.4, overrides.maxTtl || 1.2),
            size: rand.float(overrides.minSize || 2, overrides.maxSize || 5),
            color: overrides.color || options.color || '#ffd60a',
            gravity: overrides.gravity !== undefined ? overrides.gravity : (options.gravity || 0),
            drag: overrides.drag !== undefined ? overrides.drag : 0.98
          });
        }
        return particles.length;
      },
      update: function (dt) {
        particles = particles.filter(function (p) {
          p.life += dt;
          if (p.life >= p.ttl) return false;
          p.vy += p.gravity * dt;
          p.vx *= Math.pow(p.drag, dt * 60);
          p.vy *= Math.pow(p.drag, dt * 60);
          p.x += p.vx * dt;
          p.y += p.vy * dt;
          return true;
        });
        return particles.length;
      },
      draw: function (ctx) {
        particles.forEach(function (p) {
          var alpha = 1 - p.life / p.ttl;
          ctx.save();
          ctx.globalAlpha = alpha;
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size * alpha + 0.5, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        });
      },
      count: function () { return particles.length; },
      clear: function () { particles = []; },
      all: function () { return particles.slice(); }
    };
  };

  /* ---------- tilemap + A* pathfinding ---------- */
  Kit.createTilemap = function (rows, tileSize) {
    return {
      rows: rows, tileSize: tileSize || 32,
      width: rows[0] ? rows[0].length : 0, height: rows.length,
      tileAt: function (tx, ty) {
        if (ty < 0 || ty >= rows.length) return '#';
        var row = rows[ty];
        if (tx < 0 || tx >= row.length) return '#';
        return typeof row === 'string' ? row.charAt(tx) : row[tx];
      },
      isSolid: function (tx, ty, solidTiles) {
        var tile = this.tileAt(tx, ty);
        return (solidTiles || '#').indexOf(tile) >= 0;
      },
      worldToTile: function (x, y) {
        return { x: Math.floor(x / this.tileSize), y: Math.floor(y / this.tileSize) };
      },
      tileToWorld: function (tx, ty) {
        return { x: tx * this.tileSize, y: ty * this.tileSize };
      },
      findTiles: function (symbol) {
        var out = [];
        for (var y = 0; y < this.height; y++) {
          for (var x = 0; x < this.width; x++) {
            if (this.tileAt(x, y) === symbol) out.push({ x: x, y: y });
          }
        }
        return out;
      }
    };
  };
  Kit.findPath = function (grid, start, goal, options) {
    options = options || {};
    var height = grid.length;
    var width = height ? grid[0].length : 0;
    function isWall(x, y) {
      if (x < 0 || y < 0 || x >= width || y >= height) return true;
      var cell = typeof grid[y] === 'string' ? grid[y].charAt(x) : grid[y][x];
      return cell === '#' || cell === 1 || cell === true;
    }
    if (isWall(goal.x, goal.y)) return null;
    function key(x, y) { return x + ',' + y; }
    function heuristic(x, y) {
      return Math.abs(x - goal.x) + Math.abs(y - goal.y);
    }
    var open = [{ x: start.x, y: start.y, g: 0, f: heuristic(start.x, start.y), parent: null }];
    var visited = {};
    var dirs = options.diagonal
      ? [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]]
      : [[1, 0], [-1, 0], [0, 1], [0, -1]];
    while (open.length) {
      open.sort(function (a, b) { return a.f - b.f; });
      var current = open.shift();
      var ck = key(current.x, current.y);
      if (visited[ck]) continue;
      visited[ck] = true;
      if (current.x === goal.x && current.y === goal.y) {
        var path = [], node = current;
        while (node) {
          path.unshift({ x: node.x, y: node.y });
          node = node.parent;
        }
        return path;
      }
      for (var i = 0; i < dirs.length; i++) {
        var nx = current.x + dirs[i][0], ny = current.y + dirs[i][1];
        if (isWall(nx, ny) || visited[key(nx, ny)]) continue;
        var cost = dirs[i][0] !== 0 && dirs[i][1] !== 0 ? 1.414 : 1;
        open.push({
          x: nx, y: ny, g: current.g + cost,
          f: current.g + cost + heuristic(nx, ny), parent: current
        });
      }
    }
    return null;
  };
  Kit.floodFill = function (grid, start, target, replacement) {
    var rows = grid.map(function (row) {
      return typeof row === 'string' ? row.split('') : row.slice();
    });
    var original = rows[start.y][start.x];
    if (original === replacement) return rows;
    var stack = [start], seen = {};
    while (stack.length) {
      var cell = stack.pop();
      var k = cell.x + ',' + cell.y;
      if (seen[k]) continue;
      seen[k] = true;
      if (cell.y < 0 || cell.y >= rows.length) continue;
      if (cell.x < 0 || cell.x >= rows[cell.y].length) continue;
      if (rows[cell.y][cell.x] !== original) continue;
      if (target !== undefined && original !== target) continue;
      rows[cell.y][cell.x] = replacement;
      stack.push({ x: cell.x + 1, y: cell.y }, { x: cell.x - 1, y: cell.y },
        { x: cell.x, y: cell.y + 1 }, { x: cell.x, y: cell.y - 1 });
    }
    return rows;
  };

  /* ---------- input ---------- */
  Kit.createInput = function (element) {
    var keys = {}, pressed = {}, pointer = { x: 0, y: 0, down: false };
    var cleanups = [];
    function listen(target, event, fn) {
      if (target && target.addEventListener) {
        target.addEventListener(event, fn);
        cleanups.push(function () {
          if (target.removeEventListener) target.removeEventListener(event, fn);
        });
      }
    }
    if (typeof document !== 'undefined') {
      listen(document, 'keydown', function (e) {
        var key = String(e.key || '').toLowerCase();
        if (!keys[key]) pressed[key] = true;
        keys[key] = true;
      });
      listen(document, 'keyup', function (e) {
        keys[String(e.key || '').toLowerCase()] = false;
      });
    }
    if (element) {
      listen(element, 'pointermove', function (e) {
        var rect = element.getBoundingClientRect
          ? element.getBoundingClientRect() : { left: 0, top: 0 };
        pointer.x = e.clientX - rect.left;
        pointer.y = e.clientY - rect.top;
      });
      listen(element, 'pointerdown', function () { pointer.down = true; });
      listen(element, 'pointerup', function () { pointer.down = false; });
    }
    return {
      isDown: function (key) { return !!keys[String(key).toLowerCase()]; },
      wasPressed: function (key) {
        var k = String(key).toLowerCase();
        var value = !!pressed[k];
        pressed[k] = false;
        return value;
      },
      axis: function () {
        return {
          x: (keys.arrowright || keys.d ? 1 : 0) - (keys.arrowleft || keys.a ? 1 : 0),
          y: (keys.arrowdown || keys.s ? 1 : 0) - (keys.arrowup || keys.w ? 1 : 0)
        };
      },
      pointer: pointer,
      destroy: function () { cleanups.forEach(function (fn) { fn(); }); }
    };
  };

  /* ---------- saves / achievements / leaderboard (local) ---------- */
  Kit.saveSlot = function (gameId, slot, data) {
    var saves = WBP.storage.get('game-saves', {});
    if (!saves[gameId]) saves[gameId] = {};
    saves[gameId][slot] = { data: data, time: Date.now() };
    WBP.storage.set('game-saves', saves);
    return true;
  };
  Kit.loadSlot = function (gameId, slot) {
    var saves = WBP.storage.get('game-saves', {});
    var entry = saves[gameId] && saves[gameId][slot];
    return entry ? entry.data : null;
  };
  Kit.listSlots = function (gameId) {
    var saves = WBP.storage.get('game-saves', {});
    var slots = saves[gameId] || {};
    return Object.keys(slots).map(function (slot) {
      return { slot: slot, time: slots[slot].time };
    });
  };
  Kit.deleteSlot = function (gameId, slot) {
    var saves = WBP.storage.get('game-saves', {});
    if (saves[gameId]) delete saves[gameId][slot];
    WBP.storage.set('game-saves', saves);
  };
  Kit.unlockAchievement = function (gameId, achievement) {
    var all = WBP.storage.get('achievements', {});
    if (!all[gameId]) all[gameId] = {};
    if (all[gameId][achievement.id]) return false;
    all[gameId][achievement.id] = {
      name: achievement.name, description: achievement.description || '',
      time: Date.now()
    };
    WBP.storage.set('achievements', all);
    WBP.notify('成就解鎖 🏆', achievement.name, { appId: gameId });
    return true;
  };
  Kit.achievements = function (gameId) {
    var all = WBP.storage.get('achievements', {});
    return all[gameId] || {};
  };
  Kit.submitScore = function (gameId, name, score) {
    var boards = WBP.storage.get('leaderboards', {});
    if (!boards[gameId]) boards[gameId] = [];
    boards[gameId].push({ name: name || '玩家', score: score, time: Date.now() });
    boards[gameId].sort(function (a, b) { return b.score - a.score; });
    boards[gameId] = boards[gameId].slice(0, 20);
    WBP.storage.set('leaderboards', boards);
    return boards[gameId];
  };
  Kit.leaderboard = function (gameId) {
    return WBP.storage.get('leaderboards', {})[gameId] || [];
  };
  Kit.bestScore = function (gameId) {
    var board = Kit.leaderboard(gameId);
    return board.length ? board[0].score : 0;
  };

  /* ---------- camera + screen shake ---------- */
  Kit.createCamera = function (options) {
    options = options || {};
    var camera = {
      x: 0, y: 0, zoom: options.zoom || 1, shakeTime: 0, shakePower: 0,
      follow: function (target, viewportW, viewportH, smoothing) {
        var desiredX = target.x - viewportW / (2 * camera.zoom);
        var desiredY = target.y - viewportH / (2 * camera.zoom);
        var t = smoothing === undefined ? 0.12 : smoothing;
        camera.x = U.lerp(camera.x, desiredX, t);
        camera.y = U.lerp(camera.y, desiredY, t);
      },
      shake: function (power, duration) {
        camera.shakePower = power || 8;
        camera.shakeTime = duration || 0.35;
      },
      update: function (dt) {
        if (camera.shakeTime > 0) camera.shakeTime -= dt;
      },
      offset: function () {
        if (camera.shakeTime <= 0) return { x: 0, y: 0 };
        var magnitude = camera.shakePower * camera.shakeTime;
        return {
          x: (Math.random() * 2 - 1) * magnitude,
          y: (Math.random() * 2 - 1) * magnitude
        };
      },
      apply: function (ctx, viewportW, viewportH) {
        var shake = camera.offset();
        ctx.translate(viewportW / 2, viewportH / 2);
        ctx.scale(camera.zoom, camera.zoom);
        ctx.translate(-camera.x - viewportW / (2 * camera.zoom) + shake.x,
          -camera.y - viewportH / (2 * camera.zoom) + shake.y);
      },
      screenToWorld: function (sx, sy, viewportW, viewportH) {
        return {
          x: camera.x + sx / camera.zoom,
          y: camera.y + sy / camera.zoom,
          viewportW: viewportW, viewportH: viewportH
        };
      }
    };
    return camera;
  };
})(typeof window !== 'undefined' ? window : globalThis);

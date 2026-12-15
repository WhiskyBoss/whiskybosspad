/* BossCatch — tile world logic: collision, movement, NPCs, warps, interaction.
   Copyright (c) WhiskyBoss, All Rights Reserved. Original content only.
   Fingerprint: BOSSCATCH-WBP-1003-7A41C9E2 */
(function () {
  'use strict';
  var root = (typeof window !== 'undefined') ? window : globalThis;
  root.WBP = root.WBP || {};
  var BC = root.WBP.BossCatch = root.WBP.BossCatch || {};

  BC.WALKABLE = { '.': true, 'g': true, '=': true, 's': true, 'c': true, 'i': true,
    '_': true, '*': true, 'H': true, 'S': true, 'G': true, 'D': true };
  BC.ENCOUNTER_TILES = { 'g': 'grass', '~': 'surf', 'c': 'grass' };
  BC.TILE_COLORS = {
    '#': '#2d6a35', '.': '#8fd07a', 'g': '#4fae4a', '~': '#2e7fd9', '=': '#e8d8a8',
    'B': '#b08968', 'D': '#6b4a2f', 'H': '#e88aa0', 'S': '#7ab8e8', 'G': '#e8c51c',
    '^': '#8a7a68', '*': '#a8e08a', 's': '#f0dfa8', 'c': '#6a6258', 'l': '#e8641e',
    'i': '#c8ecf5', '_': '#a07850', '+': '#c8a878', 'o': '#9a8a78'
  };

  BC.tileAt = function (map, x, y) {
    if (!map || y < 0 || y >= map.tiles.length) return '#';
    var row = map.tiles[y];
    if (x < 0 || x >= row.length) return '#';
    return row.charAt(x);
  };
  BC.isWalkable = function (map, x, y, state) {
    var tile = BC.tileAt(map, x, y);
    if (tile === '~') return !!(state && state.flags && state.flags.surfing);
    return !!BC.WALKABLE[tile];
  };
  BC.npcsOnMap = function (mapId) {
    return (BC.NPCS || []).filter(function (n) { return n.map === mapId; });
  };
  BC.trainersOnMap = function (mapId) {
    return (BC.TRAINERS || []).filter(function (t) { return t.map === mapId; });
  };
  BC.entityAt = function (mapId, x, y) {
    var npc = BC.npcsOnMap(mapId).find(function (n) { return n.x === x && n.y === y; });
    if (npc) return { kind: 'npc', npc: npc };
    var tr = BC.trainersOnMap(mapId).find(function (t) { return t.x === x && t.y === y; });
    if (tr) return { kind: 'trainer', trainer: tr };
    return null;
  };
  BC.warpAt = function (map, x, y) {
    return (map.warps || []).find(function (w) { return w.x === x && w.y === y; }) || null;
  };
  BC.buildingAt = function (map, x, y) {
    return (map.buildings || []).find(function (b) {
      return x >= b.x && x < b.x + b.w && y >= b.y && y < b.y + b.h;
    }) || null;
  };
  BC.groundItemAt = function (state, map, x, y) {
    var taken = state.flags.takenItems || {};
    return (map.groundItems || []).find(function (g, i) {
      return g.x === x && g.y === y && !taken[map.id + ':' + i];
    }) || null;
  };

  // Attempt one step. Returns event object describing what happened.
  BC.tryMove = function (state, dir, opts) {
    opts = opts || {};
    var map = BC.mapById[state.mapId];
    var dx = dir === 'left' ? -1 : dir === 'right' ? 1 : 0;
    var dy = dir === 'up' ? -1 : dir === 'down' ? 1 : 0;
    state.facing = dir;
    var nx = state.x + dx, ny = state.y + dy;
    var warp = BC.warpAt(map, nx, ny);
    if (warp) {
      var dest = BC.mapById[warp.toMap];
      state.mapId = warp.toMap;
      state.x = BC.clamp(warp.toX, 1, dest.width - 2);
      state.y = BC.clamp(warp.toY, 1, dest.height - 2);
      state.visitedMaps[state.mapId] = true;
      BC.questProgress(state, 'visit', 1, state.mapId);
      return { type: 'warp', map: dest, label: warp.label };
    }
    if (!BC.isWalkable(map, nx, ny, state)) {
      return { type: 'blocked', tile: BC.tileAt(map, nx, ny) };
    }
    var entity = BC.entityAt(state.mapId, nx, ny);
    if (entity) return { type: 'blocked-entity', entity: entity };
    state.x = nx; state.y = ny;
    state.steps += 1;
    // friendship from walking
    if (state.steps % 128 === 0) {
      state.party.forEach(function (m) { m.friendship = BC.clamp(m.friendship + 1, 0, 255); });
    }
    // poison step damage (classic)
    var poisonEvents = [];
    if (state.steps % 4 === 0) {
      state.party.forEach(function (m) {
        if (m.status === 'poison' && m.hp > 1) {
          m.hp -= 1;
          poisonEvents.push(BC.displayName(m));
        }
      });
    }
    var tile = BC.tileAt(map, nx, ny);
    var events = { type: 'moved', tile: tile, poison: poisonEvents };
    var ground = BC.groundItemAt(state, map, nx, ny);
    if (ground && !ground.hidden) events.groundItem = ground;
    // trainer sight
    var spotted = BC.trainerSpotting(state);
    if (spotted) events.trainer = spotted;
    // wild encounter
    var method = BC.ENCOUNTER_TILES[tile];
    if (method && !events.trainer && state.party.length && BC.partyAlive(state)) {
      var lead = state.party[BC.firstAliveIndex(state)];
      var repel = state.flags.repelSteps > 0;
      if (state.flags.repelSteps > 0) state.flags.repelSteps -= 1;
      var chance = BC.encounterChance(state.mapId, { method: method, repel: repel });
      var rng = opts.rng || Math.random;
      if (rng() < chance) {
        var enc = BC.rollEncounter(state.mapId, { method: method, rng: rng, timeOfDay: opts.timeOfDay });
        if (enc && (!repel || enc.level >= lead.level)) events.encounter = enc;
      }
    }
    return events;
  };

  BC.trainerSpotting = function (state) {
    var trainers = BC.trainersOnMap(state.mapId);
    for (var i = 0; i < trainers.length; i++) {
      var t = trainers[i];
      if (state.defeatedTrainers[t.id]) continue;
      var dx = state.x - t.x, dy = state.y - t.y;
      var dist = Math.abs(dx) + Math.abs(dy);
      if (dist > 0 && dist <= t.sightRange && (dx === 0 || dy === 0)) return t;
    }
    return null;
  };

  BC.facingTile = function (state) {
    var dx = state.facing === 'left' ? -1 : state.facing === 'right' ? 1 : 0;
    var dy = state.facing === 'up' ? -1 : state.facing === 'down' ? 1 : 0;
    return { x: state.x + dx, y: state.y + dy };
  };

  // Interact with facing tile. Returns event for UI to present.
  BC.interact = function (state) {
    var map = BC.mapById[state.mapId];
    var ft = BC.facingTile(state);
    var entity = BC.entityAt(state.mapId, ft.x, ft.y);
    if (entity && entity.kind === 'npc') {
      var npc = entity.npc;
      var result = { type: 'npc', npc: npc, dialogue: npc.dialogue.slice() };
      if (npc.gift && !state.flags['gift-' + npc.id]) {
        state.flags['gift-' + npc.id] = true;
        BC.addItem(state, npc.gift, 1);
        result.dialogue.push('Here, take this ' + BC.itemById[npc.gift].name + '!');
        result.gift = npc.gift;
      }
      return result;
    }
    if (entity && entity.kind === 'trainer') {
      return { type: 'trainer', trainer: entity.trainer,
        defeated: !!state.defeatedTrainers[entity.trainer.id] };
    }
    var tile = BC.tileAt(map, ft.x, ft.y);
    if (tile === 'H') return { type: 'heal' };
    if (tile === 'S') return { type: 'shop', shop: BC.shopForMap(state.mapId) };
    if (tile === 'G') {
      var gym = (BC.GYMS || []).find(function (g) { return g.map === state.mapId; });
      return { type: 'gym', gym: gym || BC.nextGym(state) };
    }
    if (tile === '+') {
      var sign = (BC.SIGNS || []).find(function (s) { return s.map === state.mapId; });
      return { type: 'sign', text: sign ? sign.text : map.name };
    }
    if (tile === '~') return { type: 'water' };
    var ground = BC.groundItemAt(state, map, ft.x, ft.y) || BC.groundItemAt(state, map, state.x, state.y);
    if (ground) return { type: 'ground-item', item: ground };
    if (tile === 'B' || tile === 'D') {
      var b = BC.buildingAt(map, ft.x, ft.y);
      return { type: 'building', label: b ? b.label : 'Building',
        text: b ? 'This is the ' + b.label + '.' : 'A sturdy building.' };
    }
    // champion hall special
    if (state.mapId === 'champion-hall') return { type: 'champion' };
    return { type: 'nothing', tile: tile };
  };

  BC.pickupGroundItem = function (state, ground) {
    var map = BC.mapById[state.mapId];
    var idx = map.groundItems.indexOf(ground);
    state.flags.takenItems = state.flags.takenItems || {};
    state.flags.takenItems[map.id + ':' + idx] = true;
    BC.addItem(state, ground.item, 1);
    return BC.itemById[ground.item];
  };

  BC.fish = function (state, opts) {
    opts = opts || {};
    if (BC.bagCount(state, 'fishing-rod') <= 0 && !state.flags.hasRod) {
      return { ok: false, message: 'You need a Fishing Rod. A fisher in Boss Harbor may help.' };
    }
    var rng = opts.rng || Math.random;
    if (rng() > 0.65) return { ok: false, message: 'Not even a nibble…' };
    var enc = BC.rollEncounter(state.mapId, { method: 'fish', rng: rng, timeOfDay: opts.timeOfDay });
    if (!enc) return { ok: false, message: 'Nothing lives in this water.' };
    BC.questProgress(state, 'fish', 1);
    return { ok: true, encounter: enc, message: 'A monster bit the hook!' };
  };

  BC.timeOfDay = function (date) {
    var h = (date || new Date()).getHours();
    if (h >= 6 && h < 18) return 'day';
    return 'night';
  };
  BC.weatherForMap = function (mapId) {
    var map = BC.mapById[mapId];
    return map ? map.weather : 'clear';
  };
  BC.mapMusic = function (mapId) {
    var map = BC.mapById[mapId];
    return map ? map.music : 'town-theme';
  };

  // Simple A* pathfinding (used by NPC wander hints / map route display).
  BC.findPath = function (mapId, sx, sy, tx, ty) {
    var map = BC.mapById[mapId];
    if (!map) return null;
    var open = [{ x: sx, y: sy, g: 0, f: 0, parent: null }];
    var seen = {};
    seen[sx + ',' + sy] = open[0];
    var guard = 0;
    while (open.length && guard++ < 8000) {
      open.sort(function (a, b) { return a.f - b.f; });
      var cur = open.shift();
      if (cur.x === tx && cur.y === ty) {
        var path = [];
        var node = cur;
        while (node) { path.unshift({ x: node.x, y: node.y }); node = node.parent; }
        return path;
      }
      var dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];
      for (var i = 0; i < dirs.length; i++) {
        var nx = cur.x + dirs[i][0], ny = cur.y + dirs[i][1];
        var key = nx + ',' + ny;
        if (seen[key]) continue;
        if (!BC.isWalkable(map, nx, ny, null) && !(nx === tx && ny === ty)) continue;
        var node2 = { x: nx, y: ny, g: cur.g + 1,
          f: cur.g + 1 + Math.abs(tx - nx) + Math.abs(ty - ny), parent: cur };
        seen[key] = node2;
        open.push(node2);
      }
    }
    return null;
  };
})();

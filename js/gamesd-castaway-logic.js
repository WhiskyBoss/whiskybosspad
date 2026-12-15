/* WhiskyBossPad gamesd — Castaway pure logic. Copyright © WhiskyBoss, All Rights Reserved. */
(function (root) {
  "use strict";
  var WBP = root.WBP || (root.WBP = {});
  var G = WBP.GamesD || {};
  var clamp = G.clamp || function (v, a, b) { return Math.max(a, Math.min(b, v)); };
  var D = WBP.CastawayData || { TILES: [], ITEMS: [], RECIPES: [], STRUCTURES: [], WEATHER: [], FLORA: [], FAUNA: [], EVENTS: [], QUESTS: [], SKILLS: [] };
  var ITEM = {}, TILE = {}, RECIPE = {}, STRUCT = {};
  D.ITEMS.forEach(function (i) { ITEM[i.id] = i; });
  D.TILES.forEach(function (t) { TILE[t.id] = t; });
  D.RECIPES.forEach(function (r) { RECIPE[r.id] = r; });
  D.STRUCTURES.forEach(function (s) { STRUCT[s.id] = s; });
  function rng(seed) { return G.rng ? G.rng(seed) : (function () { var a = 12345; return function () { a = (a * 1103515245 + 12345) & 0x7fffffff; return a / 0x7fffffff; }; })(); }
  /* value-noise with fBm for island height/moisture */
  function makeNoise(rand, size) {
    var grid = [];
    for (var i = 0; i < size * size; i++) grid.push(rand());
    function at(x, y) { return grid[((y % size + size) % size) * size + ((x % size + size) % size)]; }
    function smooth(t) { return t * t * (3 - 2 * t); }
    function sample(x, y) {
      var xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi;
      var a = at(xi, yi), b = at(xi + 1, yi), c = at(xi, yi + 1), d = at(xi + 1, yi + 1);
      var u = smooth(xf), v = smooth(yf);
      return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
    }
    return function fbm(x, y, octaves) {
      var sum = 0, amp = 0.5, freq = 1, norm = 0;
      for (var o = 0; o < (octaves || 4); o++) { sum += amp * sample(x * freq, y * freq); norm += amp; amp *= 0.5; freq *= 2.03; }
      return sum / norm;
    };
  }
  function generateIsland(seed, width, height) {
    width = width || 56; height = height || 40;
    var rand = rng(seed == null ? "castaway" : seed);
    var hNoise = makeNoise(rand, 64), mNoise = makeNoise(rand, 64), vNoise = makeNoise(rand, 64);
    var tiles = [], cx = width / 2, cy = height / 2;
    var volcanoX = cx + (rand() - 0.5) * width * 0.3, volcanoY = cy + (rand() - 0.5) * height * 0.3;
    for (var y = 0; y < height; y++) {
      var row = [];
      for (var x = 0; x < width; x++) {
        var dx = (x - cx) / (width * 0.44), dy = (y - cy) / (height * 0.44);
        var falloff = Math.pow(Math.max(0, 1 - (dx * dx + dy * dy)), 1.35);
        var h = hNoise(x / 11, y / 11, 5) * 0.66 + falloff * 0.52 - 0.36;
        var vd = Math.sqrt((x - volcanoX) * (x - volcanoX) + (y - volcanoY) * (y - volcanoY));
        h += Math.max(0, 0.34 - vd * 0.035);
        var moist = mNoise(x / 9 + 40, y / 9 + 40, 4);
        var veg = vNoise(x / 7 + 80, y / 7 + 80, 3);
        var type;
        if (h < -0.06) type = "deepWater";
        else if (h < 0.02) type = rand() < 0.22 ? "reef" : "shallow";
        else if (h < 0.09) type = "sand";
        else if (vd < 2.2 && h > 0.42) type = "volcano";
        else if (h > 0.62) type = rand() < 0.3 ? "cave" : "cliff";
        else if (h > 0.48) type = rand() < 0.55 ? "rock" : "jungle";
        else if (moist > 0.72 && h < 0.2) type = "swamp";
        else if (veg > 0.66) type = "jungle";
        else if (veg > 0.55 && moist > 0.45) type = rand() < 0.5 ? "palmGrove" : "bambooGrove";
        else if (moist > 0.6) type = "meadow";
        else type = "grass";
        row.push({ x: x, y: y, type: type, height: Math.round(h * 1000) / 1000, moisture: Math.round(moist * 100) / 100,
                   resource: TILE[type] ? TILE[type].harvest : null, amount: 0, regrow: 0, explored: false, structure: null, flora: null, fauna: null });
      }
      tiles.push(row);
    }
    /* carve a river from high ground to the sea */
    var rx = Math.round(volcanoX), ry = Math.round(volcanoY), guard = 0;
    while (guard++ < 300) {
      var t = tiles[ry] && tiles[ry][rx]; if (!t) break;
      if (t.type === "deepWater" || t.type === "shallow") break;
      if (t.height > 0.08) { t.type = "river"; t.resource = "freshWater"; }
      var best = null, bestH = 1e9;
      [[1,0],[-1,0],[0,1],[0,-1]].forEach(function (d) {
        var nx = rx + d[0], ny = ry + d[1];
        if (tiles[ny] && tiles[ny][nx] && tiles[ny][nx].height < bestH) { bestH = tiles[ny][nx].height; best = [nx, ny]; }
      });
      if (!best) break; rx = best[0]; ry = best[1];
    }
    /* lake + hot spring + ruins placement */
    function placeSpecial(type, resource, tries, predicate) {
      for (var i = 0; i < tries; i++) {
        var x = 2 + Math.floor(rand() * (width - 4)), y = 2 + Math.floor(rand() * (height - 4));
        var tile = tiles[y][x];
        if (predicate(tile)) { tile.type = type; tile.resource = resource; return tile; }
      }
      return null;
    }
    placeSpecial("lake", "rawFish", 200, function (t) { return t.type === "grass" || t.type === "meadow"; });
    placeSpecial("hotSpring", "sulfur", 200, function (t) { return t.type === "rock" || t.type === "volcano"; });
    placeSpecial("ruins", "amber", 200, function (t) { return t.type === "jungle" || t.type === "grass"; });
    /* scatter flora/fauna/resources */
    var floraByTile = { palmGrove: ["coconutPalm", "palmStand"], jungle: ["hardwoodTree", "bananaTree", "mangoTree", "figTree", "resinPine", "berryBush"],
      grass: ["flaxPatch", "berryBush", "herbPatch"], meadow: ["herbPatch", "flaxPatch", "chiliBush"],
      bambooGrove: ["bambooStand"], swamp: ["taroPatch", "yamVine"], sand: ["coconutPalm"] };
    var faunaByTile = { shallow: ["reefFish", "crab", "oysterBed", "shrimpPool"], reef: ["reefFish", "lobsterRock", "stingray"],
      jungle: ["jungleBird", "monkey", "snake", "wildBoar"], grass: ["goat", "chicken", "wildBoar"],
      sand: ["crab", "seaTurtle"], river: ["reefFish"], lake: ["reefFish", "shrimpPool"], meadow: ["beeSwarm", "chicken"] };
    var floraMap = {}; D.FLORA.forEach(function (f) { floraMap[f.id] = f; });
    var faunaMap = {}; D.FAUNA.forEach(function (f) { faunaMap[f.id] = f; });
    var land = 0;
    tiles.forEach(function (row) { row.forEach(function (tile) {
      if (TILE[tile.type] && TILE[tile.type].walkable && tile.type !== "shallow") land++;
      tile.amount = tile.resource ? 2 + Math.floor(rand() * 5) : 0;
      var fl = floraByTile[tile.type];
      if (fl && rand() < 0.55) { tile.flora = fl[Math.floor(rand() * fl.length)]; if (floraMap[tile.flora]) tile.resource = floraMap[tile.flora].yieldItem; tile.amount = 2 + Math.floor(rand() * 4); }
      var fa = faunaByTile[tile.type];
      if (fa && rand() < 0.3) tile.fauna = fa[Math.floor(rand() * fa.length)];
    }); });
    /* spawn on a beach tile */
    var spawn = null;
    outer: for (var yy = 0; yy < height; yy++) for (var xx = 0; xx < width; xx++) {
      if (tiles[yy][xx].type === "sand") { spawn = { x: xx, y: yy }; break outer; }
    }
    if (!spawn) spawn = { x: Math.floor(cx), y: Math.floor(cy) };
    return { seed: String(seed), width: width, height: height, tiles: tiles, spawn: spawn, landTiles: land,
             volcano: { x: Math.round(volcanoX), y: Math.round(volcanoY) } };
  }
  function tileAt(state, x, y) {
    if (!state.island || y < 0 || x < 0 || y >= state.island.height || x >= state.island.width) return null;
    return state.island.tiles[y][x];
  }
  function createGame(seed, opts) {
    opts = opts || {};
    var island = generateIsland(seed == null ? Math.floor(Math.random() * 1e9) : seed, opts.width, opts.height);
    var skills = {}; D.SKILLS.forEach(function (s) { skills[s.id] = { level: 1, xp: 0 }; });
    var state = {
      version: 1, seed: island.seed, island: island, day: 1, minutes: 7 * 60, weather: "clear", weatherHours: 6,
      player: { x: island.spawn.x, y: island.spawn.y, health: 100, hunger: 82, thirst: 78, stamina: 100, morale: 70, warmth: 80 },
      inventory: { coconut: 2, stick: 3, stone: 2, fiber: 4, freshWater: 1 },
      structures: [], log: [], questsDone: {}, achievements: {}, skills: skills,
      stats: { chopped: 0, mined: 0, fished: 0, crafted: 0, built: 0, cooked: 0, hunted: 0, explored: 0, meals: 0, eventsSeen: 0 },
      signal: 0, rescued: false, dead: false, ending: null, randState: 0, discovered: {}
    };
    reveal(state, state.player.x, state.player.y, 4);
    log(state, "🌊 You wake on warm sand. The wreck is gone; the island is yours to survive.");
    return state;
  }
  function log(state, text) {
    state.log.unshift({ day: state.day, minutes: state.minutes, text: text });
    if (state.log.length > 220) state.log.length = 220;
  }
  function reveal(state, cx, cy, radius) {
    var newly = 0;
    for (var y = cy - radius; y <= cy + radius; y++) for (var x = cx - radius; x <= cx + radius; x++) {
      var t = tileAt(state, x, y);
      if (t && !t.explored && Math.sqrt((x - cx) * (x - cx) + (y - cy) * (y - cy)) <= radius + 0.5) { t.explored = true; newly++; }
    }
    state.stats.explored += newly;
    return newly;
  }
  function exploredPercent(state) {
    var total = state.island.width * state.island.height, seen = 0;
    state.island.tiles.forEach(function (row) { row.forEach(function (t) { if (t.explored) seen++; }); });
    return Math.round(seen / total * 100);
  }
  function invCount(state, id) { return state.inventory[id] || 0; }
  function addItem(state, id, qty) {
    if (!ITEM[id]) return 0;
    qty = qty == null ? 1 : qty;
    state.inventory[id] = Math.max(0, invCount(state, id) + qty);
    if (state.inventory[id] === 0) delete state.inventory[id];
    return state.inventory[id] || 0;
  }
  function inventoryWeight(state) {
    var w = 0;
    Object.keys(state.inventory).forEach(function (id) { if (ITEM[id]) w += ITEM[id].weight * state.inventory[id]; });
    return Math.round(w * 10) / 10;
  }
  function carryCapacity(state) { return invCount(state, "backpack") ? 60 : 32; }
  function inventoryValue(state) {
    var v = 0;
    Object.keys(state.inventory).forEach(function (id) { if (ITEM[id]) v += ITEM[id].value * state.inventory[id]; });
    return v;
  }
  function bestTool(state, skill) {
    var best = null;
    Object.keys(state.inventory).forEach(function (id) {
      var it = ITEM[id];
      if (it && it.tool === skill && (!best || it.power > best.power)) best = it;
    });
    return best;
  }
  function gainXp(state, skill, amount) {
    var s = state.skills[skill]; if (!s) return null;
    s.xp += amount;
    var need = 100 * s.level;
    if (s.xp >= need && s.level < 20) { s.xp -= need; s.level++; log(state, "⭐ " + skill + " reached level " + s.level + "!"); return s.level; }
    return null;
  }
  function isNight(state) { return state.minutes < 360 || state.minutes >= 1140; }
  function daylight(state) {
    var h = state.minutes / 60;
    if (h < 5 || h > 20) return 0.08;
    return clamp(Math.sin((h - 5) / 15 * Math.PI), 0.08, 1);
  }
  function weatherDef(state) {
    for (var i = 0; i < D.WEATHER.length; i++) if (D.WEATHER[i].id === state.weather) return D.WEATHER[i];
    return D.WEATHER[0];
  }
  function hasStructure(state, id) { return state.structures.some(function (s) { return s.id === id; }); }
  function shelterTier(state) {
    var tier = 0;
    state.structures.forEach(function (s) { var d = STRUCT[s.id]; if (d && d.role === "shelter") tier = Math.max(tier, d.tier); });
    return tier;
  }
  function computeSignal(state) {
    var sig = 0;
    state.structures.forEach(function (s) { var d = STRUCT[s.id]; if (d) sig += d.signal || 0; });
    if (invCount(state, "signalMirror")) sig += 10;
    if (invCount(state, "flare")) sig += 8;
    if (invCount(state, "kite")) sig += 8;
    if (invCount(state, "drum")) sig += 5;
    if (invCount(state, "raftKit")) sig += 12;
    state.signal = Math.min(100, sig);
    return state.signal;
  }
  /* advance time; returns list of event objects that fired */
  function advance(state, minutes, rand) {
    rand = rand || rng(state.seed + ":" + state.day + ":" + state.minutes + ":" + (state.randState++));
    var fired = [], remaining = minutes;
    while (remaining > 0 && !state.dead && !state.rescued) {
      var step = Math.min(30, remaining); remaining -= step;
      state.minutes += step;
      var p = state.player, wd = weatherDef(state);
      var sheltered = shelterTier(state) > 0;
      p.hunger = clamp(p.hunger - step * 0.055, 0, 100);
      p.thirst = clamp(p.thirst - step * 0.075 * (state.weather === "heatwave" ? 1.7 : 1), 0, 100);
      p.stamina = clamp(p.stamina + step * 0.12, 0, 100);
      if (isNight(state) && !sheltered) p.warmth = clamp(p.warmth - step * 0.06, 0, 100);
      else p.warmth = clamp(p.warmth + step * 0.08, 0, 100);
      if (wd.rainPerHour > 0 && hasStructure(state, "rainCollector")) addItem(state, "rainWater", Math.floor(wd.rainPerHour * step / 60) || (rand() < 0.4 ? 1 : 0));
      if (p.hunger <= 0) p.health = clamp(p.health - step * 0.05, 0, 100);
      if (p.thirst <= 0) p.health = clamp(p.health - step * 0.09, 0, 100);
      if (p.warmth <= 10) p.health = clamp(p.health - step * 0.04, 0, 100);
      if (p.hunger > 45 && p.thirst > 45 && p.warmth > 40) p.health = clamp(p.health + step * 0.02, 0, 100);
      p.morale = clamp(p.morale + (sheltered ? step * 0.004 : -step * 0.004) + (state.weather === "clear" ? step * 0.003 : 0), 0, 100);
      if (p.health <= 0) { state.dead = true; state.ending = "The island kept you. Survived " + state.day + " days."; log(state, "💀 " + state.ending); break; }
      if (state.minutes >= 1440) {
        state.minutes -= 1440; state.day++;
        regrow(state);
        var ev = rollEvent(state, rand);
        if (ev) fired.push(ev);
        log(state, "🌅 Day " + state.day + " dawns. Weather: " + weatherDef(state).name + ".");
        checkQuests(state);
      }
      state.weatherHours -= step / 60;
      if (state.weatherHours <= 0) {
        var w = G.weightedPick ? G.weightedPick(rand, D.WEATHER) : D.WEATHER[0];
        state.weather = w.id; state.weatherHours = 3 + rand() * 9;
        if (w.danger >= 8) log(state, w.icon + " " + w.name + " rolls in — find shelter!");
      }
    }
    computeSignal(state);
    return fired;
  }
  function regrow(state) {
    state.island.tiles.forEach(function (row) { row.forEach(function (t) {
      if (t.resource && t.amount < 6) { t.regrow++; if (t.regrow >= 2) { t.amount++; t.regrow = 0; } }
    }); });
  }
  function rollEvent(state, rand) {
    rand = rand || rng(state.seed + ":event:" + state.day);
    var pool = D.EVENTS.filter(function (e) { return state.day >= e.minDay; });
    if (!pool.length || rand() > 0.72) return null;
    var ev = G.weightedPick ? G.weightedPick(rand, pool) : pool[0];
    state.stats.eventsSeen++;
    var p = state.player;
    p.morale = clamp(p.morale + ev.morale, 0, 100);
    p.health = clamp(p.health + ev.health, 0, 100);
    if (ev.loot) addItem(state, ev.loot, ev.lootQty);
    if (ev.kind === "rescue") {
      var chance = computeSignal(state) / 100 * 0.75;
      log(state, ev.icon + " " + ev.name + " — " + ev.desc + " Signal strength " + state.signal + "%.");
      if (rand() < chance) {
        state.rescued = true;
        state.ending = "Rescued on day " + state.day + "! Your signal was seen. Signal " + state.signal + "%, explored " + exploredPercent(state) + "% of the island.";
        log(state, "🚢 " + state.ending);
      } else log(state, "…they pass by. Build a stronger signal (beacon, SOS, lighthouse, radio).");
    } else {
      log(state, ev.icon + " " + ev.name + " — " + ev.desc + (ev.loot ? " Gained " + ev.lootQty + "× " + (ITEM[ev.loot] ? ITEM[ev.loot].name : ev.loot) + "." : ""));
    }
    if (ev.id === "catArrives") state.cat = true;
    return ev;
  }
  function move(state, dx, dy) {
    if (state.dead || state.rescued) return { ok: false, reason: "game over" };
    var nx = state.player.x + dx, ny = state.player.y + dy;
    var t = tileAt(state, nx, ny);
    if (!t) return { ok: false, reason: "edge of the world" };
    var def = TILE[t.type];
    if (!def || (!def.walkable && !def.swimmable)) return { ok: false, reason: def ? def.name + " is impassable" : "blocked" };
    if (t.type === "deepWater") return { ok: false, reason: "too deep to swim without a raft" };
    var wd = weatherDef(state);
    var minutes = Math.round(14 / Math.max(0.3, wd.moveFactor) * (t.type === "jungle" || t.type === "swamp" ? 1.6 : 1));
    state.player.x = nx; state.player.y = ny;
    state.player.stamina = clamp(state.player.stamina - 2.5, 0, 100);
    reveal(state, nx, ny, invCount(state, "spyglass") ? 6 : 4);
    if (t.fauna && TILE[t.type] && randDanger(state, t)) { /* handled below */ }
    advance(state, minutes);
    checkQuests(state);
    return { ok: true, tile: t, minutes: minutes };
  }
  function randDanger(state, tile) {
    var fauna = null;
    D.FAUNA.forEach(function (f) { if (f.id === tile.fauna) fauna = f; });
    if (!fauna || fauna.danger < 6) return false;
    var rand = rng(state.seed + ":danger:" + state.day + ":" + state.minutes);
    if (rand() < fauna.danger / 90) {
      var dmg = 4 + Math.floor(rand() * fauna.danger);
      state.player.health = clamp(state.player.health - dmg, 0, 100);
      log(state, fauna.icon + " A " + fauna.name + " attacks! -" + dmg + " health. A spear would help.");
      return true;
    }
    return false;
  }
  var HARVEST_SKILL = { wood: "chop", driftwood: "chop", coconut: "chop", bamboo: "chop", palmLeaf: "chop",
    stone: "mine", flint: "mine", crystal: "mine", obsidianShard: "mine", sulfur: "mine", copperOre: "mine",
    ironOre: "mine", amber: "mine", rawFish: "fish", coral: "fish", shell: "fish", freshWater: "exploration",
    fiber: "exploration", clay: "mine", honeycomb: "exploration" };
  function harvest(state, x, y) {
    var t = tileAt(state, x == null ? state.player.x : x, y == null ? state.player.y : y);
    if (!t) return { ok: false, reason: "no tile" };
    if (Math.abs(t.x - state.player.x) > 1 || Math.abs(t.y - state.player.y) > 1) return { ok: false, reason: "too far — walk closer" };
    if (!t.resource || t.amount <= 0) return { ok: false, reason: "nothing to harvest here (regrows over days)" };
    if (inventoryWeight(state) >= carryCapacity(state)) return { ok: false, reason: "pack full — build a chest or drop weight" };
    var skill = HARVEST_SKILL[t.resource] || "exploration";
    var tool = bestTool(state, skill);
    var power = tool ? tool.power : 0.55;
    var lvl = state.skills[skill] ? state.skills[skill].level : 1;
    var qty = Math.max(1, Math.min(t.amount, Math.round(power * (0.8 + lvl * 0.06))));
    t.amount -= qty;
    addItem(state, t.resource, qty);
    /* bonus drops */
    var rand = rng(state.seed + ":harvest:" + state.day + ":" + state.minutes + ":" + t.x + "," + t.y);
    var bonus = null;
    if (t.type === "jungle" && rand() < 0.3) bonus = "stick";
    else if (t.type === "sand" && rand() < 0.25) bonus = "shell";
    else if (t.type === "rock" && rand() < 0.18) bonus = "flint";
    else if (t.type === "palmGrove" && rand() < 0.3) bonus = "palmLeaf";
    else if (t.flora && rand() < 0.2) bonus = "fiber";
    if (bonus) addItem(state, bonus, 1);
    if (skill === "chop") state.stats.chopped += qty;
    if (skill === "mine") state.stats.mined += qty;
    gainXp(state, skill, 8 + qty * 3);
    state.player.stamina = clamp(state.player.stamina - 6, 0, 100);
    advance(state, Math.round(38 / power));
    log(state, (ITEM[t.resource] ? ITEM[t.resource].icon : "✋") + " Harvested " + qty + "× " + (ITEM[t.resource] ? ITEM[t.resource].name : t.resource) + (bonus ? " (+1 " + bonus + ")" : "") + ".");
    checkQuests(state);
    return { ok: true, item: t.resource, qty: qty, bonus: bonus, skill: skill };
  }
  function fish(state) {
    var near = false;
    for (var dy = -1; dy <= 1; dy++) for (var dx = -1; dx <= 1; dx++) {
      var t = tileAt(state, state.player.x + dx, state.player.y + dy);
      if (t && ["shallow", "reef", "river", "lake", "deepWater"].indexOf(t.type) >= 0) near = true;
    }
    if (!near) return { ok: false, reason: "stand by water to fish" };
    var rod = bestTool(state, "fish");
    var net = invCount(state, "fishingNet") > 0;
    var rand = rng(state.seed + ":fish:" + state.day + ":" + state.minutes + ":" + state.stats.fished);
    var skillLvl = state.skills.fish.level;
    var chance = clamp(0.42 + (rod ? rod.power * 0.09 : 0) + skillLvl * 0.015 + (net ? 0.18 : 0) + (state.weather === "calmSea" ? 0.2 : 0), 0.1, 0.96);
    advance(state, 45);
    if (rand() > chance) { log(state, "🎣 The fish are smarter than you today."); return { ok: false, reason: "no bite", chance: chance }; }
    var table = [ { id: "rawFish", weight: 46 }, { id: "crab", weight: 14 }, { id: "shrimp", weight: 12 },
      { id: "oyster", weight: 10 }, { id: "squid", weight: 8 }, { id: "lobster", weight: 5 },
      { id: "pearl", weight: 2 }, { id: "shell", weight: 8 }, { id: "seaweed", weight: 10 } ];
    var pick = G.weightedPick ? G.weightedPick(rand, table) : table[0];
    var qty = net && rand() < 0.4 ? 2 : 1;
    addItem(state, pick.id, qty);
    if (pick.id === "oyster" && rand() < 0.12) { addItem(state, "pearl", 1); log(state, "🦪 A pearl inside the oyster!"); }
    state.stats.fished += qty;
    gainXp(state, "fish", 14);
    log(state, "🎣 Caught " + qty + "× " + (ITEM[pick.id] ? ITEM[pick.id].name : pick.id) + ".");
    checkQuests(state);
    return { ok: true, item: pick.id, qty: qty, chance: chance };
  }
  function hunt(state) {
    var t = tileAt(state, state.player.x, state.player.y);
    var fauna = null;
    if (t && t.fauna) D.FAUNA.forEach(function (f) { if (f.id === t.fauna) fauna = f; });
    if (!fauna) {
      /* search neighbours */
      for (var dy = -1; dy <= 1 && !fauna; dy++) for (var dx = -1; dx <= 1; dx++) {
        var nt = tileAt(state, state.player.x + dx, state.player.y + dy);
        if (nt && nt.fauna) D.FAUNA.forEach(function (f) { if (f.id === nt.fauna) fauna = f; });
      }
    }
    if (!fauna) return { ok: false, reason: "no game here — look for fauna icons" };
    var spear = bestTool(state, "hunt"), bow = invCount(state, "bow") && invCount(state, "arrow");
    var rand = rng(state.seed + ":hunt:" + state.day + ":" + state.minutes + ":" + state.stats.hunted);
    var chance = clamp(0.38 + (spear ? spear.power * 0.08 : 0) + (bow ? 0.22 : 0) + state.skills.hunt.level * 0.015 - fauna.danger * 0.012, 0.08, 0.95);
    if (bow) addItem(state, "arrow", -1);
    advance(state, 50);
    if (rand() > chance) {
      if (fauna.danger >= 5 && rand() < 0.5) {
        var dmg = 3 + Math.floor(rand() * fauna.danger);
        state.player.health = clamp(state.player.health - dmg, 0, 100);
        log(state, fauna.icon + " The " + fauna.name + " fights back! -" + dmg + " health.");
      } else log(state, fauna.icon + " The " + fauna.name + " escapes into the brush.");
      return { ok: false, reason: "escaped", fauna: fauna.id, chance: chance };
    }
    addItem(state, fauna.loot, 1);
    if (fauna.danger >= 3) { addItem(state, "hide", 1); addItem(state, "bone", 1); }
    if (rand() < 0.4) addItem(state, "feather", 1);
    state.stats.hunted++;
    gainXp(state, "hunt", 18);
    log(state, "🏹 Hunted " + fauna.name + " → " + (ITEM[fauna.loot] ? ITEM[fauna.loot].name : fauna.loot) + ".");
    checkQuests(state);
    return { ok: true, fauna: fauna.id, loot: fauna.loot, chance: chance };
  }
  function canCraft(state, recipeId) {
    var r = RECIPE[recipeId]; if (!r) return { ok: false, reason: "unknown recipe", missing: [] };
    var missing = [];
    r.inputs.forEach(function (inp) {
      var have = invCount(state, inp.item);
      if (have < inp.qty) missing.push({ item: inp.item, need: inp.qty, have: have });
    });
    var stationOk = r.station === "hands" || r.station === "beach" || hasStructure(state, r.station) ||
      (r.station === "campfire" && hasStructure(state, "campfire"));
    if (!stationOk) missing.push({ item: "station:" + r.station, need: 1, have: 0 });
    return { ok: missing.length === 0, missing: missing, recipe: r };
  }
  function craft(state, recipeId) {
    var check = canCraft(state, recipeId);
    if (!check.ok) return { ok: false, reason: "missing materials/station", missing: check.missing };
    var r = check.recipe;
    r.inputs.forEach(function (inp) { addItem(state, inp.item, -inp.qty); });
    addItem(state, r.output, r.outputQty);
    state.stats.crafted++;
    if (r.skill === "cooking") { state.stats.cooked++; }
    gainXp(state, r.skill === "smithing" ? "smithing" : (r.skill === "cooking" ? "cooking" : "crafting"), 10 + r.minutes / 6);
    advance(state, r.minutes);
    computeSignal(state);
    log(state, "🛠️ Crafted " + r.outputQty + "× " + (ITEM[r.output] ? ITEM[r.output].name : r.output) + ".");
    checkQuests(state);
    return { ok: true, output: r.output, qty: r.outputQty };
  }
  function canBuild(state, structId) {
    var s = STRUCT[structId]; if (!s) return { ok: false, reason: "unknown structure", missing: [] };
    var missing = [];
    s.inputs.forEach(function (inp) {
      var have = invCount(state, inp.item);
      if (have < inp.qty) missing.push({ item: inp.item, need: inp.qty, have: have });
    });
    return { ok: missing.length === 0, missing: missing, structure: s };
  }
  function build(state, structId) {
    var check = canBuild(state, structId);
    if (!check.ok) return { ok: false, reason: "missing materials", missing: check.missing };
    var t = tileAt(state, state.player.x, state.player.y);
    if (!t || !TILE[t.type] || !TILE[t.type].walkable || t.type === "shallow") return { ok: false, reason: "stand on solid land to build" };
    var s = check.structure;
    s.inputs.forEach(function (inp) { addItem(state, inp.item, -inp.qty); });
    state.structures.push({ id: structId, x: state.player.x, y: state.player.y, day: state.day, condition: 100 });
    t.structure = structId;
    state.stats.built++;
    gainXp(state, "building", 16 + s.tier * 8);
    advance(state, s.buildMinutes);
    computeSignal(state);
    log(state, s.icon + " Built " + s.name + (s.signal ? " (signal +" + s.signal + ", now " + state.signal + "%)" : "") + ".");
    checkQuests(state);
    return { ok: true, structure: structId, signal: state.signal };
  }
  function eat(state, itemId) {
    var it = ITEM[itemId];
    if (!it || invCount(state, itemId) <= 0) return { ok: false, reason: "none in pack" };
    if (it.category !== "food" && itemId !== "bandage" && itemId !== "poultice" && itemId !== "antidote" && itemId !== "tonic")
      return { ok: false, reason: "not edible" };
    addItem(state, itemId, -1);
    var p = state.player;
    if (it.category === "food") {
      p.hunger = clamp(p.hunger + (it.nutrition || 0), 0, 100);
      p.thirst = clamp(p.thirst + (it.hydration || 0), 0, 100);
      p.health = clamp(p.health + (it.heal || 0), 0, 100);
      p.morale = clamp(p.morale + 2, 0, 100);
      state.stats.meals++;
      if (itemId === "rawFish") { var r = rng(state.seed + ":raw:" + state.day + ":" + state.minutes); if (r() < 0.25) { p.health = clamp(p.health - 8, 0, 100); log(state, "🤢 Raw fish disagrees with you. Cook it next time."); } }
    } else if (itemId === "bandage") p.health = clamp(p.health + 14, 0, 100);
    else if (itemId === "poultice") p.health = clamp(p.health + 20, 0, 100);
    else if (itemId === "antidote") { p.health = clamp(p.health + 12, 0, 100); p.morale = clamp(p.morale + 4, 0, 100); }
    else if (itemId === "tonic") { p.stamina = 100; p.morale = clamp(p.morale + 12, 0, 100); p.health = clamp(p.health + 6, 0, 100); }
    log(state, (it.icon || "🍽️") + " Used " + it.name + ".");
    advance(state, 8);
    checkQuests(state);
    return { ok: true, item: itemId };
  }
  function sleep(state, hours) {
    hours = hours || 8;
    var tier = shelterTier(state);
    var quality = tier >= 3 ? 1 : (tier >= 1 ? 0.75 : 0.45);
    if (hasStructure(state, "bed") || hasStructure(state, "hammock")) quality = Math.min(1.15, quality + 0.2);
    state.player.stamina = clamp(state.player.stamina + hours * 11 * quality, 0, 100);
    state.player.health = clamp(state.player.health + hours * 1.6 * quality, 0, 100);
    state.player.morale = clamp(state.player.morale + (quality > 0.7 ? 6 : -4), 0, 100);
    log(state, "😴 Slept " + hours + "h (" + (tier ? "shelter tier " + tier : "under the stars") + ").");
    advance(state, hours * 60);
    return { ok: true, quality: quality };
  }
  function trySignal(state) {
    computeSignal(state);
    var rand = rng(state.seed + ":signal:" + state.day + ":" + state.minutes);
    advance(state, 30);
    if (state.signal < 25) { log(state, "📡 Signal too weak (" + state.signal + "%). Build beacon/SOS/flag, craft mirror/flare/kite."); return { ok: false, signal: state.signal }; }
    var chance = state.signal / 100 * (isNight(state) && hasStructure(state, "beacon") ? 0.85 : 0.55);
    if (rand() < chance) {
      state.rescued = true;
      state.ending = "Rescued on day " + state.day + " after signalling at " + state.signal + "% strength. Explored " + exploredPercent(state) + "%, built " + state.stats.built + " structures, crafted " + state.stats.crafted + " items.";
      log(state, "🚢 " + state.ending);
      checkQuests(state);
      return { ok: true, rescued: true, signal: state.signal };
    }
    log(state, "📡 You signal with everything you have… no answer yet. Keep the beacon burning.");
    return { ok: false, signal: state.signal, chance: chance };
  }
  function questProgress(state, questId) {
    switch (questId) {
      case "firstFire": return hasStructure(state, "campfire") ? 1 : 0;
      case "firstShelter": return shelterTier(state) >= 1 ? 1 : 0;
      case "firstFish": return Math.min(1, state.stats.fished);
      case "fullBelly": return state.player.hunger >= 90 ? 1 : state.player.hunger / 90;
      case "toolTime": return Object.keys(state.inventory).some(function (id) { return ITEM[id] && ITEM[id].category === "tool"; }) ? 1 : 0;
      case "ironAge": return Object.keys(state.inventory).some(function (id) { return ITEM[id] && ITEM[id].tier >= 5; }) ? 1 : 0;
      case "mapMaker": return invCount(state, "mapChart") ? 1 : 0;
      case "beaconLit": return hasStructure(state, "beacon") ? 1 : 0;
      case "sos": return hasStructure(state, "sosSign") ? 1 : 0;
      case "raftReady": return invCount(state, "raftKit") ? 1 : 0;
      case "signal100": return computeSignal(state) / 100;
      case "rescued": return state.rescued ? 1 : 0;
      case "weekOne": return Math.min(1, state.day / 7);
      case "monthOne": return Math.min(1, state.day / 30);
      case "chef": return Math.min(1, state.stats.cooked / 10);
      case "builder": return Math.min(1, state.stats.built / 8);
      case "explorer": return Math.min(1, exploredPercent(state) / 60);
      case "rich": return Math.min(1, inventoryValue(state) / 500);
      case "healthy": return state.player.health / 100;
      case "garden": return hasStructure(state, "garden") ? 1 : 0;
      default: return 0;
    }
  }
  function checkQuests(state) {
    var completed = [];
    D.QUESTS.forEach(function (q) {
      if (!state.questsDone[q.id] && questProgress(state, q.id) >= 1) {
        state.questsDone[q.id] = state.day;
        state.achievements["ach_" + q.id] = true;
        state.player.morale = clamp(state.player.morale + q.rewardMorale, 0, 100);
        if (q.rewardItem) addItem(state, q.rewardItem, 1);
        log(state, "🏆 Quest complete: " + q.name + " (+" + q.rewardMorale + " morale, +1 " + q.rewardItem + ")");
        completed.push(q.id);
      }
    });
    return completed;
  }
  function score(state) {
    return Math.round(state.day * 100 + computeSignal(state) * 12 + exploredPercent(state) * 8 +
      state.stats.built * 60 + state.stats.crafted * 15 + Object.keys(state.questsDone).length * 150 +
      (state.rescued ? 5000 : 0) + inventoryValue(state));
  }
  function serialize(state) { return JSON.stringify(state); }
  function deserialize(json) {
    try {
      var s = typeof json === "string" ? JSON.parse(json) : json;
      if (!s || !s.island || !s.player || !s.inventory) return null;
      return s;
    } catch (e) { return null; }
  }
  WBP.Castaway = {
    data: D, ITEM: ITEM, TILE: TILE, RECIPE: RECIPE, STRUCT: STRUCT,
    generateIsland: generateIsland, createGame: createGame, tileAt: tileAt, reveal: reveal,
    exploredPercent: exploredPercent, invCount: invCount, addItem: addItem,
    inventoryWeight: inventoryWeight, carryCapacity: carryCapacity, inventoryValue: inventoryValue,
    bestTool: bestTool, gainXp: gainXp, isNight: isNight, daylight: daylight, weatherDef: weatherDef,
    hasStructure: hasStructure, shelterTier: shelterTier, computeSignal: computeSignal,
    advance: advance, rollEvent: rollEvent, move: move, harvest: harvest, fish: fish, hunt: hunt,
    canCraft: canCraft, craft: craft, canBuild: canBuild, build: build, eat: eat, sleep: sleep,
    trySignal: trySignal, questProgress: questProgress, checkQuests: checkQuests, score: score,
    serialize: serialize, deserialize: deserialize, log: log
  };
})(typeof window !== "undefined" ? window : globalThis);

/* BossCatch — game state, save/load, inventory, shop, dex, quests.
   Copyright (c) WhiskyBoss, All Rights Reserved. Original content only.
   Fingerprint: BOSSCATCH-WBP-1003-7A41C9E2 */
(function () {
  'use strict';
  var root = (typeof window !== 'undefined') ? window : globalThis;
  root.WBP = root.WBP || {};
  var BC = root.WBP.BossCatch = root.WBP.BossCatch || {};
  BC.SAVE_KEY = 'bosscatch-save-v1';
  BC.STARTERS = [1, 13, 25]; // Cindkit (fire), Sprout (leaf), Bubblet (water) — resolved by name below if present

  BC.starterSpecies = function () {
    var wanted = ['Cindkit', 'Sprout', 'Bubblet'];
    var found = [];
    (BC.MONSTERS || []).forEach(function (m) {
      if (wanted.indexOf(m.name) >= 0) found.push(m);
    });
    if (found.length === 3) return found;
    // fallback: first stage-1 fire / leaf / water
    var byType = {};
    (BC.MONSTERS || []).forEach(function (m) {
      if (m.stage === 1 && !byType[m.types[0]]) byType[m.types[0]] = m;
    });
    return [byType.fire, byType.leaf, byType.water].filter(Boolean);
  };

  BC.createGameState = function (opts) {
    opts = opts || {};
    return {
      version: 1,
      playerName: opts.playerName || 'Boss',
      money: opts.money !== undefined ? opts.money : 3000,
      party: [],
      box: [],
      bag: { 'bossball': 10, 'potion': 5, 'bossberry': 3 },
      dexSeen: {},
      dexCaught: {},
      badges: [],
      defeatedTrainers: {},
      quests: {},       // id -> {progress, done, claimed}
      achievements: {},
      mapId: 'bosstown',
      x: 22, y: 18,
      facing: 'down',
      playSeconds: 0,
      steps: 0,
      catches: 0,
      wins: 0,
      losses: 0,
      championDefeated: false,
      settings: { music: true, sfx: true, textSpeed: 'normal', battleAnimations: true },
      flags: {},
      visitedMaps: { bosstown: true },
      createdAt: Date.now(),
      savedAt: null
    };
  };

  BC.markSeen = function (state, speciesId) {
    state.dexSeen[speciesId] = true;
  };
  BC.markCaught = function (state, speciesId) {
    state.dexSeen[speciesId] = true;
    state.dexCaught[speciesId] = true;
  };
  BC.dexCounts = function (state) {
    return {
      seen: Object.keys(state.dexSeen || {}).length,
      caught: Object.keys(state.dexCaught || {}).length,
      total: (BC.MONSTERS || []).length
    };
  };

  BC.addMonster = function (state, mon) {
    BC.markCaught(state, mon.speciesId);
    state.catches = (state.catches || 0) + 1;
    if (state.party.length < BC.PARTY_SIZE) {
      state.party.push(mon);
      return { where: 'party', index: state.party.length - 1 };
    }
    if (state.box.length < BC.BOX_SIZE) {
      state.box.push(mon);
      return { where: 'box', index: state.box.length - 1 };
    }
    return { where: 'released', index: -1 };
  };
  BC.healParty = function (state) {
    state.party.forEach(function (m) { BC.fullHeal(m); });
    state.flags.heals = (state.flags.heals || 0) + 1;
    BC.questProgress(state, 'heal', 1);
  };
  BC.partyAlive = function (state) {
    return state.party.some(function (m) { return m.hp > 0; });
  };
  BC.firstAliveIndex = function (state) {
    return state.party.findIndex(function (m) { return m.hp > 0; });
  };
  BC.swapPartyBox = function (state, partyIndex, boxIndex) {
    if (partyIndex < 0 || partyIndex >= state.party.length) return false;
    if (boxIndex === -1) { // deposit
      if (state.party.length <= 1) return false;
      state.box.push(state.party.splice(partyIndex, 1)[0]);
      return true;
    }
    if (boxIndex < 0 || boxIndex >= state.box.length) return false;
    var tmp = state.party[partyIndex];
    state.party[partyIndex] = state.box[boxIndex];
    state.box[boxIndex] = tmp;
    return true;
  };
  BC.withdrawFromBox = function (state, boxIndex) {
    if (state.party.length >= BC.PARTY_SIZE) return false;
    if (boxIndex < 0 || boxIndex >= state.box.length) return false;
    state.party.push(state.box.splice(boxIndex, 1)[0]);
    return true;
  };
  BC.releaseMonster = function (state, where, index) {
    var arr = where === 'party' ? state.party : state.box;
    if (where === 'party' && state.party.length <= 1) return null;
    if (index < 0 || index >= arr.length) return null;
    return arr.splice(index, 1)[0];
  };
  BC.reorderParty = function (state, from, to) {
    if (from < 0 || to < 0 || from >= state.party.length || to >= state.party.length) return false;
    var m = state.party.splice(from, 1)[0];
    state.party.splice(to, 0, m);
    return true;
  };

  // ---------- Bag / items ----------
  BC.bagCount = function (state, itemId) { return state.bag[itemId] || 0; };
  BC.addItem = function (state, itemId, qty) {
    qty = qty || 1;
    state.bag[itemId] = BC.clamp((state.bag[itemId] || 0) + qty, 0, 999);
    return state.bag[itemId];
  };
  BC.removeItem = function (state, itemId, qty) {
    qty = qty || 1;
    if ((state.bag[itemId] || 0) < qty) return false;
    state.bag[itemId] -= qty;
    if (state.bag[itemId] <= 0) delete state.bag[itemId];
    return true;
  };
  BC.bagList = function (state, category) {
    return Object.keys(state.bag).map(function (id) {
      return { item: BC.itemById[id], qty: state.bag[id] };
    }).filter(function (e) {
      return e.item && (!category || e.item.category === category);
    }).sort(function (a, b) { return a.item.name.localeCompare(b.item.name); });
  };
  // Returns {ok, message, evolved?}
  BC.useItemOnMonster = function (state, itemId, mon) {
    var item = BC.itemById[itemId];
    if (!item) return { ok: false, message: 'Unknown item.' };
    if (BC.bagCount(state, itemId) <= 0) return { ok: false, message: 'None left!' };
    var eff = item.effect || {};
    var name = BC.displayName(mon);
    switch (eff.kind) {
      case 'heal': {
        if (mon.hp <= 0) return { ok: false, message: name + ' has fainted. Use a Revive.' };
        if (mon.hp >= mon.maxHp && !eff.curesStatus) return { ok: false, message: 'HP is already full.' };
        var healed = BC.healMonster(mon, eff.amount);
        if (eff.curesStatus) mon.status = null;
        BC.removeItem(state, itemId);
        return { ok: true, message: name + ' recovered ' + healed + ' HP!' };
      }
      case 'cure': {
        if (!mon.status) return { ok: false, message: name + ' has no status problem.' };
        if (eff.status !== 'all' && mon.status !== eff.status)
          return { ok: false, message: 'That will not cure ' + BC.STATUS_INFO[mon.status].name + '.' };
        mon.status = null; mon.statusTurns = 0;
        BC.removeItem(state, itemId);
        return { ok: true, message: name + ' was cured!' };
      }
      case 'revive': {
        if (mon.hp > 0) return { ok: false, message: name + ' has not fainted.' };
        mon.hp = Math.max(1, Math.floor(mon.maxHp * eff.fraction));
        mon.status = null;
        BC.removeItem(state, itemId);
        return { ok: true, message: name + ' was revived!' };
      }
      case 'pp': {
        var restored = 0;
        mon.moves.forEach(function (slot) {
          if (eff.allMoves || restored === 0) {
            var before = slot.pp;
            slot.pp = BC.clamp(slot.pp + eff.amount, 0, slot.maxPp);
            restored += slot.pp - before;
          }
        });
        if (!restored) return { ok: false, message: 'PP is already full.' };
        BC.removeItem(state, itemId);
        return { ok: true, message: name + "'s PP was restored!" };
      }
      case 'evolve': {
        if (!BC.canEvolveWithItem(mon, itemId))
          return { ok: false, message: 'It has no effect on ' + name + '.' };
        BC.removeItem(state, itemId);
        var res = BC.evolve(mon);
        BC.markCaught(state, mon.speciesId);
        BC.questProgress(state, 'evolve', 1);
        return { ok: true, evolved: res, message: res.from + ' evolved into ' + res.to + '!' };
      }
      case 'ev': {
        if ((mon.evs[eff.stat] || 0) >= 252) return { ok: false, message: 'No further effect.' };
        mon.evs[eff.stat] = BC.clamp((mon.evs[eff.stat] || 0) + eff.amount, 0, 252);
        BC.refreshStats(mon, true);
        BC.removeItem(state, itemId);
        return { ok: true, message: name + "'s " + eff.stat.toUpperCase() + ' grew!' };
      }
      case 'friendship': {
        mon.friendship = BC.clamp(mon.friendship + eff.amount, 0, 255);
        BC.removeItem(state, itemId);
        return { ok: true, message: name + ' looks happier!' };
      }
      default:
        if (item.category === 'berry' || item.category === 'held') {
          return BC.giveHeldItem(state, itemId, mon);
        }
        return { ok: false, message: "Can't use that here." };
    }
  };
  BC.giveHeldItem = function (state, itemId, mon) {
    if (BC.bagCount(state, itemId) <= 0) return { ok: false, message: 'None left!' };
    var old = mon.heldItem;
    BC.removeItem(state, itemId);
    if (old) BC.addItem(state, old, 1);
    mon.heldItem = itemId;
    return { ok: true, message: BC.displayName(mon) + ' now holds ' + BC.itemById[itemId].name + '.' };
  };
  BC.takeHeldItem = function (state, mon) {
    if (!mon.heldItem) return { ok: false, message: 'Holding nothing.' };
    BC.addItem(state, mon.heldItem, 1);
    var n = BC.itemById[mon.heldItem].name;
    mon.heldItem = null;
    return { ok: true, message: 'Took the ' + n + '.' };
  };

  // ---------- Shop ----------
  BC.shopForMap = function (mapId) {
    var found = null;
    (BC.SHOPS || []).forEach(function (s) { if (s.map === mapId) found = s; });
    return found || (BC.SHOPS || [])[0] || null;
  };
  BC.buyItem = function (state, itemId, qty) {
    qty = qty || 1;
    var item = BC.itemById[itemId];
    if (!item || !item.price) return { ok: false, message: 'Not for sale.' };
    var cost = item.price * qty;
    if (state.money < cost) return { ok: false, message: 'Not enough money!' };
    state.money -= cost;
    BC.addItem(state, itemId, qty);
    return { ok: true, message: 'Bought ' + qty + ' × ' + item.name + '.', cost: cost };
  };
  BC.sellItem = function (state, itemId, qty) {
    qty = qty || 1;
    var item = BC.itemById[itemId];
    if (!item || !item.sellPrice) return { ok: false, message: "Can't sell that." };
    if (!BC.removeItem(state, itemId, qty)) return { ok: false, message: 'Not enough in bag.' };
    var gain = item.sellPrice * qty;
    state.money += gain;
    return { ok: true, message: 'Sold ' + qty + ' × ' + item.name + '.', gain: gain };
  };

  // ---------- Quests & achievements ----------
  BC.questProgress = function (state, kind, amount, param) {
    var completed = [];
    (BC.QUESTS || []).forEach(function (q) {
      if (q.kind !== kind) return;
      if (param !== undefined && q.param !== undefined && kind === 'catch-type' && q.param !== param) return;
      var rec = state.quests[q.id] = state.quests[q.id] || { progress: 0, done: false, claimed: false };
      if (rec.done) return;
      if ((q.prereqBadges || 0) > state.badges.length) return;
      rec.progress += amount || 1;
      if (rec.progress >= q.target) {
        rec.done = true;
        completed.push(q);
      }
    });
    return completed;
  };
  BC.claimQuest = function (state, questId) {
    var q = null;
    (BC.QUESTS || []).forEach(function (x) { if (x.id === questId) q = x; });
    var rec = state.quests[questId];
    if (!q || !rec || !rec.done || rec.claimed) return { ok: false, message: 'Not ready to claim.' };
    rec.claimed = true;
    state.money += q.rewardMoney;
    if (q.rewardItem) BC.addItem(state, q.rewardItem, 1);
    return { ok: true, message: 'Quest complete! +' + q.rewardMoney + ' money' +
      (q.rewardItem ? ', got ' + BC.itemById[q.rewardItem].name : '') + '.' };
  };
  BC.checkAchievements = function (state) {
    var counts = BC.dexCounts(state);
    var checks = {
      'ach-1': state.catches >= 1, 'ach-2': counts.caught >= 20, 'ach-3': counts.caught >= 100,
      'ach-5': state.badges.length >= 1, 'ach-6': state.championDefeated,
      'ach-7': state.money >= 50000, 'ach-9': state.party.length >= 6,
      'ach-10': state.box.length >= 30, 'ach-12': Object.keys(state.visitedMaps).length >= (BC.MAPS || []).length,
      'ach-13': Object.keys(state.defeatedTrainers).length >= 30
    };
    var newly = [];
    Object.keys(checks).forEach(function (id) {
      if (checks[id] && !state.achievements[id]) {
        state.achievements[id] = Date.now();
        newly.push(id);
      }
    });
    return newly;
  };

  // ---------- Save / load ----------
  function serializeMonster(m) {
    return {
      uid: m.uid, speciesId: m.speciesId, nickname: m.nickname, level: m.level, xp: m.xp,
      ivs: m.ivs, evs: m.evs, nature: m.nature, ability: m.ability,
      hp: m.hp, moves: m.moves, status: m.status, shiny: m.shiny, gender: m.gender,
      friendship: m.friendship, heldItem: m.heldItem, caughtBall: m.caughtBall,
      originalTrainer: m.originalTrainer
    };
  }
  function deserializeMonster(data) {
    if (!data || !BC.monsterById[data.speciesId]) return null;
    var mon = BC.createMonster(data.speciesId, data.level, {
      uid: data.uid, nickname: data.nickname, xp: data.xp, ivs: data.ivs, evs: data.evs,
      nature: data.nature, ability: data.ability, shiny: data.shiny,
      friendship: data.friendship, heldItem: data.heldItem,
      caughtBall: data.caughtBall, originalTrainer: data.originalTrainer,
      moves: (data.moves || []).filter(function (s) { return BC.moveById[s.id]; })
    });
    mon.hp = BC.clamp(data.hp === undefined ? mon.maxHp : data.hp, 0, mon.maxHp);
    mon.status = data.status || null;
    mon.gender = data.gender || mon.gender;
    if (!mon.moves.length) mon.moves = BC.movesForLevel(BC.monsterById[data.speciesId], mon.level);
    return mon;
  }
  BC.serializeState = function (state) {
    return JSON.stringify({
      version: 1,
      playerName: state.playerName, money: state.money,
      party: state.party.map(serializeMonster),
      box: state.box.map(serializeMonster),
      bag: state.bag, dexSeen: state.dexSeen, dexCaught: state.dexCaught,
      badges: state.badges, defeatedTrainers: state.defeatedTrainers,
      quests: state.quests, achievements: state.achievements,
      mapId: state.mapId, x: state.x, y: state.y, facing: state.facing,
      playSeconds: state.playSeconds, steps: state.steps, catches: state.catches,
      wins: state.wins, losses: state.losses,
      championDefeated: state.championDefeated, settings: state.settings,
      flags: state.flags, visitedMaps: state.visitedMaps,
      createdAt: state.createdAt, savedAt: Date.now()
    });
  };
  BC.deserializeState = function (json) {
    var data = typeof json === 'string' ? JSON.parse(json) : json;
    if (!data || data.version !== 1) throw new Error('unsupported save version');
    var state = BC.createGameState({ playerName: data.playerName, money: data.money });
    state.party = (data.party || []).map(deserializeMonster).filter(Boolean).slice(0, BC.PARTY_SIZE);
    state.box = (data.box || []).map(deserializeMonster).filter(Boolean).slice(0, BC.BOX_SIZE);
    state.bag = data.bag || {};
    Object.keys(state.bag).forEach(function (id) {
      if (!BC.itemById[id]) delete state.bag[id];
    });
    state.dexSeen = data.dexSeen || {};
    state.dexCaught = data.dexCaught || {};
    state.badges = data.badges || [];
    state.defeatedTrainers = data.defeatedTrainers || {};
    state.quests = data.quests || {};
    state.achievements = data.achievements || {};
    state.mapId = BC.mapById[data.mapId] ? data.mapId : 'bosstown';
    state.x = data.x || 22; state.y = data.y || 18;
    state.facing = data.facing || 'down';
    state.playSeconds = data.playSeconds || 0;
    state.steps = data.steps || 0;
    state.catches = data.catches || 0;
    state.wins = data.wins || 0;
    state.losses = data.losses || 0;
    state.championDefeated = !!data.championDefeated;
    state.settings = Object.assign(state.settings, data.settings || {});
    state.flags = data.flags || {};
    state.visitedMaps = data.visitedMaps || { bosstown: true };
    state.createdAt = data.createdAt || Date.now();
    state.savedAt = data.savedAt || null;
    return state;
  };
  BC.saveGame = function (state, storage) {
    var json = BC.serializeState(state);
    if (storage && storage.set) storage.set(BC.SAVE_KEY, json);
    else if (typeof localStorage !== 'undefined') localStorage.setItem('wbp:' + BC.SAVE_KEY, json);
    state.savedAt = Date.now();
    return json;
  };
  BC.loadGame = function (storage) {
    var json = null;
    if (storage && storage.get) json = storage.get(BC.SAVE_KEY, null);
    else if (typeof localStorage !== 'undefined') json = localStorage.getItem('wbp:' + BC.SAVE_KEY);
    if (!json) return null;
    try { return BC.deserializeState(json); } catch (e) { return null; }
  };
  BC.hasSave = function (storage) {
    if (storage && storage.get) return !!storage.get(BC.SAVE_KEY, null);
    if (typeof localStorage !== 'undefined') return !!localStorage.getItem('wbp:' + BC.SAVE_KEY);
    return false;
  };
  BC.deleteSave = function (storage) {
    if (storage && storage.set) storage.set(BC.SAVE_KEY, null);
    else if (typeof localStorage !== 'undefined') localStorage.removeItem('wbp:' + BC.SAVE_KEY);
  };

  // ---------- Trainer / gym helpers ----------
  BC.buildTrainerParty = function (trainer, rng) {
    return trainer.team.map(function (slot) {
      return BC.createMonster(slot.species, slot.level, { rng: rng, heldItem: slot.heldItem || null });
    });
  };
  BC.nextGym = function (state) {
    for (var i = 0; i < (BC.GYMS || []).length; i++) {
      if (state.badges.indexOf(BC.GYMS[i].badge) === -1) return BC.GYMS[i];
    }
    return null;
  };
  BC.canChallengeChampion = function (state) {
    return state.badges.length >= (BC.GYMS || []).length;
  };
})();

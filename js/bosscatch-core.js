/* BossCatch — core formulas: stats, XP, damage, catching, evolution, encounters.
   Copyright (c) WhiskyBoss, All Rights Reserved. Original monsters, names and art.
   Fingerprint: BOSSCATCH-WBP-1003-7A41C9E2 */
(function () {
  'use strict';
  var root = (typeof window !== 'undefined') ? window : globalThis;
  root.WBP = root.WBP || {};
  var BC = root.WBP.BossCatch = root.WBP.BossCatch || {};
  BC.VERSION = '1.0.0';
  BC.SHINY_RATE = 256;
  BC.MAX_LEVEL = 100;
  BC.PARTY_SIZE = 6;
  BC.BOX_SIZE = 240;

  // ---------- RNG ----------
  BC.makeRng = function (seed) {
    var s = (seed >>> 0) || 0x9e3779b9;
    return function () {
      s ^= s << 13; s >>>= 0;
      s ^= s >> 17;
      s ^= s << 5; s >>>= 0;
      return s / 4294967296;
    };
  };
  BC.rng = Math.random;
  function rand(rng) { return (typeof rng === 'function' ? rng : Math.random)(); }
  BC.randInt = function (rng, lo, hi) { return lo + Math.floor(rand(rng) * (hi - lo + 1)); };
  BC.pick = function (rng, arr) { return arr[Math.floor(rand(rng) * arr.length)]; };
  BC.clamp = function (v, lo, hi) { return Math.max(lo, Math.min(hi, v)); };

  // ---------- Types ----------
  BC.effectiveness = function (moveType, defenderTypes) {
    var chart = BC.TYPE_CHART || {};
    var row = chart[moveType] || {};
    var mult = 1;
    (defenderTypes || []).forEach(function (t) {
      if (row[t] !== undefined) mult *= row[t];
    });
    return mult;
  };
  BC.effectivenessLabel = function (mult) {
    if (mult === 0) return 'It has no effect…';
    if (mult >= 4) return 'It is devastatingly effective!';
    if (mult > 1) return 'It is super effective!';
    if (mult <= 0.25) return 'It barely scratches…';
    if (mult < 1) return 'It is not very effective…';
    return '';
  };
  BC.defensiveProfile = function (types) {
    var out = {};
    (BC.TYPES || []).forEach(function (t) { out[t] = BC.effectiveness(t, types); });
    return out;
  };
  BC.weaknesses = function (types) {
    var p = BC.defensiveProfile(types);
    return Object.keys(p).filter(function (t) { return p[t] > 1; });
  };
  BC.resistances = function (types) {
    var p = BC.defensiveProfile(types);
    return Object.keys(p).filter(function (t) { return p[t] < 1 && p[t] > 0; });
  };
  BC.immunities = function (types) {
    var p = BC.defensiveProfile(types);
    return Object.keys(p).filter(function (t) { return p[t] === 0; });
  };

  // ---------- XP curves ----------
  BC.xpForLevel = function (growth, level) {
    level = BC.clamp(Math.floor(level) || 1, 1, BC.MAX_LEVEL);
    var n = level;
    switch (growth) {
      case 'fast': return Math.floor(0.8 * n * n * n);
      case 'slow': return Math.floor(1.25 * n * n * n);
      case 'medium-slow':
        return Math.max(0, Math.floor(1.2 * n * n * n - 15 * n * n + 100 * n - 140));
      case 'erratic':
        if (n <= 50) return Math.floor(n * n * n * (100 - n) / 50);
        if (n <= 68) return Math.floor(n * n * n * (150 - n) / 100);
        if (n <= 98) return Math.floor(n * n * n * ((1911 - 10 * n) / 3) / 500);
        return Math.floor(n * n * n * (160 - n) / 100);
      case 'fluctuating':
        if (n <= 15) return Math.floor(n * n * n * ((Math.floor((n + 1) / 3) + 24) / 50));
        if (n <= 36) return Math.floor(n * n * n * ((n + 14) / 50));
        return Math.floor(n * n * n * ((Math.floor(n / 2) + 32) / 50));
      case 'medium':
      default: return n * n * n;
    }
  };
  BC.levelForXp = function (growth, xp) {
    var lo = 1, hi = BC.MAX_LEVEL;
    while (lo < hi) {
      var mid = Math.ceil((lo + hi) / 2);
      if (BC.xpForLevel(growth, mid) <= xp) lo = mid; else hi = mid - 1;
    }
    return lo;
  };
  BC.xpToNextLevel = function (mon) {
    var sp = BC.monsterById[mon.speciesId];
    if (!sp || mon.level >= BC.MAX_LEVEL) return 0;
    return BC.xpForLevel(sp.growth, mon.level + 1) - mon.xp;
  };
  BC.xpYield = function (defeated, opts) {
    opts = opts || {};
    var sp = BC.monsterById[defeated.speciesId];
    var base = sp ? sp.baseXp : 64;
    var xp = Math.floor(base * defeated.level / 7);
    if (opts.trainer) xp = Math.floor(xp * 1.5);
    if (opts.luckyEgg) xp = Math.floor(xp * 1.5);
    if (opts.traded) xp = Math.floor(xp * 1.5);
    return Math.max(1, xp);
  };

  // ---------- Stats ----------
  BC.STAT_KEYS = ['hp', 'atk', 'def', 'spa', 'spd', 'spe'];
  BC.natureModifier = function (natureId, stat) {
    var n = null;
    (BC.NATURES || []).forEach(function (x) { if (x.id === natureId) n = x; });
    if (!n) return 1;
    if (n.up === stat) return 1.1;
    if (n.down === stat) return 0.9;
    return 1;
  };
  BC.calcStat = function (base, level, iv, ev, natureId, stat) {
    iv = iv === undefined ? 15 : iv;
    ev = ev || 0;
    if (stat === 'hp') {
      return Math.floor((2 * base + iv + Math.floor(ev / 4)) * level / 100) + level + 10;
    }
    var core = Math.floor((2 * base + iv + Math.floor(ev / 4)) * level / 100) + 5;
    return Math.floor(core * BC.natureModifier(natureId, stat));
  };
  BC.calcStats = function (species, level, ivs, evs, natureId) {
    var out = {};
    BC.STAT_KEYS.forEach(function (k) {
      out[k] = BC.calcStat(species.baseStats[k], level,
        ivs ? ivs[k] : 15, evs ? evs[k] : 0, natureId, k);
    });
    return out;
  };
  BC.stageMultiplier = function (stage, isAccuracy) {
    stage = BC.clamp(stage || 0, -6, 6);
    if (isAccuracy) {
      return stage >= 0 ? (3 + stage) / 3 : 3 / (3 - stage);
    }
    return stage >= 0 ? (2 + stage) / 2 : 2 / (2 - stage);
  };
  BC.effectiveStat = function (mon, stat, stages) {
    var base = mon.stats[stat];
    var mult = BC.stageMultiplier(stages ? stages[stat] : 0, false);
    var v = Math.floor(base * mult);
    if (stat === 'spe' && mon.status === 'paralyze') v = Math.floor(v / 2);
    if (stat === 'atk' && mon.status === 'burn') v = Math.floor(v / 2);
    if (mon.heldItem === 'choice-band' && stat === 'atk') v = Math.floor(v * 1.5);
    if (mon.heldItem === 'choice-specs' && stat === 'spa') v = Math.floor(v * 1.5);
    if (mon.heldItem === 'choice-scarf' && stat === 'spe') v = Math.floor(v * 1.5);
    return Math.max(1, v);
  };

  // ---------- Monster instances ----------
  var uidCounter = 1;
  BC.movesForLevel = function (species, level) {
    var learned = species.learnset.filter(function (e) { return e.level <= level; });
    var last4 = learned.slice(-4);
    return last4.map(function (e) {
      var mv = BC.moveById[e.move];
      return { id: e.move, pp: mv ? mv.pp : 10, maxPp: mv ? mv.pp : 10 };
    });
  };
  BC.createMonster = function (speciesId, level, opts) {
    opts = opts || {};
    var sp = BC.monsterById[speciesId];
    if (!sp) throw new Error('unknown species ' + speciesId);
    level = BC.clamp(level || 5, 1, BC.MAX_LEVEL);
    var rng = opts.rng;
    var ivs = {}, evs = {};
    BC.STAT_KEYS.forEach(function (k) {
      ivs[k] = opts.ivs && opts.ivs[k] !== undefined ? opts.ivs[k] : BC.randInt(rng, 0, 31);
      evs[k] = opts.evs && opts.evs[k] ? opts.evs[k] : 0;
    });
    var nature = opts.nature || (BC.NATURES ? BC.pick(rng, BC.NATURES).id : 'hardy');
    var stats = BC.calcStats(sp, level, ivs, evs, nature);
    var shiny = opts.shiny !== undefined ? !!opts.shiny
      : rand(rng) < 1 / BC.SHINY_RATE;
    var gender = '—';
    if (sp.genderRatio > 0 && sp.genderRatio < 1) gender = rand(rng) < sp.genderRatio ? '♂' : '♀';
    else if (sp.genderRatio === 1) gender = '♂';
    return {
      uid: opts.uid || ('m' + (uidCounter++) + '-' + Math.floor(rand(rng) * 1e9).toString(36)),
      speciesId: speciesId,
      nickname: opts.nickname || null,
      level: level,
      xp: opts.xp !== undefined ? opts.xp : BC.xpForLevel(sp.growth, level),
      ivs: ivs, evs: evs, nature: nature,
      ability: opts.ability || BC.pick(rng, sp.abilities),
      stats: stats, maxHp: stats.hp,
      hp: opts.hp !== undefined ? BC.clamp(opts.hp, 0, stats.hp) : stats.hp,
      moves: opts.moves || BC.movesForLevel(sp, level),
      status: opts.status || null,
      statusTurns: 0,
      shiny: shiny, gender: gender,
      friendship: opts.friendship !== undefined ? opts.friendship : sp.baseFriendship,
      heldItem: opts.heldItem || null,
      caughtBall: opts.caughtBall || 'bossball',
      originalTrainer: opts.originalTrainer || 'Boss'
    };
  };
  BC.displayName = function (mon) {
    if (mon.nickname) return mon.nickname;
    var sp = BC.monsterById[mon.speciesId];
    return sp ? sp.name : '???';
  };
  BC.refreshStats = function (mon, keepHpFraction) {
    var sp = BC.monsterById[mon.speciesId];
    var frac = mon.maxHp ? mon.hp / mon.maxHp : 1;
    mon.stats = BC.calcStats(sp, mon.level, mon.ivs, mon.evs, mon.nature);
    mon.maxHp = mon.stats.hp;
    mon.hp = keepHpFraction ? Math.round(mon.maxHp * frac) : BC.clamp(mon.hp, 0, mon.maxHp);
    return mon;
  };
  BC.isFainted = function (mon) { return mon.hp <= 0; };
  BC.healMonster = function (mon, amount) {
    var before = mon.hp;
    mon.hp = BC.clamp(mon.hp + (amount === undefined ? mon.maxHp : amount), 0, mon.maxHp);
    return mon.hp - before;
  };
  BC.fullHeal = function (mon) {
    mon.hp = mon.maxHp;
    mon.status = null;
    mon.statusTurns = 0;
    mon.moves.forEach(function (m) { m.pp = m.maxPp; });
    return mon;
  };

  // ---------- Levelling & evolution ----------
  BC.gainXp = function (mon, amount) {
    var events = [];
    var sp = BC.monsterById[mon.speciesId];
    if (!sp || mon.level >= BC.MAX_LEVEL) return events;
    mon.xp += amount;
    var newLevel = BC.levelForXp(sp.growth, mon.xp);
    while (mon.level < newLevel) {
      mon.level += 1;
      var oldMax = mon.maxHp;
      BC.refreshStats(mon, false);
      mon.hp += (mon.maxHp - oldMax);
      events.push({ type: 'levelup', level: mon.level, name: BC.displayName(mon) });
      sp.learnset.forEach(function (e) {
        if (e.level === mon.level && !mon.moves.some(function (m) { return m.id === e.move; })) {
          var mv = BC.moveById[e.move];
          if (mon.moves.length < 4) {
            mon.moves.push({ id: e.move, pp: mv.pp, maxPp: mv.pp });
            events.push({ type: 'learned', move: e.move, moveName: mv.name });
          } else {
            events.push({ type: 'can-learn', move: e.move, moveName: mv.name });
          }
        }
      });
      var evo = BC.pendingEvolution(mon);
      if (evo) events.push({ type: 'can-evolve', to: evo.to });
    }
    return events;
  };
  BC.pendingEvolution = function (mon) {
    var sp = BC.monsterById[mon.speciesId];
    if (!sp || !sp.evolution) return null;
    if (mon.heldItem === 'everstone') return null;
    var ev = sp.evolution;
    if (ev.method === 'level' && mon.level >= ev.level) return ev;
    return null;
  };
  BC.canEvolveWithItem = function (mon, itemId) {
    var sp = BC.monsterById[mon.speciesId];
    if (!sp || !sp.evolution) return false;
    if (mon.heldItem === 'everstone') return false;
    return sp.evolution.method === 'item' && sp.evolution.item === itemId;
  };
  BC.evolve = function (mon) {
    var sp = BC.monsterById[mon.speciesId];
    if (!sp || !sp.evolution) return null;
    var from = sp.name;
    mon.speciesId = sp.evolution.to;
    var nsp = BC.monsterById[mon.speciesId];
    BC.refreshStats(mon, true);
    if (mon.hp <= 0) mon.hp = 1;
    nsp.learnset.forEach(function (e) {
      if (e.level <= mon.level && mon.moves.length < 4 &&
          !mon.moves.some(function (m) { return m.id === e.move; })) {
        var mv = BC.moveById[e.move];
        mon.moves.push({ id: e.move, pp: mv.pp, maxPp: mv.pp });
      }
    });
    mon.friendship = BC.clamp(mon.friendship + 10, 0, 255);
    return { from: from, to: nsp.name, speciesId: nsp.id };
  };

  // ---------- Damage ----------
  BC.critChance = function (move, attacker) {
    var stage = (move.critStage || 0) + (attacker && attacker.heldItem === 'scope-lens' ? 1 : 0);
    return [1 / 24, 1 / 8, 1 / 2, 1][BC.clamp(stage, 0, 3)];
  };
  BC.weatherModifier = function (weather, moveType) {
    if (weather === 'sun') {
      if (moveType === 'fire') return 1.5;
      if (moveType === 'water') return 0.5;
    }
    if (weather === 'rain') {
      if (moveType === 'water') return 1.5;
      if (moveType === 'fire') return 0.5;
    }
    if (weather === 'hail' && moveType === 'ice') return 1.2;
    if (weather === 'ashfall' && moveType === 'fire') return 1.2;
    if (weather === 'static-storm' && moveType === 'electric') return 1.2;
    return 1;
  };
  BC.damageCalc = function (attacker, defender, move, opts) {
    opts = opts || {};
    var asp = BC.monsterById[attacker.speciesId];
    var dsp = BC.monsterById[defender.speciesId];
    if (!move || move.power <= 0) {
      return { damage: 0, effectiveness: BC.effectiveness(move ? move.type : 'normal', dsp.types),
        crit: false, stab: 1, roll: 1 };
    }
    var eff = BC.effectiveness(move.type, dsp.types);
    if (eff === 0) return { damage: 0, effectiveness: 0, crit: false, stab: 1, roll: 1 };
    var crit = opts.crit !== undefined ? opts.crit
      : rand(opts.rng) < BC.critChance(move, attacker);
    var atkStat = move.category === 'physical' ? 'atk' : 'spa';
    var defStat = move.category === 'physical' ? 'def' : 'spd';
    var aStages = crit ? Object.assign({}, opts.attackerStages, { atk: Math.max(0, (opts.attackerStages || {}).atk || 0), spa: Math.max(0, (opts.attackerStages || {}).spa || 0) }) : opts.attackerStages;
    var dStages = crit ? Object.assign({}, opts.defenderStages, { def: Math.min(0, (opts.defenderStages || {}).def || 0), spd: Math.min(0, (opts.defenderStages || {}).spd || 0) }) : opts.defenderStages;
    var atk = BC.effectiveStat(attacker, atkStat, aStages);
    var def = BC.effectiveStat(defender, defStat, dStages);
    if (crit && attacker.status === 'burn' && atkStat === 'atk') atk *= 2; // crit ignores burn drop approx
    var base = Math.floor(Math.floor(Math.floor(2 * attacker.level / 5 + 2) * move.power * atk / def) / 50) + 2;
    var stab = asp.types.indexOf(move.type) >= 0
      ? (attacker.ability === 'adaptability' ? 2 : 1.5) : 1;
    var roll = opts.roll !== undefined ? opts.roll : (0.85 + rand(opts.rng) * 0.15);
    var weather = BC.weatherModifier(opts.weather, move.type);
    var abilityMod = 1;
    var ab = BC.abilityById ? BC.abilityById[attacker.ability] : null;
    if (ab && ab.kind === 'low-hp-boost' && ab.param === move.type && attacker.hp <= attacker.maxHp / 3) abilityMod *= ab.value;
    if (ab && ab.kind === 'contact-boost' && move.contact) abilityMod *= ab.value;
    if (ab && ab.kind === 'sheer' && move.effect && move.effect.kind !== 'none') abilityMod *= ab.value;
    var dab = BC.abilityById ? BC.abilityById[defender.ability] : null;
    if (dab && dab.kind === 'resist' && dab.param === move.type) abilityMod *= dab.value;
    if (dab && dab.kind === 'thick-fat' || (dab && dab.kind === 'resist-two' && (move.type === 'fire' || move.type === 'ice'))) abilityMod *= 0.5;
    if (dab && dab.kind === 'full-hp-shield' && defender.hp >= defender.maxHp) abilityMod *= 0.5;
    var itemMod = 1;
    if (attacker.heldItem === 'life-orb') itemMod *= 1.3;
    if (attacker.heldItem === 'expert-belt' && eff > 1) itemMod *= 1.2;
    if (attacker.heldItem === 'muscle-band' && move.category === 'physical') itemMod *= 1.1;
    if (attacker.heldItem === 'wise-glasses' && move.category === 'special') itemMod *= 1.1;
    var damage = Math.floor(base * stab * eff * (crit ? 1.5 : 1) * weather * abilityMod * itemMod * roll);
    return { damage: Math.max(1, damage), effectiveness: eff, crit: crit, stab: stab, roll: roll, weather: weather };
  };
  BC.accuracyCheck = function (attacker, defender, move, opts) {
    opts = opts || {};
    if (move.accuracy >= 100 && !opts.attackerStages && !opts.defenderStages) return true;
    var accStage = (opts.attackerStages && opts.attackerStages.acc) || 0;
    var evaStage = (opts.defenderStages && opts.defenderStages.eva) || 0;
    var chance = move.accuracy / 100 *
      BC.stageMultiplier(accStage, true) / BC.stageMultiplier(evaStage, true);
    if (opts.weather === 'hail' && defender.ability === 'snow-cloak') chance /= 1.25;
    if (opts.weather === 'ashfall' && defender.ability === 'sand-veil') chance /= 1.25;
    return rand(opts.rng) < BC.clamp(chance, 0.05, 1);
  };

  // ---------- Status ----------
  BC.STATUS_INFO = {
    poison: { name: 'Poison', icon: '☠', color: '#a040a0', catchBonus: 1.5 },
    burn: { name: 'Burn', icon: '🔥', color: '#e8641e', catchBonus: 1.5 },
    paralyze: { name: 'Paralysis', icon: '⚡', color: '#e8c51c', catchBonus: 1.5 },
    sleep: { name: 'Sleep', icon: '💤', color: '#8a8aa8', catchBonus: 2.5 },
    freeze: { name: 'Freeze', icon: '❄', color: '#7fd4e8', catchBonus: 2.5 }
  };
  BC.canInflictStatus = function (mon, status) {
    if (mon.status) return false;
    var sp = BC.monsterById[mon.speciesId];
    var types = sp ? sp.types : [];
    if (status === 'burn' && (types.indexOf('fire') >= 0 || mon.ability === 'water-veil')) return false;
    if (status === 'freeze' && types.indexOf('ice') >= 0) return false;
    if (status === 'paralyze' && types.indexOf('electric') >= 0) return false;
    if (status === 'poison' && types.indexOf('ghost') >= 0) return false;
    if (status === 'sleep' && mon.ability === 'insomnia') return false;
    return true;
  };
  BC.statusTickDamage = function (mon) {
    if (mon.status === 'poison') return Math.max(1, Math.floor(mon.maxHp / 8));
    if (mon.status === 'burn') return Math.max(1, Math.floor(mon.maxHp / 16));
    return 0;
  };

  // ---------- Catching ----------
  BC.ballMultiplier = function (ballId, mon, opts) {
    opts = opts || {};
    var item = BC.itemById ? BC.itemById[ballId] : null;
    var base = item && item.effect ? item.effect.multiplier : 1;
    var sp = BC.monsterById[mon.speciesId];
    switch (ballId) {
      case 'quick-bossball': return opts.turn === 1 ? 5 : 1;
      case 'dusk-bossball': return (opts.night || opts.cave) ? 3 : 1;
      case 'net-bossball':
        return sp && (sp.types.indexOf('water') >= 0 || sp.types.indexOf('leaf') >= 0) ? 3.5 : 1;
      case 'timer-bossball': return Math.min(4, 1 + (opts.turn || 1) * 0.3);
      case 'repeat-bossball': return opts.alreadyCaught ? 3.5 : 1;
      case 'nest-bossball': return Math.max(1, (41 - mon.level) / 10);
      default: return base;
    }
  };
  BC.catchRateCalc = function (mon, ballId, opts) {
    opts = opts || {};
    if (ballId === 'master-bossball') return 1;
    var sp = BC.monsterById[mon.speciesId];
    var rate = sp ? sp.catchRate : 45;
    var ball = BC.ballMultiplier(ballId, mon, opts);
    var statusBonus = mon.status && BC.STATUS_INFO[mon.status]
      ? BC.STATUS_INFO[mon.status].catchBonus : 1;
    var hpFactor = (3 * mon.maxHp - 2 * mon.hp) / (3 * mon.maxHp);
    var a = hpFactor * rate * ball * statusBonus * (opts.aimBonus || 1);
    // Saturating curve: full-HP common monster + basic ball ≈ 30%,
    // 1 HP + sleep ≈ 93%, better balls/aim still visibly help.
    var p = 1 - Math.exp(-a / 180);
    return BC.clamp(p, 0.001, 0.999);
  };
  BC.attemptCatch = function (mon, ballId, opts) {
    opts = opts || {};
    var p = BC.catchRateCalc(mon, ballId, opts);
    // four shake checks, each with p^(1/4) so overall success = p
    var shakeP = Math.pow(p, 0.25);
    var shakes = 0;
    for (var i = 0; i < 4; i++) {
      if (rand(opts.rng) < shakeP) shakes++;
      else break;
    }
    var caught = shakes >= 4 || ballId === 'master-bossball';
    if (caught) shakes = 4;
    return { caught: caught, shakes: shakes, probability: p, ball: ballId };
  };
  BC.aimBonusForTiming = function (offsetMs) {
    var a = Math.abs(offsetMs);
    if (a <= 60) return { bonus: 1.6, label: 'Excellent!' };
    if (a <= 140) return { bonus: 1.35, label: 'Great!' };
    if (a <= 260) return { bonus: 1.15, label: 'Nice!' };
    if (a <= 450) return { bonus: 1.0, label: 'Good' };
    return { bonus: 0.8, label: 'Wobbly…' };
  };

  // ---------- Encounters ----------
  BC.encounterTable = function (mapId, method, timeOfDay) {
    var map = BC.mapById ? BC.mapById[mapId] : null;
    if (!map) return [];
    return map.encounters.filter(function (e) {
      if (method && e.method !== method && !(method === 'grass' && e.method === 'grass')) {
        if (!(method === 'fish' && (e.method === 'fish' || e.method === 'surf'))) return false;
      }
      if (timeOfDay && e.time !== 'any' && e.time !== timeOfDay) return false;
      return true;
    });
  };
  BC.rollEncounter = function (mapId, opts) {
    opts = opts || {};
    var table = BC.encounterTable(mapId, opts.method || 'grass', opts.timeOfDay);
    if (!table.length) table = BC.encounterTable(mapId, null, null);
    if (!table.length) return null;
    var total = table.reduce(function (s, e) { return s + e.weight; }, 0);
    var roll = rand(opts.rng) * total;
    var chosen = table[table.length - 1];
    for (var i = 0; i < table.length; i++) {
      roll -= table[i].weight;
      if (roll <= 0) { chosen = table[i]; break; }
    }
    var level = BC.randInt(opts.rng, chosen.minLevel, chosen.maxLevel);
    return { speciesId: chosen.species, level: level, method: chosen.method };
  };
  BC.encounterChance = function (mapId, opts) {
    opts = opts || {};
    var map = BC.mapById ? BC.mapById[mapId] : null;
    var base = map ? map.encounterRate : 0.1;
    if (opts.repel) return 0;
    if (opts.method === 'fish') return 0.65;
    return base;
  };

  // ---------- Flee ----------
  BC.fleeChance = function (playerMon, foeMon, attempts) {
    if (playerMon.ability === 'run-away') return 1;
    var ps = BC.effectiveStat(playerMon, 'spe');
    var fs = BC.effectiveStat(foeMon, 'spe');
    if (ps >= fs) return 1;
    return BC.clamp((ps * 128 / fs + 30 * (attempts || 1)) / 256, 0.05, 0.95);
  };
})();

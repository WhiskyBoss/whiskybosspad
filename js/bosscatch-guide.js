/* BossCatch — guide systems: tutors, breeding, rematches, events, contests.
   Copyright (c) WhiskyBoss, All Rights Reserved. Original content only.
   Fingerprint: BOSSCATCH-WBP-1003-7A41C9E2 */
(function () {
  'use strict';
  var root = (typeof window !== 'undefined') ? window : globalThis;
  root.WBP = root.WBP || {};
  var BC = root.WBP.BossCatch = root.WBP.BossCatch || {};

  BC.matchupNote = function (attackerType, defenderType) {
    var found = null;
    (BC.TYPE_MATCHUP_NOTES || []).forEach(function (n) {
      if (n.attacker === attackerType && n.defender === defenderType) found = n;
    });
    return found;
  };
  BC.bestAttackType = function (defenderTypes) {
    var best = null, bestMult = -1;
    (BC.TYPES || []).forEach(function (t) {
      var m = BC.effectiveness(t, defenderTypes);
      if (m > bestMult) { bestMult = m; best = t; }
    });
    return { type: best, multiplier: bestMult };
  };
  BC.tutorsOnMap = function (mapId) {
    return (BC.MOVE_TUTORS || []).filter(function (t) { return t.map === mapId; });
  };
  BC.teachMove = function (state, tutorId, mon, replaceIndex) {
    var tutor = null;
    (BC.MOVE_TUTORS || []).forEach(function (t) { if (t.id === tutorId) tutor = t; });
    if (!tutor) return { ok: false, message: 'Tutor not found.' };
    if (state.badges.length < tutor.requiredBadges) {
      return { ok: false, message: 'Requires ' + tutor.requiredBadges + ' badges.' };
    }
    if (state.money < tutor.cost) return { ok: false, message: 'Not enough money.' };
    if (mon.moves.some(function (s) { return s.id === tutor.move; })) {
      return { ok: false, message: BC.displayName(mon) + ' already knows ' + tutor.moveName + '.' };
    }
    var mv = BC.moveById[tutor.move];
    if (mon.moves.length >= 4 && replaceIndex === undefined) {
      return { ok: false, needsReplace: true,
        message: BC.displayName(mon) + ' must forget a move to learn ' + tutor.moveName + '.' };
    }
    state.money -= tutor.cost;
    if (mon.moves.length < 4) mon.moves.push({ id: mv.id, pp: mv.pp, maxPp: mv.pp });
    else mon.moves[replaceIndex] = { id: mv.id, pp: mv.pp, maxPp: mv.pp };
    mon.friendship = BC.clamp(mon.friendship + 5, 0, 255);
    return { ok: true, message: BC.displayName(mon) + ' learned ' + tutor.moveName + '!' };
  };
  BC.breedingInfo = function (speciesId) {
    var sp = BC.monsterById[speciesId];
    if (!sp) return null;
    var found = null;
    (BC.BREEDING || []).forEach(function (b) { if (b.chain === sp.chain) found = b; });
    return found;
  };
  BC.canBreed = function (a, b) {
    if (!a || !b || a.uid === b.uid) return false;
    var ia = BC.breedingInfo(a.speciesId);
    var ib = BC.breedingInfo(b.speciesId);
    if (!ia || !ib) return false;
    return ia.eggGroups.some(function (g) { return ib.eggGroups.indexOf(g) >= 0; });
  };
  BC.makeEgg = function (state, parentA, parentB, rng) {
    if (!BC.canBreed(parentA, parentB)) return { ok: false, message: 'These two cannot breed.' };
    var baseSpecies = BC.monsterById[parentA.speciesId].chain;
    var baby = (BC.MONSTERS || []).find(function (m) {
      return m.chain === baseSpecies && m.stage === 1;
    });
    var info = BC.breedingInfo(baby.id);
    var egg = {
      speciesId: baby.id,
      stepsRemaining: info.hatchSteps,
      eggMoves: info.eggMoves.map(function (e) { return e.move; }),
      shiny: (rng || Math.random)() < 1 / 128 // breeding doubles shiny odds
    };
    state.flags.eggs = state.flags.eggs || [];
    state.flags.eggs.push(egg);
    return { ok: true, egg: egg, message: 'Received an egg! Walk to hatch it.' };
  };
  BC.walkEggs = function (state, steps, rng) {
    var hatched = [];
    state.flags.eggs = (state.flags.eggs || []).filter(function (egg) {
      egg.stepsRemaining -= steps || 1;
      if (egg.stepsRemaining > 0) return true;
      var baby = BC.createMonster(egg.speciesId, 1, { rng: rng, shiny: egg.shiny });
      if (egg.eggMoves.length && baby.moves.length < 4) {
        var mv = BC.moveById[egg.eggMoves[0]];
        if (mv && !baby.moves.some(function (s) { return s.id === mv.id; })) {
          baby.moves.push({ id: mv.id, pp: mv.pp, maxPp: mv.pp });
        }
      }
      BC.addMonster(state, baby);
      hatched.push(baby);
      return false;
    });
    return hatched;
  };
  BC.rematchFor = function (trainerId) {
    var found = null;
    (BC.REMATCHES || []).forEach(function (r) { if (r.trainerId === trainerId) found = r; });
    return found;
  };
  BC.eventForDay = function (date) {
    var day = (date || new Date()).getDay();
    return (BC.DAILY_EVENTS || []).filter(function (e) { return e.weekday === day; });
  };
  BC.contestScore = function (mon, category) {
    var sp = BC.monsterById[mon.speciesId];
    var statByCat = { Cool: 'atk', Beauty: 'spa', Cute: 'hp', Smart: 'spd', Tough: 'def' };
    var stat = statByCat[category] || 'atk';
    var moveBonus = mon.moves.reduce(function (sum, slot) {
      var mv = BC.moveById[slot.id];
      return sum + (mv && sp.types.indexOf(mv.type) >= 0 ? 12 : 4);
    }, 0);
    return Math.floor(mon.stats[stat] / 2 + mon.friendship / 4 + moveBonus +
      (mon.shiny ? 25 : 0));
  };
  BC.enterContest = function (state, contestId, mon, rng) {
    var contest = null;
    (BC.CONTESTS || []).forEach(function (c) { if (c.id === contestId) contest = c; });
    if (!contest) return { ok: false, message: 'Contest not found.' };
    if (state.money < contest.entryFee) return { ok: false, message: 'Not enough money.' };
    state.money -= contest.entryFee;
    var score = BC.contestScore(mon, contest.category);
    var rivalScore = 60 + Math.floor((rng || Math.random)() * 90) +
      ['Normal', 'Great', 'Ultra', 'Master'].indexOf(contest.rank) * 35;
    var won = score >= rivalScore;
    if (won) {
      state.flags.ribbons = state.flags.ribbons || [];
      state.flags.ribbons.push(contest.prize);
      mon.friendship = BC.clamp(mon.friendship + 15, 0, 255);
    }
    return { ok: true, won: won, score: score, rivalScore: rivalScore,
      message: won ? BC.displayName(mon) + ' won the ' + contest.prize + '!'
        : BC.displayName(mon) + ' placed second. Score ' + score + ' vs ' + rivalScore + '.' };
  };
  BC.weatherInfo = function (weatherId) {
    var found = null;
    (BC.WEATHER_TABLE || []).forEach(function (w) { if (w.id === weatherId) found = w; });
    return found;
  };
})();

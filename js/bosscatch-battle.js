/* BossCatch — turn-based battle engine + enemy AI.
   Copyright (c) WhiskyBoss, All Rights Reserved. Original content only.
   Fingerprint: BOSSCATCH-WBP-1003-7A41C9E2 */
(function () {
  'use strict';
  var root = (typeof window !== 'undefined') ? window : globalThis;
  root.WBP = root.WBP || {};
  var BC = root.WBP.BossCatch = root.WBP.BossCatch || {};

  function freshStages() { return { atk: 0, def: 0, spa: 0, spd: 0, spe: 0, acc: 0, eva: 0 }; }
  BC.freshStages = freshStages;

  function Battle(opts) {
    opts = opts || {};
    this.playerParty = opts.playerParty || [];
    this.enemyParty = opts.enemyParty || [];
    this.playerIndex = opts.playerIndex || 0;
    this.enemyIndex = 0;
    this.kind = opts.kind || 'wild'; // wild | trainer | gym | champion
    this.trainerName = opts.trainerName || null;
    this.weather = opts.weather || 'clear';
    this.weatherTurns = this.weather === 'clear' ? 0 : 5;
    this.turn = 1;
    this.rng = opts.rng || Math.random;
    this.log = [];
    this.over = false;
    this.result = null; // win | lose | fled | caught
    this.playerStages = freshStages();
    this.enemyStages = freshStages();
    this.playerVolatile = {};
    this.enemyVolatile = {};
    this.fleeAttempts = 0;
    this.participants = {};
    this.participants[this.playerIndex] = true;
    this.caughtMonster = null;
    this.xpGained = 0;
    this.moneyGained = 0;
    this.onEvent = opts.onEvent || null;
    var foe = this.enemy();
    if (foe) this.emit({ type: 'send-out', side: 'enemy', name: BC.displayName(foe), level: foe.level, shiny: foe.shiny });
    var me = this.player();
    if (me) this.emit({ type: 'send-out', side: 'player', name: BC.displayName(me), level: me.level, shiny: me.shiny });
    this.applyEntryAbilities();
  }
  Battle.prototype.emit = function (ev) {
    this.log.push(ev);
    if (this.onEvent) this.onEvent(ev);
    return ev;
  };
  Battle.prototype.player = function () { return this.playerParty[this.playerIndex]; };
  Battle.prototype.enemy = function () { return this.enemyParty[this.enemyIndex]; };
  Battle.prototype.say = function (text) { return this.emit({ type: 'message', text: text }); };

  Battle.prototype.applyEntryAbilities = function () {
    var sides = [
      { mon: this.player(), foe: this.enemy(), foeStages: this.enemyStages, side: 'player' },
      { mon: this.enemy(), foe: this.player(), foeStages: this.playerStages, side: 'enemy' }
    ];
    var self = this;
    sides.forEach(function (s) {
      if (!s.mon || !s.foe) return;
      if (s.mon.ability === 'intimidate') {
        s.foeStages.atk = BC.clamp(s.foeStages.atk - 1, -6, 6);
        self.say(BC.displayName(s.mon) + "'s Intimidate lowered " + BC.displayName(s.foe) + "'s Attack!");
      }
      if (s.mon.ability === 'cloud-nine' || s.mon.ability === 'air-lock') {
        if (self.weather !== 'clear') { self.weather = 'clear'; self.say('The weather cleared!'); }
      }
    });
  };

  Battle.prototype.availableMoves = function (mon) {
    return mon.moves.filter(function (m) { return m.pp > 0; });
  };
  Battle.prototype.struggleMove = function () {
    return { id: 0, name: 'Struggle', type: 'normal', category: 'physical', power: 50,
      accuracy: 100, pp: 1, priority: 0, critStage: 0, contact: true,
      effect: { kind: 'recoil', chance: 100, recoilFrac: 0.25 } };
  };

  // AI: score each move by expected damage + utility, pick near-best with noise.
  Battle.prototype.aiChooseMove = function () {
    var foe = this.enemy(), me = this.player();
    var moves = this.availableMoves(foe);
    if (!moves.length) return { struggle: true };
    var scored = moves.map(function (slot) {
      var mv = BC.moveById[slot.id];
      var score = 0;
      if (mv.power > 0) {
        var est = BC.damageCalc(foe, me, mv, { roll: 0.925, weather: this.weather,
          attackerStages: this.enemyStages, defenderStages: this.playerStages, crit: false });
        score = est.damage / Math.max(1, me.hp) * 100;
        score *= mv.accuracy / 100;
        if (est.damage >= me.hp) score += 60; // go for KO
        if (est.effectiveness === 0) score = -50;
      } else {
        var eff = mv.effect || {};
        if (eff.kind === 'heal') score = foe.hp < foe.maxHp * 0.45 ? 55 : 2;
        else if (['sleep', 'paralyze', 'poison', 'burn', 'freeze'].indexOf(eff.kind) >= 0)
          score = me.status ? 1 : 42;
        else if (eff.kind === 'stat-up') score = this.turn <= 2 ? 34 : 12;
        else if (eff.kind === 'stat-down') score = 26;
        else score = 15;
      }
      score += this.rng() * 8;
      return { slot: slot, move: mv, score: score };
    }, this);
    scored.sort(function (a, b) { return b.score - a.score; });
    // smarter trainers (gym/champion) rarely pick poorly
    var pickIdx = 0;
    var smart = (this.kind === 'gym' || this.kind === 'champion');
    if (!smart && scored.length > 1 && this.rng() < 0.25) pickIdx = 1;
    return { slot: scored[pickIdx].slot, move: scored[pickIdx].move };
  };
  Battle.prototype.aiShouldSwitch = function () {
    if (this.kind === 'wild') return false;
    var foe = this.enemy(), me = this.player();
    if (!foe || foe.hp > foe.maxHp * 0.25) return false;
    var dsp = BC.monsterById[me.speciesId];
    var incoming = dsp.types.some(function (t) {
      return BC.effectiveness(t, BC.monsterById[foe.speciesId].types) > 1;
    });
    if (!incoming) return false;
    return this.enemyParty.some(function (m, i) {
      return i !== this.enemyIndex && m.hp > m.maxHp * 0.5;
    }, this);
  };

  Battle.prototype.orderActions = function (playerAction, enemyAction) {
    var pm = playerAction.move, em = enemyAction.move;
    var pp = pm ? pm.priority || 0 : 0;
    var ep = em ? em.priority || 0 : 0;
    if (playerAction.kind === 'switch' || playerAction.kind === 'item' || playerAction.kind === 'ball') pp = 6;
    if (enemyAction.kind === 'switch') ep = 6;
    if (pp !== ep) return pp > ep ? ['player', 'enemy'] : ['enemy', 'player'];
    var ps = BC.effectiveStat(this.player(), 'spe', this.playerStages);
    var es = BC.effectiveStat(this.enemy(), 'spe', this.enemyStages);
    if (ps === es) return this.rng() < 0.5 ? ['player', 'enemy'] : ['enemy', 'player'];
    return ps > es ? ['player', 'enemy'] : ['enemy', 'player'];
  };

  Battle.prototype.canAct = function (side) {
    var mon = side === 'player' ? this.player() : this.enemy();
    var vol = side === 'player' ? this.playerVolatile : this.enemyVolatile;
    if (mon.hp <= 0) return false;
    if (mon.status === 'sleep') {
      mon.statusTurns -= 1;
      if (mon.statusTurns <= 0) {
        mon.status = null;
        this.say(BC.displayName(mon) + ' woke up!');
      } else {
        this.say(BC.displayName(mon) + ' is fast asleep.');
        return false;
      }
    }
    if (mon.status === 'freeze') {
      if (this.rng() < 0.2) {
        mon.status = null;
        this.say(BC.displayName(mon) + ' thawed out!');
      } else {
        this.say(BC.displayName(mon) + ' is frozen solid!');
        return false;
      }
    }
    if (mon.status === 'paralyze' && this.rng() < 0.25) {
      this.say(BC.displayName(mon) + ' is paralysed and cannot move!');
      return false;
    }
    if (vol.confuseTurns > 0) {
      vol.confuseTurns -= 1;
      this.say(BC.displayName(mon) + ' is confused!');
      if (this.rng() < 0.33) {
        var selfHit = Math.max(1, Math.floor(mon.maxHp / 12));
        mon.hp = BC.clamp(mon.hp - selfHit, 0, mon.maxHp);
        this.emit({ type: 'damage', side: side, amount: selfHit, hp: mon.hp, maxHp: mon.maxHp, cause: 'confusion' });
        this.say('It hurt itself in confusion!');
        return false;
      }
    }
    if (vol.flinched) {
      vol.flinched = false;
      this.say(BC.displayName(mon) + ' flinched!');
      return false;
    }
    return true;
  };

  Battle.prototype.applyMove = function (side, move, slot) {
    var attacker = side === 'player' ? this.player() : this.enemy();
    var defender = side === 'player' ? this.enemy() : this.player();
    var aStages = side === 'player' ? this.playerStages : this.enemyStages;
    var dStages = side === 'player' ? this.enemyStages : this.playerStages;
    var dVol = side === 'player' ? this.enemyVolatile : this.playerVolatile;
    if (!attacker || attacker.hp <= 0 || this.over) return;
    if (slot) slot.pp = Math.max(0, slot.pp - 1);
    this.emit({ type: 'move', side: side, move: move.name, moveId: move.id, moveType: move.type,
      attacker: BC.displayName(attacker) });
    this.say(BC.displayName(attacker) + ' used ' + move.name + '!');
    if (!BC.accuracyCheck(attacker, defender, move, { rng: this.rng, weather: this.weather,
        attackerStages: aStages, defenderStages: dStages })) {
      this.say(BC.displayName(attacker) + "'s attack missed!");
      this.emit({ type: 'miss', side: side });
      return;
    }
    var eff = move.effect || { kind: 'none' };
    // absorb abilities
    var dab = BC.abilityById ? BC.abilityById[defender.ability] : null;
    if (dab && (dab.kind === 'absorb' || dab.kind === 'absorb-heal' || dab.kind === 'absorb-speed') &&
        dab.param === move.type && move.power > 0) {
      this.say(BC.displayName(defender) + "'s " + dab.name + ' absorbed the move!');
      if (dab.kind === 'absorb-heal') BC.healMonster(defender, Math.floor(defender.maxHp * 0.25));
      if (dab.kind === 'absorb-speed') dStages.spe = BC.clamp(dStages.spe + 1, -6, 6);
      return;
    }
    var totalDamage = 0;
    if (move.power > 0) {
      var hits = eff.kind === 'multi' ? BC.randInt(this.rng, 2, eff.hits || 5) : 1;
      for (var h = 0; h < hits && defender.hp > 0; h++) {
        var res = BC.damageCalc(attacker, defender, move, { rng: this.rng, weather: this.weather,
          attackerStages: aStages, defenderStages: dStages });
        if (res.effectiveness === 0) {
          this.say('It has no effect on ' + BC.displayName(defender) + '…');
          return;
        }
        var dmg = res.damage;
        // sturdy / focus sash
        if (dmg >= defender.hp && defender.hp >= defender.maxHp &&
            (defender.ability === 'sturdy-shell' || defender.heldItem === 'focus-sash')) {
          dmg = defender.hp - 1;
          this.say(BC.displayName(defender) + ' endured the hit!');
          if (defender.heldItem === 'focus-sash') defender.heldItem = null;
        }
        defender.hp = BC.clamp(defender.hp - dmg, 0, defender.maxHp);
        totalDamage += dmg;
        this.emit({ type: 'damage', side: side === 'player' ? 'enemy' : 'player', amount: dmg,
          hp: defender.hp, maxHp: defender.maxHp, crit: res.crit, effectiveness: res.effectiveness });
        if (res.crit) this.say('A critical hit!');
        var label = BC.effectivenessLabel(res.effectiveness);
        if (label && h === 0) this.say(label);
      }
      if (hits > 1) this.say('Hit ' + hits + ' times!');
      if (eff.drainFrac && totalDamage > 0) {
        var healed = BC.healMonster(attacker, Math.floor(totalDamage * eff.drainFrac));
        if (healed) this.say(BC.displayName(attacker) + ' drained ' + healed + ' HP!');
      }
      if (eff.recoilFrac && attacker.ability !== 'rock-head') {
        var recoil = Math.max(1, Math.floor(totalDamage * eff.recoilFrac));
        attacker.hp = BC.clamp(attacker.hp - recoil, 0, attacker.maxHp);
        this.say(BC.displayName(attacker) + ' took recoil damage!');
      }
      if (attacker.heldItem === 'life-orb' && totalDamage > 0) {
        attacker.hp = BC.clamp(attacker.hp - Math.max(1, Math.floor(attacker.maxHp / 10)), 0, attacker.maxHp);
      }
      if (attacker.heldItem === 'shell-bell' && totalDamage > 0) {
        BC.healMonster(attacker, Math.max(1, Math.floor(totalDamage / 8)));
      }
      if (defender.heldItem === 'rocky-helmet' && move.contact && defender.hp > 0) {
        attacker.hp = BC.clamp(attacker.hp - Math.max(1, Math.floor(attacker.maxHp / 6)), 0, attacker.maxHp);
        this.say(BC.displayName(attacker) + ' was hurt by the Rocky Helmet!');
      }
      if (defender.ability === 'static-coat' && move.contact && BC.canInflictStatus(attacker, 'paralyze') && this.rng() < 0.3) {
        attacker.status = 'paralyze';
        this.say(BC.displayName(attacker) + ' was paralysed by Static Coat!');
      }
    }
    // secondary / status effects
    var sheer = attacker.ability === 'sheer-force';
    if (!sheer && eff.kind && eff.kind !== 'none' && defender.hp > 0) {
      var chance = eff.chance === undefined ? 100 : eff.chance;
      if (move.power === 0) chance = Math.max(chance, 75);
      if (this.rng() * 100 < chance) this.applyEffect(side, move, eff, totalDamage);
    }
    if (defender.hp <= 0) this.onFaint(side === 'player' ? 'enemy' : 'player');
    if (attacker.hp <= 0 && !this.over) this.onFaint(side);
  };

  Battle.prototype.applyEffect = function (side, move, eff, totalDamage) {
    var attacker = side === 'player' ? this.player() : this.enemy();
    var defender = side === 'player' ? this.enemy() : this.player();
    var aStages = side === 'player' ? this.playerStages : this.enemyStages;
    var dStages = side === 'player' ? this.enemyStages : this.playerStages;
    var dVol = side === 'player' ? this.enemyVolatile : this.playerVolatile;
    var target = eff.target === 'self' ? attacker : defender;
    var tStages = eff.target === 'self' ? aStages : dStages;
    switch (eff.kind) {
      case 'burn': case 'poison': case 'paralyze': case 'sleep': case 'freeze':
        if (BC.canInflictStatus(defender, eff.kind)) {
          defender.status = eff.kind;
          defender.statusTurns = eff.kind === 'sleep' ? BC.randInt(this.rng, 1, 3) : 0;
          this.emit({ type: 'status', side: side === 'player' ? 'enemy' : 'player', status: eff.kind });
          this.say(BC.displayName(defender) + ' was afflicted with ' + BC.STATUS_INFO[eff.kind].name + '!');
          if (defender.ability === 'synchronize' && BC.canInflictStatus(attacker, eff.kind)) {
            attacker.status = eff.kind;
            this.say(BC.displayName(attacker) + ' was afflicted in return!');
          }
        } else if (move.power === 0) {
          this.say('But it failed!');
        }
        break;
      case 'stat-up': case 'stat-down': {
        var stat = eff.stat || 'atk';
        var delta = eff.stages || (eff.kind === 'stat-up' ? 1 : -1);
        if (target.ability === 'contrary-heart') delta = -delta;
        if (stat === 'acc' && delta < 0 && target.ability === 'keen-eye') {
          this.say(BC.displayName(target) + "'s Keen Eye prevents accuracy loss!");
          break;
        }
        var before = tStages[stat];
        tStages[stat] = BC.clamp(tStages[stat] + delta, -6, 6);
        if (tStages[stat] !== before) {
          this.emit({ type: 'stat-change', side: eff.target === 'self' ? side : (side === 'player' ? 'enemy' : 'player'), stat: stat, stages: tStages[stat] });
          this.say(BC.displayName(target) + "'s " + stat.toUpperCase() + (delta > 0 ? ' rose!' : ' fell!'));
          if (delta < 0 && target.ability === 'defiant') {
            tStages.atk = BC.clamp(tStages.atk + 2, -6, 6);
            this.say(BC.displayName(target) + "'s Defiant sharply raised Attack!");
          }
          if (delta < 0 && target.ability === 'competitive') {
            tStages.spa = BC.clamp(tStages.spa + 2, -6, 6);
            this.say(BC.displayName(target) + "'s Competitive sharply raised Sp. Atk!");
          }
        }
        break;
      }
      case 'heal': {
        var amt = BC.healMonster(attacker, Math.floor(attacker.maxHp * (eff.healFrac || 0.5)));
        this.say(BC.displayName(attacker) + ' restored ' + amt + ' HP!');
        break;
      }
      case 'flinch':
        dVol.flinched = true;
        break;
      case 'confuse':
        if (defender.ability !== 'own-tempo') {
          dVol.confuseTurns = BC.randInt(this.rng, 2, 5);
          this.say(BC.displayName(defender) + ' became confused!');
        }
        break;
      case 'trap':
        if (defender.ability !== 'levitate') {
          dVol.trapTurns = eff.duration || 4;
          this.say(BC.displayName(defender) + ' was trapped!');
        }
        break;
      case 'seed':
        dVol.seeded = true;
        this.say(BC.displayName(defender) + ' was seeded!');
        break;
      default:
        break;
    }
  };

  Battle.prototype.onFaint = function (side) {
    var mon = side === 'player' ? this.player() : this.enemy();
    this.emit({ type: 'faint', side: side, name: BC.displayName(mon) });
    this.say(BC.displayName(mon) + ' fainted!');
    if (side === 'enemy') {
      this.awardXp(mon);
      var next = this.enemyParty.findIndex(function (m) { return m.hp > 0; });
      if (next === -1) {
        this.over = true; this.result = 'win';
        this.say(this.kind === 'wild' ? 'You won the battle!' :
          'You defeated ' + (this.trainerName || 'the trainer') + '!');
        this.emit({ type: 'end', result: 'win' });
      } else {
        this.enemyIndex = next;
        this.enemyStages = freshStages();
        this.enemyVolatile = {};
        var nm = this.enemy();
        this.emit({ type: 'send-out', side: 'enemy', name: BC.displayName(nm), level: nm.level, shiny: nm.shiny });
        this.say((this.trainerName || 'Trainer') + ' sent out ' + BC.displayName(nm) + '!');
      }
    } else {
      var alive = this.playerParty.some(function (m) { return m.hp > 0; });
      if (!alive) {
        this.over = true; this.result = 'lose';
        this.say('Your whole party fainted…');
        this.emit({ type: 'end', result: 'lose' });
      } else {
        this.emit({ type: 'need-switch', side: 'player' });
        this.say('Choose your next monster!');
      }
    }
  };

  Battle.prototype.awardXp = function (defeated) {
    var self = this;
    var participants = Object.keys(this.participants)
      .map(function (i) { return self.playerParty[Number(i)]; })
      .filter(function (m) { return m && m.hp > 0; });
    if (!participants.length) participants = [this.player()];
    var hasShare = this.playerParty.some(function (m) { return m.heldItem === 'exp-share'; });
    participants.forEach(function (mon) {
      var xp = BC.xpYield(defeated, { trainer: self.kind !== 'wild',
        luckyEgg: mon.heldItem === 'lucky-egg' });
      xp = Math.floor(xp / participants.length) || 1;
      self.xpGained += xp;
      self.say(BC.displayName(mon) + ' gained ' + xp + ' XP!');
      BC.gainXp(mon, xp).forEach(function (ev) {
        self.emit(ev);
        if (ev.type === 'levelup') self.say(ev.name + ' grew to level ' + ev.level + '!');
        if (ev.type === 'learned') self.say(BC.displayName(mon) + ' learned ' + ev.moveName + '!');
        if (ev.type === 'can-learn') self.say(BC.displayName(mon) + ' wants to learn ' + ev.moveName + '.');
        if (ev.type === 'can-evolve') self.say(BC.displayName(mon) + ' is ready to evolve!');
      });
      // training yield
      var sp = BC.monsterById[defeated.speciesId];
      if (sp && sp.trainingYield) {
        Object.keys(sp.trainingYield).forEach(function (k) {
          mon.evs[k] = BC.clamp((mon.evs[k] || 0) + sp.trainingYield[k], 0, 252);
        });
      }
      mon.friendship = BC.clamp(mon.friendship + 2, 0, 255);
    });
    if (hasShare) {
      this.playerParty.forEach(function (mon) {
        if (mon.hp > 0 && participants.indexOf(mon) === -1) {
          BC.gainXp(mon, Math.max(1, Math.floor(BC.xpYield(defeated, {}) / 2)));
        }
      });
    }
  };

  Battle.prototype.endOfTurn = function () {
    var self = this;
    [['player', this.player(), this.playerVolatile], ['enemy', this.enemy(), this.enemyVolatile]]
      .forEach(function (entry) {
        var side = entry[0], mon = entry[1], vol = entry[2];
        if (!mon || mon.hp <= 0 || self.over) return;
        // status damage
        if (!(mon.status === 'poison' && mon.ability === 'poison-heal')) {
          var tick = BC.statusTickDamage(mon);
          if (tick > 0 && mon.ability !== 'magic-guard') {
            mon.hp = BC.clamp(mon.hp - tick, 0, mon.maxHp);
            self.emit({ type: 'damage', side: side, amount: tick, hp: mon.hp, maxHp: mon.maxHp, cause: mon.status });
            self.say(BC.displayName(mon) + ' is hurt by ' + BC.STATUS_INFO[mon.status].name + '!');
          }
        } else {
          BC.healMonster(mon, Math.floor(mon.maxHp / 8));
          self.say(BC.displayName(mon) + ' healed via Poison Heal!');
        }
        if (vol.trapTurns > 0) {
          vol.trapTurns -= 1;
          var td = Math.max(1, Math.floor(mon.maxHp / 8));
          mon.hp = BC.clamp(mon.hp - td, 0, mon.maxHp);
          self.say(BC.displayName(mon) + ' is hurt by the trap!');
        }
        if (vol.seeded) {
          var sd = Math.max(1, Math.floor(mon.maxHp / 8));
          mon.hp = BC.clamp(mon.hp - sd, 0, mon.maxHp);
          var other = side === 'player' ? self.enemy() : self.player();
          if (other && other.hp > 0) BC.healMonster(other, sd);
          self.say(BC.displayName(mon) + "'s energy was sapped!");
        }
        if (self.weather === 'ashfall' || self.weather === 'hail') {
          var sp = BC.monsterById[mon.speciesId];
          var immune = self.weather === 'hail'
            ? sp.types.indexOf('ice') >= 0 : sp.types.indexOf('rock') >= 0;
          if (!immune && mon.ability !== 'magic-guard') {
            mon.hp = BC.clamp(mon.hp - Math.max(1, Math.floor(mon.maxHp / 16)), 0, mon.maxHp);
            self.say(BC.displayName(mon) + ' is buffeted by the ' + self.weather + '!');
          }
        }
        if (mon.heldItem === 'leftovers' && mon.hp > 0 && mon.hp < mon.maxHp) {
          BC.healMonster(mon, Math.max(1, Math.floor(mon.maxHp / 16)));
        }
        if (mon.ability === 'ice-body' && self.weather === 'hail') BC.healMonster(mon, Math.floor(mon.maxHp / 16));
        if (mon.ability === 'photosynth' && self.weather === 'sun') BC.healMonster(mon, Math.floor(mon.maxHp / 16));
        if (mon.ability === 'shed-skin' && mon.status && self.rng() < 0.33) {
          mon.status = null;
          self.say(BC.displayName(mon) + ' shed its status!');
        }
        // held berries
        self.checkBerry(side, mon);
        if (mon.hp <= 0 && !self.over) self.onFaint(side);
      });
    if (this.weatherTurns > 0) {
      this.weatherTurns -= 1;
      if (this.weatherTurns === 0 && this.weather !== 'clear') {
        this.say('The ' + this.weather + ' subsided.');
        this.weather = 'clear';
      }
    }
    this.turn += 1;
  };

  Battle.prototype.checkBerry = function (side, mon) {
    if (!mon.heldItem || mon.hp <= 0) return;
    var item = BC.itemById ? BC.itemById[mon.heldItem] : null;
    if (!item || item.category !== 'berry') return;
    var eff = item.effect;
    var used = false;
    if (eff.kind === 'heal' && mon.hp <= mon.maxHp / 2) { BC.healMonster(mon, eff.amount); used = true; }
    if (eff.kind === 'heal-frac' && mon.hp <= mon.maxHp / 2) { BC.healMonster(mon, Math.floor(mon.maxHp * eff.amount)); used = true; }
    if (eff.kind.indexOf('cure-') === 0 && mon.status) {
      var want = eff.kind.replace('cure-', '');
      if (want === 'all' || mon.status === want) { mon.status = null; used = true; }
    }
    if (used) {
      this.say(BC.displayName(mon) + ' ate its ' + item.name + '!');
      mon.heldItem = null;
    }
  };

  // Public turn API. action: {kind:'move',moveIndex} {kind:'switch',index}
  // {kind:'ball',ballId,aimBonus} {kind:'item',itemId,targetIndex} {kind:'run'}
  Battle.prototype.takeTurn = function (action) {
    if (this.over) return this.log;
    var startLog = this.log.length;
    // forced switch after faint
    if (this.player().hp <= 0) {
      if (action.kind === 'switch') {
        this.doSwitch('player', action.index);
        return this.log.slice(startLog);
      }
      this.say('Choose a monster to send out!');
      return this.log.slice(startLog);
    }
    if (action.kind === 'run') {
      if (this.kind !== 'wild') { this.say("Can't run from a trainer battle!"); return this.log.slice(startLog); }
      this.fleeAttempts += 1;
      var chance = BC.fleeChance(this.player(), this.enemy(), this.fleeAttempts);
      if (this.rng() < chance) {
        this.over = true; this.result = 'fled';
        this.say('Got away safely!');
        this.emit({ type: 'end', result: 'fled' });
        return this.log.slice(startLog);
      }
      this.say("Couldn't get away!");
      this.enemyTurn();
      if (!this.over) this.endOfTurn();
      return this.log.slice(startLog);
    }
    if (action.kind === 'ball') {
      if (this.kind !== 'wild') {
        this.say("You can't catch another trainer's monster!");
        return this.log.slice(startLog);
      }
      var foe = this.enemy();
      var res = BC.attemptCatch(foe, action.ballId || 'bossball', {
        rng: this.rng, turn: this.turn, aimBonus: action.aimBonus || 1,
        night: action.night, cave: action.cave, alreadyCaught: action.alreadyCaught
      });
      this.emit({ type: 'catch-attempt', ball: action.ballId, shakes: res.shakes,
        caught: res.caught, probability: res.probability });
      this.say('You threw a ' + ((BC.itemById[action.ballId] || {}).name || 'BossBall') + '!');
      for (var i = 0; i < res.shakes; i++) this.say('…shake…');
      if (res.caught) {
        foe.caughtBall = action.ballId;
        this.caughtMonster = foe;
        this.over = true; this.result = 'caught';
        this.say('Gotcha! ' + BC.displayName(foe) + ' was caught!');
        if (action.ballId === 'heal-bossball') BC.fullHeal(foe);
        if (action.ballId === 'luxury-bossball') foe.friendship = BC.clamp(foe.friendship + 30, 0, 255);
        this.emit({ type: 'end', result: 'caught' });
        return this.log.slice(startLog);
      }
      this.say('Oh no! ' + BC.displayName(foe) + ' broke free!');
      this.enemyTurn();
      if (!this.over) this.endOfTurn();
      return this.log.slice(startLog);
    }
    // build actions
    var playerAction = { kind: action.kind };
    if (action.kind === 'move') {
      var slot = this.player().moves[action.moveIndex];
      if (!slot || slot.pp <= 0) {
        var avail = this.availableMoves(this.player());
        if (avail.length) { this.say('No PP left for that move!'); return this.log.slice(startLog); }
        playerAction.move = this.struggleMove(); playerAction.slot = null;
      } else {
        playerAction.move = BC.moveById[slot.id]; playerAction.slot = slot;
      }
    }
    var enemyAction = { kind: 'move' };
    if (this.aiShouldSwitch() && this.rng() < 0.6) {
      enemyAction.kind = 'switch';
    } else {
      var ai = this.aiChooseMove();
      if (ai.struggle) { enemyAction.move = this.struggleMove(); enemyAction.slot = null; }
      else { enemyAction.move = ai.move; enemyAction.slot = ai.slot; }
    }
    var order = this.orderActions(playerAction, enemyAction);
    for (var oi = 0; oi < order.length; oi++) {
      if (this.over) break;
      var side = order[oi];
      var act = side === 'player' ? playerAction : enemyAction;
      var mon = side === 'player' ? this.player() : this.enemy();
      if (!mon || mon.hp <= 0) continue;
      if (side === 'player' && action.kind === 'switch') {
        this.doSwitch('player', action.index);
        continue;
      }
      if (side === 'player' && action.kind === 'item') {
        this.emit({ type: 'item-used', itemId: action.itemId });
        continue; // item effect applied by state layer before/after
      }
      if (side === 'enemy' && act.kind === 'switch') {
        var best = this.enemyParty.findIndex(function (m, i) {
          return i !== this.enemyIndex && m.hp > m.maxHp * 0.5;
        }, this);
        if (best >= 0) this.doSwitch('enemy', best);
        continue;
      }
      if (act.move && this.canAct(side)) {
        this.applyMove(side, act.move, act.slot);
      }
      if (this.player().hp <= 0 && this.playerParty.some(function (m) { return m.hp > 0; })) {
        // wait for forced switch next call; stop turn
        if (!this.over) return this.log.slice(startLog);
      }
    }
    if (!this.over && this.player().hp > 0) this.endOfTurn();
    return this.log.slice(startLog);
  };
  Battle.prototype.enemyTurn = function () {
    if (this.over || this.enemy().hp <= 0) return;
    var ai = this.aiChooseMove();
    var move = ai.struggle ? this.struggleMove() : ai.move;
    if (this.canAct('enemy')) this.applyMove('enemy', move, ai.slot || null);
  };
  Battle.prototype.doSwitch = function (side, index) {
    if (side === 'player') {
      var target = this.playerParty[index];
      if (!target || target.hp <= 0 || index === this.playerIndex) {
        this.say("Can't switch to that monster!");
        return false;
      }
      var old = this.player();
      if (old.ability === 'natural-cure') old.status = null;
      if (old.ability === 'regenerator' && old.hp > 0) BC.healMonster(old, Math.floor(old.maxHp / 3));
      this.say('Come back, ' + BC.displayName(old) + '!');
      this.playerIndex = index;
      this.playerStages = freshStages();
      this.playerVolatile = {};
      this.participants[index] = true;
      this.emit({ type: 'send-out', side: 'player', name: BC.displayName(target), level: target.level, shiny: target.shiny });
      this.say('Go, ' + BC.displayName(target) + '!');
    } else {
      var t2 = this.enemyParty[index];
      if (!t2 || t2.hp <= 0) return false;
      this.say((this.trainerName || 'Trainer') + ' withdrew ' + BC.displayName(this.enemy()) + '!');
      this.enemyIndex = index;
      this.enemyStages = freshStages();
      this.enemyVolatile = {};
      this.emit({ type: 'send-out', side: 'enemy', name: BC.displayName(t2), level: t2.level, shiny: t2.shiny });
      this.say((this.trainerName || 'Trainer') + ' sent out ' + BC.displayName(t2) + '!');
    }
    this.applyEntryAbilities();
    return true;
  };

  BC.Battle = Battle;
  BC.createBattle = function (opts) { return new Battle(opts); };
})();

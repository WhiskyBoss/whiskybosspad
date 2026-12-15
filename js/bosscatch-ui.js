/* BossCatch — UI: title, overworld, battle, catching minigame, menus, BossDex.
   Copyright (c) WhiskyBoss, All Rights Reserved. Original content only.
   Fingerprint: BOSSCATCH-WBP-1003-7A41C9E2 */
(function () {
  'use strict';
  var root = (typeof window !== 'undefined') ? window : globalThis;
  root.WBP = root.WBP || {};
  var BC = root.WBP.BossCatch = root.WBP.BossCatch || {};

  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text !== undefined) e.textContent = text;
    return e;
  }
  function btn(label, fn, cls) {
    var b = el('button', 'bc-btn ' + (cls || ''), label);
    b.addEventListener('click', function () { BC.playSfx('select'); fn(); });
    return b;
  }
  function hpColor(frac) { return frac > 0.5 ? '#3fae4a' : frac > 0.2 ? '#e8c51c' : '#d93a3a'; }
  function hpBar(mon) {
    var wrap = el('div', 'bc-hpbar');
    var fill = el('div', 'bc-hpfill');
    var frac = BC.clamp(mon.hp / mon.maxHp, 0, 1);
    fill.style.width = (frac * 100) + '%';
    fill.style.background = hpColor(frac);
    wrap.appendChild(fill);
    return wrap;
  }
  function typeBadge(type) {
    var s = el('span', 'bc-type', type.toUpperCase());
    s.style.background = (BC.TYPE_COLORS || {})[type] || '#888';
    return s;
  }
  function monsterCanvas(monOrSpecies, size, opts) {
    var c = el('canvas', 'bc-moncanvas');
    c.width = size; c.height = size;
    var ctx = c.getContext('2d');
    var speciesId = monOrSpecies.speciesId || monOrSpecies.id;
    BC.drawMonster(ctx, speciesId, size / 2, size / 2, size * 0.42,
      Object.assign({ shiny: !!monOrSpecies.shiny, t: 1.2 }, opts || {}));
    return c;
  }

  function openApp(container, ctx) {
    ctx = ctx || {};
    var storage = ctx.storage || (root.WBP && root.WBP.storage) || null;
    var state = null;
    var battle = null;
    var battleMeta = null;
    var raf = null;
    var destroyed = false;
    var keys = {};
    var moveCooldown = 0;
    var dialogQueue = [];
    var screen = 'title';

    container.innerHTML = '';
    var rootEl = el('div', 'bc-root');
    container.appendChild(rootEl);
    var hud = el('div', 'bc-hud');
    var main = el('div', 'bc-main');
    var dialog = el('div', 'bc-dialog');
    dialog.style.display = 'none';
    rootEl.appendChild(hud);
    rootEl.appendChild(main);
    rootEl.appendChild(dialog);

    function notify(t, b) {
      if (ctx.notify) ctx.notify(t, b);
      else if (root.WBP && root.WBP.notify) root.WBP.notify(t, b);
    }
    function save(silent) {
      if (!state) return;
      BC.saveGame(state, storage);
      if (!silent) { BC.playSfx('save'); showDialog(['Game saved!']); }
    }
    function showDialog(lines, onDone) {
      dialogQueue = lines.slice();
      dialog.style.display = 'block';
      dialog.innerHTML = '';
      var text = el('div', 'bc-dialog-text', dialogQueue.shift() || '');
      var next = btn(dialogQueue.length ? '▶ Next' : 'OK', function () {
        if (dialogQueue.length) {
          text.textContent = dialogQueue.shift();
          next.textContent = dialogQueue.length ? '▶ Next' : 'OK';
        } else {
          dialog.style.display = 'none';
          if (onDone) onDone();
        }
      }, 'bc-btn-primary');
      dialog.appendChild(text);
      dialog.appendChild(next);
    }
    function renderHud() {
      hud.innerHTML = '';
      var title = el('div', 'bc-hud-title', '🐾 BossCatch');
      hud.appendChild(title);
      if (state) {
        var map = BC.mapById[state.mapId];
        hud.appendChild(el('span', 'bc-hud-item', '📍 ' + (map ? map.name : '')));
        hud.appendChild(el('span', 'bc-hud-item', '💰 ' + state.money));
        hud.appendChild(el('span', 'bc-hud-item', '🏅 ' + state.badges.length + '/4'));
        var counts = BC.dexCounts(state);
        hud.appendChild(el('span', 'bc-hud-item', '📖 ' + counts.caught + '/' + counts.total));
        hud.appendChild(btn('☰ Menu', showMenu));
      }
    }

    // ---------- Title / starter ----------
    function showTitle() {
      screen = 'title';
      BC.stopMusic();
      renderHud();
      main.innerHTML = '';
      var wrap = el('div', 'bc-title');
      var canvas = el('canvas', 'bc-title-canvas');
      canvas.width = 640; canvas.height = 220;
      wrap.appendChild(canvas);
      wrap.appendChild(el('h1', 'bc-logo', 'BossCatch'));
      wrap.appendChild(el('p', 'bc-subtitle',
        'Catch, train and battle 132 original monsters across the Whisky Isles. ' +
        'Beat 4 gym leaders and challenge Champion Whisky!'));
      var starters = BC.starterSpecies();
      var cctx = canvas.getContext('2d');
      var t0 = Date.now();
      (function animateTitle() {
        if (destroyed || screen !== 'title') return;
        var t = (Date.now() - t0) / 1000;
        var grad = cctx.createLinearGradient(0, 0, 0, 220);
        grad.addColorStop(0, '#7ec8f7'); grad.addColorStop(1, '#c8f0c8');
        cctx.fillStyle = grad; cctx.fillRect(0, 0, 640, 220);
        cctx.fillStyle = '#5aa84f'; cctx.fillRect(0, 170, 640, 50);
        starters.forEach(function (sp, i) {
          BC.drawMonster(cctx, sp.id, 140 + i * 180, 130, 62, { t: t + i });
        });
        BC.drawBall(cctx, 320, 52 + Math.sin(t * 2) * 8, 26, 'bossball', t);
        raf = requestAnimationFrame(animateTitle);
      })();
      var btns = el('div', 'bc-title-btns');
      if (BC.hasSave(storage)) {
        btns.appendChild(btn('▶ Continue', function () {
          state = BC.loadGame(storage);
          if (state) { applySettings(); showWorld(); }
          else showDialog(['Save data could not be loaded.']);
        }, 'bc-btn-primary bc-btn-big'));
      }
      btns.appendChild(btn('✦ New Game', showStarterSelect, 'bc-btn-big'));
      btns.appendChild(btn('❓ How to Play', showTutorial));
      btns.appendChild(btn('📖 BossDex', function () {
        if (!state) state = BC.createGameState();
        showDex(showTitle);
      }));
      wrap.appendChild(btns);
      wrap.appendChild(el('p', 'bc-footnote',
        '100% original monsters, names and art. Progress saves on this device.'));
      main.appendChild(wrap);
    }
    function applySettings() {
      if (state) BC.setAudioEnabled(state.settings.music, state.settings.sfx);
    }
    function showStarterSelect() {
      screen = 'starter';
      main.innerHTML = '';
      var wrap = el('div', 'bc-panel');
      wrap.appendChild(el('h2', '', 'Professor Boss: Choose your partner!'));
      wrap.appendChild(el('p', '', 'Every great trainer starts with one monster. Who will travel with you?'));
      var row = el('div', 'bc-starter-row');
      BC.starterSpecies().forEach(function (sp) {
        var card = el('div', 'bc-starter-card');
        card.appendChild(monsterCanvas(sp, 140));
        card.appendChild(el('h3', '', sp.name));
        var types = el('div', 'bc-types');
        sp.types.forEach(function (t) { types.appendChild(typeBadge(t)); });
        card.appendChild(types);
        card.appendChild(el('p', 'bc-small', sp.dex));
        card.appendChild(btn('Choose ' + sp.name, function () {
          state = BC.createGameState();
          var starter = BC.createMonster(sp.id, 5, {});
          BC.addMonster(state, starter);
          state.flags.starter = sp.id;
          BC.addItem(state, 'bossdex', 1);
          BC.addItem(state, 'town-map', 1);
          applySettings();
          BC.playCry(sp.id);
          save(true);
          showDialog([
            'You received ' + sp.name + '!',
            'Professor Boss: Explore the Whisky Isles, catch monsters, and earn 4 gym badges.',
            'Use arrow keys / WASD or the D-pad. Press Enter to interact. Good luck!'
          ], showWorld);
        }, 'bc-btn-primary'));
        row.appendChild(card);
      });
      wrap.appendChild(row);
      wrap.appendChild(btn('← Back', showTitle));
      main.appendChild(wrap);
    }
    function showTutorial() {
      main.innerHTML = '';
      var wrap = el('div', 'bc-panel');
      wrap.appendChild(el('h2', '', 'How to Play'));
      (BC.TUTORIAL || []).forEach(function (step) {
        var row = el('div', 'bc-tut-row');
        row.appendChild(el('strong', '', step.title));
        row.appendChild(el('span', '', ' — ' + step.text));
        wrap.appendChild(row);
      });
      var chartTitle = el('h3', '', 'Type Chart (attacker → defender)');
      wrap.appendChild(chartTitle);
      wrap.appendChild(buildTypeChart());
      wrap.appendChild(btn('← Back', function () { state && state.party.length ? showWorld() : showTitle(); }));
      main.appendChild(wrap);
    }
    function buildTypeChart() {
      var table = el('table', 'bc-chart');
      var head = el('tr');
      head.appendChild(el('th', '', ''));
      BC.TYPES.forEach(function (t) {
        var th = el('th', '', t.slice(0, 3).toUpperCase());
        th.style.background = BC.TYPE_COLORS[t];
        head.appendChild(th);
      });
      table.appendChild(head);
      BC.TYPES.forEach(function (atk) {
        var tr = el('tr');
        var th = el('th', '', atk.slice(0, 3).toUpperCase());
        th.style.background = BC.TYPE_COLORS[atk];
        tr.appendChild(th);
        BC.TYPES.forEach(function (def) {
          var m = BC.TYPE_CHART[atk][def];
          var td = el('td', '', m === 1 ? '·' : String(m) + '×');
          td.className = m > 1 ? 'bc-super' : m === 0 ? 'bc-immune' : m < 1 ? 'bc-weak' : '';
          tr.appendChild(td);
        });
        table.appendChild(tr);
      });
      return table;
    }

    // ---------- Overworld ----------
    var worldCanvas = null;
    function showWorld() {
      screen = 'world';
      renderHud();
      main.innerHTML = '';
      var wrap = el('div', 'bc-world-wrap');
      worldCanvas = el('canvas', 'bc-world');
      worldCanvas.width = 768; worldCanvas.height = 540;
      worldCanvas.tabIndex = 0;
      wrap.appendChild(worldCanvas);
      var controls = el('div', 'bc-controls');
      var dpad = el('div', 'bc-dpad');
      [['', ''], ['▲', 'up'], ['', ''], ['◀', 'left'], ['●', 'interact'], ['▶', 'right'], ['', ''], ['▼', 'down'], ['', '']]
        .forEach(function (pair) {
          if (!pair[0]) { dpad.appendChild(el('span')); return; }
          var b = btn(pair[0], function () {
            if (pair[1] === 'interact') doInteract();
            else doMove(pair[1]);
          }, 'bc-dpad-btn');
          dpad.appendChild(b);
        });
      controls.appendChild(dpad);
      var actions = el('div', 'bc-world-actions');
      actions.appendChild(btn('🎒 Bag', function () { showBag(showWorld); }));
      actions.appendChild(btn('🐾 Party', function () { showParty(showWorld); }));
      actions.appendChild(btn('🎣 Fish', doFish));
      actions.appendChild(btn('💾 Save', function () { save(false); }));
      controls.appendChild(actions);
      wrap.appendChild(controls);
      main.appendChild(wrap);
      BC.playMusic(BC.mapMusic(state.mapId));
      drawWorldLoop();
      worldCanvas.focus();
    }
    function drawWorldLoop() {
      if (destroyed || screen !== 'world' || !worldCanvas) return;
      drawWorld();
      raf = requestAnimationFrame(drawWorldLoop);
    }
    function drawWorld() {
      var ctx2 = worldCanvas.getContext('2d');
      var map = BC.mapById[state.mapId];
      var tile = 48;
      var viewW = Math.ceil(worldCanvas.width / tile);
      var viewH = Math.ceil(worldCanvas.height / tile);
      var camX = BC.clamp(state.x - Math.floor(viewW / 2), 0, Math.max(0, map.width - viewW));
      var camY = BC.clamp(state.y - Math.floor(viewH / 2), 0, Math.max(0, map.height - viewH));
      var night = BC.timeOfDay() === 'night';
      var t = Date.now() / 1000;
      for (var vy = 0; vy < viewH; vy++) {
        for (var vx = 0; vx < viewW; vx++) {
          var mx = camX + vx, my = camY + vy;
          var ch = BC.tileAt(map, mx, my);
          ctx2.fillStyle = BC.TILE_COLORS[ch] || '#8fd07a';
          ctx2.fillRect(vx * tile, vy * tile, tile, tile);
          drawTileDetail(ctx2, ch, vx * tile, vy * tile, tile, mx, my, t);
        }
      }
      // ground items
      (map.groundItems || []).forEach(function (g, i) {
        var taken = state.flags.takenItems && state.flags.takenItems[map.id + ':' + i];
        if (taken || g.hidden) return;
        BC.drawBall(ctx2, (g.x - camX) * tile + tile / 2, (g.y - camY) * tile + tile / 2, 11, 'bossball', t);
      });
      BC.npcsOnMap(state.mapId).forEach(function (npc, i) {
        BC.drawTrainer(ctx2, (npc.x - camX) * tile + tile / 2, (npc.y - camY) * tile + tile / 2,
          tile * 0.42, { variant: i, facing: npc.facing, t: t });
      });
      BC.trainersOnMap(state.mapId).forEach(function (tr, i) {
        BC.drawTrainer(ctx2, (tr.x - camX) * tile + tile / 2, (tr.y - camY) * tile + tile / 2,
          tile * 0.42, { variant: i + 2, facing: 'down', t: t });
        if (!state.defeatedTrainers[tr.id]) {
          ctx2.fillStyle = '#d93a3a';
          ctx2.font = 'bold 18px sans-serif';
          ctx2.textAlign = 'center';
          ctx2.fillText('!', (tr.x - camX) * tile + tile / 2, (tr.y - camY) * tile + 8);
        }
      });
      BC.drawTrainer(ctx2, (state.x - camX) * tile + tile / 2, (state.y - camY) * tile + tile / 2,
        tile * 0.46, { variant: 0, facing: state.facing, t: t, walking: moveCooldown > 0 });
      if (night) {
        ctx2.fillStyle = 'rgba(10,10,50,0.32)';
        ctx2.fillRect(0, 0, worldCanvas.width, worldCanvas.height);
      }
      if (map.weather === 'ashfall') {
        ctx2.fillStyle = 'rgba(120,110,100,0.8)';
        for (var a = 0; a < 40; a++) {
          var ax = (a * 97 + t * 30) % worldCanvas.width;
          var ay = (a * 57 + t * 55) % worldCanvas.height;
          ctx2.fillRect(ax, ay, 3, 3);
        }
      }
      if (map.weather === 'hail') {
        ctx2.fillStyle = 'rgba(255,255,255,0.9)';
        for (var h = 0; h < 50; h++) {
          var hx = (h * 83 + t * 90) % worldCanvas.width;
          var hy = (h * 41 + t * 160) % worldCanvas.height;
          ctx2.beginPath(); ctx2.arc(hx, hy, 2.5, 0, Math.PI * 2); ctx2.fill();
        }
      }
    }
    function drawTileDetail(ctx2, ch, px, py, tile, mx, my, t) {
      var seed = (mx * 31 + my * 17) % 100;
      if (ch === '#') {
        ctx2.fillStyle = '#1e4a26';
        ctx2.beginPath();
        ctx2.arc(px + tile / 2, py + tile * 0.42, tile * 0.36, 0, Math.PI * 2);
        ctx2.fill();
        ctx2.fillStyle = '#6b4a2f';
        ctx2.fillRect(px + tile * 0.44, py + tile * 0.66, tile * 0.12, tile * 0.3);
      } else if (ch === 'g') {
        ctx2.strokeStyle = '#2d7a35'; ctx2.lineWidth = 2;
        for (var i = 0; i < 5; i++) {
          var gx = px + 6 + ((seed + i * 9) % 36);
          var sway = Math.sin(t * 2 + mx + i) * 2;
          ctx2.beginPath();
          ctx2.moveTo(gx, py + tile - 4);
          ctx2.quadraticCurveTo(gx + sway, py + tile * 0.55, gx + sway * 2, py + tile * 0.3);
          ctx2.stroke();
        }
      } else if (ch === '~') {
        ctx2.strokeStyle = 'rgba(255,255,255,0.55)'; ctx2.lineWidth = 2;
        ctx2.beginPath();
        var wy = py + tile * 0.4 + Math.sin(t * 2 + mx) * 3;
        ctx2.moveTo(px + 6, wy);
        ctx2.quadraticCurveTo(px + tile / 2, wy - 6, px + tile - 6, wy);
        ctx2.stroke();
      } else if (ch === 'B' || ch === 'H' || ch === 'S' || ch === 'G') {
        ctx2.fillStyle = ch === 'H' ? '#d94f70' : ch === 'S' ? '#2e5fd9' : ch === 'G' ? '#b8860b' : '#8a5a3a';
        ctx2.fillRect(px + 3, py + 3, tile - 6, tile * 0.3);
        ctx2.fillStyle = '#fff';
        ctx2.font = 'bold ' + Math.round(tile * 0.34) + 'px sans-serif';
        ctx2.textAlign = 'center';
        if (ch !== 'B') ctx2.fillText(ch, px + tile / 2, py + tile * 0.72);
        else {
          ctx2.fillStyle = '#ffe8a8';
          ctx2.fillRect(px + tile * 0.3, py + tile * 0.45, tile * 0.4, tile * 0.35);
        }
      } else if (ch === '*') {
        ['#ff9ec4', '#ffd23f', '#fff'].forEach(function (c, i) {
          ctx2.fillStyle = c;
          ctx2.beginPath();
          ctx2.arc(px + 10 + ((seed + i * 13) % 28), py + 12 + ((seed * (i + 2)) % 24), 4, 0, Math.PI * 2);
          ctx2.fill();
        });
      } else if (ch === '^') {
        ctx2.fillStyle = '#6a5a48';
        ctx2.beginPath();
        ctx2.moveTo(px + 6, py + tile - 5);
        ctx2.lineTo(px + tile / 2, py + 8);
        ctx2.lineTo(px + tile - 6, py + tile - 5);
        ctx2.closePath(); ctx2.fill();
      } else if (ch === 'l') {
        ctx2.fillStyle = '#ffd23f';
        ctx2.beginPath();
        ctx2.arc(px + 12 + (seed % 24), py + 14 + ((seed * 3) % 20), 5 + Math.sin(t * 3 + seed) * 2, 0, Math.PI * 2);
        ctx2.fill();
      } else if (ch === '+') {
        ctx2.fillStyle = '#8a5a3a';
        ctx2.fillRect(px + tile * 0.44, py + tile * 0.4, tile * 0.12, tile * 0.55);
        ctx2.fillStyle = '#c8a878';
        ctx2.fillRect(px + tile * 0.18, py + tile * 0.16, tile * 0.64, tile * 0.3);
      } else if (ch === '_') {
        ctx2.strokeStyle = '#7a5a38'; ctx2.lineWidth = 3;
        ctx2.beginPath();
        ctx2.moveTo(px, py + tile * 0.25); ctx2.lineTo(px + tile, py + tile * 0.25);
        ctx2.moveTo(px, py + tile * 0.75); ctx2.lineTo(px + tile, py + tile * 0.75);
        ctx2.stroke();
      }
    }
    function doMove(dir) {
      if (screen !== 'world' || dialog.style.display === 'block') return;
      var ev = BC.tryMove(state, dir, { timeOfDay: BC.timeOfDay() });
      moveCooldown = 6;
      if (ev.type === 'blocked' || ev.type === 'blocked-entity') {
        BC.playSfx('bump');
        return;
      }
      if (ev.type === 'warp') {
        BC.playSfx('door');
        renderHud();
        BC.playMusic(BC.mapMusic(state.mapId));
        showDialog(['📍 ' + ev.map.name + ' — ' + ev.map.description]);
        save(true);
        return;
      }
      if (ev.poison && ev.poison.length) BC.playSfx('status');
      if (ev.groundItem) {
        var item = BC.pickupGroundItem(state, ev.groundItem);
        BC.playSfx('coin');
        showDialog(['Found a ' + item.name + '!']);
        return;
      }
      if (ev.trainer) {
        startTrainerBattle(ev.trainer);
        return;
      }
      if (ev.encounter) {
        startWildBattle(ev.encounter);
      }
    }
    function doInteract() {
      if (screen !== 'world') return;
      var ev = BC.interact(state);
      if (ev.type === 'npc') {
        BC.playSfx('confirm');
        showDialog([ev.npc.name + ':'].concat(ev.dialogue));
      } else if (ev.type === 'trainer') {
        if (ev.defeated) showDialog([ev.trainer.after]);
        else startTrainerBattle(ev.trainer);
      } else if (ev.type === 'heal') {
        BC.healParty(state);
        BC.playSfx('heal');
        showDialog(['Healing Center: Your party is fully healed. Come again!']);
        save(true);
      } else if (ev.type === 'shop') {
        showShop(ev.shop);
      } else if (ev.type === 'gym') {
        if (!ev.gym) { showDialog(['You already hold every badge. Champion Hall awaits!']); return; }
        if (state.badges.indexOf(ev.gym.badge) >= 0) {
          showDialog([ev.gym.leader + ': You already earned the ' + ev.gym.badge + '.']);
          return;
        }
        showDialog([ev.gym.name + ' — ' + ev.gym.puzzle, ev.gym.intro], function () {
          startGymBattle(ev.gym);
        });
      } else if (ev.type === 'sign') {
        showDialog(['🪧 ' + ev.text]);
      } else if (ev.type === 'water') {
        showDialog(['The water sparkles. Fish here, or surf with a water monster.'], function () {
          var hasWater = state.party.some(function (m) {
            return BC.monsterById[m.speciesId].types.indexOf('water') >= 0 && m.hp > 0;
          });
          if (hasWater) {
            state.flags.surfing = !state.flags.surfing;
            showDialog([state.flags.surfing ? 'You surf on your monster!' : 'You return to shore.']);
          }
        });
      } else if (ev.type === 'ground-item') {
        var item = BC.pickupGroundItem(state, ev.item);
        showDialog(['Found a ' + item.name + '!']);
      } else if (ev.type === 'champion') {
        if (!BC.canChallengeChampion(state)) {
          showDialog(['Champion Hall: Earn all 4 gym badges first. (' + state.badges.length + '/4)']);
        } else if (state.championDefeated) {
          showDialog(['Champion Whisky: Rematch? Your legend grows!'], function () { startChampionBattle(); });
        } else {
          showDialog([BC.CHAMPION.intro], function () { startChampionBattle(); });
        }
      } else if (ev.type === 'building') {
        showDialog([ev.text]);
      }
    }
    function doFish() {
      var ft = BC.facingTile(state);
      var map = BC.mapById[state.mapId];
      if (BC.tileAt(map, ft.x, ft.y) !== '~' && BC.tileAt(map, state.x, state.y) !== '~') {
        showDialog(['Face water to fish.']);
        return;
      }
      var res = BC.fish(state, { timeOfDay: BC.timeOfDay() });
      if (!res.ok) { showDialog([res.message]); return; }
      showDialog([res.message], function () { startWildBattle(res.encounter); });
    }

    // ---------- Battles ----------
    function startWildBattle(enc) {
      var foe = BC.createMonster(enc.speciesId, enc.level, {});
      BC.markSeen(state, foe.speciesId);
      battleMeta = { kind: 'wild' };
      battle = BC.createBattle({
        playerParty: state.party, enemyParty: [foe], kind: 'wild',
        playerIndex: BC.firstAliveIndex(state),
        weather: BC.weatherForMap(state.mapId)
      });
      BC.playMusic('battle-theme');
      BC.playCry(foe.speciesId);
      showBattle(['A wild ' + BC.displayName(foe) + ' (Lv ' + foe.level + ') appeared!' +
        (foe.shiny ? ' ✨ It sparkles — a shiny!' : '')]);
    }
    function startTrainerBattle(trainer) {
      battleMeta = { kind: 'trainer', trainer: trainer };
      trainer.team.forEach(function (s) { BC.markSeen(state, s.species); });
      battle = BC.createBattle({
        playerParty: state.party, enemyParty: BC.buildTrainerParty(trainer),
        kind: 'trainer', trainerName: trainer.name,
        playerIndex: BC.firstAliveIndex(state),
        weather: BC.weatherForMap(state.mapId)
      });
      BC.playMusic('trainer-theme');
      showBattle([trainer.intro]);
    }
    function startGymBattle(gym) {
      battleMeta = { kind: 'gym', gym: gym };
      gym.team.forEach(function (s) { BC.markSeen(state, s.species); });
      battle = BC.createBattle({
        playerParty: state.party, enemyParty: BC.buildTrainerParty(gym),
        kind: 'gym', trainerName: gym.leader,
        playerIndex: BC.firstAliveIndex(state),
        weather: BC.weatherForMap(state.mapId)
      });
      BC.playMusic('gym-theme');
      showBattle([gym.leader + ' challenges you!']);
    }
    function startChampionBattle() {
      battleMeta = { kind: 'champion' };
      BC.CHAMPION.team.forEach(function (s) { BC.markSeen(state, s.species); });
      battle = BC.createBattle({
        playerParty: state.party, enemyParty: BC.buildTrainerParty(BC.CHAMPION),
        kind: 'champion', trainerName: BC.CHAMPION.leader,
        playerIndex: BC.firstAliveIndex(state)
      });
      BC.playMusic('champion-theme');
      showBattle(['The final battle begins!']);
    }
    function battleMessages(events) {
      return events.filter(function (e) { return e.type === 'message'; })
        .map(function (e) { return e.text; });
    }
    function showBattle(messages) {
      screen = 'battle';
      renderHud();
      main.innerHTML = '';
      var wrap = el('div', 'bc-battle');
      var arena = el('canvas', 'bc-arena');
      arena.width = 768; arena.height = 380;
      wrap.appendChild(arena);
      var logEl = el('div', 'bc-battle-log');
      (messages || []).forEach(function (m) { logEl.appendChild(el('div', '', m)); });
      logEl.scrollTop = logEl.scrollHeight;
      wrap.appendChild(logEl);
      var actions = el('div', 'bc-battle-actions');
      wrap.appendChild(actions);
      main.appendChild(wrap);
      drawArena(arena);
      renderBattleActions(actions, arena, logEl);
    }
    function drawArena(arena) {
      var ctx2 = arena.getContext('2d');
      var map = BC.mapById[state.mapId];
      var skies = { town: '#a8d8f0', grassland: '#a8e0f0', forest: '#7ab87a', beach: '#a8e8f0',
        cave: '#3a3548', volcano: '#5a2d20', lake: '#a8d8f0', summit: '#c8e4f5', harbor: '#a8d8f0' };
      var grad = ctx2.createLinearGradient(0, 0, 0, 380);
      grad.addColorStop(0, skies[map.habitat] || '#a8d8f0');
      grad.addColorStop(1, '#e8f5d8');
      ctx2.fillStyle = grad; ctx2.fillRect(0, 0, 768, 380);
      ctx2.fillStyle = 'rgba(90,168,79,0.85)';
      ctx2.beginPath(); ctx2.ellipse(560, 215, 190, 42, 0, 0, Math.PI * 2); ctx2.fill();
      ctx2.beginPath(); ctx2.ellipse(200, 335, 210, 46, 0, 0, Math.PI * 2); ctx2.fill();
      var foe = battle.enemy(), me = battle.player();
      var t = Date.now() / 1000;
      if (foe && foe.hp > 0) BC.drawMonster(ctx2, foe.speciesId, 560, 160, 78, { shiny: foe.shiny, t: t });
      if (me && me.hp > 0) BC.drawMonster(ctx2, me.speciesId, 200, 285, 88, { shiny: me.shiny, t: t + 2, facing: 'right' });
      drawStatusBox(ctx2, foe, 36, 28, true);
      drawStatusBox(ctx2, me, 470, 268, false);
      if (battle.weather !== 'clear') {
        ctx2.fillStyle = 'rgba(40,40,60,0.75)';
        ctx2.font = 'bold 15px sans-serif';
        ctx2.textAlign = 'center';
        ctx2.fillText('Weather: ' + battle.weather, 384, 24);
      }
    }
    function drawStatusBox(ctx2, mon, x, y, isFoe) {
      if (!mon) return;
      ctx2.fillStyle = 'rgba(255,252,240,0.95)';
      ctx2.strokeStyle = '#5a4a38'; ctx2.lineWidth = 2;
      ctx2.beginPath();
      if (ctx2.roundRect) ctx2.roundRect(x, y, 262, 74, 10); else ctx2.rect(x, y, 262, 74);
      ctx2.fill(); ctx2.stroke();
      ctx2.fillStyle = '#222';
      ctx2.font = 'bold 18px sans-serif';
      ctx2.textAlign = 'left';
      ctx2.fillText((mon.shiny ? '✨' : '') + BC.displayName(mon) + ' ' + mon.gender, x + 12, y + 24);
      ctx2.font = '15px sans-serif';
      ctx2.textAlign = 'right';
      ctx2.fillText('Lv ' + mon.level, x + 250, y + 24);
      var frac = BC.clamp(mon.hp / mon.maxHp, 0, 1);
      ctx2.fillStyle = '#ddd';
      ctx2.fillRect(x + 12, y + 34, 238, 12);
      ctx2.fillStyle = hpColor(frac);
      ctx2.fillRect(x + 12, y + 34, 238 * frac, 12);
      ctx2.fillStyle = '#333';
      ctx2.font = '14px sans-serif';
      ctx2.textAlign = 'left';
      ctx2.fillText('HP ' + mon.hp + '/' + mon.maxHp +
        (mon.status ? '  ' + BC.STATUS_INFO[mon.status].icon + ' ' + BC.STATUS_INFO[mon.status].name : ''), x + 12, y + 64);
    }
    function renderBattleActions(actions, arena, logEl) {
      actions.innerHTML = '';
      if (!battle || battle.over) {
        actions.appendChild(btn('Continue ▶', finishBattle, 'bc-btn-primary bc-btn-big'));
        return;
      }
      if (battle.player().hp <= 0) {
        actions.appendChild(el('div', 'bc-battle-prompt', 'Choose your next monster:'));
        state.party.forEach(function (mon, i) {
          if (mon.hp <= 0) return;
          actions.appendChild(btn(BC.displayName(mon) + ' Lv' + mon.level + ' (' + mon.hp + ' HP)',
            function () { doBattleTurn({ kind: 'switch', index: i }, arena, logEl, actions); }));
        });
        return;
      }
      var me = battle.player();
      var foe = battle.enemy();
      var movesRow = el('div', 'bc-move-grid');
      me.moves.forEach(function (slot, i) {
        var mv = BC.moveById[slot.id];
        var eff = BC.effectiveness(mv.type, BC.monsterById[foe.speciesId].types);
        var label = mv.name + ' · ' + mv.type + ' · PP ' + slot.pp + '/' + slot.maxPp +
          (mv.power ? ' · Pow ' + mv.power : '') +
          (eff > 1 ? ' · ▲ super' : eff === 0 ? ' · ✕ none' : eff < 1 ? ' · ▽ weak' : '');
        var b = btn(label, function () {
          BC.playMoveSound(mv);
          doBattleTurn({ kind: 'move', moveIndex: i }, arena, logEl, actions);
        }, 'bc-move-btn');
        b.style.borderColor = BC.TYPE_COLORS[mv.type];
        b.disabled = slot.pp <= 0;
        movesRow.appendChild(b);
      });
      actions.appendChild(movesRow);
      var row = el('div', 'bc-battle-row');
      if (battleMeta.kind === 'wild') {
        row.appendChild(btn('◉ Throw BossBall', function () {
          showBallSelect(arena, logEl, actions);
        }, 'bc-btn-primary'));
      }
      row.appendChild(btn('🎒 Bag', function () { showBattleBag(arena, logEl, actions); }));
      row.appendChild(btn('🔄 Switch', function () { showBattleSwitch(arena, logEl, actions); }));
      if (battleMeta.kind === 'wild') {
        row.appendChild(btn('🏃 Run', function () {
          doBattleTurn({ kind: 'run' }, arena, logEl, actions);
        }));
      }
      actions.appendChild(row);
    }
    function doBattleTurn(action, arena, logEl, actions) {
      var events = battle.takeTurn(action);
      battleMessages(events).forEach(function (m) { logEl.appendChild(el('div', '', m)); });
      logEl.scrollTop = logEl.scrollHeight;
      events.forEach(function (e) {
        if (e.type === 'damage' && e.crit) BC.playSfx('critical');
        else if (e.type === 'damage') BC.playSfx(e.effectiveness > 1 ? 'super-hit' : 'hit');
        if (e.type === 'faint') BC.playSfx('faint');
        if (e.type === 'levelup') BC.playSfx('levelup');
        if (e.type === 'status') BC.playSfx('status');
      });
      drawArena(arena);
      renderHud();
      renderBattleActions(actions, arena, logEl);
    }
    function showBallSelect(arena, logEl, actions) {
      actions.innerHTML = '';
      actions.appendChild(el('div', 'bc-battle-prompt', 'Choose a ball — then time your throw!'));
      var balls = BC.bagList(state, 'ball');
      if (!balls.length) {
        actions.appendChild(el('div', '', 'No balls left! Buy more at a Boss Mart.'));
      }
      balls.forEach(function (entry) {
        var chance = Math.round(BC.catchRateCalc(battle.enemy(), entry.item.id,
          { turn: battle.turn }) * 100);
        actions.appendChild(btn(entry.item.name + ' ×' + entry.qty + ' (~' + chance + '%)',
          function () { showCatchMinigame(entry.item.id, arena, logEl, actions); }));
      });
      actions.appendChild(btn('← Back', function () { renderBattleActions(actions, arena, logEl); }));
    }
    function showCatchMinigame(ballId, arena, logEl, actions) {
      actions.innerHTML = '';
      actions.appendChild(el('div', 'bc-battle-prompt',
        'Throw when the marker crosses the centre ring!'));
      var bar = el('div', 'bc-catch-bar');
      var zone = el('div', 'bc-catch-zone');
      var marker = el('div', 'bc-catch-marker');
      bar.appendChild(zone); bar.appendChild(marker);
      actions.appendChild(bar);
      var start = Date.now();
      var thrown = false;
      var anim = setInterval(function () {
        var phase = ((Date.now() - start) % 1400) / 1400;
        var pos = phase < 0.5 ? phase * 2 : 2 - phase * 2;
        marker.style.left = (pos * 96) + '%';
      }, 16);
      var throwBtn = btn('🎯 THROW!', function () {
        if (thrown) return;
        thrown = true;
        clearInterval(anim);
        var phase = ((Date.now() - start) % 1400) / 1400;
        var pos = phase < 0.5 ? phase * 2 : 2 - phase * 2;
        var offsetMs = Math.abs(pos - 0.5) * 1400;
        var aim = BC.aimBonusForTiming(offsetMs);
        if (!BC.removeItem(state, ballId)) {
          showDialog(['No balls left!']);
          renderBattleActions(actions, arena, logEl);
          return;
        }
        BC.playSfx('catch-throw');
        logEl.appendChild(el('div', 'bc-aim', aim.label + ' throw!'));
        doBattleTurn({ kind: 'ball', ballId: ballId, aimBonus: aim.bonus,
          night: BC.timeOfDay() === 'night',
          cave: BC.mapById[state.mapId].habitat === 'cave',
          alreadyCaught: !!state.dexCaught[battle.enemy().speciesId] }, arena, logEl, actions);
        if (battle.result === 'caught') BC.playSfx('catch-success');
        else if (battleMeta.kind === 'wild') BC.playSfx('catch-fail');
      }, 'bc-btn-primary bc-btn-big');
      actions.appendChild(throwBtn);
      actions.appendChild(btn('Cancel', function () {
        clearInterval(anim);
        renderBattleActions(actions, arena, logEl);
      }));
    }
    function showBattleBag(arena, logEl, actions) {
      actions.innerHTML = '';
      actions.appendChild(el('div', 'bc-battle-prompt', 'Use an item on your active monster:'));
      BC.bagList(state).filter(function (e) { return e.item.usableInBattle && e.item.category !== 'ball'; })
        .forEach(function (entry) {
          actions.appendChild(btn(entry.item.name + ' ×' + entry.qty, function () {
            var res = BC.useItemOnMonster(state, entry.item.id, battle.player());
            logEl.appendChild(el('div', '', res.message));
            if (res.ok) {
              BC.playSfx('heal-item');
              doBattleTurn({ kind: 'item', itemId: entry.item.id }, arena, logEl, actions);
            } else {
              drawArena(arena);
              renderBattleActions(actions, arena, logEl);
            }
          }));
        });
      actions.appendChild(btn('← Back', function () { renderBattleActions(actions, arena, logEl); }));
    }
    function showBattleSwitch(arena, logEl, actions) {
      actions.innerHTML = '';
      actions.appendChild(el('div', 'bc-battle-prompt', 'Switch to:'));
      state.party.forEach(function (mon, i) {
        var b = btn(BC.displayName(mon) + ' Lv' + mon.level + ' (' + mon.hp + '/' + mon.maxHp + ' HP)',
          function () { doBattleTurn({ kind: 'switch', index: i }, arena, logEl, actions); });
        b.disabled = mon.hp <= 0 || i === battle.playerIndex;
        actions.appendChild(b);
      });
      actions.appendChild(btn('← Back', function () { renderBattleActions(actions, arena, logEl); }));
    }
    function finishBattle() {
      var result = battle.result;
      var meta = battleMeta;
      var messages = [];
      if (result === 'caught' && battle.caughtMonster) {
        var mon = battle.caughtMonster;
        if (mon.shiny) BC.questProgress(state, 'shiny', 1);
        BC.questProgress(state, 'catch', 1);
        BC.monsterById[mon.speciesId].types.forEach(function (t) {
          BC.questProgress(state, 'catch-type', 1, t);
        });
        var placed = BC.addMonster(state, mon);
        messages.push(BC.displayName(mon) + ' was added to your ' +
          (placed.where === 'party' ? 'party!' : 'storage box.'));
        messages.push('BossDex: ' + BC.monsterById[mon.speciesId].dex);
        notify('BossCatch', 'Caught ' + BC.displayName(mon) + '!');
      } else if (result === 'win') {
        state.wins += 1;
        BC.questProgress(state, 'trainer', meta.kind === 'wild' ? 0 : 1);
        if (meta.kind === 'trainer') {
          state.defeatedTrainers[meta.trainer.id] = true;
          state.money += meta.trainer.rewardMoney;
          messages.push(meta.trainer.defeat);
          messages.push('Got ' + meta.trainer.rewardMoney + ' money!');
        } else if (meta.kind === 'gym') {
          state.badges.push(meta.gym.badge);
          state.money += meta.gym.rewardMoney;
          BC.addItem(state, meta.gym.rewardItem, 1);
          BC.questProgress(state, 'badge', 1);
          BC.playSfx('badge');
          messages.push(meta.gym.defeat);
          messages.push('🏅 ' + meta.gym.badge + ' obtained! (' + state.badges.length + '/4)');
          messages.push('Got ' + BC.itemById[meta.gym.rewardItem].name + ' and ' + meta.gym.rewardMoney + ' money.');
          notify('BossCatch', meta.gym.badge + ' earned!');
        } else if (meta.kind === 'champion') {
          state.championDefeated = true;
          state.money += BC.CHAMPION.rewardMoney;
          BC.addItem(state, BC.CHAMPION.rewardItem, 1);
          BC.playSfx('fanfare');
          messages.push(BC.CHAMPION.defeat);
          messages.push('👑 You are the new Champion of the Whisky Isles!');
          messages.push('Got a Master BossBall and ' + BC.CHAMPION.rewardMoney + ' money.');
          notify('BossCatch', 'New Champion!');
        }
        // evolution checks
        state.party.forEach(function (m) {
          if (BC.pendingEvolution(m)) {
            var res = BC.evolve(m);
            BC.markCaught(state, m.speciesId);
            BC.questProgress(state, 'evolve', 1);
            BC.playSfx('evolve');
            messages.push('✨ ' + res.from + ' evolved into ' + res.to + '!');
          }
        });
      } else if (result === 'lose') {
        state.losses += 1;
        var lost = Math.floor(state.money / 2);
        state.money -= lost;
        BC.healParty(state);
        state.mapId = 'bosstown';
        var spawn = BC.mapById.bosstown.spawn;
        state.x = spawn.x; state.y = spawn.y;
        messages.push('You rushed to the Healing Center. Lost ' + lost + ' money.');
      } else if (result === 'fled') {
        messages.push('Got away safely.');
      }
      BC.checkAchievements(state).forEach(function (id) {
        var ach = (BC.ACHIEVEMENTS || []).find(function (a) { return a.id === id; });
        if (ach) messages.push('🏆 Achievement: ' + ach.title + '!');
      });
      battle = null; battleMeta = null;
      save(true);
      if (messages.length) showDialog(messages, showWorld);
      else showWorld();
    }

    // ---------- Menus ----------
    function showMenu() {
      if (!state) return;
      var prevScreen = screen;
      screen = 'menu';
      main.innerHTML = '';
      var wrap = el('div', 'bc-panel bc-menu');
      wrap.appendChild(el('h2', '', 'Menu — ' + state.playerName));
      var counts = BC.dexCounts(state);
      wrap.appendChild(el('p', 'bc-small',
        'Money ' + state.money + ' · Badges ' + state.badges.join(', ') +
        ' · Dex ' + counts.caught + '/' + counts.total + ' caught · Steps ' + state.steps));
      var grid = el('div', 'bc-menu-grid');
      grid.appendChild(btn('🐾 Party', function () { showParty(showMenu); }));
      grid.appendChild(btn('📖 BossDex', function () { showDex(showMenu); }));
      grid.appendChild(btn('🎒 Bag', function () { showBag(showMenu); }));
      grid.appendChild(btn('📦 Storage Box', function () { showBox(showMenu); }));
      grid.appendChild(btn('🗺️ Map', function () { showMap(showMenu); }));
      grid.appendChild(btn('📜 Quests', function () { showQuests(showMenu); }));
      grid.appendChild(btn('🏆 Achievements', function () { showAchievements(showMenu); }));
      grid.appendChild(btn('⚙️ Settings', function () { showSettings(showMenu); }));
      grid.appendChild(btn('❓ How to Play', showTutorial));
      grid.appendChild(btn('💾 Save Game', function () { save(false); }));
      grid.appendChild(btn('🏠 Title Screen', function () { save(true); showTitle(); }));
      wrap.appendChild(grid);
      wrap.appendChild(btn('← Back to game', function () {
        if (prevScreen === 'battle' && battle) showBattle([]);
        else showWorld();
      }, 'bc-btn-primary'));
      main.appendChild(wrap);
    }
    function partyCard(mon, i, backFn) {
      var sp = BC.monsterById[mon.speciesId];
      var card = el('div', 'bc-party-card');
      card.appendChild(monsterCanvas(mon, 96));
      var info = el('div', 'bc-party-info');
      info.appendChild(el('strong', '', (mon.shiny ? '✨' : '') + BC.displayName(mon) +
        ' ' + mon.gender + ' · Lv ' + mon.level));
      var types = el('div', 'bc-types');
      sp.types.forEach(function (t) { types.appendChild(typeBadge(t)); });
      info.appendChild(types);
      info.appendChild(hpBar(mon));
      info.appendChild(el('div', 'bc-small', 'HP ' + mon.hp + '/' + mon.maxHp +
        (mon.status ? ' · ' + BC.STATUS_INFO[mon.status].name : '') +
        ' · ' + mon.nature + ' · ' + (BC.abilityById[mon.ability] || {}).name +
        (mon.heldItem ? ' · holding ' + BC.itemById[mon.heldItem].name : '')));
      info.appendChild(el('div', 'bc-small', mon.moves.map(function (s) {
        return BC.moveById[s.id].name + ' (' + s.pp + ')';
      }).join(' · ')));
      var row = el('div', 'bc-row');
      row.appendChild(btn('Details', function () { showMonsterDetail(mon, backFn); }));
      if (i > 0) row.appendChild(btn('↑ Lead', function () {
        BC.reorderParty(state, i, 0); showParty(backFn);
      }));
      var evo = BC.pendingEvolution(mon);
      if (evo) row.appendChild(btn('✨ Evolve', function () {
        var res = BC.evolve(mon);
        BC.markCaught(state, mon.speciesId);
        BC.playSfx('evolve');
        showDialog([res.from + ' evolved into ' + res.to + '!'], function () { showParty(backFn); });
      }, 'bc-btn-primary'));
      info.appendChild(row);
      card.appendChild(info);
      return card;
    }
    function showParty(backFn) {
      screen = 'menu';
      main.innerHTML = '';
      var wrap = el('div', 'bc-panel');
      wrap.appendChild(el('h2', '', 'Party (' + state.party.length + '/6)'));
      state.party.forEach(function (mon, i) { wrap.appendChild(partyCard(mon, i, function () { showParty(backFn); })); });
      wrap.appendChild(btn('← Back', backFn));
      main.appendChild(wrap);
    }
    function showMonsterDetail(mon, backFn) {
      var sp = BC.monsterById[mon.speciesId];
      main.innerHTML = '';
      var wrap = el('div', 'bc-panel');
      wrap.appendChild(el('h2', '', (mon.shiny ? '✨ Shiny ' : '') + BC.displayName(mon) +
        ' — #' + sp.id + ' ' + sp.genus));
      var top = el('div', 'bc-detail-top');
      top.appendChild(monsterCanvas(mon, 200));
      var info = el('div', '');
      var types = el('div', 'bc-types');
      sp.types.forEach(function (t) { types.appendChild(typeBadge(t)); });
      info.appendChild(types);
      info.appendChild(el('p', '', sp.dex));
      info.appendChild(el('p', 'bc-small', 'Height ' + sp.heightM + ' m · Weight ' + sp.weightKg +
        ' kg · Rarity ' + sp.rarity + ' · Habitats ' + sp.habitats.join(', ')));
      info.appendChild(el('p', 'bc-small', 'Temperament: ' + sp.temperament + ' · Diet: ' + sp.diet));
      info.appendChild(el('p', 'bc-small', 'Weak to: ' + BC.weaknesses(sp.types).join(', ') +
        ' · Resists: ' + BC.resistances(sp.types).join(', ') +
        (BC.immunities(sp.types).length ? ' · Immune: ' + BC.immunities(sp.types).join(', ') : '')));
      top.appendChild(info);
      wrap.appendChild(top);
      var stats = el('div', 'bc-stat-grid');
      BC.STAT_KEYS.forEach(function (k) {
        var cell = el('div', 'bc-stat-cell');
        cell.appendChild(el('div', 'bc-small', k.toUpperCase()));
        cell.appendChild(el('strong', '', String(mon.stats[k])));
        cell.appendChild(el('div', 'bc-small', 'base ' + sp.baseStats[k] + ' · IV ' + mon.ivs[k]));
        stats.appendChild(cell);
      });
      wrap.appendChild(stats);
      wrap.appendChild(el('p', 'bc-small', 'Level ' + mon.level + ' · XP ' + mon.xp +
        ' · Next level in ' + BC.xpToNextLevel(mon) + ' XP · Friendship ' + mon.friendship +
        ' · Nature ' + mon.nature + ' · Ability ' + (BC.abilityById[mon.ability] || {}).name));
      wrap.appendChild(el('h3', '', 'Moves'));
      mon.moves.forEach(function (slot) {
        var mv = BC.moveById[slot.id];
        var row = el('div', 'bc-move-row');
        row.appendChild(typeBadge(mv.type));
        row.appendChild(el('span', '', ' ' + mv.name + ' — ' + mv.category +
          (mv.power ? ', power ' + mv.power : '') + ', acc ' + mv.accuracy +
          ', PP ' + slot.pp + '/' + slot.maxPp + '. ' + mv.description));
        wrap.appendChild(row);
      });
      wrap.appendChild(el('h3', '', 'Field Guide'));
      wrap.appendChild(el('p', 'bc-small', 'Tracks: ' + sp.fieldGuide.tracks));
      wrap.appendChild(el('p', 'bc-small', 'Call: ' + sp.fieldGuide.call + ' · ' + sp.fieldGuide.season));
      var row2 = el('div', 'bc-row');
      row2.appendChild(btn('🔊 Cry', function () { BC.playCry(sp.id); }));
      row2.appendChild(btn('✏️ Nickname', function () {
        var name = root.prompt ? root.prompt('Nickname for ' + sp.name + ':', mon.nickname || '') : null;
        if (name !== null) { mon.nickname = name || null; save(true); showMonsterDetail(mon, backFn); }
      }));
      if (mon.heldItem) row2.appendChild(btn('Take held item', function () {
        showDialog([BC.takeHeldItem(state, mon).message], function () { showMonsterDetail(mon, backFn); });
      }));
      wrap.appendChild(row2);
      wrap.appendChild(btn('← Back', backFn));
      main.appendChild(wrap);
    }
    function showDex(backFn) {
      screen = 'menu';
      if (!state) state = BC.createGameState();
      main.innerHTML = '';
      var wrap = el('div', 'bc-panel');
      var counts = BC.dexCounts(state);
      wrap.appendChild(el('h2', '', 'BossDex — seen ' + counts.seen + ' · caught ' + counts.caught +
        ' / ' + counts.total));
      var filter = el('input', 'bc-search');
      filter.placeholder = 'Search name or type…';
      wrap.appendChild(filter);
      var grid = el('div', 'bc-dex-grid');
      wrap.appendChild(grid);
      function render() {
        grid.innerHTML = '';
        var q = filter.value.toLowerCase();
        BC.MONSTERS.forEach(function (sp) {
          var seen = state.dexSeen[sp.id], caught = state.dexCaught[sp.id];
          if (q && sp.name.toLowerCase().indexOf(q) === -1 &&
              sp.types.join(' ').indexOf(q) === -1) return;
          var cell = el('div', 'bc-dex-cell' + (caught ? ' caught' : seen ? ' seen' : ' unknown'));
          if (seen) cell.appendChild(monsterCanvas(sp, 72));
          else cell.appendChild(el('div', 'bc-dex-unknown', '?'));
          cell.appendChild(el('div', 'bc-small', '#' + sp.id + ' ' + (seen ? sp.name : '???')));
          cell.appendChild(el('div', 'bc-small', caught ? '◉ caught' : seen ? '○ seen' : ''));
          if (seen) {
            cell.addEventListener('click', function () {
              var sample = BC.createMonster(sp.id, 20, { shiny: false });
              showMonsterDetail(sample, function () { showDex(backFn); });
            });
          }
          grid.appendChild(cell);
        });
      }
      filter.addEventListener('input', render);
      render();
      wrap.appendChild(btn('← Back', backFn));
      main.appendChild(wrap);
    }
    function showBag(backFn) {
      screen = 'menu';
      main.innerHTML = '';
      var wrap = el('div', 'bc-panel');
      wrap.appendChild(el('h2', '', 'Bag — 💰 ' + state.money));
      ['ball', 'medicine', 'berry', 'held', 'evolution', 'vitamin', 'key'].forEach(function (cat) {
        var entries = BC.bagList(state, cat);
        if (!entries.length) return;
        wrap.appendChild(el('h3', '', cat.charAt(0).toUpperCase() + cat.slice(1)));
        entries.forEach(function (entry) {
          var row = el('div', 'bc-bag-row');
          row.appendChild(el('span', '', entry.item.icon + ' ' + entry.item.name + ' ×' + entry.qty));
          row.appendChild(el('span', 'bc-small', entry.item.description));
          if (entry.item.usableInField && cat !== 'key') {
            row.appendChild(btn('Use', function () { showUseItemTarget(entry.item, backFn); }));
          }
          wrap.appendChild(row);
        });
      });
      wrap.appendChild(btn('← Back', backFn));
      main.appendChild(wrap);
    }
    function showUseItemTarget(item, backFn) {
      main.innerHTML = '';
      var wrap = el('div', 'bc-panel');
      wrap.appendChild(el('h2', '', 'Use ' + item.name + ' on…'));
      state.party.forEach(function (mon) {
        var row = el('div', 'bc-bag-row');
        row.appendChild(monsterCanvas(mon, 56));
        row.appendChild(el('span', '', BC.displayName(mon) + ' Lv' + mon.level +
          ' HP ' + mon.hp + '/' + mon.maxHp));
        row.appendChild(btn('Use', function () {
          var res = BC.useItemOnMonster(state, item.id, mon);
          BC.playSfx(res.ok ? 'heal-item' : 'error');
          showDialog([res.message], function () { showBag(backFn); });
        }));
        wrap.appendChild(row);
      });
      wrap.appendChild(btn('← Back', function () { showBag(backFn); }));
      main.appendChild(wrap);
    }
    function showBox(backFn) {
      screen = 'menu';
      main.innerHTML = '';
      var wrap = el('div', 'bc-panel');
      wrap.appendChild(el('h2', '', 'Storage Box (' + state.box.length + '/' + BC.BOX_SIZE + ')'));
      if (!state.box.length) wrap.appendChild(el('p', '', 'Empty. Monsters beyond six are stored here.'));
      var grid = el('div', 'bc-dex-grid');
      state.box.forEach(function (mon, i) {
        var cell = el('div', 'bc-dex-cell caught');
        cell.appendChild(monsterCanvas(mon, 72));
        cell.appendChild(el('div', 'bc-small', BC.displayName(mon) + ' Lv' + mon.level));
        cell.appendChild(btn('Withdraw', function () {
          if (BC.withdrawFromBox(state, i)) showBox(backFn);
          else showDialog(['Party is full! Deposit one first.']);
        }));
        cell.appendChild(btn('Release', function () {
          var released = BC.releaseMonster(state, 'box', i);
          showDialog(['Released ' + BC.displayName(released) + '. Bye-bye!'], function () { showBox(backFn); });
        }));
        grid.appendChild(cell);
      });
      wrap.appendChild(grid);
      wrap.appendChild(el('h3', '', 'Deposit from party'));
      state.party.forEach(function (mon, i) {
        var row = el('div', 'bc-bag-row');
        row.appendChild(el('span', '', BC.displayName(mon) + ' Lv' + mon.level));
        row.appendChild(btn('Deposit', function () {
          if (BC.swapPartyBox(state, i, -1)) showBox(backFn);
          else showDialog(['You must keep at least one monster!']);
        }));
        wrap.appendChild(row);
      });
      wrap.appendChild(btn('← Back', backFn));
      main.appendChild(wrap);
    }
    function showShop(shop) {
      screen = 'menu';
      main.innerHTML = '';
      var wrap = el('div', 'bc-panel');
      wrap.appendChild(el('h2', '', '🛒 ' + shop.name + ' — 💰 ' + state.money));
      shop.stock.forEach(function (itemId) {
        var item = BC.itemById[itemId];
        var row = el('div', 'bc-bag-row');
        row.appendChild(el('span', '', item.icon + ' ' + item.name + ' — ' + item.price +
          ' (have ' + BC.bagCount(state, itemId) + ')'));
        row.appendChild(el('span', 'bc-small', item.description));
        row.appendChild(btn('Buy', function () {
          var res = BC.buyItem(state, itemId, 1);
          BC.playSfx(res.ok ? 'coin' : 'error');
          if (!res.ok) showDialog([res.message]);
          else showShop(shop);
        }));
        row.appendChild(btn('Buy ×10', function () {
          var res = BC.buyItem(state, itemId, 10);
          if (!res.ok) showDialog([res.message]); else showShop(shop);
        }));
        wrap.appendChild(row);
      });
      wrap.appendChild(el('h3', '', 'Sell'));
      BC.bagList(state).filter(function (e) { return e.item.sellPrice > 0; }).forEach(function (entry) {
        var row = el('div', 'bc-bag-row');
        row.appendChild(el('span', '', entry.item.name + ' ×' + entry.qty +
          ' — sell ' + entry.item.sellPrice));
        row.appendChild(btn('Sell', function () {
          BC.sellItem(state, entry.item.id, 1);
          BC.playSfx('coin');
          showShop(shop);
        }));
        wrap.appendChild(row);
      });
      wrap.appendChild(btn('← Leave shop', showWorld, 'bc-btn-primary'));
      main.appendChild(wrap);
    }
    function showMap(backFn) {
      screen = 'menu';
      main.innerHTML = '';
      var wrap = el('div', 'bc-panel');
      wrap.appendChild(el('h2', '', '🗺️ Whisky Isles'));
      BC.MAPS.forEach(function (map) {
        var row = el('div', 'bc-bag-row');
        var here = state.mapId === map.id;
        row.appendChild(el('span', '', (here ? '📍 ' : state.visitedMaps[map.id] ? '✓ ' : '· ') +
          map.name + ' (' + map.habitat + ')'));
        row.appendChild(el('span', 'bc-small', map.description));
        wrap.appendChild(row);
      });
      wrap.appendChild(el('h3', '', 'Gyms'));
      BC.GYMS.forEach(function (gym) {
        wrap.appendChild(el('div', 'bc-bag-row',
          (state.badges.indexOf(gym.badge) >= 0 ? '🏅 ' : '○ ') + gym.name + ' — ' +
          gym.leader + ' (' + gym.type + ') · ' + gym.badge));
      });
      wrap.appendChild(el('div', 'bc-bag-row',
        (state.championDefeated ? '👑 ' : '○ ') + 'Champion Hall — Champion Whisky'));
      wrap.appendChild(btn('← Back', backFn));
      main.appendChild(wrap);
    }
    function showQuests(backFn) {
      screen = 'menu';
      main.innerHTML = '';
      var wrap = el('div', 'bc-panel');
      wrap.appendChild(el('h2', '', '📜 Quests'));
      BC.QUESTS.forEach(function (q) {
        var rec = state.quests[q.id] || { progress: 0, done: false, claimed: false };
        if ((q.prereqBadges || 0) > state.badges.length && !rec.done) return;
        var row = el('div', 'bc-bag-row');
        row.appendChild(el('span', '', (rec.claimed ? '✅ ' : rec.done ? '🎁 ' : '○ ') + q.title +
          ' (' + Math.min(rec.progress, q.target) + '/' + q.target + ')'));
        row.appendChild(el('span', 'bc-small', 'Reward ' + q.rewardMoney + ' + ' +
          (BC.itemById[q.rewardItem] || {}).name));
        if (rec.done && !rec.claimed) {
          row.appendChild(btn('Claim', function () {
            var res = BC.claimQuest(state, q.id);
            BC.playSfx('quest');
            showDialog([res.message], function () { showQuests(backFn); });
          }, 'bc-btn-primary'));
        }
        wrap.appendChild(row);
      });
      wrap.appendChild(btn('← Back', backFn));
      main.appendChild(wrap);
    }
    function showAchievements(backFn) {
      screen = 'menu';
      main.innerHTML = '';
      var wrap = el('div', 'bc-panel');
      wrap.appendChild(el('h2', '', '🏆 Achievements'));
      BC.ACHIEVEMENTS.forEach(function (ach) {
        var done = !!state.achievements[ach.id];
        wrap.appendChild(el('div', 'bc-bag-row',
          (done ? '🏆 ' : '○ ') + ach.title + ' — ' + ach.description + ' (' + ach.points + ' pts)'));
      });
      wrap.appendChild(btn('← Back', backFn));
      main.appendChild(wrap);
    }
    function showSettings(backFn) {
      screen = 'menu';
      main.innerHTML = '';
      var wrap = el('div', 'bc-panel');
      wrap.appendChild(el('h2', '', '⚙️ Settings'));
      function toggle(label, key) {
        var row = el('div', 'bc-bag-row');
        row.appendChild(el('span', '', label));
        row.appendChild(btn(state.settings[key] ? 'ON' : 'OFF', function () {
          state.settings[key] = !state.settings[key];
          applySettings();
          if (state.settings.music && screen !== 'battle') BC.playMusic(BC.mapMusic(state.mapId));
          save(true);
          showSettings(backFn);
        }));
        wrap.appendChild(row);
      }
      toggle('🎵 Music', 'music');
      toggle('🔊 Sound effects', 'sfx');
      toggle('✨ Battle animations', 'battleAnimations');
      var danger = el('div', 'bc-bag-row');
      danger.appendChild(el('span', '', 'Delete save data'));
      danger.appendChild(btn('Delete', function () {
        if (root.confirm && root.confirm('Delete your BossCatch save?')) {
          BC.deleteSave(storage);
          state = null;
          showTitle();
        }
      }));
      wrap.appendChild(danger);
      wrap.appendChild(btn('← Back', backFn));
      main.appendChild(wrap);
    }

    // ---------- Keyboard ----------
    function onKeyDown(e) {
      if (destroyed) return;
      var k = e.key.toLowerCase();
      keys[k] = true;
      if (screen === 'world' && dialog.style.display !== 'block') {
        var dir = { arrowup: 'up', w: 'up', arrowdown: 'down', s: 'down',
          arrowleft: 'left', a: 'left', arrowright: 'right', d: 'right' }[k];
        if (dir) { e.preventDefault(); doMove(dir); }
        else if (k === 'enter' || k === ' ') { e.preventDefault(); doInteract(); }
        else if (k === 'm' || k === 'escape') showMenu();
      } else if (k === 'escape' && screen === 'menu') {
        showWorld();
      }
    }
    function onKeyUp(e) { keys[e.key.toLowerCase()] = false; }
    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('keyup', onKeyUp);
    var playTimer = setInterval(function () {
      if (state && !destroyed) state.playSeconds += 1;
      if (moveCooldown > 0) moveCooldown -= 1;
    }, 1000);

    showTitle();
    return {
      destroy: function () {
        destroyed = true;
        if (raf) cancelAnimationFrame(raf);
        clearInterval(playTimer);
        BC.stopMusic();
        document.removeEventListener('keydown', onKeyDown);
        document.removeEventListener('keyup', onKeyUp);
        if (state && state.party.length) save(true);
      }
    };
  }

  BC.open = openApp;
  if (typeof WBP !== 'undefined' && WBP.registerApp) {
    WBP.registerApp({
      id: 'bosscatch',
      name: 'BossCatch',
      icon: '🐾',
      category: 'games',
      open: openApp
    });
  }
})();

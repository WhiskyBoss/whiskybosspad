/* WhiskyBossPad gamesc Word Alchemy. Copyright (c) WhiskyBoss, All Rights Reserved.
   Combine elements and concepts to discover 500 items: recipe graph with a
   handcrafted core plus systematically generated branches, hints, categories. */
(function () {
  'use strict';
  if (typeof WBP === 'undefined') { globalThis.WBP = {}; }
  var S = WBP.GamesCShared;
  var D = WBP.WordAlchemyData || { ITEMS: [], QUESTS: [], ACHIEVEMENTS: [], CATEGORIES: [] };
  var M = {};

  /* ---------- graph construction (pure, testable) ---------- */
  M.byName = {};
  M.byId = {};
  M.recipeMap = {}; // "A|B" sorted -> result name
  M.ingredientsOf = {}; // result -> [a,b]
  M.usedIn = {}; // ingredient -> [results]
  D.ITEMS.forEach(function (item) {
    M.byName[item.name] = item;
    M.byId[item.id] = item;
  });
  D.ITEMS.forEach(function (item) {
    if (item.recipeA && item.recipeB) {
      M.ingredientsOf[item.name] = [item.recipeA, item.recipeB];
      [item.recipeA, item.recipeB].forEach(function (ing) {
        (M.usedIn[ing] = M.usedIn[ing] || []).push(item.name);
      });
    }
  });
  M.pairKey = function (a, b) {
    return [a, b].sort().join('|');
  };
  M.recipeMap = {};
  D.ITEMS.forEach(function (item) {
    if (item.recipeA && item.recipeB) {
      M.recipeMap[M.pairKey(item.recipeA, item.recipeB)] = item.name;
    }
  });

  M.combine = function (a, b) {
    if (!M.byName[a] || !M.byName[b]) return null;
    var result = M.recipeMap[M.pairKey(a, b)];
    return result ? M.byName[result] : null;
  };
  M.baseItems = function () {
    return D.ITEMS.filter(function (i) { return i.base; });
  };
  /* BFS reachability from the four starting elements. */
  M.reachable = function () {
    var seen = {};
    var queue = [];
    M.baseItems().forEach(function (i) { seen[i.name] = true; queue.push(i.name); });
    var changed = true;
    while (changed) {
      changed = false;
      D.ITEMS.forEach(function (item) {
        if (seen[item.name]) return;
        var ing = M.ingredientsOf[item.name];
        if (ing && seen[ing[0]] && seen[ing[1]]) {
          seen[item.name] = true;
          changed = true;
        }
      });
    }
    return seen;
  };
  M.unreachable = function () {
    var seen = M.reachable();
    return D.ITEMS.filter(function (i) { return !seen[i.name]; }).map(function (i) { return i.name; });
  };
  /* Shortest discovery path (list of combinations) to a target. */
  M.pathTo = function (target) {
    if (!M.byName[target]) return null;
    var steps = [];
    var done = {};
    M.baseItems().forEach(function (i) { done[i.name] = true; });
    function solve(name, guard) {
      if (done[name] || guard > 600) return true;
      var ing = M.ingredientsOf[name];
      if (!ing) return false;
      if (!solve(ing[0], guard + 1)) return false;
      if (!solve(ing[1], guard + 1)) return false;
      if (!done[name]) {
        steps.push({ a: ing[0], b: ing[1], result: name });
        done[name] = true;
      }
      return true;
    }
    return solve(target, 0) ? steps : null;
  };
  M.tierOf = function (name) {
    var item = M.byName[name];
    return item ? item.tier : -1;
  };
  M.byCategory = function (category) {
    if (!category || category === 'all') return D.ITEMS.slice();
    return D.ITEMS.filter(function (i) { return i.category === category; });
  };
  M.search = function (query) {
    var q = (query || '').toLowerCase().trim();
    if (!q) return D.ITEMS.slice();
    return D.ITEMS.filter(function (i) {
      return i.name.toLowerCase().indexOf(q) >= 0 ||
        i.category.toLowerCase().indexOf(q) >= 0;
    });
  };
  /* A hint that does not fully spoil: one ingredient + category of the other. */
  M.hintFor = function (discovered) {
    var candidates = D.ITEMS.filter(function (item) {
      if (discovered[item.name]) return false;
      var ing = M.ingredientsOf[item.name];
      return ing && discovered[ing[0]] && discovered[ing[1]];
    });
    candidates.sort(function (a, b) { return a.tier - b.tier; });
    if (!candidates.length) return null;
    var item = candidates[0];
    var ing = M.ingredientsOf[item.name];
    return {
      target: item.name,
      knownIngredient: ing[0],
      otherCategory: M.byName[ing[1]] ? M.byName[ing[1]].category : 'unknown',
      otherTier: M.tierOf(ing[1]),
      text: 'Try ' + ing[0] + ' with a tier-' + M.tierOf(ing[1]) + ' ' +
        (M.byName[ing[1]] ? M.byName[ing[1]].category : '') + ' item…'
    };
  };
  M.possibleCombos = function (discovered) {
    var names = Object.keys(discovered).filter(function (n) { return discovered[n]; });
    var out = [];
    for (var i = 0; i < names.length; i++) {
      for (var j = i; j < names.length; j++) {
        var r = M.combine(names[i], names[j]);
        if (r && !discovered[r.name]) {
          out.push({ a: names[i], b: names[j], result: r.name });
        }
      }
    }
    return out;
  };

  /* ---------- save / game state ---------- */
  M.defaultSave = function () {
    var discovered = {};
    M.baseItems().forEach(function (i) { discovered[i.name] = true; });
    return {
      discovered: discovered,
      score: 0,
      combos: 0,
      failedCombos: 0,
      hintsUsed: 0,
      questsDone: {},
      achievements: {},
      bestChain: 0,
      tutorialSeen: false,
      lastDiscovery: null
    };
  };
  M.progress = function (save) {
    var found = Object.keys(save.discovered).filter(function (n) {
      return save.discovered[n] && M.byName[n];
    }).length;
    return {
      found: found,
      total: D.ITEMS.length,
      percent: D.ITEMS.length ? Math.round(100 * found / D.ITEMS.length) : 0
    };
  };
  M.categoryProgress = function (save) {
    var out = {};
    D.CATEGORIES.forEach(function (cat) { out[cat] = { found: 0, total: 0 }; });
    D.ITEMS.forEach(function (item) {
      if (!out[item.category]) out[item.category] = { found: 0, total: 0 };
      out[item.category].total += 1;
      if (save.discovered[item.name]) out[item.category].found += 1;
    });
    return out;
  };
  /* Attempt a combination; mutates save, returns a result descriptor. */
  M.tryCombine = function (save, a, b) {
    save.combos += 1;
    if (!save.discovered[a] || !save.discovered[b]) {
      save.failedCombos += 1;
      return { ok: false, reason: 'You have not discovered both ingredients yet.' };
    }
    var result = M.combine(a, b);
    if (!result) {
      save.failedCombos += 1;
      return { ok: false, reason: a + ' + ' + b + ' fizzles into nothing.' };
    }
    var isNew = !save.discovered[result.name];
    if (isNew) {
      save.discovered[result.name] = true;
      save.score += result.points;
      save.lastDiscovery = result.name;
      // quest completion
      var questsCompleted = [];
      D.QUESTS.forEach(function (q) {
        if (q.target === result.name && !save.questsDone[q.id]) {
          save.questsDone[q.id] = true;
          save.score += q.reward;
          questsCompleted.push(q);
        }
      });
      var newly = [];
      if (S) {
        newly = S.checkAchievements(D.ACHIEVEMENTS,
          { value: M.progress(save).found }, save.achievements, null);
      }
      return {
        ok: true, isNew: true, item: result, points: result.points,
        questsCompleted: questsCompleted, achievements: newly
      };
    }
    save.score += 2;
    return { ok: true, isNew: false, item: result, points: 2, questsCompleted: [], achievements: [] };
  };
  M.useHint = function (save) {
    var hint = M.hintFor(save.discovered);
    if (!hint) return null;
    save.hintsUsed += 1;
    save.score = Math.max(0, save.score - 15);
    return hint;
  };
  M.activeQuests = function (save, limit) {
    return D.QUESTS.filter(function (q) {
      return !save.questsDone[q.id] && !save.discovered[q.target];
    }).slice(0, limit || 8);
  };
  M.dailyTarget = function (date) {
    var d = date || new Date();
    var seed = d.getFullYear() * 372 + (d.getMonth() + 1) * 31 + d.getDate();
    var rng = S ? S.makeRng(seed) : Math.random;
    var pool = D.ITEMS.filter(function (i) { return !i.base && i.tier >= 2 && i.tier <= 6; });
    return pool[Math.floor(rng() * pool.length) % pool.length];
  };
  /* Chain bonus: discovering several new items in a row without a fizzle. */
  M.chainBonus = function (chainLength) {
    if (chainLength < 3) return 0;
    return (chainLength - 2) * 25;
  };

  /* Everything known about one item, for the explorer panel. */
  M.explore = function (name) {
    var item = M.byName[name];
    if (!item) return null;
    var path = M.pathTo(name);
    return {
      item: item,
      ingredients: M.ingredientsOf[name] || null,
      usedIn: (M.usedIn[name] || []).slice(),
      pathLength: path ? path.length : 0,
      path: path || [],
      isBase: !!item.base
    };
  };
  /* Items at a given tier, optionally only undiscovered ones. */
  M.byTier = function (tier, discovered) {
    return D.ITEMS.filter(function (item) {
      if (item.tier !== tier) return false;
      if (discovered && discovered[item.name]) return false;
      return true;
    });
  };
  M.maxTier = function () {
    return D.ITEMS.reduce(function (a, i) { return Math.max(a, i.tier); }, 0);
  };
  /* Completion by tier: [{tier, found, total}] */
  M.tierProgress = function (save) {
    var out = [];
    for (var t = 0; t <= M.maxTier(); t++) {
      var items = D.ITEMS.filter(function (i) { return i.tier === t; });
      if (!items.length) continue;
      out.push({
        tier: t,
        total: items.length,
        found: items.filter(function (i) { return save.discovered[i.name]; }).length
      });
    }
    return out;
  };

  WBP.WordAlchemy = M;

  /* ---------- UI: draggable chips on a canvas workspace ---------- */
  function openApp(el, ctx) {
    var save = S.loadSave(ctx, 'gamesc-alchemy', M.defaultSave());
    if (!save.discovered || !Object.keys(save.discovered).length) {
      save = M.defaultSave();
    }
    var shell = S.shell(el, {
      icon: '⚗️', title: 'Word Alchemy',
      subtitle: 'Combine words to discover 500 things',
      theme: 'gamesc-theme-alchemy', width: 960, height: 600
    });
    var g = shell.ctx2d;
    var input = S.input(shell.canvas);
    var particles = S.particles(600);
    var chips = []; // {name,x,y,vx,vy,scale,pop}
    var drag = null;
    var chain = 0;
    var filterCategory = 'all';
    var searchQuery = '';
    var sortMode = 'tier';
    var showOnlyNew = false;

    var progChip = S.statChip('Discovered', '4/500');
    var scoreChip = S.statChip('Score', save.score);
    var comboChip = S.statChip('Combos', save.combos);
    var chipRow = S.el('div', 'gamesc-chiprow');
    chipRow.appendChild(progChip);
    chipRow.appendChild(scoreChip);
    chipRow.appendChild(comboChip);
    shell.side.appendChild(chipRow);
    var progressBar = S.bar('Collection', 0, 'gamesc-fill-alchemy');
    shell.side.appendChild(progressBar);
    var messageBox = S.el('div', 'gamesc-message',
      'Drag one chip onto another to combine them. Tap an item in the list to place it.');
    shell.side.appendChild(messageBox);

    var daily = M.dailyTarget();
    var dailyBox = S.el('div', 'gamesc-infobox',
      '🎯 Daily target: ' + daily.icon + ' ' + daily.name + ' (' + daily.category +
      ', tier ' + daily.tier + ')' + (save.discovered[daily.name] ? ' ✓ found' : ''));
    shell.side.appendChild(dailyBox);

    var controls = S.el('div', 'gamesc-controls');
    var hintBtn = S.button('💡 Hint (−15)', '', function () {
      var hint = M.useHint(save);
      if (hint) {
        messageBox.textContent = 'Hint: ' + hint.text;
        S.sfx.select();
      } else {
        messageBox.textContent = 'No hint available — everything reachable is found!';
      }
      persist();
      refreshSide();
    });
    var clearBtn = S.button('🧹 Clear board', '', function () {
      chips = [];
      S.sfx.click();
    });
    var shuffleBtn = S.button('🔀 Scatter', '', function () {
      chips.forEach(function (c) {
        c.x = 90 + Math.random() * 780;
        c.y = 90 + Math.random() * 420;
      });
    });
    var basesBtn = S.button('🌱 Add elements', '', function () {
      M.baseItems().forEach(function (item, i) {
        addChip(item.name, 150 + i * 220, 500);
      });
    });
    var exportBtn = S.button('📋 Copy save code', '', function () {
      var code = S.exportCode(save);
      messageBox.textContent = 'Save code (' + code.length + ' chars): ' + code.slice(0, 64) + '…';
      if (typeof navigator !== 'undefined' && navigator.clipboard) {
        navigator.clipboard.writeText(code).catch(function () {});
      }
    });
    [hintBtn, clearBtn, shuffleBtn, basesBtn, exportBtn].forEach(function (b) { controls.appendChild(b); });
    shell.side.appendChild(controls);
    shell.side.appendChild(S.el('p', 'gamesc-hint',
      'Drag chips together to combine · double-tap a chip to duplicate · ' +
      'right-side list adds items · H = hint · C = clear'));

    var search = document.createElement('input');
    search.className = 'gamesc-search';
    search.placeholder = 'Search discovered items…';
    search.addEventListener('input', function () {
      searchQuery = search.value;
      renderList();
    });
    shell.side.appendChild(search);

    var catRow = S.el('div', 'gamesc-tabrow gamesc-wrap');
    var catBtns = {};
    ['all'].concat(D.CATEGORIES).forEach(function (cat) {
      var b = S.button(cat, 'gamesc-tab gamesc-small', function () {
        filterCategory = cat;
        renderList();
      });
      catBtns[cat] = b;
      catRow.appendChild(b);
    });
    shell.side.appendChild(catRow);

    var sortRow = S.el('div', 'gamesc-tabrow');
    [['tier', 'Sort: tier'], ['name', 'Sort: A–Z'], ['new', 'Newest']].forEach(function (pair) {
      sortRow.appendChild(S.button(pair[1], 'gamesc-tab gamesc-small', function () {
        sortMode = pair[0];
        renderList();
      }));
    });
    shell.side.appendChild(sortRow);

    var list = S.el('div', 'gamesc-scrollpanel gamesc-itemlist');
    shell.side.appendChild(list);
    var questBox = S.el('div', 'gamesc-infobox', '');
    shell.side.appendChild(questBox);
    shell.side.appendChild(S.el('h3', '', '🔎 Item explorer'));
    var explorerBox = S.el('div', 'gamesc-infobox',
      'Tap an item in the list to see its recipe, uses and discovery path.');
    shell.side.appendChild(explorerBox);
    var tierBox = S.el('div', 'gamesc-infobox', '');
    shell.side.appendChild(tierBox);
    function showExplorer(name) {
      var info = M.explore(name);
      if (!info) return;
      var item = info.item;
      explorerBox.innerHTML = '';
      explorerBox.appendChild(S.el('strong', '',
        item.icon + ' ' + item.name + ' · ' + item.category + ' · tier ' + item.tier));
      explorerBox.appendChild(S.el('p', 'gamesc-paneltext', item.description));
      explorerBox.appendChild(S.kvTable([
        ['Recipe', info.ingredients ? info.ingredients.join(' + ') : 'starting element'],
        ['Used in', info.usedIn.length ? info.usedIn.slice(0, 8).join(', ') : '—'],
        ['Discovery path', info.pathLength + ' combinations from the elements'],
        ['Points', item.points]
      ]));
      if (info.path.length && info.path.length <= 14) {
        explorerBox.appendChild(S.el('p', 'gamesc-paneltext',
          'Path: ' + info.path.map(function (step) {
            return step.a + '+' + step.b + '=' + step.result;
          }).join(' → ')));
      }
    }
    function refreshTierBox() {
      var rows = M.tierProgress(save).map(function (t) {
        return ['Tier ' + t.tier, t.found + '/' + t.total + ' ' +
          S.starsRating(t.total ? t.found / t.total : 0)];
      });
      tierBox.innerHTML = '';
      tierBox.appendChild(S.el('strong', '', 'Progress by tier'));
      tierBox.appendChild(S.kvTable(rows));
    }

    function persist() { S.saveSave(ctx, 'gamesc-alchemy', save); }
    function refreshSide() {
      var prog = M.progress(save);
      S.setChip(progChip, prog.found + '/' + prog.total);
      S.setChip(scoreChip, save.score);
      S.setChip(comboChip, save.combos);
      S.setBar(progressBar, prog.found / prog.total,
        'Collection ' + prog.percent + '% · chain ×' + chain);
      var quests = M.activeQuests(save, 4);
      questBox.textContent = quests.length
        ? '📜 Quests: ' + quests.map(function (q) {
            return q.title + ' (+' + q.reward + ')';
          }).join(' · ')
        : '📜 All visible quests complete!';
      dailyBox.textContent = '🎯 Daily target: ' + daily.icon + ' ' + daily.name +
        (save.discovered[daily.name] ? ' ✓ found' : ' — not yet discovered');
      refreshTierBox();
    }
    function discoveredItems() {
      var items = D.ITEMS.filter(function (item) { return save.discovered[item.name]; });
      if (filterCategory !== 'all') {
        items = items.filter(function (i) { return i.category === filterCategory; });
      }
      if (searchQuery) {
        var q = searchQuery.toLowerCase();
        items = items.filter(function (i) { return i.name.toLowerCase().indexOf(q) >= 0; });
      }
      if (sortMode === 'name') {
        items.sort(function (a, b) { return a.name.localeCompare(b.name); });
      } else if (sortMode === 'new') {
        items.sort(function (a, b) {
          return (a.name === save.lastDiscovery ? -1 : 0) - (b.name === save.lastDiscovery ? -1 : 0);
        });
      } else {
        items.sort(function (a, b) { return a.tier - b.tier || a.name.localeCompare(b.name); });
      }
      return items;
    }
    function renderList() {
      Object.keys(catBtns).forEach(function (cat) {
        catBtns[cat].classList.toggle('active', cat === filterCategory);
      });
      list.innerHTML = '';
      var items = discoveredItems();
      var catProg = M.categoryProgress(save);
      var summary = S.el('p', 'gamesc-paneltext',
        items.length + ' shown · ' + Object.keys(catProg).map(function (cat) {
          return cat + ' ' + catProg[cat].found + '/' + catProg[cat].total;
        }).join(' · '));
      list.appendChild(summary);
      items.slice(0, 220).forEach(function (item) {
        var row = S.el('button', 'gamesc-itemrow');
        row.type = 'button';
        row.appendChild(S.el('span', 'gamesc-itemicon', item.icon));
        row.appendChild(S.el('span', 'gamesc-itemname', item.name));
        row.appendChild(S.el('span', 'gamesc-listmeta', item.category + ' · t' + item.tier));
        row.title = item.description;
        row.addEventListener('click', function () {
          S.ensureAudio();
          addChip(item.name, 180 + Math.random() * 600, 140 + Math.random() * 320);
          showExplorer(item.name);
          S.sfx.select();
        });
        list.appendChild(row);
      });
      if (items.length > 220) {
        list.appendChild(S.el('p', 'gamesc-paneltext', '…and ' + (items.length - 220) + ' more — search to narrow down.'));
      }
    }
    function chipSize(name) {
      return { w: Math.max(96, 44 + name.length * 10), h: 52 };
    }
    function addChip(name, x, y) {
      var chip = { name: name, x: x, y: y, pop: 0, born: Date.now() };
      chips.push(chip);
      if (chips.length > 40) chips.splice(0, chips.length - 40);
      return chip;
    }
    function chipAt(x, y) {
      for (var i = chips.length - 1; i >= 0; i--) {
        var c = chips[i];
        var size = chipSize(c.name);
        if (Math.abs(x - c.x) <= size.w / 2 && Math.abs(y - c.y) <= size.h / 2) return c;
      }
      return null;
    }
    function attemptCombine(aChip, bChip) {
      var result = M.tryCombine(save, aChip.name, bChip.name);
      if (!result.ok) {
        chain = 0;
        messageBox.textContent = result.reason;
        S.sfx.fail();
        particles.spawn(bChip.x, bChip.y, { count: 10, color: '#9aa5b1', speed: 60 });
      } else if (result.isNew) {
        chain += 1;
        save.bestChain = Math.max(save.bestChain, chain);
        var bonus = M.chainBonus(chain);
        if (bonus) save.score += bonus;
        messageBox.textContent = '✨ NEW! ' + aChip.name + ' + ' + bChip.name + ' = ' +
          result.item.icon + ' ' + result.item.name + ' (+' + result.points +
          (bonus ? ' + chain bonus ' + bonus : '') + ') — ' + result.item.description;
        S.sfx.discover();
        particles.spawn(bChip.x, bChip.y, {
          count: 42, color: '#ffd166', speed: 190, ttl: 1.1, size: 3.6
        });
        particles.spawn(bChip.x, bChip.y, {
          count: 24, color: '#8dffb0', speed: 120, ttl: 0.9
        });
        // replace the two ingredient chips with the discovery
        chips = chips.filter(function (c) { return c !== aChip && c !== bChip; });
        var born = addChip(result.item.name, bChip.x, bChip.y);
        born.pop = 1;
        if (result.questsCompleted.length) {
          S.notify(ctx, 'Word Alchemy', 'Quest complete: ' +
            result.questsCompleted.map(function (q) { return q.title; }).join(', '));
        }
        if (result.achievements.length) {
          S.notify(ctx, 'Word Alchemy', 'Achievement: ' +
            result.achievements.map(function (a) { return a.name; }).join(', '));
        }
        var prog = M.progress(save);
        if (prog.found === prog.total) {
          S.notify(ctx, 'Word Alchemy', 'All 500 items discovered. Grand Alchemist!');
          showWin();
        }
        renderList();
      } else {
        messageBox.textContent = aChip.name + ' + ' + bChip.name + ' = ' +
          result.item.icon + ' ' + result.item.name + ' (already known, +2)';
        S.sfx.collect();
        chips = chips.filter(function (c) { return c !== aChip; });
        bChip.name = result.item.name;
        bChip.pop = 0.7;
      }
      persist();
      refreshSide();
    }
    function showWin() {
      shell.showOverlay(S.menuPanel('🏆 Grand Alchemist!', [
        'You discovered all 500 items in ' + save.combos + ' combinations.',
        'Score ' + save.score + ' · hints used ' + save.hintsUsed +
          ' · best chain ×' + save.bestChain
      ], [
        { label: 'Keep playing', fn: function () { shell.hideOverlay(); } },
        { label: 'Reset collection', fn: function () {
          save = M.defaultSave();
          persist();
          chips = [];
          M.baseItems().forEach(function (item, i) { addChip(item.name, 150 + i * 220, 300); });
          renderList();
          refreshSide();
          shell.hideOverlay();
        } }
      ]));
    }
    function showMenu() {
      var prog = M.progress(save);
      shell.showOverlay(S.menuPanel('⚗️ Word Alchemy', [
        'Start with Water, Fire, Earth and Air. Drag words together to discover new things:',
        'Steam, Mud, Rain… all the way to galaxies, dragons and robotic rainbows.',
        'Discovered ' + prog.found + ' / ' + prog.total + ' (' + prog.percent + '%) · Score ' + save.score
      ], [
        { label: '▶ Play', fn: function () { shell.hideOverlay(); } },
        { label: 'How to play', fn: showTutorial },
        { label: 'Reset collection', fn: function () {
          save = M.defaultSave();
          persist();
          chips = [];
          M.baseItems().forEach(function (item, i) { addChip(item.name, 150 + i * 220, 300); });
          renderList();
          refreshSide();
          shell.hideOverlay();
        } }
      ]));
    }
    function showTutorial() {
      shell.showOverlay(S.tutorialPanel('How to play — Word Alchemy', [
        'Tap an item in the right-hand list to place its chip on the board.',
        'Drag one chip onto another: if a recipe exists, they combine into something new.',
        'Water + Fire = Steam. Earth + Rain = Plant. Human + Dragon = Hero…',
        'New discoveries earn points by tier; chains of discoveries earn bonus points.',
        'Stuck? Buy a hint (−15 points) — it names one ingredient and the other\u2019s category.',
        'Filter by category, search by name, and chase quests plus the daily target.',
        'There are exactly 500 discoverable items, and every one is reachable from the four elements.'
      ], function () {
        save.tutorialSeen = true;
        persist();
        shell.hideOverlay();
      }));
    }
    shell.headerBtns.appendChild(S.button('☰ Menu', 'gamesc-small', showMenu));
    shell.headerBtns.appendChild(S.button('❓ Help', 'gamesc-small', showTutorial));

    /* ---------- drawing ---------- */
    var categoryColors = {
      element: '#4fc3f7', nature: '#81c784', weather: '#90caf9', concept: '#ce93d8',
      material: '#bcaaa4', life: '#aed581', culture: '#ffb74d', place: '#64b5f6',
      tool: '#90a4ae', vehicle: '#7986cb', tech: '#4db6ac', food: '#ff8a65',
      science: '#9575cd', space: '#5c6bc0', myth: '#f06292', people: '#ffd54f'
    };
    function drawChip(c) {
      var item = M.byName[c.name];
      var size = chipSize(c.name);
      var scale = 1 + (c.pop || 0) * 0.25;
      g.save();
      g.translate(c.x, c.y);
      g.scale(scale, scale);
      g.shadowColor = 'rgba(0,0,0,0.35)';
      g.shadowBlur = 10;
      g.shadowOffsetY = 4;
      g.fillStyle = '#fff8ec';
      S.roundRect(g, -size.w / 2, -size.h / 2, size.w, size.h, 16);
      g.fill();
      g.shadowBlur = 0;
      g.strokeStyle = categoryColors[item ? item.category : 'concept'] || '#ce93d8';
      g.lineWidth = drag && drag.chip === c ? 4 : 2.5;
      S.roundRect(g, -size.w / 2, -size.h / 2, size.w, size.h, 16);
      g.stroke();
      S.text(g, item ? item.icon : '✨', -size.w / 2 + 24, 0, 24, '#333', 'center');
      S.text(g, c.name, 12, 0, 16, '#2d2438', 'center', '700');
      g.restore();
    }
    function draw() {
      var grad = g.createLinearGradient(0, 0, 0, 600);
      grad.addColorStop(0, '#2a1e4f');
      grad.addColorStop(0.55, '#3d2a6e');
      grad.addColorStop(1, '#1b1236');
      g.fillStyle = grad;
      g.fillRect(0, 0, 960, 600);
      // alchemy circles decoration
      g.strokeStyle = 'rgba(255,209,102,0.14)';
      g.lineWidth = 2;
      [150, 230, 310].forEach(function (r) {
        g.beginPath();
        g.arc(480, 300, r, 0, Math.PI * 2);
        g.stroke();
      });
      for (var i = 0; i < 12; i++) {
        var ang = i / 12 * Math.PI * 2;
        g.beginPath();
        g.moveTo(480 + Math.cos(ang) * 150, 300 + Math.sin(ang) * 150);
        g.lineTo(480 + Math.cos(ang) * 310, 300 + Math.sin(ang) * 310);
        g.stroke();
      }
      // floating motes
      g.fillStyle = 'rgba(255,240,200,0.55)';
      for (var m = 0; m < 46; m++) {
        var mx = (m * 173 + Date.now() * 0.008 * (1 + m % 3)) % 960;
        var my = (m * 97 + Math.sin(Date.now() * 0.001 + m) * 14 + 600) % 600;
        g.beginPath();
        g.arc(mx, my, 1.8, 0, Math.PI * 2);
        g.fill();
      }
      if (!chips.length) {
        S.text(g, 'Tap items on the right to place them here,', 480, 282, 20, '#e8defc', 'center');
        S.text(g, 'then drag two chips together to combine.', 480, 314, 20, '#e8defc', 'center');
      }
      chips.forEach(drawChip);
      particles.draw(g);
      var prog = M.progress(save);
      g.fillStyle = 'rgba(16,8,36,0.6)';
      g.fillRect(0, 0, 960, 42);
      S.text(g, '⚗️ ' + prog.found + ' / ' + prog.total + ' discovered', 16, 21, 16, '#fff', 'left', '800');
      S.text(g, 'Score ' + save.score, 330, 21, 15, '#ffd166');
      S.text(g, 'Chain ×' + chain, 500, 21, 15, chain >= 3 ? '#8dffb0' : '#cfc4ee');
      if (save.lastDiscovery) {
        S.text(g, 'Last: ' + save.lastDiscovery, 944, 21, 14, '#cfc4ee', 'right');
      }
    }

    var lastTap = { chip: null, t: 0 };
    var loop = S.loop(function (dt) {
      particles.step(dt);
      chips.forEach(function (c) { c.pop = Math.max(0, (c.pop || 0) - dt * 2.2); });
      // pointer drag handling
      var taps = input.consumeTaps();
      taps.forEach(function (tap) {
        var c = chipAt(tap.x, tap.y);
        if (!c) return;
        var now = Date.now();
        if (lastTap.chip === c && now - lastTap.t < 380) {
          addChip(c.name, c.x + 34, c.y + 44);
          S.sfx.select();
          lastTap = { chip: null, t: 0 };
        } else {
          drag = { chip: c, dx: c.x - tap.x, dy: c.y - tap.y };
          // bring to front
          chips = chips.filter(function (x) { return x !== c; });
          chips.push(c);
          lastTap = { chip: c, t: now };
        }
      });
      if (drag && input.pointer.down) {
        drag.chip.x = S.clamp(input.pointer.x + drag.dx, 50, 910);
        drag.chip.y = S.clamp(input.pointer.y + drag.dy, 60, 560);
      } else if (drag && !input.pointer.down) {
        var dropped = drag.chip;
        drag = null;
        var target = null;
        chips.forEach(function (c) {
          if (c !== dropped && Math.abs(c.x - dropped.x) < 86 && Math.abs(c.y - dropped.y) < 52) {
            target = c;
          }
        });
        if (target) attemptCombine(dropped, target);
      }
      if (input.pressed('h')) { input.keys['h'] = false; hintBtn.click(); }
      if (input.pressed('c')) { input.keys['c'] = false; chips = []; }
    }, draw);

    if (!chips.length) {
      M.baseItems().forEach(function (item, i) {
        addChip(item.name, 150 + i * 220, 300 + (i % 2 ? 60 : -60));
      });
    }
    renderList();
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
      id: 'word-alchemy',
      name: 'Word Alchemy',
      icon: '⚗️',
      category: 'games',
      open: openApp
    });
  }
  M.open = openApp;
})();

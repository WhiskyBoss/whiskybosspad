/* WhiskyBossPad gamesd — Castaway UI. Copyright © WhiskyBoss, All Rights Reserved. */
(function (root) {
  "use strict";
  var WBP = root.WBP || (root.WBP = {});
  var G = WBP.GamesD;
  var C = WBP.Castaway;
  if (!G || !C) return;
  var el = G.el, button = G.button, clear = G.clear, clamp = G.clamp;
  var TUTORIAL = [
    { title: "🏝️ Welcome, Castaway", body: "You washed ashore alone. Survive, build a signal, and get rescued. Watch hunger, thirst, health and warmth in the HUD." },
    { title: "🚶 Move & Explore", body: "Tap a neighbouring tile, use the D-pad, WASD or arrow keys. Fog lifts as you explore. Stand by water to fish; stand on resources to harvest." },
    { title: "🪓 Harvest, Craft, Build", body: "Harvest wood/stone/food, craft tools at a workbench, smelt at a forge, and build shelter, a beacon and an SOS sign. Each action passes time — day turns to night." },
    { title: "📡 Get Rescued", body: "Signal strength comes from beacon, SOS, flag, lighthouse, radio, mirror, flare and kite. At 25%+ you can try to signal; ships also pass on random days. Good luck!" }
  ];
  function openCastaway(host, ctx) {
    ctx = ctx || {};
    var store = G.storageFor(ctx, "castaway:");
    var audio = new G.AudioEngine();
    audio.setMuted(!!store.get("muted", false));
    var state = null;
    var saved = store.get("save", null);
    if (saved) state = C.deserialize(saved);
    var view = { tab: "map", craftFilter: "all", craftSearch: "", codexTab: "items", selectedTile: null, raf: 0, destroyed: false, particles: new G.Particles(300), camX: 0, camY: 0 };
    clear(host);
    host.classList.add("gd-app", "gd-castaway");
    var header = el("div", "gd-header");
    var titleBox = el("div", "gd-title-box");
    titleBox.appendChild(el("h2", "gd-title", "🏝️ Castaway"));
    var subtitle = el("div", "gd-subtitle", "Procedural island survival · 荒島求生");
    titleBox.appendChild(subtitle);
    header.appendChild(titleBox);
    var headerBtns = el("div", "gd-row");
    var muteBtn = button(audio.muted ? "🔇" : "🔊", "gd-btn gd-btn-ghost", function () {
      audio.setMuted(!audio.muted);
      store.set("muted", audio.muted);
      muteBtn.textContent = audio.muted ? "🔇" : "🔊";
    });
    var helpBtn = button("❓ Help", "gd-btn gd-btn-ghost", function () {
      G.showTutorial(host, TUTORIAL, null, audio);
    });
    var menuBtn = button("☰ Menu", "gd-btn gd-btn-ghost", function () { showMenu(); });
    var closeBtn = button("✕", "gd-btn gd-btn-ghost", function () { if (ctx.close) ctx.close(); });
    headerBtns.appendChild(muteBtn);
    headerBtns.appendChild(helpBtn);
    headerBtns.appendChild(menuBtn);
    headerBtns.appendChild(closeBtn);
    header.appendChild(headerBtns);
    host.appendChild(header);
    var hud = el("div", "gd-hud");
    host.appendChild(hud);
    var meters = {};
    ["health", "hunger", "thirst", "stamina", "morale", "warmth"].forEach(function (key) {
      var labels = { health: "❤️ Health", hunger: "🍗 Hunger", thirst: "💧 Thirst", stamina: "⚡ Stamina", morale: "😊 Morale", warmth: "🔥 Warmth" };
      meters[key] = G.meter(labels[key], 100, 100, "gd-meter-" + key);
      hud.appendChild(meters[key]);
    });
    var statusLine = el("div", "gd-status-line");
    hud.appendChild(statusLine);
    var main = el("div", "gd-main");
    host.appendChild(main);
    var left = el("div", "gd-stage");
    var canvasWrap = el("div", "gd-canvas-wrap gd-castaway-wrap");
    var canvas = document.createElement("canvas");
    canvas.className = "gd-canvas";
    canvas.width = 760;
    canvas.height = 540;
    canvasWrap.appendChild(canvas);
    left.appendChild(canvasWrap);
    var actionBar = el("div", "gd-action-bar");
    left.appendChild(actionBar);
    var dpadRow = el("div", "gd-row gd-dpad-row");
    left.appendChild(dpadRow);
    main.appendChild(left);
    var right = el("div", "gd-panel");
    main.appendChild(right);
    var tabHost = el("div", "gd-tab-host");
    right.appendChild(tabHost);
    var panelBody = el("div", "gd-panel-body");
    right.appendChild(panelBody);
    var tabs = G.tabs(tabHost, [
      { id: "map", label: "🗺️ Tile" },
      { id: "pack", label: "🎒 Pack" },
      { id: "craft", label: "🛠️ Craft" },
      { id: "build", label: "🏠 Build" },
      { id: "quests", label: "🏆 Quests" },
      { id: "codex", label: "📖 Codex" },
      { id: "log", label: "📜 Log" }
    ], function (id) {
      view.tab = id;
      audio.play("click");
      renderPanel();
    });
    function save() {
      if (state) store.set("save", C.serialize(state));
    }
    function notify(title, body) {
      if (ctx.notify) ctx.notify(title, body);
      else if (WBP.notify) WBP.notify(title, body);
      G.toast(host, title + " — " + body, "info");
    }
    function afterAction(sound) {
      if (sound) audio.play(sound);
      save();
      renderAll();
      if (state && state.rescued) {
        audio.play("rescue");
        notify("🚢 Rescued!", state.ending);
        showEnding();
      } else if (state && state.dead) {
        audio.play("hurt");
        showEnding();
      }
    }
    function newGame(seed) {
      state = C.createGame(seed == null ? Math.floor(Math.random() * 1e9) : seed);
      view.selectedTile = { x: state.player.x, y: state.player.y };
      save();
      audio.play("splash");
      audio.startMusic({ scale: "pentatonic", root: 52, tempo: 460, seed: "castaway", wave: "triangle" });
      renderAll();
      if (!store.get("tutorialSeen", false)) {
        store.set("tutorialSeen", true);
        G.showTutorial(host, TUTORIAL, null, audio);
      }
    }
    function showMenu() {
      var overlay = el("div", "gd-tutorial-overlay");
      var card = el("div", "gd-tutorial-card gd-menu-card");
      card.appendChild(el("h3", "gd-tutorial-title", "🏝️ Castaway"));
      card.appendChild(el("p", "gd-tutorial-body",
        "Procedural island survival. Chop, mine, fish, craft 114 recipes, build 40 structures, " +
        "weather storms and signal for rescue. Saves persist on this device."));
      if (state) {
        card.appendChild(button("▶ Continue — Day " + state.day, "gd-btn gd-btn-primary gd-btn-block", function () {
          closeOverlay();
          renderAll();
        }));
      }
      var seedRow = el("div", "gd-row");
      var seedInput = document.createElement("input");
      seedInput.className = "gd-input";
      seedInput.placeholder = "Island seed (optional)";
      seedInput.value = "";
      seedRow.appendChild(seedInput);
      seedRow.appendChild(button("🌱 New Island", "gd-btn gd-btn-block", function () {
        closeOverlay();
        newGame(seedInput.value.trim() || null);
      }));
      card.appendChild(seedRow);
      card.appendChild(button("🎲 Random Island", "gd-btn gd-btn-block", function () {
        closeOverlay();
        newGame(null);
      }));
      card.appendChild(button("❓ How to Play", "gd-btn gd-btn-ghost gd-btn-block", function () {
        closeOverlay();
        G.showTutorial(host, TUTORIAL, null, audio);
      }));
      if (state) {
        card.appendChild(button("🗑️ Delete Save", "gd-btn gd-btn-danger gd-btn-block", function () {
          G.confirmDialog(host, "Delete save?", "Your island, structures and journal will be lost.", "Delete", function () {
            store.remove("save");
            state = null;
            closeOverlay();
            showMenu();
          });
        }));
      }
      overlay.appendChild(card);
      host.appendChild(overlay);
      function closeOverlay() {
        if (overlay.parentNode) overlay.parentNode.removeChild(overlay);
      }
    }
    function showEnding() {
      var overlay = el("div", "gd-tutorial-overlay");
      var card = el("div", "gd-tutorial-card gd-menu-card");
      card.appendChild(el("h3", "gd-tutorial-title", state.rescued ? "🚢 Rescued!" : "💀 The Island Keeps You"));
      card.appendChild(el("p", "gd-tutorial-body", state.ending || ""));
      var stats = el("div", "gd-stat-grid");
      [
        ["Days", state.day], ["Score", C.score(state)], ["Signal", state.signal + "%"],
        ["Explored", C.exploredPercent(state) + "%"], ["Built", state.stats.built],
        ["Crafted", state.stats.crafted], ["Fished", state.stats.fished],
        ["Quests", Object.keys(state.questsDone).length + "/" + C.data.QUESTS.length]
      ].forEach(function (pair) {
        var cell = el("div", "gd-stat-cell");
        cell.appendChild(el("div", "gd-stat-value", String(pair[1])));
        cell.appendChild(el("div", "gd-stat-label", pair[0]));
        stats.appendChild(cell);
      });
      card.appendChild(stats);
      card.appendChild(button("🌱 New Island", "gd-btn gd-btn-primary gd-btn-block", function () {
        if (overlay.parentNode) overlay.parentNode.removeChild(overlay);
        newGame(null);
      }));
      card.appendChild(button("👀 Keep Looking Around", "gd-btn gd-btn-ghost gd-btn-block", function () {
        if (overlay.parentNode) overlay.parentNode.removeChild(overlay);
      }));
      overlay.appendChild(card);
      host.appendChild(overlay);
    }
    /* ---------- rendering ---------- */
    function renderHud() {
      if (!state) return;
      var p = state.player;
      meters.health.update(p.health, 100);
      meters.hunger.update(p.hunger, 100);
      meters.thirst.update(p.thirst, 100);
      meters.stamina.update(p.stamina, 100);
      meters.morale.update(p.morale, 100);
      meters.warmth.update(p.warmth, 100);
      var wd = C.weatherDef(state);
      statusLine.textContent =
        "📅 Day " + state.day + " · 🕐 " + G.fmtClock(state.minutes) +
        (C.isNight(state) ? " 🌙" : " ☀️") +
        " · " + wd.icon + " " + wd.name +
        " · 📡 Signal " + C.computeSignal(state) + "%" +
        " · 🎒 " + C.inventoryWeight(state) + "/" + C.carryCapacity(state) + "kg" +
        " · ⭐ Score " + C.score(state);
    }
    var TILE_DECOR = {
      jungle: "🌴", palmGrove: "🥥", bambooGrove: "🎋", rock: "🪨", cliff: "⛰️", cave: "🕳️",
      meadow: "🌼", ruins: "🏛️", volcano: "🌋", hotSpring: "♨️", reef: "🪸", swamp: "🌿",
      grass: "🌱", sand: "🐚", river: "〰️", lake: "💧", shallow: "🌊", deepWater: "🌊"
    };
    function drawMap(now) {
      var ctx2 = canvas.getContext("2d");
      var W = canvas.width, H = canvas.height;
      ctx2.clearRect(0, 0, W, H);
      if (!state) {
        var grad = ctx2.createLinearGradient(0, 0, 0, H);
        grad.addColorStop(0, "#7ec8e3");
        grad.addColorStop(1, "#14507e");
        ctx2.fillStyle = grad;
        ctx2.fillRect(0, 0, W, H);
        ctx2.font = "64px serif";
        ctx2.textAlign = "center";
        ctx2.fillText("🏝️", W / 2, H / 2);
        return;
      }
      var island = state.island;
      var tileSize = Math.min(W / 19, H / 14);
      var viewW = Math.floor(W / tileSize), viewH = Math.floor(H / tileSize);
      var camX = clamp(state.player.x - Math.floor(viewW / 2), 0, Math.max(0, island.width - viewW));
      var camY = clamp(state.player.y - Math.floor(viewH / 2), 0, Math.max(0, island.height - viewH));
      view.camX = camX; view.camY = camY; view.tileSize = tileSize;
      for (var vy = 0; vy < viewH; vy++) {
        for (var vx = 0; vx < viewW; vx++) {
          var x = camX + vx, y = camY + vy;
          var tile = C.tileAt(state, x, y);
          if (!tile) continue;
          var px = vx * tileSize, py = vy * tileSize;
          if (!tile.explored) {
            ctx2.fillStyle = "#1c2733";
            ctx2.fillRect(px, py, tileSize, tileSize);
            ctx2.fillStyle = "rgba(255,255,255,0.08)";
            ctx2.font = Math.floor(tileSize * 0.5) + "px serif";
            ctx2.textAlign = "center";
            ctx2.fillText("?", px + tileSize / 2, py + tileSize * 0.68);
            continue;
          }
          var def = C.TILE[tile.type];
          ctx2.fillStyle = def ? def.color : "#888";
          ctx2.fillRect(px, py, tileSize, tileSize);
          /* subtle checker shading + water shimmer */
          if ((x + y) % 2 === 0) {
            ctx2.fillStyle = "rgba(255,255,255,0.05)";
            ctx2.fillRect(px, py, tileSize, tileSize);
          }
          if (tile.type === "deepWater" || tile.type === "shallow" || tile.type === "river" || tile.type === "lake") {
            ctx2.strokeStyle = "rgba(255,255,255," + (0.18 + 0.12 * Math.sin(now / 700 + x + y)) + ")";
            ctx2.beginPath();
            ctx2.moveTo(px + 4, py + tileSize * 0.6);
            ctx2.quadraticCurveTo(px + tileSize / 2, py + tileSize * 0.45, px + tileSize - 4, py + tileSize * 0.6);
            ctx2.stroke();
          }
          ctx2.font = Math.floor(tileSize * 0.52) + "px serif";
          ctx2.textAlign = "center";
          var glyph = null;
          if (tile.structure && C.STRUCT[tile.structure]) glyph = C.STRUCT[tile.structure].icon;
          else if (tile.fauna) {
            var fauna = null;
            C.data.FAUNA.forEach(function (f) { if (f.id === tile.fauna) fauna = f; });
            glyph = fauna ? fauna.icon : null;
          } else if (tile.flora) {
            var flora = null;
            C.data.FLORA.forEach(function (f) { if (f.id === tile.flora) flora = f; });
            glyph = flora ? flora.icon : TILE_DECOR[tile.type];
          } else glyph = TILE_DECOR[tile.type];
          if (glyph && tile.type !== "grass" && tile.type !== "sand") {
            ctx2.fillText(glyph, px + tileSize / 2, py + tileSize * 0.7);
          }
          if (tile.resource && tile.amount > 0 && Math.abs(x - state.player.x) <= 1 && Math.abs(y - state.player.y) <= 1) {
            ctx2.fillStyle = "rgba(255,209,102,0.9)";
            ctx2.beginPath();
            ctx2.arc(px + tileSize - 6, py + 6, 3.5, 0, Math.PI * 2);
            ctx2.fill();
          }
          if (view.selectedTile && view.selectedTile.x === x && view.selectedTile.y === y) {
            ctx2.strokeStyle = "#ffd166";
            ctx2.lineWidth = 2.5;
            ctx2.strokeRect(px + 1.5, py + 1.5, tileSize - 3, tileSize - 3);
          }
        }
      }
      /* player */
      var ppx = (state.player.x - camX) * tileSize + tileSize / 2;
      var ppy = (state.player.y - camY) * tileSize + tileSize / 2;
      var bob = Math.sin(now / 320) * 2;
      ctx2.fillStyle = "rgba(0,0,0,0.25)";
      ctx2.beginPath();
      ctx2.ellipse(ppx, ppy + tileSize * 0.32, tileSize * 0.26, tileSize * 0.1, 0, 0, Math.PI * 2);
      ctx2.fill();
      ctx2.font = Math.floor(tileSize * 0.72) + "px serif";
      ctx2.textAlign = "center";
      ctx2.fillText(state.cat ? "🧍🐈" : "🧍", ppx, ppy + tileSize * 0.28 + bob);
      /* day/night tint + weather */
      var light = C.daylight(state);
      if (light < 0.95) {
        ctx2.fillStyle = "rgba(8,12,48," + ((1 - light) * 0.55) + ")";
        ctx2.fillRect(0, 0, W, H);
        if (C.hasStructure(state, "campfire") || C.invCount(state, "lantern") || C.invCount(state, "torch")) {
          var glow = ctx2.createRadialGradient(ppx, ppy, 10, ppx, ppy, tileSize * 3.2);
          glow.addColorStop(0, "rgba(255,180,80,0.35)");
          glow.addColorStop(1, "rgba(255,180,80,0)");
          ctx2.fillStyle = glow;
          ctx2.fillRect(0, 0, W, H);
        }
      }
      var wd = C.weatherDef(state);
      if (wd.rainPerHour > 0) {
        ctx2.strokeStyle = "rgba(180,220,255,0.55)";
        ctx2.lineWidth = 1.4;
        var drops = Math.min(160, wd.rainPerHour * 16);
        ctx2.beginPath();
        for (var i = 0; i < drops; i++) {
          var rx = ((i * 173 + now * 0.45) % W);
          var ry = ((i * 311 + now * 0.9) % H);
          ctx2.moveTo(rx, ry);
          ctx2.lineTo(rx - 4, ry + 13);
        }
        ctx2.stroke();
      }
      if (state.weather === "fog") {
        ctx2.fillStyle = "rgba(220,228,235,0.38)";
        ctx2.fillRect(0, 0, W, H);
      }
      view.particles.update(1 / 60);
      view.particles.draw(ctx2);
      /* minimap */
      var mmW = 112, mmH = Math.round(mmW * island.height / island.width);
      var mmX = W - mmW - 10, mmY = 10;
      ctx2.fillStyle = "rgba(10,18,28,0.72)";
      ctx2.fillRect(mmX - 4, mmY - 4, mmW + 8, mmH + 8);
      for (var my = 0; my < island.height; my++) {
        for (var mx = 0; mx < island.width; mx++) {
          var mt = island.tiles[my][mx];
          if (!mt.explored) continue;
          ctx2.fillStyle = C.TILE[mt.type] ? C.TILE[mt.type].color : "#666";
          ctx2.fillRect(mmX + mx / island.width * mmW, mmY + my / island.height * mmH,
            Math.ceil(mmW / island.width), Math.ceil(mmH / island.height));
        }
      }
      ctx2.fillStyle = "#ff4757";
      ctx2.beginPath();
      ctx2.arc(mmX + state.player.x / island.width * mmW, mmY + state.player.y / island.height * mmH, 3, 0, Math.PI * 2);
      ctx2.fill();
    }
    function renderActions() {
      clear(actionBar);
      if (!state) return;
      var tile = C.tileAt(state, state.player.x, state.player.y);
      var def = tile ? C.TILE[tile.type] : null;
      actionBar.appendChild(button("✋ Harvest" + (tile && tile.resource ? " " + (C.ITEM[tile.resource] ? C.ITEM[tile.resource].name : tile.resource) : ""),
        "gd-btn gd-btn-primary", function () {
          var r = C.harvest(state);
          if (!r.ok) { G.toast(host, r.reason, "warn"); audio.play("error"); }
          else {
            view.particles.burst(canvas.width / 2, canvas.height / 2, { count: 16, colors: ["#69a84f", "#ffd166", "#ffffff"] });
            afterAction(r.skill === "mine" ? "mine" : "chop");
          }
        }));
      actionBar.appendChild(button("🎣 Fish", "gd-btn", function () {
        var r = C.fish(state);
        if (!r.ok && r.reason !== "no bite") { G.toast(host, r.reason, "warn"); audio.play("error"); }
        else afterAction(r.ok ? "catchFish" : "splash");
      }));
      actionBar.appendChild(button("🏹 Hunt", "gd-btn", function () {
        var r = C.hunt(state);
        if (!r.ok && r.reason !== "escaped") { G.toast(host, r.reason, "warn"); audio.play("error"); }
        else afterAction(r.ok ? "confirm" : "hurt");
      }));
      actionBar.appendChild(button("😴 Sleep 8h", "gd-btn", function () {
        C.sleep(state, 8);
        afterAction("chime");
      }));
      actionBar.appendChild(button("📡 Signal (" + C.computeSignal(state) + "%)", "gd-btn gd-btn-accent", function () {
        var r = C.trySignal(state);
        afterAction(r.rescued ? "rescue" : "bell");
      }));
      actionBar.appendChild(button("⏳ Wait 1h", "gd-btn gd-btn-ghost", function () {
        C.advance(state, 60);
        afterAction("click");
      }));
      if (def) {
        actionBar.appendChild(el("span", "gd-hint", def.icon + " " + def.name));
      }
    }
    function renderDpad() {
      clear(dpadRow);
      var dirs = [
        ["↖", -1, -1], ["⬆", 0, -1], ["↗", 1, -1],
        ["⬅", -1, 0], ["✋", 0, 0], ["➡", 1, 0],
        ["↙", -1, 1], ["⬇", 0, 1], ["↘", 1, 1]
      ];
      var grid = el("div", "gd-dpad");
      dirs.forEach(function (d) {
        grid.appendChild(button(d[0], "gd-btn gd-dpad-btn", function () {
          if (!state) { showMenu(); return; }
          if (d[1] === 0 && d[2] === 0) {
            var r = C.harvest(state);
            if (!r.ok) G.toast(host, r.reason, "warn");
            afterAction(r.ok ? "chop" : "error");
          } else doMove(d[1], d[2]);
        }));
      });
      dpadRow.appendChild(grid);
      dpadRow.appendChild(el("span", "gd-hint", "WASD / arrows · tap adjacent tile · H harvest · F fish · Space wait"));
    }
    function doMove(dx, dy) {
      if (!state) return;
      var r = C.move(state, dx, dy);
      if (!r.ok) {
        G.toast(host, r.reason, "warn");
        audio.play("error");
        return;
      }
      view.selectedTile = { x: state.player.x, y: state.player.y };
      audio.play("click");
      save();
      renderAll();
      if (state.dead || state.rescued) showEnding();
    }
    /* ---------- panels ---------- */
    function itemRow(id, qty, actions) {
      var it = C.ITEM[id];
      if (!it) return el("div", "gd-list-row", id);
      var row = el("div", "gd-list-row");
      row.appendChild(el("span", "gd-list-icon", it.icon));
      var mid = el("div", "gd-list-mid");
      mid.appendChild(el("div", "gd-list-title", it.name + (qty != null ? " ×" + qty : "")));
      mid.appendChild(el("div", "gd-list-sub", it.desc));
      var meta = [];
      if (it.category === "food") meta.push("🍗" + it.nutrition + " 💧" + it.hydration + " ❤️" + it.heal);
      if (it.tool) meta.push("⚒️ " + it.tool + " power " + it.power);
      meta.push(it.weight + "kg · value " + it.value + " · " + it.rarity);
      if (it.combinesWith) meta.push("combines with " + it.combinesWith.join(", "));
      if (it.usedIn && it.usedIn.length) meta.push("used in " + it.usedIn.slice(0, 2).join(", "));
      mid.appendChild(el("div", "gd-list-meta", meta.join(" · ")));
      row.appendChild(mid);
      (actions || []).forEach(function (a) { row.appendChild(a); });
      return row;
    }
    function renderPanel() {
      clear(panelBody);
      if (!state) {
        panelBody.appendChild(el("p", "gd-empty", "Start a new island from the menu."));
        return;
      }
      if (view.tab === "map") renderTilePanel();
      else if (view.tab === "pack") renderPackPanel();
      else if (view.tab === "craft") renderCraftPanel();
      else if (view.tab === "build") renderBuildPanel();
      else if (view.tab === "quests") renderQuestPanel();
      else if (view.tab === "codex") renderCodexPanel();
      else if (view.tab === "log") renderLogPanel();
    }
    function renderTilePanel() {
      var sel = view.selectedTile || state.player;
      var tile = C.tileAt(state, sel.x, sel.y);
      if (!tile) return;
      var def = C.TILE[tile.type];
      panelBody.appendChild(el("h3", "gd-panel-title", (def ? def.icon + " " + def.name : tile.type) + " (" + tile.x + "," + tile.y + ")"));
      if (!tile.explored) {
        panelBody.appendChild(el("p", "gd-empty", "Unexplored. Walk closer to reveal this tile."));
        return;
      }
      panelBody.appendChild(el("p", "gd-panel-text", def ? def.desc : ""));
      var facts = el("div", "gd-fact-list");
      [
        ["Elevation", tile.height], ["Moisture", tile.moisture],
        ["Resource", tile.resource ? (C.ITEM[tile.resource] ? C.ITEM[tile.resource].name : tile.resource) + " ×" + tile.amount : "—"],
        ["Flora", tile.flora || "—"], ["Fauna", tile.fauna || "—"],
        ["Structure", tile.structure ? (C.STRUCT[tile.structure] ? C.STRUCT[tile.structure].name : tile.structure) : "—"],
        ["Explored", C.exploredPercent(state) + "% of island"],
        ["Shelter tier", C.shelterTier(state)], ["Signal", C.computeSignal(state) + "%"]
      ].forEach(function (pair) {
        var row = el("div", "gd-fact-row");
        row.appendChild(el("span", "gd-fact-key", pair[0]));
        row.appendChild(el("span", "gd-fact-val", String(pair[1])));
        facts.appendChild(row);
      });
      panelBody.appendChild(facts);
      var near = Math.abs(tile.x - state.player.x) <= 1 && Math.abs(tile.y - state.player.y) <= 1;
      if (near && tile.resource && tile.amount > 0) {
        panelBody.appendChild(button("✋ Harvest here", "gd-btn gd-btn-primary gd-btn-block", function () {
          var r = C.harvest(state, tile.x, tile.y);
          if (!r.ok) G.toast(host, r.reason, "warn");
          afterAction(r.ok ? "chop" : "error");
        }));
      }
      panelBody.appendChild(el("h4", "gd-panel-subtitle", "🧭 Skills"));
      var skillGrid = el("div", "gd-skill-grid");
      C.data.SKILLS.forEach(function (s) {
        var st = state.skills[s.id];
        var cell = el("div", "gd-skill-cell");
        cell.appendChild(el("div", "gd-skill-name", s.name + " Lv" + (st ? st.level : 1)));
        var track = el("div", "gd-meter-track");
        var fill = el("div", "gd-meter-fill");
        fill.style.width = clamp(st ? st.xp / (100 * st.level) * 100 : 0, 0, 100) + "%";
        track.appendChild(fill);
        cell.appendChild(track);
        skillGrid.appendChild(cell);
      });
      panelBody.appendChild(skillGrid);
      panelBody.appendChild(el("h4", "gd-panel-subtitle", "🏠 Structures (" + state.structures.length + ")"));
      if (!state.structures.length) panelBody.appendChild(el("p", "gd-empty", "None yet — open the Build tab."));
      state.structures.forEach(function (s) {
        var d = C.STRUCT[s.id];
        panelBody.appendChild(el("div", "gd-list-row",
          (d ? d.icon + " " + d.name : s.id) + " · (" + s.x + "," + s.y + ") · day " + s.day));
      });
    }
    function renderPackPanel() {
      panelBody.appendChild(el("h3", "gd-panel-title",
        "🎒 Pack — " + C.inventoryWeight(state) + "/" + C.carryCapacity(state) + "kg · value " + C.inventoryValue(state)));
      var ids = Object.keys(state.inventory).sort(function (a, b) {
        var ia = C.ITEM[a], ib = C.ITEM[b];
        return (ia ? ia.category : "").localeCompare(ib ? ib.category : "") || a.localeCompare(b);
      });
      if (!ids.length) panelBody.appendChild(el("p", "gd-empty", "Empty pack. Harvest something!"));
      ids.forEach(function (id) {
        var it = C.ITEM[id];
        var actions = [];
        if (it && (it.category === "food" || ["bandage", "poultice", "antidote", "tonic"].indexOf(id) >= 0)) {
          actions.push(button("Use", "gd-btn gd-btn-small gd-btn-primary", function () {
            var r = C.eat(state, id);
            if (!r.ok) G.toast(host, r.reason, "warn");
            afterAction(r.ok ? "eat" : "error");
          }));
        }
        actions.push(button("Drop", "gd-btn gd-btn-small gd-btn-ghost", function () {
          C.addItem(state, id, -1);
          afterAction("click");
        }));
        panelBody.appendChild(itemRow(id, state.inventory[id], actions));
      });
    }
    function recipeRow(r) {
      var check = C.canCraft(state, r.id);
      var row = el("div", "gd-list-row" + (check.ok ? "" : " gd-row-dim"));
      var out = C.ITEM[r.output];
      row.appendChild(el("span", "gd-list-icon", out ? out.icon : "🛠️"));
      var mid = el("div", "gd-list-mid");
      mid.appendChild(el("div", "gd-list-title", r.name + " → " + r.outputQty + "× " + (out ? out.name : r.output)));
      var inputs = r.inputs.map(function (inp) {
        var have = C.invCount(state, inp.item);
        return (C.ITEM[inp.item] ? C.ITEM[inp.item].icon : "") + " " + inp.item + " " + have + "/" + inp.qty;
      }).join(" · ");
      mid.appendChild(el("div", "gd-list-sub", inputs));
      mid.appendChild(el("div", "gd-list-meta",
        "🏭 " + r.station + " · ⏱️ " + r.minutes + "min · " + r.skill +
        (check.ok ? " · ✅ ready" : " · missing: " + check.missing.map(function (m) { return m.item; }).join(", "))));
      row.appendChild(mid);
      var btn = button("Craft", "gd-btn gd-btn-small" + (check.ok ? " gd-btn-primary" : ""), function () {
        var res = C.craft(state, r.id);
        if (!res.ok) {
          G.toast(host, "Missing: " + res.missing.map(function (m) { return m.item + " " + m.have + "/" + m.need; }).join(", "), "warn");
          audio.play("error");
        } else {
          view.particles.burst(canvas.width / 2, canvas.height / 2, { count: 20, colors: ["#ffd166", "#f4a261", "#ffffff"], shape: "star" });
          afterAction("craft");
        }
      });
      row.appendChild(btn);
      return row;
    }
    function renderCraftPanel() {
      panelBody.appendChild(el("h3", "gd-panel-title", "🛠️ Crafting (" + C.data.RECIPES.length + " recipes)"));
      var search = document.createElement("input");
      search.className = "gd-input";
      search.placeholder = "Search recipes…";
      search.value = view.craftSearch;
      search.addEventListener("input", function () {
        view.craftSearch = search.value;
        renderCraftList();
      });
      panelBody.appendChild(search);
      var filterRow = el("div", "gd-chip-row");
      ["all", "ready", "hands", "campfire", "workbench", "forge", "kiln", "loom", "smoker"].forEach(function (f) {
        var chip = button(f, "gd-chip" + (view.craftFilter === f ? " gd-chip-on" : ""), function () {
          view.craftFilter = f;
          renderPanel();
        });
        filterRow.appendChild(chip);
      });
      panelBody.appendChild(filterRow);
      var listHost = el("div", "gd-list-host");
      panelBody.appendChild(listHost);
      function renderCraftList() {
        clear(listHost);
        var q = view.craftSearch.toLowerCase();
        var shown = 0;
        C.data.RECIPES.forEach(function (r) {
          if (view.craftFilter === "ready" && !C.canCraft(state, r.id).ok) return;
          if (view.craftFilter !== "all" && view.craftFilter !== "ready" && r.station !== view.craftFilter) return;
          if (q && (r.name + " " + r.output + " " + r.skill).toLowerCase().indexOf(q) < 0) return;
          if (shown >= 90) return;
          listHost.appendChild(recipeRow(r));
          shown++;
        });
        if (!shown) listHost.appendChild(el("p", "gd-empty", "No recipes match. Gather more materials!"));
        else if (shown >= 90) listHost.appendChild(el("p", "gd-hint", "Showing first 90 — search to narrow."));
      }
      renderCraftList();
    }
    function renderBuildPanel() {
      panelBody.appendChild(el("h3", "gd-panel-title", "🏠 Build (" + C.data.STRUCTURES.length + " structures)"));
      panelBody.appendChild(el("p", "gd-hint", "Build on the tile you stand on. Signal structures raise rescue chance."));
      C.data.STRUCTURES.forEach(function (s) {
        var check = C.canBuild(state, s.id);
        var owned = state.structures.filter(function (x) { return x.id === s.id; }).length;
        var row = el("div", "gd-list-row" + (check.ok ? "" : " gd-row-dim"));
        row.appendChild(el("span", "gd-list-icon", s.icon));
        var mid = el("div", "gd-list-mid");
        mid.appendChild(el("div", "gd-list-title", s.name + (owned ? " ×" + owned : "") + (s.signal ? " 📡+" + s.signal : "")));
        mid.appendChild(el("div", "gd-list-sub", s.desc));
        mid.appendChild(el("div", "gd-list-meta",
          s.inputs.map(function (inp) {
            return inp.item + " " + C.invCount(state, inp.item) + "/" + inp.qty;
          }).join(" · ") + " · ⏱️ " + s.buildMinutes + "min"));
        row.appendChild(mid);
        row.appendChild(button("Build", "gd-btn gd-btn-small" + (check.ok ? " gd-btn-primary" : ""), function () {
          var r = C.build(state, s.id);
          if (!r.ok) {
            G.toast(host, r.reason + (r.missing ? ": " + r.missing.map(function (m) { return m.item; }).join(", ") : ""), "warn");
            audio.play("error");
          } else {
            view.particles.burst(canvas.width / 2, canvas.height / 2, { count: 26, colors: ["#ffd166", "#69a84f", "#ffffff"], shape: "rect" });
            afterAction("build");
          }
        }));
        panelBody.appendChild(row);
      });
    }
    function renderQuestPanel() {
      panelBody.appendChild(el("h3", "gd-panel-title", "🏆 Quests & Achievements"));
      C.data.QUESTS.forEach(function (q) {
        var done = !!state.questsDone[q.id];
        var prog = C.questProgress(state, q.id);
        var row = el("div", "gd-list-row" + (done ? " gd-row-done" : ""));
        row.appendChild(el("span", "gd-list-icon", done ? "✅" : "⬜"));
        var mid = el("div", "gd-list-mid");
        mid.appendChild(el("div", "gd-list-title", q.name));
        mid.appendChild(el("div", "gd-list-sub", q.desc + " · reward +" + q.rewardMorale + " morale, +1 " + q.rewardItem));
        var track = el("div", "gd-meter-track");
        var fill = el("div", "gd-meter-fill gd-meter-quest");
        fill.style.width = clamp(prog * 100, 0, 100) + "%";
        track.appendChild(fill);
        mid.appendChild(track);
        row.appendChild(mid);
        panelBody.appendChild(row);
      });
      panelBody.appendChild(el("h4", "gd-panel-subtitle", "🎖️ Achievements"));
      var grid = el("div", "gd-ach-grid");
      C.data.ACHIEVEMENTS.forEach(function (a) {
        var got = !!state.achievements[a.id];
        var cell = el("div", "gd-ach-cell" + (got ? " gd-ach-got" : ""));
        cell.appendChild(el("div", "gd-ach-icon", a.icon));
        cell.appendChild(el("div", "gd-ach-name", a.name));
        cell.appendChild(el("div", "gd-ach-points", a.points + " pts"));
        grid.appendChild(cell);
      });
      panelBody.appendChild(grid);
    }
    function renderCodexPanel() {
      panelBody.appendChild(el("h3", "gd-panel-title", "📖 Island Codex"));
      var chipRow = el("div", "gd-chip-row");
      [["items", "Items"], ["flora", "Flora"], ["fauna", "Fauna"], ["fish", "Fish"],
       ["diary", "Diary"], ["tips", "Tips"], ["landmarks", "Landmarks"], ["stars", "Stars"]].forEach(function (pair) {
        chipRow.appendChild(button(pair[1], "gd-chip" + (view.codexTab === pair[0] ? " gd-chip-on" : ""), function () {
          view.codexTab = pair[0];
          renderPanel();
        }));
      });
      panelBody.appendChild(chipRow);
      var lore = WBP.CastawayLore || {};
      var more = WBP.CastawayMore || {};
      if (view.codexTab === "items") {
        C.data.ITEMS.slice(0, 80).forEach(function (it) {
          panelBody.appendChild(itemRow(it.id, C.invCount(state, it.id) || null, []));
        });
        panelBody.appendChild(el("p", "gd-hint", "Showing 80 of " + C.data.ITEMS.length + " items."));
      } else if (view.codexTab === "flora") {
        C.data.FLORA.forEach(function (f) {
          panelBody.appendChild(el("div", "gd-list-row", f.icon + " " + f.name + " — " + f.desc));
        });
      } else if (view.codexTab === "fauna") {
        C.data.FAUNA.forEach(function (f) {
          panelBody.appendChild(el("div", "gd-list-row", f.icon + " " + f.name + " — " + f.desc + " " + (f.approachTip || "")));
        });
      } else if (view.codexTab === "fish") {
        (lore.FISH_SPECIES || []).forEach(function (f) {
          panelBody.appendChild(el("div", "gd-list-row", f.icon + " " + f.name + " — " + f.desc + " · value " + f.value));
        });
      } else if (view.codexTab === "diary") {
        (lore.DIARY || []).forEach(function (d) {
          if (state.day >= d.day) panelBody.appendChild(el("div", "gd-diary-entry", d.text));
        });
        panelBody.appendChild(el("p", "gd-hint", "More diary pages unlock as days pass. Islands: " + (lore.ISLAND_NAMES || []).join(", ")));
      } else if (view.codexTab === "tips") {
        (more.SURVIVAL_TIPS || []).forEach(function (t) {
          panelBody.appendChild(el("div", "gd-list-row", "💡 [" + t.category + "] " + t.text));
        });
        (more.KNOTS || []).forEach(function (k) {
          panelBody.appendChild(el("div", "gd-list-row", k.icon + " " + k.name + " — " + k.desc));
        });
      } else if (view.codexTab === "landmarks") {
        (more.LANDMARKS || []).forEach(function (l) {
          panelBody.appendChild(el("div", "gd-list-row", l.icon + " " + l.name + " — " + l.desc));
        });
      } else if (view.codexTab === "stars") {
        (more.CONSTELLATIONS || []).forEach(function (c) {
          panelBody.appendChild(el("div", "gd-list-row", c.icon + " " + c.name + " — " + c.myth + " " + c.navigation));
        });
      }
    }
    function renderLogPanel() {
      panelBody.appendChild(el("h3", "gd-panel-title", "📜 Castaway Log"));
      if (!state.log.length) panelBody.appendChild(el("p", "gd-empty", "Nothing yet."));
      state.log.forEach(function (entry) {
        var row = el("div", "gd-log-row");
        row.appendChild(el("span", "gd-log-time", "Day " + entry.day + " " + G.fmtClock(entry.minutes)));
        row.appendChild(el("span", "gd-log-text", entry.text));
        panelBody.appendChild(row);
      });
    }
    function renderAll() {
      renderHud();
      renderActions();
      renderDpad();
      renderPanel();
    }
    /* ---------- input ---------- */
    function canvasPos(ev) {
      var rect = canvas.getBoundingClientRect();
      var clientX = ev.touches && ev.touches[0] ? ev.touches[0].clientX : ev.clientX;
      var clientY = ev.touches && ev.touches[0] ? ev.touches[0].clientY : ev.clientY;
      return {
        x: (clientX - rect.left) / rect.width * canvas.width,
        y: (clientY - rect.top) / rect.height * canvas.height
      };
    }
    function onCanvasTap(ev) {
      if (!state) return;
      ev.preventDefault();
      var pos = canvasPos(ev);
      var tileSize = view.tileSize || 40;
      var tx = view.camX + Math.floor(pos.x / tileSize);
      var ty = view.camY + Math.floor(pos.y / tileSize);
      var tile = C.tileAt(state, tx, ty);
      if (!tile) return;
      view.selectedTile = { x: tx, y: ty };
      var dx = tx - state.player.x, dy = ty - state.player.y;
      if (Math.abs(dx) <= 1 && Math.abs(dy) <= 1 && (dx || dy)) {
        doMove(dx, dy);
      } else if (dx === 0 && dy === 0) {
        var r = C.harvest(state);
        if (!r.ok) G.toast(host, r.reason, "warn");
        afterAction(r.ok ? "chop" : "error");
      } else {
        audio.play("click");
        view.tab = "map";
        tabs.select("map");
        renderPanel();
      }
    }
    canvas.addEventListener("pointerdown", onCanvasTap);
    function onKey(ev) {
      if (!state || view.destroyed) return;
      var tag = (ev.target && ev.target.tagName) || "";
      if (tag === "INPUT" || tag === "TEXTAREA") return;
      var k = ev.key.toLowerCase();
      var moves = { w: [0, -1], s: [0, 1], a: [-1, 0], d: [1, 0],
                    arrowup: [0, -1], arrowdown: [0, 1], arrowleft: [-1, 0], arrowright: [1, 0],
                    q: [-1, -1], e: [1, -1], z: [-1, 1], c: [1, 1] };
      if (moves[k]) {
        ev.preventDefault();
        doMove(moves[k][0], moves[k][1]);
      } else if (k === "h") {
        var r = C.harvest(state);
        if (!r.ok) G.toast(host, r.reason, "warn");
        afterAction(r.ok ? "chop" : "error");
      } else if (k === "f") {
        var fr = C.fish(state);
        afterAction(fr.ok ? "catchFish" : "splash");
      } else if (k === " ") {
        ev.preventDefault();
        C.advance(state, 60);
        afterAction("click");
      }
    }
    document.addEventListener("keydown", onKey);
    function frame(now) {
      if (view.destroyed) return;
      drawMap(now || 0);
      view.raf = requestAnimationFrame(frame);
    }
    view.raf = requestAnimationFrame(frame);
    if (state) {
      view.selectedTile = { x: state.player.x, y: state.player.y };
      audio.startMusic({ scale: "pentatonic", root: 52, tempo: 460, seed: "castaway", wave: "triangle" });
      renderAll();
    } else {
      renderAll();
      showMenu();
    }
    tabs.select("map");
    return {
      destroy: function () {
        view.destroyed = true;
        cancelAnimationFrame(view.raf);
        document.removeEventListener("keydown", onKey);
        canvas.removeEventListener("pointerdown", onCanvasTap);
        audio.destroy();
        save();
      }
    };
  }
  if (typeof WBP !== "undefined" && WBP.registerApp) {
    WBP.registerApp({
      id: "castaway",
      name: "Castaway",
      icon: "🏝️",
      category: "games",
      open: openCastaway
    });
  }
  WBP.CastawayUI = { open: openCastaway, TUTORIAL: TUTORIAL };
})(typeof window !== "undefined" ? window : globalThis);

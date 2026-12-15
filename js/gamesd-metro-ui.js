/* WhiskyBossPad gamesd — Metro Architect UI. Copyright © WhiskyBoss, All Rights Reserved. */
(function (root) {
  "use strict";
  var WBP = root.WBP || (root.WBP = {});
  var G = WBP.GamesD;
  var M = WBP.Metro;
  if (!G || !M) return;
  var el = G.el, button = G.button, clear = G.clear, clamp = G.clamp;
  var TUTORIAL = [
    { title: "🚇 Welcome, Architect", body: "Draw subway lines on a living city map. Citizens choose the metro when it beats driving: fast, frequent, affordable, and covering both homes and jobs." },
    { title: "🚉 Stations First", body: "Pick the Station tool and tap districts to place stations ($18M, more downtown). Each station serves a walking radius — space them 2–3 cells apart." },
    { title: "🛤️ Draw Lines", body: "Pick the Line tool, tap stations in order, then Open Line. Lines that cross at interchange stations multiply ridership. Extend lines later from the Lines tab." },
    { title: "📈 Simulate & Grow", body: "Press ▶ Day or ⏩ Week to simulate. Watch budget, riders, crowding and satisfaction. Add trains, buy upgrades, set fares and policies, and hit the scenario targets!" }
  ];
  var DISTRICT_COLORS = {
    downtown: "#f2c14e", residential: "#a8d5a2", suburb: "#cfe8c9", industrial: "#b8a9c9",
    university: "#8ecae6", hospital: "#f4acb7", shopping: "#ffb703", officePark: "#90c2e7",
    port: "#6a9cc6", airport: "#d9d9d9", park: "#5da85f", stadium: "#e76f51",
    oldTown: "#e9c46a", techHub: "#7b8cde", market: "#f4a261", harborView: "#a2d2ff",
    gardenCity: "#b7e4c7", warehouse: "#c9ada7", arts: "#e5989b", financial: "#ffd60a"
  };
  function openMetro(host, ctx) {
    ctx = ctx || {};
    var store = G.storageFor(ctx, "metro:");
    var audio = new G.AudioEngine();
    audio.setMuted(!!store.get("muted", false));
    var state = null;
    var saved = store.get("save", null);
    if (saved) state = M.deserialize(saved);
    var view = {
      tool: "inspect", tab: "dash", draftLine: [], selectedStation: null, selectedDistrict: null,
      routeFrom: null, routeTo: null, route: null, history: [], raf: 0, destroyed: false,
      particles: new G.Particles(240), autoTimer: null, achievements: store.get("achievements", {})
    };
    clear(host);
    host.classList.add("gd-app", "gd-metro");
    var header = el("div", "gd-header");
    var titleBox = el("div", "gd-title-box");
    titleBox.appendChild(el("h2", "gd-title", "🚇 Metro Architect"));
    var subtitle = el("div", "gd-subtitle", "Draw subway lines · 捷運建築師");
    titleBox.appendChild(subtitle);
    header.appendChild(titleBox);
    var headerBtns = el("div", "gd-row");
    var muteBtn = button(audio.muted ? "🔇" : "🔊", "gd-btn gd-btn-ghost", function () {
      audio.setMuted(!audio.muted);
      store.set("muted", audio.muted);
      muteBtn.textContent = audio.muted ? "🔇" : "🔊";
    });
    headerBtns.appendChild(muteBtn);
    headerBtns.appendChild(button("❓ Help", "gd-btn gd-btn-ghost", function () {
      G.showTutorial(host, TUTORIAL, null, audio);
    }));
    headerBtns.appendChild(button("☰ Scenarios", "gd-btn gd-btn-ghost", function () { showScenarios(); }));
    headerBtns.appendChild(button("✕", "gd-btn gd-btn-ghost", function () { if (ctx.close) ctx.close(); }));
    header.appendChild(headerBtns);
    host.appendChild(header);
    var hud = el("div", "gd-hud gd-hud-metro");
    host.appendChild(hud);
    var statCells = {};
    [["budget", "💰 Budget"], ["riders", "🧑‍🤝‍🧑 Riders/day"], ["satisfaction", "😊 Satisfaction"],
     ["coverage", "🗺️ Coverage"], ["net", "📈 Net/day"], ["date", "📅 Date"]].forEach(function (pair) {
      var cell = el("div", "gd-stat-cell");
      var value = el("div", "gd-stat-value", "—");
      cell.appendChild(value);
      cell.appendChild(el("div", "gd-stat-label", pair[1]));
      hud.appendChild(cell);
      statCells[pair[0]] = value;
    });
    var ticker = el("div", "gd-ticker", "📰 Welcome to your city, Architect.");
    host.appendChild(ticker);
    var main = el("div", "gd-main");
    host.appendChild(main);
    var left = el("div", "gd-stage");
    var toolBar = el("div", "gd-action-bar");
    left.appendChild(toolBar);
    var canvasWrap = el("div", "gd-canvas-wrap gd-metro-wrap");
    var canvas = document.createElement("canvas");
    canvas.className = "gd-canvas";
    canvas.width = 780;
    canvas.height = 560;
    canvasWrap.appendChild(canvas);
    left.appendChild(canvasWrap);
    var simBar = el("div", "gd-action-bar");
    left.appendChild(simBar);
    main.appendChild(left);
    var right = el("div", "gd-panel");
    main.appendChild(right);
    var tabHost = el("div", "gd-tab-host");
    right.appendChild(tabHost);
    var panelBody = el("div", "gd-panel-body");
    right.appendChild(panelBody);
    var tabs = G.tabs(tabHost, [
      { id: "dash", label: "📊 City" },
      { id: "lines", label: "🚇 Lines" },
      { id: "route", label: "🧭 Route" },
      { id: "upgrades", label: "⬆️ Upgrades" },
      { id: "policies", label: "🏛️ Policies" },
      { id: "codex", label: "📖 Codex" },
      { id: "log", label: "📜 Log" }
    ], function (id) {
      view.tab = id;
      audio.play("click");
      renderPanel();
    });
    function save() {
      if (state) store.set("save", M.serialize(state));
      store.set("achievements", view.achievements);
    }
    function notify(title, body) {
      if (ctx.notify) ctx.notify(title, body);
      else if (WBP.notify) WBP.notify(title, body);
      G.toast(host, title + " — " + body, "info");
    }
    function checkAchievements() {
      if (!state || !WBP.MetroExtra) return;
      var stats = M.networkStats(state);
      var cov = stats.coverage;
      var conditions = {
        firstStation: state.stations.length >= 1,
        firstLine: state.lines.length >= 1,
        tenStations: state.stations.length >= 10,
        threeLines: state.lines.length >= 3,
        interchange: stats.interchanges >= 1,
        riders10k: state.stats.peakDaily >= 10000,
        riders50k: state.stats.peakDaily >= 50000,
        happy80: state.satisfaction >= 80,
        profit: !!(state.lastSim && state.lastSim.netM > 0),
        airportLink: state.stations.some(function (s) { return s.districtType === "airport"; }),
        nightOwl: !!state.upgrades.nightService1,
        green: !!state.upgrades.solarRoofs1,
        coverage50: cov.popPercent >= 50,
        coverage80: cov.popPercent >= 80,
        express: !!state.upgrades.expressTracks1,
        driverless: !!state.upgrades.autoTrains1,
        year5: state.year >= 5,
        scenarioWin: state.won
      };
      WBP.MetroExtra.ACHIEVEMENTS.forEach(function (a) {
        if (conditions[a.id] && !view.achievements[a.id]) {
          view.achievements[a.id] = true;
          audio.play("unlock");
          notify("🏆 " + a.name, a.desc);
        }
      });
    }
    function afterAction(sound) {
      if (sound) audio.play(sound);
      checkAchievements();
      save();
      renderAll();
      if (state && state.won) notify("🏆 Scenario complete!", "Targets reached. Keep building or pick a new scenario.");
      if (state && state.bankrupt) notify("💸 Bankrupt", "The city council takes over. Try a new scenario.");
    }
    function newGame(scenarioId) {
      state = M.createGame(scenarioId);
      view.draftLine = [];
      view.history = [];
      view.route = null;
      subtitle.textContent = state.scenario.icon + " " + state.scenario.name + " — " + state.scenario.desc;
      save();
      audio.play("trainDepart");
      audio.startMusic({ scale: "dorian", root: 50, tempo: 380, seed: "metro", wave: "triangle" });
      renderAll();
      if (!store.get("tutorialSeen", false)) {
        store.set("tutorialSeen", true);
        G.showTutorial(host, TUTORIAL, null, audio);
      }
    }
    function showScenarios() {
      var overlay = el("div", "gd-tutorial-overlay");
      var card = el("div", "gd-tutorial-card gd-menu-card gd-scenario-card");
      card.appendChild(el("h3", "gd-tutorial-title", "🚇 Choose a Scenario"));
      if (state) {
        card.appendChild(button("▶ Continue " + state.scenario.name + " (Year " + state.year + ")",
          "gd-btn gd-btn-primary gd-btn-block", function () {
            closeOverlay();
            renderAll();
          }));
      }
      var grid = el("div", "gd-scenario-grid");
      M.data.SCENARIOS.forEach(function (sc) {
        var cell = el("button", "gd-scenario-cell");
        cell.type = "button";
        cell.appendChild(el("div", "gd-scenario-icon", sc.icon));
        cell.appendChild(el("div", "gd-scenario-name", sc.name));
        cell.appendChild(el("div", "gd-scenario-desc", sc.desc));
        cell.appendChild(el("div", "gd-scenario-meta",
          "💰 $" + sc.budgetM + "M · 🎯 " + (sc.targetDailyRiders ? G.fmtNum(sc.targetDailyRiders) + " riders, " + sc.targetSatisfaction + "%" : "free build") +
          " · difficulty " + sc.difficulty));
        cell.addEventListener("click", function () {
          closeOverlay();
          newGame(sc.id);
        });
        grid.appendChild(cell);
      });
      card.appendChild(grid);
      card.appendChild(button("❓ How to Play", "gd-btn gd-btn-ghost gd-btn-block", function () {
        closeOverlay();
        G.showTutorial(host, TUTORIAL, null, audio);
      }));
      overlay.appendChild(card);
      host.appendChild(overlay);
      function closeOverlay() {
        if (overlay.parentNode) overlay.parentNode.removeChild(overlay);
      }
    }
    /* ---------- map drawing ---------- */
    function cellSize() {
      if (!state) return 40;
      return Math.min(canvas.width / state.city.gridW, canvas.height / state.city.gridH);
    }
    function drawMap(now) {
      var c = canvas.getContext("2d");
      var W = canvas.width, H = canvas.height;
      c.clearRect(0, 0, W, H);
      c.fillStyle = "#eef3e8";
      c.fillRect(0, 0, W, H);
      if (!state) {
        c.font = "72px serif";
        c.textAlign = "center";
        c.fillText("🚇", W / 2, H / 2);
        return;
      }
      var cs = cellSize();
      var ox = (W - cs * state.city.gridW) / 2;
      var oy = (H - cs * state.city.gridH) / 2;
      view.ox = ox; view.oy = oy; view.cs = cs;
      state.city.districts.forEach(function (d) {
        var px = ox + d.x * cs, py = oy + d.y * cs;
        c.fillStyle = d.water ? "#7fc4e8" : (DISTRICT_COLORS[d.type] || "#ccc");
        c.fillRect(px, py, cs, cs);
        c.strokeStyle = "rgba(255,255,255,0.65)";
        c.lineWidth = 1;
        c.strokeRect(px + 0.5, py + 0.5, cs - 1, cs - 1);
        var def = null;
        M.data.DISTRICT_TYPES.forEach(function (t) { if (t.id === d.type) def = t; });
        if (def && cs > 26) {
          c.font = Math.floor(cs * 0.34) + "px serif";
          c.textAlign = "center";
          c.globalAlpha = 0.75;
          c.fillText(def.icon, px + cs / 2, py + cs * 0.42);
          c.globalAlpha = 1;
        }
        /* population density dots */
        var dots = clamp(Math.round(d.population / 2600), 0, 5);
        c.fillStyle = "rgba(60,50,30,0.35)";
        for (var i = 0; i < dots; i++) {
          c.beginPath();
          c.arc(px + 6 + (i % 3) * 7, py + cs - 7 - Math.floor(i / 3) * 7, 1.8, 0, Math.PI * 2);
          c.fill();
        }
        if (view.selectedDistrict && view.selectedDistrict.x === d.x && view.selectedDistrict.y === d.y) {
          c.strokeStyle = "#222";
          c.lineWidth = 2.5;
          c.strokeRect(px + 1.5, py + 1.5, cs - 3, cs - 3);
        }
      });
      /* river shimmer */
      c.strokeStyle = "rgba(255,255,255,0.5)";
      state.city.districts.forEach(function (d) {
        if (!d.water) return;
        var px = ox + d.x * cs, py = oy + d.y * cs;
        c.beginPath();
        c.moveTo(px + 4, py + cs * 0.6 + Math.sin(now / 800 + d.y) * 2);
        c.lineTo(px + cs - 4, py + cs * 0.6 + Math.cos(now / 800 + d.y) * 2);
        c.stroke();
      });
      function stationPos(s) {
        return { x: ox + (s.x + 0.5) * cs, y: oy + (s.y + 0.5) * cs };
      }
      /* lines */
      state.lines.forEach(function (line) {
        c.strokeStyle = line.color;
        c.lineWidth = Math.max(4, cs * 0.14);
        c.lineJoin = "round";
        c.lineCap = "round";
        c.beginPath();
        line.stationIds.forEach(function (id, i) {
          var s = M.stationById(state, id);
          if (!s) return;
          var p = stationPos(s);
          if (i === 0) c.moveTo(p.x, p.y);
          else c.lineTo(p.x, p.y);
        });
        if (line.loop && line.stationIds.length > 2) c.closePath();
        c.stroke();
        c.strokeStyle = "rgba(255,255,255,0.55)";
        c.lineWidth = 1.6;
        c.stroke();
        /* animated trains */
        var totalSegs = line.stationIds.length - 1;
        if (totalSegs > 0) {
          for (var t = 0; t < Math.min(line.trains, 8); t++) {
            var phase = ((now / 5200) + t / Math.max(1, Math.min(line.trains, 8))) % 1;
            var pos = phase * totalSegs;
            var seg = Math.min(totalSegs - 1, Math.floor(pos));
            var frac = pos - seg;
            var a = M.stationById(state, line.stationIds[seg]);
            var b = M.stationById(state, line.stationIds[seg + 1]);
            if (!a || !b) continue;
            var pa = stationPos(a), pb = stationPos(b);
            var tx = pa.x + (pb.x - pa.x) * frac;
            var ty = pa.y + (pb.y - pa.y) * frac;
            c.fillStyle = "#fff";
            c.strokeStyle = line.color;
            c.lineWidth = 2;
            c.beginPath();
            c.arc(tx, ty, Math.max(4, cs * 0.13), 0, Math.PI * 2);
            c.fill();
            c.stroke();
            c.font = Math.floor(cs * 0.26) + "px serif";
            c.textAlign = "center";
            c.fillText("🚆", tx, ty + cs * 0.09);
          }
        }
      });
      /* draft line */
      if (view.draftLine.length) {
        c.strokeStyle = "#222";
        c.setLineDash([7, 6]);
        c.lineWidth = 3.5;
        c.beginPath();
        view.draftLine.forEach(function (id, i) {
          var s = M.stationById(state, id);
          if (!s) return;
          var p = stationPos(s);
          if (i === 0) c.moveTo(p.x, p.y);
          else c.lineTo(p.x, p.y);
        });
        c.stroke();
        c.setLineDash([]);
      }
      /* route highlight */
      if (view.route && view.route.nodes) {
        c.strokeStyle = "#111";
        c.lineWidth = Math.max(6, cs * 0.2);
        c.globalAlpha = 0.35 + 0.2 * Math.sin(now / 300);
        c.beginPath();
        view.route.nodes.forEach(function (id, i) {
          var s = M.stationById(state, id);
          if (!s) return;
          var p = stationPos(s);
          if (i === 0) c.moveTo(p.x, p.y);
          else c.lineTo(p.x, p.y);
        });
        c.stroke();
        c.globalAlpha = 1;
      }
      /* stations */
      state.stations.forEach(function (s) {
        var p = stationPos(s);
        var interchange = s.lines.length > 1;
        c.fillStyle = "#fff";
        c.strokeStyle = "#222";
        c.lineWidth = interchange ? 3 : 2;
        c.beginPath();
        c.arc(p.x, p.y, interchange ? cs * 0.21 : cs * 0.15, 0, Math.PI * 2);
        c.fill();
        c.stroke();
        if (interchange) {
          c.beginPath();
          c.arc(p.x, p.y, cs * 0.1, 0, Math.PI * 2);
          c.stroke();
        }
        if (view.selectedStation === s.id) {
          c.strokeStyle = "#e63946";
          c.lineWidth = 2.5;
          c.beginPath();
          c.arc(p.x, p.y, cs * 0.3 + Math.sin(now / 240) * 2, 0, Math.PI * 2);
          c.stroke();
        }
        if (view.draftLine.indexOf(s.id) >= 0) {
          c.fillStyle = "#222";
          c.font = "bold " + Math.floor(cs * 0.3) + "px sans-serif";
          c.textAlign = "center";
          c.fillText(String(view.draftLine.indexOf(s.id) + 1), p.x, p.y - cs * 0.3);
        }
        if (cs > 34) {
          c.fillStyle = "rgba(20,26,36,0.92)";
          c.font = "600 " + Math.max(9, Math.floor(cs * 0.21)) + "px sans-serif";
          c.textAlign = "center";
          c.fillText(s.name, p.x, p.y + cs * 0.46);
        }
      });
      view.particles.update(1 / 60);
      view.particles.draw(c);
    }
    function renderHud() {
      if (!state) return;
      var cov = M.coverage(state);
      statCells.budget.textContent = "$" + G.fmtNum(state.budgetM) + "M";
      statCells.budget.classList.toggle("gd-stat-bad", state.budgetM < 0);
      statCells.riders.textContent = state.lastSim ? G.fmtNum(state.lastSim.riders) : "—";
      statCells.satisfaction.textContent = state.satisfaction + "%";
      statCells.coverage.textContent = cov.popPercent + "% pop";
      statCells.net.textContent = state.lastSim ? (state.lastSim.netM >= 0 ? "+" : "") + "$" + state.lastSim.netM.toFixed(2) + "M" : "—";
      statCells.date.textContent = "Y" + state.year + " D" + state.day;
      subtitle.textContent = state.scenario.icon + " " + state.scenario.name +
        " · 🎯 " + (state.scenario.targetDailyRiders ? G.fmtNum(state.scenario.targetDailyRiders) + " riders @ " + state.scenario.targetSatisfaction + "%" : "sandbox") +
        (state.won ? " · 🏆 WON" : "") + (state.bankrupt ? " · 💸 BANKRUPT" : "");
    }
    function renderTools() {
      clear(toolBar);
      var tools = [
        ["inspect", "🔍 Inspect"], ["station", "🚉 Station $18M"],
        ["line", "🛤️ Draw Line"], ["demolish", "🧨 Demolish"]
      ];
      tools.forEach(function (pair) {
        toolBar.appendChild(button(pair[1], "gd-btn" + (view.tool === pair[0] ? " gd-btn-primary" : ""), function () {
          view.tool = pair[0];
          if (view.tool !== "line") view.draftLine = [];
          audio.play("click");
          renderTools();
          renderPanel();
        }));
      });
      if (view.tool === "line") {
        toolBar.appendChild(el("span", "gd-hint",
          view.draftLine.length ? view.draftLine.length + " station(s) in draft" : "Tap stations in order"));
        var openBtn = button("✅ Open Line", "gd-btn gd-btn-accent", function () {
          if (view.draftLine.length < 2) {
            G.toast(host, "Pick at least 2 stations first", "warn");
            return;
          }
          var r = M.createLine(state, view.draftLine, { trains: 3 });
          if (!r.ok) {
            G.toast(host, r.reason, "warn");
            audio.play("error");
          } else {
            view.draftLine = [];
            view.particles.burst(canvas.width / 2, canvas.height / 2,
              { count: 30, colors: [r.line.color, "#ffd166", "#ffffff"], shape: "rect" });
            afterAction("buildLine");
          }
        });
        toolBar.appendChild(openBtn);
        toolBar.appendChild(button("↩ Undo", "gd-btn gd-btn-ghost", function () {
          view.draftLine.pop();
          renderTools();
        }));
        toolBar.appendChild(button("✕ Clear", "gd-btn gd-btn-ghost", function () {
          view.draftLine = [];
          renderTools();
        }));
      }
    }
    function simulate(days) {
      if (!state) return;
      var results = M.advanceDays(state, days);
      results.forEach(function (r) {
        view.history.push({ day: state.day, riders: r.riders, satisfaction: r.satisfaction, budgetM: state.budgetM });
      });
      if (view.history.length > 120) view.history.splice(0, view.history.length - 120);
      var last = results[results.length - 1];
      if (last) {
        ticker.textContent = headlineFor(last);
        if (last.riders > 0) audio.play("coin");
      }
      afterAction("trainArrive");
    }
    function headlineFor(sim) {
      var extra = WBP.MetroExtra;
      if (state.event) return state.event.icon + " " + state.event.name + " — " + state.event.desc;
      if (!extra || !extra.HEADLINES.length) return "📰 Metro carries " + G.fmtNum(sim.riders) + " riders today.";
      var h = extra.HEADLINES[(state.day + state.year * 7) % extra.HEADLINES.length];
      var district = state.stations.length ? state.stations[state.day % state.stations.length].name : "Central";
      var line = state.lines.length ? state.lines[state.day % state.lines.length].name : "the metro";
      return "📰 " + h.template
        .replace("{district}", district)
        .replace("{line}", line)
        .replace("{trend}", sim.riders > (state.scenario.targetDailyRiders || 1) / 2 ? "surges" : "grows");
    }
    function renderSimBar() {
      clear(simBar);
      simBar.appendChild(button("▶ Simulate Day", "gd-btn gd-btn-primary", function () { simulate(1); }));
      simBar.appendChild(button("⏩ Week", "gd-btn", function () { simulate(7); }));
      simBar.appendChild(button("⏭️ Month", "gd-btn", function () { simulate(30); }));
      var autoBtn = button(view.autoTimer ? "⏸ Auto" : "🔁 Auto", "gd-btn gd-btn-ghost", function () {
        if (view.autoTimer) {
          clearInterval(view.autoTimer);
          view.autoTimer = null;
        } else {
          view.autoTimer = setInterval(function () { simulate(1); }, 1400);
        }
        renderSimBar();
      });
      simBar.appendChild(autoBtn);
      var fareWrap = el("label", "gd-fare-wrap");
      fareWrap.appendChild(el("span", "gd-hint", "🎫 Fare $"));
      var fareInput = document.createElement("input");
      fareInput.type = "number";
      fareInput.step = "0.1";
      fareInput.min = "0";
      fareInput.max = "10";
      fareInput.className = "gd-input gd-input-small";
      fareInput.value = state ? state.fare : 2.5;
      fareInput.addEventListener("change", function () {
        if (!state) return;
        state.fare = clamp(parseFloat(fareInput.value) || 0, 0, 10);
        M.log(state, "🎫 Fare set to $" + state.fare.toFixed(2) + ".");
        afterAction("coin");
      });
      fareWrap.appendChild(fareInput);
      simBar.appendChild(fareWrap);
    }
    /* ---------- panels ---------- */
    function factList(pairs) {
      var facts = el("div", "gd-fact-list");
      pairs.forEach(function (pair) {
        var row = el("div", "gd-fact-row");
        row.appendChild(el("span", "gd-fact-key", pair[0]));
        row.appendChild(el("span", "gd-fact-val", String(pair[1])));
        facts.appendChild(row);
      });
      return facts;
    }
    function renderPanel() {
      clear(panelBody);
      if (!state) {
        panelBody.appendChild(el("p", "gd-empty", "Choose a scenario to begin."));
        return;
      }
      if (view.tab === "dash") renderDashPanel();
      else if (view.tab === "lines") renderLinesPanel();
      else if (view.tab === "route") renderRoutePanel();
      else if (view.tab === "upgrades") renderUpgradesPanel();
      else if (view.tab === "policies") renderPoliciesPanel();
      else if (view.tab === "codex") renderCodexPanel();
      else if (view.tab === "log") renderLogPanel();
    }
    function renderDashPanel() {
      var stats = M.networkStats(state);
      var cov = stats.coverage;
      panelBody.appendChild(el("h3", "gd-panel-title", state.scenario.icon + " " + state.scenario.name));
      panelBody.appendChild(el("p", "gd-panel-text", state.scenario.briefing || state.scenario.desc));
      panelBody.appendChild(factList([
        ["Budget", "$" + G.fmtNum(state.budgetM) + "M"],
        ["Stations / Lines / Trains", stats.stations + " / " + stats.lines + " / " + stats.trains],
        ["Track length", stats.trackKm.toFixed(1) + " km"],
        ["Interchanges", stats.interchanges],
        ["Population covered", G.fmtNum(cov.population) + " (" + cov.popPercent + "%)"],
        ["Jobs covered", G.fmtNum(cov.jobs) + " (" + cov.jobsPercent + "%)"],
        ["Peak daily riders", G.fmtNum(state.stats.peakDaily)],
        ["Total riders", G.fmtNum(state.stats.totalRiders)],
        ["Total spent", "$" + G.fmtNum(state.stats.totalSpentM) + "M"]
      ]));
      if (state.lastSim) {
        var s = state.lastSim;
        panelBody.appendChild(el("h4", "gd-panel-subtitle", "📊 Last simulated day"));
        panelBody.appendChild(factList([
          ["Riders", G.fmtNum(s.riders) + " of " + G.fmtNum(s.demand || 0) + " demand"],
          ["Unserved demand", G.fmtNum(s.unserved)],
          ["Avg journey", s.avgMinutes + " min"],
          ["Transfers / rider", s.transfersPerRider],
          ["Crowding", Math.round(s.crowding * 100) + "% of capacity"],
          ["Avg headway", s.avgHeadway + " min"],
          ["Revenue / costs", "$" + s.revenueM.toFixed(2) + "M / $" + s.costsM.toFixed(2) + "M"],
          ["Satisfaction", s.satisfaction + "%"]
        ]));
        var satMeter = G.meter("😊 Satisfaction", s.satisfaction, 100, "gd-meter-satisfaction");
        panelBody.appendChild(satMeter);
        var crowdMeter = G.meter("🧑‍🤝‍🧑 Crowding", Math.min(100, s.crowding * 100), 100, "gd-meter-crowding");
        panelBody.appendChild(crowdMeter);
      } else {
        panelBody.appendChild(el("p", "gd-hint", "Build stations and a line, then simulate a day."));
      }
      if (view.history.length > 1) {
        panelBody.appendChild(el("h4", "gd-panel-subtitle", "📈 Ridership history"));
        var chart = document.createElement("canvas");
        chart.className = "gd-chart";
        chart.width = 340;
        chart.height = 110;
        panelBody.appendChild(chart);
        drawChart(chart);
      }
      if (view.selectedDistrict) {
        var d = M.districtAt(state, view.selectedDistrict.x, view.selectedDistrict.y);
        if (d) {
          var def = null;
          M.data.DISTRICT_TYPES.forEach(function (t) { if (t.id === d.type) def = t; });
          panelBody.appendChild(el("h4", "gd-panel-subtitle", (def ? def.icon + " " : "") + d.name));
          panelBody.appendChild(factList([
            ["District", def ? def.name : d.type],
            ["Population", G.fmtNum(d.population)],
            ["Jobs", G.fmtNum(d.jobs)],
            ["Land value", d.landValue],
            ["Station here", M.stationAt(state, d.x, d.y) ? "yes" : "no"]
          ]));
          if (def && def.planningTip) panelBody.appendChild(el("p", "gd-hint", "💡 " + def.planningTip));
        }
      }
      var extra = WBP.MetroExtra;
      if (extra && extra.MAYOR_TIPS.length) {
        panelBody.appendChild(el("p", "gd-hint", "🏛️ Mayor's tip: " + extra.MAYOR_TIPS[state.day % extra.MAYOR_TIPS.length]));
      }
      if (extra) {
        panelBody.appendChild(el("h4", "gd-panel-subtitle", "🏆 Achievements"));
        var grid = el("div", "gd-ach-grid");
        extra.ACHIEVEMENTS.forEach(function (a) {
          var got = !!view.achievements[a.id];
          var cell = el("div", "gd-ach-cell" + (got ? " gd-ach-got" : ""));
          cell.appendChild(el("div", "gd-ach-icon", a.icon));
          cell.appendChild(el("div", "gd-ach-name", a.name));
          cell.appendChild(el("div", "gd-ach-points", a.points + " pts"));
          grid.appendChild(cell);
        });
        panelBody.appendChild(grid);
      }
    }
    function drawChart(chart) {
      var c = chart.getContext("2d");
      var W = chart.width, H = chart.height;
      c.clearRect(0, 0, W, H);
      c.fillStyle = "rgba(127,127,127,0.08)";
      c.fillRect(0, 0, W, H);
      var max = Math.max.apply(null, view.history.map(function (h) { return h.riders; }).concat([1]));
      c.strokeStyle = "#1d7fd1";
      c.lineWidth = 2.5;
      c.beginPath();
      view.history.forEach(function (h, i) {
        var x = 8 + i / Math.max(1, view.history.length - 1) * (W - 16);
        var y = H - 10 - h.riders / max * (H - 24);
        if (i === 0) c.moveTo(x, y);
        else c.lineTo(x, y);
      });
      c.stroke();
      c.fillStyle = "#1d7fd1";
      view.history.forEach(function (h, i) {
        var x = 8 + i / Math.max(1, view.history.length - 1) * (W - 16);
        var y = H - 10 - h.riders / max * (H - 24);
        c.beginPath();
        c.arc(x, y, 2.5, 0, Math.PI * 2);
        c.fill();
      });
      c.fillStyle = "rgba(120,120,120,0.9)";
      c.font = "11px sans-serif";
      c.textAlign = "left";
      c.fillText("peak " + G.fmtNum(max), 8, 14);
      if (state.scenario.targetDailyRiders) {
        var ty = H - 10 - Math.min(1, state.scenario.targetDailyRiders / max) * (H - 24);
        c.strokeStyle = "#e63946";
        c.setLineDash([5, 4]);
        c.beginPath();
        c.moveTo(8, ty);
        c.lineTo(W - 8, ty);
        c.stroke();
        c.setLineDash([]);
        c.fillStyle = "#e63946";
        c.fillText("target " + G.fmtNum(state.scenario.targetDailyRiders), W - 92, ty - 4);
      }
    }
    function renderLinesPanel() {
      panelBody.appendChild(el("h3", "gd-panel-title", "🚇 Lines (" + state.lines.length + ")"));
      if (!state.lines.length) {
        panelBody.appendChild(el("p", "gd-empty", "No lines yet. Place stations, then use the Draw Line tool."));
      }
      state.lines.forEach(function (line) {
        var cap = M.lineCapacity(state, line);
        var card = el("div", "gd-line-card");
        var head = el("div", "gd-row");
        var swatch = el("span", "gd-line-swatch");
        swatch.style.background = line.color;
        head.appendChild(swatch);
        head.appendChild(el("strong", "gd-line-name", line.name));
        head.appendChild(el("span", "gd-hint", line.stationIds.length + " stations · " + line.trains + " trains"));
        card.appendChild(head);
        card.appendChild(el("div", "gd-line-stations",
          line.stationIds.map(function (id) {
            var s = M.stationById(state, id);
            return s ? s.name : "?";
          }).join(" → ")));
        card.appendChild(el("div", "gd-list-meta",
          "🧑‍🤝‍🧑 " + G.fmtNum(line.riders || 0) + " riders · headway " + cap.headwayMinutes +
          " min · capacity " + G.fmtNum(cap.dailyCapacity) + "/day · crowding " +
          Math.round((line.crowding || 0) * 100) + "%"));
        var row = el("div", "gd-row");
        row.appendChild(button("🚆 +1 Train $14M", "gd-btn gd-btn-small", function () {
          var r = M.addTrains(state, line.id, 1);
          if (!r.ok) G.toast(host, r.reason, "warn");
          afterAction(r.ok ? "trainDepart" : "error");
        }));
        row.appendChild(button("🚆 +3 Trains", "gd-btn gd-btn-small", function () {
          var r = M.addTrains(state, line.id, 3);
          if (!r.ok) G.toast(host, r.reason, "warn");
          afterAction(r.ok ? "trainDepart" : "error");
        }));
        var extendSelect = document.createElement("select");
        extendSelect.className = "gd-input gd-input-small";
        state.stations.forEach(function (s) {
          if (line.stationIds.indexOf(s.id) >= 0) return;
          var opt = document.createElement("option");
          opt.value = s.id;
          opt.textContent = "Extend to " + s.name;
          extendSelect.appendChild(opt);
        });
        if (extendSelect.options.length) {
          row.appendChild(extendSelect);
          row.appendChild(button("➕ Extend", "gd-btn gd-btn-small gd-btn-primary", function () {
            var r = M.extendLine(state, line.id, Number(extendSelect.value), false);
            if (!r.ok) G.toast(host, r.reason, "warn");
            afterAction(r.ok ? "buildLine" : "error");
          }));
        }
        card.appendChild(row);
        panelBody.appendChild(card);
      });
      panelBody.appendChild(el("h4", "gd-panel-subtitle", "🚉 Stations (" + state.stations.length + ")"));
      state.stations.slice().sort(function (a, b) { return (b.riders || 0) - (a.riders || 0); }).forEach(function (s) {
        var catchInfo = M.stationCatchment(state, s);
        var row = el("div", "gd-list-row");
        row.appendChild(el("span", "gd-list-icon", s.lines.length > 1 ? "🔀" : "🚉"));
        var mid = el("div", "gd-list-mid");
        mid.appendChild(el("div", "gd-list-title", s.name + " (" + s.x + "," + s.y + ")"));
        mid.appendChild(el("div", "gd-list-meta",
          "catchment pop " + G.fmtNum(catchInfo.population) + " · jobs " + G.fmtNum(catchInfo.jobs) +
          " · riders " + G.fmtNum(s.riders || 0) + " · lines " + s.lines.length));
        row.appendChild(mid);
        row.appendChild(button("Locate", "gd-btn gd-btn-small gd-btn-ghost", function () {
          view.selectedStation = s.id;
          view.selectedDistrict = { x: s.x, y: s.y };
          audio.play("click");
        }));
        panelBody.appendChild(row);
      });
    }
    function stationSelect(label, value) {
      var wrap = el("label", "gd-field");
      wrap.appendChild(el("span", "gd-field-label", label));
      var select = document.createElement("select");
      select.className = "gd-input";
      state.stations.forEach(function (s) {
        var opt = document.createElement("option");
        opt.value = s.id;
        opt.textContent = s.name;
        if (s.id === value) opt.selected = true;
        select.appendChild(opt);
      });
      wrap.appendChild(select);
      return { wrap: wrap, select: select };
    }
    function renderRoutePanel() {
      panelBody.appendChild(el("h3", "gd-panel-title", "🧭 Route Planner"));
      panelBody.appendChild(el("p", "gd-hint", "Passenger pathfinding over your network (Dijkstra, transfer-aware)."));
      if (state.stations.length < 2) {
        panelBody.appendChild(el("p", "gd-empty", "Build at least 2 stations and a line first."));
        return;
      }
      var from = stationSelect("From", view.routeFrom || state.stations[0].id);
      var to = stationSelect("To", view.routeTo || state.stations[state.stations.length - 1].id);
      panelBody.appendChild(from.wrap);
      panelBody.appendChild(to.wrap);
      panelBody.appendChild(button("🧭 Find Route", "gd-btn gd-btn-primary gd-btn-block", function () {
        view.routeFrom = Number(from.select.value);
        view.routeTo = Number(to.select.value);
        view.route = M.findRoute(state, view.routeFrom, view.routeTo);
        audio.play(view.route ? "confirm" : "error");
        renderPanel();
      }));
      if (view.route) {
        var r = view.route;
        panelBody.appendChild(factList([
          ["Journey time", r.minutes + " min"],
          ["Stops", r.nodes.length],
          ["Transfers", r.transfers],
          ["Lines used", r.linesUsed.map(function (id) {
            var l = M.lineById(state, id);
            return l ? l.name : id;
          }).join(", ")]
        ]));
        var list = el("ol", "gd-route-list");
        r.stationNames.forEach(function (name, i) {
          var edge = r.edges[i];
          var lineName = "";
          if (edge) {
            var l = M.lineById(state, edge.lineId);
            lineName = l ? " — ride " + l.name : "";
          }
          list.appendChild(el("li", "gd-route-item", name + lineName));
        });
        panelBody.appendChild(list);
      } else if (view.routeFrom) {
        panelBody.appendChild(el("p", "gd-empty", "No route — the stations are not connected yet."));
      }
    }
    function renderUpgradesPanel() {
      panelBody.appendChild(el("h3", "gd-panel-title", "⬆️ Upgrades"));
      M.data.UPGRADES.forEach(function (u) {
        var owned = !!state.upgrades[u.id];
        var locked = u.tier > 1 && !state.upgrades[u.baseId + (u.tier - 1)];
        var row = el("div", "gd-list-row" + (owned ? " gd-row-done" : locked ? " gd-row-dim" : ""));
        row.appendChild(el("span", "gd-list-icon", u.icon));
        var mid = el("div", "gd-list-mid");
        mid.appendChild(el("div", "gd-list-title", u.name + (owned ? " ✅" : "")));
        mid.appendChild(el("div", "gd-list-sub", u.desc));
        mid.appendChild(el("div", "gd-list-meta",
          "💰 $" + u.costM + "M · upkeep $" + u.upkeepM + "M/mo" +
          (u.capacityBonus ? " · capacity +" + Math.round(u.capacityBonus * 100) + "%" : "")));
        row.appendChild(mid);
        if (!owned) {
          row.appendChild(button(locked ? "🔒 Locked" : "Buy", "gd-btn gd-btn-small" + (locked ? "" : " gd-btn-primary"), function () {
            var r = M.buyUpgrade(state, u.id);
            if (!r.ok) G.toast(host, r.reason, "warn");
            afterAction(r.ok ? "unlock" : "error");
          }));
        }
        panelBody.appendChild(row);
      });
    }
    function renderPoliciesPanel() {
      panelBody.appendChild(el("h3", "gd-panel-title", "🏛️ City Policies"));
      M.data.POLICIES.forEach(function (p) {
        var active = !!state.policies[p.id];
        var row = el("div", "gd-list-row" + (active ? " gd-row-done" : ""));
        row.appendChild(el("span", "gd-list-icon", p.icon));
        var mid = el("div", "gd-list-mid");
        mid.appendChild(el("div", "gd-list-title", p.name + (active ? " ✅" : "")));
        mid.appendChild(el("div", "gd-list-meta",
          "😊 +" + p.satisfaction + " · riders ×" + p.ridershipFactor + " · revenue ×" + p.revenueFactor));
        row.appendChild(mid);
        row.appendChild(button(active ? "Repeal" : "Adopt", "gd-btn gd-btn-small" + (active ? "" : " gd-btn-primary"), function () {
          var r = M.togglePolicy(state, p.id);
          if (!r.ok) G.toast(host, r.reason, "warn");
          afterAction(r.ok ? "confirm" : "error");
        }));
        panelBody.appendChild(row);
      });
      var more = WBP.MetroMore;
      if (more) {
        panelBody.appendChild(el("h4", "gd-panel-subtitle", "🎫 Fare products"));
        more.FARE_PRODUCTS.forEach(function (f) {
          panelBody.appendChild(el("div", "gd-list-row", f.icon + " " + f.name + " — " + f.desc));
        });
      }
    }
    function renderCodexPanel() {
      panelBody.appendChild(el("h3", "gd-panel-title", "📖 Transit Codex"));
      panelBody.appendChild(el("h4", "gd-panel-subtitle", "🏙️ District types"));
      M.data.DISTRICT_TYPES.forEach(function (d) {
        var row = el("div", "gd-list-row");
        var swatch = el("span", "gd-line-swatch");
        swatch.style.background = DISTRICT_COLORS[d.id] || "#ccc";
        row.appendChild(swatch);
        row.appendChild(el("span", "gd-list-mid", d.icon + " " + d.name + " — " + d.desc));
        panelBody.appendChild(row);
      });
      panelBody.appendChild(el("h4", "gd-panel-subtitle", "🚆 Train fleet"));
      M.data.TRAINS.forEach(function (t) {
        panelBody.appendChild(el("div", "gd-list-row", t.icon + " " + t.name + " — " + t.desc + " · $" + t.costM + "M"));
      });
      panelBody.appendChild(el("h4", "gd-panel-subtitle", "🧑‍🤝‍🧑 Passengers"));
      M.data.PASSENGERS.forEach(function (p) {
        panelBody.appendChild(el("div", "gd-list-row", p.icon + " " + p.name + " — " + p.desc));
      });
      panelBody.appendChild(el("h4", "gd-panel-subtitle", "🏢 Buildings that generate trips"));
      M.data.BUILDINGS.slice(0, 30).forEach(function (b) {
        panelBody.appendChild(el("div", "gd-list-row",
          b.icon + " " + b.name + " — " + b.desc + " (" + (b.tripProfile || "") + ")"));
      });
      var more = WBP.MetroMore;
      if (more) {
        panelBody.appendChild(el("h4", "gd-panel-subtitle", "🕰️ Transit history"));
        more.TRANSIT_HISTORY.forEach(function (h) {
          panelBody.appendChild(el("div", "gd-list-row", h.desc));
        });
        panelBody.appendChild(el("h4", "gd-panel-subtitle", "💬 Passenger stories"));
        more.PASSENGER_STORIES.forEach(function (s) {
          panelBody.appendChild(el("div", "gd-diary-entry", s.text));
        });
        panelBody.appendChild(el("h4", "gd-panel-subtitle", "🏗️ Engineering challenges"));
        more.ENGINEERING.forEach(function (e) {
          panelBody.appendChild(el("div", "gd-list-row", e.icon + " " + e.name + " — " + e.desc + " ($" + e.costM + "M)"));
        });
      }
    }
    function renderLogPanel() {
      panelBody.appendChild(el("h3", "gd-panel-title", "📜 City Log"));
      if (!state.log.length) panelBody.appendChild(el("p", "gd-empty", "Nothing yet — build a station!"));
      state.log.forEach(function (entry) {
        var row = el("div", "gd-log-row");
        row.appendChild(el("span", "gd-log-time", "Y" + entry.year + " D" + entry.day));
        row.appendChild(el("span", "gd-log-text", entry.text));
        panelBody.appendChild(row);
      });
    }
    function renderAll() {
      renderHud();
      renderTools();
      renderSimBar();
      renderPanel();
    }
    /* ---------- input ---------- */
    function canvasCell(ev) {
      var rect = canvas.getBoundingClientRect();
      var clientX = ev.touches && ev.touches[0] ? ev.touches[0].clientX : ev.clientX;
      var clientY = ev.touches && ev.touches[0] ? ev.touches[0].clientY : ev.clientY;
      var px = (clientX - rect.left) / rect.width * canvas.width;
      var py = (clientY - rect.top) / rect.height * canvas.height;
      var cs = view.cs || cellSize();
      return {
        x: Math.floor((px - (view.ox || 0)) / cs),
        y: Math.floor((py - (view.oy || 0)) / cs),
        px: px, py: py
      };
    }
    function onCanvasTap(ev) {
      if (!state) return;
      ev.preventDefault();
      var cell = canvasCell(ev);
      var district = M.districtAt(state, cell.x, cell.y);
      if (!district) return;
      view.selectedDistrict = { x: cell.x, y: cell.y };
      var station = M.stationAt(state, cell.x, cell.y);
      if (view.tool === "station") {
        if (station) {
          G.toast(host, "Station already here: " + station.name, "warn");
          return;
        }
        var r = M.addStation(state, cell.x, cell.y);
        if (!r.ok) {
          G.toast(host, r.reason, "warn");
          audio.play("error");
          return;
        }
        view.selectedStation = r.station.id;
        view.particles.burst(cell.px, cell.py, { count: 18, colors: ["#ffd166", "#1d7fd1", "#ffffff"] });
        afterAction("station");
      } else if (view.tool === "line") {
        if (!station) {
          G.toast(host, "Tap an existing station to add it to the line", "warn");
          audio.play("error");
          return;
        }
        if (view.draftLine[view.draftLine.length - 1] === station.id) return;
        if (view.draftLine.indexOf(station.id) >= 0 && view.draftLine.length > 2 && view.draftLine[0] !== station.id) {
          G.toast(host, "Station already in this draft", "warn");
          return;
        }
        view.draftLine.push(station.id);
        view.selectedStation = station.id;
        audio.play("click");
        renderTools();
      } else if (view.tool === "demolish") {
        if (!station) {
          G.toast(host, "Tap a station to demolish it", "warn");
          return;
        }
        G.confirmDialog(host, "Demolish " + station.name + "?",
          "Lines through this station will lose it. Cost $3M.", "Demolish", function () {
            var r = M.removeStation(state, station.id);
            if (!r.ok) G.toast(host, r.reason, "warn");
            afterAction(r.ok ? "error" : "click");
          });
      } else {
        view.selectedStation = station ? station.id : null;
        audio.play("click");
        view.tab = "dash";
        tabs.select("dash");
        renderPanel();
      }
    }
    canvas.addEventListener("pointerdown", onCanvasTap);
    function onKey(ev) {
      if (!state || view.destroyed) return;
      var tag = (ev.target && ev.target.tagName) || "";
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      var k = ev.key.toLowerCase();
      if (k === "1") view.tool = "inspect";
      else if (k === "2") view.tool = "station";
      else if (k === "3") view.tool = "line";
      else if (k === "4") view.tool = "demolish";
      else if (k === " ") {
        ev.preventDefault();
        simulate(1);
        return;
      } else if (k === "escape") {
        view.draftLine = [];
      } else return;
      renderTools();
    }
    document.addEventListener("keydown", onKey);
    function frame(now) {
      if (view.destroyed) return;
      drawMap(now || 0);
      view.raf = requestAnimationFrame(frame);
    }
    view.raf = requestAnimationFrame(frame);
    if (state) {
      subtitle.textContent = state.scenario.icon + " " + state.scenario.name;
      audio.startMusic({ scale: "dorian", root: 50, tempo: 380, seed: "metro", wave: "triangle" });
      renderAll();
    } else {
      renderAll();
      showScenarios();
    }
    tabs.select("dash");
    return {
      destroy: function () {
        view.destroyed = true;
        cancelAnimationFrame(view.raf);
        if (view.autoTimer) clearInterval(view.autoTimer);
        document.removeEventListener("keydown", onKey);
        canvas.removeEventListener("pointerdown", onCanvasTap);
        audio.destroy();
        save();
      }
    };
  }
  if (typeof WBP !== "undefined" && WBP.registerApp) {
    WBP.registerApp({
      id: "metro-architect",
      name: "Metro Architect",
      icon: "🚇",
      category: "games",
      open: openMetro
    });
  }
  WBP.MetroUI = { open: openMetro, TUTORIAL: TUTORIAL, DISTRICT_COLORS: DISTRICT_COLORS };
})(typeof window !== "undefined" ? window : globalThis);

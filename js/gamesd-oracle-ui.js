/* WhiskyBossPad gamesd — Crystal Oracle UI. Copyright © WhiskyBoss, All Rights Reserved.
   For entertainment only · 僅供娛樂 */
(function (root) {
  "use strict";
  var WBP = root.WBP || (root.WBP = {});
  var G = WBP.GamesD;
  var O = WBP.Oracle;
  if (!G || !O) return;
  var el = G.el, button = G.button, clear = G.clear, clamp = G.clamp;
  var DISCLAIMER = "For entertainment only · 僅供娛樂 · Not medical, financial or life advice.";
  var TUTORIAL = [
    { title: "🔮 Welcome to Crystal Oracle", body: "An original 78-card deck — Major Arcana plus Embers 🔥, Tides 🌊, Thorns 🌹 and Stars ✨. " + DISCLAIMER },
    { title: "🃏 Draw a Spread", body: "Choose a spread (1–12 cards), focus on a question, then tap Draw. Cards flip with animation; tap any card for its full meaning." },
    { title: "🌅 Daily Fortune", body: "Your daily three cards, lucky crystal and affirmation are seeded by date, so they stay the same all day. Save readings to your journal." },
    { title: "📓 Journal & Explore", body: "Browse the full deck, crystals, zodiac, dream symbols and runes. Journal entries and streaks persist on this device." }
  ];
  function openOracle(host, ctx) {
    ctx = ctx || {};
    var store = G.storageFor(ctx, "oracle:");
    var audio = new G.AudioEngine();
    audio.setMuted(!!store.get("muted", false));
    var journal = store.get("journal", null) || O.createJournal();
    var view = {
      tab: "reading", spreadId: store.get("spreadId", "three"), question: "",
      reading: null, flipped: {}, selectedCard: null, deckSearch: "", deckSuit: "all",
      daily: null, raf: 0, destroyed: false, particles: new G.Particles(320),
      ballEnergy: 0, mouse: { x: 0.5, y: 0.5 }, codexTab: "crystals"
    };
    clear(host);
    host.classList.add("gd-app", "gd-oracle");
    var header = el("div", "gd-header");
    var titleBox = el("div", "gd-title-box");
    titleBox.appendChild(el("h2", "gd-title", "🔮 Crystal Oracle"));
    titleBox.appendChild(el("div", "gd-subtitle", DISCLAIMER));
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
    headerBtns.appendChild(button("✕", "gd-btn gd-btn-ghost", function () { if (ctx.close) ctx.close(); }));
    header.appendChild(headerBtns);
    host.appendChild(header);
    var moon = O.moonPhase();
    var hud = el("div", "gd-hud gd-hud-oracle");
    [
      [moon.phase.icon + " " + moon.phase.name, moon.illumination + "% lit · day " + moon.ageDays],
      ["📓 " + journal.readings + " readings", "🔥 streak " + journal.streak + " day(s)"],
      ["🃏 78 cards", "original deck · 4 suits + majors"]
    ].forEach(function (pair) {
      var cell = el("div", "gd-stat-cell");
      cell.appendChild(el("div", "gd-stat-value gd-stat-value-small", pair[0]));
      cell.appendChild(el("div", "gd-stat-label", pair[1]));
      hud.appendChild(cell);
    });
    host.appendChild(hud);
    var main = el("div", "gd-main");
    host.appendChild(main);
    var left = el("div", "gd-stage");
    var canvasWrap = el("div", "gd-canvas-wrap gd-oracle-wrap");
    var canvas = document.createElement("canvas");
    canvas.className = "gd-canvas";
    canvas.width = 520;
    canvas.height = 420;
    canvasWrap.appendChild(canvas);
    left.appendChild(canvasWrap);
    var ballBar = el("div", "gd-action-bar");
    left.appendChild(ballBar);
    var spreadHost = el("div", "gd-spread-host");
    left.appendChild(spreadHost);
    main.appendChild(left);
    var right = el("div", "gd-panel");
    main.appendChild(right);
    var tabHost = el("div", "gd-tab-host");
    right.appendChild(tabHost);
    var panelBody = el("div", "gd-panel-body");
    right.appendChild(panelBody);
    var tabs = G.tabs(tabHost, [
      { id: "reading", label: "🃏 Reading" },
      { id: "daily", label: "🌅 Daily" },
      { id: "deck", label: "📚 Deck" },
      { id: "journal", label: "📓 Journal" },
      { id: "codex", label: "💎 Codex" },
      { id: "fun", label: "✨ More" }
    ], function (id) {
      view.tab = id;
      audio.play("click");
      renderPanel();
    });
    function saveJournal() {
      store.set("journal", journal);
    }
    function notify(title, body) {
      if (ctx.notify) ctx.notify(title, body);
      else if (WBP.notify) WBP.notify(title, body);
      G.toast(host, title + " — " + body, "info");
    }
    /* ---------- crystal ball canvas ---------- */
    var stars = [];
    (function initStars() {
      var rand = G.rng("oracle-stars");
      for (var i = 0; i < 130; i++) {
        stars.push({ x: rand(), y: rand(), r: 0.6 + rand() * 1.8, tw: rand() * Math.PI * 2 });
      }
    })();
    function drawBall(now) {
      var c = canvas.getContext("2d");
      var W = canvas.width, H = canvas.height;
      var bg = c.createRadialGradient(W / 2, H / 2, 40, W / 2, H / 2, W * 0.75);
      bg.addColorStop(0, "#2b1b4d");
      bg.addColorStop(0.6, "#170f33");
      bg.addColorStop(1, "#0a0618");
      c.fillStyle = bg;
      c.fillRect(0, 0, W, H);
      stars.forEach(function (s) {
        var a = 0.35 + 0.65 * Math.abs(Math.sin(now / 900 + s.tw));
        c.fillStyle = "rgba(255,240,200," + a + ")";
        c.beginPath();
        c.arc(s.x * W, s.y * H, s.r, 0, Math.PI * 2);
        c.fill();
      });
      var cx = W / 2, cy = H / 2 - 18, R = Math.min(W, H) * 0.34;
      /* stand */
      c.fillStyle = "#3a2a1a";
      c.beginPath();
      c.ellipse(cx, cy + R + 26, R * 0.72, 20, 0, 0, Math.PI * 2);
      c.fill();
      c.fillStyle = "#c9a227";
      c.beginPath();
      c.ellipse(cx, cy + R + 14, R * 0.55, 13, 0, 0, Math.PI * 2);
      c.fill();
      /* sphere */
      var sphere = c.createRadialGradient(
        cx - R * 0.35 + (view.mouse.x - 0.5) * 30, cy - R * 0.4 + (view.mouse.y - 0.5) * 30, R * 0.1,
        cx, cy, R);
      sphere.addColorStop(0, "rgba(220,200,255,0.95)");
      sphere.addColorStop(0.35, "rgba(140,110,220,0.75)");
      sphere.addColorStop(0.75, "rgba(70,45,140,0.9)");
      sphere.addColorStop(1, "rgba(30,18,70,0.98)");
      c.fillStyle = sphere;
      c.beginPath();
      c.arc(cx, cy, R, 0, Math.PI * 2);
      c.fill();
      /* inner nebula swirls */
      c.save();
      c.beginPath();
      c.arc(cx, cy, R - 2, 0, Math.PI * 2);
      c.clip();
      var energy = 0.5 + view.ballEnergy;
      for (var i = 0; i < 7; i++) {
        var ang = now / (2600 - i * 220) + i * 0.9;
        var rr = R * (0.25 + i * 0.1);
        var nx = cx + Math.cos(ang) * rr * 0.8 + (view.mouse.x - 0.5) * 22;
        var ny = cy + Math.sin(ang * 1.3) * rr * 0.55 + (view.mouse.y - 0.5) * 22;
        var neb = c.createRadialGradient(nx, ny, 2, nx, ny, R * 0.42);
        var hue = ["255,170,220", "150,200,255", "255,220,150", "180,255,210"][i % 4];
        neb.addColorStop(0, "rgba(" + hue + "," + (0.32 * energy) + ")");
        neb.addColorStop(1, "rgba(" + hue + ",0)");
        c.fillStyle = neb;
        c.beginPath();
        c.arc(nx, ny, R * 0.42, 0, Math.PI * 2);
        c.fill();
      }
      /* floating runes/symbols */
      c.font = Math.floor(R * 0.2) + "px serif";
      c.textAlign = "center";
      var glyphs = ["☾", "✦", "☀", "✧", "♆"];
      glyphs.forEach(function (glyph, i) {
        var a2 = now / 3400 + i * (Math.PI * 2 / glyphs.length);
        var gx = cx + Math.cos(a2) * R * 0.62;
        var gy = cy + Math.sin(a2) * R * 0.5;
        c.fillStyle = "rgba(255,240,200," + (0.5 + 0.4 * Math.sin(now / 700 + i)) + ")";
        c.fillText(glyph, gx, gy);
      });
      /* selected card icon in the ball */
      if (view.selectedCard) {
        c.font = Math.floor(R * 0.52) + "px serif";
        c.fillStyle = "rgba(255,255,255,0.95)";
        c.fillText(view.selectedCard.icon, cx, cy + R * 0.18);
      }
      c.restore();
      /* rim + highlight */
      c.strokeStyle = "rgba(210,190,255,0.8)";
      c.lineWidth = 2;
      c.beginPath();
      c.arc(cx, cy, R, 0, Math.PI * 2);
      c.stroke();
      var hl = c.createRadialGradient(cx - R * 0.42, cy - R * 0.48, 2, cx - R * 0.42, cy - R * 0.48, R * 0.4);
      hl.addColorStop(0, "rgba(255,255,255,0.75)");
      hl.addColorStop(1, "rgba(255,255,255,0)");
      c.fillStyle = hl;
      c.beginPath();
      c.arc(cx - R * 0.42, cy - R * 0.48, R * 0.4, 0, Math.PI * 2);
      c.fill();
      view.ballEnergy = Math.max(0, view.ballEnergy - 0.006);
      view.particles.update(1 / 60);
      view.particles.draw(c);
      c.fillStyle = "rgba(230,220,255,0.85)";
      c.font = "13px sans-serif";
      c.textAlign = "center";
      c.fillText(DISCLAIMER, cx, H - 12);
    }
    function renderBallBar() {
      clear(ballBar);
      ballBar.appendChild(button("🔮 Gaze into the Ball", "gd-btn gd-btn-primary", function () {
        view.ballEnergy = 1.4;
        audio.play("chime");
        view.particles.burst(canvas.width / 2, canvas.height / 2 - 18,
          { count: 36, colors: ["#c9a7ff", "#ffd166", "#ffffff"], shape: "star", gravity: -30, speed: 70 });
        var drawn = O.draw(1)[0];
        view.selectedCard = drawn.card;
        G.toast(host, drawn.card.icon + " The ball shows " + drawn.card.name + " — " + drawn.card.keywords.join(", "), "info");
        renderPanel();
      }));
      ballBar.appendChild(button("🃏 Draw Spread", "gd-btn gd-btn-accent", function () { doDraw(); }));
      ballBar.appendChild(button("🌅 Daily Fortune", "gd-btn", function () {
        view.tab = "daily";
        tabs.select("daily");
        renderDaily(true);
      }));
    }
    /* ---------- cards ---------- */
    function cardElement(entry, index, label) {
      var card = entry.card;
      var wrap = el("div", "gd-tarot-wrap");
      if (label) wrap.appendChild(el("div", "gd-tarot-label", label));
      var flip = el("div", "gd-tarot" + (view.flipped[index] ? " gd-tarot-flipped" : ""));
      flip.style.setProperty("--card-color", card.color);
      var inner = el("div", "gd-tarot-inner");
      var back = el("div", "gd-tarot-face gd-tarot-back");
      back.appendChild(el("div", "gd-tarot-back-moon", "☾"));
      back.appendChild(el("div", "gd-tarot-back-stars", "✦ ✧ ✦"));
      back.appendChild(el("div", "gd-tarot-back-name", "Crystal Oracle"));
      var front = el("div", "gd-tarot-face gd-tarot-front" + (entry.reversed ? " gd-tarot-reversed" : ""));
      front.appendChild(el("div", "gd-tarot-suit", card.suit === "major" ? "Major Arcana · " + card.number : card.rank + " of " + card.suit));
      front.appendChild(el("div", "gd-tarot-icon", card.icon));
      front.appendChild(el("div", "gd-tarot-name", card.name));
      front.appendChild(el("div", "gd-tarot-keywords", card.keywords.join(" · ")));
      if (entry.reversed) front.appendChild(el("div", "gd-tarot-rev-badge", "reversed"));
      inner.appendChild(back);
      inner.appendChild(front);
      flip.appendChild(inner);
      flip.addEventListener("click", function () {
        if (!view.flipped[index]) {
          view.flipped[index] = true;
          flip.classList.add("gd-tarot-flipped");
          audio.play("cardFlip");
          setTimeout(function () { renderPanel(); }, 420);
        }
        view.selectedCard = card;
        view.ballEnergy = 1;
        audio.play("sparkle");
        renderPanel();
      });
      wrap.appendChild(flip);
      return wrap;
    }
    function renderSpread() {
      clear(spreadHost);
      if (!view.reading) {
        spreadHost.appendChild(el("p", "gd-empty gd-oracle-empty",
          "Choose a spread on the right, breathe, and draw. " + DISCLAIMER));
        return;
      }
      var grid = el("div", "gd-tarot-grid gd-tarot-grid-" + Math.min(6, view.reading.cards.length));
      view.reading.cards.forEach(function (entry, i) {
        grid.appendChild(cardElement(entry, i, entry.position ? entry.position.label : ""));
      });
      spreadHost.appendChild(grid);
      var row = el("div", "gd-row gd-row-center");
      row.appendChild(button("👁️ Reveal All", "gd-btn gd-btn-small", function () {
        view.reading.cards.forEach(function (_, i) { view.flipped[i] = true; });
        audio.play("sparkle");
        renderSpread();
        renderPanel();
      }));
      row.appendChild(button("📓 Save to Journal", "gd-btn gd-btn-small gd-btn-primary", function () {
        saveReadingToJournal();
      }));
      spreadHost.appendChild(row);
    }
    function saveReadingToJournal(note) {
      if (!view.reading) return;
      O.addJournalEntry(journal, {
        title: view.reading.spread.name + (view.question ? " — " + view.question : ""),
        spreadId: view.reading.spread.id,
        cards: view.reading.cards,
        note: note || ""
      });
      saveJournal();
      audio.play("quest");
      notify("📓 Saved", "Reading added to your journal. Streak " + journal.streak + " day(s).");
      renderPanel();
    }
    function doDraw() {
      audio.play("shuffle");
      view.ballEnergy = 1.6;
      view.reading = O.drawSpread(view.spreadId);
      view.flipped = {};
      view.selectedCard = null;
      view.tab = "reading";
      tabs.select("reading");
      renderSpread();
      renderPanel();
      /* auto-flip staggered */
      view.reading.cards.forEach(function (_, i) {
        setTimeout(function () {
          if (view.destroyed) return;
          view.flipped[i] = true;
          audio.play("cardFlip");
          renderSpread();
          if (i === view.reading.cards.length - 1) {
            view.selectedCard = view.reading.cards[0].card;
            renderPanel();
          }
        }, 450 + i * 420);
      });
      view.particles.burst(canvas.width / 2, canvas.height / 2,
        { count: 28, colors: ["#c9a7ff", "#ffd166", "#ffffff"], shape: "star", gravity: 40 });
    }
    /* ---------- panels ---------- */
    function renderPanel() {
      clear(panelBody);
      if (view.tab === "reading") renderReadingPanel();
      else if (view.tab === "daily") renderDailyPanel();
      else if (view.tab === "deck") renderDeckPanel();
      else if (view.tab === "journal") renderJournalPanel();
      else if (view.tab === "codex") renderCodexPanel();
      else if (view.tab === "fun") renderFunPanel();
    }
    function cardDetail(card, reversed) {
      var box = el("div", "gd-card-detail");
      box.style.setProperty("--card-color", card.color);
      box.appendChild(el("h4", "gd-panel-subtitle", card.icon + " " + card.name + (reversed ? " (reversed)" : "")));
      box.appendChild(el("p", "gd-panel-text", reversed ? card.reversed : card.upright));
      var facts = el("div", "gd-fact-list");
      [
        ["Keywords", card.keywords.join(", ")],
        ["Element", card.element], ["Crystal", card.crystal],
        ["Animal", card.animal], ["Herb", card.herb],
        ["Yes/No", card.yesNo], ["Timing", card.timing],
        ["Numerology", card.numerology], ["Symbol", card.symbol],
        ["Chakra", card.chakra || "—"], ["Season / Direction", (card.season || "") + " / " + (card.direction || "")],
        ["Mantra", card.mantra || "—"]
      ].forEach(function (pair) {
        var row = el("div", "gd-fact-row");
        row.appendChild(el("span", "gd-fact-key", pair[0]));
        row.appendChild(el("span", "gd-fact-val", String(pair[1])));
        facts.appendChild(row);
      });
      box.appendChild(facts);
      [["💞 Love", card.love], ["💼 Career", card.career], ["🌿 Wellbeing", card.health],
       ["🕯️ Spirit", card.spiritual], ["💰 Resources", card.money], ["🎨 Creativity", card.creativity],
       ["🌑 Shadow work", card.shadowWork], ["🧭 Advice", card.advice],
       ["✨ Affirmation", "“" + card.affirmation + "”"], ["🖼️ Art", card.artDesc]
      ].forEach(function (pair) {
        if (!pair[1]) return;
        var p = el("p", "gd-panel-text");
        p.appendChild(el("strong", "", pair[0] + ": "));
        p.appendChild(document.createTextNode(pair[1]));
        box.appendChild(p);
      });
      if (card.pairings) {
        box.appendChild(el("p", "gd-hint", "Pairs well with: " + card.pairings.join(", ")));
      }
      return box;
    }
    function renderReadingPanel() {
      panelBody.appendChild(el("h3", "gd-panel-title", "🃏 Card Reading"));
      panelBody.appendChild(el("p", "gd-hint", DISCLAIMER));
      var qWrap = el("label", "gd-field");
      qWrap.appendChild(el("span", "gd-field-label", "Your question (optional)"));
      var qInput = document.createElement("input");
      qInput.className = "gd-input";
      qInput.placeholder = "What should I focus on?";
      qInput.value = view.question;
      qInput.addEventListener("input", function () { view.question = qInput.value; });
      qWrap.appendChild(qInput);
      panelBody.appendChild(qWrap);
      var sWrap = el("label", "gd-field");
      sWrap.appendChild(el("span", "gd-field-label", "Spread"));
      var sSelect = document.createElement("select");
      sSelect.className = "gd-input";
      O.data.SPREADS.forEach(function (s) {
        var opt = document.createElement("option");
        opt.value = s.id;
        opt.textContent = s.icon + " " + s.name + " (" + s.cardCount + " cards)";
        if (s.id === view.spreadId) opt.selected = true;
        sSelect.appendChild(opt);
      });
      sSelect.addEventListener("change", function () {
        view.spreadId = sSelect.value;
        store.set("spreadId", view.spreadId);
        renderPanel();
      });
      sWrap.appendChild(sSelect);
      panelBody.appendChild(sWrap);
      var spread = O.SPREAD[view.spreadId];
      if (spread) {
        panelBody.appendChild(el("p", "gd-panel-text", spread.desc));
        panelBody.appendChild(el("p", "gd-hint",
          "Best for: " + (spread.bestFor || "reflection") +
          " · Positions: " + spread.positions.map(function (p) { return p.label; }).join(" → ")));
      }
      panelBody.appendChild(button("🔀 Shuffle & Draw", "gd-btn gd-btn-primary gd-btn-block", function () { doDraw(); }));
      if (view.reading) {
        panelBody.appendChild(el("h4", "gd-panel-subtitle", "✨ Interpretation"));
        panelBody.appendChild(el("p", "gd-panel-text", view.reading.summary.text));
        view.reading.cards.forEach(function (entry, i) {
          if (!view.flipped[i]) {
            panelBody.appendChild(el("p", "gd-hint", (i + 1) + ". " + entry.position.label + " — tap the card to reveal."));
            return;
          }
          var block = el("div", "gd-interp-block");
          block.appendChild(el("strong", "", entry.position.label + ": " + entry.card.icon + " " + entry.card.name +
            (entry.reversed ? " (reversed)" : "")));
          block.appendChild(el("p", "gd-panel-text", entry.interpretation));
          panelBody.appendChild(block);
        });
        var noteWrap = el("label", "gd-field");
        noteWrap.appendChild(el("span", "gd-field-label", "Journal note"));
        var noteInput = document.createElement("textarea");
        noteInput.className = "gd-input gd-textarea";
        noteInput.placeholder = "What resonated?";
        noteWrap.appendChild(noteInput);
        panelBody.appendChild(noteWrap);
        panelBody.appendChild(button("📓 Save Reading + Note", "gd-btn gd-btn-block", function () {
          saveReadingToJournal(noteInput.value);
        }));
      }
      if (view.selectedCard) {
        panelBody.appendChild(cardDetail(view.selectedCard, false));
      }
    }
    function renderDaily(announce) {
      view.daily = O.dailyFortune();
      view.reading = {
        spread: O.SPREAD.daily || O.data.SPREADS[0],
        cards: view.daily.cards.map(function (d, i) {
          return { card: d.card, reversed: d.reversed,
                   position: { label: view.daily.labels[i] },
                   interpretation: O.interpret(d.card, view.daily.labels[i], d.reversed) };
        }),
        summary: view.daily.summary
      };
      view.flipped = { 0: true, 1: true, 2: true };
      view.selectedCard = view.daily.cards[0].card;
      renderSpread();
      renderPanel();
      if (announce) audio.play("chime");
    }
    function renderDailyPanel() {
      if (!view.daily) {
        panelBody.appendChild(el("h3", "gd-panel-title", "🌅 Daily Fortune"));
        panelBody.appendChild(button("🌅 Reveal Today's Fortune", "gd-btn gd-btn-primary gd-btn-block", function () {
          renderDaily(true);
        }));
        return;
      }
      var d = view.daily;
      panelBody.appendChild(el("h3", "gd-panel-title", "🌅 Daily Fortune — " + d.date));
      panelBody.appendChild(el("p", "gd-panel-text",
        "Luck " + "⭐".repeat(d.luck) + " · Lucky number " + d.luckyNumber));
      var swatchRow = el("div", "gd-row");
      var swatch = el("span", "gd-line-swatch");
      swatch.style.background = d.luckyColor;
      swatchRow.appendChild(swatch);
      swatchRow.appendChild(el("span", "gd-hint", "Lucky colour " + d.luckyColor));
      panelBody.appendChild(swatchRow);
      d.cards.forEach(function (entry, i) {
        var block = el("div", "gd-interp-block");
        block.appendChild(el("strong", "", d.labels[i] + ": " + entry.card.icon + " " + entry.card.name +
          (entry.reversed ? " (reversed)" : "")));
        block.appendChild(el("p", "gd-panel-text", O.interpret(entry.card, d.labels[i], entry.reversed)));
        panelBody.appendChild(block);
      });
      panelBody.appendChild(el("p", "gd-panel-text", d.summary.text));
      if (d.crystal) {
        panelBody.appendChild(el("p", "gd-panel-text",
          "💎 Crystal of the day: " + d.crystal.name + " — " + d.crystal.desc + " " + d.crystal.affirmation));
      }
      panelBody.appendChild(el("p", "gd-panel-text", "✨ Affirmation: “" + d.affirmation + "”"));
      if (d.prompt) {
        panelBody.appendChild(el("p", "gd-panel-text", "📓 Journal prompt (" + d.prompt.topic + "): " + d.prompt.prompt));
      }
      var moonInfo = O.moonPhase();
      panelBody.appendChild(el("p", "gd-panel-text",
        moonInfo.phase.icon + " " + moonInfo.phase.name + " — " + moonInfo.phase.desc + " " + (moonInfo.phase.ritual || "")));
      panelBody.appendChild(button("📓 Save Daily to Journal", "gd-btn gd-btn-primary gd-btn-block", function () {
        saveReadingToJournal("Daily fortune " + d.date);
      }));
      panelBody.appendChild(el("p", "gd-hint", d.disclaimer));
    }
    function renderDeckPanel() {
      panelBody.appendChild(el("h3", "gd-panel-title", "📚 The 78-Card Deck"));
      var search = document.createElement("input");
      search.className = "gd-input";
      search.placeholder = "Search name, keyword, crystal, animal…";
      search.value = view.deckSearch;
      search.addEventListener("input", function () {
        view.deckSearch = search.value;
        renderDeckList();
      });
      panelBody.appendChild(search);
      var chipRow = el("div", "gd-chip-row");
      [["all", "All"], ["major", "Major"], ["embers", "🔥 Embers"], ["tides", "🌊 Tides"],
       ["thorns", "🌹 Thorns"], ["stars", "✨ Stars"]].forEach(function (pair) {
        chipRow.appendChild(button(pair[1], "gd-chip" + (view.deckSuit === pair[0] ? " gd-chip-on" : ""), function () {
          view.deckSuit = pair[0];
          renderPanel();
        }));
      });
      panelBody.appendChild(chipRow);
      var listHost = el("div", "gd-list-host");
      panelBody.appendChild(listHost);
      function renderDeckList() {
        clear(listHost);
        var cards = O.searchDeck(view.deckSearch).filter(function (c) {
          return view.deckSuit === "all" || c.suit === view.deckSuit;
        });
        listHost.appendChild(el("p", "gd-hint", cards.length + " card(s)"));
        cards.forEach(function (card) {
          var row = el("div", "gd-list-row gd-list-row-clickable");
          row.style.setProperty("--card-color", card.color);
          row.appendChild(el("span", "gd-list-icon", card.icon));
          var mid = el("div", "gd-list-mid");
          mid.appendChild(el("div", "gd-list-title", card.name));
          mid.appendChild(el("div", "gd-list-sub", card.keywords.join(" · ") + " — " + card.light));
          row.appendChild(mid);
          row.addEventListener("click", function () {
            view.selectedCard = card;
            view.ballEnergy = 1;
            audio.play("sparkle");
            renderPanel();
            panelBody.scrollTop = panelBody.scrollHeight;
          });
          listHost.appendChild(row);
        });
      }
      renderDeckList();
      if (view.selectedCard) panelBody.appendChild(cardDetail(view.selectedCard, false));
    }
    function renderJournalPanel() {
      panelBody.appendChild(el("h3", "gd-panel-title", "📓 Reading Journal"));
      panelBody.appendChild(el("p", "gd-hint",
        journal.readings + " readings · streak " + journal.streak + " day(s) · saved on this device"));
      var history = O.cardOfDayHistory(journal);
      if (history.length) {
        panelBody.appendChild(el("h4", "gd-panel-subtitle", "🔁 Most drawn cards"));
        history.slice(0, 8).forEach(function (h) {
          panelBody.appendChild(el("div", "gd-list-row",
            h.card.icon + " " + h.card.name + " ×" + h.count));
        });
      }
      if (!journal.entries.length) {
        panelBody.appendChild(el("p", "gd-empty", "No entries yet. Draw a spread and save it."));
      }
      journal.entries.forEach(function (entry) {
        var card = el("div", "gd-journal-entry");
        card.appendChild(el("div", "gd-journal-title", entry.date + " — " + entry.title));
        card.appendChild(el("div", "gd-journal-cards",
          entry.cards.map(function (c) {
            var full = O.CARD[c.cardId];
            return (c.position ? c.position + ": " : "") + (full ? full.icon + " " + full.name : c.cardId) +
              (c.reversed ? " (rev)" : "");
          }).join(" · ")));
        if (entry.note) card.appendChild(el("p", "gd-panel-text", "📝 " + entry.note));
        card.appendChild(button("🗑️ Delete", "gd-btn gd-btn-small gd-btn-ghost", function () {
          journal.entries = journal.entries.filter(function (e) { return e.id !== entry.id; });
          saveJournal();
          renderPanel();
        }));
        panelBody.appendChild(card);
      });
      if (journal.entries.length) {
        panelBody.appendChild(button("🗑️ Clear Journal", "gd-btn gd-btn-danger gd-btn-block", function () {
          G.confirmDialog(host, "Clear journal?", "All saved readings will be deleted.", "Clear", function () {
            journal = O.createJournal();
            saveJournal();
            renderPanel();
          });
        }));
      }
    }
    function renderCodexPanel() {
      panelBody.appendChild(el("h3", "gd-panel-title", "💎 Oracle Codex"));
      var chipRow = el("div", "gd-chip-row");
      [["crystals", "Crystals"], ["zodiac", "Zodiac"], ["dreams", "Dreams"],
       ["runes", "Runes"], ["chakras", "Chakras"], ["meditate", "Meditate"]].forEach(function (pair) {
        chipRow.appendChild(button(pair[1], "gd-chip" + (view.codexTab === pair[0] ? " gd-chip-on" : ""), function () {
          view.codexTab = pair[0];
          renderPanel();
        }));
      });
      panelBody.appendChild(chipRow);
      var extra = WBP.OracleExtra || {};
      var more = WBP.OracleMore || {};
      if (view.codexTab === "crystals") {
        O.data.CRYSTALS.forEach(function (c) {
          var row = el("div", "gd-list-row");
          var swatch = el("span", "gd-line-swatch");
          swatch.style.background = c.color;
          row.appendChild(swatch);
          var mid = el("div", "gd-list-mid");
          mid.appendChild(el("div", "gd-list-title", "💎 " + c.name + " · " + c.property));
          mid.appendChild(el("div", "gd-list-sub", c.desc + " Chakra: " + c.chakra + " · pairs with " + (c.pairing || "clear quartz")));
          row.appendChild(mid);
          panelBody.appendChild(row);
        });
      } else if (view.codexTab === "zodiac") {
        (extra.ZODIAC || []).forEach(function (z) {
          panelBody.appendChild(el("div", "gd-list-row",
            z.icon + " " + z.name + " (" + z.dates + ", " + z.element + ") — " + z.traits +
            " Crystal: " + z.crystal + ". “" + z.affirmation + "”"));
        });
      } else if (view.codexTab === "dreams") {
        (extra.DREAM_SYMBOLS || []).forEach(function (d) {
          panelBody.appendChild(el("div", "gd-list-row", "💤 " + d.symbol + " — " + d.meaning + " " + d.advice));
        });
      } else if (view.codexTab === "runes") {
        var grid = el("div", "gd-rune-grid");
        (extra.RUNES || []).forEach(function (r) {
          var cell = button(r.glyph + " " + r.name, "gd-rune-cell", function () {
            G.toast(host, r.glyph + " " + r.name + " — " + r.desc, "info");
            audio.play("bell");
          });
          grid.appendChild(cell);
        });
        panelBody.appendChild(grid);
        panelBody.appendChild(button("🎲 Draw a Rune", "gd-btn gd-btn-primary gd-btn-block", function () {
          var runes = extra.RUNES || [];
          if (!runes.length) return;
          var r = runes[Math.floor(Math.random() * runes.length)];
          view.ballEnergy = 1.2;
          audio.play("bell");
          G.toast(host, r.glyph + " " + r.name + " — " + r.desc, "info");
        }));
      } else if (view.codexTab === "chakras") {
        (more.CHAKRAS || []).forEach(function (c) {
          panelBody.appendChild(el("div", "gd-list-row",
            c.icon + " " + c.name + " — " + c.desc + " Crystal: " + c.crystal + ". “" + c.affirmation + "”"));
        });
        O.data.NUMEROLOGY.forEach(function (n) {
          panelBody.appendChild(el("div", "gd-list-row",
            "🔢 Life path " + n.number + " " + n.name + " — " + n.desc +
            " Strength: " + n.strengths + "; shadow: " + n.shadow + "."));
        });
      } else if (view.codexTab === "meditate") {
        (more.MEDITATIONS || []).forEach(function (m) {
          var block = el("div", "gd-interp-block");
          block.appendChild(el("strong", "", m.icon + " " + m.name + " (" + m.minutes + " min)"));
          m.steps.forEach(function (step, i) {
            block.appendChild(el("p", "gd-panel-text", (i + 1) + ". " + step));
          });
          panelBody.appendChild(block);
        });
        (more.BREATHING || []).forEach(function (b) {
          panelBody.appendChild(el("div", "gd-list-row", "🌬️ " + b.name + " — " + b.desc));
        });
        (more.HISTORY || []).forEach(function (h) {
          panelBody.appendChild(el("div", "gd-list-row", "🕰️ " + h.era + ": " + h.event));
        });
      }
    }
    function renderFunPanel() {
      panelBody.appendChild(el("h3", "gd-panel-title", "✨ More Oracle Fun"));
      panelBody.appendChild(el("p", "gd-hint", DISCLAIMER));
      /* yes/no */
      panelBody.appendChild(el("h4", "gd-panel-subtitle", "❓ Yes / No"));
      var ynInput = document.createElement("input");
      ynInput.className = "gd-input";
      ynInput.placeholder = "Ask a yes/no question…";
      panelBody.appendChild(ynInput);
      var ynOut = el("div", "gd-fun-out");
      panelBody.appendChild(button("🔮 Ask the Ball", "gd-btn gd-btn-primary gd-btn-block", function () {
        var r = O.yesNo(ynInput.value);
        view.selectedCard = r.card;
        view.ballEnergy = 1.4;
        audio.play("chime");
        clear(ynOut);
        ynOut.appendChild(el("p", "gd-panel-text",
          r.card.icon + " " + r.card.name + (r.reversed ? " (reversed)" : "") + " → " + r.answer));
        ynOut.appendChild(el("p", "gd-panel-text", r.interpretation));
      }));
      panelBody.appendChild(ynOut);
      /* compatibility */
      panelBody.appendChild(el("h4", "gd-panel-subtitle", "💞 Compatibility"));
      var nameA = document.createElement("input");
      nameA.className = "gd-input";
      nameA.placeholder = "Your name";
      var nameB = document.createElement("input");
      nameB.className = "gd-input";
      nameB.placeholder = "Their name";
      panelBody.appendChild(nameA);
      panelBody.appendChild(nameB);
      var compatOut = el("div", "gd-fun-out");
      panelBody.appendChild(button("💞 Check Compatibility", "gd-btn gd-btn-block", function () {
        var r = O.compatibility(nameA.value || "You", nameB.value || "Them");
        audio.play("sparkle");
        clear(compatOut);
        compatOut.appendChild(el("p", "gd-panel-text",
          "Score " + r.score + "% — " + r.text));
        var meter = G.meter("💞 Harmony", r.score, 100, "gd-meter-love");
        compatOut.appendChild(meter);
        r.cards.forEach(function (entry, i) {
          compatOut.appendChild(el("p", "gd-panel-text",
            r.labels[i] + ": " + entry.card.icon + " " + entry.card.name + " — " + entry.card.love));
        });
        compatOut.appendChild(el("p", "gd-hint", r.disclaimer));
      }));
      panelBody.appendChild(compatOut);
      /* life path */
      panelBody.appendChild(el("h4", "gd-panel-subtitle", "🔢 Life Path Number"));
      var birthInput = document.createElement("input");
      birthInput.type = "date";
      birthInput.className = "gd-input";
      panelBody.appendChild(birthInput);
      var lpOut = el("div", "gd-fun-out");
      panelBody.appendChild(button("🔢 Calculate", "gd-btn gd-btn-block", function () {
        var r = O.lifePathNumber(birthInput.value);
        clear(lpOut);
        if (!r) {
          lpOut.appendChild(el("p", "gd-empty", "Pick a birth date first."));
          return;
        }
        audio.play("chime");
        lpOut.appendChild(el("p", "gd-panel-text",
          "Life path " + r.number + (r.entry ? " — " + r.entry.name + ". " + r.entry.desc +
            " Strength: " + r.entry.strengths + "; shadow: " + r.entry.shadow + "." : "")));
      }));
      panelBody.appendChild(lpOut);
      /* affirmation + prompt */
      panelBody.appendChild(el("h4", "gd-panel-subtitle", "🌱 Affirmation & Prompt"));
      var affOut = el("div", "gd-fun-out");
      panelBody.appendChild(button("✨ Draw Affirmation", "gd-btn gd-btn-block", function () {
        var list = O.data.AFFIRMATIONS;
        var prompts = O.data.JOURNAL_PROMPTS;
        clear(affOut);
        affOut.appendChild(el("p", "gd-panel-text",
          "“" + list[Math.floor(Math.random() * list.length)] + "”"));
        var p = prompts[Math.floor(Math.random() * prompts.length)];
        affOut.appendChild(el("p", "gd-panel-text", "📓 " + p.prompt));
        audio.play("sparkle");
      }));
      panelBody.appendChild(affOut);
      if (view.selectedCard) panelBody.appendChild(cardDetail(view.selectedCard, false));
    }
    /* ---------- input / loop ---------- */
    function onPointerMove(ev) {
      var rect = canvas.getBoundingClientRect();
      view.mouse.x = clamp((ev.clientX - rect.left) / rect.width, 0, 1);
      view.mouse.y = clamp((ev.clientY - rect.top) / rect.height, 0, 1);
    }
    function onCanvasTap(ev) {
      ev.preventDefault();
      onPointerMove(ev.touches && ev.touches[0] ? ev.touches[0] : ev);
      view.ballEnergy = 1.3;
      audio.play("chime");
      var rect = canvas.getBoundingClientRect();
      var clientX = ev.touches && ev.touches[0] ? ev.touches[0].clientX : ev.clientX;
      var clientY = ev.touches && ev.touches[0] ? ev.touches[0].clientY : ev.clientY;
      view.particles.burst(
        (clientX - rect.left) / rect.width * canvas.width,
        (clientY - rect.top) / rect.height * canvas.height,
        { count: 22, colors: ["#c9a7ff", "#ffd166", "#ffffff"], shape: "star", gravity: -20 });
    }
    canvas.addEventListener("pointermove", onPointerMove);
    canvas.addEventListener("pointerdown", onCanvasTap);
    function onKey(ev) {
      if (view.destroyed) return;
      var tag = (ev.target && ev.target.tagName) || "";
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      var k = ev.key.toLowerCase();
      if (k === "d") doDraw();
      else if (k === " ") {
        ev.preventDefault();
        view.ballEnergy = 1.3;
        audio.play("chime");
      }
    }
    document.addEventListener("keydown", onKey);
    function frame(now) {
      if (view.destroyed) return;
      drawBall(now || 0);
      view.raf = requestAnimationFrame(frame);
    }
    view.raf = requestAnimationFrame(frame);
    renderBallBar();
    renderSpread();
    renderPanel();
    tabs.select("reading");
    audio.startMusic({ scale: "hirajoshi", root: 57, tempo: 620, seed: "oracle", wave: "sine" });
    if (!store.get("tutorialSeen", false)) {
      store.set("tutorialSeen", true);
      G.showTutorial(host, TUTORIAL, null, audio);
    }
    return {
      destroy: function () {
        view.destroyed = true;
        cancelAnimationFrame(view.raf);
        document.removeEventListener("keydown", onKey);
        canvas.removeEventListener("pointermove", onPointerMove);
        canvas.removeEventListener("pointerdown", onCanvasTap);
        audio.destroy();
        saveJournal();
      }
    };
  }
  if (typeof WBP !== "undefined" && WBP.registerApp) {
    WBP.registerApp({
      id: "crystal-oracle",
      name: "Crystal Oracle",
      icon: "🔮",
      category: "games",
      open: openOracle
    });
  }
  WBP.OracleUI = { open: openOracle, TUTORIAL: TUTORIAL, DISCLAIMER: DISCLAIMER };
})(typeof window !== "undefined" ? window : globalThis);

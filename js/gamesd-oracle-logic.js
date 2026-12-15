/* WhiskyBossPad gamesd — Crystal Oracle pure logic. Copyright © WhiskyBoss, All Rights Reserved.
   For entertainment only · 僅供娛樂 */
(function (root) {
  "use strict";
  var WBP = root.WBP || (root.WBP = {});
  var G = WBP.GamesD || {};
  var D = WBP.OracleData || { DECK: [], SPREADS: [], CRYSTALS: [], MOON_PHASES: [], NUMEROLOGY: [], JOURNAL_PROMPTS: [], AFFIRMATIONS: [] };
  var CARD = {}, SPREAD = {};
  D.DECK.forEach(function (c) { CARD[c.id] = c; });
  D.SPREADS.forEach(function (s) { SPREAD[s.id] = s; });
  function shuffle(deck, rand) {
    rand = rand || Math.random;
    var a = (deck || D.DECK).slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(rand() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }
  function draw(count, opts) {
    opts = opts || {};
    var rand = opts.rand || (opts.seed != null && G.rng ? G.rng(opts.seed) : Math.random);
    var pool = shuffle(opts.deck || D.DECK, rand);
    count = Math.max(1, Math.min(count || 1, pool.length));
    var out = [];
    for (var i = 0; i < count; i++) {
      out.push({ card: pool[i], reversed: opts.allowReversed === false ? false : rand() < (opts.reversedChance == null ? 0.28 : opts.reversedChance), positionIndex: i });
    }
    return out;
  }
  function drawSpread(spreadId, opts) {
    var spread = SPREAD[spreadId] || D.SPREADS[0];
    var drawn = draw(spread.positions.length, opts);
    return {
      spread: spread,
      cards: drawn.map(function (d, i) {
        return { card: d.card, reversed: d.reversed, position: spread.positions[i],
                 interpretation: interpret(d.card, spread.positions[i], d.reversed) };
      }),
      summary: summarize(drawn.map(function (d) { return d.card; }))
    };
  }
  function interpret(card, position, reversed) {
    if (!card) return "";
    var label = position ? (position.label || position) : "Guidance";
    var core = reversed ? card.reversed : card.upright;
    return "[" + label + "] " + card.name + (reversed ? " (reversed)" : "") + " — " + core +
      " Advice: " + card.advice + " Affirmation: “" + card.affirmation + "”";
  }
  function summarize(cards) {
    if (!cards || !cards.length) return { text: "", dominantSuit: null, majors: 0, elements: {} };
    var suits = {}, elements = {}, majors = 0, keywords = [];
    cards.forEach(function (c) {
      suits[c.suit] = (suits[c.suit] || 0) + 1;
      elements[c.element] = (elements[c.element] || 0) + 1;
      if (c.suit === "major") majors++;
      (c.keywords || []).forEach(function (k) { if (keywords.indexOf(k) < 0) keywords.push(k); });
    });
    var dominant = Object.keys(suits).sort(function (a, b) { return suits[b] - suits[a]; })[0];
    var suitName = { major: "Major Arcana", embers: "Embers (fire)", tides: "Tides (water)", thorns: "Thorns (air)", stars: "Stars (earth)" }[dominant] || dominant;
    var text = "Dominant energy: " + suitName + ". " + majors + " major card(s) suggest " +
      (majors >= 3 ? "a turning point, not a passing mood." : majors >= 1 ? "one clear lesson among daily details." : "everyday matters handled with care.") +
      " Threads: " + keywords.slice(0, 6).join(", ") + ".";
    return { text: text, dominantSuit: dominant, majors: majors, elements: elements, keywords: keywords.slice(0, 10) };
  }
  function dateKey(date) {
    var d = date ? new Date(date) : new Date();
    return d.getFullYear() + "-" + (d.getMonth() + 1) + "-" + d.getDate();
  }
  function dailyFortune(dateStr, name) {
    var key = (dateStr || dateKey()) + ":" + (name || "seeker");
    var rand = G.rng ? G.rng("oracle-daily:" + key) : Math.random;
    var drawn = draw(3, { rand: rand });
    var crystal = D.CRYSTALS.length ? D.CRYSTALS[Math.floor(rand() * D.CRYSTALS.length)] : null;
    var affirmation = D.AFFIRMATIONS.length ? D.AFFIRMATIONS[Math.floor(rand() * D.AFFIRMATIONS.length)] : "";
    var prompt = D.JOURNAL_PROMPTS.length ? D.JOURNAL_PROMPTS[Math.floor(rand() * D.JOURNAL_PROMPTS.length)] : null;
    var luck = 1 + Math.floor(rand() * 5);
    return {
      date: dateStr || dateKey(), cards: drawn,
      labels: ["Morning", "Afternoon", "Evening"],
      crystal: crystal, affirmation: affirmation, prompt: prompt, luck: luck,
      luckyNumber: 1 + Math.floor(rand() * 99),
      luckyColor: drawn[0] ? drawn[0].card.color : "#7b5ea7",
      summary: summarize(drawn.map(function (d) { return d.card; })),
      disclaimer: D.DISCLAIMER || "For entertainment only · 僅供娛樂"
    };
  }
  function moonPhase(date) {
    var d = date ? new Date(date) : new Date();
    var synodic = 29.53058867;
    var known = Date.UTC(2000, 0, 6, 18, 14) / 86400000;
    var days = d.getTime() / 86400000 - known;
    var age = ((days % synodic) + synodic) % synodic;
    var idx = Math.floor(age / synodic * 8) % 8;
    var phase = D.MOON_PHASES[idx] || { name: "Moon", icon: "🌙", desc: "" };
    return { phase: phase, ageDays: Math.round(age * 10) / 10, illumination: Math.round((1 - Math.cos(2 * Math.PI * age / synodic)) / 2 * 100) };
  }
  function lifePathNumber(dateStr) {
    var digits = String(dateStr || "").replace(/\D/g, "");
    if (!digits) return null;
    function sum(n) { return String(n).split("").reduce(function (a, c) { return a + Number(c); }, 0); }
    var total = sum(digits);
    while (total > 9 && total !== 11 && total !== 22) total = sum(total);
    var entry = null;
    D.NUMEROLOGY.forEach(function (n) { if (n.number === total) entry = n; });
    return { number: total, entry: entry };
  }
  function yesNo(question, seed) {
    var rand = G.rng ? G.rng("yesno:" + (seed == null ? String(question || "") + Date.now() : seed)) : Math.random;
    var drawn = draw(1, { rand: rand })[0];
    return { card: drawn.card, reversed: drawn.reversed, answer: drawn.reversed ? "No / not yet" : drawn.card.yesNo,
             interpretation: interpret(drawn.card, "Answer", drawn.reversed) };
  }
  function compatibility(nameA, nameB) {
    var rand = G.rng ? G.rng("compat:" + [String(nameA || "").toLowerCase(), String(nameB || "").toLowerCase()].sort().join("+")) : Math.random;
    var drawn = draw(3, { rand: rand, allowReversed: false });
    var score = 45 + Math.floor(rand() * 55);
    return { score: score, cards: drawn, labels: ["You", "Them", "The bond"],
             text: score >= 85 ? "A rare, easy harmony — tend it gently." :
                   score >= 70 ? "Warm and workable; communication is the key." :
                   score >= 55 ? "Sparks and lessons in equal measure." :
                                "A growth bond: honest conversation matters most.",
             disclaimer: "For entertainment only · 僅供娛樂" };
  }
  function createJournal() { return { entries: [], readings: 0, streak: 0, lastDate: null }; }
  function addJournalEntry(journal, entry) {
    journal = journal || createJournal();
    var e = {
      id: "j" + Date.now() + "-" + journal.entries.length,
      date: entry.date || dateKey(), title: entry.title || "Reading",
      spreadId: entry.spreadId || null,
      cards: (entry.cards || []).map(function (c) {
        return { cardId: c.card ? c.card.id : c.cardId, reversed: !!c.reversed,
                 position: c.position ? (c.position.label || c.position) : null };
      }),
      note: entry.note || "", mood: entry.mood || null
    };
    journal.entries.unshift(e);
    journal.readings++;
    if (journal.lastDate !== e.date) {
      var yesterday = new Date(Date.now() - 86400000);
      journal.streak = journal.lastDate === dateKey(yesterday) ? journal.streak + 1 : 1;
      journal.lastDate = e.date;
    }
    if (journal.entries.length > 300) journal.entries.length = 300;
    return e;
  }
  function cardOfDayHistory(journal) {
    var counts = {};
    (journal && journal.entries || []).forEach(function (e) {
      e.cards.forEach(function (c) { counts[c.cardId] = (counts[c.cardId] || 0) + 1; });
    });
    return Object.keys(counts).map(function (id) { return { card: CARD[id], count: counts[id] }; })
      .filter(function (x) { return x.card; })
      .sort(function (a, b) { return b.count - a.count; });
  }
  function searchDeck(query) {
    var q = String(query || "").toLowerCase().trim();
    if (!q) return D.DECK.slice();
    return D.DECK.filter(function (c) {
      return (c.name + " " + c.suit + " " + c.keywords.join(" ") + " " + c.crystal + " " + c.animal).toLowerCase().indexOf(q) >= 0;
    });
  }
  WBP.Oracle = {
    data: D, CARD: CARD, SPREAD: SPREAD, shuffle: shuffle, draw: draw, drawSpread: drawSpread,
    interpret: interpret, summarize: summarize, dailyFortune: dailyFortune, moonPhase: moonPhase,
    lifePathNumber: lifePathNumber, yesNo: yesNo, compatibility: compatibility,
    createJournal: createJournal, addJournalEntry: addJournalEntry,
    cardOfDayHistory: cardOfDayHistory, searchDeck: searchDeck, dateKey: dateKey
  };
})(typeof window !== "undefined" ? window : globalThis);

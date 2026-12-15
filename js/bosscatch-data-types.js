/* BossCatch — type chart, abilities, natures
   Copyright (c) WhiskyBoss, All Rights Reserved. Original monsters, names and art.
   Fingerprint: BOSSCATCH-WBP-1003-7A41C9E2 */
(function () {
  'use strict';
  var root = (typeof window !== 'undefined') ? window : globalThis;
  root.WBP = root.WBP || {};
  var BC = root.WBP.BossCatch = root.WBP.BossCatch || {};
  BC.TYPES = [
    "normal",
    "fire",
    "water",
    "leaf",
    "electric",
    "rock",
    "ghost",
    "ice",
    "dragon"
  ];
  BC.TYPE_CHART = {
    normal: {
      normal: 1,
      fire: 1,
      water: 1,
      leaf: 1,
      electric: 1,
      rock: 0.5,
      ghost: 0,
      ice: 1,
      dragon: 1
    },
    fire: {
      normal: 1,
      fire: 0.5,
      water: 0.5,
      leaf: 2,
      electric: 1,
      rock: 0.5,
      ghost: 1,
      ice: 2,
      dragon: 0.5
    },
    water: {
      normal: 1,
      fire: 2,
      water: 0.5,
      leaf: 0.5,
      electric: 1,
      rock: 2,
      ghost: 1,
      ice: 1,
      dragon: 0.5
    },
    leaf: {
      normal: 1,
      fire: 0.5,
      water: 2,
      leaf: 0.5,
      electric: 1,
      rock: 2,
      ghost: 1,
      ice: 0.5,
      dragon: 0.5
    },
    electric: {
      normal: 1,
      fire: 1,
      water: 2,
      leaf: 0.5,
      electric: 0.5,
      rock: 0,
      ghost: 1,
      ice: 1,
      dragon: 0.5
    },
    rock: {
      normal: 1,
      fire: 2,
      water: 1,
      leaf: 1,
      electric: 2,
      rock: 0.5,
      ghost: 1,
      ice: 2,
      dragon: 1
    },
    ghost: {
      normal: 0,
      fire: 1,
      water: 1,
      leaf: 1,
      electric: 1,
      rock: 1,
      ghost: 2,
      ice: 1,
      dragon: 1
    },
    ice: {
      normal: 1,
      fire: 0.5,
      water: 0.5,
      leaf: 2,
      electric: 1,
      rock: 1,
      ghost: 1,
      ice: 0.5,
      dragon: 2
    },
    dragon: {
      normal: 1,
      fire: 1,
      water: 1,
      leaf: 1,
      electric: 1,
      rock: 1,
      ghost: 1,
      ice: 1,
      dragon: 2
    }
  };
  BC.TYPE_COLORS = {
    normal: "#b8b0a0",
    fire: "#e8641e",
    water: "#2e7fd9",
    leaf: "#3fae4a",
    electric: "#e8c51c",
    rock: "#9a7b4f",
    ghost: "#6b4fa1",
    ice: "#7fd4e8",
    dragon: "#7a3fd1"
  };
  BC.ABILITIES = [
    {
      id: "ember-heart",
      name: "Ember Heart",
      description: "Fire moves grow stronger when HP is low.",
      kind: "low-hp-boost",
      param: "fire",
      value: 1.5
    },
    {
      id: "heatproof",
      name: "Heatproof",
      description: "Halves fire damage taken.",
      kind: "resist",
      param: "fire",
      value: 0.5
    },
    {
      id: "flash-fire-heart",
      name: "Flash Fire Heart",
      description: "Absorbs fire moves to power up its own.",
      kind: "absorb",
      param: "fire",
      value: 1.5
    },
    {
      id: "tide-call",
      name: "Tide Call",
      description: "Water moves grow stronger when HP is low.",
      kind: "low-hp-boost",
      param: "water",
      value: 1.5
    },
    {
      id: "swift-swim",
      name: "Swift Swim",
      description: "Doubles speed in rain.",
      kind: "weather-speed",
      param: "rain",
      value: 2
    },
    {
      id: "water-veil",
      name: "Water Veil",
      description: "Cannot be burned.",
      kind: "status-immune",
      param: "burn",
      value: 0
    },
    {
      id: "photosynth",
      name: "Photosynth",
      description: "Heals a little in sunshine.",
      kind: "weather-heal",
      param: "sun",
      value: 0.0625
    },
    {
      id: "leaf-guard",
      name: "Leaf Guard",
      description: "Blocks status in sunshine.",
      kind: "weather-status-guard",
      param: "sun",
      value: 0
    },
    {
      id: "overgrow-heart",
      name: "Overgrow Heart",
      description: "Leaf moves grow stronger when HP is low.",
      kind: "low-hp-boost",
      param: "leaf",
      value: 1.5
    },
    {
      id: "static-coat",
      name: "Static Coat",
      description: "Contact may paralyse the attacker.",
      kind: "contact-status",
      param: "paralyze",
      value: 30
    },
    {
      id: "volt-absorb",
      name: "Volt Absorb",
      description: "Absorbs electric moves to heal.",
      kind: "absorb-heal",
      param: "electric",
      value: 0.25
    },
    {
      id: "motor-drive",
      name: "Motor Drive",
      description: "Electric moves raise its speed.",
      kind: "absorb-speed",
      param: "electric",
      value: 1
    },
    {
      id: "sturdy-shell",
      name: "Sturdy Shell",
      description: "Survives a knockout blow at full HP with 1 HP.",
      kind: "sturdy",
      param: null,
      value: 1
    },
    {
      id: "sand-veil",
      name: "Sand Veil",
      description: "Raises evasion in ashfall.",
      kind: "weather-evasion",
      param: "ash",
      value: 1.25
    },
    {
      id: "rock-head",
      name: "Rock Head",
      description: "Takes no recoil damage.",
      kind: "no-recoil",
      param: null,
      value: 0
    },
    {
      id: "levitate",
      name: "Levitate",
      description: "Immune to rock-type ground traps and spikes.",
      kind: "trap-immune",
      param: null,
      value: 0
    },
    {
      id: "cursed-body",
      name: "Cursed Body",
      description: "Attackers may be unable to repeat a move.",
      kind: "disable",
      param: null,
      value: 30
    },
    {
      id: "insomnia",
      name: "Insomnia",
      description: "Cannot fall asleep.",
      kind: "status-immune",
      param: "sleep",
      value: 0
    },
    {
      id: "ice-body",
      name: "Ice Body",
      description: "Heals a little in hail.",
      kind: "weather-heal",
      param: "hail",
      value: 0.0625
    },
    {
      id: "snow-cloak",
      name: "Snow Cloak",
      description: "Raises evasion in hail.",
      kind: "weather-evasion",
      param: "hail",
      value: 1.25
    },
    {
      id: "thick-fat",
      name: "Thick Fat",
      description: "Halves fire and ice damage.",
      kind: "resist-two",
      param: "fire-ice",
      value: 0.5
    },
    {
      id: "dragon-heart",
      name: "Dragon Heart",
      description: "Dragon moves grow stronger when HP is low.",
      kind: "low-hp-boost",
      param: "dragon",
      value: 1.5
    },
    {
      id: "multiscale",
      name: "Multiscale",
      description: "Halves damage at full HP.",
      kind: "full-hp-shield",
      param: null,
      value: 0.5
    },
    {
      id: "shed-skin",
      name: "Shed Skin",
      description: "May cure its own status each turn.",
      kind: "shed",
      param: null,
      value: 33
    },
    {
      id: "run-away",
      name: "Run Away",
      description: "Always escapes wild battles.",
      kind: "flee",
      param: null,
      value: 100
    },
    {
      id: "adaptability",
      name: "Adaptability",
      description: "Same-type bonus is stronger.",
      kind: "stab-boost",
      param: null,
      value: 2
    },
    {
      id: "keen-eye",
      name: "Keen Eye",
      description: "Accuracy cannot be lowered.",
      kind: "acc-guard",
      param: null,
      value: 0
    },
    {
      id: "intimidate",
      name: "Intimidate",
      description: "Lowers foe attack on entry.",
      kind: "entry-stat",
      param: "atk",
      value: -1
    },
    {
      id: "trace-heart",
      name: "Trace Heart",
      description: "Copies the foe ability on entry.",
      kind: "trace",
      param: null,
      value: 0
    },
    {
      id: "synchronize",
      name: "Synchronize",
      description: "Passes burn, poison or paralysis back.",
      kind: "sync",
      param: null,
      value: 100
    },
    {
      id: "natural-cure",
      name: "Natural Cure",
      description: "Cures status when switched out.",
      kind: "switch-cure",
      param: null,
      value: 100
    },
    {
      id: "guts-heart",
      name: "Guts Heart",
      description: "Attack rises while statused.",
      kind: "status-atk",
      param: null,
      value: 1.5
    },
    {
      id: "marvel-scale",
      name: "Marvel Scale",
      description: "Defence rises while statused.",
      kind: "status-def",
      param: null,
      value: 1.5
    },
    {
      id: "quick-feet",
      name: "Quick Feet",
      description: "Speed rises while statused.",
      kind: "status-spe",
      param: null,
      value: 1.5
    },
    {
      id: "poison-heal",
      name: "Poison Heal",
      description: "Poison heals instead of hurting.",
      kind: "poison-heal",
      param: null,
      value: 0.125
    },
    {
      id: "magic-guard",
      name: "Magic Guard",
      description: "Only direct attacks cause damage.",
      kind: "indirect-immune",
      param: null,
      value: 0
    },
    {
      id: "regenerator",
      name: "Regenerator",
      description: "Heals when switched out.",
      kind: "switch-heal",
      param: null,
      value: 0.33
    },
    {
      id: "moxie-heart",
      name: "Moxie Heart",
      description: "Attack rises after a knockout.",
      kind: "ko-boost",
      param: "atk",
      value: 1
    },
    {
      id: "unaware",
      name: "Unaware",
      description: "Ignores foe stat changes.",
      kind: "ignore-stages",
      param: null,
      value: 0
    },
    {
      id: "prankster-heart",
      name: "Prankster Heart",
      description: "Status moves gain priority.",
      kind: "status-priority",
      param: null,
      value: 1
    },
    {
      id: "tough-claws",
      name: "Tough Claws",
      description: "Contact moves are stronger.",
      kind: "contact-boost",
      param: null,
      value: 1.3
    },
    {
      id: "sheer-force",
      name: "Sheer Force",
      description: "Trades secondary effects for power.",
      kind: "sheer",
      param: null,
      value: 1.3
    },
    {
      id: "contrary-heart",
      name: "Contrary Heart",
      description: "Stat changes are reversed.",
      kind: "contrary",
      param: null,
      value: 0
    },
    {
      id: "competitive",
      name: "Competitive",
      description: "Special attack rises when a stat is lowered.",
      kind: "competitive",
      param: "spa",
      value: 2
    },
    {
      id: "defiant",
      name: "Defiant",
      description: "Attack rises when a stat is lowered.",
      kind: "defiant",
      param: "atk",
      value: 2
    },
    {
      id: "friend-guard",
      name: "Friend Guard",
      description: "Ally damage reduced (doubles flavour).",
      kind: "ally-guard",
      param: null,
      value: 0.75
    },
    {
      id: "healer-heart",
      name: "Healer Heart",
      description: "May cure ally status.",
      kind: "ally-cure",
      param: null,
      value: 30
    },
    {
      id: "pickup",
      name: "Pickup",
      description: "May find an item after battle.",
      kind: "pickup",
      param: null,
      value: 10
    },
    {
      id: "honey-gather",
      name: "Honey Gather",
      description: "May gather honey after battle.",
      kind: "pickup",
      param: "honey",
      value: 10
    },
    {
      id: "damp-heart",
      name: "Damp Heart",
      description: "Prevents explosion-style moves.",
      kind: "damp",
      param: null,
      value: 0
    },
    {
      id: "own-tempo",
      name: "Own Tempo",
      description: "Cannot be confused.",
      kind: "confuse-immune",
      param: null,
      value: 0
    },
    {
      id: "oblivious",
      name: "Oblivious",
      description: "Cannot be taunted or infatuated.",
      kind: "taunt-immune",
      param: null,
      value: 0
    },
    {
      id: "cloud-nine",
      name: "Cloud Nine",
      description: "Negates weather effects.",
      kind: "weather-negate",
      param: null,
      value: 0
    },
    {
      id: "air-lock",
      name: "Air Lock",
      description: "Negates weather effects.",
      kind: "weather-negate",
      param: null,
      value: 0
    }
  ];
  BC.NATURES = [
    {
      id: "hardy",
      name: "Hardy",
      up: null,
      down: null
    },
    {
      id: "lonely",
      name: "Lonely",
      up: "atk",
      down: "def"
    },
    {
      id: "brave",
      name: "Brave",
      up: "atk",
      down: "spe"
    },
    {
      id: "adamant",
      name: "Adamant",
      up: "atk",
      down: "spa"
    },
    {
      id: "naughty",
      name: "Naughty",
      up: "atk",
      down: "spd"
    },
    {
      id: "bold",
      name: "Bold",
      up: "def",
      down: "atk"
    },
    {
      id: "docile",
      name: "Docile",
      up: null,
      down: null
    },
    {
      id: "relaxed",
      name: "Relaxed",
      up: "def",
      down: "spe"
    },
    {
      id: "impish",
      name: "Impish",
      up: "def",
      down: "spa"
    },
    {
      id: "lax",
      name: "Lax",
      up: "def",
      down: "spd"
    },
    {
      id: "timid",
      name: "Timid",
      up: "spe",
      down: "atk"
    },
    {
      id: "hasty",
      name: "Hasty",
      up: "spe",
      down: "def"
    },
    {
      id: "serious",
      name: "Serious",
      up: null,
      down: null
    },
    {
      id: "jolly",
      name: "Jolly",
      up: "spe",
      down: "spa"
    },
    {
      id: "naive",
      name: "Naive",
      up: "spe",
      down: "spd"
    },
    {
      id: "modest",
      name: "Modest",
      up: "spa",
      down: "atk"
    },
    {
      id: "mild",
      name: "Mild",
      up: "spa",
      down: "def"
    },
    {
      id: "quiet",
      name: "Quiet",
      up: "spa",
      down: "spe"
    },
    {
      id: "bashful",
      name: "Bashful",
      up: null,
      down: null
    },
    {
      id: "rash",
      name: "Rash",
      up: "spa",
      down: "spd"
    },
    {
      id: "calm",
      name: "Calm",
      up: "spd",
      down: "atk"
    },
    {
      id: "gentle",
      name: "Gentle",
      up: "spd",
      down: "def"
    },
    {
      id: "sassy",
      name: "Sassy",
      up: "spd",
      down: "spe"
    },
    {
      id: "careful",
      name: "Careful",
      up: "spd",
      down: "spa"
    },
    {
      id: "quirky",
      name: "Quirky",
      up: null,
      down: null
    }
  ];
  BC.abilityById = {}; BC.ABILITIES.forEach(function (a) { BC.abilityById[a.id] = a; });

})();

/* Echo Cave — sonar-only exploration. Copyright (c) WhiskyBoss, All Rights Reserved. */
(function (g) {
  'use strict';
  g.WBP = g.WBP || {};
  var WBP = g.WBP;
  /* lazy core lookup: safe under any script load order */
  var C = (typeof Proxy !== 'undefined')
    ? new Proxy({}, { get: function (t, k) { return (WBP.GamesaCore || {})[k]; } })
    : (WBP.GamesaCore || {});
  var clamp = C.clamp || function (v, a, b) { return v < a ? a : (v > b ? b : v); };

    var BIOMES = [
    {
      id: "biome-0",
      name: "Dripping Grotto",
      icon: "💧",
      wallColor: "#1d3557",
      floorColor: "#457b9d",
      description: "Water drips mask your footsteps; creatures hear less here.",
      hearingMul: 0.8,
      crystalRate: 0.1,
      pingMul: 1.2,
      danger: 1,
    },
    {
      id: "biome-1",
      name: "Crystal Choir",
      icon: "💎",
      wallColor: "#2a1a4a",
      floorColor: "#7b5ea7",
      description: "Crystals hum when pinged, revealing extra range.",
      hearingMul: 1.0,
      crystalRate: 0.16,
      pingMul: 1.0,
      danger: 1,
    },
    {
      id: "biome-2",
      name: "Fungal Deep",
      icon: "🍄",
      wallColor: "#14301f",
      floorColor: "#2d6a4f",
      description: "Spore clouds slow creatures that blunder through them.",
      hearingMul: 1.1,
      crystalRate: 0.12,
      pingMul: 0.9,
      danger: 1,
    },
    {
      id: "biome-3",
      name: "Ember Hollow",
      icon: "🌋",
      wallColor: "#33150e",
      floorColor: "#9c3d1e",
      description: "Hot rock ticks and crackles, confusing creature hearing.",
      hearingMul: 0.7,
      crystalRate: 0.08,
      pingMul: 1.3,
      danger: 2,
    },
    {
      id: "biome-4",
      name: "Frozen Throat",
      icon: "🧊",
      wallColor: "#10283d",
      floorColor: "#5aa7c7",
      description: "Ice floors: you slide, and so do they.",
      hearingMul: 1.2,
      crystalRate: 0.14,
      pingMul: 0.8,
      danger: 2,
    },
    {
      id: "biome-5",
      name: "Sunken Cathedral",
      icon: "⛪",
      wallColor: "#1a2436",
      floorColor: "#546a8a",
      description: "Vast echoing halls; pings travel far and loud.",
      hearingMul: 1.5,
      crystalRate: 0.06,
      pingMul: 0.5,
      danger: 2,
    },
    {
      id: "biome-6",
      name: "Bone Warren",
      icon: "🦴",
      wallColor: "#2b2418",
      floorColor: "#8a7a52",
      description: "Tight tunnels of old bones. Everything hears everything.",
      hearingMul: 1.3,
      crystalRate: 0.05,
      pingMul: 0.7,
      danger: 3,
    },
    {
      id: "biome-7",
      name: "Glowworm Gallery",
      icon: "✨",
      wallColor: "#0f2a26",
      floorColor: "#2a9d8f",
      description: "Glowworms give faint free light near ceilings.",
      hearingMul: 0.9,
      crystalRate: 0.18,
      pingMul: 1.1,
      danger: 3,
    },
    {
      id: "biome-8",
      name: "Salt Maze",
      icon: "🧂",
      wallColor: "#2e2a33",
      floorColor: "#9a93a8",
      description: "White salt walls bounce pings around corners.",
      hearingMul: 1.1,
      crystalRate: 0.09,
      pingMul: 0.9,
      danger: 3,
    },
    {
      id: "biome-9",
      name: "Root Cellar",
      icon: "🌳",
      wallColor: "#1e2b14",
      floorColor: "#5a7d2a",
      description: "Roots drink sound; silent steps, hungry things.",
      hearingMul: 0.6,
      crystalRate: 0.13,
      pingMul: 1.4,
      danger: 4,
    },
    {
      id: "biome-10",
      name: "Mirror Pools",
      icon: "🪞",
      wallColor: "#12262e",
      floorColor: "#3d8fa8",
      description: "Still pools reflect pings twice as far.",
      hearingMul: 1.4,
      crystalRate: 0.11,
      pingMul: 0.6,
      danger: 4,
    },
    {
      id: "biome-11",
      name: "The Listening Dark",
      icon: "👂",
      wallColor: "#050508",
      floorColor: "#33334a",
      description: "Something down here listens back. Ping rarely.",
      hearingMul: 1.6,
      crystalRate: 0.04,
      pingMul: 0.4,
      danger: 4,
    },
  ];
    var SPECIES = [
    {
      id: "sp-0",
      name: "Blind Mole",
      icon: "🦡",
      speed: 1.6,
      hearing: 5,
      damage: 2,
      ai: "patrol",
      description: "Slow, nearly deaf. Bumps into walls and apologises to them.",
      health: 4,
      scoreValue: 130,
      canSwim: false,
      fearsLight: false,
    },
    {
      id: "sp-1",
      name: "Echo Bat",
      icon: "🦇",
      speed: 3.2,
      hearing: 11,
      damage: 1,
      ai: "investigate",
      description: "Lives by sonar like you. Your pings are dinner bells.",
      health: 2,
      scoreValue: 90,
      canSwim: false,
      fearsLight: false,
    },
    {
      id: "sp-2",
      name: "Pale Crawler",
      icon: "🕷️",
      speed: 2.4,
      hearing: 8,
      damage: 2,
      ai: "chase",
      description: "Eight legs, no eyes, excellent hearing.",
      health: 4,
      scoreValue: 130,
      canSwim: false,
      fearsLight: false,
    },
    {
      id: "sp-3",
      name: "Cave Fisher",
      icon: "🎣",
      speed: 1.2,
      hearing: 9,
      damage: 3,
      ai: "ambush",
      description: "Waits above doorways. Ping before entering rooms.",
      health: 6,
      scoreValue: 170,
      canSwim: false,
      fearsLight: false,
    },
    {
      id: "sp-4",
      name: "Stone Lurker",
      icon: "🗿",
      speed: 0.9,
      hearing: 6,
      damage: 4,
      ai: "patrol",
      description: "Looks like rock until it very much is not.",
      health: 8,
      scoreValue: 210,
      canSwim: false,
      fearsLight: false,
    },
    {
      id: "sp-5",
      name: "Shriek Eel",
      icon: "🐍",
      speed: 2.8,
      hearing: 12,
      damage: 2,
      ai: "chase",
      description: "Swims through flooded tunnels, screams at pings.",
      health: 4,
      scoreValue: 130,
      canSwim: true,
      fearsLight: false,
    },
    {
      id: "sp-6",
      name: "Moss Golem",
      icon: "🌿",
      speed: 1.1,
      hearing: 5,
      damage: 5,
      ai: "patrol",
      description: "Gentle unless startled. Then extremely not gentle.",
      health: 10,
      scoreValue: 250,
      canSwim: false,
      fearsLight: false,
    },
    {
      id: "sp-7",
      name: "Crystal Wraith",
      icon: "👻",
      speed: 2.0,
      hearing: 14,
      damage: 2,
      ai: "investigate",
      description: "Drawn to crystal chimes. Greedy and incorporeal.",
      health: 4,
      scoreValue: 130,
      canSwim: false,
      fearsLight: true,
    },
    {
      id: "sp-8",
      name: "Deep Hound",
      icon: "🐺",
      speed: 3.6,
      hearing: 10,
      damage: 3,
      ai: "chase",
      description: "Hunts by heartbeat. Running makes it worse.",
      health: 6,
      scoreValue: 170,
      canSwim: false,
      fearsLight: false,
    },
    {
      id: "sp-9",
      name: "Lantern Fish",
      icon: "🐟",
      speed: 1.8,
      hearing: 7,
      damage: 1,
      ai: "flee",
      description: "Its glow reveals the cave — if you can keep up.",
      health: 2,
      scoreValue: 90,
      canSwim: true,
      fearsLight: false,
    },
    {
      id: "sp-10",
      name: "The Listener",
      icon: "👁️",
      speed: 2.2,
      hearing: 18,
      damage: 5,
      ai: "investigate",
      description: "It has heard every ping you have ever made.",
      health: 10,
      scoreValue: 250,
      canSwim: false,
      fearsLight: true,
    },
    {
      id: "sp-11",
      name: "Silt Serpent",
      icon: "🐉",
      speed: 2.6,
      hearing: 9,
      damage: 4,
      ai: "ambush",
      description: "Buried in silt, strikes at vibrations.",
      health: 8,
      scoreValue: 210,
      canSwim: false,
      fearsLight: false,
    },
  ];
    var LEVELS = [
    {
      id: "ec-1",
      name: "First Descent",
      biome: "Dripping Grotto",
      seed: 7000,
      width: 44,
      height: 32,
      crystalsNeeded: 3,
      creatures: 2,
      creatureTier: 0,
      pingRadius: 9,
      health: 5,
      parPings: 14,
      parSeconds: 90,
      briefing: "Descend into the Dripping Grotto. Collect 3 crystals, find the exit shaft, and do not ring the dinner bell too often.",
      hint: "Ping, memorise, then move in silence.",
      stars: [100, 250, 450],
      reward: 60,
      keys: 0,
    },
    {
      id: "ec-2",
      name: "Dripstone",
      biome: "Crystal Choir",
      seed: 7131,
      width: 50,
      height: 37,
      crystalsNeeded: 3,
      creatures: 2,
      creatureTier: 0,
      pingRadius: 10,
      health: 5,
      parPings: 14,
      parSeconds: 94,
      briefing: "Descend into the Crystal Choir. Collect 3 crystals, find the exit shaft, and do not ring the dinner bell too often.",
      hint: "Creatures investigate the ping origin, not you — ping and sidestep.",
      stars: [100, 250, 450],
      reward: 68,
      keys: 0,
    },
    {
      id: "ec-3",
      name: "The Quiet Way",
      biome: "Fungal Deep",
      seed: 7262,
      width: 56,
      height: 42,
      crystalsNeeded: 3,
      creatures: 2,
      creatureTier: 0,
      pingRadius: 11,
      health: 5,
      parPings: 14,
      parSeconds: 98,
      briefing: "Descend into the Fungal Deep. Collect 3 crystals, find the exit shaft, and do not ring the dinner bell too often.",
      hint: "Your minimap remembers everything you have revealed.",
      stars: [100, 250, 450],
      reward: 76,
      keys: 0,
    },
    {
      id: "ec-4",
      name: "Crystal Run",
      biome: "Ember Hollow",
      seed: 7393,
      width: 62,
      height: 47,
      crystalsNeeded: 3,
      creatures: 2,
      creatureTier: 0,
      pingRadius: 9,
      health: 5,
      parPings: 15,
      parSeconds: 102,
      briefing: "Descend into the Ember Hollow. Collect 3 crystals, find the exit shaft, and do not ring the dinner bell too often.",
      hint: "Lantern fish are free light. Follow them.",
      stars: [100, 250, 450],
      reward: 84,
      keys: 1,
    },
    {
      id: "ec-5",
      name: "Bat Country",
      biome: "Frozen Throat",
      seed: 7524,
      width: 68,
      height: 32,
      crystalsNeeded: 3,
      creatures: 2,
      creatureTier: 0,
      pingRadius: 10,
      health: 5,
      parPings: 15,
      parSeconds: 106,
      briefing: "Descend into the Frozen Throat. Collect 3 crystals, find the exit shaft, and do not ring the dinner bell too often.",
      hint: "A short ping is quieter than a long one.",
      stars: [100, 250, 450],
      reward: 92,
      keys: 0,
    },
    {
      id: "ec-6",
      name: "Flooded Steps",
      biome: "Sunken Cathedral",
      seed: 7655,
      width: 44,
      height: 37,
      crystalsNeeded: 3,
      creatures: 3,
      creatureTier: 0,
      pingRadius: 11,
      health: 5,
      parPings: 15,
      parSeconds: 110,
      briefing: "Descend into the Sunken Cathedral. Collect 3 crystals, find the exit shaft, and do not ring the dinner bell too often.",
      hint: "Ping, memorise, then move in silence.",
      stars: [100, 250, 450],
      reward: 100,
      keys: 0,
    },
    {
      id: "ec-7",
      name: "Bone Corridor",
      biome: "Bone Warren",
      seed: 7786,
      width: 50,
      height: 42,
      crystalsNeeded: 4,
      creatures: 3,
      creatureTier: 0,
      pingRadius: 9,
      health: 5,
      parPings: 16,
      parSeconds: 114,
      briefing: "Descend into the Bone Warren. Collect 4 crystals, find the exit shaft, and do not ring the dinner bell too often.",
      hint: "Creatures investigate the ping origin, not you — ping and sidestep.",
      stars: [100, 250, 450],
      reward: 108,
      keys: 0,
    },
    {
      id: "ec-8",
      name: "Spore Drift",
      biome: "Glowworm Gallery",
      seed: 7917,
      width: 56,
      height: 47,
      crystalsNeeded: 4,
      creatures: 3,
      creatureTier: 1,
      pingRadius: 10,
      health: 5,
      parPings: 16,
      parSeconds: 118,
      briefing: "Descend into the Glowworm Gallery. Collect 4 crystals, find the exit shaft, and do not ring the dinner bell too often.",
      hint: "Your minimap remembers everything you have revealed.",
      stars: [100, 250, 450],
      reward: 116,
      keys: 1,
    },
    {
      id: "ec-9",
      name: "Ember Vein",
      biome: "Salt Maze",
      seed: 8048,
      width: 62,
      height: 32,
      crystalsNeeded: 4,
      creatures: 3,
      creatureTier: 1,
      pingRadius: 11,
      health: 5,
      parPings: 16,
      parSeconds: 122,
      briefing: "Descend into the Salt Maze. Collect 4 crystals, find the exit shaft, and do not ring the dinner bell too often.",
      hint: "Lantern fish are free light. Follow them.",
      stars: [100, 250, 450],
      reward: 124,
      keys: 0,
    },
    {
      id: "ec-10",
      name: "Ice Slide",
      biome: "Root Cellar",
      seed: 8179,
      width: 68,
      height: 37,
      crystalsNeeded: 4,
      creatures: 3,
      creatureTier: 1,
      pingRadius: 9,
      health: 5,
      parPings: 17,
      parSeconds: 126,
      briefing: "Descend into the Root Cellar. Collect 4 crystals, find the exit shaft, and do not ring the dinner bell too often.",
      hint: "A short ping is quieter than a long one.",
      stars: [100, 250, 450],
      reward: 132,
      keys: 0,
    },
    {
      id: "ec-11",
      name: "Cathedral of Echoes",
      biome: "Mirror Pools",
      seed: 8310,
      width: 44,
      height: 42,
      crystalsNeeded: 4,
      creatures: 4,
      creatureTier: 1,
      pingRadius: 10,
      health: 5,
      parPings: 17,
      parSeconds: 130,
      briefing: "Descend into the Mirror Pools. Collect 4 crystals, find the exit shaft, and do not ring the dinner bell too often.",
      hint: "Ping, memorise, then move in silence.",
      stars: [100, 250, 450],
      reward: 140,
      keys: 0,
    },
    {
      id: "ec-12",
      name: "Wraith's Pantry",
      biome: "The Listening Dark",
      seed: 8441,
      width: 50,
      height: 47,
      crystalsNeeded: 4,
      creatures: 4,
      creatureTier: 1,
      pingRadius: 11,
      health: 5,
      parPings: 17,
      parSeconds: 134,
      briefing: "Descend into the The Listening Dark. Collect 4 crystals, find the exit shaft, and do not ring the dinner bell too often.",
      hint: "Creatures investigate the ping origin, not you — ping and sidestep.",
      stars: [100, 250, 450],
      reward: 148,
      keys: 1,
    },
    {
      id: "ec-13",
      name: "Root Maze",
      biome: "Dripping Grotto",
      seed: 8572,
      width: 56,
      height: 32,
      crystalsNeeded: 5,
      creatures: 4,
      creatureTier: 1,
      pingRadius: 9,
      health: 5,
      parPings: 18,
      parSeconds: 138,
      briefing: "Descend into the Dripping Grotto. Collect 5 crystals, find the exit shaft, and do not ring the dinner bell too often.",
      hint: "Your minimap remembers everything you have revealed.",
      stars: [100, 250, 450],
      reward: 156,
      keys: 0,
    },
    {
      id: "ec-14",
      name: "Salt Circuit",
      biome: "Crystal Choir",
      seed: 8703,
      width: 62,
      height: 37,
      crystalsNeeded: 5,
      creatures: 4,
      creatureTier: 1,
      pingRadius: 10,
      health: 5,
      parPings: 18,
      parSeconds: 142,
      briefing: "Descend into the Crystal Choir. Collect 5 crystals, find the exit shaft, and do not ring the dinner bell too often.",
      hint: "Lantern fish are free light. Follow them.",
      stars: [100, 250, 450],
      reward: 164,
      keys: 0,
    },
    {
      id: "ec-15",
      name: "Mirror Crossing",
      biome: "Fungal Deep",
      seed: 8834,
      width: 68,
      height: 42,
      crystalsNeeded: 5,
      creatures: 4,
      creatureTier: 2,
      pingRadius: 11,
      health: 5,
      parPings: 18,
      parSeconds: 146,
      briefing: "Descend into the Fungal Deep. Collect 5 crystals, find the exit shaft, and do not ring the dinner bell too often.",
      hint: "A short ping is quieter than a long one.",
      stars: [100, 250, 450],
      reward: 172,
      keys: 0,
    },
    {
      id: "ec-16",
      name: "Hound Territory",
      biome: "Ember Hollow",
      seed: 8965,
      width: 44,
      height: 47,
      crystalsNeeded: 5,
      creatures: 5,
      creatureTier: 2,
      pingRadius: 9,
      health: 5,
      parPings: 19,
      parSeconds: 150,
      briefing: "Descend into the Ember Hollow. Collect 5 crystals, find the exit shaft, and do not ring the dinner bell too often.",
      hint: "Ping, memorise, then move in silence.",
      stars: [100, 250, 450],
      reward: 180,
      keys: 1,
    },
    {
      id: "ec-17",
      name: "The Fisher's Door",
      biome: "Frozen Throat",
      seed: 9096,
      width: 50,
      height: 32,
      crystalsNeeded: 5,
      creatures: 5,
      creatureTier: 2,
      pingRadius: 10,
      health: 5,
      parPings: 19,
      parSeconds: 154,
      briefing: "Descend into the Frozen Throat. Collect 5 crystals, find the exit shaft, and do not ring the dinner bell too often.",
      hint: "Creatures investigate the ping origin, not you — ping and sidestep.",
      stars: [100, 250, 450],
      reward: 188,
      keys: 0,
    },
    {
      id: "ec-18",
      name: "Glowworm Road",
      biome: "Sunken Cathedral",
      seed: 9227,
      width: 56,
      height: 37,
      crystalsNeeded: 5,
      creatures: 5,
      creatureTier: 2,
      pingRadius: 11,
      health: 5,
      parPings: 19,
      parSeconds: 158,
      briefing: "Descend into the Sunken Cathedral. Collect 5 crystals, find the exit shaft, and do not ring the dinner bell too often.",
      hint: "Your minimap remembers everything you have revealed.",
      stars: [100, 250, 450],
      reward: 196,
      keys: 0,
    },
    {
      id: "ec-19",
      name: "Serpent Silt",
      biome: "Bone Warren",
      seed: 9358,
      width: 62,
      height: 42,
      crystalsNeeded: 6,
      creatures: 5,
      creatureTier: 2,
      pingRadius: 9,
      health: 5,
      parPings: 20,
      parSeconds: 162,
      briefing: "Descend into the Bone Warren. Collect 6 crystals, find the exit shaft, and do not ring the dinner bell too often.",
      hint: "Lantern fish are free light. Follow them.",
      stars: [100, 250, 450],
      reward: 204,
      keys: 0,
    },
    {
      id: "ec-20",
      name: "Listener's Antechamber",
      biome: "Glowworm Gallery",
      seed: 9489,
      width: 68,
      height: 47,
      crystalsNeeded: 6,
      creatures: 5,
      creatureTier: 2,
      pingRadius: 10,
      health: 5,
      parPings: 20,
      parSeconds: 166,
      briefing: "Descend into the Glowworm Gallery. Collect 6 crystals, find the exit shaft, and do not ring the dinner bell too often.",
      hint: "A short ping is quieter than a long one.",
      stars: [100, 250, 450],
      reward: 212,
      keys: 1,
    },
    {
      id: "ec-21",
      name: "First Descent 2",
      biome: "Salt Maze",
      seed: 9620,
      width: 44,
      height: 32,
      crystalsNeeded: 6,
      creatures: 6,
      creatureTier: 2,
      pingRadius: 11,
      health: 5,
      parPings: 20,
      parSeconds: 170,
      briefing: "Descend into the Salt Maze. Collect 6 crystals, find the exit shaft, and do not ring the dinner bell too often.",
      hint: "Ping, memorise, then move in silence.",
      stars: [100, 250, 450],
      reward: 220,
      keys: 0,
    },
    {
      id: "ec-22",
      name: "Dripstone 2",
      biome: "Root Cellar",
      seed: 9751,
      width: 50,
      height: 37,
      crystalsNeeded: 6,
      creatures: 6,
      creatureTier: 3,
      pingRadius: 9,
      health: 5,
      parPings: 21,
      parSeconds: 174,
      briefing: "Descend into the Root Cellar. Collect 6 crystals, find the exit shaft, and do not ring the dinner bell too often.",
      hint: "Creatures investigate the ping origin, not you — ping and sidestep.",
      stars: [100, 250, 450],
      reward: 228,
      keys: 0,
    },
    {
      id: "ec-23",
      name: "The Quiet Way 2",
      biome: "Mirror Pools",
      seed: 9882,
      width: 56,
      height: 42,
      crystalsNeeded: 6,
      creatures: 6,
      creatureTier: 3,
      pingRadius: 10,
      health: 5,
      parPings: 21,
      parSeconds: 178,
      briefing: "Descend into the Mirror Pools. Collect 6 crystals, find the exit shaft, and do not ring the dinner bell too often.",
      hint: "Your minimap remembers everything you have revealed.",
      stars: [100, 250, 450],
      reward: 236,
      keys: 0,
    },
    {
      id: "ec-24",
      name: "Crystal Run 2",
      biome: "The Listening Dark",
      seed: 10013,
      width: 62,
      height: 47,
      crystalsNeeded: 6,
      creatures: 6,
      creatureTier: 3,
      pingRadius: 11,
      health: 5,
      parPings: 21,
      parSeconds: 182,
      briefing: "Descend into the The Listening Dark. Collect 6 crystals, find the exit shaft, and do not ring the dinner bell too often.",
      hint: "Lantern fish are free light. Follow them.",
      stars: [100, 250, 450],
      reward: 244,
      keys: 1,
    },
    {
      id: "ec-25",
      name: "Bat Country 2",
      biome: "Dripping Grotto",
      seed: 10144,
      width: 68,
      height: 32,
      crystalsNeeded: 7,
      creatures: 6,
      creatureTier: 3,
      pingRadius: 9,
      health: 5,
      parPings: 22,
      parSeconds: 186,
      briefing: "Descend into the Dripping Grotto. Collect 7 crystals, find the exit shaft, and do not ring the dinner bell too often.",
      hint: "A short ping is quieter than a long one.",
      stars: [100, 250, 450],
      reward: 252,
      keys: 0,
    },
    {
      id: "ec-26",
      name: "Flooded Steps 2",
      biome: "Crystal Choir",
      seed: 10275,
      width: 44,
      height: 37,
      crystalsNeeded: 7,
      creatures: 7,
      creatureTier: 3,
      pingRadius: 10,
      health: 5,
      parPings: 22,
      parSeconds: 190,
      briefing: "Descend into the Crystal Choir. Collect 7 crystals, find the exit shaft, and do not ring the dinner bell too often.",
      hint: "Ping, memorise, then move in silence.",
      stars: [100, 250, 450],
      reward: 260,
      keys: 0,
    },
    {
      id: "ec-27",
      name: "Bone Corridor 2",
      biome: "Fungal Deep",
      seed: 10406,
      width: 50,
      height: 42,
      crystalsNeeded: 7,
      creatures: 7,
      creatureTier: 3,
      pingRadius: 11,
      health: 5,
      parPings: 22,
      parSeconds: 194,
      briefing: "Descend into the Fungal Deep. Collect 7 crystals, find the exit shaft, and do not ring the dinner bell too often.",
      hint: "Creatures investigate the ping origin, not you — ping and sidestep.",
      stars: [100, 250, 450],
      reward: 268,
      keys: 0,
    },
    {
      id: "ec-28",
      name: "Spore Drift 2",
      biome: "Ember Hollow",
      seed: 10537,
      width: 56,
      height: 47,
      crystalsNeeded: 7,
      creatures: 7,
      creatureTier: 3,
      pingRadius: 9,
      health: 5,
      parPings: 23,
      parSeconds: 198,
      briefing: "Descend into the Ember Hollow. Collect 7 crystals, find the exit shaft, and do not ring the dinner bell too often.",
      hint: "Your minimap remembers everything you have revealed.",
      stars: [100, 250, 450],
      reward: 276,
      keys: 1,
    },
    {
      id: "ec-29",
      name: "Ember Vein 2",
      biome: "Frozen Throat",
      seed: 10668,
      width: 62,
      height: 32,
      crystalsNeeded: 7,
      creatures: 7,
      creatureTier: 4,
      pingRadius: 10,
      health: 5,
      parPings: 23,
      parSeconds: 202,
      briefing: "Descend into the Frozen Throat. Collect 7 crystals, find the exit shaft, and do not ring the dinner bell too often.",
      hint: "Lantern fish are free light. Follow them.",
      stars: [100, 250, 450],
      reward: 284,
      keys: 0,
    },
    {
      id: "ec-30",
      name: "Ice Slide 2",
      biome: "Sunken Cathedral",
      seed: 10799,
      width: 68,
      height: 37,
      crystalsNeeded: 7,
      creatures: 7,
      creatureTier: 4,
      pingRadius: 11,
      health: 5,
      parPings: 23,
      parSeconds: 206,
      briefing: "Descend into the Sunken Cathedral. Collect 7 crystals, find the exit shaft, and do not ring the dinner bell too often.",
      hint: "A short ping is quieter than a long one.",
      stars: [100, 250, 450],
      reward: 292,
      keys: 0,
    },
    {
      id: "ec-31",
      name: "Cathedral of Echoes 2",
      biome: "Bone Warren",
      seed: 10930,
      width: 44,
      height: 42,
      crystalsNeeded: 8,
      creatures: 8,
      creatureTier: 4,
      pingRadius: 9,
      health: 5,
      parPings: 24,
      parSeconds: 210,
      briefing: "Descend into the Bone Warren. Collect 8 crystals, find the exit shaft, and do not ring the dinner bell too often.",
      hint: "Ping, memorise, then move in silence.",
      stars: [100, 250, 450],
      reward: 300,
      keys: 0,
    },
    {
      id: "ec-32",
      name: "Wraith's Pantry 2",
      biome: "Glowworm Gallery",
      seed: 11061,
      width: 50,
      height: 47,
      crystalsNeeded: 8,
      creatures: 8,
      creatureTier: 4,
      pingRadius: 10,
      health: 5,
      parPings: 24,
      parSeconds: 214,
      briefing: "Descend into the Glowworm Gallery. Collect 8 crystals, find the exit shaft, and do not ring the dinner bell too often.",
      hint: "Creatures investigate the ping origin, not you — ping and sidestep.",
      stars: [100, 250, 450],
      reward: 308,
      keys: 1,
    },
    {
      id: "ec-33",
      name: "Root Maze 2",
      biome: "Salt Maze",
      seed: 11192,
      width: 56,
      height: 32,
      crystalsNeeded: 8,
      creatures: 8,
      creatureTier: 4,
      pingRadius: 11,
      health: 5,
      parPings: 24,
      parSeconds: 218,
      briefing: "Descend into the Salt Maze. Collect 8 crystals, find the exit shaft, and do not ring the dinner bell too often.",
      hint: "Your minimap remembers everything you have revealed.",
      stars: [100, 250, 450],
      reward: 316,
      keys: 0,
    },
    {
      id: "ec-34",
      name: "Salt Circuit 2",
      biome: "Root Cellar",
      seed: 11323,
      width: 62,
      height: 37,
      crystalsNeeded: 8,
      creatures: 8,
      creatureTier: 4,
      pingRadius: 9,
      health: 5,
      parPings: 25,
      parSeconds: 222,
      briefing: "Descend into the Root Cellar. Collect 8 crystals, find the exit shaft, and do not ring the dinner bell too often.",
      hint: "Lantern fish are free light. Follow them.",
      stars: [100, 250, 450],
      reward: 324,
      keys: 0,
    },
    {
      id: "ec-35",
      name: "Mirror Crossing 2",
      biome: "Mirror Pools",
      seed: 11454,
      width: 68,
      height: 42,
      crystalsNeeded: 8,
      creatures: 8,
      creatureTier: 4,
      pingRadius: 10,
      health: 5,
      parPings: 25,
      parSeconds: 226,
      briefing: "Descend into the Mirror Pools. Collect 8 crystals, find the exit shaft, and do not ring the dinner bell too often.",
      hint: "A short ping is quieter than a long one.",
      stars: [100, 250, 450],
      reward: 332,
      keys: 0,
    },
    {
      id: "ec-36",
      name: "Hound Territory 2",
      biome: "The Listening Dark",
      seed: 11585,
      width: 44,
      height: 47,
      crystalsNeeded: 8,
      creatures: 9,
      creatureTier: 5,
      pingRadius: 11,
      health: 5,
      parPings: 25,
      parSeconds: 230,
      briefing: "Descend into the The Listening Dark. Collect 8 crystals, find the exit shaft, and do not ring the dinner bell too often.",
      hint: "Ping, memorise, then move in silence.",
      stars: [100, 250, 450],
      reward: 340,
      keys: 1,
    },
    {
      id: "ec-37",
      name: "The Fisher's Door 2",
      biome: "Dripping Grotto",
      seed: 11716,
      width: 50,
      height: 32,
      crystalsNeeded: 9,
      creatures: 9,
      creatureTier: 5,
      pingRadius: 9,
      health: 5,
      parPings: 26,
      parSeconds: 234,
      briefing: "Descend into the Dripping Grotto. Collect 9 crystals, find the exit shaft, and do not ring the dinner bell too often.",
      hint: "Creatures investigate the ping origin, not you — ping and sidestep.",
      stars: [100, 250, 450],
      reward: 348,
      keys: 0,
    },
    {
      id: "ec-38",
      name: "Glowworm Road 2",
      biome: "Crystal Choir",
      seed: 11847,
      width: 56,
      height: 37,
      crystalsNeeded: 9,
      creatures: 9,
      creatureTier: 5,
      pingRadius: 10,
      health: 5,
      parPings: 26,
      parSeconds: 238,
      briefing: "Descend into the Crystal Choir. Collect 9 crystals, find the exit shaft, and do not ring the dinner bell too often.",
      hint: "Your minimap remembers everything you have revealed.",
      stars: [100, 250, 450],
      reward: 356,
      keys: 0,
    },
    {
      id: "ec-39",
      name: "Serpent Silt 2",
      biome: "Fungal Deep",
      seed: 11978,
      width: 62,
      height: 42,
      crystalsNeeded: 9,
      creatures: 9,
      creatureTier: 5,
      pingRadius: 11,
      health: 5,
      parPings: 26,
      parSeconds: 242,
      briefing: "Descend into the Fungal Deep. Collect 9 crystals, find the exit shaft, and do not ring the dinner bell too often.",
      hint: "Lantern fish are free light. Follow them.",
      stars: [100, 250, 450],
      reward: 364,
      keys: 0,
    },
    {
      id: "ec-40",
      name: "Listener's Antechamber 2",
      biome: "Ember Hollow",
      seed: 12109,
      width: 68,
      height: 47,
      crystalsNeeded: 9,
      creatures: 9,
      creatureTier: 5,
      pingRadius: 9,
      health: 5,
      parPings: 27,
      parSeconds: 246,
      briefing: "Descend into the Ember Hollow. Collect 9 crystals, find the exit shaft, and do not ring the dinner bell too often.",
      hint: "A short ping is quieter than a long one.",
      stars: [100, 250, 450],
      reward: 372,
      keys: 1,
    },
    {
      id: "ec-41",
      name: "First Descent 3",
      biome: "Frozen Throat",
      seed: 12240,
      width: 44,
      height: 32,
      crystalsNeeded: 9,
      creatures: 10,
      creatureTier: 5,
      pingRadius: 10,
      health: 5,
      parPings: 27,
      parSeconds: 250,
      briefing: "Descend into the Frozen Throat. Collect 9 crystals, find the exit shaft, and do not ring the dinner bell too often.",
      hint: "Ping, memorise, then move in silence.",
      stars: [100, 250, 450],
      reward: 380,
      keys: 0,
    },
    {
      id: "ec-42",
      name: "Dripstone 3",
      biome: "Sunken Cathedral",
      seed: 12371,
      width: 50,
      height: 37,
      crystalsNeeded: 9,
      creatures: 10,
      creatureTier: 5,
      pingRadius: 11,
      health: 5,
      parPings: 27,
      parSeconds: 254,
      briefing: "Descend into the Sunken Cathedral. Collect 9 crystals, find the exit shaft, and do not ring the dinner bell too often.",
      hint: "Creatures investigate the ping origin, not you — ping and sidestep.",
      stars: [100, 250, 450],
      reward: 388,
      keys: 0,
    },
    {
      id: "ec-43",
      name: "The Quiet Way 3",
      biome: "Bone Warren",
      seed: 12502,
      width: 56,
      height: 42,
      crystalsNeeded: 10,
      creatures: 10,
      creatureTier: 6,
      pingRadius: 9,
      health: 5,
      parPings: 28,
      parSeconds: 258,
      briefing: "Descend into the Bone Warren. Collect 10 crystals, find the exit shaft, and do not ring the dinner bell too often.",
      hint: "Your minimap remembers everything you have revealed.",
      stars: [100, 250, 450],
      reward: 396,
      keys: 0,
    },
    {
      id: "ec-44",
      name: "Crystal Run 3",
      biome: "Glowworm Gallery",
      seed: 12633,
      width: 62,
      height: 47,
      crystalsNeeded: 10,
      creatures: 10,
      creatureTier: 6,
      pingRadius: 10,
      health: 5,
      parPings: 28,
      parSeconds: 262,
      briefing: "Descend into the Glowworm Gallery. Collect 10 crystals, find the exit shaft, and do not ring the dinner bell too often.",
      hint: "Lantern fish are free light. Follow them.",
      stars: [100, 250, 450],
      reward: 404,
      keys: 1,
    },
    {
      id: "ec-45",
      name: "Bat Country 3",
      biome: "Salt Maze",
      seed: 12764,
      width: 68,
      height: 32,
      crystalsNeeded: 10,
      creatures: 10,
      creatureTier: 6,
      pingRadius: 11,
      health: 5,
      parPings: 28,
      parSeconds: 266,
      briefing: "Descend into the Salt Maze. Collect 10 crystals, find the exit shaft, and do not ring the dinner bell too often.",
      hint: "A short ping is quieter than a long one.",
      stars: [100, 250, 450],
      reward: 412,
      keys: 0,
    },
    {
      id: "ec-46",
      name: "Flooded Steps 3",
      biome: "Root Cellar",
      seed: 12895,
      width: 44,
      height: 37,
      crystalsNeeded: 10,
      creatures: 11,
      creatureTier: 6,
      pingRadius: 9,
      health: 5,
      parPings: 29,
      parSeconds: 270,
      briefing: "Descend into the Root Cellar. Collect 10 crystals, find the exit shaft, and do not ring the dinner bell too often.",
      hint: "Ping, memorise, then move in silence.",
      stars: [100, 250, 450],
      reward: 420,
      keys: 0,
    },
    {
      id: "ec-47",
      name: "Bone Corridor 3",
      biome: "Mirror Pools",
      seed: 13026,
      width: 50,
      height: 42,
      crystalsNeeded: 10,
      creatures: 11,
      creatureTier: 6,
      pingRadius: 10,
      health: 5,
      parPings: 29,
      parSeconds: 274,
      briefing: "Descend into the Mirror Pools. Collect 10 crystals, find the exit shaft, and do not ring the dinner bell too often.",
      hint: "Creatures investigate the ping origin, not you — ping and sidestep.",
      stars: [100, 250, 450],
      reward: 428,
      keys: 0,
    },
    {
      id: "ec-48",
      name: "Spore Drift 3",
      biome: "The Listening Dark",
      seed: 13157,
      width: 56,
      height: 47,
      crystalsNeeded: 10,
      creatures: 11,
      creatureTier: 6,
      pingRadius: 11,
      health: 5,
      parPings: 29,
      parSeconds: 278,
      briefing: "Descend into the The Listening Dark. Collect 10 crystals, find the exit shaft, and do not ring the dinner bell too often.",
      hint: "Your minimap remembers everything you have revealed.",
      stars: [100, 250, 450],
      reward: 436,
      keys: 1,
    },
    {
      id: "ec-49",
      name: "Ember Vein 3",
      biome: "Dripping Grotto",
      seed: 13288,
      width: 62,
      height: 32,
      crystalsNeeded: 11,
      creatures: 11,
      creatureTier: 6,
      pingRadius: 9,
      health: 5,
      parPings: 30,
      parSeconds: 282,
      briefing: "Descend into the Dripping Grotto. Collect 11 crystals, find the exit shaft, and do not ring the dinner bell too often.",
      hint: "Lantern fish are free light. Follow them.",
      stars: [100, 250, 450],
      reward: 444,
      keys: 0,
    },
    {
      id: "ec-50",
      name: "Ice Slide 3",
      biome: "Crystal Choir",
      seed: 13419,
      width: 68,
      height: 37,
      crystalsNeeded: 11,
      creatures: 11,
      creatureTier: 7,
      pingRadius: 10,
      health: 5,
      parPings: 30,
      parSeconds: 286,
      briefing: "Descend into the Crystal Choir. Collect 11 crystals, find the exit shaft, and do not ring the dinner bell too often.",
      hint: "A short ping is quieter than a long one.",
      stars: [100, 250, 450],
      reward: 452,
      keys: 0,
    },
    {
      id: "ec-51",
      name: "Cathedral of Echoes 3",
      biome: "Fungal Deep",
      seed: 13550,
      width: 44,
      height: 42,
      crystalsNeeded: 11,
      creatures: 12,
      creatureTier: 7,
      pingRadius: 11,
      health: 5,
      parPings: 30,
      parSeconds: 290,
      briefing: "Descend into the Fungal Deep. Collect 11 crystals, find the exit shaft, and do not ring the dinner bell too often.",
      hint: "Ping, memorise, then move in silence.",
      stars: [100, 250, 450],
      reward: 460,
      keys: 0,
    },
    {
      id: "ec-52",
      name: "Wraith's Pantry 3",
      biome: "Ember Hollow",
      seed: 13681,
      width: 50,
      height: 47,
      crystalsNeeded: 11,
      creatures: 12,
      creatureTier: 7,
      pingRadius: 9,
      health: 5,
      parPings: 31,
      parSeconds: 294,
      briefing: "Descend into the Ember Hollow. Collect 11 crystals, find the exit shaft, and do not ring the dinner bell too often.",
      hint: "Creatures investigate the ping origin, not you — ping and sidestep.",
      stars: [100, 250, 450],
      reward: 468,
      keys: 1,
    },
    {
      id: "ec-53",
      name: "Root Maze 3",
      biome: "Frozen Throat",
      seed: 13812,
      width: 56,
      height: 32,
      crystalsNeeded: 11,
      creatures: 12,
      creatureTier: 7,
      pingRadius: 10,
      health: 5,
      parPings: 31,
      parSeconds: 298,
      briefing: "Descend into the Frozen Throat. Collect 11 crystals, find the exit shaft, and do not ring the dinner bell too often.",
      hint: "Your minimap remembers everything you have revealed.",
      stars: [100, 250, 450],
      reward: 476,
      keys: 0,
    },
    {
      id: "ec-54",
      name: "Salt Circuit 3",
      biome: "Sunken Cathedral",
      seed: 13943,
      width: 62,
      height: 37,
      crystalsNeeded: 11,
      creatures: 12,
      creatureTier: 7,
      pingRadius: 11,
      health: 5,
      parPings: 31,
      parSeconds: 302,
      briefing: "Descend into the Sunken Cathedral. Collect 11 crystals, find the exit shaft, and do not ring the dinner bell too often.",
      hint: "Lantern fish are free light. Follow them.",
      stars: [100, 250, 450],
      reward: 484,
      keys: 0,
    },
    {
      id: "ec-55",
      name: "Mirror Crossing 3",
      biome: "Bone Warren",
      seed: 14074,
      width: 68,
      height: 42,
      crystalsNeeded: 12,
      creatures: 12,
      creatureTier: 7,
      pingRadius: 9,
      health: 5,
      parPings: 32,
      parSeconds: 306,
      briefing: "Descend into the Bone Warren. Collect 12 crystals, find the exit shaft, and do not ring the dinner bell too often.",
      hint: "A short ping is quieter than a long one.",
      stars: [100, 250, 450],
      reward: 492,
      keys: 0,
    },
    {
      id: "ec-56",
      name: "Hound Territory 3",
      biome: "Glowworm Gallery",
      seed: 14205,
      width: 44,
      height: 47,
      crystalsNeeded: 12,
      creatures: 13,
      creatureTier: 7,
      pingRadius: 10,
      health: 5,
      parPings: 32,
      parSeconds: 310,
      briefing: "Descend into the Glowworm Gallery. Collect 12 crystals, find the exit shaft, and do not ring the dinner bell too often.",
      hint: "Ping, memorise, then move in silence.",
      stars: [100, 250, 450],
      reward: 500,
      keys: 1,
    },
    {
      id: "ec-57",
      name: "The Fisher's Door 3",
      biome: "Salt Maze",
      seed: 14336,
      width: 50,
      height: 32,
      crystalsNeeded: 12,
      creatures: 13,
      creatureTier: 8,
      pingRadius: 11,
      health: 5,
      parPings: 32,
      parSeconds: 314,
      briefing: "Descend into the Salt Maze. Collect 12 crystals, find the exit shaft, and do not ring the dinner bell too often.",
      hint: "Creatures investigate the ping origin, not you — ping and sidestep.",
      stars: [100, 250, 450],
      reward: 508,
      keys: 0,
    },
    {
      id: "ec-58",
      name: "Glowworm Road 3",
      biome: "Root Cellar",
      seed: 14467,
      width: 56,
      height: 37,
      crystalsNeeded: 12,
      creatures: 13,
      creatureTier: 8,
      pingRadius: 9,
      health: 5,
      parPings: 33,
      parSeconds: 318,
      briefing: "Descend into the Root Cellar. Collect 12 crystals, find the exit shaft, and do not ring the dinner bell too often.",
      hint: "Your minimap remembers everything you have revealed.",
      stars: [100, 250, 450],
      reward: 516,
      keys: 0,
    },
    {
      id: "ec-59",
      name: "Serpent Silt 3",
      biome: "Mirror Pools",
      seed: 14598,
      width: 62,
      height: 42,
      crystalsNeeded: 12,
      creatures: 13,
      creatureTier: 8,
      pingRadius: 10,
      health: 5,
      parPings: 33,
      parSeconds: 322,
      briefing: "Descend into the Mirror Pools. Collect 12 crystals, find the exit shaft, and do not ring the dinner bell too often.",
      hint: "Lantern fish are free light. Follow them.",
      stars: [100, 250, 450],
      reward: 524,
      keys: 0,
    },
    {
      id: "ec-60",
      name: "Listener's Antechamber 3",
      biome: "The Listening Dark",
      seed: 14729,
      width: 68,
      height: 47,
      crystalsNeeded: 12,
      creatures: 13,
      creatureTier: 8,
      pingRadius: 11,
      health: 5,
      parPings: 33,
      parSeconds: 326,
      briefing: "Descend into the The Listening Dark. Collect 12 crystals, find the exit shaft, and do not ring the dinner bell too often.",
      hint: "A short ping is quieter than a long one.",
      stars: [100, 250, 450],
      reward: 532,
      keys: 1,
    },
    {
      id: "ec-61",
      name: "First Descent 4",
      biome: "Dripping Grotto",
      seed: 14860,
      width: 44,
      height: 32,
      crystalsNeeded: 13,
      creatures: 14,
      creatureTier: 8,
      pingRadius: 9,
      health: 5,
      parPings: 34,
      parSeconds: 330,
      briefing: "Descend into the Dripping Grotto. Collect 13 crystals, find the exit shaft, and do not ring the dinner bell too often.",
      hint: "Ping, memorise, then move in silence.",
      stars: [100, 250, 450],
      reward: 540,
      keys: 0,
    },
    {
      id: "ec-62",
      name: "Dripstone 4",
      biome: "Crystal Choir",
      seed: 14991,
      width: 50,
      height: 37,
      crystalsNeeded: 13,
      creatures: 14,
      creatureTier: 8,
      pingRadius: 10,
      health: 5,
      parPings: 34,
      parSeconds: 334,
      briefing: "Descend into the Crystal Choir. Collect 13 crystals, find the exit shaft, and do not ring the dinner bell too often.",
      hint: "Creatures investigate the ping origin, not you — ping and sidestep.",
      stars: [100, 250, 450],
      reward: 548,
      keys: 0,
    },
    {
      id: "ec-63",
      name: "The Quiet Way 4",
      biome: "Fungal Deep",
      seed: 15122,
      width: 56,
      height: 42,
      crystalsNeeded: 13,
      creatures: 14,
      creatureTier: 8,
      pingRadius: 11,
      health: 5,
      parPings: 34,
      parSeconds: 338,
      briefing: "Descend into the Fungal Deep. Collect 13 crystals, find the exit shaft, and do not ring the dinner bell too often.",
      hint: "Your minimap remembers everything you have revealed.",
      stars: [100, 250, 450],
      reward: 556,
      keys: 0,
    },
    {
      id: "ec-64",
      name: "Crystal Run 4",
      biome: "Ember Hollow",
      seed: 15253,
      width: 62,
      height: 47,
      crystalsNeeded: 13,
      creatures: 14,
      creatureTier: 9,
      pingRadius: 9,
      health: 5,
      parPings: 35,
      parSeconds: 342,
      briefing: "Descend into the Ember Hollow. Collect 13 crystals, find the exit shaft, and do not ring the dinner bell too often.",
      hint: "Lantern fish are free light. Follow them.",
      stars: [100, 250, 450],
      reward: 564,
      keys: 1,
    },
    {
      id: "ec-65",
      name: "Bat Country 4",
      biome: "Frozen Throat",
      seed: 15384,
      width: 68,
      height: 32,
      crystalsNeeded: 13,
      creatures: 14,
      creatureTier: 9,
      pingRadius: 10,
      health: 5,
      parPings: 35,
      parSeconds: 346,
      briefing: "Descend into the Frozen Throat. Collect 13 crystals, find the exit shaft, and do not ring the dinner bell too often.",
      hint: "A short ping is quieter than a long one.",
      stars: [100, 250, 450],
      reward: 572,
      keys: 0,
    },
    {
      id: "ec-66",
      name: "Flooded Steps 4",
      biome: "Sunken Cathedral",
      seed: 15515,
      width: 44,
      height: 37,
      crystalsNeeded: 13,
      creatures: 15,
      creatureTier: 9,
      pingRadius: 11,
      health: 5,
      parPings: 35,
      parSeconds: 350,
      briefing: "Descend into the Sunken Cathedral. Collect 13 crystals, find the exit shaft, and do not ring the dinner bell too often.",
      hint: "Ping, memorise, then move in silence.",
      stars: [100, 250, 450],
      reward: 580,
      keys: 0,
    },
    {
      id: "ec-67",
      name: "Bone Corridor 4",
      biome: "Bone Warren",
      seed: 15646,
      width: 50,
      height: 42,
      crystalsNeeded: 14,
      creatures: 15,
      creatureTier: 9,
      pingRadius: 9,
      health: 5,
      parPings: 36,
      parSeconds: 354,
      briefing: "Descend into the Bone Warren. Collect 14 crystals, find the exit shaft, and do not ring the dinner bell too often.",
      hint: "Creatures investigate the ping origin, not you — ping and sidestep.",
      stars: [100, 250, 450],
      reward: 588,
      keys: 0,
    },
    {
      id: "ec-68",
      name: "Spore Drift 4",
      biome: "Glowworm Gallery",
      seed: 15777,
      width: 56,
      height: 47,
      crystalsNeeded: 14,
      creatures: 15,
      creatureTier: 9,
      pingRadius: 10,
      health: 5,
      parPings: 36,
      parSeconds: 358,
      briefing: "Descend into the Glowworm Gallery. Collect 14 crystals, find the exit shaft, and do not ring the dinner bell too often.",
      hint: "Your minimap remembers everything you have revealed.",
      stars: [100, 250, 450],
      reward: 596,
      keys: 1,
    },
    {
      id: "ec-69",
      name: "Ember Vein 4",
      biome: "Salt Maze",
      seed: 15908,
      width: 62,
      height: 32,
      crystalsNeeded: 14,
      creatures: 15,
      creatureTier: 9,
      pingRadius: 11,
      health: 5,
      parPings: 36,
      parSeconds: 362,
      briefing: "Descend into the Salt Maze. Collect 14 crystals, find the exit shaft, and do not ring the dinner bell too often.",
      hint: "Lantern fish are free light. Follow them.",
      stars: [100, 250, 450],
      reward: 604,
      keys: 0,
    },
    {
      id: "ec-70",
      name: "Ice Slide 4",
      biome: "Root Cellar",
      seed: 16039,
      width: 68,
      height: 37,
      crystalsNeeded: 14,
      creatures: 15,
      creatureTier: 9,
      pingRadius: 9,
      health: 5,
      parPings: 37,
      parSeconds: 366,
      briefing: "Descend into the Root Cellar. Collect 14 crystals, find the exit shaft, and do not ring the dinner bell too often.",
      hint: "A short ping is quieter than a long one.",
      stars: [100, 250, 450],
      reward: 612,
      keys: 0,
    },
    {
      id: "ec-71",
      name: "Cathedral of Echoes 4",
      biome: "Mirror Pools",
      seed: 16170,
      width: 44,
      height: 42,
      crystalsNeeded: 14,
      creatures: 16,
      creatureTier: 10,
      pingRadius: 10,
      health: 5,
      parPings: 37,
      parSeconds: 370,
      briefing: "Descend into the Mirror Pools. Collect 14 crystals, find the exit shaft, and do not ring the dinner bell too often.",
      hint: "Ping, memorise, then move in silence.",
      stars: [100, 250, 450],
      reward: 620,
      keys: 0,
    },
    {
      id: "ec-72",
      name: "Wraith's Pantry 4",
      biome: "The Listening Dark",
      seed: 16301,
      width: 50,
      height: 47,
      crystalsNeeded: 14,
      creatures: 16,
      creatureTier: 10,
      pingRadius: 11,
      health: 5,
      parPings: 37,
      parSeconds: 374,
      briefing: "Descend into the The Listening Dark. Collect 14 crystals, find the exit shaft, and do not ring the dinner bell too often.",
      hint: "Creatures investigate the ping origin, not you — ping and sidestep.",
      stars: [100, 250, 450],
      reward: 628,
      keys: 1,
    },
    {
      id: "ec-73",
      name: "Root Maze 4",
      biome: "Dripping Grotto",
      seed: 16432,
      width: 56,
      height: 32,
      crystalsNeeded: 15,
      creatures: 16,
      creatureTier: 10,
      pingRadius: 9,
      health: 5,
      parPings: 38,
      parSeconds: 378,
      briefing: "Descend into the Dripping Grotto. Collect 15 crystals, find the exit shaft, and do not ring the dinner bell too often.",
      hint: "Your minimap remembers everything you have revealed.",
      stars: [100, 250, 450],
      reward: 636,
      keys: 0,
    },
    {
      id: "ec-74",
      name: "Salt Circuit 4",
      biome: "Crystal Choir",
      seed: 16563,
      width: 62,
      height: 37,
      crystalsNeeded: 15,
      creatures: 16,
      creatureTier: 10,
      pingRadius: 10,
      health: 5,
      parPings: 38,
      parSeconds: 382,
      briefing: "Descend into the Crystal Choir. Collect 15 crystals, find the exit shaft, and do not ring the dinner bell too often.",
      hint: "Lantern fish are free light. Follow them.",
      stars: [100, 250, 450],
      reward: 644,
      keys: 0,
    },
    {
      id: "ec-75",
      name: "Mirror Crossing 4",
      biome: "Fungal Deep",
      seed: 16694,
      width: 68,
      height: 42,
      crystalsNeeded: 15,
      creatures: 16,
      creatureTier: 10,
      pingRadius: 11,
      health: 5,
      parPings: 38,
      parSeconds: 386,
      briefing: "Descend into the Fungal Deep. Collect 15 crystals, find the exit shaft, and do not ring the dinner bell too often.",
      hint: "A short ping is quieter than a long one.",
      stars: [100, 250, 450],
      reward: 652,
      keys: 0,
    },
    {
      id: "ec-76",
      name: "Abyssal Descent 1",
      biome: "Dripping Grotto",
      seed: 31000,
      width: 58,
      height: 40,
      crystalsNeeded: 9,
      creatures: 7,
      creatureTier: 5,
      pingRadius: 10,
      health: 5,
      parPings: 22,
      parSeconds: 170,
      briefing: "The deep strata. More crystals, more listeners, longer dark between pings.",
      hint: "Decoys earn their keep down here.",
      stars: [300, 600, 1000],
      reward: 200,
      keys: 1,
    },
    {
      id: "ec-77",
      name: "Abyssal Descent 2",
      biome: "Crystal Choir",
      seed: 31977,
      width: 64,
      height: 45,
      crystalsNeeded: 9,
      creatures: 7,
      creatureTier: 5,
      pingRadius: 11,
      health: 5,
      parPings: 22,
      parSeconds: 175,
      briefing: "The deep strata. More crystals, more listeners, longer dark between pings.",
      hint: "Ping from doorways, then slip sideways.",
      stars: [300, 600, 1000],
      reward: 215,
      keys: 0,
    },
    {
      id: "ec-78",
      name: "Abyssal Descent 3",
      biome: "Fungal Deep",
      seed: 32954,
      width: 70,
      height: 50,
      crystalsNeeded: 9,
      creatures: 7,
      creatureTier: 5,
      pingRadius: 12,
      health: 5,
      parPings: 22,
      parSeconds: 180,
      briefing: "The deep strata. More crystals, more listeners, longer dark between pings.",
      hint: "The Listener mimics your ping — ignore the echo that answers wrong.",
      stars: [300, 600, 1000],
      reward: 230,
      keys: 0,
    },
    {
      id: "ec-79",
      name: "Abyssal Descent 4",
      biome: "Ember Hollow",
      seed: 33931,
      width: 76,
      height: 55,
      crystalsNeeded: 9,
      creatures: 7,
      creatureTier: 5,
      pingRadius: 10,
      health: 5,
      parPings: 22,
      parSeconds: 185,
      briefing: "The deep strata. More crystals, more listeners, longer dark between pings.",
      hint: "Bank crystals on upgrades before pushing deeper.",
      stars: [300, 600, 1000],
      reward: 245,
      keys: 1,
    },
    {
      id: "ec-80",
      name: "Abyssal Descent 5",
      biome: "Frozen Throat",
      seed: 34908,
      width: 82,
      height: 40,
      crystalsNeeded: 9,
      creatures: 7,
      creatureTier: 5,
      pingRadius: 11,
      health: 5,
      parPings: 23,
      parSeconds: 190,
      briefing: "The deep strata. More crystals, more listeners, longer dark between pings.",
      hint: "Decoys earn their keep down here.",
      stars: [300, 600, 1000],
      reward: 260,
      keys: 0,
    },
    {
      id: "ec-81",
      name: "Abyssal Descent 6",
      biome: "Sunken Cathedral",
      seed: 35885,
      width: 58,
      height: 45,
      crystalsNeeded: 9,
      creatures: 7,
      creatureTier: 5,
      pingRadius: 12,
      health: 5,
      parPings: 23,
      parSeconds: 195,
      briefing: "The deep strata. More crystals, more listeners, longer dark between pings.",
      hint: "Ping from doorways, then slip sideways.",
      stars: [300, 600, 1000],
      reward: 275,
      keys: 0,
    },
    {
      id: "ec-82",
      name: "Abyssal Descent 7",
      biome: "Bone Warren",
      seed: 36862,
      width: 64,
      height: 50,
      crystalsNeeded: 9,
      creatures: 7,
      creatureTier: 5,
      pingRadius: 10,
      health: 5,
      parPings: 23,
      parSeconds: 200,
      briefing: "The deep strata. More crystals, more listeners, longer dark between pings.",
      hint: "The Listener mimics your ping — ignore the echo that answers wrong.",
      stars: [300, 600, 1000],
      reward: 290,
      keys: 1,
    },
    {
      id: "ec-83",
      name: "Abyssal Descent 8",
      biome: "Glowworm Gallery",
      seed: 37839,
      width: 70,
      height: 55,
      crystalsNeeded: 9,
      creatures: 8,
      creatureTier: 5,
      pingRadius: 11,
      health: 5,
      parPings: 23,
      parSeconds: 205,
      briefing: "The deep strata. More crystals, more listeners, longer dark between pings.",
      hint: "Bank crystals on upgrades before pushing deeper.",
      stars: [300, 600, 1000],
      reward: 305,
      keys: 0,
    },
    {
      id: "ec-84",
      name: "Abyssal Descent 9",
      biome: "Salt Maze",
      seed: 38816,
      width: 76,
      height: 40,
      crystalsNeeded: 10,
      creatures: 8,
      creatureTier: 6,
      pingRadius: 12,
      health: 5,
      parPings: 24,
      parSeconds: 210,
      briefing: "The deep strata. More crystals, more listeners, longer dark between pings.",
      hint: "Decoys earn their keep down here.",
      stars: [300, 600, 1000],
      reward: 320,
      keys: 0,
    },
    {
      id: "ec-85",
      name: "Abyssal Descent 10",
      biome: "Root Cellar",
      seed: 39793,
      width: 82,
      height: 45,
      crystalsNeeded: 10,
      creatures: 8,
      creatureTier: 6,
      pingRadius: 10,
      health: 5,
      parPings: 24,
      parSeconds: 215,
      briefing: "The deep strata. More crystals, more listeners, longer dark between pings.",
      hint: "Ping from doorways, then slip sideways.",
      stars: [300, 600, 1000],
      reward: 335,
      keys: 1,
    },
    {
      id: "ec-86",
      name: "Abyssal Descent 11",
      biome: "Mirror Pools",
      seed: 40770,
      width: 58,
      height: 50,
      crystalsNeeded: 10,
      creatures: 8,
      creatureTier: 6,
      pingRadius: 11,
      health: 5,
      parPings: 24,
      parSeconds: 220,
      briefing: "The deep strata. More crystals, more listeners, longer dark between pings.",
      hint: "The Listener mimics your ping — ignore the echo that answers wrong.",
      stars: [300, 600, 1000],
      reward: 350,
      keys: 0,
    },
    {
      id: "ec-87",
      name: "Abyssal Descent 12",
      biome: "The Listening Dark",
      seed: 41747,
      width: 64,
      height: 55,
      crystalsNeeded: 10,
      creatures: 8,
      creatureTier: 6,
      pingRadius: 12,
      health: 5,
      parPings: 24,
      parSeconds: 225,
      briefing: "The deep strata. More crystals, more listeners, longer dark between pings.",
      hint: "Bank crystals on upgrades before pushing deeper.",
      stars: [300, 600, 1000],
      reward: 365,
      keys: 0,
    },
    {
      id: "ec-88",
      name: "Abyssal Descent 13",
      biome: "Dripping Grotto",
      seed: 42724,
      width: 70,
      height: 40,
      crystalsNeeded: 10,
      creatures: 8,
      creatureTier: 6,
      pingRadius: 10,
      health: 5,
      parPings: 25,
      parSeconds: 230,
      briefing: "The deep strata. More crystals, more listeners, longer dark between pings.",
      hint: "Decoys earn their keep down here.",
      stars: [300, 600, 1000],
      reward: 380,
      keys: 1,
    },
    {
      id: "ec-89",
      name: "Abyssal Descent 14",
      biome: "Crystal Choir",
      seed: 43701,
      width: 76,
      height: 45,
      crystalsNeeded: 10,
      creatures: 8,
      creatureTier: 6,
      pingRadius: 11,
      health: 5,
      parPings: 25,
      parSeconds: 235,
      briefing: "The deep strata. More crystals, more listeners, longer dark between pings.",
      hint: "Ping from doorways, then slip sideways.",
      stars: [300, 600, 1000],
      reward: 395,
      keys: 0,
    },
    {
      id: "ec-90",
      name: "Abyssal Descent 15",
      biome: "Fungal Deep",
      seed: 44678,
      width: 82,
      height: 50,
      crystalsNeeded: 10,
      creatures: 9,
      creatureTier: 6,
      pingRadius: 12,
      health: 5,
      parPings: 25,
      parSeconds: 240,
      briefing: "The deep strata. More crystals, more listeners, longer dark between pings.",
      hint: "The Listener mimics your ping — ignore the echo that answers wrong.",
      stars: [300, 600, 1000],
      reward: 410,
      keys: 0,
    },
    {
      id: "ec-91",
      name: "Abyssal Descent 16",
      biome: "Ember Hollow",
      seed: 45655,
      width: 58,
      height: 55,
      crystalsNeeded: 10,
      creatures: 9,
      creatureTier: 6,
      pingRadius: 10,
      health: 5,
      parPings: 25,
      parSeconds: 245,
      briefing: "The deep strata. More crystals, more listeners, longer dark between pings.",
      hint: "Bank crystals on upgrades before pushing deeper.",
      stars: [300, 600, 1000],
      reward: 425,
      keys: 1,
    },
    {
      id: "ec-92",
      name: "Abyssal Descent 17",
      biome: "Frozen Throat",
      seed: 46632,
      width: 64,
      height: 40,
      crystalsNeeded: 11,
      creatures: 9,
      creatureTier: 7,
      pingRadius: 11,
      health: 5,
      parPings: 26,
      parSeconds: 250,
      briefing: "The deep strata. More crystals, more listeners, longer dark between pings.",
      hint: "Decoys earn their keep down here.",
      stars: [300, 600, 1000],
      reward: 440,
      keys: 0,
    },
    {
      id: "ec-93",
      name: "Abyssal Descent 18",
      biome: "Sunken Cathedral",
      seed: 47609,
      width: 70,
      height: 45,
      crystalsNeeded: 11,
      creatures: 9,
      creatureTier: 7,
      pingRadius: 12,
      health: 5,
      parPings: 26,
      parSeconds: 255,
      briefing: "The deep strata. More crystals, more listeners, longer dark between pings.",
      hint: "Ping from doorways, then slip sideways.",
      stars: [300, 600, 1000],
      reward: 455,
      keys: 0,
    },
    {
      id: "ec-94",
      name: "Abyssal Descent 19",
      biome: "Bone Warren",
      seed: 48586,
      width: 76,
      height: 50,
      crystalsNeeded: 11,
      creatures: 9,
      creatureTier: 7,
      pingRadius: 10,
      health: 5,
      parPings: 26,
      parSeconds: 260,
      briefing: "The deep strata. More crystals, more listeners, longer dark between pings.",
      hint: "The Listener mimics your ping — ignore the echo that answers wrong.",
      stars: [300, 600, 1000],
      reward: 470,
      keys: 1,
    },
    {
      id: "ec-95",
      name: "Abyssal Descent 20",
      biome: "Glowworm Gallery",
      seed: 49563,
      width: 82,
      height: 55,
      crystalsNeeded: 11,
      creatures: 9,
      creatureTier: 7,
      pingRadius: 11,
      health: 5,
      parPings: 26,
      parSeconds: 265,
      briefing: "The deep strata. More crystals, more listeners, longer dark between pings.",
      hint: "Bank crystals on upgrades before pushing deeper.",
      stars: [300, 600, 1000],
      reward: 485,
      keys: 0,
    },
    {
      id: "ec-96",
      name: "Abyssal Descent 21",
      biome: "Salt Maze",
      seed: 50540,
      width: 58,
      height: 40,
      crystalsNeeded: 11,
      creatures: 9,
      creatureTier: 7,
      pingRadius: 12,
      health: 5,
      parPings: 27,
      parSeconds: 270,
      briefing: "The deep strata. More crystals, more listeners, longer dark between pings.",
      hint: "Decoys earn their keep down here.",
      stars: [300, 600, 1000],
      reward: 500,
      keys: 0,
    },
    {
      id: "ec-97",
      name: "Abyssal Descent 22",
      biome: "Root Cellar",
      seed: 51517,
      width: 64,
      height: 45,
      crystalsNeeded: 11,
      creatures: 10,
      creatureTier: 7,
      pingRadius: 10,
      health: 5,
      parPings: 27,
      parSeconds: 275,
      briefing: "The deep strata. More crystals, more listeners, longer dark between pings.",
      hint: "Ping from doorways, then slip sideways.",
      stars: [300, 600, 1000],
      reward: 515,
      keys: 1,
    },
    {
      id: "ec-98",
      name: "Abyssal Descent 23",
      biome: "Mirror Pools",
      seed: 52494,
      width: 70,
      height: 50,
      crystalsNeeded: 11,
      creatures: 10,
      creatureTier: 7,
      pingRadius: 11,
      health: 5,
      parPings: 27,
      parSeconds: 280,
      briefing: "The deep strata. More crystals, more listeners, longer dark between pings.",
      hint: "The Listener mimics your ping — ignore the echo that answers wrong.",
      stars: [300, 600, 1000],
      reward: 530,
      keys: 0,
    },
    {
      id: "ec-99",
      name: "Abyssal Descent 24",
      biome: "The Listening Dark",
      seed: 53471,
      width: 76,
      height: 55,
      crystalsNeeded: 11,
      creatures: 10,
      creatureTier: 7,
      pingRadius: 12,
      health: 5,
      parPings: 27,
      parSeconds: 285,
      briefing: "The deep strata. More crystals, more listeners, longer dark between pings.",
      hint: "Bank crystals on upgrades before pushing deeper.",
      stars: [300, 600, 1000],
      reward: 545,
      keys: 0,
    },
    {
      id: "ec-100",
      name: "Abyssal Descent 25",
      biome: "Dripping Grotto",
      seed: 54448,
      width: 82,
      height: 40,
      crystalsNeeded: 12,
      creatures: 10,
      creatureTier: 8,
      pingRadius: 10,
      health: 5,
      parPings: 28,
      parSeconds: 290,
      briefing: "The deep strata. More crystals, more listeners, longer dark between pings.",
      hint: "Decoys earn their keep down here.",
      stars: [300, 600, 1000],
      reward: 560,
      keys: 1,
    },
    {
      id: "ec-101",
      name: "Abyssal Descent 26",
      biome: "Crystal Choir",
      seed: 55425,
      width: 58,
      height: 45,
      crystalsNeeded: 12,
      creatures: 10,
      creatureTier: 8,
      pingRadius: 11,
      health: 5,
      parPings: 28,
      parSeconds: 295,
      briefing: "The deep strata. More crystals, more listeners, longer dark between pings.",
      hint: "Ping from doorways, then slip sideways.",
      stars: [300, 600, 1000],
      reward: 575,
      keys: 0,
    },
    {
      id: "ec-102",
      name: "Abyssal Descent 27",
      biome: "Fungal Deep",
      seed: 56402,
      width: 64,
      height: 50,
      crystalsNeeded: 12,
      creatures: 10,
      creatureTier: 8,
      pingRadius: 12,
      health: 5,
      parPings: 28,
      parSeconds: 300,
      briefing: "The deep strata. More crystals, more listeners, longer dark between pings.",
      hint: "The Listener mimics your ping — ignore the echo that answers wrong.",
      stars: [300, 600, 1000],
      reward: 590,
      keys: 0,
    },
    {
      id: "ec-103",
      name: "Abyssal Descent 28",
      biome: "Ember Hollow",
      seed: 57379,
      width: 70,
      height: 55,
      crystalsNeeded: 12,
      creatures: 10,
      creatureTier: 8,
      pingRadius: 10,
      health: 5,
      parPings: 28,
      parSeconds: 305,
      briefing: "The deep strata. More crystals, more listeners, longer dark between pings.",
      hint: "Bank crystals on upgrades before pushing deeper.",
      stars: [300, 600, 1000],
      reward: 605,
      keys: 1,
    },
    {
      id: "ec-104",
      name: "Abyssal Descent 29",
      biome: "Frozen Throat",
      seed: 58356,
      width: 76,
      height: 40,
      crystalsNeeded: 12,
      creatures: 11,
      creatureTier: 8,
      pingRadius: 11,
      health: 5,
      parPings: 29,
      parSeconds: 310,
      briefing: "The deep strata. More crystals, more listeners, longer dark between pings.",
      hint: "Decoys earn their keep down here.",
      stars: [300, 600, 1000],
      reward: 620,
      keys: 0,
    },
    {
      id: "ec-105",
      name: "Abyssal Descent 30",
      biome: "Sunken Cathedral",
      seed: 59333,
      width: 82,
      height: 45,
      crystalsNeeded: 12,
      creatures: 11,
      creatureTier: 8,
      pingRadius: 12,
      health: 5,
      parPings: 29,
      parSeconds: 315,
      briefing: "The deep strata. More crystals, more listeners, longer dark between pings.",
      hint: "Ping from doorways, then slip sideways.",
      stars: [300, 600, 1000],
      reward: 635,
      keys: 0,
    },
    {
      id: "ec-106",
      name: "Abyssal Descent 31",
      biome: "Bone Warren",
      seed: 60310,
      width: 58,
      height: 50,
      crystalsNeeded: 12,
      creatures: 11,
      creatureTier: 8,
      pingRadius: 10,
      health: 5,
      parPings: 29,
      parSeconds: 320,
      briefing: "The deep strata. More crystals, more listeners, longer dark between pings.",
      hint: "The Listener mimics your ping — ignore the echo that answers wrong.",
      stars: [300, 600, 1000],
      reward: 650,
      keys: 1,
    },
    {
      id: "ec-107",
      name: "Abyssal Descent 32",
      biome: "Glowworm Gallery",
      seed: 61287,
      width: 64,
      height: 55,
      crystalsNeeded: 12,
      creatures: 11,
      creatureTier: 8,
      pingRadius: 11,
      health: 5,
      parPings: 29,
      parSeconds: 325,
      briefing: "The deep strata. More crystals, more listeners, longer dark between pings.",
      hint: "Bank crystals on upgrades before pushing deeper.",
      stars: [300, 600, 1000],
      reward: 665,
      keys: 0,
    },
    {
      id: "ec-108",
      name: "Abyssal Descent 33",
      biome: "Salt Maze",
      seed: 62264,
      width: 70,
      height: 40,
      crystalsNeeded: 13,
      creatures: 11,
      creatureTier: 9,
      pingRadius: 12,
      health: 5,
      parPings: 30,
      parSeconds: 330,
      briefing: "The deep strata. More crystals, more listeners, longer dark between pings.",
      hint: "Decoys earn their keep down here.",
      stars: [300, 600, 1000],
      reward: 680,
      keys: 0,
    },
    {
      id: "ec-109",
      name: "Abyssal Descent 34",
      biome: "Root Cellar",
      seed: 63241,
      width: 76,
      height: 45,
      crystalsNeeded: 13,
      creatures: 11,
      creatureTier: 9,
      pingRadius: 10,
      health: 5,
      parPings: 30,
      parSeconds: 335,
      briefing: "The deep strata. More crystals, more listeners, longer dark between pings.",
      hint: "Ping from doorways, then slip sideways.",
      stars: [300, 600, 1000],
      reward: 695,
      keys: 1,
    },
    {
      id: "ec-110",
      name: "Abyssal Descent 35",
      biome: "Mirror Pools",
      seed: 64218,
      width: 82,
      height: 50,
      crystalsNeeded: 13,
      creatures: 11,
      creatureTier: 9,
      pingRadius: 11,
      health: 5,
      parPings: 30,
      parSeconds: 340,
      briefing: "The deep strata. More crystals, more listeners, longer dark between pings.",
      hint: "The Listener mimics your ping — ignore the echo that answers wrong.",
      stars: [300, 600, 1000],
      reward: 710,
      keys: 0,
    },
    {
      id: "ec-111",
      name: "Abyssal Descent 36",
      biome: "The Listening Dark",
      seed: 65195,
      width: 58,
      height: 55,
      crystalsNeeded: 13,
      creatures: 12,
      creatureTier: 9,
      pingRadius: 12,
      health: 5,
      parPings: 30,
      parSeconds: 345,
      briefing: "The deep strata. More crystals, more listeners, longer dark between pings.",
      hint: "Bank crystals on upgrades before pushing deeper.",
      stars: [300, 600, 1000],
      reward: 725,
      keys: 0,
    },
    {
      id: "ec-112",
      name: "Abyssal Descent 37",
      biome: "Dripping Grotto",
      seed: 66172,
      width: 64,
      height: 40,
      crystalsNeeded: 13,
      creatures: 12,
      creatureTier: 9,
      pingRadius: 10,
      health: 5,
      parPings: 31,
      parSeconds: 350,
      briefing: "The deep strata. More crystals, more listeners, longer dark between pings.",
      hint: "Decoys earn their keep down here.",
      stars: [300, 600, 1000],
      reward: 740,
      keys: 1,
    },
    {
      id: "ec-113",
      name: "Abyssal Descent 38",
      biome: "Crystal Choir",
      seed: 67149,
      width: 70,
      height: 45,
      crystalsNeeded: 13,
      creatures: 12,
      creatureTier: 9,
      pingRadius: 11,
      health: 5,
      parPings: 31,
      parSeconds: 355,
      briefing: "The deep strata. More crystals, more listeners, longer dark between pings.",
      hint: "Ping from doorways, then slip sideways.",
      stars: [300, 600, 1000],
      reward: 755,
      keys: 0,
    },
    {
      id: "ec-114",
      name: "Abyssal Descent 39",
      biome: "Fungal Deep",
      seed: 68126,
      width: 76,
      height: 50,
      crystalsNeeded: 13,
      creatures: 12,
      creatureTier: 9,
      pingRadius: 12,
      health: 5,
      parPings: 31,
      parSeconds: 360,
      briefing: "The deep strata. More crystals, more listeners, longer dark between pings.",
      hint: "The Listener mimics your ping — ignore the echo that answers wrong.",
      stars: [300, 600, 1000],
      reward: 770,
      keys: 0,
    },
    {
      id: "ec-115",
      name: "Abyssal Descent 40",
      biome: "Ember Hollow",
      seed: 69103,
      width: 82,
      height: 55,
      crystalsNeeded: 13,
      creatures: 12,
      creatureTier: 9,
      pingRadius: 10,
      health: 5,
      parPings: 31,
      parSeconds: 365,
      briefing: "The deep strata. More crystals, more listeners, longer dark between pings.",
      hint: "Bank crystals on upgrades before pushing deeper.",
      stars: [300, 600, 1000],
      reward: 785,
      keys: 1,
    },
    {
      id: "ec-116",
      name: "Abyssal Descent 41",
      biome: "Frozen Throat",
      seed: 70080,
      width: 58,
      height: 40,
      crystalsNeeded: 14,
      creatures: 12,
      creatureTier: 10,
      pingRadius: 11,
      health: 5,
      parPings: 32,
      parSeconds: 370,
      briefing: "The deep strata. More crystals, more listeners, longer dark between pings.",
      hint: "Decoys earn their keep down here.",
      stars: [300, 600, 1000],
      reward: 800,
      keys: 0,
    },
    {
      id: "ec-117",
      name: "Abyssal Descent 42",
      biome: "Sunken Cathedral",
      seed: 71057,
      width: 64,
      height: 45,
      crystalsNeeded: 14,
      creatures: 12,
      creatureTier: 10,
      pingRadius: 12,
      health: 5,
      parPings: 32,
      parSeconds: 375,
      briefing: "The deep strata. More crystals, more listeners, longer dark between pings.",
      hint: "Ping from doorways, then slip sideways.",
      stars: [300, 600, 1000],
      reward: 815,
      keys: 0,
    },
    {
      id: "ec-118",
      name: "Abyssal Descent 43",
      biome: "Bone Warren",
      seed: 72034,
      width: 70,
      height: 50,
      crystalsNeeded: 14,
      creatures: 13,
      creatureTier: 10,
      pingRadius: 10,
      health: 5,
      parPings: 32,
      parSeconds: 380,
      briefing: "The deep strata. More crystals, more listeners, longer dark between pings.",
      hint: "The Listener mimics your ping — ignore the echo that answers wrong.",
      stars: [300, 600, 1000],
      reward: 830,
      keys: 1,
    },
    {
      id: "ec-119",
      name: "Abyssal Descent 44",
      biome: "Glowworm Gallery",
      seed: 73011,
      width: 76,
      height: 55,
      crystalsNeeded: 14,
      creatures: 13,
      creatureTier: 10,
      pingRadius: 11,
      health: 5,
      parPings: 32,
      parSeconds: 385,
      briefing: "The deep strata. More crystals, more listeners, longer dark between pings.",
      hint: "Bank crystals on upgrades before pushing deeper.",
      stars: [300, 600, 1000],
      reward: 845,
      keys: 0,
    },
    {
      id: "ec-120",
      name: "Abyssal Descent 45",
      biome: "Salt Maze",
      seed: 73988,
      width: 82,
      height: 40,
      crystalsNeeded: 14,
      creatures: 13,
      creatureTier: 10,
      pingRadius: 12,
      health: 5,
      parPings: 33,
      parSeconds: 390,
      briefing: "The deep strata. More crystals, more listeners, longer dark between pings.",
      hint: "Decoys earn their keep down here.",
      stars: [300, 600, 1000],
      reward: 860,
      keys: 0,
    },
    {
      id: "ec-121",
      name: "Abyssal Descent 46",
      biome: "Root Cellar",
      seed: 74965,
      width: 58,
      height: 45,
      crystalsNeeded: 14,
      creatures: 13,
      creatureTier: 10,
      pingRadius: 10,
      health: 5,
      parPings: 33,
      parSeconds: 395,
      briefing: "The deep strata. More crystals, more listeners, longer dark between pings.",
      hint: "Ping from doorways, then slip sideways.",
      stars: [300, 600, 1000],
      reward: 875,
      keys: 1,
    },
    {
      id: "ec-122",
      name: "Abyssal Descent 47",
      biome: "Mirror Pools",
      seed: 75942,
      width: 64,
      height: 50,
      crystalsNeeded: 14,
      creatures: 13,
      creatureTier: 10,
      pingRadius: 11,
      health: 5,
      parPings: 33,
      parSeconds: 400,
      briefing: "The deep strata. More crystals, more listeners, longer dark between pings.",
      hint: "The Listener mimics your ping — ignore the echo that answers wrong.",
      stars: [300, 600, 1000],
      reward: 890,
      keys: 0,
    },
    {
      id: "ec-123",
      name: "Abyssal Descent 48",
      biome: "The Listening Dark",
      seed: 76919,
      width: 70,
      height: 55,
      crystalsNeeded: 14,
      creatures: 13,
      creatureTier: 10,
      pingRadius: 12,
      health: 5,
      parPings: 33,
      parSeconds: 405,
      briefing: "The deep strata. More crystals, more listeners, longer dark between pings.",
      hint: "Bank crystals on upgrades before pushing deeper.",
      stars: [300, 600, 1000],
      reward: 905,
      keys: 0,
    },
    {
      id: "ec-124",
      name: "Abyssal Descent 49",
      biome: "Dripping Grotto",
      seed: 77896,
      width: 76,
      height: 40,
      crystalsNeeded: 15,
      creatures: 13,
      creatureTier: 11,
      pingRadius: 10,
      health: 5,
      parPings: 34,
      parSeconds: 410,
      briefing: "The deep strata. More crystals, more listeners, longer dark between pings.",
      hint: "Decoys earn their keep down here.",
      stars: [300, 600, 1000],
      reward: 920,
      keys: 1,
    },
    {
      id: "ec-125",
      name: "Abyssal Descent 50",
      biome: "Crystal Choir",
      seed: 78873,
      width: 82,
      height: 45,
      crystalsNeeded: 15,
      creatures: 14,
      creatureTier: 11,
      pingRadius: 11,
      health: 5,
      parPings: 34,
      parSeconds: 415,
      briefing: "The deep strata. More crystals, more listeners, longer dark between pings.",
      hint: "Ping from doorways, then slip sideways.",
      stars: [300, 600, 1000],
      reward: 935,
      keys: 0,
    },
    {
      id: "ec-126",
      name: "Abyssal Descent 51",
      biome: "Fungal Deep",
      seed: 79850,
      width: 58,
      height: 50,
      crystalsNeeded: 15,
      creatures: 14,
      creatureTier: 11,
      pingRadius: 12,
      health: 5,
      parPings: 34,
      parSeconds: 420,
      briefing: "The deep strata. More crystals, more listeners, longer dark between pings.",
      hint: "The Listener mimics your ping — ignore the echo that answers wrong.",
      stars: [300, 600, 1000],
      reward: 950,
      keys: 0,
    },
    {
      id: "ec-127",
      name: "Abyssal Descent 52",
      biome: "Ember Hollow",
      seed: 80827,
      width: 64,
      height: 55,
      crystalsNeeded: 15,
      creatures: 14,
      creatureTier: 11,
      pingRadius: 10,
      health: 5,
      parPings: 34,
      parSeconds: 425,
      briefing: "The deep strata. More crystals, more listeners, longer dark between pings.",
      hint: "Bank crystals on upgrades before pushing deeper.",
      stars: [300, 600, 1000],
      reward: 965,
      keys: 1,
    },
    {
      id: "ec-128",
      name: "Abyssal Descent 53",
      biome: "Frozen Throat",
      seed: 81804,
      width: 70,
      height: 40,
      crystalsNeeded: 15,
      creatures: 14,
      creatureTier: 11,
      pingRadius: 11,
      health: 5,
      parPings: 35,
      parSeconds: 430,
      briefing: "The deep strata. More crystals, more listeners, longer dark between pings.",
      hint: "Decoys earn their keep down here.",
      stars: [300, 600, 1000],
      reward: 980,
      keys: 0,
    },
    {
      id: "ec-129",
      name: "Abyssal Descent 54",
      biome: "Sunken Cathedral",
      seed: 82781,
      width: 76,
      height: 45,
      crystalsNeeded: 15,
      creatures: 14,
      creatureTier: 11,
      pingRadius: 12,
      health: 5,
      parPings: 35,
      parSeconds: 435,
      briefing: "The deep strata. More crystals, more listeners, longer dark between pings.",
      hint: "Ping from doorways, then slip sideways.",
      stars: [300, 600, 1000],
      reward: 995,
      keys: 0,
    },
    {
      id: "ec-130",
      name: "Abyssal Descent 55",
      biome: "Bone Warren",
      seed: 83758,
      width: 82,
      height: 50,
      crystalsNeeded: 15,
      creatures: 14,
      creatureTier: 11,
      pingRadius: 10,
      health: 5,
      parPings: 35,
      parSeconds: 440,
      briefing: "The deep strata. More crystals, more listeners, longer dark between pings.",
      hint: "The Listener mimics your ping — ignore the echo that answers wrong.",
      stars: [300, 600, 1000],
      reward: 1010,
      keys: 1,
    },
  ];
    var LORE = [
    {
      id: "lore-1",
      title: "Surveyor's note 1",
      text: "Day 3. The cave answers every sound a half-second late. I have stopped humming.",
      depth: 40,
      biome: "Dripping Grotto",
    },
    {
      id: "lore-2",
      title: "Surveyor's note 2",
      text: "Found crystals growing in a perfect ring. Something arranged them. Something patient.",
      depth: 57,
      biome: "Crystal Choir",
    },
    {
      id: "lore-3",
      title: "Surveyor's note 3",
      text: "The bats here navigate by my pings now. We have an arrangement. I think.",
      depth: 74,
      biome: "Fungal Deep",
    },
    {
      id: "lore-4",
      title: "Surveyor's note 4",
      text: "Scratched on the wall: DO NOT PING TWICE IN THE SAME PLACE. Underlined. Twice.",
      depth: 91,
      biome: "Ember Hollow",
    },
    {
      id: "lore-5",
      title: "Surveyor's note 5",
      text: "The water is warm and tastes of copper and old coins.",
      depth: 108,
      biome: "Frozen Throat",
    },
    {
      id: "lore-6",
      title: "Surveyor's note 6",
      text: "I followed a lantern fish for an hour. It led me in a circle and seemed proud.",
      depth: 125,
      biome: "Sunken Cathedral",
    },
    {
      id: "lore-7",
      title: "Surveyor's note 7",
      text: "Something down here mimics my ping, slightly flatter. I do not answer it.",
      depth: 142,
      biome: "Bone Warren",
    },
    {
      id: "lore-8",
      title: "Surveyor's note 8",
      text: "The crystals chime in chords when struck. The wraiths come to listen, not to hunt. Mostly.",
      depth: 159,
      biome: "Glowworm Gallery",
    },
    {
      id: "lore-9",
      title: "Surveyor's note 9",
      text: "My grandfather mapped these caves by candle. He left the deep pages blank on purpose.",
      depth: 176,
      biome: "Salt Maze",
    },
    {
      id: "lore-10",
      title: "Surveyor's note 10",
      text: "Silence is a resource. Spend it like one.",
      depth: 193,
      biome: "Root Cellar",
    },
    {
      id: "lore-11",
      title: "Surveyor's note 11",
      text: "Day 3. The cave answers every sound a half-second late. I have stopped humming.",
      depth: 210,
      biome: "Mirror Pools",
    },
    {
      id: "lore-12",
      title: "Surveyor's note 12",
      text: "Found crystals growing in a perfect ring. Something arranged them. Something patient.",
      depth: 227,
      biome: "The Listening Dark",
    },
    {
      id: "lore-13",
      title: "Surveyor's note 13",
      text: "The bats here navigate by my pings now. We have an arrangement. I think.",
      depth: 244,
      biome: "Dripping Grotto",
    },
    {
      id: "lore-14",
      title: "Surveyor's note 14",
      text: "Scratched on the wall: DO NOT PING TWICE IN THE SAME PLACE. Underlined. Twice.",
      depth: 261,
      biome: "Crystal Choir",
    },
    {
      id: "lore-15",
      title: "Surveyor's note 15",
      text: "The water is warm and tastes of copper and old coins.",
      depth: 278,
      biome: "Fungal Deep",
    },
    {
      id: "lore-16",
      title: "Surveyor's note 16",
      text: "I followed a lantern fish for an hour. It led me in a circle and seemed proud.",
      depth: 295,
      biome: "Ember Hollow",
    },
    {
      id: "lore-17",
      title: "Surveyor's note 17",
      text: "Something down here mimics my ping, slightly flatter. I do not answer it.",
      depth: 312,
      biome: "Frozen Throat",
    },
    {
      id: "lore-18",
      title: "Surveyor's note 18",
      text: "The crystals chime in chords when struck. The wraiths come to listen, not to hunt. Mostly.",
      depth: 329,
      biome: "Sunken Cathedral",
    },
    {
      id: "lore-19",
      title: "Surveyor's note 19",
      text: "My grandfather mapped these caves by candle. He left the deep pages blank on purpose.",
      depth: 346,
      biome: "Bone Warren",
    },
    {
      id: "lore-20",
      title: "Surveyor's note 20",
      text: "Silence is a resource. Spend it like one.",
      depth: 363,
      biome: "Glowworm Gallery",
    },
    {
      id: "lore-21",
      title: "Surveyor's note 21",
      text: "Day 3. The cave answers every sound a half-second late. I have stopped humming.",
      depth: 380,
      biome: "Salt Maze",
    },
    {
      id: "lore-22",
      title: "Surveyor's note 22",
      text: "Found crystals growing in a perfect ring. Something arranged them. Something patient.",
      depth: 397,
      biome: "Root Cellar",
    },
    {
      id: "lore-23",
      title: "Surveyor's note 23",
      text: "The bats here navigate by my pings now. We have an arrangement. I think.",
      depth: 414,
      biome: "Mirror Pools",
    },
    {
      id: "lore-24",
      title: "Surveyor's note 24",
      text: "Scratched on the wall: DO NOT PING TWICE IN THE SAME PLACE. Underlined. Twice.",
      depth: 431,
      biome: "The Listening Dark",
    },
    {
      id: "lore-25",
      title: "Surveyor's note 25",
      text: "The water is warm and tastes of copper and old coins.",
      depth: 448,
      biome: "Dripping Grotto",
    },
    {
      id: "lore-26",
      title: "Surveyor's note 26",
      text: "I followed a lantern fish for an hour. It led me in a circle and seemed proud.",
      depth: 465,
      biome: "Crystal Choir",
    },
    {
      id: "lore-27",
      title: "Surveyor's note 27",
      text: "Something down here mimics my ping, slightly flatter. I do not answer it.",
      depth: 482,
      biome: "Fungal Deep",
    },
    {
      id: "lore-28",
      title: "Surveyor's note 28",
      text: "The crystals chime in chords when struck. The wraiths come to listen, not to hunt. Mostly.",
      depth: 499,
      biome: "Ember Hollow",
    },
    {
      id: "lore-29",
      title: "Surveyor's note 29",
      text: "My grandfather mapped these caves by candle. He left the deep pages blank on purpose.",
      depth: 516,
      biome: "Frozen Throat",
    },
    {
      id: "lore-30",
      title: "Surveyor's note 30",
      text: "Silence is a resource. Spend it like one.",
      depth: 533,
      biome: "Sunken Cathedral",
    },
    {
      id: "lore-31",
      title: "Surveyor's note 31",
      text: "Day 3. The cave answers every sound a half-second late. I have stopped humming.",
      depth: 550,
      biome: "Bone Warren",
    },
    {
      id: "lore-32",
      title: "Surveyor's note 32",
      text: "Found crystals growing in a perfect ring. Something arranged them. Something patient.",
      depth: 567,
      biome: "Glowworm Gallery",
    },
    {
      id: "lore-33",
      title: "Surveyor's note 33",
      text: "The bats here navigate by my pings now. We have an arrangement. I think.",
      depth: 584,
      biome: "Salt Maze",
    },
    {
      id: "lore-34",
      title: "Surveyor's note 34",
      text: "Scratched on the wall: DO NOT PING TWICE IN THE SAME PLACE. Underlined. Twice.",
      depth: 601,
      biome: "Root Cellar",
    },
    {
      id: "lore-35",
      title: "Surveyor's note 35",
      text: "The water is warm and tastes of copper and old coins.",
      depth: 618,
      biome: "Mirror Pools",
    },
    {
      id: "lore-36",
      title: "Surveyor's note 36",
      text: "I followed a lantern fish for an hour. It led me in a circle and seemed proud.",
      depth: 635,
      biome: "The Listening Dark",
    },
    {
      id: "lore-37",
      title: "Surveyor's note 37",
      text: "Something down here mimics my ping, slightly flatter. I do not answer it.",
      depth: 652,
      biome: "Dripping Grotto",
    },
    {
      id: "lore-38",
      title: "Surveyor's note 38",
      text: "The crystals chime in chords when struck. The wraiths come to listen, not to hunt. Mostly.",
      depth: 669,
      biome: "Crystal Choir",
    },
    {
      id: "lore-39",
      title: "Surveyor's note 39",
      text: "My grandfather mapped these caves by candle. He left the deep pages blank on purpose.",
      depth: 686,
      biome: "Fungal Deep",
    },
    {
      id: "lore-40",
      title: "Surveyor's note 40",
      text: "Silence is a resource. Spend it like one.",
      depth: 703,
      biome: "Ember Hollow",
    },
    {
      id: "lore-41",
      title: "Surveyor's note 41",
      text: "Day 3. The cave answers every sound a half-second late. I have stopped humming.",
      depth: 720,
      biome: "Frozen Throat",
    },
    {
      id: "lore-42",
      title: "Surveyor's note 42",
      text: "Found crystals growing in a perfect ring. Something arranged them. Something patient.",
      depth: 737,
      biome: "Sunken Cathedral",
    },
    {
      id: "lore-43",
      title: "Surveyor's note 43",
      text: "The bats here navigate by my pings now. We have an arrangement. I think.",
      depth: 754,
      biome: "Bone Warren",
    },
    {
      id: "lore-44",
      title: "Surveyor's note 44",
      text: "Scratched on the wall: DO NOT PING TWICE IN THE SAME PLACE. Underlined. Twice.",
      depth: 771,
      biome: "Glowworm Gallery",
    },
    {
      id: "lore-45",
      title: "Surveyor's note 45",
      text: "The water is warm and tastes of copper and old coins.",
      depth: 788,
      biome: "Salt Maze",
    },
    {
      id: "lore-46",
      title: "Surveyor's note 46",
      text: "I followed a lantern fish for an hour. It led me in a circle and seemed proud.",
      depth: 805,
      biome: "Root Cellar",
    },
    {
      id: "lore-47",
      title: "Surveyor's note 47",
      text: "Something down here mimics my ping, slightly flatter. I do not answer it.",
      depth: 822,
      biome: "Mirror Pools",
    },
    {
      id: "lore-48",
      title: "Surveyor's note 48",
      text: "The crystals chime in chords when struck. The wraiths come to listen, not to hunt. Mostly.",
      depth: 839,
      biome: "The Listening Dark",
    },
    {
      id: "lore-49",
      title: "Surveyor's note 49",
      text: "My grandfather mapped these caves by candle. He left the deep pages blank on purpose.",
      depth: 856,
      biome: "Dripping Grotto",
    },
    {
      id: "lore-50",
      title: "Surveyor's note 50",
      text: "Silence is a resource. Spend it like one.",
      depth: 873,
      biome: "Crystal Choir",
    },
    {
      id: "lore-51",
      title: "Surveyor's note 51",
      text: "Day 3. The cave answers every sound a half-second late. I have stopped humming.",
      depth: 890,
      biome: "Fungal Deep",
    },
    {
      id: "lore-52",
      title: "Surveyor's note 52",
      text: "Found crystals growing in a perfect ring. Something arranged them. Something patient.",
      depth: 907,
      biome: "Ember Hollow",
    },
    {
      id: "lore-53",
      title: "Surveyor's note 53",
      text: "The bats here navigate by my pings now. We have an arrangement. I think.",
      depth: 924,
      biome: "Frozen Throat",
    },
    {
      id: "lore-54",
      title: "Surveyor's note 54",
      text: "Scratched on the wall: DO NOT PING TWICE IN THE SAME PLACE. Underlined. Twice.",
      depth: 941,
      biome: "Sunken Cathedral",
    },
    {
      id: "lore-55",
      title: "Surveyor's note 55",
      text: "The water is warm and tastes of copper and old coins.",
      depth: 958,
      biome: "Bone Warren",
    },
    {
      id: "lore-56",
      title: "Surveyor's note 56",
      text: "I followed a lantern fish for an hour. It led me in a circle and seemed proud.",
      depth: 975,
      biome: "Glowworm Gallery",
    },
    {
      id: "lore-57",
      title: "Surveyor's note 57",
      text: "Something down here mimics my ping, slightly flatter. I do not answer it.",
      depth: 992,
      biome: "Salt Maze",
    },
    {
      id: "lore-58",
      title: "Surveyor's note 58",
      text: "The crystals chime in chords when struck. The wraiths come to listen, not to hunt. Mostly.",
      depth: 1009,
      biome: "Root Cellar",
    },
    {
      id: "lore-59",
      title: "Surveyor's note 59",
      text: "My grandfather mapped these caves by candle. He left the deep pages blank on purpose.",
      depth: 1026,
      biome: "Mirror Pools",
    },
    {
      id: "lore-60",
      title: "Surveyor's note 60",
      text: "Silence is a resource. Spend it like one.",
      depth: 1043,
      biome: "The Listening Dark",
    },
    {
      id: "lore-61",
      title: "Abyssal note 1",
      text: "The deep caves are warm. Something enormous breathes below the survey line.",
      depth: 1100,
      biome: "Dripping Grotto",
    },
    {
      id: "lore-62",
      title: "Abyssal note 2",
      text: "I found my own footprints, three days old, walking the wrong way.",
      depth: 1143,
      biome: "Crystal Choir",
    },
    {
      id: "lore-63",
      title: "Abyssal note 3",
      text: "Crystal growth rings count years like trees. This one is older than the mountain.",
      depth: 1186,
      biome: "Fungal Deep",
    },
    {
      id: "lore-64",
      title: "Abyssal note 4",
      text: "The wraiths gather where the chime is purest. I tune my pings lower now.",
      depth: 1229,
      biome: "Ember Hollow",
    },
    {
      id: "lore-65",
      title: "Abyssal note 5",
      text: "A door of fitted stone, no handle. The keyhole is shaped like an ear.",
      depth: 1272,
      biome: "Frozen Throat",
    },
    {
      id: "lore-66",
      title: "Abyssal note 6",
      text: "The deep caves are warm. Something enormous breathes below the survey line.",
      depth: 1315,
      biome: "Sunken Cathedral",
    },
    {
      id: "lore-67",
      title: "Abyssal note 7",
      text: "I found my own footprints, three days old, walking the wrong way.",
      depth: 1358,
      biome: "Bone Warren",
    },
    {
      id: "lore-68",
      title: "Abyssal note 8",
      text: "Crystal growth rings count years like trees. This one is older than the mountain.",
      depth: 1401,
      biome: "Glowworm Gallery",
    },
    {
      id: "lore-69",
      title: "Abyssal note 9",
      text: "The wraiths gather where the chime is purest. I tune my pings lower now.",
      depth: 1444,
      biome: "Salt Maze",
    },
    {
      id: "lore-70",
      title: "Abyssal note 10",
      text: "A door of fitted stone, no handle. The keyhole is shaped like an ear.",
      depth: 1487,
      biome: "Root Cellar",
    },
    {
      id: "lore-71",
      title: "Abyssal note 11",
      text: "The deep caves are warm. Something enormous breathes below the survey line.",
      depth: 1530,
      biome: "Mirror Pools",
    },
    {
      id: "lore-72",
      title: "Abyssal note 12",
      text: "I found my own footprints, three days old, walking the wrong way.",
      depth: 1573,
      biome: "The Listening Dark",
    },
    {
      id: "lore-73",
      title: "Abyssal note 13",
      text: "Crystal growth rings count years like trees. This one is older than the mountain.",
      depth: 1616,
      biome: "Dripping Grotto",
    },
    {
      id: "lore-74",
      title: "Abyssal note 14",
      text: "The wraiths gather where the chime is purest. I tune my pings lower now.",
      depth: 1659,
      biome: "Crystal Choir",
    },
    {
      id: "lore-75",
      title: "Abyssal note 15",
      text: "A door of fitted stone, no handle. The keyhole is shaped like an ear.",
      depth: 1702,
      biome: "Fungal Deep",
    },
    {
      id: "lore-76",
      title: "Abyssal note 16",
      text: "The deep caves are warm. Something enormous breathes below the survey line.",
      depth: 1745,
      biome: "Ember Hollow",
    },
    {
      id: "lore-77",
      title: "Abyssal note 17",
      text: "I found my own footprints, three days old, walking the wrong way.",
      depth: 1788,
      biome: "Frozen Throat",
    },
    {
      id: "lore-78",
      title: "Abyssal note 18",
      text: "Crystal growth rings count years like trees. This one is older than the mountain.",
      depth: 1831,
      biome: "Sunken Cathedral",
    },
    {
      id: "lore-79",
      title: "Abyssal note 19",
      text: "The wraiths gather where the chime is purest. I tune my pings lower now.",
      depth: 1874,
      biome: "Bone Warren",
    },
    {
      id: "lore-80",
      title: "Abyssal note 20",
      text: "A door of fitted stone, no handle. The keyhole is shaped like an ear.",
      depth: 1917,
      biome: "Glowworm Gallery",
    },
    {
      id: "lore-81",
      title: "Abyssal note 21",
      text: "The deep caves are warm. Something enormous breathes below the survey line.",
      depth: 1960,
      biome: "Salt Maze",
    },
    {
      id: "lore-82",
      title: "Abyssal note 22",
      text: "I found my own footprints, three days old, walking the wrong way.",
      depth: 2003,
      biome: "Root Cellar",
    },
    {
      id: "lore-83",
      title: "Abyssal note 23",
      text: "Crystal growth rings count years like trees. This one is older than the mountain.",
      depth: 2046,
      biome: "Mirror Pools",
    },
    {
      id: "lore-84",
      title: "Abyssal note 24",
      text: "The wraiths gather where the chime is purest. I tune my pings lower now.",
      depth: 2089,
      biome: "The Listening Dark",
    },
    {
      id: "lore-85",
      title: "Abyssal note 25",
      text: "A door of fitted stone, no handle. The keyhole is shaped like an ear.",
      depth: 2132,
      biome: "Dripping Grotto",
    },
    {
      id: "lore-86",
      title: "Abyssal note 26",
      text: "The deep caves are warm. Something enormous breathes below the survey line.",
      depth: 2175,
      biome: "Crystal Choir",
    },
    {
      id: "lore-87",
      title: "Abyssal note 27",
      text: "I found my own footprints, three days old, walking the wrong way.",
      depth: 2218,
      biome: "Fungal Deep",
    },
    {
      id: "lore-88",
      title: "Abyssal note 28",
      text: "Crystal growth rings count years like trees. This one is older than the mountain.",
      depth: 2261,
      biome: "Ember Hollow",
    },
    {
      id: "lore-89",
      title: "Abyssal note 29",
      text: "The wraiths gather where the chime is purest. I tune my pings lower now.",
      depth: 2304,
      biome: "Frozen Throat",
    },
    {
      id: "lore-90",
      title: "Abyssal note 30",
      text: "A door of fitted stone, no handle. The keyhole is shaped like an ear.",
      depth: 2347,
      biome: "Sunken Cathedral",
    },
    {
      id: "lore-91",
      title: "Abyssal note 31",
      text: "The deep caves are warm. Something enormous breathes below the survey line.",
      depth: 2390,
      biome: "Bone Warren",
    },
    {
      id: "lore-92",
      title: "Abyssal note 32",
      text: "I found my own footprints, three days old, walking the wrong way.",
      depth: 2433,
      biome: "Glowworm Gallery",
    },
    {
      id: "lore-93",
      title: "Abyssal note 33",
      text: "Crystal growth rings count years like trees. This one is older than the mountain.",
      depth: 2476,
      biome: "Salt Maze",
    },
    {
      id: "lore-94",
      title: "Abyssal note 34",
      text: "The wraiths gather where the chime is purest. I tune my pings lower now.",
      depth: 2519,
      biome: "Root Cellar",
    },
    {
      id: "lore-95",
      title: "Abyssal note 35",
      text: "A door of fitted stone, no handle. The keyhole is shaped like an ear.",
      depth: 2562,
      biome: "Mirror Pools",
    },
    {
      id: "lore-96",
      title: "Abyssal note 36",
      text: "The deep caves are warm. Something enormous breathes below the survey line.",
      depth: 2605,
      biome: "The Listening Dark",
    },
    {
      id: "lore-97",
      title: "Abyssal note 37",
      text: "I found my own footprints, three days old, walking the wrong way.",
      depth: 2648,
      biome: "Dripping Grotto",
    },
    {
      id: "lore-98",
      title: "Abyssal note 38",
      text: "Crystal growth rings count years like trees. This one is older than the mountain.",
      depth: 2691,
      biome: "Crystal Choir",
    },
    {
      id: "lore-99",
      title: "Abyssal note 39",
      text: "The wraiths gather where the chime is purest. I tune my pings lower now.",
      depth: 2734,
      biome: "Fungal Deep",
    },
    {
      id: "lore-100",
      title: "Abyssal note 40",
      text: "A door of fitted stone, no handle. The keyhole is shaped like an ear.",
      depth: 2777,
      biome: "Ember Hollow",
    },
  ];
    var UPGRADES = [
    {
      id: "ping-amp",
      name: "Ping Amplifier",
      icon: "📡",
      cost: 150,
      desc: "+3 ping radius, slightly louder.",
    },
    {
      id: "soft-ping",
      name: "Soft Ping",
      icon: "🔇",
      cost: 200,
      desc: "Pings attract creatures 40% less.",
    },
    {
      id: "boots",
      name: "Muffled Boots",
      icon: "🥾",
      cost: 120,
      desc: "Move 25% faster, footsteps silent.",
    },
    {
      id: "memory",
      name: "Echo Memory",
      icon: "🧠",
      cost: 180,
      desc: "Revealed map fades half as fast.",
    },
    {
      id: "plating",
      name: "Crystal Plating",
      icon: "🛡️",
      cost: 220,
      desc: "+2 max health.",
    },
    {
      id: "magnet",
      name: "Crystal Magnet",
      icon: "🧲",
      cost: 160,
      desc: "Crystals within 2 tiles fly to you.",
    },
    {
      id: "decoy",
      name: "Decoy Pinger",
      icon: "🎭",
      cost: 240,
      desc: "Throw a decoy that pings elsewhere (Q).",
    },
    {
      id: "lantern",
      name: "Faint Lantern",
      icon: "🏮",
      cost: 300,
      desc: "Permanent small light around you.",
    },
  ];

  var TILE = { WALL: 0, FLOOR: 1, WATER: 2, CRYSTAL: 3, EXIT: 4, DOOR: 5, KEY: 6, SPIKES: 7, MUSHROOM: 8 };
  var TUTORIAL = [
    'The cave is pitch black. Press SPACE (or tap PING) to emit a sonar pulse.',
    'Walls, crystals 💎 and the exit shaft light up, then fade — your minimap remembers them.',
    'Move with WASD / arrow keys, the on-screen pad, or tap a revealed tile to pathfind there.',
    'Creatures hear pings and investigate the spot you pinged from. Ping, then move away quietly.',
    'Collect the required crystals, grab the key if there is a door, then reach the exit.',
    'Longer charge = wider ping but louder. Hold SPACE to charge, release to ping.',
    'Spend crystals between descents on upgrades: soft ping, muffled boots, decoys and more.'
  ];
  var ACHIEVEMENTS = [
    { id: 'ec-first', name: 'First Echo', desc: 'Complete a descent.' },
    { id: 'ec-silent', name: 'Silent Running', desc: 'Finish a level with 5 or fewer pings.' },
    { id: 'ec-rich', name: 'Crystal Baron', desc: 'Hold 500 unspent crystals.' },
    { id: 'ec-deep', name: 'Deep Diver', desc: 'Reach descent 30.' },
    { id: 'ec-untouched', name: 'Untouched', desc: 'Finish a level at full health.' },
    { id: 'ec-lore', name: 'Archivist', desc: 'Read 20 surveyor notes.' }
  ];

  /* ---------------- cave generation (pure, testable) ---------------- */
  function generateCave(seed, w, h, opts) {
    opts = opts || {};
    var rand = C.rng ? C.rng(seed) : Math.random;
    w = w || 48; h = h || 34;
    var grid = new Uint8Array(w * h);
    var i, x, y;
    for (i = 0; i < w * h; i++) grid[i] = rand() < 0.44 ? TILE.WALL : TILE.FLOOR;
    function neighboursWall(cx, cy) {
      var n = 0;
      for (var dy = -1; dy <= 1; dy++) for (var dx = -1; dx <= 1; dx++) {
        var nx = cx + dx, ny = cy + dy;
        if (nx < 0 || ny < 0 || nx >= w || ny >= h) n++;
        else if (grid[ny * w + nx] === TILE.WALL) n++;
      }
      return n;
    }
    for (var iter = 0; iter < 5; iter++) {
      var next = new Uint8Array(w * h);
      for (y = 0; y < h; y++) for (x = 0; x < w; x++) {
        var n = neighboursWall(x, y);
        next[y * w + x] = (grid[y * w + x] === TILE.WALL ? n >= 4 : n >= 5) ? TILE.WALL : TILE.FLOOR;
      }
      grid = next;
    }
    for (x = 0; x < w; x++) { grid[x] = TILE.WALL; grid[(h - 1) * w + x] = TILE.WALL; }
    for (y = 0; y < h; y++) { grid[y * w] = TILE.WALL; grid[y * w + w - 1] = TILE.WALL; }
    /* keep only the largest connected floor region */
    var seen = new Uint8Array(w * h), best = [];
    for (y = 1; y < h - 1; y++) for (x = 1; x < w - 1; x++) {
      if (grid[y * w + x] === TILE.WALL || seen[y * w + x]) continue;
      var region = C.floodFill
        ? C.floodFill(w, h, x, y, function (fx, fy) { return grid[fy * w + fx] !== TILE.WALL; })
        : [[x, y]];
      region.forEach(function (c) { seen[c[1] * w + c[0]] = 1; });
      if (region.length > best.length) best = region;
    }
    var inBest = {};
    best.forEach(function (c) { inBest[c[1] * w + c[0]] = 1; });
    for (i = 0; i < w * h; i++) if (grid[i] !== TILE.WALL && !inBest[i]) grid[i] = TILE.WALL;
    if (!best.length) { /* degenerate fallback: open room */
      for (y = 1; y < h - 1; y++) for (x = 1; x < w - 1; x++) grid[y * w + x] = TILE.FLOOR;
      best = [[2, 2], [w - 3, h - 3]];
    }
    function farCell(fromX, fromY, minDist) {
      var cand = best.filter(function (c) {
        return Math.abs(c[0] - fromX) + Math.abs(c[1] - fromY) >= minDist;
      });
      if (!cand.length) cand = best;
      return cand[(rand() * cand.length) | 0];
    }
    var start = best[(rand() * Math.min(best.length, 40)) | 0];
    /* prefer a start near a corner for a journey across the cave */
    var corners = [[2, 2], [w - 3, 2], [2, h - 3], [w - 3, h - 3]];
    var corner = corners[(rand() * 4) | 0];
    var bestD = 1e9;
    best.forEach(function (c) {
      var d = Math.abs(c[0] - corner[0]) + Math.abs(c[1] - corner[1]);
      if (d < bestD) { bestD = d; start = c; }
    });
    var exit = farCell(start[0], start[1], Math.floor((w + h) / 2));
    grid[exit[1] * w + exit[0]] = TILE.EXIT;
    var crystalCount = opts.crystals || 10;
    var crystals = [];
    for (i = 0; i < crystalCount; i++) {
      var c = farCell(start[0], start[1], 6);
      if (grid[c[1] * w + c[0]] === TILE.FLOOR) {
        grid[c[1] * w + c[0]] = TILE.CRYSTAL;
        crystals.push({ x: c[0], y: c[1] });
      }
    }
    var waterPools = opts.waterPools === undefined ? 3 : opts.waterPools;
    for (i = 0; i < waterPools; i++) {
      var pc = farCell(start[0], start[1], 5);
      var cells = C.floodFill
        ? C.floodFill(w, h, pc[0], pc[1], function (fx, fy) {
            return grid[fy * w + fx] === TILE.FLOOR &&
              Math.abs(fx - pc[0]) + Math.abs(fy - pc[1]) <= 3;
          }, 26)
        : [];
      cells.forEach(function (cc) { if (rand() < 0.8) grid[cc[1] * w + cc[0]] = TILE.WATER; });
    }
    var spikes = opts.spikes || 0;
    for (i = 0; i < spikes; i++) {
      var sc = farCell(start[0], start[1], 8);
      if (grid[sc[1] * w + sc[0]] === TILE.FLOOR) grid[sc[1] * w + sc[0]] = TILE.SPIKES;
    }
    var shrooms = opts.mushrooms === undefined ? 8 : opts.mushrooms;
    for (i = 0; i < shrooms; i++) {
      var mc = best[(rand() * best.length) | 0];
      if (grid[mc[1] * w + mc[0]] === TILE.FLOOR) grid[mc[1] * w + mc[0]] = TILE.MUSHROOM;
    }
    var key = null, door = null;
    if (opts.keys) {
      var kc = farCell(start[0], start[1], 8);
      if (grid[kc[1] * w + kc[0]] === TILE.FLOOR) {
        grid[kc[1] * w + kc[0]] = TILE.KEY;
        key = { x: kc[0], y: kc[1] };
      }
      /* door guards the exit's neighbourhood if a floor cell touches it */
      var dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];
      for (i = 0; i < 4; i++) {
        var dx = exit[0] + dirs[i][0], dy = exit[1] + dirs[i][1];
        if (dx > 0 && dy > 0 && dx < w - 1 && dy < h - 1 && grid[dy * w + dx] === TILE.FLOOR) {
          grid[dy * w + dx] = TILE.DOOR;
          door = { x: dx, y: dy };
          break;
        }
      }
    }
    return {
      w: w, h: h, grid: grid, start: { x: start[0], y: start[1] },
      exit: { x: exit[0], y: exit[1] }, crystals: crystals,
      key: key, door: door, floorCells: best.length, seed: seed
    };
  }
  function tileAt(cave, x, y) {
    if (x < 0 || y < 0 || x >= cave.w || y >= cave.h) return TILE.WALL;
    return cave.grid[y * cave.w + x];
  }
  function isWalkable(cave, x, y, hasKey) {
    var t = tileAt(cave, x, y);
    if (t === TILE.WALL) return false;
    if (t === TILE.DOOR) return !!hasKey;
    return true;
  }
  function lineOfSight(cave, x0, y0, x1, y1) {
    var cells = C.lineCells ? C.lineCells(x0, y0, x1, y1) : [[x1, y1]];
    for (var i = 1; i < cells.length - 1; i++) {
      if (tileAt(cave, cells[i][0], cells[i][1]) === TILE.WALL) return false;
    }
    return true;
  }
  /* Reveal tiles within radius with line-of-sight; writes fade memory 0..1. */
  function pingReveal(cave, memory, px, py, radius) {
    var revealed = 0;
    var r = Math.ceil(radius);
    for (var y = py - r; y <= py + r; y++) {
      for (var x = px - r; x <= px + r; x++) {
        if (x < 0 || y < 0 || x >= cave.w || y >= cave.h) continue;
        var d = Math.sqrt((x - px) * (x - px) + (y - py) * (y - py));
        if (d > radius) continue;
        if (d > 1.5 && !lineOfSight(cave, px, py, x, y)) continue;
        var strength = 1 - d / (radius + 1);
        var i = y * cave.w + x;
        if (strength > memory[i]) { memory[i] = strength; revealed++; }
      }
    }
    return revealed;
  }
  function decayMemory(memory, dt, rate) {
    var f = Math.exp(-dt * (rate || 0.08));
    for (var i = 0; i < memory.length; i++) if (memory[i] > 0) memory[i] *= f;
  }
  function spawnCreatures(cave, level, rand) {
    rand = rand || Math.random;
    var list = [];
    var tier = level ? level.creatureTier : 2;
    var count = level ? level.creatures : 3;
    for (var i = 0; i < count; i++) {
      var sp = SPECIES[Math.min(SPECIES.length - 1, (rand() * (tier + 2)) | 0)];
      var x = 2, y = 2, guard = 200;
      do {
        x = 1 + ((rand() * (cave.w - 2)) | 0);
        y = 1 + ((rand() * (cave.h - 2)) | 0);
        guard--;
      } while (guard > 0 && (!isWalkable(cave, x, y, true) ||
        Math.abs(x - cave.start.x) + Math.abs(y - cave.start.y) < 10));
      list.push({
        species: sp, x: x + 0.5, y: y + 0.5, tx: x, ty: y,
        state: 'patrol', path: null, pathI: 0, wait: rand() * 2,
        health: sp.health, alert: 0, homeX: x, homeY: y
      });
    }
    return list;
  }
  function hearPing(creature, px, py, loudness, biomeMul) {
    var d = Math.sqrt((creature.x - px) * (creature.x - px) + (creature.y - py) * (creature.y - py));
    var range = creature.species.hearing * loudness * (biomeMul || 1);
    if (d <= range) {
      creature.state = creature.species.ai === 'flee' ? 'flee' : 'investigate';
      creature.tx = px; creature.ty = py;
      creature.alert = 1;
      creature.path = null;
      return true;
    }
    return false;
  }
  function creatureStep(cave, creature, player, dt, rand) {
    rand = rand || Math.random;
    var sp = creature.species;
    var dx = player.x - creature.x, dy = player.y - creature.y;
    var distP = Math.sqrt(dx * dx + dy * dy);
    creature.alert = Math.max(0, creature.alert - dt * 0.08);
    if (sp.ai === 'chase' && distP < 6 && lineOfSight(cave, creature.x | 0, creature.y | 0, player.x | 0, player.y | 0)) {
      creature.state = 'chase';
      creature.tx = player.x | 0; creature.ty = player.y | 0;
      creature.path = null;
    }
    if (creature.state === 'patrol') {
      creature.wait -= dt;
      if (creature.wait <= 0) {
        creature.wait = 1 + rand() * 3;
        creature.tx = clamp((creature.homeX + (rand() * 13 - 6)) | 0, 1, cave.w - 2);
        creature.ty = clamp((creature.homeY + (rand() * 13 - 6)) | 0, 1, cave.h - 2);
        creature.path = null;
      }
    }
    if (creature.state === 'flee') {
      creature.tx = clamp((creature.x + (creature.x - player.x) * 2) | 0, 1, cave.w - 2);
      creature.ty = clamp((creature.y + (creature.y - player.y) * 2) | 0, 1, cave.h - 2);
      creature.path = null;
    }
    if (!creature.path) {
      creature.path = C.astar
        ? C.astar(cave.w, cave.h, creature.x | 0, creature.y | 0, creature.tx, creature.ty,
            function (x, y) { return isWalkable(cave, x, y, true); })
        : null;
      creature.pathI = 1;
      if (!creature.path) { creature.state = 'patrol'; creature.wait = 0.5; return distP; }
    }
    if (creature.pathI >= creature.path.length) {
      if (creature.state === 'investigate') { creature.state = 'patrol'; creature.wait = 1.5; }
      creature.path = null;
      return distP;
    }
    var target = creature.path[creature.pathI];
    var tx = target[0] + 0.5, ty = target[1] + 0.5;
    var mx = tx - creature.x, my = ty - creature.y;
    var md = Math.sqrt(mx * mx + my * my);
    var tile = tileAt(cave, creature.x | 0, creature.y | 0);
    var speedMul = tile === TILE.WATER && !sp.canSwim ? 0.45 : 1;
    if (tile === TILE.MUSHROOM) speedMul *= 0.6;
    var step = sp.speed * speedMul * dt * (creature.state === 'chase' ? 1.25 : 1);
    if (md <= step) {
      creature.x = tx; creature.y = ty; creature.pathI++;
    } else {
      creature.x += mx / md * step;
      creature.y += my / md * step;
    }
    return distP;
  }
  function levelScore(level, crystals, pings, seconds, health) {
    var s = crystals * 100 + health * 60;
    s += Math.max(0, (level.parPings - pings) * 25);
    s += Math.max(0, Math.round((level.parSeconds - seconds) * 2));
    return Math.max(10, s);
  }

  WBP.EchoCave = {
    BIOMES: BIOMES, SPECIES: SPECIES, LEVELS: LEVELS, LORE: LORE, UPGRADES: UPGRADES,
    TILE: TILE, TUTORIAL: TUTORIAL, ACHIEVEMENTS: ACHIEVEMENTS,
    generateCave: generateCave, tileAt: tileAt, isWalkable: isWalkable,
    lineOfSight: lineOfSight, pingReveal: pingReveal, decayMemory: decayMemory,
    spawnCreatures: spawnCreatures, hearPing: hearPing, creatureStep: creatureStep,
    levelScore: levelScore
  };

  /* ---------------- app UI ---------------- */
  function openApp(host, ctx) {
    var store = C.makeStore(ctx, 'echo-cave:');
    var shell = C.makeShell(host, { title: 'Echo Cave', icon: '🦇', theme: 'ga-theme-echo', width: 960, height: 640 });
    var canvas = shell.canvas, g2 = shell.ctx2d;
    var disposers = [], particles = new C.ParticlePool(400);
    var owned = store.get('upgrades', {}) || {};
    var bank = store.get('bank', 0) || 0;
    var mode = 'menu', level = null, levelIdx = 0, biome = BIOMES[0];
    var cave = null, memory = null, creatures = [], pings = [];
    var player = { x: 2.5, y: 2.5, health: 5, crystals: 0, hasKey: false, invuln: 0 };
    var keys = {}, pingCount = 0, elapsed = 0, paused = false, finished = false;
    var charge = 0, charging = false, moveTarget = null, movePath = null;
    var decoys = store.get('decoys', 3) || 0;
    var cam = { x: 0, y: 0 };
    function has(id) { return !!owned[id]; }
    function pingRadius() { return (level ? level.pingRadius : 10) + (has('ping-amp') ? 3 : 0); }
    function updateHud() {
      shell.setHud(level
        ? '💎 ' + player.crystals + '/' + level.crystalsNeeded + ' · ❤️ ' + Math.max(0, player.health) +
          ' · 📡 ' + pingCount + ' pings · ⏱ ' + C.fmtTime(elapsed) +
          (player.hasKey ? ' · 🗝️' : '') + ' · 🏦 ' + bank
        : '🏦 ' + bank + ' crystals · ⭐ ' + store.totalStars());
    }
    function startLevel(i) {
      levelIdx = i; level = LEVELS[i];
      biome = BIOMES.filter(function (b) { return b.name === level.biome; })[0] || BIOMES[0];
      cave = generateCave(level.seed, level.width, level.height, {
        crystals: level.crystalsNeeded + 6, keys: level.keys,
        spikes: Math.floor(i / 6), waterPools: 2 + (i % 3)
      });
      memory = new Float32Array(cave.w * cave.h);
      var rand = C.rng(level.seed ^ 0x9e37);
      creatures = spawnCreatures(cave, level, rand);
      player = {
        x: cave.start.x + 0.5, y: cave.start.y + 0.5,
        health: level.health + (has('plating') ? 2 : 0),
        crystals: 0, hasKey: false, invuln: 0
      };
      pingCount = 0; elapsed = 0; finished = false; paused = false;
      pings = []; movePath = null; mode = 'play';
      shell.hideOverlay(); buildSide(); updateHud();
      shell.toast(level.name + ' — ' + level.briefing);
      doPing(0.55);
    }
    function doPing(power, atX, atY) {
      if (!cave || finished) return;
      var px = atX === undefined ? player.x : atX;
      var py = atY === undefined ? player.y : atY;
      var radius = pingRadius() * (0.45 + power * 0.9) * biome.pingMul;
      pingReveal(cave, memory, px | 0, py | 0, radius);
      pings.push({ x: px, y: py, r: 0, max: radius, a: 1 });
      if (atX === undefined) pingCount++;
      C.audio.sfx('ping');
      setTimeout(function () { C.audio.sfx('echo'); }, 220);
      var loud = (0.5 + power) * (has('soft-ping') ? 0.6 : 1);
      var heard = 0;
      creatures.forEach(function (cr) {
        if (hearPing(cr, px | 0, py | 0, loud, biome.hearingMul)) heard++;
      });
      if (heard) shell.toast('👂 ' + heard + ' creature' + (heard > 1 ? 's' : '') + ' heard that…');
      updateHud();
    }
    function finish(won) {
      if (finished) return;
      finished = true;
      var score = won ? levelScore(level, player.crystals, pingCount, elapsed, player.health) : player.crystals * 40;
      var stars = won ? C.starRating(score, level.stars) : 0;
      if (won) {
        bank += player.crystals + level.reward / 10 | 0;
        store.set('bank', bank);
        store.setStars(level.id, stars);
        store.unlockTo(levelIdx + 2);
        store.recordBest('score', score);
        C.audio.sfx('win');
        particles.burst(canvas.width / 2, 220, 80, { color: ['#7bf1a8', '#a8dcf5', '#ffd23f'], speed: 200, shape: 'star' });
      } else C.audio.sfx('lose');
      var lore = LORE[levelIdx % LORE.length];
      shell.showOverlay(function (card) {
        var col = shell.menuCard(card, won ? '🌅 You reached the surface!' : '🕳️ The cave keeps you…',
          'Score ' + score + ' · 💎 ' + player.crystals + ' · 📡 ' + pingCount + ' pings · ' +
          '★'.repeat(stars) + '☆'.repeat(3 - stars));
        card.appendChild(C.el('p', 'ga-lore', '📜 ' + lore.title + ': ' + lore.text));
        if (won && levelIdx + 1 < LEVELS.length) {
          col.appendChild(C.button('⬇ Descend deeper', function () { startLevel(levelIdx + 1); }, 'ga-btn-primary'));
        }
        col.appendChild(C.button('↻ Retry descent', function () { startLevel(levelIdx); }));
        col.appendChild(C.button('🛒 Upgrades (' + bank + ' 💎)', showShop));
        col.appendChild(C.button('🗺 Descent map', showLevels));
        col.appendChild(C.button('🏠 Menu', showMenu));
      });
    }
    function showShop() {
      shell.showOverlay(function (card) {
        card.appendChild(C.el('h2', 'ga-card-title', '🛒 Surveyor Upgrades'));
        card.appendChild(C.el('p', 'ga-card-sub', 'Bank: ' + bank + ' 💎'));
        var list = C.el('div', 'ga-shop');
        UPGRADES.forEach(function (u) {
          var row = C.el('div', 'ga-shop-row');
          row.appendChild(C.el('span', '', u.icon + ' <b>' + u.name + '</b> — ' + u.desc));
          if (owned[u.id]) row.appendChild(C.el('span', 'ga-owned', 'Owned'));
          else {
            row.appendChild(C.button(u.cost + ' 💎', function () {
              if (bank >= u.cost) {
                bank -= u.cost; owned[u.id] = 1;
                store.set('bank', bank); store.set('upgrades', owned);
                C.audio.sfx('unlock'); showShop(); updateHud();
              } else shell.toast('Not enough crystals');
            }));
          }
          list.appendChild(row);
        });
        card.appendChild(list);
        var col = C.el('div', 'ga-menu-col');
        col.appendChild(C.button('← Back', showMenu));
        card.appendChild(col);
      });
    }
    function showLevels() {
      shell.showOverlay(function (card) {
        card.appendChild(C.el('h2', 'ga-card-title', 'Descents'));
        card.appendChild(C.el('p', 'ga-card-sub', LEVELS.length + ' caves · ⭐ ' + store.totalStars()));
        shell.levelGrid(card, LEVELS, store.unlocked(), store.stars(), startLevel);
        var col = C.el('div', 'ga-menu-col');
        col.appendChild(C.button('← Back', showMenu));
        card.appendChild(col);
      });
    }
    function showMenu() {
      mode = 'menu';
      shell.showOverlay(function (card) {
        var col = shell.menuCard(card, '🦇 Echo Cave',
          'Sonar-only exploration. Ping to see — but everything down there hears you.');
        col.appendChild(C.button('⬇ Continue — descent ' + Math.min(store.unlocked(), LEVELS.length), function () {
          startLevel(Math.min(store.unlocked() - 1, LEVELS.length - 1));
        }, 'ga-btn-primary'));
        col.appendChild(C.button('🗺 Descent map', showLevels));
        col.appendChild(C.button('🛒 Upgrades (' + bank + ' 💎)', showShop));
        col.appendChild(C.button('❓ How to play', function () {
          shell.showOverlay(function (c2) { shell.tutorialCard(c2, 'How to play', TUTORIAL, showMenu); });
        }));
        col.appendChild(C.toggle('Sound', !C.audio.muted, function (v) { C.audio.setMuted(!v); }));
      });
      updateHud();
    }
    function buildSide() {
      shell.side.innerHTML = '';
      shell.side.appendChild(C.el('div', 'ga-side-title', biome.icon + ' ' + biome.name));
      shell.side.appendChild(C.el('div', 'ga-info', biome.description));
      if (level) shell.side.appendChild(C.el('div', 'ga-info', '💡 ' + level.hint));
      var pingBtn = C.button('📡 PING', function () { doPing(0.7); }, 'ga-btn-primary ga-big-btn');
      shell.side.appendChild(pingBtn);
      shell.side.appendChild(C.el('div', 'ga-hint', 'Hold SPACE to charge a wider, louder ping.'));
      if (has('decoy')) {
        shell.side.appendChild(C.button('🎭 Decoy ping (' + decoys + ')', throwDecoy));
      }
      var pad = C.el('div', 'ga-dpad');
      [['', '⬆', ''], ['⬅', '⬇', '➡']].forEach(function (row) {
        var r = C.el('div', 'ga-dpad-row');
        row.forEach(function (label) {
          if (!label) { r.appendChild(C.el('span', 'ga-dpad-gap')); return; }
          var b = C.button(label, function () {}, 'ga-dpad-btn');
          var key = label === '⬆' ? 'arrowup' : label === '⬇' ? 'arrowdown' : label === '⬅' ? 'arrowleft' : 'arrowright';
          b.addEventListener('pointerdown', function () { keys[key] = true; });
          b.addEventListener('pointerup', function () { keys[key] = false; });
          b.addEventListener('pointerleave', function () { keys[key] = false; });
          r.appendChild(b);
        });
        pad.appendChild(r);
      });
      shell.side.appendChild(pad);
      var mini = document.createElement('canvas');
      mini.width = 176; mini.height = 128;
      mini.className = 'ga-minimap';
      shell.side.appendChild(C.el('div', 'ga-side-title', 'Echo memory'));
      shell.side.appendChild(mini);
      shell.minimap = mini;
    }
    function throwDecoy() {
      if (!has('decoy') || decoys <= 0 || !cave) return;
      decoys--; store.set('decoys', decoys);
      var a = Math.random() * Math.PI * 2;
      var dx = clamp((player.x + Math.cos(a) * 8) | 0, 1, cave.w - 2);
      var dy = clamp((player.y + Math.sin(a) * 8) | 0, 1, cave.h - 2);
      shell.toast('🎭 Decoy pinging over there…');
      doPing(0.9, dx, dy);
      buildSide();
    }
    shell.topBtns.appendChild(C.button('⏸', function () { paused = !paused; }, 'ga-icon-btn'));
    shell.topBtns.appendChild(C.button('🏠', showMenu, 'ga-icon-btn'));
    if (ctx && ctx.close) shell.topBtns.appendChild(C.button('✕', function () { ctx.close(); }, 'ga-icon-btn'));
    shell.bottom.appendChild(C.el('span', 'ga-hint',
      'Move WASD/arrows/tap · Hold SPACE charge ping · Q decoy · Esc menu'));
    C.bindPointer(canvas, {
      down: function (p) {
        if (mode !== 'play' || !cave) return;
        var tile = screenToTile(p);
        if (tile && isWalkable(cave, tile.x, tile.y, player.hasKey) &&
            memory[tile.y * cave.w + tile.x] > 0.05) {
          movePath = C.astar(cave.w, cave.h, player.x | 0, player.y | 0, tile.x, tile.y,
            function (x, y) { return isWalkable(cave, x, y, player.hasKey); });
          moveTarget = tile;
        } else doPing(0.6);
      }
    }, disposers);
    var TILE_PX = 26;
    function screenToTile(p) {
      if (!cave) return null;
      return {
        x: Math.floor(p.x / TILE_PX + cam.x),
        y: Math.floor(p.y / TILE_PX + cam.y)
      };
    }
    C.bindKeys({
      down: function (ev) {
        keys[ev.key.toLowerCase()] = true;
        if (ev.key === ' ' && mode === 'play' && !charging) { charging = true; charge = 0; ev.preventDefault(); }
        if (ev.key.toLowerCase() === 'q') throwDecoy();
        if (ev.key === 'Escape') showMenu();
        if (ev.key.toLowerCase() === 'p') paused = !paused;
      },
      up: function (ev) {
        keys[ev.key.toLowerCase()] = false;
        if (ev.key === ' ' && charging) {
          charging = false;
          doPing(clamp(charge, 0.15, 1));
        }
      }
    }, disposers);
    function tryMove(dx, dy, dt) {
      var speed = 4.6 * (has('boots') ? 1.25 : 1);
      var tile = tileAt(cave, player.x | 0, player.y | 0);
      if (tile === TILE.WATER) speed *= 0.55;
      if (tile === TILE.MUSHROOM) speed *= 0.8;
      var nx = player.x + dx * speed * dt;
      var ny = player.y + dy * speed * dt;
      if (isWalkable(cave, Math.floor(nx + Math.sign(dx) * 0.3), player.y | 0, player.hasKey)) player.x = nx;
      if (isWalkable(cave, player.x | 0, Math.floor(ny + Math.sign(dy) * 0.3), player.hasKey)) player.y = ny;
    }
    function update(dt) {
      if (mode !== 'play' || paused || finished || !cave) return;
      elapsed += dt;
      if (charging) charge = clamp(charge + dt * 0.9, 0, 1);
      var dx = 0, dy = 0;
      if (keys.w || keys.arrowup) dy -= 1;
      if (keys.s || keys.arrowdown) dy += 1;
      if (keys.a || keys.arrowleft) dx -= 1;
      if (keys.d || keys.arrowright) dx += 1;
      if (dx || dy) {
        var m = Math.sqrt(dx * dx + dy * dy);
        tryMove(dx / m, dy / m, dt);
        movePath = null;
      } else if (movePath && movePath.length > 1) {
        var t = movePath[1];
        var tx = t[0] + 0.5 - player.x, ty = t[1] + 0.5 - player.y;
        var d = Math.sqrt(tx * tx + ty * ty);
        if (d < 0.12) movePath.shift();
        else tryMove(tx / d, ty / d, dt);
      }
      decayMemory(memory, dt, has('memory') ? 0.035 : 0.07);
      /* faint personal glow */
      pingReveal(cave, memory, player.x | 0, player.y | 0, has('lantern') ? 3.2 : 1.6);
      var pt = tileAt(cave, player.x | 0, player.y | 0);
      var pi = (player.y | 0) * cave.w + (player.x | 0);
      if (pt === TILE.CRYSTAL) {
        cave.grid[pi] = TILE.FLOOR;
        player.crystals++;
        C.audio.sfx('coin');
        particles.burst(canvas.width / 2, canvas.height / 2, 14, { color: '#a8dcf5', speed: 120 });
        shell.toast('💎 ' + player.crystals + '/' + level.crystalsNeeded);
        updateHud();
      }
      if (has('magnet')) {
        for (var my = -2; my <= 2; my++) for (var mx = -2; mx <= 2; mx++) {
          var gx = (player.x | 0) + mx, gy = (player.y | 0) + my;
          if (tileAt(cave, gx, gy) === TILE.CRYSTAL) {
            cave.grid[gy * cave.w + gx] = TILE.FLOOR;
            player.crystals++; C.audio.sfx('coin'); updateHud();
          }
        }
      }
      if (pt === TILE.KEY) {
        cave.grid[pi] = TILE.FLOOR;
        player.hasKey = true;
        C.audio.sfx('unlock');
        shell.toast('🗝️ Got the key!');
        updateHud();
      }
      if (pt === TILE.SPIKES && player.invuln <= 0) hurt(1, 'Spikes!');
      if (pt === TILE.EXIT) {
        if (player.crystals >= level.crystalsNeeded) finish(true);
        else if (!player.exitWarned) {
          player.exitWarned = true;
          shell.toast('Need ' + (level.crystalsNeeded - player.crystals) + ' more 💎 before leaving');
          setTimeout(function () { player.exitWarned = false; }, 3000);
        }
      }
      player.invuln = Math.max(0, player.invuln - dt);
      creatures.forEach(function (cr) {
        var d = creatureStep(cave, cr, player, dt);
        if (d < 0.7 && cr.species.ai !== 'flee' && player.invuln <= 0) {
          hurt(cr.species.damage, cr.species.icon + ' ' + cr.species.name + ' got you!');
          cr.state = 'patrol'; cr.path = null;
        }
        if (cr.species.name === 'Lantern Fish') {
          pingReveal(cave, memory, cr.x | 0, cr.y | 0, 3);
        }
      });
      for (var i = pings.length - 1; i >= 0; i--) {
        pings[i].r += dt * 16;
        pings[i].a = 1 - pings[i].r / pings[i].max;
        if (pings[i].r >= pings[i].max) pings.splice(i, 1);
      }
    }
    function hurt(dmg, msg) {
      player.health -= dmg;
      player.invuln = 1.2;
      C.audio.sfx('hurt');
      shell.toast('💥 ' + msg + ' ❤️ ' + Math.max(0, player.health));
      particles.burst(canvas.width / 2, canvas.height / 2, 22, { color: '#ff5252', speed: 160 });
      updateHud();
      if (player.health <= 0) finish(false);
    }
    function render() {
      g2.fillStyle = '#04050a';
      g2.fillRect(0, 0, canvas.width, canvas.height);
      if (!cave) {
        /* menu backdrop: drifting sonar rings */
        var t = Date.now() / 1000;
        for (var i = 0; i < 5; i++) {
          var r = ((t * 60 + i * 90) % 460);
          g2.strokeStyle = 'rgba(90,200,230,' + (0.35 * (1 - r / 460)) + ')';
          g2.lineWidth = 2;
          g2.beginPath(); g2.arc(canvas.width / 2, canvas.height / 2, r, 0, Math.PI * 2); g2.stroke();
        }
        C.drawText(g2, '🦇', canvas.width / 2, canvas.height / 2 + 24, { size: 72, align: 'center' });
        return;
      }
      cam.x = clamp(player.x - canvas.width / TILE_PX / 2, 0, Math.max(0, cave.w - canvas.width / TILE_PX));
      cam.y = clamp(player.y - canvas.height / TILE_PX / 2, 0, Math.max(0, cave.h - canvas.height / TILE_PX));
      var x0 = Math.floor(cam.x), y0 = Math.floor(cam.y);
      var x1 = Math.min(cave.w, x0 + Math.ceil(canvas.width / TILE_PX) + 1);
      var y1 = Math.min(cave.h, y0 + Math.ceil(canvas.height / TILE_PX) + 1);
      for (var y = y0; y < y1; y++) {
        for (var x = x0; x < x1; x++) {
          var m = memory[y * cave.w + x];
          if (m <= 0.02) continue;
          var t2 = tileAt(cave, x, y);
          var sx = (x - cam.x) * TILE_PX, sy = (y - cam.y) * TILE_PX;
          var a = clamp(m, 0, 1);
          if (t2 === TILE.WALL) {
            g2.fillStyle = C.lerpColor('#04050a', biome.wallColor, a);
            g2.fillRect(sx, sy, TILE_PX, TILE_PX);
            g2.fillStyle = 'rgba(255,255,255,' + a * 0.12 + ')';
            g2.fillRect(sx, sy, TILE_PX, 3);
          } else {
            g2.fillStyle = C.lerpColor('#04050a', biome.floorColor, a * 0.55);
            g2.fillRect(sx, sy, TILE_PX, TILE_PX);
            g2.globalAlpha = a;
            if (t2 === TILE.WATER) {
              g2.fillStyle = 'rgba(60,150,255,.55)';
              g2.fillRect(sx, sy + 4 + Math.sin(Date.now() / 400 + x) * 2, TILE_PX, TILE_PX - 6);
            } else if (t2 === TILE.CRYSTAL) {
              C.drawText(g2, '💎', sx + TILE_PX / 2, sy + TILE_PX - 5, { size: 17, align: 'center' });
            } else if (t2 === TILE.EXIT) {
              g2.fillStyle = 'rgba(123,241,168,.35)';
              g2.fillRect(sx, sy, TILE_PX, TILE_PX);
              C.drawText(g2, '🪜', sx + TILE_PX / 2, sy + TILE_PX - 4, { size: 19, align: 'center' });
            } else if (t2 === TILE.DOOR) {
              C.drawText(g2, '🚪', sx + TILE_PX / 2, sy + TILE_PX - 4, { size: 19, align: 'center' });
            } else if (t2 === TILE.KEY) {
              C.drawText(g2, '🗝️', sx + TILE_PX / 2, sy + TILE_PX - 5, { size: 16, align: 'center' });
            } else if (t2 === TILE.SPIKES) {
              C.drawText(g2, '🔺', sx + TILE_PX / 2, sy + TILE_PX - 5, { size: 14, align: 'center' });
            } else if (t2 === TILE.MUSHROOM) {
              C.drawText(g2, '🍄', sx + TILE_PX / 2, sy + TILE_PX - 5, { size: 15, align: 'center' });
            }
            g2.globalAlpha = 1;
          }
        }
      }
      creatures.forEach(function (cr) {
        var m = memory[(cr.y | 0) * cave.w + (cr.x | 0)];
        var d = Math.sqrt((cr.x - player.x) * (cr.x - player.x) + (cr.y - player.y) * (cr.y - player.y));
        if (m <= 0.05 && d > 2.2) return;
        var sx = (cr.x - cam.x) * TILE_PX, sy = (cr.y - cam.y) * TILE_PX;
        g2.globalAlpha = clamp(Math.max(m, d < 2.2 ? 0.9 : 0), 0, 1);
        C.drawText(g2, cr.species.icon, sx, sy + 8, { size: 22, align: 'center' });
        if (cr.alert > 0.4) C.drawText(g2, '!', sx + 12, sy - 8, { size: 16, bold: true, color: '#ffd23f' });
        g2.globalAlpha = 1;
      });
      pings.forEach(function (p) {
        g2.strokeStyle = 'rgba(120,220,255,' + clamp(p.a, 0, 1) * 0.8 + ')';
        g2.lineWidth = 2.5;
        g2.beginPath();
        g2.arc((p.x - cam.x) * TILE_PX, (p.y - cam.y) * TILE_PX, p.r * TILE_PX, 0, Math.PI * 2);
        g2.stroke();
      });
      var px = (player.x - cam.x) * TILE_PX, py = (player.y - cam.y) * TILE_PX;
      if (!(player.invuln > 0 && Math.floor(Date.now() / 120) % 2)) {
        var grad = g2.createRadialGradient(px, py, 4, px, py, TILE_PX * 2.4);
        grad.addColorStop(0, 'rgba(160,230,255,.35)');
        grad.addColorStop(1, 'rgba(160,230,255,0)');
        g2.fillStyle = grad;
        g2.fillRect(px - TILE_PX * 2.4, py - TILE_PX * 2.4, TILE_PX * 4.8, TILE_PX * 4.8);
        C.drawText(g2, '🧑‍🚀', px, py + 9, { size: 24, align: 'center' });
      }
      if (charging) {
        C.progressBar(g2, px - 34, py - 34, 68, 9, charge, charge > 0.75 ? '#ff8c42' : '#7dd7ff');
        C.drawText(g2, charge > 0.75 ? 'LOUD!' : 'charging…', px, py - 40,
          { size: 12, align: 'center', color: '#cfefff' });
      }
      particles.draw(g2);
      drawMinimap();
      if (paused) {
        g2.fillStyle = 'rgba(0,0,0,.5)';
        g2.fillRect(0, 0, canvas.width, canvas.height);
        C.drawText(g2, '⏸ Paused', canvas.width / 2, canvas.height / 2, { size: 32, bold: true, align: 'center' });
      }
    }
    function drawMinimap() {
      var mini = shell.minimap;
      if (!mini || !cave) return;
      var mctx = mini.getContext('2d');
      var sx = mini.width / cave.w, sy = mini.height / cave.h;
      mctx.fillStyle = '#04050a';
      mctx.fillRect(0, 0, mini.width, mini.height);
      for (var y = 0; y < cave.h; y++) for (var x = 0; x < cave.w; x++) {
        var m = memory[y * cave.w + x];
        if (m <= 0.03) continue;
        var t = tileAt(cave, x, y);
        mctx.fillStyle = t === TILE.WALL ? 'rgba(120,140,180,' + m + ')'
          : t === TILE.CRYSTAL ? '#a8dcf5'
          : t === TILE.EXIT ? '#7bf1a8'
          : 'rgba(70,90,120,' + m * 0.7 + ')';
        mctx.fillRect(x * sx, y * sy, Math.ceil(sx), Math.ceil(sy));
      }
      mctx.fillStyle = '#ffd23f';
      mctx.fillRect(player.x * sx - 2, player.y * sy - 2, 4, 4);
    }
    var hudTimer = 0;
    var loop = C.rafLoop(function (dt) {
      update(dt);
      particles.update(dt);
      render();
      hudTimer += dt;
      if (hudTimer > 0.3) { hudTimer = 0; updateHud(); }
    });
    buildSide();
    showMenu();
    return function cleanup() {
      loop.stop();
      disposers.forEach(function (d) { d(); });
      particles.clear();
    };
  }
  if (typeof WBP.registerApp === 'function') {
    WBP.registerApp({ id: 'echo-cave', name: 'Echo Cave', icon: '🦇', category: 'games', open: openApp });
  }
})(typeof window !== 'undefined' ? window : globalThis);

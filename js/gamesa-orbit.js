/* Orbit Weaver — n-body gravity. Copyright (c) WhiskyBoss, All Rights Reserved. */
(function (g) {
  'use strict';
  g.WBP = g.WBP || {};
  var WBP = g.WBP;
  /* lazy core lookup: safe under any script load order */
  var C = (typeof Proxy !== 'undefined')
    ? new Proxy({}, { get: function (t, k) { return (WBP.GamesaCore || {})[k]; } })
    : (WBP.GamesaCore || {});
  var clamp = C.clamp || function (v, a, b) { return v < a ? a : (v > b ? b : v); };

    var STAR_CLASSES = [
    {
      id: "star-0",
      name: "Red Dwarf",
      spectralClass: "M",
      color: "#ff6a4d",
      massMul: 0.5,
      tempK: 3200,
      description: "Cool, dim, patient. Habitable zone hugs close.",
      luminosity: 0.09,
      habitableInner: 45.0,
      habitableOuter: 85.0,
    },
    {
      id: "star-1",
      name: "Orange Dwarf",
      spectralClass: "K",
      color: "#ffa04d",
      massMul: 0.8,
      tempK: 4400,
      description: "Steady light for billions of years.",
      luminosity: 0.46,
      habitableInner: 72.0,
      habitableOuter: 136.0,
    },
    {
      id: "star-2",
      name: "Sun-like",
      spectralClass: "G",
      color: "#ffd23f",
      massMul: 1.0,
      tempK: 5800,
      description: "Familiar warmth. Planets feel at home.",
      luminosity: 1.0,
      habitableInner: 90.0,
      habitableOuter: 170.0,
    },
    {
      id: "star-3",
      name: "Yellow-White",
      spectralClass: "F",
      color: "#fff3b0",
      massMul: 1.3,
      tempK: 7000,
      description: "Brighter and a little impatient.",
      luminosity: 2.5,
      habitableInner: 117.0,
      habitableOuter: 221.0,
    },
    {
      id: "star-4",
      name: "White Star",
      spectralClass: "A",
      color: "#eaf2ff",
      massMul: 1.8,
      tempK: 9000,
      description: "Fierce light, short temper.",
      luminosity: 7.82,
      habitableInner: 162.0,
      habitableOuter: 306.0,
    },
    {
      id: "star-5",
      name: "Blue Giant",
      spectralClass: "B",
      color: "#8ab6ff",
      massMul: 3.2,
      tempK: 16000,
      description: "Enormous gravity well. Orbits are fast.",
      luminosity: 58.62,
      habitableInner: 288.0,
      habitableOuter: 544.0,
    },
    {
      id: "star-6",
      name: "Neutron Star",
      spectralClass: "NS",
      color: "#c9d6ff",
      massMul: 2.6,
      tempK: 600000,
      description: "A city-sized star with a mountain's ego.",
      luminosity: 28.34,
      habitableInner: 234.0,
      habitableOuter: 442.0,
    },
    {
      id: "star-7",
      name: "White Dwarf",
      spectralClass: "WD",
      color: "#f2f6ff",
      massMul: 1.1,
      tempK: 12000,
      description: "The ember of a dead sun.",
      luminosity: 1.4,
      habitableInner: 99.0,
      habitableOuter: 187.0,
    },
    {
      id: "star-8",
      name: "Red Giant",
      spectralClass: "RG",
      color: "#ff8c5a",
      massMul: 1.6,
      tempK: 3800,
      description: "Swollen and hungry; keep planets far.",
      luminosity: 5.18,
      habitableInner: 144.0,
      habitableOuter: 272.0,
    },
    {
      id: "star-9",
      name: "Binary Pair",
      spectralClass: "BIN",
      color: "#ffe08a",
      massMul: 1.7,
      tempK: 5600,
      description: "Two stars dancing. Orbits get weird — beautifully.",
      luminosity: 6.41,
      habitableInner: 153.0,
      habitableOuter: 289.0,
    },
  ];
    var PLANET_TYPES = [
    {
      id: "planet-0",
      name: "Rocky",
      icon: "🪨",
      color: "#b08968",
      massMul: 1.0,
      habitability: 0.3,
      description: "Dense little world of stone and iron.",
      radius: 9.0,
      density: 5.5,
    },
    {
      id: "planet-1",
      name: "Ocean",
      icon: "🌊",
      color: "#3f96ff",
      massMul: 0.9,
      habitability: 0.9,
      description: "One endless sea under thin cloud.",
      radius: 8.7,
      density: 6.11,
    },
    {
      id: "planet-2",
      name: "Desert",
      icon: "🏜️",
      color: "#e6ccb2",
      massMul: 0.8,
      habitability: 0.4,
      description: "Dunes, canyons and patient geology.",
      radius: 8.4,
      density: 6.88,
    },
    {
      id: "planet-3",
      name: "Ice",
      icon: "🧊",
      color: "#c9ecfc",
      massMul: 0.7,
      habitability: 0.35,
      description: "Frozen shell over a hidden ocean.",
      radius: 8.1,
      density: 7.86,
    },
    {
      id: "planet-4",
      name: "Gas Giant",
      icon: "🪐",
      color: "#e0b184",
      massMul: 6.0,
      habitability: 0.1,
      description: "A banded giant; its moons steal the show.",
      radius: 24.0,
      density: 0.92,
    },
    {
      id: "planet-5",
      name: "Lava",
      icon: "🌋",
      color: "#ff6a3d",
      massMul: 1.2,
      habitability: 0.05,
      description: "Surface of cooling magma seas.",
      radius: 9.6,
      density: 4.58,
    },
    {
      id: "planet-6",
      name: "Forest",
      icon: "🌲",
      color: "#4caf7d",
      massMul: 1.0,
      habitability: 0.95,
      description: "Green from pole to pole.",
      radius: 9.0,
      density: 5.5,
    },
    {
      id: "planet-7",
      name: "Crystal",
      icon: "💎",
      color: "#a8dcf5",
      massMul: 1.4,
      habitability: 0.2,
      description: "Silicate spires that sing in solar wind.",
      radius: 10.2,
      density: 3.93,
    },
    {
      id: "planet-8",
      name: "Iron",
      icon: "🔩",
      color: "#8f9aa8",
      massMul: 1.8,
      habitability: 0.15,
      description: "A stripped planetary core.",
      radius: 11.4,
      density: 3.06,
    },
    {
      id: "planet-9",
      name: "Carbon",
      icon: "⬛",
      color: "#4a4a55",
      massMul: 1.1,
      habitability: 0.25,
      description: "Diamond rain over graphite plains.",
      radius: 9.3,
      density: 5.0,
    },
    {
      id: "planet-10",
      name: "Cloud",
      icon: "☁️",
      color: "#f2e3c6",
      massMul: 2.5,
      habitability: 0.3,
      description: "Thick golden atmosphere, no visible surface.",
      radius: 13.5,
      density: 2.2,
    },
    {
      id: "planet-11",
      name: "Ringed",
      icon: "💍",
      color: "#d9c7a7",
      massMul: 3.5,
      habitability: 0.2,
      description: "Rings of ice and ancient moon debris.",
      radius: 16.5,
      density: 1.57,
    },
    {
      id: "planet-12",
      name: "Moonlet",
      icon: "🌙",
      color: "#c9c9c9",
      massMul: 0.25,
      habitability: 0.1,
      description: "Small companion world; loves orbiting planets.",
      radius: 6.75,
      density: 22.0,
    },
    {
      id: "planet-13",
      name: "Comet",
      icon: "☄️",
      color: "#bfe8ff",
      massMul: 0.15,
      habitability: 0.05,
      description: "Icy wanderer on a long ellipse.",
      radius: 6.45,
      density: 36.67,
    },
    {
      id: "planet-14",
      name: "Asteroid",
      icon: "☄️",
      color: "#9a8a7a",
      massMul: 0.1,
      habitability: 0.0,
      description: "Rubble with ambitions.",
      radius: 6.3,
      density: 55.0,
    },
    {
      id: "planet-15",
      name: "Habitable",
      icon: "🌍",
      color: "#57b8e8",
      massMul: 1.0,
      habitability: 1.0,
      description: "Blue, green, and just right.",
      radius: 9.0,
      density: 5.5,
    },
  ];
    var LEVELS = [
    {
      id: "ow-1",
      name: "First Orbit",
      star: "Red Dwarf",
      goalType: "stable",
      bodies: [
        {
          type: "star",
          starClass: "M",
          x: 0,
          y: 0,
          mass: 4500,
          radius: 19,
        },
      ],
      launches: 3,
      stableSeconds: 10,
      targetOrbits: 1,
      periodMin: 88,
      periodMax: 300,
      briefing: "Launch a planet into an orbit that stays stable — no crashing, no escaping.",
      hint: "Drag to aim: longer arrow = faster launch. Tangential launches orbit best.",
      stars: [300, 600, 1000],
      reward: 70,
    },
    {
      id: "ow-2",
      name: "Goldilocks",
      star: "Orange Dwarf",
      goalType: "habitable",
      bodies: [
        {
          type: "star",
          starClass: "K",
          x: 0,
          y: 0,
          mass: 7200,
          radius: 20,
        },
      ],
      launches: 3,
      stableSeconds: 10,
      targetOrbits: 1,
      periodMin: 88,
      periodMax: 304,
      briefing: "Park a planet inside the green habitable zone and keep it there.",
      hint: "The dotted line previews your trajectory — trust it.",
      stars: [300, 600, 1000],
      reward: 79,
    },
    {
      id: "ow-3",
      name: "Twin Dance",
      star: "Sun-like",
      goalType: "period",
      bodies: [
        {
          type: "star",
          starClass: "G",
          x: 0,
          y: 0,
          mass: 9000,
          radius: 22,
        },
      ],
      launches: 3,
      stableSeconds: 10,
      targetOrbits: 1,
      periodMin: 88,
      periodMax: 308,
      briefing: "Achieve an orbital period inside the target window.",
      hint: "Circular orbit speed falls with distance: far planets drift slowly.",
      stars: [300, 600, 1000],
      reward: 88,
    },
    {
      id: "ow-4",
      name: "Slingshot Alley",
      star: "Yellow-White",
      goalType: "multi",
      bodies: [
        {
          type: "star",
          starClass: "F",
          x: 0,
          y: 0,
          mass: 11700,
          radius: 23,
        },
        {
          type: "planet",
          planetType: "Gas Giant",
          x: 210,
          y: 0,
          mass: 900,
          radius: 13,
          vx: 0,
          vy: 6.4,
        },
      ],
      launches: 3,
      stableSeconds: 10,
      targetOrbits: 1,
      periodMin: 94,
      periodMax: 312,
      briefing: "Weave several stable orbits at once without collisions.",
      hint: "Too fast escapes, too slow falls in. Feather the drag.",
      stars: [300, 600, 1000],
      reward: 97,
    },
    {
      id: "ow-5",
      name: "The Shepherd",
      star: "White Star",
      goalType: "slingshot",
      bodies: [
        {
          type: "star",
          starClass: "A",
          x: 0,
          y: 0,
          mass: 16200,
          radius: 26,
        },
        {
          type: "planet",
          planetType: "Rocky",
          x: -150,
          y: 40,
          mass: 220,
          radius: 8,
          vx: 1.2,
          vy: -7.6,
        },
      ],
      launches: 3,
      stableSeconds: 10,
      targetOrbits: 1,
      periodMin: 94,
      periodMax: 316,
      briefing: "Use gravity to slingshot a probe past the marker ring.",
      hint: "Time warp (keys 1–4) makes stability checks faster.",
      stars: [300, 600, 1000],
      reward: 106,
    },
    {
      id: "ow-6",
      name: "Resonance Waltz",
      star: "Blue Giant",
      goalType: "binary",
      bodies: [
        {
          type: "star",
          starClass: "G",
          x: -90,
          y: 0,
          mass: 7000,
          radius: 15,
          vx: 0,
          vy: -2.2,
        },
        {
          type: "star",
          starClass: "K",
          x: 90,
          y: 0,
          mass: 7000,
          radius: 15,
          vx: 0,
          vy: 2.2,
        },
      ],
      launches: 3,
      stableSeconds: 10,
      targetOrbits: 1,
      periodMin: 94,
      periodMax: 320,
      briefing: "Orbit both stars of the binary — figure-eights welcome.",
      hint: "Drag to aim: longer arrow = faster launch. Tangential launches orbit best.",
      stars: [300, 600, 1000],
      reward: 115,
    },
    {
      id: "ow-7",
      name: "Comet's Tail",
      star: "Neutron Star",
      goalType: "resonance",
      bodies: [
        {
          type: "star",
          starClass: "NS",
          x: 0,
          y: 0,
          mass: 23400,
          radius: 31,
        },
      ],
      launches: 3,
      stableSeconds: 11,
      targetOrbits: 1,
      periodMin: 100,
      periodMax: 324,
      briefing: "Two planets, periods in a clean ratio. A gravitational waltz.",
      hint: "The dotted line previews your trajectory — trust it.",
      stars: [300, 600, 1000],
      reward: 124,
    },
    {
      id: "ow-8",
      name: "Binary Waltz",
      star: "White Dwarf",
      goalType: "survive",
      bodies: [
        {
          type: "star",
          starClass: "WD",
          x: 0,
          y: 0,
          mass: 9900,
          radius: 22,
        },
        {
          type: "planet",
          planetType: "Gas Giant",
          x: 210,
          y: 0,
          mass: 900,
          radius: 13,
          vx: 0,
          vy: 6.4,
        },
      ],
      launches: 3,
      stableSeconds: 11,
      targetOrbits: 1,
      periodMin: 100,
      periodMax: 328,
      briefing: "Keep your planet alive while the system churns around it.",
      hint: "Circular orbit speed falls with distance: far planets drift slowly.",
      stars: [300, 600, 1000],
      reward: 133,
    },
    {
      id: "ow-9",
      name: "Habitable Haven",
      star: "Red Giant",
      goalType: "stable",
      bodies: [
        {
          type: "star",
          starClass: "G",
          x: -90,
          y: 0,
          mass: 7000,
          radius: 15,
          vx: 0,
          vy: -2.2,
        },
        {
          type: "star",
          starClass: "K",
          x: 90,
          y: 0,
          mass: 7000,
          radius: 15,
          vx: 0,
          vy: 2.2,
        },
      ],
      launches: 3,
      stableSeconds: 11,
      targetOrbits: 1,
      periodMin: 100,
      periodMax: 332,
      briefing: "Launch a planet into an orbit that stays stable — no crashing, no escaping.",
      hint: "Too fast escapes, too slow falls in. Feather the drag.",
      stars: [300, 600, 1000],
      reward: 142,
    },
    {
      id: "ow-10",
      name: "Giant's Court",
      star: "Binary Pair",
      goalType: "habitable",
      bodies: [
        {
          type: "star",
          starClass: "BIN",
          x: 0,
          y: 0,
          mass: 15300,
          radius: 26,
        },
        {
          type: "planet",
          planetType: "Rocky",
          x: -150,
          y: 40,
          mass: 220,
          radius: 8,
          vx: 1.2,
          vy: -7.6,
        },
      ],
      launches: 3,
      stableSeconds: 11,
      targetOrbits: 1,
      periodMin: 106,
      periodMax: 336,
      briefing: "Park a planet inside the green habitable zone and keep it there.",
      hint: "Time warp (keys 1–4) makes stability checks faster.",
      stars: [300, 600, 1000],
      reward: 151,
    },
    {
      id: "ow-11",
      name: "Frozen Exile",
      star: "Red Dwarf",
      goalType: "period",
      bodies: [
        {
          type: "star",
          starClass: "M",
          x: 0,
          y: 0,
          mass: 4500,
          radius: 19,
        },
      ],
      launches: 3,
      stableSeconds: 11,
      targetOrbits: 1,
      periodMin: 106,
      periodMax: 340,
      briefing: "Achieve an orbital period inside the target window.",
      hint: "Drag to aim: longer arrow = faster launch. Tangential launches orbit best.",
      stars: [300, 600, 1000],
      reward: 160,
    },
    {
      id: "ow-12",
      name: "Inner Fire",
      star: "Orange Dwarf",
      goalType: "multi",
      bodies: [
        {
          type: "star",
          starClass: "K",
          x: 0,
          y: 0,
          mass: 7200,
          radius: 20,
        },
        {
          type: "planet",
          planetType: "Gas Giant",
          x: 210,
          y: 0,
          mass: 900,
          radius: 13,
          vx: 0,
          vy: 6.4,
        },
      ],
      launches: 3,
      stableSeconds: 11,
      targetOrbits: 1,
      periodMin: 106,
      periodMax: 344,
      briefing: "Weave several stable orbits at once without collisions.",
      hint: "The dotted line previews your trajectory — trust it.",
      stars: [300, 600, 1000],
      reward: 169,
    },
    {
      id: "ow-13",
      name: "The Long Year",
      star: "Sun-like",
      goalType: "slingshot",
      bodies: [
        {
          type: "star",
          starClass: "G",
          x: 0,
          y: 0,
          mass: 9000,
          radius: 22,
        },
      ],
      launches: 3,
      stableSeconds: 12,
      targetOrbits: 1,
      periodMin: 112,
      periodMax: 348,
      briefing: "Use gravity to slingshot a probe past the marker ring.",
      hint: "Circular orbit speed falls with distance: far planets drift slowly.",
      stars: [300, 600, 1000],
      reward: 178,
    },
    {
      id: "ow-14",
      name: "Moon Maker",
      star: "Yellow-White",
      goalType: "binary",
      bodies: [
        {
          type: "star",
          starClass: "G",
          x: -90,
          y: 0,
          mass: 7000,
          radius: 15,
          vx: 0,
          vy: -2.2,
        },
        {
          type: "star",
          starClass: "K",
          x: 90,
          y: 0,
          mass: 7000,
          radius: 15,
          vx: 0,
          vy: 2.2,
        },
      ],
      launches: 3,
      stableSeconds: 12,
      targetOrbits: 1,
      periodMin: 112,
      periodMax: 352,
      briefing: "Orbit both stars of the binary — figure-eights welcome.",
      hint: "Too fast escapes, too slow falls in. Feather the drag.",
      stars: [300, 600, 1000],
      reward: 187,
    },
    {
      id: "ow-15",
      name: "Chaos Garden",
      star: "White Star",
      goalType: "resonance",
      bodies: [
        {
          type: "star",
          starClass: "A",
          x: 0,
          y: 0,
          mass: 16200,
          radius: 26,
        },
        {
          type: "planet",
          planetType: "Rocky",
          x: -150,
          y: 40,
          mass: 220,
          radius: 8,
          vx: 1.2,
          vy: -7.6,
        },
      ],
      launches: 3,
      stableSeconds: 12,
      targetOrbits: 1,
      periodMin: 112,
      periodMax: 356,
      briefing: "Two planets, periods in a clean ratio. A gravitational waltz.",
      hint: "Time warp (keys 1–4) makes stability checks faster.",
      stars: [300, 600, 1000],
      reward: 196,
    },
    {
      id: "ow-16",
      name: "Perfect Circle",
      star: "Blue Giant",
      goalType: "survive",
      bodies: [
        {
          type: "star",
          starClass: "B",
          x: 0,
          y: 0,
          mass: 28800,
          radius: 35,
        },
        {
          type: "planet",
          planetType: "Gas Giant",
          x: 210,
          y: 0,
          mass: 900,
          radius: 13,
          vx: 0,
          vy: 6.4,
        },
      ],
      launches: 4,
      stableSeconds: 12,
      targetOrbits: 1,
      periodMin: 118,
      periodMax: 360,
      briefing: "Keep your planet alive while the system churns around it.",
      hint: "Drag to aim: longer arrow = faster launch. Tangential launches orbit best.",
      stars: [300, 600, 1000],
      reward: 205,
    },
    {
      id: "ow-17",
      name: "Eccentric",
      star: "Neutron Star",
      goalType: "stable",
      bodies: [
        {
          type: "star",
          starClass: "NS",
          x: 0,
          y: 0,
          mass: 23400,
          radius: 31,
        },
      ],
      launches: 4,
      stableSeconds: 12,
      targetOrbits: 1,
      periodMin: 118,
      periodMax: 364,
      briefing: "Launch a planet into an orbit that stays stable — no crashing, no escaping.",
      hint: "The dotted line previews your trajectory — trust it.",
      stars: [300, 600, 1000],
      reward: 214,
    },
    {
      id: "ow-18",
      name: "Grand Tour",
      star: "White Dwarf",
      goalType: "habitable",
      bodies: [
        {
          type: "star",
          starClass: "G",
          x: -90,
          y: 0,
          mass: 7000,
          radius: 15,
          vx: 0,
          vy: -2.2,
        },
        {
          type: "star",
          starClass: "K",
          x: 90,
          y: 0,
          mass: 7000,
          radius: 15,
          vx: 0,
          vy: 2.2,
        },
      ],
      launches: 4,
      stableSeconds: 12,
      targetOrbits: 1,
      periodMin: 118,
      periodMax: 368,
      briefing: "Park a planet inside the green habitable zone and keep it there.",
      hint: "Circular orbit speed falls with distance: far planets drift slowly.",
      stars: [300, 600, 1000],
      reward: 223,
    },
    {
      id: "ow-19",
      name: "Neutron Playground",
      star: "Red Giant",
      goalType: "period",
      bodies: [
        {
          type: "star",
          starClass: "RG",
          x: 0,
          y: 0,
          mass: 14400,
          radius: 25,
        },
      ],
      launches: 4,
      stableSeconds: 13,
      targetOrbits: 2,
      periodMin: 124,
      periodMax: 372,
      briefing: "Achieve an orbital period inside the target window.",
      hint: "Too fast escapes, too slow falls in. Feather the drag.",
      stars: [300, 600, 1000],
      reward: 232,
    },
    {
      id: "ow-20",
      name: "Weaver's Masterpiece",
      star: "Binary Pair",
      goalType: "multi",
      bodies: [
        {
          type: "star",
          starClass: "BIN",
          x: 0,
          y: 0,
          mass: 15300,
          radius: 26,
        },
        {
          type: "planet",
          planetType: "Gas Giant",
          x: 210,
          y: 0,
          mass: 900,
          radius: 13,
          vx: 0,
          vy: 6.4,
        },
        {
          type: "planet",
          planetType: "Rocky",
          x: -150,
          y: 40,
          mass: 220,
          radius: 8,
          vx: 1.2,
          vy: -7.6,
        },
      ],
      launches: 4,
      stableSeconds: 13,
      targetOrbits: 2,
      periodMin: 124,
      periodMax: 376,
      briefing: "Weave several stable orbits at once without collisions.",
      hint: "Time warp (keys 1–4) makes stability checks faster.",
      stars: [300, 600, 1000],
      reward: 241,
    },
    {
      id: "ow-21",
      name: "First Orbit 2",
      star: "Red Dwarf",
      goalType: "slingshot",
      bodies: [
        {
          type: "star",
          starClass: "M",
          x: 0,
          y: 0,
          mass: 4500,
          radius: 19,
        },
      ],
      launches: 4,
      stableSeconds: 13,
      targetOrbits: 2,
      periodMin: 124,
      periodMax: 380,
      briefing: "Use gravity to slingshot a probe past the marker ring.",
      hint: "Drag to aim: longer arrow = faster launch. Tangential launches orbit best.",
      stars: [300, 600, 1000],
      reward: 250,
    },
    {
      id: "ow-22",
      name: "Goldilocks 2",
      star: "Orange Dwarf",
      goalType: "binary",
      bodies: [
        {
          type: "star",
          starClass: "G",
          x: -90,
          y: 0,
          mass: 7000,
          radius: 15,
          vx: 0,
          vy: -2.2,
        },
        {
          type: "star",
          starClass: "K",
          x: 90,
          y: 0,
          mass: 7000,
          radius: 15,
          vx: 0,
          vy: 2.2,
        },
      ],
      launches: 4,
      stableSeconds: 13,
      targetOrbits: 2,
      periodMin: 130,
      periodMax: 384,
      briefing: "Orbit both stars of the binary — figure-eights welcome.",
      hint: "The dotted line previews your trajectory — trust it.",
      stars: [300, 600, 1000],
      reward: 259,
    },
    {
      id: "ow-23",
      name: "Twin Dance 2",
      star: "Sun-like",
      goalType: "resonance",
      bodies: [
        {
          type: "star",
          starClass: "G",
          x: 0,
          y: 0,
          mass: 9000,
          radius: 22,
        },
      ],
      launches: 4,
      stableSeconds: 13,
      targetOrbits: 2,
      periodMin: 130,
      periodMax: 388,
      briefing: "Two planets, periods in a clean ratio. A gravitational waltz.",
      hint: "Circular orbit speed falls with distance: far planets drift slowly.",
      stars: [300, 600, 1000],
      reward: 268,
    },
    {
      id: "ow-24",
      name: "Slingshot Alley 2",
      star: "Yellow-White",
      goalType: "survive",
      bodies: [
        {
          type: "star",
          starClass: "F",
          x: 0,
          y: 0,
          mass: 11700,
          radius: 23,
        },
        {
          type: "planet",
          planetType: "Gas Giant",
          x: 210,
          y: 0,
          mass: 900,
          radius: 13,
          vx: 0,
          vy: 6.4,
        },
      ],
      launches: 4,
      stableSeconds: 13,
      targetOrbits: 2,
      periodMin: 130,
      periodMax: 392,
      briefing: "Keep your planet alive while the system churns around it.",
      hint: "Too fast escapes, too slow falls in. Feather the drag.",
      stars: [300, 600, 1000],
      reward: 277,
    },
    {
      id: "ow-25",
      name: "The Shepherd 2",
      star: "White Star",
      goalType: "stable",
      bodies: [
        {
          type: "star",
          starClass: "A",
          x: 0,
          y: 0,
          mass: 16200,
          radius: 26,
        },
        {
          type: "planet",
          planetType: "Rocky",
          x: -150,
          y: 40,
          mass: 220,
          radius: 8,
          vx: 1.2,
          vy: -7.6,
        },
      ],
      launches: 4,
      stableSeconds: 14,
      targetOrbits: 2,
      periodMin: 136,
      periodMax: 396,
      briefing: "Launch a planet into an orbit that stays stable — no crashing, no escaping.",
      hint: "Time warp (keys 1–4) makes stability checks faster.",
      stars: [300, 600, 1000],
      reward: 286,
    },
    {
      id: "ow-26",
      name: "Resonance Waltz 2",
      star: "Blue Giant",
      goalType: "habitable",
      bodies: [
        {
          type: "star",
          starClass: "B",
          x: 0,
          y: 0,
          mass: 28800,
          radius: 35,
        },
      ],
      launches: 4,
      stableSeconds: 14,
      targetOrbits: 2,
      periodMin: 136,
      periodMax: 400,
      briefing: "Park a planet inside the green habitable zone and keep it there.",
      hint: "Drag to aim: longer arrow = faster launch. Tangential launches orbit best.",
      stars: [300, 600, 1000],
      reward: 295,
    },
    {
      id: "ow-27",
      name: "Comet's Tail 2",
      star: "Neutron Star",
      goalType: "period",
      bodies: [
        {
          type: "star",
          starClass: "G",
          x: -90,
          y: 0,
          mass: 7000,
          radius: 15,
          vx: 0,
          vy: -2.2,
        },
        {
          type: "star",
          starClass: "K",
          x: 90,
          y: 0,
          mass: 7000,
          radius: 15,
          vx: 0,
          vy: 2.2,
        },
      ],
      launches: 4,
      stableSeconds: 14,
      targetOrbits: 2,
      periodMin: 136,
      periodMax: 404,
      briefing: "Achieve an orbital period inside the target window.",
      hint: "The dotted line previews your trajectory — trust it.",
      stars: [300, 600, 1000],
      reward: 304,
    },
    {
      id: "ow-28",
      name: "Binary Waltz 2",
      star: "White Dwarf",
      goalType: "multi",
      bodies: [
        {
          type: "star",
          starClass: "WD",
          x: 0,
          y: 0,
          mass: 9900,
          radius: 22,
        },
        {
          type: "planet",
          planetType: "Gas Giant",
          x: 210,
          y: 0,
          mass: 900,
          radius: 13,
          vx: 0,
          vy: 6.4,
        },
      ],
      launches: 4,
      stableSeconds: 14,
      targetOrbits: 2,
      periodMin: 142,
      periodMax: 408,
      briefing: "Weave several stable orbits at once without collisions.",
      hint: "Circular orbit speed falls with distance: far planets drift slowly.",
      stars: [300, 600, 1000],
      reward: 313,
    },
    {
      id: "ow-29",
      name: "Habitable Haven 2",
      star: "Red Giant",
      goalType: "slingshot",
      bodies: [
        {
          type: "star",
          starClass: "RG",
          x: 0,
          y: 0,
          mass: 14400,
          radius: 25,
        },
      ],
      launches: 4,
      stableSeconds: 14,
      targetOrbits: 2,
      periodMin: 142,
      periodMax: 412,
      briefing: "Use gravity to slingshot a probe past the marker ring.",
      hint: "Too fast escapes, too slow falls in. Feather the drag.",
      stars: [300, 600, 1000],
      reward: 322,
    },
    {
      id: "ow-30",
      name: "Giant's Court 2",
      star: "Binary Pair",
      goalType: "binary",
      bodies: [
        {
          type: "star",
          starClass: "G",
          x: -90,
          y: 0,
          mass: 7000,
          radius: 15,
          vx: 0,
          vy: -2.2,
        },
        {
          type: "star",
          starClass: "K",
          x: 90,
          y: 0,
          mass: 7000,
          radius: 15,
          vx: 0,
          vy: 2.2,
        },
        {
          type: "planet",
          planetType: "Rocky",
          x: -150,
          y: 40,
          mass: 220,
          radius: 8,
          vx: 1.2,
          vy: -7.6,
        },
      ],
      launches: 4,
      stableSeconds: 14,
      targetOrbits: 2,
      periodMin: 142,
      periodMax: 416,
      briefing: "Orbit both stars of the binary — figure-eights welcome.",
      hint: "Time warp (keys 1–4) makes stability checks faster.",
      stars: [300, 600, 1000],
      reward: 331,
    },
    {
      id: "ow-31",
      name: "Frozen Exile 2",
      star: "Red Dwarf",
      goalType: "resonance",
      bodies: [
        {
          type: "star",
          starClass: "M",
          x: 0,
          y: 0,
          mass: 4500,
          radius: 19,
        },
      ],
      launches: 5,
      stableSeconds: 15,
      targetOrbits: 2,
      periodMin: 148,
      periodMax: 420,
      briefing: "Two planets, periods in a clean ratio. A gravitational waltz.",
      hint: "Drag to aim: longer arrow = faster launch. Tangential launches orbit best.",
      stars: [300, 600, 1000],
      reward: 340,
    },
    {
      id: "ow-32",
      name: "Inner Fire 2",
      star: "Orange Dwarf",
      goalType: "survive",
      bodies: [
        {
          type: "star",
          starClass: "K",
          x: 0,
          y: 0,
          mass: 7200,
          radius: 20,
        },
        {
          type: "planet",
          planetType: "Gas Giant",
          x: 210,
          y: 0,
          mass: 900,
          radius: 13,
          vx: 0,
          vy: 6.4,
        },
      ],
      launches: 5,
      stableSeconds: 15,
      targetOrbits: 2,
      periodMin: 148,
      periodMax: 424,
      briefing: "Keep your planet alive while the system churns around it.",
      hint: "The dotted line previews your trajectory — trust it.",
      stars: [300, 600, 1000],
      reward: 349,
    },
    {
      id: "ow-33",
      name: "The Long Year 2",
      star: "Sun-like",
      goalType: "stable",
      bodies: [
        {
          type: "star",
          starClass: "G",
          x: 0,
          y: 0,
          mass: 9000,
          radius: 22,
        },
      ],
      launches: 5,
      stableSeconds: 15,
      targetOrbits: 2,
      periodMin: 148,
      periodMax: 428,
      briefing: "Launch a planet into an orbit that stays stable — no crashing, no escaping.",
      hint: "Circular orbit speed falls with distance: far planets drift slowly.",
      stars: [300, 600, 1000],
      reward: 358,
    },
    {
      id: "ow-34",
      name: "Moon Maker 2",
      star: "Yellow-White",
      goalType: "habitable",
      bodies: [
        {
          type: "star",
          starClass: "F",
          x: 0,
          y: 0,
          mass: 11700,
          radius: 23,
        },
      ],
      launches: 5,
      stableSeconds: 15,
      targetOrbits: 2,
      periodMin: 154,
      periodMax: 432,
      briefing: "Park a planet inside the green habitable zone and keep it there.",
      hint: "Too fast escapes, too slow falls in. Feather the drag.",
      stars: [300, 600, 1000],
      reward: 367,
    },
    {
      id: "ow-35",
      name: "Chaos Garden 2",
      star: "White Star",
      goalType: "period",
      bodies: [
        {
          type: "star",
          starClass: "A",
          x: 0,
          y: 0,
          mass: 16200,
          radius: 26,
        },
        {
          type: "planet",
          planetType: "Rocky",
          x: -150,
          y: 40,
          mass: 220,
          radius: 8,
          vx: 1.2,
          vy: -7.6,
        },
      ],
      launches: 5,
      stableSeconds: 15,
      targetOrbits: 2,
      periodMin: 154,
      periodMax: 436,
      briefing: "Achieve an orbital period inside the target window.",
      hint: "Time warp (keys 1–4) makes stability checks faster.",
      stars: [300, 600, 1000],
      reward: 376,
    },
    {
      id: "ow-36",
      name: "Perfect Circle 2",
      star: "Blue Giant",
      goalType: "multi",
      bodies: [
        {
          type: "star",
          starClass: "G",
          x: -90,
          y: 0,
          mass: 7000,
          radius: 15,
          vx: 0,
          vy: -2.2,
        },
        {
          type: "star",
          starClass: "K",
          x: 90,
          y: 0,
          mass: 7000,
          radius: 15,
          vx: 0,
          vy: 2.2,
        },
        {
          type: "planet",
          planetType: "Gas Giant",
          x: 210,
          y: 0,
          mass: 900,
          radius: 13,
          vx: 0,
          vy: 6.4,
        },
      ],
      launches: 5,
      stableSeconds: 15,
      targetOrbits: 2,
      periodMin: 154,
      periodMax: 440,
      briefing: "Weave several stable orbits at once without collisions.",
      hint: "Drag to aim: longer arrow = faster launch. Tangential launches orbit best.",
      stars: [300, 600, 1000],
      reward: 385,
    },
    {
      id: "ow-37",
      name: "Eccentric 2",
      star: "Neutron Star",
      goalType: "slingshot",
      bodies: [
        {
          type: "star",
          starClass: "NS",
          x: 0,
          y: 0,
          mass: 23400,
          radius: 31,
        },
      ],
      launches: 5,
      stableSeconds: 16,
      targetOrbits: 3,
      periodMin: 160,
      periodMax: 444,
      briefing: "Use gravity to slingshot a probe past the marker ring.",
      hint: "The dotted line previews your trajectory — trust it.",
      stars: [300, 600, 1000],
      reward: 394,
    },
    {
      id: "ow-38",
      name: "Grand Tour 2",
      star: "White Dwarf",
      goalType: "binary",
      bodies: [
        {
          type: "star",
          starClass: "G",
          x: -90,
          y: 0,
          mass: 7000,
          radius: 15,
          vx: 0,
          vy: -2.2,
        },
        {
          type: "star",
          starClass: "K",
          x: 90,
          y: 0,
          mass: 7000,
          radius: 15,
          vx: 0,
          vy: 2.2,
        },
      ],
      launches: 5,
      stableSeconds: 16,
      targetOrbits: 3,
      periodMin: 160,
      periodMax: 448,
      briefing: "Orbit both stars of the binary — figure-eights welcome.",
      hint: "Circular orbit speed falls with distance: far planets drift slowly.",
      stars: [300, 600, 1000],
      reward: 403,
    },
    {
      id: "ow-39",
      name: "Neutron Playground 2",
      star: "Red Giant",
      goalType: "resonance",
      bodies: [
        {
          type: "star",
          starClass: "RG",
          x: 0,
          y: 0,
          mass: 14400,
          radius: 25,
        },
      ],
      launches: 5,
      stableSeconds: 16,
      targetOrbits: 3,
      periodMin: 160,
      periodMax: 452,
      briefing: "Two planets, periods in a clean ratio. A gravitational waltz.",
      hint: "Too fast escapes, too slow falls in. Feather the drag.",
      stars: [300, 600, 1000],
      reward: 412,
    },
    {
      id: "ow-40",
      name: "Weaver's Masterpiece 2",
      star: "Binary Pair",
      goalType: "survive",
      bodies: [
        {
          type: "star",
          starClass: "BIN",
          x: 0,
          y: 0,
          mass: 15300,
          radius: 26,
        },
        {
          type: "planet",
          planetType: "Gas Giant",
          x: 210,
          y: 0,
          mass: 900,
          radius: 13,
          vx: 0,
          vy: 6.4,
        },
        {
          type: "planet",
          planetType: "Rocky",
          x: -150,
          y: 40,
          mass: 220,
          radius: 8,
          vx: 1.2,
          vy: -7.6,
        },
      ],
      launches: 5,
      stableSeconds: 16,
      targetOrbits: 3,
      periodMin: 166,
      periodMax: 456,
      briefing: "Keep your planet alive while the system churns around it.",
      hint: "Time warp (keys 1–4) makes stability checks faster.",
      stars: [300, 600, 1000],
      reward: 421,
    },
    {
      id: "ow-41",
      name: "First Orbit 3",
      star: "Red Dwarf",
      goalType: "stable",
      bodies: [
        {
          type: "star",
          starClass: "M",
          x: 0,
          y: 0,
          mass: 4500,
          radius: 19,
        },
      ],
      launches: 5,
      stableSeconds: 16,
      targetOrbits: 3,
      periodMin: 166,
      periodMax: 460,
      briefing: "Launch a planet into an orbit that stays stable — no crashing, no escaping.",
      hint: "Drag to aim: longer arrow = faster launch. Tangential launches orbit best.",
      stars: [300, 600, 1000],
      reward: 430,
    },
    {
      id: "ow-42",
      name: "Goldilocks 3",
      star: "Orange Dwarf",
      goalType: "habitable",
      bodies: [
        {
          type: "star",
          starClass: "K",
          x: 0,
          y: 0,
          mass: 7200,
          radius: 20,
        },
      ],
      launches: 5,
      stableSeconds: 16,
      targetOrbits: 3,
      periodMin: 166,
      periodMax: 464,
      briefing: "Park a planet inside the green habitable zone and keep it there.",
      hint: "The dotted line previews your trajectory — trust it.",
      stars: [300, 600, 1000],
      reward: 439,
    },
    {
      id: "ow-43",
      name: "Twin Dance 3",
      star: "Sun-like",
      goalType: "period",
      bodies: [
        {
          type: "star",
          starClass: "G",
          x: 0,
          y: 0,
          mass: 9000,
          radius: 22,
        },
      ],
      launches: 5,
      stableSeconds: 17,
      targetOrbits: 3,
      periodMin: 172,
      periodMax: 468,
      briefing: "Achieve an orbital period inside the target window.",
      hint: "Circular orbit speed falls with distance: far planets drift slowly.",
      stars: [300, 600, 1000],
      reward: 448,
    },
    {
      id: "ow-44",
      name: "Slingshot Alley 3",
      star: "Yellow-White",
      goalType: "multi",
      bodies: [
        {
          type: "star",
          starClass: "F",
          x: 0,
          y: 0,
          mass: 11700,
          radius: 23,
        },
        {
          type: "planet",
          planetType: "Gas Giant",
          x: 210,
          y: 0,
          mass: 900,
          radius: 13,
          vx: 0,
          vy: 6.4,
        },
      ],
      launches: 5,
      stableSeconds: 17,
      targetOrbits: 3,
      periodMin: 172,
      periodMax: 472,
      briefing: "Weave several stable orbits at once without collisions.",
      hint: "Too fast escapes, too slow falls in. Feather the drag.",
      stars: [300, 600, 1000],
      reward: 457,
    },
    {
      id: "ow-45",
      name: "The Shepherd 3",
      star: "White Star",
      goalType: "slingshot",
      bodies: [
        {
          type: "star",
          starClass: "G",
          x: -90,
          y: 0,
          mass: 7000,
          radius: 15,
          vx: 0,
          vy: -2.2,
        },
        {
          type: "star",
          starClass: "K",
          x: 90,
          y: 0,
          mass: 7000,
          radius: 15,
          vx: 0,
          vy: 2.2,
        },
        {
          type: "planet",
          planetType: "Rocky",
          x: -150,
          y: 40,
          mass: 220,
          radius: 8,
          vx: 1.2,
          vy: -7.6,
        },
      ],
      launches: 5,
      stableSeconds: 17,
      targetOrbits: 3,
      periodMin: 172,
      periodMax: 476,
      briefing: "Use gravity to slingshot a probe past the marker ring.",
      hint: "Time warp (keys 1–4) makes stability checks faster.",
      stars: [300, 600, 1000],
      reward: 466,
    },
    {
      id: "ow-46",
      name: "Resonance Waltz 3",
      star: "Blue Giant",
      goalType: "binary",
      bodies: [
        {
          type: "star",
          starClass: "G",
          x: -90,
          y: 0,
          mass: 7000,
          radius: 15,
          vx: 0,
          vy: -2.2,
        },
        {
          type: "star",
          starClass: "K",
          x: 90,
          y: 0,
          mass: 7000,
          radius: 15,
          vx: 0,
          vy: 2.2,
        },
      ],
      launches: 6,
      stableSeconds: 17,
      targetOrbits: 3,
      periodMin: 178,
      periodMax: 480,
      briefing: "Orbit both stars of the binary — figure-eights welcome.",
      hint: "Drag to aim: longer arrow = faster launch. Tangential launches orbit best.",
      stars: [300, 600, 1000],
      reward: 475,
    },
    {
      id: "ow-47",
      name: "Comet's Tail 3",
      star: "Neutron Star",
      goalType: "resonance",
      bodies: [
        {
          type: "star",
          starClass: "NS",
          x: 0,
          y: 0,
          mass: 23400,
          radius: 31,
        },
      ],
      launches: 6,
      stableSeconds: 17,
      targetOrbits: 3,
      periodMin: 178,
      periodMax: 484,
      briefing: "Two planets, periods in a clean ratio. A gravitational waltz.",
      hint: "The dotted line previews your trajectory — trust it.",
      stars: [300, 600, 1000],
      reward: 484,
    },
    {
      id: "ow-48",
      name: "Binary Waltz 3",
      star: "White Dwarf",
      goalType: "survive",
      bodies: [
        {
          type: "star",
          starClass: "WD",
          x: 0,
          y: 0,
          mass: 9900,
          radius: 22,
        },
        {
          type: "planet",
          planetType: "Gas Giant",
          x: 210,
          y: 0,
          mass: 900,
          radius: 13,
          vx: 0,
          vy: 6.4,
        },
      ],
      launches: 6,
      stableSeconds: 17,
      targetOrbits: 3,
      periodMin: 178,
      periodMax: 488,
      briefing: "Keep your planet alive while the system churns around it.",
      hint: "Circular orbit speed falls with distance: far planets drift slowly.",
      stars: [300, 600, 1000],
      reward: 493,
    },
    {
      id: "ow-49",
      name: "Habitable Haven 3",
      star: "Red Giant",
      goalType: "stable",
      bodies: [
        {
          type: "star",
          starClass: "RG",
          x: 0,
          y: 0,
          mass: 14400,
          radius: 25,
        },
      ],
      launches: 6,
      stableSeconds: 18,
      targetOrbits: 3,
      periodMin: 184,
      periodMax: 492,
      briefing: "Launch a planet into an orbit that stays stable — no crashing, no escaping.",
      hint: "Too fast escapes, too slow falls in. Feather the drag.",
      stars: [300, 600, 1000],
      reward: 502,
    },
    {
      id: "ow-50",
      name: "Giant's Court 3",
      star: "Binary Pair",
      goalType: "habitable",
      bodies: [
        {
          type: "star",
          starClass: "BIN",
          x: 0,
          y: 0,
          mass: 15300,
          radius: 26,
        },
        {
          type: "planet",
          planetType: "Rocky",
          x: -150,
          y: 40,
          mass: 220,
          radius: 8,
          vx: 1.2,
          vy: -7.6,
        },
      ],
      launches: 6,
      stableSeconds: 18,
      targetOrbits: 3,
      periodMin: 184,
      periodMax: 496,
      briefing: "Park a planet inside the green habitable zone and keep it there.",
      hint: "Time warp (keys 1–4) makes stability checks faster.",
      stars: [300, 600, 1000],
      reward: 511,
    },
    {
      id: "ow-51",
      name: "Frozen Exile 3",
      star: "Red Dwarf",
      goalType: "period",
      bodies: [
        {
          type: "star",
          starClass: "M",
          x: 0,
          y: 0,
          mass: 4500,
          radius: 19,
        },
      ],
      launches: 6,
      stableSeconds: 18,
      targetOrbits: 3,
      periodMin: 184,
      periodMax: 500,
      briefing: "Achieve an orbital period inside the target window.",
      hint: "Drag to aim: longer arrow = faster launch. Tangential launches orbit best.",
      stars: [300, 600, 1000],
      reward: 520,
    },
    {
      id: "ow-52",
      name: "Inner Fire 3",
      star: "Orange Dwarf",
      goalType: "multi",
      bodies: [
        {
          type: "star",
          starClass: "K",
          x: 0,
          y: 0,
          mass: 7200,
          radius: 20,
        },
        {
          type: "planet",
          planetType: "Gas Giant",
          x: 210,
          y: 0,
          mass: 900,
          radius: 13,
          vx: 0,
          vy: 6.4,
        },
      ],
      launches: 6,
      stableSeconds: 18,
      targetOrbits: 3,
      periodMin: 190,
      periodMax: 504,
      briefing: "Weave several stable orbits at once without collisions.",
      hint: "The dotted line previews your trajectory — trust it.",
      stars: [300, 600, 1000],
      reward: 529,
    },
    {
      id: "ow-53",
      name: "The Long Year 3",
      star: "Sun-like",
      goalType: "slingshot",
      bodies: [
        {
          type: "star",
          starClass: "G",
          x: 0,
          y: 0,
          mass: 9000,
          radius: 22,
        },
      ],
      launches: 6,
      stableSeconds: 18,
      targetOrbits: 3,
      periodMin: 190,
      periodMax: 508,
      briefing: "Use gravity to slingshot a probe past the marker ring.",
      hint: "Circular orbit speed falls with distance: far planets drift slowly.",
      stars: [300, 600, 1000],
      reward: 538,
    },
    {
      id: "ow-54",
      name: "Moon Maker 3",
      star: "Yellow-White",
      goalType: "binary",
      bodies: [
        {
          type: "star",
          starClass: "G",
          x: -90,
          y: 0,
          mass: 7000,
          radius: 15,
          vx: 0,
          vy: -2.2,
        },
        {
          type: "star",
          starClass: "K",
          x: 90,
          y: 0,
          mass: 7000,
          radius: 15,
          vx: 0,
          vy: 2.2,
        },
      ],
      launches: 6,
      stableSeconds: 18,
      targetOrbits: 3,
      periodMin: 190,
      periodMax: 512,
      briefing: "Orbit both stars of the binary — figure-eights welcome.",
      hint: "Too fast escapes, too slow falls in. Feather the drag.",
      stars: [300, 600, 1000],
      reward: 547,
    },
    {
      id: "ow-55",
      name: "Chaos Garden 3",
      star: "White Star",
      goalType: "resonance",
      bodies: [
        {
          type: "star",
          starClass: "A",
          x: 0,
          y: 0,
          mass: 16200,
          radius: 26,
        },
        {
          type: "planet",
          planetType: "Rocky",
          x: -150,
          y: 40,
          mass: 220,
          radius: 8,
          vx: 1.2,
          vy: -7.6,
        },
      ],
      launches: 6,
      stableSeconds: 19,
      targetOrbits: 4,
      periodMin: 196,
      periodMax: 516,
      briefing: "Two planets, periods in a clean ratio. A gravitational waltz.",
      hint: "Time warp (keys 1–4) makes stability checks faster.",
      stars: [300, 600, 1000],
      reward: 556,
    },
    {
      id: "ow-56",
      name: "Perfect Circle 3",
      star: "Blue Giant",
      goalType: "survive",
      bodies: [
        {
          type: "star",
          starClass: "B",
          x: 0,
          y: 0,
          mass: 28800,
          radius: 35,
        },
        {
          type: "planet",
          planetType: "Gas Giant",
          x: 210,
          y: 0,
          mass: 900,
          radius: 13,
          vx: 0,
          vy: 6.4,
        },
      ],
      launches: 6,
      stableSeconds: 19,
      targetOrbits: 4,
      periodMin: 196,
      periodMax: 520,
      briefing: "Keep your planet alive while the system churns around it.",
      hint: "Drag to aim: longer arrow = faster launch. Tangential launches orbit best.",
      stars: [300, 600, 1000],
      reward: 565,
    },
    {
      id: "ow-57",
      name: "Eccentric 3",
      star: "Neutron Star",
      goalType: "stable",
      bodies: [
        {
          type: "star",
          starClass: "NS",
          x: 0,
          y: 0,
          mass: 23400,
          radius: 31,
        },
      ],
      launches: 6,
      stableSeconds: 19,
      targetOrbits: 4,
      periodMin: 196,
      periodMax: 524,
      briefing: "Launch a planet into an orbit that stays stable — no crashing, no escaping.",
      hint: "The dotted line previews your trajectory — trust it.",
      stars: [300, 600, 1000],
      reward: 574,
    },
    {
      id: "ow-58",
      name: "Grand Tour 3",
      star: "White Dwarf",
      goalType: "habitable",
      bodies: [
        {
          type: "star",
          starClass: "WD",
          x: 0,
          y: 0,
          mass: 9900,
          radius: 22,
        },
      ],
      launches: 6,
      stableSeconds: 19,
      targetOrbits: 4,
      periodMin: 202,
      periodMax: 528,
      briefing: "Park a planet inside the green habitable zone and keep it there.",
      hint: "Circular orbit speed falls with distance: far planets drift slowly.",
      stars: [300, 600, 1000],
      reward: 583,
    },
    {
      id: "ow-59",
      name: "Neutron Playground 3",
      star: "Red Giant",
      goalType: "period",
      bodies: [
        {
          type: "star",
          starClass: "RG",
          x: 0,
          y: 0,
          mass: 14400,
          radius: 25,
        },
      ],
      launches: 6,
      stableSeconds: 19,
      targetOrbits: 4,
      periodMin: 202,
      periodMax: 532,
      briefing: "Achieve an orbital period inside the target window.",
      hint: "Too fast escapes, too slow falls in. Feather the drag.",
      stars: [300, 600, 1000],
      reward: 592,
    },
    {
      id: "ow-60",
      name: "Weaver's Masterpiece 3",
      star: "Binary Pair",
      goalType: "multi",
      bodies: [
        {
          type: "star",
          starClass: "BIN",
          x: 0,
          y: 0,
          mass: 15300,
          radius: 26,
        },
        {
          type: "planet",
          planetType: "Gas Giant",
          x: 210,
          y: 0,
          mass: 900,
          radius: 13,
          vx: 0,
          vy: 6.4,
        },
        {
          type: "planet",
          planetType: "Rocky",
          x: -150,
          y: 40,
          mass: 220,
          radius: 8,
          vx: 1.2,
          vy: -7.6,
        },
      ],
      launches: 6,
      stableSeconds: 19,
      targetOrbits: 4,
      periodMin: 202,
      periodMax: 536,
      briefing: "Weave several stable orbits at once without collisions.",
      hint: "Time warp (keys 1–4) makes stability checks faster.",
      stars: [300, 600, 1000],
      reward: 601,
    },
    {
      id: "ow-61",
      name: "First Orbit 4",
      star: "Red Dwarf",
      goalType: "slingshot",
      bodies: [
        {
          type: "star",
          starClass: "M",
          x: 0,
          y: 0,
          mass: 4500,
          radius: 19,
        },
      ],
      launches: 7,
      stableSeconds: 20,
      targetOrbits: 4,
      periodMin: 208,
      periodMax: 540,
      briefing: "Use gravity to slingshot a probe past the marker ring.",
      hint: "Drag to aim: longer arrow = faster launch. Tangential launches orbit best.",
      stars: [300, 600, 1000],
      reward: 610,
    },
    {
      id: "ow-62",
      name: "Goldilocks 4",
      star: "Orange Dwarf",
      goalType: "binary",
      bodies: [
        {
          type: "star",
          starClass: "G",
          x: -90,
          y: 0,
          mass: 7000,
          radius: 15,
          vx: 0,
          vy: -2.2,
        },
        {
          type: "star",
          starClass: "K",
          x: 90,
          y: 0,
          mass: 7000,
          radius: 15,
          vx: 0,
          vy: 2.2,
        },
      ],
      launches: 7,
      stableSeconds: 20,
      targetOrbits: 4,
      periodMin: 208,
      periodMax: 544,
      briefing: "Orbit both stars of the binary — figure-eights welcome.",
      hint: "The dotted line previews your trajectory — trust it.",
      stars: [300, 600, 1000],
      reward: 619,
    },
    {
      id: "ow-63",
      name: "Twin Dance 4",
      star: "Sun-like",
      goalType: "resonance",
      bodies: [
        {
          type: "star",
          starClass: "G",
          x: -90,
          y: 0,
          mass: 7000,
          radius: 15,
          vx: 0,
          vy: -2.2,
        },
        {
          type: "star",
          starClass: "K",
          x: 90,
          y: 0,
          mass: 7000,
          radius: 15,
          vx: 0,
          vy: 2.2,
        },
      ],
      launches: 7,
      stableSeconds: 20,
      targetOrbits: 4,
      periodMin: 208,
      periodMax: 548,
      briefing: "Two planets, periods in a clean ratio. A gravitational waltz.",
      hint: "Circular orbit speed falls with distance: far planets drift slowly.",
      stars: [300, 600, 1000],
      reward: 628,
    },
    {
      id: "ow-64",
      name: "Slingshot Alley 4",
      star: "Yellow-White",
      goalType: "survive",
      bodies: [
        {
          type: "star",
          starClass: "F",
          x: 0,
          y: 0,
          mass: 11700,
          radius: 23,
        },
        {
          type: "planet",
          planetType: "Gas Giant",
          x: 210,
          y: 0,
          mass: 900,
          radius: 13,
          vx: 0,
          vy: 6.4,
        },
      ],
      launches: 7,
      stableSeconds: 20,
      targetOrbits: 4,
      periodMin: 214,
      periodMax: 552,
      briefing: "Keep your planet alive while the system churns around it.",
      hint: "Too fast escapes, too slow falls in. Feather the drag.",
      stars: [300, 600, 1000],
      reward: 637,
    },
    {
      id: "ow-65",
      name: "The Shepherd 4",
      star: "White Star",
      goalType: "stable",
      bodies: [
        {
          type: "star",
          starClass: "A",
          x: 0,
          y: 0,
          mass: 16200,
          radius: 26,
        },
        {
          type: "planet",
          planetType: "Rocky",
          x: -150,
          y: 40,
          mass: 220,
          radius: 8,
          vx: 1.2,
          vy: -7.6,
        },
      ],
      launches: 7,
      stableSeconds: 20,
      targetOrbits: 4,
      periodMin: 214,
      periodMax: 556,
      briefing: "Launch a planet into an orbit that stays stable — no crashing, no escaping.",
      hint: "Time warp (keys 1–4) makes stability checks faster.",
      stars: [300, 600, 1000],
      reward: 646,
    },
    {
      id: "ow-66",
      name: "Resonance Waltz 4",
      star: "Blue Giant",
      goalType: "habitable",
      bodies: [
        {
          type: "star",
          starClass: "B",
          x: 0,
          y: 0,
          mass: 28800,
          radius: 35,
        },
      ],
      launches: 7,
      stableSeconds: 20,
      targetOrbits: 4,
      periodMin: 214,
      periodMax: 560,
      briefing: "Park a planet inside the green habitable zone and keep it there.",
      hint: "Drag to aim: longer arrow = faster launch. Tangential launches orbit best.",
      stars: [300, 600, 1000],
      reward: 655,
    },
    {
      id: "ow-67",
      name: "Comet's Tail 4",
      star: "Neutron Star",
      goalType: "period",
      bodies: [
        {
          type: "star",
          starClass: "NS",
          x: 0,
          y: 0,
          mass: 23400,
          radius: 31,
        },
      ],
      launches: 7,
      stableSeconds: 21,
      targetOrbits: 4,
      periodMin: 220,
      periodMax: 564,
      briefing: "Achieve an orbital period inside the target window.",
      hint: "The dotted line previews your trajectory — trust it.",
      stars: [300, 600, 1000],
      reward: 664,
    },
    {
      id: "ow-68",
      name: "Binary Waltz 4",
      star: "White Dwarf",
      goalType: "multi",
      bodies: [
        {
          type: "star",
          starClass: "WD",
          x: 0,
          y: 0,
          mass: 9900,
          radius: 22,
        },
        {
          type: "planet",
          planetType: "Gas Giant",
          x: 210,
          y: 0,
          mass: 900,
          radius: 13,
          vx: 0,
          vy: 6.4,
        },
      ],
      launches: 7,
      stableSeconds: 21,
      targetOrbits: 4,
      periodMin: 220,
      periodMax: 568,
      briefing: "Weave several stable orbits at once without collisions.",
      hint: "Circular orbit speed falls with distance: far planets drift slowly.",
      stars: [300, 600, 1000],
      reward: 673,
    },
    {
      id: "ow-69",
      name: "Habitable Haven 4",
      star: "Red Giant",
      goalType: "slingshot",
      bodies: [
        {
          type: "star",
          starClass: "RG",
          x: 0,
          y: 0,
          mass: 14400,
          radius: 25,
        },
      ],
      launches: 7,
      stableSeconds: 21,
      targetOrbits: 4,
      periodMin: 220,
      periodMax: 572,
      briefing: "Use gravity to slingshot a probe past the marker ring.",
      hint: "Too fast escapes, too slow falls in. Feather the drag.",
      stars: [300, 600, 1000],
      reward: 682,
    },
    {
      id: "ow-70",
      name: "Giant's Court 4",
      star: "Binary Pair",
      goalType: "binary",
      bodies: [
        {
          type: "star",
          starClass: "G",
          x: -90,
          y: 0,
          mass: 7000,
          radius: 15,
          vx: 0,
          vy: -2.2,
        },
        {
          type: "star",
          starClass: "K",
          x: 90,
          y: 0,
          mass: 7000,
          radius: 15,
          vx: 0,
          vy: 2.2,
        },
        {
          type: "planet",
          planetType: "Rocky",
          x: -150,
          y: 40,
          mass: 220,
          radius: 8,
          vx: 1.2,
          vy: -7.6,
        },
      ],
      launches: 7,
      stableSeconds: 21,
      targetOrbits: 4,
      periodMin: 226,
      periodMax: 576,
      briefing: "Orbit both stars of the binary — figure-eights welcome.",
      hint: "Time warp (keys 1–4) makes stability checks faster.",
      stars: [300, 600, 1000],
      reward: 691,
    },
    {
      id: "ow-71",
      name: "Frozen Exile 4",
      star: "Red Dwarf",
      goalType: "resonance",
      bodies: [
        {
          type: "star",
          starClass: "M",
          x: 0,
          y: 0,
          mass: 4500,
          radius: 19,
        },
      ],
      launches: 7,
      stableSeconds: 21,
      targetOrbits: 4,
      periodMin: 226,
      periodMax: 580,
      briefing: "Two planets, periods in a clean ratio. A gravitational waltz.",
      hint: "Drag to aim: longer arrow = faster launch. Tangential launches orbit best.",
      stars: [300, 600, 1000],
      reward: 700,
    },
    {
      id: "ow-72",
      name: "Inner Fire 4",
      star: "Orange Dwarf",
      goalType: "survive",
      bodies: [
        {
          type: "star",
          starClass: "G",
          x: -90,
          y: 0,
          mass: 7000,
          radius: 15,
          vx: 0,
          vy: -2.2,
        },
        {
          type: "star",
          starClass: "K",
          x: 90,
          y: 0,
          mass: 7000,
          radius: 15,
          vx: 0,
          vy: 2.2,
        },
        {
          type: "planet",
          planetType: "Gas Giant",
          x: 210,
          y: 0,
          mass: 900,
          radius: 13,
          vx: 0,
          vy: 6.4,
        },
      ],
      launches: 7,
      stableSeconds: 21,
      targetOrbits: 4,
      periodMin: 226,
      periodMax: 584,
      briefing: "Keep your planet alive while the system churns around it.",
      hint: "The dotted line previews your trajectory — trust it.",
      stars: [300, 600, 1000],
      reward: 709,
    },
    {
      id: "ow-73",
      name: "The Long Year 4",
      star: "Sun-like",
      goalType: "stable",
      bodies: [
        {
          type: "star",
          starClass: "G",
          x: 0,
          y: 0,
          mass: 9000,
          radius: 22,
        },
      ],
      launches: 7,
      stableSeconds: 22,
      targetOrbits: 5,
      periodMin: 232,
      periodMax: 588,
      briefing: "Launch a planet into an orbit that stays stable — no crashing, no escaping.",
      hint: "Circular orbit speed falls with distance: far planets drift slowly.",
      stars: [300, 600, 1000],
      reward: 718,
    },
    {
      id: "ow-74",
      name: "Moon Maker 4",
      star: "Yellow-White",
      goalType: "habitable",
      bodies: [
        {
          type: "star",
          starClass: "F",
          x: 0,
          y: 0,
          mass: 11700,
          radius: 23,
        },
      ],
      launches: 7,
      stableSeconds: 22,
      targetOrbits: 5,
      periodMin: 232,
      periodMax: 592,
      briefing: "Park a planet inside the green habitable zone and keep it there.",
      hint: "Too fast escapes, too slow falls in. Feather the drag.",
      stars: [300, 600, 1000],
      reward: 727,
    },
    {
      id: "ow-75",
      name: "Chaos Garden 4",
      star: "White Star",
      goalType: "period",
      bodies: [
        {
          type: "star",
          starClass: "A",
          x: 0,
          y: 0,
          mass: 16200,
          radius: 26,
        },
        {
          type: "planet",
          planetType: "Rocky",
          x: -150,
          y: 40,
          mass: 220,
          radius: 8,
          vx: 1.2,
          vy: -7.6,
        },
      ],
      launches: 7,
      stableSeconds: 22,
      targetOrbits: 5,
      periodMin: 232,
      periodMax: 596,
      briefing: "Achieve an orbital period inside the target window.",
      hint: "Time warp (keys 1–4) makes stability checks faster.",
      stars: [300, 600, 1000],
      reward: 736,
    },
    {
      id: "ow-76",
      name: "Perfect Circle 4",
      star: "Blue Giant",
      goalType: "multi",
      bodies: [
        {
          type: "star",
          starClass: "B",
          x: 0,
          y: 0,
          mass: 28800,
          radius: 35,
        },
        {
          type: "planet",
          planetType: "Gas Giant",
          x: 210,
          y: 0,
          mass: 900,
          radius: 13,
          vx: 0,
          vy: 6.4,
        },
      ],
      launches: 8,
      stableSeconds: 22,
      targetOrbits: 5,
      periodMin: 238,
      periodMax: 600,
      briefing: "Weave several stable orbits at once without collisions.",
      hint: "Drag to aim: longer arrow = faster launch. Tangential launches orbit best.",
      stars: [300, 600, 1000],
      reward: 745,
    },
    {
      id: "ow-77",
      name: "Eccentric 4",
      star: "Neutron Star",
      goalType: "slingshot",
      bodies: [
        {
          type: "star",
          starClass: "NS",
          x: 0,
          y: 0,
          mass: 23400,
          radius: 31,
        },
      ],
      launches: 8,
      stableSeconds: 22,
      targetOrbits: 5,
      periodMin: 238,
      periodMax: 604,
      briefing: "Use gravity to slingshot a probe past the marker ring.",
      hint: "The dotted line previews your trajectory — trust it.",
      stars: [300, 600, 1000],
      reward: 754,
    },
    {
      id: "ow-78",
      name: "Grand Tour 4",
      star: "White Dwarf",
      goalType: "binary",
      bodies: [
        {
          type: "star",
          starClass: "G",
          x: -90,
          y: 0,
          mass: 7000,
          radius: 15,
          vx: 0,
          vy: -2.2,
        },
        {
          type: "star",
          starClass: "K",
          x: 90,
          y: 0,
          mass: 7000,
          radius: 15,
          vx: 0,
          vy: 2.2,
        },
      ],
      launches: 8,
      stableSeconds: 22,
      targetOrbits: 5,
      periodMin: 238,
      periodMax: 608,
      briefing: "Orbit both stars of the binary — figure-eights welcome.",
      hint: "Circular orbit speed falls with distance: far planets drift slowly.",
      stars: [300, 600, 1000],
      reward: 763,
    },
    {
      id: "ow-79",
      name: "Neutron Playground 4",
      star: "Red Giant",
      goalType: "resonance",
      bodies: [
        {
          type: "star",
          starClass: "RG",
          x: 0,
          y: 0,
          mass: 14400,
          radius: 25,
        },
      ],
      launches: 8,
      stableSeconds: 23,
      targetOrbits: 5,
      periodMin: 244,
      periodMax: 612,
      briefing: "Two planets, periods in a clean ratio. A gravitational waltz.",
      hint: "Too fast escapes, too slow falls in. Feather the drag.",
      stars: [300, 600, 1000],
      reward: 772,
    },
    {
      id: "ow-80",
      name: "Weaver's Masterpiece 4",
      star: "Binary Pair",
      goalType: "survive",
      bodies: [
        {
          type: "star",
          starClass: "BIN",
          x: 0,
          y: 0,
          mass: 15300,
          radius: 26,
        },
        {
          type: "planet",
          planetType: "Gas Giant",
          x: 210,
          y: 0,
          mass: 900,
          radius: 13,
          vx: 0,
          vy: 6.4,
        },
        {
          type: "planet",
          planetType: "Rocky",
          x: -150,
          y: 40,
          mass: 220,
          radius: 8,
          vx: 1.2,
          vy: -7.6,
        },
      ],
      launches: 8,
      stableSeconds: 23,
      targetOrbits: 5,
      periodMin: 244,
      periodMax: 616,
      briefing: "Keep your planet alive while the system churns around it.",
      hint: "Time warp (keys 1–4) makes stability checks faster.",
      stars: [300, 600, 1000],
      reward: 781,
    },
    {
      id: "ow-81",
      name: "First Orbit 5",
      star: "Red Dwarf",
      goalType: "stable",
      bodies: [
        {
          type: "star",
          starClass: "G",
          x: -90,
          y: 0,
          mass: 7000,
          radius: 15,
          vx: 0,
          vy: -2.2,
        },
        {
          type: "star",
          starClass: "K",
          x: 90,
          y: 0,
          mass: 7000,
          radius: 15,
          vx: 0,
          vy: 2.2,
        },
      ],
      launches: 8,
      stableSeconds: 23,
      targetOrbits: 5,
      periodMin: 244,
      periodMax: 620,
      briefing: "Launch a planet into an orbit that stays stable — no crashing, no escaping.",
      hint: "Drag to aim: longer arrow = faster launch. Tangential launches orbit best.",
      stars: [300, 600, 1000],
      reward: 790,
    },
    {
      id: "ow-82",
      name: "Goldilocks 5",
      star: "Orange Dwarf",
      goalType: "habitable",
      bodies: [
        {
          type: "star",
          starClass: "K",
          x: 0,
          y: 0,
          mass: 7200,
          radius: 20,
        },
      ],
      launches: 8,
      stableSeconds: 23,
      targetOrbits: 5,
      periodMin: 250,
      periodMax: 624,
      briefing: "Park a planet inside the green habitable zone and keep it there.",
      hint: "The dotted line previews your trajectory — trust it.",
      stars: [300, 600, 1000],
      reward: 799,
    },
    {
      id: "ow-83",
      name: "Twin Dance 5",
      star: "Sun-like",
      goalType: "period",
      bodies: [
        {
          type: "star",
          starClass: "G",
          x: 0,
          y: 0,
          mass: 9000,
          radius: 22,
        },
      ],
      launches: 8,
      stableSeconds: 23,
      targetOrbits: 5,
      periodMin: 250,
      periodMax: 628,
      briefing: "Achieve an orbital period inside the target window.",
      hint: "Circular orbit speed falls with distance: far planets drift slowly.",
      stars: [300, 600, 1000],
      reward: 808,
    },
    {
      id: "ow-84",
      name: "Slingshot Alley 5",
      star: "Yellow-White",
      goalType: "multi",
      bodies: [
        {
          type: "star",
          starClass: "F",
          x: 0,
          y: 0,
          mass: 11700,
          radius: 23,
        },
        {
          type: "planet",
          planetType: "Gas Giant",
          x: 210,
          y: 0,
          mass: 900,
          radius: 13,
          vx: 0,
          vy: 6.4,
        },
      ],
      launches: 8,
      stableSeconds: 23,
      targetOrbits: 5,
      periodMin: 250,
      periodMax: 632,
      briefing: "Weave several stable orbits at once without collisions.",
      hint: "Too fast escapes, too slow falls in. Feather the drag.",
      stars: [300, 600, 1000],
      reward: 817,
    },
    {
      id: "ow-85",
      name: "The Shepherd 5",
      star: "White Star",
      goalType: "slingshot",
      bodies: [
        {
          type: "star",
          starClass: "A",
          x: 0,
          y: 0,
          mass: 16200,
          radius: 26,
        },
        {
          type: "planet",
          planetType: "Rocky",
          x: -150,
          y: 40,
          mass: 220,
          radius: 8,
          vx: 1.2,
          vy: -7.6,
        },
      ],
      launches: 8,
      stableSeconds: 24,
      targetOrbits: 5,
      periodMin: 256,
      periodMax: 636,
      briefing: "Use gravity to slingshot a probe past the marker ring.",
      hint: "Time warp (keys 1–4) makes stability checks faster.",
      stars: [300, 600, 1000],
      reward: 826,
    },
    {
      id: "ow-86",
      name: "Resonance Waltz 5",
      star: "Blue Giant",
      goalType: "binary",
      bodies: [
        {
          type: "star",
          starClass: "G",
          x: -90,
          y: 0,
          mass: 7000,
          radius: 15,
          vx: 0,
          vy: -2.2,
        },
        {
          type: "star",
          starClass: "K",
          x: 90,
          y: 0,
          mass: 7000,
          radius: 15,
          vx: 0,
          vy: 2.2,
        },
      ],
      launches: 8,
      stableSeconds: 24,
      targetOrbits: 5,
      periodMin: 256,
      periodMax: 640,
      briefing: "Orbit both stars of the binary — figure-eights welcome.",
      hint: "Drag to aim: longer arrow = faster launch. Tangential launches orbit best.",
      stars: [300, 600, 1000],
      reward: 835,
    },
    {
      id: "ow-87",
      name: "Comet's Tail 5",
      star: "Neutron Star",
      goalType: "resonance",
      bodies: [
        {
          type: "star",
          starClass: "NS",
          x: 0,
          y: 0,
          mass: 23400,
          radius: 31,
        },
      ],
      launches: 8,
      stableSeconds: 24,
      targetOrbits: 5,
      periodMin: 256,
      periodMax: 644,
      briefing: "Two planets, periods in a clean ratio. A gravitational waltz.",
      hint: "The dotted line previews your trajectory — trust it.",
      stars: [300, 600, 1000],
      reward: 844,
    },
    {
      id: "ow-88",
      name: "Binary Waltz 5",
      star: "White Dwarf",
      goalType: "survive",
      bodies: [
        {
          type: "star",
          starClass: "WD",
          x: 0,
          y: 0,
          mass: 9900,
          radius: 22,
        },
        {
          type: "planet",
          planetType: "Gas Giant",
          x: 210,
          y: 0,
          mass: 900,
          radius: 13,
          vx: 0,
          vy: 6.4,
        },
      ],
      launches: 8,
      stableSeconds: 24,
      targetOrbits: 5,
      periodMin: 262,
      periodMax: 648,
      briefing: "Keep your planet alive while the system churns around it.",
      hint: "Circular orbit speed falls with distance: far planets drift slowly.",
      stars: [300, 600, 1000],
      reward: 853,
    },
    {
      id: "ow-89",
      name: "Habitable Haven 5",
      star: "Red Giant",
      goalType: "stable",
      bodies: [
        {
          type: "star",
          starClass: "RG",
          x: 0,
          y: 0,
          mass: 14400,
          radius: 25,
        },
      ],
      launches: 8,
      stableSeconds: 24,
      targetOrbits: 5,
      periodMin: 262,
      periodMax: 652,
      briefing: "Launch a planet into an orbit that stays stable — no crashing, no escaping.",
      hint: "Too fast escapes, too slow falls in. Feather the drag.",
      stars: [300, 600, 1000],
      reward: 862,
    },
    {
      id: "ow-90",
      name: "Giant's Court 5",
      star: "Binary Pair",
      goalType: "habitable",
      bodies: [
        {
          type: "star",
          starClass: "G",
          x: -90,
          y: 0,
          mass: 7000,
          radius: 15,
          vx: 0,
          vy: -2.2,
        },
        {
          type: "star",
          starClass: "K",
          x: 90,
          y: 0,
          mass: 7000,
          radius: 15,
          vx: 0,
          vy: 2.2,
        },
        {
          type: "planet",
          planetType: "Rocky",
          x: -150,
          y: 40,
          mass: 220,
          radius: 8,
          vx: 1.2,
          vy: -7.6,
        },
      ],
      launches: 8,
      stableSeconds: 24,
      targetOrbits: 5,
      periodMin: 262,
      periodMax: 656,
      briefing: "Park a planet inside the green habitable zone and keep it there.",
      hint: "Time warp (keys 1–4) makes stability checks faster.",
      stars: [300, 600, 1000],
      reward: 871,
    },
    {
      id: "ow-91",
      name: "Deep Field 1",
      star: "Red Dwarf",
      goalType: "stable",
      bodies: [
        {
          type: "star",
          starClass: "M",
          x: 0,
          y: 0,
          mass: 4750,
          radius: 19,
        },
      ],
      launches: 4,
      stableSeconds: 18,
      targetOrbits: 2,
      periodMin: 124,
      periodMax: 380,
      briefing: "Deep-field system. Heavier stars, longer stability demands, less forgiveness.",
      hint: "Preview the full ellipse before releasing.",
      stars: [700, 1200, 1800],
      reward: 400,
    },
    {
      id: "ow-92",
      name: "Deep Field 2",
      star: "Orange Dwarf",
      goalType: "habitable",
      bodies: [
        {
          type: "star",
          starClass: "K",
          x: 0,
          y: 0,
          mass: 7600,
          radius: 20,
        },
      ],
      launches: 4,
      stableSeconds: 18,
      targetOrbits: 2,
      periodMin: 124,
      periodMax: 384,
      briefing: "Deep-field system. Heavier stars, longer stability demands, less forgiveness.",
      hint: "Apoapsis speed is where small nudges matter most.",
      stars: [700, 1200, 1800],
      reward: 420,
    },
    {
      id: "ow-93",
      name: "Deep Field 3",
      star: "Sun-like",
      goalType: "period",
      bodies: [
        {
          type: "star",
          starClass: "G",
          x: 0,
          y: 0,
          mass: 9500,
          radius: 22,
        },
        {
          type: "planet",
          planetType: "Gas Giant",
          x: 230,
          y: -30,
          mass: 1100,
          radius: 14,
          vx: 0.8,
          vy: 6.0,
        },
      ],
      launches: 4,
      stableSeconds: 18,
      targetOrbits: 2,
      periodMin: 124,
      periodMax: 388,
      briefing: "Deep-field system. Heavier stars, longer stability demands, less forgiveness.",
      hint: "Use the gas giant for a free gravity assist.",
      stars: [700, 1200, 1800],
      reward: 440,
    },
    {
      id: "ow-94",
      name: "Deep Field 4",
      star: "Yellow-White",
      goalType: "multi",
      bodies: [
        {
          type: "star",
          starClass: "F",
          x: 0,
          y: 0,
          mass: 12350,
          radius: 23,
        },
        {
          type: "planet",
          planetType: "Ice",
          x: -190,
          y: 60,
          mass: 300,
          radius: 9,
          vx: 1.6,
          vy: -6.8,
        },
      ],
      launches: 4,
      stableSeconds: 18,
      targetOrbits: 2,
      periodMin: 130,
      periodMax: 392,
      briefing: "Deep-field system. Heavier stars, longer stability demands, less forgiveness.",
      hint: "Resonance: match periods, not positions.",
      stars: [700, 1200, 1800],
      reward: 460,
    },
    {
      id: "ow-95",
      name: "Deep Field 5",
      star: "White Star",
      goalType: "slingshot",
      bodies: [
        {
          type: "star",
          starClass: "A",
          x: 0,
          y: 0,
          mass: 17100,
          radius: 26,
        },
      ],
      launches: 4,
      stableSeconds: 18,
      targetOrbits: 2,
      periodMin: 130,
      periodMax: 396,
      briefing: "Deep-field system. Heavier stars, longer stability demands, less forgiveness.",
      hint: "Preview the full ellipse before releasing.",
      stars: [700, 1200, 1800],
      reward: 480,
    },
    {
      id: "ow-96",
      name: "Deep Field 6",
      star: "Blue Giant",
      goalType: "binary",
      bodies: [
        {
          type: "star",
          starClass: "G",
          x: -100,
          y: 0,
          mass: 7600,
          radius: 15,
          vx: 0,
          vy: -2.0,
        },
        {
          type: "star",
          starClass: "K",
          x: 100,
          y: 0,
          mass: 7600,
          radius: 15,
          vx: 0,
          vy: 2.0,
        },
        {
          type: "planet",
          planetType: "Gas Giant",
          x: 230,
          y: -30,
          mass: 1100,
          radius: 14,
          vx: 0.8,
          vy: 6.0,
        },
      ],
      launches: 4,
      stableSeconds: 19,
      targetOrbits: 2,
      periodMin: 130,
      periodMax: 400,
      briefing: "Deep-field system. Heavier stars, longer stability demands, less forgiveness.",
      hint: "Apoapsis speed is where small nudges matter most.",
      stars: [700, 1200, 1800],
      reward: 500,
    },
    {
      id: "ow-97",
      name: "Deep Field 7",
      star: "Neutron Star",
      goalType: "resonance",
      bodies: [
        {
          type: "star",
          starClass: "NS",
          x: 0,
          y: 0,
          mass: 24700,
          radius: 31,
        },
      ],
      launches: 4,
      stableSeconds: 19,
      targetOrbits: 2,
      periodMin: 136,
      periodMax: 404,
      briefing: "Deep-field system. Heavier stars, longer stability demands, less forgiveness.",
      hint: "Use the gas giant for a free gravity assist.",
      stars: [700, 1200, 1800],
      reward: 520,
    },
    {
      id: "ow-98",
      name: "Deep Field 8",
      star: "White Dwarf",
      goalType: "survive",
      bodies: [
        {
          type: "star",
          starClass: "WD",
          x: 0,
          y: 0,
          mass: 10450,
          radius: 22,
        },
        {
          type: "planet",
          planetType: "Ice",
          x: -190,
          y: 60,
          mass: 300,
          radius: 9,
          vx: 1.6,
          vy: -6.8,
        },
      ],
      launches: 4,
      stableSeconds: 19,
      targetOrbits: 2,
      periodMin: 136,
      periodMax: 408,
      briefing: "Deep-field system. Heavier stars, longer stability demands, less forgiveness.",
      hint: "Resonance: match periods, not positions.",
      stars: [700, 1200, 1800],
      reward: 540,
    },
    {
      id: "ow-99",
      name: "Deep Field 9",
      star: "Red Giant",
      goalType: "stable",
      bodies: [
        {
          type: "star",
          starClass: "RG",
          x: 0,
          y: 0,
          mass: 15200,
          radius: 25,
        },
        {
          type: "planet",
          planetType: "Gas Giant",
          x: 230,
          y: -30,
          mass: 1100,
          radius: 14,
          vx: 0.8,
          vy: 6.0,
        },
      ],
      launches: 4,
      stableSeconds: 19,
      targetOrbits: 2,
      periodMin: 136,
      periodMax: 412,
      briefing: "Deep-field system. Heavier stars, longer stability demands, less forgiveness.",
      hint: "Preview the full ellipse before releasing.",
      stars: [700, 1200, 1800],
      reward: 560,
    },
    {
      id: "ow-100",
      name: "Deep Field 10",
      star: "Binary Pair",
      goalType: "habitable",
      bodies: [
        {
          type: "star",
          starClass: "BIN",
          x: 0,
          y: 0,
          mass: 16150,
          radius: 26,
        },
      ],
      launches: 4,
      stableSeconds: 19,
      targetOrbits: 2,
      periodMin: 142,
      periodMax: 416,
      briefing: "Deep-field system. Heavier stars, longer stability demands, less forgiveness.",
      hint: "Apoapsis speed is where small nudges matter most.",
      stars: [700, 1200, 1800],
      reward: 580,
    },
    {
      id: "ow-101",
      name: "Deep Field 11",
      star: "Red Dwarf",
      goalType: "period",
      bodies: [
        {
          type: "star",
          starClass: "M",
          x: 0,
          y: 0,
          mass: 4750,
          radius: 19,
        },
      ],
      launches: 4,
      stableSeconds: 20,
      targetOrbits: 2,
      periodMin: 142,
      periodMax: 420,
      briefing: "Deep-field system. Heavier stars, longer stability demands, less forgiveness.",
      hint: "Use the gas giant for a free gravity assist.",
      stars: [700, 1200, 1800],
      reward: 600,
    },
    {
      id: "ow-102",
      name: "Deep Field 12",
      star: "Orange Dwarf",
      goalType: "multi",
      bodies: [
        {
          type: "star",
          starClass: "K",
          x: 0,
          y: 0,
          mass: 7600,
          radius: 20,
        },
        {
          type: "planet",
          planetType: "Gas Giant",
          x: 230,
          y: -30,
          mass: 1100,
          radius: 14,
          vx: 0.8,
          vy: 6.0,
        },
        {
          type: "planet",
          planetType: "Ice",
          x: -190,
          y: 60,
          mass: 300,
          radius: 9,
          vx: 1.6,
          vy: -6.8,
        },
      ],
      launches: 4,
      stableSeconds: 20,
      targetOrbits: 2,
      periodMin: 142,
      periodMax: 424,
      briefing: "Deep-field system. Heavier stars, longer stability demands, less forgiveness.",
      hint: "Resonance: match periods, not positions.",
      stars: [700, 1200, 1800],
      reward: 620,
    },
    {
      id: "ow-103",
      name: "Deep Field 13",
      star: "Sun-like",
      goalType: "slingshot",
      bodies: [
        {
          type: "star",
          starClass: "G",
          x: 0,
          y: 0,
          mass: 9500,
          radius: 22,
        },
      ],
      launches: 4,
      stableSeconds: 20,
      targetOrbits: 2,
      periodMin: 148,
      periodMax: 428,
      briefing: "Deep-field system. Heavier stars, longer stability demands, less forgiveness.",
      hint: "Preview the full ellipse before releasing.",
      stars: [700, 1200, 1800],
      reward: 640,
    },
    {
      id: "ow-104",
      name: "Deep Field 14",
      star: "Yellow-White",
      goalType: "binary",
      bodies: [
        {
          type: "star",
          starClass: "G",
          x: -100,
          y: 0,
          mass: 7600,
          radius: 15,
          vx: 0,
          vy: -2.0,
        },
        {
          type: "star",
          starClass: "K",
          x: 100,
          y: 0,
          mass: 7600,
          radius: 15,
          vx: 0,
          vy: 2.0,
        },
      ],
      launches: 4,
      stableSeconds: 20,
      targetOrbits: 2,
      periodMin: 148,
      periodMax: 432,
      briefing: "Deep-field system. Heavier stars, longer stability demands, less forgiveness.",
      hint: "Apoapsis speed is where small nudges matter most.",
      stars: [700, 1200, 1800],
      reward: 660,
    },
    {
      id: "ow-105",
      name: "Deep Field 15",
      star: "White Star",
      goalType: "resonance",
      bodies: [
        {
          type: "star",
          starClass: "A",
          x: 0,
          y: 0,
          mass: 17100,
          radius: 26,
        },
        {
          type: "planet",
          planetType: "Gas Giant",
          x: 230,
          y: -30,
          mass: 1100,
          radius: 14,
          vx: 0.8,
          vy: 6.0,
        },
      ],
      launches: 4,
      stableSeconds: 20,
      targetOrbits: 2,
      periodMin: 148,
      periodMax: 436,
      briefing: "Deep-field system. Heavier stars, longer stability demands, less forgiveness.",
      hint: "Use the gas giant for a free gravity assist.",
      stars: [700, 1200, 1800],
      reward: 680,
    },
    {
      id: "ow-106",
      name: "Deep Field 16",
      star: "Blue Giant",
      goalType: "survive",
      bodies: [
        {
          type: "star",
          starClass: "B",
          x: 0,
          y: 0,
          mass: 30400,
          radius: 35,
        },
        {
          type: "planet",
          planetType: "Ice",
          x: -190,
          y: 60,
          mass: 300,
          radius: 9,
          vx: 1.6,
          vy: -6.8,
        },
      ],
      launches: 4,
      stableSeconds: 21,
      targetOrbits: 2,
      periodMin: 154,
      periodMax: 440,
      briefing: "Deep-field system. Heavier stars, longer stability demands, less forgiveness.",
      hint: "Resonance: match periods, not positions.",
      stars: [700, 1200, 1800],
      reward: 700,
    },
    {
      id: "ow-107",
      name: "Deep Field 17",
      star: "Neutron Star",
      goalType: "stable",
      bodies: [
        {
          type: "star",
          starClass: "NS",
          x: 0,
          y: 0,
          mass: 24700,
          radius: 31,
        },
      ],
      launches: 4,
      stableSeconds: 21,
      targetOrbits: 3,
      periodMin: 154,
      periodMax: 444,
      briefing: "Deep-field system. Heavier stars, longer stability demands, less forgiveness.",
      hint: "Preview the full ellipse before releasing.",
      stars: [700, 1200, 1800],
      reward: 720,
    },
    {
      id: "ow-108",
      name: "Deep Field 18",
      star: "White Dwarf",
      goalType: "habitable",
      bodies: [
        {
          type: "star",
          starClass: "WD",
          x: 0,
          y: 0,
          mass: 10450,
          radius: 22,
        },
        {
          type: "planet",
          planetType: "Gas Giant",
          x: 230,
          y: -30,
          mass: 1100,
          radius: 14,
          vx: 0.8,
          vy: 6.0,
        },
      ],
      launches: 4,
      stableSeconds: 21,
      targetOrbits: 3,
      periodMin: 154,
      periodMax: 448,
      briefing: "Deep-field system. Heavier stars, longer stability demands, less forgiveness.",
      hint: "Apoapsis speed is where small nudges matter most.",
      stars: [700, 1200, 1800],
      reward: 740,
    },
    {
      id: "ow-109",
      name: "Deep Field 19",
      star: "Red Giant",
      goalType: "period",
      bodies: [
        {
          type: "star",
          starClass: "RG",
          x: 0,
          y: 0,
          mass: 15200,
          radius: 25,
        },
      ],
      launches: 5,
      stableSeconds: 21,
      targetOrbits: 3,
      periodMin: 160,
      periodMax: 452,
      briefing: "Deep-field system. Heavier stars, longer stability demands, less forgiveness.",
      hint: "Use the gas giant for a free gravity assist.",
      stars: [700, 1200, 1800],
      reward: 760,
    },
    {
      id: "ow-110",
      name: "Deep Field 20",
      star: "Binary Pair",
      goalType: "multi",
      bodies: [
        {
          type: "star",
          starClass: "BIN",
          x: 0,
          y: 0,
          mass: 16150,
          radius: 26,
        },
        {
          type: "planet",
          planetType: "Ice",
          x: -190,
          y: 60,
          mass: 300,
          radius: 9,
          vx: 1.6,
          vy: -6.8,
        },
      ],
      launches: 5,
      stableSeconds: 21,
      targetOrbits: 3,
      periodMin: 160,
      periodMax: 456,
      briefing: "Deep-field system. Heavier stars, longer stability demands, less forgiveness.",
      hint: "Resonance: match periods, not positions.",
      stars: [700, 1200, 1800],
      reward: 780,
    },
    {
      id: "ow-111",
      name: "Deep Field 21",
      star: "Red Dwarf",
      goalType: "slingshot",
      bodies: [
        {
          type: "star",
          starClass: "M",
          x: 0,
          y: 0,
          mass: 4750,
          radius: 19,
        },
        {
          type: "planet",
          planetType: "Gas Giant",
          x: 230,
          y: -30,
          mass: 1100,
          radius: 14,
          vx: 0.8,
          vy: 6.0,
        },
      ],
      launches: 5,
      stableSeconds: 22,
      targetOrbits: 3,
      periodMin: 160,
      periodMax: 460,
      briefing: "Deep-field system. Heavier stars, longer stability demands, less forgiveness.",
      hint: "Preview the full ellipse before releasing.",
      stars: [700, 1200, 1800],
      reward: 800,
    },
    {
      id: "ow-112",
      name: "Deep Field 22",
      star: "Orange Dwarf",
      goalType: "binary",
      bodies: [
        {
          type: "star",
          starClass: "G",
          x: -100,
          y: 0,
          mass: 7600,
          radius: 15,
          vx: 0,
          vy: -2.0,
        },
        {
          type: "star",
          starClass: "K",
          x: 100,
          y: 0,
          mass: 7600,
          radius: 15,
          vx: 0,
          vy: 2.0,
        },
      ],
      launches: 5,
      stableSeconds: 22,
      targetOrbits: 3,
      periodMin: 166,
      periodMax: 464,
      briefing: "Deep-field system. Heavier stars, longer stability demands, less forgiveness.",
      hint: "Apoapsis speed is where small nudges matter most.",
      stars: [700, 1200, 1800],
      reward: 820,
    },
    {
      id: "ow-113",
      name: "Deep Field 23",
      star: "Sun-like",
      goalType: "resonance",
      bodies: [
        {
          type: "star",
          starClass: "G",
          x: 0,
          y: 0,
          mass: 9500,
          radius: 22,
        },
      ],
      launches: 5,
      stableSeconds: 22,
      targetOrbits: 3,
      periodMin: 166,
      periodMax: 468,
      briefing: "Deep-field system. Heavier stars, longer stability demands, less forgiveness.",
      hint: "Use the gas giant for a free gravity assist.",
      stars: [700, 1200, 1800],
      reward: 840,
    },
    {
      id: "ow-114",
      name: "Deep Field 24",
      star: "Yellow-White",
      goalType: "survive",
      bodies: [
        {
          type: "star",
          starClass: "F",
          x: 0,
          y: 0,
          mass: 12350,
          radius: 23,
        },
        {
          type: "planet",
          planetType: "Gas Giant",
          x: 230,
          y: -30,
          mass: 1100,
          radius: 14,
          vx: 0.8,
          vy: 6.0,
        },
        {
          type: "planet",
          planetType: "Ice",
          x: -190,
          y: 60,
          mass: 300,
          radius: 9,
          vx: 1.6,
          vy: -6.8,
        },
      ],
      launches: 5,
      stableSeconds: 22,
      targetOrbits: 3,
      periodMin: 166,
      periodMax: 472,
      briefing: "Deep-field system. Heavier stars, longer stability demands, less forgiveness.",
      hint: "Resonance: match periods, not positions.",
      stars: [700, 1200, 1800],
      reward: 860,
    },
    {
      id: "ow-115",
      name: "Deep Field 25",
      star: "White Star",
      goalType: "stable",
      bodies: [
        {
          type: "star",
          starClass: "A",
          x: 0,
          y: 0,
          mass: 17100,
          radius: 26,
        },
      ],
      launches: 5,
      stableSeconds: 22,
      targetOrbits: 3,
      periodMin: 172,
      periodMax: 476,
      briefing: "Deep-field system. Heavier stars, longer stability demands, less forgiveness.",
      hint: "Preview the full ellipse before releasing.",
      stars: [700, 1200, 1800],
      reward: 880,
    },
    {
      id: "ow-116",
      name: "Deep Field 26",
      star: "Blue Giant",
      goalType: "habitable",
      bodies: [
        {
          type: "star",
          starClass: "B",
          x: 0,
          y: 0,
          mass: 30400,
          radius: 35,
        },
      ],
      launches: 5,
      stableSeconds: 23,
      targetOrbits: 3,
      periodMin: 172,
      periodMax: 480,
      briefing: "Deep-field system. Heavier stars, longer stability demands, less forgiveness.",
      hint: "Apoapsis speed is where small nudges matter most.",
      stars: [700, 1200, 1800],
      reward: 900,
    },
    {
      id: "ow-117",
      name: "Deep Field 27",
      star: "Neutron Star",
      goalType: "period",
      bodies: [
        {
          type: "star",
          starClass: "NS",
          x: 0,
          y: 0,
          mass: 24700,
          radius: 31,
        },
        {
          type: "planet",
          planetType: "Gas Giant",
          x: 230,
          y: -30,
          mass: 1100,
          radius: 14,
          vx: 0.8,
          vy: 6.0,
        },
      ],
      launches: 5,
      stableSeconds: 23,
      targetOrbits: 3,
      periodMin: 172,
      periodMax: 484,
      briefing: "Deep-field system. Heavier stars, longer stability demands, less forgiveness.",
      hint: "Use the gas giant for a free gravity assist.",
      stars: [700, 1200, 1800],
      reward: 920,
    },
    {
      id: "ow-118",
      name: "Deep Field 28",
      star: "White Dwarf",
      goalType: "multi",
      bodies: [
        {
          type: "star",
          starClass: "WD",
          x: 0,
          y: 0,
          mass: 10450,
          radius: 22,
        },
        {
          type: "planet",
          planetType: "Ice",
          x: -190,
          y: 60,
          mass: 300,
          radius: 9,
          vx: 1.6,
          vy: -6.8,
        },
      ],
      launches: 5,
      stableSeconds: 23,
      targetOrbits: 3,
      periodMin: 178,
      periodMax: 488,
      briefing: "Deep-field system. Heavier stars, longer stability demands, less forgiveness.",
      hint: "Resonance: match periods, not positions.",
      stars: [700, 1200, 1800],
      reward: 940,
    },
    {
      id: "ow-119",
      name: "Deep Field 29",
      star: "Red Giant",
      goalType: "slingshot",
      bodies: [
        {
          type: "star",
          starClass: "RG",
          x: 0,
          y: 0,
          mass: 15200,
          radius: 25,
        },
      ],
      launches: 5,
      stableSeconds: 23,
      targetOrbits: 3,
      periodMin: 178,
      periodMax: 492,
      briefing: "Deep-field system. Heavier stars, longer stability demands, less forgiveness.",
      hint: "Preview the full ellipse before releasing.",
      stars: [700, 1200, 1800],
      reward: 960,
    },
    {
      id: "ow-120",
      name: "Deep Field 30",
      star: "Binary Pair",
      goalType: "binary",
      bodies: [
        {
          type: "star",
          starClass: "G",
          x: -100,
          y: 0,
          mass: 7600,
          radius: 15,
          vx: 0,
          vy: -2.0,
        },
        {
          type: "star",
          starClass: "K",
          x: 100,
          y: 0,
          mass: 7600,
          radius: 15,
          vx: 0,
          vy: 2.0,
        },
        {
          type: "planet",
          planetType: "Gas Giant",
          x: 230,
          y: -30,
          mass: 1100,
          radius: 14,
          vx: 0.8,
          vy: 6.0,
        },
      ],
      launches: 5,
      stableSeconds: 23,
      targetOrbits: 3,
      periodMin: 178,
      periodMax: 496,
      briefing: "Deep-field system. Heavier stars, longer stability demands, less forgiveness.",
      hint: "Apoapsis speed is where small nudges matter most.",
      stars: [700, 1200, 1800],
      reward: 980,
    },
    {
      id: "ow-121",
      name: "Deep Field 31",
      star: "Red Dwarf",
      goalType: "resonance",
      bodies: [
        {
          type: "star",
          starClass: "M",
          x: 0,
          y: 0,
          mass: 4750,
          radius: 19,
        },
      ],
      launches: 5,
      stableSeconds: 24,
      targetOrbits: 3,
      periodMin: 184,
      periodMax: 500,
      briefing: "Deep-field system. Heavier stars, longer stability demands, less forgiveness.",
      hint: "Use the gas giant for a free gravity assist.",
      stars: [700, 1200, 1800],
      reward: 1000,
    },
    {
      id: "ow-122",
      name: "Deep Field 32",
      star: "Orange Dwarf",
      goalType: "survive",
      bodies: [
        {
          type: "star",
          starClass: "K",
          x: 0,
          y: 0,
          mass: 7600,
          radius: 20,
        },
        {
          type: "planet",
          planetType: "Ice",
          x: -190,
          y: 60,
          mass: 300,
          radius: 9,
          vx: 1.6,
          vy: -6.8,
        },
      ],
      launches: 5,
      stableSeconds: 24,
      targetOrbits: 3,
      periodMin: 184,
      periodMax: 504,
      briefing: "Deep-field system. Heavier stars, longer stability demands, less forgiveness.",
      hint: "Resonance: match periods, not positions.",
      stars: [700, 1200, 1800],
      reward: 1020,
    },
    {
      id: "ow-123",
      name: "Deep Field 33",
      star: "Sun-like",
      goalType: "stable",
      bodies: [
        {
          type: "star",
          starClass: "G",
          x: 0,
          y: 0,
          mass: 9500,
          radius: 22,
        },
        {
          type: "planet",
          planetType: "Gas Giant",
          x: 230,
          y: -30,
          mass: 1100,
          radius: 14,
          vx: 0.8,
          vy: 6.0,
        },
      ],
      launches: 5,
      stableSeconds: 24,
      targetOrbits: 4,
      periodMin: 184,
      periodMax: 508,
      briefing: "Deep-field system. Heavier stars, longer stability demands, less forgiveness.",
      hint: "Preview the full ellipse before releasing.",
      stars: [700, 1200, 1800],
      reward: 1040,
    },
    {
      id: "ow-124",
      name: "Deep Field 34",
      star: "Yellow-White",
      goalType: "habitable",
      bodies: [
        {
          type: "star",
          starClass: "F",
          x: 0,
          y: 0,
          mass: 12350,
          radius: 23,
        },
      ],
      launches: 5,
      stableSeconds: 24,
      targetOrbits: 4,
      periodMin: 190,
      periodMax: 512,
      briefing: "Deep-field system. Heavier stars, longer stability demands, less forgiveness.",
      hint: "Apoapsis speed is where small nudges matter most.",
      stars: [700, 1200, 1800],
      reward: 1060,
    },
    {
      id: "ow-125",
      name: "Deep Field 35",
      star: "White Star",
      goalType: "period",
      bodies: [
        {
          type: "star",
          starClass: "A",
          x: 0,
          y: 0,
          mass: 17100,
          radius: 26,
        },
      ],
      launches: 5,
      stableSeconds: 24,
      targetOrbits: 4,
      periodMin: 190,
      periodMax: 516,
      briefing: "Deep-field system. Heavier stars, longer stability demands, less forgiveness.",
      hint: "Use the gas giant for a free gravity assist.",
      stars: [700, 1200, 1800],
      reward: 1080,
    },
    {
      id: "ow-126",
      name: "Deep Field 36",
      star: "Blue Giant",
      goalType: "multi",
      bodies: [
        {
          type: "star",
          starClass: "B",
          x: 0,
          y: 0,
          mass: 30400,
          radius: 35,
        },
        {
          type: "planet",
          planetType: "Gas Giant",
          x: 230,
          y: -30,
          mass: 1100,
          radius: 14,
          vx: 0.8,
          vy: 6.0,
        },
        {
          type: "planet",
          planetType: "Ice",
          x: -190,
          y: 60,
          mass: 300,
          radius: 9,
          vx: 1.6,
          vy: -6.8,
        },
      ],
      launches: 5,
      stableSeconds: 25,
      targetOrbits: 4,
      periodMin: 190,
      periodMax: 520,
      briefing: "Deep-field system. Heavier stars, longer stability demands, less forgiveness.",
      hint: "Resonance: match periods, not positions.",
      stars: [700, 1200, 1800],
      reward: 1100,
    },
    {
      id: "ow-127",
      name: "Deep Field 37",
      star: "Neutron Star",
      goalType: "slingshot",
      bodies: [
        {
          type: "star",
          starClass: "NS",
          x: 0,
          y: 0,
          mass: 24700,
          radius: 31,
        },
      ],
      launches: 6,
      stableSeconds: 25,
      targetOrbits: 4,
      periodMin: 196,
      periodMax: 524,
      briefing: "Deep-field system. Heavier stars, longer stability demands, less forgiveness.",
      hint: "Preview the full ellipse before releasing.",
      stars: [700, 1200, 1800],
      reward: 1120,
    },
    {
      id: "ow-128",
      name: "Deep Field 38",
      star: "White Dwarf",
      goalType: "binary",
      bodies: [
        {
          type: "star",
          starClass: "G",
          x: -100,
          y: 0,
          mass: 7600,
          radius: 15,
          vx: 0,
          vy: -2.0,
        },
        {
          type: "star",
          starClass: "K",
          x: 100,
          y: 0,
          mass: 7600,
          radius: 15,
          vx: 0,
          vy: 2.0,
        },
      ],
      launches: 6,
      stableSeconds: 25,
      targetOrbits: 4,
      periodMin: 196,
      periodMax: 528,
      briefing: "Deep-field system. Heavier stars, longer stability demands, less forgiveness.",
      hint: "Apoapsis speed is where small nudges matter most.",
      stars: [700, 1200, 1800],
      reward: 1140,
    },
    {
      id: "ow-129",
      name: "Deep Field 39",
      star: "Red Giant",
      goalType: "resonance",
      bodies: [
        {
          type: "star",
          starClass: "RG",
          x: 0,
          y: 0,
          mass: 15200,
          radius: 25,
        },
        {
          type: "planet",
          planetType: "Gas Giant",
          x: 230,
          y: -30,
          mass: 1100,
          radius: 14,
          vx: 0.8,
          vy: 6.0,
        },
      ],
      launches: 6,
      stableSeconds: 25,
      targetOrbits: 4,
      periodMin: 196,
      periodMax: 532,
      briefing: "Deep-field system. Heavier stars, longer stability demands, less forgiveness.",
      hint: "Use the gas giant for a free gravity assist.",
      stars: [700, 1200, 1800],
      reward: 1160,
    },
    {
      id: "ow-130",
      name: "Deep Field 40",
      star: "Binary Pair",
      goalType: "survive",
      bodies: [
        {
          type: "star",
          starClass: "BIN",
          x: 0,
          y: 0,
          mass: 16150,
          radius: 26,
        },
        {
          type: "planet",
          planetType: "Ice",
          x: -190,
          y: 60,
          mass: 300,
          radius: 9,
          vx: 1.6,
          vy: -6.8,
        },
      ],
      launches: 6,
      stableSeconds: 25,
      targetOrbits: 4,
      periodMin: 202,
      periodMax: 536,
      briefing: "Deep-field system. Heavier stars, longer stability demands, less forgiveness.",
      hint: "Resonance: match periods, not positions.",
      stars: [700, 1200, 1800],
      reward: 1180,
    },
    {
      id: "ow-131",
      name: "Deep Field 41",
      star: "Red Dwarf",
      goalType: "stable",
      bodies: [
        {
          type: "star",
          starClass: "M",
          x: 0,
          y: 0,
          mass: 4750,
          radius: 19,
        },
      ],
      launches: 6,
      stableSeconds: 26,
      targetOrbits: 4,
      periodMin: 202,
      periodMax: 540,
      briefing: "Deep-field system. Heavier stars, longer stability demands, less forgiveness.",
      hint: "Preview the full ellipse before releasing.",
      stars: [700, 1200, 1800],
      reward: 1200,
    },
    {
      id: "ow-132",
      name: "Deep Field 42",
      star: "Orange Dwarf",
      goalType: "habitable",
      bodies: [
        {
          type: "star",
          starClass: "K",
          x: 0,
          y: 0,
          mass: 7600,
          radius: 20,
        },
        {
          type: "planet",
          planetType: "Gas Giant",
          x: 230,
          y: -30,
          mass: 1100,
          radius: 14,
          vx: 0.8,
          vy: 6.0,
        },
      ],
      launches: 6,
      stableSeconds: 26,
      targetOrbits: 4,
      periodMin: 202,
      periodMax: 544,
      briefing: "Deep-field system. Heavier stars, longer stability demands, less forgiveness.",
      hint: "Apoapsis speed is where small nudges matter most.",
      stars: [700, 1200, 1800],
      reward: 1220,
    },
    {
      id: "ow-133",
      name: "Deep Field 43",
      star: "Sun-like",
      goalType: "period",
      bodies: [
        {
          type: "star",
          starClass: "G",
          x: 0,
          y: 0,
          mass: 9500,
          radius: 22,
        },
      ],
      launches: 6,
      stableSeconds: 26,
      targetOrbits: 4,
      periodMin: 208,
      periodMax: 548,
      briefing: "Deep-field system. Heavier stars, longer stability demands, less forgiveness.",
      hint: "Use the gas giant for a free gravity assist.",
      stars: [700, 1200, 1800],
      reward: 1240,
    },
    {
      id: "ow-134",
      name: "Deep Field 44",
      star: "Yellow-White",
      goalType: "multi",
      bodies: [
        {
          type: "star",
          starClass: "F",
          x: 0,
          y: 0,
          mass: 12350,
          radius: 23,
        },
        {
          type: "planet",
          planetType: "Ice",
          x: -190,
          y: 60,
          mass: 300,
          radius: 9,
          vx: 1.6,
          vy: -6.8,
        },
      ],
      launches: 6,
      stableSeconds: 26,
      targetOrbits: 4,
      periodMin: 208,
      periodMax: 552,
      briefing: "Deep-field system. Heavier stars, longer stability demands, less forgiveness.",
      hint: "Resonance: match periods, not positions.",
      stars: [700, 1200, 1800],
      reward: 1260,
    },
    {
      id: "ow-135",
      name: "Deep Field 45",
      star: "White Star",
      goalType: "slingshot",
      bodies: [
        {
          type: "star",
          starClass: "A",
          x: 0,
          y: 0,
          mass: 17100,
          radius: 26,
        },
        {
          type: "planet",
          planetType: "Gas Giant",
          x: 230,
          y: -30,
          mass: 1100,
          radius: 14,
          vx: 0.8,
          vy: 6.0,
        },
      ],
      launches: 6,
      stableSeconds: 26,
      targetOrbits: 4,
      periodMin: 208,
      periodMax: 556,
      briefing: "Deep-field system. Heavier stars, longer stability demands, less forgiveness.",
      hint: "Preview the full ellipse before releasing.",
      stars: [700, 1200, 1800],
      reward: 1280,
    },
    {
      id: "ow-136",
      name: "Deep Field 46",
      star: "Blue Giant",
      goalType: "binary",
      bodies: [
        {
          type: "star",
          starClass: "G",
          x: -100,
          y: 0,
          mass: 7600,
          radius: 15,
          vx: 0,
          vy: -2.0,
        },
        {
          type: "star",
          starClass: "K",
          x: 100,
          y: 0,
          mass: 7600,
          radius: 15,
          vx: 0,
          vy: 2.0,
        },
      ],
      launches: 6,
      stableSeconds: 27,
      targetOrbits: 4,
      periodMin: 214,
      periodMax: 560,
      briefing: "Deep-field system. Heavier stars, longer stability demands, less forgiveness.",
      hint: "Apoapsis speed is where small nudges matter most.",
      stars: [700, 1200, 1800],
      reward: 1300,
    },
    {
      id: "ow-137",
      name: "Deep Field 47",
      star: "Neutron Star",
      goalType: "resonance",
      bodies: [
        {
          type: "star",
          starClass: "NS",
          x: 0,
          y: 0,
          mass: 24700,
          radius: 31,
        },
      ],
      launches: 6,
      stableSeconds: 27,
      targetOrbits: 4,
      periodMin: 214,
      periodMax: 564,
      briefing: "Deep-field system. Heavier stars, longer stability demands, less forgiveness.",
      hint: "Use the gas giant for a free gravity assist.",
      stars: [700, 1200, 1800],
      reward: 1320,
    },
    {
      id: "ow-138",
      name: "Deep Field 48",
      star: "White Dwarf",
      goalType: "survive",
      bodies: [
        {
          type: "star",
          starClass: "WD",
          x: 0,
          y: 0,
          mass: 10450,
          radius: 22,
        },
        {
          type: "planet",
          planetType: "Gas Giant",
          x: 230,
          y: -30,
          mass: 1100,
          radius: 14,
          vx: 0.8,
          vy: 6.0,
        },
        {
          type: "planet",
          planetType: "Ice",
          x: -190,
          y: 60,
          mass: 300,
          radius: 9,
          vx: 1.6,
          vy: -6.8,
        },
      ],
      launches: 6,
      stableSeconds: 27,
      targetOrbits: 4,
      periodMin: 214,
      periodMax: 568,
      briefing: "Deep-field system. Heavier stars, longer stability demands, less forgiveness.",
      hint: "Resonance: match periods, not positions.",
      stars: [700, 1200, 1800],
      reward: 1340,
    },
    {
      id: "ow-139",
      name: "Deep Field 49",
      star: "Red Giant",
      goalType: "stable",
      bodies: [
        {
          type: "star",
          starClass: "RG",
          x: 0,
          y: 0,
          mass: 15200,
          radius: 25,
        },
      ],
      launches: 6,
      stableSeconds: 27,
      targetOrbits: 5,
      periodMin: 220,
      periodMax: 572,
      briefing: "Deep-field system. Heavier stars, longer stability demands, less forgiveness.",
      hint: "Preview the full ellipse before releasing.",
      stars: [700, 1200, 1800],
      reward: 1360,
    },
    {
      id: "ow-140",
      name: "Deep Field 50",
      star: "Binary Pair",
      goalType: "habitable",
      bodies: [
        {
          type: "star",
          starClass: "BIN",
          x: 0,
          y: 0,
          mass: 16150,
          radius: 26,
        },
      ],
      launches: 6,
      stableSeconds: 27,
      targetOrbits: 5,
      periodMin: 220,
      periodMax: 576,
      briefing: "Deep-field system. Heavier stars, longer stability demands, less forgiveness.",
      hint: "Apoapsis speed is where small nudges matter most.",
      stars: [700, 1200, 1800],
      reward: 1380,
    },
    {
      id: "ow-141",
      name: "Deep Field 51",
      star: "Red Dwarf",
      goalType: "period",
      bodies: [
        {
          type: "star",
          starClass: "M",
          x: 0,
          y: 0,
          mass: 4750,
          radius: 19,
        },
        {
          type: "planet",
          planetType: "Gas Giant",
          x: 230,
          y: -30,
          mass: 1100,
          radius: 14,
          vx: 0.8,
          vy: 6.0,
        },
      ],
      launches: 6,
      stableSeconds: 28,
      targetOrbits: 5,
      periodMin: 220,
      periodMax: 580,
      briefing: "Deep-field system. Heavier stars, longer stability demands, less forgiveness.",
      hint: "Use the gas giant for a free gravity assist.",
      stars: [700, 1200, 1800],
      reward: 1400,
    },
    {
      id: "ow-142",
      name: "Deep Field 52",
      star: "Orange Dwarf",
      goalType: "multi",
      bodies: [
        {
          type: "star",
          starClass: "K",
          x: 0,
          y: 0,
          mass: 7600,
          radius: 20,
        },
        {
          type: "planet",
          planetType: "Ice",
          x: -190,
          y: 60,
          mass: 300,
          radius: 9,
          vx: 1.6,
          vy: -6.8,
        },
      ],
      launches: 6,
      stableSeconds: 28,
      targetOrbits: 5,
      periodMin: 226,
      periodMax: 584,
      briefing: "Deep-field system. Heavier stars, longer stability demands, less forgiveness.",
      hint: "Resonance: match periods, not positions.",
      stars: [700, 1200, 1800],
      reward: 1420,
    },
    {
      id: "ow-143",
      name: "Deep Field 53",
      star: "Sun-like",
      goalType: "slingshot",
      bodies: [
        {
          type: "star",
          starClass: "G",
          x: 0,
          y: 0,
          mass: 9500,
          radius: 22,
        },
      ],
      launches: 6,
      stableSeconds: 28,
      targetOrbits: 5,
      periodMin: 226,
      periodMax: 588,
      briefing: "Deep-field system. Heavier stars, longer stability demands, less forgiveness.",
      hint: "Preview the full ellipse before releasing.",
      stars: [700, 1200, 1800],
      reward: 1440,
    },
    {
      id: "ow-144",
      name: "Deep Field 54",
      star: "Yellow-White",
      goalType: "binary",
      bodies: [
        {
          type: "star",
          starClass: "G",
          x: -100,
          y: 0,
          mass: 7600,
          radius: 15,
          vx: 0,
          vy: -2.0,
        },
        {
          type: "star",
          starClass: "K",
          x: 100,
          y: 0,
          mass: 7600,
          radius: 15,
          vx: 0,
          vy: 2.0,
        },
        {
          type: "planet",
          planetType: "Gas Giant",
          x: 230,
          y: -30,
          mass: 1100,
          radius: 14,
          vx: 0.8,
          vy: 6.0,
        },
      ],
      launches: 6,
      stableSeconds: 28,
      targetOrbits: 5,
      periodMin: 226,
      periodMax: 592,
      briefing: "Deep-field system. Heavier stars, longer stability demands, less forgiveness.",
      hint: "Apoapsis speed is where small nudges matter most.",
      stars: [700, 1200, 1800],
      reward: 1460,
    },
    {
      id: "ow-145",
      name: "Deep Field 55",
      star: "White Star",
      goalType: "resonance",
      bodies: [
        {
          type: "star",
          starClass: "A",
          x: 0,
          y: 0,
          mass: 17100,
          radius: 26,
        },
      ],
      launches: 7,
      stableSeconds: 28,
      targetOrbits: 5,
      periodMin: 232,
      periodMax: 596,
      briefing: "Deep-field system. Heavier stars, longer stability demands, less forgiveness.",
      hint: "Use the gas giant for a free gravity assist.",
      stars: [700, 1200, 1800],
      reward: 1480,
    },
  ];

  var G = 1; /* scaled gravitational constant for screen units */
  var SOFTENING = 36;
  var TUTORIAL = [
    'Drag anywhere on the canvas to aim a launch: the arrow is your velocity vector.',
    'Release to launch a planet. The dotted preview shows where gravity will take it.',
    'Launch sideways (tangentially) relative to the star for a round orbit.',
    'Too slow: you spiral into the star. Too fast: you escape the system forever.',
    'Keep planets stable for the required seconds to complete each system.',
    'Keys 1–4 set time warp, Space pauses, T toggles trails, R resets the system.',
    'Sandbox mode: add stars and planets of any mass, then watch chaos or clockwork emerge.'
  ];
  var ACHIEVEMENTS = [
    { id: 'ow-first', name: 'First Orbit', desc: 'Complete a stable orbit.' },
    { id: 'ow-habitable', name: 'Goldilocks', desc: 'Park a planet in the habitable zone.' },
    { id: 'ow-binary', name: 'Figure Eight', desc: 'Orbit a binary pair.' },
    { id: 'ow-five', name: 'System Architect', desc: 'Five stable planets at once.' },
    { id: 'ow-slingshot', name: 'Slingshot', desc: 'Gain speed from a gravity assist.' },
    { id: 'ow-master', name: 'Master Weaver', desc: 'Complete 40 systems.' }
  ];

  /* ---------------- n-body core (pure, testable) ---------------- */
  function makeBody(opts) {
    return {
      x: opts.x || 0, y: opts.y || 0,
      vx: opts.vx || 0, vy: opts.vy || 0,
      mass: opts.mass || 100,
      radius: opts.radius || 8,
      type: opts.type || 'planet',
      name: opts.name || opts.planetType || opts.starClass || 'Body',
      planetType: opts.planetType || null,
      starClass: opts.starClass || null,
      color: opts.color || null,
      fixed: !!opts.fixed,
      trail: [], age: 0, stableTime: 0, alive: true,
      launched: !!opts.launched, periapsis: Infinity, apoapsis: 0
    };
  }
  function accelerations(bodies) {
    var acc = bodies.map(function () { return { ax: 0, ay: 0 }; });
    for (var i = 0; i < bodies.length; i++) {
      for (var j = i + 1; j < bodies.length; j++) {
        var a = bodies[i], b = bodies[j];
        if (!a.alive || !b.alive) continue;
        var dx = b.x - a.x, dy = b.y - a.y;
        var d2 = dx * dx + dy * dy + SOFTENING;
        var d = Math.sqrt(d2);
        var f = G / (d2 * d);
        acc[i].ax += dx * f * b.mass;
        acc[i].ay += dy * f * b.mass;
        acc[j].ax -= dx * f * a.mass;
        acc[j].ay -= dy * f * a.mass;
      }
    }
    return acc;
  }
  /* Leapfrog (kick-drift-kick) integrator: stable energy behaviour for orbits. */
  function stepNBody(bodies, dt) {
    var acc = accelerations(bodies);
    var i, b;
    for (i = 0; i < bodies.length; i++) {
      b = bodies[i];
      if (!b.alive || b.fixed) continue;
      b.vx += acc[i].ax * dt * 0.5;
      b.vy += acc[i].ay * dt * 0.5;
    }
    for (i = 0; i < bodies.length; i++) {
      b = bodies[i];
      if (!b.alive || b.fixed) continue;
      b.x += b.vx * dt;
      b.y += b.vy * dt;
      b.age += dt;
    }
    acc = accelerations(bodies);
    for (i = 0; i < bodies.length; i++) {
      b = bodies[i];
      if (!b.alive || b.fixed) continue;
      b.vx += acc[i].ax * dt * 0.5;
      b.vy += acc[i].ay * dt * 0.5;
    }
    return bodies;
  }
  function totalEnergy(bodies) {
    var ke = 0, pe = 0, i, j;
    for (i = 0; i < bodies.length; i++) {
      var b = bodies[i];
      if (!b.alive) continue;
      ke += 0.5 * b.mass * (b.vx * b.vx + b.vy * b.vy);
      for (j = i + 1; j < bodies.length; j++) {
        var o = bodies[j];
        if (!o.alive) continue;
        var d = Math.sqrt((o.x - b.x) * (o.x - b.x) + (o.y - b.y) * (o.y - b.y) + SOFTENING);
        pe -= G * b.mass * o.mass / d;
      }
    }
    return { kinetic: ke, potential: pe, total: ke + pe };
  }
  function totalMomentum(bodies) {
    var px = 0, py = 0;
    bodies.forEach(function (b) {
      if (!b.alive) return;
      px += b.mass * b.vx;
      py += b.mass * b.vy;
    });
    return { px: px, py: py };
  }
  function circularSpeed(centralMass, radius) {
    return Math.sqrt(G * centralMass / Math.max(1, radius));
  }
  function escapeSpeed(centralMass, radius) {
    return Math.SQRT2 * circularSpeed(centralMass, radius);
  }
  /* Orbital elements of `body` relative to `central` (two-body approximation). */
  function orbitalElements(body, central) {
    var dx = body.x - central.x, dy = body.y - central.y;
    var dvx = body.vx - central.vx, dvy = body.vy - central.vy;
    var r = Math.sqrt(dx * dx + dy * dy);
    var v2 = dvx * dvx + dvy * dvy;
    var mu = G * (central.mass + body.mass);
    var energy = v2 / 2 - mu / r;
    var h = dx * dvy - dy * dvx; /* specific angular momentum */
    var ecc = Math.sqrt(Math.max(0, 1 + 2 * energy * h * h / (mu * mu)));
    var a = energy < 0 ? -mu / (2 * energy) : Infinity;
    var period = isFinite(a) ? 2 * Math.PI * Math.sqrt(a * a * a / mu) : Infinity;
    return {
      r: r, speed: Math.sqrt(v2), energy: energy, bound: energy < 0,
      eccentricity: ecc, semiMajor: a, period: period,
      periapsis: isFinite(a) ? a * (1 - ecc) : r,
      apoapsis: isFinite(a) ? a * (1 + ecc) : Infinity,
      angularMomentum: h
    };
  }
  function nearestStar(bodies, body) {
    var best = null, bestD = Infinity;
    bodies.forEach(function (b) {
      if (b === body || !b.alive || b.type !== 'star') return;
      var d = (b.x - body.x) * (b.x - body.x) + (b.y - body.y) * (b.y - body.y);
      if (d < bestD) { bestD = d; best = b; }
    });
    return best;
  }
  /* 0..1 stability: bound, not plunging, eccentricity moderate. */
  function stabilityScore(bodies, body) {
    var star = nearestStar(bodies, body);
    if (!star || !body.alive) return 0;
    var el = orbitalElements(body, star);
    if (!el.bound) return 0;
    if (el.periapsis < star.radius + body.radius + 4) return 0.1;
    var eccScore = clamp(1 - el.eccentricity, 0, 1);
    var distScore = el.r > star.radius * 2.2 ? 1 : el.r / (star.radius * 2.2);
    return clamp(eccScore * 0.65 + distScore * 0.35, 0, 1);
  }
  function predictTrajectory(bodies, probe, steps, dt) {
    var sim = bodies.filter(function (b) { return b.alive; }).map(function (b) {
      return makeBody({ x: b.x, y: b.y, vx: b.vx, vy: b.vy, mass: b.mass, radius: b.radius, type: b.type, fixed: b.fixed });
    });
    var p = makeBody({ x: probe.x, y: probe.y, vx: probe.vx, vy: probe.vy, mass: probe.mass || 60, radius: 7 });
    sim.push(p);
    var points = [];
    steps = steps || 260; dt = dt || 0.045;
    for (var i = 0; i < steps; i++) {
      stepNBody(sim, dt);
      if (i % 4 === 0) points.push({ x: p.x, y: p.y });
      var crashed = sim.some(function (b) {
        return b !== p && b.type === 'star' &&
          (b.x - p.x) * (b.x - p.x) + (b.y - p.y) * (b.y - p.y) < (b.radius + 4) * (b.radius + 4);
      });
      if (crashed) { points.push({ x: p.x, y: p.y, crash: true }); break; }
      if (Math.abs(p.x) > 1400 || Math.abs(p.y) > 1100) { points.push({ x: p.x, y: p.y, escaped: true }); break; }
    }
    return points;
  }
  function checkCollisions(bodies) {
    var events = [];
    for (var i = 0; i < bodies.length; i++) {
      for (var j = i + 1; j < bodies.length; j++) {
        var a = bodies[i], b = bodies[j];
        if (!a.alive || !b.alive) continue;
        var dx = b.x - a.x, dy = b.y - a.y;
        var rr = a.radius + b.radius;
        if (dx * dx + dy * dy < rr * rr * 0.72) {
          var big = a.mass >= b.mass ? a : b;
          var small = big === a ? b : a;
          if (big.type === 'star' && small.type !== 'star') {
            small.alive = false;
            events.push({ type: 'consumed', body: small, by: big });
          } else if (a.type === 'star' && b.type === 'star') {
            events.push({ type: 'star-collision', body: small, by: big });
            small.alive = false;
            big.mass += small.mass;
            big.radius = Math.sqrt(big.radius * big.radius + small.radius * small.radius);
          } else {
            var totalMass = a.mass + b.mass;
            big.vx = (a.vx * a.mass + b.vx * b.mass) / totalMass;
            big.vy = (a.vy * a.mass + b.vy * b.mass) / totalMass;
            big.x = (a.x * a.mass + b.x * b.mass) / totalMass;
            big.y = (a.y * a.mass + b.y * b.mass) / totalMass;
            big.mass = totalMass;
            big.radius = Math.sqrt(a.radius * a.radius + b.radius * b.radius) * 0.92;
            small.alive = false;
            events.push({ type: 'merged', body: small, by: big });
          }
        }
      }
    }
    return events;
  }
  function createSystem(level) {
    var bodies = (level ? level.bodies : [{ type: 'star', starClass: 'G', x: 0, y: 0, mass: 9000, radius: 22 }])
      .map(function (spec) {
        var b = makeBody(spec);
        var star = STAR_CLASSES.filter(function (s) { return s.spectralClass === spec.starClass; })[0];
        var planet = PLANET_TYPES.filter(function (p) { return p.name === spec.planetType; })[0];
        if (star) b.color = star.color;
        if (planet) b.color = planet.color;
        return b;
      });
    return { bodies: bodies, time: 0, level: level || null };
  }
  function goalState(system, level) {
    var launched = system.bodies.filter(function (b) { return b.launched && b.alive; });
    var stable = launched.filter(function (b) { return stabilityScore(system.bodies, b) > 0.45; });
    var bestStable = launched.reduce(function (m, b) { return Math.max(m, b.stableTime); }, 0);
    var result = {
      launched: launched.length, stable: stable.length,
      bestStableTime: bestStable, done: false, frac: 0, label: ''
    };
    if (!level) return result;
    switch (level.goalType) {
      case 'multi':
      case 'resonance':
        result.done = stable.length >= level.targetOrbits && bestStable >= level.stableSeconds;
        result.frac = clamp(stable.length / level.targetOrbits * 0.6 + bestStable / level.stableSeconds * 0.4, 0, 1);
        result.label = stable.length + '/' + level.targetOrbits + ' stable planets';
        break;
      case 'habitable': {
        var star = system.bodies.filter(function (b) { return b.type === 'star'; })[0];
        var inZone = launched.filter(function (b) {
          var d = Math.sqrt((b.x - star.x) * (b.x - star.x) + (b.y - star.y) * (b.y - star.y));
          return d > 120 && d < 230 && stabilityScore(system.bodies, b) > 0.4;
        });
        result.done = inZone.length > 0 && bestStable >= level.stableSeconds;
        result.frac = clamp((inZone.length ? 0.5 : 0) + bestStable / level.stableSeconds * 0.5, 0, 1);
        result.label = inZone.length ? 'In the habitable zone!' : 'Aim for the green ring';
        break;
      }
      case 'period': {
        var ok = launched.some(function (b) {
          var s = nearestStar(system.bodies, b);
          if (!s) return false;
          var el = orbitalElements(b, s);
          return el.bound && el.period >= level.periodMin && el.period <= level.periodMax;
        });
        result.done = ok && bestStable >= level.stableSeconds * 0.6;
        result.frac = clamp((ok ? 0.6 : 0) + bestStable / level.stableSeconds * 0.4, 0, 1);
        result.label = 'Target period ' + level.periodMin + '–' + level.periodMax + 's';
        break;
      }
      default:
        result.done = stable.length >= 1 && bestStable >= level.stableSeconds;
        result.frac = clamp(bestStable / level.stableSeconds, 0, 1);
        result.label = 'Stable for ' + bestStable.toFixed(1) + '/' + level.stableSeconds + 's';
    }
    return result;
  }
  function levelScore(level, launchesUsed, seconds, stableCount) {
    var s = 600 + level.reward + stableCount * 150;
    s += Math.max(0, (level.launches - launchesUsed) * 120);
    s -= Math.round(seconds * 2);
    return Math.max(50, s);
  }

  WBP.OrbitWeaver = {
    STAR_CLASSES: STAR_CLASSES, PLANET_TYPES: PLANET_TYPES, LEVELS: LEVELS,
    TUTORIAL: TUTORIAL, ACHIEVEMENTS: ACHIEVEMENTS, G: G,
    makeBody: makeBody, stepNBody: stepNBody, accelerations: accelerations,
    totalEnergy: totalEnergy, totalMomentum: totalMomentum,
    circularSpeed: circularSpeed, escapeSpeed: escapeSpeed,
    orbitalElements: orbitalElements, stabilityScore: stabilityScore,
    predictTrajectory: predictTrajectory, checkCollisions: checkCollisions,
    createSystem: createSystem, goalState: goalState, levelScore: levelScore,
    nearestStar: nearestStar
  };

  /* ---------------- app UI ---------------- */
  function openApp(host, ctx) {
    var store = C.makeStore(ctx, 'orbit-weaver:');
    var shell = C.makeShell(host, { title: 'Orbit Weaver', icon: '🪐', theme: 'ga-theme-orbit', width: 960, height: 640 });
    var canvas = shell.canvas, g2 = shell.ctx2d;
    var disposers = [], particles = new C.ParticlePool(500);
    var mode = 'menu', level = null, levelIdx = 0;
    var system = createSystem(null);
    var paused = false, finished = false, warp = 1, showTrails = true;
    var launchesUsed = 0, elapsed = 0, selectedPlanet = PLANET_TYPES[15];
    var aim = null, stars = [];
    var rand = C.rng(4242);
    for (var i = 0; i < 220; i++) {
      stars.push({ x: rand() * canvas.width, y: rand() * canvas.height, r: rand() * 1.6 + 0.3, tw: rand() * 6.28 });
    }
    function toWorld(p) { return { x: p.x - canvas.width / 2, y: p.y - canvas.height / 2 }; }
    function toScreen(x, y) { return { x: x + canvas.width / 2, y: y + canvas.height / 2 }; }
    function updateHud() {
      var gs = level ? goalState(system, level) : null;
      shell.setHud(level
        ? '🪐 ' + level.name + ' · ' + gs.label + ' · 🚀 ' + launchesUsed + '/' + level.launches +
          ' launches · ⏱ ' + C.fmtTime(elapsed) + ' · ⭐ ' + store.totalStars()
        : mode === 'sandbox' ? '🧪 Sandbox · ' + system.bodies.filter(function (b) { return b.alive; }).length + ' bodies'
        : '⭐ ' + store.totalStars() + ' · 🏆 ' + store.best('score'));
    }
    function startLevel(idx) {
      levelIdx = idx; level = LEVELS[idx];
      system = createSystem(level);
      launchesUsed = 0; elapsed = 0; finished = false; paused = false; mode = 'play';
      shell.hideOverlay(); buildSide(); updateHud();
      shell.toast(level.name + ' — ' + level.briefing);
    }
    function startSandbox() {
      mode = 'sandbox'; level = null;
      system = createSystem(null);
      finished = false; paused = false;
      shell.hideOverlay(); buildSide(); updateHud();
      shell.toast('Sandbox: drag to launch, add stars from the panel.');
    }
    function launch(x, y, vx, vy) {
      var body = makeBody({
        x: x, y: y, vx: vx, vy: vy,
        mass: 60 * selectedPlanet.massMul,
        radius: Math.max(5, selectedPlanet.radius),
        type: 'planet', planetType: selectedPlanet.name,
        color: selectedPlanet.color, launched: true
      });
      system.bodies.push(body);
      launchesUsed++;
      C.audio.sfx('launch');
      var star = nearestStar(system.bodies, body);
      if (star) {
        var el = orbitalElements(body, star);
        if (el.bound && el.eccentricity < 0.35) {
          C.audio.sfx('orbit');
          shell.toast('🌀 Beautiful near-circular orbit! e=' + el.eccentricity.toFixed(2) + ' · period ' + el.period.toFixed(1) + 's');
        } else if (!el.bound) shell.toast('💨 Escape trajectory — that one is leaving.');
        else shell.toast('🥚 Elliptical orbit, e=' + el.eccentricity.toFixed(2));
      }
      updateHud();
      return body;
    }
    function finish(won) {
      if (finished) return;
      finished = true;
      var gs = goalState(system, level);
      var score = won ? levelScore(level, launchesUsed, elapsed, gs.stable) : gs.stable * 80;
      var starCount = won ? C.starRating(score, level.stars) : 0;
      if (won) {
        store.setStars(level.id, starCount);
        store.unlockTo(levelIdx + 2);
        store.recordBest('score', score);
        C.audio.sfx('win');
        particles.burst(canvas.width / 2, 220, 90, { color: ['#ffd23f', '#8ab6ff', '#7bf1a8'], speed: 220, shape: 'star' });
      } else C.audio.sfx('lose');
      shell.showOverlay(function (card) {
        var col = shell.menuCard(card, won ? '🪐 Orbit woven!' : '💥 System lost',
          'Score ' + score + ' · Launches ' + launchesUsed + ' · ' + '★'.repeat(starCount) + '☆'.repeat(3 - starCount));
        if (won && levelIdx + 1 < LEVELS.length) {
          col.appendChild(C.button('▶ Next system', function () { startLevel(levelIdx + 1); }, 'ga-btn-primary'));
        }
        col.appendChild(C.button('↻ Retry', function () { startLevel(levelIdx); }));
        col.appendChild(C.button('🗺 Star map', showLevels));
        col.appendChild(C.button('🏠 Menu', showMenu));
      });
    }
    function showLevels() {
      shell.showOverlay(function (card) {
        card.appendChild(C.el('h2', 'ga-card-title', 'Star Systems'));
        card.appendChild(C.el('p', 'ga-card-sub', LEVELS.length + ' systems · ⭐ ' + store.totalStars()));
        shell.levelGrid(card, LEVELS, store.unlocked(), store.stars(), startLevel);
        var col = C.el('div', 'ga-menu-col');
        col.appendChild(C.button('← Back', showMenu));
        card.appendChild(col);
      });
    }
    function showMenu() {
      mode = 'menu';
      shell.showOverlay(function (card) {
        var col = shell.menuCard(card, '🪐 Orbit Weaver',
          'Real n-body gravity. Drag to launch planets into stable orbits.');
        col.appendChild(C.button('▶ Continue — system ' + Math.min(store.unlocked(), LEVELS.length), function () {
          startLevel(Math.min(store.unlocked() - 1, LEVELS.length - 1));
        }, 'ga-btn-primary'));
        col.appendChild(C.button('🗺 Star map', showLevels));
        col.appendChild(C.button('🧪 Sandbox universe', startSandbox));
        col.appendChild(C.button('❓ How to play', function () {
          shell.showOverlay(function (c2) { shell.tutorialCard(c2, 'How to play', TUTORIAL, showMenu); });
        }));
        col.appendChild(C.toggle('Sound', !C.audio.muted, function (v) { C.audio.setMuted(!v); }));
      });
      updateHud();
    }
    function buildSide() {
      shell.side.innerHTML = '';
      shell.side.appendChild(C.el('div', 'ga-side-title', 'Planet type'));
      var grid = C.el('div', 'ga-planet-grid');
      PLANET_TYPES.forEach(function (p) {
        var b = C.button(p.icon, function () { selectedPlanet = p; buildSide(); },
          'ga-planet-btn' + (selectedPlanet.name === p.name ? ' ga-active' : ''));
        b.title = p.name + ' — ' + p.description;
        grid.appendChild(b);
      });
      shell.side.appendChild(grid);
      shell.side.appendChild(C.el('div', 'ga-info',
        '<b>' + selectedPlanet.icon + ' ' + selectedPlanet.name + '</b><br>' + selectedPlanet.description +
        '<br>Mass ×' + selectedPlanet.massMul + ' · Habitability ' + Math.round(selectedPlanet.habitability * 100) + '%'));
      if (level) {
        shell.side.appendChild(C.el('div', 'ga-info', '🎯 ' + level.briefing + '<br>💡 ' + level.hint));
      }
      shell.side.appendChild(C.el('div', 'ga-side-title', 'Time warp'));
      var warpRow = C.el('div', 'ga-tools');
      [0.5, 1, 2, 4].forEach(function (w) {
        warpRow.appendChild(C.button(w + '×', function () { warp = w; buildSide(); },
          'ga-tool-btn' + (warp === w ? ' ga-active' : '')));
      });
      shell.side.appendChild(warpRow);
      shell.side.appendChild(C.toggle('Trails', showTrails, function (v) { showTrails = v; }));
      if (mode === 'sandbox') {
        shell.side.appendChild(C.button('⭐ Add star (random)', function () {
          var sc = STAR_CLASSES[(Math.random() * STAR_CLASSES.length) | 0];
          var a = Math.random() * Math.PI * 2, r = 140 + Math.random() * 160;
          var body = makeBody({
            x: Math.cos(a) * r, y: Math.sin(a) * r,
            vx: -Math.sin(a) * 3, vy: Math.cos(a) * 3,
            mass: 6000 * sc.massMul, radius: 14 + sc.massMul * 5,
            type: 'star', starClass: sc.spectralClass, color: sc.color
          });
          system.bodies.push(body);
          shell.toast('⭐ ' + sc.name + ' added');
        }, 'ga-wide-btn'));
        shell.side.appendChild(C.button('🗑 Clear planets', function () {
          system.bodies = system.bodies.filter(function (b) { return b.type === 'star'; });
        }, 'ga-wide-btn'));
      }
      shell.side.appendChild(C.button('↻ Reset system', function () {
        if (level) startLevel(levelIdx); else startSandbox();
      }, 'ga-wide-btn'));
      var info = C.el('div', 'ga-info');
      info.id = 'ga-orbit-info';
      shell.side.appendChild(info);
    }
    shell.topBtns.appendChild(C.button('⏸', function () { paused = !paused; }, 'ga-icon-btn'));
    shell.topBtns.appendChild(C.button('🏠', showMenu, 'ga-icon-btn'));
    if (ctx && ctx.close) shell.topBtns.appendChild(C.button('✕', function () { ctx.close(); }, 'ga-icon-btn'));
    shell.bottom.appendChild(C.el('span', 'ga-hint',
      'Drag to aim & launch · 1–4 time warp · Space pause · T trails · R reset · Esc menu'));
    C.bindPointer(canvas, {
      down: function (p) {
        if (mode === 'menu' || finished) return;
        aim = { start: toWorld(p), current: toWorld(p) };
      },
      move: function (p, last, isDown) {
        if (aim && isDown) aim.current = toWorld(p);
      },
      up: function () {
        if (!aim || mode === 'menu' || finished) { aim = null; return; }
        var vx = (aim.current.x - aim.start.x) * 0.055;
        var vy = (aim.current.y - aim.start.y) * 0.055;
        var speed = Math.sqrt(vx * vx + vy * vy);
        if (speed > 0.6) {
          if (mode === 'play' && launchesUsed >= level.launches) {
            shell.toast('No launches left — reset with R');
            C.audio.sfx('error');
          } else {
            launch(aim.start.x, aim.start.y, vx, vy);
          }
        }
        aim = null;
      }
    }, disposers);
    C.bindKeys({
      down: function (ev) {
        if (ev.key === ' ') { paused = !paused; ev.preventDefault(); }
        else if (ev.key === 'Escape') showMenu();
        else if (ev.key.toLowerCase() === 't') { showTrails = !showTrails; buildSide(); }
        else if (ev.key.toLowerCase() === 'r') { if (level) startLevel(levelIdx); }
        else if (ev.key >= '1' && ev.key <= '4') warp = [0.5, 1, 2, 4][Number(ev.key) - 1];
      }
    }, disposers);
    function update(dt) {
      if (paused || finished || mode === 'menu') return;
      elapsed += dt;
      var simDt = Math.min(dt, 0.033) * warp;
      var sub = 3;
      for (var s = 0; s < sub; s++) stepNBody(system.bodies, simDt / sub);
      system.time += simDt;
      var events = checkCollisions(system.bodies);
      events.forEach(function (e) {
        var pos = toScreen(e.body.x, e.body.y);
        particles.burst(pos.x, pos.y, 34, { color: ['#ff8c42', '#ffd23f', '#ffffff'], speed: 190 });
        C.audio.sfx('boom');
        shell.toast(e.type === 'consumed' ? '☀️ A planet fell into the star!'
          : e.type === 'merged' ? '💥 Planets merged into a bigger world!'
          : '💥 Stellar collision!');
      });
      system.bodies.forEach(function (b) {
        if (!b.alive) return;
        if (showTrails && (system.time * 60 | 0) % 2 === 0) {
          b.trail.push({ x: b.x, y: b.y });
          if (b.trail.length > 240) b.trail.shift();
        }
        if (b.launched) {
          var score = stabilityScore(system.bodies, b);
          if (score > 0.45) b.stableTime += simDt;
          else b.stableTime = Math.max(0, b.stableTime - simDt * 0.5);
          if (Math.abs(b.x) > 1500 || Math.abs(b.y) > 1200) {
            b.alive = false;
            shell.toast('💨 A planet escaped the system.');
          }
        }
      });
      if (mode === 'play' && level) {
        var gs = goalState(system, level);
        if (gs.done) finish(true);
        else if (launchesUsed >= level.launches && gs.launched === 0 && elapsed > 3) finish(false);
      }
    }
    function render() {
      g2.fillStyle = '#05060f';
      g2.fillRect(0, 0, canvas.width, canvas.height);
      var t = Date.now() / 1000;
      stars.forEach(function (s) {
        g2.globalAlpha = 0.35 + 0.4 * Math.abs(Math.sin(t + s.tw));
        g2.fillStyle = '#cfe4ff';
        g2.beginPath(); g2.arc(s.x, s.y, s.r, 0, Math.PI * 2); g2.fill();
      });
      g2.globalAlpha = 1;
      /* habitable zone */
      if (level && level.goalType === 'habitable') {
        var star0 = system.bodies.filter(function (b) { return b.type === 'star'; })[0];
        if (star0) {
          var c = toScreen(star0.x, star0.y);
          g2.strokeStyle = 'rgba(123,241,168,.5)';
          g2.lineWidth = 46;
          g2.globalAlpha = 0.16 + 0.05 * Math.sin(t * 2);
          g2.beginPath(); g2.arc(c.x, c.y, 175, 0, Math.PI * 2); g2.stroke();
          g2.globalAlpha = 1;
          C.drawText(g2, '🌍 habitable zone', c.x, c.y - 196, { size: 14, align: 'center', color: '#7bf1a8' });
        }
      }
      /* trails */
      if (showTrails) {
        system.bodies.forEach(function (b) {
          if (!b.alive || b.trail.length < 2) return;
          g2.strokeStyle = b.color || '#8ab6ff';
          g2.globalAlpha = 0.4;
          g2.lineWidth = b.type === 'star' ? 2.5 : 1.6;
          g2.beginPath();
          b.trail.forEach(function (p, i) {
            var s = toScreen(p.x, p.y);
            if (i === 0) g2.moveTo(s.x, s.y); else g2.lineTo(s.x, s.y);
          });
          g2.stroke();
          g2.globalAlpha = 1;
        });
      }
      /* aim preview */
      if (aim) {
        var vx = (aim.current.x - aim.start.x) * 0.055;
        var vy = (aim.current.y - aim.start.y) * 0.055;
        var pts = predictTrajectory(system.bodies,
          { x: aim.start.x, y: aim.start.y, vx: vx, vy: vy, mass: 60 * selectedPlanet.massMul }, 300, 0.045);
        g2.fillStyle = '#ffffff';
        pts.forEach(function (p, i) {
          var s = toScreen(p.x, p.y);
          g2.globalAlpha = clamp(1 - i / pts.length, 0.08, 0.9);
          g2.beginPath(); g2.arc(s.x, s.y, p.crash ? 5 : 2.4, 0, Math.PI * 2); g2.fill();
          if (p.crash) C.drawText(g2, '💥', s.x, s.y - 10, { size: 18, align: 'center' });
          if (p.escaped) C.drawText(g2, '💨', s.x, s.y - 10, { size: 18, align: 'center' });
        });
        g2.globalAlpha = 1;
        var a0 = toScreen(aim.start.x, aim.start.y);
        var a1 = toScreen(aim.current.x, aim.current.y);
        g2.strokeStyle = '#ffd23f'; g2.lineWidth = 3;
        g2.beginPath(); g2.moveTo(a0.x, a0.y); g2.lineTo(a1.x, a1.y); g2.stroke();
        C.drawText(g2, selectedPlanet.icon, a0.x, a0.y + 8, { size: 26, align: 'center' });
        C.drawText(g2, 'v=' + Math.sqrt(vx * vx + vy * vy).toFixed(1), a1.x + 10, a1.y,
          { size: 14, bold: true, color: '#ffd23f' });
      }
      /* bodies */
      system.bodies.forEach(function (b) {
        if (!b.alive) return;
        var s = toScreen(b.x, b.y);
        if (b.type === 'star') {
          var glow = g2.createRadialGradient(s.x, s.y, b.radius * 0.4, s.x, s.y, b.radius * 3.2);
          glow.addColorStop(0, b.color || '#ffd23f');
          glow.addColorStop(0.35, 'rgba(255,190,80,.45)');
          glow.addColorStop(1, 'rgba(255,160,60,0)');
          g2.fillStyle = glow;
          g2.fillRect(s.x - b.radius * 3.2, s.y - b.radius * 3.2, b.radius * 6.4, b.radius * 6.4);
          g2.fillStyle = b.color || '#ffd23f';
          g2.beginPath(); g2.arc(s.x, s.y, b.radius, 0, Math.PI * 2); g2.fill();
          g2.fillStyle = 'rgba(255,255,255,.75)';
          g2.beginPath(); g2.arc(s.x - b.radius * 0.3, s.y - b.radius * 0.3, b.radius * 0.42, 0, Math.PI * 2); g2.fill();
        } else {
          var planet = PLANET_TYPES.filter(function (p) { return p.name === b.planetType; })[0];
          g2.fillStyle = b.color || '#8ab6ff';
          g2.beginPath(); g2.arc(s.x, s.y, b.radius, 0, Math.PI * 2); g2.fill();
          g2.fillStyle = 'rgba(0,0,0,.28)';
          g2.beginPath(); g2.arc(s.x + b.radius * 0.38, s.y + b.radius * 0.2, b.radius * 0.82, 0, Math.PI * 2); g2.fill();
          if (planet && planet.name === 'Ringed') {
            g2.strokeStyle = 'rgba(230,210,170,.8)'; g2.lineWidth = 3;
            g2.beginPath(); g2.ellipse(s.x, s.y, b.radius * 1.9, b.radius * 0.55, -0.35, 0, Math.PI * 2); g2.stroke();
          }
          if (b.launched && level) {
            var frac = clamp(b.stableTime / level.stableSeconds, 0, 1);
            if (frac > 0) {
              g2.strokeStyle = '#7bf1a8'; g2.lineWidth = 3;
              g2.beginPath();
              g2.arc(s.x, s.y, b.radius + 7, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * frac);
              g2.stroke();
            }
          }
        }
      });
      particles.draw(g2);
      if (paused && mode !== 'menu') {
        g2.fillStyle = 'rgba(0,0,0,.45)';
        g2.fillRect(0, 0, canvas.width, canvas.height);
        C.drawText(g2, '⏸ Paused', canvas.width / 2, canvas.height / 2, { size: 32, bold: true, align: 'center' });
      }
    }
    var hudTimer = 0;
    var loop = C.rafLoop(function (dt) {
      update(dt);
      particles.update(dt);
      render();
      hudTimer += dt;
      if (hudTimer > 0.3) {
        hudTimer = 0; updateHud();
        var info = document.getElementById('ga-orbit-info');
        if (info) {
          var e = totalEnergy(system.bodies);
          info.innerHTML = '⚡ Energy ' + C.fmtNum(e.total) + ' · Bodies ' +
            system.bodies.filter(function (b) { return b.alive; }).length;
        }
      }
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
    WBP.registerApp({ id: 'orbit-weaver', name: 'Orbit Weaver', icon: '🪐', category: 'games', open: openApp });
  }
})(typeof window !== 'undefined' ? window : globalThis);

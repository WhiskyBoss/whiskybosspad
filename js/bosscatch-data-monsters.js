/* BossCatch — monster data (132 original species)
   Copyright (c) WhiskyBoss, All Rights Reserved. Original monsters, names and art.
   Fingerprint: BOSSCATCH-WBP-1003-7A41C9E2 */
(function () {
  'use strict';
  var root = (typeof window !== 'undefined') ? window : globalThis;
  root.WBP = root.WBP || {};
  var BC = root.WBP.BossCatch = root.WBP.BossCatch || {};
  BC.MONSTERS = [
    {
      id: 1,
      name: "Cindkit",
      genus: "Ember Cub",
      types: ["fire"],
      stage: 1,
      chain: 1,
      evolvesFrom: null,
      evolution: {
        to: 2,
        method: "level",
        item: null,
        level: 16
      },
      baseStats: {
        hp: 50,
        atk: 66,
        def: 45,
        spa: 41,
        spd: 51,
        spe: 57
      },
      catchRate: 190,
      baseXp: 62,
      growth: "fast",
      rarity: "common",
      habitats: ["grassland", "volcano"],
      abilities: ["ember-heart", "heatproof"],
      heightM: 0.63,
      weightKg: 4.2,
      genderRatio: 0.5,
      baseFriendship: 70,
      eggGroups: ["field", "monster"],
      trainingYield: {
        hp: 1
      },
      learnset: [
        {
          level: 1,
          move: 42,
          moveName: "Furnace Breath"
        },
        {
          level: 1,
          move: 48,
          moveName: "Core Eruption"
        },
        {
          level: 5,
          move: 1,
          moveName: "Quick Jab"
        },
        {
          level: 9,
          move: 41,
          moveName: "Soot Veil"
        },
        {
          level: 13,
          move: 33,
          moveName: "Charcoal Toss"
        },
        {
          level: 17,
          move: 34,
          moveName: "Inferno Spiral"
        },
        {
          level: 21,
          move: 26,
          moveName: "Ember Spray"
        },
        {
          level: 25,
          move: 35,
          moveName: "Warmth Veil"
        },
        {
          level: 29,
          move: 27,
          moveName: "Magma Surge"
        },
        {
          level: 34,
          move: 28,
          moveName: "Flame Waltz"
        },
        {
          level: 39,
          move: 7,
          moveName: "Cheer Rally"
        },
        {
          level: 44,
          move: 47,
          moveName: "Phoenix Plume"
        },
        {
          level: 50,
          move: 8,
          moveName: "Sneak Tap"
        },
        {
          level: 57,
          move: 40,
          moveName: "Wildfire Rush"
        }
      ],
      sprite: {
        plan: "quadruped",
        primary: "#e8641e",
        secondary: "#ffd23f",
        accent: "#7a2d0e",
        shinyPrimary: "#ffd23f",
        shinySecondary: "#e8641e",
        shinyAccent: "#ffffff",
        markings: ["spots", "tail-tip"],
        eyes: "round",
        tail: "flame",
        ears: "pointed",
        scale: 0.75,
        horns: 0,
        wings: false,
        patternNote: "Its markings darken before rain."
      },
      cry: [12, 12, 11, 0],
      dex: "Cindkit, the Ember Cub. It has a mane that smoulders brighter when it is pleased. A bold species most often found around grassland and volcano habitats.",
      behavior: "In the wild, Cindkit is bold. It marks its territory near grassland edges and answers a trainer's whistle with a chirp.",
      diet: "charred berries and warm ash cakes",
      temperament: "bold",
      fieldGuide: {
        tracks: "three-toed prints, about 4 cm across, often beside grassland paths.",
        call: "A rising call, loudest at dawn.",
        season: "Most active in spring; numbers dip in autumn.",
        trainerTips: [
          "Lower its HP before throwing a BossBall.",
          "Status such as sleep sharply raises catch odds.",
          "Its fire typing shapes which moves to bring.",
          "Feed it Bossberries to raise friendship."
        ]
      },
      shinyRate: 256
    },
    {
      id: 2,
      name: "Cindhound",
      genus: "Ember Cub",
      types: ["fire"],
      stage: 2,
      chain: 1,
      evolvesFrom: 1,
      evolution: {
        to: 3,
        method: "level",
        item: null,
        level: 32
      },
      baseStats: {
        hp: 71,
        atk: 92,
        def: 68,
        spa: 57,
        spd: 64,
        spe: 79
      },
      catchRate: 120,
      baseXp: 142,
      growth: "fast",
      rarity: "uncommon",
      habitats: ["grassland", "volcano"],
      abilities: ["ember-heart", "heatproof"],
      heightM: 1.17,
      weightKg: 34.9,
      genderRatio: 0.5,
      baseFriendship: 50,
      eggGroups: ["field", "monster"],
      trainingYield: {
        hp: 2
      },
      learnset: [
        {
          level: 1,
          move: 30,
          moveName: "Kindling Kick"
        },
        {
          level: 1,
          move: 36,
          moveName: "Scorch Mark"
        },
        {
          level: 5,
          move: 10,
          moveName: "Focus Breath"
        },
        {
          level: 9,
          move: 2,
          moveName: "Body Slammer"
        },
        {
          level: 13,
          move: 11,
          moveName: "Trip Wire"
        },
        {
          level: 17,
          move: 3,
          moveName: "Echo Shout"
        },
        {
          level: 21,
          move: 43,
          moveName: "Spark Shower"
        },
        {
          level: 25,
          move: 4,
          moveName: "Swift Kick"
        },
        {
          level: 29,
          move: 44,
          moveName: "Blast Furnace"
        },
        {
          level: 34,
          move: 45,
          moveName: "Ember Guard"
        },
        {
          level: 39,
          move: 37,
          moveName: "Pyre Dance"
        },
        {
          level: 44,
          move: 29,
          moveName: "Ash Cloud"
        },
        {
          level: 50,
          move: 38,
          moveName: "Heat Mirage"
        },
        {
          level: 57,
          move: 31,
          moveName: "Blaze Horn"
        }
      ],
      sprite: {
        plan: "quadruped",
        primary: "#e8641e",
        secondary: "#ffd23f",
        accent: "#7a2d0e",
        shinyPrimary: "#ffd23f",
        shinySecondary: "#e8641e",
        shinyAccent: "#ffffff",
        markings: ["stripes", "ear-tips"],
        eyes: "sharp",
        tail: "fin",
        ears: "round",
        scale: 1.03,
        horns: 1,
        wings: false,
        patternNote: "Trainers read its mood from its markings."
      },
      cry: [0, 5, 0, 9, 5],
      dex: "Cindhound, the Ember Cub. It has a mane that smoulders brighter when it is pleased. A bold species most often found around grassland and volcano habitats.",
      behavior: "In the wild, Cindhound is bold. It marks its territory near grassland edges and answers a trainer's whistle with a chirp.",
      diet: "charred berries and warm ash cakes",
      temperament: "bold",
      fieldGuide: {
        tracks: "three-toed prints, about 7 cm across, often beside grassland paths.",
        call: "A rising call, loudest at dawn.",
        season: "Most active in spring; numbers dip in autumn.",
        trainerTips: [
          "Lower its HP before throwing a BossBall.",
          "Status such as sleep sharply raises catch odds.",
          "Its fire typing shapes which moves to bring.",
          "Feed it Bossberries to raise friendship."
        ]
      },
      shinyRate: 256
    },
    {
      id: 3,
      name: "Cindmane",
      genus: "Ember Cub",
      types: ["fire"],
      stage: 3,
      chain: 1,
      evolvesFrom: 2,
      evolution: null,
      baseStats: {
        hp: 83,
        atk: 114,
        def: 81,
        spa: 72,
        spd: 84,
        spe: 98
      },
      catchRate: 60,
      baseXp: 236,
      growth: "fast",
      rarity: "uncommon",
      habitats: ["grassland", "volcano"],
      abilities: ["ember-heart", "heatproof"],
      heightM: 1.6,
      weightKg: 63.5,
      genderRatio: 0.5,
      baseFriendship: 35,
      eggGroups: ["field", "monster"],
      trainingYield: {
        hp: 3
      },
      learnset: [
        {
          level: 1,
          move: 48,
          moveName: "Core Eruption"
        },
        {
          level: 1,
          move: 6,
          moveName: "Guard Stance"
        },
        {
          level: 5,
          move: 41,
          moveName: "Soot Veil"
        },
        {
          level: 9,
          move: 33,
          moveName: "Charcoal Toss"
        },
        {
          level: 13,
          move: 25,
          moveName: "Cinder Lash"
        },
        {
          level: 17,
          move: 34,
          moveName: "Inferno Spiral"
        },
        {
          level: 21,
          move: 26,
          moveName: "Ember Spray"
        },
        {
          level: 25,
          move: 5,
          moveName: "Headlong Rush"
        },
        {
          level: 29,
          move: 46,
          moveName: "Cinder Rain"
        },
        {
          level: 34,
          move: 7,
          moveName: "Cheer Rally"
        },
        {
          level: 39,
          move: 47,
          moveName: "Phoenix Plume"
        },
        {
          level: 44,
          move: 39,
          moveName: "Coal Cannon"
        },
        {
          level: 50,
          move: 40,
          moveName: "Wildfire Rush"
        },
        {
          level: 57,
          move: 32,
          moveName: "Solar Flarelet"
        }
      ],
      sprite: {
        plan: "quadruped",
        primary: "#e8641e",
        secondary: "#ffd23f",
        accent: "#7a2d0e",
        shinyPrimary: "#ffd23f",
        shinySecondary: "#e8641e",
        shinyAccent: "#ffffff",
        markings: ["belly-patch", "back-saddle"],
        eyes: "sleepy",
        tail: "spike",
        ears: "horns",
        scale: 1.31,
        horns: 2,
        wings: false,
        patternNote: "No two individuals share the exact pattern."
      },
      cry: [11, 0, 7, 11, 4, 7],
      dex: "Cindmane, the Ember Cub. It has a mane that smoulders brighter when it is pleased. A bold species most often found around grassland and volcano habitats.",
      behavior: "In the wild, Cindmane is bold. It marks its territory near grassland edges and answers a trainer's whistle with a chirp.",
      diet: "charred berries and warm ash cakes",
      temperament: "bold",
      fieldGuide: {
        tracks: "three-toed prints, about 10 cm across, often beside grassland paths.",
        call: "A rising call, loudest at dawn.",
        season: "Most active in spring; numbers dip in autumn.",
        trainerTips: [
          "Lower its HP before throwing a BossBall.",
          "Status such as sleep sharply raises catch odds.",
          "Its fire typing shapes which moves to bring.",
          "Feed it Bossberries to raise friendship."
        ]
      },
      shinyRate: 256
    },
    {
      id: 4,
      name: "Embralet",
      genus: "Magma Golem",
      types: ["fire"],
      stage: 1,
      chain: 2,
      evolvesFrom: null,
      evolution: {
        to: 5,
        method: "level",
        item: null,
        level: 17
      },
      baseStats: {
        hp: 62,
        atk: 50,
        def: 66,
        spa: 43,
        spd: 66,
        spe: 28
      },
      catchRate: 190,
      baseXp: 63,
      growth: "medium",
      rarity: "uncommon",
      habitats: ["volcano", "cave"],
      abilities: ["heatproof", "rock-head"],
      heightM: 0.36,
      weightKg: 9.9,
      genderRatio: 0.5,
      baseFriendship: 70,
      eggGroups: ["water", "dragon"],
      trainingYield: {
        atk: 1
      },
      learnset: [
        {
          level: 1,
          move: 36,
          moveName: "Scorch Mark"
        },
        {
          level: 1,
          move: 42,
          moveName: "Furnace Breath"
        },
        {
          level: 5,
          move: 9,
          moveName: "Double Slapstick"
        },
        {
          level: 9,
          move: 1,
          moveName: "Quick Jab"
        },
        {
          level: 13,
          move: 10,
          moveName: "Focus Breath"
        },
        {
          level: 17,
          move: 2,
          moveName: "Body Slammer"
        },
        {
          level: 21,
          move: 3,
          moveName: "Echo Shout"
        },
        {
          level: 25,
          move: 43,
          moveName: "Spark Shower"
        },
        {
          level: 29,
          move: 35,
          moveName: "Warmth Veil"
        },
        {
          level: 34,
          move: 44,
          moveName: "Blast Furnace"
        },
        {
          level: 39,
          move: 28,
          moveName: "Flame Waltz"
        },
        {
          level: 44,
          move: 37,
          moveName: "Pyre Dance"
        },
        {
          level: 50,
          move: 29,
          moveName: "Ash Cloud"
        },
        {
          level: 57,
          move: 8,
          moveName: "Sneak Tap"
        }
      ],
      sprite: {
        plan: "golem",
        primary: "#2e7fd9",
        secondary: "#bfe8ff",
        accent: "#123a63",
        shinyPrimary: "#bfe8ff",
        shinySecondary: "#2e7fd9",
        shinyAccent: "#ffffff",
        markings: ["stripes", "freckles"],
        eyes: "sharp",
        tail: "leaf",
        ears: "horns",
        scale: 0.75,
        horns: 0,
        wings: false,
        patternNote: "Trainers read its mood from its markings."
      },
      cry: [4, 4, 7, 4],
      dex: "Embralet, the Magma Golem. It has cracks of living lava along its shoulders. A patient species most often found around volcano and cave habitats.",
      behavior: "In the wild, Embralet is patient. It marks its territory near volcano edges and answers a trainer's whistle with a rumble.",
      diet: "obsidian grit and sulfur crystals",
      temperament: "patient",
      fieldGuide: {
        tracks: "round prints, about 4 cm across, often beside volcano paths.",
        call: "A falling call, loudest at dusk.",
        season: "Most active in summer; numbers dip in winter.",
        trainerTips: [
          "Lower its HP before throwing a BossBall.",
          "Status such as sleep sharply raises catch odds.",
          "Its fire typing shapes which moves to bring.",
          "Feed it Bossberries to raise friendship."
        ]
      },
      shinyRate: 256
    },
    {
      id: 5,
      name: "Embraforge",
      genus: "Magma Golem",
      types: ["fire", "rock"],
      stage: 2,
      chain: 2,
      evolvesFrom: 4,
      evolution: {
        to: 6,
        method: "level",
        item: null,
        level: 33
      },
      baseStats: {
        hp: 97,
        atk: 62,
        def: 97,
        spa: 63,
        spd: 84,
        spe: 40
      },
      catchRate: 120,
      baseXp: 143,
      growth: "medium",
      rarity: "rare",
      habitats: ["volcano", "cave"],
      abilities: ["heatproof", "rock-head"],
      heightM: 1.18,
      weightKg: 28.2,
      genderRatio: 0.5,
      baseFriendship: 50,
      eggGroups: ["water", "dragon"],
      trainingYield: {
        atk: 2
      },
      learnset: [
        {
          level: 1,
          move: 126,
          moveName: "Crystal Shard"
        },
        {
          level: 1,
          move: 36,
          moveName: "Scorch Mark"
        },
        {
          level: 5,
          move: 129,
          moveName: "Fossil Strike"
        },
        {
          level: 9,
          move: 10,
          moveName: "Focus Breath"
        },
        {
          level: 13,
          move: 122,
          moveName: "Stone Edgelet"
        },
        {
          level: 17,
          move: 3,
          moveName: "Echo Shout"
        },
        {
          level: 21,
          move: 43,
          moveName: "Spark Shower"
        },
        {
          level: 25,
          move: 140,
          moveName: "Diamond Dust"
        },
        {
          level: 29,
          move: 133,
          moveName: "Mountain Press"
        },
        {
          level: 34,
          move: 29,
          moveName: "Ash Cloud"
        },
        {
          level: 39,
          move: 47,
          moveName: "Phoenix Plume"
        },
        {
          level: 44,
          move: 143,
          moveName: "Monolith Slam"
        },
        {
          level: 50,
          move: 40,
          moveName: "Wildfire Rush"
        },
        {
          level: 57,
          move: 136,
          moveName: "Tectonic Shift"
        }
      ],
      sprite: {
        plan: "golem",
        primary: "#2e7fd9",
        secondary: "#bfe8ff",
        accent: "#123a63",
        shinyPrimary: "#bfe8ff",
        shinySecondary: "#2e7fd9",
        shinyAccent: "#ffffff",
        markings: ["belly-patch", "ring-bands"],
        eyes: "sleepy",
        tail: "curl",
        ears: "antlers",
        scale: 1.03,
        horns: 1,
        wings: false,
        patternNote: "No two individuals share the exact pattern."
      },
      cry: [11, 11, 2, 5, 0],
      dex: "Embraforge, the Magma Golem. It has cracks of living lava along its shoulders. A patient species most often found around volcano and cave habitats.",
      behavior: "In the wild, Embraforge is patient. It marks its territory near volcano edges and answers a trainer's whistle with a rumble.",
      diet: "obsidian grit and sulfur crystals",
      temperament: "patient",
      fieldGuide: {
        tracks: "round prints, about 7 cm across, often beside volcano paths.",
        call: "A falling call, loudest at dusk.",
        season: "Most active in summer; numbers dip in winter.",
        trainerTips: [
          "Lower its HP before throwing a BossBall.",
          "Status such as sleep sharply raises catch odds.",
          "Its fire typing shapes which moves to bring.",
          "Feed it Bossberries to raise friendship."
        ]
      },
      shinyRate: 256
    },
    {
      id: 6,
      name: "Embracoloss",
      genus: "Magma Golem",
      types: ["fire", "rock"],
      stage: 3,
      chain: 2,
      evolvesFrom: 5,
      evolution: null,
      baseStats: {
        hp: 113,
        atk: 80,
        def: 117,
        spa: 69,
        spd: 107,
        spe: 55
      },
      catchRate: 60,
      baseXp: 237,
      growth: "medium",
      rarity: "rare",
      habitats: ["volcano", "cave"],
      abilities: ["heatproof", "rock-head"],
      heightM: 1.45,
      weightKg: 53.2,
      genderRatio: 0.5,
      baseFriendship: 35,
      eggGroups: ["water", "dragon"],
      trainingYield: {
        atk: 3
      },
      learnset: [
        {
          level: 1,
          move: 6,
          moveName: "Guard Stance"
        },
        {
          level: 1,
          move: 132,
          moveName: "Dust Devil"
        },
        {
          level: 5,
          move: 129,
          moveName: "Fossil Strike"
        },
        {
          level: 9,
          move: 25,
          moveName: "Cinder Lash"
        },
        {
          level: 13,
          move: 122,
          moveName: "Stone Edgelet"
        },
        {
          level: 17,
          move: 2,
          moveName: "Body Slammer"
        },
        {
          level: 21,
          move: 43,
          moveName: "Spark Shower"
        },
        {
          level: 25,
          move: 139,
          moveName: "Basalt Column"
        },
        {
          level: 29,
          move: 125,
          moveName: "Quarry Slam"
        },
        {
          level: 34,
          move: 46,
          moveName: "Cinder Rain"
        },
        {
          level: 39,
          move: 143,
          moveName: "Monolith Slam"
        },
        {
          level: 44,
          move: 39,
          moveName: "Coal Cannon"
        },
        {
          level: 50,
          move: 136,
          moveName: "Tectonic Shift"
        },
        {
          level: 57,
          move: 32,
          moveName: "Solar Flarelet"
        }
      ],
      sprite: {
        plan: "golem",
        primary: "#2e7fd9",
        secondary: "#bfe8ff",
        accent: "#123a63",
        shinyPrimary: "#bfe8ff",
        shinySecondary: "#2e7fd9",
        shinyAccent: "#ffffff",
        markings: ["face-mask", "star-mark"],
        eyes: "star",
        tail: "ribbon",
        ears: "fins",
        scale: 1.31,
        horns: 2,
        wings: false,
        patternNote: "Its pattern glows faintly after a BossBall catch."
      },
      cry: [11, 9, 11, 4, 0, 12],
      dex: "Embracoloss, the Magma Golem. It has cracks of living lava along its shoulders. A patient species most often found around volcano and cave habitats.",
      behavior: "In the wild, Embracoloss is patient. It marks its territory near volcano edges and answers a trainer's whistle with a rumble.",
      diet: "obsidian grit and sulfur crystals",
      temperament: "patient",
      fieldGuide: {
        tracks: "round prints, about 10 cm across, often beside volcano paths.",
        call: "A falling call, loudest at dusk.",
        season: "Most active in summer; numbers dip in winter.",
        trainerTips: [
          "Lower its HP before throwing a BossBall.",
          "Status such as sleep sharply raises catch odds.",
          "Its fire typing shapes which moves to bring.",
          "Feed it Bossberries to raise friendship."
        ]
      },
      shinyRate: 256
    },
    {
      id: 7,
      name: "Pyrrix",
      genus: "Cinder Wyrm",
      types: ["fire"],
      stage: 1,
      chain: 3,
      evolvesFrom: null,
      evolution: {
        to: 8,
        method: "level",
        item: null,
        level: 18
      },
      baseStats: {
        hp: 53,
        atk: 36,
        def: 43,
        spa: 70,
        spd: 56,
        spe: 54
      },
      catchRate: 190,
      baseXp: 64,
      growth: "slow",
      rarity: "rare",
      habitats: ["volcano", "summit"],
      abilities: ["flash-fire-heart", "dragon-heart"],
      heightM: 0.58,
      weightKg: 9.4,
      genderRatio: 0.875,
      baseFriendship: 70,
      eggGroups: ["grass", "fairy"],
      trainingYield: {
        def: 1
      },
      learnset: [
        {
          level: 1,
          move: 12,
          moveName: "Boomerang Toss"
        },
        {
          level: 1,
          move: 30,
          moveName: "Kindling Kick"
        },
        {
          level: 5,
          move: 10,
          moveName: "Focus Breath"
        },
        {
          level: 9,
          move: 11,
          moveName: "Trip Wire"
        },
        {
          level: 13,
          move: 3,
          moveName: "Echo Shout"
        },
        {
          level: 17,
          move: 4,
          moveName: "Swift Kick"
        },
        {
          level: 21,
          move: 44,
          moveName: "Blast Furnace"
        },
        {
          level: 25,
          move: 5,
          moveName: "Headlong Rush"
        },
        {
          level: 29,
          move: 45,
          moveName: "Ember Guard"
        },
        {
          level: 34,
          move: 37,
          moveName: "Pyre Dance"
        },
        {
          level: 39,
          move: 29,
          moveName: "Ash Cloud"
        },
        {
          level: 44,
          move: 46,
          moveName: "Cinder Rain"
        },
        {
          level: 50,
          move: 38,
          moveName: "Heat Mirage"
        },
        {
          level: 57,
          move: 31,
          moveName: "Blaze Horn"
        }
      ],
      sprite: {
        plan: "winged",
        primary: "#3fae4a",
        secondary: "#d8f7a0",
        accent: "#14532d",
        shinyPrimary: "#d8f7a0",
        shinySecondary: "#3fae4a",
        shinyAccent: "#ffffff",
        markings: ["belly-patch", "chevron"],
        eyes: "sleepy",
        tail: "fin",
        ears: "fins",
        scale: 0.75,
        horns: 0,
        wings: true,
        patternNote: "No two individuals share the exact pattern."
      },
      cry: [12, 0, 5, 12],
      dex: "Pyrrix, the Cinder Wyrm. It has wings edged with translucent ember membrane. A proud species most often found around volcano and summit habitats.",
      behavior: "In the wild, Pyrrix is proud. It marks its territory near volcano edges and answers a trainer's whistle with a chime.",
      diet: "roasted pine nuts and hot spring algae",
      temperament: "proud",
      fieldGuide: {
        tracks: "clawed prints, about 4 cm across, often beside volcano paths.",
        call: "A two-note call, loudest at midday.",
        season: "Most active in autumn; numbers dip in spring.",
        trainerTips: [
          "Lower its HP before throwing a BossBall.",
          "Status such as sleep sharply raises catch odds.",
          "Its fire typing shapes which moves to bring.",
          "Feed it Bossberries to raise friendship."
        ]
      },
      shinyRate: 256
    },
    {
      id: 8,
      name: "Pyrrath",
      genus: "Cinder Wyrm",
      types: ["fire", "dragon"],
      stage: 2,
      chain: 3,
      evolvesFrom: 7,
      evolution: {
        to: 9,
        method: "level",
        item: null,
        level: 34
      },
      baseStats: {
        hp: 69,
        atk: 57,
        def: 65,
        spa: 95,
        spd: 74,
        spe: 71
      },
      catchRate: 120,
      baseXp: 144,
      growth: "slow",
      rarity: "common",
      habitats: ["volcano", "summit"],
      abilities: ["flash-fire-heart", "dragon-heart"],
      heightM: 0.9,
      weightKg: 40.8,
      genderRatio: 0.875,
      baseFriendship: 50,
      eggGroups: ["grass", "fairy"],
      trainingYield: {
        def: 2
      },
      learnset: [
        {
          level: 1,
          move: 12,
          moveName: "Boomerang Toss"
        },
        {
          level: 1,
          move: 210,
          moveName: "Chaos Scale"
        },
        {
          level: 5,
          move: 193,
          moveName: "Drake Claw"
        },
        {
          level: 9,
          move: 1,
          moveName: "Quick Jab"
        },
        {
          level: 13,
          move: 203,
          moveName: "Rune Dragon"
        },
        {
          level: 17,
          move: 196,
          moveName: "Wyrm Coil"
        },
        {
          level: 21,
          move: 5,
          moveName: "Headlong Rush"
        },
        {
          level: 25,
          move: 45,
          moveName: "Ember Guard"
        },
        {
          level: 29,
          move: 214,
          moveName: "Primordial Breath"
        },
        {
          level: 34,
          move: 38,
          moveName: "Heat Mirage"
        },
        {
          level: 39,
          move: 207,
          moveName: "Dragon Meteor"
        },
        {
          level: 44,
          move: 31,
          moveName: "Blaze Horn"
        },
        {
          level: 50,
          move: 200,
          moveName: "Dragon Dancelet"
        },
        {
          level: 57,
          move: 8,
          moveName: "Sneak Tap"
        }
      ],
      sprite: {
        plan: "winged",
        primary: "#3fae4a",
        secondary: "#d8f7a0",
        accent: "#14532d",
        shinyPrimary: "#d8f7a0",
        shinySecondary: "#3fae4a",
        shinyAccent: "#ffffff",
        markings: ["face-mask", "mottled"],
        eyes: "star",
        tail: "spike",
        ears: "tufts",
        scale: 1.03,
        horns: 1,
        wings: true,
        patternNote: "Its pattern glows faintly after a BossBall catch."
      },
      cry: [9, 9, 0, 0, 9],
      dex: "Pyrrath, the Cinder Wyrm. It has wings edged with translucent ember membrane. A proud species most often found around volcano and summit habitats.",
      behavior: "In the wild, Pyrrath is proud. It marks its territory near volcano edges and answers a trainer's whistle with a chime.",
      diet: "roasted pine nuts and hot spring algae",
      temperament: "proud",
      fieldGuide: {
        tracks: "clawed prints, about 7 cm across, often beside volcano paths.",
        call: "A two-note call, loudest at midday.",
        season: "Most active in autumn; numbers dip in spring.",
        trainerTips: [
          "Lower its HP before throwing a BossBall.",
          "Status such as sleep sharply raises catch odds.",
          "Its fire typing shapes which moves to bring.",
          "Feed it Bossberries to raise friendship."
        ]
      },
      shinyRate: 256
    },
    {
      id: 9,
      name: "Pyrragon",
      genus: "Cinder Wyrm",
      types: ["fire", "dragon"],
      stage: 3,
      chain: 3,
      evolvesFrom: 8,
      evolution: null,
      baseStats: {
        hp: 81,
        atk: 78,
        def: 87,
        spa: 126,
        spd: 101,
        spe: 91
      },
      catchRate: 60,
      baseXp: 238,
      growth: "slow",
      rarity: "very-rare",
      habitats: ["volcano", "summit"],
      abilities: ["flash-fire-heart", "dragon-heart"],
      heightM: 1.58,
      weightKg: 52.4,
      genderRatio: 0.875,
      baseFriendship: 35,
      eggGroups: ["grass", "fairy"],
      trainingYield: {
        def: 3
      },
      learnset: [
        {
          level: 1,
          move: 210,
          moveName: "Chaos Scale"
        },
        {
          level: 1,
          move: 48,
          moveName: "Core Eruption"
        },
        {
          level: 5,
          move: 1,
          moveName: "Quick Jab"
        },
        {
          level: 9,
          move: 41,
          moveName: "Soot Veil"
        },
        {
          level: 13,
          move: 34,
          moveName: "Inferno Spiral"
        },
        {
          level: 17,
          move: 203,
          moveName: "Rune Dragon"
        },
        {
          level: 21,
          move: 27,
          moveName: "Magma Surge"
        },
        {
          level: 25,
          move: 11,
          moveName: "Trip Wire"
        },
        {
          level: 29,
          move: 196,
          moveName: "Wyrm Coil"
        },
        {
          level: 34,
          move: 4,
          moveName: "Swift Kick"
        },
        {
          level: 39,
          move: 213,
          moveName: "Astral Dragon"
        },
        {
          level: 44,
          move: 206,
          moveName: "Primal Roar"
        },
        {
          level: 50,
          move: 199,
          moveName: "Sky Serpent"
        },
        {
          level: 57,
          move: 8,
          moveName: "Sneak Tap"
        }
      ],
      sprite: {
        plan: "winged",
        primary: "#3fae4a",
        secondary: "#d8f7a0",
        accent: "#14532d",
        shinyPrimary: "#d8f7a0",
        shinySecondary: "#3fae4a",
        shinyAccent: "#ffffff",
        markings: ["tail-tip", "spots"],
        eyes: "dot",
        tail: "club",
        ears: "none",
        scale: 1.31,
        horns: 2,
        wings: true,
        patternNote: "Wild ones rub their markings against Bossberry trees."
      },
      cry: [4, 11, 2, 7, 2, 12],
      dex: "Pyrragon, the Cinder Wyrm. It has wings edged with translucent ember membrane. A proud species most often found around volcano and summit habitats.",
      behavior: "In the wild, Pyrragon is proud. It marks its territory near volcano edges and answers a trainer's whistle with a chime.",
      diet: "roasted pine nuts and hot spring algae",
      temperament: "proud",
      fieldGuide: {
        tracks: "clawed prints, about 10 cm across, often beside volcano paths.",
        call: "A two-note call, loudest at midday.",
        season: "Most active in autumn; numbers dip in spring.",
        trainerTips: [
          "Lower its HP before throwing a BossBall.",
          "Status such as sleep sharply raises catch odds.",
          "Its fire typing shapes which moves to bring.",
          "Feed it Bossberries to raise friendship."
        ]
      },
      shinyRate: 256
    },
    {
      id: 10,
      name: "Flarin",
      genus: "Flare Finch",
      types: ["fire"],
      stage: 1,
      chain: 4,
      evolvesFrom: null,
      evolution: {
        to: 11,
        method: "level",
        item: null,
        level: 19
      },
      baseStats: {
        hp: 40,
        atk: 56,
        def: 39,
        spa: 52,
        spd: 42,
        spe: 82
      },
      catchRate: 190,
      baseXp: 65,
      growth: "medium-slow",
      rarity: "common",
      habitats: ["grassland", "summit"],
      abilities: ["ember-heart", "heatproof"],
      heightM: 0.64,
      weightKg: 8.6,
      genderRatio: 0.25,
      baseFriendship: 70,
      eggGroups: ["mineral", "amorphous"],
      trainingYield: {
        spa: 1
      },
      learnset: [
        {
          level: 1,
          move: 6,
          moveName: "Guard Stance"
        },
        {
          level: 1,
          move: 12,
          moveName: "Boomerang Toss"
        },
        {
          level: 5,
          move: 33,
          moveName: "Charcoal Toss"
        },
        {
          level: 9,
          move: 25,
          moveName: "Cinder Lash"
        },
        {
          level: 13,
          move: 26,
          moveName: "Ember Spray"
        },
        {
          level: 17,
          move: 5,
          moveName: "Headlong Rush"
        },
        {
          level: 21,
          move: 46,
          moveName: "Cinder Rain"
        },
        {
          level: 25,
          move: 38,
          moveName: "Heat Mirage"
        },
        {
          level: 29,
          move: 7,
          moveName: "Cheer Rally"
        },
        {
          level: 34,
          move: 47,
          moveName: "Phoenix Plume"
        },
        {
          level: 39,
          move: 39,
          moveName: "Coal Cannon"
        },
        {
          level: 44,
          move: 31,
          moveName: "Blaze Horn"
        },
        {
          level: 50,
          move: 40,
          moveName: "Wildfire Rush"
        },
        {
          level: 57,
          move: 32,
          moveName: "Solar Flarelet"
        }
      ],
      sprite: {
        plan: "bird",
        primary: "#e8c51c",
        secondary: "#fff3a0",
        accent: "#7a5c00",
        shinyPrimary: "#fff3a0",
        shinySecondary: "#e8c51c",
        shinyAccent: "#ffffff",
        markings: ["face-mask", "stripes"],
        eyes: "star",
        tail: "curl",
        ears: "none",
        scale: 0.75,
        horns: 0,
        wings: true,
        patternNote: "Its pattern glows faintly after a BossBall catch."
      },
      cry: [9, 4, 11, 5],
      dex: "Flarin, the Flare Finch. It has tail feathers that leave brief ribbons of sparks. A restless species most often found around grassland and summit habitats.",
      behavior: "In the wild, Flarin is restless. It marks its territory near grassland edges and answers a trainer's whistle with a growl.",
      diet: "sunflower seeds toasted by its own breath",
      temperament: "restless",
      fieldGuide: {
        tracks: "webbed prints, about 4 cm across, often beside grassland paths.",
        call: "A buzzing call, loudest at midnight.",
        season: "Most active in winter; numbers dip in summer.",
        trainerTips: [
          "Lower its HP before throwing a BossBall.",
          "Status such as sleep sharply raises catch odds.",
          "Its fire typing shapes which moves to bring.",
          "Feed it Bossberries to raise friendship."
        ]
      },
      shinyRate: 256
    },
    {
      id: 11,
      name: "Flaret",
      genus: "Flare Finch",
      types: ["fire"],
      stage: 2,
      chain: 4,
      evolvesFrom: 10,
      evolution: {
        to: 12,
        method: "item",
        item: "volt-stone",
        level: null
      },
      baseStats: {
        hp: 72,
        atk: 75,
        def: 58,
        spa: 74,
        spd: 57,
        spe: 112
      },
      catchRate: 120,
      baseXp: 145,
      growth: "medium-slow",
      rarity: "uncommon",
      habitats: ["grassland", "summit"],
      abilities: ["ember-heart", "heatproof"],
      heightM: 0.92,
      weightKg: 39.7,
      genderRatio: 0.25,
      baseFriendship: 50,
      eggGroups: ["mineral", "amorphous"],
      trainingYield: {
        spa: 2
      },
      learnset: [
        {
          level: 1,
          move: 36,
          moveName: "Scorch Mark"
        },
        {
          level: 1,
          move: 42,
          moveName: "Furnace Breath"
        },
        {
          level: 5,
          move: 9,
          moveName: "Double Slapstick"
        },
        {
          level: 9,
          move: 1,
          moveName: "Quick Jab"
        },
        {
          level: 13,
          move: 41,
          moveName: "Soot Veil"
        },
        {
          level: 17,
          move: 10,
          moveName: "Focus Breath"
        },
        {
          level: 21,
          move: 2,
          moveName: "Body Slammer"
        },
        {
          level: 25,
          move: 34,
          moveName: "Inferno Spiral"
        },
        {
          level: 29,
          move: 43,
          moveName: "Spark Shower"
        },
        {
          level: 34,
          move: 35,
          moveName: "Warmth Veil"
        },
        {
          level: 39,
          move: 27,
          moveName: "Magma Surge"
        },
        {
          level: 44,
          move: 28,
          moveName: "Flame Waltz"
        },
        {
          level: 50,
          move: 29,
          moveName: "Ash Cloud"
        },
        {
          level: 57,
          move: 8,
          moveName: "Sneak Tap"
        }
      ],
      sprite: {
        plan: "bird",
        primary: "#e8c51c",
        secondary: "#fff3a0",
        accent: "#7a5c00",
        shinyPrimary: "#fff3a0",
        shinySecondary: "#e8c51c",
        shinyAccent: "#ffffff",
        markings: ["tail-tip", "belly-patch"],
        eyes: "dot",
        tail: "ribbon",
        ears: "crystal",
        scale: 1.03,
        horns: 1,
        wings: true,
        patternNote: "Wild ones rub their markings against Bossberry trees."
      },
      cry: [0, 9, 7, 5, 9],
      dex: "Flaret, the Flare Finch. It has tail feathers that leave brief ribbons of sparks. A restless species most often found around grassland and summit habitats.",
      behavior: "In the wild, Flaret is restless. It marks its territory near grassland edges and answers a trainer's whistle with a growl.",
      diet: "sunflower seeds toasted by its own breath",
      temperament: "restless",
      fieldGuide: {
        tracks: "webbed prints, about 7 cm across, often beside grassland paths.",
        call: "A buzzing call, loudest at midnight.",
        season: "Most active in winter; numbers dip in summer.",
        trainerTips: [
          "Lower its HP before throwing a BossBall.",
          "Status such as sleep sharply raises catch odds.",
          "Its fire typing shapes which moves to bring.",
          "Feed it Bossberries to raise friendship."
        ]
      },
      shinyRate: 256
    },
    {
      id: 12,
      name: "Flarhawk",
      genus: "Flare Finch",
      types: ["fire"],
      stage: 3,
      chain: 4,
      evolvesFrom: 11,
      evolution: null,
      baseStats: {
        hp: 79,
        atk: 92,
        def: 81,
        spa: 90,
        spd: 74,
        spe: 144
      },
      catchRate: 60,
      baseXp: 239,
      growth: "medium-slow",
      rarity: "uncommon",
      habitats: ["grassland", "summit"],
      abilities: ["ember-heart", "heatproof"],
      heightM: 1.55,
      weightKg: 53.6,
      genderRatio: 0.25,
      baseFriendship: 35,
      eggGroups: ["mineral", "amorphous"],
      trainingYield: {
        spa: 3
      },
      learnset: [
        {
          level: 1,
          move: 12,
          moveName: "Boomerang Toss"
        },
        {
          level: 1,
          move: 30,
          moveName: "Kindling Kick"
        },
        {
          level: 5,
          move: 25,
          moveName: "Cinder Lash"
        },
        {
          level: 9,
          move: 11,
          moveName: "Trip Wire"
        },
        {
          level: 13,
          move: 4,
          moveName: "Swift Kick"
        },
        {
          level: 17,
          move: 44,
          moveName: "Blast Furnace"
        },
        {
          level: 21,
          move: 5,
          moveName: "Headlong Rush"
        },
        {
          level: 25,
          move: 45,
          moveName: "Ember Guard"
        },
        {
          level: 29,
          move: 37,
          moveName: "Pyre Dance"
        },
        {
          level: 34,
          move: 46,
          moveName: "Cinder Rain"
        },
        {
          level: 39,
          move: 38,
          moveName: "Heat Mirage"
        },
        {
          level: 44,
          move: 39,
          moveName: "Coal Cannon"
        },
        {
          level: 50,
          move: 31,
          moveName: "Blaze Horn"
        },
        {
          level: 57,
          move: 32,
          moveName: "Solar Flarelet"
        }
      ],
      sprite: {
        plan: "bird",
        primary: "#e8c51c",
        secondary: "#fff3a0",
        accent: "#7a5c00",
        shinyPrimary: "#fff3a0",
        shinySecondary: "#e8c51c",
        shinyAccent: "#ffffff",
        markings: ["ear-tips", "face-mask"],
        eyes: "angry",
        tail: "none",
        ears: "pointed",
        scale: 1.31,
        horns: 2,
        wings: true,
        patternNote: "The pattern shifts a little each evolution."
      },
      cry: [4, 4, 7, 2, 5, 5],
      dex: "Flarhawk, the Flare Finch. It has tail feathers that leave brief ribbons of sparks. A restless species most often found around grassland and summit habitats.",
      behavior: "In the wild, Flarhawk is restless. It marks its territory near grassland edges and answers a trainer's whistle with a growl.",
      diet: "sunflower seeds toasted by its own breath",
      temperament: "restless",
      fieldGuide: {
        tracks: "webbed prints, about 10 cm across, often beside grassland paths.",
        call: "A buzzing call, loudest at midnight.",
        season: "Most active in winter; numbers dip in summer.",
        trainerTips: [
          "Lower its HP before throwing a BossBall.",
          "Status such as sleep sharply raises catch odds.",
          "Its fire typing shapes which moves to bring.",
          "Feed it Bossberries to raise friendship."
        ]
      },
      shinyRate: 256
    },
    {
      id: 13,
      name: "Bubblet",
      genus: "Bubble Sprite",
      types: ["water"],
      stage: 1,
      chain: 5,
      evolvesFrom: null,
      evolution: {
        to: 14,
        method: "level",
        item: null,
        level: 20
      },
      baseStats: {
        hp: 56,
        atk: 60,
        def: 54,
        spa: 48,
        spd: 50,
        spe: 48
      },
      catchRate: 190,
      baseXp: 66,
      growth: "fast",
      rarity: "uncommon",
      habitats: ["beach", "lake"],
      abilities: ["swift-swim", "water-veil"],
      heightM: 0.67,
      weightKg: 5.4,
      genderRatio: 0.0,
      baseFriendship: 70,
      eggGroups: ["flying", "field"],
      trainingYield: {
        spd: 1
      },
      learnset: [
        {
          level: 1,
          move: 66,
          moveName: "Undertow Pull"
        },
        {
          level: 1,
          move: 72,
          moveName: "Leviathan Call"
        },
        {
          level: 5,
          move: 1,
          moveName: "Quick Jab"
        },
        {
          level: 9,
          move: 65,
          moveName: "River Song"
        },
        {
          level: 13,
          move: 57,
          moveName: "Surf Rider"
        },
        {
          level: 17,
          move: 58,
          moveName: "Droplet Barrage"
        },
        {
          level: 21,
          move: 50,
          moveName: "Tide Slap"
        },
        {
          level: 25,
          move: 59,
          moveName: "Geyser Burst"
        },
        {
          level: 29,
          move: 51,
          moveName: "Whirlpool Spin"
        },
        {
          level: 34,
          move: 52,
          moveName: "Mist Veil"
        },
        {
          level: 39,
          move: 7,
          moveName: "Cheer Rally"
        },
        {
          level: 44,
          move: 71,
          moveName: "Abyssal Jet"
        },
        {
          level: 50,
          move: 8,
          moveName: "Sneak Tap"
        },
        {
          level: 57,
          move: 64,
          moveName: "Pearl Cannon"
        }
      ],
      sprite: {
        plan: "blob",
        primary: "#9a7b4f",
        secondary: "#e8d8b0",
        accent: "#4a3520",
        shinyPrimary: "#e8d8b0",
        shinySecondary: "#9a7b4f",
        shinyAccent: "#ffffff",
        markings: ["tail-tip", "tail-tip"],
        eyes: "dot",
        tail: "spike",
        ears: "pointed",
        scale: 0.75,
        horns: 0,
        wings: false,
        patternNote: "Wild ones rub their markings against Bossberry trees."
      },
      cry: [2, 11, 9, 0],
      dex: "Bubblet, the Bubble Sprite. It has a translucent bubble crest that pops when startled. A cheerful species most often found around beach and lake habitats.",
      behavior: "In the wild, Bubblet is cheerful. It marks its territory near beach edges and answers a trainer's whistle with a trill.",
      diet: "plankton broth and melon rind",
      temperament: "cheerful",
      fieldGuide: {
        tracks: "hoof-like prints, about 4 cm across, often beside beach paths.",
        call: "A bell-like call, loudest at dawn.",
        season: "Most active in spring; numbers dip in autumn.",
        trainerTips: [
          "Lower its HP before throwing a BossBall.",
          "Status such as sleep sharply raises catch odds.",
          "Its water typing shapes which moves to bring.",
          "Feed it Bossberries to raise friendship."
        ]
      },
      shinyRate: 256
    },
    {
      id: 14,
      name: "Bubboon",
      genus: "Bubble Sprite",
      types: ["water"],
      stage: 2,
      chain: 5,
      evolvesFrom: 13,
      evolution: {
        to: 15,
        method: "level",
        item: null,
        level: 36
      },
      baseStats: {
        hp: 71,
        atk: 72,
        def: 77,
        spa: 72,
        spd: 80,
        spe: 74
      },
      catchRate: 120,
      baseXp: 146,
      growth: "fast",
      rarity: "rare",
      habitats: ["beach", "lake"],
      abilities: ["swift-swim", "water-veil"],
      heightM: 1.07,
      weightKg: 40.2,
      genderRatio: 0.0,
      baseFriendship: 50,
      eggGroups: ["flying", "field"],
      trainingYield: {
        spd: 2
      },
      learnset: [
        {
          level: 1,
          move: 54,
          moveName: "Rain Dancelet"
        },
        {
          level: 1,
          move: 60,
          moveName: "Tidal Wavecrest"
        },
        {
          level: 5,
          move: 10,
          moveName: "Focus Breath"
        },
        {
          level: 9,
          move: 2,
          moveName: "Body Slammer"
        },
        {
          level: 13,
          move: 11,
          moveName: "Trip Wire"
        },
        {
          level: 17,
          move: 3,
          moveName: "Echo Shout"
        },
        {
          level: 21,
          move: 67,
          moveName: "Cascade Fall"
        },
        {
          level: 25,
          move: 4,
          moveName: "Swift Kick"
        },
        {
          level: 29,
          move: 68,
          moveName: "Hydro Spiral"
        },
        {
          level: 34,
          move: 69,
          moveName: "Lagoon Lullaby"
        },
        {
          level: 39,
          move: 61,
          moveName: "Brine Splash"
        },
        {
          level: 44,
          move: 53,
          moveName: "Current Rush"
        },
        {
          level: 50,
          move: 62,
          moveName: "Aqua Ribbon"
        },
        {
          level: 57,
          move: 55,
          moveName: "Foam Shield"
        }
      ],
      sprite: {
        plan: "blob",
        primary: "#9a7b4f",
        secondary: "#e8d8b0",
        accent: "#4a3520",
        shinyPrimary: "#e8d8b0",
        shinySecondary: "#9a7b4f",
        shinyAccent: "#ffffff",
        markings: ["ear-tips", "ear-tips"],
        eyes: "angry",
        tail: "club",
        ears: "round",
        scale: 1.03,
        horns: 1,
        wings: false,
        patternNote: "The pattern shifts a little each evolution."
      },
      cry: [11, 11, 9, 4, 4],
      dex: "Bubboon, the Bubble Sprite. It has a translucent bubble crest that pops when startled. A cheerful species most often found around beach and lake habitats.",
      behavior: "In the wild, Bubboon is cheerful. It marks its territory near beach edges and answers a trainer's whistle with a trill.",
      diet: "plankton broth and melon rind",
      temperament: "cheerful",
      fieldGuide: {
        tracks: "hoof-like prints, about 7 cm across, often beside beach paths.",
        call: "A bell-like call, loudest at dawn.",
        season: "Most active in spring; numbers dip in autumn.",
        trainerTips: [
          "Lower its HP before throwing a BossBall.",
          "Status such as sleep sharply raises catch odds.",
          "Its water typing shapes which moves to bring.",
          "Feed it Bossberries to raise friendship."
        ]
      },
      shinyRate: 256
    },
    {
      id: 15,
      name: "Bubborb",
      genus: "Bubble Sprite",
      types: ["water"],
      stage: 3,
      chain: 5,
      evolvesFrom: 14,
      evolution: null,
      baseStats: {
        hp: 98,
        atk: 88,
        def: 90,
        spa: 88,
        spd: 98,
        spe: 94
      },
      catchRate: 60,
      baseXp: 240,
      growth: "fast",
      rarity: "rare",
      habitats: ["beach", "lake"],
      abilities: ["swift-swim", "water-veil"],
      heightM: 1.59,
      weightKg: 59.3,
      genderRatio: 0.0,
      baseFriendship: 35,
      eggGroups: ["flying", "field"],
      trainingYield: {
        spd: 3
      },
      learnset: [
        {
          level: 1,
          move: 72,
          moveName: "Leviathan Call"
        },
        {
          level: 1,
          move: 6,
          moveName: "Guard Stance"
        },
        {
          level: 5,
          move: 65,
          moveName: "River Song"
        },
        {
          level: 9,
          move: 57,
          moveName: "Surf Rider"
        },
        {
          level: 13,
          move: 49,
          moveName: "Bubble Jet"
        },
        {
          level: 17,
          move: 58,
          moveName: "Droplet Barrage"
        },
        {
          level: 21,
          move: 50,
          moveName: "Tide Slap"
        },
        {
          level: 25,
          move: 5,
          moveName: "Headlong Rush"
        },
        {
          level: 29,
          move: 70,
          moveName: "Storm Surge"
        },
        {
          level: 34,
          move: 7,
          moveName: "Cheer Rally"
        },
        {
          level: 39,
          move: 71,
          moveName: "Abyssal Jet"
        },
        {
          level: 44,
          move: 63,
          moveName: "Floodgate Slam"
        },
        {
          level: 50,
          move: 64,
          moveName: "Pearl Cannon"
        },
        {
          level: 57,
          move: 56,
          moveName: "Deep Pressure"
        }
      ],
      sprite: {
        plan: "blob",
        primary: "#9a7b4f",
        secondary: "#e8d8b0",
        accent: "#4a3520",
        shinyPrimary: "#e8d8b0",
        shinySecondary: "#9a7b4f",
        shinyAccent: "#ffffff",
        markings: ["back-saddle", "back-saddle"],
        eyes: "gentle",
        tail: "fork",
        ears: "horns",
        scale: 1.31,
        horns: 2,
        wings: false,
        patternNote: "Its markings darken before rain."
      },
      cry: [12, 0, 5, 7, 9, 5],
      dex: "Bubborb, the Bubble Sprite. It has a translucent bubble crest that pops when startled. A cheerful species most often found around beach and lake habitats.",
      behavior: "In the wild, Bubborb is cheerful. It marks its territory near beach edges and answers a trainer's whistle with a trill.",
      diet: "plankton broth and melon rind",
      temperament: "cheerful",
      fieldGuide: {
        tracks: "hoof-like prints, about 10 cm across, often beside beach paths.",
        call: "A bell-like call, loudest at dawn.",
        season: "Most active in spring; numbers dip in autumn.",
        trainerTips: [
          "Lower its HP before throwing a BossBall.",
          "Status such as sleep sharply raises catch odds.",
          "Its water typing shapes which moves to bring.",
          "Feed it Bossberries to raise friendship."
        ]
      },
      shinyRate: 256
    },
    {
      id: 16,
      name: "Tidepin",
      genus: "Tide Crab",
      types: ["water"],
      stage: 1,
      chain: 6,
      evolvesFrom: null,
      evolution: {
        to: 17,
        method: "level",
        item: null,
        level: 16
      },
      baseStats: {
        hp: 74,
        atk: 42,
        def: 66,
        spa: 40,
        spd: 59,
        spe: 27
      },
      catchRate: 190,
      baseXp: 67,
      growth: "medium",
      rarity: "rare",
      habitats: ["beach", "harbor"],
      abilities: ["water-veil", "sturdy-shell"],
      heightM: 0.73,
      weightKg: 14.7,
      genderRatio: 0.5,
      baseFriendship: 70,
      eggGroups: ["field", "monster"],
      trainingYield: {
        spe: 1
      },
      learnset: [
        {
          level: 1,
          move: 60,
          moveName: "Tidal Wavecrest"
        },
        {
          level: 1,
          move: 66,
          moveName: "Undertow Pull"
        },
        {
          level: 5,
          move: 9,
          moveName: "Double Slapstick"
        },
        {
          level: 9,
          move: 1,
          moveName: "Quick Jab"
        },
        {
          level: 13,
          move: 10,
          moveName: "Focus Breath"
        },
        {
          level: 17,
          move: 2,
          moveName: "Body Slammer"
        },
        {
          level: 21,
          move: 3,
          moveName: "Echo Shout"
        },
        {
          level: 25,
          move: 67,
          moveName: "Cascade Fall"
        },
        {
          level: 29,
          move: 59,
          moveName: "Geyser Burst"
        },
        {
          level: 34,
          move: 68,
          moveName: "Hydro Spiral"
        },
        {
          level: 39,
          move: 52,
          moveName: "Mist Veil"
        },
        {
          level: 44,
          move: 61,
          moveName: "Brine Splash"
        },
        {
          level: 50,
          move: 53,
          moveName: "Current Rush"
        },
        {
          level: 57,
          move: 8,
          moveName: "Sneak Tap"
        }
      ],
      sprite: {
        plan: "crab",
        primary: "#6b4fa1",
        secondary: "#d8c8ff",
        accent: "#2a1a4a",
        shinyPrimary: "#d8c8ff",
        shinySecondary: "#6b4fa1",
        shinyAccent: "#ffffff",
        markings: ["ear-tips", "freckles"],
        eyes: "angry",
        tail: "ribbon",
        ears: "horns",
        scale: 0.75,
        horns: 0,
        wings: false,
        patternNote: "The pattern shifts a little each evolution."
      },
      cry: [11, 9, 11, 12],
      dex: "Tidepin, the Tide Crab. It has barnacle-studded claws that click in rhythm. A stubborn species most often found around beach and harbor habitats.",
      behavior: "In the wild, Tidepin is stubborn. It marks its territory near beach edges and answers a trainer's whistle with a chirp.",
      diet: "kelp, mussels and driftwood pulp",
      temperament: "stubborn",
      fieldGuide: {
        tracks: "three-toed prints, about 4 cm across, often beside beach paths.",
        call: "A rising call, loudest at dusk.",
        season: "Most active in summer; numbers dip in winter.",
        trainerTips: [
          "Lower its HP before throwing a BossBall.",
          "Status such as sleep sharply raises catch odds.",
          "Its water typing shapes which moves to bring.",
          "Feed it Bossberries to raise friendship."
        ]
      },
      shinyRate: 256
    },
    {
      id: 17,
      name: "Tideclaw",
      genus: "Tide Crab",
      types: ["water", "rock"],
      stage: 2,
      chain: 6,
      evolvesFrom: 16,
      evolution: {
        to: 18,
        method: "level",
        item: null,
        level: 32
      },
      baseStats: {
        hp: 95,
        atk: 68,
        def: 97,
        spa: 67,
        spd: 86,
        spe: 48
      },
      catchRate: 120,
      baseXp: 147,
      growth: "medium",
      rarity: "common",
      habitats: ["beach", "harbor"],
      abilities: ["water-veil", "sturdy-shell"],
      heightM: 1.13,
      weightKg: 30.9,
      genderRatio: 0.5,
      baseFriendship: 50,
      eggGroups: ["field", "monster"],
      trainingYield: {
        spe: 2
      },
      learnset: [
        {
          level: 1,
          move: 54,
          moveName: "Rain Dancelet"
        },
        {
          level: 1,
          move: 144,
          moveName: "Asteroid Fall"
        },
        {
          level: 5,
          move: 137,
          moveName: "Meteor Pebble"
        },
        {
          level: 9,
          move: 57,
          moveName: "Surf Rider"
        },
        {
          level: 13,
          move: 130,
          moveName: "Avalanche Fall"
        },
        {
          level: 17,
          move: 50,
          moveName: "Tide Slap"
        },
        {
          level: 21,
          move: 11,
          moveName: "Trip Wire"
        },
        {
          level: 25,
          move: 123,
          moveName: "Boulder Roll"
        },
        {
          level: 29,
          move: 4,
          moveName: "Swift Kick"
        },
        {
          level: 34,
          move: 68,
          moveName: "Hydro Spiral"
        },
        {
          level: 39,
          move: 61,
          moveName: "Brine Splash"
        },
        {
          level: 44,
          move: 7,
          moveName: "Cheer Rally"
        },
        {
          level: 50,
          move: 71,
          moveName: "Abyssal Jet"
        },
        {
          level: 57,
          move: 64,
          moveName: "Pearl Cannon"
        }
      ],
      sprite: {
        plan: "crab",
        primary: "#6b4fa1",
        secondary: "#d8c8ff",
        accent: "#2a1a4a",
        shinyPrimary: "#d8c8ff",
        shinySecondary: "#6b4fa1",
        shinyAccent: "#ffffff",
        markings: ["back-saddle", "ring-bands"],
        eyes: "gentle",
        tail: "none",
        ears: "antlers",
        scale: 1.03,
        horns: 1,
        wings: false,
        patternNote: "Its markings darken before rain."
      },
      cry: [7, 12, 11, 7, 2],
      dex: "Tideclaw, the Tide Crab. It has barnacle-studded claws that click in rhythm. A stubborn species most often found around beach and harbor habitats.",
      behavior: "In the wild, Tideclaw is stubborn. It marks its territory near beach edges and answers a trainer's whistle with a chirp.",
      diet: "kelp, mussels and driftwood pulp",
      temperament: "stubborn",
      fieldGuide: {
        tracks: "three-toed prints, about 7 cm across, often beside beach paths.",
        call: "A rising call, loudest at dusk.",
        season: "Most active in summer; numbers dip in winter.",
        trainerTips: [
          "Lower its HP before throwing a BossBall.",
          "Status such as sleep sharply raises catch odds.",
          "Its water typing shapes which moves to bring.",
          "Feed it Bossberries to raise friendship."
        ]
      },
      shinyRate: 256
    },
    {
      id: 18,
      name: "Tidewarden",
      genus: "Tide Crab",
      types: ["water", "rock"],
      stage: 3,
      chain: 6,
      evolvesFrom: 17,
      evolution: null,
      baseStats: {
        hp: 114,
        atk: 84,
        def: 127,
        spa: 78,
        spd: 103,
        spe: 56
      },
      catchRate: 60,
      baseXp: 241,
      growth: "medium",
      rarity: "very-rare",
      habitats: ["beach", "harbor"],
      abilities: ["water-veil", "sturdy-shell"],
      heightM: 1.81,
      weightKg: 55.6,
      genderRatio: 0.5,
      baseFriendship: 35,
      eggGroups: ["field", "monster"],
      trainingYield: {
        spe: 3
      },
      learnset: [
        {
          level: 1,
          move: 126,
          moveName: "Crystal Shard"
        },
        {
          level: 1,
          move: 60,
          moveName: "Tidal Wavecrest"
        },
        {
          level: 5,
          move: 57,
          moveName: "Surf Rider"
        },
        {
          level: 9,
          move: 50,
          moveName: "Tide Slap"
        },
        {
          level: 13,
          move: 10,
          moveName: "Focus Breath"
        },
        {
          level: 17,
          move: 122,
          moveName: "Stone Edgelet"
        },
        {
          level: 21,
          move: 3,
          moveName: "Echo Shout"
        },
        {
          level: 25,
          move: 67,
          moveName: "Cascade Fall"
        },
        {
          level: 29,
          move: 140,
          moveName: "Diamond Dust"
        },
        {
          level: 34,
          move: 133,
          moveName: "Mountain Press"
        },
        {
          level: 39,
          move: 53,
          moveName: "Current Rush"
        },
        {
          level: 44,
          move: 7,
          moveName: "Cheer Rally"
        },
        {
          level: 50,
          move: 71,
          moveName: "Abyssal Jet"
        },
        {
          level: 57,
          move: 64,
          moveName: "Pearl Cannon"
        }
      ],
      sprite: {
        plan: "crab",
        primary: "#6b4fa1",
        secondary: "#d8c8ff",
        accent: "#2a1a4a",
        shinyPrimary: "#d8c8ff",
        shinySecondary: "#6b4fa1",
        shinyAccent: "#ffffff",
        markings: ["freckles", "star-mark"],
        eyes: "spiral",
        tail: "orb",
        ears: "fins",
        scale: 1.31,
        horns: 2,
        wings: false,
        patternNote: "Trainers read its mood from its markings."
      },
      cry: [9, 11, 11, 12, 11, 2],
      dex: "Tidewarden, the Tide Crab. It has barnacle-studded claws that click in rhythm. A stubborn species most often found around beach and harbor habitats.",
      behavior: "In the wild, Tidewarden is stubborn. It marks its territory near beach edges and answers a trainer's whistle with a chirp.",
      diet: "kelp, mussels and driftwood pulp",
      temperament: "stubborn",
      fieldGuide: {
        tracks: "three-toed prints, about 10 cm across, often beside beach paths.",
        call: "A rising call, loudest at dusk.",
        season: "Most active in summer; numbers dip in winter.",
        trainerTips: [
          "Lower its HP before throwing a BossBall.",
          "Status such as sleep sharply raises catch odds.",
          "Its water typing shapes which moves to bring.",
          "Feed it Bossberries to raise friendship."
        ]
      },
      shinyRate: 256
    },
    {
      id: 19,
      name: "Coralbud",
      genus: "Reef Bloom",
      types: ["water"],
      stage: 1,
      chain: 7,
      evolvesFrom: null,
      evolution: {
        to: 20,
        method: "level",
        item: null,
        level: 17
      },
      baseStats: {
        hp: 57,
        atk: 45,
        def: 50,
        spa: 74,
        spd: 58,
        spe: 57
      },
      catchRate: 190,
      baseXp: 68,
      growth: "slow",
      rarity: "common",
      habitats: ["beach", "lake"],
      abilities: ["tide-call", "leaf-guard"],
      heightM: 0.58,
      weightKg: 12.5,
      genderRatio: 0.5,
      baseFriendship: 70,
      eggGroups: ["water", "dragon"],
      trainingYield: {
        hp: 1
      },
      learnset: [
        {
          level: 1,
          move: 12,
          moveName: "Boomerang Toss"
        },
        {
          level: 1,
          move: 54,
          moveName: "Rain Dancelet"
        },
        {
          level: 5,
          move: 10,
          moveName: "Focus Breath"
        },
        {
          level: 9,
          move: 11,
          moveName: "Trip Wire"
        },
        {
          level: 13,
          move: 3,
          moveName: "Echo Shout"
        },
        {
          level: 17,
          move: 4,
          moveName: "Swift Kick"
        },
        {
          level: 21,
          move: 68,
          moveName: "Hydro Spiral"
        },
        {
          level: 25,
          move: 5,
          moveName: "Headlong Rush"
        },
        {
          level: 29,
          move: 69,
          moveName: "Lagoon Lullaby"
        },
        {
          level: 34,
          move: 61,
          moveName: "Brine Splash"
        },
        {
          level: 39,
          move: 53,
          moveName: "Current Rush"
        },
        {
          level: 44,
          move: 70,
          moveName: "Storm Surge"
        },
        {
          level: 50,
          move: 62,
          moveName: "Aqua Ribbon"
        },
        {
          level: 57,
          move: 55,
          moveName: "Foam Shield"
        }
      ],
      sprite: {
        plan: "plant",
        primary: "#7fd4e8",
        secondary: "#ffffff",
        accent: "#1e5a6e",
        shinyPrimary: "#ffffff",
        shinySecondary: "#7fd4e8",
        shinyAccent: "#ffffff",
        markings: ["back-saddle", "chevron"],
        eyes: "gentle",
        tail: "club",
        ears: "fins",
        scale: 0.75,
        horns: 0,
        wings: false,
        patternNote: "Its markings darken before rain."
      },
      cry: [12, 0, 12, 7],
      dex: "Coralbud, the Reef Bloom. It has branching coral antlers that host tiny shrimp. A gentle species most often found around beach and lake habitats.",
      behavior: "In the wild, Coralbud is gentle. It marks its territory near beach edges and answers a trainer's whistle with a rumble.",
      diet: "sunlight, brine and fallen petals",
      temperament: "gentle",
      fieldGuide: {
        tracks: "round prints, about 4 cm across, often beside beach paths.",
        call: "A falling call, loudest at midday.",
        season: "Most active in autumn; numbers dip in spring.",
        trainerTips: [
          "Lower its HP before throwing a BossBall.",
          "Status such as sleep sharply raises catch odds.",
          "Its water typing shapes which moves to bring.",
          "Feed it Bossberries to raise friendship."
        ]
      },
      shinyRate: 256
    },
    {
      id: 20,
      name: "Coralfern",
      genus: "Reef Bloom",
      types: ["water", "leaf"],
      stage: 2,
      chain: 7,
      evolvesFrom: 19,
      evolution: {
        to: 21,
        method: "level",
        item: null,
        level: 33
      },
      baseStats: {
        hp: 75,
        atk: 59,
        def: 63,
        spa: 106,
        spd: 79,
        spe: 81
      },
      catchRate: 120,
      baseXp: 148,
      growth: "slow",
      rarity: "uncommon",
      habitats: ["beach", "lake"],
      abilities: ["tide-call", "leaf-guard"],
      heightM: 0.95,
      weightKg: 35.4,
      genderRatio: 0.5,
      baseFriendship: 50,
      eggGroups: ["water", "dragon"],
      trainingYield: {
        hp: 2
      },
      learnset: [
        {
          level: 1,
          move: 84,
          moveName: "Pollen Burst"
        },
        {
          level: 1,
          move: 66,
          moveName: "Undertow Pull"
        },
        {
          level: 5,
          move: 49,
          moveName: "Bubble Jet"
        },
        {
          level: 9,
          move: 9,
          moveName: "Double Slapstick"
        },
        {
          level: 13,
          move: 73,
          moveName: "Vine Snap"
        },
        {
          level: 17,
          move: 2,
          moveName: "Body Slammer"
        },
        {
          level: 21,
          move: 91,
          moveName: "Timber Fall"
        },
        {
          level: 25,
          move: 59,
          moveName: "Geyser Burst"
        },
        {
          level: 29,
          move: 52,
          moveName: "Mist Veil"
        },
        {
          level: 34,
          move: 77,
          moveName: "Photosynth"
        },
        {
          level: 39,
          move: 70,
          moveName: "Storm Surge"
        },
        {
          level: 44,
          move: 63,
          moveName: "Floodgate Slam"
        },
        {
          level: 50,
          move: 56,
          moveName: "Deep Pressure"
        },
        {
          level: 57,
          move: 80,
          moveName: "Sap Drain"
        }
      ],
      sprite: {
        plan: "plant",
        primary: "#7fd4e8",
        secondary: "#ffffff",
        accent: "#1e5a6e",
        shinyPrimary: "#ffffff",
        shinySecondary: "#7fd4e8",
        shinyAccent: "#ffffff",
        markings: ["freckles", "mottled"],
        eyes: "spiral",
        tail: "fork",
        ears: "tufts",
        scale: 1.03,
        horns: 1,
        wings: false,
        patternNote: "Trainers read its mood from its markings."
      },
      cry: [5, 12, 9, 0, 7],
      dex: "Coralfern, the Reef Bloom. It has branching coral antlers that host tiny shrimp. A gentle species most often found around beach and lake habitats.",
      behavior: "In the wild, Coralfern is gentle. It marks its territory near beach edges and answers a trainer's whistle with a rumble.",
      diet: "sunlight, brine and fallen petals",
      temperament: "gentle",
      fieldGuide: {
        tracks: "round prints, about 7 cm across, often beside beach paths.",
        call: "A falling call, loudest at midday.",
        season: "Most active in autumn; numbers dip in spring.",
        trainerTips: [
          "Lower its HP before throwing a BossBall.",
          "Status such as sleep sharply raises catch odds.",
          "Its water typing shapes which moves to bring.",
          "Feed it Bossberries to raise friendship."
        ]
      },
      shinyRate: 256
    },
    {
      id: 21,
      name: "Coralcrown",
      genus: "Reef Bloom",
      types: ["water", "leaf"],
      stage: 3,
      chain: 7,
      evolvesFrom: 20,
      evolution: null,
      baseStats: {
        hp: 87,
        atk: 78,
        def: 88,
        spa: 133,
        spd: 93,
        spe: 96
      },
      catchRate: 60,
      baseXp: 242,
      growth: "slow",
      rarity: "uncommon",
      habitats: ["beach", "lake"],
      abilities: ["tide-call", "leaf-guard"],
      heightM: 1.59,
      weightKg: 53.7,
      genderRatio: 0.5,
      baseFriendship: 35,
      eggGroups: ["water", "dragon"],
      trainingYield: {
        hp: 3
      },
      learnset: [
        {
          level: 1,
          move: 66,
          moveName: "Undertow Pull"
        },
        {
          level: 1,
          move: 12,
          moveName: "Boomerang Toss"
        },
        {
          level: 5,
          move: 73,
          moveName: "Vine Snap"
        },
        {
          level: 9,
          move: 59,
          moveName: "Geyser Burst"
        },
        {
          level: 13,
          move: 83,
          moveName: "Bramble Wall"
        },
        {
          level: 17,
          move: 52,
          moveName: "Mist Veil"
        },
        {
          level: 21,
          move: 76,
          moveName: "Root Snare"
        },
        {
          level: 25,
          move: 5,
          moveName: "Headlong Rush"
        },
        {
          level: 29,
          move: 69,
          moveName: "Lagoon Lullaby"
        },
        {
          level: 34,
          move: 94,
          moveName: "Chlorophyll Rush"
        },
        {
          level: 39,
          move: 62,
          moveName: "Aqua Ribbon"
        },
        {
          level: 44,
          move: 87,
          moveName: "Moss Blanket"
        },
        {
          level: 50,
          move: 55,
          moveName: "Foam Shield"
        },
        {
          level: 57,
          move: 80,
          moveName: "Sap Drain"
        }
      ],
      sprite: {
        plan: "plant",
        primary: "#7fd4e8",
        secondary: "#ffffff",
        accent: "#1e5a6e",
        shinyPrimary: "#ffffff",
        shinySecondary: "#7fd4e8",
        shinyAccent: "#ffffff",
        markings: ["ring-bands", "spots"],
        eyes: "round",
        tail: "flame",
        ears: "none",
        scale: 1.31,
        horns: 2,
        wings: false,
        patternNote: "No two individuals share the exact pattern."
      },
      cry: [11, 2, 2, 12, 4, 7],
      dex: "Coralcrown, the Reef Bloom. It has branching coral antlers that host tiny shrimp. A gentle species most often found around beach and lake habitats.",
      behavior: "In the wild, Coralcrown is gentle. It marks its territory near beach edges and answers a trainer's whistle with a rumble.",
      diet: "sunlight, brine and fallen petals",
      temperament: "gentle",
      fieldGuide: {
        tracks: "round prints, about 10 cm across, often beside beach paths.",
        call: "A falling call, loudest at midday.",
        season: "Most active in autumn; numbers dip in spring.",
        trainerTips: [
          "Lower its HP before throwing a BossBall.",
          "Status such as sleep sharply raises catch odds.",
          "Its water typing shapes which moves to bring.",
          "Feed it Bossberries to raise friendship."
        ]
      },
      shinyRate: 256
    },
    {
      id: 22,
      name: "Mistie",
      genus: "Mist Drifter",
      types: ["water"],
      stage: 1,
      chain: 8,
      evolvesFrom: null,
      evolution: {
        to: 23,
        method: "level",
        item: null,
        level: 18
      },
      baseStats: {
        hp: 34,
        atk: 60,
        def: 38,
        spa: 64,
        spd: 41,
        spe: 68
      },
      catchRate: 190,
      baseXp: 69,
      growth: "medium-slow",
      rarity: "uncommon",
      habitats: ["lake", "forest"],
      abilities: ["swift-swim", "insomnia"],
      heightM: 0.52,
      weightKg: 8.6,
      genderRatio: 0.875,
      baseFriendship: 70,
      eggGroups: ["grass", "fairy"],
      trainingYield: {
        atk: 1
      },
      learnset: [
        {
          level: 1,
          move: 6,
          moveName: "Guard Stance"
        },
        {
          level: 1,
          move: 12,
          moveName: "Boomerang Toss"
        },
        {
          level: 5,
          move: 57,
          moveName: "Surf Rider"
        },
        {
          level: 9,
          move: 49,
          moveName: "Bubble Jet"
        },
        {
          level: 13,
          move: 50,
          moveName: "Tide Slap"
        },
        {
          level: 17,
          move: 5,
          moveName: "Headlong Rush"
        },
        {
          level: 21,
          move: 70,
          moveName: "Storm Surge"
        },
        {
          level: 25,
          move: 62,
          moveName: "Aqua Ribbon"
        },
        {
          level: 29,
          move: 7,
          moveName: "Cheer Rally"
        },
        {
          level: 34,
          move: 71,
          moveName: "Abyssal Jet"
        },
        {
          level: 39,
          move: 63,
          moveName: "Floodgate Slam"
        },
        {
          level: 44,
          move: 55,
          moveName: "Foam Shield"
        },
        {
          level: 50,
          move: 64,
          moveName: "Pearl Cannon"
        },
        {
          level: 57,
          move: 56,
          moveName: "Deep Pressure"
        }
      ],
      sprite: {
        plan: "wisp",
        primary: "#7a3fd1",
        secondary: "#ffb0e8",
        accent: "#33105e",
        shinyPrimary: "#ffb0e8",
        shinySecondary: "#7a3fd1",
        shinyAccent: "#ffffff",
        markings: ["freckles", "stripes"],
        eyes: "spiral",
        tail: "none",
        ears: "none",
        scale: 0.75,
        horns: 0,
        wings: false,
        patternNote: "Trainers read its mood from its markings."
      },
      cry: [2, 12, 12, 0],
      dex: "Mistie, the Mist Drifter. It has a body that thins to fog at dawn. A shy species most often found around lake and forest habitats.",
      behavior: "In the wild, Mistie is shy. It marks its territory near lake edges and answers a trainer's whistle with a chime.",
      diet: "dew, moonlight and cold spring water",
      temperament: "shy",
      fieldGuide: {
        tracks: "clawed prints, about 4 cm across, often beside lake paths.",
        call: "A two-note call, loudest at midnight.",
        season: "Most active in winter; numbers dip in summer.",
        trainerTips: [
          "Lower its HP before throwing a BossBall.",
          "Status such as sleep sharply raises catch odds.",
          "Its water typing shapes which moves to bring.",
          "Feed it Bossberries to raise friendship."
        ]
      },
      shinyRate: 256
    },
    {
      id: 23,
      name: "Mistral",
      genus: "Mist Drifter",
      types: ["water", "ghost"],
      stage: 2,
      chain: 8,
      evolvesFrom: 22,
      evolution: {
        to: 24,
        method: "level",
        item: null,
        level: 34
      },
      baseStats: {
        hp: 51,
        atk: 96,
        def: 56,
        spa: 95,
        spd: 57,
        spe: 92
      },
      catchRate: 120,
      baseXp: 149,
      growth: "medium-slow",
      rarity: "rare",
      habitats: ["lake", "forest"],
      abilities: ["swift-swim", "insomnia"],
      heightM: 1.08,
      weightKg: 35.8,
      genderRatio: 0.875,
      baseFriendship: 50,
      eggGroups: ["grass", "fairy"],
      trainingYield: {
        atk: 2
      },
      learnset: [
        {
          level: 1,
          move: 72,
          moveName: "Leviathan Call"
        },
        {
          level: 1,
          move: 54,
          moveName: "Rain Dancelet"
        },
        {
          level: 5,
          move: 65,
          moveName: "River Song"
        },
        {
          level: 9,
          move: 161,
          moveName: "Gloom Cloud"
        },
        {
          level: 13,
          move: 58,
          moveName: "Droplet Barrage"
        },
        {
          level: 17,
          move: 154,
          moveName: "Haunted Echo"
        },
        {
          level: 21,
          move: 11,
          moveName: "Trip Wire"
        },
        {
          level: 25,
          move: 147,
          moveName: "Curse Mark"
        },
        {
          level: 29,
          move: 4,
          moveName: "Swift Kick"
        },
        {
          level: 34,
          move: 68,
          moveName: "Hydro Spiral"
        },
        {
          level: 39,
          move: 165,
          moveName: "Void Gaze"
        },
        {
          level: 44,
          move: 61,
          moveName: "Brine Splash"
        },
        {
          level: 50,
          move: 158,
          moveName: "Spirit Lantern"
        },
        {
          level: 57,
          move: 151,
          moveName: "Will-o-Wispet"
        }
      ],
      sprite: {
        plan: "wisp",
        primary: "#7a3fd1",
        secondary: "#ffb0e8",
        accent: "#33105e",
        shinyPrimary: "#ffb0e8",
        shinySecondary: "#7a3fd1",
        shinyAccent: "#ffffff",
        markings: ["ring-bands", "belly-patch"],
        eyes: "round",
        tail: "orb",
        ears: "crystal",
        scale: 1.03,
        horns: 1,
        wings: false,
        patternNote: "No two individuals share the exact pattern."
      },
      cry: [9, 11, 9, 2, 9],
      dex: "Mistral, the Mist Drifter. It has a body that thins to fog at dawn. A shy species most often found around lake and forest habitats.",
      behavior: "In the wild, Mistral is shy. It marks its territory near lake edges and answers a trainer's whistle with a chime.",
      diet: "dew, moonlight and cold spring water",
      temperament: "shy",
      fieldGuide: {
        tracks: "clawed prints, about 7 cm across, often beside lake paths.",
        call: "A two-note call, loudest at midnight.",
        season: "Most active in winter; numbers dip in summer.",
        trainerTips: [
          "Lower its HP before throwing a BossBall.",
          "Status such as sleep sharply raises catch odds.",
          "Its water typing shapes which moves to bring.",
          "Feed it Bossberries to raise friendship."
        ]
      },
      shinyRate: 256
    },
    {
      id: 24,
      name: "Mistveil",
      genus: "Mist Drifter",
      types: ["water", "ghost"],
      stage: 3,
      chain: 8,
      evolvesFrom: 23,
      evolution: null,
      baseStats: {
        hp: 68,
        atk: 112,
        def: 70,
        spa: 119,
        spd: 62,
        spe: 122
      },
      catchRate: 60,
      baseXp: 243,
      growth: "medium-slow",
      rarity: "rare",
      habitats: ["lake", "forest"],
      abilities: ["swift-swim", "insomnia"],
      heightM: 1.83,
      weightKg: 61.7,
      genderRatio: 0.875,
      baseFriendship: 35,
      eggGroups: ["grass", "fairy"],
      trainingYield: {
        atk: 3
      },
      learnset: [
        {
          level: 1,
          move: 168,
          moveName: "Soul Requiem"
        },
        {
          level: 1,
          move: 150,
          moveName: "Grave Chill"
        },
        {
          level: 5,
          move: 161,
          moveName: "Gloom Cloud"
        },
        {
          level: 9,
          move: 57,
          moveName: "Surf Rider"
        },
        {
          level: 13,
          move: 154,
          moveName: "Haunted Echo"
        },
        {
          level: 17,
          move: 50,
          moveName: "Tide Slap"
        },
        {
          level: 21,
          move: 147,
          moveName: "Curse Mark"
        },
        {
          level: 25,
          move: 68,
          moveName: "Hydro Spiral"
        },
        {
          level: 29,
          move: 164,
          moveName: "Astral Projection"
        },
        {
          level: 34,
          move: 61,
          moveName: "Brine Splash"
        },
        {
          level: 39,
          move: 157,
          moveName: "Umbral Grasp"
        },
        {
          level: 44,
          move: 7,
          moveName: "Cheer Rally"
        },
        {
          level: 50,
          move: 71,
          moveName: "Abyssal Jet"
        },
        {
          level: 57,
          move: 64,
          moveName: "Pearl Cannon"
        }
      ],
      sprite: {
        plan: "wisp",
        primary: "#7a3fd1",
        secondary: "#ffb0e8",
        accent: "#33105e",
        shinyPrimary: "#ffb0e8",
        shinySecondary: "#7a3fd1",
        shinyAccent: "#ffffff",
        markings: ["star-mark", "face-mask"],
        eyes: "sharp",
        tail: "leaf",
        ears: "pointed",
        scale: 1.31,
        horns: 2,
        wings: false,
        patternNote: "Its pattern glows faintly after a BossBall catch."
      },
      cry: [0, 9, 4, 7, 11, 7],
      dex: "Mistveil, the Mist Drifter. It has a body that thins to fog at dawn. A shy species most often found around lake and forest habitats.",
      behavior: "In the wild, Mistveil is shy. It marks its territory near lake edges and answers a trainer's whistle with a chime.",
      diet: "dew, moonlight and cold spring water",
      temperament: "shy",
      fieldGuide: {
        tracks: "clawed prints, about 10 cm across, often beside lake paths.",
        call: "A two-note call, loudest at midnight.",
        season: "Most active in winter; numbers dip in summer.",
        trainerTips: [
          "Lower its HP before throwing a BossBall.",
          "Status such as sleep sharply raises catch odds.",
          "Its water typing shapes which moves to bring.",
          "Feed it Bossberries to raise friendship."
        ]
      },
      shinyRate: 256
    },
    {
      id: 25,
      name: "Sprout",
      genus: "Sprout Sprite",
      types: ["leaf"],
      stage: 1,
      chain: 9,
      evolvesFrom: null,
      evolution: {
        to: 26,
        method: "level",
        item: null,
        level: 19
      },
      baseStats: {
        hp: 56,
        atk: 48,
        def: 48,
        spa: 48,
        spd: 50,
        spe: 48
      },
      catchRate: 190,
      baseXp: 70,
      growth: "fast",
      rarity: "rare",
      habitats: ["grassland", "forest"],
      abilities: ["overgrow-heart", "photosynth"],
      heightM: 0.71,
      weightKg: 20.7,
      genderRatio: 0.25,
      baseFriendship: 70,
      eggGroups: ["mineral", "amorphous"],
      trainingYield: {
        def: 1
      },
      learnset: [
        {
          level: 1,
          move: 90,
          moveName: "Bloom Cannon"
        },
        {
          level: 1,
          move: 96,
          moveName: "World Tree Slam"
        },
        {
          level: 5,
          move: 1,
          moveName: "Quick Jab"
        },
        {
          level: 9,
          move: 89,
          moveName: "Ivy Bind"
        },
        {
          level: 13,
          move: 81,
          moveName: "Forest Murmur"
        },
        {
          level: 17,
          move: 82,
          moveName: "Seed Cannon"
        },
        {
          level: 21,
          move: 74,
          moveName: "Leaf Bladelet"
        },
        {
          level: 25,
          move: 83,
          moveName: "Bramble Wall"
        },
        {
          level: 29,
          move: 75,
          moveName: "Spore Cloud"
        },
        {
          level: 34,
          move: 76,
          moveName: "Root Snare"
        },
        {
          level: 39,
          move: 7,
          moveName: "Cheer Rally"
        },
        {
          level: 44,
          move: 95,
          moveName: "Ancient Grove"
        },
        {
          level: 50,
          move: 8,
          moveName: "Sneak Tap"
        },
        {
          level: 57,
          move: 88,
          moveName: "Verdant Surge"
        }
      ],
      sprite: {
        plan: "plant",
        primary: "#b8b0a0",
        secondary: "#f5efe0",
        accent: "#5a5348",
        shinyPrimary: "#f5efe0",
        shinySecondary: "#b8b0a0",
        shinyAccent: "#ffffff",
        markings: ["ring-bands", "tail-tip"],
        eyes: "round",
        tail: "fork",
        ears: "pointed",
        scale: 0.75,
        horns: 0,
        wings: false,
        patternNote: "No two individuals share the exact pattern."
      },
      cry: [5, 0, 2, 9],
      dex: "Sprout, the Sprout Sprite. It has a leaf umbrella that tracks the sun. A curious species most often found around grassland and forest habitats.",
      behavior: "In the wild, Sprout is curious. It marks its territory near grassland edges and answers a trainer's whistle with a growl.",
      diet: "rainwater and rich loam",
      temperament: "curious",
      fieldGuide: {
        tracks: "webbed prints, about 4 cm across, often beside grassland paths.",
        call: "A buzzing call, loudest at dawn.",
        season: "Most active in spring; numbers dip in autumn.",
        trainerTips: [
          "Lower its HP before throwing a BossBall.",
          "Status such as sleep sharply raises catch odds.",
          "Its leaf typing shapes which moves to bring.",
          "Feed it Bossberries to raise friendship."
        ]
      },
      shinyRate: 256
    },
    {
      id: 26,
      name: "Sproutle",
      genus: "Sprout Sprite",
      types: ["leaf"],
      stage: 2,
      chain: 9,
      evolvesFrom: 25,
      evolution: {
        to: 27,
        method: "item",
        item: "ember-stone",
        level: null
      },
      baseStats: {
        hp: 75,
        atk: 74,
        def: 69,
        spa: 79,
        spd: 70,
        spe: 73
      },
      catchRate: 120,
      baseXp: 150,
      growth: "fast",
      rarity: "common",
      habitats: ["grassland", "forest"],
      abilities: ["overgrow-heart", "photosynth"],
      heightM: 1.3,
      weightKg: 33.8,
      genderRatio: 0.25,
      baseFriendship: 50,
      eggGroups: ["mineral", "amorphous"],
      trainingYield: {
        def: 2
      },
      learnset: [
        {
          level: 1,
          move: 78,
          moveName: "Thorn Barrage"
        },
        {
          level: 1,
          move: 84,
          moveName: "Pollen Burst"
        },
        {
          level: 5,
          move: 10,
          moveName: "Focus Breath"
        },
        {
          level: 9,
          move: 2,
          moveName: "Body Slammer"
        },
        {
          level: 13,
          move: 11,
          moveName: "Trip Wire"
        },
        {
          level: 17,
          move: 3,
          moveName: "Echo Shout"
        },
        {
          level: 21,
          move: 91,
          moveName: "Timber Fall"
        },
        {
          level: 25,
          move: 4,
          moveName: "Swift Kick"
        },
        {
          level: 29,
          move: 92,
          moveName: "Herb Remedy"
        },
        {
          level: 34,
          move: 93,
          moveName: "Jungle Drum"
        },
        {
          level: 39,
          move: 85,
          moveName: "Canopy Shade"
        },
        {
          level: 44,
          move: 77,
          moveName: "Photosynth"
        },
        {
          level: 50,
          move: 86,
          moveName: "Acorn Bomb"
        },
        {
          level: 57,
          move: 79,
          moveName: "Petal Cyclone"
        }
      ],
      sprite: {
        plan: "plant",
        primary: "#b8b0a0",
        secondary: "#f5efe0",
        accent: "#5a5348",
        shinyPrimary: "#f5efe0",
        shinySecondary: "#b8b0a0",
        shinyAccent: "#ffffff",
        markings: ["star-mark", "ear-tips"],
        eyes: "sharp",
        tail: "flame",
        ears: "round",
        scale: 1.03,
        horns: 1,
        wings: false,
        patternNote: "Its pattern glows faintly after a BossBall catch."
      },
      cry: [9, 4, 11, 2, 12],
      dex: "Sproutle, the Sprout Sprite. It has a leaf umbrella that tracks the sun. A curious species most often found around grassland and forest habitats.",
      behavior: "In the wild, Sproutle is curious. It marks its territory near grassland edges and answers a trainer's whistle with a growl.",
      diet: "rainwater and rich loam",
      temperament: "curious",
      fieldGuide: {
        tracks: "webbed prints, about 7 cm across, often beside grassland paths.",
        call: "A buzzing call, loudest at dawn.",
        season: "Most active in spring; numbers dip in autumn.",
        trainerTips: [
          "Lower its HP before throwing a BossBall.",
          "Status such as sleep sharply raises catch odds.",
          "Its leaf typing shapes which moves to bring.",
          "Feed it Bossberries to raise friendship."
        ]
      },
      shinyRate: 256
    },
    {
      id: 27,
      name: "Sproubloom",
      genus: "Sprout Sprite",
      types: ["leaf"],
      stage: 3,
      chain: 9,
      evolvesFrom: 26,
      evolution: null,
      baseStats: {
        hp: 96,
        atk: 86,
        def: 96,
        spa: 88,
        spd: 94,
        spe: 88
      },
      catchRate: 60,
      baseXp: 244,
      growth: "fast",
      rarity: "very-rare",
      habitats: ["grassland", "forest"],
      abilities: ["overgrow-heart", "photosynth"],
      heightM: 1.61,
      weightKg: 59.0,
      genderRatio: 0.25,
      baseFriendship: 35,
      eggGroups: ["mineral", "amorphous"],
      trainingYield: {
        def: 3
      },
      learnset: [
        {
          level: 1,
          move: 96,
          moveName: "World Tree Slam"
        },
        {
          level: 1,
          move: 6,
          moveName: "Guard Stance"
        },
        {
          level: 5,
          move: 89,
          moveName: "Ivy Bind"
        },
        {
          level: 9,
          move: 81,
          moveName: "Forest Murmur"
        },
        {
          level: 13,
          move: 73,
          moveName: "Vine Snap"
        },
        {
          level: 17,
          move: 82,
          moveName: "Seed Cannon"
        },
        {
          level: 21,
          move: 74,
          moveName: "Leaf Bladelet"
        },
        {
          level: 25,
          move: 5,
          moveName: "Headlong Rush"
        },
        {
          level: 29,
          move: 94,
          moveName: "Chlorophyll Rush"
        },
        {
          level: 34,
          move: 7,
          moveName: "Cheer Rally"
        },
        {
          level: 39,
          move: 95,
          moveName: "Ancient Grove"
        },
        {
          level: 44,
          move: 87,
          moveName: "Moss Blanket"
        },
        {
          level: 50,
          move: 88,
          moveName: "Verdant Surge"
        },
        {
          level: 57,
          move: 80,
          moveName: "Sap Drain"
        }
      ],
      sprite: {
        plan: "plant",
        primary: "#b8b0a0",
        secondary: "#f5efe0",
        accent: "#5a5348",
        shinyPrimary: "#f5efe0",
        shinySecondary: "#b8b0a0",
        shinyAccent: "#ffffff",
        markings: ["chevron", "back-saddle"],
        eyes: "sleepy",
        tail: "fin",
        ears: "horns",
        scale: 1.31,
        horns: 2,
        wings: false,
        patternNote: "Wild ones rub their markings against Bossberry trees."
      },
      cry: [5, 5, 11, 7, 12, 12],
      dex: "Sproubloom, the Sprout Sprite. It has a leaf umbrella that tracks the sun. A curious species most often found around grassland and forest habitats.",
      behavior: "In the wild, Sproubloom is curious. It marks its territory near grassland edges and answers a trainer's whistle with a growl.",
      diet: "rainwater and rich loam",
      temperament: "curious",
      fieldGuide: {
        tracks: "webbed prints, about 10 cm across, often beside grassland paths.",
        call: "A buzzing call, loudest at dawn.",
        season: "Most active in spring; numbers dip in autumn.",
        trainerTips: [
          "Lower its HP before throwing a BossBall.",
          "Status such as sleep sharply raises catch odds.",
          "Its leaf typing shapes which moves to bring.",
          "Feed it Bossberries to raise friendship."
        ]
      },
      shinyRate: 256
    },
    {
      id: 28,
      name: "Bramble",
      genus: "Bramble Boar",
      types: ["leaf"],
      stage: 1,
      chain: 10,
      evolvesFrom: null,
      evolution: {
        to: 29,
        method: "level",
        item: null,
        level: 20
      },
      baseStats: {
        hp: 62,
        atk: 42,
        def: 62,
        spa: 45,
        spd: 54,
        spe: 30
      },
      catchRate: 190,
      baseXp: 71,
      growth: "medium",
      rarity: "common",
      habitats: ["forest", "grassland"],
      abilities: ["photosynth", "sand-veil"],
      heightM: 0.56,
      weightKg: 6.4,
      genderRatio: 0.0,
      baseFriendship: 70,
      eggGroups: ["flying", "field"],
      trainingYield: {
        spa: 1
      },
      learnset: [
        {
          level: 1,
          move: 84,
          moveName: "Pollen Burst"
        },
        {
          level: 1,
          move: 90,
          moveName: "Bloom Cannon"
        },
        {
          level: 5,
          move: 9,
          moveName: "Double Slapstick"
        },
        {
          level: 9,
          move: 1,
          moveName: "Quick Jab"
        },
        {
          level: 13,
          move: 10,
          moveName: "Focus Breath"
        },
        {
          level: 17,
          move: 2,
          moveName: "Body Slammer"
        },
        {
          level: 21,
          move: 3,
          moveName: "Echo Shout"
        },
        {
          level: 25,
          move: 91,
          moveName: "Timber Fall"
        },
        {
          level: 29,
          move: 83,
          moveName: "Bramble Wall"
        },
        {
          level: 34,
          move: 92,
          moveName: "Herb Remedy"
        },
        {
          level: 39,
          move: 76,
          moveName: "Root Snare"
        },
        {
          level: 44,
          move: 85,
          moveName: "Canopy Shade"
        },
        {
          level: 50,
          move: 77,
          moveName: "Photosynth"
        },
        {
          level: 57,
          move: 8,
          moveName: "Sneak Tap"
        }
      ],
      sprite: {
        plan: "quadruped",
        primary: "#d94f70",
        secondary: "#ffd0dc",
        accent: "#631a2e",
        shinyPrimary: "#ffd0dc",
        shinySecondary: "#d94f70",
        shinyAccent: "#ffffff",
        markings: ["star-mark", "freckles"],
        eyes: "sharp",
        tail: "orb",
        ears: "horns",
        scale: 0.75,
        horns: 0,
        wings: false,
        patternNote: "Its pattern glows faintly after a BossBall catch."
      },
      cry: [7, 5, 0, 12],
      dex: "Bramble, the Bramble Boar. It has thorn plates layered like roof tiles. A gruff species most often found around forest and grassland habitats.",
      behavior: "In the wild, Bramble is gruff. It marks its territory near forest edges and answers a trainer's whistle with a trill.",
      diet: "acorns, roots and fallen apples",
      temperament: "gruff",
      fieldGuide: {
        tracks: "hoof-like prints, about 4 cm across, often beside forest paths.",
        call: "A bell-like call, loudest at dusk.",
        season: "Most active in summer; numbers dip in winter.",
        trainerTips: [
          "Lower its HP before throwing a BossBall.",
          "Status such as sleep sharply raises catch odds.",
          "Its leaf typing shapes which moves to bring.",
          "Feed it Bossberries to raise friendship."
        ]
      },
      shinyRate: 256
    },
    {
      id: 29,
      name: "Bramtus",
      genus: "Bramble Boar",
      types: ["leaf", "rock"],
      stage: 2,
      chain: 10,
      evolvesFrom: 28,
      evolution: {
        to: 30,
        method: "level",
        item: null,
        level: 36
      },
      baseStats: {
        hp: 97,
        atk: 61,
        def: 92,
        spa: 63,
        spd: 84,
        spe: 40
      },
      catchRate: 120,
      baseXp: 151,
      growth: "medium",
      rarity: "uncommon",
      habitats: ["forest", "grassland"],
      abilities: ["photosynth", "sand-veil"],
      heightM: 1.1,
      weightKg: 32.7,
      genderRatio: 0.0,
      baseFriendship: 50,
      eggGroups: ["flying", "field"],
      trainingYield: {
        spa: 2
      },
      learnset: [
        {
          level: 1,
          move: 138,
          moveName: "Canyon Echo"
        },
        {
          level: 1,
          move: 96,
          moveName: "World Tree Slam"
        },
        {
          level: 5,
          move: 1,
          moveName: "Quick Jab"
        },
        {
          level: 9,
          move: 89,
          moveName: "Ivy Bind"
        },
        {
          level: 13,
          move: 82,
          moveName: "Seed Cannon"
        },
        {
          level: 17,
          move: 131,
          moveName: "Obsidian Blade"
        },
        {
          level: 21,
          move: 75,
          moveName: "Spore Cloud"
        },
        {
          level: 25,
          move: 11,
          moveName: "Trip Wire"
        },
        {
          level: 29,
          move: 124,
          moveName: "Sand Veil"
        },
        {
          level: 34,
          move: 4,
          moveName: "Swift Kick"
        },
        {
          level: 39,
          move: 141,
          moveName: "Ancient Rune"
        },
        {
          level: 44,
          move: 134,
          moveName: "Gem Cannon"
        },
        {
          level: 50,
          move: 127,
          moveName: "Landslide Rush"
        },
        {
          level: 57,
          move: 8,
          moveName: "Sneak Tap"
        }
      ],
      sprite: {
        plan: "quadruped",
        primary: "#d94f70",
        secondary: "#ffd0dc",
        accent: "#631a2e",
        shinyPrimary: "#ffd0dc",
        shinySecondary: "#d94f70",
        shinyAccent: "#ffffff",
        markings: ["chevron", "ring-bands"],
        eyes: "sleepy",
        tail: "leaf",
        ears: "antlers",
        scale: 1.03,
        horns: 1,
        wings: false,
        patternNote: "Wild ones rub their markings against Bossberry trees."
      },
      cry: [12, 9, 9, 0, 0],
      dex: "Bramtus, the Bramble Boar. It has thorn plates layered like roof tiles. A gruff species most often found around forest and grassland habitats.",
      behavior: "In the wild, Bramtus is gruff. It marks its territory near forest edges and answers a trainer's whistle with a trill.",
      diet: "acorns, roots and fallen apples",
      temperament: "gruff",
      fieldGuide: {
        tracks: "hoof-like prints, about 7 cm across, often beside forest paths.",
        call: "A bell-like call, loudest at dusk.",
        season: "Most active in summer; numbers dip in winter.",
        trainerTips: [
          "Lower its HP before throwing a BossBall.",
          "Status such as sleep sharply raises catch odds.",
          "Its leaf typing shapes which moves to bring.",
          "Feed it Bossberries to raise friendship."
        ]
      },
      shinyRate: 256
    },
    {
      id: 30,
      name: "Bramback",
      genus: "Bramble Boar",
      types: ["leaf", "rock"],
      stage: 3,
      chain: 10,
      evolvesFrom: 29,
      evolution: null,
      baseStats: {
        hp: 116,
        atk: 81,
        def: 123,
        spa: 74,
        spd: 110,
        spe: 50
      },
      catchRate: 60,
      baseXp: 245,
      growth: "medium",
      rarity: "uncommon",
      habitats: ["forest", "grassland"],
      abilities: ["photosynth", "sand-veil"],
      heightM: 1.8,
      weightKg: 51.7,
      genderRatio: 0.0,
      baseFriendship: 35,
      eggGroups: ["flying", "field"],
      trainingYield: {
        spa: 3
      },
      learnset: [
        {
          level: 1,
          move: 78,
          moveName: "Thorn Barrage"
        },
        {
          level: 1,
          move: 144,
          moveName: "Asteroid Fall"
        },
        {
          level: 5,
          move: 137,
          moveName: "Meteor Pebble"
        },
        {
          level: 9,
          move: 130,
          moveName: "Avalanche Fall"
        },
        {
          level: 13,
          move: 74,
          moveName: "Leaf Bladelet"
        },
        {
          level: 17,
          move: 11,
          moveName: "Trip Wire"
        },
        {
          level: 21,
          move: 123,
          moveName: "Boulder Roll"
        },
        {
          level: 25,
          move: 4,
          moveName: "Swift Kick"
        },
        {
          level: 29,
          move: 92,
          moveName: "Herb Remedy"
        },
        {
          level: 34,
          move: 141,
          moveName: "Ancient Rune"
        },
        {
          level: 39,
          move: 85,
          moveName: "Canopy Shade"
        },
        {
          level: 44,
          move: 134,
          moveName: "Gem Cannon"
        },
        {
          level: 50,
          move: 127,
          moveName: "Landslide Rush"
        },
        {
          level: 57,
          move: 7,
          moveName: "Cheer Rally"
        }
      ],
      sprite: {
        plan: "quadruped",
        primary: "#d94f70",
        secondary: "#ffd0dc",
        accent: "#631a2e",
        shinyPrimary: "#ffd0dc",
        shinySecondary: "#d94f70",
        shinyAccent: "#ffffff",
        markings: ["mottled", "star-mark"],
        eyes: "star",
        tail: "curl",
        ears: "fins",
        scale: 1.31,
        horns: 2,
        wings: false,
        patternNote: "The pattern shifts a little each evolution."
      },
      cry: [9, 0, 12, 4, 7, 7],
      dex: "Bramback, the Bramble Boar. It has thorn plates layered like roof tiles. A gruff species most often found around forest and grassland habitats.",
      behavior: "In the wild, Bramback is gruff. It marks its territory near forest edges and answers a trainer's whistle with a trill.",
      diet: "acorns, roots and fallen apples",
      temperament: "gruff",
      fieldGuide: {
        tracks: "hoof-like prints, about 10 cm across, often beside forest paths.",
        call: "A bell-like call, loudest at dusk.",
        season: "Most active in summer; numbers dip in winter.",
        trainerTips: [
          "Lower its HP before throwing a BossBall.",
          "Status such as sleep sharply raises catch odds.",
          "Its leaf typing shapes which moves to bring.",
          "Feed it Bossberries to raise friendship."
        ]
      },
      shinyRate: 256
    },
    {
      id: 31,
      name: "Fernshade",
      genus: "Fern Shade",
      types: ["leaf"],
      stage: 1,
      chain: 11,
      evolvesFrom: null,
      evolution: {
        to: 32,
        method: "level",
        item: null,
        level: 16
      },
      baseStats: {
        hp: 53,
        atk: 35,
        def: 42,
        spa: 71,
        spd: 54,
        spe: 53
      },
      catchRate: 190,
      baseXp: 72,
      growth: "slow",
      rarity: "uncommon",
      habitats: ["forest", "cave"],
      abilities: ["leaf-guard", "insomnia"],
      heightM: 0.36,
      weightKg: 5.1,
      genderRatio: 0.5,
      baseFriendship: 70,
      eggGroups: ["field", "monster"],
      trainingYield: {
        spd: 1
      },
      learnset: [
        {
          level: 1,
          move: 12,
          moveName: "Boomerang Toss"
        },
        {
          level: 1,
          move: 78,
          moveName: "Thorn Barrage"
        },
        {
          level: 5,
          move: 10,
          moveName: "Focus Breath"
        },
        {
          level: 9,
          move: 11,
          moveName: "Trip Wire"
        },
        {
          level: 13,
          move: 3,
          moveName: "Echo Shout"
        },
        {
          level: 17,
          move: 4,
          moveName: "Swift Kick"
        },
        {
          level: 21,
          move: 92,
          moveName: "Herb Remedy"
        },
        {
          level: 25,
          move: 5,
          moveName: "Headlong Rush"
        },
        {
          level: 29,
          move: 93,
          moveName: "Jungle Drum"
        },
        {
          level: 34,
          move: 85,
          moveName: "Canopy Shade"
        },
        {
          level: 39,
          move: 77,
          moveName: "Photosynth"
        },
        {
          level: 44,
          move: 94,
          moveName: "Chlorophyll Rush"
        },
        {
          level: 50,
          move: 86,
          moveName: "Acorn Bomb"
        },
        {
          level: 57,
          move: 79,
          moveName: "Petal Cyclone"
        }
      ],
      sprite: {
        plan: "wisp",
        primary: "#1e9e8a",
        secondary: "#c0fff2",
        accent: "#0a4a40",
        shinyPrimary: "#c0fff2",
        shinySecondary: "#1e9e8a",
        shinyAccent: "#ffffff",
        markings: ["chevron", "chevron"],
        eyes: "sleepy",
        tail: "flame",
        ears: "fins",
        scale: 0.75,
        horns: 0,
        wings: false,
        patternNote: "Wild ones rub their markings against Bossberry trees."
      },
      cry: [11, 5, 12, 7],
      dex: "Fernshade, the Fern Shade. It has fronds that whisper in windless air. A melancholy species most often found around forest and cave habitats.",
      behavior: "In the wild, Fernshade is melancholy. It marks its territory near forest edges and answers a trainer's whistle with a chirp.",
      diet: "spores and decaying leaves",
      temperament: "melancholy",
      fieldGuide: {
        tracks: "three-toed prints, about 4 cm across, often beside forest paths.",
        call: "A rising call, loudest at midday.",
        season: "Most active in autumn; numbers dip in spring.",
        trainerTips: [
          "Lower its HP before throwing a BossBall.",
          "Status such as sleep sharply raises catch odds.",
          "Its leaf typing shapes which moves to bring.",
          "Feed it Bossberries to raise friendship."
        ]
      },
      shinyRate: 256
    },
    {
      id: 32,
      name: "Fernwisp",
      genus: "Fern Shade",
      types: ["leaf", "ghost"],
      stage: 2,
      chain: 11,
      evolvesFrom: 31,
      evolution: {
        to: 33,
        method: "level",
        item: null,
        level: 32
      },
      baseStats: {
        hp: 71,
        atk: 61,
        def: 69,
        spa: 104,
        spd: 73,
        spe: 78
      },
      catchRate: 120,
      baseXp: 152,
      growth: "slow",
      rarity: "rare",
      habitats: ["forest", "cave"],
      abilities: ["leaf-guard", "insomnia"],
      heightM: 1.24,
      weightKg: 40.9,
      genderRatio: 0.5,
      baseFriendship: 50,
      eggGroups: ["field", "monster"],
      trainingYield: {
        spd: 2
      },
      learnset: [
        {
          level: 1,
          move: 84,
          moveName: "Pollen Burst"
        },
        {
          level: 1,
          move: 6,
          moveName: "Guard Stance"
        },
        {
          level: 5,
          move: 153,
          moveName: "Ectoplasm Blob"
        },
        {
          level: 9,
          move: 73,
          moveName: "Vine Snap"
        },
        {
          level: 13,
          move: 10,
          moveName: "Focus Breath"
        },
        {
          level: 17,
          move: 146,
          moveName: "Phantom Veil"
        },
        {
          level: 21,
          move: 3,
          moveName: "Echo Shout"
        },
        {
          level: 25,
          move: 91,
          moveName: "Timber Fall"
        },
        {
          level: 29,
          move: 164,
          moveName: "Astral Projection"
        },
        {
          level: 34,
          move: 157,
          moveName: "Umbral Grasp"
        },
        {
          level: 39,
          move: 77,
          moveName: "Photosynth"
        },
        {
          level: 44,
          move: 167,
          moveName: "Phantom Orchestra"
        },
        {
          level: 50,
          move: 160,
          moveName: "Vanish Step"
        },
        {
          level: 57,
          move: 80,
          moveName: "Sap Drain"
        }
      ],
      sprite: {
        plan: "wisp",
        primary: "#1e9e8a",
        secondary: "#c0fff2",
        accent: "#0a4a40",
        shinyPrimary: "#c0fff2",
        shinySecondary: "#1e9e8a",
        shinyAccent: "#ffffff",
        markings: ["mottled", "mottled"],
        eyes: "star",
        tail: "fin",
        ears: "tufts",
        scale: 1.03,
        horns: 1,
        wings: false,
        patternNote: "The pattern shifts a little each evolution."
      },
      cry: [2, 5, 0, 2, 12],
      dex: "Fernwisp, the Fern Shade. It has fronds that whisper in windless air. A melancholy species most often found around forest and cave habitats.",
      behavior: "In the wild, Fernwisp is melancholy. It marks its territory near forest edges and answers a trainer's whistle with a chirp.",
      diet: "spores and decaying leaves",
      temperament: "melancholy",
      fieldGuide: {
        tracks: "three-toed prints, about 7 cm across, often beside forest paths.",
        call: "A rising call, loudest at midday.",
        season: "Most active in autumn; numbers dip in spring.",
        trainerTips: [
          "Lower its HP before throwing a BossBall.",
          "Status such as sleep sharply raises catch odds.",
          "Its leaf typing shapes which moves to bring.",
          "Feed it Bossberries to raise friendship."
        ]
      },
      shinyRate: 256
    },
    {
      id: 33,
      name: "Fernmother",
      genus: "Fern Shade",
      types: ["leaf", "ghost"],
      stage: 3,
      chain: 11,
      evolvesFrom: 32,
      evolution: null,
      baseStats: {
        hp: 90,
        atk: 66,
        def: 81,
        spa: 127,
        spd: 91,
        spe: 93
      },
      catchRate: 60,
      baseXp: 246,
      growth: "slow",
      rarity: "rare",
      habitats: ["forest", "cave"],
      abilities: ["leaf-guard", "insomnia"],
      heightM: 1.52,
      weightKg: 62.7,
      genderRatio: 0.5,
      baseFriendship: 35,
      eggGroups: ["field", "monster"],
      trainingYield: {
        spd: 3
      },
      learnset: [
        {
          level: 1,
          move: 6,
          moveName: "Guard Stance"
        },
        {
          level: 1,
          move: 156,
          moveName: "Poltergeist Toss"
        },
        {
          level: 5,
          move: 73,
          moveName: "Vine Snap"
        },
        {
          level: 9,
          move: 9,
          moveName: "Double Slapstick"
        },
        {
          level: 13,
          move: 2,
          moveName: "Body Slammer"
        },
        {
          level: 17,
          move: 163,
          moveName: "Mirror Curse"
        },
        {
          level: 21,
          move: 83,
          moveName: "Bramble Wall"
        },
        {
          level: 25,
          move: 76,
          moveName: "Root Snare"
        },
        {
          level: 29,
          move: 149,
          moveName: "Soul Drain"
        },
        {
          level: 34,
          move: 94,
          moveName: "Chlorophyll Rush"
        },
        {
          level: 39,
          move: 167,
          moveName: "Phantom Orchestra"
        },
        {
          level: 44,
          move: 87,
          moveName: "Moss Blanket"
        },
        {
          level: 50,
          move: 160,
          moveName: "Vanish Step"
        },
        {
          level: 57,
          move: 80,
          moveName: "Sap Drain"
        }
      ],
      sprite: {
        plan: "wisp",
        primary: "#1e9e8a",
        secondary: "#c0fff2",
        accent: "#0a4a40",
        shinyPrimary: "#c0fff2",
        shinySecondary: "#1e9e8a",
        shinyAccent: "#ffffff",
        markings: ["spots", "spots"],
        eyes: "dot",
        tail: "spike",
        ears: "none",
        scale: 1.31,
        horns: 2,
        wings: false,
        patternNote: "Its markings darken before rain."
      },
      cry: [0, 12, 9, 9, 4, 11],
      dex: "Fernmother, the Fern Shade. It has fronds that whisper in windless air. A melancholy species most often found around forest and cave habitats.",
      behavior: "In the wild, Fernmother is melancholy. It marks its territory near forest edges and answers a trainer's whistle with a chirp.",
      diet: "spores and decaying leaves",
      temperament: "melancholy",
      fieldGuide: {
        tracks: "three-toed prints, about 10 cm across, often beside forest paths.",
        call: "A rising call, loudest at midday.",
        season: "Most active in autumn; numbers dip in spring.",
        trainerTips: [
          "Lower its HP before throwing a BossBall.",
          "Status such as sleep sharply raises catch odds.",
          "Its leaf typing shapes which moves to bring.",
          "Feed it Bossberries to raise friendship."
        ]
      },
      shinyRate: 256
    },
    {
      id: 34,
      name: "Pollin",
      genus: "Pollen Bee",
      types: ["leaf"],
      stage: 1,
      chain: 12,
      evolvesFrom: null,
      evolution: {
        to: 35,
        method: "level",
        item: null,
        level: 17
      },
      baseStats: {
        hp: 41,
        atk: 55,
        def: 50,
        spa: 55,
        spd: 38,
        spe: 85
      },
      catchRate: 190,
      baseXp: 73,
      growth: "medium-slow",
      rarity: "rare",
      habitats: ["grassland", "forest"],
      abilities: ["overgrow-heart", "static-coat"],
      heightM: 0.42,
      weightKg: 3.2,
      genderRatio: 0.5,
      baseFriendship: 70,
      eggGroups: ["water", "dragon"],
      trainingYield: {
        spe: 1
      },
      learnset: [
        {
          level: 1,
          move: 6,
          moveName: "Guard Stance"
        },
        {
          level: 1,
          move: 12,
          moveName: "Boomerang Toss"
        },
        {
          level: 5,
          move: 81,
          moveName: "Forest Murmur"
        },
        {
          level: 9,
          move: 73,
          moveName: "Vine Snap"
        },
        {
          level: 13,
          move: 74,
          moveName: "Leaf Bladelet"
        },
        {
          level: 17,
          move: 5,
          moveName: "Headlong Rush"
        },
        {
          level: 21,
          move: 94,
          moveName: "Chlorophyll Rush"
        },
        {
          level: 25,
          move: 86,
          moveName: "Acorn Bomb"
        },
        {
          level: 29,
          move: 7,
          moveName: "Cheer Rally"
        },
        {
          level: 34,
          move: 95,
          moveName: "Ancient Grove"
        },
        {
          level: 39,
          move: 87,
          moveName: "Moss Blanket"
        },
        {
          level: 44,
          move: 79,
          moveName: "Petal Cyclone"
        },
        {
          level: 50,
          move: 88,
          moveName: "Verdant Surge"
        },
        {
          level: 57,
          move: 80,
          moveName: "Sap Drain"
        }
      ],
      sprite: {
        plan: "insect",
        primary: "#e88a1e",
        secondary: "#ffe8c0",
        accent: "#6e3d08",
        shinyPrimary: "#ffe8c0",
        shinySecondary: "#e88a1e",
        shinyAccent: "#ffffff",
        markings: ["mottled", "stripes"],
        eyes: "star",
        tail: "leaf",
        ears: "none",
        scale: 0.75,
        horns: 0,
        wings: false,
        patternNote: "The pattern shifts a little each evolution."
      },
      cry: [7, 11, 0, 4],
      dex: "Pollin, the Pollen Bee. It has static-charged pollen dusted over its wings. A industrious species most often found around grassland and forest habitats.",
      behavior: "In the wild, Pollin is industrious. It marks its territory near grassland edges and answers a trainer's whistle with a rumble.",
      diet: "nectar and charged pollen",
      temperament: "industrious",
      fieldGuide: {
        tracks: "round prints, about 4 cm across, often beside grassland paths.",
        call: "A falling call, loudest at midnight.",
        season: "Most active in winter; numbers dip in summer.",
        trainerTips: [
          "Lower its HP before throwing a BossBall.",
          "Status such as sleep sharply raises catch odds.",
          "Its leaf typing shapes which moves to bring.",
          "Feed it Bossberries to raise friendship."
        ]
      },
      shinyRate: 256
    },
    {
      id: 35,
      name: "Pollen",
      genus: "Pollen Bee",
      types: ["leaf", "electric"],
      stage: 2,
      chain: 12,
      evolvesFrom: 34,
      evolution: {
        to: 36,
        method: "level",
        item: null,
        level: 33
      },
      baseStats: {
        hp: 68,
        atk: 72,
        def: 61,
        spa: 68,
        spd: 60,
        spe: 114
      },
      catchRate: 120,
      baseXp: 153,
      growth: "medium-slow",
      rarity: "common",
      habitats: ["grassland", "forest"],
      abilities: ["overgrow-heart", "static-coat"],
      heightM: 1.29,
      weightKg: 35.9,
      genderRatio: 0.5,
      baseFriendship: 50,
      eggGroups: ["water", "dragon"],
      trainingYield: {
        spe: 2
      },
      learnset: [
        {
          level: 1,
          move: 12,
          moveName: "Boomerang Toss"
        },
        {
          level: 1,
          move: 114,
          moveName: "Electron Dance"
        },
        {
          level: 5,
          move: 1,
          moveName: "Quick Jab"
        },
        {
          level: 9,
          move: 89,
          moveName: "Ivy Bind"
        },
        {
          level: 13,
          move: 82,
          moveName: "Seed Cannon"
        },
        {
          level: 17,
          move: 107,
          moveName: "Galvanic Kick"
        },
        {
          level: 21,
          move: 75,
          moveName: "Spore Cloud"
        },
        {
          level: 25,
          move: 100,
          moveName: "Arc Lightning"
        },
        {
          level: 29,
          move: 5,
          moveName: "Headlong Rush"
        },
        {
          level: 34,
          move: 93,
          moveName: "Jungle Drum"
        },
        {
          level: 39,
          move: 118,
          moveName: "Gigavolt Arc"
        },
        {
          level: 44,
          move: 86,
          moveName: "Acorn Bomb"
        },
        {
          level: 50,
          move: 79,
          moveName: "Petal Cyclone"
        },
        {
          level: 57,
          move: 8,
          moveName: "Sneak Tap"
        }
      ],
      sprite: {
        plan: "insect",
        primary: "#e88a1e",
        secondary: "#ffe8c0",
        accent: "#6e3d08",
        shinyPrimary: "#ffe8c0",
        shinySecondary: "#e88a1e",
        shinyAccent: "#ffffff",
        markings: ["spots", "belly-patch"],
        eyes: "dot",
        tail: "curl",
        ears: "crystal",
        scale: 1.03,
        horns: 1,
        wings: false,
        patternNote: "Its markings darken before rain."
      },
      cry: [9, 4, 7, 2, 4],
      dex: "Pollen, the Pollen Bee. It has static-charged pollen dusted over its wings. A industrious species most often found around grassland and forest habitats.",
      behavior: "In the wild, Pollen is industrious. It marks its territory near grassland edges and answers a trainer's whistle with a rumble.",
      diet: "nectar and charged pollen",
      temperament: "industrious",
      fieldGuide: {
        tracks: "round prints, about 7 cm across, often beside grassland paths.",
        call: "A falling call, loudest at midnight.",
        season: "Most active in winter; numbers dip in summer.",
        trainerTips: [
          "Lower its HP before throwing a BossBall.",
          "Status such as sleep sharply raises catch odds.",
          "Its leaf typing shapes which moves to bring.",
          "Feed it Bossberries to raise friendship."
        ]
      },
      shinyRate: 256
    },
    {
      id: 36,
      name: "Pollbuzz",
      genus: "Pollen Bee",
      types: ["leaf", "electric"],
      stage: 3,
      chain: 12,
      evolvesFrom: 35,
      evolution: null,
      baseStats: {
        hp: 78,
        atk: 94,
        def: 81,
        spa: 91,
        spd: 77,
        spe: 139
      },
      catchRate: 60,
      baseXp: 247,
      growth: "medium-slow",
      rarity: "very-rare",
      habitats: ["grassland", "forest"],
      abilities: ["overgrow-heart", "static-coat"],
      heightM: 1.64,
      weightKg: 58.2,
      genderRatio: 0.5,
      baseFriendship: 35,
      eggGroups: ["water", "dragon"],
      trainingYield: {
        spe: 3
      },
      learnset: [
        {
          level: 1,
          move: 96,
          moveName: "World Tree Slam"
        },
        {
          level: 1,
          move: 78,
          moveName: "Thorn Barrage"
        },
        {
          level: 5,
          move: 1,
          moveName: "Quick Jab"
        },
        {
          level: 9,
          move: 89,
          moveName: "Ivy Bind"
        },
        {
          level: 13,
          move: 82,
          moveName: "Seed Cannon"
        },
        {
          level: 17,
          move: 75,
          moveName: "Spore Cloud"
        },
        {
          level: 21,
          move: 11,
          moveName: "Trip Wire"
        },
        {
          level: 25,
          move: 4,
          moveName: "Swift Kick"
        },
        {
          level: 29,
          move: 92,
          moveName: "Herb Remedy"
        },
        {
          level: 34,
          move: 117,
          moveName: "Thunderhead"
        },
        {
          level: 39,
          move: 85,
          moveName: "Canopy Shade"
        },
        {
          level: 44,
          move: 110,
          moveName: "Overclock"
        },
        {
          level: 50,
          move: 103,
          moveName: "Magnet Pull"
        },
        {
          level: 57,
          move: 8,
          moveName: "Sneak Tap"
        }
      ],
      sprite: {
        plan: "insect",
        primary: "#e88a1e",
        secondary: "#ffe8c0",
        accent: "#6e3d08",
        shinyPrimary: "#ffe8c0",
        shinySecondary: "#e88a1e",
        shinyAccent: "#ffffff",
        markings: ["stripes", "face-mask"],
        eyes: "angry",
        tail: "ribbon",
        ears: "pointed",
        scale: 1.31,
        horns: 2,
        wings: false,
        patternNote: "Trainers read its mood from its markings."
      },
      cry: [4, 11, 9, 2, 12, 2],
      dex: "Pollbuzz, the Pollen Bee. It has static-charged pollen dusted over its wings. A industrious species most often found around grassland and forest habitats.",
      behavior: "In the wild, Pollbuzz is industrious. It marks its territory near grassland edges and answers a trainer's whistle with a rumble.",
      diet: "nectar and charged pollen",
      temperament: "industrious",
      fieldGuide: {
        tracks: "round prints, about 10 cm across, often beside grassland paths.",
        call: "A falling call, loudest at midnight.",
        season: "Most active in winter; numbers dip in summer.",
        trainerTips: [
          "Lower its HP before throwing a BossBall.",
          "Status such as sleep sharply raises catch odds.",
          "Its leaf typing shapes which moves to bring.",
          "Feed it Bossberries to raise friendship."
        ]
      },
      shinyRate: 256
    },
    {
      id: 37,
      name: "Voltpup",
      genus: "Spark Pup",
      types: ["electric"],
      stage: 1,
      chain: 13,
      evolvesFrom: null,
      evolution: {
        to: 38,
        method: "level",
        item: null,
        level: 18
      },
      baseStats: {
        hp: 49,
        atk: 56,
        def: 40,
        spa: 48,
        spd: 48,
        spe: 86
      },
      catchRate: 190,
      baseXp: 74,
      growth: "fast",
      rarity: "common",
      habitats: ["grassland", "town"],
      abilities: ["static-coat", "volt-absorb"],
      heightM: 0.49,
      weightKg: 19.5,
      genderRatio: 0.875,
      baseFriendship: 70,
      eggGroups: ["grass", "fairy"],
      trainingYield: {
        hp: 1
      },
      learnset: [
        {
          level: 1,
          move: 114,
          moveName: "Electron Dance"
        },
        {
          level: 1,
          move: 120,
          moveName: "Supernova Spark"
        },
        {
          level: 5,
          move: 1,
          moveName: "Quick Jab"
        },
        {
          level: 9,
          move: 113,
          moveName: "Storm Cell"
        },
        {
          level: 13,
          move: 105,
          moveName: "Ion Storm"
        },
        {
          level: 17,
          move: 106,
          moveName: "Battery Drain"
        },
        {
          level: 21,
          move: 98,
          moveName: "Static Field"
        },
        {
          level: 25,
          move: 107,
          moveName: "Galvanic Kick"
        },
        {
          level: 29,
          move: 99,
          moveName: "Volt Tackleline"
        },
        {
          level: 34,
          move: 100,
          moveName: "Arc Lightning"
        },
        {
          level: 39,
          move: 7,
          moveName: "Cheer Rally"
        },
        {
          level: 44,
          move: 119,
          moveName: "Aurora Current"
        },
        {
          level: 50,
          move: 8,
          moveName: "Sneak Tap"
        },
        {
          level: 57,
          move: 112,
          moveName: "Tesla Coil"
        }
      ],
      sprite: {
        plan: "quadruped",
        primary: "#e8641e",
        secondary: "#ffd23f",
        accent: "#7a2d0e",
        shinyPrimary: "#ffd23f",
        shinySecondary: "#e8641e",
        shinyAccent: "#ffffff",
        markings: ["spots", "tail-tip"],
        eyes: "dot",
        tail: "fin",
        ears: "pointed",
        scale: 0.75,
        horns: 0,
        wings: false,
        patternNote: "Its markings darken before rain."
      },
      cry: [11, 9, 5, 2],
      dex: "Voltpup, the Spark Pup. It has cheek pouches that crackle before a storm. A loyal species most often found around grassland and town habitats.",
      behavior: "In the wild, Voltpup is loyal. It marks its territory near grassland edges and answers a trainer's whistle with a chime.",
      diet: "copper-rich berries and static moss",
      temperament: "loyal",
      fieldGuide: {
        tracks: "clawed prints, about 4 cm across, often beside grassland paths.",
        call: "A two-note call, loudest at dawn.",
        season: "Most active in spring; numbers dip in autumn.",
        trainerTips: [
          "Lower its HP before throwing a BossBall.",
          "Status such as sleep sharply raises catch odds.",
          "Its electric typing shapes which moves to bring.",
          "Feed it Bossberries to raise friendship."
        ]
      },
      shinyRate: 256
    },
    {
      id: 38,
      name: "Volthound",
      genus: "Spark Pup",
      types: ["electric"],
      stage: 2,
      chain: 13,
      evolvesFrom: 37,
      evolution: {
        to: 39,
        method: "level",
        item: null,
        level: 34
      },
      baseStats: {
        hp: 71,
        atk: 76,
        def: 68,
        spa: 73,
        spd: 63,
        spe: 119
      },
      catchRate: 120,
      baseXp: 154,
      growth: "fast",
      rarity: "uncommon",
      habitats: ["grassland", "town"],
      abilities: ["static-coat", "volt-absorb"],
      heightM: 0.96,
      weightKg: 31.0,
      genderRatio: 0.875,
      baseFriendship: 50,
      eggGroups: ["grass", "fairy"],
      trainingYield: {
        hp: 2
      },
      learnset: [
        {
          level: 1,
          move: 102,
          moveName: "Thunderclap"
        },
        {
          level: 1,
          move: 108,
          moveName: "Short Circuit"
        },
        {
          level: 5,
          move: 10,
          moveName: "Focus Breath"
        },
        {
          level: 9,
          move: 2,
          moveName: "Body Slammer"
        },
        {
          level: 13,
          move: 11,
          moveName: "Trip Wire"
        },
        {
          level: 17,
          move: 3,
          moveName: "Echo Shout"
        },
        {
          level: 21,
          move: 115,
          moveName: "Grid Surge"
        },
        {
          level: 25,
          move: 4,
          moveName: "Swift Kick"
        },
        {
          level: 29,
          move: 116,
          moveName: "Capacitor Burst"
        },
        {
          level: 34,
          move: 117,
          moveName: "Thunderhead"
        },
        {
          level: 39,
          move: 109,
          moveName: "Plasma Orb"
        },
        {
          level: 44,
          move: 101,
          moveName: "Charge Up"
        },
        {
          level: 50,
          move: 110,
          moveName: "Overclock"
        },
        {
          level: 57,
          move: 103,
          moveName: "Magnet Pull"
        }
      ],
      sprite: {
        plan: "quadruped",
        primary: "#e8641e",
        secondary: "#ffd23f",
        accent: "#7a2d0e",
        shinyPrimary: "#ffd23f",
        shinySecondary: "#e8641e",
        shinyAccent: "#ffffff",
        markings: ["stripes", "ear-tips"],
        eyes: "angry",
        tail: "spike",
        ears: "round",
        scale: 1.03,
        horns: 1,
        wings: false,
        patternNote: "Trainers read its mood from its markings."
      },
      cry: [9, 4, 9, 2, 12],
      dex: "Volthound, the Spark Pup. It has cheek pouches that crackle before a storm. A loyal species most often found around grassland and town habitats.",
      behavior: "In the wild, Volthound is loyal. It marks its territory near grassland edges and answers a trainer's whistle with a chime.",
      diet: "copper-rich berries and static moss",
      temperament: "loyal",
      fieldGuide: {
        tracks: "clawed prints, about 7 cm across, often beside grassland paths.",
        call: "A two-note call, loudest at dawn.",
        season: "Most active in spring; numbers dip in autumn.",
        trainerTips: [
          "Lower its HP before throwing a BossBall.",
          "Status such as sleep sharply raises catch odds.",
          "Its electric typing shapes which moves to bring.",
          "Feed it Bossberries to raise friendship."
        ]
      },
      shinyRate: 256
    },
    {
      id: 39,
      name: "Voltfang",
      genus: "Spark Pup",
      types: ["electric"],
      stage: 3,
      chain: 13,
      evolvesFrom: 38,
      evolution: null,
      baseStats: {
        hp: 87,
        atk: 99,
        def: 75,
        spa: 91,
        spd: 77,
        spe: 135
      },
      catchRate: 60,
      baseXp: 248,
      growth: "fast",
      rarity: "uncommon",
      habitats: ["grassland", "town"],
      abilities: ["static-coat", "volt-absorb"],
      heightM: 1.76,
      weightKg: 64.7,
      genderRatio: 0.875,
      baseFriendship: 35,
      eggGroups: ["grass", "fairy"],
      trainingYield: {
        hp: 3
      },
      learnset: [
        {
          level: 1,
          move: 120,
          moveName: "Supernova Spark"
        },
        {
          level: 1,
          move: 6,
          moveName: "Guard Stance"
        },
        {
          level: 5,
          move: 113,
          moveName: "Storm Cell"
        },
        {
          level: 9,
          move: 105,
          moveName: "Ion Storm"
        },
        {
          level: 13,
          move: 97,
          moveName: "Spark Nip"
        },
        {
          level: 17,
          move: 106,
          moveName: "Battery Drain"
        },
        {
          level: 21,
          move: 98,
          moveName: "Static Field"
        },
        {
          level: 25,
          move: 5,
          moveName: "Headlong Rush"
        },
        {
          level: 29,
          move: 118,
          moveName: "Gigavolt Arc"
        },
        {
          level: 34,
          move: 7,
          moveName: "Cheer Rally"
        },
        {
          level: 39,
          move: 119,
          moveName: "Aurora Current"
        },
        {
          level: 44,
          move: 111,
          moveName: "Lightning Rod"
        },
        {
          level: 50,
          move: 112,
          moveName: "Tesla Coil"
        },
        {
          level: 57,
          move: 104,
          moveName: "Circuit Breaker"
        }
      ],
      sprite: {
        plan: "quadruped",
        primary: "#e8641e",
        secondary: "#ffd23f",
        accent: "#7a2d0e",
        shinyPrimary: "#ffd23f",
        shinySecondary: "#e8641e",
        shinyAccent: "#ffffff",
        markings: ["belly-patch", "back-saddle"],
        eyes: "gentle",
        tail: "club",
        ears: "horns",
        scale: 1.31,
        horns: 2,
        wings: false,
        patternNote: "No two individuals share the exact pattern."
      },
      cry: [0, 4, 4, 11, 4, 0],
      dex: "Voltfang, the Spark Pup. It has cheek pouches that crackle before a storm. A loyal species most often found around grassland and town habitats.",
      behavior: "In the wild, Voltfang is loyal. It marks its territory near grassland edges and answers a trainer's whistle with a chime.",
      diet: "copper-rich berries and static moss",
      temperament: "loyal",
      fieldGuide: {
        tracks: "clawed prints, about 10 cm across, often beside grassland paths.",
        call: "A two-note call, loudest at dawn.",
        season: "Most active in spring; numbers dip in autumn.",
        trainerTips: [
          "Lower its HP before throwing a BossBall.",
          "Status such as sleep sharply raises catch odds.",
          "Its electric typing shapes which moves to bring.",
          "Feed it Bossberries to raise friendship."
        ]
      },
      shinyRate: 256
    },
    {
      id: 40,
      name: "Amplet",
      genus: "Battery Golem",
      types: ["electric"],
      stage: 1,
      chain: 14,
      evolvesFrom: null,
      evolution: {
        to: 41,
        method: "level",
        item: null,
        level: 19
      },
      baseStats: {
        hp: 69,
        atk: 63,
        def: 59,
        spa: 45,
        spd: 64,
        spe: 36
      },
      catchRate: 190,
      baseXp: 75,
      growth: "medium",
      rarity: "uncommon",
      habitats: ["cave", "summit"],
      abilities: ["volt-absorb", "rock-head"],
      heightM: 0.61,
      weightKg: 13.8,
      genderRatio: 0.25,
      baseFriendship: 70,
      eggGroups: ["mineral", "amorphous"],
      trainingYield: {
        atk: 1
      },
      learnset: [
        {
          level: 1,
          move: 108,
          moveName: "Short Circuit"
        },
        {
          level: 1,
          move: 114,
          moveName: "Electron Dance"
        },
        {
          level: 5,
          move: 9,
          moveName: "Double Slapstick"
        },
        {
          level: 9,
          move: 1,
          moveName: "Quick Jab"
        },
        {
          level: 13,
          move: 10,
          moveName: "Focus Breath"
        },
        {
          level: 17,
          move: 2,
          moveName: "Body Slammer"
        },
        {
          level: 21,
          move: 3,
          moveName: "Echo Shout"
        },
        {
          level: 25,
          move: 115,
          moveName: "Grid Surge"
        },
        {
          level: 29,
          move: 107,
          moveName: "Galvanic Kick"
        },
        {
          level: 34,
          move: 116,
          moveName: "Capacitor Burst"
        },
        {
          level: 39,
          move: 100,
          moveName: "Arc Lightning"
        },
        {
          level: 44,
          move: 109,
          moveName: "Plasma Orb"
        },
        {
          level: 50,
          move: 101,
          moveName: "Charge Up"
        },
        {
          level: 57,
          move: 8,
          moveName: "Sneak Tap"
        }
      ],
      sprite: {
        plan: "golem",
        primary: "#2e7fd9",
        secondary: "#bfe8ff",
        accent: "#123a63",
        shinyPrimary: "#bfe8ff",
        shinySecondary: "#2e7fd9",
        shinyAccent: "#ffffff",
        markings: ["stripes", "freckles"],
        eyes: "angry",
        tail: "curl",
        ears: "horns",
        scale: 0.75,
        horns: 0,
        wings: false,
        patternNote: "Trainers read its mood from its markings."
      },
      cry: [9, 5, 2, 5],
      dex: "Amplet, the Battery Golem. It has a crystal core that hums at mains frequency. A calm species most often found around cave and summit habitats.",
      behavior: "In the wild, Amplet is calm. It marks its territory near cave edges and answers a trainer's whistle with a growl.",
      diet: "magnetite and lightning-struck sand",
      temperament: "calm",
      fieldGuide: {
        tracks: "webbed prints, about 4 cm across, often beside cave paths.",
        call: "A buzzing call, loudest at dusk.",
        season: "Most active in summer; numbers dip in winter.",
        trainerTips: [
          "Lower its HP before throwing a BossBall.",
          "Status such as sleep sharply raises catch odds.",
          "Its electric typing shapes which moves to bring.",
          "Feed it Bossberries to raise friendship."
        ]
      },
      shinyRate: 256
    },
    {
      id: 41,
      name: "Ampere",
      genus: "Battery Golem",
      types: ["electric", "rock"],
      stage: 2,
      chain: 14,
      evolvesFrom: 40,
      evolution: {
        to: 42,
        method: "item",
        item: "dusk-stone",
        level: null
      },
      baseStats: {
        hp: 93,
        atk: 86,
        def: 91,
        spa: 61,
        spd: 77,
        spe: 52
      },
      catchRate: 120,
      baseXp: 155,
      growth: "medium",
      rarity: "rare",
      habitats: ["cave", "summit"],
      abilities: ["volt-absorb", "rock-head"],
      heightM: 1.23,
      weightKg: 29.5,
      genderRatio: 0.25,
      baseFriendship: 50,
      eggGroups: ["mineral", "amorphous"],
      trainingYield: {
        atk: 2
      },
      learnset: [
        {
          level: 1,
          move: 114,
          moveName: "Electron Dance"
        },
        {
          level: 1,
          move: 12,
          moveName: "Boomerang Toss"
        },
        {
          level: 5,
          move: 121,
          moveName: "Pebble Toss"
        },
        {
          level: 9,
          move: 107,
          moveName: "Galvanic Kick"
        },
        {
          level: 13,
          move: 131,
          moveName: "Obsidian Blade"
        },
        {
          level: 17,
          move: 100,
          moveName: "Arc Lightning"
        },
        {
          level: 21,
          move: 124,
          moveName: "Sand Veil"
        },
        {
          level: 25,
          move: 5,
          moveName: "Headlong Rush"
        },
        {
          level: 29,
          move: 117,
          moveName: "Thunderhead"
        },
        {
          level: 34,
          move: 142,
          moveName: "Continental Drift"
        },
        {
          level: 39,
          move: 110,
          moveName: "Overclock"
        },
        {
          level: 44,
          move: 135,
          moveName: "Slate Shield"
        },
        {
          level: 50,
          move: 103,
          moveName: "Magnet Pull"
        },
        {
          level: 57,
          move: 128,
          moveName: "Granite Guard"
        }
      ],
      sprite: {
        plan: "golem",
        primary: "#2e7fd9",
        secondary: "#bfe8ff",
        accent: "#123a63",
        shinyPrimary: "#bfe8ff",
        shinySecondary: "#2e7fd9",
        shinyAccent: "#ffffff",
        markings: ["belly-patch", "ring-bands"],
        eyes: "gentle",
        tail: "ribbon",
        ears: "antlers",
        scale: 1.03,
        horns: 1,
        wings: false,
        patternNote: "No two individuals share the exact pattern."
      },
      cry: [12, 9, 2, 11, 11],
      dex: "Ampere, the Battery Golem. It has a crystal core that hums at mains frequency. A calm species most often found around cave and summit habitats.",
      behavior: "In the wild, Ampere is calm. It marks its territory near cave edges and answers a trainer's whistle with a growl.",
      diet: "magnetite and lightning-struck sand",
      temperament: "calm",
      fieldGuide: {
        tracks: "webbed prints, about 7 cm across, often beside cave paths.",
        call: "A buzzing call, loudest at dusk.",
        season: "Most active in summer; numbers dip in winter.",
        trainerTips: [
          "Lower its HP before throwing a BossBall.",
          "Status such as sleep sharply raises catch odds.",
          "Its electric typing shapes which moves to bring.",
          "Feed it Bossberries to raise friendship."
        ]
      },
      shinyRate: 256
    },
    {
      id: 42,
      name: "Amptitan",
      genus: "Battery Golem",
      types: ["electric", "rock"],
      stage: 3,
      chain: 14,
      evolvesFrom: 41,
      evolution: null,
      baseStats: {
        hp: 108,
        atk: 105,
        def: 104,
        spa: 84,
        spd: 106,
        spe: 77
      },
      catchRate: 60,
      baseXp: 249,
      growth: "medium",
      rarity: "rare",
      habitats: ["cave", "summit"],
      abilities: ["volt-absorb", "rock-head"],
      heightM: 1.6,
      weightKg: 64.7,
      genderRatio: 0.25,
      baseFriendship: 35,
      eggGroups: ["mineral", "amorphous"],
      trainingYield: {
        atk: 3
      },
      learnset: [
        {
          level: 1,
          move: 138,
          moveName: "Canyon Echo"
        },
        {
          level: 1,
          move: 120,
          moveName: "Supernova Spark"
        },
        {
          level: 5,
          move: 1,
          moveName: "Quick Jab"
        },
        {
          level: 9,
          move: 113,
          moveName: "Storm Cell"
        },
        {
          level: 13,
          move: 106,
          moveName: "Battery Drain"
        },
        {
          level: 17,
          move: 131,
          moveName: "Obsidian Blade"
        },
        {
          level: 21,
          move: 99,
          moveName: "Volt Tackleline"
        },
        {
          level: 25,
          move: 124,
          moveName: "Sand Veil"
        },
        {
          level: 29,
          move: 117,
          moveName: "Thunderhead"
        },
        {
          level: 34,
          move: 110,
          moveName: "Overclock"
        },
        {
          level: 39,
          move: 134,
          moveName: "Gem Cannon"
        },
        {
          level: 44,
          move: 103,
          moveName: "Magnet Pull"
        },
        {
          level: 50,
          move: 127,
          moveName: "Landslide Rush"
        },
        {
          level: 57,
          move: 8,
          moveName: "Sneak Tap"
        }
      ],
      sprite: {
        plan: "golem",
        primary: "#2e7fd9",
        secondary: "#bfe8ff",
        accent: "#123a63",
        shinyPrimary: "#bfe8ff",
        shinySecondary: "#2e7fd9",
        shinyAccent: "#ffffff",
        markings: ["face-mask", "star-mark"],
        eyes: "spiral",
        tail: "none",
        ears: "fins",
        scale: 1.31,
        horns: 2,
        wings: false,
        patternNote: "Its pattern glows faintly after a BossBall catch."
      },
      cry: [9, 9, 11, 5, 9, 7],
      dex: "Amptitan, the Battery Golem. It has a crystal core that hums at mains frequency. A calm species most often found around cave and summit habitats.",
      behavior: "In the wild, Amptitan is calm. It marks its territory near cave edges and answers a trainer's whistle with a growl.",
      diet: "magnetite and lightning-struck sand",
      temperament: "calm",
      fieldGuide: {
        tracks: "webbed prints, about 10 cm across, often beside cave paths.",
        call: "A buzzing call, loudest at dusk.",
        season: "Most active in summer; numbers dip in winter.",
        trainerTips: [
          "Lower its HP before throwing a BossBall.",
          "Status such as sleep sharply raises catch odds.",
          "Its electric typing shapes which moves to bring.",
          "Feed it Bossberries to raise friendship."
        ]
      },
      shinyRate: 256
    },
    {
      id: 43,
      name: "Galvin",
      genus: "Galvanic Eel",
      types: ["electric"],
      stage: 1,
      chain: 15,
      evolvesFrom: null,
      evolution: {
        to: 44,
        method: "level",
        item: null,
        level: 20
      },
      baseStats: {
        hp: 48,
        atk: 38,
        def: 39,
        spa: 63,
        spd: 50,
        spe: 56
      },
      catchRate: 190,
      baseXp: 76,
      growth: "slow",
      rarity: "rare",
      habitats: ["lake", "beach"],
      abilities: ["motor-drive", "tide-call"],
      heightM: 0.67,
      weightKg: 7.9,
      genderRatio: 0.0,
      baseFriendship: 70,
      eggGroups: ["flying", "field"],
      trainingYield: {
        def: 1
      },
      learnset: [
        {
          level: 1,
          move: 12,
          moveName: "Boomerang Toss"
        },
        {
          level: 1,
          move: 102,
          moveName: "Thunderclap"
        },
        {
          level: 5,
          move: 10,
          moveName: "Focus Breath"
        },
        {
          level: 9,
          move: 11,
          moveName: "Trip Wire"
        },
        {
          level: 13,
          move: 3,
          moveName: "Echo Shout"
        },
        {
          level: 17,
          move: 4,
          moveName: "Swift Kick"
        },
        {
          level: 21,
          move: 116,
          moveName: "Capacitor Burst"
        },
        {
          level: 25,
          move: 5,
          moveName: "Headlong Rush"
        },
        {
          level: 29,
          move: 117,
          moveName: "Thunderhead"
        },
        {
          level: 34,
          move: 109,
          moveName: "Plasma Orb"
        },
        {
          level: 39,
          move: 101,
          moveName: "Charge Up"
        },
        {
          level: 44,
          move: 118,
          moveName: "Gigavolt Arc"
        },
        {
          level: 50,
          move: 110,
          moveName: "Overclock"
        },
        {
          level: 57,
          move: 103,
          moveName: "Magnet Pull"
        }
      ],
      sprite: {
        plan: "fish",
        primary: "#3fae4a",
        secondary: "#d8f7a0",
        accent: "#14532d",
        shinyPrimary: "#d8f7a0",
        shinySecondary: "#3fae4a",
        shinyAccent: "#ffffff",
        markings: ["belly-patch", "chevron"],
        eyes: "gentle",
        tail: "spike",
        ears: "fins",
        scale: 0.75,
        horns: 0,
        wings: false,
        patternNote: "No two individuals share the exact pattern."
      },
      cry: [7, 11, 12, 9],
      dex: "Galvin, the Galvanic Eel. It has luminous bands that pulse in sequence. A sly species most often found around lake and beach habitats.",
      behavior: "In the wild, Galvin is sly. It marks its territory near lake edges and answers a trainer's whistle with a trill.",
      diet: "small fish and charged algae",
      temperament: "sly",
      fieldGuide: {
        tracks: "hoof-like prints, about 4 cm across, often beside lake paths.",
        call: "A bell-like call, loudest at midday.",
        season: "Most active in autumn; numbers dip in spring.",
        trainerTips: [
          "Lower its HP before throwing a BossBall.",
          "Status such as sleep sharply raises catch odds.",
          "Its electric typing shapes which moves to bring.",
          "Feed it Bossberries to raise friendship."
        ]
      },
      shinyRate: 256
    },
    {
      id: 44,
      name: "Galveel",
      genus: "Galvanic Eel",
      types: ["electric", "water"],
      stage: 2,
      chain: 15,
      evolvesFrom: 43,
      evolution: {
        to: 45,
        method: "level",
        item: null,
        level: 36
      },
      baseStats: {
        hp: 70,
        atk: 51,
        def: 70,
        spa: 100,
        spd: 73,
        spe: 81
      },
      catchRate: 120,
      baseXp: 156,
      growth: "slow",
      rarity: "common",
      habitats: ["lake", "beach"],
      abilities: ["motor-drive", "tide-call"],
      heightM: 1.06,
      weightKg: 39.7,
      genderRatio: 0.0,
      baseFriendship: 50,
      eggGroups: ["flying", "field"],
      trainingYield: {
        def: 2
      },
      learnset: [
        {
          level: 1,
          move: 72,
          moveName: "Leviathan Call"
        },
        {
          level: 1,
          move: 54,
          moveName: "Rain Dancelet"
        },
        {
          level: 5,
          move: 65,
          moveName: "River Song"
        },
        {
          level: 9,
          move: 105,
          moveName: "Ion Storm"
        },
        {
          level: 13,
          move: 58,
          moveName: "Droplet Barrage"
        },
        {
          level: 17,
          move: 98,
          moveName: "Static Field"
        },
        {
          level: 21,
          move: 51,
          moveName: "Whirlpool Spin"
        },
        {
          level: 25,
          move: 116,
          moveName: "Capacitor Burst"
        },
        {
          level: 29,
          move: 68,
          moveName: "Hydro Spiral"
        },
        {
          level: 34,
          move: 109,
          moveName: "Plasma Orb"
        },
        {
          level: 39,
          move: 61,
          moveName: "Brine Splash"
        },
        {
          level: 44,
          move: 7,
          moveName: "Cheer Rally"
        },
        {
          level: 50,
          move: 119,
          moveName: "Aurora Current"
        },
        {
          level: 57,
          move: 112,
          moveName: "Tesla Coil"
        }
      ],
      sprite: {
        plan: "fish",
        primary: "#3fae4a",
        secondary: "#d8f7a0",
        accent: "#14532d",
        shinyPrimary: "#d8f7a0",
        shinySecondary: "#3fae4a",
        shinyAccent: "#ffffff",
        markings: ["face-mask", "mottled"],
        eyes: "spiral",
        tail: "club",
        ears: "tufts",
        scale: 1.03,
        horns: 1,
        wings: false,
        patternNote: "Its pattern glows faintly after a BossBall catch."
      },
      cry: [4, 5, 9, 4, 2],
      dex: "Galveel, the Galvanic Eel. It has luminous bands that pulse in sequence. A sly species most often found around lake and beach habitats.",
      behavior: "In the wild, Galveel is sly. It marks its territory near lake edges and answers a trainer's whistle with a trill.",
      diet: "small fish and charged algae",
      temperament: "sly",
      fieldGuide: {
        tracks: "hoof-like prints, about 7 cm across, often beside lake paths.",
        call: "A bell-like call, loudest at midday.",
        season: "Most active in autumn; numbers dip in spring.",
        trainerTips: [
          "Lower its HP before throwing a BossBall.",
          "Status such as sleep sharply raises catch odds.",
          "Its electric typing shapes which moves to bring.",
          "Feed it Bossberries to raise friendship."
        ]
      },
      shinyRate: 256
    },
    {
      id: 45,
      name: "Galvserpent",
      genus: "Galvanic Eel",
      types: ["electric", "water"],
      stage: 3,
      chain: 15,
      evolvesFrom: 44,
      evolution: null,
      baseStats: {
        hp: 91,
        atk: 73,
        def: 80,
        spa: 120,
        spd: 90,
        spe: 89
      },
      catchRate: 60,
      baseXp: 250,
      growth: "slow",
      rarity: "very-rare",
      habitats: ["lake", "beach"],
      abilities: ["motor-drive", "tide-call"],
      heightM: 1.67,
      weightKg: 53.0,
      genderRatio: 0.0,
      baseFriendship: 35,
      eggGroups: ["flying", "field"],
      trainingYield: {
        def: 3
      },
      learnset: [
        {
          level: 1,
          move: 54,
          moveName: "Rain Dancelet"
        },
        {
          level: 1,
          move: 108,
          moveName: "Short Circuit"
        },
        {
          level: 5,
          move: 57,
          moveName: "Surf Rider"
        },
        {
          level: 9,
          move: 10,
          moveName: "Focus Breath"
        },
        {
          level: 13,
          move: 50,
          moveName: "Tide Slap"
        },
        {
          level: 17,
          move: 3,
          moveName: "Echo Shout"
        },
        {
          level: 21,
          move: 115,
          moveName: "Grid Surge"
        },
        {
          level: 25,
          move: 68,
          moveName: "Hydro Spiral"
        },
        {
          level: 29,
          move: 61,
          moveName: "Brine Splash"
        },
        {
          level: 34,
          move: 101,
          moveName: "Charge Up"
        },
        {
          level: 39,
          move: 119,
          moveName: "Aurora Current"
        },
        {
          level: 44,
          move: 71,
          moveName: "Abyssal Jet"
        },
        {
          level: 50,
          move: 112,
          moveName: "Tesla Coil"
        },
        {
          level: 57,
          move: 64,
          moveName: "Pearl Cannon"
        }
      ],
      sprite: {
        plan: "fish",
        primary: "#3fae4a",
        secondary: "#d8f7a0",
        accent: "#14532d",
        shinyPrimary: "#d8f7a0",
        shinySecondary: "#3fae4a",
        shinyAccent: "#ffffff",
        markings: ["tail-tip", "spots"],
        eyes: "round",
        tail: "fork",
        ears: "none",
        scale: 1.31,
        horns: 2,
        wings: false,
        patternNote: "Wild ones rub their markings against Bossberry trees."
      },
      cry: [7, 9, 7, 5, 4, 4],
      dex: "Galvserpent, the Galvanic Eel. It has luminous bands that pulse in sequence. A sly species most often found around lake and beach habitats.",
      behavior: "In the wild, Galvserpent is sly. It marks its territory near lake edges and answers a trainer's whistle with a trill.",
      diet: "small fish and charged algae",
      temperament: "sly",
      fieldGuide: {
        tracks: "hoof-like prints, about 10 cm across, often beside lake paths.",
        call: "A bell-like call, loudest at midday.",
        season: "Most active in autumn; numbers dip in spring.",
        trainerTips: [
          "Lower its HP before throwing a BossBall.",
          "Status such as sleep sharply raises catch odds.",
          "Its electric typing shapes which moves to bring.",
          "Feed it Bossberries to raise friendship."
        ]
      },
      shinyRate: 256
    },
    {
      id: 46,
      name: "Static",
      genus: "Static Phantom",
      types: ["electric"],
      stage: 1,
      chain: 16,
      evolvesFrom: null,
      evolution: {
        to: 47,
        method: "level",
        item: null,
        level: 16
      },
      baseStats: {
        hp: 35,
        atk: 71,
        def: 38,
        spa: 68,
        spd: 39,
        spe: 63
      },
      catchRate: 190,
      baseXp: 77,
      growth: "medium-slow",
      rarity: "common",
      habitats: ["town", "cave"],
      abilities: ["static-coat", "cursed-body"],
      heightM: 0.44,
      weightKg: 19.2,
      genderRatio: 0.5,
      baseFriendship: 70,
      eggGroups: ["field", "monster"],
      trainingYield: {
        spa: 1
      },
      learnset: [
        {
          level: 1,
          move: 6,
          moveName: "Guard Stance"
        },
        {
          level: 1,
          move: 12,
          moveName: "Boomerang Toss"
        },
        {
          level: 5,
          move: 105,
          moveName: "Ion Storm"
        },
        {
          level: 9,
          move: 97,
          moveName: "Spark Nip"
        },
        {
          level: 13,
          move: 98,
          moveName: "Static Field"
        },
        {
          level: 17,
          move: 5,
          moveName: "Headlong Rush"
        },
        {
          level: 21,
          move: 118,
          moveName: "Gigavolt Arc"
        },
        {
          level: 25,
          move: 110,
          moveName: "Overclock"
        },
        {
          level: 29,
          move: 7,
          moveName: "Cheer Rally"
        },
        {
          level: 34,
          move: 119,
          moveName: "Aurora Current"
        },
        {
          level: 39,
          move: 111,
          moveName: "Lightning Rod"
        },
        {
          level: 44,
          move: 103,
          moveName: "Magnet Pull"
        },
        {
          level: 50,
          move: 112,
          moveName: "Tesla Coil"
        },
        {
          level: 57,
          move: 104,
          moveName: "Circuit Breaker"
        }
      ],
      sprite: {
        plan: "wisp",
        primary: "#e8c51c",
        secondary: "#fff3a0",
        accent: "#7a5c00",
        shinyPrimary: "#fff3a0",
        shinySecondary: "#e8c51c",
        shinyAccent: "#ffffff",
        markings: ["face-mask", "stripes"],
        eyes: "spiral",
        tail: "ribbon",
        ears: "none",
        scale: 0.75,
        horns: 0,
        wings: false,
        patternNote: "Its pattern glows faintly after a BossBall catch."
      },
      cry: [12, 7, 12, 4],
      dex: "Static, the Static Phantom. It has a silhouette that flickers between radio stations. A mischievous species most often found around town and cave habitats.",
      behavior: "In the wild, Static is mischievous. It marks its territory near town edges and answers a trainer's whistle with a chirp.",
      diet: "stray signals and battery fumes",
      temperament: "mischievous",
      fieldGuide: {
        tracks: "three-toed prints, about 4 cm across, often beside town paths.",
        call: "A rising call, loudest at midnight.",
        season: "Most active in winter; numbers dip in summer.",
        trainerTips: [
          "Lower its HP before throwing a BossBall.",
          "Status such as sleep sharply raises catch odds.",
          "Its electric typing shapes which moves to bring.",
          "Feed it Bossberries to raise friendship."
        ]
      },
      shinyRate: 256
    },
    {
      id: 47,
      name: "Statix",
      genus: "Static Phantom",
      types: ["electric", "ghost"],
      stage: 2,
      chain: 16,
      evolvesFrom: 46,
      evolution: {
        to: 48,
        method: "level",
        item: null,
        level: 32
      },
      baseStats: {
        hp: 58,
        atk: 97,
        def: 49,
        spa: 91,
        spd: 55,
        spe: 92
      },
      catchRate: 120,
      baseXp: 157,
      growth: "medium-slow",
      rarity: "uncommon",
      habitats: ["town", "cave"],
      abilities: ["static-coat", "cursed-body"],
      heightM: 1.02,
      weightKg: 40.9,
      genderRatio: 0.5,
      baseFriendship: 50,
      eggGroups: ["field", "monster"],
      trainingYield: {
        spa: 2
      },
      learnset: [
        {
          level: 1,
          move: 156,
          moveName: "Poltergeist Toss"
        },
        {
          level: 1,
          move: 114,
          moveName: "Electron Dance"
        },
        {
          level: 5,
          move: 9,
          moveName: "Double Slapstick"
        },
        {
          level: 9,
          move: 145,
          moveName: "Shade Tap"
        },
        {
          level: 13,
          move: 2,
          moveName: "Body Slammer"
        },
        {
          level: 17,
          move: 163,
          moveName: "Mirror Curse"
        },
        {
          level: 21,
          move: 107,
          moveName: "Galvanic Kick"
        },
        {
          level: 25,
          move: 100,
          moveName: "Arc Lightning"
        },
        {
          level: 29,
          move: 149,
          moveName: "Soul Drain"
        },
        {
          level: 34,
          move: 5,
          moveName: "Headlong Rush"
        },
        {
          level: 39,
          move: 118,
          moveName: "Gigavolt Arc"
        },
        {
          level: 44,
          move: 166,
          moveName: "Eternal Rest"
        },
        {
          level: 50,
          move: 159,
          moveName: "Hex Sigil"
        },
        {
          level: 57,
          move: 152,
          moveName: "Shadow Sneakline"
        }
      ],
      sprite: {
        plan: "wisp",
        primary: "#e8c51c",
        secondary: "#fff3a0",
        accent: "#7a5c00",
        shinyPrimary: "#fff3a0",
        shinySecondary: "#e8c51c",
        shinyAccent: "#ffffff",
        markings: ["tail-tip", "belly-patch"],
        eyes: "round",
        tail: "none",
        ears: "crystal",
        scale: 1.03,
        horns: 1,
        wings: false,
        patternNote: "Wild ones rub their markings against Bossberry trees."
      },
      cry: [12, 7, 4, 7, 7],
      dex: "Statix, the Static Phantom. It has a silhouette that flickers between radio stations. A mischievous species most often found around town and cave habitats.",
      behavior: "In the wild, Statix is mischievous. It marks its territory near town edges and answers a trainer's whistle with a chirp.",
      diet: "stray signals and battery fumes",
      temperament: "mischievous",
      fieldGuide: {
        tracks: "three-toed prints, about 7 cm across, often beside town paths.",
        call: "A rising call, loudest at midnight.",
        season: "Most active in winter; numbers dip in summer.",
        trainerTips: [
          "Lower its HP before throwing a BossBall.",
          "Status such as sleep sharply raises catch odds.",
          "Its electric typing shapes which moves to bring.",
          "Feed it Bossberries to raise friendship."
        ]
      },
      shinyRate: 256
    },
    {
      id: 48,
      name: "Statspectre",
      genus: "Static Phantom",
      types: ["electric", "ghost"],
      stage: 3,
      chain: 16,
      evolvesFrom: 47,
      evolution: null,
      baseStats: {
        hp: 64,
        atk: 115,
        def: 59,
        spa: 119,
        spd: 60,
        spe: 122
      },
      catchRate: 60,
      baseXp: 251,
      growth: "medium-slow",
      rarity: "uncommon",
      habitats: ["town", "cave"],
      abilities: ["static-coat", "cursed-body"],
      heightM: 1.78,
      weightKg: 64.0,
      genderRatio: 0.5,
      baseFriendship: 35,
      eggGroups: ["field", "monster"],
      trainingYield: {
        spa: 3
      },
      learnset: [
        {
          level: 1,
          move: 12,
          moveName: "Boomerang Toss"
        },
        {
          level: 1,
          move: 162,
          moveName: "Requiem Note"
        },
        {
          level: 5,
          move: 145,
          moveName: "Shade Tap"
        },
        {
          level: 9,
          move: 1,
          moveName: "Quick Jab"
        },
        {
          level: 13,
          move: 155,
          moveName: "Dream Eaterlet"
        },
        {
          level: 17,
          move: 148,
          moveName: "Nightmare Drift"
        },
        {
          level: 21,
          move: 5,
          moveName: "Headlong Rush"
        },
        {
          level: 25,
          move: 117,
          moveName: "Thunderhead"
        },
        {
          level: 29,
          move: 166,
          moveName: "Eternal Rest"
        },
        {
          level: 34,
          move: 110,
          moveName: "Overclock"
        },
        {
          level: 39,
          move: 159,
          moveName: "Hex Sigil"
        },
        {
          level: 44,
          move: 103,
          moveName: "Magnet Pull"
        },
        {
          level: 50,
          move: 152,
          moveName: "Shadow Sneakline"
        },
        {
          level: 57,
          move: 8,
          moveName: "Sneak Tap"
        }
      ],
      sprite: {
        plan: "wisp",
        primary: "#e8c51c",
        secondary: "#fff3a0",
        accent: "#7a5c00",
        shinyPrimary: "#fff3a0",
        shinySecondary: "#e8c51c",
        shinyAccent: "#ffffff",
        markings: ["ear-tips", "face-mask"],
        eyes: "sharp",
        tail: "orb",
        ears: "pointed",
        scale: 1.31,
        horns: 2,
        wings: false,
        patternNote: "The pattern shifts a little each evolution."
      },
      cry: [5, 12, 0, 2, 2, 4],
      dex: "Statspectre, the Static Phantom. It has a silhouette that flickers between radio stations. A mischievous species most often found around town and cave habitats.",
      behavior: "In the wild, Statspectre is mischievous. It marks its territory near town edges and answers a trainer's whistle with a chirp.",
      diet: "stray signals and battery fumes",
      temperament: "mischievous",
      fieldGuide: {
        tracks: "three-toed prints, about 10 cm across, often beside town paths.",
        call: "A rising call, loudest at midnight.",
        season: "Most active in winter; numbers dip in summer.",
        trainerTips: [
          "Lower its HP before throwing a BossBall.",
          "Status such as sleep sharply raises catch odds.",
          "Its electric typing shapes which moves to bring.",
          "Feed it Bossberries to raise friendship."
        ]
      },
      shinyRate: 256
    },
    {
      id: 49,
      name: "Pebble",
      genus: "Pebble Sprite",
      types: ["rock"],
      stage: 1,
      chain: 17,
      evolvesFrom: null,
      evolution: {
        to: 50,
        method: "level",
        item: null,
        level: 17
      },
      baseStats: {
        hp: 69,
        atk: 45,
        def: 62,
        spa: 44,
        spd: 63,
        spe: 30
      },
      catchRate: 190,
      baseXp: 78,
      growth: "fast",
      rarity: "uncommon",
      habitats: ["cave", "grassland"],
      abilities: ["sand-veil", "rock-head"],
      heightM: 0.68,
      weightKg: 16.8,
      genderRatio: 0.5,
      baseFriendship: 70,
      eggGroups: ["water", "dragon"],
      trainingYield: {
        spd: 1
      },
      learnset: [
        {
          level: 1,
          move: 138,
          moveName: "Canyon Echo"
        },
        {
          level: 1,
          move: 144,
          moveName: "Asteroid Fall"
        },
        {
          level: 5,
          move: 1,
          moveName: "Quick Jab"
        },
        {
          level: 9,
          move: 137,
          moveName: "Meteor Pebble"
        },
        {
          level: 13,
          move: 129,
          moveName: "Fossil Strike"
        },
        {
          level: 17,
          move: 130,
          moveName: "Avalanche Fall"
        },
        {
          level: 21,
          move: 122,
          moveName: "Stone Edgelet"
        },
        {
          level: 25,
          move: 131,
          moveName: "Obsidian Blade"
        },
        {
          level: 29,
          move: 123,
          moveName: "Boulder Roll"
        },
        {
          level: 34,
          move: 124,
          moveName: "Sand Veil"
        },
        {
          level: 39,
          move: 7,
          moveName: "Cheer Rally"
        },
        {
          level: 44,
          move: 143,
          moveName: "Monolith Slam"
        },
        {
          level: 50,
          move: 8,
          moveName: "Sneak Tap"
        },
        {
          level: 57,
          move: 136,
          moveName: "Tectonic Shift"
        }
      ],
      sprite: {
        plan: "blob",
        primary: "#9a7b4f",
        secondary: "#e8d8b0",
        accent: "#4a3520",
        shinyPrimary: "#e8d8b0",
        shinySecondary: "#9a7b4f",
        shinyAccent: "#ffffff",
        markings: ["tail-tip", "tail-tip"],
        eyes: "round",
        tail: "club",
        ears: "pointed",
        scale: 0.75,
        horns: 0,
        wings: false,
        patternNote: "Wild ones rub their markings against Bossberry trees."
      },
      cry: [5, 4, 12, 2],
      dex: "Pebble, the Pebble Sprite. It has a perfectly round body polished by rivers. A sleepy species most often found around cave and grassland habitats.",
      behavior: "In the wild, Pebble is sleepy. It marks its territory near cave edges and answers a trainer's whistle with a rumble.",
      diet: "river silt and quartz chips",
      temperament: "sleepy",
      fieldGuide: {
        tracks: "round prints, about 4 cm across, often beside cave paths.",
        call: "A falling call, loudest at dawn.",
        season: "Most active in spring; numbers dip in autumn.",
        trainerTips: [
          "Lower its HP before throwing a BossBall.",
          "Status such as sleep sharply raises catch odds.",
          "Its rock typing shapes which moves to bring.",
          "Feed it Bossberries to raise friendship."
        ]
      },
      shinyRate: 256
    },
    {
      id: 50,
      name: "Pebblin",
      genus: "Pebble Sprite",
      types: ["rock"],
      stage: 2,
      chain: 17,
      evolvesFrom: 49,
      evolution: {
        to: 51,
        method: "level",
        item: null,
        level: 33
      },
      baseStats: {
        hp: 96,
        atk: 59,
        def: 102,
        spa: 60,
        spd: 85,
        spe: 48
      },
      catchRate: 120,
      baseXp: 158,
      growth: "fast",
      rarity: "rare",
      habitats: ["cave", "grassland"],
      abilities: ["sand-veil", "rock-head"],
      heightM: 1.0,
      weightKg: 42.4,
      genderRatio: 0.5,
      baseFriendship: 50,
      eggGroups: ["water", "dragon"],
      trainingYield: {
        spd: 2
      },
      learnset: [
        {
          level: 1,
          move: 126,
          moveName: "Crystal Shard"
        },
        {
          level: 1,
          move: 132,
          moveName: "Dust Devil"
        },
        {
          level: 5,
          move: 10,
          moveName: "Focus Breath"
        },
        {
          level: 9,
          move: 2,
          moveName: "Body Slammer"
        },
        {
          level: 13,
          move: 11,
          moveName: "Trip Wire"
        },
        {
          level: 17,
          move: 3,
          moveName: "Echo Shout"
        },
        {
          level: 21,
          move: 139,
          moveName: "Basalt Column"
        },
        {
          level: 25,
          move: 4,
          moveName: "Swift Kick"
        },
        {
          level: 29,
          move: 140,
          moveName: "Diamond Dust"
        },
        {
          level: 34,
          move: 141,
          moveName: "Ancient Rune"
        },
        {
          level: 39,
          move: 133,
          moveName: "Mountain Press"
        },
        {
          level: 44,
          move: 125,
          moveName: "Quarry Slam"
        },
        {
          level: 50,
          move: 134,
          moveName: "Gem Cannon"
        },
        {
          level: 57,
          move: 127,
          moveName: "Landslide Rush"
        }
      ],
      sprite: {
        plan: "blob",
        primary: "#9a7b4f",
        secondary: "#e8d8b0",
        accent: "#4a3520",
        shinyPrimary: "#e8d8b0",
        shinySecondary: "#9a7b4f",
        shinyAccent: "#ffffff",
        markings: ["ear-tips", "ear-tips"],
        eyes: "sharp",
        tail: "fork",
        ears: "round",
        scale: 1.03,
        horns: 1,
        wings: false,
        patternNote: "The pattern shifts a little each evolution."
      },
      cry: [0, 9, 9, 4, 9],
      dex: "Pebblin, the Pebble Sprite. It has a perfectly round body polished by rivers. A sleepy species most often found around cave and grassland habitats.",
      behavior: "In the wild, Pebblin is sleepy. It marks its territory near cave edges and answers a trainer's whistle with a rumble.",
      diet: "river silt and quartz chips",
      temperament: "sleepy",
      fieldGuide: {
        tracks: "round prints, about 7 cm across, often beside cave paths.",
        call: "A falling call, loudest at dawn.",
        season: "Most active in spring; numbers dip in autumn.",
        trainerTips: [
          "Lower its HP before throwing a BossBall.",
          "Status such as sleep sharply raises catch odds.",
          "Its rock typing shapes which moves to bring.",
          "Feed it Bossberries to raise friendship."
        ]
      },
      shinyRate: 256
    },
    {
      id: 51,
      name: "Pebblord",
      genus: "Pebble Sprite",
      types: ["rock"],
      stage: 3,
      chain: 17,
      evolvesFrom: 50,
      evolution: null,
      baseStats: {
        hp: 117,
        atk: 81,
        def: 120,
        spa: 76,
        spd: 113,
        spe: 53
      },
      catchRate: 60,
      baseXp: 252,
      growth: "fast",
      rarity: "rare",
      habitats: ["cave", "grassland"],
      abilities: ["sand-veil", "rock-head"],
      heightM: 1.6,
      weightKg: 51.6,
      genderRatio: 0.5,
      baseFriendship: 35,
      eggGroups: ["water", "dragon"],
      trainingYield: {
        spd: 3
      },
      learnset: [
        {
          level: 1,
          move: 144,
          moveName: "Asteroid Fall"
        },
        {
          level: 1,
          move: 6,
          moveName: "Guard Stance"
        },
        {
          level: 5,
          move: 137,
          moveName: "Meteor Pebble"
        },
        {
          level: 9,
          move: 129,
          moveName: "Fossil Strike"
        },
        {
          level: 13,
          move: 121,
          moveName: "Pebble Toss"
        },
        {
          level: 17,
          move: 130,
          moveName: "Avalanche Fall"
        },
        {
          level: 21,
          move: 122,
          moveName: "Stone Edgelet"
        },
        {
          level: 25,
          move: 5,
          moveName: "Headlong Rush"
        },
        {
          level: 29,
          move: 142,
          moveName: "Continental Drift"
        },
        {
          level: 34,
          move: 7,
          moveName: "Cheer Rally"
        },
        {
          level: 39,
          move: 143,
          moveName: "Monolith Slam"
        },
        {
          level: 44,
          move: 135,
          moveName: "Slate Shield"
        },
        {
          level: 50,
          move: 136,
          moveName: "Tectonic Shift"
        },
        {
          level: 57,
          move: 128,
          moveName: "Granite Guard"
        }
      ],
      sprite: {
        plan: "blob",
        primary: "#9a7b4f",
        secondary: "#e8d8b0",
        accent: "#4a3520",
        shinyPrimary: "#e8d8b0",
        shinySecondary: "#9a7b4f",
        shinyAccent: "#ffffff",
        markings: ["back-saddle", "back-saddle"],
        eyes: "sleepy",
        tail: "flame",
        ears: "horns",
        scale: 1.31,
        horns: 2,
        wings: false,
        patternNote: "Its markings darken before rain."
      },
      cry: [2, 11, 5, 11, 7, 11],
      dex: "Pebblord, the Pebble Sprite. It has a perfectly round body polished by rivers. A sleepy species most often found around cave and grassland habitats.",
      behavior: "In the wild, Pebblord is sleepy. It marks its territory near cave edges and answers a trainer's whistle with a rumble.",
      diet: "river silt and quartz chips",
      temperament: "sleepy",
      fieldGuide: {
        tracks: "round prints, about 10 cm across, often beside cave paths.",
        call: "A falling call, loudest at dawn.",
        season: "Most active in spring; numbers dip in autumn.",
        trainerTips: [
          "Lower its HP before throwing a BossBall.",
          "Status such as sleep sharply raises catch odds.",
          "Its rock typing shapes which moves to bring.",
          "Feed it Bossberries to raise friendship."
        ]
      },
      shinyRate: 256
    },
    {
      id: 52,
      name: "Granit",
      genus: "Granite Titan",
      types: ["rock"],
      stage: 1,
      chain: 18,
      evolvesFrom: null,
      evolution: {
        to: 53,
        method: "level",
        item: null,
        level: 18
      },
      baseStats: {
        hp: 68,
        atk: 39,
        def: 70,
        spa: 44,
        spd: 59,
        spe: 37
      },
      catchRate: 190,
      baseXp: 62,
      growth: "medium",
      rarity: "rare",
      habitats: ["summit", "cave"],
      abilities: ["rock-head", "ice-body"],
      heightM: 0.62,
      weightKg: 20.0,
      genderRatio: 0.875,
      baseFriendship: 70,
      eggGroups: ["grass", "fairy"],
      trainingYield: {
        spe: 1
      },
      learnset: [
        {
          level: 1,
          move: 132,
          moveName: "Dust Devil"
        },
        {
          level: 1,
          move: 138,
          moveName: "Canyon Echo"
        },
        {
          level: 5,
          move: 9,
          moveName: "Double Slapstick"
        },
        {
          level: 9,
          move: 1,
          moveName: "Quick Jab"
        },
        {
          level: 13,
          move: 10,
          moveName: "Focus Breath"
        },
        {
          level: 17,
          move: 2,
          moveName: "Body Slammer"
        },
        {
          level: 21,
          move: 3,
          moveName: "Echo Shout"
        },
        {
          level: 25,
          move: 139,
          moveName: "Basalt Column"
        },
        {
          level: 29,
          move: 131,
          moveName: "Obsidian Blade"
        },
        {
          level: 34,
          move: 140,
          moveName: "Diamond Dust"
        },
        {
          level: 39,
          move: 124,
          moveName: "Sand Veil"
        },
        {
          level: 44,
          move: 133,
          moveName: "Mountain Press"
        },
        {
          level: 50,
          move: 125,
          moveName: "Quarry Slam"
        },
        {
          level: 57,
          move: 8,
          moveName: "Sneak Tap"
        }
      ],
      sprite: {
        plan: "golem",
        primary: "#6b4fa1",
        secondary: "#d8c8ff",
        accent: "#2a1a4a",
        shinyPrimary: "#d8c8ff",
        shinySecondary: "#6b4fa1",
        shinyAccent: "#ffffff",
        markings: ["ear-tips", "freckles"],
        eyes: "sharp",
        tail: "none",
        ears: "horns",
        scale: 0.75,
        horns: 0,
        wings: false,
        patternNote: "The pattern shifts a little each evolution."
      },
      cry: [7, 11, 5, 4],
      dex: "Granit, the Granite Titan. It has frost-rimed shoulders like twin summits. A stoic species most often found around summit and cave habitats.",
      behavior: "In the wild, Granit is stoic. It marks its territory near summit edges and answers a trainer's whistle with a chime.",
      diet: "glacial grit and pine resin",
      temperament: "stoic",
      fieldGuide: {
        tracks: "clawed prints, about 4 cm across, often beside summit paths.",
        call: "A two-note call, loudest at dusk.",
        season: "Most active in summer; numbers dip in winter.",
        trainerTips: [
          "Lower its HP before throwing a BossBall.",
          "Status such as sleep sharply raises catch odds.",
          "Its rock typing shapes which moves to bring.",
          "Feed it Bossberries to raise friendship."
        ]
      },
      shinyRate: 256
    },
    {
      id: 53,
      name: "Granite",
      genus: "Granite Titan",
      types: ["rock", "ice"],
      stage: 2,
      chain: 18,
      evolvesFrom: 52,
      evolution: {
        to: 54,
        method: "level",
        item: null,
        level: 34
      },
      baseStats: {
        hp: 100,
        atk: 66,
        def: 99,
        spa: 54,
        spd: 89,
        spe: 50
      },
      catchRate: 120,
      baseXp: 142,
      growth: "medium",
      rarity: "common",
      habitats: ["summit", "cave"],
      abilities: ["rock-head", "ice-body"],
      heightM: 1.14,
      weightKg: 29.5,
      genderRatio: 0.875,
      baseFriendship: 50,
      eggGroups: ["grass", "fairy"],
      trainingYield: {
        spe: 2
      },
      learnset: [
        {
          level: 1,
          move: 6,
          moveName: "Guard Stance"
        },
        {
          level: 1,
          move: 180,
          moveName: "Rime Guard"
        },
        {
          level: 5,
          move: 121,
          moveName: "Pebble Toss"
        },
        {
          level: 9,
          move: 9,
          moveName: "Double Slapstick"
        },
        {
          level: 13,
          move: 2,
          moveName: "Body Slammer"
        },
        {
          level: 17,
          move: 187,
          moveName: "Frostbite Mark"
        },
        {
          level: 21,
          move: 131,
          moveName: "Obsidian Blade"
        },
        {
          level: 25,
          move: 124,
          moveName: "Sand Veil"
        },
        {
          level: 29,
          move: 173,
          moveName: "Freeze Mist"
        },
        {
          level: 34,
          move: 142,
          moveName: "Continental Drift"
        },
        {
          level: 39,
          move: 191,
          moveName: "Glacial Epoch"
        },
        {
          level: 44,
          move: 135,
          moveName: "Slate Shield"
        },
        {
          level: 50,
          move: 184,
          moveName: "Polar Vortex"
        },
        {
          level: 57,
          move: 128,
          moveName: "Granite Guard"
        }
      ],
      sprite: {
        plan: "golem",
        primary: "#6b4fa1",
        secondary: "#d8c8ff",
        accent: "#2a1a4a",
        shinyPrimary: "#d8c8ff",
        shinySecondary: "#6b4fa1",
        shinyAccent: "#ffffff",
        markings: ["back-saddle", "ring-bands"],
        eyes: "sleepy",
        tail: "orb",
        ears: "antlers",
        scale: 1.03,
        horns: 1,
        wings: false,
        patternNote: "Its markings darken before rain."
      },
      cry: [9, 12, 7, 7, 2],
      dex: "Granite, the Granite Titan. It has frost-rimed shoulders like twin summits. A stoic species most often found around summit and cave habitats.",
      behavior: "In the wild, Granite is stoic. It marks its territory near summit edges and answers a trainer's whistle with a chime.",
      diet: "glacial grit and pine resin",
      temperament: "stoic",
      fieldGuide: {
        tracks: "clawed prints, about 7 cm across, often beside summit paths.",
        call: "A two-note call, loudest at dusk.",
        season: "Most active in summer; numbers dip in winter.",
        trainerTips: [
          "Lower its HP before throwing a BossBall.",
          "Status such as sleep sharply raises catch odds.",
          "Its rock typing shapes which moves to bring.",
          "Feed it Bossberries to raise friendship."
        ]
      },
      shinyRate: 256
    },
    {
      id: 54,
      name: "Granpeak",
      genus: "Granite Titan",
      types: ["rock", "ice"],
      stage: 3,
      chain: 18,
      evolvesFrom: 53,
      evolution: null,
      baseStats: {
        hp: 118,
        atk: 78,
        def: 124,
        spa: 77,
        spd: 102,
        spe: 61
      },
      catchRate: 60,
      baseXp: 236,
      growth: "medium",
      rarity: "very-rare",
      habitats: ["summit", "cave"],
      abilities: ["rock-head", "ice-body"],
      heightM: 1.66,
      weightKg: 57.8,
      genderRatio: 0.875,
      baseFriendship: 35,
      eggGroups: ["grass", "fairy"],
      trainingYield: {
        spe: 3
      },
      learnset: [
        {
          level: 1,
          move: 138,
          moveName: "Canyon Echo"
        },
        {
          level: 1,
          move: 12,
          moveName: "Boomerang Toss"
        },
        {
          level: 5,
          move: 9,
          moveName: "Double Slapstick"
        },
        {
          level: 9,
          move: 169,
          moveName: "Frost Nip"
        },
        {
          level: 13,
          move: 2,
          moveName: "Body Slammer"
        },
        {
          level: 17,
          move: 187,
          moveName: "Frostbite Mark"
        },
        {
          level: 21,
          move: 131,
          moveName: "Obsidian Blade"
        },
        {
          level: 25,
          move: 124,
          moveName: "Sand Veil"
        },
        {
          level: 29,
          move: 5,
          moveName: "Headlong Rush"
        },
        {
          level: 34,
          move: 190,
          moveName: "Eternal Winter"
        },
        {
          level: 39,
          move: 134,
          moveName: "Gem Cannon"
        },
        {
          level: 44,
          move: 183,
          moveName: "Winter Waltz"
        },
        {
          level: 50,
          move: 127,
          moveName: "Landslide Rush"
        },
        {
          level: 57,
          move: 176,
          moveName: "Permafrost"
        }
      ],
      sprite: {
        plan: "golem",
        primary: "#6b4fa1",
        secondary: "#d8c8ff",
        accent: "#2a1a4a",
        shinyPrimary: "#d8c8ff",
        shinySecondary: "#6b4fa1",
        shinyAccent: "#ffffff",
        markings: ["freckles", "star-mark"],
        eyes: "star",
        tail: "leaf",
        ears: "fins",
        scale: 1.31,
        horns: 2,
        wings: false,
        patternNote: "Trainers read its mood from its markings."
      },
      cry: [2, 2, 5, 2, 5, 0],
      dex: "Granpeak, the Granite Titan. It has frost-rimed shoulders like twin summits. A stoic species most often found around summit and cave habitats.",
      behavior: "In the wild, Granpeak is stoic. It marks its territory near summit edges and answers a trainer's whistle with a chime.",
      diet: "glacial grit and pine resin",
      temperament: "stoic",
      fieldGuide: {
        tracks: "clawed prints, about 10 cm across, often beside summit paths.",
        call: "A two-note call, loudest at dusk.",
        season: "Most active in summer; numbers dip in winter.",
        trainerTips: [
          "Lower its HP before throwing a BossBall.",
          "Status such as sleep sharply raises catch odds.",
          "Its rock typing shapes which moves to bring.",
          "Feed it Bossberries to raise friendship."
        ]
      },
      shinyRate: 256
    },
    {
      id: 55,
      name: "Sander",
      genus: "Sand Viper",
      types: ["rock"],
      stage: 1,
      chain: 19,
      evolvesFrom: null,
      evolution: {
        to: 56,
        method: "level",
        item: null,
        level: 19
      },
      baseStats: {
        hp: 46,
        atk: 71,
        def: 52,
        spa: 48,
        spd: 55,
        spe: 61
      },
      catchRate: 190,
      baseXp: 63,
      growth: "slow",
      rarity: "common",
      habitats: ["volcano", "beach"],
      abilities: ["sturdy-shell", "heatproof"],
      heightM: 0.55,
      weightKg: 16.6,
      genderRatio: 0.25,
      baseFriendship: 70,
      eggGroups: ["mineral", "amorphous"],
      trainingYield: {
        hp: 1
      },
      learnset: [
        {
          level: 1,
          move: 12,
          moveName: "Boomerang Toss"
        },
        {
          level: 1,
          move: 126,
          moveName: "Crystal Shard"
        },
        {
          level: 5,
          move: 10,
          moveName: "Focus Breath"
        },
        {
          level: 9,
          move: 11,
          moveName: "Trip Wire"
        },
        {
          level: 13,
          move: 3,
          moveName: "Echo Shout"
        },
        {
          level: 17,
          move: 4,
          moveName: "Swift Kick"
        },
        {
          level: 21,
          move: 140,
          moveName: "Diamond Dust"
        },
        {
          level: 25,
          move: 5,
          moveName: "Headlong Rush"
        },
        {
          level: 29,
          move: 141,
          moveName: "Ancient Rune"
        },
        {
          level: 34,
          move: 133,
          moveName: "Mountain Press"
        },
        {
          level: 39,
          move: 125,
          moveName: "Quarry Slam"
        },
        {
          level: 44,
          move: 142,
          moveName: "Continental Drift"
        },
        {
          level: 50,
          move: 134,
          moveName: "Gem Cannon"
        },
        {
          level: 57,
          move: 127,
          moveName: "Landslide Rush"
        }
      ],
      sprite: {
        plan: "serpent",
        primary: "#7fd4e8",
        secondary: "#ffffff",
        accent: "#1e5a6e",
        shinyPrimary: "#ffffff",
        shinySecondary: "#7fd4e8",
        shinyAccent: "#ffffff",
        markings: ["back-saddle", "chevron"],
        eyes: "sleepy",
        tail: "fork",
        ears: "fins",
        scale: 0.75,
        horns: 0,
        wings: false,
        patternNote: "Its markings darken before rain."
      },
      cry: [5, 9, 9, 5],
      dex: "Sander, the Sand Viper. It has scales that glow after basking on hot stone. A wary species most often found around volcano and beach habitats.",
      behavior: "In the wild, Sander is wary. It marks its territory near volcano edges and answers a trainer's whistle with a growl.",
      diet: "desert beetles and cactus fruit",
      temperament: "wary",
      fieldGuide: {
        tracks: "webbed prints, about 4 cm across, often beside volcano paths.",
        call: "A buzzing call, loudest at midday.",
        season: "Most active in autumn; numbers dip in spring.",
        trainerTips: [
          "Lower its HP before throwing a BossBall.",
          "Status such as sleep sharply raises catch odds.",
          "Its rock typing shapes which moves to bring.",
          "Feed it Bossberries to raise friendship."
        ]
      },
      shinyRate: 256
    },
    {
      id: 56,
      name: "Sandscale",
      genus: "Sand Viper",
      types: ["rock", "fire"],
      stage: 2,
      chain: 19,
      evolvesFrom: 55,
      evolution: {
        to: 57,
        method: "item",
        item: "leaf-stone",
        level: null
      },
      baseStats: {
        hp: 74,
        atk: 99,
        def: 63,
        spa: 63,
        spd: 68,
        spe: 80
      },
      catchRate: 120,
      baseXp: 143,
      growth: "slow",
      rarity: "uncommon",
      habitats: ["volcano", "beach"],
      abilities: ["sturdy-shell", "heatproof"],
      heightM: 0.96,
      weightKg: 32.1,
      genderRatio: 0.25,
      baseFriendship: 50,
      eggGroups: ["mineral", "amorphous"],
      trainingYield: {
        hp: 2
      },
      learnset: [
        {
          level: 1,
          move: 144,
          moveName: "Asteroid Fall"
        },
        {
          level: 1,
          move: 126,
          moveName: "Crystal Shard"
        },
        {
          level: 5,
          move: 1,
          moveName: "Quick Jab"
        },
        {
          level: 9,
          move: 137,
          moveName: "Meteor Pebble"
        },
        {
          level: 13,
          move: 130,
          moveName: "Avalanche Fall"
        },
        {
          level: 17,
          move: 123,
          moveName: "Boulder Roll"
        },
        {
          level: 21,
          move: 11,
          moveName: "Trip Wire"
        },
        {
          level: 25,
          move: 4,
          moveName: "Swift Kick"
        },
        {
          level: 29,
          move: 140,
          moveName: "Diamond Dust"
        },
        {
          level: 34,
          move: 45,
          moveName: "Ember Guard"
        },
        {
          level: 39,
          move: 133,
          moveName: "Mountain Press"
        },
        {
          level: 44,
          move: 38,
          moveName: "Heat Mirage"
        },
        {
          level: 50,
          move: 31,
          moveName: "Blaze Horn"
        },
        {
          level: 57,
          move: 8,
          moveName: "Sneak Tap"
        }
      ],
      sprite: {
        plan: "serpent",
        primary: "#7fd4e8",
        secondary: "#ffffff",
        accent: "#1e5a6e",
        shinyPrimary: "#ffffff",
        shinySecondary: "#7fd4e8",
        shinyAccent: "#ffffff",
        markings: ["freckles", "mottled"],
        eyes: "star",
        tail: "flame",
        ears: "tufts",
        scale: 1.03,
        horns: 1,
        wings: false,
        patternNote: "Trainers read its mood from its markings."
      },
      cry: [0, 0, 4, 7, 11],
      dex: "Sandscale, the Sand Viper. It has scales that glow after basking on hot stone. A wary species most often found around volcano and beach habitats.",
      behavior: "In the wild, Sandscale is wary. It marks its territory near volcano edges and answers a trainer's whistle with a growl.",
      diet: "desert beetles and cactus fruit",
      temperament: "wary",
      fieldGuide: {
        tracks: "webbed prints, about 7 cm across, often beside volcano paths.",
        call: "A buzzing call, loudest at midday.",
        season: "Most active in autumn; numbers dip in spring.",
        trainerTips: [
          "Lower its HP before throwing a BossBall.",
          "Status such as sleep sharply raises catch odds.",
          "Its rock typing shapes which moves to bring.",
          "Feed it Bossberries to raise friendship."
        ]
      },
      shinyRate: 256
    },
    {
      id: 57,
      name: "Sandwyrm",
      genus: "Sand Viper",
      types: ["rock", "fire"],
      stage: 3,
      chain: 19,
      evolvesFrom: 56,
      evolution: null,
      baseStats: {
        hp: 92,
        atk: 119,
        def: 89,
        spa: 76,
        spd: 80,
        spe: 98
      },
      catchRate: 60,
      baseXp: 237,
      growth: "slow",
      rarity: "uncommon",
      habitats: ["volcano", "beach"],
      abilities: ["sturdy-shell", "heatproof"],
      heightM: 1.46,
      weightKg: 47.1,
      genderRatio: 0.25,
      baseFriendship: 35,
      eggGroups: ["mineral", "amorphous"],
      trainingYield: {
        hp: 3
      },
      learnset: [
        {
          level: 1,
          move: 126,
          moveName: "Crystal Shard"
        },
        {
          level: 1,
          move: 48,
          moveName: "Core Eruption"
        },
        {
          level: 5,
          move: 41,
          moveName: "Soot Veil"
        },
        {
          level: 9,
          move: 129,
          moveName: "Fossil Strike"
        },
        {
          level: 13,
          move: 34,
          moveName: "Inferno Spiral"
        },
        {
          level: 17,
          move: 122,
          moveName: "Stone Edgelet"
        },
        {
          level: 21,
          move: 11,
          moveName: "Trip Wire"
        },
        {
          level: 25,
          move: 27,
          moveName: "Magma Surge"
        },
        {
          level: 29,
          move: 4,
          moveName: "Swift Kick"
        },
        {
          level: 34,
          move: 140,
          moveName: "Diamond Dust"
        },
        {
          level: 39,
          move: 133,
          moveName: "Mountain Press"
        },
        {
          level: 44,
          move: 7,
          moveName: "Cheer Rally"
        },
        {
          level: 50,
          move: 143,
          moveName: "Monolith Slam"
        },
        {
          level: 57,
          move: 136,
          moveName: "Tectonic Shift"
        }
      ],
      sprite: {
        plan: "serpent",
        primary: "#7fd4e8",
        secondary: "#ffffff",
        accent: "#1e5a6e",
        shinyPrimary: "#ffffff",
        shinySecondary: "#7fd4e8",
        shinyAccent: "#ffffff",
        markings: ["ring-bands", "spots"],
        eyes: "dot",
        tail: "fin",
        ears: "none",
        scale: 1.31,
        horns: 2,
        wings: false,
        patternNote: "No two individuals share the exact pattern."
      },
      cry: [4, 0, 4, 4, 4, 5],
      dex: "Sandwyrm, the Sand Viper. It has scales that glow after basking on hot stone. A wary species most often found around volcano and beach habitats.",
      behavior: "In the wild, Sandwyrm is wary. It marks its territory near volcano edges and answers a trainer's whistle with a growl.",
      diet: "desert beetles and cactus fruit",
      temperament: "wary",
      fieldGuide: {
        tracks: "webbed prints, about 10 cm across, often beside volcano paths.",
        call: "A buzzing call, loudest at midday.",
        season: "Most active in autumn; numbers dip in spring.",
        trainerTips: [
          "Lower its HP before throwing a BossBall.",
          "Status such as sleep sharply raises catch odds.",
          "Its rock typing shapes which moves to bring.",
          "Feed it Bossberries to raise friendship."
        ]
      },
      shinyRate: 256
    },
    {
      id: 58,
      name: "Crystal",
      genus: "Crystal Drake",
      types: ["rock"],
      stage: 1,
      chain: 20,
      evolvesFrom: null,
      evolution: {
        to: 59,
        method: "level",
        item: null,
        level: 20
      },
      baseStats: {
        hp: 48,
        atk: 50,
        def: 49,
        spa: 54,
        spd: 54,
        spe: 51
      },
      catchRate: 190,
      baseXp: 64,
      growth: "medium-slow",
      rarity: "uncommon",
      habitats: ["cave", "summit"],
      abilities: ["sand-veil", "shed-skin"],
      heightM: 0.63,
      weightKg: 16.2,
      genderRatio: 0.0,
      baseFriendship: 70,
      eggGroups: ["flying", "field"],
      trainingYield: {
        atk: 1
      },
      learnset: [
        {
          level: 1,
          move: 6,
          moveName: "Guard Stance"
        },
        {
          level: 1,
          move: 12,
          moveName: "Boomerang Toss"
        },
        {
          level: 5,
          move: 129,
          moveName: "Fossil Strike"
        },
        {
          level: 9,
          move: 121,
          moveName: "Pebble Toss"
        },
        {
          level: 13,
          move: 122,
          moveName: "Stone Edgelet"
        },
        {
          level: 17,
          move: 5,
          moveName: "Headlong Rush"
        },
        {
          level: 21,
          move: 142,
          moveName: "Continental Drift"
        },
        {
          level: 25,
          move: 134,
          moveName: "Gem Cannon"
        },
        {
          level: 29,
          move: 7,
          moveName: "Cheer Rally"
        },
        {
          level: 34,
          move: 143,
          moveName: "Monolith Slam"
        },
        {
          level: 39,
          move: 135,
          moveName: "Slate Shield"
        },
        {
          level: 44,
          move: 127,
          moveName: "Landslide Rush"
        },
        {
          level: 50,
          move: 136,
          moveName: "Tectonic Shift"
        },
        {
          level: 57,
          move: 128,
          moveName: "Granite Guard"
        }
      ],
      sprite: {
        plan: "winged",
        primary: "#7a3fd1",
        secondary: "#ffb0e8",
        accent: "#33105e",
        shinyPrimary: "#ffb0e8",
        shinySecondary: "#7a3fd1",
        shinyAccent: "#ffffff",
        markings: ["freckles", "stripes"],
        eyes: "star",
        tail: "orb",
        ears: "none",
        scale: 0.75,
        horns: 0,
        wings: true,
        patternNote: "Trainers read its mood from its markings."
      },
      cry: [11, 7, 12, 2],
      dex: "Crystal, the Crystal Drake. It has gemstone horns that refract rainbows. A regal species most often found around cave and summit habitats.",
      behavior: "In the wild, Crystal is regal. It marks its territory near cave edges and answers a trainer's whistle with a trill.",
      diet: "amethyst dust and mountain berries",
      temperament: "regal",
      fieldGuide: {
        tracks: "hoof-like prints, about 4 cm across, often beside cave paths.",
        call: "A bell-like call, loudest at midnight.",
        season: "Most active in winter; numbers dip in summer.",
        trainerTips: [
          "Lower its HP before throwing a BossBall.",
          "Status such as sleep sharply raises catch odds.",
          "Its rock typing shapes which moves to bring.",
          "Feed it Bossberries to raise friendship."
        ]
      },
      shinyRate: 256
    },
    {
      id: 59,
      name: "Crystalis",
      genus: "Crystal Drake",
      types: ["rock", "dragon"],
      stage: 2,
      chain: 20,
      evolvesFrom: 58,
      evolution: {
        to: 60,
        method: "level",
        item: null,
        level: 36
      },
      baseStats: {
        hp: 76,
        atk: 80,
        def: 70,
        spa: 79,
        spd: 74,
        spe: 72
      },
      catchRate: 120,
      baseXp: 144,
      growth: "medium-slow",
      rarity: "rare",
      habitats: ["cave", "summit"],
      abilities: ["sand-veil", "shed-skin"],
      heightM: 1.18,
      weightKg: 28.2,
      genderRatio: 0.0,
      baseFriendship: 50,
      eggGroups: ["flying", "field"],
      trainingYield: {
        atk: 2
      },
      learnset: [
        {
          level: 1,
          move: 132,
          moveName: "Dust Devil"
        },
        {
          level: 1,
          move: 6,
          moveName: "Guard Stance"
        },
        {
          level: 5,
          move: 201,
          moveName: "Obsidian Fang"
        },
        {
          level: 9,
          move: 121,
          moveName: "Pebble Toss"
        },
        {
          level: 13,
          move: 10,
          moveName: "Focus Breath"
        },
        {
          level: 17,
          move: 194,
          moveName: "Dragon Breathlet"
        },
        {
          level: 21,
          move: 139,
          moveName: "Basalt Column"
        },
        {
          level: 25,
          move: 125,
          moveName: "Quarry Slam"
        },
        {
          level: 29,
          move: 197,
          moveName: "Ancient Roar"
        },
        {
          level: 34,
          move: 142,
          moveName: "Continental Drift"
        },
        {
          level: 39,
          move: 215,
          moveName: "Dragon God Slam"
        },
        {
          level: 44,
          move: 135,
          moveName: "Slate Shield"
        },
        {
          level: 50,
          move: 208,
          moveName: "Eternal Wyrm"
        },
        {
          level: 57,
          move: 128,
          moveName: "Granite Guard"
        }
      ],
      sprite: {
        plan: "winged",
        primary: "#7a3fd1",
        secondary: "#ffb0e8",
        accent: "#33105e",
        shinyPrimary: "#ffb0e8",
        shinySecondary: "#7a3fd1",
        shinyAccent: "#ffffff",
        markings: ["ring-bands", "belly-patch"],
        eyes: "dot",
        tail: "leaf",
        ears: "crystal",
        scale: 1.03,
        horns: 1,
        wings: true,
        patternNote: "No two individuals share the exact pattern."
      },
      cry: [11, 11, 12, 7, 0],
      dex: "Crystalis, the Crystal Drake. It has gemstone horns that refract rainbows. A regal species most often found around cave and summit habitats.",
      behavior: "In the wild, Crystalis is regal. It marks its territory near cave edges and answers a trainer's whistle with a trill.",
      diet: "amethyst dust and mountain berries",
      temperament: "regal",
      fieldGuide: {
        tracks: "hoof-like prints, about 7 cm across, often beside cave paths.",
        call: "A bell-like call, loudest at midnight.",
        season: "Most active in winter; numbers dip in summer.",
        trainerTips: [
          "Lower its HP before throwing a BossBall.",
          "Status such as sleep sharply raises catch odds.",
          "Its rock typing shapes which moves to bring.",
          "Feed it Bossberries to raise friendship."
        ]
      },
      shinyRate: 256
    },
    {
      id: 60,
      name: "Crystalon",
      genus: "Crystal Drake",
      types: ["rock", "dragon"],
      stage: 3,
      chain: 20,
      evolvesFrom: 59,
      evolution: null,
      baseStats: {
        hp: 90,
        atk: 91,
        def: 95,
        spa: 94,
        spd: 91,
        spe: 99
      },
      catchRate: 60,
      baseXp: 238,
      growth: "medium-slow",
      rarity: "rare",
      habitats: ["cave", "summit"],
      abilities: ["sand-veil", "shed-skin"],
      heightM: 1.46,
      weightKg: 57.2,
      genderRatio: 0.0,
      baseFriendship: 35,
      eggGroups: ["flying", "field"],
      trainingYield: {
        atk: 3
      },
      learnset: [
        {
          level: 1,
          move: 204,
          moveName: "Storm Wyrm"
        },
        {
          level: 1,
          move: 138,
          moveName: "Canyon Echo"
        },
        {
          level: 5,
          move: 121,
          moveName: "Pebble Toss"
        },
        {
          level: 9,
          move: 9,
          moveName: "Double Slapstick"
        },
        {
          level: 13,
          move: 193,
          moveName: "Drake Claw"
        },
        {
          level: 17,
          move: 2,
          moveName: "Body Slammer"
        },
        {
          level: 21,
          move: 211,
          moveName: "Dragon Emperor"
        },
        {
          level: 25,
          move: 131,
          moveName: "Obsidian Blade"
        },
        {
          level: 29,
          move: 124,
          moveName: "Sand Veil"
        },
        {
          level: 34,
          move: 197,
          moveName: "Ancient Roar"
        },
        {
          level: 39,
          move: 142,
          moveName: "Continental Drift"
        },
        {
          level: 44,
          move: 135,
          moveName: "Slate Shield"
        },
        {
          level: 50,
          move: 128,
          moveName: "Granite Guard"
        },
        {
          level: 57,
          move: 200,
          moveName: "Dragon Dancelet"
        }
      ],
      sprite: {
        plan: "winged",
        primary: "#7a3fd1",
        secondary: "#ffb0e8",
        accent: "#33105e",
        shinyPrimary: "#ffb0e8",
        shinySecondary: "#7a3fd1",
        shinyAccent: "#ffffff",
        markings: ["star-mark", "face-mask"],
        eyes: "angry",
        tail: "curl",
        ears: "pointed",
        scale: 1.31,
        horns: 2,
        wings: true,
        patternNote: "Its pattern glows faintly after a BossBall catch."
      },
      cry: [4, 5, 4, 2, 9, 11],
      dex: "Crystalon, the Crystal Drake. It has gemstone horns that refract rainbows. A regal species most often found around cave and summit habitats.",
      behavior: "In the wild, Crystalon is regal. It marks its territory near cave edges and answers a trainer's whistle with a trill.",
      diet: "amethyst dust and mountain berries",
      temperament: "regal",
      fieldGuide: {
        tracks: "hoof-like prints, about 10 cm across, often beside cave paths.",
        call: "A bell-like call, loudest at midnight.",
        season: "Most active in winter; numbers dip in summer.",
        trainerTips: [
          "Lower its HP before throwing a BossBall.",
          "Status such as sleep sharply raises catch odds.",
          "Its rock typing shapes which moves to bring.",
          "Feed it Bossberries to raise friendship."
        ]
      },
      shinyRate: 256
    },
    {
      id: 61,
      name: "Glimmer",
      genus: "Glimmer Wisp",
      types: ["ghost"],
      stage: 1,
      chain: 21,
      evolvesFrom: null,
      evolution: {
        to: 62,
        method: "level",
        item: null,
        level: 16
      },
      baseStats: {
        hp: 45,
        atk: 38,
        def: 45,
        spa: 75,
        spd: 53,
        spe: 56
      },
      catchRate: 190,
      baseXp: 65,
      growth: "fast",
      rarity: "rare",
      habitats: ["forest", "cave"],
      abilities: ["insomnia", "levitate"],
      heightM: 0.67,
      weightKg: 3.6,
      genderRatio: 0.5,
      baseFriendship: 70,
      eggGroups: ["field", "monster"],
      trainingYield: {
        def: 1
      },
      learnset: [
        {
          level: 1,
          move: 162,
          moveName: "Requiem Note"
        },
        {
          level: 1,
          move: 168,
          moveName: "Soul Requiem"
        },
        {
          level: 5,
          move: 1,
          moveName: "Quick Jab"
        },
        {
          level: 9,
          move: 161,
          moveName: "Gloom Cloud"
        },
        {
          level: 13,
          move: 153,
          moveName: "Ectoplasm Blob"
        },
        {
          level: 17,
          move: 154,
          moveName: "Haunted Echo"
        },
        {
          level: 21,
          move: 146,
          moveName: "Phantom Veil"
        },
        {
          level: 25,
          move: 155,
          moveName: "Dream Eaterlet"
        },
        {
          level: 29,
          move: 147,
          moveName: "Curse Mark"
        },
        {
          level: 34,
          move: 148,
          moveName: "Nightmare Drift"
        },
        {
          level: 39,
          move: 7,
          moveName: "Cheer Rally"
        },
        {
          level: 44,
          move: 167,
          moveName: "Phantom Orchestra"
        },
        {
          level: 50,
          move: 8,
          moveName: "Sneak Tap"
        },
        {
          level: 57,
          move: 160,
          moveName: "Vanish Step"
        }
      ],
      sprite: {
        plan: "wisp",
        primary: "#b8b0a0",
        secondary: "#f5efe0",
        accent: "#5a5348",
        shinyPrimary: "#f5efe0",
        shinySecondary: "#b8b0a0",
        shinyAccent: "#ffffff",
        markings: ["ring-bands", "tail-tip"],
        eyes: "dot",
        tail: "flame",
        ears: "pointed",
        scale: 0.75,
        horns: 0,
        wings: false,
        patternNote: "No two individuals share the exact pattern."
      },
      cry: [11, 5, 4, 7],
      dex: "Glimmer, the Glimmer Wisp. It has a lantern-bright core visible through fog. A wistful species most often found around forest and cave habitats.",
      behavior: "In the wild, Glimmer is wistful. It marks its territory near forest edges and answers a trainer's whistle with a chirp.",
      diet: "candle smoke and forgotten wishes",
      temperament: "wistful",
      fieldGuide: {
        tracks: "three-toed prints, about 4 cm across, often beside forest paths.",
        call: "A rising call, loudest at dawn.",
        season: "Most active in spring; numbers dip in autumn.",
        trainerTips: [
          "Lower its HP before throwing a BossBall.",
          "Status such as sleep sharply raises catch odds.",
          "Its ghost typing shapes which moves to bring.",
          "Feed it Bossberries to raise friendship."
        ]
      },
      shinyRate: 256
    },
    {
      id: 62,
      name: "Glimmerin",
      genus: "Glimmer Wisp",
      types: ["ghost"],
      stage: 2,
      chain: 21,
      evolvesFrom: 61,
      evolution: {
        to: 63,
        method: "level",
        item: null,
        level: 32
      },
      baseStats: {
        hp: 74,
        atk: 55,
        def: 72,
        spa: 107,
        spd: 78,
        spe: 81
      },
      catchRate: 120,
      baseXp: 145,
      growth: "fast",
      rarity: "common",
      habitats: ["forest", "cave"],
      abilities: ["insomnia", "levitate"],
      heightM: 0.94,
      weightKg: 26.2,
      genderRatio: 0.5,
      baseFriendship: 50,
      eggGroups: ["field", "monster"],
      trainingYield: {
        def: 2
      },
      learnset: [
        {
          level: 1,
          move: 150,
          moveName: "Grave Chill"
        },
        {
          level: 1,
          move: 156,
          moveName: "Poltergeist Toss"
        },
        {
          level: 5,
          move: 10,
          moveName: "Focus Breath"
        },
        {
          level: 9,
          move: 2,
          moveName: "Body Slammer"
        },
        {
          level: 13,
          move: 11,
          moveName: "Trip Wire"
        },
        {
          level: 17,
          move: 3,
          moveName: "Echo Shout"
        },
        {
          level: 21,
          move: 163,
          moveName: "Mirror Curse"
        },
        {
          level: 25,
          move: 4,
          moveName: "Swift Kick"
        },
        {
          level: 29,
          move: 164,
          moveName: "Astral Projection"
        },
        {
          level: 34,
          move: 165,
          moveName: "Void Gaze"
        },
        {
          level: 39,
          move: 157,
          moveName: "Umbral Grasp"
        },
        {
          level: 44,
          move: 149,
          moveName: "Soul Drain"
        },
        {
          level: 50,
          move: 158,
          moveName: "Spirit Lantern"
        },
        {
          level: 57,
          move: 151,
          moveName: "Will-o-Wispet"
        }
      ],
      sprite: {
        plan: "wisp",
        primary: "#b8b0a0",
        secondary: "#f5efe0",
        accent: "#5a5348",
        shinyPrimary: "#f5efe0",
        shinySecondary: "#b8b0a0",
        shinyAccent: "#ffffff",
        markings: ["star-mark", "ear-tips"],
        eyes: "angry",
        tail: "fin",
        ears: "round",
        scale: 1.03,
        horns: 1,
        wings: false,
        patternNote: "Its pattern glows faintly after a BossBall catch."
      },
      cry: [11, 4, 2, 4, 7],
      dex: "Glimmerin, the Glimmer Wisp. It has a lantern-bright core visible through fog. A wistful species most often found around forest and cave habitats.",
      behavior: "In the wild, Glimmerin is wistful. It marks its territory near forest edges and answers a trainer's whistle with a chirp.",
      diet: "candle smoke and forgotten wishes",
      temperament: "wistful",
      fieldGuide: {
        tracks: "three-toed prints, about 7 cm across, often beside forest paths.",
        call: "A rising call, loudest at dawn.",
        season: "Most active in spring; numbers dip in autumn.",
        trainerTips: [
          "Lower its HP before throwing a BossBall.",
          "Status such as sleep sharply raises catch odds.",
          "Its ghost typing shapes which moves to bring.",
          "Feed it Bossberries to raise friendship."
        ]
      },
      shinyRate: 256
    },
    {
      id: 63,
      name: "Glimmeron",
      genus: "Glimmer Wisp",
      types: ["ghost"],
      stage: 3,
      chain: 21,
      evolvesFrom: 62,
      evolution: null,
      baseStats: {
        hp: 91,
        atk: 77,
        def: 78,
        spa: 128,
        spd: 92,
        spe: 102
      },
      catchRate: 60,
      baseXp: 239,
      growth: "fast",
      rarity: "very-rare",
      habitats: ["forest", "cave"],
      abilities: ["insomnia", "levitate"],
      heightM: 1.5,
      weightKg: 57.2,
      genderRatio: 0.5,
      baseFriendship: 35,
      eggGroups: ["field", "monster"],
      trainingYield: {
        def: 3
      },
      learnset: [
        {
          level: 1,
          move: 168,
          moveName: "Soul Requiem"
        },
        {
          level: 1,
          move: 6,
          moveName: "Guard Stance"
        },
        {
          level: 5,
          move: 161,
          moveName: "Gloom Cloud"
        },
        {
          level: 9,
          move: 153,
          moveName: "Ectoplasm Blob"
        },
        {
          level: 13,
          move: 145,
          moveName: "Shade Tap"
        },
        {
          level: 17,
          move: 154,
          moveName: "Haunted Echo"
        },
        {
          level: 21,
          move: 146,
          moveName: "Phantom Veil"
        },
        {
          level: 25,
          move: 5,
          moveName: "Headlong Rush"
        },
        {
          level: 29,
          move: 166,
          moveName: "Eternal Rest"
        },
        {
          level: 34,
          move: 7,
          moveName: "Cheer Rally"
        },
        {
          level: 39,
          move: 167,
          moveName: "Phantom Orchestra"
        },
        {
          level: 44,
          move: 159,
          moveName: "Hex Sigil"
        },
        {
          level: 50,
          move: 160,
          moveName: "Vanish Step"
        },
        {
          level: 57,
          move: 152,
          moveName: "Shadow Sneakline"
        }
      ],
      sprite: {
        plan: "wisp",
        primary: "#b8b0a0",
        secondary: "#f5efe0",
        accent: "#5a5348",
        shinyPrimary: "#f5efe0",
        shinySecondary: "#b8b0a0",
        shinyAccent: "#ffffff",
        markings: ["chevron", "back-saddle"],
        eyes: "gentle",
        tail: "spike",
        ears: "horns",
        scale: 1.31,
        horns: 2,
        wings: false,
        patternNote: "Wild ones rub their markings against Bossberry trees."
      },
      cry: [0, 5, 12, 0, 12, 2],
      dex: "Glimmeron, the Glimmer Wisp. It has a lantern-bright core visible through fog. A wistful species most often found around forest and cave habitats.",
      behavior: "In the wild, Glimmeron is wistful. It marks its territory near forest edges and answers a trainer's whistle with a chirp.",
      diet: "candle smoke and forgotten wishes",
      temperament: "wistful",
      fieldGuide: {
        tracks: "three-toed prints, about 10 cm across, often beside forest paths.",
        call: "A rising call, loudest at dawn.",
        season: "Most active in spring; numbers dip in autumn.",
        trainerTips: [
          "Lower its HP before throwing a BossBall.",
          "Status such as sleep sharply raises catch odds.",
          "Its ghost typing shapes which moves to bring.",
          "Feed it Bossberries to raise friendship."
        ]
      },
      shinyRate: 256
    },
    {
      id: 64,
      name: "Umbral",
      genus: "Umbral Owl",
      types: ["ghost"],
      stage: 1,
      chain: 22,
      evolvesFrom: null,
      evolution: {
        to: 65,
        method: "level",
        item: null,
        level: 17
      },
      baseStats: {
        hp: 43,
        atk: 64,
        def: 37,
        spa: 58,
        spd: 41,
        spe: 67
      },
      catchRate: 190,
      baseXp: 66,
      growth: "medium",
      rarity: "common",
      habitats: ["summit", "forest"],
      abilities: ["levitate", "snow-cloak"],
      heightM: 0.62,
      weightKg: 9.5,
      genderRatio: 0.5,
      baseFriendship: 70,
      eggGroups: ["water", "dragon"],
      trainingYield: {
        spa: 1
      },
      learnset: [
        {
          level: 1,
          move: 156,
          moveName: "Poltergeist Toss"
        },
        {
          level: 1,
          move: 162,
          moveName: "Requiem Note"
        },
        {
          level: 5,
          move: 9,
          moveName: "Double Slapstick"
        },
        {
          level: 9,
          move: 1,
          moveName: "Quick Jab"
        },
        {
          level: 13,
          move: 10,
          moveName: "Focus Breath"
        },
        {
          level: 17,
          move: 2,
          moveName: "Body Slammer"
        },
        {
          level: 21,
          move: 3,
          moveName: "Echo Shout"
        },
        {
          level: 25,
          move: 163,
          moveName: "Mirror Curse"
        },
        {
          level: 29,
          move: 155,
          moveName: "Dream Eaterlet"
        },
        {
          level: 34,
          move: 164,
          moveName: "Astral Projection"
        },
        {
          level: 39,
          move: 148,
          moveName: "Nightmare Drift"
        },
        {
          level: 44,
          move: 157,
          moveName: "Umbral Grasp"
        },
        {
          level: 50,
          move: 149,
          moveName: "Soul Drain"
        },
        {
          level: 57,
          move: 8,
          moveName: "Sneak Tap"
        }
      ],
      sprite: {
        plan: "bird",
        primary: "#d94f70",
        secondary: "#ffd0dc",
        accent: "#631a2e",
        shinyPrimary: "#ffd0dc",
        shinySecondary: "#d94f70",
        shinyAccent: "#ffffff",
        markings: ["star-mark", "freckles"],
        eyes: "angry",
        tail: "leaf",
        ears: "horns",
        scale: 0.75,
        horns: 0,
        wings: true,
        patternNote: "Its pattern glows faintly after a BossBall catch."
      },
      cry: [2, 5, 7, 7],
      dex: "Umbral, the Umbral Owl. It has wings that make no sound at all. A watchful species most often found around summit and forest habitats.",
      behavior: "In the wild, Umbral is watchful. It marks its territory near summit edges and answers a trainer's whistle with a rumble.",
      diet: "night moths and frost berries",
      temperament: "watchful",
      fieldGuide: {
        tracks: "round prints, about 4 cm across, often beside summit paths.",
        call: "A falling call, loudest at dusk.",
        season: "Most active in summer; numbers dip in winter.",
        trainerTips: [
          "Lower its HP before throwing a BossBall.",
          "Status such as sleep sharply raises catch odds.",
          "Its ghost typing shapes which moves to bring.",
          "Feed it Bossberries to raise friendship."
        ]
      },
      shinyRate: 256
    },
    {
      id: 65,
      name: "Umbrowl",
      genus: "Umbral Owl",
      types: ["ghost", "ice"],
      stage: 2,
      chain: 22,
      evolvesFrom: 64,
      evolution: {
        to: 66,
        method: "level",
        item: null,
        level: 33
      },
      baseStats: {
        hp: 55,
        atk: 91,
        def: 54,
        spa: 91,
        spd: 50,
        spe: 92
      },
      catchRate: 120,
      baseXp: 146,
      growth: "medium",
      rarity: "uncommon",
      habitats: ["summit", "forest"],
      abilities: ["levitate", "snow-cloak"],
      heightM: 0.94,
      weightKg: 25.4,
      genderRatio: 0.5,
      baseFriendship: 50,
      eggGroups: ["water", "dragon"],
      trainingYield: {
        spa: 2
      },
      learnset: [
        {
          level: 1,
          move: 174,
          moveName: "Icicle Spearlet"
        },
        {
          level: 1,
          move: 156,
          moveName: "Poltergeist Toss"
        },
        {
          level: 5,
          move: 177,
          moveName: "Blizzard Howl"
        },
        {
          level: 9,
          move: 10,
          moveName: "Focus Breath"
        },
        {
          level: 13,
          move: 170,
          moveName: "Snowball Toss"
        },
        {
          level: 17,
          move: 3,
          moveName: "Echo Shout"
        },
        {
          level: 21,
          move: 163,
          moveName: "Mirror Curse"
        },
        {
          level: 25,
          move: 188,
          moveName: "Subzero Pulse"
        },
        {
          level: 29,
          move: 181,
          moveName: "Avalanche Song"
        },
        {
          level: 34,
          move: 149,
          moveName: "Soul Drain"
        },
        {
          level: 39,
          move: 167,
          moveName: "Phantom Orchestra"
        },
        {
          level: 44,
          move: 191,
          moveName: "Glacial Epoch"
        },
        {
          level: 50,
          move: 160,
          moveName: "Vanish Step"
        },
        {
          level: 57,
          move: 184,
          moveName: "Polar Vortex"
        }
      ],
      sprite: {
        plan: "bird",
        primary: "#d94f70",
        secondary: "#ffd0dc",
        accent: "#631a2e",
        shinyPrimary: "#ffd0dc",
        shinySecondary: "#d94f70",
        shinyAccent: "#ffffff",
        markings: ["chevron", "ring-bands"],
        eyes: "gentle",
        tail: "curl",
        ears: "antlers",
        scale: 1.03,
        horns: 1,
        wings: true,
        patternNote: "Wild ones rub their markings against Bossberry trees."
      },
      cry: [7, 5, 11, 7, 0],
      dex: "Umbrowl, the Umbral Owl. It has wings that make no sound at all. A watchful species most often found around summit and forest habitats.",
      behavior: "In the wild, Umbrowl is watchful. It marks its territory near summit edges and answers a trainer's whistle with a rumble.",
      diet: "night moths and frost berries",
      temperament: "watchful",
      fieldGuide: {
        tracks: "round prints, about 7 cm across, often beside summit paths.",
        call: "A falling call, loudest at dusk.",
        season: "Most active in summer; numbers dip in winter.",
        trainerTips: [
          "Lower its HP before throwing a BossBall.",
          "Status such as sleep sharply raises catch odds.",
          "Its ghost typing shapes which moves to bring.",
          "Feed it Bossberries to raise friendship."
        ]
      },
      shinyRate: 256
    },
    {
      id: 66,
      name: "Umbrwing",
      genus: "Umbral Owl",
      types: ["ghost", "ice"],
      stage: 3,
      chain: 22,
      evolvesFrom: 65,
      evolution: null,
      baseStats: {
        hp: 74,
        atk: 118,
        def: 68,
        spa: 116,
        spd: 68,
        spe: 124
      },
      catchRate: 60,
      baseXp: 240,
      growth: "medium",
      rarity: "uncommon",
      habitats: ["summit", "forest"],
      abilities: ["levitate", "snow-cloak"],
      heightM: 1.76,
      weightKg: 58.4,
      genderRatio: 0.5,
      baseFriendship: 35,
      eggGroups: ["water", "dragon"],
      trainingYield: {
        spa: 3
      },
      learnset: [
        {
          level: 1,
          move: 6,
          moveName: "Guard Stance"
        },
        {
          level: 1,
          move: 180,
          moveName: "Rime Guard"
        },
        {
          level: 5,
          move: 177,
          moveName: "Blizzard Howl"
        },
        {
          level: 9,
          move: 145,
          moveName: "Shade Tap"
        },
        {
          level: 13,
          move: 170,
          moveName: "Snowball Toss"
        },
        {
          level: 17,
          move: 2,
          moveName: "Body Slammer"
        },
        {
          level: 21,
          move: 163,
          moveName: "Mirror Curse"
        },
        {
          level: 25,
          move: 187,
          moveName: "Frostbite Mark"
        },
        {
          level: 29,
          move: 173,
          moveName: "Freeze Mist"
        },
        {
          level: 34,
          move: 166,
          moveName: "Eternal Rest"
        },
        {
          level: 39,
          move: 191,
          moveName: "Glacial Epoch"
        },
        {
          level: 44,
          move: 159,
          moveName: "Hex Sigil"
        },
        {
          level: 50,
          move: 184,
          moveName: "Polar Vortex"
        },
        {
          level: 57,
          move: 152,
          moveName: "Shadow Sneakline"
        }
      ],
      sprite: {
        plan: "bird",
        primary: "#d94f70",
        secondary: "#ffd0dc",
        accent: "#631a2e",
        shinyPrimary: "#ffd0dc",
        shinySecondary: "#d94f70",
        shinyAccent: "#ffffff",
        markings: ["mottled", "star-mark"],
        eyes: "spiral",
        tail: "ribbon",
        ears: "fins",
        scale: 1.31,
        horns: 2,
        wings: true,
        patternNote: "The pattern shifts a little each evolution."
      },
      cry: [0, 7, 0, 12, 11, 9],
      dex: "Umbrwing, the Umbral Owl. It has wings that make no sound at all. A watchful species most often found around summit and forest habitats.",
      behavior: "In the wild, Umbrwing is watchful. It marks its territory near summit edges and answers a trainer's whistle with a rumble.",
      diet: "night moths and frost berries",
      temperament: "watchful",
      fieldGuide: {
        tracks: "round prints, about 10 cm across, often beside summit paths.",
        call: "A falling call, loudest at dusk.",
        season: "Most active in summer; numbers dip in winter.",
        trainerTips: [
          "Lower its HP before throwing a BossBall.",
          "Status such as sleep sharply raises catch odds.",
          "Its ghost typing shapes which moves to bring.",
          "Feed it Bossberries to raise friendship."
        ]
      },
      shinyRate: 256
    },
    {
      id: 67,
      name: "Hollow",
      genus: "Hollow Statue",
      types: ["ghost"],
      stage: 1,
      chain: 23,
      evolvesFrom: null,
      evolution: {
        to: 68,
        method: "level",
        item: null,
        level: 18
      },
      baseStats: {
        hp: 60,
        atk: 50,
        def: 59,
        spa: 43,
        spd: 56,
        spe: 34
      },
      catchRate: 190,
      baseXp: 67,
      growth: "slow",
      rarity: "uncommon",
      habitats: ["cave", "volcano"],
      abilities: ["cursed-body", "rock-head"],
      heightM: 0.47,
      weightKg: 16.5,
      genderRatio: 0.875,
      baseFriendship: 70,
      eggGroups: ["grass", "fairy"],
      trainingYield: {
        spd: 1
      },
      learnset: [
        {
          level: 1,
          move: 12,
          moveName: "Boomerang Toss"
        },
        {
          level: 1,
          move: 150,
          moveName: "Grave Chill"
        },
        {
          level: 5,
          move: 10,
          moveName: "Focus Breath"
        },
        {
          level: 9,
          move: 11,
          moveName: "Trip Wire"
        },
        {
          level: 13,
          move: 3,
          moveName: "Echo Shout"
        },
        {
          level: 17,
          move: 4,
          moveName: "Swift Kick"
        },
        {
          level: 21,
          move: 164,
          moveName: "Astral Projection"
        },
        {
          level: 25,
          move: 5,
          moveName: "Headlong Rush"
        },
        {
          level: 29,
          move: 165,
          moveName: "Void Gaze"
        },
        {
          level: 34,
          move: 157,
          moveName: "Umbral Grasp"
        },
        {
          level: 39,
          move: 149,
          moveName: "Soul Drain"
        },
        {
          level: 44,
          move: 166,
          moveName: "Eternal Rest"
        },
        {
          level: 50,
          move: 158,
          moveName: "Spirit Lantern"
        },
        {
          level: 57,
          move: 151,
          moveName: "Will-o-Wispet"
        }
      ],
      sprite: {
        plan: "golem",
        primary: "#1e9e8a",
        secondary: "#c0fff2",
        accent: "#0a4a40",
        shinyPrimary: "#c0fff2",
        shinySecondary: "#1e9e8a",
        shinyAccent: "#ffffff",
        markings: ["chevron", "chevron"],
        eyes: "gentle",
        tail: "fin",
        ears: "fins",
        scale: 0.75,
        horns: 0,
        wings: false,
        patternNote: "Wild ones rub their markings against Bossberry trees."
      },
      cry: [2, 9, 4, 12],
      dex: "Hollow, the Hollow Statue. It has an empty chest that echoes with old bells. A solemn species most often found around cave and volcano habitats.",
      behavior: "In the wild, Hollow is solemn. It marks its territory near cave edges and answers a trainer's whistle with a chime.",
      diet: "graveyard moss and cold ash",
      temperament: "solemn",
      fieldGuide: {
        tracks: "clawed prints, about 4 cm across, often beside cave paths.",
        call: "A two-note call, loudest at midday.",
        season: "Most active in autumn; numbers dip in spring.",
        trainerTips: [
          "Lower its HP before throwing a BossBall.",
          "Status such as sleep sharply raises catch odds.",
          "Its ghost typing shapes which moves to bring.",
          "Feed it Bossberries to raise friendship."
        ]
      },
      shinyRate: 256
    },
    {
      id: 68,
      name: "Hollowin",
      genus: "Hollow Statue",
      types: ["ghost", "rock"],
      stage: 2,
      chain: 23,
      evolvesFrom: 67,
      evolution: {
        to: 69,
        method: "level",
        item: null,
        level: 34
      },
      baseStats: {
        hp: 84,
        atk: 77,
        def: 85,
        spa: 68,
        spd: 71,
        spe: 50
      },
      catchRate: 120,
      baseXp: 147,
      growth: "slow",
      rarity: "rare",
      habitats: ["cave", "volcano"],
      abilities: ["cursed-body", "rock-head"],
      heightM: 1.23,
      weightKg: 41.9,
      genderRatio: 0.875,
      baseFriendship: 50,
      eggGroups: ["grass", "fairy"],
      trainingYield: {
        spd: 2
      },
      learnset: [
        {
          level: 1,
          move: 12,
          moveName: "Boomerang Toss"
        },
        {
          level: 1,
          move: 138,
          moveName: "Canyon Echo"
        },
        {
          level: 5,
          move: 121,
          moveName: "Pebble Toss"
        },
        {
          level: 9,
          move: 1,
          moveName: "Quick Jab"
        },
        {
          level: 13,
          move: 131,
          moveName: "Obsidian Blade"
        },
        {
          level: 17,
          move: 124,
          moveName: "Sand Veil"
        },
        {
          level: 21,
          move: 5,
          moveName: "Headlong Rush"
        },
        {
          level: 25,
          move: 165,
          moveName: "Void Gaze"
        },
        {
          level: 29,
          move: 142,
          moveName: "Continental Drift"
        },
        {
          level: 34,
          move: 158,
          moveName: "Spirit Lantern"
        },
        {
          level: 39,
          move: 135,
          moveName: "Slate Shield"
        },
        {
          level: 44,
          move: 151,
          moveName: "Will-o-Wispet"
        },
        {
          level: 50,
          move: 128,
          moveName: "Granite Guard"
        },
        {
          level: 57,
          move: 8,
          moveName: "Sneak Tap"
        }
      ],
      sprite: {
        plan: "golem",
        primary: "#1e9e8a",
        secondary: "#c0fff2",
        accent: "#0a4a40",
        shinyPrimary: "#c0fff2",
        shinySecondary: "#1e9e8a",
        shinyAccent: "#ffffff",
        markings: ["mottled", "mottled"],
        eyes: "spiral",
        tail: "spike",
        ears: "tufts",
        scale: 1.03,
        horns: 1,
        wings: false,
        patternNote: "The pattern shifts a little each evolution."
      },
      cry: [9, 5, 2, 2, 7],
      dex: "Hollowin, the Hollow Statue. It has an empty chest that echoes with old bells. A solemn species most often found around cave and volcano habitats.",
      behavior: "In the wild, Hollowin is solemn. It marks its territory near cave edges and answers a trainer's whistle with a chime.",
      diet: "graveyard moss and cold ash",
      temperament: "solemn",
      fieldGuide: {
        tracks: "clawed prints, about 7 cm across, often beside cave paths.",
        call: "A two-note call, loudest at midday.",
        season: "Most active in autumn; numbers dip in spring.",
        trainerTips: [
          "Lower its HP before throwing a BossBall.",
          "Status such as sleep sharply raises catch odds.",
          "Its ghost typing shapes which moves to bring.",
          "Feed it Bossberries to raise friendship."
        ]
      },
      shinyRate: 256
    },
    {
      id: 69,
      name: "Holloward",
      genus: "Hollow Statue",
      types: ["ghost", "rock"],
      stage: 3,
      chain: 23,
      evolvesFrom: 68,
      evolution: null,
      baseStats: {
        hp: 108,
        atk: 94,
        def: 101,
        spa: 84,
        spd: 96,
        spe: 64
      },
      catchRate: 60,
      baseXp: 241,
      growth: "slow",
      rarity: "rare",
      habitats: ["cave", "volcano"],
      abilities: ["cursed-body", "rock-head"],
      heightM: 1.66,
      weightKg: 52.0,
      genderRatio: 0.875,
      baseFriendship: 35,
      eggGroups: ["grass", "fairy"],
      trainingYield: {
        spd: 3
      },
      learnset: [
        {
          level: 1,
          move: 138,
          moveName: "Canyon Echo"
        },
        {
          level: 1,
          move: 168,
          moveName: "Soul Requiem"
        },
        {
          level: 5,
          move: 1,
          moveName: "Quick Jab"
        },
        {
          level: 9,
          move: 161,
          moveName: "Gloom Cloud"
        },
        {
          level: 13,
          move: 154,
          moveName: "Haunted Echo"
        },
        {
          level: 17,
          move: 131,
          moveName: "Obsidian Blade"
        },
        {
          level: 21,
          move: 147,
          moveName: "Curse Mark"
        },
        {
          level: 25,
          move: 11,
          moveName: "Trip Wire"
        },
        {
          level: 29,
          move: 124,
          moveName: "Sand Veil"
        },
        {
          level: 34,
          move: 4,
          moveName: "Swift Kick"
        },
        {
          level: 39,
          move: 141,
          moveName: "Ancient Rune"
        },
        {
          level: 44,
          move: 134,
          moveName: "Gem Cannon"
        },
        {
          level: 50,
          move: 127,
          moveName: "Landslide Rush"
        },
        {
          level: 57,
          move: 8,
          moveName: "Sneak Tap"
        }
      ],
      sprite: {
        plan: "golem",
        primary: "#1e9e8a",
        secondary: "#c0fff2",
        accent: "#0a4a40",
        shinyPrimary: "#c0fff2",
        shinySecondary: "#1e9e8a",
        shinyAccent: "#ffffff",
        markings: ["spots", "spots"],
        eyes: "round",
        tail: "club",
        ears: "none",
        scale: 1.31,
        horns: 2,
        wings: false,
        patternNote: "Its markings darken before rain."
      },
      cry: [4, 9, 0, 12, 11, 0],
      dex: "Holloward, the Hollow Statue. It has an empty chest that echoes with old bells. A solemn species most often found around cave and volcano habitats.",
      behavior: "In the wild, Holloward is solemn. It marks its territory near cave edges and answers a trainer's whistle with a chime.",
      diet: "graveyard moss and cold ash",
      temperament: "solemn",
      fieldGuide: {
        tracks: "clawed prints, about 10 cm across, often beside cave paths.",
        call: "A two-note call, loudest at midday.",
        season: "Most active in autumn; numbers dip in spring.",
        trainerTips: [
          "Lower its HP before throwing a BossBall.",
          "Status such as sleep sharply raises catch odds.",
          "Its ghost typing shapes which moves to bring.",
          "Feed it Bossberries to raise friendship."
        ]
      },
      shinyRate: 256
    },
    {
      id: 70,
      name: "Wraithlet",
      genus: "Wraith Serpent",
      types: ["ghost"],
      stage: 1,
      chain: 24,
      evolvesFrom: null,
      evolution: {
        to: 71,
        method: "level",
        item: null,
        level: 19
      },
      baseStats: {
        hp: 49,
        atk: 70,
        def: 50,
        spa: 43,
        spd: 52,
        spe: 56
      },
      catchRate: 190,
      baseXp: 68,
      growth: "medium-slow",
      rarity: "rare",
      habitats: ["cave", "lake"],
      abilities: ["insomnia", "dragon-heart"],
      heightM: 0.4,
      weightKg: 11.8,
      genderRatio: 0.25,
      baseFriendship: 70,
      eggGroups: ["mineral", "amorphous"],
      trainingYield: {
        spe: 1
      },
      learnset: [
        {
          level: 1,
          move: 6,
          moveName: "Guard Stance"
        },
        {
          level: 1,
          move: 12,
          moveName: "Boomerang Toss"
        },
        {
          level: 5,
          move: 153,
          moveName: "Ectoplasm Blob"
        },
        {
          level: 9,
          move: 145,
          moveName: "Shade Tap"
        },
        {
          level: 13,
          move: 146,
          moveName: "Phantom Veil"
        },
        {
          level: 17,
          move: 5,
          moveName: "Headlong Rush"
        },
        {
          level: 21,
          move: 166,
          moveName: "Eternal Rest"
        },
        {
          level: 25,
          move: 158,
          moveName: "Spirit Lantern"
        },
        {
          level: 29,
          move: 7,
          moveName: "Cheer Rally"
        },
        {
          level: 34,
          move: 167,
          moveName: "Phantom Orchestra"
        },
        {
          level: 39,
          move: 159,
          moveName: "Hex Sigil"
        },
        {
          level: 44,
          move: 151,
          moveName: "Will-o-Wispet"
        },
        {
          level: 50,
          move: 160,
          moveName: "Vanish Step"
        },
        {
          level: 57,
          move: 152,
          moveName: "Shadow Sneakline"
        }
      ],
      sprite: {
        plan: "serpent",
        primary: "#e88a1e",
        secondary: "#ffe8c0",
        accent: "#6e3d08",
        shinyPrimary: "#ffe8c0",
        shinySecondary: "#e88a1e",
        shinyAccent: "#ffffff",
        markings: ["mottled", "stripes"],
        eyes: "spiral",
        tail: "curl",
        ears: "none",
        scale: 0.75,
        horns: 0,
        wings: false,
        patternNote: "The pattern shifts a little each evolution."
      },
      cry: [5, 11, 5, 4],
      dex: "Wraithlet, the Wraith Serpent. It has a translucent spine like a string of moons. A aloof species most often found around cave and lake habitats.",
      behavior: "In the wild, Wraithlet is aloof. It marks its territory near cave edges and answers a trainer's whistle with a growl.",
      diet: "mist, eels and moonlit water",
      temperament: "aloof",
      fieldGuide: {
        tracks: "webbed prints, about 4 cm across, often beside cave paths.",
        call: "A buzzing call, loudest at midnight.",
        season: "Most active in winter; numbers dip in summer.",
        trainerTips: [
          "Lower its HP before throwing a BossBall.",
          "Status such as sleep sharply raises catch odds.",
          "Its ghost typing shapes which moves to bring.",
          "Feed it Bossberries to raise friendship."
        ]
      },
      shinyRate: 256
    },
    {
      id: 71,
      name: "Wraithlin",
      genus: "Wraith Serpent",
      types: ["ghost", "dragon"],
      stage: 2,
      chain: 24,
      evolvesFrom: 70,
      evolution: {
        to: 72,
        method: "item",
        item: "dragon-stone",
        level: null
      },
      baseStats: {
        hp: 70,
        atk: 90,
        def: 70,
        spa: 63,
        spd: 69,
        spe: 84
      },
      catchRate: 120,
      baseXp: 148,
      growth: "medium-slow",
      rarity: "common",
      habitats: ["cave", "lake"],
      abilities: ["insomnia", "dragon-heart"],
      heightM: 1.16,
      weightKg: 27.7,
      genderRatio: 0.25,
      baseFriendship: 50,
      eggGroups: ["mineral", "amorphous"],
      trainingYield: {
        spe: 2
      },
      learnset: [
        {
          level: 1,
          move: 216,
          moveName: "Final Wyrm"
        },
        {
          level: 1,
          move: 198,
          moveName: "Meteor Drake"
        },
        {
          level: 5,
          move: 209,
          moveName: "Starfall Drake"
        },
        {
          level: 9,
          move: 153,
          moveName: "Ectoplasm Blob"
        },
        {
          level: 13,
          move: 202,
          moveName: "Celestial Scale"
        },
        {
          level: 17,
          move: 146,
          moveName: "Phantom Veil"
        },
        {
          level: 21,
          move: 10,
          moveName: "Focus Breath"
        },
        {
          level: 25,
          move: 3,
          moveName: "Echo Shout"
        },
        {
          level: 29,
          move: 212,
          moveName: "World Serpent"
        },
        {
          level: 34,
          move: 205,
          moveName: "Void Dragon"
        },
        {
          level: 39,
          move: 149,
          moveName: "Soul Drain"
        },
        {
          level: 44,
          move: 7,
          moveName: "Cheer Rally"
        },
        {
          level: 50,
          move: 167,
          moveName: "Phantom Orchestra"
        },
        {
          level: 57,
          move: 160,
          moveName: "Vanish Step"
        }
      ],
      sprite: {
        plan: "serpent",
        primary: "#e88a1e",
        secondary: "#ffe8c0",
        accent: "#6e3d08",
        shinyPrimary: "#ffe8c0",
        shinySecondary: "#e88a1e",
        shinyAccent: "#ffffff",
        markings: ["spots", "belly-patch"],
        eyes: "round",
        tail: "ribbon",
        ears: "crystal",
        scale: 1.03,
        horns: 1,
        wings: false,
        patternNote: "Its markings darken before rain."
      },
      cry: [5, 11, 9, 4, 9],
      dex: "Wraithlin, the Wraith Serpent. It has a translucent spine like a string of moons. A aloof species most often found around cave and lake habitats.",
      behavior: "In the wild, Wraithlin is aloof. It marks its territory near cave edges and answers a trainer's whistle with a growl.",
      diet: "mist, eels and moonlit water",
      temperament: "aloof",
      fieldGuide: {
        tracks: "webbed prints, about 7 cm across, often beside cave paths.",
        call: "A buzzing call, loudest at midnight.",
        season: "Most active in winter; numbers dip in summer.",
        trainerTips: [
          "Lower its HP before throwing a BossBall.",
          "Status such as sleep sharply raises catch odds.",
          "Its ghost typing shapes which moves to bring.",
          "Feed it Bossberries to raise friendship."
        ]
      },
      shinyRate: 256
    },
    {
      id: 72,
      name: "Wraithlord",
      genus: "Wraith Serpent",
      types: ["ghost", "dragon"],
      stage: 3,
      chain: 24,
      evolvesFrom: 71,
      evolution: null,
      baseStats: {
        hp: 84,
        atk: 116,
        def: 79,
        spa: 83,
        spd: 79,
        spe: 104
      },
      catchRate: 60,
      baseXp: 242,
      growth: "medium-slow",
      rarity: "very-rare",
      habitats: ["cave", "lake"],
      abilities: ["insomnia", "dragon-heart"],
      heightM: 1.83,
      weightKg: 64.8,
      genderRatio: 0.25,
      baseFriendship: 35,
      eggGroups: ["mineral", "amorphous"],
      trainingYield: {
        spe: 3
      },
      learnset: [
        {
          level: 1,
          move: 156,
          moveName: "Poltergeist Toss"
        },
        {
          level: 1,
          move: 6,
          moveName: "Guard Stance"
        },
        {
          level: 5,
          move: 201,
          moveName: "Obsidian Fang"
        },
        {
          level: 9,
          move: 145,
          moveName: "Shade Tap"
        },
        {
          level: 13,
          move: 10,
          moveName: "Focus Breath"
        },
        {
          level: 17,
          move: 194,
          moveName: "Dragon Breathlet"
        },
        {
          level: 21,
          move: 3,
          moveName: "Echo Shout"
        },
        {
          level: 25,
          move: 163,
          moveName: "Mirror Curse"
        },
        {
          level: 29,
          move: 212,
          moveName: "World Serpent"
        },
        {
          level: 34,
          move: 205,
          moveName: "Void Dragon"
        },
        {
          level: 39,
          move: 149,
          moveName: "Soul Drain"
        },
        {
          level: 44,
          move: 215,
          moveName: "Dragon God Slam"
        },
        {
          level: 50,
          move: 208,
          moveName: "Eternal Wyrm"
        },
        {
          level: 57,
          move: 152,
          moveName: "Shadow Sneakline"
        }
      ],
      sprite: {
        plan: "serpent",
        primary: "#e88a1e",
        secondary: "#ffe8c0",
        accent: "#6e3d08",
        shinyPrimary: "#ffe8c0",
        shinySecondary: "#e88a1e",
        shinyAccent: "#ffffff",
        markings: ["stripes", "face-mask"],
        eyes: "sharp",
        tail: "none",
        ears: "pointed",
        scale: 1.31,
        horns: 2,
        wings: false,
        patternNote: "Trainers read its mood from its markings."
      },
      cry: [12, 0, 9, 7, 2, 0],
      dex: "Wraithlord, the Wraith Serpent. It has a translucent spine like a string of moons. A aloof species most often found around cave and lake habitats.",
      behavior: "In the wild, Wraithlord is aloof. It marks its territory near cave edges and answers a trainer's whistle with a growl.",
      diet: "mist, eels and moonlit water",
      temperament: "aloof",
      fieldGuide: {
        tracks: "webbed prints, about 10 cm across, often beside cave paths.",
        call: "A buzzing call, loudest at midnight.",
        season: "Most active in winter; numbers dip in summer.",
        trainerTips: [
          "Lower its HP before throwing a BossBall.",
          "Status such as sleep sharply raises catch odds.",
          "Its ghost typing shapes which moves to bring.",
          "Feed it Bossberries to raise friendship."
        ]
      },
      shinyRate: 256
    },
    {
      id: 73,
      name: "Frost",
      genus: "Frost Fox",
      types: ["ice"],
      stage: 1,
      chain: 25,
      evolvesFrom: null,
      evolution: {
        to: 74,
        method: "level",
        item: null,
        level: 20
      },
      baseStats: {
        hp: 52,
        atk: 59,
        def: 57,
        spa: 51,
        spd: 56,
        spe: 52
      },
      catchRate: 190,
      baseXp: 69,
      growth: "fast",
      rarity: "common",
      habitats: ["summit", "forest"],
      abilities: ["ice-body", "snow-cloak"],
      heightM: 0.46,
      weightKg: 12.2,
      genderRatio: 0.0,
      baseFriendship: 70,
      eggGroups: ["flying", "field"],
      trainingYield: {
        hp: 1
      },
      learnset: [
        {
          level: 1,
          move: 186,
          moveName: "Iceberg Ram"
        },
        {
          level: 1,
          move: 192,
          moveName: "Absolute Zero"
        },
        {
          level: 5,
          move: 1,
          moveName: "Quick Jab"
        },
        {
          level: 9,
          move: 185,
          moveName: "Sleet Storm"
        },
        {
          level: 13,
          move: 177,
          moveName: "Blizzard Howl"
        },
        {
          level: 17,
          move: 178,
          moveName: "Ice Sculpture"
        },
        {
          level: 21,
          move: 170,
          moveName: "Snowball Toss"
        },
        {
          level: 25,
          move: 179,
          moveName: "Frozen Lake"
        },
        {
          level: 29,
          move: 171,
          moveName: "Glacier Slide"
        },
        {
          level: 34,
          move: 172,
          moveName: "Hail Barrage"
        },
        {
          level: 39,
          move: 7,
          moveName: "Cheer Rally"
        },
        {
          level: 44,
          move: 191,
          moveName: "Glacial Epoch"
        },
        {
          level: 50,
          move: 8,
          moveName: "Sneak Tap"
        },
        {
          level: 57,
          move: 184,
          moveName: "Polar Vortex"
        }
      ],
      sprite: {
        plan: "quadruped",
        primary: "#e8641e",
        secondary: "#ffd23f",
        accent: "#7a2d0e",
        shinyPrimary: "#ffd23f",
        shinySecondary: "#e8641e",
        shinyAccent: "#ffffff",
        markings: ["spots", "tail-tip"],
        eyes: "round",
        tail: "spike",
        ears: "pointed",
        scale: 0.75,
        horns: 0,
        wings: false,
        patternNote: "Its markings darken before rain."
      },
      cry: [12, 7, 9, 7],
      dex: "Frost, the Frost Fox. It has breath that crystallises into tiny snowflakes. A playful species most often found around summit and forest habitats.",
      behavior: "In the wild, Frost is playful. It marks its territory near summit edges and answers a trainer's whistle with a trill.",
      diet: "frozen berries and pine sap",
      temperament: "playful",
      fieldGuide: {
        tracks: "hoof-like prints, about 4 cm across, often beside summit paths.",
        call: "A bell-like call, loudest at dawn.",
        season: "Most active in spring; numbers dip in autumn.",
        trainerTips: [
          "Lower its HP before throwing a BossBall.",
          "Status such as sleep sharply raises catch odds.",
          "Its ice typing shapes which moves to bring.",
          "Feed it Bossberries to raise friendship."
        ]
      },
      shinyRate: 256
    },
    {
      id: 74,
      name: "Frostail",
      genus: "Frost Fox",
      types: ["ice"],
      stage: 2,
      chain: 25,
      evolvesFrom: 73,
      evolution: {
        to: 75,
        method: "level",
        item: null,
        level: 36
      },
      baseStats: {
        hp: 70,
        atk: 76,
        def: 74,
        spa: 74,
        spd: 72,
        spe: 76
      },
      catchRate: 120,
      baseXp: 149,
      growth: "fast",
      rarity: "uncommon",
      habitats: ["summit", "forest"],
      abilities: ["ice-body", "snow-cloak"],
      heightM: 1.23,
      weightKg: 37.7,
      genderRatio: 0.0,
      baseFriendship: 50,
      eggGroups: ["flying", "field"],
      trainingYield: {
        hp: 2
      },
      learnset: [
        {
          level: 1,
          move: 174,
          moveName: "Icicle Spearlet"
        },
        {
          level: 1,
          move: 180,
          moveName: "Rime Guard"
        },
        {
          level: 5,
          move: 10,
          moveName: "Focus Breath"
        },
        {
          level: 9,
          move: 2,
          moveName: "Body Slammer"
        },
        {
          level: 13,
          move: 11,
          moveName: "Trip Wire"
        },
        {
          level: 17,
          move: 3,
          moveName: "Echo Shout"
        },
        {
          level: 21,
          move: 187,
          moveName: "Frostbite Mark"
        },
        {
          level: 25,
          move: 4,
          moveName: "Swift Kick"
        },
        {
          level: 29,
          move: 188,
          moveName: "Subzero Pulse"
        },
        {
          level: 34,
          move: 189,
          moveName: "Aurora Cannon"
        },
        {
          level: 39,
          move: 181,
          moveName: "Avalanche Song"
        },
        {
          level: 44,
          move: 173,
          moveName: "Freeze Mist"
        },
        {
          level: 50,
          move: 182,
          moveName: "Crystal Freeze"
        },
        {
          level: 57,
          move: 175,
          moveName: "Aurora Veil"
        }
      ],
      sprite: {
        plan: "quadruped",
        primary: "#e8641e",
        secondary: "#ffd23f",
        accent: "#7a2d0e",
        shinyPrimary: "#ffd23f",
        shinySecondary: "#e8641e",
        shinyAccent: "#ffffff",
        markings: ["stripes", "ear-tips"],
        eyes: "sharp",
        tail: "club",
        ears: "round",
        scale: 1.03,
        horns: 1,
        wings: false,
        patternNote: "Trainers read its mood from its markings."
      },
      cry: [0, 2, 12, 11, 9],
      dex: "Frostail, the Frost Fox. It has breath that crystallises into tiny snowflakes. A playful species most often found around summit and forest habitats.",
      behavior: "In the wild, Frostail is playful. It marks its territory near summit edges and answers a trainer's whistle with a trill.",
      diet: "frozen berries and pine sap",
      temperament: "playful",
      fieldGuide: {
        tracks: "hoof-like prints, about 7 cm across, often beside summit paths.",
        call: "A bell-like call, loudest at dawn.",
        season: "Most active in spring; numbers dip in autumn.",
        trainerTips: [
          "Lower its HP before throwing a BossBall.",
          "Status such as sleep sharply raises catch odds.",
          "Its ice typing shapes which moves to bring.",
          "Feed it Bossberries to raise friendship."
        ]
      },
      shinyRate: 256
    },
    {
      id: 75,
      name: "Frosmane",
      genus: "Frost Fox",
      types: ["ice"],
      stage: 3,
      chain: 25,
      evolvesFrom: 74,
      evolution: null,
      baseStats: {
        hp: 99,
        atk: 99,
        def: 99,
        spa: 89,
        spd: 94,
        spe: 96
      },
      catchRate: 60,
      baseXp: 243,
      growth: "fast",
      rarity: "uncommon",
      habitats: ["summit", "forest"],
      abilities: ["ice-body", "snow-cloak"],
      heightM: 1.5,
      weightKg: 64.6,
      genderRatio: 0.0,
      baseFriendship: 35,
      eggGroups: ["flying", "field"],
      trainingYield: {
        hp: 3
      },
      learnset: [
        {
          level: 1,
          move: 192,
          moveName: "Absolute Zero"
        },
        {
          level: 1,
          move: 6,
          moveName: "Guard Stance"
        },
        {
          level: 5,
          move: 185,
          moveName: "Sleet Storm"
        },
        {
          level: 9,
          move: 177,
          moveName: "Blizzard Howl"
        },
        {
          level: 13,
          move: 169,
          moveName: "Frost Nip"
        },
        {
          level: 17,
          move: 178,
          moveName: "Ice Sculpture"
        },
        {
          level: 21,
          move: 170,
          moveName: "Snowball Toss"
        },
        {
          level: 25,
          move: 5,
          moveName: "Headlong Rush"
        },
        {
          level: 29,
          move: 190,
          moveName: "Eternal Winter"
        },
        {
          level: 34,
          move: 7,
          moveName: "Cheer Rally"
        },
        {
          level: 39,
          move: 191,
          moveName: "Glacial Epoch"
        },
        {
          level: 44,
          move: 183,
          moveName: "Winter Waltz"
        },
        {
          level: 50,
          move: 184,
          moveName: "Polar Vortex"
        },
        {
          level: 57,
          move: 176,
          moveName: "Permafrost"
        }
      ],
      sprite: {
        plan: "quadruped",
        primary: "#e8641e",
        secondary: "#ffd23f",
        accent: "#7a2d0e",
        shinyPrimary: "#ffd23f",
        shinySecondary: "#e8641e",
        shinyAccent: "#ffffff",
        markings: ["belly-patch", "back-saddle"],
        eyes: "sleepy",
        tail: "fork",
        ears: "horns",
        scale: 1.31,
        horns: 2,
        wings: false,
        patternNote: "No two individuals share the exact pattern."
      },
      cry: [7, 11, 0, 11, 4, 9],
      dex: "Frosmane, the Frost Fox. It has breath that crystallises into tiny snowflakes. A playful species most often found around summit and forest habitats.",
      behavior: "In the wild, Frosmane is playful. It marks its territory near summit edges and answers a trainer's whistle with a trill.",
      diet: "frozen berries and pine sap",
      temperament: "playful",
      fieldGuide: {
        tracks: "hoof-like prints, about 10 cm across, often beside summit paths.",
        call: "A bell-like call, loudest at dawn.",
        season: "Most active in spring; numbers dip in autumn.",
        trainerTips: [
          "Lower its HP before throwing a BossBall.",
          "Status such as sleep sharply raises catch odds.",
          "Its ice typing shapes which moves to bring.",
          "Feed it Bossberries to raise friendship."
        ]
      },
      shinyRate: 256
    },
    {
      id: 76,
      name: "Glacier",
      genus: "Glacier Whale",
      types: ["ice"],
      stage: 1,
      chain: 26,
      evolvesFrom: null,
      evolution: {
        to: 77,
        method: "level",
        item: null,
        level: 16
      },
      baseStats: {
        hp: 63,
        atk: 41,
        def: 66,
        spa: 45,
        spd: 60,
        spe: 34
      },
      catchRate: 190,
      baseXp: 70,
      growth: "medium",
      rarity: "uncommon",
      habitats: ["lake", "beach"],
      abilities: ["snow-cloak", "water-veil"],
      heightM: 0.69,
      weightKg: 19.5,
      genderRatio: 0.5,
      baseFriendship: 70,
      eggGroups: ["field", "monster"],
      trainingYield: {
        atk: 1
      },
      learnset: [
        {
          level: 1,
          move: 180,
          moveName: "Rime Guard"
        },
        {
          level: 1,
          move: 186,
          moveName: "Iceberg Ram"
        },
        {
          level: 5,
          move: 9,
          moveName: "Double Slapstick"
        },
        {
          level: 9,
          move: 1,
          moveName: "Quick Jab"
        },
        {
          level: 13,
          move: 10,
          moveName: "Focus Breath"
        },
        {
          level: 17,
          move: 2,
          moveName: "Body Slammer"
        },
        {
          level: 21,
          move: 3,
          moveName: "Echo Shout"
        },
        {
          level: 25,
          move: 187,
          moveName: "Frostbite Mark"
        },
        {
          level: 29,
          move: 179,
          moveName: "Frozen Lake"
        },
        {
          level: 34,
          move: 188,
          moveName: "Subzero Pulse"
        },
        {
          level: 39,
          move: 172,
          moveName: "Hail Barrage"
        },
        {
          level: 44,
          move: 181,
          moveName: "Avalanche Song"
        },
        {
          level: 50,
          move: 173,
          moveName: "Freeze Mist"
        },
        {
          level: 57,
          move: 8,
          moveName: "Sneak Tap"
        }
      ],
      sprite: {
        plan: "fish",
        primary: "#2e7fd9",
        secondary: "#bfe8ff",
        accent: "#123a63",
        shinyPrimary: "#bfe8ff",
        shinySecondary: "#2e7fd9",
        shinyAccent: "#ffffff",
        markings: ["stripes", "freckles"],
        eyes: "sharp",
        tail: "ribbon",
        ears: "horns",
        scale: 0.75,
        horns: 0,
        wings: false,
        patternNote: "Trainers read its mood from its markings."
      },
      cry: [12, 4, 2, 11],
      dex: "Glacier, the Glacier Whale. It has an iceberg back where seabirds nest. A serene species most often found around lake and beach habitats.",
      behavior: "In the wild, Glacier is serene. It marks its territory near lake edges and answers a trainer's whistle with a chirp.",
      diet: "krill and cold plankton",
      temperament: "serene",
      fieldGuide: {
        tracks: "three-toed prints, about 4 cm across, often beside lake paths.",
        call: "A rising call, loudest at dusk.",
        season: "Most active in summer; numbers dip in winter.",
        trainerTips: [
          "Lower its HP before throwing a BossBall.",
          "Status such as sleep sharply raises catch odds.",
          "Its ice typing shapes which moves to bring.",
          "Feed it Bossberries to raise friendship."
        ]
      },
      shinyRate: 256
    },
    {
      id: 77,
      name: "Glacierin",
      genus: "Glacier Whale",
      types: ["ice", "water"],
      stage: 2,
      chain: 26,
      evolvesFrom: 76,
      evolution: {
        to: 78,
        method: "level",
        item: null,
        level: 32
      },
      baseStats: {
        hp: 91,
        atk: 66,
        def: 96,
        spa: 60,
        spd: 92,
        spe: 43
      },
      catchRate: 120,
      baseXp: 150,
      growth: "medium",
      rarity: "rare",
      habitats: ["lake", "beach"],
      abilities: ["snow-cloak", "water-veil"],
      heightM: 1.19,
      weightKg: 43.0,
      genderRatio: 0.5,
      baseFriendship: 50,
      eggGroups: ["field", "monster"],
      trainingYield: {
        atk: 2
      },
      learnset: [
        {
          level: 1,
          move: 174,
          moveName: "Icicle Spearlet"
        },
        {
          level: 1,
          move: 72,
          moveName: "Leviathan Call"
        },
        {
          level: 5,
          move: 65,
          moveName: "River Song"
        },
        {
          level: 9,
          move: 177,
          moveName: "Blizzard Howl"
        },
        {
          level: 13,
          move: 58,
          moveName: "Droplet Barrage"
        },
        {
          level: 17,
          move: 170,
          moveName: "Snowball Toss"
        },
        {
          level: 21,
          move: 11,
          moveName: "Trip Wire"
        },
        {
          level: 25,
          move: 51,
          moveName: "Whirlpool Spin"
        },
        {
          level: 29,
          move: 4,
          moveName: "Swift Kick"
        },
        {
          level: 34,
          move: 188,
          moveName: "Subzero Pulse"
        },
        {
          level: 39,
          move: 181,
          moveName: "Avalanche Song"
        },
        {
          level: 44,
          move: 7,
          moveName: "Cheer Rally"
        },
        {
          level: 50,
          move: 191,
          moveName: "Glacial Epoch"
        },
        {
          level: 57,
          move: 184,
          moveName: "Polar Vortex"
        }
      ],
      sprite: {
        plan: "fish",
        primary: "#2e7fd9",
        secondary: "#bfe8ff",
        accent: "#123a63",
        shinyPrimary: "#bfe8ff",
        shinySecondary: "#2e7fd9",
        shinyAccent: "#ffffff",
        markings: ["belly-patch", "ring-bands"],
        eyes: "sleepy",
        tail: "none",
        ears: "antlers",
        scale: 1.03,
        horns: 1,
        wings: false,
        patternNote: "No two individuals share the exact pattern."
      },
      cry: [12, 2, 7, 12, 11],
      dex: "Glacierin, the Glacier Whale. It has an iceberg back where seabirds nest. A serene species most often found around lake and beach habitats.",
      behavior: "In the wild, Glacierin is serene. It marks its territory near lake edges and answers a trainer's whistle with a chirp.",
      diet: "krill and cold plankton",
      temperament: "serene",
      fieldGuide: {
        tracks: "three-toed prints, about 7 cm across, often beside lake paths.",
        call: "A rising call, loudest at dusk.",
        season: "Most active in summer; numbers dip in winter.",
        trainerTips: [
          "Lower its HP before throwing a BossBall.",
          "Status such as sleep sharply raises catch odds.",
          "Its ice typing shapes which moves to bring.",
          "Feed it Bossberries to raise friendship."
        ]
      },
      shinyRate: 256
    },
    {
      id: 78,
      name: "Glacieron",
      genus: "Glacier Whale",
      types: ["ice", "water"],
      stage: 3,
      chain: 26,
      evolvesFrom: 77,
      evolution: null,
      baseStats: {
        hp: 123,
        atk: 83,
        def: 129,
        spa: 70,
        spd: 104,
        spe: 53
      },
      catchRate: 60,
      baseXp: 244,
      growth: "medium",
      rarity: "rare",
      habitats: ["lake", "beach"],
      abilities: ["snow-cloak", "water-veil"],
      heightM: 1.67,
      weightKg: 47.8,
      genderRatio: 0.5,
      baseFriendship: 35,
      eggGroups: ["field", "monster"],
      trainingYield: {
        atk: 3
      },
      learnset: [
        {
          level: 1,
          move: 54,
          moveName: "Rain Dancelet"
        },
        {
          level: 1,
          move: 180,
          moveName: "Rime Guard"
        },
        {
          level: 5,
          move: 177,
          moveName: "Blizzard Howl"
        },
        {
          level: 9,
          move: 170,
          moveName: "Snowball Toss"
        },
        {
          level: 13,
          move: 10,
          moveName: "Focus Breath"
        },
        {
          level: 17,
          move: 50,
          moveName: "Tide Slap"
        },
        {
          level: 21,
          move: 3,
          moveName: "Echo Shout"
        },
        {
          level: 25,
          move: 187,
          moveName: "Frostbite Mark"
        },
        {
          level: 29,
          move: 68,
          moveName: "Hydro Spiral"
        },
        {
          level: 34,
          move: 61,
          moveName: "Brine Splash"
        },
        {
          level: 39,
          move: 173,
          moveName: "Freeze Mist"
        },
        {
          level: 44,
          move: 7,
          moveName: "Cheer Rally"
        },
        {
          level: 50,
          move: 191,
          moveName: "Glacial Epoch"
        },
        {
          level: 57,
          move: 184,
          moveName: "Polar Vortex"
        }
      ],
      sprite: {
        plan: "fish",
        primary: "#2e7fd9",
        secondary: "#bfe8ff",
        accent: "#123a63",
        shinyPrimary: "#bfe8ff",
        shinySecondary: "#2e7fd9",
        shinyAccent: "#ffffff",
        markings: ["face-mask", "star-mark"],
        eyes: "star",
        tail: "orb",
        ears: "fins",
        scale: 1.31,
        horns: 2,
        wings: false,
        patternNote: "Its pattern glows faintly after a BossBall catch."
      },
      cry: [4, 12, 9, 11, 7, 12],
      dex: "Glacieron, the Glacier Whale. It has an iceberg back where seabirds nest. A serene species most often found around lake and beach habitats.",
      behavior: "In the wild, Glacieron is serene. It marks its territory near lake edges and answers a trainer's whistle with a chirp.",
      diet: "krill and cold plankton",
      temperament: "serene",
      fieldGuide: {
        tracks: "three-toed prints, about 10 cm across, often beside lake paths.",
        call: "A rising call, loudest at dusk.",
        season: "Most active in summer; numbers dip in winter.",
        trainerTips: [
          "Lower its HP before throwing a BossBall.",
          "Status such as sleep sharply raises catch odds.",
          "Its ice typing shapes which moves to bring.",
          "Feed it Bossberries to raise friendship."
        ]
      },
      shinyRate: 256
    },
    {
      id: 79,
      name: "Hailin",
      genus: "Hailstorm Bird",
      types: ["ice"],
      stage: 1,
      chain: 27,
      evolvesFrom: null,
      evolution: {
        to: 80,
        method: "level",
        item: null,
        level: 17
      },
      baseStats: {
        hp: 53,
        atk: 58,
        def: 43,
        spa: 57,
        spd: 45,
        spe: 80
      },
      catchRate: 190,
      baseXp: 71,
      growth: "slow",
      rarity: "rare",
      habitats: ["summit", "grassland"],
      abilities: ["thick-fat", "static-coat"],
      heightM: 0.67,
      weightKg: 19.7,
      genderRatio: 0.5,
      baseFriendship: 70,
      eggGroups: ["water", "dragon"],
      trainingYield: {
        def: 1
      },
      learnset: [
        {
          level: 1,
          move: 12,
          moveName: "Boomerang Toss"
        },
        {
          level: 1,
          move: 174,
          moveName: "Icicle Spearlet"
        },
        {
          level: 5,
          move: 10,
          moveName: "Focus Breath"
        },
        {
          level: 9,
          move: 11,
          moveName: "Trip Wire"
        },
        {
          level: 13,
          move: 3,
          moveName: "Echo Shout"
        },
        {
          level: 17,
          move: 4,
          moveName: "Swift Kick"
        },
        {
          level: 21,
          move: 188,
          moveName: "Subzero Pulse"
        },
        {
          level: 25,
          move: 5,
          moveName: "Headlong Rush"
        },
        {
          level: 29,
          move: 189,
          moveName: "Aurora Cannon"
        },
        {
          level: 34,
          move: 181,
          moveName: "Avalanche Song"
        },
        {
          level: 39,
          move: 173,
          moveName: "Freeze Mist"
        },
        {
          level: 44,
          move: 190,
          moveName: "Eternal Winter"
        },
        {
          level: 50,
          move: 182,
          moveName: "Crystal Freeze"
        },
        {
          level: 57,
          move: 175,
          moveName: "Aurora Veil"
        }
      ],
      sprite: {
        plan: "bird",
        primary: "#3fae4a",
        secondary: "#d8f7a0",
        accent: "#14532d",
        shinyPrimary: "#d8f7a0",
        shinySecondary: "#3fae4a",
        shinyAccent: "#ffffff",
        markings: ["belly-patch", "chevron"],
        eyes: "sleepy",
        tail: "club",
        ears: "fins",
        scale: 0.75,
        horns: 0,
        wings: true,
        patternNote: "No two individuals share the exact pattern."
      },
      cry: [5, 12, 5, 11],
      dex: "Hailin, the Hailstorm Bird. It has feathers rimed with conductive frost. A fierce species most often found around summit and grassland habitats.",
      behavior: "In the wild, Hailin is fierce. It marks its territory near summit edges and answers a trainer's whistle with a rumble.",
      diet: "hailstones and storm-charged seeds",
      temperament: "fierce",
      fieldGuide: {
        tracks: "round prints, about 4 cm across, often beside summit paths.",
        call: "A falling call, loudest at midday.",
        season: "Most active in autumn; numbers dip in spring.",
        trainerTips: [
          "Lower its HP before throwing a BossBall.",
          "Status such as sleep sharply raises catch odds.",
          "Its ice typing shapes which moves to bring.",
          "Feed it Bossberries to raise friendship."
        ]
      },
      shinyRate: 256
    },
    {
      id: 80,
      name: "Hailstorm",
      genus: "Hailstorm Bird",
      types: ["ice", "electric"],
      stage: 2,
      chain: 27,
      evolvesFrom: 79,
      evolution: {
        to: 81,
        method: "level",
        item: null,
        level: 33
      },
      baseStats: {
        hp: 63,
        atk: 73,
        def: 60,
        spa: 79,
        spd: 64,
        spe: 120
      },
      catchRate: 120,
      baseXp: 151,
      growth: "slow",
      rarity: "common",
      habitats: ["summit", "grassland"],
      abilities: ["thick-fat", "static-coat"],
      heightM: 1.11,
      weightKg: 30.9,
      genderRatio: 0.5,
      baseFriendship: 50,
      eggGroups: ["water", "dragon"],
      trainingYield: {
        def: 2
      },
      learnset: [
        {
          level: 1,
          move: 108,
          moveName: "Short Circuit"
        },
        {
          level: 1,
          move: 186,
          moveName: "Iceberg Ram"
        },
        {
          level: 5,
          move: 169,
          moveName: "Frost Nip"
        },
        {
          level: 9,
          move: 9,
          moveName: "Double Slapstick"
        },
        {
          level: 13,
          move: 97,
          moveName: "Spark Nip"
        },
        {
          level: 17,
          move: 2,
          moveName: "Body Slammer"
        },
        {
          level: 21,
          move: 115,
          moveName: "Grid Surge"
        },
        {
          level: 25,
          move: 179,
          moveName: "Frozen Lake"
        },
        {
          level: 29,
          move: 172,
          moveName: "Hail Barrage"
        },
        {
          level: 34,
          move: 101,
          moveName: "Charge Up"
        },
        {
          level: 39,
          move: 190,
          moveName: "Eternal Winter"
        },
        {
          level: 44,
          move: 183,
          moveName: "Winter Waltz"
        },
        {
          level: 50,
          move: 176,
          moveName: "Permafrost"
        },
        {
          level: 57,
          move: 104,
          moveName: "Circuit Breaker"
        }
      ],
      sprite: {
        plan: "bird",
        primary: "#3fae4a",
        secondary: "#d8f7a0",
        accent: "#14532d",
        shinyPrimary: "#d8f7a0",
        shinySecondary: "#3fae4a",
        shinyAccent: "#ffffff",
        markings: ["face-mask", "mottled"],
        eyes: "star",
        tail: "fork",
        ears: "tufts",
        scale: 1.03,
        horns: 1,
        wings: true,
        patternNote: "Its pattern glows faintly after a BossBall catch."
      },
      cry: [7, 11, 7, 9, 7],
      dex: "Hailstorm, the Hailstorm Bird. It has feathers rimed with conductive frost. A fierce species most often found around summit and grassland habitats.",
      behavior: "In the wild, Hailstorm is fierce. It marks its territory near summit edges and answers a trainer's whistle with a rumble.",
      diet: "hailstones and storm-charged seeds",
      temperament: "fierce",
      fieldGuide: {
        tracks: "round prints, about 7 cm across, often beside summit paths.",
        call: "A falling call, loudest at midday.",
        season: "Most active in autumn; numbers dip in spring.",
        trainerTips: [
          "Lower its HP before throwing a BossBall.",
          "Status such as sleep sharply raises catch odds.",
          "Its ice typing shapes which moves to bring.",
          "Feed it Bossberries to raise friendship."
        ]
      },
      shinyRate: 256
    },
    {
      id: 81,
      name: "Haillord",
      genus: "Hailstorm Bird",
      types: ["ice", "electric"],
      stage: 3,
      chain: 27,
      evolvesFrom: 80,
      evolution: null,
      baseStats: {
        hp: 89,
        atk: 99,
        def: 74,
        spa: 93,
        spd: 83,
        spe: 139
      },
      catchRate: 60,
      baseXp: 245,
      growth: "slow",
      rarity: "very-rare",
      habitats: ["summit", "grassland"],
      abilities: ["thick-fat", "static-coat"],
      heightM: 1.83,
      weightKg: 58.8,
      genderRatio: 0.5,
      baseFriendship: 35,
      eggGroups: ["water", "dragon"],
      trainingYield: {
        def: 3
      },
      learnset: [
        {
          level: 1,
          move: 186,
          moveName: "Iceberg Ram"
        },
        {
          level: 1,
          move: 12,
          moveName: "Boomerang Toss"
        },
        {
          level: 5,
          move: 97,
          moveName: "Spark Nip"
        },
        {
          level: 9,
          move: 179,
          moveName: "Frozen Lake"
        },
        {
          level: 13,
          move: 107,
          moveName: "Galvanic Kick"
        },
        {
          level: 17,
          move: 172,
          moveName: "Hail Barrage"
        },
        {
          level: 21,
          move: 100,
          moveName: "Arc Lightning"
        },
        {
          level: 25,
          move: 5,
          moveName: "Headlong Rush"
        },
        {
          level: 29,
          move: 189,
          moveName: "Aurora Cannon"
        },
        {
          level: 34,
          move: 118,
          moveName: "Gigavolt Arc"
        },
        {
          level: 39,
          move: 182,
          moveName: "Crystal Freeze"
        },
        {
          level: 44,
          move: 111,
          moveName: "Lightning Rod"
        },
        {
          level: 50,
          move: 175,
          moveName: "Aurora Veil"
        },
        {
          level: 57,
          move: 104,
          moveName: "Circuit Breaker"
        }
      ],
      sprite: {
        plan: "bird",
        primary: "#3fae4a",
        secondary: "#d8f7a0",
        accent: "#14532d",
        shinyPrimary: "#d8f7a0",
        shinySecondary: "#3fae4a",
        shinyAccent: "#ffffff",
        markings: ["tail-tip", "spots"],
        eyes: "dot",
        tail: "flame",
        ears: "none",
        scale: 1.31,
        horns: 2,
        wings: true,
        patternNote: "Wild ones rub their markings against Bossberry trees."
      },
      cry: [5, 11, 12, 0, 2, 9],
      dex: "Haillord, the Hailstorm Bird. It has feathers rimed with conductive frost. A fierce species most often found around summit and grassland habitats.",
      behavior: "In the wild, Haillord is fierce. It marks its territory near summit edges and answers a trainer's whistle with a rumble.",
      diet: "hailstones and storm-charged seeds",
      temperament: "fierce",
      fieldGuide: {
        tracks: "round prints, about 10 cm across, often beside summit paths.",
        call: "A falling call, loudest at midday.",
        season: "Most active in autumn; numbers dip in spring.",
        trainerTips: [
          "Lower its HP before throwing a BossBall.",
          "Status such as sleep sharply raises catch odds.",
          "Its ice typing shapes which moves to bring.",
          "Feed it Bossberries to raise friendship."
        ]
      },
      shinyRate: 256
    },
    {
      id: 82,
      name: "Aurora",
      genus: "Aurora Spirit",
      types: ["ice"],
      stage: 1,
      chain: 28,
      evolvesFrom: null,
      evolution: {
        to: 83,
        method: "level",
        item: null,
        level: 18
      },
      baseStats: {
        hp: 55,
        atk: 48,
        def: 47,
        spa: 69,
        spd: 53,
        spe: 62
      },
      catchRate: 190,
      baseXp: 72,
      growth: "medium-slow",
      rarity: "common",
      habitats: ["summit", "lake"],
      abilities: ["ice-body", "cursed-body"],
      heightM: 0.64,
      weightKg: 11.0,
      genderRatio: 0.875,
      baseFriendship: 70,
      eggGroups: ["grass", "fairy"],
      trainingYield: {
        spa: 1
      },
      learnset: [
        {
          level: 1,
          move: 6,
          moveName: "Guard Stance"
        },
        {
          level: 1,
          move: 12,
          moveName: "Boomerang Toss"
        },
        {
          level: 5,
          move: 177,
          moveName: "Blizzard Howl"
        },
        {
          level: 9,
          move: 169,
          moveName: "Frost Nip"
        },
        {
          level: 13,
          move: 170,
          moveName: "Snowball Toss"
        },
        {
          level: 17,
          move: 5,
          moveName: "Headlong Rush"
        },
        {
          level: 21,
          move: 190,
          moveName: "Eternal Winter"
        },
        {
          level: 25,
          move: 182,
          moveName: "Crystal Freeze"
        },
        {
          level: 29,
          move: 7,
          moveName: "Cheer Rally"
        },
        {
          level: 34,
          move: 191,
          moveName: "Glacial Epoch"
        },
        {
          level: 39,
          move: 183,
          moveName: "Winter Waltz"
        },
        {
          level: 44,
          move: 175,
          moveName: "Aurora Veil"
        },
        {
          level: 50,
          move: 184,
          moveName: "Polar Vortex"
        },
        {
          level: 57,
          move: 176,
          moveName: "Permafrost"
        }
      ],
      sprite: {
        plan: "wisp",
        primary: "#e8c51c",
        secondary: "#fff3a0",
        accent: "#7a5c00",
        shinyPrimary: "#fff3a0",
        shinySecondary: "#e8c51c",
        shinyAccent: "#ffffff",
        markings: ["face-mask", "stripes"],
        eyes: "star",
        tail: "none",
        ears: "none",
        scale: 0.75,
        horns: 0,
        wings: false,
        patternNote: "Its pattern glows faintly after a BossBall catch."
      },
      cry: [0, 0, 4, 11],
      dex: "Aurora, the Aurora Spirit. It has ribbons of polar light trailing from its head. A dreamy species most often found around summit and lake habitats.",
      behavior: "In the wild, Aurora is dreamy. It marks its territory near summit edges and answers a trainer's whistle with a chime.",
      diet: "aurora light and snowmelt",
      temperament: "dreamy",
      fieldGuide: {
        tracks: "clawed prints, about 4 cm across, often beside summit paths.",
        call: "A two-note call, loudest at midnight.",
        season: "Most active in winter; numbers dip in summer.",
        trainerTips: [
          "Lower its HP before throwing a BossBall.",
          "Status such as sleep sharply raises catch odds.",
          "Its ice typing shapes which moves to bring.",
          "Feed it Bossberries to raise friendship."
        ]
      },
      shinyRate: 256
    },
    {
      id: 83,
      name: "Aurorin",
      genus: "Aurora Spirit",
      types: ["ice", "ghost"],
      stage: 2,
      chain: 28,
      evolvesFrom: 82,
      evolution: {
        to: 84,
        method: "level",
        item: null,
        level: 34
      },
      baseStats: {
        hp: 73,
        atk: 56,
        def: 72,
        spa: 98,
        spd: 79,
        spe: 82
      },
      catchRate: 120,
      baseXp: 152,
      growth: "medium-slow",
      rarity: "uncommon",
      habitats: ["summit", "lake"],
      abilities: ["ice-body", "cursed-body"],
      heightM: 1.29,
      weightKg: 30.2,
      genderRatio: 0.875,
      baseFriendship: 50,
      eggGroups: ["grass", "fairy"],
      trainingYield: {
        spa: 2
      },
      learnset: [
        {
          level: 1,
          move: 192,
          moveName: "Absolute Zero"
        },
        {
          level: 1,
          move: 174,
          moveName: "Icicle Spearlet"
        },
        {
          level: 5,
          move: 185,
          moveName: "Sleet Storm"
        },
        {
          level: 9,
          move: 161,
          moveName: "Gloom Cloud"
        },
        {
          level: 13,
          move: 178,
          moveName: "Ice Sculpture"
        },
        {
          level: 17,
          move: 154,
          moveName: "Haunted Echo"
        },
        {
          level: 21,
          move: 11,
          moveName: "Trip Wire"
        },
        {
          level: 25,
          move: 147,
          moveName: "Curse Mark"
        },
        {
          level: 29,
          move: 4,
          moveName: "Swift Kick"
        },
        {
          level: 34,
          move: 188,
          moveName: "Subzero Pulse"
        },
        {
          level: 39,
          move: 165,
          moveName: "Void Gaze"
        },
        {
          level: 44,
          move: 181,
          moveName: "Avalanche Song"
        },
        {
          level: 50,
          move: 158,
          moveName: "Spirit Lantern"
        },
        {
          level: 57,
          move: 151,
          moveName: "Will-o-Wispet"
        }
      ],
      sprite: {
        plan: "wisp",
        primary: "#e8c51c",
        secondary: "#fff3a0",
        accent: "#7a5c00",
        shinyPrimary: "#fff3a0",
        shinySecondary: "#e8c51c",
        shinyAccent: "#ffffff",
        markings: ["tail-tip", "belly-patch"],
        eyes: "dot",
        tail: "orb",
        ears: "crystal",
        scale: 1.03,
        horns: 1,
        wings: false,
        patternNote: "Wild ones rub their markings against Bossberry trees."
      },
      cry: [5, 9, 5, 5, 5],
      dex: "Aurorin, the Aurora Spirit. It has ribbons of polar light trailing from its head. A dreamy species most often found around summit and lake habitats.",
      behavior: "In the wild, Aurorin is dreamy. It marks its territory near summit edges and answers a trainer's whistle with a chime.",
      diet: "aurora light and snowmelt",
      temperament: "dreamy",
      fieldGuide: {
        tracks: "clawed prints, about 7 cm across, often beside summit paths.",
        call: "A two-note call, loudest at midnight.",
        season: "Most active in winter; numbers dip in summer.",
        trainerTips: [
          "Lower its HP before throwing a BossBall.",
          "Status such as sleep sharply raises catch odds.",
          "Its ice typing shapes which moves to bring.",
          "Feed it Bossberries to raise friendship."
        ]
      },
      shinyRate: 256
    },
    {
      id: 84,
      name: "Auroreon",
      genus: "Aurora Spirit",
      types: ["ice", "ghost"],
      stage: 3,
      chain: 28,
      evolvesFrom: 83,
      evolution: null,
      baseStats: {
        hp: 83,
        atk: 72,
        def: 87,
        spa: 133,
        spd: 94,
        spe: 102
      },
      catchRate: 60,
      baseXp: 246,
      growth: "medium-slow",
      rarity: "uncommon",
      habitats: ["summit", "lake"],
      abilities: ["ice-body", "cursed-body"],
      heightM: 1.5,
      weightKg: 55.0,
      genderRatio: 0.875,
      baseFriendship: 35,
      eggGroups: ["grass", "fairy"],
      trainingYield: {
        spa: 3
      },
      learnset: [
        {
          level: 1,
          move: 168,
          moveName: "Soul Requiem"
        },
        {
          level: 1,
          move: 150,
          moveName: "Grave Chill"
        },
        {
          level: 5,
          move: 161,
          moveName: "Gloom Cloud"
        },
        {
          level: 9,
          move: 177,
          moveName: "Blizzard Howl"
        },
        {
          level: 13,
          move: 154,
          moveName: "Haunted Echo"
        },
        {
          level: 17,
          move: 170,
          moveName: "Snowball Toss"
        },
        {
          level: 21,
          move: 147,
          moveName: "Curse Mark"
        },
        {
          level: 25,
          move: 188,
          moveName: "Subzero Pulse"
        },
        {
          level: 29,
          move: 164,
          moveName: "Astral Projection"
        },
        {
          level: 34,
          move: 181,
          moveName: "Avalanche Song"
        },
        {
          level: 39,
          move: 157,
          moveName: "Umbral Grasp"
        },
        {
          level: 44,
          move: 7,
          moveName: "Cheer Rally"
        },
        {
          level: 50,
          move: 191,
          moveName: "Glacial Epoch"
        },
        {
          level: 57,
          move: 184,
          moveName: "Polar Vortex"
        }
      ],
      sprite: {
        plan: "wisp",
        primary: "#e8c51c",
        secondary: "#fff3a0",
        accent: "#7a5c00",
        shinyPrimary: "#fff3a0",
        shinySecondary: "#e8c51c",
        shinyAccent: "#ffffff",
        markings: ["ear-tips", "face-mask"],
        eyes: "angry",
        tail: "leaf",
        ears: "pointed",
        scale: 1.31,
        horns: 2,
        wings: false,
        patternNote: "The pattern shifts a little each evolution."
      },
      cry: [0, 9, 12, 0, 7, 12],
      dex: "Auroreon, the Aurora Spirit. It has ribbons of polar light trailing from its head. A dreamy species most often found around summit and lake habitats.",
      behavior: "In the wild, Auroreon is dreamy. It marks its territory near summit edges and answers a trainer's whistle with a chime.",
      diet: "aurora light and snowmelt",
      temperament: "dreamy",
      fieldGuide: {
        tracks: "clawed prints, about 10 cm across, often beside summit paths.",
        call: "A two-note call, loudest at midnight.",
        season: "Most active in winter; numbers dip in summer.",
        trainerTips: [
          "Lower its HP before throwing a BossBall.",
          "Status such as sleep sharply raises catch odds.",
          "Its ice typing shapes which moves to bring.",
          "Feed it Bossberries to raise friendship."
        ]
      },
      shinyRate: 256
    },
    {
      id: 85,
      name: "Draklet",
      genus: "Drake Whelp",
      types: ["dragon"],
      stage: 1,
      chain: 29,
      evolvesFrom: null,
      evolution: {
        to: 86,
        method: "level",
        item: null,
        level: 19
      },
      baseStats: {
        hp: 43,
        atk: 70,
        def: 47,
        spa: 43,
        spd: 51,
        spe: 51
      },
      catchRate: 190,
      baseXp: 73,
      growth: "fast",
      rarity: "uncommon",
      habitats: ["summit", "volcano"],
      abilities: ["multiscale", "shed-skin"],
      heightM: 0.52,
      weightKg: 13.2,
      genderRatio: 0.25,
      baseFriendship: 70,
      eggGroups: ["mineral", "amorphous"],
      trainingYield: {
        spd: 1
      },
      learnset: [
        {
          level: 1,
          move: 210,
          moveName: "Chaos Scale"
        },
        {
          level: 1,
          move: 216,
          moveName: "Final Wyrm"
        },
        {
          level: 5,
          move: 1,
          moveName: "Quick Jab"
        },
        {
          level: 9,
          move: 209,
          moveName: "Starfall Drake"
        },
        {
          level: 13,
          move: 201,
          moveName: "Obsidian Fang"
        },
        {
          level: 17,
          move: 202,
          moveName: "Celestial Scale"
        },
        {
          level: 21,
          move: 194,
          moveName: "Dragon Breathlet"
        },
        {
          level: 25,
          move: 203,
          moveName: "Rune Dragon"
        },
        {
          level: 29,
          move: 195,
          moveName: "Scale Shield"
        },
        {
          level: 34,
          move: 196,
          moveName: "Wyrm Coil"
        },
        {
          level: 39,
          move: 7,
          moveName: "Cheer Rally"
        },
        {
          level: 44,
          move: 215,
          moveName: "Dragon God Slam"
        },
        {
          level: 50,
          move: 8,
          moveName: "Sneak Tap"
        },
        {
          level: 57,
          move: 208,
          moveName: "Eternal Wyrm"
        }
      ],
      sprite: {
        plan: "winged",
        primary: "#9a7b4f",
        secondary: "#e8d8b0",
        accent: "#4a3520",
        shinyPrimary: "#e8d8b0",
        shinySecondary: "#9a7b4f",
        shinyAccent: "#ffffff",
        markings: ["tail-tip", "tail-tip"],
        eyes: "dot",
        tail: "fork",
        ears: "pointed",
        scale: 0.75,
        horns: 0,
        wings: true,
        patternNote: "Wild ones rub their markings against Bossberry trees."
      },
      cry: [5, 7, 12, 4],
      dex: "Draklet, the Drake Whelp. It has horns that grow a ring for every year survived. A ambitious species most often found around summit and volcano habitats.",
      behavior: "In the wild, Draklet is ambitious. It marks its territory near summit edges and answers a trainer's whistle with a growl.",
      diet: "mountain goats cheese and ember fruit",
      temperament: "ambitious",
      fieldGuide: {
        tracks: "webbed prints, about 4 cm across, often beside summit paths.",
        call: "A buzzing call, loudest at dawn.",
        season: "Most active in spring; numbers dip in autumn.",
        trainerTips: [
          "Lower its HP before throwing a BossBall.",
          "Status such as sleep sharply raises catch odds.",
          "Its dragon typing shapes which moves to bring.",
          "Feed it Bossberries to raise friendship."
        ]
      },
      shinyRate: 256
    },
    {
      id: 86,
      name: "Drakon",
      genus: "Drake Whelp",
      types: ["dragon"],
      stage: 2,
      chain: 29,
      evolvesFrom: 85,
      evolution: {
        to: 87,
        method: "item",
        item: "frost-stone",
        level: null
      },
      baseStats: {
        hp: 65,
        atk: 90,
        def: 69,
        spa: 63,
        spd: 68,
        spe: 86
      },
      catchRate: 120,
      baseXp: 153,
      growth: "fast",
      rarity: "rare",
      habitats: ["summit", "volcano"],
      abilities: ["multiscale", "shed-skin"],
      heightM: 1.29,
      weightKg: 29.0,
      genderRatio: 0.25,
      baseFriendship: 50,
      eggGroups: ["mineral", "amorphous"],
      trainingYield: {
        spd: 2
      },
      learnset: [
        {
          level: 1,
          move: 198,
          moveName: "Meteor Drake"
        },
        {
          level: 1,
          move: 204,
          moveName: "Storm Wyrm"
        },
        {
          level: 5,
          move: 10,
          moveName: "Focus Breath"
        },
        {
          level: 9,
          move: 2,
          moveName: "Body Slammer"
        },
        {
          level: 13,
          move: 11,
          moveName: "Trip Wire"
        },
        {
          level: 17,
          move: 3,
          moveName: "Echo Shout"
        },
        {
          level: 21,
          move: 211,
          moveName: "Dragon Emperor"
        },
        {
          level: 25,
          move: 4,
          moveName: "Swift Kick"
        },
        {
          level: 29,
          move: 212,
          moveName: "World Serpent"
        },
        {
          level: 34,
          move: 213,
          moveName: "Astral Dragon"
        },
        {
          level: 39,
          move: 205,
          moveName: "Void Dragon"
        },
        {
          level: 44,
          move: 197,
          moveName: "Ancient Roar"
        },
        {
          level: 50,
          move: 206,
          moveName: "Primal Roar"
        },
        {
          level: 57,
          move: 199,
          moveName: "Sky Serpent"
        }
      ],
      sprite: {
        plan: "winged",
        primary: "#9a7b4f",
        secondary: "#e8d8b0",
        accent: "#4a3520",
        shinyPrimary: "#e8d8b0",
        shinySecondary: "#9a7b4f",
        shinyAccent: "#ffffff",
        markings: ["ear-tips", "ear-tips"],
        eyes: "angry",
        tail: "flame",
        ears: "round",
        scale: 1.03,
        horns: 1,
        wings: true,
        patternNote: "The pattern shifts a little each evolution."
      },
      cry: [4, 2, 5, 7, 5],
      dex: "Drakon, the Drake Whelp. It has horns that grow a ring for every year survived. A ambitious species most often found around summit and volcano habitats.",
      behavior: "In the wild, Drakon is ambitious. It marks its territory near summit edges and answers a trainer's whistle with a growl.",
      diet: "mountain goats cheese and ember fruit",
      temperament: "ambitious",
      fieldGuide: {
        tracks: "webbed prints, about 7 cm across, often beside summit paths.",
        call: "A buzzing call, loudest at dawn.",
        season: "Most active in spring; numbers dip in autumn.",
        trainerTips: [
          "Lower its HP before throwing a BossBall.",
          "Status such as sleep sharply raises catch odds.",
          "Its dragon typing shapes which moves to bring.",
          "Feed it Bossberries to raise friendship."
        ]
      },
      shinyRate: 256
    },
    {
      id: 87,
      name: "Drakaris",
      genus: "Drake Whelp",
      types: ["dragon"],
      stage: 3,
      chain: 29,
      evolvesFrom: 86,
      evolution: null,
      baseStats: {
        hp: 86,
        atk: 108,
        def: 88,
        spa: 84,
        spd: 78,
        spe: 105
      },
      catchRate: 60,
      baseXp: 247,
      growth: "fast",
      rarity: "rare",
      habitats: ["summit", "volcano"],
      abilities: ["multiscale", "shed-skin"],
      heightM: 1.79,
      weightKg: 59.1,
      genderRatio: 0.25,
      baseFriendship: 35,
      eggGroups: ["mineral", "amorphous"],
      trainingYield: {
        spd: 3
      },
      learnset: [
        {
          level: 1,
          move: 216,
          moveName: "Final Wyrm"
        },
        {
          level: 1,
          move: 6,
          moveName: "Guard Stance"
        },
        {
          level: 5,
          move: 209,
          moveName: "Starfall Drake"
        },
        {
          level: 9,
          move: 201,
          moveName: "Obsidian Fang"
        },
        {
          level: 13,
          move: 193,
          moveName: "Drake Claw"
        },
        {
          level: 17,
          move: 202,
          moveName: "Celestial Scale"
        },
        {
          level: 21,
          move: 194,
          moveName: "Dragon Breathlet"
        },
        {
          level: 25,
          move: 5,
          moveName: "Headlong Rush"
        },
        {
          level: 29,
          move: 214,
          moveName: "Primordial Breath"
        },
        {
          level: 34,
          move: 7,
          moveName: "Cheer Rally"
        },
        {
          level: 39,
          move: 215,
          moveName: "Dragon God Slam"
        },
        {
          level: 44,
          move: 207,
          moveName: "Dragon Meteor"
        },
        {
          level: 50,
          move: 208,
          moveName: "Eternal Wyrm"
        },
        {
          level: 57,
          move: 200,
          moveName: "Dragon Dancelet"
        }
      ],
      sprite: {
        plan: "winged",
        primary: "#9a7b4f",
        secondary: "#e8d8b0",
        accent: "#4a3520",
        shinyPrimary: "#e8d8b0",
        shinySecondary: "#9a7b4f",
        shinyAccent: "#ffffff",
        markings: ["back-saddle", "back-saddle"],
        eyes: "gentle",
        tail: "fin",
        ears: "horns",
        scale: 1.31,
        horns: 2,
        wings: true,
        patternNote: "Its markings darken before rain."
      },
      cry: [0, 0, 2, 11, 9, 4],
      dex: "Drakaris, the Drake Whelp. It has horns that grow a ring for every year survived. A ambitious species most often found around summit and volcano habitats.",
      behavior: "In the wild, Drakaris is ambitious. It marks its territory near summit edges and answers a trainer's whistle with a growl.",
      diet: "mountain goats cheese and ember fruit",
      temperament: "ambitious",
      fieldGuide: {
        tracks: "webbed prints, about 10 cm across, often beside summit paths.",
        call: "A buzzing call, loudest at dawn.",
        season: "Most active in spring; numbers dip in autumn.",
        trainerTips: [
          "Lower its HP before throwing a BossBall.",
          "Status such as sleep sharply raises catch odds.",
          "Its dragon typing shapes which moves to bring.",
          "Feed it Bossberries to raise friendship."
        ]
      },
      shinyRate: 256
    },
    {
      id: 88,
      name: "Serpin",
      genus: "River Serpent",
      types: ["dragon"],
      stage: 1,
      chain: 30,
      evolvesFrom: null,
      evolution: {
        to: 89,
        method: "level",
        item: null,
        level: 20
      },
      baseStats: {
        hp: 44,
        atk: 36,
        def: 39,
        spa: 74,
        spd: 51,
        spe: 55
      },
      catchRate: 190,
      baseXp: 74,
      growth: "medium",
      rarity: "rare",
      habitats: ["lake", "beach"],
      abilities: ["shed-skin", "tide-call"],
      heightM: 0.43,
      weightKg: 9.8,
      genderRatio: 0.0,
      baseFriendship: 70,
      eggGroups: ["flying", "field"],
      trainingYield: {
        spe: 1
      },
      learnset: [
        {
          level: 1,
          move: 204,
          moveName: "Storm Wyrm"
        },
        {
          level: 1,
          move: 210,
          moveName: "Chaos Scale"
        },
        {
          level: 5,
          move: 9,
          moveName: "Double Slapstick"
        },
        {
          level: 9,
          move: 1,
          moveName: "Quick Jab"
        },
        {
          level: 13,
          move: 10,
          moveName: "Focus Breath"
        },
        {
          level: 17,
          move: 2,
          moveName: "Body Slammer"
        },
        {
          level: 21,
          move: 3,
          moveName: "Echo Shout"
        },
        {
          level: 25,
          move: 211,
          moveName: "Dragon Emperor"
        },
        {
          level: 29,
          move: 203,
          moveName: "Rune Dragon"
        },
        {
          level: 34,
          move: 212,
          moveName: "World Serpent"
        },
        {
          level: 39,
          move: 196,
          moveName: "Wyrm Coil"
        },
        {
          level: 44,
          move: 205,
          moveName: "Void Dragon"
        },
        {
          level: 50,
          move: 197,
          moveName: "Ancient Roar"
        },
        {
          level: 57,
          move: 8,
          moveName: "Sneak Tap"
        }
      ],
      sprite: {
        plan: "serpent",
        primary: "#6b4fa1",
        secondary: "#d8c8ff",
        accent: "#2a1a4a",
        shinyPrimary: "#d8c8ff",
        shinySecondary: "#6b4fa1",
        shinyAccent: "#ffffff",
        markings: ["ear-tips", "freckles"],
        eyes: "angry",
        tail: "orb",
        ears: "horns",
        scale: 0.75,
        horns: 0,
        wings: false,
        patternNote: "The pattern shifts a little each evolution."
      },
      cry: [4, 2, 12, 9],
      dex: "Serpin, the River Serpent. It has pearl whiskers that sense distant rain. A wise species most often found around lake and beach habitats.",
      behavior: "In the wild, Serpin is wise. It marks its territory near lake edges and answers a trainer's whistle with a trill.",
      diet: "river fish and lotus seeds",
      temperament: "wise",
      fieldGuide: {
        tracks: "hoof-like prints, about 4 cm across, often beside lake paths.",
        call: "A bell-like call, loudest at dusk.",
        season: "Most active in summer; numbers dip in winter.",
        trainerTips: [
          "Lower its HP before throwing a BossBall.",
          "Status such as sleep sharply raises catch odds.",
          "Its dragon typing shapes which moves to bring.",
          "Feed it Bossberries to raise friendship."
        ]
      },
      shinyRate: 256
    },
    {
      id: 89,
      name: "Serpent",
      genus: "River Serpent",
      types: ["dragon", "water"],
      stage: 2,
      chain: 30,
      evolvesFrom: 88,
      evolution: {
        to: 90,
        method: "level",
        item: null,
        level: 36
      },
      baseStats: {
        hp: 66,
        atk: 54,
        def: 66,
        spa: 102,
        spd: 77,
        spe: 70
      },
      catchRate: 120,
      baseXp: 154,
      growth: "medium",
      rarity: "common",
      habitats: ["lake", "beach"],
      abilities: ["shed-skin", "tide-call"],
      heightM: 1.23,
      weightKg: 41.2,
      genderRatio: 0.0,
      baseFriendship: 50,
      eggGroups: ["flying", "field"],
      trainingYield: {
        spe: 2
      },
      learnset: [
        {
          level: 1,
          move: 66,
          moveName: "Undertow Pull"
        },
        {
          level: 1,
          move: 216,
          moveName: "Final Wyrm"
        },
        {
          level: 5,
          move: 1,
          moveName: "Quick Jab"
        },
        {
          level: 9,
          move: 209,
          moveName: "Starfall Drake"
        },
        {
          level: 13,
          move: 202,
          moveName: "Celestial Scale"
        },
        {
          level: 17,
          move: 59,
          moveName: "Geyser Burst"
        },
        {
          level: 21,
          move: 195,
          moveName: "Scale Shield"
        },
        {
          level: 25,
          move: 11,
          moveName: "Trip Wire"
        },
        {
          level: 29,
          move: 52,
          moveName: "Mist Veil"
        },
        {
          level: 34,
          move: 4,
          moveName: "Swift Kick"
        },
        {
          level: 39,
          move: 69,
          moveName: "Lagoon Lullaby"
        },
        {
          level: 44,
          move: 62,
          moveName: "Aqua Ribbon"
        },
        {
          level: 50,
          move: 55,
          moveName: "Foam Shield"
        },
        {
          level: 57,
          move: 8,
          moveName: "Sneak Tap"
        }
      ],
      sprite: {
        plan: "serpent",
        primary: "#6b4fa1",
        secondary: "#d8c8ff",
        accent: "#2a1a4a",
        shinyPrimary: "#d8c8ff",
        shinySecondary: "#6b4fa1",
        shinyAccent: "#ffffff",
        markings: ["back-saddle", "ring-bands"],
        eyes: "gentle",
        tail: "leaf",
        ears: "antlers",
        scale: 1.03,
        horns: 1,
        wings: false,
        patternNote: "Its markings darken before rain."
      },
      cry: [2, 7, 4, 12, 7],
      dex: "Serpent, the River Serpent. It has pearl whiskers that sense distant rain. A wise species most often found around lake and beach habitats.",
      behavior: "In the wild, Serpent is wise. It marks its territory near lake edges and answers a trainer's whistle with a trill.",
      diet: "river fish and lotus seeds",
      temperament: "wise",
      fieldGuide: {
        tracks: "hoof-like prints, about 7 cm across, often beside lake paths.",
        call: "A bell-like call, loudest at dusk.",
        season: "Most active in summer; numbers dip in winter.",
        trainerTips: [
          "Lower its HP before throwing a BossBall.",
          "Status such as sleep sharply raises catch odds.",
          "Its dragon typing shapes which moves to bring.",
          "Feed it Bossberries to raise friendship."
        ]
      },
      shinyRate: 256
    },
    {
      id: 90,
      name: "Serpentis",
      genus: "River Serpent",
      types: ["dragon", "water"],
      stage: 3,
      chain: 30,
      evolvesFrom: 89,
      evolution: null,
      baseStats: {
        hp: 81,
        atk: 68,
        def: 79,
        spa: 119,
        spd: 92,
        spe: 90
      },
      catchRate: 60,
      baseXp: 248,
      growth: "medium",
      rarity: "very-rare",
      habitats: ["lake", "beach"],
      abilities: ["shed-skin", "tide-call"],
      heightM: 1.67,
      weightKg: 64.3,
      genderRatio: 0.0,
      baseFriendship: 35,
      eggGroups: ["flying", "field"],
      trainingYield: {
        spe: 3
      },
      learnset: [
        {
          level: 1,
          move: 198,
          moveName: "Meteor Drake"
        },
        {
          level: 1,
          move: 72,
          moveName: "Leviathan Call"
        },
        {
          level: 5,
          move: 65,
          moveName: "River Song"
        },
        {
          level: 9,
          move: 58,
          moveName: "Droplet Barrage"
        },
        {
          level: 13,
          move: 194,
          moveName: "Dragon Breathlet"
        },
        {
          level: 17,
          move: 11,
          moveName: "Trip Wire"
        },
        {
          level: 21,
          move: 51,
          moveName: "Whirlpool Spin"
        },
        {
          level: 25,
          move: 4,
          moveName: "Swift Kick"
        },
        {
          level: 29,
          move: 212,
          moveName: "World Serpent"
        },
        {
          level: 34,
          move: 69,
          moveName: "Lagoon Lullaby"
        },
        {
          level: 39,
          move: 205,
          moveName: "Void Dragon"
        },
        {
          level: 44,
          move: 62,
          moveName: "Aqua Ribbon"
        },
        {
          level: 50,
          move: 55,
          moveName: "Foam Shield"
        },
        {
          level: 57,
          move: 7,
          moveName: "Cheer Rally"
        }
      ],
      sprite: {
        plan: "serpent",
        primary: "#6b4fa1",
        secondary: "#d8c8ff",
        accent: "#2a1a4a",
        shinyPrimary: "#d8c8ff",
        shinySecondary: "#6b4fa1",
        shinyAccent: "#ffffff",
        markings: ["freckles", "star-mark"],
        eyes: "spiral",
        tail: "curl",
        ears: "fins",
        scale: 1.31,
        horns: 2,
        wings: false,
        patternNote: "Trainers read its mood from its markings."
      },
      cry: [2, 7, 11, 11, 7, 9],
      dex: "Serpentis, the River Serpent. It has pearl whiskers that sense distant rain. A wise species most often found around lake and beach habitats.",
      behavior: "In the wild, Serpentis is wise. It marks its territory near lake edges and answers a trainer's whistle with a trill.",
      diet: "river fish and lotus seeds",
      temperament: "wise",
      fieldGuide: {
        tracks: "hoof-like prints, about 10 cm across, often beside lake paths.",
        call: "A bell-like call, loudest at dusk.",
        season: "Most active in summer; numbers dip in winter.",
        trainerTips: [
          "Lower its HP before throwing a BossBall.",
          "Status such as sleep sharply raises catch odds.",
          "Its dragon typing shapes which moves to bring.",
          "Feed it Bossberries to raise friendship."
        ]
      },
      shinyRate: 256
    },
    {
      id: 91,
      name: "Thornlet",
      genus: "Thorn Dragon",
      types: ["dragon"],
      stage: 1,
      chain: 31,
      evolvesFrom: null,
      evolution: {
        to: 92,
        method: "level",
        item: null,
        level: 16
      },
      baseStats: {
        hp: 61,
        atk: 60,
        def: 52,
        spa: 40,
        spd: 61,
        spe: 43
      },
      catchRate: 190,
      baseXp: 75,
      growth: "slow",
      rarity: "common",
      habitats: ["forest", "grassland"],
      abilities: ["dragon-heart", "leaf-guard"],
      heightM: 0.67,
      weightKg: 19.5,
      genderRatio: 0.5,
      baseFriendship: 70,
      eggGroups: ["field", "monster"],
      trainingYield: {
        hp: 1
      },
      learnset: [
        {
          level: 1,
          move: 12,
          moveName: "Boomerang Toss"
        },
        {
          level: 1,
          move: 198,
          moveName: "Meteor Drake"
        },
        {
          level: 5,
          move: 10,
          moveName: "Focus Breath"
        },
        {
          level: 9,
          move: 11,
          moveName: "Trip Wire"
        },
        {
          level: 13,
          move: 3,
          moveName: "Echo Shout"
        },
        {
          level: 17,
          move: 4,
          moveName: "Swift Kick"
        },
        {
          level: 21,
          move: 212,
          moveName: "World Serpent"
        },
        {
          level: 25,
          move: 5,
          moveName: "Headlong Rush"
        },
        {
          level: 29,
          move: 213,
          moveName: "Astral Dragon"
        },
        {
          level: 34,
          move: 205,
          moveName: "Void Dragon"
        },
        {
          level: 39,
          move: 197,
          moveName: "Ancient Roar"
        },
        {
          level: 44,
          move: 214,
          moveName: "Primordial Breath"
        },
        {
          level: 50,
          move: 206,
          moveName: "Primal Roar"
        },
        {
          level: 57,
          move: 199,
          moveName: "Sky Serpent"
        }
      ],
      sprite: {
        plan: "quadruped",
        primary: "#7fd4e8",
        secondary: "#ffffff",
        accent: "#1e5a6e",
        shinyPrimary: "#ffffff",
        shinySecondary: "#7fd4e8",
        shinyAccent: "#ffffff",
        markings: ["back-saddle", "chevron"],
        eyes: "gentle",
        tail: "flame",
        ears: "fins",
        scale: 0.75,
        horns: 0,
        wings: false,
        patternNote: "Its markings darken before rain."
      },
      cry: [9, 12, 11, 2],
      dex: "Thornlet, the Thorn Dragon. It has a crest of living thorns that flowers in spring. A protective species most often found around forest and grassland habitats.",
      behavior: "In the wild, Thornlet is protective. It marks its territory near forest edges and answers a trainer's whistle with a chirp.",
      diet: "orchard fruit and spring leaves",
      temperament: "protective",
      fieldGuide: {
        tracks: "three-toed prints, about 4 cm across, often beside forest paths.",
        call: "A rising call, loudest at midday.",
        season: "Most active in autumn; numbers dip in spring.",
        trainerTips: [
          "Lower its HP before throwing a BossBall.",
          "Status such as sleep sharply raises catch odds.",
          "Its dragon typing shapes which moves to bring.",
          "Feed it Bossberries to raise friendship."
        ]
      },
      shinyRate: 256
    },
    {
      id: 92,
      name: "Thornback",
      genus: "Thorn Dragon",
      types: ["dragon", "leaf"],
      stage: 2,
      chain: 31,
      evolvesFrom: 91,
      evolution: {
        to: 93,
        method: "level",
        item: null,
        level: 32
      },
      baseStats: {
        hp: 92,
        atk: 77,
        def: 87,
        spa: 58,
        spd: 81,
        spe: 57
      },
      catchRate: 120,
      baseXp: 155,
      growth: "slow",
      rarity: "uncommon",
      habitats: ["forest", "grassland"],
      abilities: ["dragon-heart", "leaf-guard"],
      heightM: 1.28,
      weightKg: 34.1,
      genderRatio: 0.5,
      baseFriendship: 50,
      eggGroups: ["field", "monster"],
      trainingYield: {
        hp: 2
      },
      learnset: [
        {
          level: 1,
          move: 204,
          moveName: "Storm Wyrm"
        },
        {
          level: 1,
          move: 6,
          moveName: "Guard Stance"
        },
        {
          level: 5,
          move: 81,
          moveName: "Forest Murmur"
        },
        {
          level: 9,
          move: 193,
          moveName: "Drake Claw"
        },
        {
          level: 13,
          move: 10,
          moveName: "Focus Breath"
        },
        {
          level: 17,
          move: 74,
          moveName: "Leaf Bladelet"
        },
        {
          level: 21,
          move: 3,
          moveName: "Echo Shout"
        },
        {
          level: 25,
          move: 211,
          moveName: "Dragon Emperor"
        },
        {
          level: 29,
          move: 92,
          moveName: "Herb Remedy"
        },
        {
          level: 34,
          move: 85,
          moveName: "Canopy Shade"
        },
        {
          level: 39,
          move: 197,
          moveName: "Ancient Roar"
        },
        {
          level: 44,
          move: 95,
          moveName: "Ancient Grove"
        },
        {
          level: 50,
          move: 88,
          moveName: "Verdant Surge"
        },
        {
          level: 57,
          move: 200,
          moveName: "Dragon Dancelet"
        }
      ],
      sprite: {
        plan: "quadruped",
        primary: "#7fd4e8",
        secondary: "#ffffff",
        accent: "#1e5a6e",
        shinyPrimary: "#ffffff",
        shinySecondary: "#7fd4e8",
        shinyAccent: "#ffffff",
        markings: ["freckles", "mottled"],
        eyes: "spiral",
        tail: "fin",
        ears: "tufts",
        scale: 1.03,
        horns: 1,
        wings: false,
        patternNote: "Trainers read its mood from its markings."
      },
      cry: [12, 4, 4, 11, 5],
      dex: "Thornback, the Thorn Dragon. It has a crest of living thorns that flowers in spring. A protective species most often found around forest and grassland habitats.",
      behavior: "In the wild, Thornback is protective. It marks its territory near forest edges and answers a trainer's whistle with a chirp.",
      diet: "orchard fruit and spring leaves",
      temperament: "protective",
      fieldGuide: {
        tracks: "three-toed prints, about 7 cm across, often beside forest paths.",
        call: "A rising call, loudest at midday.",
        season: "Most active in autumn; numbers dip in spring.",
        trainerTips: [
          "Lower its HP before throwing a BossBall.",
          "Status such as sleep sharply raises catch odds.",
          "Its dragon typing shapes which moves to bring.",
          "Feed it Bossberries to raise friendship."
        ]
      },
      shinyRate: 256
    },
    {
      id: 93,
      name: "Thorncrest",
      genus: "Thorn Dragon",
      types: ["dragon", "leaf"],
      stage: 3,
      chain: 31,
      evolvesFrom: 92,
      evolution: null,
      baseStats: {
        hp: 107,
        atk: 103,
        def: 104,
        spa: 84,
        spd: 93,
        spe: 66
      },
      catchRate: 60,
      baseXp: 249,
      growth: "slow",
      rarity: "uncommon",
      habitats: ["forest", "grassland"],
      abilities: ["dragon-heart", "leaf-guard"],
      heightM: 1.56,
      weightKg: 55.3,
      genderRatio: 0.5,
      baseFriendship: 35,
      eggGroups: ["field", "monster"],
      trainingYield: {
        hp: 3
      },
      learnset: [
        {
          level: 1,
          move: 6,
          moveName: "Guard Stance"
        },
        {
          level: 1,
          move: 84,
          moveName: "Pollen Burst"
        },
        {
          level: 5,
          move: 193,
          moveName: "Drake Claw"
        },
        {
          level: 9,
          move: 9,
          moveName: "Double Slapstick"
        },
        {
          level: 13,
          move: 2,
          moveName: "Body Slammer"
        },
        {
          level: 17,
          move: 91,
          moveName: "Timber Fall"
        },
        {
          level: 21,
          move: 203,
          moveName: "Rune Dragon"
        },
        {
          level: 25,
          move: 196,
          moveName: "Wyrm Coil"
        },
        {
          level: 29,
          move: 77,
          moveName: "Photosynth"
        },
        {
          level: 34,
          move: 214,
          moveName: "Primordial Breath"
        },
        {
          level: 39,
          move: 95,
          moveName: "Ancient Grove"
        },
        {
          level: 44,
          move: 207,
          moveName: "Dragon Meteor"
        },
        {
          level: 50,
          move: 88,
          moveName: "Verdant Surge"
        },
        {
          level: 57,
          move: 200,
          moveName: "Dragon Dancelet"
        }
      ],
      sprite: {
        plan: "quadruped",
        primary: "#7fd4e8",
        secondary: "#ffffff",
        accent: "#1e5a6e",
        shinyPrimary: "#ffffff",
        shinySecondary: "#7fd4e8",
        shinyAccent: "#ffffff",
        markings: ["ring-bands", "spots"],
        eyes: "round",
        tail: "spike",
        ears: "none",
        scale: 1.31,
        horns: 2,
        wings: false,
        patternNote: "No two individuals share the exact pattern."
      },
      cry: [7, 5, 11, 4, 7, 0],
      dex: "Thorncrest, the Thorn Dragon. It has a crest of living thorns that flowers in spring. A protective species most often found around forest and grassland habitats.",
      behavior: "In the wild, Thorncrest is protective. It marks its territory near forest edges and answers a trainer's whistle with a chirp.",
      diet: "orchard fruit and spring leaves",
      temperament: "protective",
      fieldGuide: {
        tracks: "three-toed prints, about 10 cm across, often beside forest paths.",
        call: "A rising call, loudest at midday.",
        season: "Most active in autumn; numbers dip in spring.",
        trainerTips: [
          "Lower its HP before throwing a BossBall.",
          "Status such as sleep sharply raises catch odds.",
          "Its dragon typing shapes which moves to bring.",
          "Feed it Bossberries to raise friendship."
        ]
      },
      shinyRate: 256
    },
    {
      id: 94,
      name: "Obsidian",
      genus: "Obsidian Dragon",
      types: ["dragon"],
      stage: 1,
      chain: 32,
      evolvesFrom: null,
      evolution: {
        to: 95,
        method: "level",
        item: null,
        level: 17
      },
      baseStats: {
        hp: 56,
        atk: 70,
        def: 45,
        spa: 43,
        spd: 42,
        spe: 55
      },
      catchRate: 190,
      baseXp: 76,
      growth: "medium-slow",
      rarity: "uncommon",
      habitats: ["volcano", "cave"],
      abilities: ["multiscale", "flash-fire-heart"],
      heightM: 0.67,
      weightKg: 13.2,
      genderRatio: 0.5,
      baseFriendship: 70,
      eggGroups: ["water", "dragon"],
      trainingYield: {
        atk: 1
      },
      learnset: [
        {
          level: 1,
          move: 6,
          moveName: "Guard Stance"
        },
        {
          level: 1,
          move: 12,
          moveName: "Boomerang Toss"
        },
        {
          level: 5,
          move: 201,
          moveName: "Obsidian Fang"
        },
        {
          level: 9,
          move: 193,
          moveName: "Drake Claw"
        },
        {
          level: 13,
          move: 194,
          moveName: "Dragon Breathlet"
        },
        {
          level: 17,
          move: 5,
          moveName: "Headlong Rush"
        },
        {
          level: 21,
          move: 214,
          moveName: "Primordial Breath"
        },
        {
          level: 25,
          move: 206,
          moveName: "Primal Roar"
        },
        {
          level: 29,
          move: 7,
          moveName: "Cheer Rally"
        },
        {
          level: 34,
          move: 215,
          moveName: "Dragon God Slam"
        },
        {
          level: 39,
          move: 207,
          moveName: "Dragon Meteor"
        },
        {
          level: 44,
          move: 199,
          moveName: "Sky Serpent"
        },
        {
          level: 50,
          move: 208,
          moveName: "Eternal Wyrm"
        },
        {
          level: 57,
          move: 200,
          moveName: "Dragon Dancelet"
        }
      ],
      sprite: {
        plan: "biped",
        primary: "#7a3fd1",
        secondary: "#ffb0e8",
        accent: "#33105e",
        shinyPrimary: "#ffb0e8",
        shinySecondary: "#7a3fd1",
        shinyAccent: "#ffffff",
        markings: ["freckles", "stripes"],
        eyes: "spiral",
        tail: "leaf",
        ears: "none",
        scale: 0.75,
        horns: 0,
        wings: false,
        patternNote: "Trainers read its mood from its markings."
      },
      cry: [2, 2, 0, 2],
      dex: "Obsidian, the Obsidian Dragon. It has glass-black scales sharper than flint. A imperious species most often found around volcano and cave habitats.",
      behavior: "In the wild, Obsidian is imperious. It marks its territory near volcano edges and answers a trainer's whistle with a rumble.",
      diet: "obsidian shards and magma shrimp",
      temperament: "imperious",
      fieldGuide: {
        tracks: "round prints, about 4 cm across, often beside volcano paths.",
        call: "A falling call, loudest at midnight.",
        season: "Most active in winter; numbers dip in summer.",
        trainerTips: [
          "Lower its HP before throwing a BossBall.",
          "Status such as sleep sharply raises catch odds.",
          "Its dragon typing shapes which moves to bring.",
          "Feed it Bossberries to raise friendship."
        ]
      },
      shinyRate: 256
    },
    {
      id: 95,
      name: "Obsidianis",
      genus: "Obsidian Dragon",
      types: ["dragon", "fire"],
      stage: 2,
      chain: 32,
      evolvesFrom: 94,
      evolution: {
        to: 96,
        method: "level",
        item: null,
        level: 33
      },
      baseStats: {
        hp: 74,
        atk: 96,
        def: 62,
        spa: 60,
        spd: 69,
        spe: 77
      },
      catchRate: 120,
      baseXp: 156,
      growth: "medium-slow",
      rarity: "rare",
      habitats: ["volcano", "cave"],
      abilities: ["multiscale", "flash-fire-heart"],
      heightM: 1.0,
      weightKg: 37.9,
      genderRatio: 0.5,
      baseFriendship: 50,
      eggGroups: ["water", "dragon"],
      trainingYield: {
        atk: 2
      },
      learnset: [
        {
          level: 1,
          move: 12,
          moveName: "Boomerang Toss"
        },
        {
          level: 1,
          move: 42,
          moveName: "Furnace Breath"
        },
        {
          level: 5,
          move: 1,
          moveName: "Quick Jab"
        },
        {
          level: 9,
          move: 209,
          moveName: "Starfall Drake"
        },
        {
          level: 13,
          move: 202,
          moveName: "Celestial Scale"
        },
        {
          level: 17,
          move: 35,
          moveName: "Warmth Veil"
        },
        {
          level: 21,
          move: 195,
          moveName: "Scale Shield"
        },
        {
          level: 25,
          move: 28,
          moveName: "Flame Waltz"
        },
        {
          level: 29,
          move: 5,
          moveName: "Headlong Rush"
        },
        {
          level: 34,
          move: 213,
          moveName: "Astral Dragon"
        },
        {
          level: 39,
          move: 46,
          moveName: "Cinder Rain"
        },
        {
          level: 44,
          move: 206,
          moveName: "Primal Roar"
        },
        {
          level: 50,
          move: 199,
          moveName: "Sky Serpent"
        },
        {
          level: 57,
          move: 8,
          moveName: "Sneak Tap"
        }
      ],
      sprite: {
        plan: "biped",
        primary: "#7a3fd1",
        secondary: "#ffb0e8",
        accent: "#33105e",
        shinyPrimary: "#ffb0e8",
        shinySecondary: "#7a3fd1",
        shinyAccent: "#ffffff",
        markings: ["ring-bands", "belly-patch"],
        eyes: "round",
        tail: "curl",
        ears: "crystal",
        scale: 1.03,
        horns: 1,
        wings: false,
        patternNote: "No two individuals share the exact pattern."
      },
      cry: [11, 7, 0, 9, 11],
      dex: "Obsidianis, the Obsidian Dragon. It has glass-black scales sharper than flint. A imperious species most often found around volcano and cave habitats.",
      behavior: "In the wild, Obsidianis is imperious. It marks its territory near volcano edges and answers a trainer's whistle with a rumble.",
      diet: "obsidian shards and magma shrimp",
      temperament: "imperious",
      fieldGuide: {
        tracks: "round prints, about 7 cm across, often beside volcano paths.",
        call: "A falling call, loudest at midnight.",
        season: "Most active in winter; numbers dip in summer.",
        trainerTips: [
          "Lower its HP before throwing a BossBall.",
          "Status such as sleep sharply raises catch odds.",
          "Its dragon typing shapes which moves to bring.",
          "Feed it Bossberries to raise friendship."
        ]
      },
      shinyRate: 256
    },
    {
      id: 96,
      name: "Obsidianor",
      genus: "Obsidian Dragon",
      types: ["dragon", "fire"],
      stage: 3,
      chain: 32,
      evolvesFrom: 95,
      evolution: null,
      baseStats: {
        hp: 85,
        atk: 118,
        def: 81,
        spa: 76,
        spd: 85,
        spe: 104
      },
      catchRate: 60,
      baseXp: 250,
      growth: "medium-slow",
      rarity: "rare",
      habitats: ["volcano", "cave"],
      abilities: ["multiscale", "flash-fire-heart"],
      heightM: 1.65,
      weightKg: 55.3,
      genderRatio: 0.5,
      baseFriendship: 35,
      eggGroups: ["water", "dragon"],
      trainingYield: {
        atk: 3
      },
      learnset: [
        {
          level: 1,
          move: 216,
          moveName: "Final Wyrm"
        },
        {
          level: 1,
          move: 198,
          moveName: "Meteor Drake"
        },
        {
          level: 5,
          move: 1,
          moveName: "Quick Jab"
        },
        {
          level: 9,
          move: 209,
          moveName: "Starfall Drake"
        },
        {
          level: 13,
          move: 202,
          moveName: "Celestial Scale"
        },
        {
          level: 17,
          move: 195,
          moveName: "Scale Shield"
        },
        {
          level: 21,
          move: 11,
          moveName: "Trip Wire"
        },
        {
          level: 25,
          move: 4,
          moveName: "Swift Kick"
        },
        {
          level: 29,
          move: 212,
          moveName: "World Serpent"
        },
        {
          level: 34,
          move: 45,
          moveName: "Ember Guard"
        },
        {
          level: 39,
          move: 205,
          moveName: "Void Dragon"
        },
        {
          level: 44,
          move: 38,
          moveName: "Heat Mirage"
        },
        {
          level: 50,
          move: 31,
          moveName: "Blaze Horn"
        },
        {
          level: 57,
          move: 8,
          moveName: "Sneak Tap"
        }
      ],
      sprite: {
        plan: "biped",
        primary: "#7a3fd1",
        secondary: "#ffb0e8",
        accent: "#33105e",
        shinyPrimary: "#ffb0e8",
        shinySecondary: "#7a3fd1",
        shinyAccent: "#ffffff",
        markings: ["star-mark", "face-mask"],
        eyes: "sharp",
        tail: "ribbon",
        ears: "pointed",
        scale: 1.31,
        horns: 2,
        wings: false,
        patternNote: "Its pattern glows faintly after a BossBall catch."
      },
      cry: [2, 5, 12, 0, 11, 12],
      dex: "Obsidianor, the Obsidian Dragon. It has glass-black scales sharper than flint. A imperious species most often found around volcano and cave habitats.",
      behavior: "In the wild, Obsidianor is imperious. It marks its territory near volcano edges and answers a trainer's whistle with a rumble.",
      diet: "obsidian shards and magma shrimp",
      temperament: "imperious",
      fieldGuide: {
        tracks: "round prints, about 10 cm across, often beside volcano paths.",
        call: "A falling call, loudest at midnight.",
        season: "Most active in winter; numbers dip in summer.",
        trainerTips: [
          "Lower its HP before throwing a BossBall.",
          "Status such as sleep sharply raises catch odds.",
          "Its dragon typing shapes which moves to bring.",
          "Feed it Bossberries to raise friendship."
        ]
      },
      shinyRate: 256
    },
    {
      id: 97,
      name: "Nibble",
      genus: "Nibble Mouse",
      types: ["normal"],
      stage: 1,
      chain: 33,
      evolvesFrom: null,
      evolution: {
        to: 98,
        method: "level",
        item: null,
        level: 18
      },
      baseStats: {
        hp: 48,
        atk: 50,
        def: 52,
        spa: 56,
        spd: 54,
        spe: 50
      },
      catchRate: 190,
      baseXp: 77,
      growth: "fast",
      rarity: "rare",
      habitats: ["town", "grassland"],
      abilities: ["keen-eye", "run-away"],
      heightM: 0.62,
      weightKg: 10.5,
      genderRatio: 0.875,
      baseFriendship: 70,
      eggGroups: ["grass", "fairy"],
      trainingYield: {
        def: 1
      },
      learnset: [
        {
          level: 1,
          move: 18,
          moveName: "Feint Step"
        },
        {
          level: 1,
          move: 24,
          moveName: "Finale Flourish"
        },
        {
          level: 5,
          move: 1,
          moveName: "Quick Jab"
        },
        {
          level: 9,
          move: 17,
          moveName: "Whistle Blast"
        },
        {
          level: 13,
          move: 9,
          moveName: "Double Slapstick"
        },
        {
          level: 17,
          move: 10,
          moveName: "Focus Breath"
        },
        {
          level: 21,
          move: 2,
          moveName: "Body Slammer"
        },
        {
          level: 25,
          move: 11,
          moveName: "Trip Wire"
        },
        {
          level: 29,
          move: 3,
          moveName: "Echo Shout"
        },
        {
          level: 34,
          move: 4,
          moveName: "Swift Kick"
        },
        {
          level: 39,
          move: 7,
          moveName: "Cheer Rally"
        },
        {
          level: 44,
          move: 23,
          moveName: "Mirror Pose"
        },
        {
          level: 50,
          move: 8,
          moveName: "Sneak Tap"
        },
        {
          level: 57,
          move: 16,
          moveName: "Shoulder Check"
        }
      ],
      sprite: {
        plan: "quadruped",
        primary: "#b8b0a0",
        secondary: "#f5efe0",
        accent: "#5a5348",
        shinyPrimary: "#f5efe0",
        shinySecondary: "#b8b0a0",
        shinyAccent: "#ffffff",
        markings: ["ring-bands", "tail-tip"],
        eyes: "round",
        tail: "fin",
        ears: "pointed",
        scale: 0.75,
        horns: 0,
        wings: false,
        patternNote: "No two individuals share the exact pattern."
      },
      cry: [5, 0, 2, 4],
      dex: "Nibble, the Nibble Mouse. It has cheek pouches that can hold six hazelnuts. A friendly species most often found around town and grassland habitats.",
      behavior: "In the wild, Nibble is friendly. It marks its territory near town edges and answers a trainer's whistle with a chime.",
      diet: "hazelnuts, oats and cheese rinds",
      temperament: "friendly",
      fieldGuide: {
        tracks: "clawed prints, about 4 cm across, often beside town paths.",
        call: "A two-note call, loudest at dawn.",
        season: "Most active in spring; numbers dip in autumn.",
        trainerTips: [
          "Lower its HP before throwing a BossBall.",
          "Status such as sleep sharply raises catch odds.",
          "Its normal typing shapes which moves to bring.",
          "Feed it Bossberries to raise friendship."
        ]
      },
      shinyRate: 256
    },
    {
      id: 98,
      name: "Nibblin",
      genus: "Nibble Mouse",
      types: ["normal"],
      stage: 2,
      chain: 33,
      evolvesFrom: 97,
      evolution: {
        to: 99,
        method: "level",
        item: null,
        level: 34
      },
      baseStats: {
        hp: 70,
        atk: 72,
        def: 75,
        spa: 69,
        spd: 74,
        spe: 79
      },
      catchRate: 120,
      baseXp: 157,
      growth: "fast",
      rarity: "common",
      habitats: ["town", "grassland"],
      abilities: ["keen-eye", "run-away"],
      heightM: 1.2,
      weightKg: 40.3,
      genderRatio: 0.875,
      baseFriendship: 50,
      eggGroups: ["grass", "fairy"],
      trainingYield: {
        def: 2
      },
      learnset: [
        {
          level: 1,
          move: 6,
          moveName: "Guard Stance"
        },
        {
          level: 1,
          move: 12,
          moveName: "Boomerang Toss"
        },
        {
          level: 5,
          move: 10,
          moveName: "Focus Breath"
        },
        {
          level: 9,
          move: 2,
          moveName: "Body Slammer"
        },
        {
          level: 13,
          move: 11,
          moveName: "Trip Wire"
        },
        {
          level: 17,
          move: 3,
          moveName: "Echo Shout"
        },
        {
          level: 21,
          move: 19,
          moveName: "Comet Punchline"
        },
        {
          level: 25,
          move: 4,
          moveName: "Swift Kick"
        },
        {
          level: 29,
          move: 20,
          moveName: "Last Stand"
        },
        {
          level: 34,
          move: 21,
          moveName: "Picnic Toss"
        },
        {
          level: 39,
          move: 13,
          moveName: "Victory Dance"
        },
        {
          level: 44,
          move: 5,
          moveName: "Headlong Rush"
        },
        {
          level: 50,
          move: 14,
          moveName: "Plain Strike"
        },
        {
          level: 57,
          move: 7,
          moveName: "Cheer Rally"
        }
      ],
      sprite: {
        plan: "quadruped",
        primary: "#b8b0a0",
        secondary: "#f5efe0",
        accent: "#5a5348",
        shinyPrimary: "#f5efe0",
        shinySecondary: "#b8b0a0",
        shinyAccent: "#ffffff",
        markings: ["star-mark", "ear-tips"],
        eyes: "sharp",
        tail: "spike",
        ears: "round",
        scale: 1.03,
        horns: 1,
        wings: false,
        patternNote: "Its pattern glows faintly after a BossBall catch."
      },
      cry: [9, 9, 11, 4, 11],
      dex: "Nibblin, the Nibble Mouse. It has cheek pouches that can hold six hazelnuts. A friendly species most often found around town and grassland habitats.",
      behavior: "In the wild, Nibblin is friendly. It marks its territory near town edges and answers a trainer's whistle with a chime.",
      diet: "hazelnuts, oats and cheese rinds",
      temperament: "friendly",
      fieldGuide: {
        tracks: "clawed prints, about 7 cm across, often beside town paths.",
        call: "A two-note call, loudest at dawn.",
        season: "Most active in spring; numbers dip in autumn.",
        trainerTips: [
          "Lower its HP before throwing a BossBall.",
          "Status such as sleep sharply raises catch odds.",
          "Its normal typing shapes which moves to bring.",
          "Feed it Bossberries to raise friendship."
        ]
      },
      shinyRate: 256
    },
    {
      id: 99,
      name: "Nibblord",
      genus: "Nibble Mouse",
      types: ["normal"],
      stage: 3,
      chain: 33,
      evolvesFrom: 98,
      evolution: null,
      baseStats: {
        hp: 94,
        atk: 94,
        def: 90,
        spa: 88,
        spd: 90,
        spe: 94
      },
      catchRate: 60,
      baseXp: 251,
      growth: "fast",
      rarity: "very-rare",
      habitats: ["town", "grassland"],
      abilities: ["keen-eye", "run-away"],
      heightM: 1.64,
      weightKg: 53.0,
      genderRatio: 0.875,
      baseFriendship: 35,
      eggGroups: ["grass", "fairy"],
      trainingYield: {
        def: 3
      },
      learnset: [
        {
          level: 1,
          move: 24,
          moveName: "Finale Flourish"
        },
        {
          level: 1,
          move: 6,
          moveName: "Guard Stance"
        },
        {
          level: 5,
          move: 17,
          moveName: "Whistle Blast"
        },
        {
          level: 9,
          move: 9,
          moveName: "Double Slapstick"
        },
        {
          level: 13,
          move: 1,
          moveName: "Quick Jab"
        },
        {
          level: 17,
          move: 10,
          moveName: "Focus Breath"
        },
        {
          level: 21,
          move: 2,
          moveName: "Body Slammer"
        },
        {
          level: 25,
          move: 5,
          moveName: "Headlong Rush"
        },
        {
          level: 29,
          move: 22,
          moveName: "Sturdy Shove"
        },
        {
          level: 34,
          move: 7,
          moveName: "Cheer Rally"
        },
        {
          level: 39,
          move: 23,
          moveName: "Mirror Pose"
        },
        {
          level: 44,
          move: 15,
          moveName: "Tumble Roll"
        },
        {
          level: 50,
          move: 16,
          moveName: "Shoulder Check"
        },
        {
          level: 57,
          move: 8,
          moveName: "Sneak Tap"
        }
      ],
      sprite: {
        plan: "quadruped",
        primary: "#b8b0a0",
        secondary: "#f5efe0",
        accent: "#5a5348",
        shinyPrimary: "#f5efe0",
        shinySecondary: "#b8b0a0",
        shinyAccent: "#ffffff",
        markings: ["chevron", "back-saddle"],
        eyes: "sleepy",
        tail: "club",
        ears: "horns",
        scale: 1.31,
        horns: 2,
        wings: false,
        patternNote: "Wild ones rub their markings against Bossberry trees."
      },
      cry: [12, 0, 7, 9, 11, 9],
      dex: "Nibblord, the Nibble Mouse. It has cheek pouches that can hold six hazelnuts. A friendly species most often found around town and grassland habitats.",
      behavior: "In the wild, Nibblord is friendly. It marks its territory near town edges and answers a trainer's whistle with a chime.",
      diet: "hazelnuts, oats and cheese rinds",
      temperament: "friendly",
      fieldGuide: {
        tracks: "clawed prints, about 10 cm across, often beside town paths.",
        call: "A two-note call, loudest at dawn.",
        season: "Most active in spring; numbers dip in autumn.",
        trainerTips: [
          "Lower its HP before throwing a BossBall.",
          "Status such as sleep sharply raises catch odds.",
          "Its normal typing shapes which moves to bring.",
          "Feed it Bossberries to raise friendship."
        ]
      },
      shinyRate: 256
    },
    {
      id: 100,
      name: "Puffin",
      genus: "Puffball Bird",
      types: ["normal"],
      stage: 1,
      chain: 34,
      evolvesFrom: null,
      evolution: {
        to: 101,
        method: "level",
        item: null,
        level: 19
      },
      baseStats: {
        hp: 51,
        atk: 47,
        def: 39,
        spa: 47,
        spd: 47,
        spe: 80
      },
      catchRate: 190,
      baseXp: 78,
      growth: "medium",
      rarity: "common",
      habitats: ["grassland", "forest"],
      abilities: ["run-away", "leaf-guard"],
      heightM: 0.54,
      weightKg: 5.4,
      genderRatio: 0.25,
      baseFriendship: 70,
      eggGroups: ["mineral", "amorphous"],
      trainingYield: {
        spa: 1
      },
      learnset: [
        {
          level: 1,
          move: 12,
          moveName: "Boomerang Toss"
        },
        {
          level: 1,
          move: 18,
          moveName: "Feint Step"
        },
        {
          level: 5,
          move: 9,
          moveName: "Double Slapstick"
        },
        {
          level: 9,
          move: 1,
          moveName: "Quick Jab"
        },
        {
          level: 13,
          move: 10,
          moveName: "Focus Breath"
        },
        {
          level: 17,
          move: 2,
          moveName: "Body Slammer"
        },
        {
          level: 21,
          move: 3,
          moveName: "Echo Shout"
        },
        {
          level: 25,
          move: 19,
          moveName: "Comet Punchline"
        },
        {
          level: 29,
          move: 11,
          moveName: "Trip Wire"
        },
        {
          level: 34,
          move: 20,
          moveName: "Last Stand"
        },
        {
          level: 39,
          move: 4,
          moveName: "Swift Kick"
        },
        {
          level: 44,
          move: 13,
          moveName: "Victory Dance"
        },
        {
          level: 50,
          move: 5,
          moveName: "Headlong Rush"
        },
        {
          level: 57,
          move: 8,
          moveName: "Sneak Tap"
        }
      ],
      sprite: {
        plan: "bird",
        primary: "#d94f70",
        secondary: "#ffd0dc",
        accent: "#631a2e",
        shinyPrimary: "#ffd0dc",
        shinySecondary: "#d94f70",
        shinyAccent: "#ffffff",
        markings: ["star-mark", "freckles"],
        eyes: "sharp",
        tail: "curl",
        ears: "horns",
        scale: 0.75,
        horns: 0,
        wings: true,
        patternNote: "Its pattern glows faintly after a BossBall catch."
      },
      cry: [11, 5, 5, 4],
      dex: "Puffin, the Puffball Bird. It has down so soft it drifts on thermals for hours. A carefree species most often found around grassland and forest habitats.",
      behavior: "In the wild, Puffin is carefree. It marks its territory near grassland edges and answers a trainer's whistle with a growl.",
      diet: "dandelion seeds and morning dew",
      temperament: "carefree",
      fieldGuide: {
        tracks: "webbed prints, about 4 cm across, often beside grassland paths.",
        call: "A buzzing call, loudest at dusk.",
        season: "Most active in summer; numbers dip in winter.",
        trainerTips: [
          "Lower its HP before throwing a BossBall.",
          "Status such as sleep sharply raises catch odds.",
          "Its normal typing shapes which moves to bring.",
          "Feed it Bossberries to raise friendship."
        ]
      },
      shinyRate: 256
    },
    {
      id: 101,
      name: "Puffwing",
      genus: "Puffball Bird",
      types: ["normal", "leaf"],
      stage: 2,
      chain: 34,
      evolvesFrom: 100,
      evolution: {
        to: 102,
        method: "item",
        item: "tide-stone",
        level: null
      },
      baseStats: {
        hp: 73,
        atk: 70,
        def: 57,
        spa: 78,
        spd: 57,
        spe: 120
      },
      catchRate: 120,
      baseXp: 158,
      growth: "medium",
      rarity: "uncommon",
      habitats: ["grassland", "forest"],
      abilities: ["run-away", "leaf-guard"],
      heightM: 0.95,
      weightKg: 36.2,
      genderRatio: 0.25,
      baseFriendship: 50,
      eggGroups: ["mineral", "amorphous"],
      trainingYield: {
        spa: 2
      },
      learnset: [
        {
          level: 1,
          move: 18,
          moveName: "Feint Step"
        },
        {
          level: 1,
          move: 12,
          moveName: "Boomerang Toss"
        },
        {
          level: 5,
          move: 73,
          moveName: "Vine Snap"
        },
        {
          level: 9,
          move: 11,
          moveName: "Trip Wire"
        },
        {
          level: 13,
          move: 83,
          moveName: "Bramble Wall"
        },
        {
          level: 17,
          move: 4,
          moveName: "Swift Kick"
        },
        {
          level: 21,
          move: 76,
          moveName: "Root Snare"
        },
        {
          level: 25,
          move: 5,
          moveName: "Headlong Rush"
        },
        {
          level: 29,
          move: 21,
          moveName: "Picnic Toss"
        },
        {
          level: 34,
          move: 94,
          moveName: "Chlorophyll Rush"
        },
        {
          level: 39,
          move: 14,
          moveName: "Plain Strike"
        },
        {
          level: 44,
          move: 87,
          moveName: "Moss Blanket"
        },
        {
          level: 50,
          move: 7,
          moveName: "Cheer Rally"
        },
        {
          level: 57,
          move: 80,
          moveName: "Sap Drain"
        }
      ],
      sprite: {
        plan: "bird",
        primary: "#d94f70",
        secondary: "#ffd0dc",
        accent: "#631a2e",
        shinyPrimary: "#ffd0dc",
        shinySecondary: "#d94f70",
        shinyAccent: "#ffffff",
        markings: ["chevron", "ring-bands"],
        eyes: "sleepy",
        tail: "ribbon",
        ears: "antlers",
        scale: 1.03,
        horns: 1,
        wings: true,
        patternNote: "Wild ones rub their markings against Bossberry trees."
      },
      cry: [12, 9, 4, 5, 0],
      dex: "Puffwing, the Puffball Bird. It has down so soft it drifts on thermals for hours. A carefree species most often found around grassland and forest habitats.",
      behavior: "In the wild, Puffwing is carefree. It marks its territory near grassland edges and answers a trainer's whistle with a growl.",
      diet: "dandelion seeds and morning dew",
      temperament: "carefree",
      fieldGuide: {
        tracks: "webbed prints, about 7 cm across, often beside grassland paths.",
        call: "A buzzing call, loudest at dusk.",
        season: "Most active in summer; numbers dip in winter.",
        trainerTips: [
          "Lower its HP before throwing a BossBall.",
          "Status such as sleep sharply raises catch odds.",
          "Its normal typing shapes which moves to bring.",
          "Feed it Bossberries to raise friendship."
        ]
      },
      shinyRate: 256
    },
    {
      id: 102,
      name: "Puffcloud",
      genus: "Puffball Bird",
      types: ["normal", "leaf"],
      stage: 3,
      chain: 34,
      evolvesFrom: 101,
      evolution: null,
      baseStats: {
        hp: 83,
        atk: 88,
        def: 77,
        spa: 97,
        spd: 73,
        spe: 135
      },
      catchRate: 60,
      baseXp: 252,
      growth: "medium",
      rarity: "uncommon",
      habitats: ["grassland", "forest"],
      abilities: ["run-away", "leaf-guard"],
      heightM: 1.79,
      weightKg: 54.8,
      genderRatio: 0.25,
      baseFriendship: 35,
      eggGroups: ["mineral", "amorphous"],
      trainingYield: {
        spa: 3
      },
      learnset: [
        {
          level: 1,
          move: 90,
          moveName: "Bloom Cannon"
        },
        {
          level: 1,
          move: 24,
          moveName: "Finale Flourish"
        },
        {
          level: 5,
          move: 1,
          moveName: "Quick Jab"
        },
        {
          level: 9,
          move: 17,
          moveName: "Whistle Blast"
        },
        {
          level: 13,
          move: 10,
          moveName: "Focus Breath"
        },
        {
          level: 17,
          move: 83,
          moveName: "Bramble Wall"
        },
        {
          level: 21,
          move: 3,
          moveName: "Echo Shout"
        },
        {
          level: 25,
          move: 76,
          moveName: "Root Snare"
        },
        {
          level: 29,
          move: 21,
          moveName: "Picnic Toss"
        },
        {
          level: 34,
          move: 14,
          moveName: "Plain Strike"
        },
        {
          level: 39,
          move: 86,
          moveName: "Acorn Bomb"
        },
        {
          level: 44,
          move: 7,
          moveName: "Cheer Rally"
        },
        {
          level: 50,
          move: 79,
          moveName: "Petal Cyclone"
        },
        {
          level: 57,
          move: 8,
          moveName: "Sneak Tap"
        }
      ],
      sprite: {
        plan: "bird",
        primary: "#d94f70",
        secondary: "#ffd0dc",
        accent: "#631a2e",
        shinyPrimary: "#ffd0dc",
        shinySecondary: "#d94f70",
        shinyAccent: "#ffffff",
        markings: ["mottled", "star-mark"],
        eyes: "star",
        tail: "none",
        ears: "fins",
        scale: 1.31,
        horns: 2,
        wings: true,
        patternNote: "The pattern shifts a little each evolution."
      },
      cry: [4, 7, 2, 12, 5, 9],
      dex: "Puffcloud, the Puffball Bird. It has down so soft it drifts on thermals for hours. A carefree species most often found around grassland and forest habitats.",
      behavior: "In the wild, Puffcloud is carefree. It marks its territory near grassland edges and answers a trainer's whistle with a growl.",
      diet: "dandelion seeds and morning dew",
      temperament: "carefree",
      fieldGuide: {
        tracks: "webbed prints, about 10 cm across, often beside grassland paths.",
        call: "A buzzing call, loudest at dusk.",
        season: "Most active in summer; numbers dip in winter.",
        trainerTips: [
          "Lower its HP before throwing a BossBall.",
          "Status such as sleep sharply raises catch odds.",
          "Its normal typing shapes which moves to bring.",
          "Feed it Bossberries to raise friendship."
        ]
      },
      shinyRate: 256
    },
    {
      id: 103,
      name: "Muddle",
      genus: "Mud Blob",
      types: ["normal"],
      stage: 1,
      chain: 35,
      evolvesFrom: null,
      evolution: {
        to: 104,
        method: "level",
        item: null,
        level: 20
      },
      baseStats: {
        hp: 73,
        atk: 47,
        def: 67,
        spa: 50,
        spd: 63,
        spe: 28
      },
      catchRate: 190,
      baseXp: 62,
      growth: "slow",
      rarity: "uncommon",
      habitats: ["lake", "grassland"],
      abilities: ["adaptability", "rock-head"],
      heightM: 0.4,
      weightKg: 16.9,
      genderRatio: 0.0,
      baseFriendship: 70,
      eggGroups: ["flying", "field"],
      trainingYield: {
        spd: 1
      },
      learnset: [
        {
          level: 1,
          move: 12,
          moveName: "Boomerang Toss"
        },
        {
          level: 1,
          move: 6,
          moveName: "Guard Stance"
        },
        {
          level: 5,
          move: 10,
          moveName: "Focus Breath"
        },
        {
          level: 9,
          move: 11,
          moveName: "Trip Wire"
        },
        {
          level: 13,
          move: 3,
          moveName: "Echo Shout"
        },
        {
          level: 17,
          move: 19,
          moveName: "Comet Punchline"
        },
        {
          level: 21,
          move: 4,
          moveName: "Swift Kick"
        },
        {
          level: 25,
          move: 20,
          moveName: "Last Stand"
        },
        {
          level: 29,
          move: 5,
          moveName: "Headlong Rush"
        },
        {
          level: 34,
          move: 21,
          moveName: "Picnic Toss"
        },
        {
          level: 39,
          move: 13,
          moveName: "Victory Dance"
        },
        {
          level: 44,
          move: 22,
          moveName: "Sturdy Shove"
        },
        {
          level: 50,
          move: 14,
          moveName: "Plain Strike"
        },
        {
          level: 57,
          move: 7,
          moveName: "Cheer Rally"
        }
      ],
      sprite: {
        plan: "blob",
        primary: "#1e9e8a",
        secondary: "#c0fff2",
        accent: "#0a4a40",
        shinyPrimary: "#c0fff2",
        shinySecondary: "#1e9e8a",
        shinyAccent: "#ffffff",
        markings: ["chevron", "chevron"],
        eyes: "sleepy",
        tail: "spike",
        ears: "fins",
        scale: 0.75,
        horns: 0,
        wings: false,
        patternNote: "Wild ones rub their markings against Bossberry trees."
      },
      cry: [4, 0, 7, 12],
      dex: "Muddle, the Mud Blob. It has a mud coat that hardens into armour when dry. A placid species most often found around lake and grassland habitats.",
      behavior: "In the wild, Muddle is placid. It marks its territory near lake edges and answers a trainer's whistle with a trill.",
      diet: "clay, roots and pond snails",
      temperament: "placid",
      fieldGuide: {
        tracks: "hoof-like prints, about 4 cm across, often beside lake paths.",
        call: "A bell-like call, loudest at midday.",
        season: "Most active in autumn; numbers dip in spring.",
        trainerTips: [
          "Lower its HP before throwing a BossBall.",
          "Status such as sleep sharply raises catch odds.",
          "Its normal typing shapes which moves to bring.",
          "Feed it Bossberries to raise friendship."
        ]
      },
      shinyRate: 256
    },
    {
      id: 104,
      name: "Muddlin",
      genus: "Mud Blob",
      types: ["normal", "rock"],
      stage: 2,
      chain: 35,
      evolvesFrom: 103,
      evolution: {
        to: 105,
        method: "level",
        item: null,
        level: 36
      },
      baseStats: {
        hp: 101,
        atk: 69,
        def: 105,
        spa: 56,
        spd: 85,
        spe: 41
      },
      catchRate: 120,
      baseXp: 142,
      growth: "slow",
      rarity: "rare",
      habitats: ["lake", "grassland"],
      abilities: ["adaptability", "rock-head"],
      heightM: 1.27,
      weightKg: 42.4,
      genderRatio: 0.0,
      baseFriendship: 50,
      eggGroups: ["flying", "field"],
      trainingYield: {
        spd: 2
      },
      learnset: [
        {
          level: 1,
          move: 144,
          moveName: "Asteroid Fall"
        },
        {
          level: 1,
          move: 126,
          moveName: "Crystal Shard"
        },
        {
          level: 5,
          move: 137,
          moveName: "Meteor Pebble"
        },
        {
          level: 9,
          move: 9,
          moveName: "Double Slapstick"
        },
        {
          level: 13,
          move: 130,
          moveName: "Avalanche Fall"
        },
        {
          level: 17,
          move: 2,
          moveName: "Body Slammer"
        },
        {
          level: 21,
          move: 123,
          moveName: "Boulder Roll"
        },
        {
          level: 25,
          move: 20,
          moveName: "Last Stand"
        },
        {
          level: 29,
          move: 140,
          moveName: "Diamond Dust"
        },
        {
          level: 34,
          move: 13,
          moveName: "Victory Dance"
        },
        {
          level: 39,
          move: 133,
          moveName: "Mountain Press"
        },
        {
          level: 44,
          move: 7,
          moveName: "Cheer Rally"
        },
        {
          level: 50,
          move: 23,
          moveName: "Mirror Pose"
        },
        {
          level: 57,
          move: 16,
          moveName: "Shoulder Check"
        }
      ],
      sprite: {
        plan: "blob",
        primary: "#1e9e8a",
        secondary: "#c0fff2",
        accent: "#0a4a40",
        shinyPrimary: "#c0fff2",
        shinySecondary: "#1e9e8a",
        shinyAccent: "#ffffff",
        markings: ["mottled", "mottled"],
        eyes: "star",
        tail: "club",
        ears: "tufts",
        scale: 1.03,
        horns: 1,
        wings: false,
        patternNote: "The pattern shifts a little each evolution."
      },
      cry: [11, 11, 9, 2, 0],
      dex: "Muddlin, the Mud Blob. It has a mud coat that hardens into armour when dry. A placid species most often found around lake and grassland habitats.",
      behavior: "In the wild, Muddlin is placid. It marks its territory near lake edges and answers a trainer's whistle with a trill.",
      diet: "clay, roots and pond snails",
      temperament: "placid",
      fieldGuide: {
        tracks: "hoof-like prints, about 7 cm across, often beside lake paths.",
        call: "A bell-like call, loudest at midday.",
        season: "Most active in autumn; numbers dip in spring.",
        trainerTips: [
          "Lower its HP before throwing a BossBall.",
          "Status such as sleep sharply raises catch odds.",
          "Its normal typing shapes which moves to bring.",
          "Feed it Bossberries to raise friendship."
        ]
      },
      shinyRate: 256
    },
    {
      id: 105,
      name: "Muddlord",
      genus: "Mud Blob",
      types: ["normal", "rock"],
      stage: 3,
      chain: 35,
      evolvesFrom: 104,
      evolution: null,
      baseStats: {
        hp: 118,
        atk: 75,
        def: 121,
        spa: 79,
        spd: 110,
        spe: 63
      },
      catchRate: 60,
      baseXp: 236,
      growth: "slow",
      rarity: "rare",
      habitats: ["lake", "grassland"],
      abilities: ["adaptability", "rock-head"],
      heightM: 1.63,
      weightKg: 61.0,
      genderRatio: 0.0,
      baseFriendship: 35,
      eggGroups: ["flying", "field"],
      trainingYield: {
        spd: 3
      },
      learnset: [
        {
          level: 1,
          move: 126,
          moveName: "Crystal Shard"
        },
        {
          level: 1,
          move: 12,
          moveName: "Boomerang Toss"
        },
        {
          level: 5,
          move: 129,
          moveName: "Fossil Strike"
        },
        {
          level: 9,
          move: 10,
          moveName: "Focus Breath"
        },
        {
          level: 13,
          move: 122,
          moveName: "Stone Edgelet"
        },
        {
          level: 17,
          move: 3,
          moveName: "Echo Shout"
        },
        {
          level: 21,
          move: 19,
          moveName: "Comet Punchline"
        },
        {
          level: 25,
          move: 140,
          moveName: "Diamond Dust"
        },
        {
          level: 29,
          move: 133,
          moveName: "Mountain Press"
        },
        {
          level: 34,
          move: 5,
          moveName: "Headlong Rush"
        },
        {
          level: 39,
          move: 23,
          moveName: "Mirror Pose"
        },
        {
          level: 44,
          move: 143,
          moveName: "Monolith Slam"
        },
        {
          level: 50,
          move: 16,
          moveName: "Shoulder Check"
        },
        {
          level: 57,
          move: 136,
          moveName: "Tectonic Shift"
        }
      ],
      sprite: {
        plan: "blob",
        primary: "#1e9e8a",
        secondary: "#c0fff2",
        accent: "#0a4a40",
        shinyPrimary: "#c0fff2",
        shinySecondary: "#1e9e8a",
        shinyAccent: "#ffffff",
        markings: ["spots", "spots"],
        eyes: "dot",
        tail: "fork",
        ears: "none",
        scale: 1.31,
        horns: 2,
        wings: false,
        patternNote: "Its markings darken before rain."
      },
      cry: [0, 2, 0, 4, 7, 5],
      dex: "Muddlord, the Mud Blob. It has a mud coat that hardens into armour when dry. A placid species most often found around lake and grassland habitats.",
      behavior: "In the wild, Muddlord is placid. It marks its territory near lake edges and answers a trainer's whistle with a trill.",
      diet: "clay, roots and pond snails",
      temperament: "placid",
      fieldGuide: {
        tracks: "hoof-like prints, about 10 cm across, often beside lake paths.",
        call: "A bell-like call, loudest at midday.",
        season: "Most active in autumn; numbers dip in spring.",
        trainerTips: [
          "Lower its HP before throwing a BossBall.",
          "Status such as sleep sharply raises catch odds.",
          "Its normal typing shapes which moves to bring.",
          "Feed it Bossberries to raise friendship."
        ]
      },
      shinyRate: 256
    },
    {
      id: 106,
      name: "Scrappy",
      genus: "Scrap Trickster",
      types: ["normal"],
      stage: 1,
      chain: 36,
      evolvesFrom: null,
      evolution: {
        to: 107,
        method: "level",
        item: null,
        level: 16
      },
      baseStats: {
        hp: 34,
        atk: 67,
        def: 36,
        spa: 62,
        spd: 36,
        spe: 71
      },
      catchRate: 190,
      baseXp: 63,
      growth: "medium-slow",
      rarity: "rare",
      habitats: ["town", "forest"],
      abilities: ["keen-eye", "levitate"],
      heightM: 0.59,
      weightKg: 16.1,
      genderRatio: 0.5,
      baseFriendship: 70,
      eggGroups: ["field", "monster"],
      trainingYield: {
        spe: 1
      },
      learnset: [
        {
          level: 1,
          move: 6,
          moveName: "Guard Stance"
        },
        {
          level: 1,
          move: 12,
          moveName: "Boomerang Toss"
        },
        {
          level: 5,
          move: 9,
          moveName: "Double Slapstick"
        },
        {
          level: 9,
          move: 1,
          moveName: "Quick Jab"
        },
        {
          level: 13,
          move: 2,
          moveName: "Body Slammer"
        },
        {
          level: 17,
          move: 5,
          moveName: "Headlong Rush"
        },
        {
          level: 21,
          move: 21,
          moveName: "Picnic Toss"
        },
        {
          level: 25,
          move: 22,
          moveName: "Sturdy Shove"
        },
        {
          level: 29,
          move: 14,
          moveName: "Plain Strike"
        },
        {
          level: 34,
          move: 7,
          moveName: "Cheer Rally"
        },
        {
          level: 39,
          move: 23,
          moveName: "Mirror Pose"
        },
        {
          level: 44,
          move: 15,
          moveName: "Tumble Roll"
        },
        {
          level: 50,
          move: 16,
          moveName: "Shoulder Check"
        },
        {
          level: 57,
          move: 8,
          moveName: "Sneak Tap"
        }
      ],
      sprite: {
        plan: "biped",
        primary: "#e88a1e",
        secondary: "#ffe8c0",
        accent: "#6e3d08",
        shinyPrimary: "#ffe8c0",
        shinySecondary: "#e88a1e",
        shinyAccent: "#ffffff",
        markings: ["mottled", "stripes"],
        eyes: "star",
        tail: "ribbon",
        ears: "none",
        scale: 0.75,
        horns: 0,
        wings: false,
        patternNote: "The pattern shifts a little each evolution."
      },
      cry: [2, 5, 0, 5],
      dex: "Scrappy, the Scrap Trickster. It has a mask of bark it refuses to remove. A sneaky species most often found around town and forest habitats.",
      behavior: "In the wild, Scrappy is sneaky. It marks its territory near town edges and answers a trainer's whistle with a chirp.",
      diet: "stolen biscuits and shiny buttons",
      temperament: "sneaky",
      fieldGuide: {
        tracks: "three-toed prints, about 4 cm across, often beside town paths.",
        call: "A rising call, loudest at midnight.",
        season: "Most active in winter; numbers dip in summer.",
        trainerTips: [
          "Lower its HP before throwing a BossBall.",
          "Status such as sleep sharply raises catch odds.",
          "Its normal typing shapes which moves to bring.",
          "Feed it Bossberries to raise friendship."
        ]
      },
      shinyRate: 256
    },
    {
      id: 107,
      name: "Scrappin",
      genus: "Scrap Trickster",
      types: ["normal", "ghost"],
      stage: 2,
      chain: 36,
      evolvesFrom: 106,
      evolution: {
        to: 108,
        method: "level",
        item: null,
        level: 32
      },
      baseStats: {
        hp: 51,
        atk: 90,
        def: 48,
        spa: 94,
        spd: 54,
        spe: 93
      },
      catchRate: 120,
      baseXp: 143,
      growth: "medium-slow",
      rarity: "common",
      habitats: ["town", "forest"],
      abilities: ["keen-eye", "levitate"],
      heightM: 1.01,
      weightKg: 26.3,
      genderRatio: 0.5,
      baseFriendship: 50,
      eggGroups: ["field", "monster"],
      trainingYield: {
        spe: 2
      },
      learnset: [
        {
          level: 1,
          move: 156,
          moveName: "Poltergeist Toss"
        },
        {
          level: 1,
          move: 18,
          moveName: "Feint Step"
        },
        {
          level: 5,
          move: 9,
          moveName: "Double Slapstick"
        },
        {
          level: 9,
          move: 145,
          moveName: "Shade Tap"
        },
        {
          level: 13,
          move: 2,
          moveName: "Body Slammer"
        },
        {
          level: 17,
          move: 163,
          moveName: "Mirror Curse"
        },
        {
          level: 21,
          move: 11,
          moveName: "Trip Wire"
        },
        {
          level: 25,
          move: 4,
          moveName: "Swift Kick"
        },
        {
          level: 29,
          move: 149,
          moveName: "Soul Drain"
        },
        {
          level: 34,
          move: 5,
          moveName: "Headlong Rush"
        },
        {
          level: 39,
          move: 22,
          moveName: "Sturdy Shove"
        },
        {
          level: 44,
          move: 166,
          moveName: "Eternal Rest"
        },
        {
          level: 50,
          move: 159,
          moveName: "Hex Sigil"
        },
        {
          level: 57,
          move: 152,
          moveName: "Shadow Sneakline"
        }
      ],
      sprite: {
        plan: "biped",
        primary: "#e88a1e",
        secondary: "#ffe8c0",
        accent: "#6e3d08",
        shinyPrimary: "#ffe8c0",
        shinySecondary: "#e88a1e",
        shinyAccent: "#ffffff",
        markings: ["spots", "belly-patch"],
        eyes: "dot",
        tail: "none",
        ears: "crystal",
        scale: 1.03,
        horns: 1,
        wings: false,
        patternNote: "Its markings darken before rain."
      },
      cry: [5, 2, 9, 7, 0],
      dex: "Scrappin, the Scrap Trickster. It has a mask of bark it refuses to remove. A sneaky species most often found around town and forest habitats.",
      behavior: "In the wild, Scrappin is sneaky. It marks its territory near town edges and answers a trainer's whistle with a chirp.",
      diet: "stolen biscuits and shiny buttons",
      temperament: "sneaky",
      fieldGuide: {
        tracks: "three-toed prints, about 7 cm across, often beside town paths.",
        call: "A rising call, loudest at midnight.",
        season: "Most active in winter; numbers dip in summer.",
        trainerTips: [
          "Lower its HP before throwing a BossBall.",
          "Status such as sleep sharply raises catch odds.",
          "Its normal typing shapes which moves to bring.",
          "Feed it Bossberries to raise friendship."
        ]
      },
      shinyRate: 256
    },
    {
      id: 108,
      name: "Scrapper",
      genus: "Scrap Trickster",
      types: ["normal", "ghost"],
      stage: 3,
      chain: 36,
      evolvesFrom: 107,
      evolution: null,
      baseStats: {
        hp: 72,
        atk: 112,
        def: 63,
        spa: 109,
        spd: 60,
        spe: 117
      },
      catchRate: 60,
      baseXp: 237,
      growth: "medium-slow",
      rarity: "very-rare",
      habitats: ["town", "forest"],
      abilities: ["keen-eye", "levitate"],
      heightM: 1.57,
      weightKg: 56.5,
      genderRatio: 0.5,
      baseFriendship: 35,
      eggGroups: ["field", "monster"],
      trainingYield: {
        spe: 3
      },
      learnset: [
        {
          level: 1,
          move: 12,
          moveName: "Boomerang Toss"
        },
        {
          level: 1,
          move: 162,
          moveName: "Requiem Note"
        },
        {
          level: 5,
          move: 145,
          moveName: "Shade Tap"
        },
        {
          level: 9,
          move: 1,
          moveName: "Quick Jab"
        },
        {
          level: 13,
          move: 155,
          moveName: "Dream Eaterlet"
        },
        {
          level: 17,
          move: 148,
          moveName: "Nightmare Drift"
        },
        {
          level: 21,
          move: 5,
          moveName: "Headlong Rush"
        },
        {
          level: 25,
          move: 21,
          moveName: "Picnic Toss"
        },
        {
          level: 29,
          move: 166,
          moveName: "Eternal Rest"
        },
        {
          level: 34,
          move: 14,
          moveName: "Plain Strike"
        },
        {
          level: 39,
          move: 159,
          moveName: "Hex Sigil"
        },
        {
          level: 44,
          move: 7,
          moveName: "Cheer Rally"
        },
        {
          level: 50,
          move: 152,
          moveName: "Shadow Sneakline"
        },
        {
          level: 57,
          move: 8,
          moveName: "Sneak Tap"
        }
      ],
      sprite: {
        plan: "biped",
        primary: "#e88a1e",
        secondary: "#ffe8c0",
        accent: "#6e3d08",
        shinyPrimary: "#ffe8c0",
        shinySecondary: "#e88a1e",
        shinyAccent: "#ffffff",
        markings: ["stripes", "face-mask"],
        eyes: "angry",
        tail: "orb",
        ears: "pointed",
        scale: 1.31,
        horns: 2,
        wings: false,
        patternNote: "Trainers read its mood from its markings."
      },
      cry: [5, 7, 4, 9, 2, 2],
      dex: "Scrapper, the Scrap Trickster. It has a mask of bark it refuses to remove. A sneaky species most often found around town and forest habitats.",
      behavior: "In the wild, Scrapper is sneaky. It marks its territory near town edges and answers a trainer's whistle with a chirp.",
      diet: "stolen biscuits and shiny buttons",
      temperament: "sneaky",
      fieldGuide: {
        tracks: "three-toed prints, about 10 cm across, often beside town paths.",
        call: "A rising call, loudest at midnight.",
        season: "Most active in winter; numbers dip in summer.",
        trainerTips: [
          "Lower its HP before throwing a BossBall.",
          "Status such as sleep sharply raises catch odds.",
          "Its normal typing shapes which moves to bring.",
          "Feed it Bossberries to raise friendship."
        ]
      },
      shinyRate: 256
    },
    {
      id: 109,
      name: "Kelpie",
      genus: "Kelp Dragon",
      types: ["water"],
      stage: 1,
      chain: 37,
      evolvesFrom: null,
      evolution: {
        to: 110,
        method: "level",
        item: null,
        level: 17
      },
      baseStats: {
        hp: 50,
        atk: 46,
        def: 56,
        spa: 50,
        spd: 58,
        spe: 46
      },
      catchRate: 190,
      baseXp: 64,
      growth: "fast",
      rarity: "common",
      habitats: ["beach", "harbor"],
      abilities: ["tide-call", "multiscale"],
      heightM: 0.35,
      weightKg: 16.0,
      genderRatio: 0.5,
      baseFriendship: 70,
      eggGroups: ["water", "dragon"],
      trainingYield: {
        hp: 1
      },
      learnset: [
        {
          level: 1,
          move: 66,
          moveName: "Undertow Pull"
        },
        {
          level: 1,
          move: 72,
          moveName: "Leviathan Call"
        },
        {
          level: 5,
          move: 1,
          moveName: "Quick Jab"
        },
        {
          level: 9,
          move: 65,
          moveName: "River Song"
        },
        {
          level: 13,
          move: 57,
          moveName: "Surf Rider"
        },
        {
          level: 17,
          move: 58,
          moveName: "Droplet Barrage"
        },
        {
          level: 21,
          move: 50,
          moveName: "Tide Slap"
        },
        {
          level: 25,
          move: 59,
          moveName: "Geyser Burst"
        },
        {
          level: 29,
          move: 51,
          moveName: "Whirlpool Spin"
        },
        {
          level: 34,
          move: 52,
          moveName: "Mist Veil"
        },
        {
          level: 39,
          move: 7,
          moveName: "Cheer Rally"
        },
        {
          level: 44,
          move: 71,
          moveName: "Abyssal Jet"
        },
        {
          level: 50,
          move: 8,
          moveName: "Sneak Tap"
        },
        {
          level: 57,
          move: 64,
          moveName: "Pearl Cannon"
        }
      ],
      sprite: {
        plan: "winged",
        primary: "#e8641e",
        secondary: "#ffd23f",
        accent: "#7a2d0e",
        shinyPrimary: "#ffd23f",
        shinySecondary: "#e8641e",
        shinyAccent: "#ffffff",
        markings: ["spots", "tail-tip"],
        eyes: "dot",
        tail: "club",
        ears: "pointed",
        scale: 0.75,
        horns: 0,
        wings: true,
        patternNote: "Its markings darken before rain."
      },
      cry: [4, 9, 4, 5],
      dex: "Kelpie, the Kelp Dragon. It has kelp streamers that photosynthesise at the surface. A graceful species most often found around beach and harbor habitats.",
      behavior: "In the wild, Kelpie is graceful. It marks its territory near beach edges and answers a trainer's whistle with a rumble.",
      diet: "kelp, squid and sea grapes",
      temperament: "graceful",
      fieldGuide: {
        tracks: "round prints, about 4 cm across, often beside beach paths.",
        call: "A falling call, loudest at dawn.",
        season: "Most active in spring; numbers dip in autumn.",
        trainerTips: [
          "Lower its HP before throwing a BossBall.",
          "Status such as sleep sharply raises catch odds.",
          "Its water typing shapes which moves to bring.",
          "Feed it Bossberries to raise friendship."
        ]
      },
      shinyRate: 256
    },
    {
      id: 110,
      name: "Kelpion",
      genus: "Kelp Dragon",
      types: ["water", "dragon"],
      stage: 2,
      chain: 37,
      evolvesFrom: 109,
      evolution: {
        to: 111,
        method: "level",
        item: null,
        level: 33
      },
      baseStats: {
        hp: 71,
        atk: 72,
        def: 73,
        spa: 68,
        spd: 74,
        spe: 72
      },
      catchRate: 120,
      baseXp: 144,
      growth: "fast",
      rarity: "uncommon",
      habitats: ["beach", "harbor"],
      abilities: ["tide-call", "multiscale"],
      heightM: 1.04,
      weightKg: 40.8,
      genderRatio: 0.5,
      baseFriendship: 50,
      eggGroups: ["water", "dragon"],
      trainingYield: {
        hp: 2
      },
      learnset: [
        {
          level: 1,
          move: 54,
          moveName: "Rain Dancelet"
        },
        {
          level: 1,
          move: 216,
          moveName: "Final Wyrm"
        },
        {
          level: 5,
          move: 209,
          moveName: "Starfall Drake"
        },
        {
          level: 9,
          move: 202,
          moveName: "Celestial Scale"
        },
        {
          level: 13,
          move: 50,
          moveName: "Tide Slap"
        },
        {
          level: 17,
          move: 11,
          moveName: "Trip Wire"
        },
        {
          level: 21,
          move: 195,
          moveName: "Scale Shield"
        },
        {
          level: 25,
          move: 4,
          moveName: "Swift Kick"
        },
        {
          level: 29,
          move: 68,
          moveName: "Hydro Spiral"
        },
        {
          level: 34,
          move: 213,
          moveName: "Astral Dragon"
        },
        {
          level: 39,
          move: 61,
          moveName: "Brine Splash"
        },
        {
          level: 44,
          move: 206,
          moveName: "Primal Roar"
        },
        {
          level: 50,
          move: 199,
          moveName: "Sky Serpent"
        },
        {
          level: 57,
          move: 7,
          moveName: "Cheer Rally"
        }
      ],
      sprite: {
        plan: "winged",
        primary: "#e8641e",
        secondary: "#ffd23f",
        accent: "#7a2d0e",
        shinyPrimary: "#ffd23f",
        shinySecondary: "#e8641e",
        shinyAccent: "#ffffff",
        markings: ["stripes", "ear-tips"],
        eyes: "angry",
        tail: "fork",
        ears: "round",
        scale: 1.03,
        horns: 1,
        wings: true,
        patternNote: "Trainers read its mood from its markings."
      },
      cry: [5, 5, 9, 12, 5],
      dex: "Kelpion, the Kelp Dragon. It has kelp streamers that photosynthesise at the surface. A graceful species most often found around beach and harbor habitats.",
      behavior: "In the wild, Kelpion is graceful. It marks its territory near beach edges and answers a trainer's whistle with a rumble.",
      diet: "kelp, squid and sea grapes",
      temperament: "graceful",
      fieldGuide: {
        tracks: "round prints, about 7 cm across, often beside beach paths.",
        call: "A falling call, loudest at dawn.",
        season: "Most active in spring; numbers dip in autumn.",
        trainerTips: [
          "Lower its HP before throwing a BossBall.",
          "Status such as sleep sharply raises catch odds.",
          "Its water typing shapes which moves to bring.",
          "Feed it Bossberries to raise friendship."
        ]
      },
      shinyRate: 256
    },
    {
      id: 111,
      name: "Kelpior",
      genus: "Kelp Dragon",
      types: ["water", "dragon"],
      stage: 3,
      chain: 37,
      evolvesFrom: 110,
      evolution: null,
      baseStats: {
        hp: 86,
        atk: 90,
        def: 86,
        spa: 98,
        spd: 90,
        spe: 90
      },
      catchRate: 60,
      baseXp: 238,
      growth: "fast",
      rarity: "uncommon",
      habitats: ["beach", "harbor"],
      abilities: ["tide-call", "multiscale"],
      heightM: 1.62,
      weightKg: 47.5,
      genderRatio: 0.5,
      baseFriendship: 35,
      eggGroups: ["water", "dragon"],
      trainingYield: {
        hp: 3
      },
      learnset: [
        {
          level: 1,
          move: 216,
          moveName: "Final Wyrm"
        },
        {
          level: 1,
          move: 198,
          moveName: "Meteor Drake"
        },
        {
          level: 5,
          move: 209,
          moveName: "Starfall Drake"
        },
        {
          level: 9,
          move: 57,
          moveName: "Surf Rider"
        },
        {
          level: 13,
          move: 202,
          moveName: "Celestial Scale"
        },
        {
          level: 17,
          move: 50,
          moveName: "Tide Slap"
        },
        {
          level: 21,
          move: 10,
          moveName: "Focus Breath"
        },
        {
          level: 25,
          move: 3,
          moveName: "Echo Shout"
        },
        {
          level: 29,
          move: 212,
          moveName: "World Serpent"
        },
        {
          level: 34,
          move: 205,
          moveName: "Void Dragon"
        },
        {
          level: 39,
          move: 53,
          moveName: "Current Rush"
        },
        {
          level: 44,
          move: 7,
          moveName: "Cheer Rally"
        },
        {
          level: 50,
          move: 71,
          moveName: "Abyssal Jet"
        },
        {
          level: 57,
          move: 64,
          moveName: "Pearl Cannon"
        }
      ],
      sprite: {
        plan: "winged",
        primary: "#e8641e",
        secondary: "#ffd23f",
        accent: "#7a2d0e",
        shinyPrimary: "#ffd23f",
        shinySecondary: "#e8641e",
        shinyAccent: "#ffffff",
        markings: ["belly-patch", "back-saddle"],
        eyes: "gentle",
        tail: "flame",
        ears: "horns",
        scale: 1.31,
        horns: 2,
        wings: true,
        patternNote: "No two individuals share the exact pattern."
      },
      cry: [12, 4, 5, 12, 11, 0],
      dex: "Kelpior, the Kelp Dragon. It has kelp streamers that photosynthesise at the surface. A graceful species most often found around beach and harbor habitats.",
      behavior: "In the wild, Kelpior is graceful. It marks its territory near beach edges and answers a trainer's whistle with a rumble.",
      diet: "kelp, squid and sea grapes",
      temperament: "graceful",
      fieldGuide: {
        tracks: "round prints, about 10 cm across, often beside beach paths.",
        call: "A falling call, loudest at dawn.",
        season: "Most active in spring; numbers dip in autumn.",
        trainerTips: [
          "Lower its HP before throwing a BossBall.",
          "Status such as sleep sharply raises catch odds.",
          "Its water typing shapes which moves to bring.",
          "Feed it Bossberries to raise friendship."
        ]
      },
      shinyRate: 256
    },
    {
      id: 112,
      name: "Magma",
      genus: "Magma Moth",
      types: ["fire"],
      stage: 1,
      chain: 38,
      evolvesFrom: null,
      evolution: {
        to: 113,
        method: "level",
        item: null,
        level: 18
      },
      baseStats: {
        hp: 47,
        atk: 49,
        def: 42,
        spa: 52,
        spd: 48,
        spe: 84
      },
      catchRate: 190,
      baseXp: 65,
      growth: "medium",
      rarity: "uncommon",
      habitats: ["volcano", "grassland"],
      abilities: ["heatproof", "motor-drive"],
      heightM: 0.52,
      weightKg: 14.3,
      genderRatio: 0.875,
      baseFriendship: 70,
      eggGroups: ["grass", "fairy"],
      trainingYield: {
        atk: 1
      },
      learnset: [
        {
          level: 1,
          move: 36,
          moveName: "Scorch Mark"
        },
        {
          level: 1,
          move: 42,
          moveName: "Furnace Breath"
        },
        {
          level: 5,
          move: 9,
          moveName: "Double Slapstick"
        },
        {
          level: 9,
          move: 1,
          moveName: "Quick Jab"
        },
        {
          level: 13,
          move: 10,
          moveName: "Focus Breath"
        },
        {
          level: 17,
          move: 2,
          moveName: "Body Slammer"
        },
        {
          level: 21,
          move: 3,
          moveName: "Echo Shout"
        },
        {
          level: 25,
          move: 43,
          moveName: "Spark Shower"
        },
        {
          level: 29,
          move: 35,
          moveName: "Warmth Veil"
        },
        {
          level: 34,
          move: 44,
          moveName: "Blast Furnace"
        },
        {
          level: 39,
          move: 28,
          moveName: "Flame Waltz"
        },
        {
          level: 44,
          move: 37,
          moveName: "Pyre Dance"
        },
        {
          level: 50,
          move: 29,
          moveName: "Ash Cloud"
        },
        {
          level: 57,
          move: 8,
          moveName: "Sneak Tap"
        }
      ],
      sprite: {
        plan: "insect",
        primary: "#2e7fd9",
        secondary: "#bfe8ff",
        accent: "#123a63",
        shinyPrimary: "#bfe8ff",
        shinySecondary: "#2e7fd9",
        shinyAccent: "#ffffff",
        markings: ["stripes", "freckles"],
        eyes: "angry",
        tail: "none",
        ears: "horns",
        scale: 0.75,
        horns: 0,
        wings: false,
        patternNote: "Trainers read its mood from its markings."
      },
      cry: [5, 11, 12, 4],
      dex: "Magma, the Magma Moth. It has wings dusted with magnetic ash. A dazzling species most often found around volcano and grassland habitats.",
      behavior: "In the wild, Magma is dazzling. It marks its territory near volcano edges and answers a trainer's whistle with a chime.",
      diet: "ash, nectar and copper dust",
      temperament: "dazzling",
      fieldGuide: {
        tracks: "clawed prints, about 4 cm across, often beside volcano paths.",
        call: "A two-note call, loudest at dusk.",
        season: "Most active in summer; numbers dip in winter.",
        trainerTips: [
          "Lower its HP before throwing a BossBall.",
          "Status such as sleep sharply raises catch odds.",
          "Its fire typing shapes which moves to bring.",
          "Feed it Bossberries to raise friendship."
        ]
      },
      shinyRate: 256
    },
    {
      id: 113,
      name: "Magmoth",
      genus: "Magma Moth",
      types: ["fire", "electric"],
      stage: 2,
      chain: 38,
      evolvesFrom: 112,
      evolution: {
        to: 114,
        method: "level",
        item: null,
        level: 34
      },
      baseStats: {
        hp: 63,
        atk: 70,
        def: 57,
        spa: 67,
        spd: 66,
        spe: 108
      },
      catchRate: 120,
      baseXp: 145,
      growth: "medium",
      rarity: "rare",
      habitats: ["volcano", "grassland"],
      abilities: ["heatproof", "motor-drive"],
      heightM: 1.27,
      weightKg: 28.1,
      genderRatio: 0.875,
      baseFriendship: 50,
      eggGroups: ["grass", "fairy"],
      trainingYield: {
        atk: 2
      },
      learnset: [
        {
          level: 1,
          move: 6,
          moveName: "Guard Stance"
        },
        {
          level: 1,
          move: 108,
          moveName: "Short Circuit"
        },
        {
          level: 5,
          move: 25,
          moveName: "Cinder Lash"
        },
        {
          level: 9,
          move: 9,
          moveName: "Double Slapstick"
        },
        {
          level: 13,
          move: 2,
          moveName: "Body Slammer"
        },
        {
          level: 17,
          move: 115,
          moveName: "Grid Surge"
        },
        {
          level: 21,
          move: 35,
          moveName: "Warmth Veil"
        },
        {
          level: 25,
          move: 28,
          moveName: "Flame Waltz"
        },
        {
          level: 29,
          move: 101,
          moveName: "Charge Up"
        },
        {
          level: 34,
          move: 46,
          moveName: "Cinder Rain"
        },
        {
          level: 39,
          move: 119,
          moveName: "Aurora Current"
        },
        {
          level: 44,
          move: 39,
          moveName: "Coal Cannon"
        },
        {
          level: 50,
          move: 112,
          moveName: "Tesla Coil"
        },
        {
          level: 57,
          move: 32,
          moveName: "Solar Flarelet"
        }
      ],
      sprite: {
        plan: "insect",
        primary: "#2e7fd9",
        secondary: "#bfe8ff",
        accent: "#123a63",
        shinyPrimary: "#bfe8ff",
        shinySecondary: "#2e7fd9",
        shinyAccent: "#ffffff",
        markings: ["belly-patch", "ring-bands"],
        eyes: "gentle",
        tail: "orb",
        ears: "antlers",
        scale: 1.03,
        horns: 1,
        wings: false,
        patternNote: "No two individuals share the exact pattern."
      },
      cry: [11, 0, 5, 7, 7],
      dex: "Magmoth, the Magma Moth. It has wings dusted with magnetic ash. A dazzling species most often found around volcano and grassland habitats.",
      behavior: "In the wild, Magmoth is dazzling. It marks its territory near volcano edges and answers a trainer's whistle with a chime.",
      diet: "ash, nectar and copper dust",
      temperament: "dazzling",
      fieldGuide: {
        tracks: "clawed prints, about 7 cm across, often beside volcano paths.",
        call: "A two-note call, loudest at dusk.",
        season: "Most active in summer; numbers dip in winter.",
        trainerTips: [
          "Lower its HP before throwing a BossBall.",
          "Status such as sleep sharply raises catch odds.",
          "Its fire typing shapes which moves to bring.",
          "Feed it Bossberries to raise friendship."
        ]
      },
      shinyRate: 256
    },
    {
      id: 114,
      name: "Magmaris",
      genus: "Magma Moth",
      types: ["fire", "electric"],
      stage: 3,
      chain: 38,
      evolvesFrom: 113,
      evolution: null,
      baseStats: {
        hp: 87,
        atk: 93,
        def: 79,
        spa: 85,
        spd: 79,
        spe: 133
      },
      catchRate: 60,
      baseXp: 239,
      growth: "medium",
      rarity: "rare",
      habitats: ["volcano", "grassland"],
      abilities: ["heatproof", "motor-drive"],
      heightM: 1.8,
      weightKg: 48.4,
      genderRatio: 0.875,
      baseFriendship: 35,
      eggGroups: ["grass", "fairy"],
      trainingYield: {
        atk: 3
      },
      learnset: [
        {
          level: 1,
          move: 42,
          moveName: "Furnace Breath"
        },
        {
          level: 1,
          move: 12,
          moveName: "Boomerang Toss"
        },
        {
          level: 5,
          move: 9,
          moveName: "Double Slapstick"
        },
        {
          level: 9,
          move: 97,
          moveName: "Spark Nip"
        },
        {
          level: 13,
          move: 2,
          moveName: "Body Slammer"
        },
        {
          level: 17,
          move: 115,
          moveName: "Grid Surge"
        },
        {
          level: 21,
          move: 35,
          moveName: "Warmth Veil"
        },
        {
          level: 25,
          move: 28,
          moveName: "Flame Waltz"
        },
        {
          level: 29,
          move: 5,
          moveName: "Headlong Rush"
        },
        {
          level: 34,
          move: 118,
          moveName: "Gigavolt Arc"
        },
        {
          level: 39,
          move: 38,
          moveName: "Heat Mirage"
        },
        {
          level: 44,
          move: 111,
          moveName: "Lightning Rod"
        },
        {
          level: 50,
          move: 31,
          moveName: "Blaze Horn"
        },
        {
          level: 57,
          move: 104,
          moveName: "Circuit Breaker"
        }
      ],
      sprite: {
        plan: "insect",
        primary: "#2e7fd9",
        secondary: "#bfe8ff",
        accent: "#123a63",
        shinyPrimary: "#bfe8ff",
        shinySecondary: "#2e7fd9",
        shinyAccent: "#ffffff",
        markings: ["face-mask", "star-mark"],
        eyes: "spiral",
        tail: "leaf",
        ears: "fins",
        scale: 1.31,
        horns: 2,
        wings: false,
        patternNote: "Its pattern glows faintly after a BossBall catch."
      },
      cry: [0, 12, 11, 11, 4, 12],
      dex: "Magmaris, the Magma Moth. It has wings dusted with magnetic ash. A dazzling species most often found around volcano and grassland habitats.",
      behavior: "In the wild, Magmaris is dazzling. It marks its territory near volcano edges and answers a trainer's whistle with a chime.",
      diet: "ash, nectar and copper dust",
      temperament: "dazzling",
      fieldGuide: {
        tracks: "clawed prints, about 10 cm across, often beside volcano paths.",
        call: "A two-note call, loudest at dusk.",
        season: "Most active in summer; numbers dip in winter.",
        trainerTips: [
          "Lower its HP before throwing a BossBall.",
          "Status such as sleep sharply raises catch odds.",
          "Its fire typing shapes which moves to bring.",
          "Feed it Bossberries to raise friendship."
        ]
      },
      shinyRate: 256
    },
    {
      id: 115,
      name: "Sylvan",
      genus: "Sylvan Serpent",
      types: ["leaf"],
      stage: 1,
      chain: 39,
      evolvesFrom: null,
      evolution: {
        to: 116,
        method: "level",
        item: null,
        level: 19
      },
      baseStats: {
        hp: 44,
        atk: 43,
        def: 44,
        spa: 75,
        spd: 61,
        spe: 49
      },
      catchRate: 190,
      baseXp: 66,
      growth: "slow",
      rarity: "rare",
      habitats: ["forest", "lake"],
      abilities: ["overgrow-heart", "dragon-heart"],
      heightM: 0.58,
      weightKg: 14.9,
      genderRatio: 0.25,
      baseFriendship: 70,
      eggGroups: ["mineral", "amorphous"],
      trainingYield: {
        def: 1
      },
      learnset: [
        {
          level: 1,
          move: 12,
          moveName: "Boomerang Toss"
        },
        {
          level: 1,
          move: 78,
          moveName: "Thorn Barrage"
        },
        {
          level: 5,
          move: 10,
          moveName: "Focus Breath"
        },
        {
          level: 9,
          move: 11,
          moveName: "Trip Wire"
        },
        {
          level: 13,
          move: 3,
          moveName: "Echo Shout"
        },
        {
          level: 17,
          move: 4,
          moveName: "Swift Kick"
        },
        {
          level: 21,
          move: 92,
          moveName: "Herb Remedy"
        },
        {
          level: 25,
          move: 5,
          moveName: "Headlong Rush"
        },
        {
          level: 29,
          move: 93,
          moveName: "Jungle Drum"
        },
        {
          level: 34,
          move: 85,
          moveName: "Canopy Shade"
        },
        {
          level: 39,
          move: 77,
          moveName: "Photosynth"
        },
        {
          level: 44,
          move: 94,
          moveName: "Chlorophyll Rush"
        },
        {
          level: 50,
          move: 86,
          moveName: "Acorn Bomb"
        },
        {
          level: 57,
          move: 79,
          moveName: "Petal Cyclone"
        }
      ],
      sprite: {
        plan: "serpent",
        primary: "#3fae4a",
        secondary: "#d8f7a0",
        accent: "#14532d",
        shinyPrimary: "#d8f7a0",
        shinySecondary: "#3fae4a",
        shinyAccent: "#ffffff",
        markings: ["belly-patch", "chevron"],
        eyes: "gentle",
        tail: "fork",
        ears: "fins",
        scale: 0.75,
        horns: 0,
        wings: false,
        patternNote: "No two individuals share the exact pattern."
      },
      cry: [2, 9, 0, 4],
      dex: "Sylvan, the Sylvan Serpent. It has antlers that bud with new leaves each dawn. A ancient species most often found around forest and lake habitats.",
      behavior: "In the wild, Sylvan is ancient. It marks its territory near forest edges and answers a trainer's whistle with a growl.",
      diet: "spring water and moonlit leaves",
      temperament: "ancient",
      fieldGuide: {
        tracks: "webbed prints, about 4 cm across, often beside forest paths.",
        call: "A buzzing call, loudest at midday.",
        season: "Most active in autumn; numbers dip in spring.",
        trainerTips: [
          "Lower its HP before throwing a BossBall.",
          "Status such as sleep sharply raises catch odds.",
          "Its leaf typing shapes which moves to bring.",
          "Feed it Bossberries to raise friendship."
        ]
      },
      shinyRate: 256
    },
    {
      id: 116,
      name: "Sylvanis",
      genus: "Sylvan Serpent",
      types: ["leaf", "dragon"],
      stage: 2,
      chain: 39,
      evolvesFrom: 115,
      evolution: {
        to: 117,
        method: "item",
        item: "dawn-stone",
        level: null
      },
      baseStats: {
        hp: 72,
        atk: 59,
        def: 71,
        spa: 106,
        spd: 71,
        spe: 75
      },
      catchRate: 120,
      baseXp: 146,
      growth: "slow",
      rarity: "common",
      habitats: ["forest", "lake"],
      abilities: ["overgrow-heart", "dragon-heart"],
      heightM: 1.07,
      weightKg: 33.3,
      genderRatio: 0.25,
      baseFriendship: 50,
      eggGroups: ["mineral", "amorphous"],
      trainingYield: {
        def: 2
      },
      learnset: [
        {
          level: 1,
          move: 96,
          moveName: "World Tree Slam"
        },
        {
          level: 1,
          move: 78,
          moveName: "Thorn Barrage"
        },
        {
          level: 5,
          move: 1,
          moveName: "Quick Jab"
        },
        {
          level: 9,
          move: 89,
          moveName: "Ivy Bind"
        },
        {
          level: 13,
          move: 82,
          moveName: "Seed Cannon"
        },
        {
          level: 17,
          move: 75,
          moveName: "Spore Cloud"
        },
        {
          level: 21,
          move: 11,
          moveName: "Trip Wire"
        },
        {
          level: 25,
          move: 4,
          moveName: "Swift Kick"
        },
        {
          level: 29,
          move: 92,
          moveName: "Herb Remedy"
        },
        {
          level: 34,
          move: 213,
          moveName: "Astral Dragon"
        },
        {
          level: 39,
          move: 85,
          moveName: "Canopy Shade"
        },
        {
          level: 44,
          move: 206,
          moveName: "Primal Roar"
        },
        {
          level: 50,
          move: 199,
          moveName: "Sky Serpent"
        },
        {
          level: 57,
          move: 8,
          moveName: "Sneak Tap"
        }
      ],
      sprite: {
        plan: "serpent",
        primary: "#3fae4a",
        secondary: "#d8f7a0",
        accent: "#14532d",
        shinyPrimary: "#d8f7a0",
        shinySecondary: "#3fae4a",
        shinyAccent: "#ffffff",
        markings: ["face-mask", "mottled"],
        eyes: "spiral",
        tail: "flame",
        ears: "tufts",
        scale: 1.03,
        horns: 1,
        wings: false,
        patternNote: "Its pattern glows faintly after a BossBall catch."
      },
      cry: [0, 9, 0, 9, 5],
      dex: "Sylvanis, the Sylvan Serpent. It has antlers that bud with new leaves each dawn. A ancient species most often found around forest and lake habitats.",
      behavior: "In the wild, Sylvanis is ancient. It marks its territory near forest edges and answers a trainer's whistle with a growl.",
      diet: "spring water and moonlit leaves",
      temperament: "ancient",
      fieldGuide: {
        tracks: "webbed prints, about 7 cm across, often beside forest paths.",
        call: "A buzzing call, loudest at midday.",
        season: "Most active in autumn; numbers dip in spring.",
        trainerTips: [
          "Lower its HP before throwing a BossBall.",
          "Status such as sleep sharply raises catch odds.",
          "Its leaf typing shapes which moves to bring.",
          "Feed it Bossberries to raise friendship."
        ]
      },
      shinyRate: 256
    },
    {
      id: 117,
      name: "Sylvanor",
      genus: "Sylvan Serpent",
      types: ["leaf", "dragon"],
      stage: 3,
      chain: 39,
      evolvesFrom: 116,
      evolution: null,
      baseStats: {
        hp: 88,
        atk: 77,
        def: 78,
        spa: 123,
        spd: 96,
        spe: 95
      },
      catchRate: 60,
      baseXp: 240,
      growth: "slow",
      rarity: "very-rare",
      habitats: ["forest", "lake"],
      abilities: ["overgrow-heart", "dragon-heart"],
      heightM: 1.53,
      weightKg: 51.5,
      genderRatio: 0.25,
      baseFriendship: 35,
      eggGroups: ["mineral", "amorphous"],
      trainingYield: {
        def: 3
      },
      learnset: [
        {
          level: 1,
          move: 78,
          moveName: "Thorn Barrage"
        },
        {
          level: 1,
          move: 216,
          moveName: "Final Wyrm"
        },
        {
          level: 5,
          move: 209,
          moveName: "Starfall Drake"
        },
        {
          level: 9,
          move: 81,
          moveName: "Forest Murmur"
        },
        {
          level: 13,
          move: 202,
          moveName: "Celestial Scale"
        },
        {
          level: 17,
          move: 74,
          moveName: "Leaf Bladelet"
        },
        {
          level: 21,
          move: 11,
          moveName: "Trip Wire"
        },
        {
          level: 25,
          move: 195,
          moveName: "Scale Shield"
        },
        {
          level: 29,
          move: 4,
          moveName: "Swift Kick"
        },
        {
          level: 34,
          move: 92,
          moveName: "Herb Remedy"
        },
        {
          level: 39,
          move: 85,
          moveName: "Canopy Shade"
        },
        {
          level: 44,
          move: 7,
          moveName: "Cheer Rally"
        },
        {
          level: 50,
          move: 95,
          moveName: "Ancient Grove"
        },
        {
          level: 57,
          move: 88,
          moveName: "Verdant Surge"
        }
      ],
      sprite: {
        plan: "serpent",
        primary: "#3fae4a",
        secondary: "#d8f7a0",
        accent: "#14532d",
        shinyPrimary: "#d8f7a0",
        shinySecondary: "#3fae4a",
        shinyAccent: "#ffffff",
        markings: ["tail-tip", "spots"],
        eyes: "round",
        tail: "fin",
        ears: "none",
        scale: 1.31,
        horns: 2,
        wings: false,
        patternNote: "Wild ones rub their markings against Bossberry trees."
      },
      cry: [7, 7, 4, 5, 7, 12],
      dex: "Sylvanor, the Sylvan Serpent. It has antlers that bud with new leaves each dawn. A ancient species most often found around forest and lake habitats.",
      behavior: "In the wild, Sylvanor is ancient. It marks its territory near forest edges and answers a trainer's whistle with a growl.",
      diet: "spring water and moonlit leaves",
      temperament: "ancient",
      fieldGuide: {
        tracks: "webbed prints, about 10 cm across, often beside forest paths.",
        call: "A buzzing call, loudest at midday.",
        season: "Most active in autumn; numbers dip in spring.",
        trainerTips: [
          "Lower its HP before throwing a BossBall.",
          "Status such as sleep sharply raises catch odds.",
          "Its leaf typing shapes which moves to bring.",
          "Feed it Bossberries to raise friendship."
        ]
      },
      shinyRate: 256
    },
    {
      id: 118,
      name: "Terrace",
      genus: "Terrace Golem",
      types: ["rock"],
      stage: 1,
      chain: 40,
      evolvesFrom: null,
      evolution: {
        to: 119,
        method: "level",
        item: null,
        level: 20
      },
      baseStats: {
        hp: 72,
        atk: 42,
        def: 70,
        spa: 42,
        spd: 61,
        spe: 28
      },
      catchRate: 190,
      baseXp: 67,
      growth: "medium-slow",
      rarity: "common",
      habitats: ["forest", "summit"],
      abilities: ["sturdy-shell", "leaf-guard"],
      heightM: 0.73,
      weightKg: 9.1,
      genderRatio: 0.0,
      baseFriendship: 70,
      eggGroups: ["flying", "field"],
      trainingYield: {
        spa: 1
      },
      learnset: [
        {
          level: 1,
          move: 6,
          moveName: "Guard Stance"
        },
        {
          level: 1,
          move: 12,
          moveName: "Boomerang Toss"
        },
        {
          level: 5,
          move: 129,
          moveName: "Fossil Strike"
        },
        {
          level: 9,
          move: 121,
          moveName: "Pebble Toss"
        },
        {
          level: 13,
          move: 122,
          moveName: "Stone Edgelet"
        },
        {
          level: 17,
          move: 5,
          moveName: "Headlong Rush"
        },
        {
          level: 21,
          move: 142,
          moveName: "Continental Drift"
        },
        {
          level: 25,
          move: 134,
          moveName: "Gem Cannon"
        },
        {
          level: 29,
          move: 7,
          moveName: "Cheer Rally"
        },
        {
          level: 34,
          move: 143,
          moveName: "Monolith Slam"
        },
        {
          level: 39,
          move: 135,
          moveName: "Slate Shield"
        },
        {
          level: 44,
          move: 127,
          moveName: "Landslide Rush"
        },
        {
          level: 50,
          move: 136,
          moveName: "Tectonic Shift"
        },
        {
          level: 57,
          move: 128,
          moveName: "Granite Guard"
        }
      ],
      sprite: {
        plan: "golem",
        primary: "#e8c51c",
        secondary: "#fff3a0",
        accent: "#7a5c00",
        shinyPrimary: "#fff3a0",
        shinySecondary: "#e8c51c",
        shinyAccent: "#ffffff",
        markings: ["face-mask", "stripes"],
        eyes: "spiral",
        tail: "orb",
        ears: "none",
        scale: 0.75,
        horns: 0,
        wings: false,
        patternNote: "Its pattern glows faintly after a BossBall catch."
      },
      cry: [11, 2, 12, 12],
      dex: "Terrace, the Terrace Golem. It has terraced gardens growing on its back. A nurturing species most often found around forest and summit habitats.",
      behavior: "In the wild, Terrace is nurturing. It marks its territory near forest edges and answers a trainer's whistle with a trill.",
      diet: "soil, moss and rainwater",
      temperament: "nurturing",
      fieldGuide: {
        tracks: "hoof-like prints, about 4 cm across, often beside forest paths.",
        call: "A bell-like call, loudest at midnight.",
        season: "Most active in winter; numbers dip in summer.",
        trainerTips: [
          "Lower its HP before throwing a BossBall.",
          "Status such as sleep sharply raises catch odds.",
          "Its rock typing shapes which moves to bring.",
          "Feed it Bossberries to raise friendship."
        ]
      },
      shinyRate: 256
    },
    {
      id: 119,
      name: "Terracin",
      genus: "Terrace Golem",
      types: ["rock", "leaf"],
      stage: 2,
      chain: 40,
      evolvesFrom: 118,
      evolution: {
        to: 120,
        method: "level",
        item: null,
        level: 36
      },
      baseStats: {
        hp: 92,
        atk: 65,
        def: 95,
        spa: 66,
        spd: 93,
        spe: 51
      },
      catchRate: 120,
      baseXp: 147,
      growth: "medium-slow",
      rarity: "uncommon",
      habitats: ["forest", "summit"],
      abilities: ["sturdy-shell", "leaf-guard"],
      heightM: 1.01,
      weightKg: 26.8,
      genderRatio: 0.0,
      baseFriendship: 50,
      eggGroups: ["flying", "field"],
      trainingYield: {
        spa: 2
      },
      learnset: [
        {
          level: 1,
          move: 132,
          moveName: "Dust Devil"
        },
        {
          level: 1,
          move: 6,
          moveName: "Guard Stance"
        },
        {
          level: 5,
          move: 81,
          moveName: "Forest Murmur"
        },
        {
          level: 9,
          move: 121,
          moveName: "Pebble Toss"
        },
        {
          level: 13,
          move: 10,
          moveName: "Focus Breath"
        },
        {
          level: 17,
          move: 74,
          moveName: "Leaf Bladelet"
        },
        {
          level: 21,
          move: 139,
          moveName: "Basalt Column"
        },
        {
          level: 25,
          move: 125,
          moveName: "Quarry Slam"
        },
        {
          level: 29,
          move: 77,
          moveName: "Photosynth"
        },
        {
          level: 34,
          move: 142,
          moveName: "Continental Drift"
        },
        {
          level: 39,
          move: 95,
          moveName: "Ancient Grove"
        },
        {
          level: 44,
          move: 135,
          moveName: "Slate Shield"
        },
        {
          level: 50,
          move: 88,
          moveName: "Verdant Surge"
        },
        {
          level: 57,
          move: 128,
          moveName: "Granite Guard"
        }
      ],
      sprite: {
        plan: "golem",
        primary: "#e8c51c",
        secondary: "#fff3a0",
        accent: "#7a5c00",
        shinyPrimary: "#fff3a0",
        shinySecondary: "#e8c51c",
        shinyAccent: "#ffffff",
        markings: ["tail-tip", "belly-patch"],
        eyes: "round",
        tail: "leaf",
        ears: "crystal",
        scale: 1.03,
        horns: 1,
        wings: false,
        patternNote: "Wild ones rub their markings against Bossberry trees."
      },
      cry: [7, 9, 2, 4, 11],
      dex: "Terracin, the Terrace Golem. It has terraced gardens growing on its back. A nurturing species most often found around forest and summit habitats.",
      behavior: "In the wild, Terracin is nurturing. It marks its territory near forest edges and answers a trainer's whistle with a trill.",
      diet: "soil, moss and rainwater",
      temperament: "nurturing",
      fieldGuide: {
        tracks: "hoof-like prints, about 7 cm across, often beside forest paths.",
        call: "A bell-like call, loudest at midnight.",
        season: "Most active in winter; numbers dip in summer.",
        trainerTips: [
          "Lower its HP before throwing a BossBall.",
          "Status such as sleep sharply raises catch odds.",
          "Its rock typing shapes which moves to bring.",
          "Feed it Bossberries to raise friendship."
        ]
      },
      shinyRate: 256
    },
    {
      id: 120,
      name: "Terracorn",
      genus: "Terrace Golem",
      types: ["rock", "leaf"],
      stage: 3,
      chain: 40,
      evolvesFrom: 119,
      evolution: null,
      baseStats: {
        hp: 120,
        atk: 75,
        def: 126,
        spa: 72,
        spd: 103,
        spe: 59
      },
      catchRate: 60,
      baseXp: 241,
      growth: "medium-slow",
      rarity: "uncommon",
      habitats: ["forest", "summit"],
      abilities: ["sturdy-shell", "leaf-guard"],
      heightM: 1.77,
      weightKg: 57.7,
      genderRatio: 0.0,
      baseFriendship: 35,
      eggGroups: ["flying", "field"],
      trainingYield: {
        spa: 3
      },
      learnset: [
        {
          level: 1,
          move: 84,
          moveName: "Pollen Burst"
        },
        {
          level: 1,
          move: 138,
          moveName: "Canyon Echo"
        },
        {
          level: 5,
          move: 121,
          moveName: "Pebble Toss"
        },
        {
          level: 9,
          move: 9,
          moveName: "Double Slapstick"
        },
        {
          level: 13,
          move: 73,
          moveName: "Vine Snap"
        },
        {
          level: 17,
          move: 2,
          moveName: "Body Slammer"
        },
        {
          level: 21,
          move: 91,
          moveName: "Timber Fall"
        },
        {
          level: 25,
          move: 131,
          moveName: "Obsidian Blade"
        },
        {
          level: 29,
          move: 124,
          moveName: "Sand Veil"
        },
        {
          level: 34,
          move: 77,
          moveName: "Photosynth"
        },
        {
          level: 39,
          move: 142,
          moveName: "Continental Drift"
        },
        {
          level: 44,
          move: 135,
          moveName: "Slate Shield"
        },
        {
          level: 50,
          move: 128,
          moveName: "Granite Guard"
        },
        {
          level: 57,
          move: 80,
          moveName: "Sap Drain"
        }
      ],
      sprite: {
        plan: "golem",
        primary: "#e8c51c",
        secondary: "#fff3a0",
        accent: "#7a5c00",
        shinyPrimary: "#fff3a0",
        shinySecondary: "#e8c51c",
        shinyAccent: "#ffffff",
        markings: ["ear-tips", "face-mask"],
        eyes: "sharp",
        tail: "curl",
        ears: "pointed",
        scale: 1.31,
        horns: 2,
        wings: false,
        patternNote: "The pattern shifts a little each evolution."
      },
      cry: [2, 4, 0, 9, 11, 0],
      dex: "Terracorn, the Terrace Golem. It has terraced gardens growing on its back. A nurturing species most often found around forest and summit habitats.",
      behavior: "In the wild, Terracorn is nurturing. It marks its territory near forest edges and answers a trainer's whistle with a trill.",
      diet: "soil, moss and rainwater",
      temperament: "nurturing",
      fieldGuide: {
        tracks: "hoof-like prints, about 10 cm across, often beside forest paths.",
        call: "A bell-like call, loudest at midnight.",
        season: "Most active in winter; numbers dip in summer.",
        trainerTips: [
          "Lower its HP before throwing a BossBall.",
          "Status such as sleep sharply raises catch odds.",
          "Its rock typing shapes which moves to bring.",
          "Feed it Bossberries to raise friendship."
        ]
      },
      shinyRate: 256
    },
    {
      id: 121,
      name: "Nocturne",
      genus: "Nocturne Moth",
      types: ["ghost"],
      stage: 1,
      chain: 41,
      evolvesFrom: null,
      evolution: {
        to: 122,
        method: "level",
        item: null,
        level: 16
      },
      baseStats: {
        hp: 45,
        atk: 70,
        def: 35,
        spa: 65,
        spd: 32,
        spe: 75
      },
      catchRate: 190,
      baseXp: 68,
      growth: "fast",
      rarity: "uncommon",
      habitats: ["forest", "town"],
      abilities: ["cursed-body", "motor-drive"],
      heightM: 0.49,
      weightKg: 3.3,
      genderRatio: 0.5,
      baseFriendship: 70,
      eggGroups: ["field", "monster"],
      trainingYield: {
        spd: 1
      },
      learnset: [
        {
          level: 1,
          move: 162,
          moveName: "Requiem Note"
        },
        {
          level: 1,
          move: 168,
          moveName: "Soul Requiem"
        },
        {
          level: 5,
          move: 1,
          moveName: "Quick Jab"
        },
        {
          level: 9,
          move: 161,
          moveName: "Gloom Cloud"
        },
        {
          level: 13,
          move: 153,
          moveName: "Ectoplasm Blob"
        },
        {
          level: 17,
          move: 154,
          moveName: "Haunted Echo"
        },
        {
          level: 21,
          move: 146,
          moveName: "Phantom Veil"
        },
        {
          level: 25,
          move: 155,
          moveName: "Dream Eaterlet"
        },
        {
          level: 29,
          move: 147,
          moveName: "Curse Mark"
        },
        {
          level: 34,
          move: 148,
          moveName: "Nightmare Drift"
        },
        {
          level: 39,
          move: 7,
          moveName: "Cheer Rally"
        },
        {
          level: 44,
          move: 167,
          moveName: "Phantom Orchestra"
        },
        {
          level: 50,
          move: 8,
          moveName: "Sneak Tap"
        },
        {
          level: 57,
          move: 160,
          moveName: "Vanish Step"
        }
      ],
      sprite: {
        plan: "insect",
        primary: "#9a7b4f",
        secondary: "#e8d8b0",
        accent: "#4a3520",
        shinyPrimary: "#e8d8b0",
        shinySecondary: "#9a7b4f",
        shinyAccent: "#ffffff",
        markings: ["tail-tip", "tail-tip"],
        eyes: "round",
        tail: "flame",
        ears: "pointed",
        scale: 0.75,
        horns: 0,
        wings: false,
        patternNote: "Wild ones rub their markings against Bossberry trees."
      },
      cry: [4, 5, 0, 7],
      dex: "Nocturne, the Nocturne Moth. It has wing patterns like sheet music. A nocturnal species most often found around forest and town habitats.",
      behavior: "In the wild, Nocturne is nocturnal. It marks its territory near forest edges and answers a trainer's whistle with a chirp.",
      diet: "moonlight and static nectar",
      temperament: "nocturnal",
      fieldGuide: {
        tracks: "three-toed prints, about 4 cm across, often beside forest paths.",
        call: "A rising call, loudest at dawn.",
        season: "Most active in spring; numbers dip in autumn.",
        trainerTips: [
          "Lower its HP before throwing a BossBall.",
          "Status such as sleep sharply raises catch odds.",
          "Its ghost typing shapes which moves to bring.",
          "Feed it Bossberries to raise friendship."
        ]
      },
      shinyRate: 256
    },
    {
      id: 122,
      name: "Nocturnin",
      genus: "Nocturne Moth",
      types: ["ghost", "electric"],
      stage: 2,
      chain: 41,
      evolvesFrom: 121,
      evolution: {
        to: 123,
        method: "level",
        item: null,
        level: 32
      },
      baseStats: {
        hp: 56,
        atk: 101,
        def: 58,
        spa: 93,
        spd: 58,
        spe: 101
      },
      catchRate: 120,
      baseXp: 148,
      growth: "fast",
      rarity: "rare",
      habitats: ["forest", "town"],
      abilities: ["cursed-body", "motor-drive"],
      heightM: 0.9,
      weightKg: 35.0,
      genderRatio: 0.5,
      baseFriendship: 50,
      eggGroups: ["field", "monster"],
      trainingYield: {
        spd: 2
      },
      learnset: [
        {
          level: 1,
          move: 114,
          moveName: "Electron Dance"
        },
        {
          level: 1,
          move: 168,
          moveName: "Soul Requiem"
        },
        {
          level: 5,
          move: 1,
          moveName: "Quick Jab"
        },
        {
          level: 9,
          move: 161,
          moveName: "Gloom Cloud"
        },
        {
          level: 13,
          move: 154,
          moveName: "Haunted Echo"
        },
        {
          level: 17,
          move: 107,
          moveName: "Galvanic Kick"
        },
        {
          level: 21,
          move: 147,
          moveName: "Curse Mark"
        },
        {
          level: 25,
          move: 100,
          moveName: "Arc Lightning"
        },
        {
          level: 29,
          move: 165,
          moveName: "Void Gaze"
        },
        {
          level: 34,
          move: 158,
          moveName: "Spirit Lantern"
        },
        {
          level: 39,
          move: 110,
          moveName: "Overclock"
        },
        {
          level: 44,
          move: 151,
          moveName: "Will-o-Wispet"
        },
        {
          level: 50,
          move: 103,
          moveName: "Magnet Pull"
        },
        {
          level: 57,
          move: 8,
          moveName: "Sneak Tap"
        }
      ],
      sprite: {
        plan: "insect",
        primary: "#9a7b4f",
        secondary: "#e8d8b0",
        accent: "#4a3520",
        shinyPrimary: "#e8d8b0",
        shinySecondary: "#9a7b4f",
        shinyAccent: "#ffffff",
        markings: ["ear-tips", "ear-tips"],
        eyes: "sharp",
        tail: "fin",
        ears: "round",
        scale: 1.03,
        horns: 1,
        wings: false,
        patternNote: "The pattern shifts a little each evolution."
      },
      cry: [5, 0, 11, 4, 2],
      dex: "Nocturnin, the Nocturne Moth. It has wing patterns like sheet music. A nocturnal species most often found around forest and town habitats.",
      behavior: "In the wild, Nocturnin is nocturnal. It marks its territory near forest edges and answers a trainer's whistle with a chirp.",
      diet: "moonlight and static nectar",
      temperament: "nocturnal",
      fieldGuide: {
        tracks: "three-toed prints, about 7 cm across, often beside forest paths.",
        call: "A rising call, loudest at dawn.",
        season: "Most active in spring; numbers dip in autumn.",
        trainerTips: [
          "Lower its HP before throwing a BossBall.",
          "Status such as sleep sharply raises catch odds.",
          "Its ghost typing shapes which moves to bring.",
          "Feed it Bossberries to raise friendship."
        ]
      },
      shinyRate: 256
    },
    {
      id: 123,
      name: "Nocturnor",
      genus: "Nocturne Moth",
      types: ["ghost", "electric"],
      stage: 3,
      chain: 41,
      evolvesFrom: 122,
      evolution: null,
      baseStats: {
        hp: 77,
        atk: 120,
        def: 70,
        spa: 117,
        spd: 62,
        spe: 128
      },
      catchRate: 60,
      baseXp: 242,
      growth: "fast",
      rarity: "rare",
      habitats: ["forest", "town"],
      abilities: ["cursed-body", "motor-drive"],
      heightM: 1.84,
      weightKg: 53.2,
      genderRatio: 0.5,
      baseFriendship: 35,
      eggGroups: ["field", "monster"],
      trainingYield: {
        spd: 3
      },
      learnset: [
        {
          level: 1,
          move: 168,
          moveName: "Soul Requiem"
        },
        {
          level: 1,
          move: 150,
          moveName: "Grave Chill"
        },
        {
          level: 5,
          move: 161,
          moveName: "Gloom Cloud"
        },
        {
          level: 9,
          move: 113,
          moveName: "Storm Cell"
        },
        {
          level: 13,
          move: 154,
          moveName: "Haunted Echo"
        },
        {
          level: 17,
          move: 106,
          moveName: "Battery Drain"
        },
        {
          level: 21,
          move: 11,
          moveName: "Trip Wire"
        },
        {
          level: 25,
          move: 99,
          moveName: "Volt Tackleline"
        },
        {
          level: 29,
          move: 4,
          moveName: "Swift Kick"
        },
        {
          level: 34,
          move: 164,
          moveName: "Astral Projection"
        },
        {
          level: 39,
          move: 117,
          moveName: "Thunderhead"
        },
        {
          level: 44,
          move: 157,
          moveName: "Umbral Grasp"
        },
        {
          level: 50,
          move: 110,
          moveName: "Overclock"
        },
        {
          level: 57,
          move: 103,
          moveName: "Magnet Pull"
        }
      ],
      sprite: {
        plan: "insect",
        primary: "#9a7b4f",
        secondary: "#e8d8b0",
        accent: "#4a3520",
        shinyPrimary: "#e8d8b0",
        shinySecondary: "#9a7b4f",
        shinyAccent: "#ffffff",
        markings: ["back-saddle", "back-saddle"],
        eyes: "sleepy",
        tail: "spike",
        ears: "horns",
        scale: 1.31,
        horns: 2,
        wings: false,
        patternNote: "Its markings darken before rain."
      },
      cry: [7, 12, 5, 11, 4, 12],
      dex: "Nocturnor, the Nocturne Moth. It has wing patterns like sheet music. A nocturnal species most often found around forest and town habitats.",
      behavior: "In the wild, Nocturnor is nocturnal. It marks its territory near forest edges and answers a trainer's whistle with a chirp.",
      diet: "moonlight and static nectar",
      temperament: "nocturnal",
      fieldGuide: {
        tracks: "three-toed prints, about 10 cm across, often beside forest paths.",
        call: "A rising call, loudest at dawn.",
        season: "Most active in spring; numbers dip in autumn.",
        trainerTips: [
          "Lower its HP before throwing a BossBall.",
          "Status such as sleep sharply raises catch odds.",
          "Its ghost typing shapes which moves to bring.",
          "Feed it Bossberries to raise friendship."
        ]
      },
      shinyRate: 256
    },
    {
      id: 124,
      name: "Boreal",
      genus: "Boreal Dragon",
      types: ["ice"],
      stage: 1,
      chain: 42,
      evolvesFrom: null,
      evolution: {
        to: 125,
        method: "level",
        item: null,
        level: 17
      },
      baseStats: {
        hp: 48,
        atk: 74,
        def: 56,
        spa: 49,
        spd: 53,
        spe: 58
      },
      catchRate: 190,
      baseXp: 69,
      growth: "medium",
      rarity: "rare",
      habitats: ["summit", "beach"],
      abilities: ["thick-fat", "dragon-heart"],
      heightM: 0.35,
      weightKg: 17.3,
      genderRatio: 0.5,
      baseFriendship: 70,
      eggGroups: ["water", "dragon"],
      trainingYield: {
        spe: 1
      },
      learnset: [
        {
          level: 1,
          move: 180,
          moveName: "Rime Guard"
        },
        {
          level: 1,
          move: 186,
          moveName: "Iceberg Ram"
        },
        {
          level: 5,
          move: 9,
          moveName: "Double Slapstick"
        },
        {
          level: 9,
          move: 1,
          moveName: "Quick Jab"
        },
        {
          level: 13,
          move: 10,
          moveName: "Focus Breath"
        },
        {
          level: 17,
          move: 2,
          moveName: "Body Slammer"
        },
        {
          level: 21,
          move: 3,
          moveName: "Echo Shout"
        },
        {
          level: 25,
          move: 187,
          moveName: "Frostbite Mark"
        },
        {
          level: 29,
          move: 179,
          moveName: "Frozen Lake"
        },
        {
          level: 34,
          move: 188,
          moveName: "Subzero Pulse"
        },
        {
          level: 39,
          move: 172,
          moveName: "Hail Barrage"
        },
        {
          level: 44,
          move: 181,
          moveName: "Avalanche Song"
        },
        {
          level: 50,
          move: 173,
          moveName: "Freeze Mist"
        },
        {
          level: 57,
          move: 8,
          moveName: "Sneak Tap"
        }
      ],
      sprite: {
        plan: "winged",
        primary: "#6b4fa1",
        secondary: "#d8c8ff",
        accent: "#2a1a4a",
        shinyPrimary: "#d8c8ff",
        shinySecondary: "#6b4fa1",
        shinyAccent: "#ffffff",
        markings: ["ear-tips", "freckles"],
        eyes: "sharp",
        tail: "leaf",
        ears: "horns",
        scale: 0.75,
        horns: 0,
        wings: true,
        patternNote: "The pattern shifts a little each evolution."
      },
      cry: [4, 0, 5, 7],
      dex: "Boreal, the Boreal Dragon. It has a mane of icicles that chimes in the wind. A majestic species most often found around summit and beach habitats.",
      behavior: "In the wild, Boreal is majestic. It marks its territory near summit edges and answers a trainer's whistle with a rumble.",
      diet: "seals cheese and frozen fish",
      temperament: "majestic",
      fieldGuide: {
        tracks: "round prints, about 4 cm across, often beside summit paths.",
        call: "A falling call, loudest at dusk.",
        season: "Most active in summer; numbers dip in winter.",
        trainerTips: [
          "Lower its HP before throwing a BossBall.",
          "Status such as sleep sharply raises catch odds.",
          "Its ice typing shapes which moves to bring.",
          "Feed it Bossberries to raise friendship."
        ]
      },
      shinyRate: 256
    },
    {
      id: 125,
      name: "Borealis",
      genus: "Boreal Dragon",
      types: ["ice", "dragon"],
      stage: 2,
      chain: 42,
      evolvesFrom: 124,
      evolution: {
        to: 126,
        method: "level",
        item: null,
        level: 33
      },
      baseStats: {
        hp: 72,
        atk: 93,
        def: 66,
        spa: 67,
        spd: 65,
        spe: 87
      },
      catchRate: 120,
      baseXp: 149,
      growth: "medium",
      rarity: "common",
      habitats: ["summit", "beach"],
      abilities: ["thick-fat", "dragon-heart"],
      heightM: 0.93,
      weightKg: 30.1,
      genderRatio: 0.5,
      baseFriendship: 50,
      eggGroups: ["water", "dragon"],
      trainingYield: {
        spe: 2
      },
      learnset: [
        {
          level: 1,
          move: 198,
          moveName: "Meteor Drake"
        },
        {
          level: 1,
          move: 180,
          moveName: "Rime Guard"
        },
        {
          level: 5,
          move: 201,
          moveName: "Obsidian Fang"
        },
        {
          level: 9,
          move: 10,
          moveName: "Focus Breath"
        },
        {
          level: 13,
          move: 194,
          moveName: "Dragon Breathlet"
        },
        {
          level: 17,
          move: 3,
          moveName: "Echo Shout"
        },
        {
          level: 21,
          move: 187,
          moveName: "Frostbite Mark"
        },
        {
          level: 25,
          move: 212,
          moveName: "World Serpent"
        },
        {
          level: 29,
          move: 205,
          moveName: "Void Dragon"
        },
        {
          level: 34,
          move: 173,
          moveName: "Freeze Mist"
        },
        {
          level: 39,
          move: 191,
          moveName: "Glacial Epoch"
        },
        {
          level: 44,
          move: 215,
          moveName: "Dragon God Slam"
        },
        {
          level: 50,
          move: 184,
          moveName: "Polar Vortex"
        },
        {
          level: 57,
          move: 208,
          moveName: "Eternal Wyrm"
        }
      ],
      sprite: {
        plan: "winged",
        primary: "#6b4fa1",
        secondary: "#d8c8ff",
        accent: "#2a1a4a",
        shinyPrimary: "#d8c8ff",
        shinySecondary: "#6b4fa1",
        shinyAccent: "#ffffff",
        markings: ["back-saddle", "ring-bands"],
        eyes: "sleepy",
        tail: "curl",
        ears: "antlers",
        scale: 1.03,
        horns: 1,
        wings: true,
        patternNote: "Its markings darken before rain."
      },
      cry: [12, 7, 5, 2, 4],
      dex: "Borealis, the Boreal Dragon. It has a mane of icicles that chimes in the wind. A majestic species most often found around summit and beach habitats.",
      behavior: "In the wild, Borealis is majestic. It marks its territory near summit edges and answers a trainer's whistle with a rumble.",
      diet: "seals cheese and frozen fish",
      temperament: "majestic",
      fieldGuide: {
        tracks: "round prints, about 7 cm across, often beside summit paths.",
        call: "A falling call, loudest at dusk.",
        season: "Most active in summer; numbers dip in winter.",
        trainerTips: [
          "Lower its HP before throwing a BossBall.",
          "Status such as sleep sharply raises catch odds.",
          "Its ice typing shapes which moves to bring.",
          "Feed it Bossberries to raise friendship."
        ]
      },
      shinyRate: 256
    },
    {
      id: 126,
      name: "Borealor",
      genus: "Boreal Dragon",
      types: ["ice", "dragon"],
      stage: 3,
      chain: 42,
      evolvesFrom: 125,
      evolution: null,
      baseStats: {
        hp: 97,
        atk: 120,
        def: 82,
        spa: 85,
        spd: 85,
        spe: 99
      },
      catchRate: 60,
      baseXp: 243,
      growth: "medium",
      rarity: "very-rare",
      habitats: ["summit", "beach"],
      abilities: ["thick-fat", "dragon-heart"],
      heightM: 1.47,
      weightKg: 63.0,
      genderRatio: 0.5,
      baseFriendship: 35,
      eggGroups: ["water", "dragon"],
      trainingYield: {
        spe: 3
      },
      learnset: [
        {
          level: 1,
          move: 6,
          moveName: "Guard Stance"
        },
        {
          level: 1,
          move: 204,
          moveName: "Storm Wyrm"
        },
        {
          level: 5,
          move: 201,
          moveName: "Obsidian Fang"
        },
        {
          level: 9,
          move: 169,
          moveName: "Frost Nip"
        },
        {
          level: 13,
          move: 194,
          moveName: "Dragon Breathlet"
        },
        {
          level: 17,
          move: 2,
          moveName: "Body Slammer"
        },
        {
          level: 21,
          move: 187,
          moveName: "Frostbite Mark"
        },
        {
          level: 25,
          move: 211,
          moveName: "Dragon Emperor"
        },
        {
          level: 29,
          move: 197,
          moveName: "Ancient Roar"
        },
        {
          level: 34,
          move: 190,
          moveName: "Eternal Winter"
        },
        {
          level: 39,
          move: 215,
          moveName: "Dragon God Slam"
        },
        {
          level: 44,
          move: 183,
          moveName: "Winter Waltz"
        },
        {
          level: 50,
          move: 208,
          moveName: "Eternal Wyrm"
        },
        {
          level: 57,
          move: 176,
          moveName: "Permafrost"
        }
      ],
      sprite: {
        plan: "winged",
        primary: "#6b4fa1",
        secondary: "#d8c8ff",
        accent: "#2a1a4a",
        shinyPrimary: "#d8c8ff",
        shinySecondary: "#6b4fa1",
        shinyAccent: "#ffffff",
        markings: ["freckles", "star-mark"],
        eyes: "star",
        tail: "ribbon",
        ears: "fins",
        scale: 1.31,
        horns: 2,
        wings: true,
        patternNote: "Trainers read its mood from its markings."
      },
      cry: [7, 9, 2, 0, 9, 11],
      dex: "Borealor, the Boreal Dragon. It has a mane of icicles that chimes in the wind. A majestic species most often found around summit and beach habitats.",
      behavior: "In the wild, Borealor is majestic. It marks its territory near summit edges and answers a trainer's whistle with a rumble.",
      diet: "seals cheese and frozen fish",
      temperament: "majestic",
      fieldGuide: {
        tracks: "round prints, about 10 cm across, often beside summit paths.",
        call: "A falling call, loudest at dusk.",
        season: "Most active in summer; numbers dip in winter.",
        trainerTips: [
          "Lower its HP before throwing a BossBall.",
          "Status such as sleep sharply raises catch odds.",
          "Its ice typing shapes which moves to bring.",
          "Feed it Bossberries to raise friendship."
        ]
      },
      shinyRate: 256
    },
    {
      id: 127,
      name: "Zephyr",
      genus: "Zephyr Bird",
      types: ["normal"],
      stage: 1,
      chain: 43,
      evolvesFrom: null,
      evolution: {
        to: 128,
        method: "level",
        item: null,
        level: 18
      },
      baseStats: {
        hp: 39,
        atk: 50,
        def: 39,
        spa: 54,
        spd: 46,
        spe: 76
      },
      catchRate: 190,
      baseXp: 70,
      growth: "slow",
      rarity: "common",
      habitats: ["summit", "grassland"],
      abilities: ["run-away", "volt-absorb"],
      heightM: 0.74,
      weightKg: 5.7,
      genderRatio: 0.875,
      baseFriendship: 70,
      eggGroups: ["grass", "fairy"],
      trainingYield: {
        hp: 1
      },
      learnset: [
        {
          level: 1,
          move: 12,
          moveName: "Boomerang Toss"
        },
        {
          level: 1,
          move: 6,
          moveName: "Guard Stance"
        },
        {
          level: 5,
          move: 10,
          moveName: "Focus Breath"
        },
        {
          level: 9,
          move: 11,
          moveName: "Trip Wire"
        },
        {
          level: 13,
          move: 3,
          moveName: "Echo Shout"
        },
        {
          level: 17,
          move: 19,
          moveName: "Comet Punchline"
        },
        {
          level: 21,
          move: 4,
          moveName: "Swift Kick"
        },
        {
          level: 25,
          move: 20,
          moveName: "Last Stand"
        },
        {
          level: 29,
          move: 5,
          moveName: "Headlong Rush"
        },
        {
          level: 34,
          move: 21,
          moveName: "Picnic Toss"
        },
        {
          level: 39,
          move: 13,
          moveName: "Victory Dance"
        },
        {
          level: 44,
          move: 22,
          moveName: "Sturdy Shove"
        },
        {
          level: 50,
          move: 14,
          moveName: "Plain Strike"
        },
        {
          level: 57,
          move: 7,
          moveName: "Cheer Rally"
        }
      ],
      sprite: {
        plan: "bird",
        primary: "#7fd4e8",
        secondary: "#ffffff",
        accent: "#1e5a6e",
        shinyPrimary: "#ffffff",
        shinySecondary: "#7fd4e8",
        shinyAccent: "#ffffff",
        markings: ["back-saddle", "chevron"],
        eyes: "sleepy",
        tail: "fin",
        ears: "fins",
        scale: 0.75,
        horns: 0,
        wings: true,
        patternNote: "Its markings darken before rain."
      },
      cry: [4, 0, 4, 12],
      dex: "Zephyr, the Zephyr Bird. It has feathers that store a tailwind for later. A free-spirited species most often found around summit and grassland habitats.",
      behavior: "In the wild, Zephyr is free-spirited. It marks its territory near summit edges and answers a trainer's whistle with a chime.",
      diet: "sky seeds and storm rain",
      temperament: "free-spirited",
      fieldGuide: {
        tracks: "clawed prints, about 4 cm across, often beside summit paths.",
        call: "A two-note call, loudest at midday.",
        season: "Most active in autumn; numbers dip in spring.",
        trainerTips: [
          "Lower its HP before throwing a BossBall.",
          "Status such as sleep sharply raises catch odds.",
          "Its normal typing shapes which moves to bring.",
          "Feed it Bossberries to raise friendship."
        ]
      },
      shinyRate: 256
    },
    {
      id: 128,
      name: "Zephyrin",
      genus: "Zephyr Bird",
      types: ["normal", "electric"],
      stage: 2,
      chain: 43,
      evolvesFrom: 127,
      evolution: {
        to: 129,
        method: "level",
        item: null,
        level: 34
      },
      baseStats: {
        hp: 66,
        atk: 68,
        def: 65,
        spa: 71,
        spd: 61,
        spe: 108
      },
      catchRate: 120,
      baseXp: 150,
      growth: "slow",
      rarity: "uncommon",
      habitats: ["summit", "grassland"],
      abilities: ["run-away", "volt-absorb"],
      heightM: 1.24,
      weightKg: 32.6,
      genderRatio: 0.875,
      baseFriendship: 50,
      eggGroups: ["grass", "fairy"],
      trainingYield: {
        hp: 2
      },
      learnset: [
        {
          level: 1,
          move: 12,
          moveName: "Boomerang Toss"
        },
        {
          level: 1,
          move: 114,
          moveName: "Electron Dance"
        },
        {
          level: 5,
          move: 97,
          moveName: "Spark Nip"
        },
        {
          level: 9,
          move: 1,
          moveName: "Quick Jab"
        },
        {
          level: 13,
          move: 107,
          moveName: "Galvanic Kick"
        },
        {
          level: 17,
          move: 100,
          moveName: "Arc Lightning"
        },
        {
          level: 21,
          move: 5,
          moveName: "Headlong Rush"
        },
        {
          level: 25,
          move: 21,
          moveName: "Picnic Toss"
        },
        {
          level: 29,
          move: 118,
          moveName: "Gigavolt Arc"
        },
        {
          level: 34,
          move: 14,
          moveName: "Plain Strike"
        },
        {
          level: 39,
          move: 111,
          moveName: "Lightning Rod"
        },
        {
          level: 44,
          move: 7,
          moveName: "Cheer Rally"
        },
        {
          level: 50,
          move: 104,
          moveName: "Circuit Breaker"
        },
        {
          level: 57,
          move: 8,
          moveName: "Sneak Tap"
        }
      ],
      sprite: {
        plan: "bird",
        primary: "#7fd4e8",
        secondary: "#ffffff",
        accent: "#1e5a6e",
        shinyPrimary: "#ffffff",
        shinySecondary: "#7fd4e8",
        shinyAccent: "#ffffff",
        markings: ["freckles", "mottled"],
        eyes: "star",
        tail: "spike",
        ears: "tufts",
        scale: 1.03,
        horns: 1,
        wings: true,
        patternNote: "Trainers read its mood from its markings."
      },
      cry: [11, 0, 12, 0, 9],
      dex: "Zephyrin, the Zephyr Bird. It has feathers that store a tailwind for later. A free-spirited species most often found around summit and grassland habitats.",
      behavior: "In the wild, Zephyrin is free-spirited. It marks its territory near summit edges and answers a trainer's whistle with a chime.",
      diet: "sky seeds and storm rain",
      temperament: "free-spirited",
      fieldGuide: {
        tracks: "clawed prints, about 7 cm across, often beside summit paths.",
        call: "A two-note call, loudest at midday.",
        season: "Most active in autumn; numbers dip in spring.",
        trainerTips: [
          "Lower its HP before throwing a BossBall.",
          "Status such as sleep sharply raises catch odds.",
          "Its normal typing shapes which moves to bring.",
          "Feed it Bossberries to raise friendship."
        ]
      },
      shinyRate: 256
    },
    {
      id: 129,
      name: "Zephyror",
      genus: "Zephyr Bird",
      types: ["normal", "electric"],
      stage: 3,
      chain: 43,
      evolvesFrom: 128,
      evolution: null,
      baseStats: {
        hp: 84,
        atk: 92,
        def: 79,
        spa: 84,
        spd: 81,
        spe: 130
      },
      catchRate: 60,
      baseXp: 244,
      growth: "slow",
      rarity: "uncommon",
      habitats: ["summit", "grassland"],
      abilities: ["run-away", "volt-absorb"],
      heightM: 1.54,
      weightKg: 49.4,
      genderRatio: 0.875,
      baseFriendship: 35,
      eggGroups: ["grass", "fairy"],
      trainingYield: {
        hp: 3
      },
      learnset: [
        {
          level: 1,
          move: 114,
          moveName: "Electron Dance"
        },
        {
          level: 1,
          move: 24,
          moveName: "Finale Flourish"
        },
        {
          level: 5,
          move: 1,
          moveName: "Quick Jab"
        },
        {
          level: 9,
          move: 17,
          moveName: "Whistle Blast"
        },
        {
          level: 13,
          move: 10,
          moveName: "Focus Breath"
        },
        {
          level: 17,
          move: 107,
          moveName: "Galvanic Kick"
        },
        {
          level: 21,
          move: 3,
          moveName: "Echo Shout"
        },
        {
          level: 25,
          move: 11,
          moveName: "Trip Wire"
        },
        {
          level: 29,
          move: 100,
          moveName: "Arc Lightning"
        },
        {
          level: 34,
          move: 4,
          moveName: "Swift Kick"
        },
        {
          level: 39,
          move: 117,
          moveName: "Thunderhead"
        },
        {
          level: 44,
          move: 110,
          moveName: "Overclock"
        },
        {
          level: 50,
          move: 103,
          moveName: "Magnet Pull"
        },
        {
          level: 57,
          move: 8,
          moveName: "Sneak Tap"
        }
      ],
      sprite: {
        plan: "bird",
        primary: "#7fd4e8",
        secondary: "#ffffff",
        accent: "#1e5a6e",
        shinyPrimary: "#ffffff",
        shinySecondary: "#7fd4e8",
        shinyAccent: "#ffffff",
        markings: ["ring-bands", "spots"],
        eyes: "dot",
        tail: "club",
        ears: "none",
        scale: 1.31,
        horns: 2,
        wings: true,
        patternNote: "No two individuals share the exact pattern."
      },
      cry: [0, 9, 7, 9, 0, 12],
      dex: "Zephyror, the Zephyr Bird. It has feathers that store a tailwind for later. A free-spirited species most often found around summit and grassland habitats.",
      behavior: "In the wild, Zephyror is free-spirited. It marks its territory near summit edges and answers a trainer's whistle with a chime.",
      diet: "sky seeds and storm rain",
      temperament: "free-spirited",
      fieldGuide: {
        tracks: "clawed prints, about 10 cm across, often beside summit paths.",
        call: "A two-note call, loudest at midday.",
        season: "Most active in autumn; numbers dip in spring.",
        trainerTips: [
          "Lower its HP before throwing a BossBall.",
          "Status such as sleep sharply raises catch odds.",
          "Its normal typing shapes which moves to bring.",
          "Feed it Bossberries to raise friendship."
        ]
      },
      shinyRate: 256
    },
    {
      id: 130,
      name: "Bosscub",
      genus: "Boss Cub",
      types: ["normal"],
      stage: 1,
      chain: 44,
      evolvesFrom: null,
      evolution: {
        to: 131,
        method: "level",
        item: null,
        level: 19
      },
      baseStats: {
        hp: 46,
        atk: 56,
        def: 54,
        spa: 54,
        spd: 52,
        spe: 50
      },
      catchRate: 190,
      baseXp: 71,
      growth: "medium-slow",
      rarity: "rare",
      habitats: ["town", "summit"],
      abilities: ["adaptability", "shed-skin"],
      heightM: 0.71,
      weightKg: 16.0,
      genderRatio: 0.25,
      baseFriendship: 70,
      eggGroups: ["mineral", "amorphous"],
      trainingYield: {
        atk: 1
      },
      learnset: [
        {
          level: 1,
          move: 6,
          moveName: "Guard Stance"
        },
        {
          level: 1,
          move: 12,
          moveName: "Boomerang Toss"
        },
        {
          level: 5,
          move: 9,
          moveName: "Double Slapstick"
        },
        {
          level: 9,
          move: 1,
          moveName: "Quick Jab"
        },
        {
          level: 13,
          move: 2,
          moveName: "Body Slammer"
        },
        {
          level: 17,
          move: 5,
          moveName: "Headlong Rush"
        },
        {
          level: 21,
          move: 21,
          moveName: "Picnic Toss"
        },
        {
          level: 25,
          move: 22,
          moveName: "Sturdy Shove"
        },
        {
          level: 29,
          move: 14,
          moveName: "Plain Strike"
        },
        {
          level: 34,
          move: 7,
          moveName: "Cheer Rally"
        },
        {
          level: 39,
          move: 23,
          moveName: "Mirror Pose"
        },
        {
          level: 44,
          move: 15,
          moveName: "Tumble Roll"
        },
        {
          level: 50,
          move: 16,
          moveName: "Shoulder Check"
        },
        {
          level: 57,
          move: 8,
          moveName: "Sneak Tap"
        }
      ],
      sprite: {
        plan: "biped",
        primary: "#7a3fd1",
        secondary: "#ffb0e8",
        accent: "#33105e",
        shinyPrimary: "#ffb0e8",
        shinySecondary: "#7a3fd1",
        shinyAccent: "#ffffff",
        markings: ["freckles", "stripes"],
        eyes: "star",
        tail: "curl",
        ears: "none",
        scale: 0.75,
        horns: 0,
        wings: false,
        patternNote: "Trainers read its mood from its markings."
      },
      cry: [2, 11, 0, 12],
      dex: "Bosscub, the Boss Cub. It has a tiny crown-like crest it polishes daily. A confident species most often found around town and summit habitats.",
      behavior: "In the wild, Bosscub is confident. It marks its territory near town edges and answers a trainer's whistle with a growl.",
      diet: "whisky-barrel apples and victory cake",
      temperament: "confident",
      fieldGuide: {
        tracks: "webbed prints, about 4 cm across, often beside town paths.",
        call: "A buzzing call, loudest at midnight.",
        season: "Most active in winter; numbers dip in summer.",
        trainerTips: [
          "Lower its HP before throwing a BossBall.",
          "Status such as sleep sharply raises catch odds.",
          "Its normal typing shapes which moves to bring.",
          "Feed it Bossberries to raise friendship."
        ]
      },
      shinyRate: 256
    },
    {
      id: 131,
      name: "Bosslord",
      genus: "Boss Cub",
      types: ["normal", "dragon"],
      stage: 2,
      chain: 44,
      evolvesFrom: 130,
      evolution: {
        to: 132,
        method: "item",
        item: "volt-stone",
        level: null
      },
      baseStats: {
        hp: 75,
        atk: 69,
        def: 68,
        spa: 78,
        spd: 70,
        spe: 71
      },
      catchRate: 120,
      baseXp: 151,
      growth: "medium-slow",
      rarity: "rare",
      habitats: ["town", "summit"],
      abilities: ["adaptability", "shed-skin"],
      heightM: 1.25,
      weightKg: 33.2,
      genderRatio: 0.25,
      baseFriendship: 50,
      eggGroups: ["mineral", "amorphous"],
      trainingYield: {
        atk: 2
      },
      learnset: [
        {
          level: 1,
          move: 216,
          moveName: "Final Wyrm"
        },
        {
          level: 1,
          move: 198,
          moveName: "Meteor Drake"
        },
        {
          level: 5,
          move: 209,
          moveName: "Starfall Drake"
        },
        {
          level: 9,
          move: 9,
          moveName: "Double Slapstick"
        },
        {
          level: 13,
          move: 202,
          moveName: "Celestial Scale"
        },
        {
          level: 17,
          move: 2,
          moveName: "Body Slammer"
        },
        {
          level: 21,
          move: 10,
          moveName: "Focus Breath"
        },
        {
          level: 25,
          move: 3,
          moveName: "Echo Shout"
        },
        {
          level: 29,
          move: 212,
          moveName: "World Serpent"
        },
        {
          level: 34,
          move: 205,
          moveName: "Void Dragon"
        },
        {
          level: 39,
          move: 5,
          moveName: "Headlong Rush"
        },
        {
          level: 44,
          move: 7,
          moveName: "Cheer Rally"
        },
        {
          level: 50,
          move: 23,
          moveName: "Mirror Pose"
        },
        {
          level: 57,
          move: 16,
          moveName: "Shoulder Check"
        }
      ],
      sprite: {
        plan: "biped",
        primary: "#7a3fd1",
        secondary: "#ffb0e8",
        accent: "#33105e",
        shinyPrimary: "#ffb0e8",
        shinySecondary: "#7a3fd1",
        shinyAccent: "#ffffff",
        markings: ["ring-bands", "belly-patch"],
        eyes: "dot",
        tail: "ribbon",
        ears: "crystal",
        scale: 1.03,
        horns: 1,
        wings: false,
        patternNote: "No two individuals share the exact pattern."
      },
      cry: [5, 11, 2, 12, 5],
      dex: "Bosslord, the Boss Cub. It has a tiny crown-like crest it polishes daily. A confident species most often found around town and summit habitats.",
      behavior: "In the wild, Bosslord is confident. It marks its territory near town edges and answers a trainer's whistle with a growl.",
      diet: "whisky-barrel apples and victory cake",
      temperament: "confident",
      fieldGuide: {
        tracks: "webbed prints, about 7 cm across, often beside town paths.",
        call: "A buzzing call, loudest at midnight.",
        season: "Most active in winter; numbers dip in summer.",
        trainerTips: [
          "Lower its HP before throwing a BossBall.",
          "Status such as sleep sharply raises catch odds.",
          "Its normal typing shapes which moves to bring.",
          "Feed it Bossberries to raise friendship."
        ]
      },
      shinyRate: 256
    },
    {
      id: 132,
      name: "Bossprime",
      genus: "Boss Cub",
      types: ["normal", "dragon"],
      stage: 3,
      chain: 44,
      evolvesFrom: 131,
      evolution: null,
      baseStats: {
        hp: 92,
        atk: 90,
        def: 92,
        spa: 90,
        spd: 96,
        spe: 86
      },
      catchRate: 40,
      baseXp: 245,
      growth: "medium-slow",
      rarity: "legendary",
      habitats: ["town", "summit"],
      abilities: ["adaptability", "shed-skin"],
      heightM: 1.65,
      weightKg: 55.9,
      genderRatio: 0.25,
      baseFriendship: 35,
      eggGroups: ["mineral", "amorphous"],
      trainingYield: {
        atk: 3
      },
      learnset: [
        {
          level: 1,
          move: 12,
          moveName: "Boomerang Toss"
        },
        {
          level: 1,
          move: 6,
          moveName: "Guard Stance"
        },
        {
          level: 5,
          move: 201,
          moveName: "Obsidian Fang"
        },
        {
          level: 9,
          move: 1,
          moveName: "Quick Jab"
        },
        {
          level: 13,
          move: 10,
          moveName: "Focus Breath"
        },
        {
          level: 17,
          move: 194,
          moveName: "Dragon Breathlet"
        },
        {
          level: 21,
          move: 3,
          moveName: "Echo Shout"
        },
        {
          level: 25,
          move: 19,
          moveName: "Comet Punchline"
        },
        {
          level: 29,
          move: 212,
          moveName: "World Serpent"
        },
        {
          level: 34,
          move: 205,
          moveName: "Void Dragon"
        },
        {
          level: 39,
          move: 5,
          moveName: "Headlong Rush"
        },
        {
          level: 44,
          move: 215,
          moveName: "Dragon God Slam"
        },
        {
          level: 50,
          move: 208,
          moveName: "Eternal Wyrm"
        },
        {
          level: 57,
          move: 8,
          moveName: "Sneak Tap"
        }
      ],
      sprite: {
        plan: "biped",
        primary: "#7a3fd1",
        secondary: "#ffb0e8",
        accent: "#33105e",
        shinyPrimary: "#ffb0e8",
        shinySecondary: "#7a3fd1",
        shinyAccent: "#ffffff",
        markings: ["star-mark", "face-mask"],
        eyes: "angry",
        tail: "none",
        ears: "pointed",
        scale: 1.31,
        horns: 2,
        wings: false,
        patternNote: "Its pattern glows faintly after a BossBall catch."
      },
      cry: [0, 4, 7, 7, 9, 12],
      dex: "Bossprime, the Boss Cub. It has a tiny crown-like crest it polishes daily. A confident species most often found around town and summit habitats.",
      behavior: "In the wild, Bossprime is confident. It marks its territory near town edges and answers a trainer's whistle with a growl.",
      diet: "whisky-barrel apples and victory cake",
      temperament: "confident",
      fieldGuide: {
        tracks: "webbed prints, about 10 cm across, often beside town paths.",
        call: "A buzzing call, loudest at midnight.",
        season: "Most active in winter; numbers dip in summer.",
        trainerTips: [
          "Lower its HP before throwing a BossBall.",
          "Status such as sleep sharply raises catch odds.",
          "Its normal typing shapes which moves to bring.",
          "Feed it Bossberries to raise friendship."
        ]
      },
      shinyRate: 256
    }
  ];
  BC.monsterById = {}; BC.MONSTERS.forEach(function (m) { BC.monsterById[m.id] = m; });
  BC.monsterByName = {}; BC.MONSTERS.forEach(function (m) { BC.monsterByName[m.name] = m; });

})();

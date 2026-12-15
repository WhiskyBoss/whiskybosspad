/* BossCatch — NPCs, quests, shops, achievements, story, tutorial
   Copyright (c) WhiskyBoss, All Rights Reserved. Original monsters, names and art.
   Fingerprint: BOSSCATCH-WBP-1003-7A41C9E2 */
(function () {
  'use strict';
  var root = (typeof window !== 'undefined') ? window : globalThis;
  root.WBP = root.WBP || {};
  var BC = root.WBP.BossCatch = root.WBP.BossCatch || {};
  BC.NPCS = [
    {
      id: "npc-1",
      name: "Healer Ben",
      role: "Healer",
      map: "bosstown",
      x: 3,
      y: 3,
      topic: "catching",
      facing: "down",
      dialogue: [
        "Welcome to Boss Town!",
        "Weaken a monster and inflict sleep before throwing a BossBall — odds soar.",
        "I have seen 3 species around here this week.",
        "Good luck, trainer. The Whisky Isles are counting on you!"
      ],
      gift: "potion"
    },
    {
      id: "npc-2",
      name: "Shopkeeper Ivy",
      role: "Shopkeeper",
      map: "emberfield",
      x: 14,
      y: 10,
      topic: "types",
      facing: "left",
      dialogue: [
        "Welcome to Emberfield Grassland!",
        "Fire beats leaf, leaf beats water, water beats fire. Learn the wheel!",
        "I have seen 4 species around here this week.",
        "Good luck, trainer. The Whisky Isles are counting on you!"
      ],
      gift: null
    },
    {
      id: "npc-3",
      name: "Professor Eli",
      role: "Professor",
      map: "whisperwood",
      x: 25,
      y: 17,
      topic: "evolution",
      facing: "right",
      dialogue: [
        "Welcome to Whisperwood Forest!",
        "Some monsters evolve by level, others need an evolution stone.",
        "I have seen 5 species around here this week.",
        "Good luck, trainer. The Whisky Isles are counting on you!"
      ],
      gift: null
    },
    {
      id: "npc-4",
      name: "Fisher Opal",
      role: "Fisher",
      map: "tidepool",
      x: 33,
      y: 21,
      topic: "shiny",
      facing: "up",
      dialogue: [
        "Welcome to Tidepool Beach!",
        "A shiny monster sparkles — about 1 in 256 in the wild!",
        "I have seen 6 species around here this week.",
        "Good luck, trainer. The Whisky Isles are counting on you!"
      ],
      gift: null
    },
    {
      id: "npc-5",
      name: "Sailor Uma",
      role: "Sailor",
      map: "glimmer-cave",
      x: 9,
      y: 5,
      topic: "gyms",
      facing: "down",
      dialogue: [
        "Welcome to Glimmer Cave!",
        "Four gym badges open the road to Champion Hall.",
        "I have seen 7 species around here this week.",
        "Good luck, trainer. The Whisky Isles are counting on you!"
      ],
      gift: null
    },
    {
      id: "npc-6",
      name: "Elder Boris",
      role: "Elder",
      map: "magma-peak",
      x: 19,
      y: 11,
      topic: "healing",
      facing: "left",
      dialogue: [
        "Welcome to Magma Peak Volcano!",
        "Healing Centers restore HP, PP and status for free.",
        "I have seen 8 species around here this week.",
        "Good luck, trainer. The Whisky Isles are counting on you!"
      ],
      gift: null
    },
    {
      id: "npc-7",
      name: "Kid Leo",
      role: "Kid",
      map: "mirror-lake",
      x: 31,
      y: 19,
      topic: "items",
      facing: "right",
      dialogue: [
        "Welcome to Mirror Lake!",
        "Bossberries held in battle trigger automatically.",
        "I have seen 9 species around here this week.",
        "Good luck, trainer. The Whisky Isles are counting on you!"
      ],
      gift: null
    },
    {
      id: "npc-8",
      name: "Researcher Lena",
      role: "Researcher",
      map: "frost-summit",
      x: 4,
      y: 26,
      topic: "dex",
      facing: "up",
      dialogue: [
        "Welcome to Frost Summit!",
        "The BossDex records seen and caught species. Fill it up!",
        "I have seen 10 species around here this week.",
        "Good luck, trainer. The Whisky Isles are counting on you!"
      ],
      gift: null
    },
    {
      id: "npc-9",
      name: "Breeder Jude",
      role: "Breeder",
      map: "harbor",
      x: 15,
      y: 7,
      topic: "weather",
      facing: "down",
      dialogue: [
        "Welcome to Boss Harbor!",
        "Ashfall on Magma Peak chips HP each turn.",
        "I have seen 11 species around here this week.",
        "Good luck, trainer. The Whisky Isles are counting on you!"
      ],
      gift: null
    },
    {
      id: "npc-10",
      name: "Guard Dario",
      role: "Guard",
      map: "champion-hall",
      x: 26,
      y: 14,
      topic: "fishing",
      facing: "left",
      dialogue: [
        "Welcome to Champion Hall!",
        "Cast a rod into water tiles; rarer fish bite at night.",
        "I have seen 12 species around here this week.",
        "Good luck, trainer. The Whisky Isles are counting on you!"
      ],
      gift: "bossball"
    },
    {
      id: "npc-11",
      name: "Artist Willa",
      role: "Artist",
      map: "bosstown",
      x: 37,
      y: 21,
      topic: "friendship",
      facing: "right",
      dialogue: [
        "Welcome to Boss Town!",
        "Walk with your party and feed Bossberries to raise friendship.",
        "I have seen 13 species around here this week.",
        "Good luck, trainer. The Whisky Isles are counting on you!"
      ],
      gift: null
    },
    {
      id: "npc-12",
      name: "Miner Dante",
      role: "Miner",
      map: "emberfield",
      x: 10,
      y: 28,
      topic: "storage",
      facing: "up",
      dialogue: [
        "Welcome to Emberfield Grassland!",
        "Monsters beyond six go to the storage box automatically.",
        "I have seen 14 species around here this week.",
        "Good luck, trainer. The Whisky Isles are counting on you!"
      ],
      gift: null
    },
    {
      id: "npc-13",
      name: "Surfer Sam",
      role: "Surfer",
      map: "whisperwood",
      x: 21,
      y: 9,
      topic: "catching",
      facing: "down",
      dialogue: [
        "Welcome to Whisperwood Forest!",
        "Weaken a monster and inflict sleep before throwing a BossBall — odds soar.",
        "I have seen 15 species around here this week.",
        "Good luck, trainer. The Whisky Isles are counting on you!"
      ],
      gift: null
    },
    {
      id: "npc-14",
      name: "Skier Rosa",
      role: "Skier",
      map: "tidepool",
      x: 32,
      y: 16,
      topic: "types",
      facing: "left",
      dialogue: [
        "Welcome to Tidepool Beach!",
        "Fire beats leaf, leaf beats water, water beats fire. Learn the wheel!",
        "I have seen 16 species around here this week.",
        "Good luck, trainer. The Whisky Isles are counting on you!"
      ],
      gift: null
    },
    {
      id: "npc-15",
      name: "Storyteller Amos",
      role: "Storyteller",
      map: "glimmer-cave",
      x: 5,
      y: 23,
      topic: "evolution",
      facing: "right",
      dialogue: [
        "Welcome to Glimmer Cave!",
        "Some monsters evolve by level, others need an evolution stone.",
        "I have seen 17 species around here this week.",
        "Good luck, trainer. The Whisky Isles are counting on you!"
      ],
      gift: null
    },
    {
      id: "npc-16",
      name: "Collector Marco",
      role: "Collector",
      map: "magma-peak",
      x: 16,
      y: 4,
      topic: "shiny",
      facing: "up",
      dialogue: [
        "Welcome to Magma Peak Volcano!",
        "A shiny monster sparkles — about 1 in 256 in the wild!",
        "I have seen 18 species around here this week.",
        "Good luck, trainer. The Whisky Isles are counting on you!"
      ],
      gift: null
    },
    {
      id: "npc-17",
      name: "Healer Yara",
      role: "Healer",
      map: "mirror-lake",
      x: 27,
      y: 11,
      topic: "gyms",
      facing: "down",
      dialogue: [
        "Welcome to Mirror Lake!",
        "Four gym badges open the road to Champion Hall.",
        "I have seen 19 species around here this week.",
        "Good luck, trainer. The Whisky Isles are counting on you!"
      ],
      gift: null
    },
    {
      id: "npc-18",
      name: "Shopkeeper Felix",
      role: "Shopkeeper",
      map: "frost-summit",
      x: 38,
      y: 18,
      topic: "healing",
      facing: "left",
      dialogue: [
        "Welcome to Frost Summit!",
        "Healing Centers restore HP, PP and status for free.",
        "I have seen 20 species around here this week.",
        "Good luck, trainer. The Whisky Isles are counting on you!"
      ],
      gift: null
    },
    {
      id: "npc-19",
      name: "Professor Kai",
      role: "Professor",
      map: "harbor",
      x: 11,
      y: 25,
      topic: "items",
      facing: "right",
      dialogue: [
        "Welcome to Boss Harbor!",
        "Bossberries held in battle trigger automatically.",
        "I have seen 21 species around here this week.",
        "Good luck, trainer. The Whisky Isles are counting on you!"
      ],
      gift: "bossberry"
    },
    {
      id: "npc-20",
      name: "Fisher Tara",
      role: "Fisher",
      map: "champion-hall",
      x: 22,
      y: 6,
      topic: "dex",
      facing: "up",
      dialogue: [
        "Welcome to Champion Hall!",
        "The BossDex records seen and caught species. Fill it up!",
        "I have seen 22 species around here this week.",
        "Good luck, trainer. The Whisky Isles are counting on you!"
      ],
      gift: null
    },
    {
      id: "npc-21",
      name: "Sailor Silas",
      role: "Sailor",
      map: "bosstown",
      x: 33,
      y: 13,
      topic: "weather",
      facing: "down",
      dialogue: [
        "Welcome to Boss Town!",
        "Ashfall on Magma Peak chips HP each turn.",
        "I have seen 3 species around here this week.",
        "Good luck, trainer. The Whisky Isles are counting on you!"
      ],
      gift: null
    },
    {
      id: "npc-22",
      name: "Elder Tobias",
      role: "Elder",
      map: "emberfield",
      x: 6,
      y: 20,
      topic: "fishing",
      facing: "left",
      dialogue: [
        "Welcome to Emberfield Grassland!",
        "Cast a rod into water tiles; rarer fish bite at night.",
        "I have seen 4 species around here this week.",
        "Good luck, trainer. The Whisky Isles are counting on you!"
      ],
      gift: null
    },
    {
      id: "npc-23",
      name: "Kid Alba",
      role: "Kid",
      map: "whisperwood",
      x: 17,
      y: 26,
      topic: "friendship",
      facing: "right",
      dialogue: [
        "Welcome to Whisperwood Forest!",
        "Walk with your party and feed Bossberries to raise friendship.",
        "I have seen 5 species around here this week.",
        "Good luck, trainer. The Whisky Isles are counting on you!"
      ],
      gift: null
    },
    {
      id: "npc-24",
      name: "Researcher Mia",
      role: "Researcher",
      map: "tidepool",
      x: 28,
      y: 8,
      topic: "storage",
      facing: "up",
      dialogue: [
        "Welcome to Tidepool Beach!",
        "Monsters beyond six go to the storage box automatically.",
        "I have seen 6 species around here this week.",
        "Good luck, trainer. The Whisky Isles are counting on you!"
      ],
      gift: null
    },
    {
      id: "npc-25",
      name: "Breeder Omar",
      role: "Breeder",
      map: "glimmer-cave",
      x: 39,
      y: 15,
      topic: "catching",
      facing: "down",
      dialogue: [
        "Welcome to Glimmer Cave!",
        "Weaken a monster and inflict sleep before throwing a BossBall — odds soar.",
        "I have seen 7 species around here this week.",
        "Good luck, trainer. The Whisky Isles are counting on you!"
      ],
      gift: null
    },
    {
      id: "npc-26",
      name: "Guard Mona",
      role: "Guard",
      map: "magma-peak",
      x: 11,
      y: 21,
      topic: "types",
      facing: "left",
      dialogue: [
        "Welcome to Magma Peak Volcano!",
        "Fire beats leaf, leaf beats water, water beats fire. Learn the wheel!",
        "I have seen 8 species around here this week.",
        "Good luck, trainer. The Whisky Isles are counting on you!"
      ],
      gift: null
    },
    {
      id: "npc-27",
      name: "Artist Rhea",
      role: "Artist",
      map: "mirror-lake",
      x: 23,
      y: 3,
      topic: "evolution",
      facing: "right",
      dialogue: [
        "Welcome to Mirror Lake!",
        "Some monsters evolve by level, others need an evolution stone.",
        "I have seen 9 species around here this week.",
        "Good luck, trainer. The Whisky Isles are counting on you!"
      ],
      gift: null
    },
    {
      id: "npc-28",
      name: "Miner Victor",
      role: "Miner",
      map: "frost-summit",
      x: 34,
      y: 10,
      topic: "shiny",
      facing: "up",
      dialogue: [
        "Welcome to Frost Summit!",
        "A shiny monster sparkles — about 1 in 256 in the wild!",
        "I have seen 10 species around here this week.",
        "Good luck, trainer. The Whisky Isles are counting on you!"
      ],
      gift: "antidote"
    },
    {
      id: "npc-29",
      name: "Surfer Cora",
      role: "Surfer",
      map: "harbor",
      x: 7,
      y: 17,
      topic: "gyms",
      facing: "down",
      dialogue: [
        "Welcome to Boss Harbor!",
        "Four gym badges open the road to Champion Hall.",
        "I have seen 11 species around here this week.",
        "Good luck, trainer. The Whisky Isles are counting on you!"
      ],
      gift: null
    },
    {
      id: "npc-30",
      name: "Skier Ava",
      role: "Skier",
      map: "champion-hall",
      x: 18,
      y: 24,
      topic: "healing",
      facing: "left",
      dialogue: [
        "Welcome to Champion Hall!",
        "Healing Centers restore HP, PP and status for free.",
        "I have seen 12 species around here this week.",
        "Good luck, trainer. The Whisky Isles are counting on you!"
      ],
      gift: null
    },
    {
      id: "npc-31",
      name: "Storyteller Finn",
      role: "Storyteller",
      map: "bosstown",
      x: 29,
      y: 5,
      topic: "items",
      facing: "right",
      dialogue: [
        "Welcome to Boss Town!",
        "Bossberries held in battle trigger automatically.",
        "I have seen 13 species around here this week.",
        "Good luck, trainer. The Whisky Isles are counting on you!"
      ],
      gift: null
    },
    {
      id: "npc-32",
      name: "Collector Cleo",
      role: "Collector",
      map: "emberfield",
      x: 40,
      y: 12,
      topic: "dex",
      facing: "up",
      dialogue: [
        "Welcome to Emberfield Grassland!",
        "The BossDex records seen and caught species. Fill it up!",
        "I have seen 14 species around here this week.",
        "Good luck, trainer. The Whisky Isles are counting on you!"
      ],
      gift: null
    },
    {
      id: "npc-33",
      name: "Healer Ines",
      role: "Healer",
      map: "whisperwood",
      x: 12,
      y: 18,
      topic: "weather",
      facing: "down",
      dialogue: [
        "Welcome to Whisperwood Forest!",
        "Ashfall on Magma Peak chips HP each turn.",
        "I have seen 15 species around here this week.",
        "Good luck, trainer. The Whisky Isles are counting on you!"
      ],
      gift: null
    },
    {
      id: "npc-34",
      name: "Shopkeeper Xander",
      role: "Shopkeeper",
      map: "tidepool",
      x: 25,
      y: 25,
      topic: "fishing",
      facing: "left",
      dialogue: [
        "Welcome to Tidepool Beach!",
        "Cast a rod into water tiles; rarer fish bite at night.",
        "I have seen 16 species around here this week.",
        "Good luck, trainer. The Whisky Isles are counting on you!"
      ],
      gift: null
    },
    {
      id: "npc-35",
      name: "Professor Elif",
      role: "Professor",
      map: "glimmer-cave",
      x: 35,
      y: 7,
      topic: "friendship",
      facing: "right",
      dialogue: [
        "Welcome to Glimmer Cave!",
        "Walk with your party and feed Bossberries to raise friendship.",
        "I have seen 17 species around here this week.",
        "Good luck, trainer. The Whisky Isles are counting on you!"
      ],
      gift: null
    },
    {
      id: "npc-36",
      name: "Fisher Nora",
      role: "Fisher",
      map: "magma-peak",
      x: 8,
      y: 14,
      topic: "storage",
      facing: "up",
      dialogue: [
        "Welcome to Magma Peak Volcano!",
        "Monsters beyond six go to the storage box automatically.",
        "I have seen 18 species around here this week.",
        "Good luck, trainer. The Whisky Isles are counting on you!"
      ],
      gift: null
    },
    {
      id: "npc-37",
      name: "Sailor Hugo",
      role: "Sailor",
      map: "mirror-lake",
      x: 19,
      y: 21,
      topic: "catching",
      facing: "down",
      dialogue: [
        "Welcome to Mirror Lake!",
        "Weaken a monster and inflict sleep before throwing a BossBall — odds soar.",
        "I have seen 19 species around here this week.",
        "Good luck, trainer. The Whisky Isles are counting on you!"
      ],
      gift: "potion"
    },
    {
      id: "npc-38",
      name: "Elder Wren",
      role: "Elder",
      map: "frost-summit",
      x: 30,
      y: 28,
      topic: "types",
      facing: "left",
      dialogue: [
        "Welcome to Frost Summit!",
        "Fire beats leaf, leaf beats water, water beats fire. Learn the wheel!",
        "I have seen 20 species around here this week.",
        "Good luck, trainer. The Whisky Isles are counting on you!"
      ],
      gift: null
    },
    {
      id: "npc-39",
      name: "Kid Sana",
      role: "Kid",
      map: "harbor",
      x: 3,
      y: 9,
      topic: "evolution",
      facing: "right",
      dialogue: [
        "Welcome to Boss Harbor!",
        "Some monsters evolve by level, others need an evolution stone.",
        "I have seen 21 species around here this week.",
        "Good luck, trainer. The Whisky Isles are counting on you!"
      ],
      gift: null
    },
    {
      id: "npc-40",
      name: "Researcher Zane",
      role: "Researcher",
      map: "champion-hall",
      x: 14,
      y: 16,
      topic: "shiny",
      facing: "up",
      dialogue: [
        "Welcome to Champion Hall!",
        "A shiny monster sparkles — about 1 in 256 in the wild!",
        "I have seen 22 species around here this week.",
        "Good luck, trainer. The Whisky Isles are counting on you!"
      ],
      gift: null
    },
    {
      id: "npc-41",
      name: "Breeder Ben",
      role: "Breeder",
      map: "bosstown",
      x: 25,
      y: 23,
      topic: "gyms",
      facing: "down",
      dialogue: [
        "Welcome to Boss Town!",
        "Four gym badges open the road to Champion Hall.",
        "I have seen 3 species around here this week.",
        "Good luck, trainer. The Whisky Isles are counting on you!"
      ],
      gift: null
    },
    {
      id: "npc-42",
      name: "Guard Ivy",
      role: "Guard",
      map: "emberfield",
      x: 36,
      y: 4,
      topic: "healing",
      facing: "left",
      dialogue: [
        "Welcome to Emberfield Grassland!",
        "Healing Centers restore HP, PP and status for free.",
        "I have seen 4 species around here this week.",
        "Good luck, trainer. The Whisky Isles are counting on you!"
      ],
      gift: null
    },
    {
      id: "npc-43",
      name: "Artist Eli",
      role: "Artist",
      map: "whisperwood",
      x: 9,
      y: 11,
      topic: "items",
      facing: "right",
      dialogue: [
        "Welcome to Whisperwood Forest!",
        "Bossberries held in battle trigger automatically.",
        "I have seen 5 species around here this week.",
        "Good luck, trainer. The Whisky Isles are counting on you!"
      ],
      gift: null
    },
    {
      id: "npc-44",
      name: "Miner Opal",
      role: "Miner",
      map: "tidepool",
      x: 20,
      y: 18,
      topic: "dex",
      facing: "up",
      dialogue: [
        "Welcome to Tidepool Beach!",
        "The BossDex records seen and caught species. Fill it up!",
        "I have seen 6 species around here this week.",
        "Good luck, trainer. The Whisky Isles are counting on you!"
      ],
      gift: null
    },
    {
      id: "npc-45",
      name: "Surfer Uma",
      role: "Surfer",
      map: "glimmer-cave",
      x: 31,
      y: 25,
      topic: "weather",
      facing: "down",
      dialogue: [
        "Welcome to Glimmer Cave!",
        "Ashfall on Magma Peak chips HP each turn.",
        "I have seen 7 species around here this week.",
        "Good luck, trainer. The Whisky Isles are counting on you!"
      ],
      gift: null
    },
    {
      id: "npc-46",
      name: "Skier Boris",
      role: "Skier",
      map: "magma-peak",
      x: 3,
      y: 5,
      topic: "fishing",
      facing: "left",
      dialogue: [
        "Welcome to Magma Peak Volcano!",
        "Cast a rod into water tiles; rarer fish bite at night.",
        "I have seen 8 species around here this week.",
        "Good luck, trainer. The Whisky Isles are counting on you!"
      ],
      gift: "bossball"
    },
    {
      id: "npc-47",
      name: "Storyteller Leo",
      role: "Storyteller",
      map: "mirror-lake",
      x: 14,
      y: 12,
      topic: "friendship",
      facing: "right",
      dialogue: [
        "Welcome to Mirror Lake!",
        "Walk with your party and feed Bossberries to raise friendship.",
        "I have seen 9 species around here this week.",
        "Good luck, trainer. The Whisky Isles are counting on you!"
      ],
      gift: null
    },
    {
      id: "npc-48",
      name: "Collector Lena",
      role: "Collector",
      map: "frost-summit",
      x: 26,
      y: 20,
      topic: "storage",
      facing: "up",
      dialogue: [
        "Welcome to Frost Summit!",
        "Monsters beyond six go to the storage box automatically.",
        "I have seen 10 species around here this week.",
        "Good luck, trainer. The Whisky Isles are counting on you!"
      ],
      gift: null
    },
    {
      id: "npc-49",
      name: "Healer Jude",
      role: "Healer",
      map: "harbor",
      x: 36,
      y: 26,
      topic: "catching",
      facing: "down",
      dialogue: [
        "Welcome to Boss Harbor!",
        "Weaken a monster and inflict sleep before throwing a BossBall — odds soar.",
        "I have seen 11 species around here this week.",
        "Good luck, trainer. The Whisky Isles are counting on you!"
      ],
      gift: null
    },
    {
      id: "npc-50",
      name: "Shopkeeper Dario",
      role: "Shopkeeper",
      map: "champion-hall",
      x: 10,
      y: 8,
      topic: "types",
      facing: "left",
      dialogue: [
        "Welcome to Champion Hall!",
        "Fire beats leaf, leaf beats water, water beats fire. Learn the wheel!",
        "I have seen 12 species around here this week.",
        "Good luck, trainer. The Whisky Isles are counting on you!"
      ],
      gift: null
    },
    {
      id: "npc-51",
      name: "Professor Willa",
      role: "Professor",
      map: "bosstown",
      x: 21,
      y: 15,
      topic: "evolution",
      facing: "right",
      dialogue: [
        "Welcome to Boss Town!",
        "Some monsters evolve by level, others need an evolution stone.",
        "I have seen 13 species around here this week.",
        "Good luck, trainer. The Whisky Isles are counting on you!"
      ],
      gift: null
    },
    {
      id: "npc-52",
      name: "Fisher Dante",
      role: "Fisher",
      map: "emberfield",
      x: 32,
      y: 22,
      topic: "shiny",
      facing: "up",
      dialogue: [
        "Welcome to Emberfield Grassland!",
        "A shiny monster sparkles — about 1 in 256 in the wild!",
        "I have seen 14 species around here this week.",
        "Good luck, trainer. The Whisky Isles are counting on you!"
      ],
      gift: null
    },
    {
      id: "npc-53",
      name: "Sailor Sam",
      role: "Sailor",
      map: "whisperwood",
      x: 5,
      y: 3,
      topic: "gyms",
      facing: "down",
      dialogue: [
        "Welcome to Whisperwood Forest!",
        "Four gym badges open the road to Champion Hall.",
        "I have seen 15 species around here this week.",
        "Good luck, trainer. The Whisky Isles are counting on you!"
      ],
      gift: null
    },
    {
      id: "npc-54",
      name: "Elder Rosa",
      role: "Elder",
      map: "tidepool",
      x: 16,
      y: 10,
      topic: "healing",
      facing: "left",
      dialogue: [
        "Welcome to Tidepool Beach!",
        "Healing Centers restore HP, PP and status for free.",
        "I have seen 16 species around here this week.",
        "Good luck, trainer. The Whisky Isles are counting on you!"
      ],
      gift: null
    },
    {
      id: "npc-55",
      name: "Kid Amos",
      role: "Kid",
      map: "glimmer-cave",
      x: 27,
      y: 17,
      topic: "items",
      facing: "right",
      dialogue: [
        "Welcome to Glimmer Cave!",
        "Bossberries held in battle trigger automatically.",
        "I have seen 17 species around here this week.",
        "Good luck, trainer. The Whisky Isles are counting on you!"
      ],
      gift: "bossberry"
    },
    {
      id: "npc-56",
      name: "Researcher Marco",
      role: "Researcher",
      map: "magma-peak",
      x: 38,
      y: 24,
      topic: "dex",
      facing: "up",
      dialogue: [
        "Welcome to Magma Peak Volcano!",
        "The BossDex records seen and caught species. Fill it up!",
        "I have seen 18 species around here this week.",
        "Good luck, trainer. The Whisky Isles are counting on you!"
      ],
      gift: null
    },
    {
      id: "npc-57",
      name: "Breeder Yara",
      role: "Breeder",
      map: "mirror-lake",
      x: 11,
      y: 5,
      topic: "weather",
      facing: "down",
      dialogue: [
        "Welcome to Mirror Lake!",
        "Ashfall on Magma Peak chips HP each turn.",
        "I have seen 19 species around here this week.",
        "Good luck, trainer. The Whisky Isles are counting on you!"
      ],
      gift: null
    },
    {
      id: "npc-58",
      name: "Guard Felix",
      role: "Guard",
      map: "frost-summit",
      x: 22,
      y: 12,
      topic: "fishing",
      facing: "left",
      dialogue: [
        "Welcome to Frost Summit!",
        "Cast a rod into water tiles; rarer fish bite at night.",
        "I have seen 20 species around here this week.",
        "Good luck, trainer. The Whisky Isles are counting on you!"
      ],
      gift: null
    },
    {
      id: "npc-59",
      name: "Artist Kai",
      role: "Artist",
      map: "harbor",
      x: 33,
      y: 19,
      topic: "friendship",
      facing: "right",
      dialogue: [
        "Welcome to Boss Harbor!",
        "Walk with your party and feed Bossberries to raise friendship.",
        "I have seen 21 species around here this week.",
        "Good luck, trainer. The Whisky Isles are counting on you!"
      ],
      gift: null
    },
    {
      id: "npc-60",
      name: "Miner Tara",
      role: "Miner",
      map: "champion-hall",
      x: 6,
      y: 26,
      topic: "storage",
      facing: "up",
      dialogue: [
        "Welcome to Champion Hall!",
        "Monsters beyond six go to the storage box automatically.",
        "I have seen 22 species around here this week.",
        "Good luck, trainer. The Whisky Isles are counting on you!"
      ],
      gift: null
    },
    {
      id: "npc-61",
      name: "Surfer Silas",
      role: "Surfer",
      map: "bosstown",
      x: 16,
      y: 8,
      topic: "catching",
      facing: "down",
      dialogue: [
        "Welcome to Boss Town!",
        "Weaken a monster and inflict sleep before throwing a BossBall — odds soar.",
        "I have seen 3 species around here this week.",
        "Good luck, trainer. The Whisky Isles are counting on you!"
      ],
      gift: null
    },
    {
      id: "npc-62",
      name: "Skier Tobias",
      role: "Skier",
      map: "emberfield",
      x: 28,
      y: 14,
      topic: "types",
      facing: "left",
      dialogue: [
        "Welcome to Emberfield Grassland!",
        "Fire beats leaf, leaf beats water, water beats fire. Learn the wheel!",
        "I have seen 4 species around here this week.",
        "Good luck, trainer. The Whisky Isles are counting on you!"
      ],
      gift: null
    },
    {
      id: "npc-63",
      name: "Storyteller Alba",
      role: "Storyteller",
      map: "whisperwood",
      x: 39,
      y: 21,
      topic: "evolution",
      facing: "right",
      dialogue: [
        "Welcome to Whisperwood Forest!",
        "Some monsters evolve by level, others need an evolution stone.",
        "I have seen 5 species around here this week.",
        "Good luck, trainer. The Whisky Isles are counting on you!"
      ],
      gift: null
    },
    {
      id: "npc-64",
      name: "Collector Mia",
      role: "Collector",
      map: "tidepool",
      x: 5,
      y: 21,
      topic: "shiny",
      facing: "up",
      dialogue: [
        "Welcome to Tidepool Beach!",
        "A shiny monster sparkles — about 1 in 256 in the wild!",
        "I have seen 6 species around here this week.",
        "Good luck, trainer. The Whisky Isles are counting on you!"
      ],
      gift: "antidote"
    },
    {
      id: "npc-65",
      name: "Healer Omar",
      role: "Healer",
      map: "glimmer-cave",
      x: 23,
      y: 9,
      topic: "gyms",
      facing: "down",
      dialogue: [
        "Welcome to Glimmer Cave!",
        "Four gym badges open the road to Champion Hall.",
        "I have seen 7 species around here this week.",
        "Good luck, trainer. The Whisky Isles are counting on you!"
      ],
      gift: null
    },
    {
      id: "npc-66",
      name: "Shopkeeper Mona",
      role: "Shopkeeper",
      map: "magma-peak",
      x: 33,
      y: 15,
      topic: "healing",
      facing: "left",
      dialogue: [
        "Welcome to Magma Peak Volcano!",
        "Healing Centers restore HP, PP and status for free.",
        "I have seen 8 species around here this week.",
        "Good luck, trainer. The Whisky Isles are counting on you!"
      ],
      gift: null
    },
    {
      id: "npc-67",
      name: "Professor Rhea",
      role: "Professor",
      map: "mirror-lake",
      x: 7,
      y: 23,
      topic: "items",
      facing: "right",
      dialogue: [
        "Welcome to Mirror Lake!",
        "Bossberries held in battle trigger automatically.",
        "I have seen 9 species around here this week.",
        "Good luck, trainer. The Whisky Isles are counting on you!"
      ],
      gift: null
    },
    {
      id: "npc-68",
      name: "Fisher Victor",
      role: "Fisher",
      map: "frost-summit",
      x: 18,
      y: 4,
      topic: "dex",
      facing: "up",
      dialogue: [
        "Welcome to Frost Summit!",
        "The BossDex records seen and caught species. Fill it up!",
        "I have seen 10 species around here this week.",
        "Good luck, trainer. The Whisky Isles are counting on you!"
      ],
      gift: null
    },
    {
      id: "npc-69",
      name: "Sailor Cora",
      role: "Sailor",
      map: "harbor",
      x: 29,
      y: 11,
      topic: "weather",
      facing: "down",
      dialogue: [
        "Welcome to Boss Harbor!",
        "Ashfall on Magma Peak chips HP each turn.",
        "I have seen 11 species around here this week.",
        "Good luck, trainer. The Whisky Isles are counting on you!"
      ],
      gift: null
    },
    {
      id: "npc-70",
      name: "Elder Ava",
      role: "Elder",
      map: "champion-hall",
      x: 38,
      y: 18,
      topic: "fishing",
      facing: "left",
      dialogue: [
        "Welcome to Champion Hall!",
        "Cast a rod into water tiles; rarer fish bite at night.",
        "I have seen 12 species around here this week.",
        "Good luck, trainer. The Whisky Isles are counting on you!"
      ],
      gift: null
    },
    {
      id: "npc-71",
      name: "Kid Finn",
      role: "Kid",
      map: "bosstown",
      x: 13,
      y: 25,
      topic: "friendship",
      facing: "right",
      dialogue: [
        "Welcome to Boss Town!",
        "Walk with your party and feed Bossberries to raise friendship.",
        "I have seen 13 species around here this week.",
        "Good luck, trainer. The Whisky Isles are counting on you!"
      ],
      gift: null
    },
    {
      id: "npc-72",
      name: "Researcher Cleo",
      role: "Researcher",
      map: "emberfield",
      x: 24,
      y: 6,
      topic: "storage",
      facing: "up",
      dialogue: [
        "Welcome to Emberfield Grassland!",
        "Monsters beyond six go to the storage box automatically.",
        "I have seen 14 species around here this week.",
        "Good luck, trainer. The Whisky Isles are counting on you!"
      ],
      gift: null
    },
    {
      id: "npc-73",
      name: "Breeder Ines",
      role: "Breeder",
      map: "whisperwood",
      x: 35,
      y: 13,
      topic: "catching",
      facing: "down",
      dialogue: [
        "Welcome to Whisperwood Forest!",
        "Weaken a monster and inflict sleep before throwing a BossBall — odds soar.",
        "I have seen 15 species around here this week.",
        "Good luck, trainer. The Whisky Isles are counting on you!"
      ],
      gift: "potion"
    },
    {
      id: "npc-74",
      name: "Guard Xander",
      role: "Guard",
      map: "tidepool",
      x: 8,
      y: 20,
      topic: "types",
      facing: "left",
      dialogue: [
        "Welcome to Tidepool Beach!",
        "Fire beats leaf, leaf beats water, water beats fire. Learn the wheel!",
        "I have seen 16 species around here this week.",
        "Good luck, trainer. The Whisky Isles are counting on you!"
      ],
      gift: null
    },
    {
      id: "npc-75",
      name: "Artist Elif",
      role: "Artist",
      map: "glimmer-cave",
      x: 19,
      y: 27,
      topic: "evolution",
      facing: "right",
      dialogue: [
        "Welcome to Glimmer Cave!",
        "Some monsters evolve by level, others need an evolution stone.",
        "I have seen 17 species around here this week.",
        "Good luck, trainer. The Whisky Isles are counting on you!"
      ],
      gift: null
    },
    {
      id: "npc-76",
      name: "Miner Nora",
      role: "Miner",
      map: "magma-peak",
      x: 30,
      y: 7,
      topic: "shiny",
      facing: "up",
      dialogue: [
        "Welcome to Magma Peak Volcano!",
        "A shiny monster sparkles — about 1 in 256 in the wild!",
        "I have seen 18 species around here this week.",
        "Good luck, trainer. The Whisky Isles are counting on you!"
      ],
      gift: null
    },
    {
      id: "npc-77",
      name: "Surfer Hugo",
      role: "Surfer",
      map: "mirror-lake",
      x: 3,
      y: 15,
      topic: "gyms",
      facing: "down",
      dialogue: [
        "Welcome to Mirror Lake!",
        "Four gym badges open the road to Champion Hall.",
        "I have seen 19 species around here this week.",
        "Good luck, trainer. The Whisky Isles are counting on you!"
      ],
      gift: null
    },
    {
      id: "npc-78",
      name: "Skier Wren",
      role: "Skier",
      map: "frost-summit",
      x: 14,
      y: 22,
      topic: "healing",
      facing: "left",
      dialogue: [
        "Welcome to Frost Summit!",
        "Healing Centers restore HP, PP and status for free.",
        "I have seen 20 species around here this week.",
        "Good luck, trainer. The Whisky Isles are counting on you!"
      ],
      gift: null
    },
    {
      id: "npc-79",
      name: "Storyteller Sana",
      role: "Storyteller",
      map: "harbor",
      x: 25,
      y: 3,
      topic: "items",
      facing: "right",
      dialogue: [
        "Welcome to Boss Harbor!",
        "Bossberries held in battle trigger automatically.",
        "I have seen 21 species around here this week.",
        "Good luck, trainer. The Whisky Isles are counting on you!"
      ],
      gift: null
    },
    {
      id: "npc-80",
      name: "Collector Zane",
      role: "Collector",
      map: "champion-hall",
      x: 36,
      y: 10,
      topic: "dex",
      facing: "up",
      dialogue: [
        "Welcome to Champion Hall!",
        "The BossDex records seen and caught species. Fill it up!",
        "I have seen 22 species around here this week.",
        "Good luck, trainer. The Whisky Isles are counting on you!"
      ],
      gift: null
    },
    {
      id: "npc-81",
      name: "Healer Ben",
      role: "Healer",
      map: "bosstown",
      x: 9,
      y: 17,
      topic: "weather",
      facing: "down",
      dialogue: [
        "Welcome to Boss Town!",
        "Ashfall on Magma Peak chips HP each turn.",
        "I have seen 3 species around here this week.",
        "Good luck, trainer. The Whisky Isles are counting on you!"
      ],
      gift: null
    },
    {
      id: "npc-82",
      name: "Shopkeeper Ivy",
      role: "Shopkeeper",
      map: "emberfield",
      x: 20,
      y: 24,
      topic: "fishing",
      facing: "left",
      dialogue: [
        "Welcome to Emberfield Grassland!",
        "Cast a rod into water tiles; rarer fish bite at night.",
        "I have seen 4 species around here this week.",
        "Good luck, trainer. The Whisky Isles are counting on you!"
      ],
      gift: "bossball"
    },
    {
      id: "npc-83",
      name: "Professor Eli",
      role: "Professor",
      map: "whisperwood",
      x: 31,
      y: 4,
      topic: "friendship",
      facing: "right",
      dialogue: [
        "Welcome to Whisperwood Forest!",
        "Walk with your party and feed Bossberries to raise friendship.",
        "I have seen 5 species around here this week.",
        "Good luck, trainer. The Whisky Isles are counting on you!"
      ],
      gift: null
    },
    {
      id: "npc-84",
      name: "Fisher Opal",
      role: "Fisher",
      map: "tidepool",
      x: 4,
      y: 12,
      topic: "storage",
      facing: "up",
      dialogue: [
        "Welcome to Tidepool Beach!",
        "Monsters beyond six go to the storage box automatically.",
        "I have seen 6 species around here this week.",
        "Good luck, trainer. The Whisky Isles are counting on you!"
      ],
      gift: null
    },
    {
      id: "npc-85",
      name: "Sailor Uma",
      role: "Sailor",
      map: "glimmer-cave",
      x: 15,
      y: 19,
      topic: "catching",
      facing: "down",
      dialogue: [
        "Welcome to Glimmer Cave!",
        "Weaken a monster and inflict sleep before throwing a BossBall — odds soar.",
        "I have seen 7 species around here this week.",
        "Good luck, trainer. The Whisky Isles are counting on you!"
      ],
      gift: null
    },
    {
      id: "npc-86",
      name: "Elder Boris",
      role: "Elder",
      map: "magma-peak",
      x: 26,
      y: 26,
      topic: "types",
      facing: "left",
      dialogue: [
        "Welcome to Magma Peak Volcano!",
        "Fire beats leaf, leaf beats water, water beats fire. Learn the wheel!",
        "I have seen 8 species around here this week.",
        "Good luck, trainer. The Whisky Isles are counting on you!"
      ],
      gift: null
    },
    {
      id: "npc-87",
      name: "Kid Leo",
      role: "Kid",
      map: "mirror-lake",
      x: 37,
      y: 7,
      topic: "evolution",
      facing: "right",
      dialogue: [
        "Welcome to Mirror Lake!",
        "Some monsters evolve by level, others need an evolution stone.",
        "I have seen 9 species around here this week.",
        "Good luck, trainer. The Whisky Isles are counting on you!"
      ],
      gift: null
    },
    {
      id: "npc-88",
      name: "Researcher Lena",
      role: "Researcher",
      map: "frost-summit",
      x: 10,
      y: 14,
      topic: "shiny",
      facing: "up",
      dialogue: [
        "Welcome to Frost Summit!",
        "A shiny monster sparkles — about 1 in 256 in the wild!",
        "I have seen 10 species around here this week.",
        "Good luck, trainer. The Whisky Isles are counting on you!"
      ],
      gift: null
    },
    {
      id: "npc-89",
      name: "Breeder Jude",
      role: "Breeder",
      map: "harbor",
      x: 21,
      y: 21,
      topic: "gyms",
      facing: "down",
      dialogue: [
        "Welcome to Boss Harbor!",
        "Four gym badges open the road to Champion Hall.",
        "I have seen 11 species around here this week.",
        "Good luck, trainer. The Whisky Isles are counting on you!"
      ],
      gift: null
    },
    {
      id: "npc-90",
      name: "Guard Dario",
      role: "Guard",
      map: "champion-hall",
      x: 32,
      y: 28,
      topic: "healing",
      facing: "left",
      dialogue: [
        "Welcome to Champion Hall!",
        "Healing Centers restore HP, PP and status for free.",
        "I have seen 12 species around here this week.",
        "Good luck, trainer. The Whisky Isles are counting on you!"
      ],
      gift: null
    },
    {
      id: "npc-91",
      name: "Artist Willa",
      role: "Artist",
      map: "bosstown",
      x: 5,
      y: 9,
      topic: "items",
      facing: "right",
      dialogue: [
        "Welcome to Boss Town!",
        "Bossberries held in battle trigger automatically.",
        "I have seen 13 species around here this week.",
        "Good luck, trainer. The Whisky Isles are counting on you!"
      ],
      gift: "bossberry"
    },
    {
      id: "npc-92",
      name: "Miner Dante",
      role: "Miner",
      map: "emberfield",
      x: 16,
      y: 16,
      topic: "dex",
      facing: "up",
      dialogue: [
        "Welcome to Emberfield Grassland!",
        "The BossDex records seen and caught species. Fill it up!",
        "I have seen 14 species around here this week.",
        "Good luck, trainer. The Whisky Isles are counting on you!"
      ],
      gift: null
    },
    {
      id: "npc-93",
      name: "Surfer Sam",
      role: "Surfer",
      map: "whisperwood",
      x: 27,
      y: 23,
      topic: "weather",
      facing: "down",
      dialogue: [
        "Welcome to Whisperwood Forest!",
        "Ashfall on Magma Peak chips HP each turn.",
        "I have seen 15 species around here this week.",
        "Good luck, trainer. The Whisky Isles are counting on you!"
      ],
      gift: null
    },
    {
      id: "npc-94",
      name: "Skier Rosa",
      role: "Skier",
      map: "tidepool",
      x: 38,
      y: 4,
      topic: "fishing",
      facing: "left",
      dialogue: [
        "Welcome to Tidepool Beach!",
        "Cast a rod into water tiles; rarer fish bite at night.",
        "I have seen 16 species around here this week.",
        "Good luck, trainer. The Whisky Isles are counting on you!"
      ],
      gift: null
    },
    {
      id: "npc-95",
      name: "Storyteller Amos",
      role: "Storyteller",
      map: "glimmer-cave",
      x: 11,
      y: 11,
      topic: "friendship",
      facing: "right",
      dialogue: [
        "Welcome to Glimmer Cave!",
        "Walk with your party and feed Bossberries to raise friendship.",
        "I have seen 17 species around here this week.",
        "Good luck, trainer. The Whisky Isles are counting on you!"
      ],
      gift: null
    },
    {
      id: "npc-96",
      name: "Collector Marco",
      role: "Collector",
      map: "magma-peak",
      x: 22,
      y: 18,
      topic: "storage",
      facing: "up",
      dialogue: [
        "Welcome to Magma Peak Volcano!",
        "Monsters beyond six go to the storage box automatically.",
        "I have seen 18 species around here this week.",
        "Good luck, trainer. The Whisky Isles are counting on you!"
      ],
      gift: null
    }
  ];
  BC.QUESTS = [
    {
      id: "quest-1",
      title: "Catch 2 grassland monsters",
      kind: "catch",
      target: 2,
      param: "grassland",
      giver: "Healer Ben",
      map: "bosstown",
      description: "Healer Ben asks: Catch 2 grassland monsters. Report back when done.",
      rewardMoney: 500,
      rewardItem: "great-bossball",
      prereqBadges: 0
    },
    {
      id: "quest-2",
      title: "Defeat 3 trainers",
      kind: "trainer",
      target: 3,
      param: "emberfield",
      giver: "Professor Eli",
      map: "emberfield",
      description: "Professor Eli asks: Defeat 3 trainers. Report back when done.",
      rewardMoney: 650,
      rewardItem: "super-potion",
      prereqBadges: 0
    },
    {
      id: "quest-3",
      title: "Evolve a monster",
      kind: "evolve",
      target: 1,
      param: "whisperwood",
      giver: "Sailor Uma",
      map: "whisperwood",
      description: "Sailor Uma asks: Evolve a monster. Report back when done.",
      rewardMoney: 800,
      rewardItem: "bossberry",
      prereqBadges: 0
    },
    {
      id: "quest-4",
      title: "Catch a leaf-type monster",
      kind: "catch-type",
      target: 1,
      param: "leaf",
      giver: "Kid Leo",
      map: "tidepool",
      description: "Kid Leo asks: Catch a leaf-type monster. Report back when done.",
      rewardMoney: 950,
      rewardItem: "ultra-bossball",
      prereqBadges: 0
    },
    {
      id: "quest-5",
      title: "Reach Glimmer Cave",
      kind: "visit",
      target: 1,
      param: "glimmer-cave",
      giver: "Breeder Jude",
      map: "glimmer-cave",
      description: "Breeder Jude asks: Reach Glimmer Cave. Report back when done.",
      rewardMoney: 1100,
      rewardItem: "revive",
      prereqBadges: 0
    },
    {
      id: "quest-6",
      title: "Win a gym badge",
      kind: "badge",
      target: 1,
      param: "magma-peak",
      giver: "Artist Willa",
      map: "magma-peak",
      description: "Artist Willa asks: Win a gym badge. Report back when done.",
      rewardMoney: 1250,
      rewardItem: "great-bossball",
      prereqBadges: 0
    },
    {
      id: "quest-7",
      title: "Catch a shiny monster",
      kind: "shiny",
      target: 1,
      param: "mirror-lake",
      giver: "Surfer Sam",
      map: "mirror-lake",
      description: "Surfer Sam asks: Catch a shiny monster. Report back when done.",
      rewardMoney: 1400,
      rewardItem: "super-potion",
      prereqBadges: 0
    },
    {
      id: "quest-8",
      title: "Fill 3 BossDex entries",
      kind: "dex",
      target: 3,
      param: "frost-summit",
      giver: "Storyteller Amos",
      map: "frost-summit",
      description: "Storyteller Amos asks: Fill 3 BossDex entries. Report back when done.",
      rewardMoney: 1550,
      rewardItem: "bossberry",
      prereqBadges: 0
    },
    {
      id: "quest-9",
      title: "Fish up 4 monsters",
      kind: "fish",
      target: 4,
      param: "harbor",
      giver: "Healer Yara",
      map: "harbor",
      description: "Healer Yara asks: Fish up 4 monsters. Report back when done.",
      rewardMoney: 1700,
      rewardItem: "ultra-bossball",
      prereqBadges: 0
    },
    {
      id: "quest-10",
      title: "Heal at a Healing Center 5 times",
      kind: "heal",
      target: 5,
      param: "champion-hall",
      giver: "Professor Kai",
      map: "champion-hall",
      description: "Professor Kai asks: Heal at a Healing Center 5 times. Report back when done.",
      rewardMoney: 1850,
      rewardItem: "revive",
      prereqBadges: 0
    },
    {
      id: "quest-11",
      title: "Catch 6 grassland monsters",
      kind: "catch",
      target: 6,
      param: "grassland",
      giver: "Sailor Silas",
      map: "bosstown",
      description: "Sailor Silas asks: Catch 6 grassland monsters. Report back when done.",
      rewardMoney: 2000,
      rewardItem: "great-bossball",
      prereqBadges: 0
    },
    {
      id: "quest-12",
      title: "Defeat 7 trainers",
      kind: "trainer",
      target: 7,
      param: "emberfield",
      giver: "Kid Alba",
      map: "emberfield",
      description: "Kid Alba asks: Defeat 7 trainers. Report back when done.",
      rewardMoney: 2150,
      rewardItem: "super-potion",
      prereqBadges: 0
    },
    {
      id: "quest-13",
      title: "Evolve a monster",
      kind: "evolve",
      target: 1,
      param: "whisperwood",
      giver: "Breeder Omar",
      map: "whisperwood",
      description: "Breeder Omar asks: Evolve a monster. Report back when done.",
      rewardMoney: 2300,
      rewardItem: "bossberry",
      prereqBadges: 1
    },
    {
      id: "quest-14",
      title: "Catch a electric-type monster",
      kind: "catch-type",
      target: 1,
      param: "electric",
      giver: "Artist Rhea",
      map: "tidepool",
      description: "Artist Rhea asks: Catch a electric-type monster. Report back when done.",
      rewardMoney: 2450,
      rewardItem: "ultra-bossball",
      prereqBadges: 1
    },
    {
      id: "quest-15",
      title: "Reach Glimmer Cave",
      kind: "visit",
      target: 1,
      param: "glimmer-cave",
      giver: "Surfer Cora",
      map: "glimmer-cave",
      description: "Surfer Cora asks: Reach Glimmer Cave. Report back when done.",
      rewardMoney: 2600,
      rewardItem: "revive",
      prereqBadges: 1
    },
    {
      id: "quest-16",
      title: "Win a gym badge",
      kind: "badge",
      target: 1,
      param: "magma-peak",
      giver: "Storyteller Finn",
      map: "magma-peak",
      description: "Storyteller Finn asks: Win a gym badge. Report back when done.",
      rewardMoney: 2750,
      rewardItem: "great-bossball",
      prereqBadges: 1
    },
    {
      id: "quest-17",
      title: "Catch a shiny monster",
      kind: "shiny",
      target: 1,
      param: "mirror-lake",
      giver: "Healer Ines",
      map: "mirror-lake",
      description: "Healer Ines asks: Catch a shiny monster. Report back when done.",
      rewardMoney: 2900,
      rewardItem: "super-potion",
      prereqBadges: 1
    },
    {
      id: "quest-18",
      title: "Fill 7 BossDex entries",
      kind: "dex",
      target: 7,
      param: "frost-summit",
      giver: "Professor Elif",
      map: "frost-summit",
      description: "Professor Elif asks: Fill 7 BossDex entries. Report back when done.",
      rewardMoney: 3050,
      rewardItem: "bossberry",
      prereqBadges: 1
    },
    {
      id: "quest-19",
      title: "Fish up 2 monsters",
      kind: "fish",
      target: 2,
      param: "harbor",
      giver: "Sailor Hugo",
      map: "harbor",
      description: "Sailor Hugo asks: Fish up 2 monsters. Report back when done.",
      rewardMoney: 3200,
      rewardItem: "ultra-bossball",
      prereqBadges: 1
    },
    {
      id: "quest-20",
      title: "Heal at a Healing Center 3 times",
      kind: "heal",
      target: 3,
      param: "champion-hall",
      giver: "Kid Sana",
      map: "champion-hall",
      description: "Kid Sana asks: Heal at a Healing Center 3 times. Report back when done.",
      rewardMoney: 3350,
      rewardItem: "revive",
      prereqBadges: 1
    },
    {
      id: "quest-21",
      title: "Catch 4 grassland monsters",
      kind: "catch",
      target: 4,
      param: "grassland",
      giver: "Breeder Ben",
      map: "bosstown",
      description: "Breeder Ben asks: Catch 4 grassland monsters. Report back when done.",
      rewardMoney: 3500,
      rewardItem: "great-bossball",
      prereqBadges: 1
    },
    {
      id: "quest-22",
      title: "Defeat 5 trainers",
      kind: "trainer",
      target: 5,
      param: "emberfield",
      giver: "Artist Eli",
      map: "emberfield",
      description: "Artist Eli asks: Defeat 5 trainers. Report back when done.",
      rewardMoney: 3650,
      rewardItem: "super-potion",
      prereqBadges: 1
    },
    {
      id: "quest-23",
      title: "Evolve a monster",
      kind: "evolve",
      target: 1,
      param: "whisperwood",
      giver: "Surfer Uma",
      map: "whisperwood",
      description: "Surfer Uma asks: Evolve a monster. Report back when done.",
      rewardMoney: 3800,
      rewardItem: "bossberry",
      prereqBadges: 1
    },
    {
      id: "quest-24",
      title: "Catch a rock-type monster",
      kind: "catch-type",
      target: 1,
      param: "rock",
      giver: "Storyteller Leo",
      map: "tidepool",
      description: "Storyteller Leo asks: Catch a rock-type monster. Report back when done.",
      rewardMoney: 3950,
      rewardItem: "ultra-bossball",
      prereqBadges: 1
    },
    {
      id: "quest-25",
      title: "Reach Glimmer Cave",
      kind: "visit",
      target: 1,
      param: "glimmer-cave",
      giver: "Healer Jude",
      map: "glimmer-cave",
      description: "Healer Jude asks: Reach Glimmer Cave. Report back when done.",
      rewardMoney: 4100,
      rewardItem: "revive",
      prereqBadges: 2
    },
    {
      id: "quest-26",
      title: "Win a gym badge",
      kind: "badge",
      target: 1,
      param: "magma-peak",
      giver: "Professor Willa",
      map: "magma-peak",
      description: "Professor Willa asks: Win a gym badge. Report back when done.",
      rewardMoney: 4250,
      rewardItem: "great-bossball",
      prereqBadges: 2
    },
    {
      id: "quest-27",
      title: "Catch a shiny monster",
      kind: "shiny",
      target: 1,
      param: "mirror-lake",
      giver: "Sailor Sam",
      map: "mirror-lake",
      description: "Sailor Sam asks: Catch a shiny monster. Report back when done.",
      rewardMoney: 4400,
      rewardItem: "super-potion",
      prereqBadges: 2
    },
    {
      id: "quest-28",
      title: "Fill 5 BossDex entries",
      kind: "dex",
      target: 5,
      param: "frost-summit",
      giver: "Kid Amos",
      map: "frost-summit",
      description: "Kid Amos asks: Fill 5 BossDex entries. Report back when done.",
      rewardMoney: 4550,
      rewardItem: "bossberry",
      prereqBadges: 2
    },
    {
      id: "quest-29",
      title: "Fish up 6 monsters",
      kind: "fish",
      target: 6,
      param: "harbor",
      giver: "Breeder Yara",
      map: "harbor",
      description: "Breeder Yara asks: Fish up 6 monsters. Report back when done.",
      rewardMoney: 4700,
      rewardItem: "ultra-bossball",
      prereqBadges: 2
    },
    {
      id: "quest-30",
      title: "Heal at a Healing Center 7 times",
      kind: "heal",
      target: 7,
      param: "champion-hall",
      giver: "Artist Kai",
      map: "champion-hall",
      description: "Artist Kai asks: Heal at a Healing Center 7 times. Report back when done.",
      rewardMoney: 4850,
      rewardItem: "revive",
      prereqBadges: 2
    },
    {
      id: "quest-31",
      title: "Catch 2 grassland monsters",
      kind: "catch",
      target: 2,
      param: "grassland",
      giver: "Surfer Silas",
      map: "bosstown",
      description: "Surfer Silas asks: Catch 2 grassland monsters. Report back when done.",
      rewardMoney: 5000,
      rewardItem: "great-bossball",
      prereqBadges: 2
    },
    {
      id: "quest-32",
      title: "Defeat 3 trainers",
      kind: "trainer",
      target: 3,
      param: "emberfield",
      giver: "Storyteller Alba",
      map: "emberfield",
      description: "Storyteller Alba asks: Defeat 3 trainers. Report back when done.",
      rewardMoney: 5150,
      rewardItem: "super-potion",
      prereqBadges: 2
    },
    {
      id: "quest-33",
      title: "Evolve a monster",
      kind: "evolve",
      target: 1,
      param: "whisperwood",
      giver: "Healer Omar",
      map: "whisperwood",
      description: "Healer Omar asks: Evolve a monster. Report back when done.",
      rewardMoney: 5300,
      rewardItem: "bossberry",
      prereqBadges: 2
    },
    {
      id: "quest-34",
      title: "Catch a ghost-type monster",
      kind: "catch-type",
      target: 1,
      param: "ghost",
      giver: "Professor Rhea",
      map: "tidepool",
      description: "Professor Rhea asks: Catch a ghost-type monster. Report back when done.",
      rewardMoney: 5450,
      rewardItem: "ultra-bossball",
      prereqBadges: 2
    },
    {
      id: "quest-35",
      title: "Reach Glimmer Cave",
      kind: "visit",
      target: 1,
      param: "glimmer-cave",
      giver: "Sailor Cora",
      map: "glimmer-cave",
      description: "Sailor Cora asks: Reach Glimmer Cave. Report back when done.",
      rewardMoney: 5600,
      rewardItem: "revive",
      prereqBadges: 2
    },
    {
      id: "quest-36",
      title: "Win a gym badge",
      kind: "badge",
      target: 1,
      param: "magma-peak",
      giver: "Kid Finn",
      map: "magma-peak",
      description: "Kid Finn asks: Win a gym badge. Report back when done.",
      rewardMoney: 5750,
      rewardItem: "great-bossball",
      prereqBadges: 2
    },
    {
      id: "quest-37",
      title: "Catch a shiny monster",
      kind: "shiny",
      target: 1,
      param: "mirror-lake",
      giver: "Breeder Ines",
      map: "mirror-lake",
      description: "Breeder Ines asks: Catch a shiny monster. Report back when done.",
      rewardMoney: 5900,
      rewardItem: "super-potion",
      prereqBadges: 3
    },
    {
      id: "quest-38",
      title: "Fill 3 BossDex entries",
      kind: "dex",
      target: 3,
      param: "frost-summit",
      giver: "Artist Elif",
      map: "frost-summit",
      description: "Artist Elif asks: Fill 3 BossDex entries. Report back when done.",
      rewardMoney: 6050,
      rewardItem: "bossberry",
      prereqBadges: 3
    },
    {
      id: "quest-39",
      title: "Fish up 4 monsters",
      kind: "fish",
      target: 4,
      param: "harbor",
      giver: "Surfer Hugo",
      map: "harbor",
      description: "Surfer Hugo asks: Fish up 4 monsters. Report back when done.",
      rewardMoney: 6200,
      rewardItem: "ultra-bossball",
      prereqBadges: 3
    },
    {
      id: "quest-40",
      title: "Heal at a Healing Center 5 times",
      kind: "heal",
      target: 5,
      param: "champion-hall",
      giver: "Storyteller Sana",
      map: "champion-hall",
      description: "Storyteller Sana asks: Heal at a Healing Center 5 times. Report back when done.",
      rewardMoney: 6350,
      rewardItem: "revive",
      prereqBadges: 3
    }
  ];
  BC.SHOPS = [
    {
      id: "shop-bosstown",
      map: "bosstown",
      name: "Bosstown Boss Mart",
      stock: ["bossball", "potion", "antidote", "paralyze-heal", "bossberry"]
    },
    {
      id: "shop-harbor",
      map: "harbor",
      name: "Harbor Boss Mart",
      stock: [
        "bossball",
        "potion",
        "antidote",
        "paralyze-heal",
        "bossberry",
        "great-bossball",
        "super-potion",
        "revive",
        "awakening",
        "burn-heal"
      ]
    },
    {
      id: "shop-tidepool",
      map: "tidepool",
      name: "Tidepool Boss Mart",
      stock: [
        "bossball",
        "potion",
        "antidote",
        "paralyze-heal",
        "bossberry",
        "great-bossball",
        "super-potion",
        "revive",
        "awakening",
        "burn-heal",
        "ultra-bossball",
        "hyper-potion",
        "full-heal",
        "quick-bossball",
        "dusk-bossball"
      ]
    },
    {
      id: "shop-whisperwood",
      map: "whisperwood",
      name: "Whisperwood Boss Mart",
      stock: [
        "bossball",
        "potion",
        "antidote",
        "paralyze-heal",
        "bossberry",
        "great-bossball",
        "super-potion",
        "revive",
        "awakening",
        "burn-heal",
        "ultra-bossball",
        "hyper-potion",
        "full-heal",
        "quick-bossball",
        "dusk-bossball",
        "max-potion",
        "full-restore",
        "max-revive",
        "timer-bossball",
        "net-bossball",
        "ember-stone",
        "tide-stone",
        "leaf-stone",
        "volt-stone"
      ]
    }
  ];
  BC.ACHIEVEMENTS = [
    {
      id: "ach-1",
      title: "First Catch",
      description: "Catch your first monster",
      tier: 1,
      points: 10
    },
    {
      id: "ach-2",
      title: "Collector",
      description: "Catch 20 species",
      tier: 1,
      points: 10
    },
    {
      id: "ach-3",
      title: "Dex Master",
      description: "Catch 100 species",
      tier: 1,
      points: 10
    },
    {
      id: "ach-4",
      title: "Shiny Hunter",
      description: "Catch a shiny monster",
      tier: 1,
      points: 10
    },
    {
      id: "ach-5",
      title: "Badge One",
      description: "Win your first badge",
      tier: 1,
      points: 10
    },
    {
      id: "ach-6",
      title: "Champion",
      description: "Defeat the Champion",
      tier: 1,
      points: 10
    },
    {
      id: "ach-7",
      title: "Rich",
      description: "Hold 50,000 money",
      tier: 1,
      points: 10
    },
    {
      id: "ach-8",
      title: "Evolution",
      description: "Evolve a monster",
      tier: 1,
      points: 10
    },
    {
      id: "ach-9",
      title: "Full Party",
      description: "Carry six monsters",
      tier: 1,
      points: 10
    },
    {
      id: "ach-10",
      title: "Box Keeper",
      description: "Store 30 monsters",
      tier: 1,
      points: 10
    },
    {
      id: "ach-11",
      title: "Angler",
      description: "Fish up 10 monsters",
      tier: 1,
      points: 10
    },
    {
      id: "ach-12",
      title: "Explorer",
      description: "Visit every map",
      tier: 1,
      points: 10
    },
    {
      id: "ach-13",
      title: "Trainer Ace",
      description: "Defeat 30 trainers",
      tier: 1,
      points: 10
    },
    {
      id: "ach-14",
      title: "Quest Hero",
      description: "Complete 10 quests",
      tier: 1,
      points: 10
    },
    {
      id: "ach-15",
      title: "Night Owl",
      description: "Catch at night",
      tier: 1,
      points: 10
    },
    {
      id: "ach-16",
      title: "Volcano Walker",
      description: "Reach Magma Peak",
      tier: 1,
      points: 10
    },
    {
      id: "ach-17",
      title: "Summit",
      description: "Reach Frost Summit",
      tier: 1,
      points: 10
    },
    {
      id: "ach-18",
      title: "Perfect Throw",
      description: "Land an excellent throw",
      tier: 1,
      points: 10
    },
    {
      id: "ach-19",
      title: "Comeback",
      description: "Win with 1 HP remaining",
      tier: 1,
      points: 10
    },
    {
      id: "ach-20",
      title: "Type Master",
      description: "Use a super-effective move 50 times",
      tier: 1,
      points: 10
    },
    {
      id: "ach-21",
      title: "First Catch II",
      description: "Catch your first monster",
      tier: 2,
      points: 20
    },
    {
      id: "ach-22",
      title: "Collector II",
      description: "Catch 20 species",
      tier: 2,
      points: 20
    },
    {
      id: "ach-23",
      title: "Dex Master II",
      description: "Catch 100 species",
      tier: 2,
      points: 20
    },
    {
      id: "ach-24",
      title: "Shiny Hunter II",
      description: "Catch a shiny monster",
      tier: 2,
      points: 20
    },
    {
      id: "ach-25",
      title: "Badge One II",
      description: "Win your first badge",
      tier: 2,
      points: 20
    },
    {
      id: "ach-26",
      title: "Champion II",
      description: "Defeat the Champion",
      tier: 2,
      points: 20
    },
    {
      id: "ach-27",
      title: "Rich II",
      description: "Hold 50,000 money",
      tier: 2,
      points: 20
    },
    {
      id: "ach-28",
      title: "Evolution II",
      description: "Evolve a monster",
      tier: 2,
      points: 20
    },
    {
      id: "ach-29",
      title: "Full Party II",
      description: "Carry six monsters",
      tier: 2,
      points: 20
    },
    {
      id: "ach-30",
      title: "Box Keeper II",
      description: "Store 30 monsters",
      tier: 2,
      points: 20
    },
    {
      id: "ach-31",
      title: "Angler II",
      description: "Fish up 10 monsters",
      tier: 2,
      points: 20
    },
    {
      id: "ach-32",
      title: "Explorer II",
      description: "Visit every map",
      tier: 2,
      points: 20
    },
    {
      id: "ach-33",
      title: "Trainer Ace II",
      description: "Defeat 30 trainers",
      tier: 2,
      points: 20
    },
    {
      id: "ach-34",
      title: "Quest Hero II",
      description: "Complete 10 quests",
      tier: 2,
      points: 20
    },
    {
      id: "ach-35",
      title: "Night Owl II",
      description: "Catch at night",
      tier: 2,
      points: 20
    },
    {
      id: "ach-36",
      title: "Volcano Walker II",
      description: "Reach Magma Peak",
      tier: 2,
      points: 20
    },
    {
      id: "ach-37",
      title: "Summit II",
      description: "Reach Frost Summit",
      tier: 2,
      points: 20
    },
    {
      id: "ach-38",
      title: "Perfect Throw II",
      description: "Land an excellent throw",
      tier: 2,
      points: 20
    },
    {
      id: "ach-39",
      title: "Comeback II",
      description: "Win with 1 HP remaining",
      tier: 2,
      points: 20
    },
    {
      id: "ach-40",
      title: "Type Master II",
      description: "Use a super-effective move 50 times",
      tier: 2,
      points: 20
    },
    {
      id: "ach-41",
      title: "First Catch III",
      description: "Catch your first monster",
      tier: 3,
      points: 30
    },
    {
      id: "ach-42",
      title: "Collector III",
      description: "Catch 20 species",
      tier: 3,
      points: 30
    },
    {
      id: "ach-43",
      title: "Dex Master III",
      description: "Catch 100 species",
      tier: 3,
      points: 30
    },
    {
      id: "ach-44",
      title: "Shiny Hunter III",
      description: "Catch a shiny monster",
      tier: 3,
      points: 30
    },
    {
      id: "ach-45",
      title: "Badge One III",
      description: "Win your first badge",
      tier: 3,
      points: 30
    },
    {
      id: "ach-46",
      title: "Champion III",
      description: "Defeat the Champion",
      tier: 3,
      points: 30
    },
    {
      id: "ach-47",
      title: "Rich III",
      description: "Hold 50,000 money",
      tier: 3,
      points: 30
    },
    {
      id: "ach-48",
      title: "Evolution III",
      description: "Evolve a monster",
      tier: 3,
      points: 30
    },
    {
      id: "ach-49",
      title: "Full Party III",
      description: "Carry six monsters",
      tier: 3,
      points: 30
    },
    {
      id: "ach-50",
      title: "Box Keeper III",
      description: "Store 30 monsters",
      tier: 3,
      points: 30
    },
    {
      id: "ach-51",
      title: "Angler III",
      description: "Fish up 10 monsters",
      tier: 3,
      points: 30
    },
    {
      id: "ach-52",
      title: "Explorer III",
      description: "Visit every map",
      tier: 3,
      points: 30
    },
    {
      id: "ach-53",
      title: "Trainer Ace III",
      description: "Defeat 30 trainers",
      tier: 3,
      points: 30
    },
    {
      id: "ach-54",
      title: "Quest Hero III",
      description: "Complete 10 quests",
      tier: 3,
      points: 30
    },
    {
      id: "ach-55",
      title: "Night Owl III",
      description: "Catch at night",
      tier: 3,
      points: 30
    },
    {
      id: "ach-56",
      title: "Volcano Walker III",
      description: "Reach Magma Peak",
      tier: 3,
      points: 30
    },
    {
      id: "ach-57",
      title: "Summit III",
      description: "Reach Frost Summit",
      tier: 3,
      points: 30
    },
    {
      id: "ach-58",
      title: "Perfect Throw III",
      description: "Land an excellent throw",
      tier: 3,
      points: 30
    },
    {
      id: "ach-59",
      title: "Comeback III",
      description: "Win with 1 HP remaining",
      tier: 3,
      points: 30
    },
    {
      id: "ach-60",
      title: "Type Master III",
      description: "Use a super-effective move 50 times",
      tier: 3,
      points: 30
    }
  ];
  BC.STORY = [
    {
      id: "story-1",
      title: "A New Trainer",
      text: "Professor Boss gives you a starter and a BossDex.",
      trigger: "start"
    },
    {
      id: "story-2",
      title: "First Badge",
      text: "Pyra tests your bond in Ember Gym.",
      trigger: "badge-1"
    },
    {
      id: "story-3",
      title: "The Tide Rises",
      text: "Marina warns of strange tides at the harbor.",
      trigger: "badge-2"
    },
    {
      id: "story-4",
      title: "Whisperwood Secret",
      text: "Sylva reveals the forest guardian stirs.",
      trigger: "badge-3"
    },
    {
      id: "story-5",
      title: "Storm Over Harbor",
      text: "Tesla powers the gate to the summit road.",
      trigger: "badge-4"
    },
    {
      id: "story-6",
      title: "Champion Hall",
      text: "Whisky awaits at the summit.",
      trigger: "champion"
    },
    {
      id: "story-7",
      title: "New Champion",
      text: "Your team enters the Hall of Fame.",
      trigger: "ending"
    },
    {
      id: "story-8",
      title: "Postgame",
      text: "Rare monsters appear and trainers rematch stronger.",
      trigger: "postgame"
    }
  ];
  BC.TUTORIAL = [
    {
      id: "tut-1",
      title: "Move",
      text: "Use arrow keys, WASD, or the on-screen D-pad to walk."
    },
    {
      id: "tut-2",
      title: "Interact",
      text: "Press Enter / tap A to talk, read signs and use doors."
    },
    {
      id: "tut-3",
      title: "Tall Grass",
      text: "Wild monsters hide in tall grass, water and caves."
    },
    {
      id: "tut-4",
      title: "Battle",
      text: "Choose Fight, Ball, Bag, Party or Run each turn."
    },
    {
      id: "tut-5",
      title: "Catching",
      text: "Weaken and status the foe, then time your BossBall throw."
    },
    {
      id: "tut-6",
      title: "Types",
      text: "Super-effective moves deal double damage. Check the chart!"
    },
    {
      id: "tut-7",
      title: "Party & Box",
      text: "Carry six; extras go to the storage box."
    },
    {
      id: "tut-8",
      title: "Heal & Shop",
      text: "Red H doors heal free; blue S doors sell supplies."
    },
    {
      id: "tut-9",
      title: "Gyms",
      text: "Beat four gym leaders, then challenge the Champion."
    },
    {
      id: "tut-10",
      title: "Save",
      text: "Open the menu and Save — progress stores on this device."
    }
  ];
  BC.SIGNS = [
    {
      map: "bosstown",
      x: 5,
      y: 5,
      text: "Boss Town — pop. 128. Healing Center east."
    },
    {
      map: "emberfield",
      x: 6,
      y: 5,
      text: "Tall grass ahead. Wild monsters!"
    },
    {
      map: "whisperwood",
      x: 7,
      y: 5,
      text: "Whisperwood: follow fireflies at dusk."
    },
    {
      map: "tidepool",
      x: 8,
      y: 5,
      text: "Tidepool Beach: mind the undertow."
    },
    {
      map: "glimmer-cave",
      x: 9,
      y: 5,
      text: "Glimmer Cave: bring a light."
    },
    {
      map: "magma-peak",
      x: 10,
      y: 5,
      text: "Magma Peak: ashfall warning."
    },
    {
      map: "mirror-lake",
      x: 11,
      y: 5,
      text: "Mirror Lake: no swimming after dark."
    },
    {
      map: "frost-summit",
      x: 12,
      y: 5,
      text: "Frost Summit: hail possible."
    },
    {
      map: "harbor",
      x: 13,
      y: 5,
      text: "Boss Harbor: ferries daily."
    },
    {
      map: "champion-hall",
      x: 14,
      y: 5,
      text: "Champion Hall: badges required."
    },
    {
      map: "bosstown",
      x: 15,
      y: 5,
      text: "Boss Town — pop. 128. Healing Center east."
    },
    {
      map: "emberfield",
      x: 16,
      y: 5,
      text: "Tall grass ahead. Wild monsters!"
    },
    {
      map: "whisperwood",
      x: 17,
      y: 5,
      text: "Whisperwood: follow fireflies at dusk."
    },
    {
      map: "tidepool",
      x: 18,
      y: 5,
      text: "Tidepool Beach: mind the undertow."
    },
    {
      map: "glimmer-cave",
      x: 19,
      y: 5,
      text: "Glimmer Cave: bring a light."
    },
    {
      map: "magma-peak",
      x: 20,
      y: 5,
      text: "Magma Peak: ashfall warning."
    },
    {
      map: "mirror-lake",
      x: 21,
      y: 5,
      text: "Mirror Lake: no swimming after dark."
    },
    {
      map: "frost-summit",
      x: 22,
      y: 5,
      text: "Frost Summit: hail possible."
    },
    {
      map: "harbor",
      x: 23,
      y: 5,
      text: "Boss Harbor: ferries daily."
    },
    {
      map: "champion-hall",
      x: 24,
      y: 5,
      text: "Champion Hall: badges required."
    },
    {
      map: "bosstown",
      x: 25,
      y: 5,
      text: "Boss Town — pop. 128. Healing Center east."
    },
    {
      map: "emberfield",
      x: 26,
      y: 5,
      text: "Tall grass ahead. Wild monsters!"
    },
    {
      map: "whisperwood",
      x: 27,
      y: 5,
      text: "Whisperwood: follow fireflies at dusk."
    },
    {
      map: "tidepool",
      x: 28,
      y: 5,
      text: "Tidepool Beach: mind the undertow."
    },
    {
      map: "glimmer-cave",
      x: 29,
      y: 5,
      text: "Glimmer Cave: bring a light."
    },
    {
      map: "magma-peak",
      x: 30,
      y: 5,
      text: "Magma Peak: ashfall warning."
    },
    {
      map: "mirror-lake",
      x: 31,
      y: 5,
      text: "Mirror Lake: no swimming after dark."
    },
    {
      map: "frost-summit",
      x: 32,
      y: 5,
      text: "Frost Summit: hail possible."
    },
    {
      map: "harbor",
      x: 33,
      y: 5,
      text: "Boss Harbor: ferries daily."
    },
    {
      map: "champion-hall",
      x: 34,
      y: 5,
      text: "Champion Hall: badges required."
    },
    {
      map: "bosstown",
      x: 35,
      y: 5,
      text: "Boss Town — pop. 128. Healing Center east."
    },
    {
      map: "emberfield",
      x: 36,
      y: 5,
      text: "Tall grass ahead. Wild monsters!"
    },
    {
      map: "whisperwood",
      x: 37,
      y: 5,
      text: "Whisperwood: follow fireflies at dusk."
    },
    {
      map: "tidepool",
      x: 38,
      y: 5,
      text: "Tidepool Beach: mind the undertow."
    },
    {
      map: "glimmer-cave",
      x: 39,
      y: 5,
      text: "Glimmer Cave: bring a light."
    },
    {
      map: "magma-peak",
      x: 40,
      y: 5,
      text: "Magma Peak: ashfall warning."
    },
    {
      map: "mirror-lake",
      x: 41,
      y: 5,
      text: "Mirror Lake: no swimming after dark."
    },
    {
      map: "frost-summit",
      x: 42,
      y: 5,
      text: "Frost Summit: hail possible."
    },
    {
      map: "harbor",
      x: 43,
      y: 5,
      text: "Boss Harbor: ferries daily."
    },
    {
      map: "champion-hall",
      x: 44,
      y: 5,
      text: "Champion Hall: badges required."
    }
  ];

})();

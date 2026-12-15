/* WhiskyBossPad gamesd — Castaway lore/codex data. Copyright © WhiskyBoss, All Rights Reserved. Original content, zero dependencies. */

(function (root) {
  "use strict";
  var WBP = root.WBP || (root.WBP = {});
var FISH_SPECIES = [
  {
    "id": "fish0",
    "name": "Clownfish",
    "icon": "🤡",
    "habitat": "reef",
    "rarity": "common",
    "minRodTier": 1,
    "value": 3,
    "desc": "Clownfish: a reef fish; best with rod tier 1+."
  },
  {
    "id": "fish1",
    "name": "Blue Tang",
    "icon": "🐟",
    "habitat": "lagoon",
    "rarity": "common",
    "minRodTier": 1,
    "value": 5,
    "desc": "Blue Tang: a lagoon fish; best with rod tier 1+."
  },
  {
    "id": "fish2",
    "name": "Parrotfish",
    "icon": "🦜",
    "habitat": "deep",
    "rarity": "common",
    "minRodTier": 1,
    "value": 7,
    "desc": "Parrotfish: a deep fish; best with rod tier 1+."
  },
  {
    "id": "fish3",
    "name": "Yellowfin Tuna",
    "icon": "🐟",
    "habitat": "river mouth",
    "rarity": "common",
    "minRodTier": 1,
    "value": 9,
    "desc": "Yellowfin Tuna: a river mouth fish; best with rod tier 1+."
  },
  {
    "id": "fish4",
    "name": "Mahi Mahi",
    "icon": "🐠",
    "habitat": "reef",
    "rarity": "common",
    "minRodTier": 1,
    "value": 11,
    "desc": "Mahi Mahi: a reef fish; best with rod tier 1+."
  },
  {
    "id": "fish5",
    "name": "Barracuda",
    "icon": "🐟",
    "habitat": "lagoon",
    "rarity": "common",
    "minRodTier": 1,
    "value": 13,
    "desc": "Barracuda: a lagoon fish; best with rod tier 1+."
  },
  {
    "id": "fish6",
    "name": "Grouper",
    "icon": "🐟",
    "habitat": "deep",
    "rarity": "common",
    "minRodTier": 1,
    "value": 15,
    "desc": "Grouper: a deep fish; best with rod tier 1+."
  },
  {
    "id": "fish7",
    "name": "Snapper",
    "icon": "🐟",
    "habitat": "river mouth",
    "rarity": "common",
    "minRodTier": 1,
    "value": 17,
    "desc": "Snapper: a river mouth fish; best with rod tier 1+."
  },
  {
    "id": "fish8",
    "name": "Mackerel",
    "icon": "🐟",
    "habitat": "reef",
    "rarity": "common",
    "minRodTier": 1,
    "value": 19,
    "desc": "Mackerel: a reef fish; best with rod tier 1+."
  },
  {
    "id": "fish9",
    "name": "Sardine",
    "icon": "🐟",
    "habitat": "lagoon",
    "rarity": "common",
    "minRodTier": 2,
    "value": 21,
    "desc": "Sardine: a lagoon fish; best with rod tier 2+."
  },
  {
    "id": "fish10",
    "name": "Anchovy",
    "icon": "🐟",
    "habitat": "deep",
    "rarity": "common",
    "minRodTier": 2,
    "value": 23,
    "desc": "Anchovy: a deep fish; best with rod tier 2+."
  },
  {
    "id": "fish11",
    "name": "Flying Fish",
    "icon": "🪽",
    "habitat": "river mouth",
    "rarity": "uncommon",
    "minRodTier": 2,
    "value": 25,
    "desc": "Flying Fish: a river mouth fish; best with rod tier 2+."
  },
  {
    "id": "fish12",
    "name": "Moonfish",
    "icon": "🌙",
    "habitat": "reef",
    "rarity": "uncommon",
    "minRodTier": 2,
    "value": 27,
    "desc": "Moonfish: a reef fish; best with rod tier 2+."
  },
  {
    "id": "fish13",
    "name": "Lionfish",
    "icon": "🦁",
    "habitat": "lagoon",
    "rarity": "uncommon",
    "minRodTier": 2,
    "value": 29,
    "desc": "Lionfish: a lagoon fish; best with rod tier 2+."
  },
  {
    "id": "fish14",
    "name": "Pufferfish",
    "icon": "🐡",
    "habitat": "deep",
    "rarity": "uncommon",
    "minRodTier": 2,
    "value": 31,
    "desc": "Pufferfish: a deep fish; best with rod tier 2+."
  },
  {
    "id": "fish15",
    "name": "Seahorse",
    "icon": "🐴",
    "habitat": "river mouth",
    "rarity": "uncommon",
    "minRodTier": 2,
    "value": 33,
    "desc": "Seahorse: a river mouth fish; best with rod tier 2+."
  },
  {
    "id": "fish16",
    "name": "Moray Eel",
    "icon": "🐍",
    "habitat": "reef",
    "rarity": "uncommon",
    "minRodTier": 2,
    "value": 35,
    "desc": "Moray Eel: a reef fish; best with rod tier 2+."
  },
  {
    "id": "fish17",
    "name": "Stingray",
    "icon": "🪽",
    "habitat": "lagoon",
    "rarity": "uncommon",
    "minRodTier": 2,
    "value": 37,
    "desc": "Stingray: a lagoon fish; best with rod tier 2+."
  },
  {
    "id": "fish18",
    "name": "Reef Shark",
    "icon": "🦈",
    "habitat": "deep",
    "rarity": "uncommon",
    "minRodTier": 3,
    "value": 39,
    "desc": "Reef Shark: a deep fish; best with rod tier 3+."
  },
  {
    "id": "fish19",
    "name": "Hammerhead",
    "icon": "🦈",
    "habitat": "river mouth",
    "rarity": "uncommon",
    "minRodTier": 3,
    "value": 41,
    "desc": "Hammerhead: a river mouth fish; best with rod tier 3+."
  },
  {
    "id": "fish20",
    "name": "Swordfish",
    "icon": "⚔️",
    "habitat": "reef",
    "rarity": "uncommon",
    "minRodTier": 3,
    "value": 43,
    "desc": "Swordfish: a reef fish; best with rod tier 3+."
  },
  {
    "id": "fish21",
    "name": "Marlin",
    "icon": "🐟",
    "habitat": "lagoon",
    "rarity": "uncommon",
    "minRodTier": 3,
    "value": 45,
    "desc": "Marlin: a lagoon fish; best with rod tier 3+."
  },
  {
    "id": "fish22",
    "name": "Bonito",
    "icon": "🐟",
    "habitat": "deep",
    "rarity": "rare",
    "minRodTier": 3,
    "value": 47,
    "desc": "Bonito: a deep fish; best with rod tier 3+."
  },
  {
    "id": "fish23",
    "name": "Trevally",
    "icon": "🐟",
    "habitat": "river mouth",
    "rarity": "rare",
    "minRodTier": 3,
    "value": 49,
    "desc": "Trevally: a river mouth fish; best with rod tier 3+."
  },
  {
    "id": "fish24",
    "name": "Mullet",
    "icon": "🐟",
    "habitat": "reef",
    "rarity": "rare",
    "minRodTier": 3,
    "value": 51,
    "desc": "Mullet: a reef fish; best with rod tier 3+."
  },
  {
    "id": "fish25",
    "name": "Garfish",
    "icon": "🐟",
    "habitat": "lagoon",
    "rarity": "rare",
    "minRodTier": 3,
    "value": 53,
    "desc": "Garfish: a lagoon fish; best with rod tier 3+."
  },
  {
    "id": "fish26",
    "name": "Wrasse",
    "icon": "🐠",
    "habitat": "deep",
    "rarity": "rare",
    "minRodTier": 3,
    "value": 55,
    "desc": "Wrasse: a deep fish; best with rod tier 3+."
  },
  {
    "id": "fish27",
    "name": "Angelfish",
    "icon": "👼",
    "habitat": "river mouth",
    "rarity": "rare",
    "minRodTier": 4,
    "value": 57,
    "desc": "Angelfish: a river mouth fish; best with rod tier 4+."
  },
  {
    "id": "fish28",
    "name": "Butterflyfish",
    "icon": "🦋",
    "habitat": "reef",
    "rarity": "rare",
    "minRodTier": 4,
    "value": 59,
    "desc": "Butterflyfish: a reef fish; best with rod tier 4+."
  },
  {
    "id": "fish29",
    "name": "Surgeonfish",
    "icon": "🐟",
    "habitat": "lagoon",
    "rarity": "rare",
    "minRodTier": 4,
    "value": 61,
    "desc": "Surgeonfish: a lagoon fish; best with rod tier 4+."
  },
  {
    "id": "fish30",
    "name": "Triggerfish",
    "icon": "🐠",
    "habitat": "deep",
    "rarity": "rare",
    "minRodTier": 4,
    "value": 63,
    "desc": "Triggerfish: a deep fish; best with rod tier 4+."
  },
  {
    "id": "fish31",
    "name": "Boxfish",
    "icon": "📦",
    "habitat": "river mouth",
    "rarity": "rare",
    "minRodTier": 4,
    "value": 65,
    "desc": "Boxfish: a river mouth fish; best with rod tier 4+."
  },
  {
    "id": "fish32",
    "name": "Needlefish",
    "icon": "🪡",
    "habitat": "reef",
    "rarity": "rare",
    "minRodTier": 4,
    "value": 67,
    "desc": "Needlefish: a reef fish; best with rod tier 4+."
  },
  {
    "id": "fish33",
    "name": "Halfbeak",
    "icon": "🐟",
    "habitat": "lagoon",
    "rarity": "legendary",
    "minRodTier": 4,
    "value": 69,
    "desc": "Halfbeak: a lagoon fish; best with rod tier 4+."
  },
  {
    "id": "fish34",
    "name": "Goatfish",
    "icon": "🐐",
    "habitat": "deep",
    "rarity": "legendary",
    "minRodTier": 4,
    "value": 71,
    "desc": "Goatfish: a deep fish; best with rod tier 4+."
  },
  {
    "id": "fish35",
    "name": "Emperor Fish",
    "icon": "👑",
    "habitat": "river mouth",
    "rarity": "legendary",
    "minRodTier": 4,
    "value": 73,
    "desc": "Emperor Fish: a river mouth fish; best with rod tier 4+."
  },
  {
    "id": "fish36",
    "name": "Jobfish",
    "icon": "🐟",
    "habitat": "reef",
    "rarity": "legendary",
    "minRodTier": 5,
    "value": 75,
    "desc": "Jobfish: a reef fish; best with rod tier 5+."
  },
  {
    "id": "fish37",
    "name": "Rainbow Runner",
    "icon": "🌈",
    "habitat": "lagoon",
    "rarity": "legendary",
    "minRodTier": 5,
    "value": 77,
    "desc": "Rainbow Runner: a lagoon fish; best with rod tier 5+."
  },
  {
    "id": "fish38",
    "name": "Dolphinfish",
    "icon": "🐬",
    "habitat": "deep",
    "rarity": "legendary",
    "minRodTier": 5,
    "value": 79,
    "desc": "Dolphinfish: a deep fish; best with rod tier 5+."
  },
  {
    "id": "fish39",
    "name": "Opah",
    "icon": "☀️",
    "habitat": "river mouth",
    "rarity": "legendary",
    "minRodTier": 5,
    "value": 81,
    "desc": "Opah: a river mouth fish; best with rod tier 5+."
  }
];
var DIARY = [
  {
    "id": "diary0",
    "day": 1,
    "text": "Day 1: The sea took the boat but left me the island. Fair trade, for now."
  },
  {
    "id": "diary1",
    "day": 2,
    "text": "Day 2: Coconut water tastes like survival and sunscreen."
  },
  {
    "id": "diary2",
    "day": 3,
    "text": "Day 3: Built a lean-to. The palms applauded, or that was wind."
  },
  {
    "id": "diary3",
    "day": 4,
    "text": "Day 4: A crab stole my dinner. We have declared a truce."
  },
  {
    "id": "diary4",
    "day": 5,
    "text": "Day 5: The stars here have no light pollution and no mercy."
  },
  {
    "id": "diary5",
    "day": 6,
    "text": "Day 6: Rain in the collector, fish on the fire. Almost civilised."
  },
  {
    "id": "diary6",
    "day": 7,
    "text": "Day 7: I named the volcano Mount Grumble. It has not objected."
  },
  {
    "id": "diary7",
    "day": 8,
    "text": "Day 8: Monkey negotiations continue. They want the shiny shell."
  },
  {
    "id": "diary8",
    "day": 9,
    "text": "Day 9: Smoke from the beacon curls like a question mark."
  },
  {
    "id": "diary9",
    "day": 10,
    "text": "Day 10: Found old ruins. Someone else was lost here, long ago."
  },
  {
    "id": "diary10",
    "day": 11,
    "text": "Day 11: The ship's cat arrived and immediately took my bed."
  },
  {
    "id": "diary11",
    "day": 12,
    "text": "Day 12: Pearl in an oyster. The lagoon pays its debts sometimes."
  },
  {
    "id": "diary12",
    "day": 13,
    "text": "Day 13: Storm night. The hut held. I held the hut."
  },
  {
    "id": "diary13",
    "day": 14,
    "text": "Day 14: Garden sprouts! Green flags of hope."
  },
  {
    "id": "diary14",
    "day": 15,
    "text": "Day 15: A sail on the horizon. It did not turn. Tomorrow, bigger fire."
  },
  {
    "id": "diary15",
    "day": 16,
    "text": "Day 16: Iron tools change everything. The island feels smaller."
  },
  {
    "id": "diary16",
    "day": 17,
    "text": "Day 17: Hot spring at dusk, muscles unknotting, sky turning violet."
  },
  {
    "id": "diary17",
    "day": 18,
    "text": "Day 18: Charted the whole coast. My island, my map, my rules."
  },
  {
    "id": "diary18",
    "day": 19,
    "text": "Day 19: SOS stones white in the sun. From the air, unmissable."
  },
  {
    "id": "diary19",
    "day": 20,
    "text": "Day 20: Whatever happens, I was here, and I endured."
  }
];
var ISLAND_NAMES = [
  "Whisky Isle",
  "Lantern Cay",
  "Coconut Crown",
  "Driftwood Atoll",
  "Pearl Lagoon Isle",
  "Mount Grumble Isle",
  "Shellsong Island",
  "Turtle Moon Cay",
  "Amber Reef Isle",
  "Palmshadow Island",
  "Coral Gate Atoll",
  "Raincollector Isle",
  "Beacon Rock",
  "Hermit Pine Isle",
  "Golden Hour Cay",
  "Saltwind Island",
  "Jade River Isle",
  "Starfall Atoll",
  "Cat's Paw Cay",
  "Rescue Bay Isle"
];

  WBP.CastawayLore = { FISH_SPECIES: FISH_SPECIES, DIARY: DIARY, ISLAND_NAMES: ISLAND_NAMES };
})(typeof window !== "undefined" ? window : globalThis);

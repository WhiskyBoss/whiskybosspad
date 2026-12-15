/* WhiskyBossPad gamesd — Castaway data tables. Copyright © WhiskyBoss, All Rights Reserved. Original content, zero dependencies. */

(function (root) {
  "use strict";
  var WBP = root.WBP || (root.WBP = {});
var TILES = [
  {
    "id": "deepWater",
    "name": "Deep Water",
    "icon": "🌊",
    "color": "#14507e",
    "walkable": false,
    "swimmable": true,
    "harvest": null,
    "moveCost": 99,
    "danger": 0,
    "desc": "Deep Water: impassable, swimmable."
  },
  {
    "id": "shallow",
    "name": "Shallows",
    "icon": "💧",
    "color": "#3d9db8",
    "walkable": true,
    "swimmable": true,
    "harvest": "rawFish",
    "moveCost": 1.0,
    "danger": 0,
    "desc": "Shallows: walkable, swimmable; harvest rawFish here."
  },
  {
    "id": "reef",
    "name": "Coral Reef",
    "icon": "🪸",
    "color": "#e0789a",
    "walkable": true,
    "swimmable": true,
    "harvest": "coral",
    "moveCost": 1.0,
    "danger": 3,
    "desc": "Coral Reef: walkable, swimmable; harvest coral here."
  },
  {
    "id": "sand",
    "name": "Beach Sand",
    "icon": "🏖️",
    "color": "#ecd28f",
    "walkable": true,
    "swimmable": false,
    "harvest": "shell",
    "moveCost": 1.0,
    "danger": 0,
    "desc": "Beach Sand: walkable; harvest shell here."
  },
  {
    "id": "grass",
    "name": "Grassland",
    "icon": "🌱",
    "color": "#69a84f",
    "walkable": true,
    "swimmable": false,
    "harvest": "fiber",
    "moveCost": 1.0,
    "danger": 0,
    "desc": "Grassland: walkable; harvest fiber here."
  },
  {
    "id": "jungle",
    "name": "Jungle",
    "icon": "🌴",
    "color": "#2e7d46",
    "walkable": true,
    "swimmable": false,
    "harvest": "wood",
    "moveCost": 1.0,
    "danger": 1,
    "desc": "Jungle: walkable; harvest wood here."
  },
  {
    "id": "palmGrove",
    "name": "Palm Grove",
    "icon": "🥥",
    "color": "#4da35e",
    "walkable": true,
    "swimmable": false,
    "harvest": "coconut",
    "moveCost": 1.0,
    "danger": 0,
    "desc": "Palm Grove: walkable; harvest coconut here."
  },
  {
    "id": "bambooGrove",
    "name": "Bamboo Grove",
    "icon": "🎋",
    "color": "#7ab648",
    "walkable": true,
    "swimmable": false,
    "harvest": "bamboo",
    "moveCost": 1.0,
    "danger": 0,
    "desc": "Bamboo Grove: walkable; harvest bamboo here."
  },
  {
    "id": "rock",
    "name": "Rocky Outcrop",
    "icon": "🪨",
    "color": "#8b8b93",
    "walkable": true,
    "swimmable": false,
    "harvest": "stone",
    "moveCost": 1.0,
    "danger": 0,
    "desc": "Rocky Outcrop: walkable; harvest stone here."
  },
  {
    "id": "cliff",
    "name": "Cliff",
    "icon": "⛰️",
    "color": "#6f6f78",
    "walkable": false,
    "swimmable": false,
    "harvest": "flint",
    "moveCost": 99,
    "danger": 1,
    "desc": "Cliff: impassable; harvest flint here."
  },
  {
    "id": "cave",
    "name": "Cave Mouth",
    "icon": "🕳️",
    "color": "#3a3a42",
    "walkable": true,
    "swimmable": false,
    "harvest": "crystal",
    "moveCost": 1.0,
    "danger": 0,
    "desc": "Cave Mouth: walkable; harvest crystal here."
  },
  {
    "id": "river",
    "name": "River",
    "icon": "🏞️",
    "color": "#4aa3c7",
    "walkable": true,
    "swimmable": true,
    "harvest": "freshWater",
    "moveCost": 1.0,
    "danger": 0,
    "desc": "River: walkable, swimmable; harvest freshWater here."
  },
  {
    "id": "lake",
    "name": "Lagoon Lake",
    "icon": "🩵",
    "color": "#57b6c9",
    "walkable": true,
    "swimmable": true,
    "harvest": "rawFish",
    "moveCost": 1.0,
    "danger": 0,
    "desc": "Lagoon Lake: walkable, swimmable; harvest rawFish here."
  },
  {
    "id": "swamp",
    "name": "Mangrove Swamp",
    "icon": "🌿",
    "color": "#4d7a52",
    "walkable": true,
    "swimmable": true,
    "harvest": "clay",
    "moveCost": 1.0,
    "danger": 3,
    "desc": "Mangrove Swamp: walkable, swimmable; harvest clay here."
  },
  {
    "id": "volcano",
    "name": "Volcanic Slope",
    "icon": "🌋",
    "color": "#5a4038",
    "walkable": true,
    "swimmable": false,
    "harvest": "obsidianShard",
    "moveCost": 1.0,
    "danger": 3,
    "desc": "Volcanic Slope: walkable; harvest obsidianShard here."
  },
  {
    "id": "hotSpring",
    "name": "Hot Spring",
    "icon": "♨️",
    "color": "#c96f4a",
    "walkable": true,
    "swimmable": true,
    "harvest": "sulfur",
    "moveCost": 1.0,
    "danger": 0,
    "desc": "Hot Spring: walkable, swimmable; harvest sulfur here."
  },
  {
    "id": "meadow",
    "name": "Flower Meadow",
    "icon": "🌼",
    "color": "#8fbf5a",
    "walkable": true,
    "swimmable": false,
    "harvest": "honeycomb",
    "moveCost": 1.0,
    "danger": 0,
    "desc": "Flower Meadow: walkable; harvest honeycomb here."
  },
  {
    "id": "ruins",
    "name": "Old Ruins",
    "icon": "🏛️",
    "color": "#b0a58c",
    "walkable": true,
    "swimmable": false,
    "harvest": "amber",
    "moveCost": 1.0,
    "danger": 0,
    "desc": "Old Ruins: walkable; harvest amber here."
  }
];
var ITEMS = [
  {
    "id": "wood",
    "name": "Wood Log",
    "icon": "🪵",
    "category": "resource",
    "desc": "Felled timber, the backbone of every shelter.",
    "weight": 2.0,
    "value": 2,
    "stack": 99,
    "rarity": "common",
    "tags": [
      "resource",
      "common",
      "material"
    ],
    "source": "Harvested or gathered on the island",
    "usedIn": [
      "Saw Planks",
      "Burn Charcoal",
      "Carve Longbow",
      "Polish Signal Mirror"
    ],
    "storage": "Keep dry in a storage chest",
    "flavor": "A castaway's wood log: Felled timber, the backbone of every shelter.",
    "combinesWith": [
      "Animal Hide",
      "Gold Nugget",
      "Stone Knife"
    ],
    "season": "all year",
    "rarityNote": "Common on this island; value 2 shells.",
    "craftingRole": "ingredient"
  },
  {
    "id": "stick",
    "name": "Stick",
    "icon": "🥢",
    "category": "resource",
    "desc": "Straight branch for handles, arrows and kindling.",
    "weight": 0.2,
    "value": 1,
    "stack": 99,
    "rarity": "common",
    "tags": [
      "resource",
      "common",
      "material"
    ],
    "source": "Harvested or gathered on the island",
    "usedIn": [
      "Grill Fish",
      "Make Torch",
      "Weave Backpack",
      "Build Lantern"
    ],
    "storage": "Keep dry in a storage chest",
    "flavor": "A castaway's stick: Straight branch for handles, arrows and kindling.",
    "combinesWith": [
      "Feather",
      "Silver Ore",
      "Flint Knife"
    ],
    "season": "wet season",
    "rarityNote": "Common on this island; value 1 shells.",
    "craftingRole": "ingredient"
  },
  {
    "id": "fiber",
    "name": "Plant Fiber",
    "icon": "🌿",
    "category": "resource",
    "desc": "Tough strands twisted into cordage.",
    "weight": 0.1,
    "value": 1,
    "stack": 99,
    "rarity": "common",
    "tags": [
      "resource",
      "common",
      "material"
    ],
    "source": "Harvested or gathered on the island",
    "usedIn": [
      "Braid Rope",
      "Weave Bandage",
      "Crush Poultice",
      "Steep Herb Tea"
    ],
    "storage": "Keep dry in a storage chest",
    "flavor": "A castaway's plant fiber: Tough strands twisted into cordage.",
    "combinesWith": [
      "Tree Resin",
      "Flax Linen",
      "Bone Knife"
    ],
    "season": "dry season",
    "rarityNote": "Common on this island; value 1 shells.",
    "craftingRole": "ingredient"
  },
  {
    "id": "vine",
    "name": "Vine",
    "icon": "🪢",
    "category": "resource",
    "desc": "Flexible creeper, strong when braided.",
    "weight": 0.3,
    "value": 2,
    "stack": 99,
    "rarity": "common",
    "tags": [
      "resource",
      "common",
      "material"
    ],
    "source": "Harvested or gathered on the island",
    "usedIn": [],
    "storage": "Keep dry in a storage chest",
    "flavor": "A castaway's vine: Flexible creeper, strong when braided.",
    "combinesWith": [
      "Charcoal",
      "Rope",
      "Copper Knife"
    ],
    "season": "fruit season",
    "rarityNote": "Common on this island; value 2 shells.",
    "craftingRole": "raw material"
  },
  {
    "id": "stone",
    "name": "Stone",
    "icon": "🪨",
    "category": "resource",
    "desc": "Beach-worn rock for tools and hearths.",
    "weight": 1.0,
    "value": 1,
    "stack": 99,
    "rarity": "common",
    "tags": [
      "resource",
      "common",
      "material"
    ],
    "source": "Harvested or gathered on the island",
    "usedIn": [
      "Knapp Stone Axe",
      "Knapp Stone Pickaxe",
      "Knapp Stone Knife",
      "Knapp Stone Spear"
    ],
    "storage": "Keep dry in a storage chest",
    "flavor": "A castaway's stone: Beach-worn rock for tools and hearths.",
    "combinesWith": [
      "Ash",
      "Iron Nail",
      "Bronze Knife"
    ],
    "season": "all year",
    "rarityNote": "Common on this island; value 1 shells.",
    "craftingRole": "ingredient"
  },
  {
    "id": "flint",
    "name": "Flint Shard",
    "icon": "◼️",
    "category": "resource",
    "desc": "Knaps to a razor edge and sparks fire.",
    "weight": 0.3,
    "value": 3,
    "stack": 99,
    "rarity": "common",
    "tags": [
      "resource",
      "common",
      "material"
    ],
    "source": "Harvested or gathered on the island",
    "usedIn": [
      "Fletch Arrows",
      "Knapp Flint Axe",
      "Knapp Flint Pickaxe",
      "Knapp Flint Knife"
    ],
    "storage": "Keep dry in a storage chest",
    "flavor": "A castaway's flint shard: Knaps to a razor edge and sparks fire.",
    "combinesWith": [
      "Copper Ore",
      "Wooden Plank",
      "Iron Knife"
    ],
    "season": "wet season",
    "rarityNote": "Common on this island; value 3 shells.",
    "craftingRole": "ingredient"
  },
  {
    "id": "clay",
    "name": "Clay",
    "icon": "🧱",
    "category": "resource",
    "desc": "Riverbank clay for pots and bricks.",
    "weight": 1.2,
    "value": 2,
    "stack": 99,
    "rarity": "common",
    "tags": [
      "resource",
      "common",
      "material"
    ],
    "source": "Harvested or gathered on the island",
    "usedIn": [
      "Fire Bricks"
    ],
    "storage": "Keep dry in a storage chest",
    "flavor": "A castaway's clay: Riverbank clay for pots and bricks.",
    "combinesWith": [
      "Tin Ore",
      "Fired Brick",
      "Steel Knife"
    ],
    "season": "dry season",
    "rarityNote": "Common on this island; value 2 shells.",
    "craftingRole": "ingredient"
  },
  {
    "id": "sand",
    "name": "Sand",
    "icon": "⏳",
    "category": "resource",
    "desc": "Clean beach sand; melt it for glass.",
    "weight": 0.8,
    "value": 1,
    "stack": 99,
    "rarity": "common",
    "tags": [
      "resource",
      "common",
      "material"
    ],
    "source": "Harvested or gathered on the island",
    "usedIn": [
      "Fire Bricks",
      "Blow Glass"
    ],
    "storage": "Keep dry in a storage chest",
    "flavor": "A castaway's sand: Clean beach sand; melt it for glass.",
    "combinesWith": [
      "Iron Ore",
      "Glass Pane",
      "Obsidian Knife"
    ],
    "season": "fruit season",
    "rarityNote": "Common on this island; value 1 shells.",
    "craftingRole": "ingredient"
  },
  {
    "id": "shell",
    "name": "Shell",
    "icon": "🐚",
    "category": "resource",
    "desc": "Iridescent shell, currency of the shore.",
    "weight": 0.1,
    "value": 4,
    "stack": 99,
    "rarity": "common",
    "tags": [
      "resource",
      "common",
      "material"
    ],
    "source": "Harvested or gathered on the island",
    "usedIn": [
      "Build Compass",
      "Knot Fishing Net",
      "Polish Signal Mirror",
      "String Shell Amulet"
    ],
    "storage": "Keep dry in a storage chest",
    "flavor": "A castaway's shell: Iridescent shell, currency of the shore.",
    "combinesWith": [
      "Obsidian Shard",
      "Leather",
      "Stone Spear"
    ],
    "season": "all year",
    "rarityNote": "Common on this island; value 4 shells.",
    "craftingRole": "ingredient"
  },
  {
    "id": "pearl",
    "name": "Pearl",
    "icon": "🦪",
    "category": "resource",
    "desc": "A lagoon pearl, flawless and round.",
    "weight": 0.05,
    "value": 60,
    "stack": 99,
    "rarity": "rare",
    "tags": [
      "resource",
      "rare",
      "material"
    ],
    "source": "Harvested or gathered on the island",
    "usedIn": [
      "String Shell Amulet"
    ],
    "storage": "Keep dry in a storage chest",
    "flavor": "A castaway's pearl: A lagoon pearl, flawless and round.",
    "combinesWith": [
      "Quartz Crystal",
      "Bark Paper",
      "Flint Spear"
    ],
    "season": "wet season",
    "rarityNote": "Rare on this island; value 60 shells.",
    "craftingRole": "ingredient"
  },
  {
    "id": "bone",
    "name": "Bone",
    "icon": "🦴",
    "category": "resource",
    "desc": "Sun-bleached bone, carves beautifully.",
    "weight": 0.4,
    "value": 3,
    "stack": 99,
    "rarity": "common",
    "tags": [
      "resource",
      "common",
      "material"
    ],
    "source": "Harvested or gathered on the island",
    "usedIn": [
      "Knapp Bone Axe",
      "Knapp Bone Pickaxe",
      "Knapp Bone Knife",
      "Knapp Bone Spear"
    ],
    "storage": "Keep dry in a storage chest",
    "flavor": "A castaway's bone: Sun-bleached bone, carves beautifully.",
    "combinesWith": [
      "Sulfur",
      "Squid Ink",
      "Bone Spear"
    ],
    "season": "dry season",
    "rarityNote": "Common on this island; value 3 shells.",
    "craftingRole": "ingredient"
  },
  {
    "id": "hide",
    "name": "Animal Hide",
    "icon": "🧥",
    "category": "resource",
    "desc": "Cured hide for clothing and sails.",
    "weight": 1.5,
    "value": 8,
    "stack": 99,
    "rarity": "common",
    "tags": [
      "resource",
      "common",
      "material"
    ],
    "source": "Harvested or gathered on the island",
    "usedIn": [
      "Tan Leather",
      "Stretch Signal Drum"
    ],
    "storage": "Keep dry in a storage chest",
    "flavor": "A castaway's animal hide: Cured hide for clothing and sails.",
    "combinesWith": [
      "Sea Salt",
      "Black Powder",
      "Copper Spear"
    ],
    "season": "fruit season",
    "rarityNote": "Common on this island; value 8 shells.",
    "craftingRole": "ingredient"
  },
  {
    "id": "feather",
    "name": "Feather",
    "icon": "🪶",
    "category": "resource",
    "desc": "Light, waterproof, perfect fletching.",
    "weight": 0.02,
    "value": 2,
    "stack": 99,
    "rarity": "common",
    "tags": [
      "resource",
      "common",
      "material"
    ],
    "source": "Harvested or gathered on the island",
    "usedIn": [
      "Fletch Arrows"
    ],
    "storage": "Keep dry in a storage chest",
    "flavor": "A castaway's feather: Light, waterproof, perfect fletching.",
    "combinesWith": [
      "Coconut Husk",
      "Fish Oil",
      "Bronze Spear"
    ],
    "season": "all year",
    "rarityNote": "Common on this island; value 2 shells.",
    "craftingRole": "ingredient"
  },
  {
    "id": "resin",
    "name": "Tree Resin",
    "icon": "🍯",
    "category": "resource",
    "desc": "Sticky amber sap; glue and torch fuel.",
    "weight": 0.2,
    "value": 5,
    "stack": 99,
    "rarity": "common",
    "tags": [
      "resource",
      "common",
      "material"
    ],
    "source": "Harvested or gathered on the island",
    "usedIn": [
      "Distil Tar",
      "Make Torch",
      "Layer Rain Cape",
      "Sew Waterskin"
    ],
    "storage": "Keep dry in a storage chest",
    "flavor": "A castaway's tree resin: Sticky amber sap; glue and torch fuel.",
    "combinesWith": [
      "Bamboo Pole",
      "Ash Soap",
      "Iron Spear"
    ],
    "season": "wet season",
    "rarityNote": "Common on this island; value 5 shells.",
    "craftingRole": "ingredient"
  },
  {
    "id": "charcoal",
    "name": "Charcoal",
    "icon": "⚫",
    "category": "resource",
    "desc": "Slow-burned wood, hot and clean fuel.",
    "weight": 0.3,
    "value": 3,
    "stack": 99,
    "rarity": "common",
    "tags": [
      "resource",
      "common",
      "material"
    ],
    "source": "Harvested or gathered on the island",
    "usedIn": [
      "Smoke Fish",
      "Blow Glass",
      "Forge Nails",
      "Distil Tar"
    ],
    "storage": "Keep dry in a storage chest",
    "flavor": "A castaway's charcoal: Slow-burned wood, hot and clean fuel.",
    "combinesWith": [
      "Palm Leaf",
      "Fiber Bandage",
      "Steel Spear"
    ],
    "season": "dry season",
    "rarityNote": "Common on this island; value 3 shells.",
    "craftingRole": "ingredient"
  },
  {
    "id": "ash",
    "name": "Ash",
    "icon": "🌫️",
    "category": "resource",
    "desc": "Wood ash for soap, lye and fertilizer.",
    "weight": 0.2,
    "value": 1,
    "stack": 99,
    "rarity": "common",
    "tags": [
      "resource",
      "common",
      "material"
    ],
    "source": "Harvested or gathered on the island",
    "usedIn": [
      "Make Soap",
      "Blow Glass",
      "Tan Leather"
    ],
    "storage": "Keep dry in a storage chest",
    "flavor": "A castaway's ash: Wood ash for soap, lye and fertilizer.",
    "combinesWith": [
      "Seaweed",
      "Herb Poultice",
      "Obsidian Spear"
    ],
    "season": "fruit season",
    "rarityNote": "Common on this island; value 1 shells.",
    "craftingRole": "ingredient"
  },
  {
    "id": "copperOre",
    "name": "Copper Ore",
    "icon": "🟠",
    "category": "resource",
    "desc": "Green-stained rock rich in copper.",
    "weight": 1.4,
    "value": 10,
    "stack": 99,
    "rarity": "uncommon",
    "tags": [
      "resource",
      "uncommon",
      "material"
    ],
    "source": "Harvested or gathered on the island",
    "usedIn": [
      "Knapp Copper Axe",
      "Forge Bronze Axe",
      "Knapp Copper Pickaxe",
      "Forge Bronze Pickaxe"
    ],
    "storage": "Keep dry in a storage chest",
    "flavor": "A castaway's copper ore: Green-stained rock rich in copper.",
    "combinesWith": [
      "Coral Fragment",
      "Antidote Draught",
      "Stone Hammer"
    ],
    "season": "all year",
    "rarityNote": "Uncommon on this island; value 10 shells.",
    "craftingRole": "ingredient"
  },
  {
    "id": "tinOre",
    "name": "Tin Ore",
    "icon": "⚪",
    "category": "resource",
    "desc": "Heavy grey pebbles from the stream bed.",
    "weight": 1.2,
    "value": 10,
    "stack": 99,
    "rarity": "uncommon",
    "tags": [
      "resource",
      "uncommon",
      "material"
    ],
    "source": "Harvested or gathered on the island",
    "usedIn": [
      "Forge Bronze Axe",
      "Forge Bronze Pickaxe",
      "Forge Bronze Knife",
      "Forge Bronze Spear"
    ],
    "storage": "Keep dry in a storage chest",
    "flavor": "A castaway's tin ore: Heavy grey pebbles from the stream bed.",
    "combinesWith": [
      "Driftwood",
      "Island Tonic",
      "Flint Hammer"
    ],
    "season": "wet season",
    "rarityNote": "Uncommon on this island; value 10 shells.",
    "craftingRole": "ingredient"
  },
  {
    "id": "ironOre",
    "name": "Iron Ore",
    "icon": "🟥",
    "category": "resource",
    "desc": "Rust-red rock that smelts to iron.",
    "weight": 1.6,
    "value": 16,
    "stack": 99,
    "rarity": "uncommon",
    "tags": [
      "resource",
      "uncommon",
      "material"
    ],
    "source": "Harvested or gathered on the island",
    "usedIn": [
      "Forge Nails",
      "Forge Iron Axe",
      "Forge Steel Axe",
      "Forge Iron Pickaxe"
    ],
    "storage": "Keep dry in a storage chest",
    "flavor": "A castaway's iron ore: Rust-red rock that smelts to iron.",
    "combinesWith": [
      "Pine Tar",
      "Stone Axe",
      "Bone Hammer"
    ],
    "season": "dry season",
    "rarityNote": "Uncommon on this island; value 16 shells.",
    "craftingRole": "ingredient"
  },
  {
    "id": "obsidianShard",
    "name": "Obsidian Shard",
    "icon": "🖤",
    "category": "resource",
    "desc": "Volcanic glass, sharper than steel.",
    "weight": 0.3,
    "value": 25,
    "stack": 99,
    "rarity": "uncommon",
    "tags": [
      "resource",
      "uncommon",
      "material"
    ],
    "source": "Harvested or gathered on the island",
    "usedIn": [
      "Forge Obsidian Axe",
      "Forge Obsidian Pickaxe",
      "Forge Obsidian Knife",
      "Forge Obsidian Spear"
    ],
    "storage": "Keep dry in a storage chest",
    "flavor": "A castaway's obsidian shard: Volcanic glass, sharper than steel.",
    "combinesWith": [
      "Beeswax",
      "Flint Axe",
      "Copper Hammer"
    ],
    "season": "fruit season",
    "rarityNote": "Uncommon on this island; value 25 shells.",
    "craftingRole": "ingredient"
  },
  {
    "id": "crystal",
    "name": "Quartz Crystal",
    "icon": "💎",
    "category": "resource",
    "desc": "Clear crystal that catches dawn light.",
    "weight": 0.2,
    "value": 30,
    "stack": 99,
    "rarity": "rare",
    "tags": [
      "resource",
      "rare",
      "material"
    ],
    "source": "Harvested or gathered on the island",
    "usedIn": [
      "Grind Spyglass",
      "Polish Signal Mirror"
    ],
    "storage": "Keep dry in a storage chest",
    "flavor": "A castaway's quartz crystal: Clear crystal that catches dawn light.",
    "combinesWith": [
      "Honeycomb",
      "Bone Axe",
      "Bronze Hammer"
    ],
    "season": "all year",
    "rarityNote": "Rare on this island; value 30 shells.",
    "craftingRole": "ingredient"
  },
  {
    "id": "sulfur",
    "name": "Sulfur",
    "icon": "🟡",
    "category": "resource",
    "desc": "Yellow crust near the hot spring.",
    "weight": 0.4,
    "value": 12,
    "stack": 99,
    "rarity": "uncommon",
    "tags": [
      "resource",
      "uncommon",
      "material"
    ],
    "source": "Harvested or gathered on the island",
    "usedIn": [
      "Mix Black Powder",
      "Pack Signal Flare"
    ],
    "storage": "Keep dry in a storage chest",
    "flavor": "A castaway's sulfur: Yellow crust near the hot spring.",
    "combinesWith": [
      "Bird Egg",
      "Copper Axe",
      "Iron Hammer"
    ],
    "season": "wet season",
    "rarityNote": "Uncommon on this island; value 12 shells.",
    "craftingRole": "ingredient"
  },
  {
    "id": "salt",
    "name": "Sea Salt",
    "icon": "🧂",
    "category": "resource",
    "desc": "Evaporated from rock pools.",
    "weight": 0.2,
    "value": 4,
    "stack": 99,
    "rarity": "common",
    "tags": [
      "resource",
      "common",
      "material"
    ],
    "source": "Harvested or gathered on the island",
    "usedIn": [
      "Pickle Fish",
      "Dry Meat",
      "Bake Flatbread",
      "Toast Nut Mix"
    ],
    "storage": "Keep dry in a storage chest",
    "flavor": "A castaway's sea salt: Evaporated from rock pools.",
    "combinesWith": [
      "Guano",
      "Bronze Axe",
      "Steel Hammer"
    ],
    "season": "dry season",
    "rarityNote": "Common on this island; value 4 shells.",
    "craftingRole": "ingredient"
  },
  {
    "id": "coconutHusk",
    "name": "Coconut Husk",
    "icon": "🥥",
    "category": "resource",
    "desc": "Fibrous husk, burns slow and smoky.",
    "weight": 0.4,
    "value": 1,
    "stack": 99,
    "rarity": "common",
    "tags": [
      "resource",
      "common",
      "material"
    ],
    "source": "Harvested or gathered on the island",
    "usedIn": [
      "Toast Nut Mix"
    ],
    "storage": "Keep dry in a storage chest",
    "flavor": "A castaway's coconut husk: Fibrous husk, burns slow and smoky.",
    "combinesWith": [
      "Magnetite",
      "Iron Axe",
      "Obsidian Hammer"
    ],
    "season": "fruit season",
    "rarityNote": "Common on this island; value 1 shells.",
    "craftingRole": "ingredient"
  },
  {
    "id": "bamboo",
    "name": "Bamboo Pole",
    "icon": "🎋",
    "category": "resource",
    "desc": "Hollow, strong, endlessly useful.",
    "weight": 0.8,
    "value": 3,
    "stack": 99,
    "rarity": "common",
    "tags": [
      "resource",
      "common",
      "material"
    ],
    "source": "Harvested or gathered on the island",
    "usedIn": [
      "Build Compass",
      "Grind Spyglass",
      "Pack Signal Flare",
      "Build Signal Kite"
    ],
    "storage": "Keep dry in a storage chest",
    "flavor": "A castaway's bamboo pole: Hollow, strong, endlessly useful.",
    "combinesWith": [
      "Amber",
      "Steel Axe",
      "Stone Shovel"
    ],
    "season": "all year",
    "rarityNote": "Common on this island; value 3 shells.",
    "craftingRole": "ingredient"
  },
  {
    "id": "palmLeaf",
    "name": "Palm Leaf",
    "icon": "🌴",
    "category": "resource",
    "desc": "Thatching, baskets and rain capes.",
    "weight": 0.2,
    "value": 1,
    "stack": 99,
    "rarity": "common",
    "tags": [
      "resource",
      "common",
      "material"
    ],
    "source": "Harvested or gathered on the island",
    "usedIn": [
      "Toss Palm Salad",
      "Pound Bark Paper",
      "Weave Leaf Hat",
      "Weave Straw Hat"
    ],
    "storage": "Keep dry in a storage chest",
    "flavor": "A castaway's palm leaf: Thatching, baskets and rain capes.",
    "combinesWith": [
      "Jade Pebble",
      "Obsidian Axe",
      "Flint Shovel"
    ],
    "season": "wet season",
    "rarityNote": "Common on this island; value 1 shells.",
    "craftingRole": "ingredient"
  },
  {
    "id": "seaweed",
    "name": "Seaweed",
    "icon": "🌊",
    "category": "resource",
    "desc": "Mineral-rich fronds from the reef.",
    "weight": 0.3,
    "value": 2,
    "stack": 99,
    "rarity": "common",
    "tags": [
      "resource",
      "common",
      "material"
    ],
    "source": "Harvested or gathered on the island",
    "usedIn": [
      "Cook Fish Soup",
      "Dry Seaweed"
    ],
    "storage": "Keep dry in a storage chest",
    "flavor": "A castaway's seaweed: Mineral-rich fronds from the reef.",
    "combinesWith": [
      "Gold Nugget",
      "Stone Pickaxe",
      "Bone Shovel"
    ],
    "season": "dry season",
    "rarityNote": "Common on this island; value 2 shells.",
    "craftingRole": "ingredient"
  },
  {
    "id": "coral",
    "name": "Coral Fragment",
    "icon": "🪸",
    "category": "resource",
    "desc": "Pink branching coral from the shallows.",
    "weight": 0.4,
    "value": 9,
    "stack": 99,
    "rarity": "common",
    "tags": [
      "resource",
      "common",
      "material"
    ],
    "source": "Harvested or gathered on the island",
    "usedIn": [],
    "storage": "Keep dry in a storage chest",
    "flavor": "A castaway's coral fragment: Pink branching coral from the shallows.",
    "combinesWith": [
      "Silver Ore",
      "Flint Pickaxe",
      "Copper Shovel"
    ],
    "season": "fruit season",
    "rarityNote": "Common on this island; value 9 shells.",
    "craftingRole": "raw material"
  },
  {
    "id": "driftwood",
    "name": "Driftwood",
    "icon": "🪵",
    "category": "resource",
    "desc": "Salt-cured wood, already seasoned.",
    "weight": 1.2,
    "value": 3,
    "stack": 99,
    "rarity": "common",
    "tags": [
      "resource",
      "common",
      "material"
    ],
    "source": "Harvested or gathered on the island",
    "usedIn": [],
    "storage": "Keep dry in a storage chest",
    "flavor": "A castaway's driftwood: Salt-cured wood, already seasoned.",
    "combinesWith": [
      "Flax Linen",
      "Bone Pickaxe",
      "Bronze Shovel"
    ],
    "season": "all year",
    "rarityNote": "Common on this island; value 3 shells.",
    "craftingRole": "raw material"
  },
  {
    "id": "tar",
    "name": "Pine Tar",
    "icon": "🛢️",
    "category": "resource",
    "desc": "Waterproofs boats and roofs alike.",
    "weight": 0.5,
    "value": 9,
    "stack": 99,
    "rarity": "common",
    "tags": [
      "resource",
      "common",
      "material"
    ],
    "source": "Harvested or gathered on the island",
    "usedIn": [
      "Lash Rescue Raft"
    ],
    "storage": "Keep dry in a storage chest",
    "flavor": "A castaway's pine tar: Waterproofs boats and roofs alike.",
    "combinesWith": [
      "Rope",
      "Copper Pickaxe",
      "Iron Shovel"
    ],
    "season": "wet season",
    "rarityNote": "Common on this island; value 9 shells.",
    "craftingRole": "ingredient"
  },
  {
    "id": "beeswax",
    "name": "Beeswax",
    "icon": "🐝",
    "category": "resource",
    "desc": "For candles, seals and bowstrings.",
    "weight": 0.2,
    "value": 8,
    "stack": 99,
    "rarity": "common",
    "tags": [
      "resource",
      "common",
      "material"
    ],
    "source": "Harvested or gathered on the island",
    "usedIn": [
      "Carve Longbow"
    ],
    "storage": "Keep dry in a storage chest",
    "flavor": "A castaway's beeswax: For candles, seals and bowstrings.",
    "combinesWith": [
      "Iron Nail",
      "Bronze Pickaxe",
      "Steel Shovel"
    ],
    "season": "dry season",
    "rarityNote": "Common on this island; value 8 shells.",
    "craftingRole": "ingredient"
  },
  {
    "id": "honeycomb",
    "name": "Honeycomb",
    "icon": "🍯",
    "category": "resource",
    "desc": "Golden comb, sweet and medicinal.",
    "weight": 0.3,
    "value": 14,
    "stack": 99,
    "rarity": "uncommon",
    "tags": [
      "resource",
      "uncommon",
      "material"
    ],
    "source": "Harvested or gathered on the island",
    "usedIn": [],
    "storage": "Keep dry in a storage chest",
    "flavor": "A castaway's honeycomb: Golden comb, sweet and medicinal.",
    "combinesWith": [
      "Wooden Plank",
      "Iron Pickaxe",
      "Obsidian Shovel"
    ],
    "season": "fruit season",
    "rarityNote": "Uncommon on this island; value 14 shells.",
    "craftingRole": "raw material"
  },
  {
    "id": "egg",
    "name": "Bird Egg",
    "icon": "🥚",
    "category": "resource",
    "desc": "Speckled egg from a cliff nest.",
    "weight": 0.1,
    "value": 5,
    "stack": 99,
    "rarity": "common",
    "tags": [
      "resource",
      "common",
      "material"
    ],
    "source": "Harvested or gathered on the island",
    "usedIn": [],
    "storage": "Keep dry in a storage chest",
    "flavor": "A castaway's bird egg: Speckled egg from a cliff nest.",
    "combinesWith": [
      "Fired Brick",
      "Steel Pickaxe",
      "Stone Saw"
    ],
    "season": "all year",
    "rarityNote": "Common on this island; value 5 shells.",
    "craftingRole": "raw material"
  },
  {
    "id": "guano",
    "name": "Guano",
    "icon": "💩",
    "category": "resource",
    "desc": "Fertilizer and saltpeter source.",
    "weight": 0.6,
    "value": 3,
    "stack": 99,
    "rarity": "common",
    "tags": [
      "resource",
      "common",
      "material"
    ],
    "source": "Harvested or gathered on the island",
    "usedIn": [
      "Mix Black Powder"
    ],
    "storage": "Keep dry in a storage chest",
    "flavor": "A castaway's guano: Fertilizer and saltpeter source.",
    "combinesWith": [
      "Glass Pane",
      "Obsidian Pickaxe",
      "Flint Saw"
    ],
    "season": "wet season",
    "rarityNote": "Common on this island; value 3 shells.",
    "craftingRole": "ingredient"
  },
  {
    "id": "magnetite",
    "name": "Magnetite",
    "icon": "🧲",
    "category": "resource",
    "desc": "Natural lodestone for a compass.",
    "weight": 0.5,
    "value": 22,
    "stack": 99,
    "rarity": "uncommon",
    "tags": [
      "resource",
      "uncommon",
      "material"
    ],
    "source": "Harvested or gathered on the island",
    "usedIn": [
      "Build Compass"
    ],
    "storage": "Keep dry in a storage chest",
    "flavor": "A castaway's magnetite: Natural lodestone for a compass.",
    "combinesWith": [
      "Leather",
      "Stone Knife",
      "Bone Saw"
    ],
    "season": "dry season",
    "rarityNote": "Uncommon on this island; value 22 shells.",
    "craftingRole": "ingredient"
  },
  {
    "id": "amber",
    "name": "Amber",
    "icon": "🟧",
    "category": "resource",
    "desc": "Fossil resin with an insect inside.",
    "weight": 0.1,
    "value": 45,
    "stack": 99,
    "rarity": "rare",
    "tags": [
      "resource",
      "rare",
      "material"
    ],
    "source": "Harvested or gathered on the island",
    "usedIn": [],
    "storage": "Keep dry in a storage chest",
    "flavor": "A castaway's amber: Fossil resin with an insect inside.",
    "combinesWith": [
      "Bark Paper",
      "Flint Knife",
      "Copper Saw"
    ],
    "season": "fruit season",
    "rarityNote": "Rare on this island; value 45 shells.",
    "craftingRole": "raw material"
  },
  {
    "id": "jade",
    "name": "Jade Pebble",
    "icon": "🟢",
    "category": "resource",
    "desc": "River-polished green stone.",
    "weight": 0.2,
    "value": 38,
    "stack": 99,
    "rarity": "rare",
    "tags": [
      "resource",
      "rare",
      "material"
    ],
    "source": "Harvested or gathered on the island",
    "usedIn": [],
    "storage": "Keep dry in a storage chest",
    "flavor": "A castaway's jade pebble: River-polished green stone.",
    "combinesWith": [
      "Squid Ink",
      "Bone Knife",
      "Bronze Saw"
    ],
    "season": "all year",
    "rarityNote": "Rare on this island; value 38 shells.",
    "craftingRole": "raw material"
  },
  {
    "id": "goldNugget",
    "name": "Gold Nugget",
    "icon": "🥇",
    "category": "resource",
    "desc": "A lucky glint in the stream pan.",
    "weight": 0.3,
    "value": 90,
    "stack": 99,
    "rarity": "rare",
    "tags": [
      "resource",
      "rare",
      "material"
    ],
    "source": "Harvested or gathered on the island",
    "usedIn": [],
    "storage": "Keep dry in a storage chest",
    "flavor": "A castaway's gold nugget: A lucky glint in the stream pan.",
    "combinesWith": [
      "Black Powder",
      "Copper Knife",
      "Iron Saw"
    ],
    "season": "wet season",
    "rarityNote": "Rare on this island; value 90 shells.",
    "craftingRole": "raw material"
  },
  {
    "id": "silverOre",
    "name": "Silver Ore",
    "icon": "🥈",
    "category": "resource",
    "desc": "Bright veins in the cliff face.",
    "weight": 1.0,
    "value": 34,
    "stack": 99,
    "rarity": "rare",
    "tags": [
      "resource",
      "rare",
      "material"
    ],
    "source": "Harvested or gathered on the island",
    "usedIn": [],
    "storage": "Keep dry in a storage chest",
    "flavor": "A castaway's silver ore: Bright veins in the cliff face.",
    "combinesWith": [
      "Fish Oil",
      "Bronze Knife",
      "Steel Saw"
    ],
    "season": "dry season",
    "rarityNote": "Rare on this island; value 34 shells.",
    "craftingRole": "raw material"
  },
  {
    "id": "linen",
    "name": "Flax Linen",
    "icon": "🧵",
    "category": "resource",
    "desc": "Woven from island flax stalks.",
    "weight": 0.3,
    "value": 12,
    "stack": 99,
    "rarity": "uncommon",
    "tags": [
      "resource",
      "uncommon",
      "material"
    ],
    "source": "Harvested or gathered on the island",
    "usedIn": [
      "Sew Fiber Shirt",
      "Build Signal Kite"
    ],
    "storage": "Keep dry in a storage chest",
    "flavor": "A castaway's flax linen: Woven from island flax stalks.",
    "combinesWith": [
      "Ash Soap",
      "Iron Knife",
      "Obsidian Saw"
    ],
    "season": "fruit season",
    "rarityNote": "Uncommon on this island; value 12 shells.",
    "craftingRole": "ingredient"
  },
  {
    "id": "rope",
    "name": "Rope",
    "icon": "🪢",
    "category": "resource",
    "desc": "Braided fiber, ten metres of it.",
    "weight": 0.6,
    "value": 6,
    "stack": 99,
    "rarity": "common",
    "tags": [
      "resource",
      "common",
      "material"
    ],
    "source": "Harvested or gathered on the island",
    "usedIn": [
      "Stitch Leather Vest",
      "Weave Backpack",
      "Sew Waterskin",
      "Set Spike Trap"
    ],
    "storage": "Keep dry in a storage chest",
    "flavor": "A castaway's rope: Braided fiber, ten metres of it.",
    "combinesWith": [
      "Fiber Bandage",
      "Steel Knife",
      "Bone Fishing Rod"
    ],
    "season": "all year",
    "rarityNote": "Common on this island; value 6 shells.",
    "craftingRole": "ingredient"
  },
  {
    "id": "nail",
    "name": "Iron Nail",
    "icon": "📌",
    "category": "resource",
    "desc": "Hand-forged, slightly crooked.",
    "weight": 0.05,
    "value": 2,
    "stack": 99,
    "rarity": "common",
    "tags": [
      "resource",
      "common",
      "material"
    ],
    "source": "Harvested or gathered on the island",
    "usedIn": [],
    "storage": "Keep dry in a storage chest",
    "flavor": "A castaway's iron nail: Hand-forged, slightly crooked.",
    "combinesWith": [
      "Herb Poultice",
      "Obsidian Knife",
      "Copper Fishing Rod"
    ],
    "season": "wet season",
    "rarityNote": "Common on this island; value 2 shells.",
    "craftingRole": "raw material"
  },
  {
    "id": "plank",
    "name": "Wooden Plank",
    "icon": "🟫",
    "category": "resource",
    "desc": "Sawn true and ready to build with.",
    "weight": 1.4,
    "value": 5,
    "stack": 99,
    "rarity": "common",
    "tags": [
      "resource",
      "common",
      "material"
    ],
    "source": "Harvested or gathered on the island",
    "usedIn": [],
    "storage": "Keep dry in a storage chest",
    "flavor": "A castaway's wooden plank: Sawn true and ready to build with.",
    "combinesWith": [
      "Antidote Draught",
      "Stone Spear",
      "Bronze Fishing Rod"
    ],
    "season": "dry season",
    "rarityNote": "Common on this island; value 5 shells.",
    "craftingRole": "raw material"
  },
  {
    "id": "brick",
    "name": "Fired Brick",
    "icon": "🧱",
    "category": "resource",
    "desc": "Kiln-hard clay brick.",
    "weight": 1.8,
    "value": 6,
    "stack": 99,
    "rarity": "common",
    "tags": [
      "resource",
      "common",
      "material"
    ],
    "source": "Harvested or gathered on the island",
    "usedIn": [],
    "storage": "Keep dry in a storage chest",
    "flavor": "A castaway's fired brick: Kiln-hard clay brick.",
    "combinesWith": [
      "Island Tonic",
      "Flint Spear",
      "Iron Fishing Rod"
    ],
    "season": "fruit season",
    "rarityNote": "Common on this island; value 6 shells.",
    "craftingRole": "raw material"
  },
  {
    "id": "glassPane",
    "name": "Glass Pane",
    "icon": "🪟",
    "category": "resource",
    "desc": "Wavy hand-blown glass.",
    "weight": 0.7,
    "value": 18,
    "stack": 99,
    "rarity": "uncommon",
    "tags": [
      "resource",
      "uncommon",
      "material"
    ],
    "source": "Harvested or gathered on the island",
    "usedIn": [
      "Build Lantern"
    ],
    "storage": "Keep dry in a storage chest",
    "flavor": "A castaway's glass pane: Wavy hand-blown glass.",
    "combinesWith": [
      "Stone Axe",
      "Bone Spear",
      "Steel Fishing Rod"
    ],
    "season": "all year",
    "rarityNote": "Uncommon on this island; value 18 shells.",
    "craftingRole": "ingredient"
  },
  {
    "id": "leather",
    "name": "Leather",
    "icon": "👜",
    "category": "resource",
    "desc": "Tanned, supple and waterproof.",
    "weight": 0.8,
    "value": 16,
    "stack": 99,
    "rarity": "uncommon",
    "tags": [
      "resource",
      "uncommon",
      "material"
    ],
    "source": "Harvested or gathered on the island",
    "usedIn": [
      "Stitch Leather Vest",
      "Make Hide Boots",
      "Sew Waterskin",
      "Grind Spyglass"
    ],
    "storage": "Keep dry in a storage chest",
    "flavor": "A castaway's leather: Tanned, supple and waterproof.",
    "combinesWith": [
      "Flint Axe",
      "Copper Spear",
      "Coconut"
    ],
    "season": "wet season",
    "rarityNote": "Uncommon on this island; value 16 shells.",
    "craftingRole": "ingredient"
  },
  {
    "id": "paper",
    "name": "Bark Paper",
    "icon": "📜",
    "category": "resource",
    "desc": "Pounded bark sheets for maps and notes.",
    "weight": 0.05,
    "value": 4,
    "stack": 99,
    "rarity": "common",
    "tags": [
      "resource",
      "common",
      "material"
    ],
    "source": "Harvested or gathered on the island",
    "usedIn": [
      "Draw Island Chart",
      "Bind Journal"
    ],
    "storage": "Keep dry in a storage chest",
    "flavor": "A castaway's bark paper: Pounded bark sheets for maps and notes.",
    "combinesWith": [
      "Bone Axe",
      "Bronze Spear",
      "Banana"
    ],
    "season": "dry season",
    "rarityNote": "Common on this island; value 4 shells.",
    "craftingRole": "ingredient"
  },
  {
    "id": "ink",
    "name": "Squid Ink",
    "icon": "🖋️",
    "category": "resource",
    "desc": "Permanent black for charts.",
    "weight": 0.1,
    "value": 7,
    "stack": 99,
    "rarity": "common",
    "tags": [
      "resource",
      "common",
      "material"
    ],
    "source": "Harvested or gathered on the island",
    "usedIn": [
      "Draw Island Chart"
    ],
    "storage": "Keep dry in a storage chest",
    "flavor": "A castaway's squid ink: Permanent black for charts.",
    "combinesWith": [
      "Copper Axe",
      "Iron Spear",
      "Mango"
    ],
    "season": "fruit season",
    "rarityNote": "Common on this island; value 7 shells.",
    "craftingRole": "ingredient"
  },
  {
    "id": "gunpowder",
    "name": "Black Powder",
    "icon": "💥",
    "category": "resource",
    "desc": "Handle with extreme respect.",
    "weight": 0.4,
    "value": 40,
    "stack": 99,
    "rarity": "rare",
    "tags": [
      "resource",
      "rare",
      "material"
    ],
    "source": "Harvested or gathered on the island",
    "usedIn": [
      "Pack Signal Flare"
    ],
    "storage": "Keep dry in a storage chest",
    "flavor": "A castaway's black powder: Handle with extreme respect.",
    "combinesWith": [
      "Bronze Axe",
      "Steel Spear",
      "Papaya"
    ],
    "season": "all year",
    "rarityNote": "Rare on this island; value 40 shells.",
    "craftingRole": "ingredient"
  },
  {
    "id": "oil",
    "name": "Fish Oil",
    "icon": "🛢️",
    "category": "resource",
    "desc": "Lamp fuel and leather dressing.",
    "weight": 0.4,
    "value": 8,
    "stack": 99,
    "rarity": "common",
    "tags": [
      "resource",
      "common",
      "material"
    ],
    "source": "Harvested or gathered on the island",
    "usedIn": [
      "Make Soap",
      "Build Lantern"
    ],
    "storage": "Keep dry in a storage chest",
    "flavor": "A castaway's fish oil: Lamp fuel and leather dressing.",
    "combinesWith": [
      "Iron Axe",
      "Obsidian Spear",
      "Pineapple"
    ],
    "season": "wet season",
    "rarityNote": "Common on this island; value 8 shells.",
    "craftingRole": "ingredient"
  },
  {
    "id": "soap",
    "name": "Ash Soap",
    "icon": "🧼",
    "category": "resource",
    "desc": "Harsh but honest cleanliness.",
    "weight": 0.2,
    "value": 6,
    "stack": 99,
    "rarity": "common",
    "tags": [
      "resource",
      "common",
      "material"
    ],
    "source": "Harvested or gathered on the island",
    "usedIn": [],
    "storage": "Keep dry in a storage chest",
    "flavor": "A castaway's ash soap: Harsh but honest cleanliness.",
    "combinesWith": [
      "Steel Axe",
      "Stone Hammer",
      "Breadfruit"
    ],
    "season": "dry season",
    "rarityNote": "Common on this island; value 6 shells.",
    "craftingRole": "raw material"
  },
  {
    "id": "bandage",
    "name": "Fiber Bandage",
    "icon": "🩹",
    "category": "resource",
    "desc": "Clean woven dressing.",
    "weight": 0.1,
    "value": 8,
    "stack": 99,
    "rarity": "common",
    "tags": [
      "resource",
      "common",
      "material"
    ],
    "source": "Harvested or gathered on the island",
    "usedIn": [],
    "storage": "Keep dry in a storage chest",
    "flavor": "A castaway's fiber bandage: Clean woven dressing.",
    "combinesWith": [
      "Obsidian Axe",
      "Flint Hammer",
      "Taro Root"
    ],
    "season": "fruit season",
    "rarityNote": "Common on this island; value 8 shells.",
    "craftingRole": "raw material"
  },
  {
    "id": "poultice",
    "name": "Herb Poultice",
    "icon": "🌿",
    "category": "resource",
    "desc": "Crushed leaves that draw out infection.",
    "weight": 0.15,
    "value": 12,
    "stack": 99,
    "rarity": "uncommon",
    "tags": [
      "resource",
      "uncommon",
      "material"
    ],
    "source": "Harvested or gathered on the island",
    "usedIn": [],
    "storage": "Keep dry in a storage chest",
    "flavor": "A castaway's herb poultice: Crushed leaves that draw out infection.",
    "combinesWith": [
      "Stone Pickaxe",
      "Bone Hammer",
      "Wild Yam"
    ],
    "season": "all year",
    "rarityNote": "Uncommon on this island; value 12 shells.",
    "craftingRole": "raw material"
  },
  {
    "id": "antidote",
    "name": "Antidote Draught",
    "icon": "🧪",
    "category": "resource",
    "desc": "Bitter brew against venom and spoiled food.",
    "weight": 0.2,
    "value": 28,
    "stack": 99,
    "rarity": "uncommon",
    "tags": [
      "resource",
      "uncommon",
      "material"
    ],
    "source": "Harvested or gathered on the island",
    "usedIn": [],
    "storage": "Keep dry in a storage chest",
    "flavor": "A castaway's antidote draught: Bitter brew against venom and spoiled food.",
    "combinesWith": [
      "Flint Pickaxe",
      "Copper Hammer",
      "Jungle Berries"
    ],
    "season": "wet season",
    "rarityNote": "Uncommon on this island; value 28 shells.",
    "craftingRole": "raw material"
  },
  {
    "id": "tonic",
    "name": "Island Tonic",
    "icon": "🍶",
    "category": "resource",
    "desc": "Restores stamina and morale.",
    "weight": 0.3,
    "value": 20,
    "stack": 99,
    "rarity": "uncommon",
    "tags": [
      "resource",
      "uncommon",
      "material"
    ],
    "source": "Harvested or gathered on the island",
    "usedIn": [],
    "storage": "Keep dry in a storage chest",
    "flavor": "A castaway's island tonic: Restores stamina and morale.",
    "combinesWith": [
      "Bone Pickaxe",
      "Bronze Hammer",
      "Wild Fig"
    ],
    "season": "dry season",
    "rarityNote": "Uncommon on this island; value 20 shells.",
    "craftingRole": "raw material"
  },
  {
    "id": "stoneAxe",
    "name": "Stone Axe",
    "icon": "🪓",
    "category": "tool",
    "desc": "Fells trees and splits logs. Head of stone; tier 1 workmanship.",
    "weight": 0.85,
    "value": 6,
    "stack": 1,
    "rarity": "common",
    "tool": "chop",
    "power": 1.0,
    "tier": 1,
    "durability": 70,
    "tags": [
      "tool",
      "common",
      "durable"
    ],
    "source": "Crafted at a workbench or forge",
    "usedIn": [],
    "storage": "Keep dry in a storage chest",
    "flavor": "A castaway's stone axe: Fells trees and splits logs. Head of stone; tier 1 workmanship.",
    "combinesWith": [
      "Copper Pickaxe",
      "Iron Hammer",
      "Island Lime"
    ],
    "season": "fruit season",
    "rarityNote": "Common on this island; value 6 shells.",
    "craftingRole": "finished good"
  },
  {
    "id": "flintAxe",
    "name": "Flint Axe",
    "icon": "🪓",
    "category": "tool",
    "desc": "Fells trees and splits logs. Head of flint; tier 2 workmanship.",
    "weight": 1.1,
    "value": 7,
    "stack": 1,
    "rarity": "common",
    "tool": "chop",
    "power": 1.2,
    "tier": 2,
    "durability": 100,
    "tags": [
      "tool",
      "common",
      "durable"
    ],
    "source": "Crafted at a workbench or forge",
    "usedIn": [],
    "storage": "Keep dry in a storage chest",
    "flavor": "A castaway's flint axe: Fells trees and splits logs. Head of flint; tier 2 workmanship.",
    "combinesWith": [
      "Bronze Pickaxe",
      "Steel Hammer",
      "Guava"
    ],
    "season": "all year",
    "rarityNote": "Common on this island; value 7 shells.",
    "craftingRole": "finished good"
  },
  {
    "id": "boneAxe",
    "name": "Bone Axe",
    "icon": "🪓",
    "category": "tool",
    "desc": "Fells trees and splits logs. Head of bone; tier 2 workmanship.",
    "weight": 1.1,
    "value": 4,
    "stack": 1,
    "rarity": "common",
    "tool": "chop",
    "power": 0.8,
    "tier": 2,
    "durability": 100,
    "tags": [
      "tool",
      "common",
      "durable"
    ],
    "source": "Crafted at a workbench or forge",
    "usedIn": [],
    "storage": "Keep dry in a storage chest",
    "flavor": "A castaway's bone axe: Fells trees and splits logs. Head of bone; tier 2 workmanship.",
    "combinesWith": [
      "Iron Pickaxe",
      "Obsidian Hammer",
      "Passionfruit"
    ],
    "season": "wet season",
    "rarityNote": "Common on this island; value 4 shells.",
    "craftingRole": "finished good"
  },
  {
    "id": "copperAxe",
    "name": "Copper Axe",
    "icon": "🪓",
    "category": "tool",
    "desc": "Fells trees and splits logs. Head of copper; tier 3 workmanship.",
    "weight": 1.35,
    "value": 9,
    "stack": 1,
    "rarity": "common",
    "tool": "chop",
    "power": 1.6,
    "tier": 3,
    "durability": 130,
    "tags": [
      "tool",
      "common",
      "durable"
    ],
    "source": "Crafted at a workbench or forge",
    "usedIn": [],
    "storage": "Keep dry in a storage chest",
    "flavor": "A castaway's copper axe: Fells trees and splits logs. Head of copper; tier 3 workmanship.",
    "combinesWith": [
      "Steel Pickaxe",
      "Stone Shovel",
      "Soursop"
    ],
    "season": "dry season",
    "rarityNote": "Common on this island; value 9 shells.",
    "craftingRole": "finished good"
  },
  {
    "id": "bronzeAxe",
    "name": "Bronze Axe",
    "icon": "🪓",
    "category": "tool",
    "desc": "Fells trees and splits logs. Head of bronze; tier 4 workmanship.",
    "weight": 1.6,
    "value": 12,
    "stack": 1,
    "rarity": "uncommon",
    "tool": "chop",
    "power": 2.0,
    "tier": 4,
    "durability": 160,
    "tags": [
      "tool",
      "uncommon",
      "durable"
    ],
    "source": "Crafted at a workbench or forge",
    "usedIn": [],
    "storage": "Keep dry in a storage chest",
    "flavor": "A castaway's bronze axe: Fells trees and splits logs. Head of bronze; tier 4 workmanship.",
    "combinesWith": [
      "Obsidian Pickaxe",
      "Flint Shovel",
      "Grilled Fish"
    ],
    "season": "fruit season",
    "rarityNote": "Uncommon on this island; value 12 shells.",
    "craftingRole": "finished good"
  },
  {
    "id": "ironAxe",
    "name": "Iron Axe",
    "icon": "🪓",
    "category": "tool",
    "desc": "Fells trees and splits logs. Head of iron; tier 5 workmanship.",
    "weight": 1.85,
    "value": 15,
    "stack": 1,
    "rarity": "uncommon",
    "tool": "chop",
    "power": 2.6,
    "tier": 5,
    "durability": 190,
    "tags": [
      "tool",
      "uncommon",
      "durable"
    ],
    "source": "Crafted at a workbench or forge",
    "usedIn": [],
    "storage": "Keep dry in a storage chest",
    "flavor": "A castaway's iron axe: Fells trees and splits logs. Head of iron; tier 5 workmanship.",
    "combinesWith": [
      "Stone Knife",
      "Bone Shovel",
      "Raw Fish"
    ],
    "season": "all year",
    "rarityNote": "Uncommon on this island; value 15 shells.",
    "craftingRole": "finished good"
  },
  {
    "id": "steelAxe",
    "name": "Steel Axe",
    "icon": "🪓",
    "category": "tool",
    "desc": "Fells trees and splits logs. Head of steel; tier 6 workmanship.",
    "weight": 2.1,
    "value": 20,
    "stack": 1,
    "rarity": "rare",
    "tool": "chop",
    "power": 3.4,
    "tier": 6,
    "durability": 220,
    "tags": [
      "tool",
      "rare",
      "durable"
    ],
    "source": "Crafted at a workbench or forge",
    "usedIn": [],
    "storage": "Keep dry in a storage chest",
    "flavor": "A castaway's steel axe: Fells trees and splits logs. Head of steel; tier 6 workmanship.",
    "combinesWith": [
      "Flint Knife",
      "Copper Shovel",
      "Smoked Fish"
    ],
    "season": "wet season",
    "rarityNote": "Rare on this island; value 20 shells.",
    "craftingRole": "finished good"
  },
  {
    "id": "obsidianAxe",
    "name": "Obsidian Axe",
    "icon": "🪓",
    "category": "tool",
    "desc": "Fells trees and splits logs. Head of obsidian; tier 7 workmanship.",
    "weight": 2.35,
    "value": 25,
    "stack": 1,
    "rarity": "rare",
    "tool": "chop",
    "power": 4.2,
    "tier": 7,
    "durability": 250,
    "tags": [
      "tool",
      "rare",
      "durable"
    ],
    "source": "Crafted at a workbench or forge",
    "usedIn": [],
    "storage": "Keep dry in a storage chest",
    "flavor": "A castaway's obsidian axe: Fells trees and splits logs. Head of obsidian; tier 7 workmanship.",
    "combinesWith": [
      "Bone Knife",
      "Bronze Shovel",
      "Crab"
    ],
    "season": "dry season",
    "rarityNote": "Rare on this island; value 25 shells.",
    "craftingRole": "finished good"
  },
  {
    "id": "stonePickaxe",
    "name": "Stone Pickaxe",
    "icon": "⛏️",
    "category": "tool",
    "desc": "Breaks rock, ore veins and crystal. Head of stone; tier 1 workmanship.",
    "weight": 0.85,
    "value": 6,
    "stack": 1,
    "rarity": "common",
    "tool": "mine",
    "power": 1.0,
    "tier": 1,
    "durability": 70,
    "tags": [
      "tool",
      "common",
      "durable"
    ],
    "source": "Crafted at a workbench or forge",
    "usedIn": [],
    "storage": "Keep dry in a storage chest",
    "flavor": "A castaway's stone pickaxe: Breaks rock, ore veins and crystal. Head of stone; tier 1 workmanship.",
    "combinesWith": [
      "Copper Knife",
      "Iron Shovel",
      "Oyster"
    ],
    "season": "fruit season",
    "rarityNote": "Common on this island; value 6 shells.",
    "craftingRole": "finished good"
  },
  {
    "id": "flintPickaxe",
    "name": "Flint Pickaxe",
    "icon": "⛏️",
    "category": "tool",
    "desc": "Breaks rock, ore veins and crystal. Head of flint; tier 2 workmanship.",
    "weight": 1.1,
    "value": 7,
    "stack": 1,
    "rarity": "common",
    "tool": "mine",
    "power": 1.2,
    "tier": 2,
    "durability": 100,
    "tags": [
      "tool",
      "common",
      "durable"
    ],
    "source": "Crafted at a workbench or forge",
    "usedIn": [],
    "storage": "Keep dry in a storage chest",
    "flavor": "A castaway's flint pickaxe: Breaks rock, ore veins and crystal. Head of flint; tier 2 workmanship.",
    "combinesWith": [
      "Bronze Knife",
      "Steel Shovel",
      "Shrimp"
    ],
    "season": "all year",
    "rarityNote": "Common on this island; value 7 shells.",
    "craftingRole": "finished good"
  },
  {
    "id": "bonePickaxe",
    "name": "Bone Pickaxe",
    "icon": "⛏️",
    "category": "tool",
    "desc": "Breaks rock, ore veins and crystal. Head of bone; tier 2 workmanship.",
    "weight": 1.1,
    "value": 4,
    "stack": 1,
    "rarity": "common",
    "tool": "mine",
    "power": 0.8,
    "tier": 2,
    "durability": 100,
    "tags": [
      "tool",
      "common",
      "durable"
    ],
    "source": "Crafted at a workbench or forge",
    "usedIn": [],
    "storage": "Keep dry in a storage chest",
    "flavor": "A castaway's bone pickaxe: Breaks rock, ore veins and crystal. Head of bone; tier 2 workmanship.",
    "combinesWith": [
      "Iron Knife",
      "Obsidian Shovel",
      "Lobster"
    ],
    "season": "wet season",
    "rarityNote": "Common on this island; value 4 shells.",
    "craftingRole": "finished good"
  },
  {
    "id": "copperPickaxe",
    "name": "Copper Pickaxe",
    "icon": "⛏️",
    "category": "tool",
    "desc": "Breaks rock, ore veins and crystal. Head of copper; tier 3 workmanship.",
    "weight": 1.35,
    "value": 9,
    "stack": 1,
    "rarity": "common",
    "tool": "mine",
    "power": 1.6,
    "tier": 3,
    "durability": 130,
    "tags": [
      "tool",
      "common",
      "durable"
    ],
    "source": "Crafted at a workbench or forge",
    "usedIn": [],
    "storage": "Keep dry in a storage chest",
    "flavor": "A castaway's copper pickaxe: Breaks rock, ore veins and crystal. Head of copper; tier 3 workmanship.",
    "combinesWith": [
      "Steel Knife",
      "Stone Saw",
      "Squid"
    ],
    "season": "dry season",
    "rarityNote": "Common on this island; value 9 shells.",
    "craftingRole": "finished good"
  },
  {
    "id": "bronzePickaxe",
    "name": "Bronze Pickaxe",
    "icon": "⛏️",
    "category": "tool",
    "desc": "Breaks rock, ore veins and crystal. Head of bronze; tier 4 workmanship.",
    "weight": 1.6,
    "value": 12,
    "stack": 1,
    "rarity": "uncommon",
    "tool": "mine",
    "power": 2.0,
    "tier": 4,
    "durability": 160,
    "tags": [
      "tool",
      "uncommon",
      "durable"
    ],
    "source": "Crafted at a workbench or forge",
    "usedIn": [],
    "storage": "Keep dry in a storage chest",
    "flavor": "A castaway's bronze pickaxe: Breaks rock, ore veins and crystal. Head of bronze; tier 4 workmanship.",
    "combinesWith": [
      "Obsidian Knife",
      "Flint Saw",
      "Turtle Egg"
    ],
    "season": "fruit season",
    "rarityNote": "Uncommon on this island; value 12 shells.",
    "craftingRole": "finished good"
  },
  {
    "id": "ironPickaxe",
    "name": "Iron Pickaxe",
    "icon": "⛏️",
    "category": "tool",
    "desc": "Breaks rock, ore veins and crystal. Head of iron; tier 5 workmanship.",
    "weight": 1.85,
    "value": 15,
    "stack": 1,
    "rarity": "uncommon",
    "tool": "mine",
    "power": 2.6,
    "tier": 5,
    "durability": 190,
    "tags": [
      "tool",
      "uncommon",
      "durable"
    ],
    "source": "Crafted at a workbench or forge",
    "usedIn": [],
    "storage": "Keep dry in a storage chest",
    "flavor": "A castaway's iron pickaxe: Breaks rock, ore veins and crystal. Head of iron; tier 5 workmanship.",
    "combinesWith": [
      "Stone Spear",
      "Bone Saw",
      "Roast Bird"
    ],
    "season": "all year",
    "rarityNote": "Uncommon on this island; value 15 shells.",
    "craftingRole": "finished good"
  },
  {
    "id": "steelPickaxe",
    "name": "Steel Pickaxe",
    "icon": "⛏️",
    "category": "tool",
    "desc": "Breaks rock, ore veins and crystal. Head of steel; tier 6 workmanship.",
    "weight": 2.1,
    "value": 20,
    "stack": 1,
    "rarity": "rare",
    "tool": "mine",
    "power": 3.4,
    "tier": 6,
    "durability": 220,
    "tags": [
      "tool",
      "rare",
      "durable"
    ],
    "source": "Crafted at a workbench or forge",
    "usedIn": [],
    "storage": "Keep dry in a storage chest",
    "flavor": "A castaway's steel pickaxe: Breaks rock, ore veins and crystal. Head of steel; tier 6 workmanship.",
    "combinesWith": [
      "Flint Spear",
      "Copper Saw",
      "Roast Boar"
    ],
    "season": "wet season",
    "rarityNote": "Rare on this island; value 20 shells.",
    "craftingRole": "finished good"
  },
  {
    "id": "obsidianPickaxe",
    "name": "Obsidian Pickaxe",
    "icon": "⛏️",
    "category": "tool",
    "desc": "Breaks rock, ore veins and crystal. Head of obsidian; tier 7 workmanship.",
    "weight": 2.35,
    "value": 25,
    "stack": 1,
    "rarity": "rare",
    "tool": "mine",
    "power": 4.2,
    "tier": 7,
    "durability": 250,
    "tags": [
      "tool",
      "rare",
      "durable"
    ],
    "source": "Crafted at a workbench or forge",
    "usedIn": [],
    "storage": "Keep dry in a storage chest",
    "flavor": "A castaway's obsidian pickaxe: Breaks rock, ore veins and crystal. Head of obsidian; tier 7 workmanship.",
    "combinesWith": [
      "Bone Spear",
      "Bronze Saw",
      "Dried Meat"
    ],
    "season": "dry season",
    "rarityNote": "Rare on this island; value 25 shells.",
    "craftingRole": "finished good"
  },
  {
    "id": "stoneKnife",
    "name": "Stone Knife",
    "icon": "🔪",
    "category": "tool",
    "desc": "Skins, carves and prepares food. Head of stone; tier 1 workmanship.",
    "weight": 0.85,
    "value": 6,
    "stack": 1,
    "rarity": "common",
    "tool": "cut",
    "power": 1.0,
    "tier": 1,
    "durability": 70,
    "tags": [
      "tool",
      "common",
      "durable"
    ],
    "source": "Crafted at a workbench or forge",
    "usedIn": [],
    "storage": "Keep dry in a storage chest",
    "flavor": "A castaway's stone knife: Skins, carves and prepares food. Head of stone; tier 1 workmanship.",
    "combinesWith": [
      "Copper Spear",
      "Iron Saw",
      "Island Stew"
    ],
    "season": "fruit season",
    "rarityNote": "Common on this island; value 6 shells.",
    "craftingRole": "finished good"
  },
  {
    "id": "flintKnife",
    "name": "Flint Knife",
    "icon": "🔪",
    "category": "tool",
    "desc": "Skins, carves and prepares food. Head of flint; tier 2 workmanship.",
    "weight": 1.1,
    "value": 7,
    "stack": 1,
    "rarity": "common",
    "tool": "cut",
    "power": 1.2,
    "tier": 2,
    "durability": 100,
    "tags": [
      "tool",
      "common",
      "durable"
    ],
    "source": "Crafted at a workbench or forge",
    "usedIn": [],
    "storage": "Keep dry in a storage chest",
    "flavor": "A castaway's flint knife: Skins, carves and prepares food. Head of flint; tier 2 workmanship.",
    "combinesWith": [
      "Bronze Spear",
      "Steel Saw",
      "Fish Soup"
    ],
    "season": "all year",
    "rarityNote": "Common on this island; value 7 shells.",
    "craftingRole": "finished good"
  },
  {
    "id": "boneKnife",
    "name": "Bone Knife",
    "icon": "🔪",
    "category": "tool",
    "desc": "Skins, carves and prepares food. Head of bone; tier 2 workmanship.",
    "weight": 1.1,
    "value": 4,
    "stack": 1,
    "rarity": "common",
    "tool": "cut",
    "power": 0.8,
    "tier": 2,
    "durability": 100,
    "tags": [
      "tool",
      "common",
      "durable"
    ],
    "source": "Crafted at a workbench or forge",
    "usedIn": [],
    "storage": "Keep dry in a storage chest",
    "flavor": "A castaway's bone knife: Skins, carves and prepares food. Head of bone; tier 2 workmanship.",
    "combinesWith": [
      "Iron Spear",
      "Obsidian Saw",
      "Palm Heart Salad"
    ],
    "season": "wet season",
    "rarityNote": "Common on this island; value 4 shells.",
    "craftingRole": "finished good"
  },
  {
    "id": "copperKnife",
    "name": "Copper Knife",
    "icon": "🔪",
    "category": "tool",
    "desc": "Skins, carves and prepares food. Head of copper; tier 3 workmanship.",
    "weight": 1.35,
    "value": 9,
    "stack": 1,
    "rarity": "common",
    "tool": "cut",
    "power": 1.6,
    "tier": 3,
    "durability": 130,
    "tags": [
      "tool",
      "common",
      "durable"
    ],
    "source": "Crafted at a workbench or forge",
    "usedIn": [],
    "storage": "Keep dry in a storage chest",
    "flavor": "A castaway's copper knife: Skins, carves and prepares food. Head of copper; tier 3 workmanship.",
    "combinesWith": [
      "Steel Spear",
      "Bone Fishing Rod",
      "Honey"
    ],
    "season": "dry season",
    "rarityNote": "Common on this island; value 9 shells.",
    "craftingRole": "finished good"
  },
  {
    "id": "bronzeKnife",
    "name": "Bronze Knife",
    "icon": "🔪",
    "category": "tool",
    "desc": "Skins, carves and prepares food. Head of bronze; tier 4 workmanship.",
    "weight": 1.6,
    "value": 12,
    "stack": 1,
    "rarity": "uncommon",
    "tool": "cut",
    "power": 2.0,
    "tier": 4,
    "durability": 160,
    "tags": [
      "tool",
      "uncommon",
      "durable"
    ],
    "source": "Crafted at a workbench or forge",
    "usedIn": [],
    "storage": "Keep dry in a storage chest",
    "flavor": "A castaway's bronze knife: Skins, carves and prepares food. Head of bronze; tier 4 workmanship.",
    "combinesWith": [
      "Obsidian Spear",
      "Copper Fishing Rod",
      "Coconut Water"
    ],
    "season": "fruit season",
    "rarityNote": "Uncommon on this island; value 12 shells.",
    "craftingRole": "finished good"
  },
  {
    "id": "ironKnife",
    "name": "Iron Knife",
    "icon": "🔪",
    "category": "tool",
    "desc": "Skins, carves and prepares food. Head of iron; tier 5 workmanship.",
    "weight": 1.85,
    "value": 15,
    "stack": 1,
    "rarity": "uncommon",
    "tool": "cut",
    "power": 2.6,
    "tier": 5,
    "durability": 190,
    "tags": [
      "tool",
      "uncommon",
      "durable"
    ],
    "source": "Crafted at a workbench or forge",
    "usedIn": [],
    "storage": "Keep dry in a storage chest",
    "flavor": "A castaway's iron knife: Skins, carves and prepares food. Head of iron; tier 5 workmanship.",
    "combinesWith": [
      "Stone Hammer",
      "Bronze Fishing Rod",
      "Fresh Water"
    ],
    "season": "all year",
    "rarityNote": "Uncommon on this island; value 15 shells.",
    "craftingRole": "finished good"
  },
  {
    "id": "steelKnife",
    "name": "Steel Knife",
    "icon": "🔪",
    "category": "tool",
    "desc": "Skins, carves and prepares food. Head of steel; tier 6 workmanship.",
    "weight": 2.1,
    "value": 20,
    "stack": 1,
    "rarity": "rare",
    "tool": "cut",
    "power": 3.4,
    "tier": 6,
    "durability": 220,
    "tags": [
      "tool",
      "rare",
      "durable"
    ],
    "source": "Crafted at a workbench or forge",
    "usedIn": [],
    "storage": "Keep dry in a storage chest",
    "flavor": "A castaway's steel knife: Skins, carves and prepares food. Head of steel; tier 6 workmanship.",
    "combinesWith": [
      "Flint Hammer",
      "Iron Fishing Rod",
      "Rain Water"
    ],
    "season": "wet season",
    "rarityNote": "Rare on this island; value 20 shells.",
    "craftingRole": "finished good"
  },
  {
    "id": "obsidianKnife",
    "name": "Obsidian Knife",
    "icon": "🔪",
    "category": "tool",
    "desc": "Skins, carves and prepares food. Head of obsidian; tier 7 workmanship.",
    "weight": 2.35,
    "value": 25,
    "stack": 1,
    "rarity": "rare",
    "tool": "cut",
    "power": 4.2,
    "tier": 7,
    "durability": 250,
    "tags": [
      "tool",
      "rare",
      "durable"
    ],
    "source": "Crafted at a workbench or forge",
    "usedIn": [],
    "storage": "Keep dry in a storage chest",
    "flavor": "A castaway's obsidian knife: Skins, carves and prepares food. Head of obsidian; tier 7 workmanship.",
    "combinesWith": [
      "Bone Hammer",
      "Steel Fishing Rod",
      "Herb Tea"
    ],
    "season": "dry season",
    "rarityNote": "Rare on this island; value 25 shells.",
    "craftingRole": "finished good"
  },
  {
    "id": "stoneSpear",
    "name": "Stone Spear",
    "icon": "🔱",
    "category": "tool",
    "desc": "Hunts game and defends the camp. Head of stone; tier 1 workmanship.",
    "weight": 0.85,
    "value": 6,
    "stack": 1,
    "rarity": "common",
    "tool": "hunt",
    "power": 1.0,
    "tier": 1,
    "durability": 70,
    "tags": [
      "tool",
      "common",
      "durable"
    ],
    "source": "Crafted at a workbench or forge",
    "usedIn": [],
    "storage": "Keep dry in a storage chest",
    "flavor": "A castaway's stone spear: Hunts game and defends the camp. Head of stone; tier 1 workmanship.",
    "combinesWith": [
      "Copper Hammer",
      "Coconut",
      "Fruit Jam"
    ],
    "season": "fruit season",
    "rarityNote": "Common on this island; value 6 shells.",
    "craftingRole": "finished good"
  },
  {
    "id": "flintSpear",
    "name": "Flint Spear",
    "icon": "🔱",
    "category": "tool",
    "desc": "Hunts game and defends the camp. Head of flint; tier 2 workmanship.",
    "weight": 1.1,
    "value": 7,
    "stack": 1,
    "rarity": "common",
    "tool": "hunt",
    "power": 1.2,
    "tier": 2,
    "durability": 100,
    "tags": [
      "tool",
      "common",
      "durable"
    ],
    "source": "Crafted at a workbench or forge",
    "usedIn": [],
    "storage": "Keep dry in a storage chest",
    "flavor": "A castaway's flint spear: Hunts game and defends the camp. Head of flint; tier 2 workmanship.",
    "combinesWith": [
      "Bronze Hammer",
      "Banana",
      "Taro Flatbread"
    ],
    "season": "all year",
    "rarityNote": "Common on this island; value 7 shells.",
    "craftingRole": "finished good"
  },
  {
    "id": "boneSpear",
    "name": "Bone Spear",
    "icon": "🔱",
    "category": "tool",
    "desc": "Hunts game and defends the camp. Head of bone; tier 2 workmanship.",
    "weight": 1.1,
    "value": 4,
    "stack": 1,
    "rarity": "common",
    "tool": "hunt",
    "power": 0.8,
    "tier": 2,
    "durability": 100,
    "tags": [
      "tool",
      "common",
      "durable"
    ],
    "source": "Crafted at a workbench or forge",
    "usedIn": [],
    "storage": "Keep dry in a storage chest",
    "flavor": "A castaway's bone spear: Hunts game and defends the camp. Head of bone; tier 2 workmanship.",
    "combinesWith": [
      "Iron Hammer",
      "Mango",
      "Pickled Fish"
    ],
    "season": "wet season",
    "rarityNote": "Common on this island; value 4 shells.",
    "craftingRole": "finished good"
  },
  {
    "id": "copperSpear",
    "name": "Copper Spear",
    "icon": "🔱",
    "category": "tool",
    "desc": "Hunts game and defends the camp. Head of copper; tier 3 workmanship.",
    "weight": 1.35,
    "value": 9,
    "stack": 1,
    "rarity": "common",
    "tool": "hunt",
    "power": 1.6,
    "tier": 3,
    "durability": 130,
    "tags": [
      "tool",
      "common",
      "durable"
    ],
    "source": "Crafted at a workbench or forge",
    "usedIn": [],
    "storage": "Keep dry in a storage chest",
    "flavor": "A castaway's copper spear: Hunts game and defends the camp. Head of copper; tier 3 workmanship.",
    "combinesWith": [
      "Steel Hammer",
      "Papaya",
      "Dried Seaweed"
    ],
    "season": "dry season",
    "rarityNote": "Common on this island; value 9 shells.",
    "craftingRole": "finished good"
  },
  {
    "id": "bronzeSpear",
    "name": "Bronze Spear",
    "icon": "🔱",
    "category": "tool",
    "desc": "Hunts game and defends the camp. Head of bronze; tier 4 workmanship.",
    "weight": 1.6,
    "value": 12,
    "stack": 1,
    "rarity": "uncommon",
    "tool": "hunt",
    "power": 2.0,
    "tier": 4,
    "durability": 160,
    "tags": [
      "tool",
      "uncommon",
      "durable"
    ],
    "source": "Crafted at a workbench or forge",
    "usedIn": [],
    "storage": "Keep dry in a storage chest",
    "flavor": "A castaway's bronze spear: Hunts game and defends the camp. Head of bronze; tier 4 workmanship.",
    "combinesWith": [
      "Obsidian Hammer",
      "Pineapple",
      "Toasted Nut Mix"
    ],
    "season": "fruit season",
    "rarityNote": "Uncommon on this island; value 12 shells.",
    "craftingRole": "finished good"
  },
  {
    "id": "ironSpear",
    "name": "Iron Spear",
    "icon": "🔱",
    "category": "tool",
    "desc": "Hunts game and defends the camp. Head of iron; tier 5 workmanship.",
    "weight": 1.85,
    "value": 15,
    "stack": 1,
    "rarity": "uncommon",
    "tool": "hunt",
    "power": 2.6,
    "tier": 5,
    "durability": 190,
    "tags": [
      "tool",
      "uncommon",
      "durable"
    ],
    "source": "Crafted at a workbench or forge",
    "usedIn": [],
    "storage": "Keep dry in a storage chest",
    "flavor": "A castaway's iron spear: Hunts game and defends the camp. Head of iron; tier 5 workmanship.",
    "combinesWith": [
      "Stone Shovel",
      "Breadfruit",
      "Wild Chili"
    ],
    "season": "all year",
    "rarityNote": "Uncommon on this island; value 15 shells.",
    "craftingRole": "finished good"
  },
  {
    "id": "steelSpear",
    "name": "Steel Spear",
    "icon": "🔱",
    "category": "tool",
    "desc": "Hunts game and defends the camp. Head of steel; tier 6 workmanship.",
    "weight": 2.1,
    "value": 20,
    "stack": 1,
    "rarity": "rare",
    "tool": "hunt",
    "power": 3.4,
    "tier": 6,
    "durability": 220,
    "tags": [
      "tool",
      "rare",
      "durable"
    ],
    "source": "Crafted at a workbench or forge",
    "usedIn": [],
    "storage": "Keep dry in a storage chest",
    "flavor": "A castaway's steel spear: Hunts game and defends the camp. Head of steel; tier 6 workmanship.",
    "combinesWith": [
      "Flint Shovel",
      "Taro Root",
      "Wild Ginger"
    ],
    "season": "wet season",
    "rarityNote": "Rare on this island; value 20 shells.",
    "craftingRole": "finished good"
  },
  {
    "id": "obsidianSpear",
    "name": "Obsidian Spear",
    "icon": "🔱",
    "category": "tool",
    "desc": "Hunts game and defends the camp. Head of obsidian; tier 7 workmanship.",
    "weight": 2.35,
    "value": 25,
    "stack": 1,
    "rarity": "rare",
    "tool": "hunt",
    "power": 4.2,
    "tier": 7,
    "durability": 250,
    "tags": [
      "tool",
      "rare",
      "durable"
    ],
    "source": "Crafted at a workbench or forge",
    "usedIn": [],
    "storage": "Keep dry in a storage chest",
    "flavor": "A castaway's obsidian spear: Hunts game and defends the camp. Head of obsidian; tier 7 workmanship.",
    "combinesWith": [
      "Bone Shovel",
      "Wild Yam",
      "Leaf Hat"
    ],
    "season": "dry season",
    "rarityNote": "Rare on this island; value 25 shells.",
    "craftingRole": "finished good"
  },
  {
    "id": "stoneHammer",
    "name": "Stone Hammer",
    "icon": "🔨",
    "category": "tool",
    "desc": "Drives pegs and shapes building parts. Head of stone; tier 1 workmanship.",
    "weight": 0.85,
    "value": 6,
    "stack": 1,
    "rarity": "common",
    "tool": "build",
    "power": 1.0,
    "tier": 1,
    "durability": 70,
    "tags": [
      "tool",
      "common",
      "durable"
    ],
    "source": "Crafted at a workbench or forge",
    "usedIn": [],
    "storage": "Keep dry in a storage chest",
    "flavor": "A castaway's stone hammer: Drives pegs and shapes building parts. Head of stone; tier 1 workmanship.",
    "combinesWith": [
      "Copper Shovel",
      "Jungle Berries",
      "Woven Straw Hat"
    ],
    "season": "fruit season",
    "rarityNote": "Common on this island; value 6 shells.",
    "craftingRole": "finished good"
  },
  {
    "id": "flintHammer",
    "name": "Flint Hammer",
    "icon": "🔨",
    "category": "tool",
    "desc": "Drives pegs and shapes building parts. Head of flint; tier 2 workmanship.",
    "weight": 1.1,
    "value": 7,
    "stack": 1,
    "rarity": "common",
    "tool": "build",
    "power": 1.2,
    "tier": 2,
    "durability": 100,
    "tags": [
      "tool",
      "common",
      "durable"
    ],
    "source": "Crafted at a workbench or forge",
    "usedIn": [],
    "storage": "Keep dry in a storage chest",
    "flavor": "A castaway's flint hammer: Drives pegs and shapes building parts. Head of flint; tier 2 workmanship.",
    "combinesWith": [
      "Bronze Shovel",
      "Wild Fig",
      "Fiber Shirt"
    ],
    "season": "all year",
    "rarityNote": "Common on this island; value 7 shells.",
    "craftingRole": "finished good"
  },
  {
    "id": "boneHammer",
    "name": "Bone Hammer",
    "icon": "🔨",
    "category": "tool",
    "desc": "Drives pegs and shapes building parts. Head of bone; tier 2 workmanship.",
    "weight": 1.1,
    "value": 4,
    "stack": 1,
    "rarity": "common",
    "tool": "build",
    "power": 0.8,
    "tier": 2,
    "durability": 100,
    "tags": [
      "tool",
      "common",
      "durable"
    ],
    "source": "Crafted at a workbench or forge",
    "usedIn": [],
    "storage": "Keep dry in a storage chest",
    "flavor": "A castaway's bone hammer: Drives pegs and shapes building parts. Head of bone; tier 2 workmanship.",
    "combinesWith": [
      "Iron Shovel",
      "Island Lime",
      "Leather Vest"
    ],
    "season": "wet season",
    "rarityNote": "Common on this island; value 4 shells.",
    "craftingRole": "finished good"
  },
  {
    "id": "copperHammer",
    "name": "Copper Hammer",
    "icon": "🔨",
    "category": "tool",
    "desc": "Drives pegs and shapes building parts. Head of copper; tier 3 workmanship.",
    "weight": 1.35,
    "value": 9,
    "stack": 1,
    "rarity": "common",
    "tool": "build",
    "power": 1.6,
    "tier": 3,
    "durability": 130,
    "tags": [
      "tool",
      "common",
      "durable"
    ],
    "source": "Crafted at a workbench or forge",
    "usedIn": [],
    "storage": "Keep dry in a storage chest",
    "flavor": "A castaway's copper hammer: Drives pegs and shapes building parts. Head of copper; tier 3 workmanship.",
    "combinesWith": [
      "Steel Shovel",
      "Guava",
      "Hide Boots"
    ],
    "season": "dry season",
    "rarityNote": "Common on this island; value 9 shells.",
    "craftingRole": "finished good"
  },
  {
    "id": "bronzeHammer",
    "name": "Bronze Hammer",
    "icon": "🔨",
    "category": "tool",
    "desc": "Drives pegs and shapes building parts. Head of bronze; tier 4 workmanship.",
    "weight": 1.6,
    "value": 12,
    "stack": 1,
    "rarity": "uncommon",
    "tool": "build",
    "power": 2.0,
    "tier": 4,
    "durability": 160,
    "tags": [
      "tool",
      "uncommon",
      "durable"
    ],
    "source": "Crafted at a workbench or forge",
    "usedIn": [],
    "storage": "Keep dry in a storage chest",
    "flavor": "A castaway's bronze hammer: Drives pegs and shapes building parts. Head of bronze; tier 4 workmanship.",
    "combinesWith": [
      "Obsidian Shovel",
      "Passionfruit",
      "Palm Rain Cape"
    ],
    "season": "fruit season",
    "rarityNote": "Uncommon on this island; value 12 shells.",
    "craftingRole": "finished good"
  },
  {
    "id": "ironHammer",
    "name": "Iron Hammer",
    "icon": "🔨",
    "category": "tool",
    "desc": "Drives pegs and shapes building parts. Head of iron; tier 5 workmanship.",
    "weight": 1.85,
    "value": 15,
    "stack": 1,
    "rarity": "uncommon",
    "tool": "build",
    "power": 2.6,
    "tier": 5,
    "durability": 190,
    "tags": [
      "tool",
      "uncommon",
      "durable"
    ],
    "source": "Crafted at a workbench or forge",
    "usedIn": [],
    "storage": "Keep dry in a storage chest",
    "flavor": "A castaway's iron hammer: Drives pegs and shapes building parts. Head of iron; tier 5 workmanship.",
    "combinesWith": [
      "Stone Saw",
      "Soursop",
      "Woven Backpack"
    ],
    "season": "all year",
    "rarityNote": "Uncommon on this island; value 15 shells.",
    "craftingRole": "finished good"
  },
  {
    "id": "steelHammer",
    "name": "Steel Hammer",
    "icon": "🔨",
    "category": "tool",
    "desc": "Drives pegs and shapes building parts. Head of steel; tier 6 workmanship.",
    "weight": 2.1,
    "value": 20,
    "stack": 1,
    "rarity": "rare",
    "tool": "build",
    "power": 3.4,
    "tier": 6,
    "durability": 220,
    "tags": [
      "tool",
      "rare",
      "durable"
    ],
    "source": "Crafted at a workbench or forge",
    "usedIn": [],
    "storage": "Keep dry in a storage chest",
    "flavor": "A castaway's steel hammer: Drives pegs and shapes building parts. Head of steel; tier 6 workmanship.",
    "combinesWith": [
      "Flint Saw",
      "Grilled Fish",
      "Waterskin"
    ],
    "season": "wet season",
    "rarityNote": "Rare on this island; value 20 shells.",
    "craftingRole": "finished good"
  },
  {
    "id": "obsidianHammer",
    "name": "Obsidian Hammer",
    "icon": "🔨",
    "category": "tool",
    "desc": "Drives pegs and shapes building parts. Head of obsidian; tier 7 workmanship.",
    "weight": 2.35,
    "value": 25,
    "stack": 1,
    "rarity": "rare",
    "tool": "build",
    "power": 4.2,
    "tier": 7,
    "durability": 250,
    "tags": [
      "tool",
      "rare",
      "durable"
    ],
    "source": "Crafted at a workbench or forge",
    "usedIn": [],
    "storage": "Keep dry in a storage chest",
    "flavor": "A castaway's obsidian hammer: Drives pegs and shapes building parts. Head of obsidian; tier 7 workmanship.",
    "combinesWith": [
      "Bone Saw",
      "Raw Fish",
      "Lodestone Compass"
    ],
    "season": "dry season",
    "rarityNote": "Rare on this island; value 25 shells.",
    "craftingRole": "finished good"
  },
  {
    "id": "stoneShovel",
    "name": "Stone Shovel",
    "icon": "🪏",
    "category": "tool",
    "desc": "Digs clay, roots and buried caches. Head of stone; tier 1 workmanship.",
    "weight": 0.85,
    "value": 6,
    "stack": 1,
    "rarity": "common",
    "tool": "dig",
    "power": 1.0,
    "tier": 1,
    "durability": 70,
    "tags": [
      "tool",
      "common",
      "durable"
    ],
    "source": "Crafted at a workbench or forge",
    "usedIn": [],
    "storage": "Keep dry in a storage chest",
    "flavor": "A castaway's stone shovel: Digs clay, roots and buried caches. Head of stone; tier 1 workmanship.",
    "combinesWith": [
      "Copper Saw",
      "Smoked Fish",
      "Bamboo Spyglass"
    ],
    "season": "fruit season",
    "rarityNote": "Common on this island; value 6 shells.",
    "craftingRole": "finished good"
  },
  {
    "id": "flintShovel",
    "name": "Flint Shovel",
    "icon": "🪏",
    "category": "tool",
    "desc": "Digs clay, roots and buried caches. Head of flint; tier 2 workmanship.",
    "weight": 1.1,
    "value": 7,
    "stack": 1,
    "rarity": "common",
    "tool": "dig",
    "power": 1.2,
    "tier": 2,
    "durability": 100,
    "tags": [
      "tool",
      "common",
      "durable"
    ],
    "source": "Crafted at a workbench or forge",
    "usedIn": [],
    "storage": "Keep dry in a storage chest",
    "flavor": "A castaway's flint shovel: Digs clay, roots and buried caches. Head of flint; tier 2 workmanship.",
    "combinesWith": [
      "Bronze Saw",
      "Crab",
      "Oil Lantern"
    ],
    "season": "all year",
    "rarityNote": "Common on this island; value 7 shells.",
    "craftingRole": "finished good"
  },
  {
    "id": "boneShovel",
    "name": "Bone Shovel",
    "icon": "🪏",
    "category": "tool",
    "desc": "Digs clay, roots and buried caches. Head of bone; tier 2 workmanship.",
    "weight": 1.1,
    "value": 4,
    "stack": 1,
    "rarity": "common",
    "tool": "dig",
    "power": 0.8,
    "tier": 2,
    "durability": 100,
    "tags": [
      "tool",
      "common",
      "durable"
    ],
    "source": "Crafted at a workbench or forge",
    "usedIn": [],
    "storage": "Keep dry in a storage chest",
    "flavor": "A castaway's bone shovel: Digs clay, roots and buried caches. Head of bone; tier 2 workmanship.",
    "combinesWith": [
      "Iron Saw",
      "Oyster",
      "Resin Torch"
    ],
    "season": "wet season",
    "rarityNote": "Common on this island; value 4 shells.",
    "craftingRole": "finished good"
  },
  {
    "id": "copperShovel",
    "name": "Copper Shovel",
    "icon": "🪏",
    "category": "tool",
    "desc": "Digs clay, roots and buried caches. Head of copper; tier 3 workmanship.",
    "weight": 1.35,
    "value": 9,
    "stack": 1,
    "rarity": "common",
    "tool": "dig",
    "power": 1.6,
    "tier": 3,
    "durability": 130,
    "tags": [
      "tool",
      "common",
      "durable"
    ],
    "source": "Crafted at a workbench or forge",
    "usedIn": [],
    "storage": "Keep dry in a storage chest",
    "flavor": "A castaway's copper shovel: Digs clay, roots and buried caches. Head of copper; tier 3 workmanship.",
    "combinesWith": [
      "Steel Saw",
      "Shrimp",
      "Longbow"
    ],
    "season": "dry season",
    "rarityNote": "Common on this island; value 9 shells.",
    "craftingRole": "finished good"
  },
  {
    "id": "bronzeShovel",
    "name": "Bronze Shovel",
    "icon": "🪏",
    "category": "tool",
    "desc": "Digs clay, roots and buried caches. Head of bronze; tier 4 workmanship.",
    "weight": 1.6,
    "value": 12,
    "stack": 1,
    "rarity": "uncommon",
    "tool": "dig",
    "power": 2.0,
    "tier": 4,
    "durability": 160,
    "tags": [
      "tool",
      "uncommon",
      "durable"
    ],
    "source": "Crafted at a workbench or forge",
    "usedIn": [],
    "storage": "Keep dry in a storage chest",
    "flavor": "A castaway's bronze shovel: Digs clay, roots and buried caches. Head of bronze; tier 4 workmanship.",
    "combinesWith": [
      "Obsidian Saw",
      "Lobster",
      "Feathered Arrow"
    ],
    "season": "fruit season",
    "rarityNote": "Uncommon on this island; value 12 shells.",
    "craftingRole": "finished good"
  },
  {
    "id": "ironShovel",
    "name": "Iron Shovel",
    "icon": "🪏",
    "category": "tool",
    "desc": "Digs clay, roots and buried caches. Head of iron; tier 5 workmanship.",
    "weight": 1.85,
    "value": 15,
    "stack": 1,
    "rarity": "uncommon",
    "tool": "dig",
    "power": 2.6,
    "tier": 5,
    "durability": 190,
    "tags": [
      "tool",
      "uncommon",
      "durable"
    ],
    "source": "Crafted at a workbench or forge",
    "usedIn": [],
    "storage": "Keep dry in a storage chest",
    "flavor": "A castaway's iron shovel: Digs clay, roots and buried caches. Head of iron; tier 5 workmanship.",
    "combinesWith": [
      "Bone Fishing Rod",
      "Squid",
      "Spike Trap"
    ],
    "season": "all year",
    "rarityNote": "Uncommon on this island; value 15 shells.",
    "craftingRole": "finished good"
  },
  {
    "id": "steelShovel",
    "name": "Steel Shovel",
    "icon": "🪏",
    "category": "tool",
    "desc": "Digs clay, roots and buried caches. Head of steel; tier 6 workmanship.",
    "weight": 2.1,
    "value": 20,
    "stack": 1,
    "rarity": "rare",
    "tool": "dig",
    "power": 3.4,
    "tier": 6,
    "durability": 220,
    "tags": [
      "tool",
      "rare",
      "durable"
    ],
    "source": "Crafted at a workbench or forge",
    "usedIn": [],
    "storage": "Keep dry in a storage chest",
    "flavor": "A castaway's steel shovel: Digs clay, roots and buried caches. Head of steel; tier 6 workmanship.",
    "combinesWith": [
      "Copper Fishing Rod",
      "Turtle Egg",
      "Fishing Net"
    ],
    "season": "wet season",
    "rarityNote": "Rare on this island; value 20 shells.",
    "craftingRole": "finished good"
  },
  {
    "id": "obsidianShovel",
    "name": "Obsidian Shovel",
    "icon": "🪏",
    "category": "tool",
    "desc": "Digs clay, roots and buried caches. Head of obsidian; tier 7 workmanship.",
    "weight": 2.35,
    "value": 25,
    "stack": 1,
    "rarity": "rare",
    "tool": "dig",
    "power": 4.2,
    "tier": 7,
    "durability": 250,
    "tags": [
      "tool",
      "rare",
      "durable"
    ],
    "source": "Crafted at a workbench or forge",
    "usedIn": [],
    "storage": "Keep dry in a storage chest",
    "flavor": "A castaway's obsidian shovel: Digs clay, roots and buried caches. Head of obsidian; tier 7 workmanship.",
    "combinesWith": [
      "Bronze Fishing Rod",
      "Roast Bird",
      "Raft Kit"
    ],
    "season": "dry season",
    "rarityNote": "Rare on this island; value 25 shells.",
    "craftingRole": "finished good"
  },
  {
    "id": "stoneSaw",
    "name": "Stone Saw",
    "icon": "🪚",
    "category": "tool",
    "desc": "Cuts planks and fine joinery. Head of stone; tier 1 workmanship.",
    "weight": 0.85,
    "value": 6,
    "stack": 1,
    "rarity": "common",
    "tool": "saw",
    "power": 1.0,
    "tier": 1,
    "durability": 70,
    "tags": [
      "tool",
      "common",
      "durable"
    ],
    "source": "Crafted at a workbench or forge",
    "usedIn": [],
    "storage": "Keep dry in a storage chest",
    "flavor": "A castaway's stone saw: Cuts planks and fine joinery. Head of stone; tier 1 workmanship.",
    "combinesWith": [
      "Iron Fishing Rod",
      "Roast Boar",
      "Signal Mirror"
    ],
    "season": "fruit season",
    "rarityNote": "Common on this island; value 6 shells.",
    "craftingRole": "finished good"
  },
  {
    "id": "flintSaw",
    "name": "Flint Saw",
    "icon": "🪚",
    "category": "tool",
    "desc": "Cuts planks and fine joinery. Head of flint; tier 2 workmanship.",
    "weight": 1.1,
    "value": 7,
    "stack": 1,
    "rarity": "common",
    "tool": "saw",
    "power": 1.2,
    "tier": 2,
    "durability": 100,
    "tags": [
      "tool",
      "common",
      "durable"
    ],
    "source": "Crafted at a workbench or forge",
    "usedIn": [],
    "storage": "Keep dry in a storage chest",
    "flavor": "A castaway's flint saw: Cuts planks and fine joinery. Head of flint; tier 2 workmanship.",
    "combinesWith": [
      "Steel Fishing Rod",
      "Dried Meat",
      "Signal Flare"
    ],
    "season": "all year",
    "rarityNote": "Common on this island; value 7 shells.",
    "craftingRole": "finished good"
  },
  {
    "id": "boneSaw",
    "name": "Bone Saw",
    "icon": "🪚",
    "category": "tool",
    "desc": "Cuts planks and fine joinery. Head of bone; tier 2 workmanship.",
    "weight": 1.1,
    "value": 4,
    "stack": 1,
    "rarity": "common",
    "tool": "saw",
    "power": 0.8,
    "tier": 2,
    "durability": 100,
    "tags": [
      "tool",
      "common",
      "durable"
    ],
    "source": "Crafted at a workbench or forge",
    "usedIn": [],
    "storage": "Keep dry in a storage chest",
    "flavor": "A castaway's bone saw: Cuts planks and fine joinery. Head of bone; tier 2 workmanship.",
    "combinesWith": [
      "Coconut",
      "Island Stew",
      "Island Chart"
    ],
    "season": "wet season",
    "rarityNote": "Common on this island; value 4 shells.",
    "craftingRole": "finished good"
  },
  {
    "id": "copperSaw",
    "name": "Copper Saw",
    "icon": "🪚",
    "category": "tool",
    "desc": "Cuts planks and fine joinery. Head of copper; tier 3 workmanship.",
    "weight": 1.35,
    "value": 9,
    "stack": 1,
    "rarity": "common",
    "tool": "saw",
    "power": 1.6,
    "tier": 3,
    "durability": 130,
    "tags": [
      "tool",
      "common",
      "durable"
    ],
    "source": "Crafted at a workbench or forge",
    "usedIn": [],
    "storage": "Keep dry in a storage chest",
    "flavor": "A castaway's copper saw: Cuts planks and fine joinery. Head of copper; tier 3 workmanship.",
    "combinesWith": [
      "Banana",
      "Fish Soup",
      "Castaway Journal"
    ],
    "season": "dry season",
    "rarityNote": "Common on this island; value 9 shells.",
    "craftingRole": "finished good"
  },
  {
    "id": "bronzeSaw",
    "name": "Bronze Saw",
    "icon": "🪚",
    "category": "tool",
    "desc": "Cuts planks and fine joinery. Head of bronze; tier 4 workmanship.",
    "weight": 1.6,
    "value": 12,
    "stack": 1,
    "rarity": "uncommon",
    "tool": "saw",
    "power": 2.0,
    "tier": 4,
    "durability": 160,
    "tags": [
      "tool",
      "uncommon",
      "durable"
    ],
    "source": "Crafted at a workbench or forge",
    "usedIn": [],
    "storage": "Keep dry in a storage chest",
    "flavor": "A castaway's bronze saw: Cuts planks and fine joinery. Head of bronze; tier 4 workmanship.",
    "combinesWith": [
      "Mango",
      "Palm Heart Salad",
      "Shell Amulet"
    ],
    "season": "fruit season",
    "rarityNote": "Uncommon on this island; value 12 shells.",
    "craftingRole": "finished good"
  },
  {
    "id": "ironSaw",
    "name": "Iron Saw",
    "icon": "🪚",
    "category": "tool",
    "desc": "Cuts planks and fine joinery. Head of iron; tier 5 workmanship.",
    "weight": 1.85,
    "value": 15,
    "stack": 1,
    "rarity": "uncommon",
    "tool": "saw",
    "power": 2.6,
    "tier": 5,
    "durability": 190,
    "tags": [
      "tool",
      "uncommon",
      "durable"
    ],
    "source": "Crafted at a workbench or forge",
    "usedIn": [],
    "storage": "Keep dry in a storage chest",
    "flavor": "A castaway's iron saw: Cuts planks and fine joinery. Head of iron; tier 5 workmanship.",
    "combinesWith": [
      "Papaya",
      "Honey",
      "Signal Drum"
    ],
    "season": "all year",
    "rarityNote": "Uncommon on this island; value 15 shells.",
    "craftingRole": "finished good"
  },
  {
    "id": "steelSaw",
    "name": "Steel Saw",
    "icon": "🪚",
    "category": "tool",
    "desc": "Cuts planks and fine joinery. Head of steel; tier 6 workmanship.",
    "weight": 2.1,
    "value": 20,
    "stack": 1,
    "rarity": "rare",
    "tool": "saw",
    "power": 3.4,
    "tier": 6,
    "durability": 220,
    "tags": [
      "tool",
      "rare",
      "durable"
    ],
    "source": "Crafted at a workbench or forge",
    "usedIn": [],
    "storage": "Keep dry in a storage chest",
    "flavor": "A castaway's steel saw: Cuts planks and fine joinery. Head of steel; tier 6 workmanship.",
    "combinesWith": [
      "Pineapple",
      "Coconut Water",
      "Signal Kite"
    ],
    "season": "wet season",
    "rarityNote": "Rare on this island; value 20 shells.",
    "craftingRole": "finished good"
  },
  {
    "id": "obsidianSaw",
    "name": "Obsidian Saw",
    "icon": "🪚",
    "category": "tool",
    "desc": "Cuts planks and fine joinery. Head of obsidian; tier 7 workmanship.",
    "weight": 2.35,
    "value": 25,
    "stack": 1,
    "rarity": "rare",
    "tool": "saw",
    "power": 4.2,
    "tier": 7,
    "durability": 250,
    "tags": [
      "tool",
      "rare",
      "durable"
    ],
    "source": "Crafted at a workbench or forge",
    "usedIn": [],
    "storage": "Keep dry in a storage chest",
    "flavor": "A castaway's obsidian saw: Cuts planks and fine joinery. Head of obsidian; tier 7 workmanship.",
    "combinesWith": [
      "Breadfruit",
      "Fresh Water",
      "Wood Log"
    ],
    "season": "dry season",
    "rarityNote": "Rare on this island; value 25 shells.",
    "craftingRole": "finished good"
  },
  {
    "id": "boneFishingRod",
    "name": "Bone Fishing Rod",
    "icon": "🎣",
    "category": "tool",
    "desc": "Casts a line into surf and lagoon. Head of bone; tier 2 workmanship.",
    "weight": 1.1,
    "value": 4,
    "stack": 1,
    "rarity": "common",
    "tool": "fish",
    "power": 0.8,
    "tier": 2,
    "durability": 100,
    "tags": [
      "tool",
      "common",
      "durable"
    ],
    "source": "Crafted at a workbench or forge",
    "usedIn": [],
    "storage": "Keep dry in a storage chest",
    "flavor": "A castaway's bone fishing rod: Casts a line into surf and lagoon. Head of bone; tier 2 workmanship.",
    "combinesWith": [
      "Taro Root",
      "Rain Water",
      "Stick"
    ],
    "season": "fruit season",
    "rarityNote": "Common on this island; value 4 shells.",
    "craftingRole": "finished good"
  },
  {
    "id": "copperFishingRod",
    "name": "Copper Fishing Rod",
    "icon": "🎣",
    "category": "tool",
    "desc": "Casts a line into surf and lagoon. Head of copper; tier 3 workmanship.",
    "weight": 1.35,
    "value": 9,
    "stack": 1,
    "rarity": "common",
    "tool": "fish",
    "power": 1.6,
    "tier": 3,
    "durability": 130,
    "tags": [
      "tool",
      "common",
      "durable"
    ],
    "source": "Crafted at a workbench or forge",
    "usedIn": [],
    "storage": "Keep dry in a storage chest",
    "flavor": "A castaway's copper fishing rod: Casts a line into surf and lagoon. Head of copper; tier 3 workmanship.",
    "combinesWith": [
      "Wild Yam",
      "Herb Tea",
      "Plant Fiber"
    ],
    "season": "all year",
    "rarityNote": "Common on this island; value 9 shells.",
    "craftingRole": "finished good"
  },
  {
    "id": "bronzeFishingRod",
    "name": "Bronze Fishing Rod",
    "icon": "🎣",
    "category": "tool",
    "desc": "Casts a line into surf and lagoon. Head of bronze; tier 4 workmanship.",
    "weight": 1.6,
    "value": 12,
    "stack": 1,
    "rarity": "uncommon",
    "tool": "fish",
    "power": 2.0,
    "tier": 4,
    "durability": 160,
    "tags": [
      "tool",
      "uncommon",
      "durable"
    ],
    "source": "Crafted at a workbench or forge",
    "usedIn": [],
    "storage": "Keep dry in a storage chest",
    "flavor": "A castaway's bronze fishing rod: Casts a line into surf and lagoon. Head of bronze; tier 4 workmanship.",
    "combinesWith": [
      "Jungle Berries",
      "Fruit Jam",
      "Vine"
    ],
    "season": "wet season",
    "rarityNote": "Uncommon on this island; value 12 shells.",
    "craftingRole": "finished good"
  },
  {
    "id": "ironFishingRod",
    "name": "Iron Fishing Rod",
    "icon": "🎣",
    "category": "tool",
    "desc": "Casts a line into surf and lagoon. Head of iron; tier 5 workmanship.",
    "weight": 1.85,
    "value": 15,
    "stack": 1,
    "rarity": "uncommon",
    "tool": "fish",
    "power": 2.6,
    "tier": 5,
    "durability": 190,
    "tags": [
      "tool",
      "uncommon",
      "durable"
    ],
    "source": "Crafted at a workbench or forge",
    "usedIn": [],
    "storage": "Keep dry in a storage chest",
    "flavor": "A castaway's iron fishing rod: Casts a line into surf and lagoon. Head of iron; tier 5 workmanship.",
    "combinesWith": [
      "Wild Fig",
      "Taro Flatbread",
      "Stone"
    ],
    "season": "dry season",
    "rarityNote": "Uncommon on this island; value 15 shells.",
    "craftingRole": "finished good"
  },
  {
    "id": "steelFishingRod",
    "name": "Steel Fishing Rod",
    "icon": "🎣",
    "category": "tool",
    "desc": "Casts a line into surf and lagoon. Head of steel; tier 6 workmanship.",
    "weight": 2.1,
    "value": 20,
    "stack": 1,
    "rarity": "rare",
    "tool": "fish",
    "power": 3.4,
    "tier": 6,
    "durability": 220,
    "tags": [
      "tool",
      "rare",
      "durable"
    ],
    "source": "Crafted at a workbench or forge",
    "usedIn": [],
    "storage": "Keep dry in a storage chest",
    "flavor": "A castaway's steel fishing rod: Casts a line into surf and lagoon. Head of steel; tier 6 workmanship.",
    "combinesWith": [
      "Island Lime",
      "Pickled Fish",
      "Flint Shard"
    ],
    "season": "fruit season",
    "rarityNote": "Rare on this island; value 20 shells.",
    "craftingRole": "finished good"
  },
  {
    "id": "coconut",
    "name": "Coconut",
    "icon": "🥥",
    "category": "food",
    "desc": "Restores 18 hunger, 35 thirst and 2 health when eaten.",
    "weight": 0.35,
    "value": 17,
    "stack": 99,
    "rarity": "common",
    "nutrition": 18,
    "hydration": 35,
    "heal": 2,
    "perishDays": 7,
    "tags": [
      "food",
      "common",
      "edible"
    ],
    "source": "Foraged, fished, hunted or cooked",
    "usedIn": [],
    "storage": "Eat soon or preserve by smoking/pickling",
    "flavor": "A castaway's coconut: Restores 18 hunger, 35 thirst and 2 health when eaten.",
    "combinesWith": [
      "Guava",
      "Dried Seaweed",
      "Clay"
    ],
    "season": "all year",
    "rarityNote": "Common on this island; value 17 shells.",
    "craftingRole": "finished good"
  },
  {
    "id": "banana",
    "name": "Banana",
    "icon": "🍌",
    "category": "food",
    "desc": "Restores 16 hunger, 4 thirst and 2 health when eaten.",
    "weight": 0.35,
    "value": 9,
    "stack": 99,
    "rarity": "common",
    "nutrition": 16,
    "hydration": 4,
    "heal": 2,
    "perishDays": 7,
    "tags": [
      "food",
      "common",
      "edible"
    ],
    "source": "Foraged, fished, hunted or cooked",
    "usedIn": [],
    "storage": "Eat soon or preserve by smoking/pickling",
    "flavor": "A castaway's banana: Restores 16 hunger, 4 thirst and 2 health when eaten.",
    "combinesWith": [
      "Passionfruit",
      "Toasted Nut Mix",
      "Sand"
    ],
    "season": "wet season",
    "rarityNote": "Common on this island; value 9 shells.",
    "craftingRole": "finished good"
  },
  {
    "id": "mango",
    "name": "Mango",
    "icon": "🥭",
    "category": "food",
    "desc": "Restores 20 hunger, 10 thirst and 3 health when eaten.",
    "weight": 0.35,
    "value": 12,
    "stack": 99,
    "rarity": "common",
    "nutrition": 20,
    "hydration": 10,
    "heal": 3,
    "perishDays": 7,
    "tags": [
      "food",
      "common",
      "edible"
    ],
    "source": "Foraged, fished, hunted or cooked",
    "usedIn": [
      "Boil Fruit Jam"
    ],
    "storage": "Eat soon or preserve by smoking/pickling",
    "flavor": "A castaway's mango: Restores 20 hunger, 10 thirst and 3 health when eaten.",
    "combinesWith": [
      "Soursop",
      "Wild Chili",
      "Shell"
    ],
    "season": "dry season",
    "rarityNote": "Common on this island; value 12 shells.",
    "craftingRole": "ingredient"
  },
  {
    "id": "papaya",
    "name": "Papaya",
    "icon": "🧡",
    "category": "food",
    "desc": "Restores 18 hunger, 12 thirst and 3 health when eaten.",
    "weight": 0.35,
    "value": 12,
    "stack": 99,
    "rarity": "common",
    "nutrition": 18,
    "hydration": 12,
    "heal": 3,
    "perishDays": 7,
    "tags": [
      "food",
      "common",
      "edible"
    ],
    "source": "Foraged, fished, hunted or cooked",
    "usedIn": [],
    "storage": "Eat soon or preserve by smoking/pickling",
    "flavor": "A castaway's papaya: Restores 18 hunger, 12 thirst and 3 health when eaten.",
    "combinesWith": [
      "Grilled Fish",
      "Wild Ginger",
      "Pearl"
    ],
    "season": "fruit season",
    "rarityNote": "Common on this island; value 12 shells.",
    "craftingRole": "finished good"
  },
  {
    "id": "pineapple",
    "name": "Pineapple",
    "icon": "🍍",
    "category": "food",
    "desc": "Restores 22 hunger, 16 thirst and 4 health when eaten.",
    "weight": 0.35,
    "value": 15,
    "stack": 99,
    "rarity": "common",
    "nutrition": 22,
    "hydration": 16,
    "heal": 4,
    "perishDays": 7,
    "tags": [
      "food",
      "common",
      "edible"
    ],
    "source": "Foraged, fished, hunted or cooked",
    "usedIn": [],
    "storage": "Eat soon or preserve by smoking/pickling",
    "flavor": "A castaway's pineapple: Restores 22 hunger, 16 thirst and 4 health when eaten.",
    "combinesWith": [
      "Raw Fish",
      "Leaf Hat",
      "Bone"
    ],
    "season": "all year",
    "rarityNote": "Common on this island; value 15 shells.",
    "craftingRole": "finished good"
  },
  {
    "id": "breadfruit",
    "name": "Breadfruit",
    "icon": "🍈",
    "category": "food",
    "desc": "Restores 30 hunger, 6 thirst and 5 health when eaten.",
    "weight": 0.35,
    "value": 16,
    "stack": 99,
    "rarity": "common",
    "nutrition": 30,
    "hydration": 6,
    "heal": 5,
    "perishDays": 7,
    "tags": [
      "food",
      "common",
      "edible"
    ],
    "source": "Foraged, fished, hunted or cooked",
    "usedIn": [],
    "storage": "Eat soon or preserve by smoking/pickling",
    "flavor": "A castaway's breadfruit: Restores 30 hunger, 6 thirst and 5 health when eaten.",
    "combinesWith": [
      "Smoked Fish",
      "Woven Straw Hat",
      "Animal Hide"
    ],
    "season": "wet season",
    "rarityNote": "Common on this island; value 16 shells.",
    "craftingRole": "finished good"
  },
  {
    "id": "taro",
    "name": "Taro Root",
    "icon": "🍠",
    "category": "food",
    "desc": "Restores 26 hunger, 2 thirst and 4 health when eaten.",
    "weight": 0.35,
    "value": 13,
    "stack": 99,
    "rarity": "common",
    "nutrition": 26,
    "hydration": 2,
    "heal": 4,
    "perishDays": 7,
    "tags": [
      "food",
      "common",
      "edible"
    ],
    "source": "Foraged, fished, hunted or cooked",
    "usedIn": [
      "Cook Island Stew",
      "Bake Flatbread"
    ],
    "storage": "Eat soon or preserve by smoking/pickling",
    "flavor": "A castaway's taro root: Restores 26 hunger, 2 thirst and 4 health when eaten.",
    "combinesWith": [
      "Crab",
      "Fiber Shirt",
      "Feather"
    ],
    "season": "dry season",
    "rarityNote": "Common on this island; value 13 shells.",
    "craftingRole": "ingredient"
  },
  {
    "id": "yam",
    "name": "Wild Yam",
    "icon": "🍠",
    "category": "food",
    "desc": "Restores 24 hunger, 2 thirst and 4 health when eaten.",
    "weight": 0.35,
    "value": 12,
    "stack": 99,
    "rarity": "common",
    "nutrition": 24,
    "hydration": 2,
    "heal": 4,
    "perishDays": 7,
    "tags": [
      "food",
      "common",
      "edible"
    ],
    "source": "Foraged, fished, hunted or cooked",
    "usedIn": [],
    "storage": "Eat soon or preserve by smoking/pickling",
    "flavor": "A castaway's wild yam: Restores 24 hunger, 2 thirst and 4 health when eaten.",
    "combinesWith": [
      "Oyster",
      "Leather Vest",
      "Tree Resin"
    ],
    "season": "fruit season",
    "rarityNote": "Common on this island; value 12 shells.",
    "craftingRole": "finished good"
  },
  {
    "id": "berries",
    "name": "Jungle Berries",
    "icon": "🫐",
    "category": "food",
    "desc": "Restores 10 hunger, 8 thirst and 1 health when eaten.",
    "weight": 0.35,
    "value": 7,
    "stack": 99,
    "rarity": "common",
    "nutrition": 10,
    "hydration": 8,
    "heal": 1,
    "perishDays": 7,
    "tags": [
      "food",
      "common",
      "edible"
    ],
    "source": "Foraged, fished, hunted or cooked",
    "usedIn": [
      "Crush Poultice",
      "Toss Palm Salad",
      "Toast Nut Mix"
    ],
    "storage": "Eat soon or preserve by smoking/pickling",
    "flavor": "A castaway's jungle berries: Restores 10 hunger, 8 thirst and 1 health when eaten.",
    "combinesWith": [
      "Shrimp",
      "Hide Boots",
      "Charcoal"
    ],
    "season": "all year",
    "rarityNote": "Common on this island; value 7 shells.",
    "craftingRole": "ingredient"
  },
  {
    "id": "fig",
    "name": "Wild Fig",
    "icon": "🟣",
    "category": "food",
    "desc": "Restores 12 hunger, 6 thirst and 2 health when eaten.",
    "weight": 0.35,
    "value": 7,
    "stack": 99,
    "rarity": "common",
    "nutrition": 12,
    "hydration": 6,
    "heal": 2,
    "perishDays": 7,
    "tags": [
      "food",
      "common",
      "edible"
    ],
    "source": "Foraged, fished, hunted or cooked",
    "usedIn": [],
    "storage": "Eat soon or preserve by smoking/pickling",
    "flavor": "A castaway's wild fig: Restores 12 hunger, 6 thirst and 2 health when eaten.",
    "combinesWith": [
      "Lobster",
      "Palm Rain Cape",
      "Ash"
    ],
    "season": "wet season",
    "rarityNote": "Common on this island; value 7 shells.",
    "craftingRole": "finished good"
  },
  {
    "id": "lime",
    "name": "Island Lime",
    "icon": "🍋",
    "category": "food",
    "desc": "Restores 6 hunger, 10 thirst and 2 health when eaten.",
    "weight": 0.35,
    "value": 5,
    "stack": 99,
    "rarity": "common",
    "nutrition": 6,
    "hydration": 10,
    "heal": 2,
    "perishDays": 7,
    "tags": [
      "food",
      "common",
      "edible"
    ],
    "source": "Foraged, fished, hunted or cooked",
    "usedIn": [
      "Pickle Fish",
      "Toss Palm Salad"
    ],
    "storage": "Eat soon or preserve by smoking/pickling",
    "flavor": "A castaway's island lime: Restores 6 hunger, 10 thirst and 2 health when eaten.",
    "combinesWith": [
      "Squid",
      "Woven Backpack",
      "Copper Ore"
    ],
    "season": "dry season",
    "rarityNote": "Common on this island; value 5 shells.",
    "craftingRole": "ingredient"
  },
  {
    "id": "guava",
    "name": "Guava",
    "icon": "🍐",
    "category": "food",
    "desc": "Restores 14 hunger, 9 thirst and 3 health when eaten.",
    "weight": 0.35,
    "value": 9,
    "stack": 99,
    "rarity": "common",
    "nutrition": 14,
    "hydration": 9,
    "heal": 3,
    "perishDays": 7,
    "tags": [
      "food",
      "common",
      "edible"
    ],
    "source": "Foraged, fished, hunted or cooked",
    "usedIn": [],
    "storage": "Eat soon or preserve by smoking/pickling",
    "flavor": "A castaway's guava: Restores 14 hunger, 9 thirst and 3 health when eaten.",
    "combinesWith": [
      "Turtle Egg",
      "Waterskin",
      "Tin Ore"
    ],
    "season": "fruit season",
    "rarityNote": "Common on this island; value 9 shells.",
    "craftingRole": "finished good"
  },
  {
    "id": "passionfruit",
    "name": "Passionfruit",
    "icon": "🟪",
    "category": "food",
    "desc": "Restores 12 hunger, 12 thirst and 3 health when eaten.",
    "weight": 0.35,
    "value": 9,
    "stack": 99,
    "rarity": "common",
    "nutrition": 12,
    "hydration": 12,
    "heal": 3,
    "perishDays": 7,
    "tags": [
      "food",
      "common",
      "edible"
    ],
    "source": "Foraged, fished, hunted or cooked",
    "usedIn": [],
    "storage": "Eat soon or preserve by smoking/pickling",
    "flavor": "A castaway's passionfruit: Restores 12 hunger, 12 thirst and 3 health when eaten.",
    "combinesWith": [
      "Roast Bird",
      "Lodestone Compass",
      "Iron Ore"
    ],
    "season": "all year",
    "rarityNote": "Common on this island; value 9 shells.",
    "craftingRole": "finished good"
  },
  {
    "id": "soursop",
    "name": "Soursop",
    "icon": "🍏",
    "category": "food",
    "desc": "Restores 18 hunger, 14 thirst and 4 health when eaten.",
    "weight": 0.35,
    "value": 12,
    "stack": 99,
    "rarity": "common",
    "nutrition": 18,
    "hydration": 14,
    "heal": 4,
    "perishDays": 7,
    "tags": [
      "food",
      "common",
      "edible"
    ],
    "source": "Foraged, fished, hunted or cooked",
    "usedIn": [],
    "storage": "Eat soon or preserve by smoking/pickling",
    "flavor": "A castaway's soursop: Restores 18 hunger, 14 thirst and 4 health when eaten.",
    "combinesWith": [
      "Roast Boar",
      "Bamboo Spyglass",
      "Obsidian Shard"
    ],
    "season": "wet season",
    "rarityNote": "Common on this island; value 12 shells.",
    "craftingRole": "finished good"
  },
  {
    "id": "cookedFish",
    "name": "Grilled Fish",
    "icon": "🐟",
    "category": "food",
    "desc": "Restores 38 hunger, 2 thirst and 8 health when eaten.",
    "weight": 0.35,
    "value": 19,
    "stack": 99,
    "rarity": "common",
    "nutrition": 38,
    "hydration": 2,
    "heal": 8,
    "perishDays": 7,
    "tags": [
      "food",
      "common",
      "edible"
    ],
    "source": "Foraged, fished, hunted or cooked",
    "usedIn": [],
    "storage": "Eat soon or preserve by smoking/pickling",
    "flavor": "A castaway's grilled fish: Restores 38 hunger, 2 thirst and 8 health when eaten.",
    "combinesWith": [
      "Dried Meat",
      "Oil Lantern",
      "Quartz Crystal"
    ],
    "season": "dry season",
    "rarityNote": "Common on this island; value 19 shells.",
    "craftingRole": "finished good"
  },
  {
    "id": "rawFish",
    "name": "Raw Fish",
    "icon": "🐠",
    "category": "food",
    "desc": "Restores 16 hunger, 4 thirst and 0 health when eaten.",
    "weight": 0.35,
    "value": 9,
    "stack": 99,
    "rarity": "common",
    "nutrition": 16,
    "hydration": 4,
    "heal": 0,
    "perishDays": 3,
    "tags": [
      "food",
      "common",
      "edible"
    ],
    "source": "Foraged, fished, hunted or cooked",
    "usedIn": [
      "Grill Fish",
      "Smoke Fish",
      "Pickle Fish",
      "Cook Fish Soup"
    ],
    "storage": "Eat soon or preserve by smoking/pickling",
    "flavor": "A castaway's raw fish: Restores 16 hunger, 4 thirst and 0 health when eaten.",
    "combinesWith": [
      "Island Stew",
      "Resin Torch",
      "Sulfur"
    ],
    "season": "fruit season",
    "rarityNote": "Common on this island; value 9 shells.",
    "craftingRole": "ingredient"
  },
  {
    "id": "smokedFish",
    "name": "Smoked Fish",
    "icon": "🍣",
    "category": "food",
    "desc": "Restores 34 hunger, 0 thirst and 10 health when eaten.",
    "weight": 0.35,
    "value": 17,
    "stack": 99,
    "rarity": "common",
    "nutrition": 34,
    "hydration": 0,
    "heal": 10,
    "perishDays": 30,
    "tags": [
      "food",
      "common",
      "edible"
    ],
    "source": "Foraged, fished, hunted or cooked",
    "usedIn": [],
    "storage": "Eat soon or preserve by smoking/pickling",
    "flavor": "A castaway's smoked fish: Restores 34 hunger, 0 thirst and 10 health when eaten.",
    "combinesWith": [
      "Fish Soup",
      "Longbow",
      "Sea Salt"
    ],
    "season": "all year",
    "rarityNote": "Common on this island; value 17 shells.",
    "craftingRole": "finished good"
  },
  {
    "id": "crab",
    "name": "Crab",
    "icon": "🦀",
    "category": "food",
    "desc": "Restores 26 hunger, 4 thirst and 6 health when eaten.",
    "weight": 0.35,
    "value": 14,
    "stack": 99,
    "rarity": "common",
    "nutrition": 26,
    "hydration": 4,
    "heal": 6,
    "perishDays": 7,
    "tags": [
      "food",
      "common",
      "edible"
    ],
    "source": "Foraged, fished, hunted or cooked",
    "usedIn": [
      "Cook Island Stew"
    ],
    "storage": "Eat soon or preserve by smoking/pickling",
    "flavor": "A castaway's crab: Restores 26 hunger, 4 thirst and 6 health when eaten.",
    "combinesWith": [
      "Palm Heart Salad",
      "Feathered Arrow",
      "Coconut Husk"
    ],
    "season": "wet season",
    "rarityNote": "Common on this island; value 14 shells.",
    "craftingRole": "ingredient"
  },
  {
    "id": "oyster",
    "name": "Oyster",
    "icon": "🦪",
    "category": "food",
    "desc": "Restores 12 hunger, 8 thirst and 5 health when eaten.",
    "weight": 0.35,
    "value": 8,
    "stack": 99,
    "rarity": "common",
    "nutrition": 12,
    "hydration": 8,
    "heal": 5,
    "perishDays": 7,
    "tags": [
      "food",
      "common",
      "edible"
    ],
    "source": "Foraged, fished, hunted or cooked",
    "usedIn": [],
    "storage": "Eat soon or preserve by smoking/pickling",
    "flavor": "A castaway's oyster: Restores 12 hunger, 8 thirst and 5 health when eaten.",
    "combinesWith": [
      "Honey",
      "Spike Trap",
      "Bamboo Pole"
    ],
    "season": "dry season",
    "rarityNote": "Common on this island; value 8 shells.",
    "craftingRole": "finished good"
  },
  {
    "id": "shrimp",
    "name": "Shrimp",
    "icon": "🦐",
    "category": "food",
    "desc": "Restores 18 hunger, 6 thirst and 6 health when eaten.",
    "weight": 0.35,
    "value": 10,
    "stack": 99,
    "rarity": "common",
    "nutrition": 18,
    "hydration": 6,
    "heal": 6,
    "perishDays": 7,
    "tags": [
      "food",
      "common",
      "edible"
    ],
    "source": "Foraged, fished, hunted or cooked",
    "usedIn": [],
    "storage": "Eat soon or preserve by smoking/pickling",
    "flavor": "A castaway's shrimp: Restores 18 hunger, 6 thirst and 6 health when eaten.",
    "combinesWith": [
      "Coconut Water",
      "Fishing Net",
      "Palm Leaf"
    ],
    "season": "fruit season",
    "rarityNote": "Common on this island; value 10 shells.",
    "craftingRole": "finished good"
  },
  {
    "id": "lobster",
    "name": "Lobster",
    "icon": "🦞",
    "category": "food",
    "desc": "Restores 40 hunger, 4 thirst and 14 health when eaten.",
    "weight": 0.35,
    "value": 21,
    "stack": 99,
    "rarity": "common",
    "nutrition": 40,
    "hydration": 4,
    "heal": 14,
    "perishDays": 7,
    "tags": [
      "food",
      "common",
      "edible"
    ],
    "source": "Foraged, fished, hunted or cooked",
    "usedIn": [],
    "storage": "Eat soon or preserve by smoking/pickling",
    "flavor": "A castaway's lobster: Restores 40 hunger, 4 thirst and 14 health when eaten.",
    "combinesWith": [
      "Fresh Water",
      "Raft Kit",
      "Seaweed"
    ],
    "season": "all year",
    "rarityNote": "Common on this island; value 21 shells.",
    "craftingRole": "finished good"
  },
  {
    "id": "squid",
    "name": "Squid",
    "icon": "🦑",
    "category": "food",
    "desc": "Restores 28 hunger, 6 thirst and 8 health when eaten.",
    "weight": 0.35,
    "value": 15,
    "stack": 99,
    "rarity": "common",
    "nutrition": 28,
    "hydration": 6,
    "heal": 8,
    "perishDays": 7,
    "tags": [
      "food",
      "common",
      "edible"
    ],
    "source": "Foraged, fished, hunted or cooked",
    "usedIn": [],
    "storage": "Eat soon or preserve by smoking/pickling",
    "flavor": "A castaway's squid: Restores 28 hunger, 6 thirst and 8 health when eaten.",
    "combinesWith": [
      "Rain Water",
      "Signal Mirror",
      "Coral Fragment"
    ],
    "season": "wet season",
    "rarityNote": "Common on this island; value 15 shells.",
    "craftingRole": "finished good"
  },
  {
    "id": "turtleEgg",
    "name": "Turtle Egg",
    "icon": "🥚",
    "category": "food",
    "desc": "Restores 20 hunger, 6 thirst and 4 health when eaten.",
    "weight": 0.35,
    "value": 11,
    "stack": 99,
    "rarity": "common",
    "nutrition": 20,
    "hydration": 6,
    "heal": 4,
    "perishDays": 7,
    "tags": [
      "food",
      "common",
      "edible"
    ],
    "source": "Foraged, fished, hunted or cooked",
    "usedIn": [],
    "storage": "Eat soon or preserve by smoking/pickling",
    "flavor": "A castaway's turtle egg: Restores 20 hunger, 6 thirst and 4 health when eaten.",
    "combinesWith": [
      "Herb Tea",
      "Signal Flare",
      "Driftwood"
    ],
    "season": "dry season",
    "rarityNote": "Common on this island; value 11 shells.",
    "craftingRole": "finished good"
  },
  {
    "id": "roastBird",
    "name": "Roast Bird",
    "icon": "🍗",
    "category": "food",
    "desc": "Restores 42 hunger, 0 thirst and 10 health when eaten.",
    "weight": 0.35,
    "value": 21,
    "stack": 99,
    "rarity": "common",
    "nutrition": 42,
    "hydration": 0,
    "heal": 10,
    "perishDays": 7,
    "tags": [
      "food",
      "common",
      "edible"
    ],
    "source": "Foraged, fished, hunted or cooked",
    "usedIn": [],
    "storage": "Eat soon or preserve by smoking/pickling",
    "flavor": "A castaway's roast bird: Restores 42 hunger, 0 thirst and 10 health when eaten.",
    "combinesWith": [
      "Fruit Jam",
      "Island Chart",
      "Pine Tar"
    ],
    "season": "fruit season",
    "rarityNote": "Common on this island; value 21 shells.",
    "craftingRole": "finished good"
  },
  {
    "id": "roastBoar",
    "name": "Roast Boar",
    "icon": "🍖",
    "category": "food",
    "desc": "Restores 55 hunger, 0 thirst and 14 health when eaten.",
    "weight": 0.35,
    "value": 27,
    "stack": 99,
    "rarity": "common",
    "nutrition": 55,
    "hydration": 0,
    "heal": 14,
    "perishDays": 7,
    "tags": [
      "food",
      "common",
      "edible"
    ],
    "source": "Foraged, fished, hunted or cooked",
    "usedIn": [
      "Dry Meat"
    ],
    "storage": "Eat soon or preserve by smoking/pickling",
    "flavor": "A castaway's roast boar: Restores 55 hunger, 0 thirst and 14 health when eaten.",
    "combinesWith": [
      "Taro Flatbread",
      "Castaway Journal",
      "Beeswax"
    ],
    "season": "all year",
    "rarityNote": "Common on this island; value 27 shells.",
    "craftingRole": "ingredient"
  },
  {
    "id": "driedMeat",
    "name": "Dried Meat",
    "icon": "🥓",
    "category": "food",
    "desc": "Restores 36 hunger, 0 thirst and 12 health when eaten.",
    "weight": 0.35,
    "value": 18,
    "stack": 99,
    "rarity": "common",
    "nutrition": 36,
    "hydration": 0,
    "heal": 12,
    "perishDays": 30,
    "tags": [
      "food",
      "common",
      "edible"
    ],
    "source": "Foraged, fished, hunted or cooked",
    "usedIn": [],
    "storage": "Eat soon or preserve by smoking/pickling",
    "flavor": "A castaway's dried meat: Restores 36 hunger, 0 thirst and 12 health when eaten.",
    "combinesWith": [
      "Pickled Fish",
      "Shell Amulet",
      "Honeycomb"
    ],
    "season": "wet season",
    "rarityNote": "Common on this island; value 18 shells.",
    "craftingRole": "finished good"
  },
  {
    "id": "stew",
    "name": "Island Stew",
    "icon": "🍲",
    "category": "food",
    "desc": "Restores 60 hunger, 25 thirst and 16 health when eaten.",
    "weight": 0.35,
    "value": 36,
    "stack": 99,
    "rarity": "common",
    "nutrition": 60,
    "hydration": 25,
    "heal": 16,
    "perishDays": 7,
    "tags": [
      "food",
      "common",
      "edible"
    ],
    "source": "Foraged, fished, hunted or cooked",
    "usedIn": [],
    "storage": "Eat soon or preserve by smoking/pickling",
    "flavor": "A castaway's island stew: Restores 60 hunger, 25 thirst and 16 health when eaten.",
    "combinesWith": [
      "Dried Seaweed",
      "Signal Drum",
      "Bird Egg"
    ],
    "season": "dry season",
    "rarityNote": "Common on this island; value 36 shells.",
    "craftingRole": "finished good"
  },
  {
    "id": "soup",
    "name": "Fish Soup",
    "icon": "🥣",
    "category": "food",
    "desc": "Restores 44 hunger, 35 thirst and 12 health when eaten.",
    "weight": 0.35,
    "value": 30,
    "stack": 99,
    "rarity": "common",
    "nutrition": 44,
    "hydration": 35,
    "heal": 12,
    "perishDays": 7,
    "tags": [
      "food",
      "common",
      "edible"
    ],
    "source": "Foraged, fished, hunted or cooked",
    "usedIn": [],
    "storage": "Eat soon or preserve by smoking/pickling",
    "flavor": "A castaway's fish soup: Restores 44 hunger, 35 thirst and 12 health when eaten.",
    "combinesWith": [
      "Toasted Nut Mix",
      "Signal Kite",
      "Guano"
    ],
    "season": "fruit season",
    "rarityNote": "Common on this island; value 30 shells.",
    "craftingRole": "finished good"
  },
  {
    "id": "salad",
    "name": "Palm Heart Salad",
    "icon": "🥗",
    "category": "food",
    "desc": "Restores 24 hunger, 18 thirst and 8 health when eaten.",
    "weight": 0.35,
    "value": 16,
    "stack": 99,
    "rarity": "common",
    "nutrition": 24,
    "hydration": 18,
    "heal": 8,
    "perishDays": 7,
    "tags": [
      "food",
      "common",
      "edible"
    ],
    "source": "Foraged, fished, hunted or cooked",
    "usedIn": [],
    "storage": "Eat soon or preserve by smoking/pickling",
    "flavor": "A castaway's palm heart salad: Restores 24 hunger, 18 thirst and 8 health when eaten.",
    "combinesWith": [
      "Wild Chili",
      "Wood Log",
      "Magnetite"
    ],
    "season": "all year",
    "rarityNote": "Common on this island; value 16 shells.",
    "craftingRole": "finished good"
  },
  {
    "id": "honey",
    "name": "Honey",
    "icon": "🍯",
    "category": "food",
    "desc": "Restores 20 hunger, 2 thirst and 10 health when eaten.",
    "weight": 0.35,
    "value": 10,
    "stack": 99,
    "rarity": "common",
    "nutrition": 20,
    "hydration": 2,
    "heal": 10,
    "perishDays": 7,
    "tags": [
      "food",
      "common",
      "edible"
    ],
    "source": "Foraged, fished, hunted or cooked",
    "usedIn": [
      "Brew Tonic",
      "Boil Fruit Jam"
    ],
    "storage": "Eat soon or preserve by smoking/pickling",
    "flavor": "A castaway's honey: Restores 20 hunger, 2 thirst and 10 health when eaten.",
    "combinesWith": [
      "Wild Ginger",
      "Stick",
      "Amber"
    ],
    "season": "wet season",
    "rarityNote": "Common on this island; value 10 shells.",
    "craftingRole": "ingredient"
  },
  {
    "id": "coconutWater",
    "name": "Coconut Water",
    "icon": "🧉",
    "category": "food",
    "desc": "Restores 4 hunger, 45 thirst and 3 health when eaten.",
    "weight": 0.35,
    "value": 13,
    "stack": 99,
    "rarity": "common",
    "nutrition": 4,
    "hydration": 45,
    "heal": 3,
    "perishDays": 7,
    "tags": [
      "food",
      "common",
      "edible"
    ],
    "source": "Foraged, fished, hunted or cooked",
    "usedIn": [
      "Cook Island Stew"
    ],
    "storage": "Eat soon or preserve by smoking/pickling",
    "flavor": "A castaway's coconut water: Restores 4 hunger, 45 thirst and 3 health when eaten.",
    "combinesWith": [
      "Leaf Hat",
      "Plant Fiber",
      "Jade Pebble"
    ],
    "season": "dry season",
    "rarityNote": "Common on this island; value 13 shells.",
    "craftingRole": "ingredient"
  },
  {
    "id": "freshWater",
    "name": "Fresh Water",
    "icon": "💧",
    "category": "food",
    "desc": "Restores 0 hunger, 50 thirst and 1 health when eaten.",
    "weight": 0.35,
    "value": 12,
    "stack": 99,
    "rarity": "common",
    "nutrition": 0,
    "hydration": 50,
    "heal": 1,
    "perishDays": 7,
    "tags": [
      "food",
      "common",
      "edible"
    ],
    "source": "Foraged, fished, hunted or cooked",
    "usedIn": [
      "Brew Antidote",
      "Brew Tonic",
      "Steep Herb Tea",
      "Cook Fish Soup"
    ],
    "storage": "Eat soon or preserve by smoking/pickling",
    "flavor": "A castaway's fresh water: Restores 0 hunger, 50 thirst and 1 health when eaten.",
    "combinesWith": [
      "Woven Straw Hat",
      "Vine",
      "Gold Nugget"
    ],
    "season": "fruit season",
    "rarityNote": "Common on this island; value 12 shells.",
    "craftingRole": "ingredient"
  },
  {
    "id": "rainWater",
    "name": "Rain Water",
    "icon": "🌧️",
    "category": "food",
    "desc": "Restores 0 hunger, 45 thirst and 1 health when eaten.",
    "weight": 0.35,
    "value": 11,
    "stack": 99,
    "rarity": "common",
    "nutrition": 0,
    "hydration": 45,
    "heal": 1,
    "perishDays": 7,
    "tags": [
      "food",
      "common",
      "edible"
    ],
    "source": "Foraged, fished, hunted or cooked",
    "usedIn": [],
    "storage": "Eat soon or preserve by smoking/pickling",
    "flavor": "A castaway's rain water: Restores 0 hunger, 45 thirst and 1 health when eaten.",
    "combinesWith": [
      "Fiber Shirt",
      "Stone",
      "Silver Ore"
    ],
    "season": "all year",
    "rarityNote": "Common on this island; value 11 shells.",
    "craftingRole": "finished good"
  },
  {
    "id": "herbTea",
    "name": "Herb Tea",
    "icon": "🍵",
    "category": "food",
    "desc": "Restores 2 hunger, 30 thirst and 10 health when eaten.",
    "weight": 0.35,
    "value": 8,
    "stack": 99,
    "rarity": "common",
    "nutrition": 2,
    "hydration": 30,
    "heal": 10,
    "perishDays": 7,
    "tags": [
      "food",
      "common",
      "edible"
    ],
    "source": "Foraged, fished, hunted or cooked",
    "usedIn": [],
    "storage": "Eat soon or preserve by smoking/pickling",
    "flavor": "A castaway's herb tea: Restores 2 hunger, 30 thirst and 10 health when eaten.",
    "combinesWith": [
      "Leather Vest",
      "Flint Shard",
      "Flax Linen"
    ],
    "season": "wet season",
    "rarityNote": "Common on this island; value 8 shells.",
    "craftingRole": "finished good"
  },
  {
    "id": "fruitJam",
    "name": "Fruit Jam",
    "icon": "🫙",
    "category": "food",
    "desc": "Restores 28 hunger, 6 thirst and 12 health when eaten.",
    "weight": 0.35,
    "value": 15,
    "stack": 99,
    "rarity": "common",
    "nutrition": 28,
    "hydration": 6,
    "heal": 12,
    "perishDays": 7,
    "tags": [
      "food",
      "common",
      "edible"
    ],
    "source": "Foraged, fished, hunted or cooked",
    "usedIn": [],
    "storage": "Eat soon or preserve by smoking/pickling",
    "flavor": "A castaway's fruit jam: Restores 28 hunger, 6 thirst and 12 health when eaten.",
    "combinesWith": [
      "Hide Boots",
      "Clay",
      "Rope"
    ],
    "season": "dry season",
    "rarityNote": "Common on this island; value 15 shells.",
    "craftingRole": "finished good"
  },
  {
    "id": "flatbread",
    "name": "Taro Flatbread",
    "icon": "🫓",
    "category": "food",
    "desc": "Restores 34 hunger, 0 thirst and 8 health when eaten.",
    "weight": 0.35,
    "value": 17,
    "stack": 99,
    "rarity": "common",
    "nutrition": 34,
    "hydration": 0,
    "heal": 8,
    "perishDays": 7,
    "tags": [
      "food",
      "common",
      "edible"
    ],
    "source": "Foraged, fished, hunted or cooked",
    "usedIn": [],
    "storage": "Eat soon or preserve by smoking/pickling",
    "flavor": "A castaway's taro flatbread: Restores 34 hunger, 0 thirst and 8 health when eaten.",
    "combinesWith": [
      "Palm Rain Cape",
      "Sand",
      "Iron Nail"
    ],
    "season": "fruit season",
    "rarityNote": "Common on this island; value 17 shells.",
    "craftingRole": "finished good"
  },
  {
    "id": "pickledFish",
    "name": "Pickled Fish",
    "icon": "🫙",
    "category": "food",
    "desc": "Restores 32 hunger, 4 thirst and 11 health when eaten.",
    "weight": 0.35,
    "value": 17,
    "stack": 99,
    "rarity": "common",
    "nutrition": 32,
    "hydration": 4,
    "heal": 11,
    "perishDays": 30,
    "tags": [
      "food",
      "common",
      "edible"
    ],
    "source": "Foraged, fished, hunted or cooked",
    "usedIn": [],
    "storage": "Eat soon or preserve by smoking/pickling",
    "flavor": "A castaway's pickled fish: Restores 32 hunger, 4 thirst and 11 health when eaten.",
    "combinesWith": [
      "Woven Backpack",
      "Shell",
      "Wooden Plank"
    ],
    "season": "all year",
    "rarityNote": "Common on this island; value 17 shells.",
    "craftingRole": "finished good"
  },
  {
    "id": "seaweedSnack",
    "name": "Dried Seaweed",
    "icon": "🍙",
    "category": "food",
    "desc": "Restores 12 hunger, 0 thirst and 5 health when eaten.",
    "weight": 0.35,
    "value": 6,
    "stack": 99,
    "rarity": "common",
    "nutrition": 12,
    "hydration": 0,
    "heal": 5,
    "perishDays": 7,
    "tags": [
      "food",
      "common",
      "edible"
    ],
    "source": "Foraged, fished, hunted or cooked",
    "usedIn": [],
    "storage": "Eat soon or preserve by smoking/pickling",
    "flavor": "A castaway's dried seaweed: Restores 12 hunger, 0 thirst and 5 health when eaten.",
    "combinesWith": [
      "Waterskin",
      "Pearl",
      "Fired Brick"
    ],
    "season": "wet season",
    "rarityNote": "Common on this island; value 6 shells.",
    "craftingRole": "finished good"
  },
  {
    "id": "nutMix",
    "name": "Toasted Nut Mix",
    "icon": "🥜",
    "category": "food",
    "desc": "Restores 26 hunger, 0 thirst and 9 health when eaten.",
    "weight": 0.35,
    "value": 13,
    "stack": 99,
    "rarity": "common",
    "nutrition": 26,
    "hydration": 0,
    "heal": 9,
    "perishDays": 7,
    "tags": [
      "food",
      "common",
      "edible"
    ],
    "source": "Foraged, fished, hunted or cooked",
    "usedIn": [],
    "storage": "Eat soon or preserve by smoking/pickling",
    "flavor": "A castaway's toasted nut mix: Restores 26 hunger, 0 thirst and 9 health when eaten.",
    "combinesWith": [
      "Lodestone Compass",
      "Bone",
      "Glass Pane"
    ],
    "season": "dry season",
    "rarityNote": "Common on this island; value 13 shells.",
    "craftingRole": "finished good"
  },
  {
    "id": "chili",
    "name": "Wild Chili",
    "icon": "🌶️",
    "category": "food",
    "desc": "Restores 4 hunger, 0 thirst and 6 health when eaten.",
    "weight": 0.35,
    "value": 2,
    "stack": 99,
    "rarity": "common",
    "nutrition": 4,
    "hydration": 0,
    "heal": 6,
    "perishDays": 7,
    "tags": [
      "food",
      "common",
      "edible"
    ],
    "source": "Foraged, fished, hunted or cooked",
    "usedIn": [
      "Brew Antidote",
      "Cook Island Stew"
    ],
    "storage": "Eat soon or preserve by smoking/pickling",
    "flavor": "A castaway's wild chili: Restores 4 hunger, 0 thirst and 6 health when eaten.",
    "combinesWith": [
      "Bamboo Spyglass",
      "Animal Hide",
      "Leather"
    ],
    "season": "fruit season",
    "rarityNote": "Common on this island; value 2 shells.",
    "craftingRole": "ingredient"
  },
  {
    "id": "ginger",
    "name": "Wild Ginger",
    "icon": "🫚",
    "category": "food",
    "desc": "Restores 6 hunger, 4 thirst and 8 health when eaten.",
    "weight": 0.35,
    "value": 4,
    "stack": 99,
    "rarity": "common",
    "nutrition": 6,
    "hydration": 4,
    "heal": 8,
    "perishDays": 7,
    "tags": [
      "food",
      "common",
      "edible"
    ],
    "source": "Foraged, fished, hunted or cooked",
    "usedIn": [
      "Brew Antidote",
      "Brew Tonic"
    ],
    "storage": "Eat soon or preserve by smoking/pickling",
    "flavor": "A castaway's wild ginger: Restores 6 hunger, 4 thirst and 8 health when eaten.",
    "combinesWith": [
      "Oil Lantern",
      "Feather",
      "Bark Paper"
    ],
    "season": "all year",
    "rarityNote": "Common on this island; value 4 shells.",
    "craftingRole": "ingredient"
  },
  {
    "id": "leafHat",
    "name": "Leaf Hat",
    "icon": "👒",
    "category": "gear",
    "desc": "Shade that keeps sunstroke away.",
    "weight": 0.8,
    "value": 6,
    "stack": 20,
    "rarity": "common",
    "armor": 2,
    "tags": [
      "gear",
      "common",
      "durable"
    ],
    "source": "Crafted, then carried or worn",
    "usedIn": [],
    "storage": "Keep dry in a storage chest",
    "flavor": "A castaway's leaf hat: Shade that keeps sunstroke away.",
    "combinesWith": [
      "Resin Torch",
      "Tree Resin",
      "Squid Ink"
    ],
    "season": "wet season",
    "rarityNote": "Common on this island; value 6 shells.",
    "craftingRole": "finished good"
  },
  {
    "id": "strawHat",
    "name": "Woven Straw Hat",
    "icon": "🎩",
    "category": "gear",
    "desc": "Tight weave, broad brim.",
    "weight": 0.8,
    "value": 12,
    "stack": 20,
    "rarity": "common",
    "armor": 4,
    "tags": [
      "gear",
      "common",
      "durable"
    ],
    "source": "Crafted, then carried or worn",
    "usedIn": [],
    "storage": "Keep dry in a storage chest",
    "flavor": "A castaway's woven straw hat: Tight weave, broad brim.",
    "combinesWith": [
      "Longbow",
      "Charcoal",
      "Black Powder"
    ],
    "season": "dry season",
    "rarityNote": "Common on this island; value 12 shells.",
    "craftingRole": "finished good"
  },
  {
    "id": "fiberShirt",
    "name": "Fiber Shirt",
    "icon": "👕",
    "category": "gear",
    "desc": "Rough but breathable.",
    "weight": 0.8,
    "value": 14,
    "stack": 20,
    "rarity": "common",
    "armor": 3,
    "tags": [
      "gear",
      "common",
      "durable"
    ],
    "source": "Crafted, then carried or worn",
    "usedIn": [],
    "storage": "Keep dry in a storage chest",
    "flavor": "A castaway's fiber shirt: Rough but breathable.",
    "combinesWith": [
      "Feathered Arrow",
      "Ash",
      "Fish Oil"
    ],
    "season": "fruit season",
    "rarityNote": "Common on this island; value 14 shells.",
    "craftingRole": "finished good"
  },
  {
    "id": "leatherVest",
    "name": "Leather Vest",
    "icon": "🦺",
    "category": "gear",
    "desc": "Turns thorns and glancing bites.",
    "weight": 0.8,
    "value": 30,
    "stack": 1,
    "rarity": "uncommon",
    "armor": 8,
    "tags": [
      "gear",
      "uncommon",
      "durable"
    ],
    "source": "Crafted, then carried or worn",
    "usedIn": [],
    "storage": "Keep dry in a storage chest",
    "flavor": "A castaway's leather vest: Turns thorns and glancing bites.",
    "combinesWith": [
      "Spike Trap",
      "Copper Ore",
      "Ash Soap"
    ],
    "season": "all year",
    "rarityNote": "Uncommon on this island; value 30 shells.",
    "craftingRole": "finished good"
  },
  {
    "id": "hideBoots",
    "name": "Hide Boots",
    "icon": "🥾",
    "category": "gear",
    "desc": "Coral and thorn proof soles.",
    "weight": 0.8,
    "value": 22,
    "stack": 1,
    "rarity": "uncommon",
    "armor": 5,
    "tags": [
      "gear",
      "uncommon",
      "durable"
    ],
    "source": "Crafted, then carried or worn",
    "usedIn": [],
    "storage": "Keep dry in a storage chest",
    "flavor": "A castaway's hide boots: Coral and thorn proof soles.",
    "combinesWith": [
      "Fishing Net",
      "Tin Ore",
      "Fiber Bandage"
    ],
    "season": "wet season",
    "rarityNote": "Uncommon on this island; value 22 shells.",
    "craftingRole": "finished good"
  },
  {
    "id": "rainCape",
    "name": "Palm Rain Cape",
    "icon": "🧥",
    "category": "gear",
    "desc": "Sheds a tropical downpour.",
    "weight": 0.8,
    "value": 18,
    "stack": 1,
    "rarity": "common",
    "armor": 6,
    "tags": [
      "gear",
      "common",
      "durable"
    ],
    "source": "Crafted, then carried or worn",
    "usedIn": [],
    "storage": "Keep dry in a storage chest",
    "flavor": "A castaway's palm rain cape: Sheds a tropical downpour.",
    "combinesWith": [
      "Raft Kit",
      "Iron Ore",
      "Herb Poultice"
    ],
    "season": "dry season",
    "rarityNote": "Common on this island; value 18 shells.",
    "craftingRole": "finished good"
  },
  {
    "id": "backpack",
    "name": "Woven Backpack",
    "icon": "🎒",
    "category": "gear",
    "desc": "Carry far more, far further.",
    "weight": 0.8,
    "value": 40,
    "stack": 1,
    "rarity": "uncommon",
    "armor": 0,
    "tags": [
      "gear",
      "uncommon",
      "durable"
    ],
    "source": "Crafted, then carried or worn",
    "usedIn": [],
    "storage": "Keep dry in a storage chest",
    "flavor": "A castaway's woven backpack: Carry far more, far further.",
    "combinesWith": [
      "Signal Mirror",
      "Obsidian Shard",
      "Antidote Draught"
    ],
    "season": "fruit season",
    "rarityNote": "Uncommon on this island; value 40 shells.",
    "craftingRole": "finished good"
  },
  {
    "id": "waterskin",
    "name": "Waterskin",
    "icon": "🫗",
    "category": "gear",
    "desc": "Two litres of life on your hip.",
    "weight": 0.8,
    "value": 26,
    "stack": 1,
    "rarity": "uncommon",
    "armor": 0,
    "tags": [
      "gear",
      "uncommon",
      "durable"
    ],
    "source": "Crafted, then carried or worn",
    "usedIn": [],
    "storage": "Keep dry in a storage chest",
    "flavor": "A castaway's waterskin: Two litres of life on your hip.",
    "combinesWith": [
      "Signal Flare",
      "Quartz Crystal",
      "Island Tonic"
    ],
    "season": "all year",
    "rarityNote": "Uncommon on this island; value 26 shells.",
    "craftingRole": "finished good"
  },
  {
    "id": "compass",
    "name": "Lodestone Compass",
    "icon": "🧭",
    "category": "gear",
    "desc": "Always points to magnetic north.",
    "weight": 0.8,
    "value": 55,
    "stack": 1,
    "rarity": "rare",
    "armor": 0,
    "tags": [
      "gear",
      "rare",
      "durable"
    ],
    "source": "Crafted, then carried or worn",
    "usedIn": [],
    "storage": "Keep dry in a storage chest",
    "flavor": "A castaway's lodestone compass: Always points to magnetic north.",
    "combinesWith": [
      "Island Chart",
      "Sulfur",
      "Stone Axe"
    ],
    "season": "wet season",
    "rarityNote": "Rare on this island; value 55 shells.",
    "craftingRole": "finished good"
  },
  {
    "id": "spyglass",
    "name": "Bamboo Spyglass",
    "icon": "🔭",
    "category": "gear",
    "desc": "Spot sails and shoals early.",
    "weight": 0.8,
    "value": 48,
    "stack": 1,
    "rarity": "rare",
    "armor": 0,
    "tags": [
      "gear",
      "rare",
      "durable"
    ],
    "source": "Crafted, then carried or worn",
    "usedIn": [],
    "storage": "Keep dry in a storage chest",
    "flavor": "A castaway's bamboo spyglass: Spot sails and shoals early.",
    "combinesWith": [
      "Castaway Journal",
      "Sea Salt",
      "Flint Axe"
    ],
    "season": "dry season",
    "rarityNote": "Rare on this island; value 48 shells.",
    "craftingRole": "finished good"
  },
  {
    "id": "lantern",
    "name": "Oil Lantern",
    "icon": "🏮",
    "category": "gear",
    "desc": "Pushes back the island night.",
    "weight": 0.8,
    "value": 34,
    "stack": 1,
    "rarity": "uncommon",
    "armor": 3,
    "tags": [
      "gear",
      "uncommon",
      "durable"
    ],
    "source": "Crafted, then carried or worn",
    "usedIn": [],
    "storage": "Keep dry in a storage chest",
    "flavor": "A castaway's oil lantern: Pushes back the island night.",
    "combinesWith": [
      "Shell Amulet",
      "Coconut Husk",
      "Bone Axe"
    ],
    "season": "fruit season",
    "rarityNote": "Uncommon on this island; value 34 shells.",
    "craftingRole": "finished good"
  },
  {
    "id": "torch",
    "name": "Resin Torch",
    "icon": "🔥",
    "category": "gear",
    "desc": "Bright, smoky, short-lived.",
    "weight": 0.8,
    "value": 8,
    "stack": 20,
    "rarity": "common",
    "armor": 2,
    "tags": [
      "gear",
      "common",
      "durable"
    ],
    "source": "Crafted, then carried or worn",
    "usedIn": [],
    "storage": "Keep dry in a storage chest",
    "flavor": "A castaway's resin torch: Bright, smoky, short-lived.",
    "combinesWith": [
      "Signal Drum",
      "Bamboo Pole",
      "Copper Axe"
    ],
    "season": "all year",
    "rarityNote": "Common on this island; value 8 shells.",
    "craftingRole": "finished good"
  },
  {
    "id": "bow",
    "name": "Longbow",
    "icon": "🏹",
    "category": "gear",
    "desc": "Yew-straight island hardwood.",
    "weight": 0.8,
    "value": 60,
    "stack": 1,
    "rarity": "rare",
    "armor": 10,
    "tags": [
      "gear",
      "rare",
      "durable"
    ],
    "source": "Crafted, then carried or worn",
    "usedIn": [],
    "storage": "Keep dry in a storage chest",
    "flavor": "A castaway's longbow: Yew-straight island hardwood.",
    "combinesWith": [
      "Signal Kite",
      "Palm Leaf",
      "Bronze Axe"
    ],
    "season": "wet season",
    "rarityNote": "Rare on this island; value 60 shells.",
    "craftingRole": "finished good"
  },
  {
    "id": "arrow",
    "name": "Feathered Arrow",
    "icon": "➹",
    "category": "gear",
    "desc": "Straight shaft, flint head.",
    "weight": 0.8,
    "value": 3,
    "stack": 20,
    "rarity": "common",
    "armor": 1,
    "tags": [
      "gear",
      "common",
      "durable"
    ],
    "source": "Crafted, then carried or worn",
    "usedIn": [],
    "storage": "Keep dry in a storage chest",
    "flavor": "A castaway's feathered arrow: Straight shaft, flint head.",
    "combinesWith": [
      "Wood Log",
      "Seaweed",
      "Iron Axe"
    ],
    "season": "dry season",
    "rarityNote": "Common on this island; value 3 shells.",
    "craftingRole": "finished good"
  },
  {
    "id": "spearTrap",
    "name": "Spike Trap",
    "icon": "🪤",
    "category": "gear",
    "desc": "Set it and check at dawn.",
    "weight": 0.8,
    "value": 24,
    "stack": 1,
    "rarity": "uncommon",
    "armor": 12,
    "tags": [
      "gear",
      "uncommon",
      "durable"
    ],
    "source": "Crafted, then carried or worn",
    "usedIn": [],
    "storage": "Keep dry in a storage chest",
    "flavor": "A castaway's spike trap: Set it and check at dawn.",
    "combinesWith": [
      "Stick",
      "Coral Fragment",
      "Steel Axe"
    ],
    "season": "fruit season",
    "rarityNote": "Uncommon on this island; value 24 shells.",
    "craftingRole": "finished good"
  },
  {
    "id": "fishingNet",
    "name": "Fishing Net",
    "icon": "🕸️",
    "category": "gear",
    "desc": "Haul the shallows in one cast.",
    "weight": 0.8,
    "value": 36,
    "stack": 1,
    "rarity": "uncommon",
    "armor": 4,
    "tags": [
      "gear",
      "uncommon",
      "durable"
    ],
    "source": "Crafted, then carried or worn",
    "usedIn": [],
    "storage": "Keep dry in a storage chest",
    "flavor": "A castaway's fishing net: Haul the shallows in one cast.",
    "combinesWith": [
      "Plant Fiber",
      "Driftwood",
      "Obsidian Axe"
    ],
    "season": "all year",
    "rarityNote": "Uncommon on this island; value 36 shells.",
    "craftingRole": "finished good"
  },
  {
    "id": "raftKit",
    "name": "Raft Kit",
    "icon": "🛶",
    "category": "gear",
    "desc": "Lashed logs, sail and steering oar.",
    "weight": 0.8,
    "value": 120,
    "stack": 1,
    "rarity": "rare",
    "armor": 0,
    "tags": [
      "gear",
      "rare",
      "durable"
    ],
    "source": "Crafted, then carried or worn",
    "usedIn": [],
    "storage": "Keep dry in a storage chest",
    "flavor": "A castaway's raft kit: Lashed logs, sail and steering oar.",
    "combinesWith": [
      "Vine",
      "Pine Tar",
      "Stone Pickaxe"
    ],
    "season": "wet season",
    "rarityNote": "Rare on this island; value 120 shells.",
    "craftingRole": "finished good"
  },
  {
    "id": "signalMirror",
    "name": "Signal Mirror",
    "icon": "🪞",
    "category": "gear",
    "desc": "Flash sunlight at passing ships.",
    "weight": 0.8,
    "value": 44,
    "stack": 1,
    "rarity": "uncommon",
    "armor": 0,
    "tags": [
      "gear",
      "uncommon",
      "durable"
    ],
    "source": "Crafted, then carried or worn",
    "usedIn": [],
    "storage": "Keep dry in a storage chest",
    "flavor": "A castaway's signal mirror: Flash sunlight at passing ships.",
    "combinesWith": [
      "Stone",
      "Beeswax",
      "Flint Pickaxe"
    ],
    "season": "dry season",
    "rarityNote": "Uncommon on this island; value 44 shells.",
    "craftingRole": "finished good"
  },
  {
    "id": "flare",
    "name": "Signal Flare",
    "icon": "🧨",
    "category": "gear",
    "desc": "Burns crimson for a full minute.",
    "weight": 0.8,
    "value": 38,
    "stack": 1,
    "rarity": "uncommon",
    "armor": 0,
    "tags": [
      "gear",
      "uncommon",
      "durable"
    ],
    "source": "Crafted, then carried or worn",
    "usedIn": [],
    "storage": "Keep dry in a storage chest",
    "flavor": "A castaway's signal flare: Burns crimson for a full minute.",
    "combinesWith": [
      "Flint Shard",
      "Honeycomb",
      "Bone Pickaxe"
    ],
    "season": "fruit season",
    "rarityNote": "Uncommon on this island; value 38 shells.",
    "craftingRole": "finished good"
  },
  {
    "id": "mapChart",
    "name": "Island Chart",
    "icon": "🗺️",
    "category": "gear",
    "desc": "Your own surveyed map of the island.",
    "weight": 0.8,
    "value": 30,
    "stack": 1,
    "rarity": "uncommon",
    "armor": 0,
    "tags": [
      "gear",
      "uncommon",
      "durable"
    ],
    "source": "Crafted, then carried or worn",
    "usedIn": [],
    "storage": "Keep dry in a storage chest",
    "flavor": "A castaway's island chart: Your own surveyed map of the island.",
    "combinesWith": [
      "Clay",
      "Bird Egg",
      "Copper Pickaxe"
    ],
    "season": "all year",
    "rarityNote": "Uncommon on this island; value 30 shells.",
    "craftingRole": "finished good"
  },
  {
    "id": "journalBook",
    "name": "Castaway Journal",
    "icon": "📓",
    "category": "gear",
    "desc": "Every day, written down.",
    "weight": 0.8,
    "value": 20,
    "stack": 1,
    "rarity": "uncommon",
    "armor": 0,
    "tags": [
      "gear",
      "uncommon",
      "durable"
    ],
    "source": "Crafted, then carried or worn",
    "usedIn": [],
    "storage": "Keep dry in a storage chest",
    "flavor": "A castaway's castaway journal: Every day, written down.",
    "combinesWith": [
      "Sand",
      "Guano",
      "Bronze Pickaxe"
    ],
    "season": "wet season",
    "rarityNote": "Uncommon on this island; value 20 shells.",
    "craftingRole": "finished good"
  },
  {
    "id": "amulet",
    "name": "Shell Amulet",
    "icon": "📿",
    "category": "gear",
    "desc": "Luck, or something like it.",
    "weight": 0.8,
    "value": 52,
    "stack": 1,
    "rarity": "rare",
    "armor": 1,
    "tags": [
      "gear",
      "rare",
      "durable"
    ],
    "source": "Crafted, then carried or worn",
    "usedIn": [],
    "storage": "Keep dry in a storage chest",
    "flavor": "A castaway's shell amulet: Luck, or something like it.",
    "combinesWith": [
      "Shell",
      "Magnetite",
      "Iron Pickaxe"
    ],
    "season": "dry season",
    "rarityNote": "Rare on this island; value 52 shells.",
    "craftingRole": "finished good"
  },
  {
    "id": "drum",
    "name": "Signal Drum",
    "icon": "🥁",
    "category": "gear",
    "desc": "Heard across the whole bay.",
    "weight": 0.8,
    "value": 42,
    "stack": 1,
    "rarity": "uncommon",
    "armor": 0,
    "tags": [
      "gear",
      "uncommon",
      "durable"
    ],
    "source": "Crafted, then carried or worn",
    "usedIn": [],
    "storage": "Keep dry in a storage chest",
    "flavor": "A castaway's signal drum: Heard across the whole bay.",
    "combinesWith": [
      "Pearl",
      "Amber",
      "Steel Pickaxe"
    ],
    "season": "fruit season",
    "rarityNote": "Uncommon on this island; value 42 shells.",
    "craftingRole": "finished good"
  },
  {
    "id": "kite",
    "name": "Signal Kite",
    "icon": "🪁",
    "category": "gear",
    "desc": "Flies a bright banner high above the palms.",
    "weight": 0.8,
    "value": 46,
    "stack": 1,
    "rarity": "rare",
    "armor": 0,
    "tags": [
      "gear",
      "rare",
      "durable"
    ],
    "source": "Crafted, then carried or worn",
    "usedIn": [],
    "storage": "Keep dry in a storage chest",
    "flavor": "A castaway's signal kite: Flies a bright banner high above the palms.",
    "combinesWith": [
      "Bone",
      "Jade Pebble",
      "Obsidian Pickaxe"
    ],
    "season": "all year",
    "rarityNote": "Rare on this island; value 46 shells.",
    "craftingRole": "finished good"
  }
];
var RECIPES = [
  {
    "id": "r_rope",
    "name": "Braid Rope",
    "station": "hands",
    "inputs": [
      {
        "item": "fiber",
        "qty": 3
      }
    ],
    "output": "rope",
    "outputQty": 1,
    "minutes": 20,
    "skill": "crafting",
    "desc": "At the hands, turn 3× fiber into 1× rope. Takes 20 minutes.",
    "unlockLevel": 1,
    "difficulty": 1,
    "xp": 13,
    "tip": "Batch-craft rope when materials are plentiful; time is a resource too.",
    "batchTip": "Craft in batches to save daylight.",
    "stationNote": "No station needed."
  },
  {
    "id": "r_plank",
    "name": "Saw Planks",
    "station": "workbench",
    "inputs": [
      {
        "item": "wood",
        "qty": 1
      }
    ],
    "output": "plank",
    "outputQty": 2,
    "minutes": 25,
    "skill": "crafting",
    "desc": "At the workbench, turn 1× wood into 2× plank. Takes 25 minutes.",
    "unlockLevel": 1,
    "difficulty": 1,
    "xp": 14,
    "tip": "Batch-craft plank when materials are plentiful; time is a resource too.",
    "batchTip": "Craft in batches to save daylight.",
    "stationNote": "Requires the workbench."
  },
  {
    "id": "r_charcoal",
    "name": "Burn Charcoal",
    "station": "campfire",
    "inputs": [
      {
        "item": "wood",
        "qty": 2
      }
    ],
    "output": "charcoal",
    "outputQty": 3,
    "minutes": 60,
    "skill": "cooking",
    "desc": "At the campfire, turn 2× wood into 3× charcoal. Takes 60 minutes.",
    "unlockLevel": 2,
    "difficulty": 2,
    "xp": 20,
    "tip": "Batch-craft charcoal when materials are plentiful; time is a resource too.",
    "batchTip": "Craft in batches to save daylight.",
    "stationNote": "Requires the campfire."
  },
  {
    "id": "r_ashSoap",
    "name": "Make Soap",
    "station": "campfire",
    "inputs": [
      {
        "item": "ash",
        "qty": 2
      },
      {
        "item": "oil",
        "qty": 1
      }
    ],
    "output": "soap",
    "outputQty": 2,
    "minutes": 40,
    "skill": "crafting",
    "desc": "At the campfire, turn 2× ash, 1× oil into 2× soap. Takes 40 minutes.",
    "unlockLevel": 1,
    "difficulty": 1,
    "xp": 16,
    "tip": "Batch-craft soap when materials are plentiful; time is a resource too.",
    "batchTip": "Craft in batches to save daylight.",
    "stationNote": "Requires the campfire."
  },
  {
    "id": "r_bandage",
    "name": "Weave Bandage",
    "station": "hands",
    "inputs": [
      {
        "item": "fiber",
        "qty": 2
      }
    ],
    "output": "bandage",
    "outputQty": 2,
    "minutes": 15,
    "skill": "medicine",
    "desc": "At the hands, turn 2× fiber into 2× bandage. Takes 15 minutes.",
    "unlockLevel": 1,
    "difficulty": 1,
    "xp": 12,
    "tip": "Batch-craft bandage when materials are plentiful; time is a resource too.",
    "batchTip": "Craft in batches to save daylight.",
    "stationNote": "No station needed."
  },
  {
    "id": "r_poultice",
    "name": "Crush Poultice",
    "station": "hands",
    "inputs": [
      {
        "item": "berries",
        "qty": 2
      },
      {
        "item": "fiber",
        "qty": 1
      }
    ],
    "output": "poultice",
    "outputQty": 1,
    "minutes": 20,
    "skill": "medicine",
    "desc": "At the hands, turn 2× berries, 1× fiber into 1× poultice. Takes 20 minutes.",
    "unlockLevel": 1,
    "difficulty": 1,
    "xp": 13,
    "tip": "Batch-craft poultice when materials are plentiful; time is a resource too.",
    "batchTip": "Craft in batches to save daylight.",
    "stationNote": "No station needed."
  },
  {
    "id": "r_antidote",
    "name": "Brew Antidote",
    "station": "campfire",
    "inputs": [
      {
        "item": "ginger",
        "qty": 1
      },
      {
        "item": "chili",
        "qty": 1
      },
      {
        "item": "freshWater",
        "qty": 1
      }
    ],
    "output": "antidote",
    "outputQty": 1,
    "minutes": 45,
    "skill": "medicine",
    "desc": "At the campfire, turn 1× ginger, 1× chili, 1× freshWater into 1× antidote. Takes 45 minutes.",
    "unlockLevel": 1,
    "difficulty": 1,
    "xp": 17,
    "tip": "Batch-craft antidote when materials are plentiful; time is a resource too.",
    "batchTip": "Craft in batches to save daylight.",
    "stationNote": "Requires the campfire."
  },
  {
    "id": "r_tonic",
    "name": "Brew Tonic",
    "station": "campfire",
    "inputs": [
      {
        "item": "honey",
        "qty": 1
      },
      {
        "item": "ginger",
        "qty": 1
      },
      {
        "item": "freshWater",
        "qty": 1
      }
    ],
    "output": "tonic",
    "outputQty": 1,
    "minutes": 35,
    "skill": "medicine",
    "desc": "At the campfire, turn 1× honey, 1× ginger, 1× freshWater into 1× tonic. Takes 35 minutes.",
    "unlockLevel": 1,
    "difficulty": 1,
    "xp": 15,
    "tip": "Batch-craft tonic when materials are plentiful; time is a resource too.",
    "batchTip": "Craft in batches to save daylight.",
    "stationNote": "Requires the campfire."
  },
  {
    "id": "r_herbTea",
    "name": "Steep Herb Tea",
    "station": "campfire",
    "inputs": [
      {
        "item": "fiber",
        "qty": 1
      },
      {
        "item": "freshWater",
        "qty": 1
      }
    ],
    "output": "herbTea",
    "outputQty": 1,
    "minutes": 10,
    "skill": "cooking",
    "desc": "At the campfire, turn 1× fiber, 1× freshWater into 1× herbTea. Takes 10 minutes.",
    "unlockLevel": 1,
    "difficulty": 1,
    "xp": 11,
    "tip": "Batch-craft herbTea when materials are plentiful; time is a resource too.",
    "batchTip": "Craft in batches to save daylight.",
    "stationNote": "Requires the campfire."
  },
  {
    "id": "r_cookedFish",
    "name": "Grill Fish",
    "station": "campfire",
    "inputs": [
      {
        "item": "rawFish",
        "qty": 1
      },
      {
        "item": "stick",
        "qty": 1
      }
    ],
    "output": "cookedFish",
    "outputQty": 1,
    "minutes": 15,
    "skill": "cooking",
    "desc": "At the campfire, turn 1× rawFish, 1× stick into 1× cookedFish. Takes 15 minutes.",
    "unlockLevel": 1,
    "difficulty": 1,
    "xp": 12,
    "tip": "Batch-craft cookedFish when materials are plentiful; time is a resource too.",
    "batchTip": "Craft in batches to save daylight.",
    "stationNote": "Requires the campfire."
  },
  {
    "id": "r_smokedFish",
    "name": "Smoke Fish",
    "station": "smoker",
    "inputs": [
      {
        "item": "rawFish",
        "qty": 2
      },
      {
        "item": "charcoal",
        "qty": 1
      }
    ],
    "output": "smokedFish",
    "outputQty": 2,
    "minutes": 90,
    "skill": "cooking",
    "desc": "At the smoker, turn 2× rawFish, 1× charcoal into 2× smokedFish. Takes 90 minutes.",
    "unlockLevel": 2,
    "difficulty": 2,
    "xp": 25,
    "tip": "Batch-craft smokedFish when materials are plentiful; time is a resource too.",
    "batchTip": "Craft in batches to save daylight.",
    "stationNote": "Requires the smoker."
  },
  {
    "id": "r_pickledFish",
    "name": "Pickle Fish",
    "station": "workbench",
    "inputs": [
      {
        "item": "rawFish",
        "qty": 1
      },
      {
        "item": "salt",
        "qty": 1
      },
      {
        "item": "lime",
        "qty": 1
      }
    ],
    "output": "pickledFish",
    "outputQty": 1,
    "minutes": 30,
    "skill": "cooking",
    "desc": "At the workbench, turn 1× rawFish, 1× salt, 1× lime into 1× pickledFish. Takes 30 minutes.",
    "unlockLevel": 1,
    "difficulty": 1,
    "xp": 15,
    "tip": "Batch-craft pickledFish when materials are plentiful; time is a resource too.",
    "batchTip": "Craft in batches to save daylight.",
    "stationNote": "Requires the workbench."
  },
  {
    "id": "r_driedMeat",
    "name": "Dry Meat",
    "station": "smoker",
    "inputs": [
      {
        "item": "roastBoar",
        "qty": 1
      },
      {
        "item": "salt",
        "qty": 1
      }
    ],
    "output": "driedMeat",
    "outputQty": 2,
    "minutes": 120,
    "skill": "cooking",
    "desc": "At the smoker, turn 1× roastBoar, 1× salt into 2× driedMeat. Takes 120 minutes.",
    "unlockLevel": 3,
    "difficulty": 3,
    "xp": 30,
    "tip": "Batch-craft driedMeat when materials are plentiful; time is a resource too.",
    "batchTip": "Craft in batches to save daylight.",
    "stationNote": "Requires the smoker."
  },
  {
    "id": "r_stew",
    "name": "Cook Island Stew",
    "station": "campfire",
    "inputs": [
      {
        "item": "taro",
        "qty": 1
      },
      {
        "item": "crab",
        "qty": 1
      },
      {
        "item": "coconutWater",
        "qty": 1
      },
      {
        "item": "chili",
        "qty": 1
      }
    ],
    "output": "stew",
    "outputQty": 1,
    "minutes": 50,
    "skill": "cooking",
    "desc": "At the campfire, turn 1× taro, 1× crab, 1× coconutWater, 1× chili into 1× stew. Takes 50 minutes.",
    "unlockLevel": 1,
    "difficulty": 1,
    "xp": 18,
    "tip": "Batch-craft stew when materials are plentiful; time is a resource too.",
    "batchTip": "Craft in batches to save daylight.",
    "stationNote": "Requires the campfire."
  },
  {
    "id": "r_soup",
    "name": "Cook Fish Soup",
    "station": "campfire",
    "inputs": [
      {
        "item": "rawFish",
        "qty": 1
      },
      {
        "item": "seaweed",
        "qty": 1
      },
      {
        "item": "freshWater",
        "qty": 1
      }
    ],
    "output": "soup",
    "outputQty": 1,
    "minutes": 35,
    "skill": "cooking",
    "desc": "At the campfire, turn 1× rawFish, 1× seaweed, 1× freshWater into 1× soup. Takes 35 minutes.",
    "unlockLevel": 1,
    "difficulty": 1,
    "xp": 15,
    "tip": "Batch-craft soup when materials are plentiful; time is a resource too.",
    "batchTip": "Craft in batches to save daylight.",
    "stationNote": "Requires the campfire."
  },
  {
    "id": "r_salad",
    "name": "Toss Palm Salad",
    "station": "hands",
    "inputs": [
      {
        "item": "palmLeaf",
        "qty": 1
      },
      {
        "item": "lime",
        "qty": 1
      },
      {
        "item": "berries",
        "qty": 1
      }
    ],
    "output": "salad",
    "outputQty": 1,
    "minutes": 10,
    "skill": "cooking",
    "desc": "At the hands, turn 1× palmLeaf, 1× lime, 1× berries into 1× salad. Takes 10 minutes.",
    "unlockLevel": 1,
    "difficulty": 1,
    "xp": 11,
    "tip": "Batch-craft salad when materials are plentiful; time is a resource too.",
    "batchTip": "Craft in batches to save daylight.",
    "stationNote": "No station needed."
  },
  {
    "id": "r_flatbread",
    "name": "Bake Flatbread",
    "station": "campfire",
    "inputs": [
      {
        "item": "taro",
        "qty": 2
      },
      {
        "item": "salt",
        "qty": 1
      }
    ],
    "output": "flatbread",
    "outputQty": 2,
    "minutes": 30,
    "skill": "cooking",
    "desc": "At the campfire, turn 2× taro, 1× salt into 2× flatbread. Takes 30 minutes.",
    "unlockLevel": 1,
    "difficulty": 1,
    "xp": 15,
    "tip": "Batch-craft flatbread when materials are plentiful; time is a resource too.",
    "batchTip": "Craft in batches to save daylight.",
    "stationNote": "Requires the campfire."
  },
  {
    "id": "r_fruitJam",
    "name": "Boil Fruit Jam",
    "station": "campfire",
    "inputs": [
      {
        "item": "mango",
        "qty": 2
      },
      {
        "item": "honey",
        "qty": 1
      }
    ],
    "output": "fruitJam",
    "outputQty": 2,
    "minutes": 40,
    "skill": "cooking",
    "desc": "At the campfire, turn 2× mango, 1× honey into 2× fruitJam. Takes 40 minutes.",
    "unlockLevel": 1,
    "difficulty": 1,
    "xp": 16,
    "tip": "Batch-craft fruitJam when materials are plentiful; time is a resource too.",
    "batchTip": "Craft in batches to save daylight.",
    "stationNote": "Requires the campfire."
  },
  {
    "id": "r_nutMix",
    "name": "Toast Nut Mix",
    "station": "campfire",
    "inputs": [
      {
        "item": "coconutHusk",
        "qty": 1
      },
      {
        "item": "berries",
        "qty": 1
      },
      {
        "item": "salt",
        "qty": 1
      }
    ],
    "output": "nutMix",
    "outputQty": 1,
    "minutes": 15,
    "skill": "cooking",
    "desc": "At the campfire, turn 1× coconutHusk, 1× berries, 1× salt into 1× nutMix. Takes 15 minutes.",
    "unlockLevel": 1,
    "difficulty": 1,
    "xp": 12,
    "tip": "Batch-craft nutMix when materials are plentiful; time is a resource too.",
    "batchTip": "Craft in batches to save daylight.",
    "stationNote": "Requires the campfire."
  },
  {
    "id": "r_seaweedSnack",
    "name": "Dry Seaweed",
    "station": "hands",
    "inputs": [
      {
        "item": "seaweed",
        "qty": 2
      },
      {
        "item": "salt",
        "qty": 1
      }
    ],
    "output": "seaweedSnack",
    "outputQty": 2,
    "minutes": 20,
    "skill": "cooking",
    "desc": "At the hands, turn 2× seaweed, 1× salt into 2× seaweedSnack. Takes 20 minutes.",
    "unlockLevel": 1,
    "difficulty": 1,
    "xp": 13,
    "tip": "Batch-craft seaweedSnack when materials are plentiful; time is a resource too.",
    "batchTip": "Craft in batches to save daylight.",
    "stationNote": "No station needed."
  },
  {
    "id": "r_brick",
    "name": "Fire Bricks",
    "station": "kiln",
    "inputs": [
      {
        "item": "clay",
        "qty": 2
      },
      {
        "item": "sand",
        "qty": 1
      }
    ],
    "output": "brick",
    "outputQty": 2,
    "minutes": 90,
    "skill": "building",
    "desc": "At the kiln, turn 2× clay, 1× sand into 2× brick. Takes 90 minutes.",
    "unlockLevel": 2,
    "difficulty": 2,
    "xp": 25,
    "tip": "Batch-craft brick when materials are plentiful; time is a resource too.",
    "batchTip": "Craft in batches to save daylight.",
    "stationNote": "Requires the kiln."
  },
  {
    "id": "r_glassPane",
    "name": "Blow Glass",
    "station": "kiln",
    "inputs": [
      {
        "item": "sand",
        "qty": 3
      },
      {
        "item": "ash",
        "qty": 1
      },
      {
        "item": "charcoal",
        "qty": 2
      }
    ],
    "output": "glassPane",
    "outputQty": 1,
    "minutes": 80,
    "skill": "crafting",
    "desc": "At the kiln, turn 3× sand, 1× ash, 2× charcoal into 1× glassPane. Takes 80 minutes.",
    "unlockLevel": 2,
    "difficulty": 2,
    "xp": 23,
    "tip": "Batch-craft glassPane when materials are plentiful; time is a resource too.",
    "batchTip": "Craft in batches to save daylight.",
    "stationNote": "Requires the kiln."
  },
  {
    "id": "r_leather",
    "name": "Tan Leather",
    "station": "workbench",
    "inputs": [
      {
        "item": "hide",
        "qty": 1
      },
      {
        "item": "ash",
        "qty": 1
      },
      {
        "item": "salt",
        "qty": 1
      }
    ],
    "output": "leather",
    "outputQty": 1,
    "minutes": 120,
    "skill": "crafting",
    "desc": "At the workbench, turn 1× hide, 1× ash, 1× salt into 1× leather. Takes 120 minutes.",
    "unlockLevel": 3,
    "difficulty": 3,
    "xp": 30,
    "tip": "Batch-craft leather when materials are plentiful; time is a resource too.",
    "batchTip": "Craft in batches to save daylight.",
    "stationNote": "Requires the workbench."
  },
  {
    "id": "r_linen",
    "name": "Weave Linen",
    "station": "loom",
    "inputs": [
      {
        "item": "fiber",
        "qty": 4
      }
    ],
    "output": "linen",
    "outputQty": 1,
    "minutes": 70,
    "skill": "crafting",
    "desc": "At the loom, turn 4× fiber into 1× linen. Takes 70 minutes.",
    "unlockLevel": 2,
    "difficulty": 2,
    "xp": 21,
    "tip": "Batch-craft linen when materials are plentiful; time is a resource too.",
    "batchTip": "Craft in batches to save daylight.",
    "stationNote": "Requires the loom."
  },
  {
    "id": "r_paper",
    "name": "Pound Bark Paper",
    "station": "workbench",
    "inputs": [
      {
        "item": "palmLeaf",
        "qty": 2
      },
      {
        "item": "fiber",
        "qty": 1
      }
    ],
    "output": "paper",
    "outputQty": 3,
    "minutes": 35,
    "skill": "crafting",
    "desc": "At the workbench, turn 2× palmLeaf, 1× fiber into 3× paper. Takes 35 minutes.",
    "unlockLevel": 1,
    "difficulty": 1,
    "xp": 15,
    "tip": "Batch-craft paper when materials are plentiful; time is a resource too.",
    "batchTip": "Craft in batches to save daylight.",
    "stationNote": "Requires the workbench."
  },
  {
    "id": "r_nail",
    "name": "Forge Nails",
    "station": "forge",
    "inputs": [
      {
        "item": "ironOre",
        "qty": 1
      },
      {
        "item": "charcoal",
        "qty": 1
      }
    ],
    "output": "nail",
    "outputQty": 6,
    "minutes": 30,
    "skill": "smithing",
    "desc": "At the forge, turn 1× ironOre, 1× charcoal into 6× nail. Takes 30 minutes.",
    "unlockLevel": 1,
    "difficulty": 1,
    "xp": 15,
    "tip": "Batch-craft nail when materials are plentiful; time is a resource too.",
    "batchTip": "Craft in batches to save daylight.",
    "stationNote": "Requires the forge."
  },
  {
    "id": "r_tar",
    "name": "Distil Tar",
    "station": "campfire",
    "inputs": [
      {
        "item": "resin",
        "qty": 2
      },
      {
        "item": "charcoal",
        "qty": 1
      }
    ],
    "output": "tar",
    "outputQty": 1,
    "minutes": 50,
    "skill": "crafting",
    "desc": "At the campfire, turn 2× resin, 1× charcoal into 1× tar. Takes 50 minutes.",
    "unlockLevel": 1,
    "difficulty": 1,
    "xp": 18,
    "tip": "Batch-craft tar when materials are plentiful; time is a resource too.",
    "batchTip": "Craft in batches to save daylight.",
    "stationNote": "Requires the campfire."
  },
  {
    "id": "r_oil",
    "name": "Render Fish Oil",
    "station": "campfire",
    "inputs": [
      {
        "item": "rawFish",
        "qty": 2
      }
    ],
    "output": "oil",
    "outputQty": 1,
    "minutes": 40,
    "skill": "cooking",
    "desc": "At the campfire, turn 2× rawFish into 1× oil. Takes 40 minutes.",
    "unlockLevel": 1,
    "difficulty": 1,
    "xp": 16,
    "tip": "Batch-craft oil when materials are plentiful; time is a resource too.",
    "batchTip": "Craft in batches to save daylight.",
    "stationNote": "Requires the campfire."
  },
  {
    "id": "r_gunpowder",
    "name": "Mix Black Powder",
    "station": "workbench",
    "inputs": [
      {
        "item": "charcoal",
        "qty": 2
      },
      {
        "item": "sulfur",
        "qty": 1
      },
      {
        "item": "guano",
        "qty": 1
      }
    ],
    "output": "gunpowder",
    "outputQty": 1,
    "minutes": 60,
    "skill": "crafting",
    "desc": "At the workbench, turn 2× charcoal, 1× sulfur, 1× guano into 1× gunpowder. Takes 60 minutes.",
    "unlockLevel": 2,
    "difficulty": 2,
    "xp": 20,
    "tip": "Batch-craft gunpowder when materials are plentiful; time is a resource too.",
    "batchTip": "Craft in batches to save daylight.",
    "stationNote": "Requires the workbench."
  },
  {
    "id": "r_torch",
    "name": "Make Torch",
    "station": "hands",
    "inputs": [
      {
        "item": "stick",
        "qty": 1
      },
      {
        "item": "resin",
        "qty": 1
      },
      {
        "item": "fiber",
        "qty": 1
      }
    ],
    "output": "torch",
    "outputQty": 2,
    "minutes": 10,
    "skill": "crafting",
    "desc": "At the hands, turn 1× stick, 1× resin, 1× fiber into 2× torch. Takes 10 minutes.",
    "unlockLevel": 1,
    "difficulty": 1,
    "xp": 11,
    "tip": "Batch-craft torch when materials are plentiful; time is a resource too.",
    "batchTip": "Craft in batches to save daylight.",
    "stationNote": "No station needed."
  },
  {
    "id": "r_leafHat",
    "name": "Weave Leaf Hat",
    "station": "hands",
    "inputs": [
      {
        "item": "palmLeaf",
        "qty": 2
      },
      {
        "item": "fiber",
        "qty": 1
      }
    ],
    "output": "leafHat",
    "outputQty": 1,
    "minutes": 20,
    "skill": "crafting",
    "desc": "At the hands, turn 2× palmLeaf, 1× fiber into 1× leafHat. Takes 20 minutes.",
    "unlockLevel": 1,
    "difficulty": 1,
    "xp": 13,
    "tip": "Batch-craft leafHat when materials are plentiful; time is a resource too.",
    "batchTip": "Craft in batches to save daylight.",
    "stationNote": "No station needed."
  },
  {
    "id": "r_strawHat",
    "name": "Weave Straw Hat",
    "station": "loom",
    "inputs": [
      {
        "item": "fiber",
        "qty": 4
      },
      {
        "item": "palmLeaf",
        "qty": 1
      }
    ],
    "output": "strawHat",
    "outputQty": 1,
    "minutes": 45,
    "skill": "crafting",
    "desc": "At the loom, turn 4× fiber, 1× palmLeaf into 1× strawHat. Takes 45 minutes.",
    "unlockLevel": 1,
    "difficulty": 1,
    "xp": 17,
    "tip": "Batch-craft strawHat when materials are plentiful; time is a resource too.",
    "batchTip": "Craft in batches to save daylight.",
    "stationNote": "Requires the loom."
  },
  {
    "id": "r_fiberShirt",
    "name": "Sew Fiber Shirt",
    "station": "loom",
    "inputs": [
      {
        "item": "linen",
        "qty": 2
      },
      {
        "item": "fiber",
        "qty": 1
      }
    ],
    "output": "fiberShirt",
    "outputQty": 1,
    "minutes": 60,
    "skill": "crafting",
    "desc": "At the loom, turn 2× linen, 1× fiber into 1× fiberShirt. Takes 60 minutes.",
    "unlockLevel": 2,
    "difficulty": 2,
    "xp": 20,
    "tip": "Batch-craft fiberShirt when materials are plentiful; time is a resource too.",
    "batchTip": "Craft in batches to save daylight.",
    "stationNote": "Requires the loom."
  },
  {
    "id": "r_leatherVest",
    "name": "Stitch Leather Vest",
    "station": "workbench",
    "inputs": [
      {
        "item": "leather",
        "qty": 2
      },
      {
        "item": "rope",
        "qty": 1
      }
    ],
    "output": "leatherVest",
    "outputQty": 1,
    "minutes": 80,
    "skill": "crafting",
    "desc": "At the workbench, turn 2× leather, 1× rope into 1× leatherVest. Takes 80 minutes.",
    "unlockLevel": 2,
    "difficulty": 2,
    "xp": 23,
    "tip": "Batch-craft leatherVest when materials are plentiful; time is a resource too.",
    "batchTip": "Craft in batches to save daylight.",
    "stationNote": "Requires the workbench."
  },
  {
    "id": "r_hideBoots",
    "name": "Make Hide Boots",
    "station": "workbench",
    "inputs": [
      {
        "item": "leather",
        "qty": 1
      },
      {
        "item": "fiber",
        "qty": 2
      }
    ],
    "output": "hideBoots",
    "outputQty": 1,
    "minutes": 55,
    "skill": "crafting",
    "desc": "At the workbench, turn 1× leather, 2× fiber into 1× hideBoots. Takes 55 minutes.",
    "unlockLevel": 1,
    "difficulty": 1,
    "xp": 19,
    "tip": "Batch-craft hideBoots when materials are plentiful; time is a resource too.",
    "batchTip": "Craft in batches to save daylight.",
    "stationNote": "Requires the workbench."
  },
  {
    "id": "r_rainCape",
    "name": "Layer Rain Cape",
    "station": "hands",
    "inputs": [
      {
        "item": "palmLeaf",
        "qty": 4
      },
      {
        "item": "resin",
        "qty": 1
      }
    ],
    "output": "rainCape",
    "outputQty": 1,
    "minutes": 40,
    "skill": "crafting",
    "desc": "At the hands, turn 4× palmLeaf, 1× resin into 1× rainCape. Takes 40 minutes.",
    "unlockLevel": 1,
    "difficulty": 1,
    "xp": 16,
    "tip": "Batch-craft rainCape when materials are plentiful; time is a resource too.",
    "batchTip": "Craft in batches to save daylight.",
    "stationNote": "No station needed."
  },
  {
    "id": "r_backpack",
    "name": "Weave Backpack",
    "station": "loom",
    "inputs": [
      {
        "item": "fiber",
        "qty": 6
      },
      {
        "item": "rope",
        "qty": 1
      },
      {
        "item": "stick",
        "qty": 2
      }
    ],
    "output": "backpack",
    "outputQty": 1,
    "minutes": 90,
    "skill": "crafting",
    "desc": "At the loom, turn 6× fiber, 1× rope, 2× stick into 1× backpack. Takes 90 minutes.",
    "unlockLevel": 2,
    "difficulty": 2,
    "xp": 25,
    "tip": "Batch-craft backpack when materials are plentiful; time is a resource too.",
    "batchTip": "Craft in batches to save daylight.",
    "stationNote": "Requires the loom."
  },
  {
    "id": "r_waterskin",
    "name": "Sew Waterskin",
    "station": "workbench",
    "inputs": [
      {
        "item": "leather",
        "qty": 1
      },
      {
        "item": "resin",
        "qty": 1
      },
      {
        "item": "rope",
        "qty": 1
      }
    ],
    "output": "waterskin",
    "outputQty": 1,
    "minutes": 50,
    "skill": "crafting",
    "desc": "At the workbench, turn 1× leather, 1× resin, 1× rope into 1× waterskin. Takes 50 minutes.",
    "unlockLevel": 1,
    "difficulty": 1,
    "xp": 18,
    "tip": "Batch-craft waterskin when materials are plentiful; time is a resource too.",
    "batchTip": "Craft in batches to save daylight.",
    "stationNote": "Requires the workbench."
  },
  {
    "id": "r_compass",
    "name": "Build Compass",
    "station": "workbench",
    "inputs": [
      {
        "item": "magnetite",
        "qty": 1
      },
      {
        "item": "bamboo",
        "qty": 1
      },
      {
        "item": "shell",
        "qty": 1
      }
    ],
    "output": "compass",
    "outputQty": 1,
    "minutes": 45,
    "skill": "crafting",
    "desc": "At the workbench, turn 1× magnetite, 1× bamboo, 1× shell into 1× compass. Takes 45 minutes.",
    "unlockLevel": 1,
    "difficulty": 1,
    "xp": 17,
    "tip": "Batch-craft compass when materials are plentiful; time is a resource too.",
    "batchTip": "Craft in batches to save daylight.",
    "stationNote": "Requires the workbench."
  },
  {
    "id": "r_spyglass",
    "name": "Grind Spyglass",
    "station": "workbench",
    "inputs": [
      {
        "item": "crystal",
        "qty": 1
      },
      {
        "item": "bamboo",
        "qty": 1
      },
      {
        "item": "leather",
        "qty": 1
      }
    ],
    "output": "spyglass",
    "outputQty": 1,
    "minutes": 75,
    "skill": "crafting",
    "desc": "At the workbench, turn 1× crystal, 1× bamboo, 1× leather into 1× spyglass. Takes 75 minutes.",
    "unlockLevel": 2,
    "difficulty": 2,
    "xp": 22,
    "tip": "Batch-craft spyglass when materials are plentiful; time is a resource too.",
    "batchTip": "Craft in batches to save daylight.",
    "stationNote": "Requires the workbench."
  },
  {
    "id": "r_lantern",
    "name": "Build Lantern",
    "station": "workbench",
    "inputs": [
      {
        "item": "oil",
        "qty": 1
      },
      {
        "item": "glassPane",
        "qty": 1
      },
      {
        "item": "stick",
        "qty": 2
      }
    ],
    "output": "lantern",
    "outputQty": 1,
    "minutes": 60,
    "skill": "crafting",
    "desc": "At the workbench, turn 1× oil, 1× glassPane, 2× stick into 1× lantern. Takes 60 minutes.",
    "unlockLevel": 2,
    "difficulty": 2,
    "xp": 20,
    "tip": "Batch-craft lantern when materials are plentiful; time is a resource too.",
    "batchTip": "Craft in batches to save daylight.",
    "stationNote": "Requires the workbench."
  },
  {
    "id": "r_bow",
    "name": "Carve Longbow",
    "station": "workbench",
    "inputs": [
      {
        "item": "wood",
        "qty": 1
      },
      {
        "item": "fiber",
        "qty": 2
      },
      {
        "item": "beeswax",
        "qty": 1
      }
    ],
    "output": "bow",
    "outputQty": 1,
    "minutes": 90,
    "skill": "crafting",
    "desc": "At the workbench, turn 1× wood, 2× fiber, 1× beeswax into 1× bow. Takes 90 minutes.",
    "unlockLevel": 2,
    "difficulty": 2,
    "xp": 25,
    "tip": "Batch-craft bow when materials are plentiful; time is a resource too.",
    "batchTip": "Craft in batches to save daylight.",
    "stationNote": "Requires the workbench."
  },
  {
    "id": "r_arrow",
    "name": "Fletch Arrows",
    "station": "hands",
    "inputs": [
      {
        "item": "stick",
        "qty": 1
      },
      {
        "item": "flint",
        "qty": 1
      },
      {
        "item": "feather",
        "qty": 1
      }
    ],
    "output": "arrow",
    "outputQty": 3,
    "minutes": 20,
    "skill": "crafting",
    "desc": "At the hands, turn 1× stick, 1× flint, 1× feather into 3× arrow. Takes 20 minutes.",
    "unlockLevel": 1,
    "difficulty": 1,
    "xp": 13,
    "tip": "Batch-craft arrow when materials are plentiful; time is a resource too.",
    "batchTip": "Craft in batches to save daylight.",
    "stationNote": "No station needed."
  },
  {
    "id": "r_spearTrap",
    "name": "Set Spike Trap",
    "station": "hands",
    "inputs": [
      {
        "item": "stick",
        "qty": 4
      },
      {
        "item": "rope",
        "qty": 1
      }
    ],
    "output": "spearTrap",
    "outputQty": 1,
    "minutes": 35,
    "skill": "hunting",
    "desc": "At the hands, turn 4× stick, 1× rope into 1× spearTrap. Takes 35 minutes.",
    "unlockLevel": 1,
    "difficulty": 1,
    "xp": 15,
    "tip": "Batch-craft spearTrap when materials are plentiful; time is a resource too.",
    "batchTip": "Craft in batches to save daylight.",
    "stationNote": "No station needed."
  },
  {
    "id": "r_fishingNet",
    "name": "Knot Fishing Net",
    "station": "loom",
    "inputs": [
      {
        "item": "fiber",
        "qty": 6
      },
      {
        "item": "rope",
        "qty": 1
      },
      {
        "item": "shell",
        "qty": 2
      }
    ],
    "output": "fishingNet",
    "outputQty": 1,
    "minutes": 80,
    "skill": "fishing",
    "desc": "At the loom, turn 6× fiber, 1× rope, 2× shell into 1× fishingNet. Takes 80 minutes.",
    "unlockLevel": 2,
    "difficulty": 2,
    "xp": 23,
    "tip": "Batch-craft fishingNet when materials are plentiful; time is a resource too.",
    "batchTip": "Craft in batches to save daylight.",
    "stationNote": "Requires the loom."
  },
  {
    "id": "r_signalMirror",
    "name": "Polish Signal Mirror",
    "station": "workbench",
    "inputs": [
      {
        "item": "crystal",
        "qty": 1
      },
      {
        "item": "shell",
        "qty": 2
      },
      {
        "item": "wood",
        "qty": 1
      }
    ],
    "output": "signalMirror",
    "outputQty": 1,
    "minutes": 50,
    "skill": "crafting",
    "desc": "At the workbench, turn 1× crystal, 2× shell, 1× wood into 1× signalMirror. Takes 50 minutes.",
    "unlockLevel": 1,
    "difficulty": 1,
    "xp": 18,
    "tip": "Batch-craft signalMirror when materials are plentiful; time is a resource too.",
    "batchTip": "Craft in batches to save daylight.",
    "stationNote": "Requires the workbench."
  },
  {
    "id": "r_flare",
    "name": "Pack Signal Flare",
    "station": "workbench",
    "inputs": [
      {
        "item": "gunpowder",
        "qty": 1
      },
      {
        "item": "sulfur",
        "qty": 1
      },
      {
        "item": "bamboo",
        "qty": 1
      }
    ],
    "output": "flare",
    "outputQty": 1,
    "minutes": 40,
    "skill": "crafting",
    "desc": "At the workbench, turn 1× gunpowder, 1× sulfur, 1× bamboo into 1× flare. Takes 40 minutes.",
    "unlockLevel": 1,
    "difficulty": 1,
    "xp": 16,
    "tip": "Batch-craft flare when materials are plentiful; time is a resource too.",
    "batchTip": "Craft in batches to save daylight.",
    "stationNote": "Requires the workbench."
  },
  {
    "id": "r_mapChart",
    "name": "Draw Island Chart",
    "station": "hands",
    "inputs": [
      {
        "item": "paper",
        "qty": 2
      },
      {
        "item": "ink",
        "qty": 1
      }
    ],
    "output": "mapChart",
    "outputQty": 1,
    "minutes": 60,
    "skill": "exploration",
    "desc": "At the hands, turn 2× paper, 1× ink into 1× mapChart. Takes 60 minutes.",
    "unlockLevel": 2,
    "difficulty": 2,
    "xp": 20,
    "tip": "Batch-craft mapChart when materials are plentiful; time is a resource too.",
    "batchTip": "Craft in batches to save daylight.",
    "stationNote": "No station needed."
  },
  {
    "id": "r_journalBook",
    "name": "Bind Journal",
    "station": "workbench",
    "inputs": [
      {
        "item": "paper",
        "qty": 4
      },
      {
        "item": "leather",
        "qty": 1
      },
      {
        "item": "fiber",
        "qty": 1
      }
    ],
    "output": "journalBook",
    "outputQty": 1,
    "minutes": 45,
    "skill": "crafting",
    "desc": "At the workbench, turn 4× paper, 1× leather, 1× fiber into 1× journalBook. Takes 45 minutes.",
    "unlockLevel": 1,
    "difficulty": 1,
    "xp": 17,
    "tip": "Batch-craft journalBook when materials are plentiful; time is a resource too.",
    "batchTip": "Craft in batches to save daylight.",
    "stationNote": "Requires the workbench."
  },
  {
    "id": "r_amulet",
    "name": "String Shell Amulet",
    "station": "hands",
    "inputs": [
      {
        "item": "shell",
        "qty": 3
      },
      {
        "item": "pearl",
        "qty": 1
      },
      {
        "item": "fiber",
        "qty": 1
      }
    ],
    "output": "amulet",
    "outputQty": 1,
    "minutes": 30,
    "skill": "crafting",
    "desc": "At the hands, turn 3× shell, 1× pearl, 1× fiber into 1× amulet. Takes 30 minutes.",
    "unlockLevel": 1,
    "difficulty": 1,
    "xp": 15,
    "tip": "Batch-craft amulet when materials are plentiful; time is a resource too.",
    "batchTip": "Craft in batches to save daylight.",
    "stationNote": "No station needed."
  },
  {
    "id": "r_drum",
    "name": "Stretch Signal Drum",
    "station": "workbench",
    "inputs": [
      {
        "item": "hide",
        "qty": 1
      },
      {
        "item": "wood",
        "qty": 2
      },
      {
        "item": "rope",
        "qty": 1
      }
    ],
    "output": "drum",
    "outputQty": 1,
    "minutes": 70,
    "skill": "crafting",
    "desc": "At the workbench, turn 1× hide, 2× wood, 1× rope into 1× drum. Takes 70 minutes.",
    "unlockLevel": 2,
    "difficulty": 2,
    "xp": 21,
    "tip": "Batch-craft drum when materials are plentiful; time is a resource too.",
    "batchTip": "Craft in batches to save daylight.",
    "stationNote": "Requires the workbench."
  },
  {
    "id": "r_kite",
    "name": "Build Signal Kite",
    "station": "workbench",
    "inputs": [
      {
        "item": "bamboo",
        "qty": 2
      },
      {
        "item": "linen",
        "qty": 1
      },
      {
        "item": "rope",
        "qty": 2
      },
      {
        "item": "palmLeaf",
        "qty": 1
      }
    ],
    "output": "kite",
    "outputQty": 1,
    "minutes": 65,
    "skill": "crafting",
    "desc": "At the workbench, turn 2× bamboo, 1× linen, 2× rope, 1× palmLeaf into 1× kite. Takes 65 minutes.",
    "unlockLevel": 2,
    "difficulty": 2,
    "xp": 20,
    "tip": "Batch-craft kite when materials are plentiful; time is a resource too.",
    "batchTip": "Craft in batches to save daylight.",
    "stationNote": "Requires the workbench."
  },
  {
    "id": "r_raftKit",
    "name": "Lash Rescue Raft",
    "station": "beach",
    "inputs": [
      {
        "item": "wood",
        "qty": 8
      },
      {
        "item": "rope",
        "qty": 4
      },
      {
        "item": "palmLeaf",
        "qty": 4
      },
      {
        "item": "tar",
        "qty": 1
      }
    ],
    "output": "raftKit",
    "outputQty": 1,
    "minutes": 240,
    "skill": "building",
    "desc": "At the beach, turn 8× wood, 4× rope, 4× palmLeaf, 1× tar into 1× raftKit. Takes 240 minutes.",
    "unlockLevel": 3,
    "difficulty": 5,
    "xp": 50,
    "tip": "Batch-craft raftKit when materials are plentiful; time is a resource too.",
    "batchTip": "Craft in batches to save daylight.",
    "stationNote": "No station needed."
  },
  {
    "id": "r_stoneAxe",
    "name": "Knapp Stone Axe",
    "station": "workbench",
    "inputs": [
      {
        "item": "stone",
        "qty": 2
      },
      {
        "item": "stick",
        "qty": 1
      },
      {
        "item": "fiber",
        "qty": 1
      }
    ],
    "output": "stoneAxe",
    "outputQty": 1,
    "minutes": 30,
    "skill": "crafting",
    "desc": "At the workbench, turn 2× stone, 1× stick, 1× fiber into 1× stoneAxe. Takes 30 minutes.",
    "unlockLevel": 1,
    "difficulty": 1,
    "xp": 15,
    "tip": "Batch-craft stoneAxe when materials are plentiful; time is a resource too.",
    "batchTip": "Craft in batches to save daylight.",
    "stationNote": "Requires the workbench."
  },
  {
    "id": "r_flintAxe",
    "name": "Knapp Flint Axe",
    "station": "workbench",
    "inputs": [
      {
        "item": "flint",
        "qty": 2
      },
      {
        "item": "stick",
        "qty": 1
      },
      {
        "item": "fiber",
        "qty": 1
      }
    ],
    "output": "flintAxe",
    "outputQty": 1,
    "minutes": 40,
    "skill": "crafting",
    "desc": "At the workbench, turn 2× flint, 1× stick, 1× fiber into 1× flintAxe. Takes 40 minutes.",
    "unlockLevel": 1,
    "difficulty": 1,
    "xp": 16,
    "tip": "Batch-craft flintAxe when materials are plentiful; time is a resource too.",
    "batchTip": "Craft in batches to save daylight.",
    "stationNote": "Requires the workbench."
  },
  {
    "id": "r_boneAxe",
    "name": "Knapp Bone Axe",
    "station": "workbench",
    "inputs": [
      {
        "item": "bone",
        "qty": 2
      },
      {
        "item": "stick",
        "qty": 1
      },
      {
        "item": "fiber",
        "qty": 1
      }
    ],
    "output": "boneAxe",
    "outputQty": 1,
    "minutes": 40,
    "skill": "crafting",
    "desc": "At the workbench, turn 2× bone, 1× stick, 1× fiber into 1× boneAxe. Takes 40 minutes.",
    "unlockLevel": 1,
    "difficulty": 1,
    "xp": 16,
    "tip": "Batch-craft boneAxe when materials are plentiful; time is a resource too.",
    "batchTip": "Craft in batches to save daylight.",
    "stationNote": "Requires the workbench."
  },
  {
    "id": "r_copperAxe",
    "name": "Knapp Copper Axe",
    "station": "workbench",
    "inputs": [
      {
        "item": "copperOre",
        "qty": 2
      },
      {
        "item": "stick",
        "qty": 1
      },
      {
        "item": "fiber",
        "qty": 1
      },
      {
        "item": "charcoal",
        "qty": 2
      }
    ],
    "output": "copperAxe",
    "outputQty": 1,
    "minutes": 50,
    "skill": "crafting",
    "desc": "At the workbench, turn 2× copperOre, 1× stick, 1× fiber, 2× charcoal into 1× copperAxe. Takes 50 minutes.",
    "unlockLevel": 1,
    "difficulty": 1,
    "xp": 18,
    "tip": "Batch-craft copperAxe when materials are plentiful; time is a resource too.",
    "batchTip": "Craft in batches to save daylight.",
    "stationNote": "Requires the workbench."
  },
  {
    "id": "r_bronzeAxe",
    "name": "Forge Bronze Axe",
    "station": "forge",
    "inputs": [
      {
        "item": "copperOre",
        "qty": 2
      },
      {
        "item": "stick",
        "qty": 1
      },
      {
        "item": "fiber",
        "qty": 1
      },
      {
        "item": "tinOre",
        "qty": 1
      }
    ],
    "output": "bronzeAxe",
    "outputQty": 1,
    "minutes": 60,
    "skill": "smithing",
    "desc": "At the forge, turn 2× copperOre, 1× stick, 1× fiber, 1× tinOre into 1× bronzeAxe. Takes 60 minutes.",
    "unlockLevel": 2,
    "difficulty": 2,
    "xp": 20,
    "tip": "Batch-craft bronzeAxe when materials are plentiful; time is a resource too.",
    "batchTip": "Craft in batches to save daylight.",
    "stationNote": "Requires the forge."
  },
  {
    "id": "r_ironAxe",
    "name": "Forge Iron Axe",
    "station": "forge",
    "inputs": [
      {
        "item": "ironOre",
        "qty": 2
      },
      {
        "item": "stick",
        "qty": 1
      },
      {
        "item": "fiber",
        "qty": 1
      },
      {
        "item": "charcoal",
        "qty": 2
      }
    ],
    "output": "ironAxe",
    "outputQty": 1,
    "minutes": 70,
    "skill": "smithing",
    "desc": "At the forge, turn 2× ironOre, 1× stick, 1× fiber, 2× charcoal into 1× ironAxe. Takes 70 minutes.",
    "unlockLevel": 2,
    "difficulty": 2,
    "xp": 21,
    "tip": "Batch-craft ironAxe when materials are plentiful; time is a resource too.",
    "batchTip": "Craft in batches to save daylight.",
    "stationNote": "Requires the forge."
  },
  {
    "id": "r_steelAxe",
    "name": "Forge Steel Axe",
    "station": "forge",
    "inputs": [
      {
        "item": "ironOre",
        "qty": 2
      },
      {
        "item": "stick",
        "qty": 1
      },
      {
        "item": "fiber",
        "qty": 1
      },
      {
        "item": "charcoal",
        "qty": 2
      }
    ],
    "output": "steelAxe",
    "outputQty": 1,
    "minutes": 80,
    "skill": "smithing",
    "desc": "At the forge, turn 2× ironOre, 1× stick, 1× fiber, 2× charcoal into 1× steelAxe. Takes 80 minutes.",
    "unlockLevel": 2,
    "difficulty": 2,
    "xp": 23,
    "tip": "Batch-craft steelAxe when materials are plentiful; time is a resource too.",
    "batchTip": "Craft in batches to save daylight.",
    "stationNote": "Requires the forge."
  },
  {
    "id": "r_obsidianAxe",
    "name": "Forge Obsidian Axe",
    "station": "forge",
    "inputs": [
      {
        "item": "obsidianShard",
        "qty": 2
      },
      {
        "item": "stick",
        "qty": 1
      },
      {
        "item": "fiber",
        "qty": 1
      }
    ],
    "output": "obsidianAxe",
    "outputQty": 1,
    "minutes": 90,
    "skill": "smithing",
    "desc": "At the forge, turn 2× obsidianShard, 1× stick, 1× fiber into 1× obsidianAxe. Takes 90 minutes.",
    "unlockLevel": 2,
    "difficulty": 2,
    "xp": 25,
    "tip": "Batch-craft obsidianAxe when materials are plentiful; time is a resource too.",
    "batchTip": "Craft in batches to save daylight.",
    "stationNote": "Requires the forge."
  },
  {
    "id": "r_stonePickaxe",
    "name": "Knapp Stone Pickaxe",
    "station": "workbench",
    "inputs": [
      {
        "item": "stone",
        "qty": 2
      },
      {
        "item": "stick",
        "qty": 1
      },
      {
        "item": "fiber",
        "qty": 1
      }
    ],
    "output": "stonePickaxe",
    "outputQty": 1,
    "minutes": 30,
    "skill": "crafting",
    "desc": "At the workbench, turn 2× stone, 1× stick, 1× fiber into 1× stonePickaxe. Takes 30 minutes.",
    "unlockLevel": 1,
    "difficulty": 1,
    "xp": 15,
    "tip": "Batch-craft stonePickaxe when materials are plentiful; time is a resource too.",
    "batchTip": "Craft in batches to save daylight.",
    "stationNote": "Requires the workbench."
  },
  {
    "id": "r_flintPickaxe",
    "name": "Knapp Flint Pickaxe",
    "station": "workbench",
    "inputs": [
      {
        "item": "flint",
        "qty": 2
      },
      {
        "item": "stick",
        "qty": 1
      },
      {
        "item": "fiber",
        "qty": 1
      }
    ],
    "output": "flintPickaxe",
    "outputQty": 1,
    "minutes": 40,
    "skill": "crafting",
    "desc": "At the workbench, turn 2× flint, 1× stick, 1× fiber into 1× flintPickaxe. Takes 40 minutes.",
    "unlockLevel": 1,
    "difficulty": 1,
    "xp": 16,
    "tip": "Batch-craft flintPickaxe when materials are plentiful; time is a resource too.",
    "batchTip": "Craft in batches to save daylight.",
    "stationNote": "Requires the workbench."
  },
  {
    "id": "r_bonePickaxe",
    "name": "Knapp Bone Pickaxe",
    "station": "workbench",
    "inputs": [
      {
        "item": "bone",
        "qty": 2
      },
      {
        "item": "stick",
        "qty": 1
      },
      {
        "item": "fiber",
        "qty": 1
      }
    ],
    "output": "bonePickaxe",
    "outputQty": 1,
    "minutes": 40,
    "skill": "crafting",
    "desc": "At the workbench, turn 2× bone, 1× stick, 1× fiber into 1× bonePickaxe. Takes 40 minutes.",
    "unlockLevel": 1,
    "difficulty": 1,
    "xp": 16,
    "tip": "Batch-craft bonePickaxe when materials are plentiful; time is a resource too.",
    "batchTip": "Craft in batches to save daylight.",
    "stationNote": "Requires the workbench."
  },
  {
    "id": "r_copperPickaxe",
    "name": "Knapp Copper Pickaxe",
    "station": "workbench",
    "inputs": [
      {
        "item": "copperOre",
        "qty": 2
      },
      {
        "item": "stick",
        "qty": 1
      },
      {
        "item": "fiber",
        "qty": 1
      },
      {
        "item": "charcoal",
        "qty": 2
      }
    ],
    "output": "copperPickaxe",
    "outputQty": 1,
    "minutes": 50,
    "skill": "crafting",
    "desc": "At the workbench, turn 2× copperOre, 1× stick, 1× fiber, 2× charcoal into 1× copperPickaxe. Takes 50 minutes.",
    "unlockLevel": 1,
    "difficulty": 1,
    "xp": 18,
    "tip": "Batch-craft copperPickaxe when materials are plentiful; time is a resource too.",
    "batchTip": "Craft in batches to save daylight.",
    "stationNote": "Requires the workbench."
  },
  {
    "id": "r_bronzePickaxe",
    "name": "Forge Bronze Pickaxe",
    "station": "forge",
    "inputs": [
      {
        "item": "copperOre",
        "qty": 2
      },
      {
        "item": "stick",
        "qty": 1
      },
      {
        "item": "fiber",
        "qty": 1
      },
      {
        "item": "tinOre",
        "qty": 1
      }
    ],
    "output": "bronzePickaxe",
    "outputQty": 1,
    "minutes": 60,
    "skill": "smithing",
    "desc": "At the forge, turn 2× copperOre, 1× stick, 1× fiber, 1× tinOre into 1× bronzePickaxe. Takes 60 minutes.",
    "unlockLevel": 2,
    "difficulty": 2,
    "xp": 20,
    "tip": "Batch-craft bronzePickaxe when materials are plentiful; time is a resource too.",
    "batchTip": "Craft in batches to save daylight.",
    "stationNote": "Requires the forge."
  },
  {
    "id": "r_ironPickaxe",
    "name": "Forge Iron Pickaxe",
    "station": "forge",
    "inputs": [
      {
        "item": "ironOre",
        "qty": 2
      },
      {
        "item": "stick",
        "qty": 1
      },
      {
        "item": "fiber",
        "qty": 1
      },
      {
        "item": "charcoal",
        "qty": 2
      }
    ],
    "output": "ironPickaxe",
    "outputQty": 1,
    "minutes": 70,
    "skill": "smithing",
    "desc": "At the forge, turn 2× ironOre, 1× stick, 1× fiber, 2× charcoal into 1× ironPickaxe. Takes 70 minutes.",
    "unlockLevel": 2,
    "difficulty": 2,
    "xp": 21,
    "tip": "Batch-craft ironPickaxe when materials are plentiful; time is a resource too.",
    "batchTip": "Craft in batches to save daylight.",
    "stationNote": "Requires the forge."
  },
  {
    "id": "r_steelPickaxe",
    "name": "Forge Steel Pickaxe",
    "station": "forge",
    "inputs": [
      {
        "item": "ironOre",
        "qty": 2
      },
      {
        "item": "stick",
        "qty": 1
      },
      {
        "item": "fiber",
        "qty": 1
      },
      {
        "item": "charcoal",
        "qty": 2
      }
    ],
    "output": "steelPickaxe",
    "outputQty": 1,
    "minutes": 80,
    "skill": "smithing",
    "desc": "At the forge, turn 2× ironOre, 1× stick, 1× fiber, 2× charcoal into 1× steelPickaxe. Takes 80 minutes.",
    "unlockLevel": 2,
    "difficulty": 2,
    "xp": 23,
    "tip": "Batch-craft steelPickaxe when materials are plentiful; time is a resource too.",
    "batchTip": "Craft in batches to save daylight.",
    "stationNote": "Requires the forge."
  },
  {
    "id": "r_obsidianPickaxe",
    "name": "Forge Obsidian Pickaxe",
    "station": "forge",
    "inputs": [
      {
        "item": "obsidianShard",
        "qty": 2
      },
      {
        "item": "stick",
        "qty": 1
      },
      {
        "item": "fiber",
        "qty": 1
      }
    ],
    "output": "obsidianPickaxe",
    "outputQty": 1,
    "minutes": 90,
    "skill": "smithing",
    "desc": "At the forge, turn 2× obsidianShard, 1× stick, 1× fiber into 1× obsidianPickaxe. Takes 90 minutes.",
    "unlockLevel": 2,
    "difficulty": 2,
    "xp": 25,
    "tip": "Batch-craft obsidianPickaxe when materials are plentiful; time is a resource too.",
    "batchTip": "Craft in batches to save daylight.",
    "stationNote": "Requires the forge."
  },
  {
    "id": "r_stoneKnife",
    "name": "Knapp Stone Knife",
    "station": "workbench",
    "inputs": [
      {
        "item": "stone",
        "qty": 2
      },
      {
        "item": "stick",
        "qty": 1
      },
      {
        "item": "fiber",
        "qty": 1
      }
    ],
    "output": "stoneKnife",
    "outputQty": 1,
    "minutes": 30,
    "skill": "crafting",
    "desc": "At the workbench, turn 2× stone, 1× stick, 1× fiber into 1× stoneKnife. Takes 30 minutes.",
    "unlockLevel": 1,
    "difficulty": 1,
    "xp": 15,
    "tip": "Batch-craft stoneKnife when materials are plentiful; time is a resource too.",
    "batchTip": "Craft in batches to save daylight.",
    "stationNote": "Requires the workbench."
  },
  {
    "id": "r_flintKnife",
    "name": "Knapp Flint Knife",
    "station": "workbench",
    "inputs": [
      {
        "item": "flint",
        "qty": 2
      },
      {
        "item": "stick",
        "qty": 1
      },
      {
        "item": "fiber",
        "qty": 1
      }
    ],
    "output": "flintKnife",
    "outputQty": 1,
    "minutes": 40,
    "skill": "crafting",
    "desc": "At the workbench, turn 2× flint, 1× stick, 1× fiber into 1× flintKnife. Takes 40 minutes.",
    "unlockLevel": 1,
    "difficulty": 1,
    "xp": 16,
    "tip": "Batch-craft flintKnife when materials are plentiful; time is a resource too.",
    "batchTip": "Craft in batches to save daylight.",
    "stationNote": "Requires the workbench."
  },
  {
    "id": "r_boneKnife",
    "name": "Knapp Bone Knife",
    "station": "workbench",
    "inputs": [
      {
        "item": "bone",
        "qty": 2
      },
      {
        "item": "stick",
        "qty": 1
      },
      {
        "item": "fiber",
        "qty": 1
      }
    ],
    "output": "boneKnife",
    "outputQty": 1,
    "minutes": 40,
    "skill": "crafting",
    "desc": "At the workbench, turn 2× bone, 1× stick, 1× fiber into 1× boneKnife. Takes 40 minutes.",
    "unlockLevel": 1,
    "difficulty": 1,
    "xp": 16,
    "tip": "Batch-craft boneKnife when materials are plentiful; time is a resource too.",
    "batchTip": "Craft in batches to save daylight.",
    "stationNote": "Requires the workbench."
  },
  {
    "id": "r_copperKnife",
    "name": "Knapp Copper Knife",
    "station": "workbench",
    "inputs": [
      {
        "item": "copperOre",
        "qty": 2
      },
      {
        "item": "stick",
        "qty": 1
      },
      {
        "item": "fiber",
        "qty": 1
      },
      {
        "item": "charcoal",
        "qty": 2
      }
    ],
    "output": "copperKnife",
    "outputQty": 1,
    "minutes": 50,
    "skill": "crafting",
    "desc": "At the workbench, turn 2× copperOre, 1× stick, 1× fiber, 2× charcoal into 1× copperKnife. Takes 50 minutes.",
    "unlockLevel": 1,
    "difficulty": 1,
    "xp": 18,
    "tip": "Batch-craft copperKnife when materials are plentiful; time is a resource too.",
    "batchTip": "Craft in batches to save daylight.",
    "stationNote": "Requires the workbench."
  },
  {
    "id": "r_bronzeKnife",
    "name": "Forge Bronze Knife",
    "station": "forge",
    "inputs": [
      {
        "item": "copperOre",
        "qty": 2
      },
      {
        "item": "stick",
        "qty": 1
      },
      {
        "item": "fiber",
        "qty": 1
      },
      {
        "item": "tinOre",
        "qty": 1
      }
    ],
    "output": "bronzeKnife",
    "outputQty": 1,
    "minutes": 60,
    "skill": "smithing",
    "desc": "At the forge, turn 2× copperOre, 1× stick, 1× fiber, 1× tinOre into 1× bronzeKnife. Takes 60 minutes.",
    "unlockLevel": 2,
    "difficulty": 2,
    "xp": 20,
    "tip": "Batch-craft bronzeKnife when materials are plentiful; time is a resource too.",
    "batchTip": "Craft in batches to save daylight.",
    "stationNote": "Requires the forge."
  },
  {
    "id": "r_ironKnife",
    "name": "Forge Iron Knife",
    "station": "forge",
    "inputs": [
      {
        "item": "ironOre",
        "qty": 2
      },
      {
        "item": "stick",
        "qty": 1
      },
      {
        "item": "fiber",
        "qty": 1
      },
      {
        "item": "charcoal",
        "qty": 2
      }
    ],
    "output": "ironKnife",
    "outputQty": 1,
    "minutes": 70,
    "skill": "smithing",
    "desc": "At the forge, turn 2× ironOre, 1× stick, 1× fiber, 2× charcoal into 1× ironKnife. Takes 70 minutes.",
    "unlockLevel": 2,
    "difficulty": 2,
    "xp": 21,
    "tip": "Batch-craft ironKnife when materials are plentiful; time is a resource too.",
    "batchTip": "Craft in batches to save daylight.",
    "stationNote": "Requires the forge."
  },
  {
    "id": "r_steelKnife",
    "name": "Forge Steel Knife",
    "station": "forge",
    "inputs": [
      {
        "item": "ironOre",
        "qty": 2
      },
      {
        "item": "stick",
        "qty": 1
      },
      {
        "item": "fiber",
        "qty": 1
      },
      {
        "item": "charcoal",
        "qty": 2
      }
    ],
    "output": "steelKnife",
    "outputQty": 1,
    "minutes": 80,
    "skill": "smithing",
    "desc": "At the forge, turn 2× ironOre, 1× stick, 1× fiber, 2× charcoal into 1× steelKnife. Takes 80 minutes.",
    "unlockLevel": 2,
    "difficulty": 2,
    "xp": 23,
    "tip": "Batch-craft steelKnife when materials are plentiful; time is a resource too.",
    "batchTip": "Craft in batches to save daylight.",
    "stationNote": "Requires the forge."
  },
  {
    "id": "r_obsidianKnife",
    "name": "Forge Obsidian Knife",
    "station": "forge",
    "inputs": [
      {
        "item": "obsidianShard",
        "qty": 2
      },
      {
        "item": "stick",
        "qty": 1
      },
      {
        "item": "fiber",
        "qty": 1
      }
    ],
    "output": "obsidianKnife",
    "outputQty": 1,
    "minutes": 90,
    "skill": "smithing",
    "desc": "At the forge, turn 2× obsidianShard, 1× stick, 1× fiber into 1× obsidianKnife. Takes 90 minutes.",
    "unlockLevel": 2,
    "difficulty": 2,
    "xp": 25,
    "tip": "Batch-craft obsidianKnife when materials are plentiful; time is a resource too.",
    "batchTip": "Craft in batches to save daylight.",
    "stationNote": "Requires the forge."
  },
  {
    "id": "r_stoneSpear",
    "name": "Knapp Stone Spear",
    "station": "workbench",
    "inputs": [
      {
        "item": "stone",
        "qty": 2
      },
      {
        "item": "stick",
        "qty": 1
      },
      {
        "item": "fiber",
        "qty": 1
      }
    ],
    "output": "stoneSpear",
    "outputQty": 1,
    "minutes": 30,
    "skill": "crafting",
    "desc": "At the workbench, turn 2× stone, 1× stick, 1× fiber into 1× stoneSpear. Takes 30 minutes.",
    "unlockLevel": 1,
    "difficulty": 1,
    "xp": 15,
    "tip": "Batch-craft stoneSpear when materials are plentiful; time is a resource too.",
    "batchTip": "Craft in batches to save daylight.",
    "stationNote": "Requires the workbench."
  },
  {
    "id": "r_flintSpear",
    "name": "Knapp Flint Spear",
    "station": "workbench",
    "inputs": [
      {
        "item": "flint",
        "qty": 2
      },
      {
        "item": "stick",
        "qty": 1
      },
      {
        "item": "fiber",
        "qty": 1
      }
    ],
    "output": "flintSpear",
    "outputQty": 1,
    "minutes": 40,
    "skill": "crafting",
    "desc": "At the workbench, turn 2× flint, 1× stick, 1× fiber into 1× flintSpear. Takes 40 minutes.",
    "unlockLevel": 1,
    "difficulty": 1,
    "xp": 16,
    "tip": "Batch-craft flintSpear when materials are plentiful; time is a resource too.",
    "batchTip": "Craft in batches to save daylight.",
    "stationNote": "Requires the workbench."
  },
  {
    "id": "r_boneSpear",
    "name": "Knapp Bone Spear",
    "station": "workbench",
    "inputs": [
      {
        "item": "bone",
        "qty": 2
      },
      {
        "item": "stick",
        "qty": 1
      },
      {
        "item": "fiber",
        "qty": 1
      }
    ],
    "output": "boneSpear",
    "outputQty": 1,
    "minutes": 40,
    "skill": "crafting",
    "desc": "At the workbench, turn 2× bone, 1× stick, 1× fiber into 1× boneSpear. Takes 40 minutes.",
    "unlockLevel": 1,
    "difficulty": 1,
    "xp": 16,
    "tip": "Batch-craft boneSpear when materials are plentiful; time is a resource too.",
    "batchTip": "Craft in batches to save daylight.",
    "stationNote": "Requires the workbench."
  },
  {
    "id": "r_copperSpear",
    "name": "Knapp Copper Spear",
    "station": "workbench",
    "inputs": [
      {
        "item": "copperOre",
        "qty": 2
      },
      {
        "item": "stick",
        "qty": 1
      },
      {
        "item": "fiber",
        "qty": 1
      },
      {
        "item": "charcoal",
        "qty": 2
      }
    ],
    "output": "copperSpear",
    "outputQty": 1,
    "minutes": 50,
    "skill": "crafting",
    "desc": "At the workbench, turn 2× copperOre, 1× stick, 1× fiber, 2× charcoal into 1× copperSpear. Takes 50 minutes.",
    "unlockLevel": 1,
    "difficulty": 1,
    "xp": 18,
    "tip": "Batch-craft copperSpear when materials are plentiful; time is a resource too.",
    "batchTip": "Craft in batches to save daylight.",
    "stationNote": "Requires the workbench."
  },
  {
    "id": "r_bronzeSpear",
    "name": "Forge Bronze Spear",
    "station": "forge",
    "inputs": [
      {
        "item": "copperOre",
        "qty": 2
      },
      {
        "item": "stick",
        "qty": 1
      },
      {
        "item": "fiber",
        "qty": 1
      },
      {
        "item": "tinOre",
        "qty": 1
      }
    ],
    "output": "bronzeSpear",
    "outputQty": 1,
    "minutes": 60,
    "skill": "smithing",
    "desc": "At the forge, turn 2× copperOre, 1× stick, 1× fiber, 1× tinOre into 1× bronzeSpear. Takes 60 minutes.",
    "unlockLevel": 2,
    "difficulty": 2,
    "xp": 20,
    "tip": "Batch-craft bronzeSpear when materials are plentiful; time is a resource too.",
    "batchTip": "Craft in batches to save daylight.",
    "stationNote": "Requires the forge."
  },
  {
    "id": "r_ironSpear",
    "name": "Forge Iron Spear",
    "station": "forge",
    "inputs": [
      {
        "item": "ironOre",
        "qty": 2
      },
      {
        "item": "stick",
        "qty": 1
      },
      {
        "item": "fiber",
        "qty": 1
      },
      {
        "item": "charcoal",
        "qty": 2
      }
    ],
    "output": "ironSpear",
    "outputQty": 1,
    "minutes": 70,
    "skill": "smithing",
    "desc": "At the forge, turn 2× ironOre, 1× stick, 1× fiber, 2× charcoal into 1× ironSpear. Takes 70 minutes.",
    "unlockLevel": 2,
    "difficulty": 2,
    "xp": 21,
    "tip": "Batch-craft ironSpear when materials are plentiful; time is a resource too.",
    "batchTip": "Craft in batches to save daylight.",
    "stationNote": "Requires the forge."
  },
  {
    "id": "r_steelSpear",
    "name": "Forge Steel Spear",
    "station": "forge",
    "inputs": [
      {
        "item": "ironOre",
        "qty": 2
      },
      {
        "item": "stick",
        "qty": 1
      },
      {
        "item": "fiber",
        "qty": 1
      },
      {
        "item": "charcoal",
        "qty": 2
      }
    ],
    "output": "steelSpear",
    "outputQty": 1,
    "minutes": 80,
    "skill": "smithing",
    "desc": "At the forge, turn 2× ironOre, 1× stick, 1× fiber, 2× charcoal into 1× steelSpear. Takes 80 minutes.",
    "unlockLevel": 2,
    "difficulty": 2,
    "xp": 23,
    "tip": "Batch-craft steelSpear when materials are plentiful; time is a resource too.",
    "batchTip": "Craft in batches to save daylight.",
    "stationNote": "Requires the forge."
  },
  {
    "id": "r_obsidianSpear",
    "name": "Forge Obsidian Spear",
    "station": "forge",
    "inputs": [
      {
        "item": "obsidianShard",
        "qty": 2
      },
      {
        "item": "stick",
        "qty": 1
      },
      {
        "item": "fiber",
        "qty": 1
      }
    ],
    "output": "obsidianSpear",
    "outputQty": 1,
    "minutes": 90,
    "skill": "smithing",
    "desc": "At the forge, turn 2× obsidianShard, 1× stick, 1× fiber into 1× obsidianSpear. Takes 90 minutes.",
    "unlockLevel": 2,
    "difficulty": 2,
    "xp": 25,
    "tip": "Batch-craft obsidianSpear when materials are plentiful; time is a resource too.",
    "batchTip": "Craft in batches to save daylight.",
    "stationNote": "Requires the forge."
  },
  {
    "id": "r_stoneHammer",
    "name": "Knapp Stone Hammer",
    "station": "workbench",
    "inputs": [
      {
        "item": "stone",
        "qty": 2
      },
      {
        "item": "stick",
        "qty": 1
      },
      {
        "item": "fiber",
        "qty": 1
      }
    ],
    "output": "stoneHammer",
    "outputQty": 1,
    "minutes": 30,
    "skill": "crafting",
    "desc": "At the workbench, turn 2× stone, 1× stick, 1× fiber into 1× stoneHammer. Takes 30 minutes.",
    "unlockLevel": 1,
    "difficulty": 1,
    "xp": 15,
    "tip": "Batch-craft stoneHammer when materials are plentiful; time is a resource too.",
    "batchTip": "Craft in batches to save daylight.",
    "stationNote": "Requires the workbench."
  },
  {
    "id": "r_flintHammer",
    "name": "Knapp Flint Hammer",
    "station": "workbench",
    "inputs": [
      {
        "item": "flint",
        "qty": 2
      },
      {
        "item": "stick",
        "qty": 1
      },
      {
        "item": "fiber",
        "qty": 1
      }
    ],
    "output": "flintHammer",
    "outputQty": 1,
    "minutes": 40,
    "skill": "crafting",
    "desc": "At the workbench, turn 2× flint, 1× stick, 1× fiber into 1× flintHammer. Takes 40 minutes.",
    "unlockLevel": 1,
    "difficulty": 1,
    "xp": 16,
    "tip": "Batch-craft flintHammer when materials are plentiful; time is a resource too.",
    "batchTip": "Craft in batches to save daylight.",
    "stationNote": "Requires the workbench."
  },
  {
    "id": "r_boneHammer",
    "name": "Knapp Bone Hammer",
    "station": "workbench",
    "inputs": [
      {
        "item": "bone",
        "qty": 2
      },
      {
        "item": "stick",
        "qty": 1
      },
      {
        "item": "fiber",
        "qty": 1
      }
    ],
    "output": "boneHammer",
    "outputQty": 1,
    "minutes": 40,
    "skill": "crafting",
    "desc": "At the workbench, turn 2× bone, 1× stick, 1× fiber into 1× boneHammer. Takes 40 minutes.",
    "unlockLevel": 1,
    "difficulty": 1,
    "xp": 16,
    "tip": "Batch-craft boneHammer when materials are plentiful; time is a resource too.",
    "batchTip": "Craft in batches to save daylight.",
    "stationNote": "Requires the workbench."
  },
  {
    "id": "r_copperHammer",
    "name": "Knapp Copper Hammer",
    "station": "workbench",
    "inputs": [
      {
        "item": "copperOre",
        "qty": 2
      },
      {
        "item": "stick",
        "qty": 1
      },
      {
        "item": "fiber",
        "qty": 1
      },
      {
        "item": "charcoal",
        "qty": 2
      }
    ],
    "output": "copperHammer",
    "outputQty": 1,
    "minutes": 50,
    "skill": "crafting",
    "desc": "At the workbench, turn 2× copperOre, 1× stick, 1× fiber, 2× charcoal into 1× copperHammer. Takes 50 minutes.",
    "unlockLevel": 1,
    "difficulty": 1,
    "xp": 18,
    "tip": "Batch-craft copperHammer when materials are plentiful; time is a resource too.",
    "batchTip": "Craft in batches to save daylight.",
    "stationNote": "Requires the workbench."
  },
  {
    "id": "r_bronzeHammer",
    "name": "Forge Bronze Hammer",
    "station": "forge",
    "inputs": [
      {
        "item": "copperOre",
        "qty": 2
      },
      {
        "item": "stick",
        "qty": 1
      },
      {
        "item": "fiber",
        "qty": 1
      },
      {
        "item": "tinOre",
        "qty": 1
      }
    ],
    "output": "bronzeHammer",
    "outputQty": 1,
    "minutes": 60,
    "skill": "smithing",
    "desc": "At the forge, turn 2× copperOre, 1× stick, 1× fiber, 1× tinOre into 1× bronzeHammer. Takes 60 minutes.",
    "unlockLevel": 2,
    "difficulty": 2,
    "xp": 20,
    "tip": "Batch-craft bronzeHammer when materials are plentiful; time is a resource too.",
    "batchTip": "Craft in batches to save daylight.",
    "stationNote": "Requires the forge."
  },
  {
    "id": "r_ironHammer",
    "name": "Forge Iron Hammer",
    "station": "forge",
    "inputs": [
      {
        "item": "ironOre",
        "qty": 2
      },
      {
        "item": "stick",
        "qty": 1
      },
      {
        "item": "fiber",
        "qty": 1
      },
      {
        "item": "charcoal",
        "qty": 2
      }
    ],
    "output": "ironHammer",
    "outputQty": 1,
    "minutes": 70,
    "skill": "smithing",
    "desc": "At the forge, turn 2× ironOre, 1× stick, 1× fiber, 2× charcoal into 1× ironHammer. Takes 70 minutes.",
    "unlockLevel": 2,
    "difficulty": 2,
    "xp": 21,
    "tip": "Batch-craft ironHammer when materials are plentiful; time is a resource too.",
    "batchTip": "Craft in batches to save daylight.",
    "stationNote": "Requires the forge."
  },
  {
    "id": "r_steelHammer",
    "name": "Forge Steel Hammer",
    "station": "forge",
    "inputs": [
      {
        "item": "ironOre",
        "qty": 2
      },
      {
        "item": "stick",
        "qty": 1
      },
      {
        "item": "fiber",
        "qty": 1
      },
      {
        "item": "charcoal",
        "qty": 2
      }
    ],
    "output": "steelHammer",
    "outputQty": 1,
    "minutes": 80,
    "skill": "smithing",
    "desc": "At the forge, turn 2× ironOre, 1× stick, 1× fiber, 2× charcoal into 1× steelHammer. Takes 80 minutes.",
    "unlockLevel": 2,
    "difficulty": 2,
    "xp": 23,
    "tip": "Batch-craft steelHammer when materials are plentiful; time is a resource too.",
    "batchTip": "Craft in batches to save daylight.",
    "stationNote": "Requires the forge."
  },
  {
    "id": "r_obsidianHammer",
    "name": "Forge Obsidian Hammer",
    "station": "forge",
    "inputs": [
      {
        "item": "obsidianShard",
        "qty": 2
      },
      {
        "item": "stick",
        "qty": 1
      },
      {
        "item": "fiber",
        "qty": 1
      }
    ],
    "output": "obsidianHammer",
    "outputQty": 1,
    "minutes": 90,
    "skill": "smithing",
    "desc": "At the forge, turn 2× obsidianShard, 1× stick, 1× fiber into 1× obsidianHammer. Takes 90 minutes.",
    "unlockLevel": 2,
    "difficulty": 2,
    "xp": 25,
    "tip": "Batch-craft obsidianHammer when materials are plentiful; time is a resource too.",
    "batchTip": "Craft in batches to save daylight.",
    "stationNote": "Requires the forge."
  },
  {
    "id": "r_stoneShovel",
    "name": "Knapp Stone Shovel",
    "station": "workbench",
    "inputs": [
      {
        "item": "stone",
        "qty": 2
      },
      {
        "item": "stick",
        "qty": 1
      },
      {
        "item": "fiber",
        "qty": 1
      }
    ],
    "output": "stoneShovel",
    "outputQty": 1,
    "minutes": 30,
    "skill": "crafting",
    "desc": "At the workbench, turn 2× stone, 1× stick, 1× fiber into 1× stoneShovel. Takes 30 minutes.",
    "unlockLevel": 1,
    "difficulty": 1,
    "xp": 15,
    "tip": "Batch-craft stoneShovel when materials are plentiful; time is a resource too.",
    "batchTip": "Craft in batches to save daylight.",
    "stationNote": "Requires the workbench."
  },
  {
    "id": "r_flintShovel",
    "name": "Knapp Flint Shovel",
    "station": "workbench",
    "inputs": [
      {
        "item": "flint",
        "qty": 2
      },
      {
        "item": "stick",
        "qty": 1
      },
      {
        "item": "fiber",
        "qty": 1
      }
    ],
    "output": "flintShovel",
    "outputQty": 1,
    "minutes": 40,
    "skill": "crafting",
    "desc": "At the workbench, turn 2× flint, 1× stick, 1× fiber into 1× flintShovel. Takes 40 minutes.",
    "unlockLevel": 1,
    "difficulty": 1,
    "xp": 16,
    "tip": "Batch-craft flintShovel when materials are plentiful; time is a resource too.",
    "batchTip": "Craft in batches to save daylight.",
    "stationNote": "Requires the workbench."
  },
  {
    "id": "r_boneShovel",
    "name": "Knapp Bone Shovel",
    "station": "workbench",
    "inputs": [
      {
        "item": "bone",
        "qty": 2
      },
      {
        "item": "stick",
        "qty": 1
      },
      {
        "item": "fiber",
        "qty": 1
      }
    ],
    "output": "boneShovel",
    "outputQty": 1,
    "minutes": 40,
    "skill": "crafting",
    "desc": "At the workbench, turn 2× bone, 1× stick, 1× fiber into 1× boneShovel. Takes 40 minutes.",
    "unlockLevel": 1,
    "difficulty": 1,
    "xp": 16,
    "tip": "Batch-craft boneShovel when materials are plentiful; time is a resource too.",
    "batchTip": "Craft in batches to save daylight.",
    "stationNote": "Requires the workbench."
  },
  {
    "id": "r_copperShovel",
    "name": "Knapp Copper Shovel",
    "station": "workbench",
    "inputs": [
      {
        "item": "copperOre",
        "qty": 2
      },
      {
        "item": "stick",
        "qty": 1
      },
      {
        "item": "fiber",
        "qty": 1
      },
      {
        "item": "charcoal",
        "qty": 2
      }
    ],
    "output": "copperShovel",
    "outputQty": 1,
    "minutes": 50,
    "skill": "crafting",
    "desc": "At the workbench, turn 2× copperOre, 1× stick, 1× fiber, 2× charcoal into 1× copperShovel. Takes 50 minutes.",
    "unlockLevel": 1,
    "difficulty": 1,
    "xp": 18,
    "tip": "Batch-craft copperShovel when materials are plentiful; time is a resource too.",
    "batchTip": "Craft in batches to save daylight.",
    "stationNote": "Requires the workbench."
  },
  {
    "id": "r_bronzeShovel",
    "name": "Forge Bronze Shovel",
    "station": "forge",
    "inputs": [
      {
        "item": "copperOre",
        "qty": 2
      },
      {
        "item": "stick",
        "qty": 1
      },
      {
        "item": "fiber",
        "qty": 1
      },
      {
        "item": "tinOre",
        "qty": 1
      }
    ],
    "output": "bronzeShovel",
    "outputQty": 1,
    "minutes": 60,
    "skill": "smithing",
    "desc": "At the forge, turn 2× copperOre, 1× stick, 1× fiber, 1× tinOre into 1× bronzeShovel. Takes 60 minutes.",
    "unlockLevel": 2,
    "difficulty": 2,
    "xp": 20,
    "tip": "Batch-craft bronzeShovel when materials are plentiful; time is a resource too.",
    "batchTip": "Craft in batches to save daylight.",
    "stationNote": "Requires the forge."
  },
  {
    "id": "r_ironShovel",
    "name": "Forge Iron Shovel",
    "station": "forge",
    "inputs": [
      {
        "item": "ironOre",
        "qty": 2
      },
      {
        "item": "stick",
        "qty": 1
      },
      {
        "item": "fiber",
        "qty": 1
      },
      {
        "item": "charcoal",
        "qty": 2
      }
    ],
    "output": "ironShovel",
    "outputQty": 1,
    "minutes": 70,
    "skill": "smithing",
    "desc": "At the forge, turn 2× ironOre, 1× stick, 1× fiber, 2× charcoal into 1× ironShovel. Takes 70 minutes.",
    "unlockLevel": 2,
    "difficulty": 2,
    "xp": 21,
    "tip": "Batch-craft ironShovel when materials are plentiful; time is a resource too.",
    "batchTip": "Craft in batches to save daylight.",
    "stationNote": "Requires the forge."
  },
  {
    "id": "r_steelShovel",
    "name": "Forge Steel Shovel",
    "station": "forge",
    "inputs": [
      {
        "item": "ironOre",
        "qty": 2
      },
      {
        "item": "stick",
        "qty": 1
      },
      {
        "item": "fiber",
        "qty": 1
      },
      {
        "item": "charcoal",
        "qty": 2
      }
    ],
    "output": "steelShovel",
    "outputQty": 1,
    "minutes": 80,
    "skill": "smithing",
    "desc": "At the forge, turn 2× ironOre, 1× stick, 1× fiber, 2× charcoal into 1× steelShovel. Takes 80 minutes.",
    "unlockLevel": 2,
    "difficulty": 2,
    "xp": 23,
    "tip": "Batch-craft steelShovel when materials are plentiful; time is a resource too.",
    "batchTip": "Craft in batches to save daylight.",
    "stationNote": "Requires the forge."
  },
  {
    "id": "r_obsidianShovel",
    "name": "Forge Obsidian Shovel",
    "station": "forge",
    "inputs": [
      {
        "item": "obsidianShard",
        "qty": 2
      },
      {
        "item": "stick",
        "qty": 1
      },
      {
        "item": "fiber",
        "qty": 1
      }
    ],
    "output": "obsidianShovel",
    "outputQty": 1,
    "minutes": 90,
    "skill": "smithing",
    "desc": "At the forge, turn 2× obsidianShard, 1× stick, 1× fiber into 1× obsidianShovel. Takes 90 minutes.",
    "unlockLevel": 2,
    "difficulty": 2,
    "xp": 25,
    "tip": "Batch-craft obsidianShovel when materials are plentiful; time is a resource too.",
    "batchTip": "Craft in batches to save daylight.",
    "stationNote": "Requires the forge."
  },
  {
    "id": "r_stoneSaw",
    "name": "Knapp Stone Saw",
    "station": "workbench",
    "inputs": [
      {
        "item": "stone",
        "qty": 2
      },
      {
        "item": "stick",
        "qty": 1
      },
      {
        "item": "fiber",
        "qty": 1
      }
    ],
    "output": "stoneSaw",
    "outputQty": 1,
    "minutes": 30,
    "skill": "crafting",
    "desc": "At the workbench, turn 2× stone, 1× stick, 1× fiber into 1× stoneSaw. Takes 30 minutes.",
    "unlockLevel": 1,
    "difficulty": 1,
    "xp": 15,
    "tip": "Batch-craft stoneSaw when materials are plentiful; time is a resource too.",
    "batchTip": "Craft in batches to save daylight.",
    "stationNote": "Requires the workbench."
  },
  {
    "id": "r_flintSaw",
    "name": "Knapp Flint Saw",
    "station": "workbench",
    "inputs": [
      {
        "item": "flint",
        "qty": 2
      },
      {
        "item": "stick",
        "qty": 1
      },
      {
        "item": "fiber",
        "qty": 1
      }
    ],
    "output": "flintSaw",
    "outputQty": 1,
    "minutes": 40,
    "skill": "crafting",
    "desc": "At the workbench, turn 2× flint, 1× stick, 1× fiber into 1× flintSaw. Takes 40 minutes.",
    "unlockLevel": 1,
    "difficulty": 1,
    "xp": 16,
    "tip": "Batch-craft flintSaw when materials are plentiful; time is a resource too.",
    "batchTip": "Craft in batches to save daylight.",
    "stationNote": "Requires the workbench."
  },
  {
    "id": "r_boneSaw",
    "name": "Knapp Bone Saw",
    "station": "workbench",
    "inputs": [
      {
        "item": "bone",
        "qty": 2
      },
      {
        "item": "stick",
        "qty": 1
      },
      {
        "item": "fiber",
        "qty": 1
      }
    ],
    "output": "boneSaw",
    "outputQty": 1,
    "minutes": 40,
    "skill": "crafting",
    "desc": "At the workbench, turn 2× bone, 1× stick, 1× fiber into 1× boneSaw. Takes 40 minutes.",
    "unlockLevel": 1,
    "difficulty": 1,
    "xp": 16,
    "tip": "Batch-craft boneSaw when materials are plentiful; time is a resource too.",
    "batchTip": "Craft in batches to save daylight.",
    "stationNote": "Requires the workbench."
  },
  {
    "id": "r_copperSaw",
    "name": "Knapp Copper Saw",
    "station": "workbench",
    "inputs": [
      {
        "item": "copperOre",
        "qty": 2
      },
      {
        "item": "stick",
        "qty": 1
      },
      {
        "item": "fiber",
        "qty": 1
      },
      {
        "item": "charcoal",
        "qty": 2
      }
    ],
    "output": "copperSaw",
    "outputQty": 1,
    "minutes": 50,
    "skill": "crafting",
    "desc": "At the workbench, turn 2× copperOre, 1× stick, 1× fiber, 2× charcoal into 1× copperSaw. Takes 50 minutes.",
    "unlockLevel": 1,
    "difficulty": 1,
    "xp": 18,
    "tip": "Batch-craft copperSaw when materials are plentiful; time is a resource too.",
    "batchTip": "Craft in batches to save daylight.",
    "stationNote": "Requires the workbench."
  },
  {
    "id": "r_bronzeSaw",
    "name": "Forge Bronze Saw",
    "station": "forge",
    "inputs": [
      {
        "item": "copperOre",
        "qty": 2
      },
      {
        "item": "stick",
        "qty": 1
      },
      {
        "item": "fiber",
        "qty": 1
      },
      {
        "item": "tinOre",
        "qty": 1
      }
    ],
    "output": "bronzeSaw",
    "outputQty": 1,
    "minutes": 60,
    "skill": "smithing",
    "desc": "At the forge, turn 2× copperOre, 1× stick, 1× fiber, 1× tinOre into 1× bronzeSaw. Takes 60 minutes.",
    "unlockLevel": 2,
    "difficulty": 2,
    "xp": 20,
    "tip": "Batch-craft bronzeSaw when materials are plentiful; time is a resource too.",
    "batchTip": "Craft in batches to save daylight.",
    "stationNote": "Requires the forge."
  },
  {
    "id": "r_ironSaw",
    "name": "Forge Iron Saw",
    "station": "forge",
    "inputs": [
      {
        "item": "ironOre",
        "qty": 2
      },
      {
        "item": "stick",
        "qty": 1
      },
      {
        "item": "fiber",
        "qty": 1
      },
      {
        "item": "charcoal",
        "qty": 2
      }
    ],
    "output": "ironSaw",
    "outputQty": 1,
    "minutes": 70,
    "skill": "smithing",
    "desc": "At the forge, turn 2× ironOre, 1× stick, 1× fiber, 2× charcoal into 1× ironSaw. Takes 70 minutes.",
    "unlockLevel": 2,
    "difficulty": 2,
    "xp": 21,
    "tip": "Batch-craft ironSaw when materials are plentiful; time is a resource too.",
    "batchTip": "Craft in batches to save daylight.",
    "stationNote": "Requires the forge."
  },
  {
    "id": "r_steelSaw",
    "name": "Forge Steel Saw",
    "station": "forge",
    "inputs": [
      {
        "item": "ironOre",
        "qty": 2
      },
      {
        "item": "stick",
        "qty": 1
      },
      {
        "item": "fiber",
        "qty": 1
      },
      {
        "item": "charcoal",
        "qty": 2
      }
    ],
    "output": "steelSaw",
    "outputQty": 1,
    "minutes": 80,
    "skill": "smithing",
    "desc": "At the forge, turn 2× ironOre, 1× stick, 1× fiber, 2× charcoal into 1× steelSaw. Takes 80 minutes.",
    "unlockLevel": 2,
    "difficulty": 2,
    "xp": 23,
    "tip": "Batch-craft steelSaw when materials are plentiful; time is a resource too.",
    "batchTip": "Craft in batches to save daylight.",
    "stationNote": "Requires the forge."
  },
  {
    "id": "r_obsidianSaw",
    "name": "Forge Obsidian Saw",
    "station": "forge",
    "inputs": [
      {
        "item": "obsidianShard",
        "qty": 2
      },
      {
        "item": "stick",
        "qty": 1
      },
      {
        "item": "fiber",
        "qty": 1
      }
    ],
    "output": "obsidianSaw",
    "outputQty": 1,
    "minutes": 90,
    "skill": "smithing",
    "desc": "At the forge, turn 2× obsidianShard, 1× stick, 1× fiber into 1× obsidianSaw. Takes 90 minutes.",
    "unlockLevel": 2,
    "difficulty": 2,
    "xp": 25,
    "tip": "Batch-craft obsidianSaw when materials are plentiful; time is a resource too.",
    "batchTip": "Craft in batches to save daylight.",
    "stationNote": "Requires the forge."
  },
  {
    "id": "r_boneFishingRod",
    "name": "Knapp Bone Fishing Rod",
    "station": "workbench",
    "inputs": [
      {
        "item": "bone",
        "qty": 2
      },
      {
        "item": "stick",
        "qty": 1
      },
      {
        "item": "fiber",
        "qty": 1
      }
    ],
    "output": "boneFishingRod",
    "outputQty": 1,
    "minutes": 40,
    "skill": "crafting",
    "desc": "At the workbench, turn 2× bone, 1× stick, 1× fiber into 1× boneFishingRod. Takes 40 minutes.",
    "unlockLevel": 1,
    "difficulty": 1,
    "xp": 16,
    "tip": "Batch-craft boneFishingRod when materials are plentiful; time is a resource too.",
    "batchTip": "Craft in batches to save daylight.",
    "stationNote": "Requires the workbench."
  },
  {
    "id": "r_copperFishingRod",
    "name": "Knapp Copper Fishing Rod",
    "station": "workbench",
    "inputs": [
      {
        "item": "copperOre",
        "qty": 2
      },
      {
        "item": "stick",
        "qty": 1
      },
      {
        "item": "fiber",
        "qty": 1
      },
      {
        "item": "charcoal",
        "qty": 2
      }
    ],
    "output": "copperFishingRod",
    "outputQty": 1,
    "minutes": 50,
    "skill": "crafting",
    "desc": "At the workbench, turn 2× copperOre, 1× stick, 1× fiber, 2× charcoal into 1× copperFishingRod. Takes 50 minutes.",
    "unlockLevel": 1,
    "difficulty": 1,
    "xp": 18,
    "tip": "Batch-craft copperFishingRod when materials are plentiful; time is a resource too.",
    "batchTip": "Craft in batches to save daylight.",
    "stationNote": "Requires the workbench."
  },
  {
    "id": "r_bronzeFishingRod",
    "name": "Forge Bronze Fishing Rod",
    "station": "forge",
    "inputs": [
      {
        "item": "copperOre",
        "qty": 2
      },
      {
        "item": "stick",
        "qty": 1
      },
      {
        "item": "fiber",
        "qty": 1
      },
      {
        "item": "tinOre",
        "qty": 1
      }
    ],
    "output": "bronzeFishingRod",
    "outputQty": 1,
    "minutes": 60,
    "skill": "smithing",
    "desc": "At the forge, turn 2× copperOre, 1× stick, 1× fiber, 1× tinOre into 1× bronzeFishingRod. Takes 60 minutes.",
    "unlockLevel": 2,
    "difficulty": 2,
    "xp": 20,
    "tip": "Batch-craft bronzeFishingRod when materials are plentiful; time is a resource too.",
    "batchTip": "Craft in batches to save daylight.",
    "stationNote": "Requires the forge."
  },
  {
    "id": "r_ironFishingRod",
    "name": "Forge Iron Fishing Rod",
    "station": "forge",
    "inputs": [
      {
        "item": "ironOre",
        "qty": 2
      },
      {
        "item": "stick",
        "qty": 1
      },
      {
        "item": "fiber",
        "qty": 1
      },
      {
        "item": "charcoal",
        "qty": 2
      }
    ],
    "output": "ironFishingRod",
    "outputQty": 1,
    "minutes": 70,
    "skill": "smithing",
    "desc": "At the forge, turn 2× ironOre, 1× stick, 1× fiber, 2× charcoal into 1× ironFishingRod. Takes 70 minutes.",
    "unlockLevel": 2,
    "difficulty": 2,
    "xp": 21,
    "tip": "Batch-craft ironFishingRod when materials are plentiful; time is a resource too.",
    "batchTip": "Craft in batches to save daylight.",
    "stationNote": "Requires the forge."
  },
  {
    "id": "r_steelFishingRod",
    "name": "Forge Steel Fishing Rod",
    "station": "forge",
    "inputs": [
      {
        "item": "ironOre",
        "qty": 2
      },
      {
        "item": "stick",
        "qty": 1
      },
      {
        "item": "fiber",
        "qty": 1
      },
      {
        "item": "charcoal",
        "qty": 2
      }
    ],
    "output": "steelFishingRod",
    "outputQty": 1,
    "minutes": 80,
    "skill": "smithing",
    "desc": "At the forge, turn 2× ironOre, 1× stick, 1× fiber, 2× charcoal into 1× steelFishingRod. Takes 80 minutes.",
    "unlockLevel": 2,
    "difficulty": 2,
    "xp": 23,
    "tip": "Batch-craft steelFishingRod when materials are plentiful; time is a resource too.",
    "batchTip": "Craft in batches to save daylight.",
    "stationNote": "Requires the forge."
  }
];
var STRUCTURES = [
  {
    "id": "campfire",
    "name": "Campfire",
    "icon": "🔥",
    "tier": 1,
    "buildMinutes": 30,
    "role": "cooking",
    "inputs": [
      {
        "item": "wood",
        "qty": 3
      },
      {
        "item": "stone",
        "qty": 3
      }
    ],
    "comfort": 1,
    "signal": 0,
    "desc": "A tier-1 cooking structure. Build time 30 minutes; needs 3× wood, 3× stone.",
    "footprint": 1,
    "durability": 100,
    "effects": [
      "cooking",
      "comfort +1",
      "supports camp life"
    ],
    "maintenance": "Repair after storms; condition decays slowly.",
    "upgradePath": "Upgrade by building the next tier structure.",
    "workers": "You, plus the ship's cat supervising."
  },
  {
    "id": "leanTo",
    "name": "Lean-To Shelter",
    "icon": "⛺",
    "tier": 2,
    "buildMinutes": 90,
    "role": "shelter",
    "inputs": [
      {
        "item": "wood",
        "qty": 4
      },
      {
        "item": "palmLeaf",
        "qty": 6
      },
      {
        "item": "rope",
        "qty": 1
      }
    ],
    "comfort": 8,
    "signal": 0,
    "desc": "A tier-2 shelter structure. Build time 90 minutes; needs 4× wood, 6× palmLeaf, 1× rope.",
    "footprint": 1,
    "durability": 200,
    "effects": [
      "shelter",
      "comfort +8",
      "supports camp life"
    ],
    "maintenance": "Repair after storms; condition decays slowly.",
    "upgradePath": "Upgrade by building the next tier structure.",
    "workers": "You, plus the ship's cat supervising."
  },
  {
    "id": "hut",
    "name": "Palm Hut",
    "icon": "🛖",
    "tier": 3,
    "buildMinutes": 300,
    "role": "shelter",
    "inputs": [
      {
        "item": "wood",
        "qty": 10
      },
      {
        "item": "palmLeaf",
        "qty": 12
      },
      {
        "item": "rope",
        "qty": 2
      }
    ],
    "comfort": 12,
    "signal": 0,
    "desc": "A tier-3 shelter structure. Build time 300 minutes; needs 10× wood, 12× palmLeaf, 2× rope.",
    "footprint": 2,
    "durability": 300,
    "effects": [
      "shelter",
      "comfort +12",
      "supports camp life"
    ],
    "maintenance": "Repair after storms; condition decays slowly.",
    "upgradePath": "Upgrade by building the next tier structure.",
    "workers": "You, over several sessions."
  },
  {
    "id": "cabin",
    "name": "Timber Cabin",
    "icon": "🏠",
    "tier": 4,
    "buildMinutes": 600,
    "role": "shelter",
    "inputs": [
      {
        "item": "plank",
        "qty": 14
      },
      {
        "item": "nail",
        "qty": 8
      },
      {
        "item": "palmLeaf",
        "qty": 8
      }
    ],
    "comfort": 16,
    "signal": 0,
    "desc": "A tier-4 shelter structure. Build time 600 minutes; needs 14× plank, 8× nail, 8× palmLeaf.",
    "footprint": 2,
    "durability": 400,
    "effects": [
      "shelter",
      "comfort +16",
      "supports camp life"
    ],
    "maintenance": "Repair after storms; condition decays slowly.",
    "upgradePath": "Upgrade by building the next tier structure.",
    "workers": "You, over several sessions."
  },
  {
    "id": "stoneHouse",
    "name": "Stone House",
    "icon": "🏡",
    "tier": 5,
    "buildMinutes": 1200,
    "role": "shelter",
    "inputs": [
      {
        "item": "brick",
        "qty": 20
      },
      {
        "item": "plank",
        "qty": 8
      },
      {
        "item": "glassPane",
        "qty": 2
      }
    ],
    "comfort": 20,
    "signal": 0,
    "desc": "A tier-5 shelter structure. Build time 1200 minutes; needs 20× brick, 8× plank, 2× glassPane.",
    "footprint": 2,
    "durability": 500,
    "effects": [
      "shelter",
      "comfort +20",
      "supports camp life"
    ],
    "maintenance": "Repair after storms; condition decays slowly.",
    "upgradePath": "Top tier structure.",
    "workers": "You, over several sessions."
  },
  {
    "id": "workbench",
    "name": "Workbench",
    "icon": "🪚",
    "tier": 1,
    "buildMinutes": 60,
    "role": "crafting",
    "inputs": [
      {
        "item": "plank",
        "qty": 4
      },
      {
        "item": "stick",
        "qty": 4
      }
    ],
    "comfort": 1,
    "signal": 0,
    "desc": "A tier-1 crafting structure. Build time 60 minutes; needs 4× plank, 4× stick.",
    "footprint": 1,
    "durability": 100,
    "effects": [
      "crafting",
      "comfort +1",
      "supports camp life"
    ],
    "maintenance": "Repair after storms; condition decays slowly.",
    "upgradePath": "Upgrade by building the next tier structure.",
    "workers": "You, plus the ship's cat supervising."
  },
  {
    "id": "forge",
    "name": "Forge",
    "icon": "♨️",
    "tier": 3,
    "buildMinutes": 240,
    "role": "smithing",
    "inputs": [
      {
        "item": "stone",
        "qty": 8
      },
      {
        "item": "clay",
        "qty": 4
      },
      {
        "item": "charcoal",
        "qty": 2
      }
    ],
    "comfort": 3,
    "signal": 0,
    "desc": "A tier-3 smithing structure. Build time 240 minutes; needs 8× stone, 4× clay, 2× charcoal.",
    "footprint": 2,
    "durability": 300,
    "effects": [
      "smithing",
      "comfort +3",
      "supports camp life"
    ],
    "maintenance": "Repair after storms; condition decays slowly.",
    "upgradePath": "Upgrade by building the next tier structure.",
    "workers": "You, over several sessions."
  },
  {
    "id": "kiln",
    "name": "Kiln",
    "icon": "🏺",
    "tier": 3,
    "buildMinutes": 300,
    "role": "crafting",
    "inputs": [
      {
        "item": "brick",
        "qty": 10
      },
      {
        "item": "clay",
        "qty": 4
      }
    ],
    "comfort": 3,
    "signal": 0,
    "desc": "A tier-3 crafting structure. Build time 300 minutes; needs 10× brick, 4× clay.",
    "footprint": 2,
    "durability": 300,
    "effects": [
      "crafting",
      "comfort +3",
      "supports camp life"
    ],
    "maintenance": "Repair after storms; condition decays slowly.",
    "upgradePath": "Upgrade by building the next tier structure.",
    "workers": "You, over several sessions."
  },
  {
    "id": "loom",
    "name": "Loom",
    "icon": "🧶",
    "tier": 2,
    "buildMinutes": 120,
    "role": "crafting",
    "inputs": [
      {
        "item": "wood",
        "qty": 4
      },
      {
        "item": "fiber",
        "qty": 4
      }
    ],
    "comfort": 2,
    "signal": 0,
    "desc": "A tier-2 crafting structure. Build time 120 minutes; needs 4× wood, 4× fiber.",
    "footprint": 1,
    "durability": 200,
    "effects": [
      "crafting",
      "comfort +2",
      "supports camp life"
    ],
    "maintenance": "Repair after storms; condition decays slowly.",
    "upgradePath": "Upgrade by building the next tier structure.",
    "workers": "You, plus the ship's cat supervising."
  },
  {
    "id": "smoker",
    "name": "Fish Smoker",
    "icon": "🐟",
    "tier": 2,
    "buildMinutes": 90,
    "role": "cooking",
    "inputs": [
      {
        "item": "wood",
        "qty": 4
      },
      {
        "item": "palmLeaf",
        "qty": 4
      }
    ],
    "comfort": 2,
    "signal": 0,
    "desc": "A tier-2 cooking structure. Build time 90 minutes; needs 4× wood, 4× palmLeaf.",
    "footprint": 1,
    "durability": 200,
    "effects": [
      "cooking",
      "comfort +2",
      "supports camp life"
    ],
    "maintenance": "Repair after storms; condition decays slowly.",
    "upgradePath": "Upgrade by building the next tier structure.",
    "workers": "You, plus the ship's cat supervising."
  },
  {
    "id": "rainCollector",
    "name": "Rain Collector",
    "icon": "🌧️",
    "tier": 2,
    "buildMinutes": 80,
    "role": "water",
    "inputs": [
      {
        "item": "palmLeaf",
        "qty": 4
      },
      {
        "item": "bamboo",
        "qty": 3
      },
      {
        "item": "rope",
        "qty": 1
      }
    ],
    "comfort": 2,
    "signal": 0,
    "desc": "A tier-2 water structure. Build time 80 minutes; needs 4× palmLeaf, 3× bamboo, 1× rope.",
    "footprint": 1,
    "durability": 200,
    "effects": [
      "water",
      "comfort +2",
      "supports camp life"
    ],
    "maintenance": "Repair after storms; condition decays slowly.",
    "upgradePath": "Upgrade by building the next tier structure.",
    "workers": "You, plus the ship's cat supervising."
  },
  {
    "id": "well",
    "name": "Dug Well",
    "icon": "🕳️",
    "tier": 3,
    "buildMinutes": 300,
    "role": "water",
    "inputs": [
      {
        "item": "stone",
        "qty": 6
      },
      {
        "item": "wood",
        "qty": 4
      },
      {
        "item": "rope",
        "qty": 1
      }
    ],
    "comfort": 3,
    "signal": 0,
    "desc": "A tier-3 water structure. Build time 300 minutes; needs 6× stone, 4× wood, 1× rope.",
    "footprint": 2,
    "durability": 300,
    "effects": [
      "water",
      "comfort +3",
      "supports camp life"
    ],
    "maintenance": "Repair after storms; condition decays slowly.",
    "upgradePath": "Upgrade by building the next tier structure.",
    "workers": "You, over several sessions."
  },
  {
    "id": "garden",
    "name": "Garden Plot",
    "icon": "🌱",
    "tier": 2,
    "buildMinutes": 60,
    "role": "food",
    "inputs": [
      {
        "item": "wood",
        "qty": 2
      },
      {
        "item": "guano",
        "qty": 1
      }
    ],
    "comfort": 2,
    "signal": 0,
    "desc": "A tier-2 food structure. Build time 60 minutes; needs 2× wood, 1× guano.",
    "footprint": 1,
    "durability": 200,
    "effects": [
      "food",
      "comfort +2",
      "supports camp life"
    ],
    "maintenance": "Repair after storms; condition decays slowly.",
    "upgradePath": "Upgrade by building the next tier structure.",
    "workers": "You, plus the ship's cat supervising."
  },
  {
    "id": "orchard",
    "name": "Orchard Row",
    "icon": "🌳",
    "tier": 2,
    "buildMinutes": 90,
    "role": "food",
    "inputs": [
      {
        "item": "stick",
        "qty": 4
      },
      {
        "item": "guano",
        "qty": 1
      }
    ],
    "comfort": 2,
    "signal": 0,
    "desc": "A tier-2 food structure. Build time 90 minutes; needs 4× stick, 1× guano.",
    "footprint": 1,
    "durability": 200,
    "effects": [
      "food",
      "comfort +2",
      "supports camp life"
    ],
    "maintenance": "Repair after storms; condition decays slowly.",
    "upgradePath": "Upgrade by building the next tier structure.",
    "workers": "You, plus the ship's cat supervising."
  },
  {
    "id": "fence",
    "name": "Palisade Fence",
    "icon": "🚧",
    "tier": 2,
    "buildMinutes": 120,
    "role": "defense",
    "inputs": [
      {
        "item": "wood",
        "qty": 6
      },
      {
        "item": "rope",
        "qty": 1
      }
    ],
    "comfort": 2,
    "signal": 0,
    "desc": "A tier-2 defense structure. Build time 120 minutes; needs 6× wood, 1× rope.",
    "footprint": 1,
    "durability": 200,
    "effects": [
      "defense",
      "comfort +2",
      "supports camp life"
    ],
    "maintenance": "Repair after storms; condition decays slowly.",
    "upgradePath": "Upgrade by building the next tier structure.",
    "workers": "You, plus the ship's cat supervising."
  },
  {
    "id": "watchtower",
    "name": "Watchtower",
    "icon": "🗼",
    "tier": 4,
    "buildMinutes": 420,
    "role": "defense",
    "inputs": [
      {
        "item": "plank",
        "qty": 10
      },
      {
        "item": "rope",
        "qty": 2
      },
      {
        "item": "nail",
        "qty": 4
      }
    ],
    "comfort": 4,
    "signal": 0,
    "desc": "A tier-4 defense structure. Build time 420 minutes; needs 10× plank, 2× rope, 4× nail.",
    "footprint": 2,
    "durability": 400,
    "effects": [
      "defense",
      "comfort +4",
      "supports camp life"
    ],
    "maintenance": "Repair after storms; condition decays slowly.",
    "upgradePath": "Upgrade by building the next tier structure.",
    "workers": "You, over several sessions."
  },
  {
    "id": "beacon",
    "name": "Signal Beacon",
    "icon": "🔆",
    "tier": 4,
    "buildMinutes": 360,
    "role": "rescue",
    "inputs": [
      {
        "item": "wood",
        "qty": 12
      },
      {
        "item": "resin",
        "qty": 4
      },
      {
        "item": "stone",
        "qty": 6
      }
    ],
    "comfort": 4,
    "signal": 35,
    "desc": "A tier-4 rescue structure. Build time 360 minutes; needs 12× wood, 4× resin, 6× stone.",
    "footprint": 2,
    "durability": 400,
    "effects": [
      "rescue",
      "comfort +4",
      "signal +35"
    ],
    "maintenance": "Repair after storms; condition decays slowly.",
    "upgradePath": "Upgrade by building the next tier structure.",
    "workers": "You, over several sessions."
  },
  {
    "id": "sosSign",
    "name": "SOS Stone Sign",
    "icon": "🆘",
    "tier": 2,
    "buildMinutes": 120,
    "role": "rescue",
    "inputs": [
      {
        "item": "stone",
        "qty": 10
      },
      {
        "item": "shell",
        "qty": 6
      }
    ],
    "comfort": 2,
    "signal": 20,
    "desc": "A tier-2 rescue structure. Build time 120 minutes; needs 10× stone, 6× shell.",
    "footprint": 1,
    "durability": 200,
    "effects": [
      "rescue",
      "comfort +2",
      "signal +20"
    ],
    "maintenance": "Repair after storms; condition decays slowly.",
    "upgradePath": "Upgrade by building the next tier structure.",
    "workers": "You, plus the ship's cat supervising."
  },
  {
    "id": "signalFlag",
    "name": "Signal Flag Mast",
    "icon": "🚩",
    "tier": 3,
    "buildMinutes": 90,
    "role": "rescue",
    "inputs": [
      {
        "item": "bamboo",
        "qty": 3
      },
      {
        "item": "linen",
        "qty": 2
      },
      {
        "item": "rope",
        "qty": 1
      }
    ],
    "comfort": 3,
    "signal": 15,
    "desc": "A tier-3 rescue structure. Build time 90 minutes; needs 3× bamboo, 2× linen, 1× rope.",
    "footprint": 2,
    "durability": 300,
    "effects": [
      "rescue",
      "comfort +3",
      "signal +15"
    ],
    "maintenance": "Repair after storms; condition decays slowly.",
    "upgradePath": "Upgrade by building the next tier structure.",
    "workers": "You, over several sessions."
  },
  {
    "id": "dock",
    "name": "Fishing Dock",
    "icon": "⚓",
    "tier": 3,
    "buildMinutes": 300,
    "role": "fishing",
    "inputs": [
      {
        "item": "plank",
        "qty": 8
      },
      {
        "item": "wood",
        "qty": 4
      },
      {
        "item": "rope",
        "qty": 2
      }
    ],
    "comfort": 3,
    "signal": 0,
    "desc": "A tier-3 fishing structure. Build time 300 minutes; needs 8× plank, 4× wood, 2× rope.",
    "footprint": 2,
    "durability": 300,
    "effects": [
      "fishing",
      "comfort +3",
      "supports camp life"
    ],
    "maintenance": "Repair after storms; condition decays slowly.",
    "upgradePath": "Upgrade by building the next tier structure.",
    "workers": "You, over several sessions."
  },
  {
    "id": "storageChest",
    "name": "Storage Chest",
    "icon": "🧰",
    "tier": 1,
    "buildMinutes": 60,
    "role": "storage",
    "inputs": [
      {
        "item": "plank",
        "qty": 4
      },
      {
        "item": "nail",
        "qty": 2
      }
    ],
    "comfort": 1,
    "signal": 0,
    "desc": "A tier-1 storage structure. Build time 60 minutes; needs 4× plank, 2× nail.",
    "footprint": 1,
    "durability": 100,
    "effects": [
      "storage",
      "comfort +1",
      "supports camp life"
    ],
    "maintenance": "Repair after storms; condition decays slowly.",
    "upgradePath": "Upgrade by building the next tier structure.",
    "workers": "You, plus the ship's cat supervising."
  },
  {
    "id": "bed",
    "name": "Leaf Bed",
    "icon": "🛏️",
    "tier": 2,
    "buildMinutes": 70,
    "role": "shelter",
    "inputs": [
      {
        "item": "palmLeaf",
        "qty": 6
      },
      {
        "item": "fiber",
        "qty": 4
      },
      {
        "item": "wood",
        "qty": 2
      }
    ],
    "comfort": 8,
    "signal": 0,
    "desc": "A tier-2 shelter structure. Build time 70 minutes; needs 6× palmLeaf, 4× fiber, 2× wood.",
    "footprint": 1,
    "durability": 200,
    "effects": [
      "shelter",
      "comfort +8",
      "supports camp life"
    ],
    "maintenance": "Repair after storms; condition decays slowly.",
    "upgradePath": "Upgrade by building the next tier structure.",
    "workers": "You, plus the ship's cat supervising."
  },
  {
    "id": "hammock",
    "name": "Hammock",
    "icon": "🛏️",
    "tier": 2,
    "buildMinutes": 60,
    "role": "shelter",
    "inputs": [
      {
        "item": "fiber",
        "qty": 6
      },
      {
        "item": "rope",
        "qty": 2
      }
    ],
    "comfort": 8,
    "signal": 0,
    "desc": "A tier-2 shelter structure. Build time 60 minutes; needs 6× fiber, 2× rope.",
    "footprint": 1,
    "durability": 200,
    "effects": [
      "shelter",
      "comfort +8",
      "supports camp life"
    ],
    "maintenance": "Repair after storms; condition decays slowly.",
    "upgradePath": "Upgrade by building the next tier structure.",
    "workers": "You, plus the ship's cat supervising."
  },
  {
    "id": "tanningRack",
    "name": "Tanning Rack",
    "icon": "🧥",
    "tier": 2,
    "buildMinutes": 45,
    "role": "crafting",
    "inputs": [
      {
        "item": "stick",
        "qty": 4
      },
      {
        "item": "rope",
        "qty": 1
      }
    ],
    "comfort": 2,
    "signal": 0,
    "desc": "A tier-2 crafting structure. Build time 45 minutes; needs 4× stick, 1× rope.",
    "footprint": 1,
    "durability": 200,
    "effects": [
      "crafting",
      "comfort +2",
      "supports camp life"
    ],
    "maintenance": "Repair after storms; condition decays slowly.",
    "upgradePath": "Upgrade by building the next tier structure.",
    "workers": "You, plus the ship's cat supervising."
  },
  {
    "id": "dryingRack",
    "name": "Drying Rack",
    "icon": "🍖",
    "tier": 1,
    "buildMinutes": 40,
    "role": "cooking",
    "inputs": [
      {
        "item": "stick",
        "qty": 4
      },
      {
        "item": "fiber",
        "qty": 2
      }
    ],
    "comfort": 1,
    "signal": 0,
    "desc": "A tier-1 cooking structure. Build time 40 minutes; needs 4× stick, 2× fiber.",
    "footprint": 1,
    "durability": 100,
    "effects": [
      "cooking",
      "comfort +1",
      "supports camp life"
    ],
    "maintenance": "Repair after storms; condition decays slowly.",
    "upgradePath": "Upgrade by building the next tier structure.",
    "workers": "You, plus the ship's cat supervising."
  },
  {
    "id": "apiary",
    "name": "Bee Apiary",
    "icon": "🐝",
    "tier": 3,
    "buildMinutes": 150,
    "role": "food",
    "inputs": [
      {
        "item": "wood",
        "qty": 4
      },
      {
        "item": "palmLeaf",
        "qty": 2
      }
    ],
    "comfort": 3,
    "signal": 0,
    "desc": "A tier-3 food structure. Build time 150 minutes; needs 4× wood, 2× palmLeaf.",
    "footprint": 2,
    "durability": 300,
    "effects": [
      "food",
      "comfort +3",
      "supports camp life"
    ],
    "maintenance": "Repair after storms; condition decays slowly.",
    "upgradePath": "Upgrade by building the next tier structure.",
    "workers": "You, over several sessions."
  },
  {
    "id": "chickenCoop",
    "name": "Bird Coop",
    "icon": "🐔",
    "tier": 3,
    "buildMinutes": 150,
    "role": "food",
    "inputs": [
      {
        "item": "plank",
        "qty": 4
      },
      {
        "item": "fiber",
        "qty": 2
      }
    ],
    "comfort": 3,
    "signal": 0,
    "desc": "A tier-3 food structure. Build time 150 minutes; needs 4× plank, 2× fiber.",
    "footprint": 2,
    "durability": 300,
    "effects": [
      "food",
      "comfort +3",
      "supports camp life"
    ],
    "maintenance": "Repair after storms; condition decays slowly.",
    "upgradePath": "Upgrade by building the next tier structure.",
    "workers": "You, over several sessions."
  },
  {
    "id": "goatPen",
    "name": "Goat Pen",
    "icon": "🐐",
    "tier": 3,
    "buildMinutes": 200,
    "role": "food",
    "inputs": [
      {
        "item": "wood",
        "qty": 8
      },
      {
        "item": "rope",
        "qty": 2
      }
    ],
    "comfort": 3,
    "signal": 0,
    "desc": "A tier-3 food structure. Build time 200 minutes; needs 8× wood, 2× rope.",
    "footprint": 2,
    "durability": 300,
    "effects": [
      "food",
      "comfort +3",
      "supports camp life"
    ],
    "maintenance": "Repair after storms; condition decays slowly.",
    "upgradePath": "Upgrade by building the next tier structure.",
    "workers": "You, over several sessions."
  },
  {
    "id": "waterFilter",
    "name": "Sand Water Filter",
    "icon": "💧",
    "tier": 2,
    "buildMinutes": 90,
    "role": "water",
    "inputs": [
      {
        "item": "sand",
        "qty": 3
      },
      {
        "item": "charcoal",
        "qty": 2
      },
      {
        "item": "bamboo",
        "qty": 2
      }
    ],
    "comfort": 2,
    "signal": 0,
    "desc": "A tier-2 water structure. Build time 90 minutes; needs 3× sand, 2× charcoal, 2× bamboo.",
    "footprint": 1,
    "durability": 200,
    "effects": [
      "water",
      "comfort +2",
      "supports camp life"
    ],
    "maintenance": "Repair after storms; condition decays slowly.",
    "upgradePath": "Upgrade by building the next tier structure.",
    "workers": "You, plus the ship's cat supervising."
  },
  {
    "id": "cistern",
    "name": "Stone Cistern",
    "icon": "🛢️",
    "tier": 4,
    "buildMinutes": 360,
    "role": "water",
    "inputs": [
      {
        "item": "brick",
        "qty": 8
      },
      {
        "item": "tar",
        "qty": 1
      }
    ],
    "comfort": 4,
    "signal": 0,
    "desc": "A tier-4 water structure. Build time 360 minutes; needs 8× brick, 1× tar.",
    "footprint": 2,
    "durability": 400,
    "effects": [
      "water",
      "comfort +4",
      "supports camp life"
    ],
    "maintenance": "Repair after storms; condition decays slowly.",
    "upgradePath": "Upgrade by building the next tier structure.",
    "workers": "You, over several sessions."
  },
  {
    "id": "lighthouse",
    "name": "Mini Lighthouse",
    "icon": "🗼",
    "tier": 5,
    "buildMinutes": 1500,
    "role": "rescue",
    "inputs": [
      {
        "item": "brick",
        "qty": 24
      },
      {
        "item": "glassPane",
        "qty": 4
      },
      {
        "item": "oil",
        "qty": 4
      }
    ],
    "comfort": 5,
    "signal": 45,
    "desc": "A tier-5 rescue structure. Build time 1500 minutes; needs 24× brick, 4× glassPane, 4× oil.",
    "footprint": 2,
    "durability": 500,
    "effects": [
      "rescue",
      "comfort +5",
      "signal +45"
    ],
    "maintenance": "Repair after storms; condition decays slowly.",
    "upgradePath": "Top tier structure.",
    "workers": "You, over several sessions."
  },
  {
    "id": "radioTower",
    "name": "Crystal Radio Mast",
    "icon": "📻",
    "tier": 5,
    "buildMinutes": 600,
    "role": "rescue",
    "inputs": [
      {
        "item": "bamboo",
        "qty": 6
      },
      {
        "item": "copperOre",
        "qty": 2
      },
      {
        "item": "crystal",
        "qty": 1
      },
      {
        "item": "rope",
        "qty": 2
      }
    ],
    "comfort": 5,
    "signal": 50,
    "desc": "A tier-5 rescue structure. Build time 600 minutes; needs 6× bamboo, 2× copperOre, 1× crystal, 2× rope.",
    "footprint": 2,
    "durability": 500,
    "effects": [
      "rescue",
      "comfort +5",
      "signal +50"
    ],
    "maintenance": "Repair after storms; condition decays slowly.",
    "upgradePath": "Top tier structure.",
    "workers": "You, over several sessions."
  },
  {
    "id": "greenhouse",
    "name": "Glass Greenhouse",
    "icon": "🌿",
    "tier": 4,
    "buildMinutes": 480,
    "role": "food",
    "inputs": [
      {
        "item": "glassPane",
        "qty": 6
      },
      {
        "item": "plank",
        "qty": 6
      }
    ],
    "comfort": 4,
    "signal": 0,
    "desc": "A tier-4 food structure. Build time 480 minutes; needs 6× glassPane, 6× plank.",
    "footprint": 2,
    "durability": 400,
    "effects": [
      "food",
      "comfort +4",
      "supports camp life"
    ],
    "maintenance": "Repair after storms; condition decays slowly.",
    "upgradePath": "Upgrade by building the next tier structure.",
    "workers": "You, over several sessions."
  },
  {
    "id": "bathhouse",
    "name": "Hot Spring Bath",
    "icon": "♨️",
    "tier": 4,
    "buildMinutes": 360,
    "role": "comfort",
    "inputs": [
      {
        "item": "stone",
        "qty": 8
      },
      {
        "item": "plank",
        "qty": 4
      }
    ],
    "comfort": 16,
    "signal": 0,
    "desc": "A tier-4 comfort structure. Build time 360 minutes; needs 8× stone, 4× plank.",
    "footprint": 2,
    "durability": 400,
    "effects": [
      "comfort",
      "comfort +16",
      "supports camp life"
    ],
    "maintenance": "Repair after storms; condition decays slowly.",
    "upgradePath": "Upgrade by building the next tier structure.",
    "workers": "You, over several sessions."
  },
  {
    "id": "shrine",
    "name": "Shell Shrine",
    "icon": "⛩️",
    "tier": 3,
    "buildMinutes": 120,
    "role": "comfort",
    "inputs": [
      {
        "item": "shell",
        "qty": 8
      },
      {
        "item": "coral",
        "qty": 2
      },
      {
        "item": "pearl",
        "qty": 1
      }
    ],
    "comfort": 12,
    "signal": 0,
    "desc": "A tier-3 comfort structure. Build time 120 minutes; needs 8× shell, 2× coral, 1× pearl.",
    "footprint": 2,
    "durability": 300,
    "effects": [
      "comfort",
      "comfort +12",
      "supports camp life"
    ],
    "maintenance": "Repair after storms; condition decays slowly.",
    "upgradePath": "Upgrade by building the next tier structure.",
    "workers": "You, over several sessions."
  },
  {
    "id": "library",
    "name": "Chart Library",
    "icon": "📚",
    "tier": 4,
    "buildMinutes": 300,
    "role": "comfort",
    "inputs": [
      {
        "item": "plank",
        "qty": 6
      },
      {
        "item": "paper",
        "qty": 4
      }
    ],
    "comfort": 16,
    "signal": 0,
    "desc": "A tier-4 comfort structure. Build time 300 minutes; needs 6× plank, 4× paper.",
    "footprint": 2,
    "durability": 400,
    "effects": [
      "comfort",
      "comfort +16",
      "supports camp life"
    ],
    "maintenance": "Repair after storms; condition decays slowly.",
    "upgradePath": "Upgrade by building the next tier structure.",
    "workers": "You, over several sessions."
  },
  {
    "id": "workshop",
    "name": "Full Workshop",
    "icon": "🏭",
    "tier": 5,
    "buildMinutes": 900,
    "role": "crafting",
    "inputs": [
      {
        "item": "plank",
        "qty": 12
      },
      {
        "item": "brick",
        "qty": 6
      },
      {
        "item": "nail",
        "qty": 6
      }
    ],
    "comfort": 5,
    "signal": 0,
    "desc": "A tier-5 crafting structure. Build time 900 minutes; needs 12× plank, 6× brick, 6× nail.",
    "footprint": 2,
    "durability": 500,
    "effects": [
      "crafting",
      "comfort +5",
      "supports camp life"
    ],
    "maintenance": "Repair after storms; condition decays slowly.",
    "upgradePath": "Top tier structure.",
    "workers": "You, over several sessions."
  },
  {
    "id": "boathouse",
    "name": "Boathouse",
    "icon": "🛶",
    "tier": 4,
    "buildMinutes": 600,
    "role": "rescue",
    "inputs": [
      {
        "item": "plank",
        "qty": 12
      },
      {
        "item": "wood",
        "qty": 6
      },
      {
        "item": "tar",
        "qty": 2
      }
    ],
    "comfort": 4,
    "signal": 0,
    "desc": "A tier-4 rescue structure. Build time 600 minutes; needs 12× plank, 6× wood, 2× tar.",
    "footprint": 2,
    "durability": 400,
    "effects": [
      "rescue",
      "comfort +4",
      "supports camp life"
    ],
    "maintenance": "Repair after storms; condition decays slowly.",
    "upgradePath": "Upgrade by building the next tier structure.",
    "workers": "You, over several sessions."
  },
  {
    "id": "windmill",
    "name": "Windmill",
    "icon": "🌬️",
    "tier": 5,
    "buildMinutes": 900,
    "role": "power",
    "inputs": [
      {
        "item": "plank",
        "qty": 10
      },
      {
        "item": "linen",
        "qty": 4
      },
      {
        "item": "rope",
        "qty": 2
      }
    ],
    "comfort": 5,
    "signal": 0,
    "desc": "A tier-5 power structure. Build time 900 minutes; needs 10× plank, 4× linen, 2× rope.",
    "footprint": 2,
    "durability": 500,
    "effects": [
      "power",
      "comfort +5",
      "supports camp life"
    ],
    "maintenance": "Repair after storms; condition decays slowly.",
    "upgradePath": "Top tier structure.",
    "workers": "You, over several sessions."
  },
  {
    "id": "sundial",
    "name": "Stone Sundial",
    "icon": "☀️",
    "tier": 2,
    "buildMinutes": 90,
    "role": "comfort",
    "inputs": [
      {
        "item": "stone",
        "qty": 4
      },
      {
        "item": "shell",
        "qty": 2
      }
    ],
    "comfort": 8,
    "signal": 0,
    "desc": "A tier-2 comfort structure. Build time 90 minutes; needs 4× stone, 2× shell.",
    "footprint": 1,
    "durability": 200,
    "effects": [
      "comfort",
      "comfort +8",
      "supports camp life"
    ],
    "maintenance": "Repair after storms; condition decays slowly.",
    "upgradePath": "Upgrade by building the next tier structure.",
    "workers": "You, plus the ship's cat supervising."
  }
];
var WEATHER = [
  {
    "id": "clear",
    "name": "Clear Skies",
    "icon": "☀️",
    "weight": 30,
    "rainPerHour": 0,
    "danger": 0,
    "moveFactor": 1.0,
    "desc": "Clear Skies: rain 0/h, danger 0, movement ×1.0."
  },
  {
    "id": "breeze",
    "name": "Sea Breeze",
    "icon": "🍃",
    "weight": 20,
    "rainPerHour": 0,
    "danger": 0,
    "moveFactor": 1.05,
    "desc": "Sea Breeze: rain 0/h, danger 0, movement ×1.05."
  },
  {
    "id": "cloudy",
    "name": "Cloudy",
    "icon": "☁️",
    "weight": 16,
    "rainPerHour": 0,
    "danger": 0,
    "moveFactor": 0.95,
    "desc": "Cloudy: rain 0/h, danger 0, movement ×0.95."
  },
  {
    "id": "drizzle",
    "name": "Drizzle",
    "icon": "🌦️",
    "weight": 10,
    "rainPerHour": 2,
    "danger": 0,
    "moveFactor": 0.9,
    "desc": "Drizzle: rain 2/h, danger 0, movement ×0.9."
  },
  {
    "id": "rain",
    "name": "Rain",
    "icon": "🌧️",
    "weight": 10,
    "rainPerHour": 6,
    "danger": 2,
    "moveFactor": 0.8,
    "desc": "Rain: rain 6/h, danger 2, movement ×0.8."
  },
  {
    "id": "storm",
    "name": "Storm",
    "icon": "⛈️",
    "weight": 5,
    "rainPerHour": 10,
    "danger": 8,
    "moveFactor": 0.6,
    "desc": "Storm: rain 10/h, danger 8, movement ×0.6."
  },
  {
    "id": "typhoon",
    "name": "Typhoon",
    "icon": "🌀",
    "weight": 1,
    "rainPerHour": 16,
    "danger": 20,
    "moveFactor": 0.35,
    "desc": "Typhoon: rain 16/h, danger 20, movement ×0.35."
  },
  {
    "id": "fog",
    "name": "Sea Fog",
    "icon": "🌫️",
    "weight": 4,
    "rainPerHour": 1,
    "danger": 0,
    "moveFactor": 0.85,
    "desc": "Sea Fog: rain 1/h, danger 0, movement ×0.85."
  },
  {
    "id": "heatwave",
    "name": "Heatwave",
    "icon": "🥵",
    "weight": 3,
    "rainPerHour": 0,
    "danger": 4,
    "moveFactor": 0.9,
    "desc": "Heatwave: rain 0/h, danger 4, movement ×0.9."
  },
  {
    "id": "rainbow",
    "name": "Rainbow Calm",
    "icon": "🌈",
    "weight": 1,
    "rainPerHour": 0,
    "danger": 0,
    "moveFactor": 1.1,
    "desc": "Rainbow Calm: rain 0/h, danger 0, movement ×1.1."
  }
];
var FLORA = [
  {
    "id": "coconutPalm",
    "name": "Coconut Palm",
    "icon": "🥥",
    "yieldItem": "coconut",
    "regrowDays": 2,
    "season": "all",
    "desc": "Coconut Palm yields coconut; regrows in 2 days (all season).",
    "harvestTip": "Harvest in the morning for best yield; leave some to regrow.",
    "edible": true,
    "pollinator": "wind"
  },
  {
    "id": "bananaTree",
    "name": "Banana Tree",
    "icon": "🍌",
    "yieldItem": "banana",
    "regrowDays": 3,
    "season": "wet",
    "desc": "Banana Tree yields banana; regrows in 3 days (wet season).",
    "harvestTip": "Harvest in the morning for best yield; leave some to regrow.",
    "edible": true,
    "pollinator": "bats"
  },
  {
    "id": "mangoTree",
    "name": "Mango Tree",
    "icon": "🥭",
    "yieldItem": "mango",
    "regrowDays": 4,
    "season": "dry",
    "desc": "Mango Tree yields mango; regrows in 4 days (dry season).",
    "harvestTip": "Harvest in the morning for best yield; leave some to regrow.",
    "edible": true,
    "pollinator": "birds"
  },
  {
    "id": "papayaTree",
    "name": "Papaya Tree",
    "icon": "🧡",
    "yieldItem": "papaya",
    "regrowDays": 5,
    "season": "all",
    "desc": "Papaya Tree yields papaya; regrows in 5 days (all season).",
    "harvestTip": "Harvest in the morning for best yield; leave some to regrow.",
    "edible": true,
    "pollinator": "bats"
  },
  {
    "id": "pineapplePatch",
    "name": "Pineapple Patch",
    "icon": "🍍",
    "yieldItem": "pineapple",
    "regrowDays": 6,
    "season": "wet",
    "desc": "Pineapple Patch yields pineapple; regrows in 6 days (wet season).",
    "harvestTip": "Harvest in the morning for best yield; leave some to regrow.",
    "edible": true,
    "pollinator": "bats"
  },
  {
    "id": "breadfruitTree",
    "name": "Breadfruit Tree",
    "icon": "🍈",
    "yieldItem": "breadfruit",
    "regrowDays": 2,
    "season": "dry",
    "desc": "Breadfruit Tree yields breadfruit; regrows in 2 days (dry season).",
    "harvestTip": "Harvest in the morning for best yield; leave some to regrow.",
    "edible": true,
    "pollinator": "bats"
  },
  {
    "id": "taroPatch",
    "name": "Taro Patch",
    "icon": "🍠",
    "yieldItem": "taro",
    "regrowDays": 3,
    "season": "all",
    "desc": "Taro Patch yields taro; regrows in 3 days (all season).",
    "harvestTip": "Harvest in the morning for best yield; leave some to regrow.",
    "edible": true,
    "pollinator": "birds"
  },
  {
    "id": "yamVine",
    "name": "Yam Vine",
    "icon": "🍠",
    "yieldItem": "yam",
    "regrowDays": 4,
    "season": "wet",
    "desc": "Yam Vine yields yam; regrows in 4 days (wet season).",
    "harvestTip": "Harvest in the morning for best yield; leave some to regrow.",
    "edible": true,
    "pollinator": "wind"
  },
  {
    "id": "berryBush",
    "name": "Berry Bush",
    "icon": "🫐",
    "yieldItem": "berries",
    "regrowDays": 5,
    "season": "dry",
    "desc": "Berry Bush yields berries; regrows in 5 days (dry season).",
    "harvestTip": "Harvest in the morning for best yield; leave some to regrow.",
    "edible": true,
    "pollinator": "birds"
  },
  {
    "id": "figTree",
    "name": "Fig Tree",
    "icon": "🟣",
    "yieldItem": "fig",
    "regrowDays": 6,
    "season": "all",
    "desc": "Fig Tree yields fig; regrows in 6 days (all season).",
    "harvestTip": "Harvest in the morning for best yield; leave some to regrow.",
    "edible": true,
    "pollinator": "wind"
  },
  {
    "id": "limeTree",
    "name": "Lime Tree",
    "icon": "🍋",
    "yieldItem": "lime",
    "regrowDays": 2,
    "season": "wet",
    "desc": "Lime Tree yields lime; regrows in 2 days (wet season).",
    "harvestTip": "Harvest in the morning for best yield; leave some to regrow.",
    "edible": true,
    "pollinator": "bees"
  },
  {
    "id": "guavaTree",
    "name": "Guava Tree",
    "icon": "🍐",
    "yieldItem": "guava",
    "regrowDays": 3,
    "season": "dry",
    "desc": "Guava Tree yields guava; regrows in 3 days (dry season).",
    "harvestTip": "Harvest in the morning for best yield; leave some to regrow.",
    "edible": true,
    "pollinator": "birds"
  },
  {
    "id": "passionVine",
    "name": "Passion Vine",
    "icon": "🟪",
    "yieldItem": "passionfruit",
    "regrowDays": 4,
    "season": "all",
    "desc": "Passion Vine yields passionfruit; regrows in 4 days (all season).",
    "harvestTip": "Harvest in the morning for best yield; leave some to regrow.",
    "edible": true,
    "pollinator": "wind"
  },
  {
    "id": "soursopTree",
    "name": "Soursop Tree",
    "icon": "🍏",
    "yieldItem": "soursop",
    "regrowDays": 5,
    "season": "wet",
    "desc": "Soursop Tree yields soursop; regrows in 5 days (wet season).",
    "harvestTip": "Harvest in the morning for best yield; leave some to regrow.",
    "edible": true,
    "pollinator": "wind"
  },
  {
    "id": "flaxPatch",
    "name": "Flax Patch",
    "icon": "🌾",
    "yieldItem": "fiber",
    "regrowDays": 6,
    "season": "dry",
    "desc": "Flax Patch yields fiber; regrows in 6 days (dry season).",
    "harvestTip": "Harvest in the morning for best yield; leave some to regrow.",
    "edible": false,
    "pollinator": "birds"
  },
  {
    "id": "chiliBush",
    "name": "Chili Bush",
    "icon": "🌶️",
    "yieldItem": "chili",
    "regrowDays": 2,
    "season": "all",
    "desc": "Chili Bush yields chili; regrows in 2 days (all season).",
    "harvestTip": "Harvest in the morning for best yield; leave some to regrow.",
    "edible": true,
    "pollinator": "birds"
  },
  {
    "id": "gingerPatch",
    "name": "Ginger Patch",
    "icon": "🫚",
    "yieldItem": "ginger",
    "regrowDays": 3,
    "season": "wet",
    "desc": "Ginger Patch yields ginger; regrows in 3 days (wet season).",
    "harvestTip": "Harvest in the morning for best yield; leave some to regrow.",
    "edible": true,
    "pollinator": "wind"
  },
  {
    "id": "herbPatch",
    "name": "Medicinal Herbs",
    "icon": "🌿",
    "yieldItem": "poultice",
    "regrowDays": 4,
    "season": "dry",
    "desc": "Medicinal Herbs yields poultice; regrows in 4 days (dry season).",
    "harvestTip": "Harvest in the morning for best yield; leave some to regrow.",
    "edible": false,
    "pollinator": "birds"
  },
  {
    "id": "bambooStand",
    "name": "Bamboo Stand",
    "icon": "🎋",
    "yieldItem": "bamboo",
    "regrowDays": 5,
    "season": "all",
    "desc": "Bamboo Stand yields bamboo; regrows in 5 days (all season).",
    "harvestTip": "Harvest in the morning for best yield; leave some to regrow.",
    "edible": false,
    "pollinator": "wind"
  },
  {
    "id": "hardwoodTree",
    "name": "Hardwood Tree",
    "icon": "🌳",
    "yieldItem": "wood",
    "regrowDays": 6,
    "season": "wet",
    "desc": "Hardwood Tree yields wood; regrows in 6 days (wet season).",
    "harvestTip": "Harvest in the morning for best yield; leave some to regrow.",
    "edible": false,
    "pollinator": "bees"
  },
  {
    "id": "resinPine",
    "name": "Resin Pine",
    "icon": "🌲",
    "yieldItem": "resin",
    "regrowDays": 2,
    "season": "dry",
    "desc": "Resin Pine yields resin; regrows in 2 days (dry season).",
    "harvestTip": "Harvest in the morning for best yield; leave some to regrow.",
    "edible": false,
    "pollinator": "birds"
  },
  {
    "id": "palmStand",
    "name": "Palm Stand",
    "icon": "🌴",
    "yieldItem": "palmLeaf",
    "regrowDays": 3,
    "season": "all",
    "desc": "Palm Stand yields palmLeaf; regrows in 3 days (all season).",
    "harvestTip": "Harvest in the morning for best yield; leave some to regrow.",
    "edible": false,
    "pollinator": "birds"
  }
];
var FAUNA = [
  {
    "id": "reefFish",
    "name": "Reef Fish",
    "icon": "🐠",
    "loot": "rawFish",
    "danger": 1,
    "habitat": "shore",
    "desc": "Reef Fish (shore), danger 1/12, yields rawFish.",
    "approachTip": "Gentle to approach; harvest with care.",
    "tracks": "Look for tracks and droppings near water."
  },
  {
    "id": "tuna",
    "name": "Yellowfin Tuna",
    "icon": "🐟",
    "loot": "rawFish",
    "danger": 3,
    "habitat": "jungle",
    "desc": "Yellowfin Tuna (jungle), danger 3/12, yields rawFish.",
    "approachTip": "Approach downwind; a spear or bow improves the odds.",
    "tracks": "Look for tracks and droppings near water."
  },
  {
    "id": "crab",
    "name": "Shore Crab",
    "icon": "🦀",
    "loot": "crab",
    "danger": 1,
    "habitat": "reef",
    "desc": "Shore Crab (reef), danger 1/12, yields crab.",
    "approachTip": "Gentle to approach; harvest with care.",
    "tracks": "Look for tracks and droppings near water."
  },
  {
    "id": "oysterBed",
    "name": "Oyster Bed",
    "icon": "🦪",
    "loot": "oyster",
    "danger": 0,
    "habitat": "grass",
    "desc": "Oyster Bed (grass), danger 0/12, yields oyster.",
    "approachTip": "Gentle to approach; harvest with care.",
    "tracks": "Look for tracks and droppings near water."
  },
  {
    "id": "shrimpPool",
    "name": "Shrimp Pool",
    "icon": "🦐",
    "loot": "shrimp",
    "danger": 0,
    "habitat": "shore",
    "desc": "Shrimp Pool (shore), danger 0/12, yields shrimp.",
    "approachTip": "Gentle to approach; harvest with care.",
    "tracks": "Look for tracks and droppings near water."
  },
  {
    "id": "lobsterRock",
    "name": "Spiny Lobster",
    "icon": "🦞",
    "loot": "lobster",
    "danger": 2,
    "habitat": "jungle",
    "desc": "Spiny Lobster (jungle), danger 2/12, yields lobster.",
    "approachTip": "Gentle to approach; harvest with care.",
    "tracks": "Look for tracks and droppings near water."
  },
  {
    "id": "squidShoal",
    "name": "Squid Shoal",
    "icon": "🦑",
    "loot": "squid",
    "danger": 1,
    "habitat": "reef",
    "desc": "Squid Shoal (reef), danger 1/12, yields squid.",
    "approachTip": "Gentle to approach; harvest with care.",
    "tracks": "Look for tracks and droppings near water."
  },
  {
    "id": "seaTurtle",
    "name": "Sea Turtle",
    "icon": "🐢",
    "loot": "turtleEgg",
    "danger": 0,
    "habitat": "grass",
    "desc": "Sea Turtle (grass), danger 0/12, yields turtleEgg.",
    "approachTip": "Gentle to approach; harvest with care.",
    "tracks": "Look for tracks and droppings near water."
  },
  {
    "id": "jungleBird",
    "name": "Jungle Bird",
    "icon": "🦜",
    "loot": "roastBird",
    "danger": 2,
    "habitat": "shore",
    "desc": "Jungle Bird (shore), danger 2/12, yields roastBird.",
    "approachTip": "Gentle to approach; harvest with care.",
    "tracks": "Look for tracks and droppings near water."
  },
  {
    "id": "wildBoar",
    "name": "Wild Boar",
    "icon": "🐗",
    "loot": "roastBoar",
    "danger": 7,
    "habitat": "jungle",
    "desc": "Wild Boar (jungle), danger 7/12, yields roastBoar.",
    "approachTip": "Approach downwind; a spear or bow improves the odds.",
    "tracks": "Look for tracks and droppings near water."
  },
  {
    "id": "goat",
    "name": "Feral Goat",
    "icon": "🐐",
    "loot": "hide",
    "danger": 5,
    "habitat": "reef",
    "desc": "Feral Goat (reef), danger 5/12, yields hide.",
    "approachTip": "Approach downwind; a spear or bow improves the odds.",
    "tracks": "Look for tracks and droppings near water."
  },
  {
    "id": "monkey",
    "name": "Macaque",
    "icon": "🐒",
    "loot": "banana",
    "danger": 3,
    "habitat": "grass",
    "desc": "Macaque (grass), danger 3/12, yields banana.",
    "approachTip": "Approach downwind; a spear or bow improves the odds.",
    "tracks": "Look for tracks and droppings near water."
  },
  {
    "id": "snake",
    "name": "Island Snake",
    "icon": "🐍",
    "loot": "antidote",
    "danger": 8,
    "habitat": "shore",
    "desc": "Island Snake (shore), danger 8/12, yields antidote.",
    "approachTip": "Approach downwind; a spear or bow improves the odds.",
    "tracks": "Look for tracks and droppings near water."
  },
  {
    "id": "crocodile",
    "name": "Saltwater Crocodile",
    "icon": "🐊",
    "loot": "hide",
    "danger": 12,
    "habitat": "jungle",
    "desc": "Saltwater Crocodile (jungle), danger 12/12, yields hide.",
    "approachTip": "Approach downwind; a spear or bow improves the odds.",
    "tracks": "Look for tracks and droppings near water."
  },
  {
    "id": "shark",
    "name": "Reef Shark",
    "icon": "🦈",
    "loot": "rawFish",
    "danger": 10,
    "habitat": "reef",
    "desc": "Reef Shark (reef), danger 10/12, yields rawFish.",
    "approachTip": "Approach downwind; a spear or bow improves the odds.",
    "tracks": "Look for tracks and droppings near water."
  },
  {
    "id": "stingray",
    "name": "Stingray",
    "icon": "🪽",
    "loot": "rawFish",
    "danger": 6,
    "habitat": "grass",
    "desc": "Stingray (grass), danger 6/12, yields rawFish.",
    "approachTip": "Approach downwind; a spear or bow improves the odds.",
    "tracks": "Look for tracks and droppings near water."
  },
  {
    "id": "beeSwarm",
    "name": "Bee Colony",
    "icon": "🐝",
    "loot": "honeycomb",
    "danger": 4,
    "habitat": "shore",
    "desc": "Bee Colony (shore), danger 4/12, yields honeycomb.",
    "approachTip": "Approach downwind; a spear or bow improves the odds.",
    "tracks": "Look for tracks and droppings near water."
  },
  {
    "id": "batColony",
    "name": "Fruit Bats",
    "icon": "🦇",
    "loot": "guano",
    "danger": 2,
    "habitat": "jungle",
    "desc": "Fruit Bats (jungle), danger 2/12, yields guano.",
    "approachTip": "Gentle to approach; harvest with care.",
    "tracks": "Look for tracks and droppings near water."
  },
  {
    "id": "chicken",
    "name": "Jungle Fowl",
    "icon": "🐔",
    "loot": "egg",
    "danger": 1,
    "habitat": "reef",
    "desc": "Jungle Fowl (reef), danger 1/12, yields egg.",
    "approachTip": "Gentle to approach; harvest with care.",
    "tracks": "Look for tracks and droppings near water."
  },
  {
    "id": "cat",
    "name": "Ship's Cat",
    "icon": "🐈",
    "loot": "feather",
    "danger": 0,
    "habitat": "grass",
    "desc": "Ship's Cat (grass), danger 0/12, yields feather.",
    "approachTip": "Gentle to approach; harvest with care.",
    "tracks": "Look for tracks and droppings near water."
  }
];
var EVENTS = [
  {
    "id": "crateWash",
    "name": "Supply Crate Ashore",
    "icon": "📦",
    "kind": "good",
    "desc": "A barnacled crate bumps against the reef at dawn.",
    "weight": 10,
    "minDay": 1,
    "morale": 8,
    "health": 0,
    "hunger": 0,
    "signal": 0,
    "loot": "shell",
    "lootQty": 1,
    "choiceA": "Make the most of it",
    "choiceB": "Rest and recover",
    "choiceAOutcome": "Morale steadies; the island provides.",
    "choiceBOutcome": "Rest restores stamina; the moment passes.",
    "season": "wet",
    "timeOfDay": "dawn"
  },
  {
    "id": "bottleMsg",
    "name": "Message in a Bottle",
    "icon": "🍾",
    "kind": "good",
    "desc": "A green bottle holds a faded chart fragment.",
    "weight": 10,
    "minDay": 2,
    "morale": 8,
    "health": 0,
    "hunger": 0,
    "signal": 0,
    "loot": "rope",
    "lootQty": 2,
    "choiceA": "Make the most of it",
    "choiceB": "Rest and recover",
    "choiceAOutcome": "Morale steadies; the island provides.",
    "choiceBOutcome": "Rest restores stamina; the moment passes.",
    "season": "wet",
    "timeOfDay": "dawn"
  },
  {
    "id": "shipPass",
    "name": "Distant Sail",
    "icon": "⛵",
    "kind": "rescue",
    "desc": "A sail threads the horizon, hull-down and far.",
    "weight": 6,
    "minDay": 3,
    "morale": 12,
    "health": 0,
    "hunger": 0,
    "signal": 15,
    "loot": null,
    "lootQty": 3,
    "choiceA": "Make the most of it",
    "choiceB": "Rest and recover",
    "choiceAOutcome": "Morale steadies; the island provides.",
    "choiceBOutcome": "Rest restores stamina; the moment passes.",
    "season": "all",
    "timeOfDay": "midday"
  },
  {
    "id": "planePass",
    "name": "Distant Aircraft",
    "icon": "✈️",
    "kind": "rescue",
    "desc": "A contrail stitches the sky far to the north.",
    "weight": 6,
    "minDay": 4,
    "morale": 12,
    "health": 0,
    "hunger": 0,
    "signal": 15,
    "loot": null,
    "lootQty": 1,
    "choiceA": "Make the most of it",
    "choiceB": "Rest and recover",
    "choiceAOutcome": "Morale steadies; the island provides.",
    "choiceBOutcome": "Rest restores stamina; the moment passes.",
    "season": "wet",
    "timeOfDay": "midday"
  },
  {
    "id": "stormSurge",
    "name": "Storm Surge",
    "icon": "🌊",
    "kind": "bad",
    "desc": "The sea climbs the beach and worries the camp.",
    "weight": 7,
    "minDay": 5,
    "morale": -8,
    "health": -6,
    "hunger": 0,
    "signal": 0,
    "loot": null,
    "lootQty": 2,
    "choiceA": "Make the most of it",
    "choiceB": "Rest and recover",
    "choiceAOutcome": "Morale steadies; the island provides.",
    "choiceBOutcome": "Rest restores stamina; the moment passes.",
    "season": "dry",
    "timeOfDay": "night"
  },
  {
    "id": "boarRaid",
    "name": "Boar Raid",
    "icon": "🐗",
    "kind": "bad",
    "desc": "Boars root through the garden by moonlight.",
    "weight": 7,
    "minDay": 6,
    "morale": -8,
    "health": -6,
    "hunger": 0,
    "signal": 0,
    "loot": null,
    "lootQty": 3,
    "choiceA": "Make the most of it",
    "choiceB": "Rest and recover",
    "choiceAOutcome": "Morale steadies; the island provides.",
    "choiceBOutcome": "Rest restores stamina; the moment passes.",
    "season": "all",
    "timeOfDay": "night"
  },
  {
    "id": "monkeyTheft",
    "name": "Monkey Thieves",
    "icon": "🐒",
    "kind": "bad",
    "desc": "Macaques make off with something shiny.",
    "weight": 7,
    "minDay": 7,
    "morale": -8,
    "health": -6,
    "hunger": 0,
    "signal": 0,
    "loot": null,
    "lootQty": 1,
    "choiceA": "Make the most of it",
    "choiceB": "Rest and recover",
    "choiceAOutcome": "Morale steadies; the island provides.",
    "choiceBOutcome": "Rest restores stamina; the moment passes.",
    "season": "all",
    "timeOfDay": "night"
  },
  {
    "id": "beeSting",
    "name": "Bee Sting",
    "icon": "🐝",
    "kind": "bad",
    "desc": "You back into the colony tree. Poorly.",
    "weight": 7,
    "minDay": 1,
    "morale": -8,
    "health": -6,
    "hunger": 0,
    "signal": 0,
    "loot": null,
    "lootQty": 2,
    "choiceA": "Make the most of it",
    "choiceB": "Rest and recover",
    "choiceAOutcome": "Morale steadies; the island provides.",
    "choiceBOutcome": "Rest restores stamina; the moment passes.",
    "season": "all",
    "timeOfDay": "night"
  },
  {
    "id": "jellyfish",
    "name": "Jellyfish Bloom",
    "icon": "🪼",
    "kind": "bad",
    "desc": "The shallows glitter with drifting bells.",
    "weight": 7,
    "minDay": 2,
    "morale": -8,
    "health": -6,
    "hunger": 0,
    "signal": 0,
    "loot": null,
    "lootQty": 3,
    "choiceA": "Make the most of it",
    "choiceB": "Rest and recover",
    "choiceAOutcome": "Morale steadies; the island provides.",
    "choiceBOutcome": "Rest restores stamina; the moment passes.",
    "season": "wet",
    "timeOfDay": "night"
  },
  {
    "id": "earthquake",
    "name": "Tremor",
    "icon": "🫨",
    "kind": "bad",
    "desc": "The island shrugs; coconuts rain down.",
    "weight": 7,
    "minDay": 3,
    "morale": -8,
    "health": -6,
    "hunger": 0,
    "signal": 0,
    "loot": null,
    "lootQty": 1,
    "choiceA": "Make the most of it",
    "choiceB": "Rest and recover",
    "choiceAOutcome": "Morale steadies; the island provides.",
    "choiceBOutcome": "Rest restores stamina; the moment passes.",
    "season": "dry",
    "timeOfDay": "night"
  },
  {
    "id": "meteor",
    "name": "Meteor Shower",
    "icon": "☄️",
    "kind": "good",
    "desc": "The night sky performs for an audience of one.",
    "weight": 10,
    "minDay": 4,
    "morale": 8,
    "health": 0,
    "hunger": 0,
    "signal": 0,
    "loot": "plank",
    "lootQty": 2,
    "choiceA": "Make the most of it",
    "choiceB": "Rest and recover",
    "choiceAOutcome": "Morale steadies; the island provides.",
    "choiceBOutcome": "Rest restores stamina; the moment passes.",
    "season": "wet",
    "timeOfDay": "dawn"
  },
  {
    "id": "rainbow",
    "name": "Double Rainbow",
    "icon": "🌈",
    "kind": "good",
    "desc": "Two arcs stand over the lagoon after rain.",
    "weight": 10,
    "minDay": 5,
    "morale": 8,
    "health": 0,
    "hunger": 0,
    "signal": 0,
    "loot": "honey",
    "lootQty": 3,
    "choiceA": "Make the most of it",
    "choiceB": "Rest and recover",
    "choiceAOutcome": "Morale steadies; the island provides.",
    "choiceBOutcome": "Rest restores stamina; the moment passes.",
    "season": "dry",
    "timeOfDay": "dawn"
  },
  {
    "id": "turtleNest",
    "name": "Turtle Nesting",
    "icon": "🐢",
    "kind": "good",
    "desc": "A great turtle hauls out under the moon.",
    "weight": 10,
    "minDay": 6,
    "morale": 8,
    "health": 0,
    "hunger": 0,
    "signal": 0,
    "loot": "pearl",
    "lootQty": 1,
    "choiceA": "Make the most of it",
    "choiceB": "Rest and recover",
    "choiceAOutcome": "Morale steadies; the island provides.",
    "choiceBOutcome": "Rest restores stamina; the moment passes.",
    "season": "dry",
    "timeOfDay": "dawn"
  },
  {
    "id": "dolphins",
    "name": "Dolphin Pod",
    "icon": "🐬",
    "kind": "good",
    "desc": "Dolphins surf the reef break at first light.",
    "weight": 10,
    "minDay": 7,
    "morale": 8,
    "health": 0,
    "hunger": 0,
    "signal": 0,
    "loot": "driftwood",
    "lootQty": 2,
    "choiceA": "Make the most of it",
    "choiceB": "Rest and recover",
    "choiceAOutcome": "Morale steadies; the island provides.",
    "choiceBOutcome": "Rest restores stamina; the moment passes.",
    "season": "all",
    "timeOfDay": "dawn"
  },
  {
    "id": "whale",
    "name": "Whale Song",
    "icon": "🐋",
    "kind": "good",
    "desc": "A low song rolls through the hull of the island.",
    "weight": 10,
    "minDay": 1,
    "morale": 8,
    "health": 0,
    "hunger": 0,
    "signal": 0,
    "loot": "linen",
    "lootQty": 3,
    "choiceA": "Make the most of it",
    "choiceB": "Rest and recover",
    "choiceAOutcome": "Morale steadies; the island provides.",
    "choiceBOutcome": "Rest restores stamina; the moment passes.",
    "season": "all",
    "timeOfDay": "dawn"
  },
  {
    "id": "freshSpring",
    "name": "New Spring",
    "icon": "💧",
    "kind": "good",
    "desc": "Rain has opened a sweet spring in the rocks.",
    "weight": 10,
    "minDay": 2,
    "morale": 8,
    "health": 0,
    "hunger": 0,
    "signal": 0,
    "loot": "tonic",
    "lootQty": 1,
    "choiceA": "Make the most of it",
    "choiceB": "Rest and recover",
    "choiceAOutcome": "Morale steadies; the island provides.",
    "choiceBOutcome": "Rest restores stamina; the moment passes.",
    "season": "all",
    "timeOfDay": "dawn"
  },
  {
    "id": "fruitFall",
    "name": "Fruit Fall",
    "icon": "🥭",
    "kind": "good",
    "desc": "Wind shakes ripe fruit from every tree.",
    "weight": 10,
    "minDay": 3,
    "morale": 8,
    "health": 0,
    "hunger": 0,
    "signal": 0,
    "loot": "shell",
    "lootQty": 2,
    "choiceA": "Make the most of it",
    "choiceB": "Rest and recover",
    "choiceAOutcome": "Morale steadies; the island provides.",
    "choiceBOutcome": "Rest restores stamina; the moment passes.",
    "season": "wet",
    "timeOfDay": "dawn"
  },
  {
    "id": "crabMigration",
    "name": "Crab Migration",
    "icon": "🦀",
    "kind": "good",
    "desc": "A red river of crabs crosses the beach.",
    "weight": 10,
    "minDay": 4,
    "morale": 8,
    "health": 0,
    "hunger": 0,
    "signal": 0,
    "loot": "rope",
    "lootQty": 3,
    "choiceA": "Make the most of it",
    "choiceB": "Rest and recover",
    "choiceAOutcome": "Morale steadies; the island provides.",
    "choiceBOutcome": "Rest restores stamina; the moment passes.",
    "season": "dry",
    "timeOfDay": "dawn"
  },
  {
    "id": "shipwreck",
    "name": "Old Wreck Found",
    "icon": "🚢",
    "kind": "good",
    "desc": "Timbers of an older wreck surface in the sand.",
    "weight": 10,
    "minDay": 5,
    "morale": 8,
    "health": 0,
    "hunger": 0,
    "signal": 0,
    "loot": "plank",
    "lootQty": 1,
    "choiceA": "Make the most of it",
    "choiceB": "Rest and recover",
    "choiceAOutcome": "Morale steadies; the island provides.",
    "choiceBOutcome": "Rest restores stamina; the moment passes.",
    "season": "wet",
    "timeOfDay": "dawn"
  },
  {
    "id": "ruinDoor",
    "name": "Ruin Door Opens",
    "icon": "🏛️",
    "kind": "good",
    "desc": "A stone door in the ruins grinds ajar.",
    "weight": 10,
    "minDay": 6,
    "morale": 8,
    "health": 0,
    "hunger": 0,
    "signal": 0,
    "loot": "honey",
    "lootQty": 2,
    "choiceA": "Make the most of it",
    "choiceB": "Rest and recover",
    "choiceAOutcome": "Morale steadies; the island provides.",
    "choiceBOutcome": "Rest restores stamina; the moment passes.",
    "season": "all",
    "timeOfDay": "dawn"
  },
  {
    "id": "fever",
    "name": "Island Fever",
    "icon": "🤒",
    "kind": "bad",
    "desc": "Chills and a hammering head by evening.",
    "weight": 7,
    "minDay": 7,
    "morale": -8,
    "health": -6,
    "hunger": 0,
    "signal": 0,
    "loot": null,
    "lootQty": 3,
    "choiceA": "Make the most of it",
    "choiceB": "Rest and recover",
    "choiceAOutcome": "Morale steadies; the island provides.",
    "choiceBOutcome": "Rest restores stamina; the moment passes.",
    "season": "all",
    "timeOfDay": "night"
  },
  {
    "id": "spoiledFood",
    "name": "Spoiled Stores",
    "icon": "🤢",
    "kind": "bad",
    "desc": "Something in the stores has turned.",
    "weight": 7,
    "minDay": 1,
    "morale": -8,
    "health": -6,
    "hunger": 0,
    "signal": 0,
    "loot": null,
    "lootQty": 1,
    "choiceA": "Make the most of it",
    "choiceB": "Rest and recover",
    "choiceAOutcome": "Morale steadies; the island provides.",
    "choiceBOutcome": "Rest restores stamina; the moment passes.",
    "season": "all",
    "timeOfDay": "night"
  },
  {
    "id": "toolBreak",
    "name": "Tool Snaps",
    "icon": "💥",
    "kind": "bad",
    "desc": "A haft gives way at the worst moment.",
    "weight": 7,
    "minDay": 2,
    "morale": -8,
    "health": -6,
    "hunger": 0,
    "signal": 0,
    "loot": null,
    "lootQty": 2,
    "choiceA": "Make the most of it",
    "choiceB": "Rest and recover",
    "choiceAOutcome": "Morale steadies; the island provides.",
    "choiceBOutcome": "Rest restores stamina; the moment passes.",
    "season": "wet",
    "timeOfDay": "night"
  },
  {
    "id": "fireOut",
    "name": "Fire Drowned",
    "icon": "🌧️",
    "kind": "bad",
    "desc": "Rain finds the one gap in the shelter roof.",
    "weight": 7,
    "minDay": 3,
    "morale": -8,
    "health": -6,
    "hunger": 0,
    "signal": 0,
    "loot": null,
    "lootQty": 3,
    "choiceA": "Make the most of it",
    "choiceB": "Rest and recover",
    "choiceAOutcome": "Morale steadies; the island provides.",
    "choiceBOutcome": "Rest restores stamina; the moment passes.",
    "season": "dry",
    "timeOfDay": "night"
  },
  {
    "id": "antInvasion",
    "name": "Ant Invasion",
    "icon": "🐜",
    "kind": "bad",
    "desc": "A column of ants discovers the honey.",
    "weight": 7,
    "minDay": 4,
    "morale": -8,
    "health": -6,
    "hunger": 0,
    "signal": 0,
    "loot": null,
    "lootQty": 1,
    "choiceA": "Make the most of it",
    "choiceB": "Rest and recover",
    "choiceAOutcome": "Morale steadies; the island provides.",
    "choiceBOutcome": "Rest restores stamina; the moment passes.",
    "season": "all",
    "timeOfDay": "night"
  },
  {
    "id": "goatEscape",
    "name": "Goat Escape",
    "icon": "🐐",
    "kind": "bad",
    "desc": "The pen gate was never really closed.",
    "weight": 7,
    "minDay": 5,
    "morale": -8,
    "health": -6,
    "hunger": 0,
    "signal": 0,
    "loot": null,
    "lootQty": 2,
    "choiceA": "Make the most of it",
    "choiceB": "Rest and recover",
    "choiceAOutcome": "Morale steadies; the island provides.",
    "choiceBOutcome": "Rest restores stamina; the moment passes.",
    "season": "dry",
    "timeOfDay": "night"
  },
  {
    "id": "catArrives",
    "name": "The Ship's Cat",
    "icon": "🐈",
    "kind": "good",
    "desc": "A gaunt cat adopts your camp, and you.",
    "weight": 10,
    "minDay": 6,
    "morale": 8,
    "health": 0,
    "hunger": 0,
    "signal": 0,
    "loot": "plank",
    "lootQty": 3,
    "choiceA": "Make the most of it",
    "choiceB": "Rest and recover",
    "choiceAOutcome": "Morale steadies; the island provides.",
    "choiceBOutcome": "Rest restores stamina; the moment passes.",
    "season": "dry",
    "timeOfDay": "dawn"
  },
  {
    "id": "pearlDive",
    "name": "Pearl Dive",
    "icon": "🦪",
    "kind": "good",
    "desc": "One oyster in fifty holds a pearl. Today: yes.",
    "weight": 10,
    "minDay": 7,
    "morale": 8,
    "health": 0,
    "hunger": 0,
    "signal": 0,
    "loot": "honey",
    "lootQty": 1,
    "choiceA": "Make the most of it",
    "choiceB": "Rest and recover",
    "choiceAOutcome": "Morale steadies; the island provides.",
    "choiceBOutcome": "Rest restores stamina; the moment passes.",
    "season": "wet",
    "timeOfDay": "dawn"
  },
  {
    "id": "goldGlint",
    "name": "Gold in the Pan",
    "icon": "🥇",
    "kind": "good",
    "desc": "A glint in the stream gravel, heavy and yellow.",
    "weight": 10,
    "minDay": 1,
    "morale": 8,
    "health": 0,
    "hunger": 0,
    "signal": 0,
    "loot": "pearl",
    "lootQty": 2,
    "choiceA": "Make the most of it",
    "choiceB": "Rest and recover",
    "choiceAOutcome": "Morale steadies; the island provides.",
    "choiceBOutcome": "Rest restores stamina; the moment passes.",
    "season": "wet",
    "timeOfDay": "dawn"
  },
  {
    "id": "calmSea",
    "name": "Glass Calm",
    "icon": "🪞",
    "kind": "good",
    "desc": "The sea is a mirror; fishing is easy.",
    "weight": 10,
    "minDay": 2,
    "morale": 8,
    "health": 0,
    "hunger": 0,
    "signal": 0,
    "loot": "driftwood",
    "lootQty": 3,
    "choiceA": "Make the most of it",
    "choiceB": "Rest and recover",
    "choiceAOutcome": "Morale steadies; the island provides.",
    "choiceBOutcome": "Rest restores stamina; the moment passes.",
    "season": "dry",
    "timeOfDay": "dawn"
  },
  {
    "id": "redTide",
    "name": "Red Tide",
    "icon": "🟥",
    "kind": "bad",
    "desc": "The lagoon turns rust-red and fish float.",
    "weight": 7,
    "minDay": 3,
    "morale": -8,
    "health": -6,
    "hunger": 0,
    "signal": 0,
    "loot": null,
    "lootQty": 1,
    "choiceA": "Make the most of it",
    "choiceB": "Rest and recover",
    "choiceAOutcome": "Morale steadies; the island provides.",
    "choiceBOutcome": "Rest restores stamina; the moment passes.",
    "season": "dry",
    "timeOfDay": "night"
  },
  {
    "id": "volcanoRumble",
    "name": "Volcano Rumbles",
    "icon": "🌋",
    "kind": "bad",
    "desc": "A deep note from the cone; ash on the wind.",
    "weight": 7,
    "minDay": 4,
    "morale": -8,
    "health": -6,
    "hunger": 0,
    "signal": 0,
    "loot": null,
    "lootQty": 2,
    "choiceA": "Make the most of it",
    "choiceB": "Rest and recover",
    "choiceAOutcome": "Morale steadies; the island provides.",
    "choiceBOutcome": "Rest restores stamina; the moment passes.",
    "season": "dry",
    "timeOfDay": "night"
  },
  {
    "id": "hotSpringDay",
    "name": "Hot Spring Day",
    "icon": "♨️",
    "kind": "good",
    "desc": "The spring is perfect; aches melt away.",
    "weight": 10,
    "minDay": 5,
    "morale": 8,
    "health": 0,
    "hunger": 0,
    "signal": 0,
    "loot": "shell",
    "lootQty": 3,
    "choiceA": "Make the most of it",
    "choiceB": "Rest and recover",
    "choiceAOutcome": "Morale steadies; the island provides.",
    "choiceBOutcome": "Rest restores stamina; the moment passes.",
    "season": "wet",
    "timeOfDay": "dawn"
  },
  {
    "id": "starMap",
    "name": "Clearest Night",
    "icon": "✨",
    "kind": "good",
    "desc": "You chart stars and feel briefly less lost.",
    "weight": 10,
    "minDay": 6,
    "morale": 8,
    "health": 0,
    "hunger": 0,
    "signal": 0,
    "loot": "rope",
    "lootQty": 1,
    "choiceA": "Make the most of it",
    "choiceB": "Rest and recover",
    "choiceAOutcome": "Morale steadies; the island provides.",
    "choiceBOutcome": "Rest restores stamina; the moment passes.",
    "season": "dry",
    "timeOfDay": "dawn"
  },
  {
    "id": "driftwoodPile",
    "name": "Driftwood Pile",
    "icon": "🪵",
    "kind": "good",
    "desc": "The tide delivers a raft's worth of timber.",
    "weight": 10,
    "minDay": 7,
    "morale": 8,
    "health": 0,
    "hunger": 0,
    "signal": 0,
    "loot": "plank",
    "lootQty": 2,
    "choiceA": "Make the most of it",
    "choiceB": "Rest and recover",
    "choiceAOutcome": "Morale steadies; the island provides.",
    "choiceBOutcome": "Rest restores stamina; the moment passes.",
    "season": "dry",
    "timeOfDay": "dawn"
  },
  {
    "id": "sailCloth",
    "name": "Sailcloth Ashore",
    "icon": "⛵",
    "kind": "good",
    "desc": "A torn sail wraps around the reef rocks.",
    "weight": 10,
    "minDay": 1,
    "morale": 8,
    "health": 0,
    "hunger": 0,
    "signal": 0,
    "loot": "honey",
    "lootQty": 3,
    "choiceA": "Make the most of it",
    "choiceB": "Rest and recover",
    "choiceAOutcome": "Morale steadies; the island provides.",
    "choiceBOutcome": "Rest restores stamina; the moment passes.",
    "season": "wet",
    "timeOfDay": "dawn"
  },
  {
    "id": "rumBarrel",
    "name": "Rum Barrel",
    "icon": "🛢️",
    "kind": "good",
    "desc": "A small cask, still sealed, still potent.",
    "weight": 10,
    "minDay": 2,
    "morale": 8,
    "health": 0,
    "hunger": 0,
    "signal": 0,
    "loot": "pearl",
    "lootQty": 1,
    "choiceA": "Make the most of it",
    "choiceB": "Rest and recover",
    "choiceAOutcome": "Morale steadies; the island provides.",
    "choiceBOutcome": "Rest restores stamina; the moment passes.",
    "season": "wet",
    "timeOfDay": "dawn"
  },
  {
    "id": "seedCache",
    "name": "Seed Cache",
    "icon": "🌱",
    "kind": "good",
    "desc": "Birds have cached seeds in a hollow log.",
    "weight": 10,
    "minDay": 3,
    "morale": 8,
    "health": 0,
    "hunger": 0,
    "signal": 0,
    "loot": "driftwood",
    "lootQty": 2,
    "choiceA": "Make the most of it",
    "choiceB": "Rest and recover",
    "choiceAOutcome": "Morale steadies; the island provides.",
    "choiceBOutcome": "Rest restores stamina; the moment passes.",
    "season": "wet",
    "timeOfDay": "dawn"
  },
  {
    "id": "honeyTree",
    "name": "Honey Tree",
    "icon": "🍯",
    "kind": "good",
    "desc": "A hollow trunk hums with wild bees.",
    "weight": 10,
    "minDay": 4,
    "morale": 8,
    "health": 0,
    "hunger": 0,
    "signal": 0,
    "loot": "linen",
    "lootQty": 3,
    "choiceA": "Make the most of it",
    "choiceB": "Rest and recover",
    "choiceAOutcome": "Morale steadies; the island provides.",
    "choiceBOutcome": "Rest restores stamina; the moment passes.",
    "season": "wet",
    "timeOfDay": "dawn"
  },
  {
    "id": "caveCrystals",
    "name": "Crystal Cave",
    "icon": "💎",
    "kind": "good",
    "desc": "Torchlight explodes off a thousand facets.",
    "weight": 10,
    "minDay": 5,
    "morale": 8,
    "health": 0,
    "hunger": 0,
    "signal": 0,
    "loot": "tonic",
    "lootQty": 1,
    "choiceA": "Make the most of it",
    "choiceB": "Rest and recover",
    "choiceAOutcome": "Morale steadies; the island provides.",
    "choiceBOutcome": "Rest restores stamina; the moment passes.",
    "season": "wet",
    "timeOfDay": "dawn"
  }
];
var QUESTS = [
  {
    "id": "firstFire",
    "name": "First Fire",
    "desc": "Light a campfire",
    "rewardMorale": 10,
    "rewardItem": "honey",
    "tier": 1
  },
  {
    "id": "firstShelter",
    "name": "Roof Overhead",
    "desc": "Build a lean-to",
    "rewardMorale": 10,
    "rewardItem": "tonic",
    "tier": 1
  },
  {
    "id": "firstFish",
    "name": "First Catch",
    "desc": "Catch a fish",
    "rewardMorale": 10,
    "rewardItem": "shell",
    "tier": 1
  },
  {
    "id": "fullBelly",
    "name": "Full Belly",
    "desc": "Reach 90 hunger",
    "rewardMorale": 10,
    "rewardItem": "pearl",
    "tier": 1
  },
  {
    "id": "toolTime",
    "name": "Stone Age",
    "desc": "Craft any tool",
    "rewardMorale": 10,
    "rewardItem": "honey",
    "tier": 1
  },
  {
    "id": "ironAge",
    "name": "Iron Age",
    "desc": "Craft an iron tool",
    "rewardMorale": 10,
    "rewardItem": "tonic",
    "tier": 1
  },
  {
    "id": "mapMaker",
    "name": "Map Maker",
    "desc": "Draw the island chart",
    "rewardMorale": 10,
    "rewardItem": "shell",
    "tier": 2
  },
  {
    "id": "beaconLit",
    "name": "Beacon Lit",
    "desc": "Build the signal beacon",
    "rewardMorale": 10,
    "rewardItem": "pearl",
    "tier": 2
  },
  {
    "id": "sos",
    "name": "Written in Stone",
    "desc": "Build the SOS sign",
    "rewardMorale": 10,
    "rewardItem": "honey",
    "tier": 2
  },
  {
    "id": "raftReady",
    "name": "Raft Ready",
    "desc": "Craft the rescue raft",
    "rewardMorale": 10,
    "rewardItem": "tonic",
    "tier": 2
  },
  {
    "id": "signal100",
    "name": "Signal 100",
    "desc": "Reach 100 signal strength",
    "rewardMorale": 10,
    "rewardItem": "shell",
    "tier": 2
  },
  {
    "id": "rescued",
    "name": "Rescued!",
    "desc": "Get rescued",
    "rewardMorale": 10,
    "rewardItem": "pearl",
    "tier": 2
  },
  {
    "id": "weekOne",
    "name": "Seven Days",
    "desc": "Survive 7 days",
    "rewardMorale": 10,
    "rewardItem": "honey",
    "tier": 3
  },
  {
    "id": "monthOne",
    "name": "Thirty Days",
    "desc": "Survive 30 days",
    "rewardMorale": 10,
    "rewardItem": "tonic",
    "tier": 3
  },
  {
    "id": "chef",
    "name": "Island Chef",
    "desc": "Cook 10 meals",
    "rewardMorale": 10,
    "rewardItem": "shell",
    "tier": 3
  },
  {
    "id": "builder",
    "name": "Master Builder",
    "desc": "Build 8 structures",
    "rewardMorale": 10,
    "rewardItem": "pearl",
    "tier": 3
  },
  {
    "id": "explorer",
    "name": "Explorer",
    "desc": "Visit 60% of the island",
    "rewardMorale": 10,
    "rewardItem": "honey",
    "tier": 3
  },
  {
    "id": "rich",
    "name": "Shell Rich",
    "desc": "Hold 500 value in goods",
    "rewardMorale": 10,
    "rewardItem": "tonic",
    "tier": 3
  },
  {
    "id": "healthy",
    "name": "Peak Health",
    "desc": "Reach 100 health",
    "rewardMorale": 10,
    "rewardItem": "shell",
    "tier": 4
  },
  {
    "id": "garden",
    "name": "Green Thumb",
    "desc": "Build a garden plot",
    "rewardMorale": 10,
    "rewardItem": "pearl",
    "tier": 4
  }
];
var ACHIEVEMENTS = [
  {
    "id": "ach_firstFire",
    "name": "First Fire",
    "desc": "Light a campfire",
    "icon": "🏆",
    "points": 15
  },
  {
    "id": "ach_firstShelter",
    "name": "Roof Overhead",
    "desc": "Build a lean-to",
    "icon": "🏆",
    "points": 15
  },
  {
    "id": "ach_firstFish",
    "name": "First Catch",
    "desc": "Catch a fish",
    "icon": "🏆",
    "points": 15
  },
  {
    "id": "ach_fullBelly",
    "name": "Full Belly",
    "desc": "Reach 90 hunger",
    "icon": "🏆",
    "points": 15
  },
  {
    "id": "ach_toolTime",
    "name": "Stone Age",
    "desc": "Craft any tool",
    "icon": "🏆",
    "points": 15
  },
  {
    "id": "ach_ironAge",
    "name": "Iron Age",
    "desc": "Craft an iron tool",
    "icon": "🏆",
    "points": 15
  },
  {
    "id": "ach_mapMaker",
    "name": "Map Maker",
    "desc": "Draw the island chart",
    "icon": "🏆",
    "points": 20
  },
  {
    "id": "ach_beaconLit",
    "name": "Beacon Lit",
    "desc": "Build the signal beacon",
    "icon": "🏆",
    "points": 20
  },
  {
    "id": "ach_sos",
    "name": "Written in Stone",
    "desc": "Build the SOS sign",
    "icon": "🏆",
    "points": 20
  },
  {
    "id": "ach_raftReady",
    "name": "Raft Ready",
    "desc": "Craft the rescue raft",
    "icon": "🏆",
    "points": 20
  },
  {
    "id": "ach_signal100",
    "name": "Signal 100",
    "desc": "Reach 100 signal strength",
    "icon": "🏆",
    "points": 20
  },
  {
    "id": "ach_rescued",
    "name": "Rescued!",
    "desc": "Get rescued",
    "icon": "🏆",
    "points": 20
  },
  {
    "id": "ach_weekOne",
    "name": "Seven Days",
    "desc": "Survive 7 days",
    "icon": "🏆",
    "points": 25
  },
  {
    "id": "ach_monthOne",
    "name": "Thirty Days",
    "desc": "Survive 30 days",
    "icon": "🏆",
    "points": 25
  },
  {
    "id": "ach_chef",
    "name": "Island Chef",
    "desc": "Cook 10 meals",
    "icon": "🏆",
    "points": 25
  },
  {
    "id": "ach_builder",
    "name": "Master Builder",
    "desc": "Build 8 structures",
    "icon": "🏆",
    "points": 25
  },
  {
    "id": "ach_explorer",
    "name": "Explorer",
    "desc": "Visit 60% of the island",
    "icon": "🏆",
    "points": 25
  },
  {
    "id": "ach_rich",
    "name": "Shell Rich",
    "desc": "Hold 500 value in goods",
    "icon": "🏆",
    "points": 25
  },
  {
    "id": "ach_healthy",
    "name": "Peak Health",
    "desc": "Reach 100 health",
    "icon": "🏆",
    "points": 30
  },
  {
    "id": "ach_garden",
    "name": "Green Thumb",
    "desc": "Build a garden plot",
    "icon": "🏆",
    "points": 30
  },
  {
    "id": "ach_nightOwl",
    "name": "Night Owl",
    "desc": "Work past midnight",
    "icon": "🎖️",
    "points": 25
  },
  {
    "id": "ach_stormRider",
    "name": "Storm Rider",
    "desc": "Survive a typhoon",
    "icon": "🎖️",
    "points": 25
  },
  {
    "id": "ach_pearlDiver",
    "name": "Pearl Diver",
    "desc": "Find 5 pearls",
    "icon": "🎖️",
    "points": 25
  },
  {
    "id": "ach_boarHunter",
    "name": "Boar Hunter",
    "desc": "Hunt 5 boars",
    "icon": "🎖️",
    "points": 25
  },
  {
    "id": "ach_stargazer",
    "name": "Stargazer",
    "desc": "See a meteor shower",
    "icon": "🎖️",
    "points": 25
  },
  {
    "id": "ach_catFriend",
    "name": "Cat Friend",
    "desc": "Adopt the ship's cat",
    "icon": "🎖️",
    "points": 25
  }
];
var SKILLS = [
  {
    "id": "chop",
    "name": "Chop",
    "desc": "Practice chop to work faster and waste less.",
    "maxLevel": 20,
    "xpPerLevel": 100
  },
  {
    "id": "mine",
    "name": "Mine",
    "desc": "Practice mine to work faster and waste less.",
    "maxLevel": 20,
    "xpPerLevel": 100
  },
  {
    "id": "fish",
    "name": "Fish",
    "desc": "Practice fish to work faster and waste less.",
    "maxLevel": 20,
    "xpPerLevel": 100
  },
  {
    "id": "hunt",
    "name": "Hunt",
    "desc": "Practice hunt to work faster and waste less.",
    "maxLevel": 20,
    "xpPerLevel": 100
  },
  {
    "id": "crafting",
    "name": "Crafting",
    "desc": "Practice crafting to work faster and waste less.",
    "maxLevel": 20,
    "xpPerLevel": 100
  },
  {
    "id": "cooking",
    "name": "Cooking",
    "desc": "Practice cooking to work faster and waste less.",
    "maxLevel": 20,
    "xpPerLevel": 100
  },
  {
    "id": "building",
    "name": "Building",
    "desc": "Practice building to work faster and waste less.",
    "maxLevel": 20,
    "xpPerLevel": 100
  },
  {
    "id": "smithing",
    "name": "Smithing",
    "desc": "Practice smithing to work faster and waste less.",
    "maxLevel": 20,
    "xpPerLevel": 100
  },
  {
    "id": "medicine",
    "name": "Medicine",
    "desc": "Practice medicine to work faster and waste less.",
    "maxLevel": 20,
    "xpPerLevel": 100
  },
  {
    "id": "exploration",
    "name": "Exploration",
    "desc": "Practice exploration to work faster and waste less.",
    "maxLevel": 20,
    "xpPerLevel": 100
  },
  {
    "id": "swimming",
    "name": "Swimming",
    "desc": "Practice swimming to work faster and waste less.",
    "maxLevel": 20,
    "xpPerLevel": 100
  },
  {
    "id": "farming",
    "name": "Farming",
    "desc": "Practice farming to work faster and waste less.",
    "maxLevel": 20,
    "xpPerLevel": 100
  }
];

  WBP.CastawayData = { TILES: TILES, ITEMS: ITEMS, RECIPES: RECIPES, STRUCTURES: STRUCTURES,
    WEATHER: WEATHER, FLORA: FLORA, FAUNA: FAUNA, EVENTS: EVENTS, QUESTS: QUESTS,
    ACHIEVEMENTS: ACHIEVEMENTS, SKILLS: SKILLS };
})(typeof window !== "undefined" ? window : globalThis);

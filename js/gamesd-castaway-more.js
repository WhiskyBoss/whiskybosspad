/* WhiskyBossPad gamesd — Castaway constellations/landmarks/tips/knots. Copyright © WhiskyBoss, All Rights Reserved. Original content, zero dependencies. */

(function (root) {
  "use strict";
  var WBP = root.WBP || (root.WBP = {});
var CONSTELLATIONS = [
  {
    "id": "const0",
    "name": "Lantern",
    "icon": "✨",
    "stars": 5,
    "bestMonth": 1,
    "myth": "The Lantern constellation: islanders say it marks safe harbour.",
    "navigation": "Steer by the Lantern when it stands over the ('north', 'south', 'east', 'north') reef."
  },
  {
    "id": "const1",
    "name": "Whale",
    "icon": "✨",
    "stars": 6,
    "bestMonth": 2,
    "myth": "The Whale constellation: islanders say it marks the turning tide.",
    "navigation": "Steer by the Whale when it stands over the ('north', 'south', 'east', 'south') reef."
  },
  {
    "id": "const2",
    "name": "Palm Crown",
    "icon": "✨",
    "stars": 7,
    "bestMonth": 3,
    "myth": "The Palm Crown constellation: islanders say it marks fruit season.",
    "navigation": "Steer by the Palm Crown when it stands over the ('north', 'south', 'east', 'east') reef."
  },
  {
    "id": "const3",
    "name": "Signal Fire",
    "icon": "✨",
    "stars": 8,
    "bestMonth": 4,
    "myth": "The Signal Fire constellation: islanders say it marks storm warning.",
    "navigation": "Steer by the Signal Fire when it stands over the ('north', 'south', 'east', 'west') reef."
  },
  {
    "id": "const4",
    "name": "Turtle",
    "icon": "✨",
    "stars": 9,
    "bestMonth": 5,
    "myth": "The Turtle constellation: islanders say it marks a lost sailor guiding others home.",
    "navigation": "Steer by the Turtle when it stands over the ('north', 'south', 'east', 'north') reef."
  },
  {
    "id": "const5",
    "name": "Crab Claw",
    "icon": "✨",
    "stars": 10,
    "bestMonth": 6,
    "myth": "The Crab Claw constellation: islanders say it marks safe harbour.",
    "navigation": "Steer by the Crab Claw when it stands over the ('north', 'south', 'east', 'south') reef."
  },
  {
    "id": "const6",
    "name": "Sail",
    "icon": "✨",
    "stars": 11,
    "bestMonth": 7,
    "myth": "The Sail constellation: islanders say it marks the turning tide.",
    "navigation": "Steer by the Sail when it stands over the ('north', 'south', 'east', 'east') reef."
  },
  {
    "id": "const7",
    "name": "Anchor",
    "icon": "✨",
    "stars": 5,
    "bestMonth": 8,
    "myth": "The Anchor constellation: islanders say it marks fruit season.",
    "navigation": "Steer by the Anchor when it stands over the ('north', 'south', 'east', 'west') reef."
  },
  {
    "id": "const8",
    "name": "Compass Rose",
    "icon": "✨",
    "stars": 6,
    "bestMonth": 9,
    "myth": "The Compass Rose constellation: islanders say it marks storm warning.",
    "navigation": "Steer by the Compass Rose when it stands over the ('north', 'south', 'east', 'north') reef."
  },
  {
    "id": "const9",
    "name": "Pearl Diver",
    "icon": "✨",
    "stars": 7,
    "bestMonth": 10,
    "myth": "The Pearl Diver constellation: islanders say it marks a lost sailor guiding others home.",
    "navigation": "Steer by the Pearl Diver when it stands over the ('north', 'south', 'east', 'south') reef."
  },
  {
    "id": "const10",
    "name": "Boar",
    "icon": "✨",
    "stars": 8,
    "bestMonth": 11,
    "myth": "The Boar constellation: islanders say it marks safe harbour.",
    "navigation": "Steer by the Boar when it stands over the ('north', 'south', 'east', 'east') reef."
  },
  {
    "id": "const11",
    "name": "Monkey",
    "icon": "✨",
    "stars": 9,
    "bestMonth": 12,
    "myth": "The Monkey constellation: islanders say it marks the turning tide.",
    "navigation": "Steer by the Monkey when it stands over the ('north', 'south', 'east', 'west') reef."
  },
  {
    "id": "const12",
    "name": "Heron",
    "icon": "✨",
    "stars": 10,
    "bestMonth": 1,
    "myth": "The Heron constellation: islanders say it marks fruit season.",
    "navigation": "Steer by the Heron when it stands over the ('north', 'south', 'east', 'north') reef."
  },
  {
    "id": "const13",
    "name": "Canoe",
    "icon": "✨",
    "stars": 11,
    "bestMonth": 2,
    "myth": "The Canoe constellation: islanders say it marks storm warning.",
    "navigation": "Steer by the Canoe when it stands over the ('north', 'south', 'east', 'south') reef."
  },
  {
    "id": "const14",
    "name": "Drum",
    "icon": "✨",
    "stars": 5,
    "bestMonth": 3,
    "myth": "The Drum constellation: islanders say it marks a lost sailor guiding others home.",
    "navigation": "Steer by the Drum when it stands over the ('north', 'south', 'east', 'east') reef."
  },
  {
    "id": "const15",
    "name": "Kite",
    "icon": "✨",
    "stars": 6,
    "bestMonth": 4,
    "myth": "The Kite constellation: islanders say it marks safe harbour.",
    "navigation": "Steer by the Kite when it stands over the ('north', 'south', 'east', 'west') reef."
  },
  {
    "id": "const16",
    "name": "Shell Spiral",
    "icon": "✨",
    "stars": 7,
    "bestMonth": 5,
    "myth": "The Shell Spiral constellation: islanders say it marks the turning tide.",
    "navigation": "Steer by the Shell Spiral when it stands over the ('north', 'south', 'east', 'north') reef."
  },
  {
    "id": "const17",
    "name": "Volcano",
    "icon": "✨",
    "stars": 8,
    "bestMonth": 6,
    "myth": "The Volcano constellation: islanders say it marks fruit season.",
    "navigation": "Steer by the Volcano when it stands over the ('north', 'south', 'east', 'south') reef."
  },
  {
    "id": "const18",
    "name": "River Snake",
    "icon": "✨",
    "stars": 9,
    "bestMonth": 7,
    "myth": "The River Snake constellation: islanders say it marks storm warning.",
    "navigation": "Steer by the River Snake when it stands over the ('north', 'south', 'east', 'east') reef."
  },
  {
    "id": "const19",
    "name": "Cat",
    "icon": "✨",
    "stars": 10,
    "bestMonth": 8,
    "myth": "The Cat constellation: islanders say it marks a lost sailor guiding others home.",
    "navigation": "Steer by the Cat when it stands over the ('north', 'south', 'east', 'west') reef."
  },
  {
    "id": "const20",
    "name": "Beacon",
    "icon": "✨",
    "stars": 11,
    "bestMonth": 9,
    "myth": "The Beacon constellation: islanders say it marks safe harbour.",
    "navigation": "Steer by the Beacon when it stands over the ('north', 'south', 'east', 'north') reef."
  },
  {
    "id": "const21",
    "name": "Fish Hook",
    "icon": "✨",
    "stars": 5,
    "bestMonth": 10,
    "myth": "The Fish Hook constellation: islanders say it marks the turning tide.",
    "navigation": "Steer by the Fish Hook when it stands over the ('north', 'south', 'east', 'south') reef."
  },
  {
    "id": "const22",
    "name": "Rain Cloud",
    "icon": "✨",
    "stars": 6,
    "bestMonth": 11,
    "myth": "The Rain Cloud constellation: islanders say it marks fruit season.",
    "navigation": "Steer by the Rain Cloud when it stands over the ('north', 'south', 'east', 'east') reef."
  },
  {
    "id": "const23",
    "name": "Southern Cross",
    "icon": "✨",
    "stars": 7,
    "bestMonth": 12,
    "myth": "The Southern Cross constellation: islanders say it marks storm warning.",
    "navigation": "Steer by the Southern Cross when it stands over the ('north', 'south', 'east', 'west') reef."
  }
];
var LANDMARKS = [
  {
    "id": "landmark0",
    "name": "Skull Rock",
    "icon": "🪨",
    "desc": "Skull Rock: a named place on the island; visiting restores morale and may yield shell.",
    "morale": 3,
    "loot": "shell"
  },
  {
    "id": "landmark1",
    "name": "Whispering Cave",
    "icon": "🕳️",
    "desc": "Whispering Cave: a named place on the island; visiting restores morale and may yield amber.",
    "morale": 4,
    "loot": "amber"
  },
  {
    "id": "landmark2",
    "name": "Three Palms",
    "icon": "🌴",
    "desc": "Three Palms: a named place on the island; visiting restores morale and may yield honey.",
    "morale": 5,
    "loot": "honey"
  },
  {
    "id": "landmark3",
    "name": "Old Wreck",
    "icon": "🚢",
    "desc": "Old Wreck: a named place on the island; visiting restores morale and may yield pearl.",
    "morale": 6,
    "loot": "pearl"
  },
  {
    "id": "landmark4",
    "name": "Turtle Beach",
    "icon": "🐢",
    "desc": "Turtle Beach: a named place on the island; visiting restores morale and may yield driftwood.",
    "morale": 7,
    "loot": "driftwood"
  },
  {
    "id": "landmark5",
    "name": "Singing Reef",
    "icon": "🪨",
    "desc": "Singing Reef: a named place on the island; visiting restores morale and may yield shell.",
    "morale": 8,
    "loot": "shell"
  },
  {
    "id": "landmark6",
    "name": "Giant Fig",
    "icon": "🕳️",
    "desc": "Giant Fig: a named place on the island; visiting restores morale and may yield amber.",
    "morale": 3,
    "loot": "amber"
  },
  {
    "id": "landmark7",
    "name": "Hot Spring Terraces",
    "icon": "🌴",
    "desc": "Hot Spring Terraces: a named place on the island; visiting restores morale and may yield honey.",
    "morale": 4,
    "loot": "honey"
  },
  {
    "id": "landmark8",
    "name": "Ruined Steps",
    "icon": "🚢",
    "desc": "Ruined Steps: a named place on the island; visiting restores morale and may yield pearl.",
    "morale": 5,
    "loot": "pearl"
  },
  {
    "id": "landmark9",
    "name": "Pearl Lagoon",
    "icon": "🐢",
    "desc": "Pearl Lagoon: a named place on the island; visiting restores morale and may yield driftwood.",
    "morale": 6,
    "loot": "driftwood"
  },
  {
    "id": "landmark10",
    "name": "Boar Trail",
    "icon": "🪨",
    "desc": "Boar Trail: a named place on the island; visiting restores morale and may yield shell.",
    "morale": 7,
    "loot": "shell"
  },
  {
    "id": "landmark11",
    "name": "Monkey Lookout",
    "icon": "🕳️",
    "desc": "Monkey Lookout: a named place on the island; visiting restores morale and may yield amber.",
    "morale": 8,
    "loot": "amber"
  },
  {
    "id": "landmark12",
    "name": "Crab Flats",
    "icon": "🌴",
    "desc": "Crab Flats: a named place on the island; visiting restores morale and may yield honey.",
    "morale": 3,
    "loot": "honey"
  },
  {
    "id": "landmark13",
    "name": "Freshwater Falls",
    "icon": "🚢",
    "desc": "Freshwater Falls: a named place on the island; visiting restores morale and may yield pearl.",
    "morale": 4,
    "loot": "pearl"
  },
  {
    "id": "landmark14",
    "name": "Obsidian Flow",
    "icon": "🐢",
    "desc": "Obsidian Flow: a named place on the island; visiting restores morale and may yield driftwood.",
    "morale": 5,
    "loot": "driftwood"
  },
  {
    "id": "landmark15",
    "name": "Shell Midden",
    "icon": "🪨",
    "desc": "Shell Midden: a named place on the island; visiting restores morale and may yield shell.",
    "morale": 6,
    "loot": "shell"
  },
  {
    "id": "landmark16",
    "name": "Driftwood Arch",
    "icon": "🕳️",
    "desc": "Driftwood Arch: a named place on the island; visiting restores morale and may yield amber.",
    "morale": 7,
    "loot": "amber"
  },
  {
    "id": "landmark17",
    "name": "Cat's Rock",
    "icon": "🌴",
    "desc": "Cat's Rock: a named place on the island; visiting restores morale and may yield honey.",
    "morale": 8,
    "loot": "honey"
  },
  {
    "id": "landmark18",
    "name": "Beacon Hill",
    "icon": "🚢",
    "desc": "Beacon Hill: a named place on the island; visiting restores morale and may yield pearl.",
    "morale": 3,
    "loot": "pearl"
  },
  {
    "id": "landmark19",
    "name": "Mangrove Maze",
    "icon": "🐢",
    "desc": "Mangrove Maze: a named place on the island; visiting restores morale and may yield driftwood.",
    "morale": 4,
    "loot": "driftwood"
  },
  {
    "id": "landmark20",
    "name": "Crystal Grotto",
    "icon": "🪨",
    "desc": "Crystal Grotto: a named place on the island; visiting restores morale and may yield shell.",
    "morale": 5,
    "loot": "shell"
  },
  {
    "id": "landmark21",
    "name": "Amber Stream",
    "icon": "🕳️",
    "desc": "Amber Stream: a named place on the island; visiting restores morale and may yield amber.",
    "morale": 6,
    "loot": "amber"
  },
  {
    "id": "landmark22",
    "name": "Goat Cliffs",
    "icon": "🌴",
    "desc": "Goat Cliffs: a named place on the island; visiting restores morale and may yield honey.",
    "morale": 7,
    "loot": "honey"
  },
  {
    "id": "landmark23",
    "name": "Bee Hollow",
    "icon": "🚢",
    "desc": "Bee Hollow: a named place on the island; visiting restores morale and may yield pearl.",
    "morale": 8,
    "loot": "pearl"
  },
  {
    "id": "landmark24",
    "name": "Rainbow Pool",
    "icon": "🐢",
    "desc": "Rainbow Pool: a named place on the island; visiting restores morale and may yield driftwood.",
    "morale": 3,
    "loot": "driftwood"
  },
  {
    "id": "landmark25",
    "name": "Sailcloth Rocks",
    "icon": "🪨",
    "desc": "Sailcloth Rocks: a named place on the island; visiting restores morale and may yield shell.",
    "morale": 4,
    "loot": "shell"
  },
  {
    "id": "landmark26",
    "name": "Rum Barrel Cove",
    "icon": "🕳️",
    "desc": "Rum Barrel Cove: a named place on the island; visiting restores morale and may yield amber.",
    "morale": 5,
    "loot": "amber"
  },
  {
    "id": "landmark27",
    "name": "Seed Hollow",
    "icon": "🌴",
    "desc": "Seed Hollow: a named place on the island; visiting restores morale and may yield honey.",
    "morale": 6,
    "loot": "honey"
  },
  {
    "id": "landmark28",
    "name": "Honey Tree",
    "icon": "🚢",
    "desc": "Honey Tree: a named place on the island; visiting restores morale and may yield pearl.",
    "morale": 7,
    "loot": "pearl"
  },
  {
    "id": "landmark29",
    "name": "Star Mirror Pool",
    "icon": "🐢",
    "desc": "Star Mirror Pool: a named place on the island; visiting restores morale and may yield driftwood.",
    "morale": 8,
    "loot": "driftwood"
  }
];
var SURVIVAL_TIPS = [
  {
    "id": "tip0",
    "text": "Drink before you are thirsty; thirst is already dehydration.",
    "category": "water"
  },
  {
    "id": "tip1",
    "text": "Cook fish the same day; raw fish is a gamble.",
    "category": "food"
  },
  {
    "id": "tip2",
    "text": "A beacon seen at night beats an SOS seen by day.",
    "category": "rescue"
  },
  {
    "id": "tip3",
    "text": "Rain collectors pay for themselves in one storm.",
    "category": "shelter"
  },
  {
    "id": "tip4",
    "text": "Carry a waterskin on every inland trip.",
    "category": "tools"
  },
  {
    "id": "tip5",
    "text": "Stone tools break; iron tools endure. Prioritise the forge.",
    "category": "water"
  },
  {
    "id": "tip6",
    "text": "Sleep in shelter: warmth is health.",
    "category": "food"
  },
  {
    "id": "tip7",
    "text": "Plant gardens near camp, not near boars.",
    "category": "rescue"
  },
  {
    "id": "tip8",
    "text": "Signal mirror flashes travel further than shouting.",
    "category": "shelter"
  },
  {
    "id": "tip9",
    "text": "Save flares for actual ships and aircraft.",
    "category": "tools"
  },
  {
    "id": "tip10",
    "text": "Coconut water restores thirst and a little hope.",
    "category": "water"
  },
  {
    "id": "tip11",
    "text": "Map the coast first; the interior can wait.",
    "category": "food"
  },
  {
    "id": "tip12",
    "text": "Charcoal burns hotter than wood for smelting.",
    "category": "rescue"
  },
  {
    "id": "tip13",
    "text": "Salt preserves fish for the lean weeks.",
    "category": "shelter"
  },
  {
    "id": "tip14",
    "text": "A cat in camp keeps rats from the stores.",
    "category": "tools"
  },
  {
    "id": "tip15",
    "text": "Watch the sky at dawn: red sky, sailor's warning.",
    "category": "water"
  },
  {
    "id": "tip16",
    "text": "Tides expose oysters; time your reef walks.",
    "category": "food"
  },
  {
    "id": "tip17",
    "text": "Rope is the island's currency. Always carry some.",
    "category": "rescue"
  },
  {
    "id": "tip18",
    "text": "Honey never spoils. Hoard it kindly.",
    "category": "shelter"
  },
  {
    "id": "tip19",
    "text": "Build the SOS big enough to read from a plane.",
    "category": "tools"
  }
];
var KNOTS = [
  {
    "id": "knot0",
    "name": "Bowline",
    "icon": "🪢",
    "use": "rescue loop",
    "strength": 60,
    "desc": "Bowline: used for rescue loop; holds ~60% of rope strength."
  },
  {
    "id": "knot1",
    "name": "Figure Eight",
    "icon": "🪢",
    "use": "stopper",
    "strength": 63,
    "desc": "Figure Eight: used for stopper; holds ~63% of rope strength."
  },
  {
    "id": "knot2",
    "name": "Clove Hitch",
    "icon": "🪢",
    "use": "lashing",
    "strength": 66,
    "desc": "Clove Hitch: used for lashing; holds ~66% of rope strength."
  },
  {
    "id": "knot3",
    "name": "Sheet Bend",
    "icon": "🪢",
    "use": "joining ropes",
    "strength": 69,
    "desc": "Sheet Bend: used for joining ropes; holds ~69% of rope strength."
  },
  {
    "id": "knot4",
    "name": "Trucker's Hitch",
    "icon": "🪢",
    "use": "tensioning",
    "strength": 72,
    "desc": "Trucker's Hitch: used for tensioning; holds ~72% of rope strength."
  },
  {
    "id": "knot5",
    "name": "Prusik",
    "icon": "🪢",
    "use": "rescue loop",
    "strength": 75,
    "desc": "Prusik: used for rescue loop; holds ~75% of rope strength."
  },
  {
    "id": "knot6",
    "name": "Alpine Butterfly",
    "icon": "🪢",
    "use": "stopper",
    "strength": 78,
    "desc": "Alpine Butterfly: used for stopper; holds ~78% of rope strength."
  },
  {
    "id": "knot7",
    "name": "Fisherman's Knot",
    "icon": "🪢",
    "use": "lashing",
    "strength": 81,
    "desc": "Fisherman's Knot: used for lashing; holds ~81% of rope strength."
  },
  {
    "id": "knot8",
    "name": "Square Knot",
    "icon": "🪢",
    "use": "joining ropes",
    "strength": 84,
    "desc": "Square Knot: used for joining ropes; holds ~84% of rope strength."
  },
  {
    "id": "knot9",
    "name": "Taut-Line Hitch",
    "icon": "🪢",
    "use": "tensioning",
    "strength": 87,
    "desc": "Taut-Line Hitch: used for tensioning; holds ~87% of rope strength."
  },
  {
    "id": "knot10",
    "name": "Anchor Bend",
    "icon": "🪢",
    "use": "rescue loop",
    "strength": 90,
    "desc": "Anchor Bend: used for rescue loop; holds ~90% of rope strength."
  },
  {
    "id": "knot11",
    "name": "Constrictor Knot",
    "icon": "🪢",
    "use": "stopper",
    "strength": 93,
    "desc": "Constrictor Knot: used for stopper; holds ~93% of rope strength."
  },
  {
    "id": "knot12",
    "name": "Double Dragon",
    "icon": "🪢",
    "use": "lashing",
    "strength": 96,
    "desc": "Double Dragon: used for lashing; holds ~96% of rope strength."
  },
  {
    "id": "knot13",
    "name": "Bowline on a Bight",
    "icon": "🪢",
    "use": "joining ropes",
    "strength": 99,
    "desc": "Bowline on a Bight: used for joining ropes; holds ~99% of rope strength."
  },
  {
    "id": "knot14",
    "name": "Slipped Hitch",
    "icon": "🪢",
    "use": "tensioning",
    "strength": 62,
    "desc": "Slipped Hitch: used for tensioning; holds ~62% of rope strength."
  }
];

  WBP.CastawayMore={CONSTELLATIONS:CONSTELLATIONS,LANDMARKS:LANDMARKS,SURVIVAL_TIPS:SURVIVAL_TIPS,KNOTS:KNOTS};
})(typeof window!=="undefined"?window:globalThis);

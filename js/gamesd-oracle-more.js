/* WhiskyBossPad gamesd — Crystal Oracle meditations/breathing/chakras/history. Copyright © WhiskyBoss, All Rights Reserved. Original content, zero dependencies. */

(function (root) {
  "use strict";
  var WBP = root.WBP || (root.WBP = {});
var MEDITATIONS = [
  {
    "id": "med0",
    "name": "Lantern Breath",
    "icon": "🧘",
    "minutes": 3,
    "steps": [
      "Settle and breathe slowly; picture lantern breath.",
      "Let thoughts pass like clouds over the crystal ball.",
      "Rest attention on the heart; soften the shoulders.",
      "Close by naming one intention inspired by lantern breath."
    ],
    "desc": "Lantern Breath: a 3-minute guided pause. Entertainment and relaxation only."
  },
  {
    "id": "med1",
    "name": "Crystal Garden",
    "icon": "🧘",
    "minutes": 5,
    "steps": [
      "Settle and breathe slowly; picture crystal garden.",
      "Let thoughts pass like clouds over the crystal ball.",
      "Rest attention on the heart; soften the shoulders.",
      "Close by naming one intention inspired by crystal garden."
    ],
    "desc": "Crystal Garden: a 5-minute guided pause. Entertainment and relaxation only."
  },
  {
    "id": "med2",
    "name": "Moon Tide",
    "icon": "🧘",
    "minutes": 7,
    "steps": [
      "Settle and breathe slowly; picture moon tide.",
      "Let thoughts pass like clouds over the crystal ball.",
      "Rest attention on the heart; soften the shoulders.",
      "Close by naming one intention inspired by moon tide."
    ],
    "desc": "Moon Tide: a 7-minute guided pause. Entertainment and relaxation only."
  },
  {
    "id": "med3",
    "name": "Star Map",
    "icon": "🧘",
    "minutes": 9,
    "steps": [
      "Settle and breathe slowly; picture star map.",
      "Let thoughts pass like clouds over the crystal ball.",
      "Rest attention on the heart; soften the shoulders.",
      "Close by naming one intention inspired by star map."
    ],
    "desc": "Star Map: a 9-minute guided pause. Entertainment and relaxation only."
  },
  {
    "id": "med4",
    "name": "Golden Thread",
    "icon": "🧘",
    "minutes": 11,
    "steps": [
      "Settle and breathe slowly; picture golden thread.",
      "Let thoughts pass like clouds over the crystal ball.",
      "Rest attention on the heart; soften the shoulders.",
      "Close by naming one intention inspired by golden thread."
    ],
    "desc": "Golden Thread: a 11-minute guided pause. Entertainment and relaxation only."
  },
  {
    "id": "med5",
    "name": "Quiet Lion",
    "icon": "🧘",
    "minutes": 3,
    "steps": [
      "Settle and breathe slowly; picture quiet lion.",
      "Let thoughts pass like clouds over the crystal ball.",
      "Rest attention on the heart; soften the shoulders.",
      "Close by naming one intention inspired by quiet lion."
    ],
    "desc": "Quiet Lion: a 3-minute guided pause. Entertainment and relaxation only."
  },
  {
    "id": "med6",
    "name": "River Alchemy",
    "icon": "🧘",
    "minutes": 5,
    "steps": [
      "Settle and breathe slowly; picture river alchemy.",
      "Let thoughts pass like clouds over the crystal ball.",
      "Rest attention on the heart; soften the shoulders.",
      "Close by naming one intention inspired by river alchemy."
    ],
    "desc": "River Alchemy: a 5-minute guided pause. Entertainment and relaxation only."
  },
  {
    "id": "med7",
    "name": "Phoenix Rest",
    "icon": "🧘",
    "minutes": 7,
    "steps": [
      "Settle and breathe slowly; picture phoenix rest.",
      "Let thoughts pass like clouds over the crystal ball.",
      "Rest attention on the heart; soften the shoulders.",
      "Close by naming one intention inspired by phoenix rest."
    ],
    "desc": "Phoenix Rest: a 7-minute guided pause. Entertainment and relaxation only."
  },
  {
    "id": "med8",
    "name": "World Tree Roots",
    "icon": "🧘",
    "minutes": 9,
    "steps": [
      "Settle and breathe slowly; picture world tree roots.",
      "Let thoughts pass like clouds over the crystal ball.",
      "Rest attention on the heart; soften the shoulders.",
      "Close by naming one intention inspired by world tree roots."
    ],
    "desc": "World Tree Roots: a 9-minute guided pause. Entertainment and relaxation only."
  },
  {
    "id": "med9",
    "name": "Veiled Oracle Silence",
    "icon": "🧘",
    "minutes": 11,
    "steps": [
      "Settle and breathe slowly; picture veiled oracle silence.",
      "Let thoughts pass like clouds over the crystal ball.",
      "Rest attention on the heart; soften the shoulders.",
      "Close by naming one intention inspired by veiled oracle silence."
    ],
    "desc": "Veiled Oracle Silence: a 11-minute guided pause. Entertainment and relaxation only."
  },
  {
    "id": "med10",
    "name": "Sun Garden Warmth",
    "icon": "🧘",
    "minutes": 3,
    "steps": [
      "Settle and breathe slowly; picture sun garden warmth.",
      "Let thoughts pass like clouds over the crystal ball.",
      "Rest attention on the heart; soften the shoulders.",
      "Close by naming one intention inspired by sun garden warmth."
    ],
    "desc": "Sun Garden Warmth: a 3-minute guided pause. Entertainment and relaxation only."
  },
  {
    "id": "med11",
    "name": "Hermit Pines",
    "icon": "🧘",
    "minutes": 5,
    "steps": [
      "Settle and breathe slowly; picture hermit pines.",
      "Let thoughts pass like clouds over the crystal ball.",
      "Rest attention on the heart; soften the shoulders.",
      "Close by naming one intention inspired by hermit pines."
    ],
    "desc": "Hermit Pines: a 5-minute guided pause. Entertainment and relaxation only."
  }
];
var BREATHING = [
  {
    "id": "breath0",
    "name": "Box Breath",
    "pattern": "4-4-4-4",
    "desc": "Box Breath (4-4-4-4): a calming rhythm for before a reading.",
    "rounds": 4
  },
  {
    "id": "breath1",
    "name": "4-7-8 Breath",
    "pattern": "4-7-8",
    "desc": "4-7-8 Breath (4-7-8): a calming rhythm for before a reading.",
    "rounds": 5
  },
  {
    "id": "breath2",
    "name": "Ocean Breath",
    "pattern": "slow wave",
    "desc": "Ocean Breath (slow wave): a calming rhythm for before a reading.",
    "rounds": 6
  },
  {
    "id": "breath3",
    "name": "Bee Breath",
    "pattern": "humming exhale",
    "desc": "Bee Breath (humming exhale): a calming rhythm for before a reading.",
    "rounds": 7
  },
  {
    "id": "breath4",
    "name": "Alternate Nostril",
    "pattern": "left-right",
    "desc": "Alternate Nostril (left-right): a calming rhythm for before a reading.",
    "rounds": 8
  },
  {
    "id": "breath5",
    "name": "Candle Breath",
    "pattern": "gentle flicker",
    "desc": "Candle Breath (gentle flicker): a calming rhythm for before a reading.",
    "rounds": 9
  },
  {
    "id": "breath6",
    "name": "Star Breath",
    "pattern": "expand-contract",
    "desc": "Star Breath (expand-contract): a calming rhythm for before a reading.",
    "rounds": 10
  },
  {
    "id": "breath7",
    "name": "Tide Breath",
    "pattern": "in like surf, out like ebb",
    "desc": "Tide Breath (in like surf, out like ebb): a calming rhythm for before a reading.",
    "rounds": 11
  }
];
var CHAKRAS = [
  {
    "id": "root",
    "name": "Root",
    "icon": "🔴",
    "theme": "safety",
    "crystal": "Amethyst",
    "affirmation": "My root centre is balanced; I honour safety.",
    "desc": "Root chakra: governs safety. Entertainment only."
  },
  {
    "id": "sacral",
    "name": "Sacral",
    "icon": "🟠",
    "theme": "pleasure",
    "crystal": "Moonstone",
    "affirmation": "My sacral centre is balanced; I honour pleasure.",
    "desc": "Sacral chakra: governs pleasure. Entertainment only."
  },
  {
    "id": "solarplexus",
    "name": "Solar Plexus",
    "icon": "🟡",
    "theme": "will",
    "crystal": "Garnet",
    "affirmation": "My solar plexus centre is balanced; I honour will.",
    "desc": "Solar Plexus chakra: governs will. Entertainment only."
  },
  {
    "id": "heart",
    "name": "Heart",
    "icon": "🟢",
    "theme": "love",
    "crystal": "Onyx",
    "affirmation": "My heart centre is balanced; I honour love.",
    "desc": "Heart chakra: governs love. Entertainment only."
  },
  {
    "id": "throat",
    "name": "Throat",
    "icon": "🔵",
    "theme": "truth",
    "crystal": "Tiger's Eye",
    "affirmation": "My throat centre is balanced; I honour truth.",
    "desc": "Throat chakra: governs truth. Entertainment only."
  },
  {
    "id": "thirdeye",
    "name": "Third Eye",
    "icon": "🟣",
    "theme": "intuition",
    "crystal": "Kyanite",
    "affirmation": "My third eye centre is balanced; I honour intuition.",
    "desc": "Third Eye chakra: governs intuition. Entertainment only."
  },
  {
    "id": "crown",
    "name": "Crown",
    "icon": "⚪",
    "theme": "connection",
    "crystal": "Bloodstone",
    "affirmation": "My crown centre is balanced; I honour connection.",
    "desc": "Crown chakra: governs connection. Entertainment only."
  }
];
var HISTORY = [
  {
    "era": "15th century",
    "event": "Tarot-like cards appear in Italian courts as a trick-taking game."
  },
  {
    "era": "18th century",
    "event": "Occult writers link cards to ancient mysteries."
  },
  {
    "era": "1909",
    "event": "A famous illustrated deck popularises scenic minor cards."
  },
  {
    "era": "20th century",
    "event": "Artists worldwide create thousands of original decks."
  },
  {
    "era": "Today",
    "event": "Digital oracles bring reflective card play to tablets."
  },
  {
    "era": "WhiskyBossPad",
    "event": "Crystal Oracle ships with an original 78-card deck: Embers, Tides, Thorns and Stars."
  }
];

  WBP.OracleMore={MEDITATIONS:MEDITATIONS,BREATHING:BREATHING,CHAKRAS:CHAKRAS,HISTORY:HISTORY};
})(typeof window!=="undefined"?window:globalThis);

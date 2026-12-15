/* BossCatch — matchup notes, tutors, breeding, rematches, events, contests
   Copyright (c) WhiskyBoss, All Rights Reserved. Original monsters, names and art.
   Fingerprint: BOSSCATCH-WBP-1003-7A41C9E2 */
(function () {
  'use strict';
  var root = (typeof window !== 'undefined') ? window : globalThis;
  root.WBP = root.WBP || {};
  var BC = root.WBP.BossCatch = root.WBP.BossCatch || {};
  BC.TYPE_MATCHUP_NOTES = [
    {
      attacker: "normal",
      defender: "normal",
      multiplier: 1,
      verdict: "Neutral damage.",
      tip: "Normal moves against normal monsters: Neutral damage. Plan around secondary typing."
    },
    {
      attacker: "normal",
      defender: "fire",
      multiplier: 1,
      verdict: "Neutral damage.",
      tip: "Normal moves against fire monsters: Neutral damage. Plan around secondary typing."
    },
    {
      attacker: "normal",
      defender: "water",
      multiplier: 1,
      verdict: "Neutral damage.",
      tip: "Normal moves against water monsters: Neutral damage. Plan around secondary typing."
    },
    {
      attacker: "normal",
      defender: "leaf",
      multiplier: 1,
      verdict: "Neutral damage.",
      tip: "Normal moves against leaf monsters: Neutral damage. Plan around secondary typing."
    },
    {
      attacker: "normal",
      defender: "electric",
      multiplier: 1,
      verdict: "Neutral damage.",
      tip: "Normal moves against electric monsters: Neutral damage. Plan around secondary typing."
    },
    {
      attacker: "normal",
      defender: "rock",
      multiplier: 0.5,
      verdict: "Resisted — expect halved damage.",
      tip: "Normal moves against rock monsters: Resisted — expect halved damage. Avoid relying on normal moves here."
    },
    {
      attacker: "normal",
      defender: "ghost",
      multiplier: 0,
      verdict: "No effect — switch out or use another type.",
      tip: "Normal moves against ghost monsters: No effect — switch out or use another type. Avoid relying on normal moves here."
    },
    {
      attacker: "normal",
      defender: "ice",
      multiplier: 1,
      verdict: "Neutral damage.",
      tip: "Normal moves against ice monsters: Neutral damage. Plan around secondary typing."
    },
    {
      attacker: "normal",
      defender: "dragon",
      multiplier: 1,
      verdict: "Neutral damage.",
      tip: "Normal moves against dragon monsters: Neutral damage. Plan around secondary typing."
    },
    {
      attacker: "fire",
      defender: "normal",
      multiplier: 1,
      verdict: "Neutral damage.",
      tip: "Fire moves against normal monsters: Neutral damage. Plan around secondary typing."
    },
    {
      attacker: "fire",
      defender: "fire",
      multiplier: 0.5,
      verdict: "Resisted — expect halved damage.",
      tip: "Fire moves against fire monsters: Resisted — expect halved damage. Avoid relying on fire moves here."
    },
    {
      attacker: "fire",
      defender: "water",
      multiplier: 0.5,
      verdict: "Resisted — expect halved damage.",
      tip: "Fire moves against water monsters: Resisted — expect halved damage. Avoid relying on fire moves here."
    },
    {
      attacker: "fire",
      defender: "leaf",
      multiplier: 2,
      verdict: "Super effective — double damage!",
      tip: "Fire moves against leaf monsters: Super effective — double damage! Bring a fire attacker to leaf-heavy gyms."
    },
    {
      attacker: "fire",
      defender: "electric",
      multiplier: 1,
      verdict: "Neutral damage.",
      tip: "Fire moves against electric monsters: Neutral damage. Plan around secondary typing."
    },
    {
      attacker: "fire",
      defender: "rock",
      multiplier: 0.5,
      verdict: "Resisted — expect halved damage.",
      tip: "Fire moves against rock monsters: Resisted — expect halved damage. Avoid relying on fire moves here."
    },
    {
      attacker: "fire",
      defender: "ghost",
      multiplier: 1,
      verdict: "Neutral damage.",
      tip: "Fire moves against ghost monsters: Neutral damage. Plan around secondary typing."
    },
    {
      attacker: "fire",
      defender: "ice",
      multiplier: 2,
      verdict: "Super effective — double damage!",
      tip: "Fire moves against ice monsters: Super effective — double damage! Bring a fire attacker to ice-heavy gyms."
    },
    {
      attacker: "fire",
      defender: "dragon",
      multiplier: 0.5,
      verdict: "Resisted — expect halved damage.",
      tip: "Fire moves against dragon monsters: Resisted — expect halved damage. Avoid relying on fire moves here."
    },
    {
      attacker: "water",
      defender: "normal",
      multiplier: 1,
      verdict: "Neutral damage.",
      tip: "Water moves against normal monsters: Neutral damage. Plan around secondary typing."
    },
    {
      attacker: "water",
      defender: "fire",
      multiplier: 2,
      verdict: "Super effective — double damage!",
      tip: "Water moves against fire monsters: Super effective — double damage! Bring a water attacker to fire-heavy gyms."
    },
    {
      attacker: "water",
      defender: "water",
      multiplier: 0.5,
      verdict: "Resisted — expect halved damage.",
      tip: "Water moves against water monsters: Resisted — expect halved damage. Avoid relying on water moves here."
    },
    {
      attacker: "water",
      defender: "leaf",
      multiplier: 0.5,
      verdict: "Resisted — expect halved damage.",
      tip: "Water moves against leaf monsters: Resisted — expect halved damage. Avoid relying on water moves here."
    },
    {
      attacker: "water",
      defender: "electric",
      multiplier: 1,
      verdict: "Neutral damage.",
      tip: "Water moves against electric monsters: Neutral damage. Plan around secondary typing."
    },
    {
      attacker: "water",
      defender: "rock",
      multiplier: 2,
      verdict: "Super effective — double damage!",
      tip: "Water moves against rock monsters: Super effective — double damage! Bring a water attacker to rock-heavy gyms."
    },
    {
      attacker: "water",
      defender: "ghost",
      multiplier: 1,
      verdict: "Neutral damage.",
      tip: "Water moves against ghost monsters: Neutral damage. Plan around secondary typing."
    },
    {
      attacker: "water",
      defender: "ice",
      multiplier: 1,
      verdict: "Neutral damage.",
      tip: "Water moves against ice monsters: Neutral damage. Plan around secondary typing."
    },
    {
      attacker: "water",
      defender: "dragon",
      multiplier: 0.5,
      verdict: "Resisted — expect halved damage.",
      tip: "Water moves against dragon monsters: Resisted — expect halved damage. Avoid relying on water moves here."
    },
    {
      attacker: "leaf",
      defender: "normal",
      multiplier: 1,
      verdict: "Neutral damage.",
      tip: "Leaf moves against normal monsters: Neutral damage. Plan around secondary typing."
    },
    {
      attacker: "leaf",
      defender: "fire",
      multiplier: 0.5,
      verdict: "Resisted — expect halved damage.",
      tip: "Leaf moves against fire monsters: Resisted — expect halved damage. Avoid relying on leaf moves here."
    },
    {
      attacker: "leaf",
      defender: "water",
      multiplier: 2,
      verdict: "Super effective — double damage!",
      tip: "Leaf moves against water monsters: Super effective — double damage! Bring a leaf attacker to water-heavy gyms."
    },
    {
      attacker: "leaf",
      defender: "leaf",
      multiplier: 0.5,
      verdict: "Resisted — expect halved damage.",
      tip: "Leaf moves against leaf monsters: Resisted — expect halved damage. Avoid relying on leaf moves here."
    },
    {
      attacker: "leaf",
      defender: "electric",
      multiplier: 1,
      verdict: "Neutral damage.",
      tip: "Leaf moves against electric monsters: Neutral damage. Plan around secondary typing."
    },
    {
      attacker: "leaf",
      defender: "rock",
      multiplier: 2,
      verdict: "Super effective — double damage!",
      tip: "Leaf moves against rock monsters: Super effective — double damage! Bring a leaf attacker to rock-heavy gyms."
    },
    {
      attacker: "leaf",
      defender: "ghost",
      multiplier: 1,
      verdict: "Neutral damage.",
      tip: "Leaf moves against ghost monsters: Neutral damage. Plan around secondary typing."
    },
    {
      attacker: "leaf",
      defender: "ice",
      multiplier: 0.5,
      verdict: "Resisted — expect halved damage.",
      tip: "Leaf moves against ice monsters: Resisted — expect halved damage. Avoid relying on leaf moves here."
    },
    {
      attacker: "leaf",
      defender: "dragon",
      multiplier: 0.5,
      verdict: "Resisted — expect halved damage.",
      tip: "Leaf moves against dragon monsters: Resisted — expect halved damage. Avoid relying on leaf moves here."
    },
    {
      attacker: "electric",
      defender: "normal",
      multiplier: 1,
      verdict: "Neutral damage.",
      tip: "Electric moves against normal monsters: Neutral damage. Plan around secondary typing."
    },
    {
      attacker: "electric",
      defender: "fire",
      multiplier: 1,
      verdict: "Neutral damage.",
      tip: "Electric moves against fire monsters: Neutral damage. Plan around secondary typing."
    },
    {
      attacker: "electric",
      defender: "water",
      multiplier: 2,
      verdict: "Super effective — double damage!",
      tip: "Electric moves against water monsters: Super effective — double damage! Bring a electric attacker to water-heavy gyms."
    },
    {
      attacker: "electric",
      defender: "leaf",
      multiplier: 0.5,
      verdict: "Resisted — expect halved damage.",
      tip: "Electric moves against leaf monsters: Resisted — expect halved damage. Avoid relying on electric moves here."
    },
    {
      attacker: "electric",
      defender: "electric",
      multiplier: 0.5,
      verdict: "Resisted — expect halved damage.",
      tip: "Electric moves against electric monsters: Resisted — expect halved damage. Avoid relying on electric moves here."
    },
    {
      attacker: "electric",
      defender: "rock",
      multiplier: 0,
      verdict: "No effect — switch out or use another type.",
      tip: "Electric moves against rock monsters: No effect — switch out or use another type. Avoid relying on electric moves here."
    },
    {
      attacker: "electric",
      defender: "ghost",
      multiplier: 1,
      verdict: "Neutral damage.",
      tip: "Electric moves against ghost monsters: Neutral damage. Plan around secondary typing."
    },
    {
      attacker: "electric",
      defender: "ice",
      multiplier: 1,
      verdict: "Neutral damage.",
      tip: "Electric moves against ice monsters: Neutral damage. Plan around secondary typing."
    },
    {
      attacker: "electric",
      defender: "dragon",
      multiplier: 0.5,
      verdict: "Resisted — expect halved damage.",
      tip: "Electric moves against dragon monsters: Resisted — expect halved damage. Avoid relying on electric moves here."
    },
    {
      attacker: "rock",
      defender: "normal",
      multiplier: 1,
      verdict: "Neutral damage.",
      tip: "Rock moves against normal monsters: Neutral damage. Plan around secondary typing."
    },
    {
      attacker: "rock",
      defender: "fire",
      multiplier: 2,
      verdict: "Super effective — double damage!",
      tip: "Rock moves against fire monsters: Super effective — double damage! Bring a rock attacker to fire-heavy gyms."
    },
    {
      attacker: "rock",
      defender: "water",
      multiplier: 1,
      verdict: "Neutral damage.",
      tip: "Rock moves against water monsters: Neutral damage. Plan around secondary typing."
    },
    {
      attacker: "rock",
      defender: "leaf",
      multiplier: 1,
      verdict: "Neutral damage.",
      tip: "Rock moves against leaf monsters: Neutral damage. Plan around secondary typing."
    },
    {
      attacker: "rock",
      defender: "electric",
      multiplier: 2,
      verdict: "Super effective — double damage!",
      tip: "Rock moves against electric monsters: Super effective — double damage! Bring a rock attacker to electric-heavy gyms."
    },
    {
      attacker: "rock",
      defender: "rock",
      multiplier: 0.5,
      verdict: "Resisted — expect halved damage.",
      tip: "Rock moves against rock monsters: Resisted — expect halved damage. Avoid relying on rock moves here."
    },
    {
      attacker: "rock",
      defender: "ghost",
      multiplier: 1,
      verdict: "Neutral damage.",
      tip: "Rock moves against ghost monsters: Neutral damage. Plan around secondary typing."
    },
    {
      attacker: "rock",
      defender: "ice",
      multiplier: 2,
      verdict: "Super effective — double damage!",
      tip: "Rock moves against ice monsters: Super effective — double damage! Bring a rock attacker to ice-heavy gyms."
    },
    {
      attacker: "rock",
      defender: "dragon",
      multiplier: 1,
      verdict: "Neutral damage.",
      tip: "Rock moves against dragon monsters: Neutral damage. Plan around secondary typing."
    },
    {
      attacker: "ghost",
      defender: "normal",
      multiplier: 0,
      verdict: "No effect — switch out or use another type.",
      tip: "Ghost moves against normal monsters: No effect — switch out or use another type. Avoid relying on ghost moves here."
    },
    {
      attacker: "ghost",
      defender: "fire",
      multiplier: 1,
      verdict: "Neutral damage.",
      tip: "Ghost moves against fire monsters: Neutral damage. Plan around secondary typing."
    },
    {
      attacker: "ghost",
      defender: "water",
      multiplier: 1,
      verdict: "Neutral damage.",
      tip: "Ghost moves against water monsters: Neutral damage. Plan around secondary typing."
    },
    {
      attacker: "ghost",
      defender: "leaf",
      multiplier: 1,
      verdict: "Neutral damage.",
      tip: "Ghost moves against leaf monsters: Neutral damage. Plan around secondary typing."
    },
    {
      attacker: "ghost",
      defender: "electric",
      multiplier: 1,
      verdict: "Neutral damage.",
      tip: "Ghost moves against electric monsters: Neutral damage. Plan around secondary typing."
    },
    {
      attacker: "ghost",
      defender: "rock",
      multiplier: 1,
      verdict: "Neutral damage.",
      tip: "Ghost moves against rock monsters: Neutral damage. Plan around secondary typing."
    },
    {
      attacker: "ghost",
      defender: "ghost",
      multiplier: 2,
      verdict: "Super effective — double damage!",
      tip: "Ghost moves against ghost monsters: Super effective — double damage! Bring a ghost attacker to ghost-heavy gyms."
    },
    {
      attacker: "ghost",
      defender: "ice",
      multiplier: 1,
      verdict: "Neutral damage.",
      tip: "Ghost moves against ice monsters: Neutral damage. Plan around secondary typing."
    },
    {
      attacker: "ghost",
      defender: "dragon",
      multiplier: 1,
      verdict: "Neutral damage.",
      tip: "Ghost moves against dragon monsters: Neutral damage. Plan around secondary typing."
    },
    {
      attacker: "ice",
      defender: "normal",
      multiplier: 1,
      verdict: "Neutral damage.",
      tip: "Ice moves against normal monsters: Neutral damage. Plan around secondary typing."
    },
    {
      attacker: "ice",
      defender: "fire",
      multiplier: 0.5,
      verdict: "Resisted — expect halved damage.",
      tip: "Ice moves against fire monsters: Resisted — expect halved damage. Avoid relying on ice moves here."
    },
    {
      attacker: "ice",
      defender: "water",
      multiplier: 0.5,
      verdict: "Resisted — expect halved damage.",
      tip: "Ice moves against water monsters: Resisted — expect halved damage. Avoid relying on ice moves here."
    },
    {
      attacker: "ice",
      defender: "leaf",
      multiplier: 2,
      verdict: "Super effective — double damage!",
      tip: "Ice moves against leaf monsters: Super effective — double damage! Bring a ice attacker to leaf-heavy gyms."
    },
    {
      attacker: "ice",
      defender: "electric",
      multiplier: 1,
      verdict: "Neutral damage.",
      tip: "Ice moves against electric monsters: Neutral damage. Plan around secondary typing."
    },
    {
      attacker: "ice",
      defender: "rock",
      multiplier: 1,
      verdict: "Neutral damage.",
      tip: "Ice moves against rock monsters: Neutral damage. Plan around secondary typing."
    },
    {
      attacker: "ice",
      defender: "ghost",
      multiplier: 1,
      verdict: "Neutral damage.",
      tip: "Ice moves against ghost monsters: Neutral damage. Plan around secondary typing."
    },
    {
      attacker: "ice",
      defender: "ice",
      multiplier: 0.5,
      verdict: "Resisted — expect halved damage.",
      tip: "Ice moves against ice monsters: Resisted — expect halved damage. Avoid relying on ice moves here."
    },
    {
      attacker: "ice",
      defender: "dragon",
      multiplier: 2,
      verdict: "Super effective — double damage!",
      tip: "Ice moves against dragon monsters: Super effective — double damage! Bring a ice attacker to dragon-heavy gyms."
    },
    {
      attacker: "dragon",
      defender: "normal",
      multiplier: 1,
      verdict: "Neutral damage.",
      tip: "Dragon moves against normal monsters: Neutral damage. Plan around secondary typing."
    },
    {
      attacker: "dragon",
      defender: "fire",
      multiplier: 1,
      verdict: "Neutral damage.",
      tip: "Dragon moves against fire monsters: Neutral damage. Plan around secondary typing."
    },
    {
      attacker: "dragon",
      defender: "water",
      multiplier: 1,
      verdict: "Neutral damage.",
      tip: "Dragon moves against water monsters: Neutral damage. Plan around secondary typing."
    },
    {
      attacker: "dragon",
      defender: "leaf",
      multiplier: 1,
      verdict: "Neutral damage.",
      tip: "Dragon moves against leaf monsters: Neutral damage. Plan around secondary typing."
    },
    {
      attacker: "dragon",
      defender: "electric",
      multiplier: 1,
      verdict: "Neutral damage.",
      tip: "Dragon moves against electric monsters: Neutral damage. Plan around secondary typing."
    },
    {
      attacker: "dragon",
      defender: "rock",
      multiplier: 1,
      verdict: "Neutral damage.",
      tip: "Dragon moves against rock monsters: Neutral damage. Plan around secondary typing."
    },
    {
      attacker: "dragon",
      defender: "ghost",
      multiplier: 1,
      verdict: "Neutral damage.",
      tip: "Dragon moves against ghost monsters: Neutral damage. Plan around secondary typing."
    },
    {
      attacker: "dragon",
      defender: "ice",
      multiplier: 1,
      verdict: "Neutral damage.",
      tip: "Dragon moves against ice monsters: Neutral damage. Plan around secondary typing."
    },
    {
      attacker: "dragon",
      defender: "dragon",
      multiplier: 2,
      verdict: "Super effective — double damage!",
      tip: "Dragon moves against dragon monsters: Super effective — double damage! Bring a dragon attacker to dragon-heavy gyms."
    }
  ];
  BC.MOVE_TUTORS = [
    {
      id: "tutor-1",
      name: "Tutor Ada 1",
      map: "bosstown",
      move: 5,
      moveName: "Headlong Rush",
      moveType: "normal",
      cost: 2000,
      requiredBadges: 0,
      dialogue: ["Headlong Rush is my specialty.", "Shall we begin the lesson?"]
    },
    {
      id: "tutor-2",
      name: "Tutor Bram 1",
      map: "emberfield",
      move: 15,
      moveName: "Tumble Roll",
      moveType: "normal",
      cost: 3000,
      requiredBadges: 0,
      dialogue: [
        "I can teach Tumble Roll to a worthy monster.",
        "It costs 3000 money. The technique takes an afternoon.",
        "Come back when your bond is stronger."
      ]
    },
    {
      id: "tutor-3",
      name: "Tutor Cora 1",
      map: "whisperwood",
      move: 29,
      moveName: "Ash Cloud",
      moveType: "fire",
      cost: 4000,
      requiredBadges: 0,
      dialogue: [
        "I can teach Ash Cloud to a worthy monster.",
        "It costs 4000 money. The technique takes an afternoon.",
        "Come back when your bond is stronger."
      ]
    },
    {
      id: "tutor-4",
      name: "Tutor Dario 1",
      map: "tidepool",
      move: 39,
      moveName: "Coal Cannon",
      moveType: "fire",
      cost: 5000,
      requiredBadges: 0,
      dialogue: ["Coal Cannon is my specialty.", "Shall we begin the lesson?"]
    },
    {
      id: "tutor-5",
      name: "Tutor Elif 1",
      map: "glimmer-cave",
      move: 53,
      moveName: "Current Rush",
      moveType: "water",
      cost: 6000,
      requiredBadges: 0,
      dialogue: [
        "I can teach Current Rush to a worthy monster.",
        "It costs 6000 money. The technique takes an afternoon.",
        "Come back when your bond is stronger."
      ]
    },
    {
      id: "tutor-6",
      name: "Tutor Finn 1",
      map: "magma-peak",
      move: 63,
      moveName: "Floodgate Slam",
      moveType: "water",
      cost: 7000,
      requiredBadges: 0,
      dialogue: [
        "I can teach Floodgate Slam to a worthy monster.",
        "It costs 7000 money. The technique takes an afternoon.",
        "Come back when your bond is stronger."
      ]
    },
    {
      id: "tutor-7",
      name: "Tutor Greta 1",
      map: "mirror-lake",
      move: 77,
      moveName: "Photosynth",
      moveType: "leaf",
      cost: 2000,
      requiredBadges: 0,
      dialogue: ["Photosynth is my specialty.", "Shall we begin the lesson?"]
    },
    {
      id: "tutor-8",
      name: "Tutor Hugo 1",
      map: "frost-summit",
      move: 87,
      moveName: "Moss Blanket",
      moveType: "leaf",
      cost: 3000,
      requiredBadges: 0,
      dialogue: [
        "I can teach Moss Blanket to a worthy monster.",
        "It costs 3000 money. The technique takes an afternoon.",
        "Come back when your bond is stronger."
      ]
    },
    {
      id: "tutor-9",
      name: "Tutor Ada 2",
      map: "harbor",
      move: 101,
      moveName: "Charge Up",
      moveType: "electric",
      cost: 4000,
      requiredBadges: 0,
      dialogue: [
        "I can teach Charge Up to a worthy monster.",
        "It costs 4000 money. The technique takes an afternoon.",
        "Come back when your bond is stronger."
      ]
    },
    {
      id: "tutor-10",
      name: "Tutor Bram 2",
      map: "champion-hall",
      move: 111,
      moveName: "Lightning Rod",
      moveType: "electric",
      cost: 5000,
      requiredBadges: 0,
      dialogue: ["Lightning Rod is my specialty.", "Shall we begin the lesson?"]
    },
    {
      id: "tutor-11",
      name: "Tutor Cora 2",
      map: "bosstown",
      move: 125,
      moveName: "Quarry Slam",
      moveType: "rock",
      cost: 6000,
      requiredBadges: 0,
      dialogue: [
        "I can teach Quarry Slam to a worthy monster.",
        "It costs 6000 money. The technique takes an afternoon.",
        "Come back when your bond is stronger."
      ]
    },
    {
      id: "tutor-12",
      name: "Tutor Dario 2",
      map: "emberfield",
      move: 135,
      moveName: "Slate Shield",
      moveType: "rock",
      cost: 7000,
      requiredBadges: 0,
      dialogue: [
        "I can teach Slate Shield to a worthy monster.",
        "It costs 7000 money. The technique takes an afternoon.",
        "Come back when your bond is stronger."
      ]
    },
    {
      id: "tutor-13",
      name: "Tutor Elif 2",
      map: "whisperwood",
      move: 149,
      moveName: "Soul Drain",
      moveType: "ghost",
      cost: 2000,
      requiredBadges: 0,
      dialogue: ["Soul Drain is my specialty.", "Shall we begin the lesson?"]
    },
    {
      id: "tutor-14",
      name: "Tutor Finn 2",
      map: "tidepool",
      move: 159,
      moveName: "Hex Sigil",
      moveType: "ghost",
      cost: 3000,
      requiredBadges: 0,
      dialogue: [
        "I can teach Hex Sigil to a worthy monster.",
        "It costs 3000 money. The technique takes an afternoon.",
        "Come back when your bond is stronger."
      ]
    },
    {
      id: "tutor-15",
      name: "Tutor Greta 2",
      map: "glimmer-cave",
      move: 173,
      moveName: "Freeze Mist",
      moveType: "ice",
      cost: 4000,
      requiredBadges: 0,
      dialogue: [
        "I can teach Freeze Mist to a worthy monster.",
        "It costs 4000 money. The technique takes an afternoon.",
        "Come back when your bond is stronger."
      ]
    },
    {
      id: "tutor-16",
      name: "Tutor Hugo 2",
      map: "magma-peak",
      move: 183,
      moveName: "Winter Waltz",
      moveType: "ice",
      cost: 5000,
      requiredBadges: 0,
      dialogue: ["Winter Waltz is my specialty.", "Shall we begin the lesson?"]
    },
    {
      id: "tutor-17",
      name: "Tutor Ada 3",
      map: "mirror-lake",
      move: 197,
      moveName: "Ancient Roar",
      moveType: "dragon",
      cost: 6000,
      requiredBadges: 1,
      dialogue: [
        "I can teach Ancient Roar to a worthy monster.",
        "It costs 6000 money. The technique takes an afternoon.",
        "Come back when your bond is stronger."
      ]
    },
    {
      id: "tutor-18",
      name: "Tutor Bram 3",
      map: "frost-summit",
      move: 207,
      moveName: "Dragon Meteor",
      moveType: "dragon",
      cost: 7000,
      requiredBadges: 1,
      dialogue: [
        "I can teach Dragon Meteor to a worthy monster.",
        "It costs 7000 money. The technique takes an afternoon.",
        "Come back when your bond is stronger."
      ]
    },
    {
      id: "tutor-19",
      name: "Tutor Cora 3",
      map: "harbor",
      move: 5,
      moveName: "Headlong Rush",
      moveType: "normal",
      cost: 2000,
      requiredBadges: 1,
      dialogue: ["Headlong Rush is my specialty.", "Shall we begin the lesson?"]
    },
    {
      id: "tutor-20",
      name: "Tutor Dario 3",
      map: "champion-hall",
      move: 15,
      moveName: "Tumble Roll",
      moveType: "normal",
      cost: 3000,
      requiredBadges: 1,
      dialogue: [
        "I can teach Tumble Roll to a worthy monster.",
        "It costs 3000 money. The technique takes an afternoon.",
        "Come back when your bond is stronger."
      ]
    },
    {
      id: "tutor-21",
      name: "Tutor Elif 3",
      map: "bosstown",
      move: 29,
      moveName: "Ash Cloud",
      moveType: "fire",
      cost: 4000,
      requiredBadges: 1,
      dialogue: [
        "I can teach Ash Cloud to a worthy monster.",
        "It costs 4000 money. The technique takes an afternoon.",
        "Come back when your bond is stronger."
      ]
    },
    {
      id: "tutor-22",
      name: "Tutor Finn 3",
      map: "emberfield",
      move: 39,
      moveName: "Coal Cannon",
      moveType: "fire",
      cost: 5000,
      requiredBadges: 1,
      dialogue: ["Coal Cannon is my specialty.", "Shall we begin the lesson?"]
    },
    {
      id: "tutor-23",
      name: "Tutor Greta 3",
      map: "whisperwood",
      move: 53,
      moveName: "Current Rush",
      moveType: "water",
      cost: 6000,
      requiredBadges: 1,
      dialogue: [
        "I can teach Current Rush to a worthy monster.",
        "It costs 6000 money. The technique takes an afternoon.",
        "Come back when your bond is stronger."
      ]
    },
    {
      id: "tutor-24",
      name: "Tutor Hugo 3",
      map: "tidepool",
      move: 63,
      moveName: "Floodgate Slam",
      moveType: "water",
      cost: 7000,
      requiredBadges: 1,
      dialogue: [
        "I can teach Floodgate Slam to a worthy monster.",
        "It costs 7000 money. The technique takes an afternoon.",
        "Come back when your bond is stronger."
      ]
    },
    {
      id: "tutor-25",
      name: "Tutor Ada 4",
      map: "glimmer-cave",
      move: 77,
      moveName: "Photosynth",
      moveType: "leaf",
      cost: 2000,
      requiredBadges: 1,
      dialogue: ["Photosynth is my specialty.", "Shall we begin the lesson?"]
    },
    {
      id: "tutor-26",
      name: "Tutor Bram 4",
      map: "magma-peak",
      move: 87,
      moveName: "Moss Blanket",
      moveType: "leaf",
      cost: 3000,
      requiredBadges: 1,
      dialogue: [
        "I can teach Moss Blanket to a worthy monster.",
        "It costs 3000 money. The technique takes an afternoon.",
        "Come back when your bond is stronger."
      ]
    },
    {
      id: "tutor-27",
      name: "Tutor Cora 4",
      map: "mirror-lake",
      move: 101,
      moveName: "Charge Up",
      moveType: "electric",
      cost: 4000,
      requiredBadges: 1,
      dialogue: [
        "I can teach Charge Up to a worthy monster.",
        "It costs 4000 money. The technique takes an afternoon.",
        "Come back when your bond is stronger."
      ]
    },
    {
      id: "tutor-28",
      name: "Tutor Dario 4",
      map: "frost-summit",
      move: 111,
      moveName: "Lightning Rod",
      moveType: "electric",
      cost: 5000,
      requiredBadges: 1,
      dialogue: ["Lightning Rod is my specialty.", "Shall we begin the lesson?"]
    },
    {
      id: "tutor-29",
      name: "Tutor Elif 4",
      map: "harbor",
      move: 125,
      moveName: "Quarry Slam",
      moveType: "rock",
      cost: 6000,
      requiredBadges: 1,
      dialogue: [
        "I can teach Quarry Slam to a worthy monster.",
        "It costs 6000 money. The technique takes an afternoon.",
        "Come back when your bond is stronger."
      ]
    },
    {
      id: "tutor-30",
      name: "Tutor Finn 4",
      map: "champion-hall",
      move: 135,
      moveName: "Slate Shield",
      moveType: "rock",
      cost: 7000,
      requiredBadges: 1,
      dialogue: [
        "I can teach Slate Shield to a worthy monster.",
        "It costs 7000 money. The technique takes an afternoon.",
        "Come back when your bond is stronger."
      ]
    },
    {
      id: "tutor-31",
      name: "Tutor Greta 4",
      map: "bosstown",
      move: 149,
      moveName: "Soul Drain",
      moveType: "ghost",
      cost: 2000,
      requiredBadges: 1,
      dialogue: ["Soul Drain is my specialty.", "Shall we begin the lesson?"]
    },
    {
      id: "tutor-32",
      name: "Tutor Hugo 4",
      map: "emberfield",
      move: 159,
      moveName: "Hex Sigil",
      moveType: "ghost",
      cost: 3000,
      requiredBadges: 1,
      dialogue: [
        "I can teach Hex Sigil to a worthy monster.",
        "It costs 3000 money. The technique takes an afternoon.",
        "Come back when your bond is stronger."
      ]
    },
    {
      id: "tutor-33",
      name: "Tutor Ada 5",
      map: "whisperwood",
      move: 173,
      moveName: "Freeze Mist",
      moveType: "ice",
      cost: 4000,
      requiredBadges: 2,
      dialogue: [
        "I can teach Freeze Mist to a worthy monster.",
        "It costs 4000 money. The technique takes an afternoon.",
        "Come back when your bond is stronger."
      ]
    },
    {
      id: "tutor-34",
      name: "Tutor Bram 5",
      map: "tidepool",
      move: 183,
      moveName: "Winter Waltz",
      moveType: "ice",
      cost: 5000,
      requiredBadges: 2,
      dialogue: ["Winter Waltz is my specialty.", "Shall we begin the lesson?"]
    },
    {
      id: "tutor-35",
      name: "Tutor Cora 5",
      map: "glimmer-cave",
      move: 197,
      moveName: "Ancient Roar",
      moveType: "dragon",
      cost: 6000,
      requiredBadges: 2,
      dialogue: [
        "I can teach Ancient Roar to a worthy monster.",
        "It costs 6000 money. The technique takes an afternoon.",
        "Come back when your bond is stronger."
      ]
    },
    {
      id: "tutor-36",
      name: "Tutor Dario 5",
      map: "magma-peak",
      move: 207,
      moveName: "Dragon Meteor",
      moveType: "dragon",
      cost: 7000,
      requiredBadges: 2,
      dialogue: [
        "I can teach Dragon Meteor to a worthy monster.",
        "It costs 7000 money. The technique takes an afternoon.",
        "Come back when your bond is stronger."
      ]
    },
    {
      id: "tutor-37",
      name: "Tutor Elif 5",
      map: "mirror-lake",
      move: 5,
      moveName: "Headlong Rush",
      moveType: "normal",
      cost: 2000,
      requiredBadges: 2,
      dialogue: ["Headlong Rush is my specialty.", "Shall we begin the lesson?"]
    },
    {
      id: "tutor-38",
      name: "Tutor Finn 5",
      map: "frost-summit",
      move: 15,
      moveName: "Tumble Roll",
      moveType: "normal",
      cost: 3000,
      requiredBadges: 2,
      dialogue: [
        "I can teach Tumble Roll to a worthy monster.",
        "It costs 3000 money. The technique takes an afternoon.",
        "Come back when your bond is stronger."
      ]
    },
    {
      id: "tutor-39",
      name: "Tutor Greta 5",
      map: "harbor",
      move: 29,
      moveName: "Ash Cloud",
      moveType: "fire",
      cost: 4000,
      requiredBadges: 2,
      dialogue: [
        "I can teach Ash Cloud to a worthy monster.",
        "It costs 4000 money. The technique takes an afternoon.",
        "Come back when your bond is stronger."
      ]
    },
    {
      id: "tutor-40",
      name: "Tutor Hugo 5",
      map: "champion-hall",
      move: 39,
      moveName: "Coal Cannon",
      moveType: "fire",
      cost: 5000,
      requiredBadges: 2,
      dialogue: ["Coal Cannon is my specialty.", "Shall we begin the lesson?"]
    },
    {
      id: "tutor-41",
      name: "Tutor Ada 6",
      map: "bosstown",
      move: 53,
      moveName: "Current Rush",
      moveType: "water",
      cost: 6000,
      requiredBadges: 2,
      dialogue: [
        "I can teach Current Rush to a worthy monster.",
        "It costs 6000 money. The technique takes an afternoon.",
        "Come back when your bond is stronger."
      ]
    },
    {
      id: "tutor-42",
      name: "Tutor Bram 6",
      map: "emberfield",
      move: 63,
      moveName: "Floodgate Slam",
      moveType: "water",
      cost: 7000,
      requiredBadges: 2,
      dialogue: [
        "I can teach Floodgate Slam to a worthy monster.",
        "It costs 7000 money. The technique takes an afternoon.",
        "Come back when your bond is stronger."
      ]
    },
    {
      id: "tutor-43",
      name: "Tutor Cora 6",
      map: "whisperwood",
      move: 77,
      moveName: "Photosynth",
      moveType: "leaf",
      cost: 2000,
      requiredBadges: 2,
      dialogue: ["Photosynth is my specialty.", "Shall we begin the lesson?"]
    },
    {
      id: "tutor-44",
      name: "Tutor Dario 6",
      map: "tidepool",
      move: 87,
      moveName: "Moss Blanket",
      moveType: "leaf",
      cost: 3000,
      requiredBadges: 2,
      dialogue: [
        "I can teach Moss Blanket to a worthy monster.",
        "It costs 3000 money. The technique takes an afternoon.",
        "Come back when your bond is stronger."
      ]
    },
    {
      id: "tutor-45",
      name: "Tutor Elif 6",
      map: "glimmer-cave",
      move: 101,
      moveName: "Charge Up",
      moveType: "electric",
      cost: 4000,
      requiredBadges: 2,
      dialogue: [
        "I can teach Charge Up to a worthy monster.",
        "It costs 4000 money. The technique takes an afternoon.",
        "Come back when your bond is stronger."
      ]
    },
    {
      id: "tutor-46",
      name: "Tutor Finn 6",
      map: "magma-peak",
      move: 111,
      moveName: "Lightning Rod",
      moveType: "electric",
      cost: 5000,
      requiredBadges: 2,
      dialogue: ["Lightning Rod is my specialty.", "Shall we begin the lesson?"]
    },
    {
      id: "tutor-47",
      name: "Tutor Greta 6",
      map: "mirror-lake",
      move: 125,
      moveName: "Quarry Slam",
      moveType: "rock",
      cost: 6000,
      requiredBadges: 2,
      dialogue: [
        "I can teach Quarry Slam to a worthy monster.",
        "It costs 6000 money. The technique takes an afternoon.",
        "Come back when your bond is stronger."
      ]
    },
    {
      id: "tutor-48",
      name: "Tutor Hugo 6",
      map: "frost-summit",
      move: 135,
      moveName: "Slate Shield",
      moveType: "rock",
      cost: 7000,
      requiredBadges: 2,
      dialogue: [
        "I can teach Slate Shield to a worthy monster.",
        "It costs 7000 money. The technique takes an afternoon.",
        "Come back when your bond is stronger."
      ]
    },
    {
      id: "tutor-49",
      name: "Tutor Ada 7",
      map: "harbor",
      move: 149,
      moveName: "Soul Drain",
      moveType: "ghost",
      cost: 2000,
      requiredBadges: 3,
      dialogue: ["Soul Drain is my specialty.", "Shall we begin the lesson?"]
    },
    {
      id: "tutor-50",
      name: "Tutor Bram 7",
      map: "champion-hall",
      move: 159,
      moveName: "Hex Sigil",
      moveType: "ghost",
      cost: 3000,
      requiredBadges: 3,
      dialogue: [
        "I can teach Hex Sigil to a worthy monster.",
        "It costs 3000 money. The technique takes an afternoon.",
        "Come back when your bond is stronger."
      ]
    },
    {
      id: "tutor-51",
      name: "Tutor Cora 7",
      map: "bosstown",
      move: 173,
      moveName: "Freeze Mist",
      moveType: "ice",
      cost: 4000,
      requiredBadges: 3,
      dialogue: [
        "I can teach Freeze Mist to a worthy monster.",
        "It costs 4000 money. The technique takes an afternoon.",
        "Come back when your bond is stronger."
      ]
    },
    {
      id: "tutor-52",
      name: "Tutor Dario 7",
      map: "emberfield",
      move: 183,
      moveName: "Winter Waltz",
      moveType: "ice",
      cost: 5000,
      requiredBadges: 3,
      dialogue: ["Winter Waltz is my specialty.", "Shall we begin the lesson?"]
    },
    {
      id: "tutor-53",
      name: "Tutor Elif 7",
      map: "whisperwood",
      move: 197,
      moveName: "Ancient Roar",
      moveType: "dragon",
      cost: 6000,
      requiredBadges: 3,
      dialogue: [
        "I can teach Ancient Roar to a worthy monster.",
        "It costs 6000 money. The technique takes an afternoon.",
        "Come back when your bond is stronger."
      ]
    },
    {
      id: "tutor-54",
      name: "Tutor Finn 7",
      map: "tidepool",
      move: 207,
      moveName: "Dragon Meteor",
      moveType: "dragon",
      cost: 7000,
      requiredBadges: 3,
      dialogue: [
        "I can teach Dragon Meteor to a worthy monster.",
        "It costs 7000 money. The technique takes an afternoon.",
        "Come back when your bond is stronger."
      ]
    },
    {
      id: "tutor-55",
      name: "Tutor Greta 7",
      map: "glimmer-cave",
      move: 5,
      moveName: "Headlong Rush",
      moveType: "normal",
      cost: 2000,
      requiredBadges: 3,
      dialogue: ["Headlong Rush is my specialty.", "Shall we begin the lesson?"]
    },
    {
      id: "tutor-56",
      name: "Tutor Hugo 7",
      map: "magma-peak",
      move: 15,
      moveName: "Tumble Roll",
      moveType: "normal",
      cost: 3000,
      requiredBadges: 3,
      dialogue: [
        "I can teach Tumble Roll to a worthy monster.",
        "It costs 3000 money. The technique takes an afternoon.",
        "Come back when your bond is stronger."
      ]
    },
    {
      id: "tutor-57",
      name: "Tutor Ada 8",
      map: "mirror-lake",
      move: 29,
      moveName: "Ash Cloud",
      moveType: "fire",
      cost: 4000,
      requiredBadges: 3,
      dialogue: [
        "I can teach Ash Cloud to a worthy monster.",
        "It costs 4000 money. The technique takes an afternoon.",
        "Come back when your bond is stronger."
      ]
    },
    {
      id: "tutor-58",
      name: "Tutor Bram 8",
      map: "frost-summit",
      move: 39,
      moveName: "Coal Cannon",
      moveType: "fire",
      cost: 5000,
      requiredBadges: 3,
      dialogue: ["Coal Cannon is my specialty.", "Shall we begin the lesson?"]
    },
    {
      id: "tutor-59",
      name: "Tutor Cora 8",
      map: "harbor",
      move: 53,
      moveName: "Current Rush",
      moveType: "water",
      cost: 6000,
      requiredBadges: 3,
      dialogue: [
        "I can teach Current Rush to a worthy monster.",
        "It costs 6000 money. The technique takes an afternoon.",
        "Come back when your bond is stronger."
      ]
    },
    {
      id: "tutor-60",
      name: "Tutor Dario 8",
      map: "champion-hall",
      move: 63,
      moveName: "Floodgate Slam",
      moveType: "water",
      cost: 7000,
      requiredBadges: 3,
      dialogue: [
        "I can teach Floodgate Slam to a worthy monster.",
        "It costs 7000 money. The technique takes an afternoon.",
        "Come back when your bond is stronger."
      ]
    }
  ];
  BC.BREEDING = [
    {
      chain: 1,
      species: 1,
      speciesName: "Cindkit",
      eggGroups: ["field", "monster"],
      hatchSteps: 2560,
      genderRatio: 0.5,
      eggMoves: [
        {
          move: 1,
          moveName: "Quick Jab",
          type: "normal"
        },
        {
          move: 12,
          moveName: "Boomerang Toss",
          type: "normal"
        },
        {
          move: 23,
          moveName: "Mirror Pose",
          type: "normal"
        },
        {
          move: 34,
          moveName: "Inferno Spiral",
          type: "fire"
        }
      ],
      notes: "Cindkit eggs hatch after about 2560 steps. Parents in the field/monster groups pass down egg moves."
    },
    {
      chain: 2,
      species: 4,
      speciesName: "Embralet",
      eggGroups: ["water", "dragon"],
      hatchSteps: 2640,
      genderRatio: 0.5,
      eggMoves: [
        {
          move: 6,
          moveName: "Guard Stance",
          type: "normal"
        },
        {
          move: 17,
          moveName: "Whistle Blast",
          type: "normal"
        },
        {
          move: 28,
          moveName: "Flame Waltz",
          type: "fire"
        },
        {
          move: 39,
          moveName: "Coal Cannon",
          type: "fire"
        }
      ],
      notes: "Embralet eggs hatch after about 2640 steps. Parents in the water/dragon groups pass down egg moves."
    },
    {
      chain: 3,
      species: 7,
      speciesName: "Pyrrix",
      eggGroups: ["grass", "fairy"],
      hatchSteps: 2720,
      genderRatio: 0.875,
      eggMoves: [
        {
          move: 11,
          moveName: "Trip Wire",
          type: "normal"
        },
        {
          move: 22,
          moveName: "Sturdy Shove",
          type: "normal"
        },
        {
          move: 33,
          moveName: "Charcoal Toss",
          type: "fire"
        },
        {
          move: 44,
          moveName: "Blast Furnace",
          type: "fire"
        }
      ],
      notes: "Pyrrix eggs hatch after about 2720 steps. Parents in the grass/fairy groups pass down egg moves."
    },
    {
      chain: 4,
      species: 10,
      speciesName: "Flarin",
      eggGroups: ["mineral", "amorphous"],
      hatchSteps: 2800,
      genderRatio: 0.25,
      eggMoves: [
        {
          move: 16,
          moveName: "Shoulder Check",
          type: "normal"
        },
        {
          move: 27,
          moveName: "Magma Surge",
          type: "fire"
        },
        {
          move: 38,
          moveName: "Heat Mirage",
          type: "fire"
        },
        {
          move: 49,
          moveName: "Bubble Jet",
          type: "water"
        }
      ],
      notes: "Flarin eggs hatch after about 2800 steps. Parents in the mineral/amorphous groups pass down egg moves."
    },
    {
      chain: 5,
      species: 13,
      speciesName: "Bubblet",
      eggGroups: ["flying", "field"],
      hatchSteps: 2880,
      genderRatio: 0.0,
      eggMoves: [
        {
          move: 21,
          moveName: "Picnic Toss",
          type: "normal"
        },
        {
          move: 32,
          moveName: "Solar Flarelet",
          type: "fire"
        },
        {
          move: 43,
          moveName: "Spark Shower",
          type: "fire"
        },
        {
          move: 54,
          moveName: "Rain Dancelet",
          type: "water"
        }
      ],
      notes: "Bubblet eggs hatch after about 2880 steps. Parents in the flying/field groups pass down egg moves."
    },
    {
      chain: 6,
      species: 16,
      speciesName: "Tidepin",
      eggGroups: ["field", "monster"],
      hatchSteps: 2960,
      genderRatio: 0.5,
      eggMoves: [
        {
          move: 26,
          moveName: "Ember Spray",
          type: "fire"
        },
        {
          move: 37,
          moveName: "Pyre Dance",
          type: "fire"
        },
        {
          move: 48,
          moveName: "Core Eruption",
          type: "fire"
        },
        {
          move: 59,
          moveName: "Geyser Burst",
          type: "water"
        }
      ],
      notes: "Tidepin eggs hatch after about 2960 steps. Parents in the field/monster groups pass down egg moves."
    },
    {
      chain: 7,
      species: 19,
      speciesName: "Coralbud",
      eggGroups: ["water", "dragon"],
      hatchSteps: 3040,
      genderRatio: 0.5,
      eggMoves: [
        {
          move: 31,
          moveName: "Blaze Horn",
          type: "fire"
        },
        {
          move: 42,
          moveName: "Furnace Breath",
          type: "fire"
        },
        {
          move: 53,
          moveName: "Current Rush",
          type: "water"
        },
        {
          move: 64,
          moveName: "Pearl Cannon",
          type: "water"
        }
      ],
      notes: "Coralbud eggs hatch after about 3040 steps. Parents in the water/dragon groups pass down egg moves."
    },
    {
      chain: 8,
      species: 22,
      speciesName: "Mistie",
      eggGroups: ["grass", "fairy"],
      hatchSteps: 3120,
      genderRatio: 0.875,
      eggMoves: [
        {
          move: 36,
          moveName: "Scorch Mark",
          type: "fire"
        },
        {
          move: 47,
          moveName: "Phoenix Plume",
          type: "fire"
        },
        {
          move: 58,
          moveName: "Droplet Barrage",
          type: "water"
        },
        {
          move: 69,
          moveName: "Lagoon Lullaby",
          type: "water"
        }
      ],
      notes: "Mistie eggs hatch after about 3120 steps. Parents in the grass/fairy groups pass down egg moves."
    },
    {
      chain: 9,
      species: 25,
      speciesName: "Sprout",
      eggGroups: ["mineral", "amorphous"],
      hatchSteps: 3200,
      genderRatio: 0.25,
      eggMoves: [
        {
          move: 41,
          moveName: "Soot Veil",
          type: "fire"
        },
        {
          move: 52,
          moveName: "Mist Veil",
          type: "water"
        },
        {
          move: 63,
          moveName: "Floodgate Slam",
          type: "water"
        },
        {
          move: 74,
          moveName: "Leaf Bladelet",
          type: "leaf"
        }
      ],
      notes: "Sprout eggs hatch after about 3200 steps. Parents in the mineral/amorphous groups pass down egg moves."
    },
    {
      chain: 10,
      species: 28,
      speciesName: "Bramble",
      eggGroups: ["flying", "field"],
      hatchSteps: 3280,
      genderRatio: 0.0,
      eggMoves: [
        {
          move: 46,
          moveName: "Cinder Rain",
          type: "fire"
        },
        {
          move: 57,
          moveName: "Surf Rider",
          type: "water"
        },
        {
          move: 68,
          moveName: "Hydro Spiral",
          type: "water"
        },
        {
          move: 79,
          moveName: "Petal Cyclone",
          type: "leaf"
        }
      ],
      notes: "Bramble eggs hatch after about 3280 steps. Parents in the flying/field groups pass down egg moves."
    },
    {
      chain: 11,
      species: 31,
      speciesName: "Fernshade",
      eggGroups: ["field", "monster"],
      hatchSteps: 3360,
      genderRatio: 0.5,
      eggMoves: [
        {
          move: 51,
          moveName: "Whirlpool Spin",
          type: "water"
        },
        {
          move: 62,
          moveName: "Aqua Ribbon",
          type: "water"
        },
        {
          move: 73,
          moveName: "Vine Snap",
          type: "leaf"
        },
        {
          move: 84,
          moveName: "Pollen Burst",
          type: "leaf"
        }
      ],
      notes: "Fernshade eggs hatch after about 3360 steps. Parents in the field/monster groups pass down egg moves."
    },
    {
      chain: 12,
      species: 34,
      speciesName: "Pollin",
      eggGroups: ["water", "dragon"],
      hatchSteps: 3440,
      genderRatio: 0.5,
      eggMoves: [
        {
          move: 56,
          moveName: "Deep Pressure",
          type: "water"
        },
        {
          move: 67,
          moveName: "Cascade Fall",
          type: "water"
        },
        {
          move: 78,
          moveName: "Thorn Barrage",
          type: "leaf"
        },
        {
          move: 89,
          moveName: "Ivy Bind",
          type: "leaf"
        }
      ],
      notes: "Pollin eggs hatch after about 3440 steps. Parents in the water/dragon groups pass down egg moves."
    },
    {
      chain: 13,
      species: 37,
      speciesName: "Voltpup",
      eggGroups: ["grass", "fairy"],
      hatchSteps: 3520,
      genderRatio: 0.875,
      eggMoves: [
        {
          move: 61,
          moveName: "Brine Splash",
          type: "water"
        },
        {
          move: 72,
          moveName: "Leviathan Call",
          type: "water"
        },
        {
          move: 83,
          moveName: "Bramble Wall",
          type: "leaf"
        },
        {
          move: 94,
          moveName: "Chlorophyll Rush",
          type: "leaf"
        }
      ],
      notes: "Voltpup eggs hatch after about 3520 steps. Parents in the grass/fairy groups pass down egg moves."
    },
    {
      chain: 14,
      species: 40,
      speciesName: "Amplet",
      eggGroups: ["mineral", "amorphous"],
      hatchSteps: 3600,
      genderRatio: 0.25,
      eggMoves: [
        {
          move: 66,
          moveName: "Undertow Pull",
          type: "water"
        },
        {
          move: 77,
          moveName: "Photosynth",
          type: "leaf"
        },
        {
          move: 88,
          moveName: "Verdant Surge",
          type: "leaf"
        },
        {
          move: 99,
          moveName: "Volt Tackleline",
          type: "electric"
        }
      ],
      notes: "Amplet eggs hatch after about 3600 steps. Parents in the mineral/amorphous groups pass down egg moves."
    },
    {
      chain: 15,
      species: 43,
      speciesName: "Galvin",
      eggGroups: ["flying", "field"],
      hatchSteps: 3680,
      genderRatio: 0.0,
      eggMoves: [
        {
          move: 71,
          moveName: "Abyssal Jet",
          type: "water"
        },
        {
          move: 82,
          moveName: "Seed Cannon",
          type: "leaf"
        },
        {
          move: 93,
          moveName: "Jungle Drum",
          type: "leaf"
        },
        {
          move: 104,
          moveName: "Circuit Breaker",
          type: "electric"
        }
      ],
      notes: "Galvin eggs hatch after about 3680 steps. Parents in the flying/field groups pass down egg moves."
    },
    {
      chain: 16,
      species: 46,
      speciesName: "Static",
      eggGroups: ["field", "monster"],
      hatchSteps: 3760,
      genderRatio: 0.5,
      eggMoves: [
        {
          move: 76,
          moveName: "Root Snare",
          type: "leaf"
        },
        {
          move: 87,
          moveName: "Moss Blanket",
          type: "leaf"
        },
        {
          move: 98,
          moveName: "Static Field",
          type: "electric"
        },
        {
          move: 109,
          moveName: "Plasma Orb",
          type: "electric"
        }
      ],
      notes: "Static eggs hatch after about 3760 steps. Parents in the field/monster groups pass down egg moves."
    },
    {
      chain: 17,
      species: 49,
      speciesName: "Pebble",
      eggGroups: ["water", "dragon"],
      hatchSteps: 3840,
      genderRatio: 0.5,
      eggMoves: [
        {
          move: 81,
          moveName: "Forest Murmur",
          type: "leaf"
        },
        {
          move: 92,
          moveName: "Herb Remedy",
          type: "leaf"
        },
        {
          move: 103,
          moveName: "Magnet Pull",
          type: "electric"
        },
        {
          move: 114,
          moveName: "Electron Dance",
          type: "electric"
        }
      ],
      notes: "Pebble eggs hatch after about 3840 steps. Parents in the water/dragon groups pass down egg moves."
    },
    {
      chain: 18,
      species: 52,
      speciesName: "Granit",
      eggGroups: ["grass", "fairy"],
      hatchSteps: 3920,
      genderRatio: 0.875,
      eggMoves: [
        {
          move: 86,
          moveName: "Acorn Bomb",
          type: "leaf"
        },
        {
          move: 97,
          moveName: "Spark Nip",
          type: "electric"
        },
        {
          move: 108,
          moveName: "Short Circuit",
          type: "electric"
        },
        {
          move: 119,
          moveName: "Aurora Current",
          type: "electric"
        }
      ],
      notes: "Granit eggs hatch after about 3920 steps. Parents in the grass/fairy groups pass down egg moves."
    },
    {
      chain: 19,
      species: 55,
      speciesName: "Sander",
      eggGroups: ["mineral", "amorphous"],
      hatchSteps: 4000,
      genderRatio: 0.25,
      eggMoves: [
        {
          move: 91,
          moveName: "Timber Fall",
          type: "leaf"
        },
        {
          move: 102,
          moveName: "Thunderclap",
          type: "electric"
        },
        {
          move: 113,
          moveName: "Storm Cell",
          type: "electric"
        },
        {
          move: 124,
          moveName: "Sand Veil",
          type: "rock"
        }
      ],
      notes: "Sander eggs hatch after about 4000 steps. Parents in the mineral/amorphous groups pass down egg moves."
    },
    {
      chain: 20,
      species: 58,
      speciesName: "Crystal",
      eggGroups: ["flying", "field"],
      hatchSteps: 4080,
      genderRatio: 0.0,
      eggMoves: [
        {
          move: 96,
          moveName: "World Tree Slam",
          type: "leaf"
        },
        {
          move: 107,
          moveName: "Galvanic Kick",
          type: "electric"
        },
        {
          move: 118,
          moveName: "Gigavolt Arc",
          type: "electric"
        },
        {
          move: 129,
          moveName: "Fossil Strike",
          type: "rock"
        }
      ],
      notes: "Crystal eggs hatch after about 4080 steps. Parents in the flying/field groups pass down egg moves."
    },
    {
      chain: 21,
      species: 61,
      speciesName: "Glimmer",
      eggGroups: ["field", "monster"],
      hatchSteps: 4160,
      genderRatio: 0.5,
      eggMoves: [
        {
          move: 101,
          moveName: "Charge Up",
          type: "electric"
        },
        {
          move: 112,
          moveName: "Tesla Coil",
          type: "electric"
        },
        {
          move: 123,
          moveName: "Boulder Roll",
          type: "rock"
        },
        {
          move: 134,
          moveName: "Gem Cannon",
          type: "rock"
        }
      ],
      notes: "Glimmer eggs hatch after about 4160 steps. Parents in the field/monster groups pass down egg moves."
    },
    {
      chain: 22,
      species: 64,
      speciesName: "Umbral",
      eggGroups: ["water", "dragon"],
      hatchSteps: 4240,
      genderRatio: 0.5,
      eggMoves: [
        {
          move: 106,
          moveName: "Battery Drain",
          type: "electric"
        },
        {
          move: 117,
          moveName: "Thunderhead",
          type: "electric"
        },
        {
          move: 128,
          moveName: "Granite Guard",
          type: "rock"
        },
        {
          move: 139,
          moveName: "Basalt Column",
          type: "rock"
        }
      ],
      notes: "Umbral eggs hatch after about 4240 steps. Parents in the water/dragon groups pass down egg moves."
    },
    {
      chain: 23,
      species: 67,
      speciesName: "Hollow",
      eggGroups: ["grass", "fairy"],
      hatchSteps: 4320,
      genderRatio: 0.875,
      eggMoves: [
        {
          move: 111,
          moveName: "Lightning Rod",
          type: "electric"
        },
        {
          move: 122,
          moveName: "Stone Edgelet",
          type: "rock"
        },
        {
          move: 133,
          moveName: "Mountain Press",
          type: "rock"
        },
        {
          move: 144,
          moveName: "Asteroid Fall",
          type: "rock"
        }
      ],
      notes: "Hollow eggs hatch after about 4320 steps. Parents in the grass/fairy groups pass down egg moves."
    },
    {
      chain: 24,
      species: 70,
      speciesName: "Wraithlet",
      eggGroups: ["mineral", "amorphous"],
      hatchSteps: 4400,
      genderRatio: 0.25,
      eggMoves: [
        {
          move: 116,
          moveName: "Capacitor Burst",
          type: "electric"
        },
        {
          move: 127,
          moveName: "Landslide Rush",
          type: "rock"
        },
        {
          move: 138,
          moveName: "Canyon Echo",
          type: "rock"
        },
        {
          move: 149,
          moveName: "Soul Drain",
          type: "ghost"
        }
      ],
      notes: "Wraithlet eggs hatch after about 4400 steps. Parents in the mineral/amorphous groups pass down egg moves."
    },
    {
      chain: 25,
      species: 73,
      speciesName: "Frost",
      eggGroups: ["flying", "field"],
      hatchSteps: 4480,
      genderRatio: 0.0,
      eggMoves: [
        {
          move: 121,
          moveName: "Pebble Toss",
          type: "rock"
        },
        {
          move: 132,
          moveName: "Dust Devil",
          type: "rock"
        },
        {
          move: 143,
          moveName: "Monolith Slam",
          type: "rock"
        },
        {
          move: 154,
          moveName: "Haunted Echo",
          type: "ghost"
        }
      ],
      notes: "Frost eggs hatch after about 4480 steps. Parents in the flying/field groups pass down egg moves."
    },
    {
      chain: 26,
      species: 76,
      speciesName: "Glacier",
      eggGroups: ["field", "monster"],
      hatchSteps: 4560,
      genderRatio: 0.5,
      eggMoves: [
        {
          move: 126,
          moveName: "Crystal Shard",
          type: "rock"
        },
        {
          move: 137,
          moveName: "Meteor Pebble",
          type: "rock"
        },
        {
          move: 148,
          moveName: "Nightmare Drift",
          type: "ghost"
        },
        {
          move: 159,
          moveName: "Hex Sigil",
          type: "ghost"
        }
      ],
      notes: "Glacier eggs hatch after about 4560 steps. Parents in the field/monster groups pass down egg moves."
    },
    {
      chain: 27,
      species: 79,
      speciesName: "Hailin",
      eggGroups: ["water", "dragon"],
      hatchSteps: 4640,
      genderRatio: 0.5,
      eggMoves: [
        {
          move: 131,
          moveName: "Obsidian Blade",
          type: "rock"
        },
        {
          move: 142,
          moveName: "Continental Drift",
          type: "rock"
        },
        {
          move: 153,
          moveName: "Ectoplasm Blob",
          type: "ghost"
        },
        {
          move: 164,
          moveName: "Astral Projection",
          type: "ghost"
        }
      ],
      notes: "Hailin eggs hatch after about 4640 steps. Parents in the water/dragon groups pass down egg moves."
    },
    {
      chain: 28,
      species: 82,
      speciesName: "Aurora",
      eggGroups: ["grass", "fairy"],
      hatchSteps: 4720,
      genderRatio: 0.875,
      eggMoves: [
        {
          move: 136,
          moveName: "Tectonic Shift",
          type: "rock"
        },
        {
          move: 147,
          moveName: "Curse Mark",
          type: "ghost"
        },
        {
          move: 158,
          moveName: "Spirit Lantern",
          type: "ghost"
        },
        {
          move: 169,
          moveName: "Frost Nip",
          type: "ice"
        }
      ],
      notes: "Aurora eggs hatch after about 4720 steps. Parents in the grass/fairy groups pass down egg moves."
    },
    {
      chain: 29,
      species: 85,
      speciesName: "Draklet",
      eggGroups: ["mineral", "amorphous"],
      hatchSteps: 4800,
      genderRatio: 0.25,
      eggMoves: [
        {
          move: 141,
          moveName: "Ancient Rune",
          type: "rock"
        },
        {
          move: 152,
          moveName: "Shadow Sneakline",
          type: "ghost"
        },
        {
          move: 163,
          moveName: "Mirror Curse",
          type: "ghost"
        },
        {
          move: 174,
          moveName: "Icicle Spearlet",
          type: "ice"
        }
      ],
      notes: "Draklet eggs hatch after about 4800 steps. Parents in the mineral/amorphous groups pass down egg moves."
    },
    {
      chain: 30,
      species: 88,
      speciesName: "Serpin",
      eggGroups: ["flying", "field"],
      hatchSteps: 4880,
      genderRatio: 0.0,
      eggMoves: [
        {
          move: 146,
          moveName: "Phantom Veil",
          type: "ghost"
        },
        {
          move: 157,
          moveName: "Umbral Grasp",
          type: "ghost"
        },
        {
          move: 168,
          moveName: "Soul Requiem",
          type: "ghost"
        },
        {
          move: 179,
          moveName: "Frozen Lake",
          type: "ice"
        }
      ],
      notes: "Serpin eggs hatch after about 4880 steps. Parents in the flying/field groups pass down egg moves."
    },
    {
      chain: 31,
      species: 91,
      speciesName: "Thornlet",
      eggGroups: ["field", "monster"],
      hatchSteps: 4960,
      genderRatio: 0.5,
      eggMoves: [
        {
          move: 151,
          moveName: "Will-o-Wispet",
          type: "ghost"
        },
        {
          move: 162,
          moveName: "Requiem Note",
          type: "ghost"
        },
        {
          move: 173,
          moveName: "Freeze Mist",
          type: "ice"
        },
        {
          move: 184,
          moveName: "Polar Vortex",
          type: "ice"
        }
      ],
      notes: "Thornlet eggs hatch after about 4960 steps. Parents in the field/monster groups pass down egg moves."
    },
    {
      chain: 32,
      species: 94,
      speciesName: "Obsidian",
      eggGroups: ["water", "dragon"],
      hatchSteps: 5040,
      genderRatio: 0.5,
      eggMoves: [
        {
          move: 156,
          moveName: "Poltergeist Toss",
          type: "ghost"
        },
        {
          move: 167,
          moveName: "Phantom Orchestra",
          type: "ghost"
        },
        {
          move: 178,
          moveName: "Ice Sculpture",
          type: "ice"
        },
        {
          move: 189,
          moveName: "Aurora Cannon",
          type: "ice"
        }
      ],
      notes: "Obsidian eggs hatch after about 5040 steps. Parents in the water/dragon groups pass down egg moves."
    },
    {
      chain: 33,
      species: 97,
      speciesName: "Nibble",
      eggGroups: ["grass", "fairy"],
      hatchSteps: 5120,
      genderRatio: 0.875,
      eggMoves: [
        {
          move: 161,
          moveName: "Gloom Cloud",
          type: "ghost"
        },
        {
          move: 172,
          moveName: "Hail Barrage",
          type: "ice"
        },
        {
          move: 183,
          moveName: "Winter Waltz",
          type: "ice"
        },
        {
          move: 194,
          moveName: "Dragon Breathlet",
          type: "dragon"
        }
      ],
      notes: "Nibble eggs hatch after about 5120 steps. Parents in the grass/fairy groups pass down egg moves."
    },
    {
      chain: 34,
      species: 100,
      speciesName: "Puffin",
      eggGroups: ["mineral", "amorphous"],
      hatchSteps: 5200,
      genderRatio: 0.25,
      eggMoves: [
        {
          move: 166,
          moveName: "Eternal Rest",
          type: "ghost"
        },
        {
          move: 177,
          moveName: "Blizzard Howl",
          type: "ice"
        },
        {
          move: 188,
          moveName: "Subzero Pulse",
          type: "ice"
        },
        {
          move: 199,
          moveName: "Sky Serpent",
          type: "dragon"
        }
      ],
      notes: "Puffin eggs hatch after about 5200 steps. Parents in the mineral/amorphous groups pass down egg moves."
    },
    {
      chain: 35,
      species: 103,
      speciesName: "Muddle",
      eggGroups: ["flying", "field"],
      hatchSteps: 5280,
      genderRatio: 0.0,
      eggMoves: [
        {
          move: 171,
          moveName: "Glacier Slide",
          type: "ice"
        },
        {
          move: 182,
          moveName: "Crystal Freeze",
          type: "ice"
        },
        {
          move: 193,
          moveName: "Drake Claw",
          type: "dragon"
        },
        {
          move: 204,
          moveName: "Storm Wyrm",
          type: "dragon"
        }
      ],
      notes: "Muddle eggs hatch after about 5280 steps. Parents in the flying/field groups pass down egg moves."
    },
    {
      chain: 36,
      species: 106,
      speciesName: "Scrappy",
      eggGroups: ["field", "monster"],
      hatchSteps: 5360,
      genderRatio: 0.5,
      eggMoves: [
        {
          move: 176,
          moveName: "Permafrost",
          type: "ice"
        },
        {
          move: 187,
          moveName: "Frostbite Mark",
          type: "ice"
        },
        {
          move: 198,
          moveName: "Meteor Drake",
          type: "dragon"
        },
        {
          move: 209,
          moveName: "Starfall Drake",
          type: "dragon"
        }
      ],
      notes: "Scrappy eggs hatch after about 5360 steps. Parents in the field/monster groups pass down egg moves."
    },
    {
      chain: 37,
      species: 109,
      speciesName: "Kelpie",
      eggGroups: ["water", "dragon"],
      hatchSteps: 5440,
      genderRatio: 0.5,
      eggMoves: [
        {
          move: 181,
          moveName: "Avalanche Song",
          type: "ice"
        },
        {
          move: 192,
          moveName: "Absolute Zero",
          type: "ice"
        },
        {
          move: 203,
          moveName: "Rune Dragon",
          type: "dragon"
        },
        {
          move: 214,
          moveName: "Primordial Breath",
          type: "dragon"
        }
      ],
      notes: "Kelpie eggs hatch after about 5440 steps. Parents in the water/dragon groups pass down egg moves."
    },
    {
      chain: 38,
      species: 112,
      speciesName: "Magma",
      eggGroups: ["grass", "fairy"],
      hatchSteps: 5520,
      genderRatio: 0.875,
      eggMoves: [
        {
          move: 186,
          moveName: "Iceberg Ram",
          type: "ice"
        },
        {
          move: 197,
          moveName: "Ancient Roar",
          type: "dragon"
        },
        {
          move: 208,
          moveName: "Eternal Wyrm",
          type: "dragon"
        },
        {
          move: 3,
          moveName: "Echo Shout",
          type: "normal"
        }
      ],
      notes: "Magma eggs hatch after about 5520 steps. Parents in the grass/fairy groups pass down egg moves."
    },
    {
      chain: 39,
      species: 115,
      speciesName: "Sylvan",
      eggGroups: ["mineral", "amorphous"],
      hatchSteps: 5600,
      genderRatio: 0.25,
      eggMoves: [
        {
          move: 191,
          moveName: "Glacial Epoch",
          type: "ice"
        },
        {
          move: 202,
          moveName: "Celestial Scale",
          type: "dragon"
        },
        {
          move: 213,
          moveName: "Astral Dragon",
          type: "dragon"
        },
        {
          move: 8,
          moveName: "Sneak Tap",
          type: "normal"
        }
      ],
      notes: "Sylvan eggs hatch after about 5600 steps. Parents in the mineral/amorphous groups pass down egg moves."
    },
    {
      chain: 40,
      species: 118,
      speciesName: "Terrace",
      eggGroups: ["flying", "field"],
      hatchSteps: 5680,
      genderRatio: 0.0,
      eggMoves: [
        {
          move: 196,
          moveName: "Wyrm Coil",
          type: "dragon"
        },
        {
          move: 207,
          moveName: "Dragon Meteor",
          type: "dragon"
        },
        {
          move: 2,
          moveName: "Body Slammer",
          type: "normal"
        },
        {
          move: 13,
          moveName: "Victory Dance",
          type: "normal"
        }
      ],
      notes: "Terrace eggs hatch after about 5680 steps. Parents in the flying/field groups pass down egg moves."
    },
    {
      chain: 41,
      species: 121,
      speciesName: "Nocturne",
      eggGroups: ["field", "monster"],
      hatchSteps: 5760,
      genderRatio: 0.5,
      eggMoves: [
        {
          move: 201,
          moveName: "Obsidian Fang",
          type: "dragon"
        },
        {
          move: 212,
          moveName: "World Serpent",
          type: "dragon"
        },
        {
          move: 7,
          moveName: "Cheer Rally",
          type: "normal"
        },
        {
          move: 18,
          moveName: "Feint Step",
          type: "normal"
        }
      ],
      notes: "Nocturne eggs hatch after about 5760 steps. Parents in the field/monster groups pass down egg moves."
    },
    {
      chain: 42,
      species: 124,
      speciesName: "Boreal",
      eggGroups: ["water", "dragon"],
      hatchSteps: 5840,
      genderRatio: 0.5,
      eggMoves: [
        {
          move: 206,
          moveName: "Primal Roar",
          type: "dragon"
        },
        {
          move: 1,
          moveName: "Quick Jab",
          type: "normal"
        },
        {
          move: 12,
          moveName: "Boomerang Toss",
          type: "normal"
        },
        {
          move: 23,
          moveName: "Mirror Pose",
          type: "normal"
        }
      ],
      notes: "Boreal eggs hatch after about 5840 steps. Parents in the water/dragon groups pass down egg moves."
    },
    {
      chain: 43,
      species: 127,
      speciesName: "Zephyr",
      eggGroups: ["grass", "fairy"],
      hatchSteps: 5920,
      genderRatio: 0.875,
      eggMoves: [
        {
          move: 211,
          moveName: "Dragon Emperor",
          type: "dragon"
        },
        {
          move: 6,
          moveName: "Guard Stance",
          type: "normal"
        },
        {
          move: 17,
          moveName: "Whistle Blast",
          type: "normal"
        },
        {
          move: 28,
          moveName: "Flame Waltz",
          type: "fire"
        }
      ],
      notes: "Zephyr eggs hatch after about 5920 steps. Parents in the grass/fairy groups pass down egg moves."
    },
    {
      chain: 44,
      species: 130,
      speciesName: "Bosscub",
      eggGroups: ["mineral", "amorphous"],
      hatchSteps: 6000,
      genderRatio: 0.25,
      eggMoves: [
        {
          move: 216,
          moveName: "Final Wyrm",
          type: "dragon"
        },
        {
          move: 11,
          moveName: "Trip Wire",
          type: "normal"
        },
        {
          move: 22,
          moveName: "Sturdy Shove",
          type: "normal"
        },
        {
          move: 33,
          moveName: "Charcoal Toss",
          type: "fire"
        }
      ],
      notes: "Bosscub eggs hatch after about 6000 steps. Parents in the mineral/amorphous groups pass down egg moves."
    }
  ];
  BC.REMATCHES = [
    {
      trainerId: "trainer-1",
      name: "Youngster Ben",
      map: "emberfield",
      team: [
        {
          species: 102,
          speciesName: "Puffcloud",
          level: 33,
          heldItem: null
        },
        {
          species: 34,
          speciesName: "Pollin",
          level: 34,
          heldItem: null
        },
        {
          species: 129,
          speciesName: "Zephyror",
          level: 36,
          heldItem: "oran-berry"
        },
        {
          species: 1,
          speciesName: "Cindkit",
          level: 40,
          heldItem: "leftovers"
        }
      ],
      rewardMoney: 600,
      intro: "Ben: Rematch time — my team is much stronger now!",
      defeat: "You are still a step ahead of me."
    },
    {
      trainerId: "trainer-2",
      name: "Lass Mia",
      map: "whisperwood",
      team: [
        {
          species: 6,
          speciesName: "Embracoloss",
          level: 33,
          heldItem: null
        },
        {
          species: 47,
          speciesName: "Statix",
          level: 35,
          heldItem: null
        },
        {
          species: 10,
          speciesName: "Flarin",
          level: 40,
          heldItem: "leftovers"
        }
      ],
      rewardMoney: 600,
      intro: "Mia: Rematch time — my team is much stronger now!",
      defeat: "You are still a step ahead of me."
    },
    {
      trainerId: "trainer-3",
      name: "Hiker Leo",
      map: "tidepool",
      team: [
        {
          species: 19,
          speciesName: "Coralbud",
          level: 34,
          heldItem: null
        },
        {
          species: 60,
          speciesName: "Crystalon",
          level: 36,
          heldItem: null
        },
        {
          species: 19,
          speciesName: "Coralbud",
          level: 41,
          heldItem: "leftovers"
        }
      ],
      rewardMoney: 720,
      intro: "Leo: Rematch time — my team is much stronger now!",
      defeat: "You are still a step ahead of me."
    },
    {
      trainerId: "trainer-4",
      name: "Swimmer Ava",
      map: "glimmer-cave",
      team: [
        {
          species: 31,
          speciesName: "Fernshade",
          level: 34,
          heldItem: null
        },
        {
          species: 71,
          speciesName: "Wraithlin",
          level: 35,
          heldItem: null
        },
        {
          species: 25,
          speciesName: "Sprout",
          level: 37,
          heldItem: "oran-berry"
        },
        {
          species: 28,
          speciesName: "Bramble",
          level: 41,
          heldItem: "leftovers"
        }
      ],
      rewardMoney: 720,
      intro: "Ava: Rematch time — my team is much stronger now!",
      defeat: "You are still a step ahead of me."
    },
    {
      trainerId: "trainer-5",
      name: "Camper Sam",
      map: "magma-peak",
      team: [
        {
          species: 44,
          speciesName: "Galveel",
          level: 35,
          heldItem: null
        },
        {
          species: 124,
          speciesName: "Boreal",
          level: 37,
          heldItem: null
        },
        {
          species: 37,
          speciesName: "Voltpup",
          level: 42,
          heldItem: "leftovers"
        }
      ],
      rewardMoney: 840,
      intro: "Sam: Rematch time — my team is much stronger now!",
      defeat: "You are still a step ahead of me."
    },
    {
      trainerId: "trainer-6",
      name: "Picnicker Nora",
      map: "mirror-lake",
      team: [
        {
          species: 56,
          speciesName: "Sandscale",
          level: 35,
          heldItem: null
        },
        {
          species: 85,
          speciesName: "Draklet",
          level: 37,
          heldItem: null
        },
        {
          species: 46,
          speciesName: "Static",
          level: 42,
          heldItem: "leftovers"
        }
      ],
      rewardMoney: 840,
      intro: "Nora: Rematch time — my team is much stronger now!",
      defeat: "You are still a step ahead of me."
    },
    {
      trainerId: "trainer-7",
      name: "Fisherman Kai",
      map: "frost-summit",
      team: [
        {
          species: 69,
          speciesName: "Holloward",
          level: 36,
          heldItem: null
        },
        {
          species: 127,
          speciesName: "Zephyr",
          level: 37,
          heldItem: null
        },
        {
          species: 63,
          speciesName: "Glimmeron",
          level: 39,
          heldItem: "oran-berry"
        },
        {
          species: 55,
          speciesName: "Sander",
          level: 43,
          heldItem: "leftovers"
        }
      ],
      rewardMoney: 960,
      intro: "Kai: Rematch time — my team is much stronger now!",
      defeat: "You are still a step ahead of me."
    },
    {
      trainerId: "trainer-8",
      name: "Bug Catcher Ivy",
      map: "harbor",
      team: [
        {
          species: 81,
          speciesName: "Haillord",
          level: 36,
          heldItem: null
        },
        {
          species: 113,
          speciesName: "Magmoth",
          level: 38,
          heldItem: null
        },
        {
          species: 64,
          speciesName: "Umbral",
          level: 43,
          heldItem: "leftovers"
        }
      ],
      rewardMoney: 960,
      intro: "Ivy: Rematch time — my team is much stronger now!",
      defeat: "You are still a step ahead of me."
    },
    {
      trainerId: "trainer-9",
      name: "Ace Trainer Omar",
      map: "emberfield",
      team: [
        {
          species: 94,
          speciesName: "Obsidian",
          level: 37,
          heldItem: null
        },
        {
          species: 111,
          speciesName: "Kelpior",
          level: 39,
          heldItem: null
        },
        {
          species: 73,
          speciesName: "Frost",
          level: 44,
          heldItem: "leftovers"
        }
      ],
      rewardMoney: 1080,
      intro: "Omar: Rematch time — my team is much stronger now!",
      defeat: "You are still a step ahead of me."
    },
    {
      trainerId: "trainer-10",
      name: "Veteran Lena",
      map: "whisperwood",
      team: [
        {
          species: 106,
          speciesName: "Scrappy",
          level: 37,
          heldItem: null
        },
        {
          species: 116,
          speciesName: "Sylvanis",
          level: 38,
          heldItem: null
        },
        {
          species: 97,
          speciesName: "Nibble",
          level: 40,
          heldItem: "oran-berry"
        },
        {
          species: 82,
          speciesName: "Aurora",
          level: 44,
          heldItem: "leftovers"
        }
      ],
      rewardMoney: 1080,
      intro: "Lena: Rematch time — my team is much stronger now!",
      defeat: "You are still a step ahead of me."
    },
    {
      trainerId: "trainer-11",
      name: "Ranger Finn",
      map: "tidepool",
      team: [
        {
          species: 11,
          speciesName: "Flaret",
          level: 38,
          heldItem: null
        },
        {
          species: 40,
          speciesName: "Amplet",
          level: 40,
          heldItem: null
        },
        {
          species: 91,
          speciesName: "Thornlet",
          level: 45,
          heldItem: "leftovers"
        }
      ],
      rewardMoney: 1200,
      intro: "Finn: Rematch time — my team is much stronger now!",
      defeat: "You are still a step ahead of me."
    },
    {
      trainerId: "trainer-12",
      name: "Sailor Rosa",
      map: "glimmer-cave",
      team: [
        {
          species: 23,
          speciesName: "Mistral",
          level: 38,
          heldItem: null
        },
        {
          species: 49,
          speciesName: "Pebble",
          level: 40,
          heldItem: null
        },
        {
          species: 100,
          speciesName: "Puffin",
          level: 45,
          heldItem: "leftovers"
        }
      ],
      rewardMoney: 1200,
      intro: "Rosa: Rematch time — my team is much stronger now!",
      defeat: "You are still a step ahead of me."
    },
    {
      trainerId: "trainer-13",
      name: "Miner Hugo",
      map: "magma-peak",
      team: [
        {
          species: 36,
          speciesName: "Pollbuzz",
          level: 39,
          heldItem: null
        },
        {
          species: 61,
          speciesName: "Glimmer",
          level: 40,
          heldItem: null
        },
        {
          species: 30,
          speciesName: "Bramback",
          level: 42,
          heldItem: "oran-berry"
        },
        {
          species: 109,
          speciesName: "Kelpie",
          level: 46,
          heldItem: "leftovers"
        }
      ],
      rewardMoney: 1320,
      intro: "Hugo: Rematch time — my team is much stronger now!",
      defeat: "You are still a step ahead of me."
    },
    {
      trainerId: "trainer-14",
      name: "Skier Tara",
      map: "mirror-lake",
      team: [
        {
          species: 48,
          speciesName: "Statspectre",
          level: 39,
          heldItem: null
        },
        {
          species: 74,
          speciesName: "Frostail",
          level: 41,
          heldItem: null
        },
        {
          species: 118,
          speciesName: "Terrace",
          level: 46,
          heldItem: "leftovers"
        }
      ],
      rewardMoney: 1320,
      intro: "Tara: Rematch time — my team is much stronger now!",
      defeat: "You are still a step ahead of me."
    },
    {
      trainerId: "trainer-15",
      name: "Dragon Tamer Eli",
      map: "frost-summit",
      team: [
        {
          species: 118,
          speciesName: "Terrace",
          level: 40,
          heldItem: null
        },
        {
          species: 90,
          speciesName: "Serpentis",
          level: 42,
          heldItem: null
        },
        {
          species: 127,
          speciesName: "Zephyr",
          level: 47,
          heldItem: "leftovers"
        }
      ],
      rewardMoney: 1440,
      intro: "Eli: Rematch time — my team is much stronger now!",
      defeat: "You are still a step ahead of me."
    },
    {
      trainerId: "trainer-16",
      name: "Hex Maniac Mona",
      map: "harbor",
      team: [
        {
          species: 121,
          speciesName: "Nocturne",
          level: 40,
          heldItem: null
        },
        {
          species: 131,
          speciesName: "Bosslord",
          level: 41,
          heldItem: null
        },
        {
          species: 67,
          speciesName: "Hollow",
          level: 43,
          heldItem: "oran-berry"
        },
        {
          species: 4,
          speciesName: "Embralet",
          level: 47,
          heldItem: "leftovers"
        }
      ],
      rewardMoney: 1440,
      intro: "Mona: Rematch time — my team is much stronger now!",
      defeat: "You are still a step ahead of me."
    },
    {
      trainerId: "trainer-17",
      name: "Youngster Jude",
      map: "emberfield",
      team: [
        {
          species: 125,
          speciesName: "Borealis",
          level: 41,
          heldItem: null
        },
        {
          species: 4,
          speciesName: "Embralet",
          level: 43,
          heldItem: null
        },
        {
          species: 13,
          speciesName: "Bubblet",
          level: 48,
          heldItem: "leftovers"
        }
      ],
      rewardMoney: 1560,
      intro: "Jude: Rematch time — my team is much stronger now!",
      defeat: "You are still a step ahead of me."
    },
    {
      trainerId: "trainer-18",
      name: "Lass Cleo",
      map: "whisperwood",
      team: [
        {
          species: 86,
          speciesName: "Drakon",
          level: 41,
          heldItem: null
        },
        {
          species: 16,
          speciesName: "Tidepin",
          level: 43,
          heldItem: null
        },
        {
          species: 22,
          speciesName: "Mistie",
          level: 48,
          heldItem: "leftovers"
        }
      ],
      rewardMoney: 1560,
      intro: "Cleo: Rematch time — my team is much stronger now!",
      defeat: "You are still a step ahead of me."
    },
    {
      trainerId: "trainer-19",
      name: "Hiker Amos",
      map: "tidepool",
      team: [
        {
          species: 129,
          speciesName: "Zephyror",
          level: 42,
          heldItem: null
        },
        {
          species: 28,
          speciesName: "Bramble",
          level: 43,
          heldItem: null
        },
        {
          species: 102,
          speciesName: "Puffcloud",
          level: 45,
          heldItem: "oran-berry"
        },
        {
          species: 31,
          speciesName: "Fernshade",
          level: 49,
          heldItem: "leftovers"
        }
      ],
      rewardMoney: 1680,
      intro: "Amos: Rematch time — my team is much stronger now!",
      defeat: "You are still a step ahead of me."
    },
    {
      trainerId: "trainer-20",
      name: "Swimmer Wren",
      map: "glimmer-cave",
      team: [
        {
          species: 114,
          speciesName: "Magmaris",
          level: 42,
          heldItem: null
        },
        {
          species: 44,
          speciesName: "Galveel",
          level: 44,
          heldItem: null
        },
        {
          species: 40,
          speciesName: "Amplet",
          level: 49,
          heldItem: "leftovers"
        }
      ],
      rewardMoney: 1680,
      intro: "Wren: Rematch time — my team is much stronger now!",
      defeat: "You are still a step ahead of me."
    },
    {
      trainerId: "trainer-21",
      name: "Camper Silas",
      map: "magma-peak",
      team: [
        {
          species: 13,
          speciesName: "Bubblet",
          level: 43,
          heldItem: null
        },
        {
          species: 54,
          speciesName: "Granpeak",
          level: 45,
          heldItem: null
        },
        {
          species: 49,
          speciesName: "Pebble",
          level: 50,
          heldItem: "leftovers"
        }
      ],
      rewardMoney: 1800,
      intro: "Silas: Rematch time — my team is much stronger now!",
      defeat: "You are still a step ahead of me."
    },
    {
      trainerId: "trainer-22",
      name: "Picnicker Opal",
      map: "mirror-lake",
      team: [
        {
          species: 25,
          speciesName: "Sprout",
          level: 43,
          heldItem: null
        },
        {
          species: 65,
          speciesName: "Umbrowl",
          level: 44,
          heldItem: null
        },
        {
          species: 34,
          speciesName: "Pollin",
          level: 46,
          heldItem: "oran-berry"
        },
        {
          species: 58,
          speciesName: "Crystal",
          level: 50,
          heldItem: "leftovers"
        }
      ],
      rewardMoney: 1800,
      intro: "Opal: Rematch time — my team is much stronger now!",
      defeat: "You are still a step ahead of me."
    },
    {
      trainerId: "trainer-23",
      name: "Fisherman Rhea",
      map: "frost-summit",
      team: [
        {
          species: 41,
          speciesName: "Ampere",
          level: 44,
          heldItem: null
        },
        {
          species: 79,
          speciesName: "Hailin",
          level: 46,
          heldItem: null
        },
        {
          species: 67,
          speciesName: "Hollow",
          level: 51,
          heldItem: "leftovers"
        }
      ],
      rewardMoney: 1920,
      intro: "Rhea: Rematch time — my team is much stronger now!",
      defeat: "You are still a step ahead of me."
    },
    {
      trainerId: "trainer-24",
      name: "Bug Catcher Dario",
      map: "harbor",
      team: [
        {
          species: 50,
          speciesName: "Pebblin",
          level: 44,
          heldItem: null
        },
        {
          species: 94,
          speciesName: "Obsidian",
          level: 46,
          heldItem: null
        },
        {
          species: 76,
          speciesName: "Glacier",
          level: 51,
          heldItem: "leftovers"
        }
      ],
      rewardMoney: 1920,
      intro: "Dario: Rematch time — my team is much stronger now!",
      defeat: "You are still a step ahead of me."
    },
    {
      trainerId: "trainer-25",
      name: "Ace Trainer Ines",
      map: "emberfield",
      team: [
        {
          species: 63,
          speciesName: "Glimmeron",
          level: 45,
          heldItem: null
        },
        {
          species: 100,
          speciesName: "Puffin",
          level: 46,
          heldItem: null
        },
        {
          species: 72,
          speciesName: "Wraithlord",
          level: 48,
          heldItem: "oran-berry"
        },
        {
          species: 85,
          speciesName: "Draklet",
          level: 52,
          heldItem: "leftovers"
        }
      ],
      rewardMoney: 2040,
      intro: "Ines: Rematch time — my team is much stronger now!",
      defeat: "You are still a step ahead of me."
    },
    {
      trainerId: "trainer-26",
      name: "Veteran Marco",
      map: "whisperwood",
      team: [
        {
          species: 75,
          speciesName: "Frosmane",
          level: 45,
          heldItem: null
        },
        {
          species: 8,
          speciesName: "Pyrrath",
          level: 47,
          heldItem: null
        },
        {
          species: 94,
          speciesName: "Obsidian",
          level: 52,
          heldItem: "leftovers"
        }
      ],
      rewardMoney: 2040,
      intro: "Marco: Rematch time — my team is much stronger now!",
      defeat: "You are still a step ahead of me."
    },
    {
      trainerId: "trainer-27",
      name: "Ranger Sana",
      map: "tidepool",
      team: [
        {
          species: 91,
          speciesName: "Thornlet",
          level: 46,
          heldItem: null
        },
        {
          species: 21,
          speciesName: "Coralcrown",
          level: 48,
          heldItem: null
        },
        {
          species: 103,
          speciesName: "Muddle",
          level: 53,
          heldItem: "leftovers"
        }
      ],
      rewardMoney: 2160,
      intro: "Sana: Rematch time — my team is much stronger now!",
      defeat: "You are still a step ahead of me."
    },
    {
      trainerId: "trainer-28",
      name: "Sailor Tobias",
      map: "glimmer-cave",
      team: [
        {
          species: 97,
          speciesName: "Nibble",
          level: 46,
          heldItem: null
        },
        {
          species: 32,
          speciesName: "Fernwisp",
          level: 47,
          heldItem: null
        },
        {
          species: 106,
          speciesName: "Scrappy",
          level: 49,
          heldItem: "oran-berry"
        },
        {
          species: 112,
          speciesName: "Magma",
          level: 53,
          heldItem: "leftovers"
        }
      ],
      rewardMoney: 2160,
      intro: "Tobias: Rematch time — my team is much stronger now!",
      defeat: "You are still a step ahead of me."
    },
    {
      trainerId: "trainer-29",
      name: "Miner Uma",
      map: "magma-peak",
      team: [
        {
          species: 5,
          speciesName: "Embraforge",
          level: 47,
          heldItem: null
        },
        {
          species: 37,
          speciesName: "Voltpup",
          level: 49,
          heldItem: null
        },
        {
          species: 121,
          speciesName: "Nocturne",
          level: 54,
          heldItem: "leftovers"
        }
      ],
      rewardMoney: 2280,
      intro: "Uma: Rematch time — my team is much stronger now!",
      defeat: "You are still a step ahead of me."
    },
    {
      trainerId: "trainer-30",
      name: "Skier Victor",
      map: "mirror-lake",
      team: [
        {
          species: 17,
          speciesName: "Tideclaw",
          level: 47,
          heldItem: null
        },
        {
          species: 58,
          speciesName: "Crystal",
          level: 49,
          heldItem: null
        },
        {
          species: 130,
          speciesName: "Bosscub",
          level: 54,
          heldItem: "leftovers"
        }
      ],
      rewardMoney: 2280,
      intro: "Victor: Rematch time — my team is much stronger now!",
      defeat: "You are still a step ahead of me."
    },
    {
      trainerId: "trainer-31",
      name: "Dragon Tamer Willa",
      map: "frost-summit",
      team: [
        {
          species: 30,
          speciesName: "Bramback",
          level: 48,
          heldItem: null
        },
        {
          species: 70,
          speciesName: "Wraithlet",
          level: 49,
          heldItem: null
        },
        {
          species: 117,
          speciesName: "Sylvanor",
          level: 51,
          heldItem: "oran-berry"
        },
        {
          species: 7,
          speciesName: "Pyrrix",
          level: 55,
          heldItem: "leftovers"
        }
      ],
      rewardMoney: 2400,
      intro: "Willa: Rematch time — my team is much stronger now!",
      defeat: "You are still a step ahead of me."
    },
    {
      trainerId: "trainer-32",
      name: "Hex Maniac Xander",
      map: "harbor",
      team: [
        {
          species: 45,
          speciesName: "Galvserpent",
          level: 48,
          heldItem: null
        },
        {
          species: 83,
          speciesName: "Aurorin",
          level: 50,
          heldItem: null
        },
        {
          species: 16,
          speciesName: "Tidepin",
          level: 55,
          heldItem: "leftovers"
        }
      ],
      rewardMoney: 2400,
      intro: "Xander: Rematch time — my team is much stronger now!",
      defeat: "You are still a step ahead of me."
    },
    {
      trainerId: "trainer-33",
      name: "Youngster Yara",
      map: "emberfield",
      team: [
        {
          species: 55,
          speciesName: "Sander",
          level: 49,
          heldItem: null
        },
        {
          species: 87,
          speciesName: "Drakaris",
          level: 51,
          heldItem: null
        },
        {
          species: 25,
          speciesName: "Sprout",
          level: 56,
          heldItem: "leftovers"
        }
      ],
      rewardMoney: 2520,
      intro: "Yara: Rematch time — my team is much stronger now!",
      defeat: "You are still a step ahead of me."
    },
    {
      trainerId: "trainer-34",
      name: "Lass Zane",
      map: "whisperwood",
      team: [
        {
          species: 67,
          speciesName: "Hollow",
          level: 49,
          heldItem: null
        },
        {
          species: 104,
          speciesName: "Muddlin",
          level: 50,
          heldItem: null
        },
        {
          species: 61,
          speciesName: "Glimmer",
          level: 52,
          heldItem: "oran-berry"
        },
        {
          species: 34,
          speciesName: "Pollin",
          level: 56,
          heldItem: "leftovers"
        }
      ],
      rewardMoney: 2520,
      intro: "Zane: Rematch time — my team is much stronger now!",
      defeat: "You are still a step ahead of me."
    },
    {
      trainerId: "trainer-35",
      name: "Hiker Alba",
      map: "tidepool",
      team: [
        {
          species: 80,
          speciesName: "Hailstorm",
          level: 50,
          heldItem: null
        },
        {
          species: 112,
          speciesName: "Magma",
          level: 52,
          heldItem: null
        },
        {
          species: 43,
          speciesName: "Galvin",
          level: 57,
          heldItem: "leftovers"
        }
      ],
      rewardMoney: 2640,
      intro: "Alba: Rematch time — my team is much stronger now!",
      defeat: "You are still a step ahead of me."
    },
    {
      trainerId: "trainer-36",
      name: "Swimmer Boris",
      map: "glimmer-cave",
      team: [
        {
          species: 95,
          speciesName: "Obsidianis",
          level: 50,
          heldItem: null
        },
        {
          species: 109,
          speciesName: "Kelpie",
          level: 52,
          heldItem: null
        },
        {
          species: 52,
          speciesName: "Granit",
          level: 57,
          heldItem: "leftovers"
        }
      ],
      rewardMoney: 2640,
      intro: "Boris: Rematch time — my team is much stronger now!",
      defeat: "You are still a step ahead of me."
    },
    {
      trainerId: "trainer-37",
      name: "Camper Cora",
      map: "magma-peak",
      team: [
        {
          species: 102,
          speciesName: "Puffcloud",
          level: 51,
          heldItem: null
        },
        {
          species: 115,
          speciesName: "Sylvan",
          level: 52,
          heldItem: null
        },
        {
          species: 129,
          speciesName: "Zephyror",
          level: 54,
          heldItem: "oran-berry"
        },
        {
          species: 61,
          speciesName: "Glimmer",
          level: 58,
          heldItem: "leftovers"
        }
      ],
      rewardMoney: 2760,
      intro: "Cora: Rematch time — my team is much stronger now!",
      defeat: "You are still a step ahead of me."
    },
    {
      trainerId: "trainer-38",
      name: "Picnicker Dante",
      map: "mirror-lake",
      team: [
        {
          species: 9,
          speciesName: "Pyrragon",
          level: 51,
          heldItem: null
        },
        {
          species: 41,
          speciesName: "Ampere",
          level: 53,
          heldItem: null
        },
        {
          species: 70,
          speciesName: "Wraithlet",
          level: 58,
          heldItem: "leftovers"
        }
      ],
      rewardMoney: 2760,
      intro: "Dante: Rematch time — my team is much stronger now!",
      defeat: "You are still a step ahead of me."
    },
    {
      trainerId: "trainer-39",
      name: "Fisherman Elif",
      map: "frost-summit",
      team: [
        {
          species: 22,
          speciesName: "Mistie",
          level: 52,
          heldItem: null
        },
        {
          species: 120,
          speciesName: "Terracorn",
          level: 54,
          heldItem: null
        },
        {
          species: 79,
          speciesName: "Hailin",
          level: 59,
          heldItem: "leftovers"
        }
      ],
      rewardMoney: 2880,
      intro: "Elif: Rematch time — my team is much stronger now!",
      defeat: "You are still a step ahead of me."
    },
    {
      trainerId: "trainer-40",
      name: "Bug Catcher Felix",
      map: "harbor",
      team: [
        {
          species: 34,
          speciesName: "Pollin",
          level: 52,
          heldItem: null
        },
        {
          species: 122,
          speciesName: "Nocturnin",
          level: 53,
          heldItem: null
        },
        {
          species: 28,
          speciesName: "Bramble",
          level: 55,
          heldItem: "oran-berry"
        },
        {
          species: 88,
          speciesName: "Serpin",
          level: 59,
          heldItem: "leftovers"
        }
      ],
      rewardMoney: 2880,
      intro: "Felix: Rematch time — my team is much stronger now!",
      defeat: "You are still a step ahead of me."
    },
    {
      trainerId: "trainer-41",
      name: "Ace Trainer Ben",
      map: "emberfield",
      team: [
        {
          species: 38,
          speciesName: "Volthound",
          level: 53,
          heldItem: null
        },
        {
          species: 73,
          speciesName: "Frost",
          level: 55,
          heldItem: null
        },
        {
          species: 97,
          speciesName: "Nibble",
          level: 60,
          heldItem: "leftovers"
        }
      ],
      rewardMoney: 3000,
      intro: "Ben: Rematch time — my team is much stronger now!",
      defeat: "You are still a step ahead of me."
    },
    {
      trainerId: "trainer-42",
      name: "Veteran Mia",
      map: "whisperwood",
      team: [
        {
          species: 59,
          speciesName: "Crystalis",
          level: 53,
          heldItem: null
        },
        {
          species: 91,
          speciesName: "Thornlet",
          level: 55,
          heldItem: null
        },
        {
          species: 106,
          speciesName: "Scrappy",
          level: 60,
          heldItem: "leftovers"
        }
      ],
      rewardMoney: 3000,
      intro: "Mia: Rematch time — my team is much stronger now!",
      defeat: "You are still a step ahead of me."
    },
    {
      trainerId: "trainer-43",
      name: "Ranger Leo",
      map: "tidepool",
      team: [
        {
          species: 72,
          speciesName: "Wraithlord",
          level: 54,
          heldItem: null
        },
        {
          species: 127,
          speciesName: "Zephyr",
          level: 55,
          heldItem: null
        },
        {
          species: 66,
          speciesName: "Umbrwing",
          level: 57,
          heldItem: "oran-berry"
        },
        {
          species: 115,
          speciesName: "Sylvan",
          level: 61,
          heldItem: "leftovers"
        }
      ],
      rewardMoney: 3120,
      intro: "Leo: Rematch time — my team is much stronger now!",
      defeat: "You are still a step ahead of me."
    },
    {
      trainerId: "trainer-44",
      name: "Sailor Ava",
      map: "glimmer-cave",
      team: [
        {
          species: 84,
          speciesName: "Auroreon",
          level: 54,
          heldItem: null
        },
        {
          species: 2,
          speciesName: "Cindhound",
          level: 56,
          heldItem: null
        },
        {
          species: 124,
          speciesName: "Boreal",
          level: 61,
          heldItem: "leftovers"
        }
      ],
      rewardMoney: 3120,
      intro: "Ava: Rematch time — my team is much stronger now!",
      defeat: "You are still a step ahead of me."
    },
    {
      trainerId: "trainer-45",
      name: "Miner Sam",
      map: "magma-peak",
      team: [
        {
          species: 88,
          speciesName: "Serpin",
          level: 55,
          heldItem: null
        },
        {
          species: 15,
          speciesName: "Bubborb",
          level: 57,
          heldItem: null
        },
        {
          species: 1,
          speciesName: "Cindkit",
          level: 62,
          heldItem: "leftovers"
        }
      ],
      rewardMoney: 3240,
      intro: "Sam: Rematch time — my team is much stronger now!",
      defeat: "You are still a step ahead of me."
    },
    {
      trainerId: "trainer-46",
      name: "Skier Nora",
      map: "mirror-lake",
      team: [
        {
          species: 106,
          speciesName: "Scrappy",
          level: 55,
          heldItem: null
        },
        {
          species: 26,
          speciesName: "Sproutle",
          level: 56,
          heldItem: null
        },
        {
          species: 97,
          speciesName: "Nibble",
          level: 58,
          heldItem: "oran-berry"
        },
        {
          species: 10,
          speciesName: "Flarin",
          level: 62,
          heldItem: "leftovers"
        }
      ],
      rewardMoney: 3240,
      intro: "Nora: Rematch time — my team is much stronger now!",
      defeat: "You are still a step ahead of me."
    },
    {
      trainerId: "trainer-47",
      name: "Dragon Tamer Kai",
      map: "frost-summit",
      team: [
        {
          species: 113,
          speciesName: "Magmoth",
          level: 56,
          heldItem: null
        },
        {
          species: 46,
          speciesName: "Static",
          level: 58,
          heldItem: null
        },
        {
          species: 19,
          speciesName: "Coralbud",
          level: 63,
          heldItem: "leftovers"
        }
      ],
      rewardMoney: 3360,
      intro: "Kai: Rematch time — my team is much stronger now!",
      defeat: "You are still a step ahead of me."
    },
    {
      trainerId: "trainer-48",
      name: "Hex Maniac Ivy",
      map: "harbor",
      team: [
        {
          species: 110,
          speciesName: "Kelpion",
          level: 56,
          heldItem: null
        },
        {
          species: 52,
          speciesName: "Granit",
          level: 58,
          heldItem: null
        },
        {
          species: 28,
          speciesName: "Bramble",
          level: 63,
          heldItem: "leftovers"
        }
      ],
      rewardMoney: 3360,
      intro: "Ivy: Rematch time — my team is much stronger now!",
      defeat: "You are still a step ahead of me."
    },
    {
      trainerId: "trainer-49",
      name: "Youngster Omar",
      map: "emberfield",
      team: [
        {
          species: 117,
          speciesName: "Sylvanor",
          level: 57,
          heldItem: null
        },
        {
          species: 64,
          speciesName: "Umbral",
          level: 58,
          heldItem: null
        },
        {
          species: 33,
          speciesName: "Fernmother",
          level: 60,
          heldItem: "oran-berry"
        },
        {
          species: 37,
          speciesName: "Voltpup",
          level: 64,
          heldItem: "leftovers"
        }
      ],
      rewardMoney: 3480,
      intro: "Omar: Rematch time — my team is much stronger now!",
      defeat: "You are still a step ahead of me."
    },
    {
      trainerId: "trainer-50",
      name: "Lass Lena",
      map: "whisperwood",
      team: [
        {
          species: 42,
          speciesName: "Amptitan",
          level: 57,
          heldItem: null
        },
        {
          species: 77,
          speciesName: "Glacierin",
          level: 59,
          heldItem: null
        },
        {
          species: 46,
          speciesName: "Static",
          level: 64,
          heldItem: "leftovers"
        }
      ],
      rewardMoney: 3480,
      intro: "Lena: Rematch time — my team is much stronger now!",
      defeat: "You are still a step ahead of me."
    },
    {
      trainerId: "trainer-51",
      name: "Hiker Finn",
      map: "tidepool",
      team: [
        {
          species: 49,
          speciesName: "Pebble",
          level: 58,
          heldItem: null
        },
        {
          species: 96,
          speciesName: "Obsidianor",
          level: 60,
          heldItem: null
        },
        {
          species: 55,
          speciesName: "Sander",
          level: 65,
          heldItem: "leftovers"
        }
      ],
      rewardMoney: 3600,
      intro: "Finn: Rematch time — my team is much stronger now!",
      defeat: "You are still a step ahead of me."
    },
    {
      trainerId: "trainer-52",
      name: "Swimmer Rosa",
      map: "glimmer-cave",
      team: [
        {
          species: 61,
          speciesName: "Glimmer",
          level: 58,
          heldItem: null
        },
        {
          species: 131,
          speciesName: "Bosslord",
          level: 59,
          heldItem: null
        },
        {
          species: 70,
          speciesName: "Wraithlet",
          level: 61,
          heldItem: "oran-berry"
        },
        {
          species: 64,
          speciesName: "Umbral",
          level: 65,
          heldItem: "leftovers"
        }
      ],
      rewardMoney: 3600,
      intro: "Rosa: Rematch time — my team is much stronger now!",
      defeat: "You are still a step ahead of me."
    },
    {
      trainerId: "trainer-53",
      name: "Camper Hugo",
      map: "magma-peak",
      team: [
        {
          species: 74,
          speciesName: "Frostail",
          level: 59,
          heldItem: null
        },
        {
          species: 7,
          speciesName: "Pyrrix",
          level: 61,
          heldItem: null
        },
        {
          species: 73,
          speciesName: "Frost",
          level: 66,
          heldItem: "leftovers"
        }
      ],
      rewardMoney: 3720,
      intro: "Hugo: Rematch time — my team is much stronger now!",
      defeat: "You are still a step ahead of me."
    },
    {
      trainerId: "trainer-54",
      name: "Picnicker Tara",
      map: "mirror-lake",
      team: [
        {
          species: 92,
          speciesName: "Thornback",
          level: 59,
          heldItem: null
        },
        {
          species: 19,
          speciesName: "Coralbud",
          level: 61,
          heldItem: null
        },
        {
          species: 82,
          speciesName: "Aurora",
          level: 66,
          heldItem: "leftovers"
        }
      ],
      rewardMoney: 3720,
      intro: "Tara: Rematch time — my team is much stronger now!",
      defeat: "You are still a step ahead of me."
    },
    {
      trainerId: "trainer-55",
      name: "Fisherman Eli",
      map: "frost-summit",
      team: [
        {
          species: 129,
          speciesName: "Zephyror",
          level: 60,
          heldItem: null
        },
        {
          species: 31,
          speciesName: "Fernshade",
          level: 61,
          heldItem: null
        },
        {
          species: 102,
          speciesName: "Puffcloud",
          level: 63,
          heldItem: "oran-berry"
        },
        {
          species: 91,
          speciesName: "Thornlet",
          level: 67,
          heldItem: "leftovers"
        }
      ],
      rewardMoney: 3840,
      intro: "Eli: Rematch time — my team is much stronger now!",
      defeat: "You are still a step ahead of me."
    },
    {
      trainerId: "trainer-56",
      name: "Bug Catcher Mona",
      map: "harbor",
      team: [
        {
          species: 3,
          speciesName: "Cindmane",
          level: 60,
          heldItem: null
        },
        {
          species: 38,
          speciesName: "Volthound",
          level: 62,
          heldItem: null
        },
        {
          species: 100,
          speciesName: "Puffin",
          level: 67,
          heldItem: "leftovers"
        }
      ],
      rewardMoney: 3840,
      intro: "Mona: Rematch time — my team is much stronger now!",
      defeat: "You are still a step ahead of me."
    }
  ];
  BC.DAILY_EVENTS = [
    {
      id: "event-1",
      name: "Bossberry Festival #1",
      weekday: 0,
      map: "bosstown",
      effect: "shiny-rate",
      multiplier: 2,
      description: "A recurring Whisky Isles event. Check the town notice board."
    },
    {
      id: "event-2",
      name: "Shiny Sunday #1",
      weekday: 1,
      map: "emberfield",
      effect: "xp",
      multiplier: 1.5,
      description: "A recurring Whisky Isles event. Check the town notice board."
    },
    {
      id: "event-3",
      name: "Double XP Day #1",
      weekday: 2,
      map: "whisperwood",
      effect: "catch",
      multiplier: 1.3,
      description: "A recurring Whisky Isles event. Check the town notice board."
    },
    {
      id: "event-4",
      name: "Catch Contest #1",
      weekday: 3,
      map: "tidepool",
      effect: "money",
      multiplier: 0.8,
      description: "A recurring Whisky Isles event. Check the town notice board."
    },
    {
      id: "event-5",
      name: "Fishing Derby #1",
      weekday: 4,
      map: "glimmer-cave",
      effect: "friendship",
      multiplier: 2,
      description: "A recurring Whisky Isles event. Check the town notice board."
    },
    {
      id: "event-6",
      name: "Gym Open Day #1",
      weekday: 5,
      map: "magma-peak",
      effect: "shiny-rate",
      multiplier: 2,
      description: "A recurring Whisky Isles event. Check the town notice board."
    },
    {
      id: "event-7",
      name: "Market Sale #1",
      weekday: 6,
      map: "mirror-lake",
      effect: "xp",
      multiplier: 1.5,
      description: "A recurring Whisky Isles event. Check the town notice board."
    },
    {
      id: "event-8",
      name: "Egg Hunt #1",
      weekday: 0,
      map: "frost-summit",
      effect: "catch",
      multiplier: 1.3,
      description: "A recurring Whisky Isles event. Check the town notice board."
    },
    {
      id: "event-9",
      name: "Bossberry Festival #2",
      weekday: 1,
      map: "harbor",
      effect: "money",
      multiplier: 0.8,
      description: "A recurring Whisky Isles event. Check the town notice board."
    },
    {
      id: "event-10",
      name: "Shiny Sunday #2",
      weekday: 2,
      map: "champion-hall",
      effect: "friendship",
      multiplier: 2,
      description: "A recurring Whisky Isles event. Check the town notice board."
    },
    {
      id: "event-11",
      name: "Double XP Day #2",
      weekday: 3,
      map: "bosstown",
      effect: "shiny-rate",
      multiplier: 2,
      description: "A recurring Whisky Isles event. Check the town notice board."
    },
    {
      id: "event-12",
      name: "Catch Contest #2",
      weekday: 4,
      map: "emberfield",
      effect: "xp",
      multiplier: 1.5,
      description: "A recurring Whisky Isles event. Check the town notice board."
    },
    {
      id: "event-13",
      name: "Fishing Derby #2",
      weekday: 5,
      map: "whisperwood",
      effect: "catch",
      multiplier: 1.3,
      description: "A recurring Whisky Isles event. Check the town notice board."
    },
    {
      id: "event-14",
      name: "Gym Open Day #2",
      weekday: 6,
      map: "tidepool",
      effect: "money",
      multiplier: 0.8,
      description: "A recurring Whisky Isles event. Check the town notice board."
    },
    {
      id: "event-15",
      name: "Market Sale #2",
      weekday: 0,
      map: "glimmer-cave",
      effect: "friendship",
      multiplier: 2,
      description: "A recurring Whisky Isles event. Check the town notice board."
    },
    {
      id: "event-16",
      name: "Egg Hunt #2",
      weekday: 1,
      map: "magma-peak",
      effect: "shiny-rate",
      multiplier: 2,
      description: "A recurring Whisky Isles event. Check the town notice board."
    },
    {
      id: "event-17",
      name: "Bossberry Festival #3",
      weekday: 2,
      map: "mirror-lake",
      effect: "xp",
      multiplier: 1.5,
      description: "A recurring Whisky Isles event. Check the town notice board."
    },
    {
      id: "event-18",
      name: "Shiny Sunday #3",
      weekday: 3,
      map: "frost-summit",
      effect: "catch",
      multiplier: 1.3,
      description: "A recurring Whisky Isles event. Check the town notice board."
    },
    {
      id: "event-19",
      name: "Double XP Day #3",
      weekday: 4,
      map: "harbor",
      effect: "money",
      multiplier: 0.8,
      description: "A recurring Whisky Isles event. Check the town notice board."
    },
    {
      id: "event-20",
      name: "Catch Contest #3",
      weekday: 5,
      map: "champion-hall",
      effect: "friendship",
      multiplier: 2,
      description: "A recurring Whisky Isles event. Check the town notice board."
    },
    {
      id: "event-21",
      name: "Fishing Derby #3",
      weekday: 6,
      map: "bosstown",
      effect: "shiny-rate",
      multiplier: 2,
      description: "A recurring Whisky Isles event. Check the town notice board."
    },
    {
      id: "event-22",
      name: "Gym Open Day #3",
      weekday: 0,
      map: "emberfield",
      effect: "xp",
      multiplier: 1.5,
      description: "A recurring Whisky Isles event. Check the town notice board."
    },
    {
      id: "event-23",
      name: "Market Sale #3",
      weekday: 1,
      map: "whisperwood",
      effect: "catch",
      multiplier: 1.3,
      description: "A recurring Whisky Isles event. Check the town notice board."
    },
    {
      id: "event-24",
      name: "Egg Hunt #3",
      weekday: 2,
      map: "tidepool",
      effect: "money",
      multiplier: 0.8,
      description: "A recurring Whisky Isles event. Check the town notice board."
    },
    {
      id: "event-25",
      name: "Bossberry Festival #4",
      weekday: 3,
      map: "glimmer-cave",
      effect: "friendship",
      multiplier: 2,
      description: "A recurring Whisky Isles event. Check the town notice board."
    },
    {
      id: "event-26",
      name: "Shiny Sunday #4",
      weekday: 4,
      map: "magma-peak",
      effect: "shiny-rate",
      multiplier: 2,
      description: "A recurring Whisky Isles event. Check the town notice board."
    },
    {
      id: "event-27",
      name: "Double XP Day #4",
      weekday: 5,
      map: "mirror-lake",
      effect: "xp",
      multiplier: 1.5,
      description: "A recurring Whisky Isles event. Check the town notice board."
    },
    {
      id: "event-28",
      name: "Catch Contest #4",
      weekday: 6,
      map: "frost-summit",
      effect: "catch",
      multiplier: 1.3,
      description: "A recurring Whisky Isles event. Check the town notice board."
    }
  ];
  BC.WEATHER_TABLE = [
    {
      id: "clear",
      name: "Clear",
      description: "No weather effects.",
      damageMods: {
        normal: 1,
        fire: 1,
        water: 1,
        leaf: 1,
        electric: 1,
        rock: 1,
        ghost: 1,
        ice: 1,
        dragon: 1
      },
      chipDamage: false
    },
    {
      id: "sun",
      name: "Sunshine",
      description: "Fire moves +50%, water -50%.",
      damageMods: {
        normal: 1,
        fire: 1.5,
        water: 0.5,
        leaf: 1,
        electric: 1,
        rock: 1,
        ghost: 1,
        ice: 1,
        dragon: 1
      },
      chipDamage: false
    },
    {
      id: "rain",
      name: "Rain",
      description: "Water moves +50%, fire -50%.",
      damageMods: {
        normal: 1,
        fire: 0.5,
        water: 1.5,
        leaf: 1,
        electric: 1,
        rock: 1,
        ghost: 1,
        ice: 1,
        dragon: 1
      },
      chipDamage: false
    },
    {
      id: "hail",
      name: "Hail",
      description: "Ice moves +20%; non-ice take chip damage.",
      damageMods: {
        normal: 1,
        fire: 1,
        water: 1,
        leaf: 1,
        electric: 1,
        rock: 1,
        ghost: 1,
        ice: 1.2,
        dragon: 1
      },
      chipDamage: true
    },
    {
      id: "ashfall",
      name: "Ashfall",
      description: "Fire moves +20%; non-rock take chip damage.",
      damageMods: {
        normal: 1,
        fire: 1.2,
        water: 1,
        leaf: 1,
        electric: 1,
        rock: 1,
        ghost: 1,
        ice: 1,
        dragon: 1
      },
      chipDamage: true
    },
    {
      id: "static-storm",
      name: "Static Storm",
      description: "Electric moves +20%.",
      damageMods: {
        normal: 1,
        fire: 1,
        water: 1,
        leaf: 1,
        electric: 1.2,
        rock: 1,
        ghost: 1,
        ice: 1,
        dragon: 1
      },
      chipDamage: false
    },
    {
      id: "fog",
      name: "Fog",
      description: "Accuracy is reduced for all.",
      damageMods: {
        normal: 1,
        fire: 1,
        water: 1,
        leaf: 1,
        electric: 1,
        rock: 1,
        ghost: 1,
        ice: 1,
        dragon: 1
      },
      chipDamage: false
    }
  ];
  BC.CONTESTS = [
    {
      id: "contest-cool-normal",
      category: "Cool",
      rank: "Normal",
      entryFee: 0,
      prize: "Cool Ribbon (Normal)",
      judging: "Cool moves and condition stats decide the winner."
    },
    {
      id: "contest-cool-great",
      category: "Cool",
      rank: "Great",
      entryFee: 500,
      prize: "Cool Ribbon (Great)",
      judging: "Cool moves and condition stats decide the winner."
    },
    {
      id: "contest-cool-ultra",
      category: "Cool",
      rank: "Ultra",
      entryFee: 1500,
      prize: "Cool Ribbon (Ultra)",
      judging: "Cool moves and condition stats decide the winner."
    },
    {
      id: "contest-cool-master",
      category: "Cool",
      rank: "Master",
      entryFee: 4000,
      prize: "Cool Ribbon (Master)",
      judging: "Cool moves and condition stats decide the winner."
    },
    {
      id: "contest-beauty-normal",
      category: "Beauty",
      rank: "Normal",
      entryFee: 0,
      prize: "Beauty Ribbon (Normal)",
      judging: "Beauty moves and condition stats decide the winner."
    },
    {
      id: "contest-beauty-great",
      category: "Beauty",
      rank: "Great",
      entryFee: 500,
      prize: "Beauty Ribbon (Great)",
      judging: "Beauty moves and condition stats decide the winner."
    },
    {
      id: "contest-beauty-ultra",
      category: "Beauty",
      rank: "Ultra",
      entryFee: 1500,
      prize: "Beauty Ribbon (Ultra)",
      judging: "Beauty moves and condition stats decide the winner."
    },
    {
      id: "contest-beauty-master",
      category: "Beauty",
      rank: "Master",
      entryFee: 4000,
      prize: "Beauty Ribbon (Master)",
      judging: "Beauty moves and condition stats decide the winner."
    },
    {
      id: "contest-cute-normal",
      category: "Cute",
      rank: "Normal",
      entryFee: 0,
      prize: "Cute Ribbon (Normal)",
      judging: "Cute moves and condition stats decide the winner."
    },
    {
      id: "contest-cute-great",
      category: "Cute",
      rank: "Great",
      entryFee: 500,
      prize: "Cute Ribbon (Great)",
      judging: "Cute moves and condition stats decide the winner."
    },
    {
      id: "contest-cute-ultra",
      category: "Cute",
      rank: "Ultra",
      entryFee: 1500,
      prize: "Cute Ribbon (Ultra)",
      judging: "Cute moves and condition stats decide the winner."
    },
    {
      id: "contest-cute-master",
      category: "Cute",
      rank: "Master",
      entryFee: 4000,
      prize: "Cute Ribbon (Master)",
      judging: "Cute moves and condition stats decide the winner."
    },
    {
      id: "contest-smart-normal",
      category: "Smart",
      rank: "Normal",
      entryFee: 0,
      prize: "Smart Ribbon (Normal)",
      judging: "Smart moves and condition stats decide the winner."
    },
    {
      id: "contest-smart-great",
      category: "Smart",
      rank: "Great",
      entryFee: 500,
      prize: "Smart Ribbon (Great)",
      judging: "Smart moves and condition stats decide the winner."
    },
    {
      id: "contest-smart-ultra",
      category: "Smart",
      rank: "Ultra",
      entryFee: 1500,
      prize: "Smart Ribbon (Ultra)",
      judging: "Smart moves and condition stats decide the winner."
    },
    {
      id: "contest-smart-master",
      category: "Smart",
      rank: "Master",
      entryFee: 4000,
      prize: "Smart Ribbon (Master)",
      judging: "Smart moves and condition stats decide the winner."
    },
    {
      id: "contest-tough-normal",
      category: "Tough",
      rank: "Normal",
      entryFee: 0,
      prize: "Tough Ribbon (Normal)",
      judging: "Tough moves and condition stats decide the winner."
    },
    {
      id: "contest-tough-great",
      category: "Tough",
      rank: "Great",
      entryFee: 500,
      prize: "Tough Ribbon (Great)",
      judging: "Tough moves and condition stats decide the winner."
    },
    {
      id: "contest-tough-ultra",
      category: "Tough",
      rank: "Ultra",
      entryFee: 1500,
      prize: "Tough Ribbon (Ultra)",
      judging: "Tough moves and condition stats decide the winner."
    },
    {
      id: "contest-tough-master",
      category: "Tough",
      rank: "Master",
      entryFee: 4000,
      prize: "Tough Ribbon (Master)",
      judging: "Tough moves and condition stats decide the winner."
    }
  ];
  BC.FISHING_SPOTS = [
    {
      map: "bosstown",
      spot: 1,
      x: 4,
      y: 6,
      rod: "old",
      encounters: [37, 38, 39],
      note: "Fishing spot 1 at Boss Town."
    },
    {
      map: "bosstown",
      spot: 2,
      x: 13,
      y: 11,
      rod: "good",
      encounters: [37, 38, 39, 46],
      note: "Fishing spot 2 at Boss Town."
    },
    {
      map: "bosstown",
      spot: 3,
      x: 22,
      y: 16,
      rod: "super",
      encounters: [37, 38, 39, 46, 47],
      note: "Fishing spot 3 at Boss Town."
    },
    {
      map: "bosstown",
      spot: 4,
      x: 31,
      y: 21,
      rod: "super",
      encounters: [37, 38, 39, 46, 47, 48],
      note: "Fishing spot 4 at Boss Town."
    },
    {
      map: "emberfield",
      spot: 1,
      x: 4,
      y: 6,
      rod: "old",
      encounters: [1, 2, 3],
      note: "Fishing spot 1 at Emberfield Grassland."
    },
    {
      map: "emberfield",
      spot: 2,
      x: 13,
      y: 11,
      rod: "good",
      encounters: [1, 2, 3, 10],
      note: "Fishing spot 2 at Emberfield Grassland."
    },
    {
      map: "emberfield",
      spot: 3,
      x: 22,
      y: 16,
      rod: "super",
      encounters: [1, 2, 3, 10, 11],
      note: "Fishing spot 3 at Emberfield Grassland."
    },
    {
      map: "emberfield",
      spot: 4,
      x: 31,
      y: 21,
      rod: "super",
      encounters: [1, 2, 3, 10, 11, 12],
      note: "Fishing spot 4 at Emberfield Grassland."
    },
    {
      map: "whisperwood",
      spot: 1,
      x: 4,
      y: 6,
      rod: "old",
      encounters: [22, 23, 24],
      note: "Fishing spot 1 at Whisperwood Forest."
    },
    {
      map: "whisperwood",
      spot: 2,
      x: 13,
      y: 11,
      rod: "good",
      encounters: [22, 23, 24, 25],
      note: "Fishing spot 2 at Whisperwood Forest."
    },
    {
      map: "whisperwood",
      spot: 3,
      x: 22,
      y: 16,
      rod: "super",
      encounters: [22, 23, 24, 25, 26],
      note: "Fishing spot 3 at Whisperwood Forest."
    },
    {
      map: "whisperwood",
      spot: 4,
      x: 31,
      y: 21,
      rod: "super",
      encounters: [22, 23, 24, 25, 26, 27],
      note: "Fishing spot 4 at Whisperwood Forest."
    },
    {
      map: "tidepool",
      spot: 1,
      x: 4,
      y: 6,
      rod: "old",
      encounters: [13, 14, 15],
      note: "Fishing spot 1 at Tidepool Beach."
    },
    {
      map: "tidepool",
      spot: 2,
      x: 13,
      y: 11,
      rod: "good",
      encounters: [13, 14, 15, 16],
      note: "Fishing spot 2 at Tidepool Beach."
    },
    {
      map: "tidepool",
      spot: 3,
      x: 22,
      y: 16,
      rod: "super",
      encounters: [13, 14, 15, 16, 17],
      note: "Fishing spot 3 at Tidepool Beach."
    },
    {
      map: "tidepool",
      spot: 4,
      x: 31,
      y: 21,
      rod: "super",
      encounters: [13, 14, 15, 16, 17, 18],
      note: "Fishing spot 4 at Tidepool Beach."
    },
    {
      map: "glimmer-cave",
      spot: 1,
      x: 4,
      y: 6,
      rod: "old",
      encounters: [4, 5, 6],
      note: "Fishing spot 1 at Glimmer Cave."
    },
    {
      map: "glimmer-cave",
      spot: 2,
      x: 13,
      y: 11,
      rod: "good",
      encounters: [4, 5, 6, 31],
      note: "Fishing spot 2 at Glimmer Cave."
    },
    {
      map: "glimmer-cave",
      spot: 3,
      x: 22,
      y: 16,
      rod: "super",
      encounters: [4, 5, 6, 31, 32],
      note: "Fishing spot 3 at Glimmer Cave."
    },
    {
      map: "glimmer-cave",
      spot: 4,
      x: 31,
      y: 21,
      rod: "super",
      encounters: [4, 5, 6, 31, 32, 33],
      note: "Fishing spot 4 at Glimmer Cave."
    },
    {
      map: "magma-peak",
      spot: 1,
      x: 4,
      y: 6,
      rod: "old",
      encounters: [1, 2, 3],
      note: "Fishing spot 1 at Magma Peak Volcano."
    },
    {
      map: "magma-peak",
      spot: 2,
      x: 13,
      y: 11,
      rod: "good",
      encounters: [1, 2, 3, 4],
      note: "Fishing spot 2 at Magma Peak Volcano."
    },
    {
      map: "magma-peak",
      spot: 3,
      x: 22,
      y: 16,
      rod: "super",
      encounters: [1, 2, 3, 4, 5],
      note: "Fishing spot 3 at Magma Peak Volcano."
    },
    {
      map: "magma-peak",
      spot: 4,
      x: 31,
      y: 21,
      rod: "super",
      encounters: [1, 2, 3, 4, 5, 6],
      note: "Fishing spot 4 at Magma Peak Volcano."
    },
    {
      map: "mirror-lake",
      spot: 1,
      x: 4,
      y: 6,
      rod: "old",
      encounters: [13, 14, 15],
      note: "Fishing spot 1 at Mirror Lake."
    },
    {
      map: "mirror-lake",
      spot: 2,
      x: 13,
      y: 11,
      rod: "good",
      encounters: [13, 14, 15, 19],
      note: "Fishing spot 2 at Mirror Lake."
    },
    {
      map: "mirror-lake",
      spot: 3,
      x: 22,
      y: 16,
      rod: "super",
      encounters: [13, 14, 15, 19, 20],
      note: "Fishing spot 3 at Mirror Lake."
    },
    {
      map: "mirror-lake",
      spot: 4,
      x: 31,
      y: 21,
      rod: "super",
      encounters: [13, 14, 15, 19, 20, 21],
      note: "Fishing spot 4 at Mirror Lake."
    },
    {
      map: "frost-summit",
      spot: 1,
      x: 4,
      y: 6,
      rod: "old",
      encounters: [7, 8, 9],
      note: "Fishing spot 1 at Frost Summit."
    },
    {
      map: "frost-summit",
      spot: 2,
      x: 13,
      y: 11,
      rod: "good",
      encounters: [7, 8, 9, 10],
      note: "Fishing spot 2 at Frost Summit."
    },
    {
      map: "frost-summit",
      spot: 3,
      x: 22,
      y: 16,
      rod: "super",
      encounters: [7, 8, 9, 10, 11],
      note: "Fishing spot 3 at Frost Summit."
    },
    {
      map: "frost-summit",
      spot: 4,
      x: 31,
      y: 21,
      rod: "super",
      encounters: [7, 8, 9, 10, 11, 12],
      note: "Fishing spot 4 at Frost Summit."
    },
    {
      map: "harbor",
      spot: 1,
      x: 4,
      y: 6,
      rod: "old",
      encounters: [16, 17, 18],
      note: "Fishing spot 1 at Boss Harbor."
    },
    {
      map: "harbor",
      spot: 2,
      x: 13,
      y: 11,
      rod: "good",
      encounters: [16, 17, 18, 109],
      note: "Fishing spot 2 at Boss Harbor."
    },
    {
      map: "harbor",
      spot: 3,
      x: 22,
      y: 16,
      rod: "super",
      encounters: [16, 17, 18, 109, 110],
      note: "Fishing spot 3 at Boss Harbor."
    },
    {
      map: "harbor",
      spot: 4,
      x: 31,
      y: 21,
      rod: "super",
      encounters: [16, 17, 18, 109, 110, 111],
      note: "Fishing spot 4 at Boss Harbor."
    },
    {
      map: "champion-hall",
      spot: 1,
      x: 4,
      y: 6,
      rod: "old",
      encounters: [7, 8, 9],
      note: "Fishing spot 1 at Champion Hall."
    },
    {
      map: "champion-hall",
      spot: 2,
      x: 13,
      y: 11,
      rod: "good",
      encounters: [7, 8, 9, 10],
      note: "Fishing spot 2 at Champion Hall."
    },
    {
      map: "champion-hall",
      spot: 3,
      x: 22,
      y: 16,
      rod: "super",
      encounters: [7, 8, 9, 10, 11],
      note: "Fishing spot 3 at Champion Hall."
    },
    {
      map: "champion-hall",
      spot: 4,
      x: 31,
      y: 21,
      rod: "super",
      encounters: [7, 8, 9, 10, 11, 12],
      note: "Fishing spot 4 at Champion Hall."
    }
  ];

})();

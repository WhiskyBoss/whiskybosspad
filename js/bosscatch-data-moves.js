/* BossCatch — move data (216 original moves)
   Copyright (c) WhiskyBoss, All Rights Reserved. Original monsters, names and art.
   Fingerprint: BOSSCATCH-WBP-1003-7A41C9E2 */
(function () {
  'use strict';
  var root = (typeof window !== 'undefined') ? window : globalThis;
  root.WBP = root.WBP || {};
  var BC = root.WBP.BossCatch = root.WBP.BossCatch || {};
  BC.MOVES = [
    {
      id: 1,
      name: "Quick Jab",
      type: "normal",
      category: "physical",
      power: 40,
      accuracy: 100,
      pp: 30,
      priority: 2,
      critStage: 0,
      effect: {
        kind: "paralyze",
        chance: 0,
        stat: "atk",
        stages: 2,
        status: "paralyze",
        healFrac: 0,
        drainFrac: 0,
        recoilFrac: 0,
        hits: 1,
        target: "foe",
        duration: 0
      },
      description: "A normal-type physical technique. It deals 40 base power damage and may inflict paralyze. Favoured by trainers around town routes.",
      anim: {
        color: "#b8b0a0",
        shape: "orb",
        particles: 8,
        shake: 0,
        flash: true,
        keyframes: [
          {
            t: 0,
            scale: 0.4,
            alpha: 0.6
          },
          {
            t: 0.35,
            scale: 1.0,
            alpha: 1
          },
          {
            t: 0.7,
            scale: 1.3,
            alpha: 0.8
          },
          {
            t: 1,
            scale: 1.6,
            alpha: 0
          }
        ]
      },
      sound: {
        wave: "square",
        baseNote: 0,
        notes: [14, 4, 4, 2],
        tempo: 8
      },
      contact: true,
      soundBased: false
    },
    {
      id: 2,
      name: "Body Slammer",
      type: "normal",
      category: "special",
      power: 55,
      accuracy: 100,
      pp: 25,
      priority: 0,
      critStage: 0,
      effect: {
        kind: "stat-down",
        chance: 10,
        stat: "def",
        stages: -1,
        status: null,
        healFrac: 0,
        drainFrac: 0,
        recoilFrac: 0,
        hits: 1,
        target: "foe",
        duration: 0
      },
      description: "A normal-type special technique. It deals 55 base power damage and may inflict stat-down. Favoured by trainers around grassland routes.",
      anim: {
        color: "#b8b0a0",
        shape: "beam",
        particles: 14,
        shake: 1,
        flash: true,
        keyframes: [
          {
            t: 0,
            scale: 0.4,
            alpha: 0.6
          },
          {
            t: 0.35,
            scale: 1.0,
            alpha: 1
          },
          {
            t: 0.7,
            scale: 1.3,
            alpha: 0.8
          },
          {
            t: 1,
            scale: 1.6,
            alpha: 0
          }
        ]
      },
      sound: {
        wave: "triangle",
        baseNote: 4,
        notes: [2, 2, 14, 0],
        tempo: 10
      },
      contact: false,
      soundBased: false
    },
    {
      id: 3,
      name: "Echo Shout",
      type: "normal",
      category: "physical",
      power: 65,
      accuracy: 100,
      pp: 20,
      priority: 0,
      critStage: 0,
      effect: {
        kind: "drain",
        chance: 20,
        stat: "spa",
        stages: 1,
        status: null,
        healFrac: 0,
        drainFrac: 0.5,
        recoilFrac: 0,
        hits: 1,
        target: "foe",
        duration: 0
      },
      description: "A normal-type physical technique. It deals 65 base power damage and may inflict drain. Favoured by trainers around forest routes.",
      anim: {
        color: "#b8b0a0",
        shape: "wave",
        particles: 20,
        shake: 2,
        flash: true,
        keyframes: [
          {
            t: 0,
            scale: 0.4,
            alpha: 0.6
          },
          {
            t: 0.35,
            scale: 1.0,
            alpha: 1
          },
          {
            t: 0.7,
            scale: 1.3,
            alpha: 0.8
          },
          {
            t: 1,
            scale: 1.6,
            alpha: 0
          }
        ]
      },
      sound: {
        wave: "sawtooth",
        baseNote: 7,
        notes: [4, 7, 9, 9],
        tempo: 12
      },
      contact: true,
      soundBased: true
    },
    {
      id: 4,
      name: "Swift Kick",
      type: "normal",
      category: "physical",
      power: 75,
      accuracy: 100,
      pp: 15,
      priority: 0,
      critStage: 1,
      effect: {
        kind: "crit",
        chance: 30,
        stat: "spd",
        stages: 2,
        status: null,
        healFrac: 0,
        drainFrac: 0,
        recoilFrac: 0,
        hits: 1,
        target: "foe",
        duration: 0
      },
      description: "A normal-type physical technique. It deals 75 base power damage and may inflict crit. Favoured by trainers around beach routes.",
      anim: {
        color: "#b8b0a0",
        shape: "shards",
        particles: 26,
        shake: 3,
        flash: true,
        keyframes: [
          {
            t: 0,
            scale: 0.4,
            alpha: 0.6
          },
          {
            t: 0.35,
            scale: 1.0,
            alpha: 1
          },
          {
            t: 0.7,
            scale: 1.3,
            alpha: 0.8
          },
          {
            t: 1,
            scale: 1.6,
            alpha: 0
          }
        ]
      },
      sound: {
        wave: "sine",
        baseNote: 12,
        notes: [2, 2, 9, 12],
        tempo: 14
      },
      contact: true,
      soundBased: false
    },
    {
      id: 5,
      name: "Headlong Rush",
      type: "normal",
      category: "physical",
      power: 85,
      accuracy: 95,
      pp: 15,
      priority: 0,
      critStage: 0,
      effect: {
        kind: "confuse",
        chance: 50,
        stat: "spe",
        stages: 1,
        status: null,
        healFrac: 0,
        drainFrac: 0,
        recoilFrac: 0,
        hits: 1,
        target: "foe",
        duration: 2
      },
      description: "A normal-type physical technique. It deals 85 base power damage and may inflict confuse. Favoured by trainers around cave routes.",
      anim: {
        color: "#b8b0a0",
        shape: "ring",
        particles: 32,
        shake: 4,
        flash: true,
        keyframes: [
          {
            t: 0,
            scale: 0.4,
            alpha: 0.6
          },
          {
            t: 0.35,
            scale: 1.0,
            alpha: 1
          },
          {
            t: 0.7,
            scale: 1.3,
            alpha: 0.8
          },
          {
            t: 1,
            scale: 1.6,
            alpha: 0
          }
        ]
      },
      sound: {
        wave: "square",
        baseNote: 0,
        notes: [12, 9, 0, 14],
        tempo: 8
      },
      contact: true,
      soundBased: false
    },
    {
      id: 6,
      name: "Guard Stance",
      type: "normal",
      category: "status",
      power: 0,
      accuracy: 90,
      pp: 10,
      priority: 0,
      critStage: 0,
      effect: {
        kind: "stat-down",
        chance: 100,
        stat: "acc",
        stages: -1,
        status: null,
        healFrac: 0,
        drainFrac: 0,
        recoilFrac: 0,
        hits: 1,
        target: "foe",
        duration: 0
      },
      description: "A normal-type status technique. It deals no direct damage and may inflict stat-down. Favoured by trainers around volcano routes.",
      anim: {
        color: "#b8b0a0",
        shape: "spiral",
        particles: 38,
        shake: 5,
        flash: false,
        keyframes: [
          {
            t: 0,
            scale: 0.4,
            alpha: 0.6
          },
          {
            t: 0.35,
            scale: 1.0,
            alpha: 1
          },
          {
            t: 0.7,
            scale: 1.3,
            alpha: 0.8
          },
          {
            t: 1,
            scale: 1.6,
            alpha: 0
          }
        ]
      },
      sound: {
        wave: "triangle",
        baseNote: 4,
        notes: [4, 0, 14, 7],
        tempo: 10
      },
      contact: false,
      soundBased: false
    },
    {
      id: 7,
      name: "Cheer Rally",
      type: "normal",
      category: "physical",
      power: 110,
      accuracy: 85,
      pp: 10,
      priority: 0,
      critStage: 0,
      effect: {
        kind: "paralyze",
        chance: 0,
        stat: "atk",
        stages: 2,
        status: "paralyze",
        healFrac: 0,
        drainFrac: 0,
        recoilFrac: 0,
        hits: 1,
        target: "foe",
        duration: 0
      },
      description: "A normal-type physical technique. It deals 110 base power damage and may inflict paralyze. Favoured by trainers around lake routes.",
      anim: {
        color: "#b8b0a0",
        shape: "burst",
        particles: 44,
        shake: 6,
        flash: true,
        keyframes: [
          {
            t: 0,
            scale: 0.4,
            alpha: 0.6
          },
          {
            t: 0.35,
            scale: 1.0,
            alpha: 1
          },
          {
            t: 0.7,
            scale: 1.3,
            alpha: 0.8
          },
          {
            t: 1,
            scale: 1.6,
            alpha: 0
          }
        ]
      },
      sound: {
        wave: "sawtooth",
        baseNote: 7,
        notes: [2, 14, 14, 2],
        tempo: 12
      },
      contact: true,
      soundBased: false
    },
    {
      id: 8,
      name: "Sneak Tap",
      type: "normal",
      category: "special",
      power: 130,
      accuracy: 80,
      pp: 5,
      priority: 0,
      critStage: 0,
      effect: {
        kind: "freeze",
        chance: 10,
        stat: "def",
        stages: 1,
        status: "freeze",
        healFrac: 0,
        drainFrac: 0,
        recoilFrac: 0,
        hits: 1,
        target: "foe",
        duration: 0
      },
      description: "A normal-type special technique. It deals 130 base power damage and may inflict freeze. Favoured by trainers around summit routes.",
      anim: {
        color: "#b8b0a0",
        shape: "rain",
        particles: 50,
        shake: 7,
        flash: true,
        keyframes: [
          {
            t: 0,
            scale: 0.4,
            alpha: 0.6
          },
          {
            t: 0.35,
            scale: 1.0,
            alpha: 1
          },
          {
            t: 0.7,
            scale: 1.3,
            alpha: 0.8
          },
          {
            t: 1,
            scale: 1.6,
            alpha: 0
          }
        ]
      },
      sound: {
        wave: "sine",
        baseNote: 12,
        notes: [9, 14, 7, 2],
        tempo: 14
      },
      contact: false,
      soundBased: false
    },
    {
      id: 9,
      name: "Double Slapstick",
      type: "normal",
      category: "physical",
      power: 40,
      accuracy: 100,
      pp: 30,
      priority: 0,
      critStage: 0,
      effect: {
        kind: "stat-up",
        chance: 20,
        stat: "spa",
        stages: 1,
        status: null,
        healFrac: 0,
        drainFrac: 0,
        recoilFrac: 0,
        hits: 1,
        target: "self",
        duration: 0
      },
      description: "A normal-type physical technique. It deals 40 base power damage and may inflict stat-up. Favoured by trainers around town routes.",
      anim: {
        color: "#b8b0a0",
        shape: "orb",
        particles: 8,
        shake: 0,
        flash: true,
        keyframes: [
          {
            t: 0,
            scale: 0.4,
            alpha: 0.6
          },
          {
            t: 0.35,
            scale: 1.0,
            alpha: 1
          },
          {
            t: 0.7,
            scale: 1.3,
            alpha: 0.8
          },
          {
            t: 1,
            scale: 1.6,
            alpha: 0
          }
        ]
      },
      sound: {
        wave: "square",
        baseNote: 0,
        notes: [4, 4, 0, 0],
        tempo: 8
      },
      contact: true,
      soundBased: false
    },
    {
      id: 10,
      name: "Focus Breath",
      type: "normal",
      category: "special",
      power: 55,
      accuracy: 100,
      pp: 25,
      priority: 0,
      critStage: 0,
      effect: {
        kind: "recoil",
        chance: 30,
        stat: "spd",
        stages: 2,
        status: null,
        healFrac: 0,
        drainFrac: 0,
        recoilFrac: 0.25,
        hits: 1,
        target: "foe",
        duration: 0
      },
      description: "A normal-type special technique. It deals 55 base power damage and may inflict recoil. Favoured by trainers around grassland routes.",
      anim: {
        color: "#b8b0a0",
        shape: "beam",
        particles: 14,
        shake: 1,
        flash: true,
        keyframes: [
          {
            t: 0,
            scale: 0.4,
            alpha: 0.6
          },
          {
            t: 0.35,
            scale: 1.0,
            alpha: 1
          },
          {
            t: 0.7,
            scale: 1.3,
            alpha: 0.8
          },
          {
            t: 1,
            scale: 1.6,
            alpha: 0
          }
        ]
      },
      sound: {
        wave: "triangle",
        baseNote: 4,
        notes: [9, 14, 4, 9],
        tempo: 10
      },
      contact: false,
      soundBased: false
    },
    {
      id: 11,
      name: "Trip Wire",
      type: "normal",
      category: "physical",
      power: 65,
      accuracy: 100,
      pp: 20,
      priority: 1,
      critStage: 0,
      effect: {
        kind: "priority",
        chance: 50,
        stat: "spe",
        stages: 1,
        status: null,
        healFrac: 0,
        drainFrac: 0,
        recoilFrac: 0,
        hits: 1,
        target: "foe",
        duration: 0
      },
      description: "A normal-type physical technique. It deals 65 base power damage and may inflict priority. Favoured by trainers around forest routes.",
      anim: {
        color: "#b8b0a0",
        shape: "wave",
        particles: 20,
        shake: 2,
        flash: true,
        keyframes: [
          {
            t: 0,
            scale: 0.4,
            alpha: 0.6
          },
          {
            t: 0.35,
            scale: 1.0,
            alpha: 1
          },
          {
            t: 0.7,
            scale: 1.3,
            alpha: 0.8
          },
          {
            t: 1,
            scale: 1.6,
            alpha: 0
          }
        ]
      },
      sound: {
        wave: "sawtooth",
        baseNote: 7,
        notes: [7, 2, 2, 2],
        tempo: 12
      },
      contact: true,
      soundBased: false
    },
    {
      id: 12,
      name: "Boomerang Toss",
      type: "normal",
      category: "status",
      power: 0,
      accuracy: 100,
      pp: 15,
      priority: 0,
      critStage: 0,
      effect: {
        kind: "seed",
        chance: 100,
        stat: "acc",
        stages: 1,
        status: null,
        healFrac: 0,
        drainFrac: 0,
        recoilFrac: 0,
        hits: 1,
        target: "foe",
        duration: 5
      },
      description: "A normal-type status technique. It deals no direct damage and may inflict seed. Favoured by trainers around beach routes.",
      anim: {
        color: "#b8b0a0",
        shape: "shards",
        particles: 26,
        shake: 3,
        flash: false,
        keyframes: [
          {
            t: 0,
            scale: 0.4,
            alpha: 0.6
          },
          {
            t: 0.35,
            scale: 1.0,
            alpha: 1
          },
          {
            t: 0.7,
            scale: 1.3,
            alpha: 0.8
          },
          {
            t: 1,
            scale: 1.6,
            alpha: 0
          }
        ]
      },
      sound: {
        wave: "sine",
        baseNote: 12,
        notes: [0, 0, 14, 2],
        tempo: 14
      },
      contact: false,
      soundBased: false
    },
    {
      id: 13,
      name: "Victory Dance",
      type: "normal",
      category: "physical",
      power: 85,
      accuracy: 95,
      pp: 15,
      priority: 0,
      critStage: 0,
      effect: {
        kind: "none",
        chance: 0,
        stat: "atk",
        stages: 2,
        status: null,
        healFrac: 0,
        drainFrac: 0,
        recoilFrac: 0,
        hits: 1,
        target: "foe",
        duration: 0
      },
      description: "A normal-type physical technique. It deals 85 base power damage. Favoured by trainers around cave routes.",
      anim: {
        color: "#b8b0a0",
        shape: "ring",
        particles: 32,
        shake: 4,
        flash: true,
        keyframes: [
          {
            t: 0,
            scale: 0.4,
            alpha: 0.6
          },
          {
            t: 0.35,
            scale: 1.0,
            alpha: 1
          },
          {
            t: 0.7,
            scale: 1.3,
            alpha: 0.8
          },
          {
            t: 1,
            scale: 1.6,
            alpha: 0
          }
        ]
      },
      sound: {
        wave: "square",
        baseNote: 0,
        notes: [12, 9, 7, 9],
        tempo: 8
      },
      contact: true,
      soundBased: false
    },
    {
      id: 14,
      name: "Plain Strike",
      type: "normal",
      category: "special",
      power: 95,
      accuracy: 90,
      pp: 10,
      priority: 0,
      critStage: 0,
      effect: {
        kind: "paralyze",
        chance: 10,
        stat: "def",
        stages: 1,
        status: "paralyze",
        healFrac: 0,
        drainFrac: 0,
        recoilFrac: 0,
        hits: 1,
        target: "foe",
        duration: 0
      },
      description: "A normal-type special technique. It deals 95 base power damage and may inflict paralyze. Favoured by trainers around volcano routes.",
      anim: {
        color: "#b8b0a0",
        shape: "spiral",
        particles: 38,
        shake: 5,
        flash: true,
        keyframes: [
          {
            t: 0,
            scale: 0.4,
            alpha: 0.6
          },
          {
            t: 0.35,
            scale: 1.0,
            alpha: 1
          },
          {
            t: 0.7,
            scale: 1.3,
            alpha: 0.8
          },
          {
            t: 1,
            scale: 1.6,
            alpha: 0
          }
        ]
      },
      sound: {
        wave: "triangle",
        baseNote: 4,
        notes: [12, 9, 0, 0],
        tempo: 10
      },
      contact: false,
      soundBased: false
    },
    {
      id: 15,
      name: "Tumble Roll",
      type: "normal",
      category: "physical",
      power: 110,
      accuracy: 85,
      pp: 10,
      priority: 0,
      critStage: 0,
      effect: {
        kind: "flinch",
        chance: 20,
        stat: "spa",
        stages: 1,
        status: null,
        healFrac: 0,
        drainFrac: 0,
        recoilFrac: 0,
        hits: 1,
        target: "foe",
        duration: 0
      },
      description: "A normal-type physical technique. It deals 110 base power damage and may inflict flinch. Favoured by trainers around lake routes.",
      anim: {
        color: "#b8b0a0",
        shape: "burst",
        particles: 44,
        shake: 6,
        flash: true,
        keyframes: [
          {
            t: 0,
            scale: 0.4,
            alpha: 0.6
          },
          {
            t: 0.35,
            scale: 1.0,
            alpha: 1
          },
          {
            t: 0.7,
            scale: 1.3,
            alpha: 0.8
          },
          {
            t: 1,
            scale: 1.6,
            alpha: 0
          }
        ]
      },
      sound: {
        wave: "sawtooth",
        baseNote: 7,
        notes: [14, 14, 12, 12],
        tempo: 12
      },
      contact: true,
      soundBased: false
    },
    {
      id: 16,
      name: "Shoulder Check",
      type: "normal",
      category: "physical",
      power: 130,
      accuracy: 80,
      pp: 5,
      priority: 0,
      critStage: 0,
      effect: {
        kind: "drain",
        chance: 30,
        stat: "spd",
        stages: 2,
        status: null,
        healFrac: 0,
        drainFrac: 0.5,
        recoilFrac: 0,
        hits: 1,
        target: "foe",
        duration: 0
      },
      description: "A normal-type physical technique. It deals 130 base power damage and may inflict drain. Favoured by trainers around summit routes.",
      anim: {
        color: "#b8b0a0",
        shape: "rain",
        particles: 50,
        shake: 7,
        flash: true,
        keyframes: [
          {
            t: 0,
            scale: 0.4,
            alpha: 0.6
          },
          {
            t: 0.35,
            scale: 1.0,
            alpha: 1
          },
          {
            t: 0.7,
            scale: 1.3,
            alpha: 0.8
          },
          {
            t: 1,
            scale: 1.6,
            alpha: 0
          }
        ]
      },
      sound: {
        wave: "sine",
        baseNote: 12,
        notes: [2, 12, 4, 14],
        tempo: 14
      },
      contact: true,
      soundBased: false
    },
    {
      id: 17,
      name: "Whistle Blast",
      type: "normal",
      category: "physical",
      power: 40,
      accuracy: 100,
      pp: 30,
      priority: 0,
      critStage: 0,
      effect: {
        kind: "multi",
        chance: 50,
        stat: "spe",
        stages: 1,
        status: null,
        healFrac: 0,
        drainFrac: 0,
        recoilFrac: 0,
        hits: 2,
        target: "foe",
        duration: 0
      },
      description: "A normal-type physical technique. It deals 40 base power damage and may inflict multi. Favoured by trainers around town routes.",
      anim: {
        color: "#b8b0a0",
        shape: "orb",
        particles: 8,
        shake: 0,
        flash: true,
        keyframes: [
          {
            t: 0,
            scale: 0.4,
            alpha: 0.6
          },
          {
            t: 0.35,
            scale: 1.0,
            alpha: 1
          },
          {
            t: 0.7,
            scale: 1.3,
            alpha: 0.8
          },
          {
            t: 1,
            scale: 1.6,
            alpha: 0
          }
        ]
      },
      sound: {
        wave: "square",
        baseNote: 0,
        notes: [0, 0, 9, 7],
        tempo: 8
      },
      contact: true,
      soundBased: false
    },
    {
      id: 18,
      name: "Feint Step",
      type: "normal",
      category: "status",
      power: 0,
      accuracy: 90,
      pp: 25,
      priority: 0,
      critStage: 0,
      effect: {
        kind: "trap",
        chance: 100,
        stat: "acc",
        stages: 1,
        status: null,
        healFrac: 0,
        drainFrac: 0,
        recoilFrac: 0,
        hits: 1,
        target: "foe",
        duration: 3
      },
      description: "A normal-type status technique. It deals no direct damage and may inflict trap. Favoured by trainers around grassland routes.",
      anim: {
        color: "#b8b0a0",
        shape: "beam",
        particles: 14,
        shake: 1,
        flash: false,
        keyframes: [
          {
            t: 0,
            scale: 0.4,
            alpha: 0.6
          },
          {
            t: 0.35,
            scale: 1.0,
            alpha: 1
          },
          {
            t: 0.7,
            scale: 1.3,
            alpha: 0.8
          },
          {
            t: 1,
            scale: 1.6,
            alpha: 0
          }
        ]
      },
      sound: {
        wave: "triangle",
        baseNote: 4,
        notes: [14, 0, 14, 14],
        tempo: 10
      },
      contact: false,
      soundBased: false
    },
    {
      id: 19,
      name: "Comet Punchline",
      type: "normal",
      category: "physical",
      power: 65,
      accuracy: 100,
      pp: 20,
      priority: 0,
      critStage: 0,
      effect: {
        kind: "none",
        chance: 0,
        stat: "atk",
        stages: 2,
        status: null,
        healFrac: 0,
        drainFrac: 0,
        recoilFrac: 0,
        hits: 1,
        target: "foe",
        duration: 0
      },
      description: "A normal-type physical technique. It deals 65 base power damage. Favoured by trainers around forest routes.",
      anim: {
        color: "#b8b0a0",
        shape: "wave",
        particles: 20,
        shake: 2,
        flash: true,
        keyframes: [
          {
            t: 0,
            scale: 0.4,
            alpha: 0.6
          },
          {
            t: 0.35,
            scale: 1.0,
            alpha: 1
          },
          {
            t: 0.7,
            scale: 1.3,
            alpha: 0.8
          },
          {
            t: 1,
            scale: 1.6,
            alpha: 0
          }
        ]
      },
      sound: {
        wave: "sawtooth",
        baseNote: 7,
        notes: [9, 0, 4, 7],
        tempo: 12
      },
      contact: true,
      soundBased: false
    },
    {
      id: 20,
      name: "Last Stand",
      type: "normal",
      category: "special",
      power: 75,
      accuracy: 100,
      pp: 15,
      priority: 0,
      critStage: 0,
      effect: {
        kind: "burn",
        chance: 10,
        stat: "def",
        stages: 1,
        status: "burn",
        healFrac: 0,
        drainFrac: 0,
        recoilFrac: 0,
        hits: 1,
        target: "foe",
        duration: 0
      },
      description: "A normal-type special technique. It deals 75 base power damage and may inflict burn. Favoured by trainers around beach routes.",
      anim: {
        color: "#b8b0a0",
        shape: "shards",
        particles: 26,
        shake: 3,
        flash: true,
        keyframes: [
          {
            t: 0,
            scale: 0.4,
            alpha: 0.6
          },
          {
            t: 0.35,
            scale: 1.0,
            alpha: 1
          },
          {
            t: 0.7,
            scale: 1.3,
            alpha: 0.8
          },
          {
            t: 1,
            scale: 1.6,
            alpha: 0
          }
        ]
      },
      sound: {
        wave: "sine",
        baseNote: 12,
        notes: [12, 14, 9, 0],
        tempo: 14
      },
      contact: false,
      soundBased: false
    },
    {
      id: 21,
      name: "Picnic Toss",
      type: "normal",
      category: "physical",
      power: 85,
      accuracy: 95,
      pp: 15,
      priority: 0,
      critStage: 0,
      effect: {
        kind: "paralyze",
        chance: 20,
        stat: "spa",
        stages: 1,
        status: "paralyze",
        healFrac: 0,
        drainFrac: 0,
        recoilFrac: 0,
        hits: 1,
        target: "foe",
        duration: 0
      },
      description: "A normal-type physical technique. It deals 85 base power damage and may inflict paralyze. Favoured by trainers around cave routes.",
      anim: {
        color: "#b8b0a0",
        shape: "ring",
        particles: 32,
        shake: 4,
        flash: true,
        keyframes: [
          {
            t: 0,
            scale: 0.4,
            alpha: 0.6
          },
          {
            t: 0.35,
            scale: 1.0,
            alpha: 1
          },
          {
            t: 0.7,
            scale: 1.3,
            alpha: 0.8
          },
          {
            t: 1,
            scale: 1.6,
            alpha: 0
          }
        ]
      },
      sound: {
        wave: "square",
        baseNote: 0,
        notes: [4, 9, 0, 14],
        tempo: 8
      },
      contact: true,
      soundBased: false
    },
    {
      id: 22,
      name: "Sturdy Shove",
      type: "normal",
      category: "special",
      power: 95,
      accuracy: 90,
      pp: 10,
      priority: 0,
      critStage: 0,
      effect: {
        kind: "stat-down",
        chance: 30,
        stat: "spd",
        stages: -2,
        status: null,
        healFrac: 0,
        drainFrac: 0,
        recoilFrac: 0,
        hits: 1,
        target: "foe",
        duration: 0
      },
      description: "A normal-type special technique. It deals 95 base power damage and may inflict stat-down. Favoured by trainers around volcano routes.",
      anim: {
        color: "#b8b0a0",
        shape: "spiral",
        particles: 38,
        shake: 5,
        flash: true,
        keyframes: [
          {
            t: 0,
            scale: 0.4,
            alpha: 0.6
          },
          {
            t: 0.35,
            scale: 1.0,
            alpha: 1
          },
          {
            t: 0.7,
            scale: 1.3,
            alpha: 0.8
          },
          {
            t: 1,
            scale: 1.6,
            alpha: 0
          }
        ]
      },
      sound: {
        wave: "triangle",
        baseNote: 4,
        notes: [14, 14, 7, 14],
        tempo: 10
      },
      contact: false,
      soundBased: false
    },
    {
      id: 23,
      name: "Mirror Pose",
      type: "normal",
      category: "physical",
      power: 110,
      accuracy: 85,
      pp: 10,
      priority: 0,
      critStage: 0,
      effect: {
        kind: "drain",
        chance: 50,
        stat: "spe",
        stages: 1,
        status: null,
        healFrac: 0,
        drainFrac: 0.5,
        recoilFrac: 0,
        hits: 1,
        target: "foe",
        duration: 0
      },
      description: "A normal-type physical technique. It deals 110 base power damage and may inflict drain. Favoured by trainers around lake routes.",
      anim: {
        color: "#b8b0a0",
        shape: "burst",
        particles: 44,
        shake: 6,
        flash: true,
        keyframes: [
          {
            t: 0,
            scale: 0.4,
            alpha: 0.6
          },
          {
            t: 0.35,
            scale: 1.0,
            alpha: 1
          },
          {
            t: 0.7,
            scale: 1.3,
            alpha: 0.8
          },
          {
            t: 1,
            scale: 1.6,
            alpha: 0
          }
        ]
      },
      sound: {
        wave: "sawtooth",
        baseNote: 7,
        notes: [9, 9, 9, 2],
        tempo: 12
      },
      contact: true,
      soundBased: false
    },
    {
      id: 24,
      name: "Finale Flourish",
      type: "normal",
      category: "status",
      power: 0,
      accuracy: 100,
      pp: 5,
      priority: 0,
      critStage: 1,
      effect: {
        kind: "crit",
        chance: 100,
        stat: "acc",
        stages: 1,
        status: null,
        healFrac: 0,
        drainFrac: 0,
        recoilFrac: 0,
        hits: 1,
        target: "foe",
        duration: 0
      },
      description: "A normal-type status technique. It deals no direct damage and may inflict crit. Favoured by trainers around summit routes.",
      anim: {
        color: "#b8b0a0",
        shape: "rain",
        particles: 50,
        shake: 7,
        flash: false,
        keyframes: [
          {
            t: 0,
            scale: 0.4,
            alpha: 0.6
          },
          {
            t: 0.35,
            scale: 1.0,
            alpha: 1
          },
          {
            t: 0.7,
            scale: 1.3,
            alpha: 0.8
          },
          {
            t: 1,
            scale: 1.6,
            alpha: 0
          }
        ]
      },
      sound: {
        wave: "sine",
        baseNote: 12,
        notes: [2, 9, 7, 7],
        tempo: 14
      },
      contact: false,
      soundBased: false
    },
    {
      id: 25,
      name: "Cinder Lash",
      type: "fire",
      category: "physical",
      power: 40,
      accuracy: 100,
      pp: 30,
      priority: 0,
      critStage: 0,
      effect: {
        kind: "burn",
        chance: 0,
        stat: "atk",
        stages: 2,
        status: "burn",
        healFrac: 0,
        drainFrac: 0,
        recoilFrac: 0,
        hits: 1,
        target: "foe",
        duration: 0
      },
      description: "A fire-type physical technique. It deals 40 base power damage and may inflict burn. Favoured by trainers around town routes.",
      anim: {
        color: "#e8641e",
        shape: "orb",
        particles: 8,
        shake: 0,
        flash: true,
        keyframes: [
          {
            t: 0,
            scale: 0.4,
            alpha: 0.6
          },
          {
            t: 0.35,
            scale: 1.0,
            alpha: 1
          },
          {
            t: 0.7,
            scale: 1.3,
            alpha: 0.8
          },
          {
            t: 1,
            scale: 1.6,
            alpha: 0
          }
        ]
      },
      sound: {
        wave: "square",
        baseNote: 0,
        notes: [12, 2, 14, 14],
        tempo: 8
      },
      contact: true,
      soundBased: false
    },
    {
      id: 26,
      name: "Ember Spray",
      type: "fire",
      category: "special",
      power: 55,
      accuracy: 100,
      pp: 25,
      priority: 0,
      critStage: 0,
      effect: {
        kind: "freeze",
        chance: 10,
        stat: "def",
        stages: 1,
        status: "freeze",
        healFrac: 0,
        drainFrac: 0,
        recoilFrac: 0,
        hits: 1,
        target: "foe",
        duration: 0
      },
      description: "A fire-type special technique. It deals 55 base power damage and may inflict freeze. Favoured by trainers around grassland routes.",
      anim: {
        color: "#e8641e",
        shape: "beam",
        particles: 14,
        shake: 1,
        flash: true,
        keyframes: [
          {
            t: 0,
            scale: 0.4,
            alpha: 0.6
          },
          {
            t: 0.35,
            scale: 1.0,
            alpha: 1
          },
          {
            t: 0.7,
            scale: 1.3,
            alpha: 0.8
          },
          {
            t: 1,
            scale: 1.6,
            alpha: 0
          }
        ]
      },
      sound: {
        wave: "triangle",
        baseNote: 4,
        notes: [7, 0, 0, 0],
        tempo: 10
      },
      contact: false,
      soundBased: false
    },
    {
      id: 27,
      name: "Magma Surge",
      type: "fire",
      category: "physical",
      power: 65,
      accuracy: 100,
      pp: 20,
      priority: 0,
      critStage: 0,
      effect: {
        kind: "stat-up",
        chance: 20,
        stat: "spa",
        stages: 1,
        status: null,
        healFrac: 0,
        drainFrac: 0,
        recoilFrac: 0,
        hits: 1,
        target: "self",
        duration: 0
      },
      description: "A fire-type physical technique. It deals 65 base power damage and may inflict stat-up. Favoured by trainers around forest routes.",
      anim: {
        color: "#e8641e",
        shape: "wave",
        particles: 20,
        shake: 2,
        flash: true,
        keyframes: [
          {
            t: 0,
            scale: 0.4,
            alpha: 0.6
          },
          {
            t: 0.35,
            scale: 1.0,
            alpha: 1
          },
          {
            t: 0.7,
            scale: 1.3,
            alpha: 0.8
          },
          {
            t: 1,
            scale: 1.6,
            alpha: 0
          }
        ]
      },
      sound: {
        wave: "sawtooth",
        baseNote: 7,
        notes: [7, 12, 0, 12],
        tempo: 12
      },
      contact: true,
      soundBased: false
    },
    {
      id: 28,
      name: "Flame Waltz",
      type: "fire",
      category: "physical",
      power: 75,
      accuracy: 100,
      pp: 15,
      priority: 0,
      critStage: 0,
      effect: {
        kind: "recoil",
        chance: 30,
        stat: "spd",
        stages: 2,
        status: null,
        healFrac: 0,
        drainFrac: 0,
        recoilFrac: 0.25,
        hits: 1,
        target: "foe",
        duration: 0
      },
      description: "A fire-type physical technique. It deals 75 base power damage and may inflict recoil. Favoured by trainers around beach routes.",
      anim: {
        color: "#e8641e",
        shape: "shards",
        particles: 26,
        shake: 3,
        flash: true,
        keyframes: [
          {
            t: 0,
            scale: 0.4,
            alpha: 0.6
          },
          {
            t: 0.35,
            scale: 1.0,
            alpha: 1
          },
          {
            t: 0.7,
            scale: 1.3,
            alpha: 0.8
          },
          {
            t: 1,
            scale: 1.6,
            alpha: 0
          }
        ]
      },
      sound: {
        wave: "sine",
        baseNote: 12,
        notes: [4, 14, 7, 0],
        tempo: 14
      },
      contact: true,
      soundBased: false
    },
    {
      id: 29,
      name: "Ash Cloud",
      type: "fire",
      category: "physical",
      power: 85,
      accuracy: 95,
      pp: 15,
      priority: 1,
      critStage: 0,
      effect: {
        kind: "priority",
        chance: 50,
        stat: "spe",
        stages: 1,
        status: null,
        healFrac: 0,
        drainFrac: 0,
        recoilFrac: 0,
        hits: 1,
        target: "foe",
        duration: 0
      },
      description: "A fire-type physical technique. It deals 85 base power damage and may inflict priority. Favoured by trainers around cave routes.",
      anim: {
        color: "#e8641e",
        shape: "ring",
        particles: 32,
        shake: 4,
        flash: true,
        keyframes: [
          {
            t: 0,
            scale: 0.4,
            alpha: 0.6
          },
          {
            t: 0.35,
            scale: 1.0,
            alpha: 1
          },
          {
            t: 0.7,
            scale: 1.3,
            alpha: 0.8
          },
          {
            t: 1,
            scale: 1.6,
            alpha: 0
          }
        ]
      },
      sound: {
        wave: "square",
        baseNote: 0,
        notes: [4, 9, 9, 12],
        tempo: 8
      },
      contact: true,
      soundBased: false
    },
    {
      id: 30,
      name: "Kindling Kick",
      type: "fire",
      category: "status",
      power: 0,
      accuracy: 90,
      pp: 10,
      priority: 0,
      critStage: 0,
      effect: {
        kind: "seed",
        chance: 100,
        stat: "acc",
        stages: 1,
        status: null,
        healFrac: 0,
        drainFrac: 0,
        recoilFrac: 0,
        hits: 1,
        target: "foe",
        duration: 3
      },
      description: "A fire-type status technique. It deals no direct damage and may inflict seed. Favoured by trainers around volcano routes.",
      anim: {
        color: "#e8641e",
        shape: "spiral",
        particles: 38,
        shake: 5,
        flash: false,
        keyframes: [
          {
            t: 0,
            scale: 0.4,
            alpha: 0.6
          },
          {
            t: 0.35,
            scale: 1.0,
            alpha: 1
          },
          {
            t: 0.7,
            scale: 1.3,
            alpha: 0.8
          },
          {
            t: 1,
            scale: 1.6,
            alpha: 0
          }
        ]
      },
      sound: {
        wave: "triangle",
        baseNote: 4,
        notes: [7, 0, 12, 7],
        tempo: 10
      },
      contact: false,
      soundBased: false
    },
    {
      id: 31,
      name: "Blaze Horn",
      type: "fire",
      category: "physical",
      power: 110,
      accuracy: 85,
      pp: 10,
      priority: 0,
      critStage: 0,
      effect: {
        kind: "none",
        chance: 0,
        stat: "atk",
        stages: 2,
        status: null,
        healFrac: 0,
        drainFrac: 0,
        recoilFrac: 0,
        hits: 1,
        target: "foe",
        duration: 0
      },
      description: "A fire-type physical technique. It deals 110 base power damage. Favoured by trainers around lake routes.",
      anim: {
        color: "#e8641e",
        shape: "burst",
        particles: 44,
        shake: 6,
        flash: true,
        keyframes: [
          {
            t: 0,
            scale: 0.4,
            alpha: 0.6
          },
          {
            t: 0.35,
            scale: 1.0,
            alpha: 1
          },
          {
            t: 0.7,
            scale: 1.3,
            alpha: 0.8
          },
          {
            t: 1,
            scale: 1.6,
            alpha: 0
          }
        ]
      },
      sound: {
        wave: "sawtooth",
        baseNote: 7,
        notes: [14, 12, 12, 0],
        tempo: 12
      },
      contact: true,
      soundBased: false
    },
    {
      id: 32,
      name: "Solar Flarelet",
      type: "fire",
      category: "special",
      power: 130,
      accuracy: 80,
      pp: 5,
      priority: 0,
      critStage: 0,
      effect: {
        kind: "paralyze",
        chance: 10,
        stat: "def",
        stages: 1,
        status: "paralyze",
        healFrac: 0,
        drainFrac: 0,
        recoilFrac: 0,
        hits: 1,
        target: "foe",
        duration: 0
      },
      description: "A fire-type special technique. It deals 130 base power damage and may inflict paralyze. Favoured by trainers around summit routes.",
      anim: {
        color: "#e8641e",
        shape: "rain",
        particles: 50,
        shake: 7,
        flash: true,
        keyframes: [
          {
            t: 0,
            scale: 0.4,
            alpha: 0.6
          },
          {
            t: 0.35,
            scale: 1.0,
            alpha: 1
          },
          {
            t: 0.7,
            scale: 1.3,
            alpha: 0.8
          },
          {
            t: 1,
            scale: 1.6,
            alpha: 0
          }
        ]
      },
      sound: {
        wave: "sine",
        baseNote: 12,
        notes: [2, 4, 9, 0],
        tempo: 14
      },
      contact: false,
      soundBased: false
    },
    {
      id: 33,
      name: "Charcoal Toss",
      type: "fire",
      category: "physical",
      power: 40,
      accuracy: 100,
      pp: 30,
      priority: 0,
      critStage: 0,
      effect: {
        kind: "flinch",
        chance: 20,
        stat: "spa",
        stages: 1,
        status: null,
        healFrac: 0,
        drainFrac: 0,
        recoilFrac: 0,
        hits: 1,
        target: "foe",
        duration: 0
      },
      description: "A fire-type physical technique. It deals 40 base power damage and may inflict flinch. Favoured by trainers around town routes.",
      anim: {
        color: "#e8641e",
        shape: "orb",
        particles: 8,
        shake: 0,
        flash: true,
        keyframes: [
          {
            t: 0,
            scale: 0.4,
            alpha: 0.6
          },
          {
            t: 0.35,
            scale: 1.0,
            alpha: 1
          },
          {
            t: 0.7,
            scale: 1.3,
            alpha: 0.8
          },
          {
            t: 1,
            scale: 1.6,
            alpha: 0
          }
        ]
      },
      sound: {
        wave: "square",
        baseNote: 0,
        notes: [0, 14, 7, 4],
        tempo: 8
      },
      contact: true,
      soundBased: false
    },
    {
      id: 34,
      name: "Inferno Spiral",
      type: "fire",
      category: "special",
      power: 55,
      accuracy: 100,
      pp: 25,
      priority: 0,
      critStage: 0,
      effect: {
        kind: "drain",
        chance: 30,
        stat: "spd",
        stages: 2,
        status: null,
        healFrac: 0,
        drainFrac: 0.5,
        recoilFrac: 0,
        hits: 1,
        target: "foe",
        duration: 0
      },
      description: "A fire-type special technique. It deals 55 base power damage and may inflict drain. Favoured by trainers around grassland routes.",
      anim: {
        color: "#e8641e",
        shape: "beam",
        particles: 14,
        shake: 1,
        flash: true,
        keyframes: [
          {
            t: 0,
            scale: 0.4,
            alpha: 0.6
          },
          {
            t: 0.35,
            scale: 1.0,
            alpha: 1
          },
          {
            t: 0.7,
            scale: 1.3,
            alpha: 0.8
          },
          {
            t: 1,
            scale: 1.6,
            alpha: 0
          }
        ]
      },
      sound: {
        wave: "triangle",
        baseNote: 4,
        notes: [14, 14, 7, 9],
        tempo: 10
      },
      contact: false,
      soundBased: false
    },
    {
      id: 35,
      name: "Warmth Veil",
      type: "fire",
      category: "physical",
      power: 65,
      accuracy: 100,
      pp: 20,
      priority: 0,
      critStage: 0,
      effect: {
        kind: "multi",
        chance: 50,
        stat: "spe",
        stages: 1,
        status: null,
        healFrac: 0,
        drainFrac: 0,
        recoilFrac: 0,
        hits: 4,
        target: "foe",
        duration: 0
      },
      description: "A fire-type physical technique. It deals 65 base power damage and may inflict multi. Favoured by trainers around forest routes.",
      anim: {
        color: "#e8641e",
        shape: "wave",
        particles: 20,
        shake: 2,
        flash: true,
        keyframes: [
          {
            t: 0,
            scale: 0.4,
            alpha: 0.6
          },
          {
            t: 0.35,
            scale: 1.0,
            alpha: 1
          },
          {
            t: 0.7,
            scale: 1.3,
            alpha: 0.8
          },
          {
            t: 1,
            scale: 1.6,
            alpha: 0
          }
        ]
      },
      sound: {
        wave: "sawtooth",
        baseNote: 7,
        notes: [0, 0, 14, 7],
        tempo: 12
      },
      contact: true,
      soundBased: false
    },
    {
      id: 36,
      name: "Scorch Mark",
      type: "fire",
      category: "status",
      power: 0,
      accuracy: 100,
      pp: 15,
      priority: 0,
      critStage: 0,
      effect: {
        kind: "trap",
        chance: 100,
        stat: "acc",
        stages: 1,
        status: null,
        healFrac: 0,
        drainFrac: 0,
        recoilFrac: 0,
        hits: 1,
        target: "foe",
        duration: 5
      },
      description: "A fire-type status technique. It deals no direct damage and may inflict trap. Favoured by trainers around beach routes.",
      anim: {
        color: "#e8641e",
        shape: "shards",
        particles: 26,
        shake: 3,
        flash: false,
        keyframes: [
          {
            t: 0,
            scale: 0.4,
            alpha: 0.6
          },
          {
            t: 0.35,
            scale: 1.0,
            alpha: 1
          },
          {
            t: 0.7,
            scale: 1.3,
            alpha: 0.8
          },
          {
            t: 1,
            scale: 1.6,
            alpha: 0
          }
        ]
      },
      sound: {
        wave: "sine",
        baseNote: 12,
        notes: [2, 14, 14, 14],
        tempo: 14
      },
      contact: false,
      soundBased: false
    },
    {
      id: 37,
      name: "Pyre Dance",
      type: "fire",
      category: "physical",
      power: 85,
      accuracy: 95,
      pp: 15,
      priority: 0,
      critStage: 0,
      effect: {
        kind: "none",
        chance: 0,
        stat: "atk",
        stages: 2,
        status: null,
        healFrac: 0,
        drainFrac: 0,
        recoilFrac: 0,
        hits: 1,
        target: "foe",
        duration: 0
      },
      description: "A fire-type physical technique. It deals 85 base power damage. Favoured by trainers around cave routes.",
      anim: {
        color: "#e8641e",
        shape: "ring",
        particles: 32,
        shake: 4,
        flash: true,
        keyframes: [
          {
            t: 0,
            scale: 0.4,
            alpha: 0.6
          },
          {
            t: 0.35,
            scale: 1.0,
            alpha: 1
          },
          {
            t: 0.7,
            scale: 1.3,
            alpha: 0.8
          },
          {
            t: 1,
            scale: 1.6,
            alpha: 0
          }
        ]
      },
      sound: {
        wave: "square",
        baseNote: 0,
        notes: [0, 12, 0, 2],
        tempo: 8
      },
      contact: true,
      soundBased: false
    },
    {
      id: 38,
      name: "Heat Mirage",
      type: "fire",
      category: "special",
      power: 95,
      accuracy: 90,
      pp: 10,
      priority: 0,
      critStage: 0,
      effect: {
        kind: "burn",
        chance: 10,
        stat: "def",
        stages: 1,
        status: "burn",
        healFrac: 0,
        drainFrac: 0,
        recoilFrac: 0,
        hits: 1,
        target: "foe",
        duration: 0
      },
      description: "A fire-type special technique. It deals 95 base power damage and may inflict burn. Favoured by trainers around volcano routes.",
      anim: {
        color: "#e8641e",
        shape: "spiral",
        particles: 38,
        shake: 5,
        flash: true,
        keyframes: [
          {
            t: 0,
            scale: 0.4,
            alpha: 0.6
          },
          {
            t: 0.35,
            scale: 1.0,
            alpha: 1
          },
          {
            t: 0.7,
            scale: 1.3,
            alpha: 0.8
          },
          {
            t: 1,
            scale: 1.6,
            alpha: 0
          }
        ]
      },
      sound: {
        wave: "triangle",
        baseNote: 4,
        notes: [0, 12, 7, 0],
        tempo: 10
      },
      contact: false,
      soundBased: false
    },
    {
      id: 39,
      name: "Coal Cannon",
      type: "fire",
      category: "physical",
      power: 110,
      accuracy: 85,
      pp: 10,
      priority: 0,
      critStage: 0,
      effect: {
        kind: "burn",
        chance: 20,
        stat: "spa",
        stages: 1,
        status: "burn",
        healFrac: 0,
        drainFrac: 0,
        recoilFrac: 0,
        hits: 1,
        target: "foe",
        duration: 0
      },
      description: "A fire-type physical technique. It deals 110 base power damage and may inflict burn. Favoured by trainers around lake routes.",
      anim: {
        color: "#e8641e",
        shape: "burst",
        particles: 44,
        shake: 6,
        flash: true,
        keyframes: [
          {
            t: 0,
            scale: 0.4,
            alpha: 0.6
          },
          {
            t: 0.35,
            scale: 1.0,
            alpha: 1
          },
          {
            t: 0.7,
            scale: 1.3,
            alpha: 0.8
          },
          {
            t: 1,
            scale: 1.6,
            alpha: 0
          }
        ]
      },
      sound: {
        wave: "sawtooth",
        baseNote: 7,
        notes: [14, 7, 7, 0],
        tempo: 12
      },
      contact: true,
      soundBased: false
    },
    {
      id: 40,
      name: "Wildfire Rush",
      type: "fire",
      category: "physical",
      power: 130,
      accuracy: 80,
      pp: 5,
      priority: 0,
      critStage: 0,
      effect: {
        kind: "stat-down",
        chance: 30,
        stat: "spd",
        stages: -2,
        status: null,
        healFrac: 0,
        drainFrac: 0,
        recoilFrac: 0,
        hits: 1,
        target: "foe",
        duration: 0
      },
      description: "A fire-type physical technique. It deals 130 base power damage and may inflict stat-down. Favoured by trainers around summit routes.",
      anim: {
        color: "#e8641e",
        shape: "rain",
        particles: 50,
        shake: 7,
        flash: true,
        keyframes: [
          {
            t: 0,
            scale: 0.4,
            alpha: 0.6
          },
          {
            t: 0.35,
            scale: 1.0,
            alpha: 1
          },
          {
            t: 0.7,
            scale: 1.3,
            alpha: 0.8
          },
          {
            t: 1,
            scale: 1.6,
            alpha: 0
          }
        ]
      },
      sound: {
        wave: "sine",
        baseNote: 12,
        notes: [14, 2, 2, 4],
        tempo: 14
      },
      contact: true,
      soundBased: false
    },
    {
      id: 41,
      name: "Soot Veil",
      type: "fire",
      category: "physical",
      power: 40,
      accuracy: 100,
      pp: 30,
      priority: 0,
      critStage: 0,
      effect: {
        kind: "drain",
        chance: 50,
        stat: "spe",
        stages: 1,
        status: null,
        healFrac: 0,
        drainFrac: 0.5,
        recoilFrac: 0,
        hits: 1,
        target: "foe",
        duration: 0
      },
      description: "A fire-type physical technique. It deals 40 base power damage and may inflict drain. Favoured by trainers around town routes.",
      anim: {
        color: "#e8641e",
        shape: "orb",
        particles: 8,
        shake: 0,
        flash: true,
        keyframes: [
          {
            t: 0,
            scale: 0.4,
            alpha: 0.6
          },
          {
            t: 0.35,
            scale: 1.0,
            alpha: 1
          },
          {
            t: 0.7,
            scale: 1.3,
            alpha: 0.8
          },
          {
            t: 1,
            scale: 1.6,
            alpha: 0
          }
        ]
      },
      sound: {
        wave: "square",
        baseNote: 0,
        notes: [2, 14, 14, 0],
        tempo: 8
      },
      contact: true,
      soundBased: false
    },
    {
      id: 42,
      name: "Furnace Breath",
      type: "fire",
      category: "status",
      power: 0,
      accuracy: 90,
      pp: 25,
      priority: 0,
      critStage: 1,
      effect: {
        kind: "crit",
        chance: 100,
        stat: "acc",
        stages: 1,
        status: null,
        healFrac: 0,
        drainFrac: 0,
        recoilFrac: 0,
        hits: 1,
        target: "foe",
        duration: 0
      },
      description: "A fire-type status technique. It deals no direct damage and may inflict crit. Favoured by trainers around grassland routes.",
      anim: {
        color: "#e8641e",
        shape: "beam",
        particles: 14,
        shake: 1,
        flash: false,
        keyframes: [
          {
            t: 0,
            scale: 0.4,
            alpha: 0.6
          },
          {
            t: 0.35,
            scale: 1.0,
            alpha: 1
          },
          {
            t: 0.7,
            scale: 1.3,
            alpha: 0.8
          },
          {
            t: 1,
            scale: 1.6,
            alpha: 0
          }
        ]
      },
      sound: {
        wave: "triangle",
        baseNote: 4,
        notes: [2, 2, 2, 0],
        tempo: 10
      },
      contact: false,
      soundBased: false
    },
    {
      id: 43,
      name: "Spark Shower",
      type: "fire",
      category: "physical",
      power: 65,
      accuracy: 100,
      pp: 20,
      priority: 0,
      critStage: 0,
      effect: {
        kind: "confuse",
        chance: 0,
        stat: "atk",
        stages: 2,
        status: null,
        healFrac: 0,
        drainFrac: 0,
        recoilFrac: 0,
        hits: 1,
        target: "foe",
        duration: 4
      },
      description: "A fire-type physical technique. It deals 65 base power damage and may inflict confuse. Favoured by trainers around forest routes.",
      anim: {
        color: "#e8641e",
        shape: "wave",
        particles: 20,
        shake: 2,
        flash: true,
        keyframes: [
          {
            t: 0,
            scale: 0.4,
            alpha: 0.6
          },
          {
            t: 0.35,
            scale: 1.0,
            alpha: 1
          },
          {
            t: 0.7,
            scale: 1.3,
            alpha: 0.8
          },
          {
            t: 1,
            scale: 1.6,
            alpha: 0
          }
        ]
      },
      sound: {
        wave: "sawtooth",
        baseNote: 7,
        notes: [0, 14, 2, 12],
        tempo: 12
      },
      contact: true,
      soundBased: false
    },
    {
      id: 44,
      name: "Blast Furnace",
      type: "fire",
      category: "special",
      power: 75,
      accuracy: 100,
      pp: 15,
      priority: 0,
      critStage: 0,
      effect: {
        kind: "none",
        chance: 0,
        stat: "def",
        stages: 1,
        status: null,
        healFrac: 0,
        drainFrac: 0,
        recoilFrac: 0,
        hits: 1,
        target: "foe",
        duration: 0
      },
      description: "A fire-type special technique. It deals 75 base power damage. Favoured by trainers around beach routes.",
      anim: {
        color: "#e8641e",
        shape: "shards",
        particles: 26,
        shake: 3,
        flash: true,
        keyframes: [
          {
            t: 0,
            scale: 0.4,
            alpha: 0.6
          },
          {
            t: 0.35,
            scale: 1.0,
            alpha: 1
          },
          {
            t: 0.7,
            scale: 1.3,
            alpha: 0.8
          },
          {
            t: 1,
            scale: 1.6,
            alpha: 0
          }
        ]
      },
      sound: {
        wave: "sine",
        baseNote: 12,
        notes: [9, 14, 7, 9],
        tempo: 14
      },
      contact: false,
      soundBased: false
    },
    {
      id: 45,
      name: "Ember Guard",
      type: "fire",
      category: "physical",
      power: 85,
      accuracy: 95,
      pp: 15,
      priority: 0,
      critStage: 0,
      effect: {
        kind: "burn",
        chance: 20,
        stat: "spa",
        stages: 1,
        status: "burn",
        healFrac: 0,
        drainFrac: 0,
        recoilFrac: 0,
        hits: 1,
        target: "foe",
        duration: 0
      },
      description: "A fire-type physical technique. It deals 85 base power damage and may inflict burn. Favoured by trainers around cave routes.",
      anim: {
        color: "#e8641e",
        shape: "ring",
        particles: 32,
        shake: 4,
        flash: true,
        keyframes: [
          {
            t: 0,
            scale: 0.4,
            alpha: 0.6
          },
          {
            t: 0.35,
            scale: 1.0,
            alpha: 1
          },
          {
            t: 0.7,
            scale: 1.3,
            alpha: 0.8
          },
          {
            t: 1,
            scale: 1.6,
            alpha: 0
          }
        ]
      },
      sound: {
        wave: "square",
        baseNote: 0,
        notes: [12, 12, 9, 7],
        tempo: 8
      },
      contact: true,
      soundBased: false
    },
    {
      id: 46,
      name: "Cinder Rain",
      type: "fire",
      category: "special",
      power: 95,
      accuracy: 90,
      pp: 10,
      priority: 0,
      critStage: 0,
      effect: {
        kind: "freeze",
        chance: 30,
        stat: "spd",
        stages: 2,
        status: "freeze",
        healFrac: 0,
        drainFrac: 0,
        recoilFrac: 0,
        hits: 1,
        target: "foe",
        duration: 0
      },
      description: "A fire-type special technique. It deals 95 base power damage and may inflict freeze. Favoured by trainers around volcano routes.",
      anim: {
        color: "#e8641e",
        shape: "spiral",
        particles: 38,
        shake: 5,
        flash: true,
        keyframes: [
          {
            t: 0,
            scale: 0.4,
            alpha: 0.6
          },
          {
            t: 0.35,
            scale: 1.0,
            alpha: 1
          },
          {
            t: 0.7,
            scale: 1.3,
            alpha: 0.8
          },
          {
            t: 1,
            scale: 1.6,
            alpha: 0
          }
        ]
      },
      sound: {
        wave: "triangle",
        baseNote: 4,
        notes: [7, 9, 4, 9],
        tempo: 10
      },
      contact: false,
      soundBased: false
    },
    {
      id: 47,
      name: "Phoenix Plume",
      type: "fire",
      category: "physical",
      power: 110,
      accuracy: 85,
      pp: 10,
      priority: 0,
      critStage: 0,
      effect: {
        kind: "stat-up",
        chance: 50,
        stat: "spe",
        stages: 1,
        status: null,
        healFrac: 0,
        drainFrac: 0,
        recoilFrac: 0,
        hits: 1,
        target: "self",
        duration: 0
      },
      description: "A fire-type physical technique. It deals 110 base power damage and may inflict stat-up. Favoured by trainers around lake routes.",
      anim: {
        color: "#e8641e",
        shape: "burst",
        particles: 44,
        shake: 6,
        flash: true,
        keyframes: [
          {
            t: 0,
            scale: 0.4,
            alpha: 0.6
          },
          {
            t: 0.35,
            scale: 1.0,
            alpha: 1
          },
          {
            t: 0.7,
            scale: 1.3,
            alpha: 0.8
          },
          {
            t: 1,
            scale: 1.6,
            alpha: 0
          }
        ]
      },
      sound: {
        wave: "sawtooth",
        baseNote: 7,
        notes: [14, 0, 7, 9],
        tempo: 12
      },
      contact: true,
      soundBased: false
    },
    {
      id: 48,
      name: "Core Eruption",
      type: "fire",
      category: "status",
      power: 0,
      accuracy: 100,
      pp: 5,
      priority: 0,
      critStage: 0,
      effect: {
        kind: "recoil",
        chance: 100,
        stat: "acc",
        stages: 1,
        status: null,
        healFrac: 0,
        drainFrac: 0,
        recoilFrac: 0.25,
        hits: 1,
        target: "foe",
        duration: 0
      },
      description: "A fire-type status technique. It deals no direct damage and may inflict recoil. Favoured by trainers around summit routes.",
      anim: {
        color: "#e8641e",
        shape: "rain",
        particles: 50,
        shake: 7,
        flash: false,
        keyframes: [
          {
            t: 0,
            scale: 0.4,
            alpha: 0.6
          },
          {
            t: 0.35,
            scale: 1.0,
            alpha: 1
          },
          {
            t: 0.7,
            scale: 1.3,
            alpha: 0.8
          },
          {
            t: 1,
            scale: 1.6,
            alpha: 0
          }
        ]
      },
      sound: {
        wave: "sine",
        baseNote: 12,
        notes: [7, 4, 9, 4],
        tempo: 14
      },
      contact: false,
      soundBased: false
    },
    {
      id: 49,
      name: "Bubble Jet",
      type: "water",
      category: "physical",
      power: 40,
      accuracy: 100,
      pp: 30,
      priority: 0,
      critStage: 0,
      effect: {
        kind: "paralyze",
        chance: 0,
        stat: "atk",
        stages: 2,
        status: "paralyze",
        healFrac: 0,
        drainFrac: 0,
        recoilFrac: 0,
        hits: 1,
        target: "foe",
        duration: 0
      },
      description: "A water-type physical technique. It deals 40 base power damage and may inflict paralyze. Favoured by trainers around town routes.",
      anim: {
        color: "#2e7fd9",
        shape: "orb",
        particles: 8,
        shake: 0,
        flash: true,
        keyframes: [
          {
            t: 0,
            scale: 0.4,
            alpha: 0.6
          },
          {
            t: 0.35,
            scale: 1.0,
            alpha: 1
          },
          {
            t: 0.7,
            scale: 1.3,
            alpha: 0.8
          },
          {
            t: 1,
            scale: 1.6,
            alpha: 0
          }
        ]
      },
      sound: {
        wave: "square",
        baseNote: 0,
        notes: [4, 7, 14, 2],
        tempo: 8
      },
      contact: true,
      soundBased: false
    },
    {
      id: 50,
      name: "Tide Slap",
      type: "water",
      category: "special",
      power: 55,
      accuracy: 100,
      pp: 25,
      priority: 0,
      critStage: 0,
      effect: {
        kind: "flinch",
        chance: 10,
        stat: "def",
        stages: 1,
        status: null,
        healFrac: 0,
        drainFrac: 0,
        recoilFrac: 0,
        hits: 1,
        target: "foe",
        duration: 0
      },
      description: "A water-type special technique. It deals 55 base power damage and may inflict flinch. Favoured by trainers around grassland routes.",
      anim: {
        color: "#2e7fd9",
        shape: "beam",
        particles: 14,
        shake: 1,
        flash: true,
        keyframes: [
          {
            t: 0,
            scale: 0.4,
            alpha: 0.6
          },
          {
            t: 0.35,
            scale: 1.0,
            alpha: 1
          },
          {
            t: 0.7,
            scale: 1.3,
            alpha: 0.8
          },
          {
            t: 1,
            scale: 1.6,
            alpha: 0
          }
        ]
      },
      sound: {
        wave: "triangle",
        baseNote: 4,
        notes: [0, 9, 7, 0],
        tempo: 10
      },
      contact: false,
      soundBased: false
    },
    {
      id: 51,
      name: "Whirlpool Spin",
      type: "water",
      category: "physical",
      power: 65,
      accuracy: 100,
      pp: 20,
      priority: 0,
      critStage: 0,
      effect: {
        kind: "drain",
        chance: 20,
        stat: "spa",
        stages: 1,
        status: null,
        healFrac: 0,
        drainFrac: 0.5,
        recoilFrac: 0,
        hits: 1,
        target: "foe",
        duration: 0
      },
      description: "A water-type physical technique. It deals 65 base power damage and may inflict drain. Favoured by trainers around forest routes.",
      anim: {
        color: "#2e7fd9",
        shape: "wave",
        particles: 20,
        shake: 2,
        flash: true,
        keyframes: [
          {
            t: 0,
            scale: 0.4,
            alpha: 0.6
          },
          {
            t: 0.35,
            scale: 1.0,
            alpha: 1
          },
          {
            t: 0.7,
            scale: 1.3,
            alpha: 0.8
          },
          {
            t: 1,
            scale: 1.6,
            alpha: 0
          }
        ]
      },
      sound: {
        wave: "sawtooth",
        baseNote: 7,
        notes: [0, 0, 12, 2],
        tempo: 12
      },
      contact: true,
      soundBased: false
    },
    {
      id: 52,
      name: "Mist Veil",
      type: "water",
      category: "physical",
      power: 75,
      accuracy: 100,
      pp: 15,
      priority: 0,
      critStage: 0,
      effect: {
        kind: "multi",
        chance: 30,
        stat: "spd",
        stages: 2,
        status: null,
        healFrac: 0,
        drainFrac: 0,
        recoilFrac: 0,
        hits: 5,
        target: "foe",
        duration: 0
      },
      description: "A water-type physical technique. It deals 75 base power damage and may inflict multi. Favoured by trainers around beach routes.",
      anim: {
        color: "#2e7fd9",
        shape: "shards",
        particles: 26,
        shake: 3,
        flash: true,
        keyframes: [
          {
            t: 0,
            scale: 0.4,
            alpha: 0.6
          },
          {
            t: 0.35,
            scale: 1.0,
            alpha: 1
          },
          {
            t: 0.7,
            scale: 1.3,
            alpha: 0.8
          },
          {
            t: 1,
            scale: 1.6,
            alpha: 0
          }
        ]
      },
      sound: {
        wave: "sine",
        baseNote: 12,
        notes: [0, 0, 12, 0],
        tempo: 14
      },
      contact: true,
      soundBased: false
    },
    {
      id: 53,
      name: "Current Rush",
      type: "water",
      category: "physical",
      power: 85,
      accuracy: 95,
      pp: 15,
      priority: 0,
      critStage: 0,
      effect: {
        kind: "trap",
        chance: 50,
        stat: "spe",
        stages: 1,
        status: null,
        healFrac: 0,
        drainFrac: 0,
        recoilFrac: 0,
        hits: 1,
        target: "foe",
        duration: 2
      },
      description: "A water-type physical technique. It deals 85 base power damage and may inflict trap. Favoured by trainers around cave routes.",
      anim: {
        color: "#2e7fd9",
        shape: "ring",
        particles: 32,
        shake: 4,
        flash: true,
        keyframes: [
          {
            t: 0,
            scale: 0.4,
            alpha: 0.6
          },
          {
            t: 0.35,
            scale: 1.0,
            alpha: 1
          },
          {
            t: 0.7,
            scale: 1.3,
            alpha: 0.8
          },
          {
            t: 1,
            scale: 1.6,
            alpha: 0
          }
        ]
      },
      sound: {
        wave: "square",
        baseNote: 0,
        notes: [9, 2, 12, 0],
        tempo: 8
      },
      contact: true,
      soundBased: false
    },
    {
      id: 54,
      name: "Rain Dancelet",
      type: "water",
      category: "status",
      power: 0,
      accuracy: 90,
      pp: 10,
      priority: 0,
      critStage: 0,
      effect: {
        kind: "stat-down",
        chance: 100,
        stat: "acc",
        stages: -1,
        status: null,
        healFrac: 0,
        drainFrac: 0,
        recoilFrac: 0,
        hits: 1,
        target: "foe",
        duration: 0
      },
      description: "A water-type status technique. It deals no direct damage and may inflict stat-down. Favoured by trainers around volcano routes.",
      anim: {
        color: "#2e7fd9",
        shape: "spiral",
        particles: 38,
        shake: 5,
        flash: false,
        keyframes: [
          {
            t: 0,
            scale: 0.4,
            alpha: 0.6
          },
          {
            t: 0.35,
            scale: 1.0,
            alpha: 1
          },
          {
            t: 0.7,
            scale: 1.3,
            alpha: 0.8
          },
          {
            t: 1,
            scale: 1.6,
            alpha: 0
          }
        ]
      },
      sound: {
        wave: "triangle",
        baseNote: 4,
        notes: [14, 7, 2, 0],
        tempo: 10
      },
      contact: false,
      soundBased: false
    },
    {
      id: 55,
      name: "Foam Shield",
      type: "water",
      category: "physical",
      power: 110,
      accuracy: 85,
      pp: 10,
      priority: 0,
      critStage: 0,
      effect: {
        kind: "paralyze",
        chance: 0,
        stat: "atk",
        stages: 2,
        status: "paralyze",
        healFrac: 0,
        drainFrac: 0,
        recoilFrac: 0,
        hits: 1,
        target: "foe",
        duration: 0
      },
      description: "A water-type physical technique. It deals 110 base power damage and may inflict paralyze. Favoured by trainers around lake routes.",
      anim: {
        color: "#2e7fd9",
        shape: "burst",
        particles: 44,
        shake: 6,
        flash: true,
        keyframes: [
          {
            t: 0,
            scale: 0.4,
            alpha: 0.6
          },
          {
            t: 0.35,
            scale: 1.0,
            alpha: 1
          },
          {
            t: 0.7,
            scale: 1.3,
            alpha: 0.8
          },
          {
            t: 1,
            scale: 1.6,
            alpha: 0
          }
        ]
      },
      sound: {
        wave: "sawtooth",
        baseNote: 7,
        notes: [12, 7, 4, 7],
        tempo: 12
      },
      contact: true,
      soundBased: false
    },
    {
      id: 56,
      name: "Deep Pressure",
      type: "water",
      category: "special",
      power: 130,
      accuracy: 80,
      pp: 5,
      priority: 0,
      critStage: 0,
      effect: {
        kind: "sleep",
        chance: 10,
        stat: "def",
        stages: 1,
        status: "sleep",
        healFrac: 0,
        drainFrac: 0,
        recoilFrac: 0,
        hits: 1,
        target: "foe",
        duration: 0
      },
      description: "A water-type special technique. It deals 130 base power damage and may inflict sleep. Favoured by trainers around summit routes.",
      anim: {
        color: "#2e7fd9",
        shape: "rain",
        particles: 50,
        shake: 7,
        flash: true,
        keyframes: [
          {
            t: 0,
            scale: 0.4,
            alpha: 0.6
          },
          {
            t: 0.35,
            scale: 1.0,
            alpha: 1
          },
          {
            t: 0.7,
            scale: 1.3,
            alpha: 0.8
          },
          {
            t: 1,
            scale: 1.6,
            alpha: 0
          }
        ]
      },
      sound: {
        wave: "sine",
        baseNote: 12,
        notes: [7, 9, 12, 14],
        tempo: 14
      },
      contact: false,
      soundBased: false
    },
    {
      id: 57,
      name: "Surf Rider",
      type: "water",
      category: "physical",
      power: 40,
      accuracy: 100,
      pp: 30,
      priority: 0,
      critStage: 0,
      effect: {
        kind: "stat-down",
        chance: 20,
        stat: "spa",
        stages: -1,
        status: null,
        healFrac: 0,
        drainFrac: 0,
        recoilFrac: 0,
        hits: 1,
        target: "foe",
        duration: 0
      },
      description: "A water-type physical technique. It deals 40 base power damage and may inflict stat-down. Favoured by trainers around town routes.",
      anim: {
        color: "#2e7fd9",
        shape: "orb",
        particles: 8,
        shake: 0,
        flash: true,
        keyframes: [
          {
            t: 0,
            scale: 0.4,
            alpha: 0.6
          },
          {
            t: 0.35,
            scale: 1.0,
            alpha: 1
          },
          {
            t: 0.7,
            scale: 1.3,
            alpha: 0.8
          },
          {
            t: 1,
            scale: 1.6,
            alpha: 0
          }
        ]
      },
      sound: {
        wave: "square",
        baseNote: 0,
        notes: [14, 7, 2, 14],
        tempo: 8
      },
      contact: true,
      soundBased: false
    },
    {
      id: 58,
      name: "Droplet Barrage",
      type: "water",
      category: "special",
      power: 55,
      accuracy: 100,
      pp: 25,
      priority: 0,
      critStage: 0,
      effect: {
        kind: "drain",
        chance: 30,
        stat: "spd",
        stages: 2,
        status: null,
        healFrac: 0,
        drainFrac: 0.5,
        recoilFrac: 0,
        hits: 1,
        target: "foe",
        duration: 0
      },
      description: "A water-type special technique. It deals 55 base power damage and may inflict drain. Favoured by trainers around grassland routes.",
      anim: {
        color: "#2e7fd9",
        shape: "beam",
        particles: 14,
        shake: 1,
        flash: true,
        keyframes: [
          {
            t: 0,
            scale: 0.4,
            alpha: 0.6
          },
          {
            t: 0.35,
            scale: 1.0,
            alpha: 1
          },
          {
            t: 0.7,
            scale: 1.3,
            alpha: 0.8
          },
          {
            t: 1,
            scale: 1.6,
            alpha: 0
          }
        ]
      },
      sound: {
        wave: "triangle",
        baseNote: 4,
        notes: [12, 7, 14, 4],
        tempo: 10
      },
      contact: false,
      soundBased: false
    },
    {
      id: 59,
      name: "Geyser Burst",
      type: "water",
      category: "physical",
      power: 65,
      accuracy: 100,
      pp: 20,
      priority: 0,
      critStage: 1,
      effect: {
        kind: "crit",
        chance: 50,
        stat: "spe",
        stages: 1,
        status: null,
        healFrac: 0,
        drainFrac: 0,
        recoilFrac: 0,
        hits: 1,
        target: "foe",
        duration: 0
      },
      description: "A water-type physical technique. It deals 65 base power damage and may inflict crit. Favoured by trainers around forest routes.",
      anim: {
        color: "#2e7fd9",
        shape: "wave",
        particles: 20,
        shake: 2,
        flash: true,
        keyframes: [
          {
            t: 0,
            scale: 0.4,
            alpha: 0.6
          },
          {
            t: 0.35,
            scale: 1.0,
            alpha: 1
          },
          {
            t: 0.7,
            scale: 1.3,
            alpha: 0.8
          },
          {
            t: 1,
            scale: 1.6,
            alpha: 0
          }
        ]
      },
      sound: {
        wave: "sawtooth",
        baseNote: 7,
        notes: [4, 14, 14, 0],
        tempo: 12
      },
      contact: true,
      soundBased: false
    },
    {
      id: 60,
      name: "Tidal Wavecrest",
      type: "water",
      category: "status",
      power: 0,
      accuracy: 100,
      pp: 15,
      priority: 0,
      critStage: 0,
      effect: {
        kind: "confuse",
        chance: 100,
        stat: "acc",
        stages: 1,
        status: null,
        healFrac: 0,
        drainFrac: 0,
        recoilFrac: 0,
        hits: 1,
        target: "foe",
        duration: 5
      },
      description: "A water-type status technique. It deals no direct damage and may inflict confuse. Favoured by trainers around beach routes.",
      anim: {
        color: "#2e7fd9",
        shape: "shards",
        particles: 26,
        shake: 3,
        flash: false,
        keyframes: [
          {
            t: 0,
            scale: 0.4,
            alpha: 0.6
          },
          {
            t: 0.35,
            scale: 1.0,
            alpha: 1
          },
          {
            t: 0.7,
            scale: 1.3,
            alpha: 0.8
          },
          {
            t: 1,
            scale: 1.6,
            alpha: 0
          }
        ]
      },
      sound: {
        wave: "sine",
        baseNote: 12,
        notes: [14, 9, 4, 4],
        tempo: 14
      },
      contact: false,
      soundBased: false
    },
    {
      id: 61,
      name: "Brine Splash",
      type: "water",
      category: "physical",
      power: 85,
      accuracy: 95,
      pp: 15,
      priority: 0,
      critStage: 0,
      effect: {
        kind: "none",
        chance: 0,
        stat: "atk",
        stages: 2,
        status: null,
        healFrac: 0,
        drainFrac: 0,
        recoilFrac: 0,
        hits: 1,
        target: "foe",
        duration: 0
      },
      description: "A water-type physical technique. It deals 85 base power damage. Favoured by trainers around cave routes.",
      anim: {
        color: "#2e7fd9",
        shape: "ring",
        particles: 32,
        shake: 4,
        flash: true,
        keyframes: [
          {
            t: 0,
            scale: 0.4,
            alpha: 0.6
          },
          {
            t: 0.35,
            scale: 1.0,
            alpha: 1
          },
          {
            t: 0.7,
            scale: 1.3,
            alpha: 0.8
          },
          {
            t: 1,
            scale: 1.6,
            alpha: 0
          }
        ]
      },
      sound: {
        wave: "square",
        baseNote: 0,
        notes: [2, 14, 4, 4],
        tempo: 8
      },
      contact: true,
      soundBased: false
    },
    {
      id: 62,
      name: "Aqua Ribbon",
      type: "water",
      category: "special",
      power: 95,
      accuracy: 90,
      pp: 10,
      priority: 0,
      critStage: 0,
      effect: {
        kind: "poison",
        chance: 10,
        stat: "def",
        stages: 1,
        status: "poison",
        healFrac: 0,
        drainFrac: 0,
        recoilFrac: 0,
        hits: 1,
        target: "foe",
        duration: 0
      },
      description: "A water-type special technique. It deals 95 base power damage and may inflict poison. Favoured by trainers around volcano routes.",
      anim: {
        color: "#2e7fd9",
        shape: "spiral",
        particles: 38,
        shake: 5,
        flash: true,
        keyframes: [
          {
            t: 0,
            scale: 0.4,
            alpha: 0.6
          },
          {
            t: 0.35,
            scale: 1.0,
            alpha: 1
          },
          {
            t: 0.7,
            scale: 1.3,
            alpha: 0.8
          },
          {
            t: 1,
            scale: 1.6,
            alpha: 0
          }
        ]
      },
      sound: {
        wave: "triangle",
        baseNote: 4,
        notes: [14, 12, 12, 7],
        tempo: 10
      },
      contact: false,
      soundBased: false
    },
    {
      id: 63,
      name: "Floodgate Slam",
      type: "water",
      category: "physical",
      power: 110,
      accuracy: 85,
      pp: 10,
      priority: 0,
      critStage: 0,
      effect: {
        kind: "paralyze",
        chance: 20,
        stat: "spa",
        stages: 1,
        status: "paralyze",
        healFrac: 0,
        drainFrac: 0,
        recoilFrac: 0,
        hits: 1,
        target: "foe",
        duration: 0
      },
      description: "A water-type physical technique. It deals 110 base power damage and may inflict paralyze. Favoured by trainers around lake routes.",
      anim: {
        color: "#2e7fd9",
        shape: "burst",
        particles: 44,
        shake: 6,
        flash: true,
        keyframes: [
          {
            t: 0,
            scale: 0.4,
            alpha: 0.6
          },
          {
            t: 0.35,
            scale: 1.0,
            alpha: 1
          },
          {
            t: 0.7,
            scale: 1.3,
            alpha: 0.8
          },
          {
            t: 1,
            scale: 1.6,
            alpha: 0
          }
        ]
      },
      sound: {
        wave: "sawtooth",
        baseNote: 7,
        notes: [12, 14, 14, 12],
        tempo: 12
      },
      contact: true,
      soundBased: false
    },
    {
      id: 64,
      name: "Pearl Cannon",
      type: "water",
      category: "physical",
      power: 130,
      accuracy: 80,
      pp: 5,
      priority: 0,
      critStage: 0,
      effect: {
        kind: "stat-up",
        chance: 30,
        stat: "spd",
        stages: 2,
        status: null,
        healFrac: 0,
        drainFrac: 0,
        recoilFrac: 0,
        hits: 1,
        target: "self",
        duration: 0
      },
      description: "A water-type physical technique. It deals 130 base power damage and may inflict stat-up. Favoured by trainers around summit routes.",
      anim: {
        color: "#2e7fd9",
        shape: "rain",
        particles: 50,
        shake: 7,
        flash: true,
        keyframes: [
          {
            t: 0,
            scale: 0.4,
            alpha: 0.6
          },
          {
            t: 0.35,
            scale: 1.0,
            alpha: 1
          },
          {
            t: 0.7,
            scale: 1.3,
            alpha: 0.8
          },
          {
            t: 1,
            scale: 1.6,
            alpha: 0
          }
        ]
      },
      sound: {
        wave: "sine",
        baseNote: 12,
        notes: [9, 7, 9, 9],
        tempo: 14
      },
      contact: true,
      soundBased: false
    },
    {
      id: 65,
      name: "River Song",
      type: "water",
      category: "physical",
      power: 40,
      accuracy: 100,
      pp: 30,
      priority: 0,
      critStage: 0,
      effect: {
        kind: "recoil",
        chance: 50,
        stat: "spe",
        stages: 1,
        status: null,
        healFrac: 0,
        drainFrac: 0,
        recoilFrac: 0.25,
        hits: 1,
        target: "foe",
        duration: 0
      },
      description: "A water-type physical technique. It deals 40 base power damage and may inflict recoil. Favoured by trainers around town routes.",
      anim: {
        color: "#2e7fd9",
        shape: "orb",
        particles: 8,
        shake: 0,
        flash: true,
        keyframes: [
          {
            t: 0,
            scale: 0.4,
            alpha: 0.6
          },
          {
            t: 0.35,
            scale: 1.0,
            alpha: 1
          },
          {
            t: 0.7,
            scale: 1.3,
            alpha: 0.8
          },
          {
            t: 1,
            scale: 1.6,
            alpha: 0
          }
        ]
      },
      sound: {
        wave: "square",
        baseNote: 0,
        notes: [7, 14, 4, 7],
        tempo: 8
      },
      contact: true,
      soundBased: true
    },
    {
      id: 66,
      name: "Undertow Pull",
      type: "water",
      category: "status",
      power: 0,
      accuracy: 90,
      pp: 25,
      priority: 1,
      critStage: 0,
      effect: {
        kind: "priority",
        chance: 100,
        stat: "acc",
        stages: 1,
        status: null,
        healFrac: 0,
        drainFrac: 0,
        recoilFrac: 0,
        hits: 1,
        target: "foe",
        duration: 0
      },
      description: "A water-type status technique. It deals no direct damage and may inflict priority. Favoured by trainers around grassland routes.",
      anim: {
        color: "#2e7fd9",
        shape: "beam",
        particles: 14,
        shake: 1,
        flash: false,
        keyframes: [
          {
            t: 0,
            scale: 0.4,
            alpha: 0.6
          },
          {
            t: 0.35,
            scale: 1.0,
            alpha: 1
          },
          {
            t: 0.7,
            scale: 1.3,
            alpha: 0.8
          },
          {
            t: 1,
            scale: 1.6,
            alpha: 0
          }
        ]
      },
      sound: {
        wave: "triangle",
        baseNote: 4,
        notes: [12, 9, 14, 12],
        tempo: 10
      },
      contact: false,
      soundBased: false
    },
    {
      id: 67,
      name: "Cascade Fall",
      type: "water",
      category: "physical",
      power: 65,
      accuracy: 100,
      pp: 20,
      priority: 0,
      critStage: 0,
      effect: {
        kind: "seed",
        chance: 0,
        stat: "atk",
        stages: 2,
        status: null,
        healFrac: 0,
        drainFrac: 0,
        recoilFrac: 0,
        hits: 1,
        target: "foe",
        duration: 4
      },
      description: "A water-type physical technique. It deals 65 base power damage and may inflict seed. Favoured by trainers around forest routes.",
      anim: {
        color: "#2e7fd9",
        shape: "wave",
        particles: 20,
        shake: 2,
        flash: true,
        keyframes: [
          {
            t: 0,
            scale: 0.4,
            alpha: 0.6
          },
          {
            t: 0.35,
            scale: 1.0,
            alpha: 1
          },
          {
            t: 0.7,
            scale: 1.3,
            alpha: 0.8
          },
          {
            t: 1,
            scale: 1.6,
            alpha: 0
          }
        ]
      },
      sound: {
        wave: "sawtooth",
        baseNote: 7,
        notes: [12, 4, 0, 4],
        tempo: 12
      },
      contact: true,
      soundBased: false
    },
    {
      id: 68,
      name: "Hydro Spiral",
      type: "water",
      category: "special",
      power: 75,
      accuracy: 100,
      pp: 15,
      priority: 0,
      critStage: 0,
      effect: {
        kind: "none",
        chance: 0,
        stat: "def",
        stages: 1,
        status: null,
        healFrac: 0,
        drainFrac: 0,
        recoilFrac: 0,
        hits: 1,
        target: "foe",
        duration: 0
      },
      description: "A water-type special technique. It deals 75 base power damage. Favoured by trainers around beach routes.",
      anim: {
        color: "#2e7fd9",
        shape: "shards",
        particles: 26,
        shake: 3,
        flash: true,
        keyframes: [
          {
            t: 0,
            scale: 0.4,
            alpha: 0.6
          },
          {
            t: 0.35,
            scale: 1.0,
            alpha: 1
          },
          {
            t: 0.7,
            scale: 1.3,
            alpha: 0.8
          },
          {
            t: 1,
            scale: 1.6,
            alpha: 0
          }
        ]
      },
      sound: {
        wave: "sine",
        baseNote: 12,
        notes: [12, 0, 2, 2],
        tempo: 14
      },
      contact: false,
      soundBased: false
    },
    {
      id: 69,
      name: "Lagoon Lullaby",
      type: "water",
      category: "physical",
      power: 85,
      accuracy: 95,
      pp: 15,
      priority: 0,
      critStage: 0,
      effect: {
        kind: "paralyze",
        chance: 20,
        stat: "spa",
        stages: 1,
        status: "paralyze",
        healFrac: 0,
        drainFrac: 0,
        recoilFrac: 0,
        hits: 1,
        target: "foe",
        duration: 0
      },
      description: "A water-type physical technique. It deals 85 base power damage and may inflict paralyze. Favoured by trainers around cave routes.",
      anim: {
        color: "#2e7fd9",
        shape: "ring",
        particles: 32,
        shake: 4,
        flash: true,
        keyframes: [
          {
            t: 0,
            scale: 0.4,
            alpha: 0.6
          },
          {
            t: 0.35,
            scale: 1.0,
            alpha: 1
          },
          {
            t: 0.7,
            scale: 1.3,
            alpha: 0.8
          },
          {
            t: 1,
            scale: 1.6,
            alpha: 0
          }
        ]
      },
      sound: {
        wave: "square",
        baseNote: 0,
        notes: [4, 14, 12, 0],
        tempo: 8
      },
      contact: true,
      soundBased: false
    },
    {
      id: 70,
      name: "Storm Surge",
      type: "water",
      category: "special",
      power: 95,
      accuracy: 90,
      pp: 10,
      priority: 0,
      critStage: 0,
      effect: {
        kind: "flinch",
        chance: 30,
        stat: "spd",
        stages: 2,
        status: null,
        healFrac: 0,
        drainFrac: 0,
        recoilFrac: 0,
        hits: 1,
        target: "foe",
        duration: 0
      },
      description: "A water-type special technique. It deals 95 base power damage and may inflict flinch. Favoured by trainers around volcano routes.",
      anim: {
        color: "#2e7fd9",
        shape: "spiral",
        particles: 38,
        shake: 5,
        flash: true,
        keyframes: [
          {
            t: 0,
            scale: 0.4,
            alpha: 0.6
          },
          {
            t: 0.35,
            scale: 1.0,
            alpha: 1
          },
          {
            t: 0.7,
            scale: 1.3,
            alpha: 0.8
          },
          {
            t: 1,
            scale: 1.6,
            alpha: 0
          }
        ]
      },
      sound: {
        wave: "triangle",
        baseNote: 4,
        notes: [2, 14, 9, 9],
        tempo: 10
      },
      contact: false,
      soundBased: false
    },
    {
      id: 71,
      name: "Abyssal Jet",
      type: "water",
      category: "physical",
      power: 110,
      accuracy: 85,
      pp: 10,
      priority: 0,
      critStage: 0,
      effect: {
        kind: "drain",
        chance: 50,
        stat: "spe",
        stages: 1,
        status: null,
        healFrac: 0,
        drainFrac: 0.5,
        recoilFrac: 0,
        hits: 1,
        target: "foe",
        duration: 0
      },
      description: "A water-type physical technique. It deals 110 base power damage and may inflict drain. Favoured by trainers around lake routes.",
      anim: {
        color: "#2e7fd9",
        shape: "burst",
        particles: 44,
        shake: 6,
        flash: true,
        keyframes: [
          {
            t: 0,
            scale: 0.4,
            alpha: 0.6
          },
          {
            t: 0.35,
            scale: 1.0,
            alpha: 1
          },
          {
            t: 0.7,
            scale: 1.3,
            alpha: 0.8
          },
          {
            t: 1,
            scale: 1.6,
            alpha: 0
          }
        ]
      },
      sound: {
        wave: "sawtooth",
        baseNote: 7,
        notes: [9, 9, 12, 9],
        tempo: 12
      },
      contact: true,
      soundBased: false
    },
    {
      id: 72,
      name: "Leviathan Call",
      type: "water",
      category: "status",
      power: 0,
      accuracy: 100,
      pp: 5,
      priority: 0,
      critStage: 0,
      effect: {
        kind: "multi",
        chance: 100,
        stat: "acc",
        stages: 1,
        status: null,
        healFrac: 0,
        drainFrac: 0,
        recoilFrac: 0,
        hits: 5,
        target: "foe",
        duration: 0
      },
      description: "A water-type status technique. It deals no direct damage and may inflict multi. Favoured by trainers around summit routes.",
      anim: {
        color: "#2e7fd9",
        shape: "rain",
        particles: 50,
        shake: 7,
        flash: false,
        keyframes: [
          {
            t: 0,
            scale: 0.4,
            alpha: 0.6
          },
          {
            t: 0.35,
            scale: 1.0,
            alpha: 1
          },
          {
            t: 0.7,
            scale: 1.3,
            alpha: 0.8
          },
          {
            t: 1,
            scale: 1.6,
            alpha: 0
          }
        ]
      },
      sound: {
        wave: "sine",
        baseNote: 12,
        notes: [0, 9, 0, 14],
        tempo: 14
      },
      contact: false,
      soundBased: false
    },
    {
      id: 73,
      name: "Vine Snap",
      type: "leaf",
      category: "physical",
      power: 40,
      accuracy: 100,
      pp: 30,
      priority: 0,
      critStage: 0,
      effect: {
        kind: "poison",
        chance: 0,
        stat: "atk",
        stages: 2,
        status: "poison",
        healFrac: 0,
        drainFrac: 0,
        recoilFrac: 0,
        hits: 1,
        target: "foe",
        duration: 0
      },
      description: "A leaf-type physical technique. It deals 40 base power damage and may inflict poison. Favoured by trainers around town routes.",
      anim: {
        color: "#3fae4a",
        shape: "orb",
        particles: 8,
        shake: 0,
        flash: true,
        keyframes: [
          {
            t: 0,
            scale: 0.4,
            alpha: 0.6
          },
          {
            t: 0.35,
            scale: 1.0,
            alpha: 1
          },
          {
            t: 0.7,
            scale: 1.3,
            alpha: 0.8
          },
          {
            t: 1,
            scale: 1.6,
            alpha: 0
          }
        ]
      },
      sound: {
        wave: "square",
        baseNote: 0,
        notes: [12, 9, 0, 12],
        tempo: 8
      },
      contact: true,
      soundBased: false
    },
    {
      id: 74,
      name: "Leaf Bladelet",
      type: "leaf",
      category: "special",
      power: 55,
      accuracy: 100,
      pp: 25,
      priority: 0,
      critStage: 0,
      effect: {
        kind: "freeze",
        chance: 10,
        stat: "def",
        stages: 1,
        status: "freeze",
        healFrac: 0,
        drainFrac: 0,
        recoilFrac: 0,
        hits: 1,
        target: "foe",
        duration: 0
      },
      description: "A leaf-type special technique. It deals 55 base power damage and may inflict freeze. Favoured by trainers around grassland routes.",
      anim: {
        color: "#3fae4a",
        shape: "beam",
        particles: 14,
        shake: 1,
        flash: true,
        keyframes: [
          {
            t: 0,
            scale: 0.4,
            alpha: 0.6
          },
          {
            t: 0.35,
            scale: 1.0,
            alpha: 1
          },
          {
            t: 0.7,
            scale: 1.3,
            alpha: 0.8
          },
          {
            t: 1,
            scale: 1.6,
            alpha: 0
          }
        ]
      },
      sound: {
        wave: "triangle",
        baseNote: 4,
        notes: [12, 14, 2, 4],
        tempo: 10
      },
      contact: false,
      soundBased: false
    },
    {
      id: 75,
      name: "Spore Cloud",
      type: "leaf",
      category: "physical",
      power: 65,
      accuracy: 100,
      pp: 20,
      priority: 0,
      critStage: 0,
      effect: {
        kind: "stat-up",
        chance: 20,
        stat: "spa",
        stages: 1,
        status: null,
        healFrac: 0,
        drainFrac: 0,
        recoilFrac: 0,
        hits: 1,
        target: "self",
        duration: 0
      },
      description: "A leaf-type physical technique. It deals 65 base power damage and may inflict stat-up. Favoured by trainers around forest routes.",
      anim: {
        color: "#3fae4a",
        shape: "wave",
        particles: 20,
        shake: 2,
        flash: true,
        keyframes: [
          {
            t: 0,
            scale: 0.4,
            alpha: 0.6
          },
          {
            t: 0.35,
            scale: 1.0,
            alpha: 1
          },
          {
            t: 0.7,
            scale: 1.3,
            alpha: 0.8
          },
          {
            t: 1,
            scale: 1.6,
            alpha: 0
          }
        ]
      },
      sound: {
        wave: "sawtooth",
        baseNote: 7,
        notes: [14, 2, 12, 4],
        tempo: 12
      },
      contact: true,
      soundBased: false
    },
    {
      id: 76,
      name: "Root Snare",
      type: "leaf",
      category: "physical",
      power: 75,
      accuracy: 100,
      pp: 15,
      priority: 0,
      critStage: 0,
      effect: {
        kind: "recoil",
        chance: 30,
        stat: "spd",
        stages: 2,
        status: null,
        healFrac: 0,
        drainFrac: 0,
        recoilFrac: 0.25,
        hits: 1,
        target: "foe",
        duration: 0
      },
      description: "A leaf-type physical technique. It deals 75 base power damage and may inflict recoil. Favoured by trainers around beach routes.",
      anim: {
        color: "#3fae4a",
        shape: "shards",
        particles: 26,
        shake: 3,
        flash: true,
        keyframes: [
          {
            t: 0,
            scale: 0.4,
            alpha: 0.6
          },
          {
            t: 0.35,
            scale: 1.0,
            alpha: 1
          },
          {
            t: 0.7,
            scale: 1.3,
            alpha: 0.8
          },
          {
            t: 1,
            scale: 1.6,
            alpha: 0
          }
        ]
      },
      sound: {
        wave: "sine",
        baseNote: 12,
        notes: [0, 12, 9, 12],
        tempo: 14
      },
      contact: true,
      soundBased: false
    },
    {
      id: 77,
      name: "Photosynth",
      type: "leaf",
      category: "physical",
      power: 85,
      accuracy: 95,
      pp: 15,
      priority: 1,
      critStage: 0,
      effect: {
        kind: "priority",
        chance: 50,
        stat: "spe",
        stages: 1,
        status: null,
        healFrac: 0,
        drainFrac: 0,
        recoilFrac: 0,
        hits: 1,
        target: "foe",
        duration: 0
      },
      description: "A leaf-type physical technique. It deals 85 base power damage and may inflict priority. Favoured by trainers around cave routes.",
      anim: {
        color: "#3fae4a",
        shape: "ring",
        particles: 32,
        shake: 4,
        flash: true,
        keyframes: [
          {
            t: 0,
            scale: 0.4,
            alpha: 0.6
          },
          {
            t: 0.35,
            scale: 1.0,
            alpha: 1
          },
          {
            t: 0.7,
            scale: 1.3,
            alpha: 0.8
          },
          {
            t: 1,
            scale: 1.6,
            alpha: 0
          }
        ]
      },
      sound: {
        wave: "square",
        baseNote: 0,
        notes: [9, 9, 7, 0],
        tempo: 8
      },
      contact: true,
      soundBased: false
    },
    {
      id: 78,
      name: "Thorn Barrage",
      type: "leaf",
      category: "status",
      power: 0,
      accuracy: 90,
      pp: 10,
      priority: 0,
      critStage: 0,
      effect: {
        kind: "seed",
        chance: 100,
        stat: "acc",
        stages: 1,
        status: null,
        healFrac: 0,
        drainFrac: 0,
        recoilFrac: 0,
        hits: 1,
        target: "foe",
        duration: 3
      },
      description: "A leaf-type status technique. It deals no direct damage and may inflict seed. Favoured by trainers around volcano routes.",
      anim: {
        color: "#3fae4a",
        shape: "spiral",
        particles: 38,
        shake: 5,
        flash: false,
        keyframes: [
          {
            t: 0,
            scale: 0.4,
            alpha: 0.6
          },
          {
            t: 0.35,
            scale: 1.0,
            alpha: 1
          },
          {
            t: 0.7,
            scale: 1.3,
            alpha: 0.8
          },
          {
            t: 1,
            scale: 1.6,
            alpha: 0
          }
        ]
      },
      sound: {
        wave: "triangle",
        baseNote: 4,
        notes: [12, 4, 0, 4],
        tempo: 10
      },
      contact: false,
      soundBased: false
    },
    {
      id: 79,
      name: "Petal Cyclone",
      type: "leaf",
      category: "physical",
      power: 110,
      accuracy: 85,
      pp: 10,
      priority: 0,
      critStage: 0,
      effect: {
        kind: "none",
        chance: 0,
        stat: "atk",
        stages: 2,
        status: null,
        healFrac: 0,
        drainFrac: 0,
        recoilFrac: 0,
        hits: 1,
        target: "foe",
        duration: 0
      },
      description: "A leaf-type physical technique. It deals 110 base power damage. Favoured by trainers around lake routes.",
      anim: {
        color: "#3fae4a",
        shape: "burst",
        particles: 44,
        shake: 6,
        flash: true,
        keyframes: [
          {
            t: 0,
            scale: 0.4,
            alpha: 0.6
          },
          {
            t: 0.35,
            scale: 1.0,
            alpha: 1
          },
          {
            t: 0.7,
            scale: 1.3,
            alpha: 0.8
          },
          {
            t: 1,
            scale: 1.6,
            alpha: 0
          }
        ]
      },
      sound: {
        wave: "sawtooth",
        baseNote: 7,
        notes: [7, 12, 9, 12],
        tempo: 12
      },
      contact: true,
      soundBased: false
    },
    {
      id: 80,
      name: "Sap Drain",
      type: "leaf",
      category: "special",
      power: 130,
      accuracy: 80,
      pp: 5,
      priority: 0,
      critStage: 0,
      effect: {
        kind: "paralyze",
        chance: 10,
        stat: "def",
        stages: 1,
        status: "paralyze",
        healFrac: 0,
        drainFrac: 0,
        recoilFrac: 0,
        hits: 1,
        target: "foe",
        duration: 0
      },
      description: "A leaf-type special technique. It deals 130 base power damage and may inflict paralyze. Favoured by trainers around summit routes.",
      anim: {
        color: "#3fae4a",
        shape: "rain",
        particles: 50,
        shake: 7,
        flash: true,
        keyframes: [
          {
            t: 0,
            scale: 0.4,
            alpha: 0.6
          },
          {
            t: 0.35,
            scale: 1.0,
            alpha: 1
          },
          {
            t: 0.7,
            scale: 1.3,
            alpha: 0.8
          },
          {
            t: 1,
            scale: 1.6,
            alpha: 0
          }
        ]
      },
      sound: {
        wave: "sine",
        baseNote: 12,
        notes: [14, 0, 0, 7],
        tempo: 14
      },
      contact: false,
      soundBased: false
    },
    {
      id: 81,
      name: "Forest Murmur",
      type: "leaf",
      category: "physical",
      power: 40,
      accuracy: 100,
      pp: 30,
      priority: 0,
      critStage: 0,
      effect: {
        kind: "flinch",
        chance: 20,
        stat: "spa",
        stages: 1,
        status: null,
        healFrac: 0,
        drainFrac: 0,
        recoilFrac: 0,
        hits: 1,
        target: "foe",
        duration: 0
      },
      description: "A leaf-type physical technique. It deals 40 base power damage and may inflict flinch. Favoured by trainers around town routes.",
      anim: {
        color: "#3fae4a",
        shape: "orb",
        particles: 8,
        shake: 0,
        flash: true,
        keyframes: [
          {
            t: 0,
            scale: 0.4,
            alpha: 0.6
          },
          {
            t: 0.35,
            scale: 1.0,
            alpha: 1
          },
          {
            t: 0.7,
            scale: 1.3,
            alpha: 0.8
          },
          {
            t: 1,
            scale: 1.6,
            alpha: 0
          }
        ]
      },
      sound: {
        wave: "square",
        baseNote: 0,
        notes: [12, 14, 2, 7],
        tempo: 8
      },
      contact: true,
      soundBased: false
    },
    {
      id: 82,
      name: "Seed Cannon",
      type: "leaf",
      category: "special",
      power: 55,
      accuracy: 100,
      pp: 25,
      priority: 0,
      critStage: 0,
      effect: {
        kind: "drain",
        chance: 30,
        stat: "spd",
        stages: 2,
        status: null,
        healFrac: 0,
        drainFrac: 0.5,
        recoilFrac: 0,
        hits: 1,
        target: "foe",
        duration: 0
      },
      description: "A leaf-type special technique. It deals 55 base power damage and may inflict drain. Favoured by trainers around grassland routes.",
      anim: {
        color: "#3fae4a",
        shape: "beam",
        particles: 14,
        shake: 1,
        flash: true,
        keyframes: [
          {
            t: 0,
            scale: 0.4,
            alpha: 0.6
          },
          {
            t: 0.35,
            scale: 1.0,
            alpha: 1
          },
          {
            t: 0.7,
            scale: 1.3,
            alpha: 0.8
          },
          {
            t: 1,
            scale: 1.6,
            alpha: 0
          }
        ]
      },
      sound: {
        wave: "triangle",
        baseNote: 4,
        notes: [7, 14, 9, 14],
        tempo: 10
      },
      contact: false,
      soundBased: false
    },
    {
      id: 83,
      name: "Bramble Wall",
      type: "leaf",
      category: "physical",
      power: 65,
      accuracy: 100,
      pp: 20,
      priority: 0,
      critStage: 0,
      effect: {
        kind: "multi",
        chance: 50,
        stat: "spe",
        stages: 1,
        status: null,
        healFrac: 0,
        drainFrac: 0,
        recoilFrac: 0,
        hits: 4,
        target: "foe",
        duration: 0
      },
      description: "A leaf-type physical technique. It deals 65 base power damage and may inflict multi. Favoured by trainers around forest routes.",
      anim: {
        color: "#3fae4a",
        shape: "wave",
        particles: 20,
        shake: 2,
        flash: true,
        keyframes: [
          {
            t: 0,
            scale: 0.4,
            alpha: 0.6
          },
          {
            t: 0.35,
            scale: 1.0,
            alpha: 1
          },
          {
            t: 0.7,
            scale: 1.3,
            alpha: 0.8
          },
          {
            t: 1,
            scale: 1.6,
            alpha: 0
          }
        ]
      },
      sound: {
        wave: "sawtooth",
        baseNote: 7,
        notes: [14, 0, 7, 0],
        tempo: 12
      },
      contact: true,
      soundBased: false
    },
    {
      id: 84,
      name: "Pollen Burst",
      type: "leaf",
      category: "status",
      power: 0,
      accuracy: 100,
      pp: 15,
      priority: 0,
      critStage: 0,
      effect: {
        kind: "trap",
        chance: 100,
        stat: "acc",
        stages: 1,
        status: null,
        healFrac: 0,
        drainFrac: 0,
        recoilFrac: 0,
        hits: 1,
        target: "foe",
        duration: 5
      },
      description: "A leaf-type status technique. It deals no direct damage and may inflict trap. Favoured by trainers around beach routes.",
      anim: {
        color: "#3fae4a",
        shape: "shards",
        particles: 26,
        shake: 3,
        flash: false,
        keyframes: [
          {
            t: 0,
            scale: 0.4,
            alpha: 0.6
          },
          {
            t: 0.35,
            scale: 1.0,
            alpha: 1
          },
          {
            t: 0.7,
            scale: 1.3,
            alpha: 0.8
          },
          {
            t: 1,
            scale: 1.6,
            alpha: 0
          }
        ]
      },
      sound: {
        wave: "sine",
        baseNote: 12,
        notes: [0, 0, 7, 14],
        tempo: 14
      },
      contact: false,
      soundBased: false
    },
    {
      id: 85,
      name: "Canopy Shade",
      type: "leaf",
      category: "physical",
      power: 85,
      accuracy: 95,
      pp: 15,
      priority: 0,
      critStage: 0,
      effect: {
        kind: "none",
        chance: 0,
        stat: "atk",
        stages: 2,
        status: null,
        healFrac: 0,
        drainFrac: 0,
        recoilFrac: 0,
        hits: 1,
        target: "foe",
        duration: 0
      },
      description: "A leaf-type physical technique. It deals 85 base power damage. Favoured by trainers around cave routes.",
      anim: {
        color: "#3fae4a",
        shape: "ring",
        particles: 32,
        shake: 4,
        flash: true,
        keyframes: [
          {
            t: 0,
            scale: 0.4,
            alpha: 0.6
          },
          {
            t: 0.35,
            scale: 1.0,
            alpha: 1
          },
          {
            t: 0.7,
            scale: 1.3,
            alpha: 0.8
          },
          {
            t: 1,
            scale: 1.6,
            alpha: 0
          }
        ]
      },
      sound: {
        wave: "square",
        baseNote: 0,
        notes: [2, 0, 14, 12],
        tempo: 8
      },
      contact: true,
      soundBased: false
    },
    {
      id: 86,
      name: "Acorn Bomb",
      type: "leaf",
      category: "special",
      power: 95,
      accuracy: 90,
      pp: 10,
      priority: 0,
      critStage: 0,
      effect: {
        kind: "burn",
        chance: 10,
        stat: "def",
        stages: 1,
        status: "burn",
        healFrac: 0,
        drainFrac: 0,
        recoilFrac: 0,
        hits: 1,
        target: "foe",
        duration: 0
      },
      description: "A leaf-type special technique. It deals 95 base power damage and may inflict burn. Favoured by trainers around volcano routes.",
      anim: {
        color: "#3fae4a",
        shape: "spiral",
        particles: 38,
        shake: 5,
        flash: true,
        keyframes: [
          {
            t: 0,
            scale: 0.4,
            alpha: 0.6
          },
          {
            t: 0.35,
            scale: 1.0,
            alpha: 1
          },
          {
            t: 0.7,
            scale: 1.3,
            alpha: 0.8
          },
          {
            t: 1,
            scale: 1.6,
            alpha: 0
          }
        ]
      },
      sound: {
        wave: "triangle",
        baseNote: 4,
        notes: [14, 4, 14, 9],
        tempo: 10
      },
      contact: false,
      soundBased: false
    },
    {
      id: 87,
      name: "Moss Blanket",
      type: "leaf",
      category: "physical",
      power: 110,
      accuracy: 85,
      pp: 10,
      priority: 0,
      critStage: 0,
      effect: {
        kind: "poison",
        chance: 20,
        stat: "spa",
        stages: 1,
        status: "poison",
        healFrac: 0,
        drainFrac: 0,
        recoilFrac: 0,
        hits: 1,
        target: "foe",
        duration: 0
      },
      description: "A leaf-type physical technique. It deals 110 base power damage and may inflict poison. Favoured by trainers around lake routes.",
      anim: {
        color: "#3fae4a",
        shape: "burst",
        particles: 44,
        shake: 6,
        flash: true,
        keyframes: [
          {
            t: 0,
            scale: 0.4,
            alpha: 0.6
          },
          {
            t: 0.35,
            scale: 1.0,
            alpha: 1
          },
          {
            t: 0.7,
            scale: 1.3,
            alpha: 0.8
          },
          {
            t: 1,
            scale: 1.6,
            alpha: 0
          }
        ]
      },
      sound: {
        wave: "sawtooth",
        baseNote: 7,
        notes: [4, 12, 14, 2],
        tempo: 12
      },
      contact: true,
      soundBased: false
    },
    {
      id: 88,
      name: "Verdant Surge",
      type: "leaf",
      category: "physical",
      power: 130,
      accuracy: 80,
      pp: 5,
      priority: 0,
      critStage: 0,
      effect: {
        kind: "stat-down",
        chance: 30,
        stat: "spd",
        stages: -2,
        status: null,
        healFrac: 0,
        drainFrac: 0,
        recoilFrac: 0,
        hits: 1,
        target: "foe",
        duration: 0
      },
      description: "A leaf-type physical technique. It deals 130 base power damage and may inflict stat-down. Favoured by trainers around summit routes.",
      anim: {
        color: "#3fae4a",
        shape: "rain",
        particles: 50,
        shake: 7,
        flash: true,
        keyframes: [
          {
            t: 0,
            scale: 0.4,
            alpha: 0.6
          },
          {
            t: 0.35,
            scale: 1.0,
            alpha: 1
          },
          {
            t: 0.7,
            scale: 1.3,
            alpha: 0.8
          },
          {
            t: 1,
            scale: 1.6,
            alpha: 0
          }
        ]
      },
      sound: {
        wave: "sine",
        baseNote: 12,
        notes: [9, 12, 0, 0],
        tempo: 14
      },
      contact: true,
      soundBased: false
    },
    {
      id: 89,
      name: "Ivy Bind",
      type: "leaf",
      category: "physical",
      power: 40,
      accuracy: 100,
      pp: 30,
      priority: 0,
      critStage: 0,
      effect: {
        kind: "drain",
        chance: 50,
        stat: "spe",
        stages: 1,
        status: null,
        healFrac: 0,
        drainFrac: 0.5,
        recoilFrac: 0,
        hits: 1,
        target: "foe",
        duration: 0
      },
      description: "A leaf-type physical technique. It deals 40 base power damage and may inflict drain. Favoured by trainers around town routes.",
      anim: {
        color: "#3fae4a",
        shape: "orb",
        particles: 8,
        shake: 0,
        flash: true,
        keyframes: [
          {
            t: 0,
            scale: 0.4,
            alpha: 0.6
          },
          {
            t: 0.35,
            scale: 1.0,
            alpha: 1
          },
          {
            t: 0.7,
            scale: 1.3,
            alpha: 0.8
          },
          {
            t: 1,
            scale: 1.6,
            alpha: 0
          }
        ]
      },
      sound: {
        wave: "square",
        baseNote: 0,
        notes: [0, 9, 12, 7],
        tempo: 8
      },
      contact: true,
      soundBased: false
    },
    {
      id: 90,
      name: "Bloom Cannon",
      type: "leaf",
      category: "status",
      power: 0,
      accuracy: 90,
      pp: 25,
      priority: 0,
      critStage: 1,
      effect: {
        kind: "crit",
        chance: 100,
        stat: "acc",
        stages: 1,
        status: null,
        healFrac: 0,
        drainFrac: 0,
        recoilFrac: 0,
        hits: 1,
        target: "foe",
        duration: 0
      },
      description: "A leaf-type status technique. It deals no direct damage and may inflict crit. Favoured by trainers around grassland routes.",
      anim: {
        color: "#3fae4a",
        shape: "beam",
        particles: 14,
        shake: 1,
        flash: false,
        keyframes: [
          {
            t: 0,
            scale: 0.4,
            alpha: 0.6
          },
          {
            t: 0.35,
            scale: 1.0,
            alpha: 1
          },
          {
            t: 0.7,
            scale: 1.3,
            alpha: 0.8
          },
          {
            t: 1,
            scale: 1.6,
            alpha: 0
          }
        ]
      },
      sound: {
        wave: "triangle",
        baseNote: 4,
        notes: [9, 12, 0, 2],
        tempo: 10
      },
      contact: false,
      soundBased: false
    },
    {
      id: 91,
      name: "Timber Fall",
      type: "leaf",
      category: "physical",
      power: 65,
      accuracy: 100,
      pp: 20,
      priority: 0,
      critStage: 0,
      effect: {
        kind: "confuse",
        chance: 0,
        stat: "atk",
        stages: 2,
        status: null,
        healFrac: 0,
        drainFrac: 0,
        recoilFrac: 0,
        hits: 1,
        target: "foe",
        duration: 4
      },
      description: "A leaf-type physical technique. It deals 65 base power damage and may inflict confuse. Favoured by trainers around forest routes.",
      anim: {
        color: "#3fae4a",
        shape: "wave",
        particles: 20,
        shake: 2,
        flash: true,
        keyframes: [
          {
            t: 0,
            scale: 0.4,
            alpha: 0.6
          },
          {
            t: 0.35,
            scale: 1.0,
            alpha: 1
          },
          {
            t: 0.7,
            scale: 1.3,
            alpha: 0.8
          },
          {
            t: 1,
            scale: 1.6,
            alpha: 0
          }
        ]
      },
      sound: {
        wave: "sawtooth",
        baseNote: 7,
        notes: [12, 7, 2, 9],
        tempo: 12
      },
      contact: true,
      soundBased: false
    },
    {
      id: 92,
      name: "Herb Remedy",
      type: "leaf",
      category: "special",
      power: 75,
      accuracy: 100,
      pp: 15,
      priority: 0,
      critStage: 0,
      effect: {
        kind: "none",
        chance: 0,
        stat: "def",
        stages: 1,
        status: null,
        healFrac: 0,
        drainFrac: 0,
        recoilFrac: 0,
        hits: 1,
        target: "foe",
        duration: 0
      },
      description: "A leaf-type special technique. It deals 75 base power damage. Favoured by trainers around beach routes.",
      anim: {
        color: "#3fae4a",
        shape: "shards",
        particles: 26,
        shake: 3,
        flash: true,
        keyframes: [
          {
            t: 0,
            scale: 0.4,
            alpha: 0.6
          },
          {
            t: 0.35,
            scale: 1.0,
            alpha: 1
          },
          {
            t: 0.7,
            scale: 1.3,
            alpha: 0.8
          },
          {
            t: 1,
            scale: 1.6,
            alpha: 0
          }
        ]
      },
      sound: {
        wave: "sine",
        baseNote: 12,
        notes: [9, 14, 12, 4],
        tempo: 14
      },
      contact: false,
      soundBased: false
    },
    {
      id: 93,
      name: "Jungle Drum",
      type: "leaf",
      category: "physical",
      power: 85,
      accuracy: 95,
      pp: 15,
      priority: 0,
      critStage: 0,
      effect: {
        kind: "poison",
        chance: 20,
        stat: "spa",
        stages: 1,
        status: "poison",
        healFrac: 0,
        drainFrac: 0,
        recoilFrac: 0,
        hits: 1,
        target: "foe",
        duration: 0
      },
      description: "A leaf-type physical technique. It deals 85 base power damage and may inflict poison. Favoured by trainers around cave routes.",
      anim: {
        color: "#3fae4a",
        shape: "ring",
        particles: 32,
        shake: 4,
        flash: true,
        keyframes: [
          {
            t: 0,
            scale: 0.4,
            alpha: 0.6
          },
          {
            t: 0.35,
            scale: 1.0,
            alpha: 1
          },
          {
            t: 0.7,
            scale: 1.3,
            alpha: 0.8
          },
          {
            t: 1,
            scale: 1.6,
            alpha: 0
          }
        ]
      },
      sound: {
        wave: "square",
        baseNote: 0,
        notes: [4, 7, 2, 2],
        tempo: 8
      },
      contact: true,
      soundBased: false
    },
    {
      id: 94,
      name: "Chlorophyll Rush",
      type: "leaf",
      category: "special",
      power: 95,
      accuracy: 90,
      pp: 10,
      priority: 0,
      critStage: 0,
      effect: {
        kind: "freeze",
        chance: 30,
        stat: "spd",
        stages: 2,
        status: "freeze",
        healFrac: 0,
        drainFrac: 0,
        recoilFrac: 0,
        hits: 1,
        target: "foe",
        duration: 0
      },
      description: "A leaf-type special technique. It deals 95 base power damage and may inflict freeze. Favoured by trainers around volcano routes.",
      anim: {
        color: "#3fae4a",
        shape: "spiral",
        particles: 38,
        shake: 5,
        flash: true,
        keyframes: [
          {
            t: 0,
            scale: 0.4,
            alpha: 0.6
          },
          {
            t: 0.35,
            scale: 1.0,
            alpha: 1
          },
          {
            t: 0.7,
            scale: 1.3,
            alpha: 0.8
          },
          {
            t: 1,
            scale: 1.6,
            alpha: 0
          }
        ]
      },
      sound: {
        wave: "triangle",
        baseNote: 4,
        notes: [7, 9, 7, 9],
        tempo: 10
      },
      contact: false,
      soundBased: false
    },
    {
      id: 95,
      name: "Ancient Grove",
      type: "leaf",
      category: "physical",
      power: 110,
      accuracy: 85,
      pp: 10,
      priority: 0,
      critStage: 0,
      effect: {
        kind: "stat-up",
        chance: 50,
        stat: "spe",
        stages: 1,
        status: null,
        healFrac: 0,
        drainFrac: 0,
        recoilFrac: 0,
        hits: 1,
        target: "self",
        duration: 0
      },
      description: "A leaf-type physical technique. It deals 110 base power damage and may inflict stat-up. Favoured by trainers around lake routes.",
      anim: {
        color: "#3fae4a",
        shape: "burst",
        particles: 44,
        shake: 6,
        flash: true,
        keyframes: [
          {
            t: 0,
            scale: 0.4,
            alpha: 0.6
          },
          {
            t: 0.35,
            scale: 1.0,
            alpha: 1
          },
          {
            t: 0.7,
            scale: 1.3,
            alpha: 0.8
          },
          {
            t: 1,
            scale: 1.6,
            alpha: 0
          }
        ]
      },
      sound: {
        wave: "sawtooth",
        baseNote: 7,
        notes: [7, 12, 12, 14],
        tempo: 12
      },
      contact: true,
      soundBased: false
    },
    {
      id: 96,
      name: "World Tree Slam",
      type: "leaf",
      category: "status",
      power: 0,
      accuracy: 100,
      pp: 5,
      priority: 0,
      critStage: 0,
      effect: {
        kind: "recoil",
        chance: 100,
        stat: "acc",
        stages: 1,
        status: null,
        healFrac: 0,
        drainFrac: 0,
        recoilFrac: 0.25,
        hits: 1,
        target: "foe",
        duration: 0
      },
      description: "A leaf-type status technique. It deals no direct damage and may inflict recoil. Favoured by trainers around summit routes.",
      anim: {
        color: "#3fae4a",
        shape: "rain",
        particles: 50,
        shake: 7,
        flash: false,
        keyframes: [
          {
            t: 0,
            scale: 0.4,
            alpha: 0.6
          },
          {
            t: 0.35,
            scale: 1.0,
            alpha: 1
          },
          {
            t: 0.7,
            scale: 1.3,
            alpha: 0.8
          },
          {
            t: 1,
            scale: 1.6,
            alpha: 0
          }
        ]
      },
      sound: {
        wave: "sine",
        baseNote: 12,
        notes: [9, 14, 2, 7],
        tempo: 14
      },
      contact: false,
      soundBased: false
    },
    {
      id: 97,
      name: "Spark Nip",
      type: "electric",
      category: "physical",
      power: 40,
      accuracy: 100,
      pp: 30,
      priority: 0,
      critStage: 0,
      effect: {
        kind: "flinch",
        chance: 0,
        stat: "atk",
        stages: 2,
        status: null,
        healFrac: 0,
        drainFrac: 0,
        recoilFrac: 0,
        hits: 1,
        target: "foe",
        duration: 0
      },
      description: "A electric-type physical technique. It deals 40 base power damage and may inflict flinch. Favoured by trainers around town routes.",
      anim: {
        color: "#e8c51c",
        shape: "orb",
        particles: 8,
        shake: 0,
        flash: true,
        keyframes: [
          {
            t: 0,
            scale: 0.4,
            alpha: 0.6
          },
          {
            t: 0.35,
            scale: 1.0,
            alpha: 1
          },
          {
            t: 0.7,
            scale: 1.3,
            alpha: 0.8
          },
          {
            t: 1,
            scale: 1.6,
            alpha: 0
          }
        ]
      },
      sound: {
        wave: "square",
        baseNote: 0,
        notes: [12, 0, 2, 14],
        tempo: 8
      },
      contact: true,
      soundBased: false
    },
    {
      id: 98,
      name: "Static Field",
      type: "electric",
      category: "special",
      power: 55,
      accuracy: 100,
      pp: 25,
      priority: 0,
      critStage: 0,
      effect: {
        kind: "drain",
        chance: 10,
        stat: "def",
        stages: 1,
        status: null,
        healFrac: 0,
        drainFrac: 0.5,
        recoilFrac: 0,
        hits: 1,
        target: "foe",
        duration: 0
      },
      description: "A electric-type special technique. It deals 55 base power damage and may inflict drain. Favoured by trainers around grassland routes.",
      anim: {
        color: "#e8c51c",
        shape: "beam",
        particles: 14,
        shake: 1,
        flash: true,
        keyframes: [
          {
            t: 0,
            scale: 0.4,
            alpha: 0.6
          },
          {
            t: 0.35,
            scale: 1.0,
            alpha: 1
          },
          {
            t: 0.7,
            scale: 1.3,
            alpha: 0.8
          },
          {
            t: 1,
            scale: 1.6,
            alpha: 0
          }
        ]
      },
      sound: {
        wave: "triangle",
        baseNote: 4,
        notes: [9, 12, 12, 4],
        tempo: 10
      },
      contact: false,
      soundBased: false
    },
    {
      id: 99,
      name: "Volt Tackleline",
      type: "electric",
      category: "physical",
      power: 65,
      accuracy: 100,
      pp: 20,
      priority: 0,
      critStage: 0,
      effect: {
        kind: "multi",
        chance: 20,
        stat: "spa",
        stages: 1,
        status: null,
        healFrac: 0,
        drainFrac: 0,
        recoilFrac: 0,
        hits: 4,
        target: "foe",
        duration: 0
      },
      description: "A electric-type physical technique. It deals 65 base power damage and may inflict multi. Favoured by trainers around forest routes.",
      anim: {
        color: "#e8c51c",
        shape: "wave",
        particles: 20,
        shake: 2,
        flash: true,
        keyframes: [
          {
            t: 0,
            scale: 0.4,
            alpha: 0.6
          },
          {
            t: 0.35,
            scale: 1.0,
            alpha: 1
          },
          {
            t: 0.7,
            scale: 1.3,
            alpha: 0.8
          },
          {
            t: 1,
            scale: 1.6,
            alpha: 0
          }
        ]
      },
      sound: {
        wave: "sawtooth",
        baseNote: 7,
        notes: [12, 12, 4, 4],
        tempo: 12
      },
      contact: true,
      soundBased: false
    },
    {
      id: 100,
      name: "Arc Lightning",
      type: "electric",
      category: "physical",
      power: 75,
      accuracy: 100,
      pp: 15,
      priority: 0,
      critStage: 0,
      effect: {
        kind: "trap",
        chance: 30,
        stat: "spd",
        stages: 2,
        status: null,
        healFrac: 0,
        drainFrac: 0,
        recoilFrac: 0,
        hits: 1,
        target: "foe",
        duration: 5
      },
      description: "A electric-type physical technique. It deals 75 base power damage and may inflict trap. Favoured by trainers around beach routes.",
      anim: {
        color: "#e8c51c",
        shape: "shards",
        particles: 26,
        shake: 3,
        flash: true,
        keyframes: [
          {
            t: 0,
            scale: 0.4,
            alpha: 0.6
          },
          {
            t: 0.35,
            scale: 1.0,
            alpha: 1
          },
          {
            t: 0.7,
            scale: 1.3,
            alpha: 0.8
          },
          {
            t: 1,
            scale: 1.6,
            alpha: 0
          }
        ]
      },
      sound: {
        wave: "sine",
        baseNote: 12,
        notes: [12, 7, 2, 9],
        tempo: 14
      },
      contact: true,
      soundBased: false
    },
    {
      id: 101,
      name: "Charge Up",
      type: "electric",
      category: "physical",
      power: 85,
      accuracy: 95,
      pp: 15,
      priority: 0,
      critStage: 0,
      effect: {
        kind: "none",
        chance: 0,
        stat: "spe",
        stages: 1,
        status: null,
        healFrac: 0,
        drainFrac: 0,
        recoilFrac: 0,
        hits: 1,
        target: "foe",
        duration: 0
      },
      description: "A electric-type physical technique. It deals 85 base power damage. Favoured by trainers around cave routes.",
      anim: {
        color: "#e8c51c",
        shape: "ring",
        particles: 32,
        shake: 4,
        flash: true,
        keyframes: [
          {
            t: 0,
            scale: 0.4,
            alpha: 0.6
          },
          {
            t: 0.35,
            scale: 1.0,
            alpha: 1
          },
          {
            t: 0.7,
            scale: 1.3,
            alpha: 0.8
          },
          {
            t: 1,
            scale: 1.6,
            alpha: 0
          }
        ]
      },
      sound: {
        wave: "square",
        baseNote: 0,
        notes: [9, 4, 14, 12],
        tempo: 8
      },
      contact: true,
      soundBased: false
    },
    {
      id: 102,
      name: "Thunderclap",
      type: "electric",
      category: "status",
      power: 0,
      accuracy: 90,
      pp: 10,
      priority: 0,
      critStage: 0,
      effect: {
        kind: "burn",
        chance: 100,
        stat: "acc",
        stages: 1,
        status: "burn",
        healFrac: 0,
        drainFrac: 0,
        recoilFrac: 0,
        hits: 1,
        target: "foe",
        duration: 0
      },
      description: "A electric-type status technique. It deals no direct damage and may inflict burn. Favoured by trainers around volcano routes.",
      anim: {
        color: "#e8c51c",
        shape: "spiral",
        particles: 38,
        shake: 5,
        flash: false,
        keyframes: [
          {
            t: 0,
            scale: 0.4,
            alpha: 0.6
          },
          {
            t: 0.35,
            scale: 1.0,
            alpha: 1
          },
          {
            t: 0.7,
            scale: 1.3,
            alpha: 0.8
          },
          {
            t: 1,
            scale: 1.6,
            alpha: 0
          }
        ]
      },
      sound: {
        wave: "triangle",
        baseNote: 4,
        notes: [2, 4, 4, 14],
        tempo: 10
      },
      contact: false,
      soundBased: false
    },
    {
      id: 103,
      name: "Magnet Pull",
      type: "electric",
      category: "physical",
      power: 110,
      accuracy: 85,
      pp: 10,
      priority: 0,
      critStage: 0,
      effect: {
        kind: "paralyze",
        chance: 0,
        stat: "atk",
        stages: 2,
        status: "paralyze",
        healFrac: 0,
        drainFrac: 0,
        recoilFrac: 0,
        hits: 1,
        target: "foe",
        duration: 0
      },
      description: "A electric-type physical technique. It deals 110 base power damage and may inflict paralyze. Favoured by trainers around lake routes.",
      anim: {
        color: "#e8c51c",
        shape: "burst",
        particles: 44,
        shake: 6,
        flash: true,
        keyframes: [
          {
            t: 0,
            scale: 0.4,
            alpha: 0.6
          },
          {
            t: 0.35,
            scale: 1.0,
            alpha: 1
          },
          {
            t: 0.7,
            scale: 1.3,
            alpha: 0.8
          },
          {
            t: 1,
            scale: 1.6,
            alpha: 0
          }
        ]
      },
      sound: {
        wave: "sawtooth",
        baseNote: 7,
        notes: [2, 2, 4, 12],
        tempo: 12
      },
      contact: true,
      soundBased: false
    },
    {
      id: 104,
      name: "Circuit Breaker",
      type: "electric",
      category: "special",
      power: 130,
      accuracy: 80,
      pp: 5,
      priority: 0,
      critStage: 0,
      effect: {
        kind: "stat-down",
        chance: 10,
        stat: "def",
        stages: -1,
        status: null,
        healFrac: 0,
        drainFrac: 0,
        recoilFrac: 0,
        hits: 1,
        target: "foe",
        duration: 0
      },
      description: "A electric-type special technique. It deals 130 base power damage and may inflict stat-down. Favoured by trainers around summit routes.",
      anim: {
        color: "#e8c51c",
        shape: "rain",
        particles: 50,
        shake: 7,
        flash: true,
        keyframes: [
          {
            t: 0,
            scale: 0.4,
            alpha: 0.6
          },
          {
            t: 0.35,
            scale: 1.0,
            alpha: 1
          },
          {
            t: 0.7,
            scale: 1.3,
            alpha: 0.8
          },
          {
            t: 1,
            scale: 1.6,
            alpha: 0
          }
        ]
      },
      sound: {
        wave: "sine",
        baseNote: 12,
        notes: [2, 14, 4, 9],
        tempo: 14
      },
      contact: false,
      soundBased: false
    },
    {
      id: 105,
      name: "Ion Storm",
      type: "electric",
      category: "physical",
      power: 40,
      accuracy: 100,
      pp: 30,
      priority: 0,
      critStage: 0,
      effect: {
        kind: "drain",
        chance: 20,
        stat: "spa",
        stages: 1,
        status: null,
        healFrac: 0,
        drainFrac: 0.5,
        recoilFrac: 0,
        hits: 1,
        target: "foe",
        duration: 0
      },
      description: "A electric-type physical technique. It deals 40 base power damage and may inflict drain. Favoured by trainers around town routes.",
      anim: {
        color: "#e8c51c",
        shape: "orb",
        particles: 8,
        shake: 0,
        flash: true,
        keyframes: [
          {
            t: 0,
            scale: 0.4,
            alpha: 0.6
          },
          {
            t: 0.35,
            scale: 1.0,
            alpha: 1
          },
          {
            t: 0.7,
            scale: 1.3,
            alpha: 0.8
          },
          {
            t: 1,
            scale: 1.6,
            alpha: 0
          }
        ]
      },
      sound: {
        wave: "square",
        baseNote: 0,
        notes: [7, 4, 4, 7],
        tempo: 8
      },
      contact: true,
      soundBased: false
    },
    {
      id: 106,
      name: "Battery Drain",
      type: "electric",
      category: "special",
      power: 55,
      accuracy: 100,
      pp: 25,
      priority: 0,
      critStage: 1,
      effect: {
        kind: "crit",
        chance: 30,
        stat: "spd",
        stages: 2,
        status: null,
        healFrac: 0,
        drainFrac: 0,
        recoilFrac: 0,
        hits: 1,
        target: "foe",
        duration: 0
      },
      description: "A electric-type special technique. It deals 55 base power damage and may inflict crit. Favoured by trainers around grassland routes.",
      anim: {
        color: "#e8c51c",
        shape: "beam",
        particles: 14,
        shake: 1,
        flash: true,
        keyframes: [
          {
            t: 0,
            scale: 0.4,
            alpha: 0.6
          },
          {
            t: 0.35,
            scale: 1.0,
            alpha: 1
          },
          {
            t: 0.7,
            scale: 1.3,
            alpha: 0.8
          },
          {
            t: 1,
            scale: 1.6,
            alpha: 0
          }
        ]
      },
      sound: {
        wave: "triangle",
        baseNote: 4,
        notes: [2, 12, 0, 7],
        tempo: 10
      },
      contact: false,
      soundBased: false
    },
    {
      id: 107,
      name: "Galvanic Kick",
      type: "electric",
      category: "physical",
      power: 65,
      accuracy: 100,
      pp: 20,
      priority: 0,
      critStage: 0,
      effect: {
        kind: "confuse",
        chance: 50,
        stat: "spe",
        stages: 1,
        status: null,
        healFrac: 0,
        drainFrac: 0,
        recoilFrac: 0,
        hits: 1,
        target: "foe",
        duration: 4
      },
      description: "A electric-type physical technique. It deals 65 base power damage and may inflict confuse. Favoured by trainers around forest routes.",
      anim: {
        color: "#e8c51c",
        shape: "wave",
        particles: 20,
        shake: 2,
        flash: true,
        keyframes: [
          {
            t: 0,
            scale: 0.4,
            alpha: 0.6
          },
          {
            t: 0.35,
            scale: 1.0,
            alpha: 1
          },
          {
            t: 0.7,
            scale: 1.3,
            alpha: 0.8
          },
          {
            t: 1,
            scale: 1.6,
            alpha: 0
          }
        ]
      },
      sound: {
        wave: "sawtooth",
        baseNote: 7,
        notes: [9, 12, 0, 4],
        tempo: 12
      },
      contact: true,
      soundBased: false
    },
    {
      id: 108,
      name: "Short Circuit",
      type: "electric",
      category: "status",
      power: 0,
      accuracy: 100,
      pp: 15,
      priority: 0,
      critStage: 0,
      effect: {
        kind: "sleep",
        chance: 100,
        stat: "acc",
        stages: 1,
        status: "sleep",
        healFrac: 0,
        drainFrac: 0,
        recoilFrac: 0,
        hits: 1,
        target: "foe",
        duration: 0
      },
      description: "A electric-type status technique. It deals no direct damage and may inflict sleep. Favoured by trainers around beach routes.",
      anim: {
        color: "#e8c51c",
        shape: "shards",
        particles: 26,
        shake: 3,
        flash: false,
        keyframes: [
          {
            t: 0,
            scale: 0.4,
            alpha: 0.6
          },
          {
            t: 0.35,
            scale: 1.0,
            alpha: 1
          },
          {
            t: 0.7,
            scale: 1.3,
            alpha: 0.8
          },
          {
            t: 1,
            scale: 1.6,
            alpha: 0
          }
        ]
      },
      sound: {
        wave: "sine",
        baseNote: 12,
        notes: [4, 2, 0, 4],
        tempo: 14
      },
      contact: false,
      soundBased: false
    },
    {
      id: 109,
      name: "Plasma Orb",
      type: "electric",
      category: "physical",
      power: 85,
      accuracy: 95,
      pp: 15,
      priority: 0,
      critStage: 0,
      effect: {
        kind: "paralyze",
        chance: 0,
        stat: "atk",
        stages: 2,
        status: "paralyze",
        healFrac: 0,
        drainFrac: 0,
        recoilFrac: 0,
        hits: 1,
        target: "foe",
        duration: 0
      },
      description: "A electric-type physical technique. It deals 85 base power damage and may inflict paralyze. Favoured by trainers around cave routes.",
      anim: {
        color: "#e8c51c",
        shape: "ring",
        particles: 32,
        shake: 4,
        flash: true,
        keyframes: [
          {
            t: 0,
            scale: 0.4,
            alpha: 0.6
          },
          {
            t: 0.35,
            scale: 1.0,
            alpha: 1
          },
          {
            t: 0.7,
            scale: 1.3,
            alpha: 0.8
          },
          {
            t: 1,
            scale: 1.6,
            alpha: 0
          }
        ]
      },
      sound: {
        wave: "square",
        baseNote: 0,
        notes: [9, 7, 7, 9],
        tempo: 8
      },
      contact: true,
      soundBased: false
    },
    {
      id: 110,
      name: "Overclock",
      type: "electric",
      category: "special",
      power: 95,
      accuracy: 90,
      pp: 10,
      priority: 0,
      critStage: 0,
      effect: {
        kind: "freeze",
        chance: 10,
        stat: "def",
        stages: 1,
        status: "freeze",
        healFrac: 0,
        drainFrac: 0,
        recoilFrac: 0,
        hits: 1,
        target: "foe",
        duration: 0
      },
      description: "A electric-type special technique. It deals 95 base power damage and may inflict freeze. Favoured by trainers around volcano routes.",
      anim: {
        color: "#e8c51c",
        shape: "spiral",
        particles: 38,
        shake: 5,
        flash: true,
        keyframes: [
          {
            t: 0,
            scale: 0.4,
            alpha: 0.6
          },
          {
            t: 0.35,
            scale: 1.0,
            alpha: 1
          },
          {
            t: 0.7,
            scale: 1.3,
            alpha: 0.8
          },
          {
            t: 1,
            scale: 1.6,
            alpha: 0
          }
        ]
      },
      sound: {
        wave: "triangle",
        baseNote: 4,
        notes: [9, 9, 7, 12],
        tempo: 10
      },
      contact: false,
      soundBased: false
    },
    {
      id: 111,
      name: "Lightning Rod",
      type: "electric",
      category: "physical",
      power: 110,
      accuracy: 85,
      pp: 10,
      priority: 0,
      critStage: 0,
      effect: {
        kind: "stat-up",
        chance: 20,
        stat: "spa",
        stages: 1,
        status: null,
        healFrac: 0,
        drainFrac: 0,
        recoilFrac: 0,
        hits: 1,
        target: "self",
        duration: 0
      },
      description: "A electric-type physical technique. It deals 110 base power damage and may inflict stat-up. Favoured by trainers around lake routes.",
      anim: {
        color: "#e8c51c",
        shape: "burst",
        particles: 44,
        shake: 6,
        flash: true,
        keyframes: [
          {
            t: 0,
            scale: 0.4,
            alpha: 0.6
          },
          {
            t: 0.35,
            scale: 1.0,
            alpha: 1
          },
          {
            t: 0.7,
            scale: 1.3,
            alpha: 0.8
          },
          {
            t: 1,
            scale: 1.6,
            alpha: 0
          }
        ]
      },
      sound: {
        wave: "sawtooth",
        baseNote: 7,
        notes: [7, 14, 14, 0],
        tempo: 12
      },
      contact: true,
      soundBased: false
    },
    {
      id: 112,
      name: "Tesla Coil",
      type: "electric",
      category: "physical",
      power: 130,
      accuracy: 80,
      pp: 5,
      priority: 0,
      critStage: 0,
      effect: {
        kind: "recoil",
        chance: 30,
        stat: "spd",
        stages: 2,
        status: null,
        healFrac: 0,
        drainFrac: 0,
        recoilFrac: 0.25,
        hits: 1,
        target: "foe",
        duration: 0
      },
      description: "A electric-type physical technique. It deals 130 base power damage and may inflict recoil. Favoured by trainers around summit routes.",
      anim: {
        color: "#e8c51c",
        shape: "rain",
        particles: 50,
        shake: 7,
        flash: true,
        keyframes: [
          {
            t: 0,
            scale: 0.4,
            alpha: 0.6
          },
          {
            t: 0.35,
            scale: 1.0,
            alpha: 1
          },
          {
            t: 0.7,
            scale: 1.3,
            alpha: 0.8
          },
          {
            t: 1,
            scale: 1.6,
            alpha: 0
          }
        ]
      },
      sound: {
        wave: "sine",
        baseNote: 12,
        notes: [12, 7, 14, 14],
        tempo: 14
      },
      contact: true,
      soundBased: false
    },
    {
      id: 113,
      name: "Storm Cell",
      type: "electric",
      category: "physical",
      power: 40,
      accuracy: 100,
      pp: 30,
      priority: 1,
      critStage: 0,
      effect: {
        kind: "priority",
        chance: 50,
        stat: "spe",
        stages: 1,
        status: null,
        healFrac: 0,
        drainFrac: 0,
        recoilFrac: 0,
        hits: 1,
        target: "foe",
        duration: 0
      },
      description: "A electric-type physical technique. It deals 40 base power damage and may inflict priority. Favoured by trainers around town routes.",
      anim: {
        color: "#e8c51c",
        shape: "orb",
        particles: 8,
        shake: 0,
        flash: true,
        keyframes: [
          {
            t: 0,
            scale: 0.4,
            alpha: 0.6
          },
          {
            t: 0.35,
            scale: 1.0,
            alpha: 1
          },
          {
            t: 0.7,
            scale: 1.3,
            alpha: 0.8
          },
          {
            t: 1,
            scale: 1.6,
            alpha: 0
          }
        ]
      },
      sound: {
        wave: "square",
        baseNote: 0,
        notes: [9, 4, 7, 7],
        tempo: 8
      },
      contact: true,
      soundBased: false
    },
    {
      id: 114,
      name: "Electron Dance",
      type: "electric",
      category: "status",
      power: 0,
      accuracy: 90,
      pp: 25,
      priority: 0,
      critStage: 0,
      effect: {
        kind: "seed",
        chance: 100,
        stat: "acc",
        stages: 1,
        status: null,
        healFrac: 0,
        drainFrac: 0,
        recoilFrac: 0,
        hits: 1,
        target: "foe",
        duration: 3
      },
      description: "A electric-type status technique. It deals no direct damage and may inflict seed. Favoured by trainers around grassland routes.",
      anim: {
        color: "#e8c51c",
        shape: "beam",
        particles: 14,
        shake: 1,
        flash: false,
        keyframes: [
          {
            t: 0,
            scale: 0.4,
            alpha: 0.6
          },
          {
            t: 0.35,
            scale: 1.0,
            alpha: 1
          },
          {
            t: 0.7,
            scale: 1.3,
            alpha: 0.8
          },
          {
            t: 1,
            scale: 1.6,
            alpha: 0
          }
        ]
      },
      sound: {
        wave: "triangle",
        baseNote: 4,
        notes: [7, 2, 7, 7],
        tempo: 10
      },
      contact: false,
      soundBased: false
    },
    {
      id: 115,
      name: "Grid Surge",
      type: "electric",
      category: "physical",
      power: 65,
      accuracy: 100,
      pp: 20,
      priority: 0,
      critStage: 0,
      effect: {
        kind: "none",
        chance: 0,
        stat: "atk",
        stages: 2,
        status: null,
        healFrac: 0,
        drainFrac: 0,
        recoilFrac: 0,
        hits: 1,
        target: "foe",
        duration: 0
      },
      description: "A electric-type physical technique. It deals 65 base power damage. Favoured by trainers around forest routes.",
      anim: {
        color: "#e8c51c",
        shape: "wave",
        particles: 20,
        shake: 2,
        flash: true,
        keyframes: [
          {
            t: 0,
            scale: 0.4,
            alpha: 0.6
          },
          {
            t: 0.35,
            scale: 1.0,
            alpha: 1
          },
          {
            t: 0.7,
            scale: 1.3,
            alpha: 0.8
          },
          {
            t: 1,
            scale: 1.6,
            alpha: 0
          }
        ]
      },
      sound: {
        wave: "sawtooth",
        baseNote: 7,
        notes: [14, 9, 7, 9],
        tempo: 12
      },
      contact: true,
      soundBased: false
    },
    {
      id: 116,
      name: "Capacitor Burst",
      type: "electric",
      category: "special",
      power: 75,
      accuracy: 100,
      pp: 15,
      priority: 0,
      critStage: 0,
      effect: {
        kind: "paralyze",
        chance: 10,
        stat: "def",
        stages: 1,
        status: "paralyze",
        healFrac: 0,
        drainFrac: 0,
        recoilFrac: 0,
        hits: 1,
        target: "foe",
        duration: 0
      },
      description: "A electric-type special technique. It deals 75 base power damage and may inflict paralyze. Favoured by trainers around beach routes.",
      anim: {
        color: "#e8c51c",
        shape: "shards",
        particles: 26,
        shake: 3,
        flash: true,
        keyframes: [
          {
            t: 0,
            scale: 0.4,
            alpha: 0.6
          },
          {
            t: 0.35,
            scale: 1.0,
            alpha: 1
          },
          {
            t: 0.7,
            scale: 1.3,
            alpha: 0.8
          },
          {
            t: 1,
            scale: 1.6,
            alpha: 0
          }
        ]
      },
      sound: {
        wave: "sine",
        baseNote: 12,
        notes: [14, 4, 0, 9],
        tempo: 14
      },
      contact: false,
      soundBased: false
    },
    {
      id: 117,
      name: "Thunderhead",
      type: "electric",
      category: "physical",
      power: 85,
      accuracy: 95,
      pp: 15,
      priority: 0,
      critStage: 0,
      effect: {
        kind: "flinch",
        chance: 20,
        stat: "spa",
        stages: 1,
        status: null,
        healFrac: 0,
        drainFrac: 0,
        recoilFrac: 0,
        hits: 1,
        target: "foe",
        duration: 0
      },
      description: "A electric-type physical technique. It deals 85 base power damage and may inflict flinch. Favoured by trainers around cave routes.",
      anim: {
        color: "#e8c51c",
        shape: "ring",
        particles: 32,
        shake: 4,
        flash: true,
        keyframes: [
          {
            t: 0,
            scale: 0.4,
            alpha: 0.6
          },
          {
            t: 0.35,
            scale: 1.0,
            alpha: 1
          },
          {
            t: 0.7,
            scale: 1.3,
            alpha: 0.8
          },
          {
            t: 1,
            scale: 1.6,
            alpha: 0
          }
        ]
      },
      sound: {
        wave: "square",
        baseNote: 0,
        notes: [4, 4, 7, 9],
        tempo: 8
      },
      contact: true,
      soundBased: false
    },
    {
      id: 118,
      name: "Gigavolt Arc",
      type: "electric",
      category: "special",
      power: 95,
      accuracy: 90,
      pp: 10,
      priority: 0,
      critStage: 0,
      effect: {
        kind: "drain",
        chance: 30,
        stat: "spd",
        stages: 2,
        status: null,
        healFrac: 0,
        drainFrac: 0.5,
        recoilFrac: 0,
        hits: 1,
        target: "foe",
        duration: 0
      },
      description: "A electric-type special technique. It deals 95 base power damage and may inflict drain. Favoured by trainers around volcano routes.",
      anim: {
        color: "#e8c51c",
        shape: "spiral",
        particles: 38,
        shake: 5,
        flash: true,
        keyframes: [
          {
            t: 0,
            scale: 0.4,
            alpha: 0.6
          },
          {
            t: 0.35,
            scale: 1.0,
            alpha: 1
          },
          {
            t: 0.7,
            scale: 1.3,
            alpha: 0.8
          },
          {
            t: 1,
            scale: 1.6,
            alpha: 0
          }
        ]
      },
      sound: {
        wave: "triangle",
        baseNote: 4,
        notes: [14, 7, 12, 9],
        tempo: 10
      },
      contact: false,
      soundBased: false
    },
    {
      id: 119,
      name: "Aurora Current",
      type: "electric",
      category: "physical",
      power: 110,
      accuracy: 85,
      pp: 10,
      priority: 0,
      critStage: 0,
      effect: {
        kind: "multi",
        chance: 50,
        stat: "spe",
        stages: 1,
        status: null,
        healFrac: 0,
        drainFrac: 0,
        recoilFrac: 0,
        hits: 4,
        target: "foe",
        duration: 0
      },
      description: "A electric-type physical technique. It deals 110 base power damage and may inflict multi. Favoured by trainers around lake routes.",
      anim: {
        color: "#e8c51c",
        shape: "burst",
        particles: 44,
        shake: 6,
        flash: true,
        keyframes: [
          {
            t: 0,
            scale: 0.4,
            alpha: 0.6
          },
          {
            t: 0.35,
            scale: 1.0,
            alpha: 1
          },
          {
            t: 0.7,
            scale: 1.3,
            alpha: 0.8
          },
          {
            t: 1,
            scale: 1.6,
            alpha: 0
          }
        ]
      },
      sound: {
        wave: "sawtooth",
        baseNote: 7,
        notes: [0, 9, 0, 7],
        tempo: 12
      },
      contact: true,
      soundBased: false
    },
    {
      id: 120,
      name: "Supernova Spark",
      type: "electric",
      category: "status",
      power: 0,
      accuracy: 100,
      pp: 5,
      priority: 0,
      critStage: 0,
      effect: {
        kind: "trap",
        chance: 100,
        stat: "acc",
        stages: 1,
        status: null,
        healFrac: 0,
        drainFrac: 0,
        recoilFrac: 0,
        hits: 1,
        target: "foe",
        duration: 5
      },
      description: "A electric-type status technique. It deals no direct damage and may inflict trap. Favoured by trainers around summit routes.",
      anim: {
        color: "#e8c51c",
        shape: "rain",
        particles: 50,
        shake: 7,
        flash: false,
        keyframes: [
          {
            t: 0,
            scale: 0.4,
            alpha: 0.6
          },
          {
            t: 0.35,
            scale: 1.0,
            alpha: 1
          },
          {
            t: 0.7,
            scale: 1.3,
            alpha: 0.8
          },
          {
            t: 1,
            scale: 1.6,
            alpha: 0
          }
        ]
      },
      sound: {
        wave: "sine",
        baseNote: 12,
        notes: [4, 4, 12, 4],
        tempo: 14
      },
      contact: false,
      soundBased: false
    },
    {
      id: 121,
      name: "Pebble Toss",
      type: "rock",
      category: "physical",
      power: 40,
      accuracy: 100,
      pp: 30,
      priority: 0,
      critStage: 0,
      effect: {
        kind: "flinch",
        chance: 0,
        stat: "atk",
        stages: 2,
        status: null,
        healFrac: 0,
        drainFrac: 0,
        recoilFrac: 0,
        hits: 1,
        target: "foe",
        duration: 0
      },
      description: "A rock-type physical technique. It deals 40 base power damage and may inflict flinch. Favoured by trainers around town routes.",
      anim: {
        color: "#9a7b4f",
        shape: "orb",
        particles: 8,
        shake: 0,
        flash: true,
        keyframes: [
          {
            t: 0,
            scale: 0.4,
            alpha: 0.6
          },
          {
            t: 0.35,
            scale: 1.0,
            alpha: 1
          },
          {
            t: 0.7,
            scale: 1.3,
            alpha: 0.8
          },
          {
            t: 1,
            scale: 1.6,
            alpha: 0
          }
        ]
      },
      sound: {
        wave: "square",
        baseNote: 0,
        notes: [9, 14, 0, 4],
        tempo: 8
      },
      contact: true,
      soundBased: false
    },
    {
      id: 122,
      name: "Stone Edgelet",
      type: "rock",
      category: "special",
      power: 55,
      accuracy: 100,
      pp: 25,
      priority: 0,
      critStage: 0,
      effect: {
        kind: "freeze",
        chance: 10,
        stat: "def",
        stages: 1,
        status: "freeze",
        healFrac: 0,
        drainFrac: 0,
        recoilFrac: 0,
        hits: 1,
        target: "foe",
        duration: 0
      },
      description: "A rock-type special technique. It deals 55 base power damage and may inflict freeze. Favoured by trainers around grassland routes.",
      anim: {
        color: "#9a7b4f",
        shape: "beam",
        particles: 14,
        shake: 1,
        flash: true,
        keyframes: [
          {
            t: 0,
            scale: 0.4,
            alpha: 0.6
          },
          {
            t: 0.35,
            scale: 1.0,
            alpha: 1
          },
          {
            t: 0.7,
            scale: 1.3,
            alpha: 0.8
          },
          {
            t: 1,
            scale: 1.6,
            alpha: 0
          }
        ]
      },
      sound: {
        wave: "triangle",
        baseNote: 4,
        notes: [4, 2, 0, 7],
        tempo: 10
      },
      contact: false,
      soundBased: false
    },
    {
      id: 123,
      name: "Boulder Roll",
      type: "rock",
      category: "physical",
      power: 65,
      accuracy: 100,
      pp: 20,
      priority: 0,
      critStage: 0,
      effect: {
        kind: "stat-up",
        chance: 20,
        stat: "spa",
        stages: 1,
        status: null,
        healFrac: 0,
        drainFrac: 0,
        recoilFrac: 0,
        hits: 1,
        target: "self",
        duration: 0
      },
      description: "A rock-type physical technique. It deals 65 base power damage and may inflict stat-up. Favoured by trainers around forest routes.",
      anim: {
        color: "#9a7b4f",
        shape: "wave",
        particles: 20,
        shake: 2,
        flash: true,
        keyframes: [
          {
            t: 0,
            scale: 0.4,
            alpha: 0.6
          },
          {
            t: 0.35,
            scale: 1.0,
            alpha: 1
          },
          {
            t: 0.7,
            scale: 1.3,
            alpha: 0.8
          },
          {
            t: 1,
            scale: 1.6,
            alpha: 0
          }
        ]
      },
      sound: {
        wave: "sawtooth",
        baseNote: 7,
        notes: [12, 2, 2, 0],
        tempo: 12
      },
      contact: true,
      soundBased: false
    },
    {
      id: 124,
      name: "Sand Veil",
      type: "rock",
      category: "physical",
      power: 75,
      accuracy: 100,
      pp: 15,
      priority: 0,
      critStage: 0,
      effect: {
        kind: "recoil",
        chance: 30,
        stat: "spd",
        stages: 2,
        status: null,
        healFrac: 0,
        drainFrac: 0,
        recoilFrac: 0.25,
        hits: 1,
        target: "foe",
        duration: 0
      },
      description: "A rock-type physical technique. It deals 75 base power damage and may inflict recoil. Favoured by trainers around beach routes.",
      anim: {
        color: "#9a7b4f",
        shape: "shards",
        particles: 26,
        shake: 3,
        flash: true,
        keyframes: [
          {
            t: 0,
            scale: 0.4,
            alpha: 0.6
          },
          {
            t: 0.35,
            scale: 1.0,
            alpha: 1
          },
          {
            t: 0.7,
            scale: 1.3,
            alpha: 0.8
          },
          {
            t: 1,
            scale: 1.6,
            alpha: 0
          }
        ]
      },
      sound: {
        wave: "sine",
        baseNote: 12,
        notes: [7, 9, 4, 4],
        tempo: 14
      },
      contact: true,
      soundBased: false
    },
    {
      id: 125,
      name: "Quarry Slam",
      type: "rock",
      category: "physical",
      power: 85,
      accuracy: 95,
      pp: 15,
      priority: 1,
      critStage: 0,
      effect: {
        kind: "priority",
        chance: 50,
        stat: "spe",
        stages: 1,
        status: null,
        healFrac: 0,
        drainFrac: 0,
        recoilFrac: 0,
        hits: 1,
        target: "foe",
        duration: 0
      },
      description: "A rock-type physical technique. It deals 85 base power damage and may inflict priority. Favoured by trainers around cave routes.",
      anim: {
        color: "#9a7b4f",
        shape: "ring",
        particles: 32,
        shake: 4,
        flash: true,
        keyframes: [
          {
            t: 0,
            scale: 0.4,
            alpha: 0.6
          },
          {
            t: 0.35,
            scale: 1.0,
            alpha: 1
          },
          {
            t: 0.7,
            scale: 1.3,
            alpha: 0.8
          },
          {
            t: 1,
            scale: 1.6,
            alpha: 0
          }
        ]
      },
      sound: {
        wave: "square",
        baseNote: 0,
        notes: [4, 0, 12, 4],
        tempo: 8
      },
      contact: true,
      soundBased: false
    },
    {
      id: 126,
      name: "Crystal Shard",
      type: "rock",
      category: "status",
      power: 0,
      accuracy: 90,
      pp: 10,
      priority: 0,
      critStage: 0,
      effect: {
        kind: "seed",
        chance: 100,
        stat: "acc",
        stages: 1,
        status: null,
        healFrac: 0,
        drainFrac: 0,
        recoilFrac: 0,
        hits: 1,
        target: "foe",
        duration: 3
      },
      description: "A rock-type status technique. It deals no direct damage and may inflict seed. Favoured by trainers around volcano routes.",
      anim: {
        color: "#9a7b4f",
        shape: "spiral",
        particles: 38,
        shake: 5,
        flash: false,
        keyframes: [
          {
            t: 0,
            scale: 0.4,
            alpha: 0.6
          },
          {
            t: 0.35,
            scale: 1.0,
            alpha: 1
          },
          {
            t: 0.7,
            scale: 1.3,
            alpha: 0.8
          },
          {
            t: 1,
            scale: 1.6,
            alpha: 0
          }
        ]
      },
      sound: {
        wave: "triangle",
        baseNote: 4,
        notes: [14, 14, 2, 2],
        tempo: 10
      },
      contact: false,
      soundBased: false
    },
    {
      id: 127,
      name: "Landslide Rush",
      type: "rock",
      category: "physical",
      power: 110,
      accuracy: 85,
      pp: 10,
      priority: 0,
      critStage: 0,
      effect: {
        kind: "none",
        chance: 0,
        stat: "atk",
        stages: 2,
        status: null,
        healFrac: 0,
        drainFrac: 0,
        recoilFrac: 0,
        hits: 1,
        target: "foe",
        duration: 0
      },
      description: "A rock-type physical technique. It deals 110 base power damage. Favoured by trainers around lake routes.",
      anim: {
        color: "#9a7b4f",
        shape: "burst",
        particles: 44,
        shake: 6,
        flash: true,
        keyframes: [
          {
            t: 0,
            scale: 0.4,
            alpha: 0.6
          },
          {
            t: 0.35,
            scale: 1.0,
            alpha: 1
          },
          {
            t: 0.7,
            scale: 1.3,
            alpha: 0.8
          },
          {
            t: 1,
            scale: 1.6,
            alpha: 0
          }
        ]
      },
      sound: {
        wave: "sawtooth",
        baseNote: 7,
        notes: [4, 7, 12, 0],
        tempo: 12
      },
      contact: true,
      soundBased: false
    },
    {
      id: 128,
      name: "Granite Guard",
      type: "rock",
      category: "special",
      power: 130,
      accuracy: 80,
      pp: 5,
      priority: 0,
      critStage: 0,
      effect: {
        kind: "paralyze",
        chance: 10,
        stat: "def",
        stages: 1,
        status: "paralyze",
        healFrac: 0,
        drainFrac: 0,
        recoilFrac: 0,
        hits: 1,
        target: "foe",
        duration: 0
      },
      description: "A rock-type special technique. It deals 130 base power damage and may inflict paralyze. Favoured by trainers around summit routes.",
      anim: {
        color: "#9a7b4f",
        shape: "rain",
        particles: 50,
        shake: 7,
        flash: true,
        keyframes: [
          {
            t: 0,
            scale: 0.4,
            alpha: 0.6
          },
          {
            t: 0.35,
            scale: 1.0,
            alpha: 1
          },
          {
            t: 0.7,
            scale: 1.3,
            alpha: 0.8
          },
          {
            t: 1,
            scale: 1.6,
            alpha: 0
          }
        ]
      },
      sound: {
        wave: "sine",
        baseNote: 12,
        notes: [7, 9, 0, 9],
        tempo: 14
      },
      contact: false,
      soundBased: false
    },
    {
      id: 129,
      name: "Fossil Strike",
      type: "rock",
      category: "physical",
      power: 40,
      accuracy: 100,
      pp: 30,
      priority: 0,
      critStage: 0,
      effect: {
        kind: "flinch",
        chance: 20,
        stat: "spa",
        stages: 1,
        status: null,
        healFrac: 0,
        drainFrac: 0,
        recoilFrac: 0,
        hits: 1,
        target: "foe",
        duration: 0
      },
      description: "A rock-type physical technique. It deals 40 base power damage and may inflict flinch. Favoured by trainers around town routes.",
      anim: {
        color: "#9a7b4f",
        shape: "orb",
        particles: 8,
        shake: 0,
        flash: true,
        keyframes: [
          {
            t: 0,
            scale: 0.4,
            alpha: 0.6
          },
          {
            t: 0.35,
            scale: 1.0,
            alpha: 1
          },
          {
            t: 0.7,
            scale: 1.3,
            alpha: 0.8
          },
          {
            t: 1,
            scale: 1.6,
            alpha: 0
          }
        ]
      },
      sound: {
        wave: "square",
        baseNote: 0,
        notes: [12, 7, 2, 2],
        tempo: 8
      },
      contact: true,
      soundBased: false
    },
    {
      id: 130,
      name: "Avalanche Fall",
      type: "rock",
      category: "special",
      power: 55,
      accuracy: 100,
      pp: 25,
      priority: 0,
      critStage: 0,
      effect: {
        kind: "drain",
        chance: 30,
        stat: "spd",
        stages: 2,
        status: null,
        healFrac: 0,
        drainFrac: 0.5,
        recoilFrac: 0,
        hits: 1,
        target: "foe",
        duration: 0
      },
      description: "A rock-type special technique. It deals 55 base power damage and may inflict drain. Favoured by trainers around grassland routes.",
      anim: {
        color: "#9a7b4f",
        shape: "beam",
        particles: 14,
        shake: 1,
        flash: true,
        keyframes: [
          {
            t: 0,
            scale: 0.4,
            alpha: 0.6
          },
          {
            t: 0.35,
            scale: 1.0,
            alpha: 1
          },
          {
            t: 0.7,
            scale: 1.3,
            alpha: 0.8
          },
          {
            t: 1,
            scale: 1.6,
            alpha: 0
          }
        ]
      },
      sound: {
        wave: "triangle",
        baseNote: 4,
        notes: [12, 12, 9, 0],
        tempo: 10
      },
      contact: false,
      soundBased: false
    },
    {
      id: 131,
      name: "Obsidian Blade",
      type: "rock",
      category: "physical",
      power: 65,
      accuracy: 100,
      pp: 20,
      priority: 0,
      critStage: 0,
      effect: {
        kind: "multi",
        chance: 50,
        stat: "spe",
        stages: 1,
        status: null,
        healFrac: 0,
        drainFrac: 0,
        recoilFrac: 0,
        hits: 4,
        target: "foe",
        duration: 0
      },
      description: "A rock-type physical technique. It deals 65 base power damage and may inflict multi. Favoured by trainers around forest routes.",
      anim: {
        color: "#9a7b4f",
        shape: "wave",
        particles: 20,
        shake: 2,
        flash: true,
        keyframes: [
          {
            t: 0,
            scale: 0.4,
            alpha: 0.6
          },
          {
            t: 0.35,
            scale: 1.0,
            alpha: 1
          },
          {
            t: 0.7,
            scale: 1.3,
            alpha: 0.8
          },
          {
            t: 1,
            scale: 1.6,
            alpha: 0
          }
        ]
      },
      sound: {
        wave: "sawtooth",
        baseNote: 7,
        notes: [7, 0, 9, 7],
        tempo: 12
      },
      contact: true,
      soundBased: false
    },
    {
      id: 132,
      name: "Dust Devil",
      type: "rock",
      category: "status",
      power: 0,
      accuracy: 100,
      pp: 15,
      priority: 0,
      critStage: 0,
      effect: {
        kind: "trap",
        chance: 100,
        stat: "acc",
        stages: 1,
        status: null,
        healFrac: 0,
        drainFrac: 0,
        recoilFrac: 0,
        hits: 1,
        target: "foe",
        duration: 5
      },
      description: "A rock-type status technique. It deals no direct damage and may inflict trap. Favoured by trainers around beach routes.",
      anim: {
        color: "#9a7b4f",
        shape: "shards",
        particles: 26,
        shake: 3,
        flash: false,
        keyframes: [
          {
            t: 0,
            scale: 0.4,
            alpha: 0.6
          },
          {
            t: 0.35,
            scale: 1.0,
            alpha: 1
          },
          {
            t: 0.7,
            scale: 1.3,
            alpha: 0.8
          },
          {
            t: 1,
            scale: 1.6,
            alpha: 0
          }
        ]
      },
      sound: {
        wave: "sine",
        baseNote: 12,
        notes: [0, 0, 0, 0],
        tempo: 14
      },
      contact: false,
      soundBased: false
    },
    {
      id: 133,
      name: "Mountain Press",
      type: "rock",
      category: "physical",
      power: 85,
      accuracy: 95,
      pp: 15,
      priority: 0,
      critStage: 0,
      effect: {
        kind: "none",
        chance: 0,
        stat: "atk",
        stages: 2,
        status: null,
        healFrac: 0,
        drainFrac: 0,
        recoilFrac: 0,
        hits: 1,
        target: "foe",
        duration: 0
      },
      description: "A rock-type physical technique. It deals 85 base power damage. Favoured by trainers around cave routes.",
      anim: {
        color: "#9a7b4f",
        shape: "ring",
        particles: 32,
        shake: 4,
        flash: true,
        keyframes: [
          {
            t: 0,
            scale: 0.4,
            alpha: 0.6
          },
          {
            t: 0.35,
            scale: 1.0,
            alpha: 1
          },
          {
            t: 0.7,
            scale: 1.3,
            alpha: 0.8
          },
          {
            t: 1,
            scale: 1.6,
            alpha: 0
          }
        ]
      },
      sound: {
        wave: "square",
        baseNote: 0,
        notes: [12, 4, 7, 7],
        tempo: 8
      },
      contact: true,
      soundBased: false
    },
    {
      id: 134,
      name: "Gem Cannon",
      type: "rock",
      category: "special",
      power: 95,
      accuracy: 90,
      pp: 10,
      priority: 0,
      critStage: 0,
      effect: {
        kind: "burn",
        chance: 10,
        stat: "def",
        stages: 1,
        status: "burn",
        healFrac: 0,
        drainFrac: 0,
        recoilFrac: 0,
        hits: 1,
        target: "foe",
        duration: 0
      },
      description: "A rock-type special technique. It deals 95 base power damage and may inflict burn. Favoured by trainers around volcano routes.",
      anim: {
        color: "#9a7b4f",
        shape: "spiral",
        particles: 38,
        shake: 5,
        flash: true,
        keyframes: [
          {
            t: 0,
            scale: 0.4,
            alpha: 0.6
          },
          {
            t: 0.35,
            scale: 1.0,
            alpha: 1
          },
          {
            t: 0.7,
            scale: 1.3,
            alpha: 0.8
          },
          {
            t: 1,
            scale: 1.6,
            alpha: 0
          }
        ]
      },
      sound: {
        wave: "triangle",
        baseNote: 4,
        notes: [4, 7, 9, 0],
        tempo: 10
      },
      contact: false,
      soundBased: false
    },
    {
      id: 135,
      name: "Slate Shield",
      type: "rock",
      category: "physical",
      power: 110,
      accuracy: 85,
      pp: 10,
      priority: 0,
      critStage: 0,
      effect: {
        kind: "flinch",
        chance: 20,
        stat: "spa",
        stages: 1,
        status: null,
        healFrac: 0,
        drainFrac: 0,
        recoilFrac: 0,
        hits: 1,
        target: "foe",
        duration: 0
      },
      description: "A rock-type physical technique. It deals 110 base power damage and may inflict flinch. Favoured by trainers around lake routes.",
      anim: {
        color: "#9a7b4f",
        shape: "burst",
        particles: 44,
        shake: 6,
        flash: true,
        keyframes: [
          {
            t: 0,
            scale: 0.4,
            alpha: 0.6
          },
          {
            t: 0.35,
            scale: 1.0,
            alpha: 1
          },
          {
            t: 0.7,
            scale: 1.3,
            alpha: 0.8
          },
          {
            t: 1,
            scale: 1.6,
            alpha: 0
          }
        ]
      },
      sound: {
        wave: "sawtooth",
        baseNote: 7,
        notes: [14, 2, 9, 4],
        tempo: 12
      },
      contact: true,
      soundBased: false
    },
    {
      id: 136,
      name: "Tectonic Shift",
      type: "rock",
      category: "physical",
      power: 130,
      accuracy: 80,
      pp: 5,
      priority: 0,
      critStage: 0,
      effect: {
        kind: "stat-down",
        chance: 30,
        stat: "spd",
        stages: -2,
        status: null,
        healFrac: 0,
        drainFrac: 0,
        recoilFrac: 0,
        hits: 1,
        target: "foe",
        duration: 0
      },
      description: "A rock-type physical technique. It deals 130 base power damage and may inflict stat-down. Favoured by trainers around summit routes.",
      anim: {
        color: "#9a7b4f",
        shape: "rain",
        particles: 50,
        shake: 7,
        flash: true,
        keyframes: [
          {
            t: 0,
            scale: 0.4,
            alpha: 0.6
          },
          {
            t: 0.35,
            scale: 1.0,
            alpha: 1
          },
          {
            t: 0.7,
            scale: 1.3,
            alpha: 0.8
          },
          {
            t: 1,
            scale: 1.6,
            alpha: 0
          }
        ]
      },
      sound: {
        wave: "sine",
        baseNote: 12,
        notes: [9, 2, 9, 14],
        tempo: 14
      },
      contact: true,
      soundBased: false
    },
    {
      id: 137,
      name: "Meteor Pebble",
      type: "rock",
      category: "physical",
      power: 40,
      accuracy: 100,
      pp: 30,
      priority: 0,
      critStage: 0,
      effect: {
        kind: "drain",
        chance: 50,
        stat: "spe",
        stages: 1,
        status: null,
        healFrac: 0,
        drainFrac: 0.5,
        recoilFrac: 0,
        hits: 1,
        target: "foe",
        duration: 0
      },
      description: "A rock-type physical technique. It deals 40 base power damage and may inflict drain. Favoured by trainers around town routes.",
      anim: {
        color: "#9a7b4f",
        shape: "orb",
        particles: 8,
        shake: 0,
        flash: true,
        keyframes: [
          {
            t: 0,
            scale: 0.4,
            alpha: 0.6
          },
          {
            t: 0.35,
            scale: 1.0,
            alpha: 1
          },
          {
            t: 0.7,
            scale: 1.3,
            alpha: 0.8
          },
          {
            t: 1,
            scale: 1.6,
            alpha: 0
          }
        ]
      },
      sound: {
        wave: "square",
        baseNote: 0,
        notes: [12, 0, 12, 12],
        tempo: 8
      },
      contact: true,
      soundBased: false
    },
    {
      id: 138,
      name: "Canyon Echo",
      type: "rock",
      category: "status",
      power: 0,
      accuracy: 90,
      pp: 25,
      priority: 0,
      critStage: 1,
      effect: {
        kind: "crit",
        chance: 100,
        stat: "acc",
        stages: 1,
        status: null,
        healFrac: 0,
        drainFrac: 0,
        recoilFrac: 0,
        hits: 1,
        target: "foe",
        duration: 0
      },
      description: "A rock-type status technique. It deals no direct damage and may inflict crit. Favoured by trainers around grassland routes.",
      anim: {
        color: "#9a7b4f",
        shape: "beam",
        particles: 14,
        shake: 1,
        flash: false,
        keyframes: [
          {
            t: 0,
            scale: 0.4,
            alpha: 0.6
          },
          {
            t: 0.35,
            scale: 1.0,
            alpha: 1
          },
          {
            t: 0.7,
            scale: 1.3,
            alpha: 0.8
          },
          {
            t: 1,
            scale: 1.6,
            alpha: 0
          }
        ]
      },
      sound: {
        wave: "triangle",
        baseNote: 4,
        notes: [14, 9, 12, 12],
        tempo: 10
      },
      contact: false,
      soundBased: true
    },
    {
      id: 139,
      name: "Basalt Column",
      type: "rock",
      category: "physical",
      power: 65,
      accuracy: 100,
      pp: 20,
      priority: 0,
      critStage: 0,
      effect: {
        kind: "confuse",
        chance: 0,
        stat: "atk",
        stages: 2,
        status: null,
        healFrac: 0,
        drainFrac: 0,
        recoilFrac: 0,
        hits: 1,
        target: "foe",
        duration: 4
      },
      description: "A rock-type physical technique. It deals 65 base power damage and may inflict confuse. Favoured by trainers around forest routes.",
      anim: {
        color: "#9a7b4f",
        shape: "wave",
        particles: 20,
        shake: 2,
        flash: true,
        keyframes: [
          {
            t: 0,
            scale: 0.4,
            alpha: 0.6
          },
          {
            t: 0.35,
            scale: 1.0,
            alpha: 1
          },
          {
            t: 0.7,
            scale: 1.3,
            alpha: 0.8
          },
          {
            t: 1,
            scale: 1.6,
            alpha: 0
          }
        ]
      },
      sound: {
        wave: "sawtooth",
        baseNote: 7,
        notes: [2, 2, 14, 9],
        tempo: 12
      },
      contact: true,
      soundBased: false
    },
    {
      id: 140,
      name: "Diamond Dust",
      type: "rock",
      category: "special",
      power: 75,
      accuracy: 100,
      pp: 15,
      priority: 0,
      critStage: 0,
      effect: {
        kind: "none",
        chance: 0,
        stat: "def",
        stages: 1,
        status: null,
        healFrac: 0,
        drainFrac: 0,
        recoilFrac: 0,
        hits: 1,
        target: "foe",
        duration: 0
      },
      description: "A rock-type special technique. It deals 75 base power damage. Favoured by trainers around beach routes.",
      anim: {
        color: "#9a7b4f",
        shape: "shards",
        particles: 26,
        shake: 3,
        flash: true,
        keyframes: [
          {
            t: 0,
            scale: 0.4,
            alpha: 0.6
          },
          {
            t: 0.35,
            scale: 1.0,
            alpha: 1
          },
          {
            t: 0.7,
            scale: 1.3,
            alpha: 0.8
          },
          {
            t: 1,
            scale: 1.6,
            alpha: 0
          }
        ]
      },
      sound: {
        wave: "sine",
        baseNote: 12,
        notes: [14, 2, 4, 4],
        tempo: 14
      },
      contact: false,
      soundBased: false
    },
    {
      id: 141,
      name: "Ancient Rune",
      type: "rock",
      category: "physical",
      power: 85,
      accuracy: 95,
      pp: 15,
      priority: 0,
      critStage: 0,
      effect: {
        kind: "flinch",
        chance: 20,
        stat: "spa",
        stages: 1,
        status: null,
        healFrac: 0,
        drainFrac: 0,
        recoilFrac: 0,
        hits: 1,
        target: "foe",
        duration: 0
      },
      description: "A rock-type physical technique. It deals 85 base power damage and may inflict flinch. Favoured by trainers around cave routes.",
      anim: {
        color: "#9a7b4f",
        shape: "ring",
        particles: 32,
        shake: 4,
        flash: true,
        keyframes: [
          {
            t: 0,
            scale: 0.4,
            alpha: 0.6
          },
          {
            t: 0.35,
            scale: 1.0,
            alpha: 1
          },
          {
            t: 0.7,
            scale: 1.3,
            alpha: 0.8
          },
          {
            t: 1,
            scale: 1.6,
            alpha: 0
          }
        ]
      },
      sound: {
        wave: "square",
        baseNote: 0,
        notes: [4, 0, 12, 9],
        tempo: 8
      },
      contact: true,
      soundBased: false
    },
    {
      id: 142,
      name: "Continental Drift",
      type: "rock",
      category: "special",
      power: 95,
      accuracy: 90,
      pp: 10,
      priority: 0,
      critStage: 0,
      effect: {
        kind: "freeze",
        chance: 30,
        stat: "spd",
        stages: 2,
        status: "freeze",
        healFrac: 0,
        drainFrac: 0,
        recoilFrac: 0,
        hits: 1,
        target: "foe",
        duration: 0
      },
      description: "A rock-type special technique. It deals 95 base power damage and may inflict freeze. Favoured by trainers around volcano routes.",
      anim: {
        color: "#9a7b4f",
        shape: "spiral",
        particles: 38,
        shake: 5,
        flash: true,
        keyframes: [
          {
            t: 0,
            scale: 0.4,
            alpha: 0.6
          },
          {
            t: 0.35,
            scale: 1.0,
            alpha: 1
          },
          {
            t: 0.7,
            scale: 1.3,
            alpha: 0.8
          },
          {
            t: 1,
            scale: 1.6,
            alpha: 0
          }
        ]
      },
      sound: {
        wave: "triangle",
        baseNote: 4,
        notes: [9, 0, 9, 2],
        tempo: 10
      },
      contact: false,
      soundBased: false
    },
    {
      id: 143,
      name: "Monolith Slam",
      type: "rock",
      category: "physical",
      power: 110,
      accuracy: 85,
      pp: 10,
      priority: 0,
      critStage: 0,
      effect: {
        kind: "stat-up",
        chance: 50,
        stat: "spe",
        stages: 1,
        status: null,
        healFrac: 0,
        drainFrac: 0,
        recoilFrac: 0,
        hits: 1,
        target: "self",
        duration: 0
      },
      description: "A rock-type physical technique. It deals 110 base power damage and may inflict stat-up. Favoured by trainers around lake routes.",
      anim: {
        color: "#9a7b4f",
        shape: "burst",
        particles: 44,
        shake: 6,
        flash: true,
        keyframes: [
          {
            t: 0,
            scale: 0.4,
            alpha: 0.6
          },
          {
            t: 0.35,
            scale: 1.0,
            alpha: 1
          },
          {
            t: 0.7,
            scale: 1.3,
            alpha: 0.8
          },
          {
            t: 1,
            scale: 1.6,
            alpha: 0
          }
        ]
      },
      sound: {
        wave: "sawtooth",
        baseNote: 7,
        notes: [4, 12, 7, 12],
        tempo: 12
      },
      contact: true,
      soundBased: false
    },
    {
      id: 144,
      name: "Asteroid Fall",
      type: "rock",
      category: "status",
      power: 0,
      accuracy: 100,
      pp: 5,
      priority: 0,
      critStage: 0,
      effect: {
        kind: "recoil",
        chance: 100,
        stat: "acc",
        stages: 1,
        status: null,
        healFrac: 0,
        drainFrac: 0,
        recoilFrac: 0.25,
        hits: 1,
        target: "foe",
        duration: 0
      },
      description: "A rock-type status technique. It deals no direct damage and may inflict recoil. Favoured by trainers around summit routes.",
      anim: {
        color: "#9a7b4f",
        shape: "rain",
        particles: 50,
        shake: 7,
        flash: false,
        keyframes: [
          {
            t: 0,
            scale: 0.4,
            alpha: 0.6
          },
          {
            t: 0.35,
            scale: 1.0,
            alpha: 1
          },
          {
            t: 0.7,
            scale: 1.3,
            alpha: 0.8
          },
          {
            t: 1,
            scale: 1.6,
            alpha: 0
          }
        ]
      },
      sound: {
        wave: "sine",
        baseNote: 12,
        notes: [12, 7, 2, 0],
        tempo: 14
      },
      contact: false,
      soundBased: false
    },
    {
      id: 145,
      name: "Shade Tap",
      type: "ghost",
      category: "physical",
      power: 40,
      accuracy: 100,
      pp: 30,
      priority: 0,
      critStage: 0,
      effect: {
        kind: "sleep",
        chance: 0,
        stat: "atk",
        stages: 2,
        status: "sleep",
        healFrac: 0,
        drainFrac: 0,
        recoilFrac: 0,
        hits: 1,
        target: "foe",
        duration: 0
      },
      description: "A ghost-type physical technique. It deals 40 base power damage and may inflict sleep. Favoured by trainers around town routes.",
      anim: {
        color: "#6b4fa1",
        shape: "orb",
        particles: 8,
        shake: 0,
        flash: true,
        keyframes: [
          {
            t: 0,
            scale: 0.4,
            alpha: 0.6
          },
          {
            t: 0.35,
            scale: 1.0,
            alpha: 1
          },
          {
            t: 0.7,
            scale: 1.3,
            alpha: 0.8
          },
          {
            t: 1,
            scale: 1.6,
            alpha: 0
          }
        ]
      },
      sound: {
        wave: "square",
        baseNote: 0,
        notes: [9, 7, 7, 12],
        tempo: 8
      },
      contact: true,
      soundBased: false
    },
    {
      id: 146,
      name: "Phantom Veil",
      type: "ghost",
      category: "special",
      power: 55,
      accuracy: 100,
      pp: 25,
      priority: 0,
      critStage: 0,
      effect: {
        kind: "flinch",
        chance: 10,
        stat: "def",
        stages: 1,
        status: null,
        healFrac: 0,
        drainFrac: 0,
        recoilFrac: 0,
        hits: 1,
        target: "foe",
        duration: 0
      },
      description: "A ghost-type special technique. It deals 55 base power damage and may inflict flinch. Favoured by trainers around grassland routes.",
      anim: {
        color: "#6b4fa1",
        shape: "beam",
        particles: 14,
        shake: 1,
        flash: true,
        keyframes: [
          {
            t: 0,
            scale: 0.4,
            alpha: 0.6
          },
          {
            t: 0.35,
            scale: 1.0,
            alpha: 1
          },
          {
            t: 0.7,
            scale: 1.3,
            alpha: 0.8
          },
          {
            t: 1,
            scale: 1.6,
            alpha: 0
          }
        ]
      },
      sound: {
        wave: "triangle",
        baseNote: 4,
        notes: [7, 12, 7, 9],
        tempo: 10
      },
      contact: false,
      soundBased: false
    },
    {
      id: 147,
      name: "Curse Mark",
      type: "ghost",
      category: "physical",
      power: 65,
      accuracy: 100,
      pp: 20,
      priority: 0,
      critStage: 0,
      effect: {
        kind: "drain",
        chance: 20,
        stat: "spa",
        stages: 1,
        status: null,
        healFrac: 0,
        drainFrac: 0.5,
        recoilFrac: 0,
        hits: 1,
        target: "foe",
        duration: 0
      },
      description: "A ghost-type physical technique. It deals 65 base power damage and may inflict drain. Favoured by trainers around forest routes.",
      anim: {
        color: "#6b4fa1",
        shape: "wave",
        particles: 20,
        shake: 2,
        flash: true,
        keyframes: [
          {
            t: 0,
            scale: 0.4,
            alpha: 0.6
          },
          {
            t: 0.35,
            scale: 1.0,
            alpha: 1
          },
          {
            t: 0.7,
            scale: 1.3,
            alpha: 0.8
          },
          {
            t: 1,
            scale: 1.6,
            alpha: 0
          }
        ]
      },
      sound: {
        wave: "sawtooth",
        baseNote: 7,
        notes: [7, 0, 4, 2],
        tempo: 12
      },
      contact: true,
      soundBased: false
    },
    {
      id: 148,
      name: "Nightmare Drift",
      type: "ghost",
      category: "physical",
      power: 75,
      accuracy: 100,
      pp: 15,
      priority: 0,
      critStage: 0,
      effect: {
        kind: "multi",
        chance: 30,
        stat: "spd",
        stages: 2,
        status: null,
        healFrac: 0,
        drainFrac: 0,
        recoilFrac: 0,
        hits: 5,
        target: "foe",
        duration: 0
      },
      description: "A ghost-type physical technique. It deals 75 base power damage and may inflict multi. Favoured by trainers around beach routes.",
      anim: {
        color: "#6b4fa1",
        shape: "shards",
        particles: 26,
        shake: 3,
        flash: true,
        keyframes: [
          {
            t: 0,
            scale: 0.4,
            alpha: 0.6
          },
          {
            t: 0.35,
            scale: 1.0,
            alpha: 1
          },
          {
            t: 0.7,
            scale: 1.3,
            alpha: 0.8
          },
          {
            t: 1,
            scale: 1.6,
            alpha: 0
          }
        ]
      },
      sound: {
        wave: "sine",
        baseNote: 12,
        notes: [0, 12, 7, 2],
        tempo: 14
      },
      contact: true,
      soundBased: false
    },
    {
      id: 149,
      name: "Soul Drain",
      type: "ghost",
      category: "physical",
      power: 85,
      accuracy: 95,
      pp: 15,
      priority: 0,
      critStage: 0,
      effect: {
        kind: "trap",
        chance: 50,
        stat: "spe",
        stages: 1,
        status: null,
        healFrac: 0,
        drainFrac: 0,
        recoilFrac: 0,
        hits: 1,
        target: "foe",
        duration: 2
      },
      description: "A ghost-type physical technique. It deals 85 base power damage and may inflict trap. Favoured by trainers around cave routes.",
      anim: {
        color: "#6b4fa1",
        shape: "ring",
        particles: 32,
        shake: 4,
        flash: true,
        keyframes: [
          {
            t: 0,
            scale: 0.4,
            alpha: 0.6
          },
          {
            t: 0.35,
            scale: 1.0,
            alpha: 1
          },
          {
            t: 0.7,
            scale: 1.3,
            alpha: 0.8
          },
          {
            t: 1,
            scale: 1.6,
            alpha: 0
          }
        ]
      },
      sound: {
        wave: "square",
        baseNote: 0,
        notes: [4, 14, 14, 9],
        tempo: 8
      },
      contact: true,
      soundBased: false
    },
    {
      id: 150,
      name: "Grave Chill",
      type: "ghost",
      category: "status",
      power: 0,
      accuracy: 90,
      pp: 10,
      priority: 0,
      critStage: 0,
      effect: {
        kind: "stat-down",
        chance: 100,
        stat: "acc",
        stages: -1,
        status: null,
        healFrac: 0,
        drainFrac: 0,
        recoilFrac: 0,
        hits: 1,
        target: "foe",
        duration: 0
      },
      description: "A ghost-type status technique. It deals no direct damage and may inflict stat-down. Favoured by trainers around volcano routes.",
      anim: {
        color: "#6b4fa1",
        shape: "spiral",
        particles: 38,
        shake: 5,
        flash: false,
        keyframes: [
          {
            t: 0,
            scale: 0.4,
            alpha: 0.6
          },
          {
            t: 0.35,
            scale: 1.0,
            alpha: 1
          },
          {
            t: 0.7,
            scale: 1.3,
            alpha: 0.8
          },
          {
            t: 1,
            scale: 1.6,
            alpha: 0
          }
        ]
      },
      sound: {
        wave: "triangle",
        baseNote: 4,
        notes: [4, 12, 4, 4],
        tempo: 10
      },
      contact: false,
      soundBased: false
    },
    {
      id: 151,
      name: "Will-o-Wispet",
      type: "ghost",
      category: "physical",
      power: 110,
      accuracy: 85,
      pp: 10,
      priority: 0,
      critStage: 0,
      effect: {
        kind: "sleep",
        chance: 0,
        stat: "atk",
        stages: 2,
        status: "sleep",
        healFrac: 0,
        drainFrac: 0,
        recoilFrac: 0,
        hits: 1,
        target: "foe",
        duration: 0
      },
      description: "A ghost-type physical technique. It deals 110 base power damage and may inflict sleep. Favoured by trainers around lake routes.",
      anim: {
        color: "#6b4fa1",
        shape: "burst",
        particles: 44,
        shake: 6,
        flash: true,
        keyframes: [
          {
            t: 0,
            scale: 0.4,
            alpha: 0.6
          },
          {
            t: 0.35,
            scale: 1.0,
            alpha: 1
          },
          {
            t: 0.7,
            scale: 1.3,
            alpha: 0.8
          },
          {
            t: 1,
            scale: 1.6,
            alpha: 0
          }
        ]
      },
      sound: {
        wave: "sawtooth",
        baseNote: 7,
        notes: [7, 4, 12, 4],
        tempo: 12
      },
      contact: true,
      soundBased: false
    },
    {
      id: 152,
      name: "Shadow Sneakline",
      type: "ghost",
      category: "special",
      power: 130,
      accuracy: 80,
      pp: 5,
      priority: 0,
      critStage: 0,
      effect: {
        kind: "sleep",
        chance: 10,
        stat: "def",
        stages: 1,
        status: "sleep",
        healFrac: 0,
        drainFrac: 0,
        recoilFrac: 0,
        hits: 1,
        target: "foe",
        duration: 0
      },
      description: "A ghost-type special technique. It deals 130 base power damage and may inflict sleep. Favoured by trainers around summit routes.",
      anim: {
        color: "#6b4fa1",
        shape: "rain",
        particles: 50,
        shake: 7,
        flash: true,
        keyframes: [
          {
            t: 0,
            scale: 0.4,
            alpha: 0.6
          },
          {
            t: 0.35,
            scale: 1.0,
            alpha: 1
          },
          {
            t: 0.7,
            scale: 1.3,
            alpha: 0.8
          },
          {
            t: 1,
            scale: 1.6,
            alpha: 0
          }
        ]
      },
      sound: {
        wave: "sine",
        baseNote: 12,
        notes: [2, 14, 0, 0],
        tempo: 14
      },
      contact: false,
      soundBased: false
    },
    {
      id: 153,
      name: "Ectoplasm Blob",
      type: "ghost",
      category: "physical",
      power: 40,
      accuracy: 100,
      pp: 30,
      priority: 0,
      critStage: 0,
      effect: {
        kind: "stat-down",
        chance: 20,
        stat: "spa",
        stages: -1,
        status: null,
        healFrac: 0,
        drainFrac: 0,
        recoilFrac: 0,
        hits: 1,
        target: "foe",
        duration: 0
      },
      description: "A ghost-type physical technique. It deals 40 base power damage and may inflict stat-down. Favoured by trainers around town routes.",
      anim: {
        color: "#6b4fa1",
        shape: "orb",
        particles: 8,
        shake: 0,
        flash: true,
        keyframes: [
          {
            t: 0,
            scale: 0.4,
            alpha: 0.6
          },
          {
            t: 0.35,
            scale: 1.0,
            alpha: 1
          },
          {
            t: 0.7,
            scale: 1.3,
            alpha: 0.8
          },
          {
            t: 1,
            scale: 1.6,
            alpha: 0
          }
        ]
      },
      sound: {
        wave: "square",
        baseNote: 0,
        notes: [0, 9, 2, 14],
        tempo: 8
      },
      contact: true,
      soundBased: false
    },
    {
      id: 154,
      name: "Haunted Echo",
      type: "ghost",
      category: "special",
      power: 55,
      accuracy: 100,
      pp: 25,
      priority: 0,
      critStage: 0,
      effect: {
        kind: "drain",
        chance: 30,
        stat: "spd",
        stages: 2,
        status: null,
        healFrac: 0,
        drainFrac: 0.5,
        recoilFrac: 0,
        hits: 1,
        target: "foe",
        duration: 0
      },
      description: "A ghost-type special technique. It deals 55 base power damage and may inflict drain. Favoured by trainers around grassland routes.",
      anim: {
        color: "#6b4fa1",
        shape: "beam",
        particles: 14,
        shake: 1,
        flash: true,
        keyframes: [
          {
            t: 0,
            scale: 0.4,
            alpha: 0.6
          },
          {
            t: 0.35,
            scale: 1.0,
            alpha: 1
          },
          {
            t: 0.7,
            scale: 1.3,
            alpha: 0.8
          },
          {
            t: 1,
            scale: 1.6,
            alpha: 0
          }
        ]
      },
      sound: {
        wave: "triangle",
        baseNote: 4,
        notes: [9, 14, 14, 0],
        tempo: 10
      },
      contact: false,
      soundBased: true
    },
    {
      id: 155,
      name: "Dream Eaterlet",
      type: "ghost",
      category: "physical",
      power: 65,
      accuracy: 100,
      pp: 20,
      priority: 0,
      critStage: 1,
      effect: {
        kind: "crit",
        chance: 50,
        stat: "spe",
        stages: 1,
        status: null,
        healFrac: 0,
        drainFrac: 0,
        recoilFrac: 0,
        hits: 1,
        target: "foe",
        duration: 0
      },
      description: "A ghost-type physical technique. It deals 65 base power damage and may inflict crit. Favoured by trainers around forest routes.",
      anim: {
        color: "#6b4fa1",
        shape: "wave",
        particles: 20,
        shake: 2,
        flash: true,
        keyframes: [
          {
            t: 0,
            scale: 0.4,
            alpha: 0.6
          },
          {
            t: 0.35,
            scale: 1.0,
            alpha: 1
          },
          {
            t: 0.7,
            scale: 1.3,
            alpha: 0.8
          },
          {
            t: 1,
            scale: 1.6,
            alpha: 0
          }
        ]
      },
      sound: {
        wave: "sawtooth",
        baseNote: 7,
        notes: [7, 14, 0, 2],
        tempo: 12
      },
      contact: true,
      soundBased: false
    },
    {
      id: 156,
      name: "Poltergeist Toss",
      type: "ghost",
      category: "status",
      power: 0,
      accuracy: 100,
      pp: 15,
      priority: 0,
      critStage: 0,
      effect: {
        kind: "confuse",
        chance: 100,
        stat: "acc",
        stages: 1,
        status: null,
        healFrac: 0,
        drainFrac: 0,
        recoilFrac: 0,
        hits: 1,
        target: "foe",
        duration: 5
      },
      description: "A ghost-type status technique. It deals no direct damage and may inflict confuse. Favoured by trainers around beach routes.",
      anim: {
        color: "#6b4fa1",
        shape: "shards",
        particles: 26,
        shake: 3,
        flash: false,
        keyframes: [
          {
            t: 0,
            scale: 0.4,
            alpha: 0.6
          },
          {
            t: 0.35,
            scale: 1.0,
            alpha: 1
          },
          {
            t: 0.7,
            scale: 1.3,
            alpha: 0.8
          },
          {
            t: 1,
            scale: 1.6,
            alpha: 0
          }
        ]
      },
      sound: {
        wave: "sine",
        baseNote: 12,
        notes: [12, 12, 12, 7],
        tempo: 14
      },
      contact: false,
      soundBased: false
    },
    {
      id: 157,
      name: "Umbral Grasp",
      type: "ghost",
      category: "physical",
      power: 85,
      accuracy: 95,
      pp: 15,
      priority: 0,
      critStage: 0,
      effect: {
        kind: "none",
        chance: 0,
        stat: "atk",
        stages: 2,
        status: null,
        healFrac: 0,
        drainFrac: 0,
        recoilFrac: 0,
        hits: 1,
        target: "foe",
        duration: 0
      },
      description: "A ghost-type physical technique. It deals 85 base power damage. Favoured by trainers around cave routes.",
      anim: {
        color: "#6b4fa1",
        shape: "ring",
        particles: 32,
        shake: 4,
        flash: true,
        keyframes: [
          {
            t: 0,
            scale: 0.4,
            alpha: 0.6
          },
          {
            t: 0.35,
            scale: 1.0,
            alpha: 1
          },
          {
            t: 0.7,
            scale: 1.3,
            alpha: 0.8
          },
          {
            t: 1,
            scale: 1.6,
            alpha: 0
          }
        ]
      },
      sound: {
        wave: "square",
        baseNote: 0,
        notes: [2, 9, 7, 12],
        tempo: 8
      },
      contact: true,
      soundBased: false
    },
    {
      id: 158,
      name: "Spirit Lantern",
      type: "ghost",
      category: "special",
      power: 95,
      accuracy: 90,
      pp: 10,
      priority: 0,
      critStage: 0,
      effect: {
        kind: "poison",
        chance: 10,
        stat: "def",
        stages: 1,
        status: "poison",
        healFrac: 0,
        drainFrac: 0,
        recoilFrac: 0,
        hits: 1,
        target: "foe",
        duration: 0
      },
      description: "A ghost-type special technique. It deals 95 base power damage and may inflict poison. Favoured by trainers around volcano routes.",
      anim: {
        color: "#6b4fa1",
        shape: "spiral",
        particles: 38,
        shake: 5,
        flash: true,
        keyframes: [
          {
            t: 0,
            scale: 0.4,
            alpha: 0.6
          },
          {
            t: 0.35,
            scale: 1.0,
            alpha: 1
          },
          {
            t: 0.7,
            scale: 1.3,
            alpha: 0.8
          },
          {
            t: 1,
            scale: 1.6,
            alpha: 0
          }
        ]
      },
      sound: {
        wave: "triangle",
        baseNote: 4,
        notes: [14, 2, 4, 4],
        tempo: 10
      },
      contact: false,
      soundBased: false
    },
    {
      id: 159,
      name: "Hex Sigil",
      type: "ghost",
      category: "physical",
      power: 110,
      accuracy: 85,
      pp: 10,
      priority: 0,
      critStage: 0,
      effect: {
        kind: "sleep",
        chance: 20,
        stat: "spa",
        stages: 1,
        status: "sleep",
        healFrac: 0,
        drainFrac: 0,
        recoilFrac: 0,
        hits: 1,
        target: "foe",
        duration: 0
      },
      description: "A ghost-type physical technique. It deals 110 base power damage and may inflict sleep. Favoured by trainers around lake routes.",
      anim: {
        color: "#6b4fa1",
        shape: "burst",
        particles: 44,
        shake: 6,
        flash: true,
        keyframes: [
          {
            t: 0,
            scale: 0.4,
            alpha: 0.6
          },
          {
            t: 0.35,
            scale: 1.0,
            alpha: 1
          },
          {
            t: 0.7,
            scale: 1.3,
            alpha: 0.8
          },
          {
            t: 1,
            scale: 1.6,
            alpha: 0
          }
        ]
      },
      sound: {
        wave: "sawtooth",
        baseNote: 7,
        notes: [2, 14, 0, 12],
        tempo: 12
      },
      contact: true,
      soundBased: false
    },
    {
      id: 160,
      name: "Vanish Step",
      type: "ghost",
      category: "physical",
      power: 130,
      accuracy: 80,
      pp: 5,
      priority: 0,
      critStage: 0,
      effect: {
        kind: "stat-up",
        chance: 30,
        stat: "spd",
        stages: 2,
        status: null,
        healFrac: 0,
        drainFrac: 0,
        recoilFrac: 0,
        hits: 1,
        target: "self",
        duration: 0
      },
      description: "A ghost-type physical technique. It deals 130 base power damage and may inflict stat-up. Favoured by trainers around summit routes.",
      anim: {
        color: "#6b4fa1",
        shape: "rain",
        particles: 50,
        shake: 7,
        flash: true,
        keyframes: [
          {
            t: 0,
            scale: 0.4,
            alpha: 0.6
          },
          {
            t: 0.35,
            scale: 1.0,
            alpha: 1
          },
          {
            t: 0.7,
            scale: 1.3,
            alpha: 0.8
          },
          {
            t: 1,
            scale: 1.6,
            alpha: 0
          }
        ]
      },
      sound: {
        wave: "sine",
        baseNote: 12,
        notes: [4, 7, 9, 9],
        tempo: 14
      },
      contact: true,
      soundBased: false
    },
    {
      id: 161,
      name: "Gloom Cloud",
      type: "ghost",
      category: "physical",
      power: 40,
      accuracy: 100,
      pp: 30,
      priority: 0,
      critStage: 0,
      effect: {
        kind: "recoil",
        chance: 50,
        stat: "spe",
        stages: 1,
        status: null,
        healFrac: 0,
        drainFrac: 0,
        recoilFrac: 0.25,
        hits: 1,
        target: "foe",
        duration: 0
      },
      description: "A ghost-type physical technique. It deals 40 base power damage and may inflict recoil. Favoured by trainers around town routes.",
      anim: {
        color: "#6b4fa1",
        shape: "orb",
        particles: 8,
        shake: 0,
        flash: true,
        keyframes: [
          {
            t: 0,
            scale: 0.4,
            alpha: 0.6
          },
          {
            t: 0.35,
            scale: 1.0,
            alpha: 1
          },
          {
            t: 0.7,
            scale: 1.3,
            alpha: 0.8
          },
          {
            t: 1,
            scale: 1.6,
            alpha: 0
          }
        ]
      },
      sound: {
        wave: "square",
        baseNote: 0,
        notes: [7, 2, 7, 7],
        tempo: 8
      },
      contact: true,
      soundBased: false
    },
    {
      id: 162,
      name: "Requiem Note",
      type: "ghost",
      category: "status",
      power: 0,
      accuracy: 90,
      pp: 25,
      priority: 1,
      critStage: 0,
      effect: {
        kind: "priority",
        chance: 100,
        stat: "acc",
        stages: 1,
        status: null,
        healFrac: 0,
        drainFrac: 0,
        recoilFrac: 0,
        hits: 1,
        target: "foe",
        duration: 0
      },
      description: "A ghost-type status technique. It deals no direct damage and may inflict priority. Favoured by trainers around grassland routes.",
      anim: {
        color: "#6b4fa1",
        shape: "beam",
        particles: 14,
        shake: 1,
        flash: false,
        keyframes: [
          {
            t: 0,
            scale: 0.4,
            alpha: 0.6
          },
          {
            t: 0.35,
            scale: 1.0,
            alpha: 1
          },
          {
            t: 0.7,
            scale: 1.3,
            alpha: 0.8
          },
          {
            t: 1,
            scale: 1.6,
            alpha: 0
          }
        ]
      },
      sound: {
        wave: "triangle",
        baseNote: 4,
        notes: [7, 2, 2, 0],
        tempo: 10
      },
      contact: false,
      soundBased: false
    },
    {
      id: 163,
      name: "Mirror Curse",
      type: "ghost",
      category: "physical",
      power: 65,
      accuracy: 100,
      pp: 20,
      priority: 0,
      critStage: 0,
      effect: {
        kind: "seed",
        chance: 0,
        stat: "atk",
        stages: 2,
        status: null,
        healFrac: 0,
        drainFrac: 0,
        recoilFrac: 0,
        hits: 1,
        target: "foe",
        duration: 4
      },
      description: "A ghost-type physical technique. It deals 65 base power damage and may inflict seed. Favoured by trainers around forest routes.",
      anim: {
        color: "#6b4fa1",
        shape: "wave",
        particles: 20,
        shake: 2,
        flash: true,
        keyframes: [
          {
            t: 0,
            scale: 0.4,
            alpha: 0.6
          },
          {
            t: 0.35,
            scale: 1.0,
            alpha: 1
          },
          {
            t: 0.7,
            scale: 1.3,
            alpha: 0.8
          },
          {
            t: 1,
            scale: 1.6,
            alpha: 0
          }
        ]
      },
      sound: {
        wave: "sawtooth",
        baseNote: 7,
        notes: [14, 0, 0, 2],
        tempo: 12
      },
      contact: true,
      soundBased: false
    },
    {
      id: 164,
      name: "Astral Projection",
      type: "ghost",
      category: "special",
      power: 75,
      accuracy: 100,
      pp: 15,
      priority: 0,
      critStage: 0,
      effect: {
        kind: "none",
        chance: 0,
        stat: "def",
        stages: 1,
        status: null,
        healFrac: 0,
        drainFrac: 0,
        recoilFrac: 0,
        hits: 1,
        target: "foe",
        duration: 0
      },
      description: "A ghost-type special technique. It deals 75 base power damage. Favoured by trainers around beach routes.",
      anim: {
        color: "#6b4fa1",
        shape: "shards",
        particles: 26,
        shake: 3,
        flash: true,
        keyframes: [
          {
            t: 0,
            scale: 0.4,
            alpha: 0.6
          },
          {
            t: 0.35,
            scale: 1.0,
            alpha: 1
          },
          {
            t: 0.7,
            scale: 1.3,
            alpha: 0.8
          },
          {
            t: 1,
            scale: 1.6,
            alpha: 0
          }
        ]
      },
      sound: {
        wave: "sine",
        baseNote: 12,
        notes: [0, 4, 14, 7],
        tempo: 14
      },
      contact: false,
      soundBased: false
    },
    {
      id: 165,
      name: "Void Gaze",
      type: "ghost",
      category: "physical",
      power: 85,
      accuracy: 95,
      pp: 15,
      priority: 0,
      critStage: 0,
      effect: {
        kind: "sleep",
        chance: 20,
        stat: "spa",
        stages: 1,
        status: "sleep",
        healFrac: 0,
        drainFrac: 0,
        recoilFrac: 0,
        hits: 1,
        target: "foe",
        duration: 0
      },
      description: "A ghost-type physical technique. It deals 85 base power damage and may inflict sleep. Favoured by trainers around cave routes.",
      anim: {
        color: "#6b4fa1",
        shape: "ring",
        particles: 32,
        shake: 4,
        flash: true,
        keyframes: [
          {
            t: 0,
            scale: 0.4,
            alpha: 0.6
          },
          {
            t: 0.35,
            scale: 1.0,
            alpha: 1
          },
          {
            t: 0.7,
            scale: 1.3,
            alpha: 0.8
          },
          {
            t: 1,
            scale: 1.6,
            alpha: 0
          }
        ]
      },
      sound: {
        wave: "square",
        baseNote: 0,
        notes: [4, 9, 7, 9],
        tempo: 8
      },
      contact: true,
      soundBased: false
    },
    {
      id: 166,
      name: "Eternal Rest",
      type: "ghost",
      category: "special",
      power: 95,
      accuracy: 90,
      pp: 10,
      priority: 0,
      critStage: 0,
      effect: {
        kind: "flinch",
        chance: 30,
        stat: "spd",
        stages: 2,
        status: null,
        healFrac: 0,
        drainFrac: 0,
        recoilFrac: 0,
        hits: 1,
        target: "foe",
        duration: 0
      },
      description: "A ghost-type special technique. It deals 95 base power damage and may inflict flinch. Favoured by trainers around volcano routes.",
      anim: {
        color: "#6b4fa1",
        shape: "spiral",
        particles: 38,
        shake: 5,
        flash: true,
        keyframes: [
          {
            t: 0,
            scale: 0.4,
            alpha: 0.6
          },
          {
            t: 0.35,
            scale: 1.0,
            alpha: 1
          },
          {
            t: 0.7,
            scale: 1.3,
            alpha: 0.8
          },
          {
            t: 1,
            scale: 1.6,
            alpha: 0
          }
        ]
      },
      sound: {
        wave: "triangle",
        baseNote: 4,
        notes: [0, 14, 4, 7],
        tempo: 10
      },
      contact: false,
      soundBased: false
    },
    {
      id: 167,
      name: "Phantom Orchestra",
      type: "ghost",
      category: "physical",
      power: 110,
      accuracy: 85,
      pp: 10,
      priority: 0,
      critStage: 0,
      effect: {
        kind: "drain",
        chance: 50,
        stat: "spe",
        stages: 1,
        status: null,
        healFrac: 0,
        drainFrac: 0.5,
        recoilFrac: 0,
        hits: 1,
        target: "foe",
        duration: 0
      },
      description: "A ghost-type physical technique. It deals 110 base power damage and may inflict drain. Favoured by trainers around lake routes.",
      anim: {
        color: "#6b4fa1",
        shape: "burst",
        particles: 44,
        shake: 6,
        flash: true,
        keyframes: [
          {
            t: 0,
            scale: 0.4,
            alpha: 0.6
          },
          {
            t: 0.35,
            scale: 1.0,
            alpha: 1
          },
          {
            t: 0.7,
            scale: 1.3,
            alpha: 0.8
          },
          {
            t: 1,
            scale: 1.6,
            alpha: 0
          }
        ]
      },
      sound: {
        wave: "sawtooth",
        baseNote: 7,
        notes: [14, 9, 0, 9],
        tempo: 12
      },
      contact: true,
      soundBased: false
    },
    {
      id: 168,
      name: "Soul Requiem",
      type: "ghost",
      category: "status",
      power: 0,
      accuracy: 100,
      pp: 5,
      priority: 0,
      critStage: 0,
      effect: {
        kind: "multi",
        chance: 100,
        stat: "acc",
        stages: 1,
        status: null,
        healFrac: 0,
        drainFrac: 0,
        recoilFrac: 0,
        hits: 5,
        target: "foe",
        duration: 0
      },
      description: "A ghost-type status technique. It deals no direct damage and may inflict multi. Favoured by trainers around summit routes.",
      anim: {
        color: "#6b4fa1",
        shape: "rain",
        particles: 50,
        shake: 7,
        flash: false,
        keyframes: [
          {
            t: 0,
            scale: 0.4,
            alpha: 0.6
          },
          {
            t: 0.35,
            scale: 1.0,
            alpha: 1
          },
          {
            t: 0.7,
            scale: 1.3,
            alpha: 0.8
          },
          {
            t: 1,
            scale: 1.6,
            alpha: 0
          }
        ]
      },
      sound: {
        wave: "sine",
        baseNote: 12,
        notes: [7, 0, 2, 4],
        tempo: 14
      },
      contact: false,
      soundBased: false
    },
    {
      id: 169,
      name: "Frost Nip",
      type: "ice",
      category: "physical",
      power: 40,
      accuracy: 100,
      pp: 30,
      priority: 0,
      critStage: 0,
      effect: {
        kind: "freeze",
        chance: 0,
        stat: "atk",
        stages: 2,
        status: "freeze",
        healFrac: 0,
        drainFrac: 0,
        recoilFrac: 0,
        hits: 1,
        target: "foe",
        duration: 0
      },
      description: "A ice-type physical technique. It deals 40 base power damage and may inflict freeze. Favoured by trainers around town routes.",
      anim: {
        color: "#7fd4e8",
        shape: "orb",
        particles: 8,
        shake: 0,
        flash: true,
        keyframes: [
          {
            t: 0,
            scale: 0.4,
            alpha: 0.6
          },
          {
            t: 0.35,
            scale: 1.0,
            alpha: 1
          },
          {
            t: 0.7,
            scale: 1.3,
            alpha: 0.8
          },
          {
            t: 1,
            scale: 1.6,
            alpha: 0
          }
        ]
      },
      sound: {
        wave: "square",
        baseNote: 0,
        notes: [7, 14, 2, 0],
        tempo: 8
      },
      contact: true,
      soundBased: false
    },
    {
      id: 170,
      name: "Snowball Toss",
      type: "ice",
      category: "special",
      power: 55,
      accuracy: 100,
      pp: 25,
      priority: 0,
      critStage: 0,
      effect: {
        kind: "sleep",
        chance: 10,
        stat: "def",
        stages: 1,
        status: "sleep",
        healFrac: 0,
        drainFrac: 0,
        recoilFrac: 0,
        hits: 1,
        target: "foe",
        duration: 0
      },
      description: "A ice-type special technique. It deals 55 base power damage and may inflict sleep. Favoured by trainers around grassland routes.",
      anim: {
        color: "#7fd4e8",
        shape: "beam",
        particles: 14,
        shake: 1,
        flash: true,
        keyframes: [
          {
            t: 0,
            scale: 0.4,
            alpha: 0.6
          },
          {
            t: 0.35,
            scale: 1.0,
            alpha: 1
          },
          {
            t: 0.7,
            scale: 1.3,
            alpha: 0.8
          },
          {
            t: 1,
            scale: 1.6,
            alpha: 0
          }
        ]
      },
      sound: {
        wave: "triangle",
        baseNote: 4,
        notes: [14, 2, 9, 4],
        tempo: 10
      },
      contact: false,
      soundBased: false
    },
    {
      id: 171,
      name: "Glacier Slide",
      type: "ice",
      category: "physical",
      power: 65,
      accuracy: 100,
      pp: 20,
      priority: 0,
      critStage: 0,
      effect: {
        kind: "stat-down",
        chance: 20,
        stat: "spa",
        stages: -1,
        status: null,
        healFrac: 0,
        drainFrac: 0,
        recoilFrac: 0,
        hits: 1,
        target: "foe",
        duration: 0
      },
      description: "A ice-type physical technique. It deals 65 base power damage and may inflict stat-down. Favoured by trainers around forest routes.",
      anim: {
        color: "#7fd4e8",
        shape: "wave",
        particles: 20,
        shake: 2,
        flash: true,
        keyframes: [
          {
            t: 0,
            scale: 0.4,
            alpha: 0.6
          },
          {
            t: 0.35,
            scale: 1.0,
            alpha: 1
          },
          {
            t: 0.7,
            scale: 1.3,
            alpha: 0.8
          },
          {
            t: 1,
            scale: 1.6,
            alpha: 0
          }
        ]
      },
      sound: {
        wave: "sawtooth",
        baseNote: 7,
        notes: [14, 4, 0, 12],
        tempo: 12
      },
      contact: true,
      soundBased: false
    },
    {
      id: 172,
      name: "Hail Barrage",
      type: "ice",
      category: "physical",
      power: 75,
      accuracy: 100,
      pp: 15,
      priority: 0,
      critStage: 0,
      effect: {
        kind: "drain",
        chance: 30,
        stat: "spd",
        stages: 2,
        status: null,
        healFrac: 0,
        drainFrac: 0.5,
        recoilFrac: 0,
        hits: 1,
        target: "foe",
        duration: 0
      },
      description: "A ice-type physical technique. It deals 75 base power damage and may inflict drain. Favoured by trainers around beach routes.",
      anim: {
        color: "#7fd4e8",
        shape: "shards",
        particles: 26,
        shake: 3,
        flash: true,
        keyframes: [
          {
            t: 0,
            scale: 0.4,
            alpha: 0.6
          },
          {
            t: 0.35,
            scale: 1.0,
            alpha: 1
          },
          {
            t: 0.7,
            scale: 1.3,
            alpha: 0.8
          },
          {
            t: 1,
            scale: 1.6,
            alpha: 0
          }
        ]
      },
      sound: {
        wave: "sine",
        baseNote: 12,
        notes: [4, 14, 9, 4],
        tempo: 14
      },
      contact: true,
      soundBased: false
    },
    {
      id: 173,
      name: "Freeze Mist",
      type: "ice",
      category: "physical",
      power: 85,
      accuracy: 95,
      pp: 15,
      priority: 0,
      critStage: 1,
      effect: {
        kind: "crit",
        chance: 50,
        stat: "spe",
        stages: 1,
        status: null,
        healFrac: 0,
        drainFrac: 0,
        recoilFrac: 0,
        hits: 1,
        target: "foe",
        duration: 0
      },
      description: "A ice-type physical technique. It deals 85 base power damage and may inflict crit. Favoured by trainers around cave routes.",
      anim: {
        color: "#7fd4e8",
        shape: "ring",
        particles: 32,
        shake: 4,
        flash: true,
        keyframes: [
          {
            t: 0,
            scale: 0.4,
            alpha: 0.6
          },
          {
            t: 0.35,
            scale: 1.0,
            alpha: 1
          },
          {
            t: 0.7,
            scale: 1.3,
            alpha: 0.8
          },
          {
            t: 1,
            scale: 1.6,
            alpha: 0
          }
        ]
      },
      sound: {
        wave: "square",
        baseNote: 0,
        notes: [0, 2, 4, 4],
        tempo: 8
      },
      contact: true,
      soundBased: false
    },
    {
      id: 174,
      name: "Icicle Spearlet",
      type: "ice",
      category: "status",
      power: 0,
      accuracy: 90,
      pp: 10,
      priority: 0,
      critStage: 0,
      effect: {
        kind: "confuse",
        chance: 100,
        stat: "acc",
        stages: 1,
        status: null,
        healFrac: 0,
        drainFrac: 0,
        recoilFrac: 0,
        hits: 1,
        target: "foe",
        duration: 3
      },
      description: "A ice-type status technique. It deals no direct damage and may inflict confuse. Favoured by trainers around volcano routes.",
      anim: {
        color: "#7fd4e8",
        shape: "spiral",
        particles: 38,
        shake: 5,
        flash: false,
        keyframes: [
          {
            t: 0,
            scale: 0.4,
            alpha: 0.6
          },
          {
            t: 0.35,
            scale: 1.0,
            alpha: 1
          },
          {
            t: 0.7,
            scale: 1.3,
            alpha: 0.8
          },
          {
            t: 1,
            scale: 1.6,
            alpha: 0
          }
        ]
      },
      sound: {
        wave: "triangle",
        baseNote: 4,
        notes: [7, 2, 7, 4],
        tempo: 10
      },
      contact: false,
      soundBased: false
    },
    {
      id: 175,
      name: "Aurora Veil",
      type: "ice",
      category: "physical",
      power: 110,
      accuracy: 85,
      pp: 10,
      priority: 0,
      critStage: 0,
      effect: {
        kind: "none",
        chance: 0,
        stat: "atk",
        stages: 2,
        status: null,
        healFrac: 0,
        drainFrac: 0,
        recoilFrac: 0,
        hits: 1,
        target: "foe",
        duration: 0
      },
      description: "A ice-type physical technique. It deals 110 base power damage. Favoured by trainers around lake routes.",
      anim: {
        color: "#7fd4e8",
        shape: "burst",
        particles: 44,
        shake: 6,
        flash: true,
        keyframes: [
          {
            t: 0,
            scale: 0.4,
            alpha: 0.6
          },
          {
            t: 0.35,
            scale: 1.0,
            alpha: 1
          },
          {
            t: 0.7,
            scale: 1.3,
            alpha: 0.8
          },
          {
            t: 1,
            scale: 1.6,
            alpha: 0
          }
        ]
      },
      sound: {
        wave: "sawtooth",
        baseNote: 7,
        notes: [12, 4, 2, 12],
        tempo: 12
      },
      contact: true,
      soundBased: false
    },
    {
      id: 176,
      name: "Permafrost",
      type: "ice",
      category: "special",
      power: 130,
      accuracy: 80,
      pp: 5,
      priority: 0,
      critStage: 0,
      effect: {
        kind: "poison",
        chance: 10,
        stat: "def",
        stages: 1,
        status: "poison",
        healFrac: 0,
        drainFrac: 0,
        recoilFrac: 0,
        hits: 1,
        target: "foe",
        duration: 0
      },
      description: "A ice-type special technique. It deals 130 base power damage and may inflict poison. Favoured by trainers around summit routes.",
      anim: {
        color: "#7fd4e8",
        shape: "rain",
        particles: 50,
        shake: 7,
        flash: true,
        keyframes: [
          {
            t: 0,
            scale: 0.4,
            alpha: 0.6
          },
          {
            t: 0.35,
            scale: 1.0,
            alpha: 1
          },
          {
            t: 0.7,
            scale: 1.3,
            alpha: 0.8
          },
          {
            t: 1,
            scale: 1.6,
            alpha: 0
          }
        ]
      },
      sound: {
        wave: "sine",
        baseNote: 12,
        notes: [0, 9, 12, 14],
        tempo: 14
      },
      contact: false,
      soundBased: false
    },
    {
      id: 177,
      name: "Blizzard Howl",
      type: "ice",
      category: "physical",
      power: 40,
      accuracy: 100,
      pp: 30,
      priority: 0,
      critStage: 0,
      effect: {
        kind: "freeze",
        chance: 20,
        stat: "spa",
        stages: 1,
        status: "freeze",
        healFrac: 0,
        drainFrac: 0,
        recoilFrac: 0,
        hits: 1,
        target: "foe",
        duration: 0
      },
      description: "A ice-type physical technique. It deals 40 base power damage and may inflict freeze. Favoured by trainers around town routes.",
      anim: {
        color: "#7fd4e8",
        shape: "orb",
        particles: 8,
        shake: 0,
        flash: true,
        keyframes: [
          {
            t: 0,
            scale: 0.4,
            alpha: 0.6
          },
          {
            t: 0.35,
            scale: 1.0,
            alpha: 1
          },
          {
            t: 0.7,
            scale: 1.3,
            alpha: 0.8
          },
          {
            t: 1,
            scale: 1.6,
            alpha: 0
          }
        ]
      },
      sound: {
        wave: "square",
        baseNote: 0,
        notes: [7, 14, 12, 2],
        tempo: 8
      },
      contact: true,
      soundBased: true
    },
    {
      id: 178,
      name: "Ice Sculpture",
      type: "ice",
      category: "special",
      power: 55,
      accuracy: 100,
      pp: 25,
      priority: 0,
      critStage: 0,
      effect: {
        kind: "stat-up",
        chance: 30,
        stat: "spd",
        stages: 2,
        status: null,
        healFrac: 0,
        drainFrac: 0,
        recoilFrac: 0,
        hits: 1,
        target: "self",
        duration: 0
      },
      description: "A ice-type special technique. It deals 55 base power damage and may inflict stat-up. Favoured by trainers around grassland routes.",
      anim: {
        color: "#7fd4e8",
        shape: "beam",
        particles: 14,
        shake: 1,
        flash: true,
        keyframes: [
          {
            t: 0,
            scale: 0.4,
            alpha: 0.6
          },
          {
            t: 0.35,
            scale: 1.0,
            alpha: 1
          },
          {
            t: 0.7,
            scale: 1.3,
            alpha: 0.8
          },
          {
            t: 1,
            scale: 1.6,
            alpha: 0
          }
        ]
      },
      sound: {
        wave: "triangle",
        baseNote: 4,
        notes: [12, 14, 12, 0],
        tempo: 10
      },
      contact: false,
      soundBased: false
    },
    {
      id: 179,
      name: "Frozen Lake",
      type: "ice",
      category: "physical",
      power: 65,
      accuracy: 100,
      pp: 20,
      priority: 0,
      critStage: 0,
      effect: {
        kind: "recoil",
        chance: 50,
        stat: "spe",
        stages: 1,
        status: null,
        healFrac: 0,
        drainFrac: 0,
        recoilFrac: 0.25,
        hits: 1,
        target: "foe",
        duration: 0
      },
      description: "A ice-type physical technique. It deals 65 base power damage and may inflict recoil. Favoured by trainers around forest routes.",
      anim: {
        color: "#7fd4e8",
        shape: "wave",
        particles: 20,
        shake: 2,
        flash: true,
        keyframes: [
          {
            t: 0,
            scale: 0.4,
            alpha: 0.6
          },
          {
            t: 0.35,
            scale: 1.0,
            alpha: 1
          },
          {
            t: 0.7,
            scale: 1.3,
            alpha: 0.8
          },
          {
            t: 1,
            scale: 1.6,
            alpha: 0
          }
        ]
      },
      sound: {
        wave: "sawtooth",
        baseNote: 7,
        notes: [14, 12, 0, 14],
        tempo: 12
      },
      contact: true,
      soundBased: false
    },
    {
      id: 180,
      name: "Rime Guard",
      type: "ice",
      category: "status",
      power: 0,
      accuracy: 100,
      pp: 15,
      priority: 1,
      critStage: 0,
      effect: {
        kind: "priority",
        chance: 100,
        stat: "acc",
        stages: 1,
        status: null,
        healFrac: 0,
        drainFrac: 0,
        recoilFrac: 0,
        hits: 1,
        target: "foe",
        duration: 0
      },
      description: "A ice-type status technique. It deals no direct damage and may inflict priority. Favoured by trainers around beach routes.",
      anim: {
        color: "#7fd4e8",
        shape: "shards",
        particles: 26,
        shake: 3,
        flash: false,
        keyframes: [
          {
            t: 0,
            scale: 0.4,
            alpha: 0.6
          },
          {
            t: 0.35,
            scale: 1.0,
            alpha: 1
          },
          {
            t: 0.7,
            scale: 1.3,
            alpha: 0.8
          },
          {
            t: 1,
            scale: 1.6,
            alpha: 0
          }
        ]
      },
      sound: {
        wave: "sine",
        baseNote: 12,
        notes: [12, 12, 7, 12],
        tempo: 14
      },
      contact: false,
      soundBased: false
    },
    {
      id: 181,
      name: "Avalanche Song",
      type: "ice",
      category: "physical",
      power: 85,
      accuracy: 95,
      pp: 15,
      priority: 0,
      critStage: 0,
      effect: {
        kind: "seed",
        chance: 0,
        stat: "atk",
        stages: 2,
        status: null,
        healFrac: 0,
        drainFrac: 0,
        recoilFrac: 0,
        hits: 1,
        target: "foe",
        duration: 2
      },
      description: "A ice-type physical technique. It deals 85 base power damage and may inflict seed. Favoured by trainers around cave routes.",
      anim: {
        color: "#7fd4e8",
        shape: "ring",
        particles: 32,
        shake: 4,
        flash: true,
        keyframes: [
          {
            t: 0,
            scale: 0.4,
            alpha: 0.6
          },
          {
            t: 0.35,
            scale: 1.0,
            alpha: 1
          },
          {
            t: 0.7,
            scale: 1.3,
            alpha: 0.8
          },
          {
            t: 1,
            scale: 1.6,
            alpha: 0
          }
        ]
      },
      sound: {
        wave: "square",
        baseNote: 0,
        notes: [7, 2, 14, 7],
        tempo: 8
      },
      contact: true,
      soundBased: true
    },
    {
      id: 182,
      name: "Crystal Freeze",
      type: "ice",
      category: "special",
      power: 95,
      accuracy: 90,
      pp: 10,
      priority: 0,
      critStage: 0,
      effect: {
        kind: "none",
        chance: 0,
        stat: "def",
        stages: 1,
        status: null,
        healFrac: 0,
        drainFrac: 0,
        recoilFrac: 0,
        hits: 1,
        target: "foe",
        duration: 0
      },
      description: "A ice-type special technique. It deals 95 base power damage. Favoured by trainers around volcano routes.",
      anim: {
        color: "#7fd4e8",
        shape: "spiral",
        particles: 38,
        shake: 5,
        flash: true,
        keyframes: [
          {
            t: 0,
            scale: 0.4,
            alpha: 0.6
          },
          {
            t: 0.35,
            scale: 1.0,
            alpha: 1
          },
          {
            t: 0.7,
            scale: 1.3,
            alpha: 0.8
          },
          {
            t: 1,
            scale: 1.6,
            alpha: 0
          }
        ]
      },
      sound: {
        wave: "triangle",
        baseNote: 4,
        notes: [2, 0, 4, 14],
        tempo: 10
      },
      contact: false,
      soundBased: false
    },
    {
      id: 183,
      name: "Winter Waltz",
      type: "ice",
      category: "physical",
      power: 110,
      accuracy: 85,
      pp: 10,
      priority: 0,
      critStage: 0,
      effect: {
        kind: "freeze",
        chance: 20,
        stat: "spa",
        stages: 1,
        status: "freeze",
        healFrac: 0,
        drainFrac: 0,
        recoilFrac: 0,
        hits: 1,
        target: "foe",
        duration: 0
      },
      description: "A ice-type physical technique. It deals 110 base power damage and may inflict freeze. Favoured by trainers around lake routes.",
      anim: {
        color: "#7fd4e8",
        shape: "burst",
        particles: 44,
        shake: 6,
        flash: true,
        keyframes: [
          {
            t: 0,
            scale: 0.4,
            alpha: 0.6
          },
          {
            t: 0.35,
            scale: 1.0,
            alpha: 1
          },
          {
            t: 0.7,
            scale: 1.3,
            alpha: 0.8
          },
          {
            t: 1,
            scale: 1.6,
            alpha: 0
          }
        ]
      },
      sound: {
        wave: "sawtooth",
        baseNote: 7,
        notes: [0, 14, 4, 4],
        tempo: 12
      },
      contact: true,
      soundBased: false
    },
    {
      id: 184,
      name: "Polar Vortex",
      type: "ice",
      category: "physical",
      power: 130,
      accuracy: 80,
      pp: 5,
      priority: 0,
      critStage: 0,
      effect: {
        kind: "flinch",
        chance: 30,
        stat: "spd",
        stages: 2,
        status: null,
        healFrac: 0,
        drainFrac: 0,
        recoilFrac: 0,
        hits: 1,
        target: "foe",
        duration: 0
      },
      description: "A ice-type physical technique. It deals 130 base power damage and may inflict flinch. Favoured by trainers around summit routes.",
      anim: {
        color: "#7fd4e8",
        shape: "rain",
        particles: 50,
        shake: 7,
        flash: true,
        keyframes: [
          {
            t: 0,
            scale: 0.4,
            alpha: 0.6
          },
          {
            t: 0.35,
            scale: 1.0,
            alpha: 1
          },
          {
            t: 0.7,
            scale: 1.3,
            alpha: 0.8
          },
          {
            t: 1,
            scale: 1.6,
            alpha: 0
          }
        ]
      },
      sound: {
        wave: "sine",
        baseNote: 12,
        notes: [2, 12, 9, 7],
        tempo: 14
      },
      contact: true,
      soundBased: false
    },
    {
      id: 185,
      name: "Sleet Storm",
      type: "ice",
      category: "physical",
      power: 40,
      accuracy: 100,
      pp: 30,
      priority: 0,
      critStage: 0,
      effect: {
        kind: "drain",
        chance: 50,
        stat: "spe",
        stages: 1,
        status: null,
        healFrac: 0,
        drainFrac: 0.5,
        recoilFrac: 0,
        hits: 1,
        target: "foe",
        duration: 0
      },
      description: "A ice-type physical technique. It deals 40 base power damage and may inflict drain. Favoured by trainers around town routes.",
      anim: {
        color: "#7fd4e8",
        shape: "orb",
        particles: 8,
        shake: 0,
        flash: true,
        keyframes: [
          {
            t: 0,
            scale: 0.4,
            alpha: 0.6
          },
          {
            t: 0.35,
            scale: 1.0,
            alpha: 1
          },
          {
            t: 0.7,
            scale: 1.3,
            alpha: 0.8
          },
          {
            t: 1,
            scale: 1.6,
            alpha: 0
          }
        ]
      },
      sound: {
        wave: "square",
        baseNote: 0,
        notes: [2, 9, 4, 12],
        tempo: 8
      },
      contact: true,
      soundBased: false
    },
    {
      id: 186,
      name: "Iceberg Ram",
      type: "ice",
      category: "status",
      power: 0,
      accuracy: 90,
      pp: 25,
      priority: 0,
      critStage: 0,
      effect: {
        kind: "multi",
        chance: 100,
        stat: "acc",
        stages: 1,
        status: null,
        healFrac: 0,
        drainFrac: 0,
        recoilFrac: 0,
        hits: 3,
        target: "foe",
        duration: 0
      },
      description: "A ice-type status technique. It deals no direct damage and may inflict multi. Favoured by trainers around grassland routes.",
      anim: {
        color: "#7fd4e8",
        shape: "beam",
        particles: 14,
        shake: 1,
        flash: false,
        keyframes: [
          {
            t: 0,
            scale: 0.4,
            alpha: 0.6
          },
          {
            t: 0.35,
            scale: 1.0,
            alpha: 1
          },
          {
            t: 0.7,
            scale: 1.3,
            alpha: 0.8
          },
          {
            t: 1,
            scale: 1.6,
            alpha: 0
          }
        ]
      },
      sound: {
        wave: "triangle",
        baseNote: 4,
        notes: [7, 0, 2, 12],
        tempo: 10
      },
      contact: false,
      soundBased: false
    },
    {
      id: 187,
      name: "Frostbite Mark",
      type: "ice",
      category: "physical",
      power: 65,
      accuracy: 100,
      pp: 20,
      priority: 0,
      critStage: 0,
      effect: {
        kind: "trap",
        chance: 0,
        stat: "atk",
        stages: 2,
        status: null,
        healFrac: 0,
        drainFrac: 0,
        recoilFrac: 0,
        hits: 1,
        target: "foe",
        duration: 4
      },
      description: "A ice-type physical technique. It deals 65 base power damage and may inflict trap. Favoured by trainers around forest routes.",
      anim: {
        color: "#7fd4e8",
        shape: "wave",
        particles: 20,
        shake: 2,
        flash: true,
        keyframes: [
          {
            t: 0,
            scale: 0.4,
            alpha: 0.6
          },
          {
            t: 0.35,
            scale: 1.0,
            alpha: 1
          },
          {
            t: 0.7,
            scale: 1.3,
            alpha: 0.8
          },
          {
            t: 1,
            scale: 1.6,
            alpha: 0
          }
        ]
      },
      sound: {
        wave: "sawtooth",
        baseNote: 7,
        notes: [14, 0, 0, 9],
        tempo: 12
      },
      contact: true,
      soundBased: false
    },
    {
      id: 188,
      name: "Subzero Pulse",
      type: "ice",
      category: "special",
      power: 75,
      accuracy: 100,
      pp: 15,
      priority: 0,
      critStage: 0,
      effect: {
        kind: "none",
        chance: 0,
        stat: "def",
        stages: 1,
        status: null,
        healFrac: 0,
        drainFrac: 0,
        recoilFrac: 0,
        hits: 1,
        target: "foe",
        duration: 0
      },
      description: "A ice-type special technique. It deals 75 base power damage. Favoured by trainers around beach routes.",
      anim: {
        color: "#7fd4e8",
        shape: "shards",
        particles: 26,
        shake: 3,
        flash: true,
        keyframes: [
          {
            t: 0,
            scale: 0.4,
            alpha: 0.6
          },
          {
            t: 0.35,
            scale: 1.0,
            alpha: 1
          },
          {
            t: 0.7,
            scale: 1.3,
            alpha: 0.8
          },
          {
            t: 1,
            scale: 1.6,
            alpha: 0
          }
        ]
      },
      sound: {
        wave: "sine",
        baseNote: 12,
        notes: [9, 0, 2, 4],
        tempo: 14
      },
      contact: false,
      soundBased: false
    },
    {
      id: 189,
      name: "Aurora Cannon",
      type: "ice",
      category: "physical",
      power: 85,
      accuracy: 95,
      pp: 15,
      priority: 0,
      critStage: 0,
      effect: {
        kind: "freeze",
        chance: 20,
        stat: "spa",
        stages: 1,
        status: "freeze",
        healFrac: 0,
        drainFrac: 0,
        recoilFrac: 0,
        hits: 1,
        target: "foe",
        duration: 0
      },
      description: "A ice-type physical technique. It deals 85 base power damage and may inflict freeze. Favoured by trainers around cave routes.",
      anim: {
        color: "#7fd4e8",
        shape: "ring",
        particles: 32,
        shake: 4,
        flash: true,
        keyframes: [
          {
            t: 0,
            scale: 0.4,
            alpha: 0.6
          },
          {
            t: 0.35,
            scale: 1.0,
            alpha: 1
          },
          {
            t: 0.7,
            scale: 1.3,
            alpha: 0.8
          },
          {
            t: 1,
            scale: 1.6,
            alpha: 0
          }
        ]
      },
      sound: {
        wave: "square",
        baseNote: 0,
        notes: [7, 0, 7, 4],
        tempo: 8
      },
      contact: true,
      soundBased: false
    },
    {
      id: 190,
      name: "Eternal Winter",
      type: "ice",
      category: "special",
      power: 95,
      accuracy: 90,
      pp: 10,
      priority: 0,
      critStage: 0,
      effect: {
        kind: "sleep",
        chance: 30,
        stat: "spd",
        stages: 2,
        status: "sleep",
        healFrac: 0,
        drainFrac: 0,
        recoilFrac: 0,
        hits: 1,
        target: "foe",
        duration: 0
      },
      description: "A ice-type special technique. It deals 95 base power damage and may inflict sleep. Favoured by trainers around volcano routes.",
      anim: {
        color: "#7fd4e8",
        shape: "spiral",
        particles: 38,
        shake: 5,
        flash: true,
        keyframes: [
          {
            t: 0,
            scale: 0.4,
            alpha: 0.6
          },
          {
            t: 0.35,
            scale: 1.0,
            alpha: 1
          },
          {
            t: 0.7,
            scale: 1.3,
            alpha: 0.8
          },
          {
            t: 1,
            scale: 1.6,
            alpha: 0
          }
        ]
      },
      sound: {
        wave: "triangle",
        baseNote: 4,
        notes: [9, 2, 2, 12],
        tempo: 10
      },
      contact: false,
      soundBased: false
    },
    {
      id: 191,
      name: "Glacial Epoch",
      type: "ice",
      category: "physical",
      power: 110,
      accuracy: 85,
      pp: 10,
      priority: 0,
      critStage: 0,
      effect: {
        kind: "stat-down",
        chance: 50,
        stat: "spe",
        stages: -1,
        status: null,
        healFrac: 0,
        drainFrac: 0,
        recoilFrac: 0,
        hits: 1,
        target: "foe",
        duration: 0
      },
      description: "A ice-type physical technique. It deals 110 base power damage and may inflict stat-down. Favoured by trainers around lake routes.",
      anim: {
        color: "#7fd4e8",
        shape: "burst",
        particles: 44,
        shake: 6,
        flash: true,
        keyframes: [
          {
            t: 0,
            scale: 0.4,
            alpha: 0.6
          },
          {
            t: 0.35,
            scale: 1.0,
            alpha: 1
          },
          {
            t: 0.7,
            scale: 1.3,
            alpha: 0.8
          },
          {
            t: 1,
            scale: 1.6,
            alpha: 0
          }
        ]
      },
      sound: {
        wave: "sawtooth",
        baseNote: 7,
        notes: [14, 9, 2, 14],
        tempo: 12
      },
      contact: true,
      soundBased: false
    },
    {
      id: 192,
      name: "Absolute Zero",
      type: "ice",
      category: "status",
      power: 0,
      accuracy: 100,
      pp: 5,
      priority: 0,
      critStage: 0,
      effect: {
        kind: "drain",
        chance: 100,
        stat: "acc",
        stages: 1,
        status: null,
        healFrac: 0,
        drainFrac: 0.5,
        recoilFrac: 0,
        hits: 1,
        target: "foe",
        duration: 0
      },
      description: "A ice-type status technique. It deals no direct damage and may inflict drain. Favoured by trainers around summit routes.",
      anim: {
        color: "#7fd4e8",
        shape: "rain",
        particles: 50,
        shake: 7,
        flash: false,
        keyframes: [
          {
            t: 0,
            scale: 0.4,
            alpha: 0.6
          },
          {
            t: 0.35,
            scale: 1.0,
            alpha: 1
          },
          {
            t: 0.7,
            scale: 1.3,
            alpha: 0.8
          },
          {
            t: 1,
            scale: 1.6,
            alpha: 0
          }
        ]
      },
      sound: {
        wave: "sine",
        baseNote: 12,
        notes: [7, 14, 0, 12],
        tempo: 14
      },
      contact: false,
      soundBased: false
    },
    {
      id: 193,
      name: "Drake Claw",
      type: "dragon",
      category: "physical",
      power: 40,
      accuracy: 100,
      pp: 30,
      priority: 0,
      critStage: 0,
      effect: {
        kind: "burn",
        chance: 0,
        stat: "atk",
        stages: 2,
        status: "burn",
        healFrac: 0,
        drainFrac: 0,
        recoilFrac: 0,
        hits: 1,
        target: "foe",
        duration: 0
      },
      description: "A dragon-type physical technique. It deals 40 base power damage and may inflict burn. Favoured by trainers around town routes.",
      anim: {
        color: "#7a3fd1",
        shape: "orb",
        particles: 8,
        shake: 0,
        flash: true,
        keyframes: [
          {
            t: 0,
            scale: 0.4,
            alpha: 0.6
          },
          {
            t: 0.35,
            scale: 1.0,
            alpha: 1
          },
          {
            t: 0.7,
            scale: 1.3,
            alpha: 0.8
          },
          {
            t: 1,
            scale: 1.6,
            alpha: 0
          }
        ]
      },
      sound: {
        wave: "square",
        baseNote: 0,
        notes: [4, 9, 12, 9],
        tempo: 8
      },
      contact: true,
      soundBased: false
    },
    {
      id: 194,
      name: "Dragon Breathlet",
      type: "dragon",
      category: "special",
      power: 55,
      accuracy: 100,
      pp: 25,
      priority: 0,
      critStage: 0,
      effect: {
        kind: "stat-down",
        chance: 10,
        stat: "def",
        stages: -1,
        status: null,
        healFrac: 0,
        drainFrac: 0,
        recoilFrac: 0,
        hits: 1,
        target: "foe",
        duration: 0
      },
      description: "A dragon-type special technique. It deals 55 base power damage and may inflict stat-down. Favoured by trainers around grassland routes.",
      anim: {
        color: "#7a3fd1",
        shape: "beam",
        particles: 14,
        shake: 1,
        flash: true,
        keyframes: [
          {
            t: 0,
            scale: 0.4,
            alpha: 0.6
          },
          {
            t: 0.35,
            scale: 1.0,
            alpha: 1
          },
          {
            t: 0.7,
            scale: 1.3,
            alpha: 0.8
          },
          {
            t: 1,
            scale: 1.6,
            alpha: 0
          }
        ]
      },
      sound: {
        wave: "triangle",
        baseNote: 4,
        notes: [2, 14, 12, 7],
        tempo: 10
      },
      contact: false,
      soundBased: false
    },
    {
      id: 195,
      name: "Scale Shield",
      type: "dragon",
      category: "physical",
      power: 65,
      accuracy: 100,
      pp: 20,
      priority: 0,
      critStage: 0,
      effect: {
        kind: "drain",
        chance: 20,
        stat: "spa",
        stages: 1,
        status: null,
        healFrac: 0,
        drainFrac: 0.5,
        recoilFrac: 0,
        hits: 1,
        target: "foe",
        duration: 0
      },
      description: "A dragon-type physical technique. It deals 65 base power damage and may inflict drain. Favoured by trainers around forest routes.",
      anim: {
        color: "#7a3fd1",
        shape: "wave",
        particles: 20,
        shake: 2,
        flash: true,
        keyframes: [
          {
            t: 0,
            scale: 0.4,
            alpha: 0.6
          },
          {
            t: 0.35,
            scale: 1.0,
            alpha: 1
          },
          {
            t: 0.7,
            scale: 1.3,
            alpha: 0.8
          },
          {
            t: 1,
            scale: 1.6,
            alpha: 0
          }
        ]
      },
      sound: {
        wave: "sawtooth",
        baseNote: 7,
        notes: [7, 7, 12, 7],
        tempo: 12
      },
      contact: true,
      soundBased: false
    },
    {
      id: 196,
      name: "Wyrm Coil",
      type: "dragon",
      category: "physical",
      power: 75,
      accuracy: 100,
      pp: 15,
      priority: 0,
      critStage: 1,
      effect: {
        kind: "crit",
        chance: 30,
        stat: "spd",
        stages: 2,
        status: null,
        healFrac: 0,
        drainFrac: 0,
        recoilFrac: 0,
        hits: 1,
        target: "foe",
        duration: 0
      },
      description: "A dragon-type physical technique. It deals 75 base power damage and may inflict crit. Favoured by trainers around beach routes.",
      anim: {
        color: "#7a3fd1",
        shape: "shards",
        particles: 26,
        shake: 3,
        flash: true,
        keyframes: [
          {
            t: 0,
            scale: 0.4,
            alpha: 0.6
          },
          {
            t: 0.35,
            scale: 1.0,
            alpha: 1
          },
          {
            t: 0.7,
            scale: 1.3,
            alpha: 0.8
          },
          {
            t: 1,
            scale: 1.6,
            alpha: 0
          }
        ]
      },
      sound: {
        wave: "sine",
        baseNote: 12,
        notes: [0, 2, 2, 0],
        tempo: 14
      },
      contact: true,
      soundBased: false
    },
    {
      id: 197,
      name: "Ancient Roar",
      type: "dragon",
      category: "physical",
      power: 85,
      accuracy: 95,
      pp: 15,
      priority: 0,
      critStage: 0,
      effect: {
        kind: "confuse",
        chance: 50,
        stat: "spe",
        stages: 1,
        status: null,
        healFrac: 0,
        drainFrac: 0,
        recoilFrac: 0,
        hits: 1,
        target: "foe",
        duration: 2
      },
      description: "A dragon-type physical technique. It deals 85 base power damage and may inflict confuse. Favoured by trainers around cave routes.",
      anim: {
        color: "#7a3fd1",
        shape: "ring",
        particles: 32,
        shake: 4,
        flash: true,
        keyframes: [
          {
            t: 0,
            scale: 0.4,
            alpha: 0.6
          },
          {
            t: 0.35,
            scale: 1.0,
            alpha: 1
          },
          {
            t: 0.7,
            scale: 1.3,
            alpha: 0.8
          },
          {
            t: 1,
            scale: 1.6,
            alpha: 0
          }
        ]
      },
      sound: {
        wave: "square",
        baseNote: 0,
        notes: [9, 2, 7, 7],
        tempo: 8
      },
      contact: true,
      soundBased: true
    },
    {
      id: 198,
      name: "Meteor Drake",
      type: "dragon",
      category: "status",
      power: 0,
      accuracy: 90,
      pp: 10,
      priority: 0,
      critStage: 0,
      effect: {
        kind: "stat-down",
        chance: 100,
        stat: "acc",
        stages: -1,
        status: null,
        healFrac: 0,
        drainFrac: 0,
        recoilFrac: 0,
        hits: 1,
        target: "foe",
        duration: 0
      },
      description: "A dragon-type status technique. It deals no direct damage and may inflict stat-down. Favoured by trainers around volcano routes.",
      anim: {
        color: "#7a3fd1",
        shape: "spiral",
        particles: 38,
        shake: 5,
        flash: false,
        keyframes: [
          {
            t: 0,
            scale: 0.4,
            alpha: 0.6
          },
          {
            t: 0.35,
            scale: 1.0,
            alpha: 1
          },
          {
            t: 0.7,
            scale: 1.3,
            alpha: 0.8
          },
          {
            t: 1,
            scale: 1.6,
            alpha: 0
          }
        ]
      },
      sound: {
        wave: "triangle",
        baseNote: 4,
        notes: [0, 0, 9, 2],
        tempo: 10
      },
      contact: false,
      soundBased: false
    },
    {
      id: 199,
      name: "Sky Serpent",
      type: "dragon",
      category: "physical",
      power: 110,
      accuracy: 85,
      pp: 10,
      priority: 0,
      critStage: 0,
      effect: {
        kind: "burn",
        chance: 0,
        stat: "atk",
        stages: 2,
        status: "burn",
        healFrac: 0,
        drainFrac: 0,
        recoilFrac: 0,
        hits: 1,
        target: "foe",
        duration: 0
      },
      description: "A dragon-type physical technique. It deals 110 base power damage and may inflict burn. Favoured by trainers around lake routes.",
      anim: {
        color: "#7a3fd1",
        shape: "burst",
        particles: 44,
        shake: 6,
        flash: true,
        keyframes: [
          {
            t: 0,
            scale: 0.4,
            alpha: 0.6
          },
          {
            t: 0.35,
            scale: 1.0,
            alpha: 1
          },
          {
            t: 0.7,
            scale: 1.3,
            alpha: 0.8
          },
          {
            t: 1,
            scale: 1.6,
            alpha: 0
          }
        ]
      },
      sound: {
        wave: "sawtooth",
        baseNote: 7,
        notes: [9, 14, 9, 14],
        tempo: 12
      },
      contact: true,
      soundBased: false
    },
    {
      id: 200,
      name: "Dragon Dancelet",
      type: "dragon",
      category: "special",
      power: 130,
      accuracy: 80,
      pp: 5,
      priority: 0,
      critStage: 0,
      effect: {
        kind: "freeze",
        chance: 10,
        stat: "def",
        stages: 1,
        status: "freeze",
        healFrac: 0,
        drainFrac: 0,
        recoilFrac: 0,
        hits: 1,
        target: "foe",
        duration: 0
      },
      description: "A dragon-type special technique. It deals 130 base power damage and may inflict freeze. Favoured by trainers around summit routes.",
      anim: {
        color: "#7a3fd1",
        shape: "rain",
        particles: 50,
        shake: 7,
        flash: true,
        keyframes: [
          {
            t: 0,
            scale: 0.4,
            alpha: 0.6
          },
          {
            t: 0.35,
            scale: 1.0,
            alpha: 1
          },
          {
            t: 0.7,
            scale: 1.3,
            alpha: 0.8
          },
          {
            t: 1,
            scale: 1.6,
            alpha: 0
          }
        ]
      },
      sound: {
        wave: "sine",
        baseNote: 12,
        notes: [4, 9, 9, 9],
        tempo: 14
      },
      contact: false,
      soundBased: false
    },
    {
      id: 201,
      name: "Obsidian Fang",
      type: "dragon",
      category: "physical",
      power: 40,
      accuracy: 100,
      pp: 30,
      priority: 0,
      critStage: 0,
      effect: {
        kind: "stat-up",
        chance: 20,
        stat: "spa",
        stages: 1,
        status: null,
        healFrac: 0,
        drainFrac: 0,
        recoilFrac: 0,
        hits: 1,
        target: "self",
        duration: 0
      },
      description: "A dragon-type physical technique. It deals 40 base power damage and may inflict stat-up. Favoured by trainers around town routes.",
      anim: {
        color: "#7a3fd1",
        shape: "orb",
        particles: 8,
        shake: 0,
        flash: true,
        keyframes: [
          {
            t: 0,
            scale: 0.4,
            alpha: 0.6
          },
          {
            t: 0.35,
            scale: 1.0,
            alpha: 1
          },
          {
            t: 0.7,
            scale: 1.3,
            alpha: 0.8
          },
          {
            t: 1,
            scale: 1.6,
            alpha: 0
          }
        ]
      },
      sound: {
        wave: "square",
        baseNote: 0,
        notes: [9, 12, 2, 2],
        tempo: 8
      },
      contact: true,
      soundBased: false
    },
    {
      id: 202,
      name: "Celestial Scale",
      type: "dragon",
      category: "special",
      power: 55,
      accuracy: 100,
      pp: 25,
      priority: 0,
      critStage: 0,
      effect: {
        kind: "recoil",
        chance: 30,
        stat: "spd",
        stages: 2,
        status: null,
        healFrac: 0,
        drainFrac: 0,
        recoilFrac: 0.25,
        hits: 1,
        target: "foe",
        duration: 0
      },
      description: "A dragon-type special technique. It deals 55 base power damage and may inflict recoil. Favoured by trainers around grassland routes.",
      anim: {
        color: "#7a3fd1",
        shape: "beam",
        particles: 14,
        shake: 1,
        flash: true,
        keyframes: [
          {
            t: 0,
            scale: 0.4,
            alpha: 0.6
          },
          {
            t: 0.35,
            scale: 1.0,
            alpha: 1
          },
          {
            t: 0.7,
            scale: 1.3,
            alpha: 0.8
          },
          {
            t: 1,
            scale: 1.6,
            alpha: 0
          }
        ]
      },
      sound: {
        wave: "triangle",
        baseNote: 4,
        notes: [4, 7, 12, 2],
        tempo: 10
      },
      contact: false,
      soundBased: false
    },
    {
      id: 203,
      name: "Rune Dragon",
      type: "dragon",
      category: "physical",
      power: 65,
      accuracy: 100,
      pp: 20,
      priority: 1,
      critStage: 0,
      effect: {
        kind: "priority",
        chance: 50,
        stat: "spe",
        stages: 1,
        status: null,
        healFrac: 0,
        drainFrac: 0,
        recoilFrac: 0,
        hits: 1,
        target: "foe",
        duration: 0
      },
      description: "A dragon-type physical technique. It deals 65 base power damage and may inflict priority. Favoured by trainers around forest routes.",
      anim: {
        color: "#7a3fd1",
        shape: "wave",
        particles: 20,
        shake: 2,
        flash: true,
        keyframes: [
          {
            t: 0,
            scale: 0.4,
            alpha: 0.6
          },
          {
            t: 0.35,
            scale: 1.0,
            alpha: 1
          },
          {
            t: 0.7,
            scale: 1.3,
            alpha: 0.8
          },
          {
            t: 1,
            scale: 1.6,
            alpha: 0
          }
        ]
      },
      sound: {
        wave: "sawtooth",
        baseNote: 7,
        notes: [0, 9, 0, 0],
        tempo: 12
      },
      contact: true,
      soundBased: false
    },
    {
      id: 204,
      name: "Storm Wyrm",
      type: "dragon",
      category: "status",
      power: 0,
      accuracy: 100,
      pp: 15,
      priority: 0,
      critStage: 0,
      effect: {
        kind: "seed",
        chance: 100,
        stat: "acc",
        stages: 1,
        status: null,
        healFrac: 0,
        drainFrac: 0,
        recoilFrac: 0,
        hits: 1,
        target: "foe",
        duration: 5
      },
      description: "A dragon-type status technique. It deals no direct damage and may inflict seed. Favoured by trainers around beach routes.",
      anim: {
        color: "#7a3fd1",
        shape: "shards",
        particles: 26,
        shake: 3,
        flash: false,
        keyframes: [
          {
            t: 0,
            scale: 0.4,
            alpha: 0.6
          },
          {
            t: 0.35,
            scale: 1.0,
            alpha: 1
          },
          {
            t: 0.7,
            scale: 1.3,
            alpha: 0.8
          },
          {
            t: 1,
            scale: 1.6,
            alpha: 0
          }
        ]
      },
      sound: {
        wave: "sine",
        baseNote: 12,
        notes: [0, 7, 14, 14],
        tempo: 14
      },
      contact: false,
      soundBased: false
    },
    {
      id: 205,
      name: "Void Dragon",
      type: "dragon",
      category: "physical",
      power: 85,
      accuracy: 95,
      pp: 15,
      priority: 0,
      critStage: 0,
      effect: {
        kind: "none",
        chance: 0,
        stat: "atk",
        stages: 2,
        status: null,
        healFrac: 0,
        drainFrac: 0,
        recoilFrac: 0,
        hits: 1,
        target: "foe",
        duration: 0
      },
      description: "A dragon-type physical technique. It deals 85 base power damage. Favoured by trainers around cave routes.",
      anim: {
        color: "#7a3fd1",
        shape: "ring",
        particles: 32,
        shake: 4,
        flash: true,
        keyframes: [
          {
            t: 0,
            scale: 0.4,
            alpha: 0.6
          },
          {
            t: 0.35,
            scale: 1.0,
            alpha: 1
          },
          {
            t: 0.7,
            scale: 1.3,
            alpha: 0.8
          },
          {
            t: 1,
            scale: 1.6,
            alpha: 0
          }
        ]
      },
      sound: {
        wave: "square",
        baseNote: 0,
        notes: [14, 4, 7, 4],
        tempo: 8
      },
      contact: true,
      soundBased: false
    },
    {
      id: 206,
      name: "Primal Roar",
      type: "dragon",
      category: "special",
      power: 95,
      accuracy: 90,
      pp: 10,
      priority: 0,
      critStage: 0,
      effect: {
        kind: "paralyze",
        chance: 10,
        stat: "def",
        stages: 1,
        status: "paralyze",
        healFrac: 0,
        drainFrac: 0,
        recoilFrac: 0,
        hits: 1,
        target: "foe",
        duration: 0
      },
      description: "A dragon-type special technique. It deals 95 base power damage and may inflict paralyze. Favoured by trainers around volcano routes.",
      anim: {
        color: "#7a3fd1",
        shape: "spiral",
        particles: 38,
        shake: 5,
        flash: true,
        keyframes: [
          {
            t: 0,
            scale: 0.4,
            alpha: 0.6
          },
          {
            t: 0.35,
            scale: 1.0,
            alpha: 1
          },
          {
            t: 0.7,
            scale: 1.3,
            alpha: 0.8
          },
          {
            t: 1,
            scale: 1.6,
            alpha: 0
          }
        ]
      },
      sound: {
        wave: "triangle",
        baseNote: 4,
        notes: [2, 9, 2, 12],
        tempo: 10
      },
      contact: false,
      soundBased: true
    },
    {
      id: 207,
      name: "Dragon Meteor",
      type: "dragon",
      category: "physical",
      power: 110,
      accuracy: 85,
      pp: 10,
      priority: 0,
      critStage: 0,
      effect: {
        kind: "flinch",
        chance: 20,
        stat: "spa",
        stages: 1,
        status: null,
        healFrac: 0,
        drainFrac: 0,
        recoilFrac: 0,
        hits: 1,
        target: "foe",
        duration: 0
      },
      description: "A dragon-type physical technique. It deals 110 base power damage and may inflict flinch. Favoured by trainers around lake routes.",
      anim: {
        color: "#7a3fd1",
        shape: "burst",
        particles: 44,
        shake: 6,
        flash: true,
        keyframes: [
          {
            t: 0,
            scale: 0.4,
            alpha: 0.6
          },
          {
            t: 0.35,
            scale: 1.0,
            alpha: 1
          },
          {
            t: 0.7,
            scale: 1.3,
            alpha: 0.8
          },
          {
            t: 1,
            scale: 1.6,
            alpha: 0
          }
        ]
      },
      sound: {
        wave: "sawtooth",
        baseNote: 7,
        notes: [7, 14, 0, 7],
        tempo: 12
      },
      contact: true,
      soundBased: false
    },
    {
      id: 208,
      name: "Eternal Wyrm",
      type: "dragon",
      category: "physical",
      power: 130,
      accuracy: 80,
      pp: 5,
      priority: 0,
      critStage: 0,
      effect: {
        kind: "drain",
        chance: 30,
        stat: "spd",
        stages: 2,
        status: null,
        healFrac: 0,
        drainFrac: 0.5,
        recoilFrac: 0,
        hits: 1,
        target: "foe",
        duration: 0
      },
      description: "A dragon-type physical technique. It deals 130 base power damage and may inflict drain. Favoured by trainers around summit routes.",
      anim: {
        color: "#7a3fd1",
        shape: "rain",
        particles: 50,
        shake: 7,
        flash: true,
        keyframes: [
          {
            t: 0,
            scale: 0.4,
            alpha: 0.6
          },
          {
            t: 0.35,
            scale: 1.0,
            alpha: 1
          },
          {
            t: 0.7,
            scale: 1.3,
            alpha: 0.8
          },
          {
            t: 1,
            scale: 1.6,
            alpha: 0
          }
        ]
      },
      sound: {
        wave: "sine",
        baseNote: 12,
        notes: [14, 7, 7, 7],
        tempo: 14
      },
      contact: true,
      soundBased: false
    },
    {
      id: 209,
      name: "Starfall Drake",
      type: "dragon",
      category: "physical",
      power: 40,
      accuracy: 100,
      pp: 30,
      priority: 0,
      critStage: 0,
      effect: {
        kind: "multi",
        chance: 50,
        stat: "spe",
        stages: 1,
        status: null,
        healFrac: 0,
        drainFrac: 0,
        recoilFrac: 0,
        hits: 2,
        target: "foe",
        duration: 0
      },
      description: "A dragon-type physical technique. It deals 40 base power damage and may inflict multi. Favoured by trainers around town routes.",
      anim: {
        color: "#7a3fd1",
        shape: "orb",
        particles: 8,
        shake: 0,
        flash: true,
        keyframes: [
          {
            t: 0,
            scale: 0.4,
            alpha: 0.6
          },
          {
            t: 0.35,
            scale: 1.0,
            alpha: 1
          },
          {
            t: 0.7,
            scale: 1.3,
            alpha: 0.8
          },
          {
            t: 1,
            scale: 1.6,
            alpha: 0
          }
        ]
      },
      sound: {
        wave: "square",
        baseNote: 0,
        notes: [4, 4, 14, 12],
        tempo: 8
      },
      contact: true,
      soundBased: false
    },
    {
      id: 210,
      name: "Chaos Scale",
      type: "dragon",
      category: "status",
      power: 0,
      accuracy: 90,
      pp: 25,
      priority: 0,
      critStage: 0,
      effect: {
        kind: "trap",
        chance: 100,
        stat: "acc",
        stages: 1,
        status: null,
        healFrac: 0,
        drainFrac: 0,
        recoilFrac: 0,
        hits: 1,
        target: "foe",
        duration: 3
      },
      description: "A dragon-type status technique. It deals no direct damage and may inflict trap. Favoured by trainers around grassland routes.",
      anim: {
        color: "#7a3fd1",
        shape: "beam",
        particles: 14,
        shake: 1,
        flash: false,
        keyframes: [
          {
            t: 0,
            scale: 0.4,
            alpha: 0.6
          },
          {
            t: 0.35,
            scale: 1.0,
            alpha: 1
          },
          {
            t: 0.7,
            scale: 1.3,
            alpha: 0.8
          },
          {
            t: 1,
            scale: 1.6,
            alpha: 0
          }
        ]
      },
      sound: {
        wave: "triangle",
        baseNote: 4,
        notes: [12, 0, 14, 0],
        tempo: 10
      },
      contact: false,
      soundBased: false
    },
    {
      id: 211,
      name: "Dragon Emperor",
      type: "dragon",
      category: "physical",
      power: 65,
      accuracy: 100,
      pp: 20,
      priority: 0,
      critStage: 0,
      effect: {
        kind: "none",
        chance: 0,
        stat: "atk",
        stages: 2,
        status: null,
        healFrac: 0,
        drainFrac: 0,
        recoilFrac: 0,
        hits: 1,
        target: "foe",
        duration: 0
      },
      description: "A dragon-type physical technique. It deals 65 base power damage. Favoured by trainers around forest routes.",
      anim: {
        color: "#7a3fd1",
        shape: "wave",
        particles: 20,
        shake: 2,
        flash: true,
        keyframes: [
          {
            t: 0,
            scale: 0.4,
            alpha: 0.6
          },
          {
            t: 0.35,
            scale: 1.0,
            alpha: 1
          },
          {
            t: 0.7,
            scale: 1.3,
            alpha: 0.8
          },
          {
            t: 1,
            scale: 1.6,
            alpha: 0
          }
        ]
      },
      sound: {
        wave: "sawtooth",
        baseNote: 7,
        notes: [2, 4, 0, 9],
        tempo: 12
      },
      contact: true,
      soundBased: false
    },
    {
      id: 212,
      name: "World Serpent",
      type: "dragon",
      category: "special",
      power: 75,
      accuracy: 100,
      pp: 15,
      priority: 0,
      critStage: 0,
      effect: {
        kind: "burn",
        chance: 10,
        stat: "def",
        stages: 1,
        status: "burn",
        healFrac: 0,
        drainFrac: 0,
        recoilFrac: 0,
        hits: 1,
        target: "foe",
        duration: 0
      },
      description: "A dragon-type special technique. It deals 75 base power damage and may inflict burn. Favoured by trainers around beach routes.",
      anim: {
        color: "#7a3fd1",
        shape: "shards",
        particles: 26,
        shake: 3,
        flash: true,
        keyframes: [
          {
            t: 0,
            scale: 0.4,
            alpha: 0.6
          },
          {
            t: 0.35,
            scale: 1.0,
            alpha: 1
          },
          {
            t: 0.7,
            scale: 1.3,
            alpha: 0.8
          },
          {
            t: 1,
            scale: 1.6,
            alpha: 0
          }
        ]
      },
      sound: {
        wave: "sine",
        baseNote: 12,
        notes: [9, 14, 0, 4],
        tempo: 14
      },
      contact: false,
      soundBased: false
    },
    {
      id: 213,
      name: "Astral Dragon",
      type: "dragon",
      category: "physical",
      power: 85,
      accuracy: 95,
      pp: 15,
      priority: 0,
      critStage: 0,
      effect: {
        kind: "burn",
        chance: 20,
        stat: "spa",
        stages: 1,
        status: "burn",
        healFrac: 0,
        drainFrac: 0,
        recoilFrac: 0,
        hits: 1,
        target: "foe",
        duration: 0
      },
      description: "A dragon-type physical technique. It deals 85 base power damage and may inflict burn. Favoured by trainers around cave routes.",
      anim: {
        color: "#7a3fd1",
        shape: "ring",
        particles: 32,
        shake: 4,
        flash: true,
        keyframes: [
          {
            t: 0,
            scale: 0.4,
            alpha: 0.6
          },
          {
            t: 0.35,
            scale: 1.0,
            alpha: 1
          },
          {
            t: 0.7,
            scale: 1.3,
            alpha: 0.8
          },
          {
            t: 1,
            scale: 1.6,
            alpha: 0
          }
        ]
      },
      sound: {
        wave: "square",
        baseNote: 0,
        notes: [14, 4, 0, 7],
        tempo: 8
      },
      contact: true,
      soundBased: false
    },
    {
      id: 214,
      name: "Primordial Breath",
      type: "dragon",
      category: "special",
      power: 95,
      accuracy: 90,
      pp: 10,
      priority: 0,
      critStage: 0,
      effect: {
        kind: "stat-down",
        chance: 30,
        stat: "spd",
        stages: -2,
        status: null,
        healFrac: 0,
        drainFrac: 0,
        recoilFrac: 0,
        hits: 1,
        target: "foe",
        duration: 0
      },
      description: "A dragon-type special technique. It deals 95 base power damage and may inflict stat-down. Favoured by trainers around volcano routes.",
      anim: {
        color: "#7a3fd1",
        shape: "spiral",
        particles: 38,
        shake: 5,
        flash: true,
        keyframes: [
          {
            t: 0,
            scale: 0.4,
            alpha: 0.6
          },
          {
            t: 0.35,
            scale: 1.0,
            alpha: 1
          },
          {
            t: 0.7,
            scale: 1.3,
            alpha: 0.8
          },
          {
            t: 1,
            scale: 1.6,
            alpha: 0
          }
        ]
      },
      sound: {
        wave: "triangle",
        baseNote: 4,
        notes: [14, 7, 2, 14],
        tempo: 10
      },
      contact: false,
      soundBased: false
    },
    {
      id: 215,
      name: "Dragon God Slam",
      type: "dragon",
      category: "physical",
      power: 110,
      accuracy: 85,
      pp: 10,
      priority: 0,
      critStage: 0,
      effect: {
        kind: "drain",
        chance: 50,
        stat: "spe",
        stages: 1,
        status: null,
        healFrac: 0,
        drainFrac: 0.5,
        recoilFrac: 0,
        hits: 1,
        target: "foe",
        duration: 0
      },
      description: "A dragon-type physical technique. It deals 110 base power damage and may inflict drain. Favoured by trainers around lake routes.",
      anim: {
        color: "#7a3fd1",
        shape: "burst",
        particles: 44,
        shake: 6,
        flash: true,
        keyframes: [
          {
            t: 0,
            scale: 0.4,
            alpha: 0.6
          },
          {
            t: 0.35,
            scale: 1.0,
            alpha: 1
          },
          {
            t: 0.7,
            scale: 1.3,
            alpha: 0.8
          },
          {
            t: 1,
            scale: 1.6,
            alpha: 0
          }
        ]
      },
      sound: {
        wave: "sawtooth",
        baseNote: 7,
        notes: [7, 4, 0, 0],
        tempo: 12
      },
      contact: true,
      soundBased: false
    },
    {
      id: 216,
      name: "Final Wyrm",
      type: "dragon",
      category: "status",
      power: 0,
      accuracy: 100,
      pp: 5,
      priority: 0,
      critStage: 1,
      effect: {
        kind: "crit",
        chance: 100,
        stat: "acc",
        stages: 1,
        status: null,
        healFrac: 0,
        drainFrac: 0,
        recoilFrac: 0,
        hits: 1,
        target: "foe",
        duration: 0
      },
      description: "A dragon-type status technique. It deals no direct damage and may inflict crit. Favoured by trainers around summit routes.",
      anim: {
        color: "#7a3fd1",
        shape: "rain",
        particles: 50,
        shake: 7,
        flash: false,
        keyframes: [
          {
            t: 0,
            scale: 0.4,
            alpha: 0.6
          },
          {
            t: 0.35,
            scale: 1.0,
            alpha: 1
          },
          {
            t: 0.7,
            scale: 1.3,
            alpha: 0.8
          },
          {
            t: 1,
            scale: 1.6,
            alpha: 0
          }
        ]
      },
      sound: {
        wave: "sine",
        baseNote: 12,
        notes: [4, 7, 4, 12],
        tempo: 14
      },
      contact: false,
      soundBased: false
    }
  ];
  BC.moveById = {}; BC.MOVES.forEach(function (m) { BC.moveById[m.id] = m; });
  BC.moveByName = {}; BC.MOVES.forEach(function (m) { BC.moveByName[m.name] = m; });

})();

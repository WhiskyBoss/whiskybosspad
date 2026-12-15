/* BossCatch — gyms, champion, rival, route trainers
   Copyright (c) WhiskyBoss, All Rights Reserved. Original monsters, names and art.
   Fingerprint: BOSSCATCH-WBP-1003-7A41C9E2 */
(function () {
  'use strict';
  var root = (typeof window !== 'undefined') ? window : globalThis;
  root.WBP = root.WBP || {};
  var BC = root.WBP.BossCatch = root.WBP.BossCatch || {};
  BC.GYMS = [
    {
      id: "gym-ember",
      name: "Ember Gym",
      map: "bosstown",
      type: "fire",
      leader: "Leader Pyra",
      badge: "Ember Badge",
      team: [
        {
          species: 112,
          speciesName: "Magma",
          level: 12,
          heldItem: null
        },
        {
          species: 3,
          speciesName: "Cindmane",
          level: 14,
          heldItem: null
        },
        {
          species: 8,
          speciesName: "Pyrrath",
          level: 16,
          heldItem: "oran-berry"
        }
      ],
      rewardMoney: 1920,
      rewardItem: "ember-stone",
      intro: "Leader Pyra: So you reached Ember Gym. My fire team will test your bond!",
      defeat: "Leader Pyra: Impressive. Take the Ember Badge — you earned it.",
      puzzle: "Light the four braziers in order."
    },
    {
      id: "gym-tide",
      name: "Tide Gym",
      map: "tidepool",
      type: "water",
      leader: "Leader Marina",
      badge: "Tide Badge",
      team: [
        {
          species: 18,
          speciesName: "Tidewarden",
          level: 20,
          heldItem: null
        },
        {
          species: 23,
          speciesName: "Mistral",
          level: 22,
          heldItem: null
        },
        {
          species: 73,
          speciesName: "Frost",
          level: 24,
          heldItem: "oran-berry"
        },
        {
          species: 17,
          speciesName: "Tideclaw",
          level: 25,
          heldItem: "leftovers"
        }
      ],
      rewardMoney: 3000,
      rewardItem: "tide-stone",
      intro: "Leader Marina: So you reached Tide Gym. My water team will test your bond!",
      defeat: "Leader Marina: Impressive. Take the Tide Badge — you earned it.",
      puzzle: "Raise the water level with sluice switches."
    },
    {
      id: "gym-verdant",
      name: "Verdant Gym",
      map: "whisperwood",
      type: "leaf",
      leader: "Leader Sylva",
      badge: "Verdant Badge",
      team: [
        {
          species: 116,
          speciesName: "Sylvanis",
          level: 28,
          heldItem: null
        },
        {
          species: 28,
          speciesName: "Bramble",
          level: 30,
          heldItem: null
        },
        {
          species: 68,
          speciesName: "Hollowin",
          level: 31,
          heldItem: "oran-berry"
        },
        {
          species: 115,
          speciesName: "Sylvan",
          level: 33,
          heldItem: "leftovers"
        }
      ],
      rewardMoney: 3960,
      rewardItem: "leaf-stone",
      intro: "Leader Sylva: So you reached Verdant Gym. My leaf team will test your bond!",
      defeat: "Leader Sylva: Impressive. Take the Verdant Badge — you earned it.",
      puzzle: "Follow the fireflies through the hedge maze."
    },
    {
      id: "gym-volt",
      name: "Volt Gym",
      map: "harbor",
      type: "electric",
      leader: "Leader Tesla",
      badge: "Volt Badge",
      team: [
        {
          species: 37,
          speciesName: "Voltpup",
          level: 36,
          heldItem: null
        },
        {
          species: 42,
          speciesName: "Amptitan",
          level: 38,
          heldItem: null
        },
        {
          species: 49,
          speciesName: "Pebble",
          level: 39,
          heldItem: "oran-berry"
        },
        {
          species: 39,
          speciesName: "Voltfang",
          level: 41,
          heldItem: "leftovers"
        }
      ],
      rewardMoney: 4920,
      rewardItem: "volt-stone",
      intro: "Leader Tesla: So you reached Volt Gym. My electric team will test your bond!",
      defeat: "Leader Tesla: Impressive. Take the Volt Badge — you earned it.",
      puzzle: "Step on charged tiles to open gates."
    }
  ];
  BC.CHAMPION = {
    id: "champion",
    name: "Champion Boss Prime",
    map: "champion-hall",
    leader: "Champion Whisky",
    badge: "Champion Crown",
    team: [
      {
        species: 89,
        speciesName: "Serpent",
        level: 52,
        heldItem: null
      },
      {
        species: 12,
        speciesName: "Flarhawk",
        level: 53,
        heldItem: null
      },
      {
        species: 13,
        speciesName: "Bubblet",
        level: 54,
        heldItem: "oran-berry"
      },
      {
        species: 29,
        speciesName: "Bramtus",
        level: 55,
        heldItem: "leftovers"
      },
      {
        species: 45,
        speciesName: "Galvserpent",
        level: 56,
        heldItem: "scope-lens"
      },
      {
        species: 122,
        speciesName: "Nocturnin",
        level: 58,
        heldItem: null
      }
    ],
    rewardMoney: 30000,
    rewardItem: "master-bossball",
    intro: "Champion Whisky: Four badges brought you here. Now show me a true BossCatch master!",
    defeat: "Champion Whisky: Magnificent. The Whisky Isles have a new champion!"
  };
  BC.RIVAL_BATTLES = [
    {
      id: "rival-1",
      name: "Rival Rook (battle 1)",
      map: "bosstown",
      team: [
        {
          species: 9,
          speciesName: "Pyrragon",
          level: 8,
          heldItem: null
        },
        {
          species: 109,
          speciesName: "Kelpie",
          level: 9,
          heldItem: null
        }
      ],
      rewardMoney: 800,
      intro: "Rook: I knew you would show up here. Battle me!",
      defeat: "Rook: Hmph. Next time I win."
    },
    {
      id: "rival-2",
      name: "Rival Rook (battle 2)",
      map: "whisperwood",
      team: [
        {
          species: 1,
          speciesName: "Cindkit",
          level: 15,
          heldItem: null
        },
        {
          species: 17,
          speciesName: "Tideclaw",
          level: 16,
          heldItem: null
        },
        {
          species: 33,
          speciesName: "Fernmother",
          level: 17,
          heldItem: "oran-berry"
        }
      ],
      rewardMoney: 1600,
      intro: "Rook: I knew you would show up here. Battle me!",
      defeat: "Rook: Hmph. Next time I win."
    },
    {
      id: "rival-3",
      name: "Rival Rook (battle 3)",
      map: "glimmer-cave",
      team: [
        {
          species: 9,
          speciesName: "Pyrragon",
          level: 23,
          heldItem: null
        },
        {
          species: 109,
          speciesName: "Kelpie",
          level: 24,
          heldItem: null
        },
        {
          species: 26,
          speciesName: "Sproutle",
          level: 25,
          heldItem: "oran-berry"
        }
      ],
      rewardMoney: 2400,
      intro: "Rook: I knew you would show up here. Battle me!",
      defeat: "Rook: Hmph. Next time I win."
    },
    {
      id: "rival-4",
      name: "Rival Rook (battle 4)",
      map: "mirror-lake",
      team: [
        {
          species: 4,
          speciesName: "Embralet",
          level: 33,
          heldItem: null
        },
        {
          species: 20,
          speciesName: "Coralfern",
          level: 34,
          heldItem: null
        },
        {
          species: 36,
          speciesName: "Pollbuzz",
          level: 35,
          heldItem: "oran-berry"
        },
        {
          species: 46,
          speciesName: "Static",
          level: 36,
          heldItem: "leftovers"
        }
      ],
      rewardMoney: 3200,
      intro: "Rook: I knew you would show up here. Battle me!",
      defeat: "Rook: Hmph. Next time I win."
    },
    {
      id: "rival-5",
      name: "Rival Rook (battle 5)",
      map: "harbor",
      team: [
        {
          species: 1,
          speciesName: "Cindkit",
          level: 45,
          heldItem: null
        },
        {
          species: 17,
          speciesName: "Tideclaw",
          level: 46,
          heldItem: null
        },
        {
          species: 33,
          speciesName: "Fernmother",
          level: 47,
          heldItem: "oran-berry"
        },
        {
          species: 46,
          speciesName: "Static",
          level: 48,
          heldItem: "leftovers"
        },
        {
          species: 87,
          speciesName: "Drakaris",
          level: 50,
          heldItem: "scope-lens"
        }
      ],
      rewardMoney: 4000,
      intro: "Rook: I knew you would show up here. Battle me!",
      defeat: "Rook: Hmph. Next time I win."
    }
  ];
  BC.TRAINERS = [
    {
      id: "trainer-1",
      name: "Youngster Ben",
      class: "Youngster",
      map: "emberfield",
      x: 4,
      y: 4,
      team: [
        {
          species: 102,
          speciesName: "Puffcloud",
          level: 5,
          heldItem: null
        },
        {
          species: 34,
          speciesName: "Pollin",
          level: 6,
          heldItem: null
        },
        {
          species: 129,
          speciesName: "Zephyror",
          level: 8,
          heldItem: "oran-berry"
        }
      ],
      rewardMoney: 200,
      sightRange: 3,
      intro: "Ben: My normal monsters have been training all week!",
      defeat: "Ben: You are stronger than you look.",
      after: "Ben: Head west for tougher battles."
    },
    {
      id: "trainer-2",
      name: "Lass Mia",
      class: "Lass",
      map: "whisperwood",
      x: 11,
      y: 9,
      team: [
        {
          species: 6,
          speciesName: "Embracoloss",
          level: 5,
          heldItem: null
        },
        {
          species: 47,
          speciesName: "Statix",
          level: 7,
          heldItem: null
        }
      ],
      rewardMoney: 200,
      sightRange: 4,
      intro: "Mia: My fire monsters have been training all week!",
      defeat: "Mia: You are stronger than you look.",
      after: "Mia: Head east for tougher battles."
    },
    {
      id: "trainer-3",
      name: "Hiker Leo",
      class: "Hiker",
      map: "tidepool",
      x: 18,
      y: 14,
      team: [
        {
          species: 19,
          speciesName: "Coralbud",
          level: 6,
          heldItem: null
        },
        {
          species: 60,
          speciesName: "Crystalon",
          level: 8,
          heldItem: null
        }
      ],
      rewardMoney: 240,
      sightRange: 5,
      intro: "Leo: My water monsters have been training all week!",
      defeat: "Leo: You are stronger than you look.",
      after: "Leo: Head west for tougher battles."
    },
    {
      id: "trainer-4",
      name: "Swimmer Ava",
      class: "Swimmer",
      map: "glimmer-cave",
      x: 25,
      y: 19,
      team: [
        {
          species: 31,
          speciesName: "Fernshade",
          level: 6,
          heldItem: null
        },
        {
          species: 71,
          speciesName: "Wraithlin",
          level: 7,
          heldItem: null
        },
        {
          species: 25,
          speciesName: "Sprout",
          level: 9,
          heldItem: "oran-berry"
        }
      ],
      rewardMoney: 240,
      sightRange: 6,
      intro: "Ava: My leaf monsters have been training all week!",
      defeat: "Ava: You are stronger than you look.",
      after: "Ava: Head east for tougher battles."
    },
    {
      id: "trainer-5",
      name: "Camper Sam",
      class: "Camper",
      map: "magma-peak",
      x: 31,
      y: 23,
      team: [
        {
          species: 44,
          speciesName: "Galveel",
          level: 7,
          heldItem: null
        },
        {
          species: 124,
          speciesName: "Boreal",
          level: 9,
          heldItem: null
        }
      ],
      rewardMoney: 280,
      sightRange: 3,
      intro: "Sam: My electric monsters have been training all week!",
      defeat: "Sam: You are stronger than you look.",
      after: "Sam: Head west for tougher battles."
    },
    {
      id: "trainer-6",
      name: "Picnicker Nora",
      class: "Picnicker",
      map: "mirror-lake",
      x: 39,
      y: 29,
      team: [
        {
          species: 56,
          speciesName: "Sandscale",
          level: 7,
          heldItem: null
        },
        {
          species: 85,
          speciesName: "Draklet",
          level: 9,
          heldItem: null
        }
      ],
      rewardMoney: 280,
      sightRange: 4,
      intro: "Nora: My rock monsters have been training all week!",
      defeat: "Nora: You are stronger than you look.",
      after: "Nora: Head east for tougher battles."
    },
    {
      id: "trainer-7",
      name: "Fisherman Kai",
      class: "Fisherman",
      map: "frost-summit",
      x: 5,
      y: 5,
      team: [
        {
          species: 69,
          speciesName: "Holloward",
          level: 8,
          heldItem: null
        },
        {
          species: 127,
          speciesName: "Zephyr",
          level: 9,
          heldItem: null
        },
        {
          species: 63,
          speciesName: "Glimmeron",
          level: 11,
          heldItem: "oran-berry"
        }
      ],
      rewardMoney: 320,
      sightRange: 5,
      intro: "Kai: My ghost monsters have been training all week!",
      defeat: "Kai: You are stronger than you look.",
      after: "Kai: Head west for tougher battles."
    },
    {
      id: "trainer-8",
      name: "Bug Catcher Ivy",
      class: "Bug Catcher",
      map: "harbor",
      x: 13,
      y: 11,
      team: [
        {
          species: 81,
          speciesName: "Haillord",
          level: 8,
          heldItem: null
        },
        {
          species: 113,
          speciesName: "Magmoth",
          level: 10,
          heldItem: null
        }
      ],
      rewardMoney: 320,
      sightRange: 6,
      intro: "Ivy: My ice monsters have been training all week!",
      defeat: "Ivy: You are stronger than you look.",
      after: "Ivy: Head east for tougher battles."
    },
    {
      id: "trainer-9",
      name: "Ace Trainer Omar",
      class: "Ace Trainer",
      map: "emberfield",
      x: 20,
      y: 16,
      team: [
        {
          species: 94,
          speciesName: "Obsidian",
          level: 9,
          heldItem: null
        },
        {
          species: 111,
          speciesName: "Kelpior",
          level: 11,
          heldItem: null
        }
      ],
      rewardMoney: 360,
      sightRange: 3,
      intro: "Omar: My dragon monsters have been training all week!",
      defeat: "Omar: You are stronger than you look.",
      after: "Omar: Head west for tougher battles."
    },
    {
      id: "trainer-10",
      name: "Veteran Lena",
      class: "Veteran",
      map: "whisperwood",
      x: 27,
      y: 21,
      team: [
        {
          species: 106,
          speciesName: "Scrappy",
          level: 9,
          heldItem: null
        },
        {
          species: 116,
          speciesName: "Sylvanis",
          level: 10,
          heldItem: null
        },
        {
          species: 97,
          speciesName: "Nibble",
          level: 12,
          heldItem: "oran-berry"
        }
      ],
      rewardMoney: 360,
      sightRange: 4,
      intro: "Lena: My normal monsters have been training all week!",
      defeat: "Lena: You are stronger than you look.",
      after: "Lena: Head east for tougher battles."
    },
    {
      id: "trainer-11",
      name: "Ranger Finn",
      class: "Ranger",
      map: "tidepool",
      x: 29,
      y: 21,
      team: [
        {
          species: 11,
          speciesName: "Flaret",
          level: 10,
          heldItem: null
        },
        {
          species: 40,
          speciesName: "Amplet",
          level: 12,
          heldItem: null
        }
      ],
      rewardMoney: 400,
      sightRange: 5,
      intro: "Finn: My fire monsters have been training all week!",
      defeat: "Finn: You are stronger than you look.",
      after: "Finn: Head west for tougher battles."
    },
    {
      id: "trainer-12",
      name: "Sailor Rosa",
      class: "Sailor",
      map: "glimmer-cave",
      x: 41,
      y: 31,
      team: [
        {
          species: 23,
          speciesName: "Mistral",
          level: 10,
          heldItem: null
        },
        {
          species: 49,
          speciesName: "Pebble",
          level: 12,
          heldItem: null
        }
      ],
      rewardMoney: 400,
      sightRange: 6,
      intro: "Rosa: My water monsters have been training all week!",
      defeat: "Rosa: You are stronger than you look.",
      after: "Rosa: Head east for tougher battles."
    },
    {
      id: "trainer-13",
      name: "Miner Hugo",
      class: "Miner",
      map: "magma-peak",
      x: 8,
      y: 8,
      team: [
        {
          species: 36,
          speciesName: "Pollbuzz",
          level: 11,
          heldItem: null
        },
        {
          species: 61,
          speciesName: "Glimmer",
          level: 12,
          heldItem: null
        },
        {
          species: 30,
          speciesName: "Bramback",
          level: 14,
          heldItem: "oran-berry"
        }
      ],
      rewardMoney: 440,
      sightRange: 3,
      intro: "Hugo: My leaf monsters have been training all week!",
      defeat: "Hugo: You are stronger than you look.",
      after: "Hugo: Head west for tougher battles."
    },
    {
      id: "trainer-14",
      name: "Skier Tara",
      class: "Skier",
      map: "mirror-lake",
      x: 14,
      y: 12,
      team: [
        {
          species: 48,
          speciesName: "Statspectre",
          level: 11,
          heldItem: null
        },
        {
          species: 74,
          speciesName: "Frostail",
          level: 13,
          heldItem: null
        }
      ],
      rewardMoney: 440,
      sightRange: 4,
      intro: "Tara: My electric monsters have been training all week!",
      defeat: "Tara: You are stronger than you look.",
      after: "Tara: Head east for tougher battles."
    },
    {
      id: "trainer-15",
      name: "Dragon Tamer Eli",
      class: "Dragon Tamer",
      map: "frost-summit",
      x: 22,
      y: 18,
      team: [
        {
          species: 118,
          speciesName: "Terrace",
          level: 12,
          heldItem: null
        },
        {
          species: 90,
          speciesName: "Serpentis",
          level: 14,
          heldItem: null
        }
      ],
      rewardMoney: 480,
      sightRange: 5,
      intro: "Eli: My rock monsters have been training all week!",
      defeat: "Eli: You are stronger than you look.",
      after: "Eli: Head west for tougher battles."
    },
    {
      id: "trainer-16",
      name: "Hex Maniac Mona",
      class: "Hex Maniac",
      map: "harbor",
      x: 29,
      y: 23,
      team: [
        {
          species: 121,
          speciesName: "Nocturne",
          level: 12,
          heldItem: null
        },
        {
          species: 131,
          speciesName: "Bosslord",
          level: 13,
          heldItem: null
        },
        {
          species: 67,
          speciesName: "Hollow",
          level: 15,
          heldItem: "oran-berry"
        }
      ],
      rewardMoney: 480,
      sightRange: 6,
      intro: "Mona: My ghost monsters have been training all week!",
      defeat: "Mona: You are stronger than you look.",
      after: "Mona: Head east for tougher battles."
    },
    {
      id: "trainer-17",
      name: "Youngster Jude",
      class: "Youngster",
      map: "emberfield",
      x: 36,
      y: 28,
      team: [
        {
          species: 125,
          speciesName: "Borealis",
          level: 13,
          heldItem: null
        },
        {
          species: 4,
          speciesName: "Embralet",
          level: 15,
          heldItem: null
        }
      ],
      rewardMoney: 520,
      sightRange: 3,
      intro: "Jude: My ice monsters have been training all week!",
      defeat: "Jude: You are stronger than you look.",
      after: "Jude: Head west for tougher battles."
    },
    {
      id: "trainer-18",
      name: "Lass Cleo",
      class: "Lass",
      map: "whisperwood",
      x: 43,
      y: 5,
      team: [
        {
          species: 86,
          speciesName: "Drakon",
          level: 13,
          heldItem: null
        },
        {
          species: 16,
          speciesName: "Tidepin",
          level: 15,
          heldItem: null
        }
      ],
      rewardMoney: 520,
      sightRange: 4,
      intro: "Cleo: My dragon monsters have been training all week!",
      defeat: "Cleo: You are stronger than you look.",
      after: "Cleo: Head east for tougher battles."
    },
    {
      id: "trainer-19",
      name: "Hiker Amos",
      class: "Hiker",
      map: "tidepool",
      x: 10,
      y: 10,
      team: [
        {
          species: 129,
          speciesName: "Zephyror",
          level: 14,
          heldItem: null
        },
        {
          species: 28,
          speciesName: "Bramble",
          level: 15,
          heldItem: null
        },
        {
          species: 102,
          speciesName: "Puffcloud",
          level: 17,
          heldItem: "oran-berry"
        }
      ],
      rewardMoney: 560,
      sightRange: 5,
      intro: "Amos: My normal monsters have been training all week!",
      defeat: "Amos: You are stronger than you look.",
      after: "Amos: Head west for tougher battles."
    },
    {
      id: "trainer-20",
      name: "Swimmer Wren",
      class: "Swimmer",
      map: "glimmer-cave",
      x: 17,
      y: 15,
      team: [
        {
          species: 114,
          speciesName: "Magmaris",
          level: 14,
          heldItem: null
        },
        {
          species: 44,
          speciesName: "Galveel",
          level: 16,
          heldItem: null
        }
      ],
      rewardMoney: 560,
      sightRange: 6,
      intro: "Wren: My fire monsters have been training all week!",
      defeat: "Wren: You are stronger than you look.",
      after: "Wren: Head east for tougher battles."
    },
    {
      id: "trainer-21",
      name: "Camper Silas",
      class: "Camper",
      map: "magma-peak",
      x: 24,
      y: 20,
      team: [
        {
          species: 13,
          speciesName: "Bubblet",
          level: 15,
          heldItem: null
        },
        {
          species: 54,
          speciesName: "Granpeak",
          level: 17,
          heldItem: null
        }
      ],
      rewardMoney: 600,
      sightRange: 3,
      intro: "Silas: My water monsters have been training all week!",
      defeat: "Silas: You are stronger than you look.",
      after: "Silas: Head west for tougher battles."
    },
    {
      id: "trainer-22",
      name: "Picnicker Opal",
      class: "Picnicker",
      map: "mirror-lake",
      x: 31,
      y: 25,
      team: [
        {
          species: 25,
          speciesName: "Sprout",
          level: 15,
          heldItem: null
        },
        {
          species: 65,
          speciesName: "Umbrowl",
          level: 16,
          heldItem: null
        },
        {
          species: 34,
          speciesName: "Pollin",
          level: 18,
          heldItem: "oran-berry"
        }
      ],
      rewardMoney: 600,
      sightRange: 4,
      intro: "Opal: My leaf monsters have been training all week!",
      defeat: "Opal: You are stronger than you look.",
      after: "Opal: Head east for tougher battles."
    },
    {
      id: "trainer-23",
      name: "Fisherman Rhea",
      class: "Fisherman",
      map: "frost-summit",
      x: 38,
      y: 30,
      team: [
        {
          species: 41,
          speciesName: "Ampere",
          level: 16,
          heldItem: null
        },
        {
          species: 79,
          speciesName: "Hailin",
          level: 18,
          heldItem: null
        }
      ],
      rewardMoney: 640,
      sightRange: 5,
      intro: "Rhea: My electric monsters have been training all week!",
      defeat: "Rhea: You are stronger than you look.",
      after: "Rhea: Head west for tougher battles."
    },
    {
      id: "trainer-24",
      name: "Bug Catcher Dario",
      class: "Bug Catcher",
      map: "harbor",
      x: 3,
      y: 5,
      team: [
        {
          species: 50,
          speciesName: "Pebblin",
          level: 16,
          heldItem: null
        },
        {
          species: 94,
          speciesName: "Obsidian",
          level: 18,
          heldItem: null
        }
      ],
      rewardMoney: 640,
      sightRange: 6,
      intro: "Dario: My rock monsters have been training all week!",
      defeat: "Dario: You are stronger than you look.",
      after: "Dario: Head east for tougher battles."
    },
    {
      id: "trainer-25",
      name: "Ace Trainer Ines",
      class: "Ace Trainer",
      map: "emberfield",
      x: 12,
      y: 12,
      team: [
        {
          species: 63,
          speciesName: "Glimmeron",
          level: 17,
          heldItem: null
        },
        {
          species: 100,
          speciesName: "Puffin",
          level: 18,
          heldItem: null
        },
        {
          species: 72,
          speciesName: "Wraithlord",
          level: 20,
          heldItem: "oran-berry"
        }
      ],
      rewardMoney: 680,
      sightRange: 3,
      intro: "Ines: My ghost monsters have been training all week!",
      defeat: "Ines: You are stronger than you look.",
      after: "Ines: Head west for tougher battles."
    },
    {
      id: "trainer-26",
      name: "Veteran Marco",
      class: "Veteran",
      map: "whisperwood",
      x: 18,
      y: 16,
      team: [
        {
          species: 75,
          speciesName: "Frosmane",
          level: 17,
          heldItem: null
        },
        {
          species: 8,
          speciesName: "Pyrrath",
          level: 19,
          heldItem: null
        }
      ],
      rewardMoney: 680,
      sightRange: 4,
      intro: "Marco: My ice monsters have been training all week!",
      defeat: "Marco: You are stronger than you look.",
      after: "Marco: Head east for tougher battles."
    },
    {
      id: "trainer-27",
      name: "Ranger Sana",
      class: "Ranger",
      map: "tidepool",
      x: 26,
      y: 22,
      team: [
        {
          species: 91,
          speciesName: "Thornlet",
          level: 18,
          heldItem: null
        },
        {
          species: 21,
          speciesName: "Coralcrown",
          level: 20,
          heldItem: null
        }
      ],
      rewardMoney: 720,
      sightRange: 5,
      intro: "Sana: My dragon monsters have been training all week!",
      defeat: "Sana: You are stronger than you look.",
      after: "Sana: Head west for tougher battles."
    },
    {
      id: "trainer-28",
      name: "Sailor Tobias",
      class: "Sailor",
      map: "glimmer-cave",
      x: 33,
      y: 27,
      team: [
        {
          species: 97,
          speciesName: "Nibble",
          level: 18,
          heldItem: null
        },
        {
          species: 32,
          speciesName: "Fernwisp",
          level: 19,
          heldItem: null
        },
        {
          species: 106,
          speciesName: "Scrappy",
          level: 21,
          heldItem: "oran-berry"
        }
      ],
      rewardMoney: 720,
      sightRange: 6,
      intro: "Tobias: My normal monsters have been training all week!",
      defeat: "Tobias: You are stronger than you look.",
      after: "Tobias: Head east for tougher battles."
    },
    {
      id: "trainer-29",
      name: "Miner Uma",
      class: "Miner",
      map: "magma-peak",
      x: 40,
      y: 4,
      team: [
        {
          species: 5,
          speciesName: "Embraforge",
          level: 19,
          heldItem: null
        },
        {
          species: 37,
          speciesName: "Voltpup",
          level: 21,
          heldItem: null
        }
      ],
      rewardMoney: 760,
      sightRange: 3,
      intro: "Uma: My fire monsters have been training all week!",
      defeat: "Uma: You are stronger than you look.",
      after: "Uma: Head west for tougher battles."
    },
    {
      id: "trainer-30",
      name: "Skier Victor",
      class: "Skier",
      map: "mirror-lake",
      x: 7,
      y: 9,
      team: [
        {
          species: 17,
          speciesName: "Tideclaw",
          level: 19,
          heldItem: null
        },
        {
          species: 58,
          speciesName: "Crystal",
          level: 21,
          heldItem: null
        }
      ],
      rewardMoney: 760,
      sightRange: 4,
      intro: "Victor: My water monsters have been training all week!",
      defeat: "Victor: You are stronger than you look.",
      after: "Victor: Head east for tougher battles."
    },
    {
      id: "trainer-31",
      name: "Dragon Tamer Willa",
      class: "Dragon Tamer",
      map: "frost-summit",
      x: 14,
      y: 14,
      team: [
        {
          species: 30,
          speciesName: "Bramback",
          level: 20,
          heldItem: null
        },
        {
          species: 70,
          speciesName: "Wraithlet",
          level: 21,
          heldItem: null
        },
        {
          species: 117,
          speciesName: "Sylvanor",
          level: 23,
          heldItem: "oran-berry"
        }
      ],
      rewardMoney: 800,
      sightRange: 5,
      intro: "Willa: My leaf monsters have been training all week!",
      defeat: "Willa: You are stronger than you look.",
      after: "Willa: Head west for tougher battles."
    },
    {
      id: "trainer-32",
      name: "Hex Maniac Xander",
      class: "Hex Maniac",
      map: "harbor",
      x: 21,
      y: 19,
      team: [
        {
          species: 45,
          speciesName: "Galvserpent",
          level: 20,
          heldItem: null
        },
        {
          species: 83,
          speciesName: "Aurorin",
          level: 22,
          heldItem: null
        }
      ],
      rewardMoney: 800,
      sightRange: 6,
      intro: "Xander: My electric monsters have been training all week!",
      defeat: "Xander: You are stronger than you look.",
      after: "Xander: Head east for tougher battles."
    },
    {
      id: "trainer-33",
      name: "Youngster Yara",
      class: "Youngster",
      map: "emberfield",
      x: 28,
      y: 24,
      team: [
        {
          species: 55,
          speciesName: "Sander",
          level: 21,
          heldItem: null
        },
        {
          species: 87,
          speciesName: "Drakaris",
          level: 23,
          heldItem: null
        }
      ],
      rewardMoney: 840,
      sightRange: 3,
      intro: "Yara: My rock monsters have been training all week!",
      defeat: "Yara: You are stronger than you look.",
      after: "Yara: Head west for tougher battles."
    },
    {
      id: "trainer-34",
      name: "Lass Zane",
      class: "Lass",
      map: "whisperwood",
      x: 34,
      y: 28,
      team: [
        {
          species: 67,
          speciesName: "Hollow",
          level: 21,
          heldItem: null
        },
        {
          species: 104,
          speciesName: "Muddlin",
          level: 22,
          heldItem: null
        },
        {
          species: 61,
          speciesName: "Glimmer",
          level: 24,
          heldItem: "oran-berry"
        }
      ],
      rewardMoney: 840,
      sightRange: 4,
      intro: "Zane: My ghost monsters have been training all week!",
      defeat: "Zane: You are stronger than you look.",
      after: "Zane: Head east for tougher battles."
    },
    {
      id: "trainer-35",
      name: "Hiker Alba",
      class: "Hiker",
      map: "tidepool",
      x: 42,
      y: 6,
      team: [
        {
          species: 80,
          speciesName: "Hailstorm",
          level: 22,
          heldItem: null
        },
        {
          species: 112,
          speciesName: "Magma",
          level: 24,
          heldItem: null
        }
      ],
      rewardMoney: 880,
      sightRange: 5,
      intro: "Alba: My ice monsters have been training all week!",
      defeat: "Alba: You are stronger than you look.",
      after: "Alba: Head west for tougher battles."
    },
    {
      id: "trainer-36",
      name: "Swimmer Boris",
      class: "Swimmer",
      map: "glimmer-cave",
      x: 9,
      y: 11,
      team: [
        {
          species: 95,
          speciesName: "Obsidianis",
          level: 22,
          heldItem: null
        },
        {
          species: 109,
          speciesName: "Kelpie",
          level: 24,
          heldItem: null
        }
      ],
      rewardMoney: 880,
      sightRange: 6,
      intro: "Boris: My dragon monsters have been training all week!",
      defeat: "Boris: You are stronger than you look.",
      after: "Boris: Head east for tougher battles."
    },
    {
      id: "trainer-37",
      name: "Camper Cora",
      class: "Camper",
      map: "magma-peak",
      x: 16,
      y: 16,
      team: [
        {
          species: 102,
          speciesName: "Puffcloud",
          level: 23,
          heldItem: null
        },
        {
          species: 115,
          speciesName: "Sylvan",
          level: 24,
          heldItem: null
        },
        {
          species: 129,
          speciesName: "Zephyror",
          level: 26,
          heldItem: "oran-berry"
        }
      ],
      rewardMoney: 920,
      sightRange: 3,
      intro: "Cora: My normal monsters have been training all week!",
      defeat: "Cora: You are stronger than you look.",
      after: "Cora: Head west for tougher battles."
    },
    {
      id: "trainer-38",
      name: "Picnicker Dante",
      class: "Picnicker",
      map: "mirror-lake",
      x: 23,
      y: 21,
      team: [
        {
          species: 9,
          speciesName: "Pyrragon",
          level: 23,
          heldItem: null
        },
        {
          species: 41,
          speciesName: "Ampere",
          level: 25,
          heldItem: null
        }
      ],
      rewardMoney: 920,
      sightRange: 4,
      intro: "Dante: My fire monsters have been training all week!",
      defeat: "Dante: You are stronger than you look.",
      after: "Dante: Head east for tougher battles."
    },
    {
      id: "trainer-39",
      name: "Fisherman Elif",
      class: "Fisherman",
      map: "frost-summit",
      x: 30,
      y: 26,
      team: [
        {
          species: 22,
          speciesName: "Mistie",
          level: 24,
          heldItem: null
        },
        {
          species: 120,
          speciesName: "Terracorn",
          level: 26,
          heldItem: null
        }
      ],
      rewardMoney: 960,
      sightRange: 5,
      intro: "Elif: My water monsters have been training all week!",
      defeat: "Elif: You are stronger than you look.",
      after: "Elif: Head west for tougher battles."
    },
    {
      id: "trainer-40",
      name: "Bug Catcher Felix",
      class: "Bug Catcher",
      map: "harbor",
      x: 36,
      y: 29,
      team: [
        {
          species: 34,
          speciesName: "Pollin",
          level: 24,
          heldItem: null
        },
        {
          species: 122,
          speciesName: "Nocturnin",
          level: 25,
          heldItem: null
        },
        {
          species: 28,
          speciesName: "Bramble",
          level: 27,
          heldItem: "oran-berry"
        }
      ],
      rewardMoney: 960,
      sightRange: 6,
      intro: "Felix: My leaf monsters have been training all week!",
      defeat: "Felix: You are stronger than you look.",
      after: "Felix: Head east for tougher battles."
    },
    {
      id: "trainer-41",
      name: "Ace Trainer Ben",
      class: "Ace Trainer",
      map: "emberfield",
      x: 4,
      y: 8,
      team: [
        {
          species: 38,
          speciesName: "Volthound",
          level: 25,
          heldItem: null
        },
        {
          species: 73,
          speciesName: "Frost",
          level: 27,
          heldItem: null
        }
      ],
      rewardMoney: 1000,
      sightRange: 3,
      intro: "Ben: My electric monsters have been training all week!",
      defeat: "Ben: You are stronger than you look.",
      after: "Ben: Head west for tougher battles."
    },
    {
      id: "trainer-42",
      name: "Veteran Mia",
      class: "Veteran",
      map: "whisperwood",
      x: 11,
      y: 13,
      team: [
        {
          species: 59,
          speciesName: "Crystalis",
          level: 25,
          heldItem: null
        },
        {
          species: 91,
          speciesName: "Thornlet",
          level: 27,
          heldItem: null
        }
      ],
      rewardMoney: 1000,
      sightRange: 4,
      intro: "Mia: My rock monsters have been training all week!",
      defeat: "Mia: You are stronger than you look.",
      after: "Mia: Head east for tougher battles."
    },
    {
      id: "trainer-43",
      name: "Ranger Leo",
      class: "Ranger",
      map: "tidepool",
      x: 18,
      y: 18,
      team: [
        {
          species: 72,
          speciesName: "Wraithlord",
          level: 26,
          heldItem: null
        },
        {
          species: 127,
          speciesName: "Zephyr",
          level: 27,
          heldItem: null
        },
        {
          species: 66,
          speciesName: "Umbrwing",
          level: 29,
          heldItem: "oran-berry"
        }
      ],
      rewardMoney: 1040,
      sightRange: 5,
      intro: "Leo: My ghost monsters have been training all week!",
      defeat: "Leo: You are stronger than you look.",
      after: "Leo: Head west for tougher battles."
    },
    {
      id: "trainer-44",
      name: "Sailor Ava",
      class: "Sailor",
      map: "glimmer-cave",
      x: 25,
      y: 23,
      team: [
        {
          species: 84,
          speciesName: "Auroreon",
          level: 26,
          heldItem: null
        },
        {
          species: 2,
          speciesName: "Cindhound",
          level: 28,
          heldItem: null
        }
      ],
      rewardMoney: 1040,
      sightRange: 6,
      intro: "Ava: My ice monsters have been training all week!",
      defeat: "Ava: You are stronger than you look.",
      after: "Ava: Head east for tougher battles."
    },
    {
      id: "trainer-45",
      name: "Miner Sam",
      class: "Miner",
      map: "magma-peak",
      x: 31,
      y: 27,
      team: [
        {
          species: 88,
          speciesName: "Serpin",
          level: 27,
          heldItem: null
        },
        {
          species: 15,
          speciesName: "Bubborb",
          level: 29,
          heldItem: null
        }
      ],
      rewardMoney: 1080,
      sightRange: 3,
      intro: "Sam: My dragon monsters have been training all week!",
      defeat: "Sam: You are stronger than you look.",
      after: "Sam: Head west for tougher battles."
    },
    {
      id: "trainer-46",
      name: "Skier Nora",
      class: "Skier",
      map: "mirror-lake",
      x: 39,
      y: 5,
      team: [
        {
          species: 106,
          speciesName: "Scrappy",
          level: 27,
          heldItem: null
        },
        {
          species: 26,
          speciesName: "Sproutle",
          level: 28,
          heldItem: null
        },
        {
          species: 97,
          speciesName: "Nibble",
          level: 30,
          heldItem: "oran-berry"
        }
      ],
      rewardMoney: 1080,
      sightRange: 4,
      intro: "Nora: My normal monsters have been training all week!",
      defeat: "Nora: You are stronger than you look.",
      after: "Nora: Head east for tougher battles."
    },
    {
      id: "trainer-47",
      name: "Dragon Tamer Kai",
      class: "Dragon Tamer",
      map: "frost-summit",
      x: 6,
      y: 10,
      team: [
        {
          species: 113,
          speciesName: "Magmoth",
          level: 28,
          heldItem: null
        },
        {
          species: 46,
          speciesName: "Static",
          level: 30,
          heldItem: null
        }
      ],
      rewardMoney: 1120,
      sightRange: 5,
      intro: "Kai: My fire monsters have been training all week!",
      defeat: "Kai: You are stronger than you look.",
      after: "Kai: Head west for tougher battles."
    },
    {
      id: "trainer-48",
      name: "Hex Maniac Ivy",
      class: "Hex Maniac",
      map: "harbor",
      x: 13,
      y: 15,
      team: [
        {
          species: 110,
          speciesName: "Kelpion",
          level: 28,
          heldItem: null
        },
        {
          species: 52,
          speciesName: "Granit",
          level: 30,
          heldItem: null
        }
      ],
      rewardMoney: 1120,
      sightRange: 6,
      intro: "Ivy: My water monsters have been training all week!",
      defeat: "Ivy: You are stronger than you look.",
      after: "Ivy: Head east for tougher battles."
    },
    {
      id: "trainer-49",
      name: "Youngster Omar",
      class: "Youngster",
      map: "emberfield",
      x: 20,
      y: 20,
      team: [
        {
          species: 117,
          speciesName: "Sylvanor",
          level: 29,
          heldItem: null
        },
        {
          species: 64,
          speciesName: "Umbral",
          level: 30,
          heldItem: null
        },
        {
          species: 33,
          speciesName: "Fernmother",
          level: 32,
          heldItem: "oran-berry"
        }
      ],
      rewardMoney: 1160,
      sightRange: 3,
      intro: "Omar: My leaf monsters have been training all week!",
      defeat: "Omar: You are stronger than you look.",
      after: "Omar: Head west for tougher battles."
    },
    {
      id: "trainer-50",
      name: "Lass Lena",
      class: "Lass",
      map: "whisperwood",
      x: 27,
      y: 25,
      team: [
        {
          species: 42,
          speciesName: "Amptitan",
          level: 29,
          heldItem: null
        },
        {
          species: 77,
          speciesName: "Glacierin",
          level: 31,
          heldItem: null
        }
      ],
      rewardMoney: 1160,
      sightRange: 4,
      intro: "Lena: My electric monsters have been training all week!",
      defeat: "Lena: You are stronger than you look.",
      after: "Lena: Head east for tougher battles."
    },
    {
      id: "trainer-51",
      name: "Hiker Finn",
      class: "Hiker",
      map: "tidepool",
      x: 27,
      y: 23,
      team: [
        {
          species: 49,
          speciesName: "Pebble",
          level: 30,
          heldItem: null
        },
        {
          species: 96,
          speciesName: "Obsidianor",
          level: 32,
          heldItem: null
        }
      ],
      rewardMoney: 1200,
      sightRange: 5,
      intro: "Finn: My rock monsters have been training all week!",
      defeat: "Finn: You are stronger than you look.",
      after: "Finn: Head west for tougher battles."
    },
    {
      id: "trainer-52",
      name: "Swimmer Rosa",
      class: "Swimmer",
      map: "glimmer-cave",
      x: 41,
      y: 7,
      team: [
        {
          species: 61,
          speciesName: "Glimmer",
          level: 30,
          heldItem: null
        },
        {
          species: 131,
          speciesName: "Bosslord",
          level: 31,
          heldItem: null
        },
        {
          species: 70,
          speciesName: "Wraithlet",
          level: 33,
          heldItem: "oran-berry"
        }
      ],
      rewardMoney: 1200,
      sightRange: 6,
      intro: "Rosa: My ghost monsters have been training all week!",
      defeat: "Rosa: You are stronger than you look.",
      after: "Rosa: Head east for tougher battles."
    },
    {
      id: "trainer-53",
      name: "Camper Hugo",
      class: "Camper",
      map: "magma-peak",
      x: 7,
      y: 11,
      team: [
        {
          species: 74,
          speciesName: "Frostail",
          level: 31,
          heldItem: null
        },
        {
          species: 7,
          speciesName: "Pyrrix",
          level: 33,
          heldItem: null
        }
      ],
      rewardMoney: 1240,
      sightRange: 3,
      intro: "Hugo: My ice monsters have been training all week!",
      defeat: "Hugo: You are stronger than you look.",
      after: "Hugo: Head west for tougher battles."
    },
    {
      id: "trainer-54",
      name: "Picnicker Tara",
      class: "Picnicker",
      map: "mirror-lake",
      x: 15,
      y: 17,
      team: [
        {
          species: 92,
          speciesName: "Thornback",
          level: 31,
          heldItem: null
        },
        {
          species: 19,
          speciesName: "Coralbud",
          level: 33,
          heldItem: null
        }
      ],
      rewardMoney: 1240,
      sightRange: 4,
      intro: "Tara: My dragon monsters have been training all week!",
      defeat: "Tara: You are stronger than you look.",
      after: "Tara: Head east for tougher battles."
    },
    {
      id: "trainer-55",
      name: "Fisherman Eli",
      class: "Fisherman",
      map: "frost-summit",
      x: 22,
      y: 22,
      team: [
        {
          species: 129,
          speciesName: "Zephyror",
          level: 32,
          heldItem: null
        },
        {
          species: 31,
          speciesName: "Fernshade",
          level: 33,
          heldItem: null
        },
        {
          species: 102,
          speciesName: "Puffcloud",
          level: 35,
          heldItem: "oran-berry"
        }
      ],
      rewardMoney: 1280,
      sightRange: 5,
      intro: "Eli: My normal monsters have been training all week!",
      defeat: "Eli: You are stronger than you look.",
      after: "Eli: Head west for tougher battles."
    },
    {
      id: "trainer-56",
      name: "Bug Catcher Mona",
      class: "Bug Catcher",
      map: "harbor",
      x: 28,
      y: 26,
      team: [
        {
          species: 3,
          speciesName: "Cindmane",
          level: 32,
          heldItem: null
        },
        {
          species: 38,
          speciesName: "Volthound",
          level: 34,
          heldItem: null
        }
      ],
      rewardMoney: 1280,
      sightRange: 6,
      intro: "Mona: My fire monsters have been training all week!",
      defeat: "Mona: You are stronger than you look.",
      after: "Mona: Head east for tougher battles."
    }
  ];

})();

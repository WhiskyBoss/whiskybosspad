/* BossCatch — tile maps, warps, encounter tables
   Copyright (c) WhiskyBoss, All Rights Reserved. Original monsters, names and art.
   Fingerprint: BOSSCATCH-WBP-1003-7A41C9E2 */
(function () {
  'use strict';
  var root = (typeof window !== 'undefined') ? window : globalThis;
  root.WBP = root.WBP || {};
  var BC = root.WBP.BossCatch = root.WBP.BossCatch || {};
  BC.MAPS = [
    {
      id: "bosstown",
      name: "Boss Town",
      habitat: "town",
      music: "town-theme",
      weather: "clear",
      width: 44,
      height: 32,
      tiles: [
        "############################################",
        "#.....................==...................#",
        "#.....................==...................#",
        "#.....................==...................#",
        "#...BBBBBBBB.BBBBBBB..==.......BBBBBBBB....#",
        "#...BBBBBBBB.BBBBBBB..==.......BBBBBBBB....#",
        "#...BBBBBBBB.BBBBBBB..==.......BBBBBBBB....#",
        "#...BBBBBBBB.BBBBBBB..==.....+.BBBBBBBB....#",
        "#...BBBBHBBB.*...+....==.......BBBBSBBB....#",
        "#..*....****..........==.......g...g..g....#",
        "#....**.....*.........==........gg...g.....#",
        "#..........**.........==..........gg...g...#",
        "#...*...*.***.........==.........g..gg.....#",
        "#.....*.**...*........==...................#",
        "#.....................==...................#",
        "#.....................==...................#",
        "#==========================================#",
        "#==========================================#",
        "#.....................==......*.........*..#",
        "#.....................==........****.......#",
        "#......g..............==........***.....*..#",
        "#.....gg.gg...........==.......*....*.*....#",
        "#...BBBBBBBBg.g.......==.....+*BBBBBBBB.*..#",
        "#...BBBBBBBB..g.......==..BBBBBBBBBBBBB*.+.#",
        "#...BBBBBBBB..........==..BBBBBBBBBBBBB....#",
        "#...BBBBBBBBgg........==..BBBBBBBBBBBBB....#",
        "#...BBBBGBBBg.........==..BBBBBBBBBBBBB....#",
        "#.....................==...................#",
        "#.....................==...................#",
        "#.....................==...................#",
        "#.....................==...................#",
        "############################################"
      ],
      spawn: {
        x: 22,
        y: 18
      },
      buildings: [
        {
          x: 4,
          y: 4,
          w: 8,
          h: 5,
          doorX: 8,
          doorY: 8,
          kind: "H",
          label: "Healing Center"
        },
        {
          x: 31,
          y: 4,
          w: 8,
          h: 5,
          doorX: 35,
          doorY: 8,
          kind: "S",
          label: "Boss Mart"
        },
        {
          x: 4,
          y: 22,
          w: 8,
          h: 5,
          doorX: 8,
          doorY: 26,
          kind: "G",
          label: "Gym"
        },
        {
          x: 31,
          y: 22,
          w: 8,
          h: 5,
          doorX: 35,
          doorY: 26,
          kind: "B",
          label: "Lab"
        },
        {
          x: 13,
          y: 4,
          w: 7,
          h: 4,
          doorX: 16,
          doorY: 7,
          kind: "B",
          label: "House"
        },
        {
          x: 26,
          y: 23,
          w: 7,
          h: 4,
          doorX: 29,
          doorY: 26,
          kind: "B",
          label: "House"
        }
      ],
      warps: [
        {
          x: 42,
          y: 16,
          toMap: "emberfield",
          toX: 2,
          toY: 16,
          label: "East road"
        },
        {
          x: 1,
          y: 16,
          toMap: "champion-hall",
          toX: 41,
          toY: 16,
          label: "West road"
        }
      ],
      encounters: [
        {
          species: 37,
          speciesName: "Voltpup",
          weight: 30,
          minLevel: 3,
          maxLevel: 6,
          time: "any",
          method: "grass"
        },
        {
          species: 38,
          speciesName: "Volthound",
          weight: 28,
          minLevel: 4,
          maxLevel: 7,
          time: "day",
          method: "grass"
        },
        {
          species: 39,
          speciesName: "Voltfang",
          weight: 26,
          minLevel: 5,
          maxLevel: 8,
          time: "night",
          method: "grass"
        },
        {
          species: 46,
          speciesName: "Static",
          weight: 24,
          minLevel: 6,
          maxLevel: 9,
          time: "any",
          method: "grass"
        },
        {
          species: 47,
          speciesName: "Statix",
          weight: 22,
          minLevel: 3,
          maxLevel: 10,
          time: "any",
          method: "grass"
        },
        {
          species: 48,
          speciesName: "Statspectre",
          weight: 20,
          minLevel: 4,
          maxLevel: 6,
          time: "day",
          method: "grass"
        },
        {
          species: 97,
          speciesName: "Nibble",
          weight: 18,
          minLevel: 5,
          maxLevel: 7,
          time: "night",
          method: "grass"
        },
        {
          species: 98,
          speciesName: "Nibblin",
          weight: 16,
          minLevel: 6,
          maxLevel: 8,
          time: "any",
          method: "grass"
        },
        {
          species: 99,
          speciesName: "Nibblord",
          weight: 14,
          minLevel: 3,
          maxLevel: 9,
          time: "any",
          method: "grass"
        },
        {
          species: 106,
          speciesName: "Scrappy",
          weight: 12,
          minLevel: 4,
          maxLevel: 10,
          time: "day",
          method: "grass"
        },
        {
          species: 107,
          speciesName: "Scrappin",
          weight: 10,
          minLevel: 5,
          maxLevel: 6,
          time: "night",
          method: "grass"
        },
        {
          species: 108,
          speciesName: "Scrapper",
          weight: 8,
          minLevel: 6,
          maxLevel: 7,
          time: "any",
          method: "grass"
        },
        {
          species: 121,
          speciesName: "Nocturne",
          weight: 6,
          minLevel: 3,
          maxLevel: 8,
          time: "any",
          method: "grass"
        },
        {
          species: 122,
          speciesName: "Nocturnin",
          weight: 4,
          minLevel: 4,
          maxLevel: 9,
          time: "day",
          method: "grass"
        }
      ],
      groundItems: [
        {
          x: 3,
          y: 3,
          item: "potion",
          hidden: true
        },
        {
          x: 10,
          y: 8,
          item: "bossball",
          hidden: false
        },
        {
          x: 17,
          y: 13,
          item: "antidote",
          hidden: true
        },
        {
          x: 24,
          y: 18,
          item: "super-potion",
          hidden: false
        },
        {
          x: 31,
          y: 23,
          item: "bossberry",
          hidden: true
        }
      ],
      encounterRate: 0.04,
      description: "Boss Town: a town area of the Whisky Isles. Home of the Boss Lab and first Healing Center."
    },
    {
      id: "emberfield",
      name: "Emberfield Grassland",
      habitat: "grassland",
      music: "grassland-theme",
      weather: "clear",
      width: 52,
      height: 38,
      tiles: [
        "####################################################",
        "#.........................==.......................#",
        "#.........................==gg...g.g...............#",
        "#.....................gggg==ggg.gg.gggg...~ggg~....#",
        "#...................g.gg.g==gggg.g.ggg~g~+.g~g.....#",
        "#..................gg..g.g==..gggg.gg..~~..g~~.....#",
        "#....................g.gg.==gg.ggg.gggg.g.gggg.~...#",
        "#..................ggg..gg==.g.ggg.gg..~g~.g.g.~...#",
        "#...................g..g..==gggggggg....ggg.g......#",
        "#..................g....gg==ggg..g..g~g~gg.........#",
        "#....................g..gg==.gggg.gggggggg~g~g~~g..#",
        "#....................gg.g.==..g.g.g.ggg..gg#g..##g.#",
        "#..............+..........==..gggg.g.#g..gg.###g.g.#",
        "#.........................==..gg#.ggg....gggg.gg#..#",
        "#................g...g....==gggg##g#gggg.g.#ggg##..#",
        "#.#.............g...gg.ggg==g..ggg.##gg.g..g#.#.gg.#",
        "#.###...........g..g.ggg..==gg.ggg.......gg....gg..#",
        "#.#.#..........#gggg.gg..g==gg.g.g...gg...g.....g..#",
        "#...........g.g#g.gg..g.gg==g............g....g....#",
        "#==================================================#",
        "#==================================================#",
        "#...........g..gg.gg#.gg..==g......................#",
        "#..........gg.#.gg.ggggg.g==.......................#",
        "#........#.ggg.ggggg.gg...==.......................#",
        "#....#.#.##gg#gg.g.ggg.+..==.......................#",
        "#.........#.#gg#gg.g...g..==.......................#",
        "#.....###..#.#g.....g.gg..==.......................#",
        "#....#.g.*g#g*g#..g.......==.....gg.g.....g.g......#",
        "#....#.#.g..g##gg......g.g==....g.gggg....g........#",
        "#....**g...*g#ggggggg...gg==....g.ggg......gg......#",
        "#.......**.*....g.g..gg..g==....gg....gggggg.......#",
        "#....*gggggg*.ggg..gggg...==........g..g.g..g......#",
        "#....*....gg.g.g..gggg.g.g==........ggg.g.gg.......#",
        "#....*..g.ggg.gg.gg..ggg..==......g..gg..gg........#",
        "#.....g.gggg.g.g.g.g.ggg.g==......gg...gg..........#",
        "#.......ggggggggggg.g..ggg==....g....ggg..gg.......#",
        "#.........................==.......................#",
        "####################################################"
      ],
      spawn: {
        x: 26,
        y: 21
      },
      buildings: [],
      warps: [
        {
          x: 50,
          y: 19,
          toMap: "whisperwood",
          toX: 2,
          toY: 19,
          label: "East road"
        },
        {
          x: 1,
          y: 19,
          toMap: "bosstown",
          toX: 49,
          toY: 19,
          label: "West road"
        }
      ],
      encounters: [
        {
          species: 1,
          speciesName: "Cindkit",
          weight: 30,
          minLevel: 7,
          maxLevel: 10,
          time: "any",
          method: "grass"
        },
        {
          species: 2,
          speciesName: "Cindhound",
          weight: 28,
          minLevel: 8,
          maxLevel: 11,
          time: "day",
          method: "grass"
        },
        {
          species: 3,
          speciesName: "Cindmane",
          weight: 26,
          minLevel: 9,
          maxLevel: 12,
          time: "night",
          method: "grass"
        },
        {
          species: 10,
          speciesName: "Flarin",
          weight: 24,
          minLevel: 10,
          maxLevel: 13,
          time: "any",
          method: "grass"
        },
        {
          species: 11,
          speciesName: "Flaret",
          weight: 22,
          minLevel: 7,
          maxLevel: 14,
          time: "any",
          method: "grass"
        },
        {
          species: 12,
          speciesName: "Flarhawk",
          weight: 20,
          minLevel: 8,
          maxLevel: 10,
          time: "day",
          method: "grass"
        },
        {
          species: 25,
          speciesName: "Sprout",
          weight: 18,
          minLevel: 9,
          maxLevel: 11,
          time: "night",
          method: "grass"
        },
        {
          species: 26,
          speciesName: "Sproutle",
          weight: 16,
          minLevel: 10,
          maxLevel: 12,
          time: "any",
          method: "grass"
        },
        {
          species: 27,
          speciesName: "Sproubloom",
          weight: 14,
          minLevel: 7,
          maxLevel: 13,
          time: "any",
          method: "grass"
        },
        {
          species: 28,
          speciesName: "Bramble",
          weight: 12,
          minLevel: 8,
          maxLevel: 14,
          time: "day",
          method: "grass"
        },
        {
          species: 29,
          speciesName: "Bramtus",
          weight: 10,
          minLevel: 9,
          maxLevel: 10,
          time: "night",
          method: "grass"
        },
        {
          species: 30,
          speciesName: "Bramback",
          weight: 8,
          minLevel: 10,
          maxLevel: 11,
          time: "any",
          method: "grass"
        },
        {
          species: 34,
          speciesName: "Pollin",
          weight: 6,
          minLevel: 7,
          maxLevel: 12,
          time: "any",
          method: "grass"
        },
        {
          species: 35,
          speciesName: "Pollen",
          weight: 4,
          minLevel: 8,
          maxLevel: 13,
          time: "day",
          method: "grass"
        }
      ],
      groundItems: [
        {
          x: 3,
          y: 3,
          item: "potion",
          hidden: true
        },
        {
          x: 10,
          y: 8,
          item: "bossball",
          hidden: false
        },
        {
          x: 17,
          y: 13,
          item: "antidote",
          hidden: true
        },
        {
          x: 24,
          y: 18,
          item: "super-potion",
          hidden: false
        },
        {
          x: 31,
          y: 23,
          item: "bossberry",
          hidden: true
        }
      ],
      encounterRate: 0.12,
      description: "Emberfield Grassland: a grassland area of the Whisky Isles. Tall grass rustles with young monsters."
    },
    {
      id: "whisperwood",
      name: "Whisperwood Forest",
      habitat: "forest",
      music: "forest-theme",
      weather: "clear",
      width: 52,
      height: 40,
      tiles: [
        "####################################################",
        "#.........................==.......................#",
        "#.........................==....##.#####...........#",
        "#.#...#.##.###............==.#..#.####.##..........#",
        "#..##..##....##...........==.##...###.###..........#",
        "#.###.###.................==.#.#...##.#............#",
        "#.#.#.####.#..............==.#########.#.~~..+..+..#",
        "#.#.#######...............==....###~##.##..........#",
        "#.####.###.###............==....#..#~.#.~.#.#.#....#",
        "#..##.##.#................==##..#..~..##~~#.##.....#",
        "#.#####...................==#.#.###~~~.##~..#......#",
        "#...#...#.................==##....~.~#..######..#..#",
        "#..#.#.#..................==#.#.#.#....###.##.###..#",
        "#.....##..................==#...###...#.###.##.....#",
        "#....#.#.....#..##........==g##.###g.##.##..##.....#",
        "#............##...#.#.....==##..###g.#..#.##..##...#",
        "#.............#.##........==.######.####...####....#",
        "#...........gg##.#.#ggg..g==gg#gg#####.#.#.#.#.##..#",
        "#.............#g#gg#..####==##.gg.g#...#......#....#",
        "#...........##g#g###.g#gg#==######.g##.....#.###...#",
        "#==================================================#",
        "#==================================================#",
        "#..........g.gg#.g###gg###==#.##..###......+.......#",
        "#..........gggggg#ggggg#g#==###...##...............#",
        "#............#.gg####gg##g==####.####..............#",
        "#............#g#####g.gg#g==.##.#.###..............#",
        "#............##g#.#.##.g..==.#...#.................#",
        "#...........#.g.###gg#.g#.==.###...#..#..##.#......#",
        "#...............##..#####.==....##.#.#...#.#.#.....#",
        "#.............g.##..g..g..==....##.###.g#g###...g..#",
        "#.............g##ggg..##..==..##.##..##g#g#gg.g....#",
        "#..............#.###gg##g.==......##......g##..gg..#",
        "#...............g...g...g.==#..#########.gg##g..g..#",
        "#..........#..####g#...gg.==#####.#.###...##.#g.g..#",
        "#...........###.#..#...g.g==...########g#ggg..g.g..#",
        "#..........###..g#..g.gg..==#.#######.g.#..ggg..g..#",
        "#.............#...g#g.g.gg==...###..#.g.#..g..ggg..#",
        "#..................gg.gg.g==....#####.##...........#",
        "#.........................==.......................#",
        "####################################################"
      ],
      spawn: {
        x: 26,
        y: 22
      },
      buildings: [],
      warps: [
        {
          x: 50,
          y: 20,
          toMap: "tidepool",
          toX: 2,
          toY: 20,
          label: "East road"
        },
        {
          x: 1,
          y: 20,
          toMap: "emberfield",
          toX: 49,
          toY: 20,
          label: "West road"
        }
      ],
      encounters: [
        {
          species: 22,
          speciesName: "Mistie",
          weight: 30,
          minLevel: 11,
          maxLevel: 14,
          time: "any",
          method: "grass"
        },
        {
          species: 23,
          speciesName: "Mistral",
          weight: 28,
          minLevel: 12,
          maxLevel: 15,
          time: "day",
          method: "grass"
        },
        {
          species: 24,
          speciesName: "Mistveil",
          weight: 26,
          minLevel: 13,
          maxLevel: 16,
          time: "night",
          method: "grass"
        },
        {
          species: 25,
          speciesName: "Sprout",
          weight: 24,
          minLevel: 14,
          maxLevel: 17,
          time: "any",
          method: "grass"
        },
        {
          species: 26,
          speciesName: "Sproutle",
          weight: 22,
          minLevel: 11,
          maxLevel: 18,
          time: "any",
          method: "grass"
        },
        {
          species: 27,
          speciesName: "Sproubloom",
          weight: 20,
          minLevel: 12,
          maxLevel: 14,
          time: "day",
          method: "grass"
        },
        {
          species: 28,
          speciesName: "Bramble",
          weight: 18,
          minLevel: 13,
          maxLevel: 15,
          time: "night",
          method: "grass"
        },
        {
          species: 29,
          speciesName: "Bramtus",
          weight: 16,
          minLevel: 14,
          maxLevel: 16,
          time: "any",
          method: "grass"
        },
        {
          species: 30,
          speciesName: "Bramback",
          weight: 14,
          minLevel: 11,
          maxLevel: 17,
          time: "any",
          method: "grass"
        },
        {
          species: 31,
          speciesName: "Fernshade",
          weight: 12,
          minLevel: 12,
          maxLevel: 18,
          time: "day",
          method: "grass"
        },
        {
          species: 32,
          speciesName: "Fernwisp",
          weight: 10,
          minLevel: 13,
          maxLevel: 14,
          time: "night",
          method: "grass"
        },
        {
          species: 33,
          speciesName: "Fernmother",
          weight: 8,
          minLevel: 14,
          maxLevel: 15,
          time: "any",
          method: "grass"
        },
        {
          species: 34,
          speciesName: "Pollin",
          weight: 6,
          minLevel: 11,
          maxLevel: 16,
          time: "any",
          method: "grass"
        },
        {
          species: 35,
          speciesName: "Pollen",
          weight: 4,
          minLevel: 12,
          maxLevel: 17,
          time: "day",
          method: "grass"
        }
      ],
      groundItems: [
        {
          x: 3,
          y: 3,
          item: "potion",
          hidden: true
        },
        {
          x: 10,
          y: 8,
          item: "bossball",
          hidden: false
        },
        {
          x: 17,
          y: 13,
          item: "antidote",
          hidden: true
        },
        {
          x: 24,
          y: 18,
          item: "super-potion",
          hidden: false
        },
        {
          x: 31,
          y: 23,
          item: "bossberry",
          hidden: true
        }
      ],
      encounterRate: 0.12,
      description: "Whisperwood Forest: a forest area of the Whisky Isles. Old trees whisper; ghost-types drift at dusk."
    },
    {
      id: "tidepool",
      name: "Tidepool Beach",
      habitat: "beach",
      music: "beach-theme",
      weather: "clear",
      width: 52,
      height: 36,
      tiles: [
        "~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~",
        "~.........................==.......................~",
        "~....gg.g...g...+.........==...........g.....g..g..~",
        "~....g..g...gg............==.................g.gg..~",
        "~..g.....gg...............==.............ggg...g...~",
        "~..gg....#g.#g............==............g#.#g..g...~",
        "~....g...g.g.g............==...........gggg.....g..~",
        "~..g...g.#ggg###..........==............g#g.gg.....~",
        "~..g....g...g.#...........==.........#.g....g..g...~",
        "~...gg...gg.g.#...........==...........g.#g........~",
        "~........#....#...........==.......................~",
        "~.........................==.............+.........~",
        "~.........................==.......................~",
        "~.........................==.......................~",
        "~.........................==.......................~",
        "~.........................==.......................~",
        "~.........................==.......................~",
        "~.........................==.......................~",
        "~==================================================~",
        "~ssssssssssssssssssssssssssssssssssssssssssssssssss~",
        "~ssssssssssssssssssssssssssssssssssssssssssssssssss~",
        "~ssssssssssssssssssssssssssssssssssssssssssssssssss~",
        "~~~~~~~~~~~~~~~~~~~~~~~~~___~~~~~~~~~~~~~~~~~~~~~~~~",
        "~~~~~~~~~~~~~~~~~~~~~~~~~___~~~~~~~~~~~~~~~~~~~~~~~~",
        "~~~~~~~~~~~~~~~~~~~~~~~~~___~~~~~~~~~~~~~~~~~~~~~~~~",
        "~~~~~~~~~~~~~~~~~~~~~~~~~___~~~~~~~~~~~~~~~~~~~~~~~~",
        "~~~~~~~~~~~~~~~~~~~~~~~~~___~~~~~~~~~~~~~~~~~~~~~~~~",
        "~~~~~~~~~~~~~~~~~~~~~~~~~___~~~~~~~~~~~~~~~~~~~~~~~~",
        "~~~~~~~~~~~~~~~~~~~~~~~~~___~~~~~~~~~~~~~~~~~~~~~~~~",
        "~~~~~~~~~~~~~~~~~~~~~~~~~___~~~~~~~~~~~~~~~~~~~~~~~~",
        "~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~",
        "~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~",
        "~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~",
        "~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~",
        "~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~",
        "~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~"
      ],
      spawn: {
        x: 26,
        y: 20
      },
      buildings: [],
      warps: [
        {
          x: 50,
          y: 18,
          toMap: "glimmer-cave",
          toX: 2,
          toY: 18,
          label: "East road"
        },
        {
          x: 1,
          y: 18,
          toMap: "whisperwood",
          toX: 49,
          toY: 18,
          label: "West road"
        }
      ],
      encounters: [
        {
          species: 13,
          speciesName: "Bubblet",
          weight: 30,
          minLevel: 15,
          maxLevel: 18,
          time: "any",
          method: "grass"
        },
        {
          species: 14,
          speciesName: "Bubboon",
          weight: 28,
          minLevel: 16,
          maxLevel: 19,
          time: "day",
          method: "grass"
        },
        {
          species: 15,
          speciesName: "Bubborb",
          weight: 26,
          minLevel: 17,
          maxLevel: 20,
          time: "night",
          method: "surf"
        },
        {
          species: 16,
          speciesName: "Tidepin",
          weight: 24,
          minLevel: 18,
          maxLevel: 21,
          time: "any",
          method: "fish"
        },
        {
          species: 17,
          speciesName: "Tideclaw",
          weight: 22,
          minLevel: 15,
          maxLevel: 22,
          time: "any",
          method: "grass"
        },
        {
          species: 18,
          speciesName: "Tidewarden",
          weight: 20,
          minLevel: 16,
          maxLevel: 18,
          time: "day",
          method: "grass"
        },
        {
          species: 19,
          speciesName: "Coralbud",
          weight: 18,
          minLevel: 17,
          maxLevel: 19,
          time: "night",
          method: "surf"
        },
        {
          species: 20,
          speciesName: "Coralfern",
          weight: 16,
          minLevel: 18,
          maxLevel: 20,
          time: "any",
          method: "fish"
        },
        {
          species: 21,
          speciesName: "Coralcrown",
          weight: 14,
          minLevel: 15,
          maxLevel: 21,
          time: "any",
          method: "grass"
        },
        {
          species: 43,
          speciesName: "Galvin",
          weight: 12,
          minLevel: 16,
          maxLevel: 22,
          time: "day",
          method: "grass"
        },
        {
          species: 44,
          speciesName: "Galveel",
          weight: 10,
          minLevel: 17,
          maxLevel: 18,
          time: "night",
          method: "surf"
        },
        {
          species: 45,
          speciesName: "Galvserpent",
          weight: 8,
          minLevel: 18,
          maxLevel: 19,
          time: "any",
          method: "fish"
        },
        {
          species: 55,
          speciesName: "Sander",
          weight: 6,
          minLevel: 15,
          maxLevel: 20,
          time: "any",
          method: "grass"
        },
        {
          species: 56,
          speciesName: "Sandscale",
          weight: 4,
          minLevel: 16,
          maxLevel: 21,
          time: "day",
          method: "grass"
        }
      ],
      groundItems: [
        {
          x: 3,
          y: 3,
          item: "potion",
          hidden: true
        },
        {
          x: 10,
          y: 8,
          item: "bossball",
          hidden: false
        },
        {
          x: 17,
          y: 13,
          item: "antidote",
          hidden: true
        },
        {
          x: 24,
          y: 18,
          item: "super-potion",
          hidden: false
        },
        {
          x: 31,
          y: 23,
          item: "bossberry",
          hidden: true
        }
      ],
      encounterRate: 0.12,
      description: "Tidepool Beach: a beach area of the Whisky Isles. Tide pools hide water monsters."
    },
    {
      id: "glimmer-cave",
      name: "Glimmer Cave",
      habitat: "cave",
      music: "cave-theme",
      weather: "clear",
      width: 48,
      height: 38,
      tiles: [
        "^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^",
        "^ccccccccccccccccccccccc==ccccccccccccccccccccc^",
        "^ccccccccccccccccccccccc==ccccccccccccccccccccc^",
        "^ccccccccccccccccccccccc==ccccccccccccccccccccc^",
        "^ccccccccccccccccccccccc==ccccccccccccccccccccc^",
        "^ccccccccccccccccccccccc==ccccccccccccccccccccc^",
        "^ccccccccccccccccccccccc==ccccccccccccccccccccc^",
        "^ccccccccccccccccccccccc==ccccccccccccccccccccc^",
        "^ccccccccccccccccccccccc==ccccccccccccccccccccc^",
        "^ccccccccccccccccccccccc==ccccccccccccccccccccc^",
        "^ccccccccccccccccccccccc==ccccccccccccccccccccc^",
        "^ccccccccccccccccccccccc==ccccccccccccccccccccc^",
        "^ccccccccccccccccccccccc==ccccccccccccccccccccc^",
        "^ccccccccccccccccccccccc==ccccccccccccccccccccc^",
        "^ccccccccccccccccccccccc==ccccccccccccccccccccc^",
        "^ccccccccccccccccccccccc==ccccccccccccccccccccc^",
        "^ccccccccccccccccccccccc==ccccccccccccccccccccc^",
        "^ccccccccccccccccccccccc==ccccccccccccccccccccc^",
        "^ccccccccccccccccccccccc==ccccccccccccccccccccc^",
        "^==============================================^",
        "^==============================================^",
        "^ccccccccccccccccccccccc==ccccccccccccccccccccc^",
        "^ccccccccccccccccccccccc==ccccccccccccccccccccc^",
        "^ccccccccccccccccccccccc==ccccccccccccccccccccc^",
        "^ccccccccccccccccccccccc==ccccccccccccccccccccc^",
        "^ccccccccccccccccccccccc==ccccccccccccccccccccc^",
        "^ccccccccccccccccccccccc==ccccccccccccccccccccc^",
        "^ccccccccccccccccccccccc==ccccccccccccccccccccc^",
        "^ccccccccccccccccccccccc==ccccccccccccccccccccc^",
        "^ccccccccccccccccccccccc==ccccccccccccccccccccc^",
        "^ccccccccccccccccccccccc==ccccccccccccccccccccc^",
        "^ccccccccccccccccccccccc==ccccccccccccccccccccc^",
        "^ccccccccccccccccccccccc==ccccccccccccccccccccc^",
        "^ccccccccccccccccccccccc==ccccccccccccccccccccc^",
        "^ccccccccccccccccccccccc==ccccccccccccccccccccc^",
        "^ccccccccccccccccccccccc==ccccccccccccccccccccc^",
        "^ccccccccccccccccccccccc==ccccccccccccccccccccc^",
        "^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^"
      ],
      spawn: {
        x: 24,
        y: 21
      },
      buildings: [],
      warps: [
        {
          x: 46,
          y: 19,
          toMap: "magma-peak",
          toX: 2,
          toY: 19,
          label: "East road"
        },
        {
          x: 1,
          y: 19,
          toMap: "tidepool",
          toX: 45,
          toY: 19,
          label: "West road"
        }
      ],
      encounters: [
        {
          species: 4,
          speciesName: "Embralet",
          weight: 30,
          minLevel: 19,
          maxLevel: 22,
          time: "any",
          method: "grass"
        },
        {
          species: 5,
          speciesName: "Embraforge",
          weight: 28,
          minLevel: 20,
          maxLevel: 23,
          time: "day",
          method: "grass"
        },
        {
          species: 6,
          speciesName: "Embracoloss",
          weight: 26,
          minLevel: 21,
          maxLevel: 24,
          time: "night",
          method: "grass"
        },
        {
          species: 31,
          speciesName: "Fernshade",
          weight: 24,
          minLevel: 22,
          maxLevel: 25,
          time: "any",
          method: "grass"
        },
        {
          species: 32,
          speciesName: "Fernwisp",
          weight: 22,
          minLevel: 19,
          maxLevel: 26,
          time: "any",
          method: "grass"
        },
        {
          species: 33,
          speciesName: "Fernmother",
          weight: 20,
          minLevel: 20,
          maxLevel: 22,
          time: "day",
          method: "grass"
        },
        {
          species: 40,
          speciesName: "Amplet",
          weight: 18,
          minLevel: 21,
          maxLevel: 23,
          time: "night",
          method: "grass"
        },
        {
          species: 41,
          speciesName: "Ampere",
          weight: 16,
          minLevel: 22,
          maxLevel: 24,
          time: "any",
          method: "grass"
        },
        {
          species: 42,
          speciesName: "Amptitan",
          weight: 14,
          minLevel: 19,
          maxLevel: 25,
          time: "any",
          method: "grass"
        },
        {
          species: 46,
          speciesName: "Static",
          weight: 12,
          minLevel: 20,
          maxLevel: 26,
          time: "day",
          method: "grass"
        },
        {
          species: 47,
          speciesName: "Statix",
          weight: 10,
          minLevel: 21,
          maxLevel: 22,
          time: "night",
          method: "grass"
        },
        {
          species: 48,
          speciesName: "Statspectre",
          weight: 8,
          minLevel: 22,
          maxLevel: 23,
          time: "any",
          method: "grass"
        },
        {
          species: 49,
          speciesName: "Pebble",
          weight: 6,
          minLevel: 19,
          maxLevel: 24,
          time: "any",
          method: "grass"
        },
        {
          species: 50,
          speciesName: "Pebblin",
          weight: 4,
          minLevel: 20,
          maxLevel: 25,
          time: "day",
          method: "grass"
        }
      ],
      groundItems: [
        {
          x: 3,
          y: 3,
          item: "potion",
          hidden: true
        },
        {
          x: 10,
          y: 8,
          item: "bossball",
          hidden: false
        },
        {
          x: 17,
          y: 13,
          item: "antidote",
          hidden: true
        },
        {
          x: 24,
          y: 18,
          item: "super-potion",
          hidden: false
        },
        {
          x: 31,
          y: 23,
          item: "bossberry",
          hidden: true
        }
      ],
      encounterRate: 0.12,
      description: "Glimmer Cave: a cave area of the Whisky Isles. Crystals glimmer; rock and ghost types dwell here."
    },
    {
      id: "magma-peak",
      name: "Magma Peak Volcano",
      habitat: "volcano",
      music: "volcano-theme",
      weather: "ashfall",
      width: 48,
      height: 40,
      tiles: [
        "^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^",
        "^.......................==.....................^",
        "^.......llll............==...l.l.l.l...........^",
        "^....l.ll.l...l.........==....l..ll............^",
        "^...llllllll.ll.........==.l.l.....ll..........^",
        "^.....l.ll..llll.l...lg.==.......ll.l^.........^",
        "^...l..ll...ll....llgg..==.lg^l..^ll^l.........^",
        "^.........l........lggll==gl.^..l.^.l........^.^",
        "^.........l..l.....llgg.==llgl^l.l...^......^^.^",
        "^........l..l.....lll...==.l.......^...^^.^.^..^",
        "^...l..l.l.lll.......l.l==..g^.^^...^^..^.^^^^.^",
        "^.................l..g.g==g..^^.^^.......^^^^^.^",
        "^...lllllll.........ll..==^.....^...l..l.l.....^",
        "^.....l....l............==^^.^^.^..llll.^^^.^l.^",
        "^....l.....l............==.........l..l.ll.ll..^",
        "^.l..l.l...l............==.....l...llll.ll..l^.^",
        "^......l....l...........==.....^l.ll.l.ll^l^...^",
        "^.l.....l..^..^..^......==.^^.gl.l.gll.lll.....^",
        "^......l.^lll...^.......==.^^.^^l.lg.ll..l...l.^",
        "^.l.l.ll.^l..^..^.......==.....l.l.glggll..lll.^",
        "^==============================================^",
        "^==============================================^",
        "^...^^^g.^^.^...^...g..g==.l..ll..llglgl.l..l..^",
        "^..^.^^^.^^^^..^........==g...gg...lgl...^l.^..^",
        "^..^.^^g^^^^^........g..==.gll.ll..ll....^..l..^",
        "^..gg^^^...^........g.gg==gl.....ll.....lll^...^",
        "^.^^^.^g^...........g.gg==.glllllll....lll^.ll.^",
        "^.g^^^...^..............==.l.ll..lll...ll^l.^..^",
        "^...^.^.^^^..l.l....ll..==..lll.ll.....ll^.^^l.^",
        "^.............l..l.ll.l.==.llll..ll..l..l.l..l.^",
        "^..gg...g..............l==l....ll.......l..ll..^",
        "^....g..g......ll.l..l..==.l..llll.....l.......^",
        "^..gg.g.......l.l..lll..==^....gggg..gg.ll...l.^",
        "^.g..g.g.........ll...l^==....g........l....l..^",
        "^..g.....g....l..l.ll..^==^....ggg..g..........^",
        "^...gg...g...l.ll..l.l..==..^^^..gg............^",
        "^.g..ggg.g............^.==.^.^g.ggg..g.........^",
        "^.....................^^==^^...g..g..g.........^",
        "^.......................==.....................^",
        "^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^"
      ],
      spawn: {
        x: 24,
        y: 22
      },
      buildings: [],
      warps: [
        {
          x: 46,
          y: 20,
          toMap: "mirror-lake",
          toX: 2,
          toY: 20,
          label: "East road"
        },
        {
          x: 1,
          y: 20,
          toMap: "glimmer-cave",
          toX: 45,
          toY: 20,
          label: "West road"
        }
      ],
      encounters: [
        {
          species: 1,
          speciesName: "Cindkit",
          weight: 30,
          minLevel: 23,
          maxLevel: 26,
          time: "any",
          method: "grass"
        },
        {
          species: 2,
          speciesName: "Cindhound",
          weight: 28,
          minLevel: 24,
          maxLevel: 27,
          time: "day",
          method: "grass"
        },
        {
          species: 3,
          speciesName: "Cindmane",
          weight: 26,
          minLevel: 25,
          maxLevel: 28,
          time: "night",
          method: "grass"
        },
        {
          species: 4,
          speciesName: "Embralet",
          weight: 24,
          minLevel: 26,
          maxLevel: 29,
          time: "any",
          method: "grass"
        },
        {
          species: 5,
          speciesName: "Embraforge",
          weight: 22,
          minLevel: 23,
          maxLevel: 30,
          time: "any",
          method: "grass"
        },
        {
          species: 6,
          speciesName: "Embracoloss",
          weight: 20,
          minLevel: 24,
          maxLevel: 26,
          time: "day",
          method: "grass"
        },
        {
          species: 7,
          speciesName: "Pyrrix",
          weight: 18,
          minLevel: 25,
          maxLevel: 27,
          time: "night",
          method: "grass"
        },
        {
          species: 8,
          speciesName: "Pyrrath",
          weight: 16,
          minLevel: 26,
          maxLevel: 28,
          time: "any",
          method: "grass"
        },
        {
          species: 9,
          speciesName: "Pyrragon",
          weight: 14,
          minLevel: 23,
          maxLevel: 29,
          time: "any",
          method: "grass"
        },
        {
          species: 55,
          speciesName: "Sander",
          weight: 12,
          minLevel: 24,
          maxLevel: 30,
          time: "day",
          method: "grass"
        },
        {
          species: 56,
          speciesName: "Sandscale",
          weight: 10,
          minLevel: 25,
          maxLevel: 26,
          time: "night",
          method: "grass"
        },
        {
          species: 57,
          speciesName: "Sandwyrm",
          weight: 8,
          minLevel: 26,
          maxLevel: 27,
          time: "any",
          method: "grass"
        },
        {
          species: 67,
          speciesName: "Hollow",
          weight: 6,
          minLevel: 23,
          maxLevel: 28,
          time: "any",
          method: "grass"
        },
        {
          species: 68,
          speciesName: "Hollowin",
          weight: 4,
          minLevel: 24,
          maxLevel: 29,
          time: "day",
          method: "grass"
        }
      ],
      groundItems: [
        {
          x: 3,
          y: 3,
          item: "potion",
          hidden: true
        },
        {
          x: 10,
          y: 8,
          item: "bossball",
          hidden: false
        },
        {
          x: 17,
          y: 13,
          item: "antidote",
          hidden: true
        },
        {
          x: 24,
          y: 18,
          item: "super-potion",
          hidden: false
        },
        {
          x: 31,
          y: 23,
          item: "bossberry",
          hidden: true
        }
      ],
      encounterRate: 0.12,
      description: "Magma Peak Volcano: a volcano area of the Whisky Isles. Ash falls over magma pools."
    },
    {
      id: "mirror-lake",
      name: "Mirror Lake",
      habitat: "lake",
      music: "lake-theme",
      weather: "clear",
      width: 50,
      height: 38,
      tiles: [
        "##################################################",
        "#........................__......................#",
        "#........................__......................#",
        "#........................__......................#",
        "#..............~~~.~~~~~.__..~.~~~.~.............#",
        "#.............~.~..~.~~~~__~g..~....~............#",
        "#.............~~.+~.~..g~__~.~..~~~..............#",
        "#..............~....~~gg.__~g~~~~...~............#",
        "#..............~~~...~.~g__g.g~~.~...............#",
        "#......g...ggg~~~~.~~~~.~__~~~.~~~.~~............#",
        "#....g.g..g...~..~~.~g.~~__.g..~.~~.~............#",
        "#....gg..g....~.~.~~~g~g.__g.g~~~...~............#",
        "#.....g.g...g..~~......~~__.g~.g..~..............#",
        "#......g...g.g~~.~.~~..~.__.~.~~~~.~.............#",
        "#....g.gg.ggggg~~..~..~~~__...~~..~..............#",
        "#....gg.ggg..g...g~~~.~~.__~~~~.~.~..............#",
        "#...gggg.ggg.g~.~g~~.~.~.__~~.~~...~.............#",
        "#...ggg...ggg.~g.g~~~~.~~__.....~...~............#",
        "#.g...ggg.ggggggg..g.....__......................#",
        "#================================================#",
        "#========================__======================#",
        "#.gggg.g..gg..ggg.gggg...__.g.g.g.g.g............#",
        "#.ggg..g.ggggg...ggg..g..__gg.g.g................#",
        "#...gg.ggg.g.g.g.gg~~~...__g~~~~g~ggg............#",
        "#...........gg.g~..~g~~~~__+.~g~g.~..............#",
        "#...............g~.g.~~.~__~~~~.g................#",
        "#...........ggg.~~.g.~~~~__~.~~~~.~..............#",
        "#...........ggg..~~~~~~~~__~~...~................#",
        "#...............~~.~..~~~__.~~~.~................#",
        "#...............~~.~.....__.~.~..~..g............#",
        "#................~.~~.~~.__.~..~....gg.g.........#",
        "#..................~.~~~.__~.~~.g~~ggg.g.........#",
        "#................~.~~~~~.__~.~~g.g~g..g..g.......#",
        "#.....+.............~.~.~__.~~~~~~.ggg.g.........#",
        "#.................~~~...~__~~~~..gg...gg.g.......#",
        "#........................__.....g.g..g...........#",
        "#........................__......................#",
        "##################################################"
      ],
      spawn: {
        x: 25,
        y: 21
      },
      buildings: [],
      warps: [
        {
          x: 48,
          y: 19,
          toMap: "frost-summit",
          toX: 2,
          toY: 19,
          label: "East road"
        },
        {
          x: 1,
          y: 19,
          toMap: "magma-peak",
          toX: 47,
          toY: 19,
          label: "West road"
        }
      ],
      encounters: [
        {
          species: 13,
          speciesName: "Bubblet",
          weight: 30,
          minLevel: 27,
          maxLevel: 30,
          time: "any",
          method: "grass"
        },
        {
          species: 14,
          speciesName: "Bubboon",
          weight: 28,
          minLevel: 28,
          maxLevel: 31,
          time: "day",
          method: "grass"
        },
        {
          species: 15,
          speciesName: "Bubborb",
          weight: 26,
          minLevel: 29,
          maxLevel: 32,
          time: "night",
          method: "surf"
        },
        {
          species: 19,
          speciesName: "Coralbud",
          weight: 24,
          minLevel: 30,
          maxLevel: 33,
          time: "any",
          method: "fish"
        },
        {
          species: 20,
          speciesName: "Coralfern",
          weight: 22,
          minLevel: 27,
          maxLevel: 34,
          time: "any",
          method: "grass"
        },
        {
          species: 21,
          speciesName: "Coralcrown",
          weight: 20,
          minLevel: 28,
          maxLevel: 30,
          time: "day",
          method: "grass"
        },
        {
          species: 22,
          speciesName: "Mistie",
          weight: 18,
          minLevel: 29,
          maxLevel: 31,
          time: "night",
          method: "surf"
        },
        {
          species: 23,
          speciesName: "Mistral",
          weight: 16,
          minLevel: 30,
          maxLevel: 32,
          time: "any",
          method: "fish"
        },
        {
          species: 24,
          speciesName: "Mistveil",
          weight: 14,
          minLevel: 27,
          maxLevel: 33,
          time: "any",
          method: "grass"
        },
        {
          species: 43,
          speciesName: "Galvin",
          weight: 12,
          minLevel: 28,
          maxLevel: 34,
          time: "day",
          method: "grass"
        },
        {
          species: 44,
          speciesName: "Galveel",
          weight: 10,
          minLevel: 29,
          maxLevel: 30,
          time: "night",
          method: "surf"
        },
        {
          species: 45,
          speciesName: "Galvserpent",
          weight: 8,
          minLevel: 30,
          maxLevel: 31,
          time: "any",
          method: "fish"
        },
        {
          species: 70,
          speciesName: "Wraithlet",
          weight: 6,
          minLevel: 27,
          maxLevel: 32,
          time: "any",
          method: "grass"
        },
        {
          species: 71,
          speciesName: "Wraithlin",
          weight: 4,
          minLevel: 28,
          maxLevel: 33,
          time: "day",
          method: "grass"
        }
      ],
      groundItems: [
        {
          x: 3,
          y: 3,
          item: "potion",
          hidden: true
        },
        {
          x: 10,
          y: 8,
          item: "bossball",
          hidden: false
        },
        {
          x: 17,
          y: 13,
          item: "antidote",
          hidden: true
        },
        {
          x: 24,
          y: 18,
          item: "super-potion",
          hidden: false
        },
        {
          x: 31,
          y: 23,
          item: "bossberry",
          hidden: true
        }
      ],
      encounterRate: 0.12,
      description: "Mirror Lake: a lake area of the Whisky Isles. Mirror-still water reflects the summit."
    },
    {
      id: "frost-summit",
      name: "Frost Summit",
      habitat: "summit",
      music: "summit-theme",
      weather: "hail",
      width: 50,
      height: 40,
      tiles: [
        "^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^",
        "^......ii.ii....i....i...==.ii.i......i.i.i...ii.^",
        "^..............iii..ii.i.==.ii.....ii.i.iiii..i..^",
        "^..i..ii^i^ii...i.ii...ii==i..i.i.i...ii.i.i.i...^",
        "^i.ii^.i^..i..iii.ii..i..==.i+i....i..iiii.i.....^",
        "^ii.ii.^i^.....iiii...i..==ii.i...ii.g..i.i.i^i^.^",
        "^..^^i^^.i^^.i.igg.g...i.==i.....ii..ii.g^igi..i.^",
        "^i.i.^..ii.i.ig.igigi.ii.==iiii.ii.ii.i^ig.^i....^",
        "^i...^...^^ii..g..gii.i..==.ii.i..iiii.^.g^^ii^^i^",
        "^..i+.....^.^g.i^.^g.....==..i......ig.i..ii...i.^",
        "^i......i...iiigi...i.i.i==i.iiiiii.ii.g^^i..^.ii^",
        "^.....i.i..i^i^i^ii^.i...==.......ii.iii...^...^.^",
        "^...iii...^i^^i^^^i^.....==.ii.ii.....i..i...i...^",
        "^.ii.g...ii^g.i^i.^i..i.i==^i.i^...i.i.i..i.i....^",
        "^ii...gg..iigi.i^^.i..ii^==.^i...^^ii.ii......i..^",
        "^iii.gi..iii^iiii.i....i^==^^^....i^......i..ii.i^",
        "^.i..iiiiiiiiiii..^.i....==...ii.....ii.....i..ii^",
        "^i..ii.iiiii..^^^i.^.^.i.==.ii^..^i..^^...^^.i^^.^",
        "^ii.giii^^^gg.ii.g..i.i^.==.^i.i^i.^^ii..^ii^.^ii^",
        "^i....iiiii...g.g....^..i==^^..ii.ii.^..^ii.^.^i.^",
        "^================================================^",
        "^================================================^",
        "^ig+i.igi.iii.iii.i.i....==...i...i.^...i..^.^.i.^",
        "^...ii..i....ii.iiggiig..==..i.i.i..ii.^i^.^i....^",
        "^ii..i.i...i..i....ii....==.i...i.ii....^i^i.i.i.^",
        "^..i.i...i........i.ii..i==.i...i.iii.iiii.....^.^",
        "^ii.ii.i..i..iii...i..i..==..i...i....i.^i^..i^.i^",
        "^i..........i.i^ii.i^^i..==.i.i...iiii.^^^i^^..^.^",
        "^i.iiii.....i^^i^i..i....==....i.iiii^iii..^^....^",
        "^...i.i..i..ii.ii.ii.ii..==.g.i.i...i..iii.^..i..^",
        "^......ii...i..ii.i^g.igi==i.iii...ii^i..iiii...i^",
        "^i.ii.....i.i.i^..i.i.g.i==ii..i..i.^.^.ii..iii.i^",
        "^i.....i..i...^..^i..^..i==gg.ii...i.ii..^^...i.i^",
        "^...i.i......^^^ii.i.iig.==.g....i.iii.i..i..ii.i^",
        "^i.i..........iii...i.i.i==iii.i...i..i.i....ii..^",
        "^.i.i...ii..i.ii....gi.ii==.i.i..i.......ii....i.^",
        "^.i.i.i.....ii....i.i....==i.ii..........ii....i.^",
        "^..i....i.iii...i.i.i.ii.==.i......i...i..ii.i..i^",
        "^...i..ii.i....i.....i.i.==.i.......ii...i....ii.^",
        "^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^"
      ],
      spawn: {
        x: 25,
        y: 22
      },
      buildings: [],
      warps: [
        {
          x: 48,
          y: 20,
          toMap: "harbor",
          toX: 2,
          toY: 20,
          label: "East road"
        },
        {
          x: 1,
          y: 20,
          toMap: "mirror-lake",
          toX: 47,
          toY: 20,
          label: "West road"
        }
      ],
      encounters: [
        {
          species: 7,
          speciesName: "Pyrrix",
          weight: 30,
          minLevel: 31,
          maxLevel: 34,
          time: "any",
          method: "grass"
        },
        {
          species: 8,
          speciesName: "Pyrrath",
          weight: 28,
          minLevel: 32,
          maxLevel: 35,
          time: "day",
          method: "grass"
        },
        {
          species: 9,
          speciesName: "Pyrragon",
          weight: 26,
          minLevel: 33,
          maxLevel: 36,
          time: "night",
          method: "grass"
        },
        {
          species: 10,
          speciesName: "Flarin",
          weight: 24,
          minLevel: 34,
          maxLevel: 37,
          time: "any",
          method: "grass"
        },
        {
          species: 11,
          speciesName: "Flaret",
          weight: 22,
          minLevel: 31,
          maxLevel: 38,
          time: "any",
          method: "grass"
        },
        {
          species: 12,
          speciesName: "Flarhawk",
          weight: 20,
          minLevel: 32,
          maxLevel: 34,
          time: "day",
          method: "grass"
        },
        {
          species: 40,
          speciesName: "Amplet",
          weight: 18,
          minLevel: 33,
          maxLevel: 35,
          time: "night",
          method: "grass"
        },
        {
          species: 41,
          speciesName: "Ampere",
          weight: 16,
          minLevel: 34,
          maxLevel: 36,
          time: "any",
          method: "grass"
        },
        {
          species: 42,
          speciesName: "Amptitan",
          weight: 14,
          minLevel: 31,
          maxLevel: 37,
          time: "any",
          method: "grass"
        },
        {
          species: 52,
          speciesName: "Granit",
          weight: 12,
          minLevel: 32,
          maxLevel: 38,
          time: "day",
          method: "grass"
        },
        {
          species: 53,
          speciesName: "Granite",
          weight: 10,
          minLevel: 33,
          maxLevel: 34,
          time: "night",
          method: "grass"
        },
        {
          species: 54,
          speciesName: "Granpeak",
          weight: 8,
          minLevel: 34,
          maxLevel: 35,
          time: "any",
          method: "grass"
        },
        {
          species: 58,
          speciesName: "Crystal",
          weight: 6,
          minLevel: 31,
          maxLevel: 36,
          time: "any",
          method: "grass"
        },
        {
          species: 59,
          speciesName: "Crystalis",
          weight: 4,
          minLevel: 32,
          maxLevel: 37,
          time: "day",
          method: "grass"
        }
      ],
      groundItems: [
        {
          x: 3,
          y: 3,
          item: "potion",
          hidden: true
        },
        {
          x: 10,
          y: 8,
          item: "bossball",
          hidden: false
        },
        {
          x: 17,
          y: 13,
          item: "antidote",
          hidden: true
        },
        {
          x: 24,
          y: 18,
          item: "super-potion",
          hidden: false
        },
        {
          x: 31,
          y: 23,
          item: "bossberry",
          hidden: true
        }
      ],
      encounterRate: 0.12,
      description: "Frost Summit: a summit area of the Whisky Isles. Thin air, hail, and dragon nests."
    },
    {
      id: "harbor",
      name: "Boss Harbor",
      habitat: "harbor",
      music: "harbor-theme",
      weather: "clear",
      width: 50,
      height: 36,
      tiles: [
        "~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~",
        "~........................==......................~",
        "~........................==......................~",
        "~........................==......................~",
        "~...BBBBBBBB....BBBBBBB..==..........BBBBBBBB....~",
        "~...BBBBBBBB....BBBBBBB..==..........BBBBBBBB....~",
        "~...BBBBBBBB....BBBBBBB..==..........BBBBBBBB....~",
        "~...BBBBBBBB....BBBBBBB..==..........BBBBBBBB....~",
        "~...BBBBHBBB.*...........==.......g..BBBBSBBB....~",
        "~.....*..................==...........g..g.......~",
        "~.........**.............==..........g...........~",
        "~....*...................==.......g.g..g.g.......~",
        "~..*.*.**...**...........==....+..g....gg........~",
        "~...*..*.**..............==.......gg..g...g......~",
        "~.....*....+.............==.......g....gg........~",
        "~..**......***...........==......................~",
        "~........................==......................~",
        "~........................==...................+..~",
        "~========================__======================~",
        "~========================__======================~",
        "~........................__.........*.*.**.*.....~",
        "~..................+.....__.........****....**+..~",
        "~...........g...g........__.........*.....*...*..~",
        "~........gg.g.g..........__..........*.***.......~",
        "~...........gg...........__................*.*...~",
        "~.........ggg...g........__.........*......*.*...~",
        "~...BBBBBBBBg..g.g.......__.........*BBBBBBBB.*..~",
        "~...BBBBBBBB.g...........__..BBBBBBB.BBBBBBBB.*..~",
        "~...BBBBBBBB.....g.......__+.BBBBBBB.BBBBBBBB....~",
        "~...BBBBBBBB.............__..BBBBBBB.BBBBBBBB....~",
        "~~~~~~~~~~~~~~~~~~~~~~~~~__~~~~~~~~~~~~~~~~~~~~~~~",
        "~~~~~~~~~~~~~~~~~~~~~~~~~__~~~~~~~~~~~~~~~~~~~~~~~",
        "~~~~~~~~~~~~~~~~~~~~~~~~~__~~~~~~~~~~~~~~~~~~~~~~~",
        "~~~~~~~~~~~~~~~~~~~~~~~~~__~~~~~~~~~~~~~~~~~~~~~~~",
        "~........................__......................~",
        "~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~"
      ],
      spawn: {
        x: 25,
        y: 20
      },
      buildings: [
        {
          x: 4,
          y: 4,
          w: 8,
          h: 5,
          doorX: 8,
          doorY: 8,
          kind: "H",
          label: "Healing Center"
        },
        {
          x: 37,
          y: 4,
          w: 8,
          h: 5,
          doorX: 41,
          doorY: 8,
          kind: "S",
          label: "Boss Mart"
        },
        {
          x: 4,
          y: 26,
          w: 8,
          h: 5,
          doorX: 8,
          doorY: 30,
          kind: "G",
          label: "Gym"
        },
        {
          x: 37,
          y: 26,
          w: 8,
          h: 5,
          doorX: 41,
          doorY: 30,
          kind: "B",
          label: "Lab"
        },
        {
          x: 16,
          y: 4,
          w: 7,
          h: 4,
          doorX: 19,
          doorY: 7,
          kind: "B",
          label: "House"
        },
        {
          x: 29,
          y: 27,
          w: 7,
          h: 4,
          doorX: 32,
          doorY: 30,
          kind: "B",
          label: "House"
        }
      ],
      warps: [
        {
          x: 48,
          y: 18,
          toMap: "champion-hall",
          toX: 2,
          toY: 18,
          label: "East road"
        },
        {
          x: 1,
          y: 18,
          toMap: "frost-summit",
          toX: 47,
          toY: 18,
          label: "West road"
        }
      ],
      encounters: [
        {
          species: 16,
          speciesName: "Tidepin",
          weight: 30,
          minLevel: 35,
          maxLevel: 38,
          time: "any",
          method: "grass"
        },
        {
          species: 17,
          speciesName: "Tideclaw",
          weight: 28,
          minLevel: 36,
          maxLevel: 39,
          time: "day",
          method: "grass"
        },
        {
          species: 18,
          speciesName: "Tidewarden",
          weight: 26,
          minLevel: 37,
          maxLevel: 40,
          time: "night",
          method: "surf"
        },
        {
          species: 109,
          speciesName: "Kelpie",
          weight: 24,
          minLevel: 38,
          maxLevel: 41,
          time: "any",
          method: "fish"
        },
        {
          species: 110,
          speciesName: "Kelpion",
          weight: 22,
          minLevel: 35,
          maxLevel: 42,
          time: "any",
          method: "grass"
        },
        {
          species: 111,
          speciesName: "Kelpior",
          weight: 20,
          minLevel: 36,
          maxLevel: 38,
          time: "day",
          method: "grass"
        }
      ],
      groundItems: [
        {
          x: 3,
          y: 3,
          item: "potion",
          hidden: true
        },
        {
          x: 10,
          y: 8,
          item: "bossball",
          hidden: false
        },
        {
          x: 17,
          y: 13,
          item: "antidote",
          hidden: true
        },
        {
          x: 24,
          y: 18,
          item: "super-potion",
          hidden: false
        },
        {
          x: 31,
          y: 23,
          item: "bossberry",
          hidden: true
        }
      ],
      encounterRate: 0.12,
      description: "Boss Harbor: a harbor area of the Whisky Isles. Ships arrive from distant regions."
    },
    {
      id: "champion-hall",
      name: "Champion Hall",
      habitat: "summit",
      music: "champion-theme",
      weather: "clear",
      width: 40,
      height: 32,
      tiles: [
        "^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^",
        "^....i..ii....i..i..==..ii..iiii.i.ii.i^",
        "^.gigiiii..^^..i.iii==..i.i.i...i.i....^",
        "^i....ii...^.^...ii^==i...i........ii..^",
        "^i..gggg..g..i..^.i.==ii.i.iii.i..iii..^",
        "^.i.ggg.iig.iii^i.ii==i.i.i..i....i...i^",
        "^.i..iigi.iii^^^^^..==ii.i....i....i..i^",
        "^...ggig.+ig..^^i.^^==^i......i.i.i.i.i^",
        "^.....ii..ii^i.^^^^i==.iiii.iiii.i.i.i.^",
        "^i^iig^i^.i.ig.i^.^^==^...ii......i.i.i^",
        "^.iiiii..ggi^..^+.^^==i...i..iii.......^",
        "^.i.i^^^g..^.g..i.^^==..........i.ii..i^",
        "^..i.ii^.....i..^i^i==i..i...i..i..i.ii^",
        "^.i.....i...i...ii.^==^i.i..i..i..i....^",
        "^.iii^i.^..ii.i..i..==.i^ii^g.i.iii.i..^",
        "^..ii^^iigiii.i..i.i==i.i..i^.iggiii.i.^",
        "^======================================^",
        "^======================================^",
        "^.ii.i.ii.ii..ii^.i^==.^i^^i^.g^i^ii.i.^",
        "^..g^^^^..iii^.^ii.i==ig^g^i.iigi^iii^.^",
        "^.ii^^i^ii^ii^gi^.ig==i.ggi.ii.^^^.i.^i^",
        "^.i..i.^.i..^^iiii^i==iiiiig.i.ii.^..ii^",
        "^.i.i.^..^^..i^^^^^i==i..gi.giii^^i^i^i^",
        "^.ii...iii...iiiiii^==...ii.ii..^^i..i.^",
        "^......ii....iiii..^==i..i..i.....ii^.i^",
        "^.i+.iii.i..i.giii.i==g..i.ii.....i^.^.^",
        "^iii.....iii...ii.i.==..iii........iiii^",
        "^...i.i..i...ii..i..==.ii.ii.i.i.iiii..^",
        "^....iii.i..........==..i...i....iii...^",
        "^ii.....i.i.ii..ii+.==ii.i...i..i...ii.^",
        "^...i.i....ii.......==.i.i.....ii..i...^",
        "^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^"
      ],
      spawn: {
        x: 20,
        y: 18
      },
      buildings: [],
      warps: [
        {
          x: 38,
          y: 16,
          toMap: "bosstown",
          toX: 2,
          toY: 16,
          label: "East road"
        },
        {
          x: 1,
          y: 16,
          toMap: "harbor",
          toX: 37,
          toY: 16,
          label: "West road"
        }
      ],
      encounters: [
        {
          species: 7,
          speciesName: "Pyrrix",
          weight: 30,
          minLevel: 39,
          maxLevel: 42,
          time: "any",
          method: "grass"
        },
        {
          species: 8,
          speciesName: "Pyrrath",
          weight: 28,
          minLevel: 40,
          maxLevel: 43,
          time: "day",
          method: "grass"
        },
        {
          species: 9,
          speciesName: "Pyrragon",
          weight: 26,
          minLevel: 41,
          maxLevel: 44,
          time: "night",
          method: "grass"
        },
        {
          species: 10,
          speciesName: "Flarin",
          weight: 24,
          minLevel: 42,
          maxLevel: 45,
          time: "any",
          method: "grass"
        },
        {
          species: 11,
          speciesName: "Flaret",
          weight: 22,
          minLevel: 39,
          maxLevel: 46,
          time: "any",
          method: "grass"
        },
        {
          species: 12,
          speciesName: "Flarhawk",
          weight: 20,
          minLevel: 40,
          maxLevel: 42,
          time: "day",
          method: "grass"
        },
        {
          species: 40,
          speciesName: "Amplet",
          weight: 18,
          minLevel: 41,
          maxLevel: 43,
          time: "night",
          method: "grass"
        },
        {
          species: 41,
          speciesName: "Ampere",
          weight: 16,
          minLevel: 42,
          maxLevel: 44,
          time: "any",
          method: "grass"
        },
        {
          species: 42,
          speciesName: "Amptitan",
          weight: 14,
          minLevel: 39,
          maxLevel: 45,
          time: "any",
          method: "grass"
        },
        {
          species: 52,
          speciesName: "Granit",
          weight: 12,
          minLevel: 40,
          maxLevel: 46,
          time: "day",
          method: "grass"
        },
        {
          species: 53,
          speciesName: "Granite",
          weight: 10,
          minLevel: 41,
          maxLevel: 42,
          time: "night",
          method: "grass"
        },
        {
          species: 54,
          speciesName: "Granpeak",
          weight: 8,
          minLevel: 42,
          maxLevel: 43,
          time: "any",
          method: "grass"
        },
        {
          species: 58,
          speciesName: "Crystal",
          weight: 6,
          minLevel: 39,
          maxLevel: 44,
          time: "any",
          method: "grass"
        },
        {
          species: 59,
          speciesName: "Crystalis",
          weight: 4,
          minLevel: 40,
          maxLevel: 45,
          time: "day",
          method: "grass"
        }
      ],
      groundItems: [
        {
          x: 3,
          y: 3,
          item: "potion",
          hidden: true
        },
        {
          x: 10,
          y: 8,
          item: "bossball",
          hidden: false
        },
        {
          x: 17,
          y: 13,
          item: "antidote",
          hidden: true
        },
        {
          x: 24,
          y: 18,
          item: "super-potion",
          hidden: false
        },
        {
          x: 31,
          y: 23,
          item: "bossberry",
          hidden: true
        }
      ],
      encounterRate: 0.12,
      description: "Champion Hall: a summit area of the Whisky Isles. Thin air, hail, and dragon nests."
    }
  ];
  BC.mapById = {}; BC.MAPS.forEach(function (m) { BC.mapById[m.id] = m; });
  BC.TILE_LEGEND = { '#':'tree/wall', '.':'floor', 'g':'tall grass', '~':'water', '=':'path', 'B':'building', 'D':'door', 'H':'healing center', 'S':'shop', 'G':'gym', '^':'rock', '*':'flowers', 's':'sand', 'c':'cave floor', 'l':'lava', 'i':'ice', '_':'bridge', '+':'sign', 'o':'boulder' };

})();

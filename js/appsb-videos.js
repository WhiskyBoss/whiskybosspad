
(function(){'use strict';
/* WhiskyBossPad Videos — canvas-generated animated films & shorts, library, player, categories. */
var CATEGORIES=[
 {
  "id": "nature",
  "name": "Nature",
  "color": "#2e7d32"
 },
 {
  "id": "space",
  "name": "Space",
  "color": "#283593"
 },
 {
  "id": "art",
  "name": "Generative Art",
  "color": "#ad1457"
 },
 {
  "id": "city",
  "name": "City Life",
  "color": "#ef6c00"
 },
 {
  "id": "ocean",
  "name": "Ocean",
  "color": "#0277bd"
 },
 {
  "id": "abstract",
  "name": "Abstract",
  "color": "#6a1b9a"
 },
 {
  "id": "music",
  "name": "Music Visuals",
  "color": "#c62828"
 },
 {
  "id": "science",
  "name": "Science",
  "color": "#00695c"
 },
 {
  "id": "travel",
  "name": "Travel",
  "color": "#00838f"
 },
 {
  "id": "shorts",
  "name": "Shorts",
  "color": "#f9a825"
 }
];
var VIDEOS=[
 {
  "id": "vid-1",
  "title": "A Slow Study of Aurora Over Frozen Lakes",
  "channel": "Slow Earth Studio",
  "category": "nature",
  "scene": "particles",
  "duration": 376,
  "views": 633107,
  "likes": 51770,
  "seed": 5000,
  "palette": [
   "#0b1026",
   "#3a86ff",
   "#ffbe0b",
   "#fb5607"
  ],
  "year": 2025,
  "tags": [
   "nature",
   "particles",
   "aurora"
  ],
  "description": "A canvas-generated animated film exploring aurora over frozen lakes. Every frame is drawn live in your browser — no video file, just mathematics, colour and motion. Best watched full-screen with the lights low.",
  "chapters": [
   {
    "at": 0,
    "label": "Opening"
   },
   {
    "at": 124,
    "label": "Development"
   },
   {
    "at": 248,
    "label": "Climax"
   },
   {
    "at": 366,
    "label": "Finale"
   }
  ]
 },
 {
  "id": "vid-2",
  "title": "Field Notes: Coral Reef At Dawn",
  "channel": "Orbital Films",
  "category": "space",
  "scene": "orbits",
  "duration": 94,
  "views": 304219,
  "likes": 70259,
  "seed": 5091,
  "palette": [
   "#081c15",
   "#40916c",
   "#b7e4c7",
   "#fefae0"
  ],
  "year": 2020,
  "tags": [
   "space",
   "orbits",
   "coral"
  ],
  "description": "A canvas-generated animated film exploring coral reef at dawn. Every frame is drawn live in your browser — no video file, just mathematics, colour and motion. Best watched full-screen with the lights low.",
  "chapters": [
   {
    "at": 0,
    "label": "Opening"
   },
   {
    "at": 31,
    "label": "Development"
   },
   {
    "at": 62,
    "label": "Climax"
   },
   {
    "at": 84,
    "label": "Finale"
   }
  ]
 },
 {
  "id": "vid-3",
  "title": "One Minute of City Rain At Midnight",
  "channel": "Canvas & Code",
  "category": "art",
  "scene": "waves",
  "duration": 419,
  "views": 243665,
  "likes": 66530,
  "seed": 5182,
  "palette": [
   "#1a0533",
   "#7209b7",
   "#f72585",
   "#4cc9f0"
  ],
  "year": 2021,
  "tags": [
   "art",
   "waves",
   "city"
  ],
  "description": "A canvas-generated animated film exploring city rain at midnight. Every frame is drawn live in your browser — no video file, just mathematics, colour and motion. Best watched full-screen with the lights low.",
  "chapters": [
   {
    "at": 0,
    "label": "Opening"
   },
   {
    "at": 138,
    "label": "Development"
   },
   {
    "at": 277,
    "label": "Climax"
   },
   {
    "at": 409,
    "label": "Finale"
   }
  ]
 },
 {
  "id": "vid-4",
  "title": "The Geometry of Orbital Ballet Of Moons",
  "channel": "The Quiet Lens",
  "category": "city",
  "scene": "rain",
  "duration": 83,
  "views": 360888,
  "likes": 56858,
  "seed": 5273,
  "palette": [
   "#22223b",
   "#9a8c98",
   "#f2e9e4",
   "#c9ada7"
  ],
  "year": 2023,
  "tags": [
   "city",
   "rain",
   "orbital"
  ],
  "description": "A canvas-generated animated film exploring orbital ballet of moons. Every frame is drawn live in your browser — no video file, just mathematics, colour and motion. Best watched full-screen with the lights low.",
  "chapters": [
   {
    "at": 0,
    "label": "Opening"
   },
   {
    "at": 27,
    "label": "Development"
   },
   {
    "at": 55,
    "label": "Climax"
   },
   {
    "at": 73,
    "label": "Finale"
   }
  ]
 },
 {
  "id": "vid-5",
  "title": "Chasing Desert Dunes In Wind",
  "channel": "Prism Works",
  "category": "ocean",
  "scene": "stars",
  "duration": 116,
  "views": 1009813,
  "likes": 11909,
  "seed": 5364,
  "palette": [
   "#03045e",
   "#0077b6",
   "#90e0ef",
   "#caf0f8"
  ],
  "year": 2024,
  "tags": [
   "ocean",
   "stars",
   "desert"
  ],
  "description": "A canvas-generated animated film exploring desert dunes in wind. Every frame is drawn live in your browser — no video file, just mathematics, colour and motion. Best watched full-screen with the lights low.",
  "chapters": [
   {
    "at": 0,
    "label": "Opening"
   },
   {
    "at": 38,
    "label": "Development"
   },
   {
    "at": 77,
    "label": "Climax"
   },
   {
    "at": 106,
    "label": "Finale"
   }
  ]
 },
 {
  "id": "vid-6",
  "title": "Inside Forest Canopy After Rain",
  "channel": "Field Recorder",
  "category": "abstract",
  "scene": "city",
  "duration": 479,
  "views": 248327,
  "likes": 74135,
  "seed": 5455,
  "palette": [
   "#370617",
   "#9d0208",
   "#faa307",
   "#ffba08"
  ],
  "year": 2020,
  "tags": [
   "abstract",
   "city",
   "forest"
  ],
  "description": "A canvas-generated animated film exploring forest canopy after rain. Every frame is drawn live in your browser — no video file, just mathematics, colour and motion. Best watched full-screen with the lights low.",
  "chapters": [
   {
    "at": 0,
    "label": "Opening"
   },
   {
    "at": 158,
    "label": "Development"
   },
   {
    "at": 316,
    "label": "Climax"
   },
   {
    "at": 469,
    "label": "Finale"
   }
  ]
 },
 {
  "id": "vid-7",
  "title": "Above Neon Grid Horizon",
  "channel": "Night Sky Club",
  "category": "music",
  "scene": "mountains",
  "duration": 273,
  "views": 259868,
  "likes": 75662,
  "seed": 5546,
  "palette": [
   "#14213d",
   "#fca311",
   "#e5e5e5",
   "#ffffff"
  ],
  "year": 2024,
  "tags": [
   "music",
   "mountains",
   "neon"
  ],
  "description": "A canvas-generated animated film exploring neon grid horizon. Every frame is drawn live in your browser — no video file, just mathematics, colour and motion. Best watched full-screen with the lights low.",
  "chapters": [
   {
    "at": 0,
    "label": "Opening"
   },
   {
    "at": 90,
    "label": "Development"
   },
   {
    "at": 180,
    "label": "Climax"
   },
   {
    "at": 263,
    "label": "Finale"
   }
  ]
 },
 {
  "id": "vid-8",
  "title": "Below Paper Cranes In Flight",
  "channel": "Tidepool Media",
  "category": "science",
  "scene": "kaleidoscope",
  "duration": 451,
  "views": 208392,
  "likes": 28997,
  "seed": 5637,
  "palette": [
   "#0d1b2a",
   "#415a77",
   "#e0e1dd",
   "#778da9"
  ],
  "year": 2020,
  "tags": [
   "science",
   "kaleidoscope",
   "paper"
  ],
  "description": "A canvas-generated animated film exploring paper cranes in flight. Every frame is drawn live in your browser — no video file, just mathematics, colour and motion. Best watched full-screen with the lights low.",
  "chapters": [
   {
    "at": 0,
    "label": "Opening"
   },
   {
    "at": 149,
    "label": "Development"
   },
   {
    "at": 298,
    "label": "Climax"
   },
   {
    "at": 441,
    "label": "Finale"
   }
  ]
 },
 {
  "id": "vid-9",
  "title": "Watching Tidal Pools Close Up",
  "channel": "Generative Garden",
  "category": "travel",
  "scene": "spiral",
  "duration": 615,
  "views": 558975,
  "likes": 37979,
  "seed": 5728,
  "palette": [
   "#0b1026",
   "#3a86ff",
   "#ffbe0b",
   "#fb5607"
  ],
  "year": 2023,
  "tags": [
   "travel",
   "spiral",
   "tidal"
  ],
  "description": "A canvas-generated animated film exploring tidal pools close up. Every frame is drawn live in your browser — no video file, just mathematics, colour and motion. Best watched full-screen with the lights low.",
  "chapters": [
   {
    "at": 0,
    "label": "Opening"
   },
   {
    "at": 203,
    "label": "Development"
   },
   {
    "at": 406,
    "label": "Climax"
   },
   {
    "at": 605,
    "label": "Finale"
   }
  ]
 },
 {
  "id": "vid-10",
  "title": "Listening to Volcano Island Sunrise",
  "channel": "Micro Worlds",
  "category": "shorts",
  "scene": "aurora",
  "duration": 25,
  "views": 605449,
  "likes": 70888,
  "seed": 5819,
  "palette": [
   "#081c15",
   "#40916c",
   "#b7e4c7",
   "#fefae0"
  ],
  "year": 2020,
  "tags": [
   "shorts",
   "aurora",
   "volcano"
  ],
  "description": "A canvas-generated animated film exploring volcano island sunrise. Every frame is drawn live in your browser — no video file, just mathematics, colour and motion. Best watched full-screen with the lights low.",
  "chapters": [
   {
    "at": 0,
    "label": "Opening"
   },
   {
    "at": 8,
    "label": "Development"
   },
   {
    "at": 16,
    "label": "Climax"
   },
   {
    "at": 15,
    "label": "Finale"
   }
  ]
 },
 {
  "id": "vid-11",
  "title": "Mapping Glacier Calving Slowly",
  "channel": "Atlas Moving Pictures",
  "category": "nature",
  "scene": "fireflies",
  "duration": 629,
  "views": 1294266,
  "likes": 73454,
  "seed": 5910,
  "palette": [
   "#1a0533",
   "#7209b7",
   "#f72585",
   "#4cc9f0"
  ],
  "year": 2026,
  "tags": [
   "nature",
   "fireflies",
   "glacier"
  ],
  "description": "A canvas-generated animated film exploring glacier calving slowly. Every frame is drawn live in your browser — no video file, just mathematics, colour and motion. Best watched full-screen with the lights low.",
  "chapters": [
   {
    "at": 0,
    "label": "Opening"
   },
   {
    "at": 208,
    "label": "Development"
   },
   {
    "at": 415,
    "label": "Climax"
   },
   {
    "at": 619,
    "label": "Finale"
   }
  ]
 },
 {
  "id": "vid-12",
  "title": "Dreaming of Firefly Meadow",
  "channel": "Studio Aurora",
  "category": "space",
  "scene": "grid",
  "duration": 230,
  "views": 432646,
  "likes": 76251,
  "seed": 6001,
  "palette": [
   "#22223b",
   "#9a8c98",
   "#f2e9e4",
   "#c9ada7"
  ],
  "year": 2024,
  "tags": [
   "space",
   "grid",
   "firefly"
  ],
  "description": "A canvas-generated animated film exploring firefly meadow. Every frame is drawn live in your browser — no video file, just mathematics, colour and motion. Best watched full-screen with the lights low.",
  "chapters": [
   {
    "at": 0,
    "label": "Opening"
   },
   {
    "at": 76,
    "label": "Development"
   },
   {
    "at": 152,
    "label": "Climax"
   },
   {
    "at": 220,
    "label": "Finale"
   }
  ]
 },
 {
  "id": "vid-13",
  "title": "A Slow Study of Monsoon Clouds Building",
  "channel": "Slow Earth Studio",
  "category": "art",
  "scene": "particles",
  "duration": 699,
  "views": 788388,
  "likes": 48830,
  "seed": 6092,
  "palette": [
   "#03045e",
   "#0077b6",
   "#90e0ef",
   "#caf0f8"
  ],
  "year": 2020,
  "tags": [
   "art",
   "particles",
   "monsoon"
  ],
  "description": "A canvas-generated animated film exploring monsoon clouds building. Every frame is drawn live in your browser — no video file, just mathematics, colour and motion. Best watched full-screen with the lights low.",
  "chapters": [
   {
    "at": 0,
    "label": "Opening"
   },
   {
    "at": 231,
    "label": "Development"
   },
   {
    "at": 461,
    "label": "Climax"
   },
   {
    "at": 689,
    "label": "Finale"
   }
  ]
 },
 {
  "id": "vid-14",
  "title": "Field Notes: Harbour Fog Rolling In",
  "channel": "Orbital Films",
  "category": "city",
  "scene": "orbits",
  "duration": 605,
  "views": 263756,
  "likes": 73992,
  "seed": 6183,
  "palette": [
   "#370617",
   "#9d0208",
   "#faa307",
   "#ffba08"
  ],
  "year": 2020,
  "tags": [
   "city",
   "orbits",
   "harbour"
  ],
  "description": "A canvas-generated animated film exploring harbour fog rolling in. Every frame is drawn live in your browser — no video file, just mathematics, colour and motion. Best watched full-screen with the lights low.",
  "chapters": [
   {
    "at": 0,
    "label": "Opening"
   },
   {
    "at": 200,
    "label": "Development"
   },
   {
    "at": 399,
    "label": "Climax"
   },
   {
    "at": 595,
    "label": "Finale"
   }
  ]
 },
 {
  "id": "vid-15",
  "title": "One Minute of Snowfall In Pine Forest",
  "channel": "Canvas & Code",
  "category": "ocean",
  "scene": "waves",
  "duration": 678,
  "views": 864253,
  "likes": 65086,
  "seed": 6274,
  "palette": [
   "#14213d",
   "#fca311",
   "#e5e5e5",
   "#ffffff"
  ],
  "year": 2025,
  "tags": [
   "ocean",
   "waves",
   "snowfall"
  ],
  "description": "A canvas-generated animated film exploring snowfall in pine forest. Every frame is drawn live in your browser — no video file, just mathematics, colour and motion. Best watched full-screen with the lights low.",
  "chapters": [
   {
    "at": 0,
    "label": "Opening"
   },
   {
    "at": 224,
    "label": "Development"
   },
   {
    "at": 447,
    "label": "Climax"
   },
   {
    "at": 668,
    "label": "Finale"
   }
  ]
 },
 {
  "id": "vid-16",
  "title": "The Geometry of River Delta From Above",
  "channel": "The Quiet Lens",
  "category": "abstract",
  "scene": "rain",
  "duration": 589,
  "views": 1793852,
  "likes": 41195,
  "seed": 6365,
  "palette": [
   "#0d1b2a",
   "#415a77",
   "#e0e1dd",
   "#778da9"
  ],
  "year": 2023,
  "tags": [
   "abstract",
   "rain",
   "river"
  ],
  "description": "A canvas-generated animated film exploring river delta from above. Every frame is drawn live in your browser — no video file, just mathematics, colour and motion. Best watched full-screen with the lights low.",
  "chapters": [
   {
    "at": 0,
    "label": "Opening"
   },
   {
    "at": 194,
    "label": "Development"
   },
   {
    "at": 389,
    "label": "Climax"
   },
   {
    "at": 579,
    "label": "Finale"
   }
  ]
 },
 {
  "id": "vid-17",
  "title": "Chasing Canyon Shadows Moving",
  "channel": "Prism Works",
  "category": "music",
  "scene": "stars",
  "duration": 644,
  "views": 1901193,
  "likes": 47413,
  "seed": 6456,
  "palette": [
   "#0b1026",
   "#3a86ff",
   "#ffbe0b",
   "#fb5607"
  ],
  "year": 2022,
  "tags": [
   "music",
   "stars",
   "canyon"
  ],
  "description": "A canvas-generated animated film exploring canyon shadows moving. Every frame is drawn live in your browser — no video file, just mathematics, colour and motion. Best watched full-screen with the lights low.",
  "chapters": [
   {
    "at": 0,
    "label": "Opening"
   },
   {
    "at": 213,
    "label": "Development"
   },
   {
    "at": 425,
    "label": "Climax"
   },
   {
    "at": 634,
    "label": "Finale"
   }
  ]
 },
 {
  "id": "vid-18",
  "title": "Inside Star Trails Over Observatory",
  "channel": "Field Recorder",
  "category": "science",
  "scene": "city",
  "duration": 299,
  "views": 754396,
  "likes": 32014,
  "seed": 6547,
  "palette": [
   "#081c15",
   "#40916c",
   "#b7e4c7",
   "#fefae0"
  ],
  "year": 2020,
  "tags": [
   "science",
   "city",
   "star"
  ],
  "description": "A canvas-generated animated film exploring star trails over observatory. Every frame is drawn live in your browser — no video file, just mathematics, colour and motion. Best watched full-screen with the lights low.",
  "chapters": [
   {
    "at": 0,
    "label": "Opening"
   },
   {
    "at": 99,
    "label": "Development"
   },
   {
    "at": 197,
    "label": "Climax"
   },
   {
    "at": 289,
    "label": "Finale"
   }
  ]
 },
 {
  "id": "vid-19",
  "title": "Above Bioluminescent Bay",
  "channel": "Night Sky Club",
  "category": "travel",
  "scene": "mountains",
  "duration": 633,
  "views": 1259736,
  "likes": 68858,
  "seed": 6638,
  "palette": [
   "#1a0533",
   "#7209b7",
   "#f72585",
   "#4cc9f0"
  ],
  "year": 2023,
  "tags": [
   "travel",
   "mountains",
   "bioluminescent"
  ],
  "description": "A canvas-generated animated film exploring bioluminescent bay. Every frame is drawn live in your browser — no video file, just mathematics, colour and motion. Best watched full-screen with the lights low.",
  "chapters": [
   {
    "at": 0,
    "label": "Opening"
   },
   {
    "at": 209,
    "label": "Development"
   },
   {
    "at": 418,
    "label": "Climax"
   },
   {
    "at": 623,
    "label": "Finale"
   }
  ]
 },
 {
  "id": "vid-20",
  "title": "Below Autumn Leaves Spiralling",
  "channel": "Tidepool Media",
  "category": "shorts",
  "scene": "kaleidoscope",
  "duration": 25,
  "views": 1441041,
  "likes": 58849,
  "seed": 6729,
  "palette": [
   "#22223b",
   "#9a8c98",
   "#f2e9e4",
   "#c9ada7"
  ],
  "year": 2022,
  "tags": [
   "shorts",
   "kaleidoscope",
   "autumn"
  ],
  "description": "A canvas-generated animated film exploring autumn leaves spiralling. Every frame is drawn live in your browser — no video file, just mathematics, colour and motion. Best watched full-screen with the lights low.",
  "chapters": [
   {
    "at": 0,
    "label": "Opening"
   },
   {
    "at": 8,
    "label": "Development"
   },
   {
    "at": 16,
    "label": "Climax"
   },
   {
    "at": 15,
    "label": "Finale"
   }
  ]
 },
 {
  "id": "vid-21",
  "title": "Watching Ice Crystals Growing",
  "channel": "Generative Garden",
  "category": "nature",
  "scene": "spiral",
  "duration": 668,
  "views": 307426,
  "likes": 15495,
  "seed": 6820,
  "palette": [
   "#03045e",
   "#0077b6",
   "#90e0ef",
   "#caf0f8"
  ],
  "year": 2024,
  "tags": [
   "nature",
   "spiral",
   "ice"
  ],
  "description": "A canvas-generated animated film exploring ice crystals growing. Every frame is drawn live in your browser — no video file, just mathematics, colour and motion. Best watched full-screen with the lights low.",
  "chapters": [
   {
    "at": 0,
    "label": "Opening"
   },
   {
    "at": 220,
    "label": "Development"
   },
   {
    "at": 441,
    "label": "Climax"
   },
   {
    "at": 658,
    "label": "Finale"
   }
  ]
 },
 {
  "id": "vid-22",
  "title": "Listening to Plasma Arcs Dancing",
  "channel": "Micro Worlds",
  "category": "space",
  "scene": "aurora",
  "duration": 473,
  "views": 692301,
  "likes": 44853,
  "seed": 6911,
  "palette": [
   "#370617",
   "#9d0208",
   "#faa307",
   "#ffba08"
  ],
  "year": 2021,
  "tags": [
   "space",
   "aurora",
   "plasma"
  ],
  "description": "A canvas-generated animated film exploring plasma arcs dancing. Every frame is drawn live in your browser — no video file, just mathematics, colour and motion. Best watched full-screen with the lights low.",
  "chapters": [
   {
    "at": 0,
    "label": "Opening"
   },
   {
    "at": 156,
    "label": "Development"
   },
   {
    "at": 312,
    "label": "Climax"
   },
   {
    "at": 463,
    "label": "Finale"
   }
  ]
 },
 {
  "id": "vid-23",
  "title": "Mapping Pendulum Wave Patterns",
  "channel": "Atlas Moving Pictures",
  "category": "art",
  "scene": "fireflies",
  "duration": 545,
  "views": 1769131,
  "likes": 5158,
  "seed": 7002,
  "palette": [
   "#14213d",
   "#fca311",
   "#e5e5e5",
   "#ffffff"
  ],
  "year": 2025,
  "tags": [
   "art",
   "fireflies",
   "pendulum"
  ],
  "description": "A canvas-generated animated film exploring pendulum wave patterns. Every frame is drawn live in your browser — no video file, just mathematics, colour and motion. Best watched full-screen with the lights low.",
  "chapters": [
   {
    "at": 0,
    "label": "Opening"
   },
   {
    "at": 180,
    "label": "Development"
   },
   {
    "at": 360,
    "label": "Climax"
   },
   {
    "at": 535,
    "label": "Finale"
   }
  ]
 },
 {
  "id": "vid-24",
  "title": "Dreaming of Soap Film Colours",
  "channel": "Studio Aurora",
  "category": "city",
  "scene": "grid",
  "duration": 124,
  "views": 2341139,
  "likes": 75127,
  "seed": 7093,
  "palette": [
   "#0d1b2a",
   "#415a77",
   "#e0e1dd",
   "#778da9"
  ],
  "year": 2026,
  "tags": [
   "city",
   "grid",
   "soap"
  ],
  "description": "A canvas-generated animated film exploring soap film colours. Every frame is drawn live in your browser — no video file, just mathematics, colour and motion. Best watched full-screen with the lights low.",
  "chapters": [
   {
    "at": 0,
    "label": "Opening"
   },
   {
    "at": 41,
    "label": "Development"
   },
   {
    "at": 82,
    "label": "Climax"
   },
   {
    "at": 114,
    "label": "Finale"
   }
  ]
 },
 {
  "id": "vid-25",
  "title": "A Slow Study of Ink In Water Clouds",
  "channel": "Slow Earth Studio",
  "category": "ocean",
  "scene": "particles",
  "duration": 366,
  "views": 1426976,
  "likes": 45918,
  "seed": 7184,
  "palette": [
   "#0b1026",
   "#3a86ff",
   "#ffbe0b",
   "#fb5607"
  ],
  "year": 2024,
  "tags": [
   "ocean",
   "particles",
   "ink"
  ],
  "description": "A canvas-generated animated film exploring ink in water clouds. Every frame is drawn live in your browser — no video file, just mathematics, colour and motion. Best watched full-screen with the lights low.",
  "chapters": [
   {
    "at": 0,
    "label": "Opening"
   },
   {
    "at": 121,
    "label": "Development"
   },
   {
    "at": 242,
    "label": "Climax"
   },
   {
    "at": 356,
    "label": "Finale"
   }
  ]
 },
 {
  "id": "vid-26",
  "title": "Field Notes: Smoke Ribbon Choreography",
  "channel": "Orbital Films",
  "category": "abstract",
  "scene": "orbits",
  "duration": 553,
  "views": 1913863,
  "likes": 9032,
  "seed": 7275,
  "palette": [
   "#081c15",
   "#40916c",
   "#b7e4c7",
   "#fefae0"
  ],
  "year": 2026,
  "tags": [
   "abstract",
   "orbits",
   "smoke"
  ],
  "description": "A canvas-generated animated film exploring smoke ribbon choreography. Every frame is drawn live in your browser — no video file, just mathematics, colour and motion. Best watched full-screen with the lights low.",
  "chapters": [
   {
    "at": 0,
    "label": "Opening"
   },
   {
    "at": 182,
    "label": "Development"
   },
   {
    "at": 365,
    "label": "Climax"
   },
   {
    "at": 543,
    "label": "Finale"
   }
  ]
 },
 {
  "id": "vid-27",
  "title": "One Minute of Light Through Stained Glass",
  "channel": "Canvas & Code",
  "category": "music",
  "scene": "waves",
  "duration": 140,
  "views": 1132607,
  "likes": 62161,
  "seed": 7366,
  "palette": [
   "#1a0533",
   "#7209b7",
   "#f72585",
   "#4cc9f0"
  ],
  "year": 2025,
  "tags": [
   "music",
   "waves",
   "light"
  ],
  "description": "A canvas-generated animated film exploring light through stained glass. Every frame is drawn live in your browser — no video file, just mathematics, colour and motion. Best watched full-screen with the lights low.",
  "chapters": [
   {
    "at": 0,
    "label": "Opening"
   },
   {
    "at": 46,
    "label": "Development"
   },
   {
    "at": 92,
    "label": "Climax"
   },
   {
    "at": 130,
    "label": "Finale"
   }
  ]
 },
 {
  "id": "vid-28",
  "title": "The Geometry of Prism Rainbows Shifting",
  "channel": "The Quiet Lens",
  "category": "science",
  "scene": "rain",
  "duration": 111,
  "views": 254866,
  "likes": 40600,
  "seed": 7457,
  "palette": [
   "#22223b",
   "#9a8c98",
   "#f2e9e4",
   "#c9ada7"
  ],
  "year": 2025,
  "tags": [
   "science",
   "rain",
   "prism"
  ],
  "description": "A canvas-generated animated film exploring prism rainbows shifting. Every frame is drawn live in your browser — no video file, just mathematics, colour and motion. Best watched full-screen with the lights low.",
  "chapters": [
   {
    "at": 0,
    "label": "Opening"
   },
   {
    "at": 37,
    "label": "Development"
   },
   {
    "at": 73,
    "label": "Climax"
   },
   {
    "at": 101,
    "label": "Finale"
   }
  ]
 },
 {
  "id": "vid-29",
  "title": "Chasing Magnetic Field Lines",
  "channel": "Prism Works",
  "category": "travel",
  "scene": "stars",
  "duration": 636,
  "views": 1869552,
  "likes": 37322,
  "seed": 7548,
  "palette": [
   "#03045e",
   "#0077b6",
   "#90e0ef",
   "#caf0f8"
  ],
  "year": 2025,
  "tags": [
   "travel",
   "stars",
   "magnetic"
  ],
  "description": "A canvas-generated animated film exploring magnetic field lines. Every frame is drawn live in your browser — no video file, just mathematics, colour and motion. Best watched full-screen with the lights low.",
  "chapters": [
   {
    "at": 0,
    "label": "Opening"
   },
   {
    "at": 210,
    "label": "Development"
   },
   {
    "at": 420,
    "label": "Climax"
   },
   {
    "at": 626,
    "label": "Finale"
   }
  ]
 },
 {
  "id": "vid-30",
  "title": "Inside Sound Waves In Sand",
  "channel": "Field Recorder",
  "category": "shorts",
  "scene": "city",
  "duration": 25,
  "views": 1618526,
  "likes": 87661,
  "seed": 7639,
  "palette": [
   "#370617",
   "#9d0208",
   "#faa307",
   "#ffba08"
  ],
  "year": 2022,
  "tags": [
   "shorts",
   "city",
   "sound"
  ],
  "description": "A canvas-generated animated film exploring sound waves in sand. Every frame is drawn live in your browser — no video file, just mathematics, colour and motion. Best watched full-screen with the lights low.",
  "chapters": [
   {
    "at": 0,
    "label": "Opening"
   },
   {
    "at": 8,
    "label": "Development"
   },
   {
    "at": 16,
    "label": "Climax"
   },
   {
    "at": 15,
    "label": "Finale"
   }
  ]
 },
 {
  "id": "vid-31",
  "title": "Above Fractal Coastline Zoom",
  "channel": "Night Sky Club",
  "category": "nature",
  "scene": "mountains",
  "duration": 68,
  "views": 1936890,
  "likes": 46611,
  "seed": 7730,
  "palette": [
   "#14213d",
   "#fca311",
   "#e5e5e5",
   "#ffffff"
  ],
  "year": 2021,
  "tags": [
   "nature",
   "mountains",
   "fractal"
  ],
  "description": "A canvas-generated animated film exploring fractal coastline zoom. Every frame is drawn live in your browser — no video file, just mathematics, colour and motion. Best watched full-screen with the lights low.",
  "chapters": [
   {
    "at": 0,
    "label": "Opening"
   },
   {
    "at": 22,
    "label": "Development"
   },
   {
    "at": 45,
    "label": "Climax"
   },
   {
    "at": 58,
    "label": "Finale"
   }
  ]
 },
 {
  "id": "vid-32",
  "title": "Below Cellular Automata Bloom",
  "channel": "Tidepool Media",
  "category": "space",
  "scene": "kaleidoscope",
  "duration": 670,
  "views": 491535,
  "likes": 64729,
  "seed": 7821,
  "palette": [
   "#0d1b2a",
   "#415a77",
   "#e0e1dd",
   "#778da9"
  ],
  "year": 2020,
  "tags": [
   "space",
   "kaleidoscope",
   "cellular"
  ],
  "description": "A canvas-generated animated film exploring cellular automata bloom. Every frame is drawn live in your browser — no video file, just mathematics, colour and motion. Best watched full-screen with the lights low.",
  "chapters": [
   {
    "at": 0,
    "label": "Opening"
   },
   {
    "at": 221,
    "label": "Development"
   },
   {
    "at": 442,
    "label": "Climax"
   },
   {
    "at": 660,
    "label": "Finale"
   }
  ]
 },
 {
  "id": "vid-33",
  "title": "Watching Gravity Well Simulation",
  "channel": "Generative Garden",
  "category": "art",
  "scene": "spiral",
  "duration": 268,
  "views": 1205976,
  "likes": 16972,
  "seed": 7912,
  "palette": [
   "#0b1026",
   "#3a86ff",
   "#ffbe0b",
   "#fb5607"
  ],
  "year": 2025,
  "tags": [
   "art",
   "spiral",
   "gravity"
  ],
  "description": "A canvas-generated animated film exploring gravity well simulation. Every frame is drawn live in your browser — no video file, just mathematics, colour and motion. Best watched full-screen with the lights low.",
  "chapters": [
   {
    "at": 0,
    "label": "Opening"
   },
   {
    "at": 88,
    "label": "Development"
   },
   {
    "at": 177,
    "label": "Climax"
   },
   {
    "at": 258,
    "label": "Finale"
   }
  ]
 },
 {
  "id": "vid-34",
  "title": "Listening to Double Pendulum Chaos",
  "channel": "Micro Worlds",
  "category": "city",
  "scene": "aurora",
  "duration": 298,
  "views": 1669303,
  "likes": 51262,
  "seed": 8003,
  "palette": [
   "#081c15",
   "#40916c",
   "#b7e4c7",
   "#fefae0"
  ],
  "year": 2026,
  "tags": [
   "city",
   "aurora",
   "double"
  ],
  "description": "A canvas-generated animated film exploring double pendulum chaos. Every frame is drawn live in your browser — no video file, just mathematics, colour and motion. Best watched full-screen with the lights low.",
  "chapters": [
   {
    "at": 0,
    "label": "Opening"
   },
   {
    "at": 98,
    "label": "Development"
   },
   {
    "at": 197,
    "label": "Climax"
   },
   {
    "at": 288,
    "label": "Finale"
   }
  ]
 },
 {
  "id": "vid-35",
  "title": "Mapping Wave Interference Tank",
  "channel": "Atlas Moving Pictures",
  "category": "ocean",
  "scene": "fireflies",
  "duration": 553,
  "views": 338382,
  "likes": 21825,
  "seed": 8094,
  "palette": [
   "#1a0533",
   "#7209b7",
   "#f72585",
   "#4cc9f0"
  ],
  "year": 2023,
  "tags": [
   "ocean",
   "fireflies",
   "wave"
  ],
  "description": "A canvas-generated animated film exploring wave interference tank. Every frame is drawn live in your browser — no video file, just mathematics, colour and motion. Best watched full-screen with the lights low.",
  "chapters": [
   {
    "at": 0,
    "label": "Opening"
   },
   {
    "at": 182,
    "label": "Development"
   },
   {
    "at": 365,
    "label": "Climax"
   },
   {
    "at": 543,
    "label": "Finale"
   }
  ]
 },
 {
  "id": "vid-36",
  "title": "Dreaming of Laser Diffraction Art",
  "channel": "Studio Aurora",
  "category": "abstract",
  "scene": "grid",
  "duration": 456,
  "views": 2304918,
  "likes": 36436,
  "seed": 8185,
  "palette": [
   "#22223b",
   "#9a8c98",
   "#f2e9e4",
   "#c9ada7"
  ],
  "year": 2021,
  "tags": [
   "abstract",
   "grid",
   "laser"
  ],
  "description": "A canvas-generated animated film exploring laser diffraction art. Every frame is drawn live in your browser — no video file, just mathematics, colour and motion. Best watched full-screen with the lights low.",
  "chapters": [
   {
    "at": 0,
    "label": "Opening"
   },
   {
    "at": 150,
    "label": "Development"
   },
   {
    "at": 301,
    "label": "Climax"
   },
   {
    "at": 446,
    "label": "Finale"
   }
  ]
 },
 {
  "id": "vid-37",
  "title": "A Slow Study of Ferrofluid Spikes",
  "channel": "Slow Earth Studio",
  "category": "music",
  "scene": "particles",
  "duration": 485,
  "views": 2308188,
  "likes": 36513,
  "seed": 8276,
  "palette": [
   "#03045e",
   "#0077b6",
   "#90e0ef",
   "#caf0f8"
  ],
  "year": 2025,
  "tags": [
   "music",
   "particles",
   "ferrofluid"
  ],
  "description": "A canvas-generated animated film exploring ferrofluid spikes. Every frame is drawn live in your browser — no video file, just mathematics, colour and motion. Best watched full-screen with the lights low.",
  "chapters": [
   {
    "at": 0,
    "label": "Opening"
   },
   {
    "at": 160,
    "label": "Development"
   },
   {
    "at": 320,
    "label": "Climax"
   },
   {
    "at": 475,
    "label": "Finale"
   }
  ]
 },
 {
  "id": "vid-38",
  "title": "Field Notes: Dry Ice Waterfall",
  "channel": "Orbital Films",
  "category": "science",
  "scene": "orbits",
  "duration": 470,
  "views": 1505195,
  "likes": 89505,
  "seed": 8367,
  "palette": [
   "#370617",
   "#9d0208",
   "#faa307",
   "#ffba08"
  ],
  "year": 2023,
  "tags": [
   "science",
   "orbits",
   "dry"
  ],
  "description": "A canvas-generated animated film exploring dry ice waterfall. Every frame is drawn live in your browser — no video file, just mathematics, colour and motion. Best watched full-screen with the lights low.",
  "chapters": [
   {
    "at": 0,
    "label": "Opening"
   },
   {
    "at": 155,
    "label": "Development"
   },
   {
    "at": 310,
    "label": "Climax"
   },
   {
    "at": 460,
    "label": "Finale"
   }
  ]
 },
 {
  "id": "vid-39",
  "title": "One Minute of Bubble Cluster Physics",
  "channel": "Canvas & Code",
  "category": "travel",
  "scene": "waves",
  "duration": 281,
  "views": 633408,
  "likes": 10896,
  "seed": 8458,
  "palette": [
   "#14213d",
   "#fca311",
   "#e5e5e5",
   "#ffffff"
  ],
  "year": 2021,
  "tags": [
   "travel",
   "waves",
   "bubble"
  ],
  "description": "A canvas-generated animated film exploring bubble cluster physics. Every frame is drawn live in your browser — no video file, just mathematics, colour and motion. Best watched full-screen with the lights low.",
  "chapters": [
   {
    "at": 0,
    "label": "Opening"
   },
   {
    "at": 93,
    "label": "Development"
   },
   {
    "at": 185,
    "label": "Climax"
   },
   {
    "at": 271,
    "label": "Finale"
   }
  ]
 },
 {
  "id": "vid-40",
  "title": "The Geometry of Kinetic Sculpture Garden",
  "channel": "The Quiet Lens",
  "category": "shorts",
  "scene": "rain",
  "duration": 25,
  "views": 634991,
  "likes": 30423,
  "seed": 8549,
  "palette": [
   "#0d1b2a",
   "#415a77",
   "#e0e1dd",
   "#778da9"
  ],
  "year": 2025,
  "tags": [
   "shorts",
   "rain",
   "kinetic"
  ],
  "description": "A canvas-generated animated film exploring kinetic sculpture garden. Every frame is drawn live in your browser — no video file, just mathematics, colour and motion. Best watched full-screen with the lights low.",
  "chapters": [
   {
    "at": 0,
    "label": "Opening"
   },
   {
    "at": 8,
    "label": "Development"
   },
   {
    "at": 16,
    "label": "Climax"
   },
   {
    "at": 15,
    "label": "Finale"
   }
  ]
 },
 {
  "id": "vid-41",
  "title": "Chasing Aurora Over Frozen Lakes",
  "channel": "Prism Works",
  "category": "nature",
  "scene": "stars",
  "duration": 283,
  "views": 50996,
  "likes": 63585,
  "seed": 8640,
  "palette": [
   "#0b1026",
   "#3a86ff",
   "#ffbe0b",
   "#fb5607"
  ],
  "year": 2026,
  "tags": [
   "nature",
   "stars",
   "aurora"
  ],
  "description": "A canvas-generated animated film exploring aurora over frozen lakes. Every frame is drawn live in your browser — no video file, just mathematics, colour and motion. Best watched full-screen with the lights low.",
  "chapters": [
   {
    "at": 0,
    "label": "Opening"
   },
   {
    "at": 93,
    "label": "Development"
   },
   {
    "at": 187,
    "label": "Climax"
   },
   {
    "at": 273,
    "label": "Finale"
   }
  ]
 },
 {
  "id": "vid-42",
  "title": "Inside Coral Reef At Dawn",
  "channel": "Field Recorder",
  "category": "space",
  "scene": "city",
  "duration": 648,
  "views": 765201,
  "likes": 34458,
  "seed": 8731,
  "palette": [
   "#081c15",
   "#40916c",
   "#b7e4c7",
   "#fefae0"
  ],
  "year": 2022,
  "tags": [
   "space",
   "city",
   "coral"
  ],
  "description": "A canvas-generated animated film exploring coral reef at dawn. Every frame is drawn live in your browser — no video file, just mathematics, colour and motion. Best watched full-screen with the lights low.",
  "chapters": [
   {
    "at": 0,
    "label": "Opening"
   },
   {
    "at": 214,
    "label": "Development"
   },
   {
    "at": 428,
    "label": "Climax"
   },
   {
    "at": 638,
    "label": "Finale"
   }
  ]
 },
 {
  "id": "vid-43",
  "title": "Above City Rain At Midnight",
  "channel": "Night Sky Club",
  "category": "art",
  "scene": "mountains",
  "duration": 49,
  "views": 611411,
  "likes": 54932,
  "seed": 8822,
  "palette": [
   "#1a0533",
   "#7209b7",
   "#f72585",
   "#4cc9f0"
  ],
  "year": 2024,
  "tags": [
   "art",
   "mountains",
   "city"
  ],
  "description": "A canvas-generated animated film exploring city rain at midnight. Every frame is drawn live in your browser — no video file, just mathematics, colour and motion. Best watched full-screen with the lights low.",
  "chapters": [
   {
    "at": 0,
    "label": "Opening"
   },
   {
    "at": 16,
    "label": "Development"
   },
   {
    "at": 32,
    "label": "Climax"
   },
   {
    "at": 39,
    "label": "Finale"
   }
  ]
 },
 {
  "id": "vid-44",
  "title": "Below Orbital Ballet Of Moons",
  "channel": "Tidepool Media",
  "category": "city",
  "scene": "kaleidoscope",
  "duration": 423,
  "views": 2375807,
  "likes": 41781,
  "seed": 8913,
  "palette": [
   "#22223b",
   "#9a8c98",
   "#f2e9e4",
   "#c9ada7"
  ],
  "year": 2021,
  "tags": [
   "city",
   "kaleidoscope",
   "orbital"
  ],
  "description": "A canvas-generated animated film exploring orbital ballet of moons. Every frame is drawn live in your browser — no video file, just mathematics, colour and motion. Best watched full-screen with the lights low.",
  "chapters": [
   {
    "at": 0,
    "label": "Opening"
   },
   {
    "at": 140,
    "label": "Development"
   },
   {
    "at": 279,
    "label": "Climax"
   },
   {
    "at": 413,
    "label": "Finale"
   }
  ]
 },
 {
  "id": "vid-45",
  "title": "Watching Desert Dunes In Wind",
  "channel": "Generative Garden",
  "category": "ocean",
  "scene": "spiral",
  "duration": 572,
  "views": 226862,
  "likes": 59873,
  "seed": 9004,
  "palette": [
   "#03045e",
   "#0077b6",
   "#90e0ef",
   "#caf0f8"
  ],
  "year": 2026,
  "tags": [
   "ocean",
   "spiral",
   "desert"
  ],
  "description": "A canvas-generated animated film exploring desert dunes in wind. Every frame is drawn live in your browser — no video file, just mathematics, colour and motion. Best watched full-screen with the lights low.",
  "chapters": [
   {
    "at": 0,
    "label": "Opening"
   },
   {
    "at": 189,
    "label": "Development"
   },
   {
    "at": 378,
    "label": "Climax"
   },
   {
    "at": 562,
    "label": "Finale"
   }
  ]
 },
 {
  "id": "vid-46",
  "title": "Listening to Forest Canopy After Rain",
  "channel": "Micro Worlds",
  "category": "abstract",
  "scene": "aurora",
  "duration": 617,
  "views": 1646156,
  "likes": 52195,
  "seed": 9095,
  "palette": [
   "#370617",
   "#9d0208",
   "#faa307",
   "#ffba08"
  ],
  "year": 2023,
  "tags": [
   "abstract",
   "aurora",
   "forest"
  ],
  "description": "A canvas-generated animated film exploring forest canopy after rain. Every frame is drawn live in your browser — no video file, just mathematics, colour and motion. Best watched full-screen with the lights low.",
  "chapters": [
   {
    "at": 0,
    "label": "Opening"
   },
   {
    "at": 204,
    "label": "Development"
   },
   {
    "at": 407,
    "label": "Climax"
   },
   {
    "at": 607,
    "label": "Finale"
   }
  ]
 },
 {
  "id": "vid-47",
  "title": "Mapping Neon Grid Horizon",
  "channel": "Atlas Moving Pictures",
  "category": "music",
  "scene": "fireflies",
  "duration": 448,
  "views": 434666,
  "likes": 63134,
  "seed": 9186,
  "palette": [
   "#14213d",
   "#fca311",
   "#e5e5e5",
   "#ffffff"
  ],
  "year": 2025,
  "tags": [
   "music",
   "fireflies",
   "neon"
  ],
  "description": "A canvas-generated animated film exploring neon grid horizon. Every frame is drawn live in your browser — no video file, just mathematics, colour and motion. Best watched full-screen with the lights low.",
  "chapters": [
   {
    "at": 0,
    "label": "Opening"
   },
   {
    "at": 148,
    "label": "Development"
   },
   {
    "at": 296,
    "label": "Climax"
   },
   {
    "at": 438,
    "label": "Finale"
   }
  ]
 },
 {
  "id": "vid-48",
  "title": "Dreaming of Paper Cranes In Flight",
  "channel": "Studio Aurora",
  "category": "science",
  "scene": "grid",
  "duration": 455,
  "views": 261486,
  "likes": 25003,
  "seed": 9277,
  "palette": [
   "#0d1b2a",
   "#415a77",
   "#e0e1dd",
   "#778da9"
  ],
  "year": 2020,
  "tags": [
   "science",
   "grid",
   "paper"
  ],
  "description": "A canvas-generated animated film exploring paper cranes in flight. Every frame is drawn live in your browser — no video file, just mathematics, colour and motion. Best watched full-screen with the lights low.",
  "chapters": [
   {
    "at": 0,
    "label": "Opening"
   },
   {
    "at": 150,
    "label": "Development"
   },
   {
    "at": 300,
    "label": "Climax"
   },
   {
    "at": 445,
    "label": "Finale"
   }
  ]
 },
 {
  "id": "vid-49",
  "title": "A Slow Study of Tidal Pools Close Up",
  "channel": "Slow Earth Studio",
  "category": "travel",
  "scene": "particles",
  "duration": 258,
  "views": 1848523,
  "likes": 21293,
  "seed": 9368,
  "palette": [
   "#0b1026",
   "#3a86ff",
   "#ffbe0b",
   "#fb5607"
  ],
  "year": 2020,
  "tags": [
   "travel",
   "particles",
   "tidal"
  ],
  "description": "A canvas-generated animated film exploring tidal pools close up. Every frame is drawn live in your browser — no video file, just mathematics, colour and motion. Best watched full-screen with the lights low.",
  "chapters": [
   {
    "at": 0,
    "label": "Opening"
   },
   {
    "at": 85,
    "label": "Development"
   },
   {
    "at": 170,
    "label": "Climax"
   },
   {
    "at": 248,
    "label": "Finale"
   }
  ]
 },
 {
  "id": "vid-50",
  "title": "Field Notes: Volcano Island Sunrise",
  "channel": "Orbital Films",
  "category": "shorts",
  "scene": "orbits",
  "duration": 25,
  "views": 1426688,
  "likes": 78758,
  "seed": 9459,
  "palette": [
   "#081c15",
   "#40916c",
   "#b7e4c7",
   "#fefae0"
  ],
  "year": 2020,
  "tags": [
   "shorts",
   "orbits",
   "volcano"
  ],
  "description": "A canvas-generated animated film exploring volcano island sunrise. Every frame is drawn live in your browser — no video file, just mathematics, colour and motion. Best watched full-screen with the lights low.",
  "chapters": [
   {
    "at": 0,
    "label": "Opening"
   },
   {
    "at": 8,
    "label": "Development"
   },
   {
    "at": 16,
    "label": "Climax"
   },
   {
    "at": 15,
    "label": "Finale"
   }
  ]
 },
 {
  "id": "vid-51",
  "title": "One Minute of Glacier Calving Slowly",
  "channel": "Canvas & Code",
  "category": "nature",
  "scene": "waves",
  "duration": 149,
  "views": 1378,
  "likes": 74309,
  "seed": 9550,
  "palette": [
   "#1a0533",
   "#7209b7",
   "#f72585",
   "#4cc9f0"
  ],
  "year": 2021,
  "tags": [
   "nature",
   "waves",
   "glacier"
  ],
  "description": "A canvas-generated animated film exploring glacier calving slowly. Every frame is drawn live in your browser — no video file, just mathematics, colour and motion. Best watched full-screen with the lights low.",
  "chapters": [
   {
    "at": 0,
    "label": "Opening"
   },
   {
    "at": 49,
    "label": "Development"
   },
   {
    "at": 98,
    "label": "Climax"
   },
   {
    "at": 139,
    "label": "Finale"
   }
  ]
 },
 {
  "id": "vid-52",
  "title": "The Geometry of Firefly Meadow",
  "channel": "The Quiet Lens",
  "category": "space",
  "scene": "rain",
  "duration": 594,
  "views": 425972,
  "likes": 47679,
  "seed": 9641,
  "palette": [
   "#22223b",
   "#9a8c98",
   "#f2e9e4",
   "#c9ada7"
  ],
  "year": 2024,
  "tags": [
   "space",
   "rain",
   "firefly"
  ],
  "description": "A canvas-generated animated film exploring firefly meadow. Every frame is drawn live in your browser — no video file, just mathematics, colour and motion. Best watched full-screen with the lights low.",
  "chapters": [
   {
    "at": 0,
    "label": "Opening"
   },
   {
    "at": 196,
    "label": "Development"
   },
   {
    "at": 392,
    "label": "Climax"
   },
   {
    "at": 584,
    "label": "Finale"
   }
  ]
 },
 {
  "id": "vid-53",
  "title": "Chasing Monsoon Clouds Building",
  "channel": "Prism Works",
  "category": "art",
  "scene": "stars",
  "duration": 71,
  "views": 295324,
  "likes": 27276,
  "seed": 9732,
  "palette": [
   "#03045e",
   "#0077b6",
   "#90e0ef",
   "#caf0f8"
  ],
  "year": 2024,
  "tags": [
   "art",
   "stars",
   "monsoon"
  ],
  "description": "A canvas-generated animated film exploring monsoon clouds building. Every frame is drawn live in your browser — no video file, just mathematics, colour and motion. Best watched full-screen with the lights low.",
  "chapters": [
   {
    "at": 0,
    "label": "Opening"
   },
   {
    "at": 23,
    "label": "Development"
   },
   {
    "at": 47,
    "label": "Climax"
   },
   {
    "at": 61,
    "label": "Finale"
   }
  ]
 },
 {
  "id": "vid-54",
  "title": "Inside Harbour Fog Rolling In",
  "channel": "Field Recorder",
  "category": "city",
  "scene": "city",
  "duration": 430,
  "views": 623465,
  "likes": 83173,
  "seed": 9823,
  "palette": [
   "#370617",
   "#9d0208",
   "#faa307",
   "#ffba08"
  ],
  "year": 2022,
  "tags": [
   "city",
   "city",
   "harbour"
  ],
  "description": "A canvas-generated animated film exploring harbour fog rolling in. Every frame is drawn live in your browser — no video file, just mathematics, colour and motion. Best watched full-screen with the lights low.",
  "chapters": [
   {
    "at": 0,
    "label": "Opening"
   },
   {
    "at": 142,
    "label": "Development"
   },
   {
    "at": 284,
    "label": "Climax"
   },
   {
    "at": 420,
    "label": "Finale"
   }
  ]
 },
 {
  "id": "vid-55",
  "title": "Above Snowfall In Pine Forest",
  "channel": "Night Sky Club",
  "category": "ocean",
  "scene": "mountains",
  "duration": 400,
  "views": 1527812,
  "likes": 62167,
  "seed": 9914,
  "palette": [
   "#14213d",
   "#fca311",
   "#e5e5e5",
   "#ffffff"
  ],
  "year": 2020,
  "tags": [
   "ocean",
   "mountains",
   "snowfall"
  ],
  "description": "A canvas-generated animated film exploring snowfall in pine forest. Every frame is drawn live in your browser — no video file, just mathematics, colour and motion. Best watched full-screen with the lights low.",
  "chapters": [
   {
    "at": 0,
    "label": "Opening"
   },
   {
    "at": 132,
    "label": "Development"
   },
   {
    "at": 264,
    "label": "Climax"
   },
   {
    "at": 390,
    "label": "Finale"
   }
  ]
 },
 {
  "id": "vid-56",
  "title": "Below River Delta From Above",
  "channel": "Tidepool Media",
  "category": "abstract",
  "scene": "kaleidoscope",
  "duration": 163,
  "views": 2047505,
  "likes": 61098,
  "seed": 10005,
  "palette": [
   "#0d1b2a",
   "#415a77",
   "#e0e1dd",
   "#778da9"
  ],
  "year": 2023,
  "tags": [
   "abstract",
   "kaleidoscope",
   "river"
  ],
  "description": "A canvas-generated animated film exploring river delta from above. Every frame is drawn live in your browser — no video file, just mathematics, colour and motion. Best watched full-screen with the lights low.",
  "chapters": [
   {
    "at": 0,
    "label": "Opening"
   },
   {
    "at": 54,
    "label": "Development"
   },
   {
    "at": 108,
    "label": "Climax"
   },
   {
    "at": 153,
    "label": "Finale"
   }
  ]
 },
 {
  "id": "vid-57",
  "title": "Watching Canyon Shadows Moving",
  "channel": "Generative Garden",
  "category": "music",
  "scene": "spiral",
  "duration": 540,
  "views": 1308403,
  "likes": 11277,
  "seed": 10096,
  "palette": [
   "#0b1026",
   "#3a86ff",
   "#ffbe0b",
   "#fb5607"
  ],
  "year": 2021,
  "tags": [
   "music",
   "spiral",
   "canyon"
  ],
  "description": "A canvas-generated animated film exploring canyon shadows moving. Every frame is drawn live in your browser — no video file, just mathematics, colour and motion. Best watched full-screen with the lights low.",
  "chapters": [
   {
    "at": 0,
    "label": "Opening"
   },
   {
    "at": 178,
    "label": "Development"
   },
   {
    "at": 356,
    "label": "Climax"
   },
   {
    "at": 530,
    "label": "Finale"
   }
  ]
 },
 {
  "id": "vid-58",
  "title": "Listening to Star Trails Over Observatory",
  "channel": "Micro Worlds",
  "category": "science",
  "scene": "aurora",
  "duration": 149,
  "views": 1437518,
  "likes": 34722,
  "seed": 10187,
  "palette": [
   "#081c15",
   "#40916c",
   "#b7e4c7",
   "#fefae0"
  ],
  "year": 2023,
  "tags": [
   "science",
   "aurora",
   "star"
  ],
  "description": "A canvas-generated animated film exploring star trails over observatory. Every frame is drawn live in your browser — no video file, just mathematics, colour and motion. Best watched full-screen with the lights low.",
  "chapters": [
   {
    "at": 0,
    "label": "Opening"
   },
   {
    "at": 49,
    "label": "Development"
   },
   {
    "at": 98,
    "label": "Climax"
   },
   {
    "at": 139,
    "label": "Finale"
   }
  ]
 },
 {
  "id": "vid-59",
  "title": "Mapping Bioluminescent Bay",
  "channel": "Atlas Moving Pictures",
  "category": "travel",
  "scene": "fireflies",
  "duration": 210,
  "views": 2166063,
  "likes": 3047,
  "seed": 10278,
  "palette": [
   "#1a0533",
   "#7209b7",
   "#f72585",
   "#4cc9f0"
  ],
  "year": 2021,
  "tags": [
   "travel",
   "fireflies",
   "bioluminescent"
  ],
  "description": "A canvas-generated animated film exploring bioluminescent bay. Every frame is drawn live in your browser — no video file, just mathematics, colour and motion. Best watched full-screen with the lights low.",
  "chapters": [
   {
    "at": 0,
    "label": "Opening"
   },
   {
    "at": 69,
    "label": "Development"
   },
   {
    "at": 139,
    "label": "Climax"
   },
   {
    "at": 200,
    "label": "Finale"
   }
  ]
 },
 {
  "id": "vid-60",
  "title": "Dreaming of Autumn Leaves Spiralling",
  "channel": "Studio Aurora",
  "category": "shorts",
  "scene": "grid",
  "duration": 25,
  "views": 2216072,
  "likes": 47435,
  "seed": 10369,
  "palette": [
   "#22223b",
   "#9a8c98",
   "#f2e9e4",
   "#c9ada7"
  ],
  "year": 2021,
  "tags": [
   "shorts",
   "grid",
   "autumn"
  ],
  "description": "A canvas-generated animated film exploring autumn leaves spiralling. Every frame is drawn live in your browser — no video file, just mathematics, colour and motion. Best watched full-screen with the lights low.",
  "chapters": [
   {
    "at": 0,
    "label": "Opening"
   },
   {
    "at": 8,
    "label": "Development"
   },
   {
    "at": 16,
    "label": "Climax"
   },
   {
    "at": 15,
    "label": "Finale"
   }
  ]
 },
 {
  "id": "vid-61",
  "title": "A Slow Study of Ice Crystals Growing",
  "channel": "Slow Earth Studio",
  "category": "nature",
  "scene": "particles",
  "duration": 601,
  "views": 113824,
  "likes": 69240,
  "seed": 10460,
  "palette": [
   "#03045e",
   "#0077b6",
   "#90e0ef",
   "#caf0f8"
  ],
  "year": 2022,
  "tags": [
   "nature",
   "particles",
   "ice"
  ],
  "description": "A canvas-generated animated film exploring ice crystals growing. Every frame is drawn live in your browser — no video file, just mathematics, colour and motion. Best watched full-screen with the lights low.",
  "chapters": [
   {
    "at": 0,
    "label": "Opening"
   },
   {
    "at": 198,
    "label": "Development"
   },
   {
    "at": 397,
    "label": "Climax"
   },
   {
    "at": 591,
    "label": "Finale"
   }
  ]
 },
 {
  "id": "vid-62",
  "title": "Field Notes: Plasma Arcs Dancing",
  "channel": "Orbital Films",
  "category": "space",
  "scene": "orbits",
  "duration": 703,
  "views": 382125,
  "likes": 34244,
  "seed": 10551,
  "palette": [
   "#370617",
   "#9d0208",
   "#faa307",
   "#ffba08"
  ],
  "year": 2024,
  "tags": [
   "space",
   "orbits",
   "plasma"
  ],
  "description": "A canvas-generated animated film exploring plasma arcs dancing. Every frame is drawn live in your browser — no video file, just mathematics, colour and motion. Best watched full-screen with the lights low.",
  "chapters": [
   {
    "at": 0,
    "label": "Opening"
   },
   {
    "at": 232,
    "label": "Development"
   },
   {
    "at": 464,
    "label": "Climax"
   },
   {
    "at": 693,
    "label": "Finale"
   }
  ]
 },
 {
  "id": "vid-63",
  "title": "One Minute of Pendulum Wave Patterns",
  "channel": "Canvas & Code",
  "category": "art",
  "scene": "waves",
  "duration": 420,
  "views": 701025,
  "likes": 46641,
  "seed": 10642,
  "palette": [
   "#14213d",
   "#fca311",
   "#e5e5e5",
   "#ffffff"
  ],
  "year": 2026,
  "tags": [
   "art",
   "waves",
   "pendulum"
  ],
  "description": "A canvas-generated animated film exploring pendulum wave patterns. Every frame is drawn live in your browser — no video file, just mathematics, colour and motion. Best watched full-screen with the lights low.",
  "chapters": [
   {
    "at": 0,
    "label": "Opening"
   },
   {
    "at": 139,
    "label": "Development"
   },
   {
    "at": 277,
    "label": "Climax"
   },
   {
    "at": 410,
    "label": "Finale"
   }
  ]
 },
 {
  "id": "vid-64",
  "title": "The Geometry of Soap Film Colours",
  "channel": "The Quiet Lens",
  "category": "city",
  "scene": "rain",
  "duration": 273,
  "views": 2234254,
  "likes": 71004,
  "seed": 10733,
  "palette": [
   "#0d1b2a",
   "#415a77",
   "#e0e1dd",
   "#778da9"
  ],
  "year": 2026,
  "tags": [
   "city",
   "rain",
   "soap"
  ],
  "description": "A canvas-generated animated film exploring soap film colours. Every frame is drawn live in your browser — no video file, just mathematics, colour and motion. Best watched full-screen with the lights low.",
  "chapters": [
   {
    "at": 0,
    "label": "Opening"
   },
   {
    "at": 90,
    "label": "Development"
   },
   {
    "at": 180,
    "label": "Climax"
   },
   {
    "at": 263,
    "label": "Finale"
   }
  ]
 },
 {
  "id": "vid-65",
  "title": "Chasing Ink In Water Clouds",
  "channel": "Prism Works",
  "category": "ocean",
  "scene": "stars",
  "duration": 559,
  "views": 1383115,
  "likes": 83439,
  "seed": 10824,
  "palette": [
   "#0b1026",
   "#3a86ff",
   "#ffbe0b",
   "#fb5607"
  ],
  "year": 2021,
  "tags": [
   "ocean",
   "stars",
   "ink"
  ],
  "description": "A canvas-generated animated film exploring ink in water clouds. Every frame is drawn live in your browser — no video file, just mathematics, colour and motion. Best watched full-screen with the lights low.",
  "chapters": [
   {
    "at": 0,
    "label": "Opening"
   },
   {
    "at": 184,
    "label": "Development"
   },
   {
    "at": 369,
    "label": "Climax"
   },
   {
    "at": 549,
    "label": "Finale"
   }
  ]
 },
 {
  "id": "vid-66",
  "title": "Inside Smoke Ribbon Choreography",
  "channel": "Field Recorder",
  "category": "abstract",
  "scene": "city",
  "duration": 672,
  "views": 818901,
  "likes": 31397,
  "seed": 10915,
  "palette": [
   "#081c15",
   "#40916c",
   "#b7e4c7",
   "#fefae0"
  ],
  "year": 2026,
  "tags": [
   "abstract",
   "city",
   "smoke"
  ],
  "description": "A canvas-generated animated film exploring smoke ribbon choreography. Every frame is drawn live in your browser — no video file, just mathematics, colour and motion. Best watched full-screen with the lights low.",
  "chapters": [
   {
    "at": 0,
    "label": "Opening"
   },
   {
    "at": 222,
    "label": "Development"
   },
   {
    "at": 444,
    "label": "Climax"
   },
   {
    "at": 662,
    "label": "Finale"
   }
  ]
 },
 {
  "id": "vid-67",
  "title": "Above Light Through Stained Glass",
  "channel": "Night Sky Club",
  "category": "music",
  "scene": "mountains",
  "duration": 455,
  "views": 951414,
  "likes": 26223,
  "seed": 11006,
  "palette": [
   "#1a0533",
   "#7209b7",
   "#f72585",
   "#4cc9f0"
  ],
  "year": 2024,
  "tags": [
   "music",
   "mountains",
   "light"
  ],
  "description": "A canvas-generated animated film exploring light through stained glass. Every frame is drawn live in your browser — no video file, just mathematics, colour and motion. Best watched full-screen with the lights low.",
  "chapters": [
   {
    "at": 0,
    "label": "Opening"
   },
   {
    "at": 150,
    "label": "Development"
   },
   {
    "at": 300,
    "label": "Climax"
   },
   {
    "at": 445,
    "label": "Finale"
   }
  ]
 },
 {
  "id": "vid-68",
  "title": "Below Prism Rainbows Shifting",
  "channel": "Tidepool Media",
  "category": "science",
  "scene": "kaleidoscope",
  "duration": 549,
  "views": 1491737,
  "likes": 3818,
  "seed": 11097,
  "palette": [
   "#22223b",
   "#9a8c98",
   "#f2e9e4",
   "#c9ada7"
  ],
  "year": 2020,
  "tags": [
   "science",
   "kaleidoscope",
   "prism"
  ],
  "description": "A canvas-generated animated film exploring prism rainbows shifting. Every frame is drawn live in your browser — no video file, just mathematics, colour and motion. Best watched full-screen with the lights low.",
  "chapters": [
   {
    "at": 0,
    "label": "Opening"
   },
   {
    "at": 181,
    "label": "Development"
   },
   {
    "at": 362,
    "label": "Climax"
   },
   {
    "at": 539,
    "label": "Finale"
   }
  ]
 },
 {
  "id": "vid-69",
  "title": "Watching Magnetic Field Lines",
  "channel": "Generative Garden",
  "category": "travel",
  "scene": "spiral",
  "duration": 331,
  "views": 1981118,
  "likes": 33990,
  "seed": 11188,
  "palette": [
   "#03045e",
   "#0077b6",
   "#90e0ef",
   "#caf0f8"
  ],
  "year": 2021,
  "tags": [
   "travel",
   "spiral",
   "magnetic"
  ],
  "description": "A canvas-generated animated film exploring magnetic field lines. Every frame is drawn live in your browser — no video file, just mathematics, colour and motion. Best watched full-screen with the lights low.",
  "chapters": [
   {
    "at": 0,
    "label": "Opening"
   },
   {
    "at": 109,
    "label": "Development"
   },
   {
    "at": 218,
    "label": "Climax"
   },
   {
    "at": 321,
    "label": "Finale"
   }
  ]
 },
 {
  "id": "vid-70",
  "title": "Listening to Sound Waves In Sand",
  "channel": "Micro Worlds",
  "category": "shorts",
  "scene": "aurora",
  "duration": 25,
  "views": 1444418,
  "likes": 58639,
  "seed": 11279,
  "palette": [
   "#370617",
   "#9d0208",
   "#faa307",
   "#ffba08"
  ],
  "year": 2026,
  "tags": [
   "shorts",
   "aurora",
   "sound"
  ],
  "description": "A canvas-generated animated film exploring sound waves in sand. Every frame is drawn live in your browser — no video file, just mathematics, colour and motion. Best watched full-screen with the lights low.",
  "chapters": [
   {
    "at": 0,
    "label": "Opening"
   },
   {
    "at": 8,
    "label": "Development"
   },
   {
    "at": 16,
    "label": "Climax"
   },
   {
    "at": 15,
    "label": "Finale"
   }
  ]
 },
 {
  "id": "vid-71",
  "title": "Mapping Fractal Coastline Zoom",
  "channel": "Atlas Moving Pictures",
  "category": "nature",
  "scene": "fireflies",
  "duration": 402,
  "views": 1529793,
  "likes": 10576,
  "seed": 11370,
  "palette": [
   "#14213d",
   "#fca311",
   "#e5e5e5",
   "#ffffff"
  ],
  "year": 2021,
  "tags": [
   "nature",
   "fireflies",
   "fractal"
  ],
  "description": "A canvas-generated animated film exploring fractal coastline zoom. Every frame is drawn live in your browser — no video file, just mathematics, colour and motion. Best watched full-screen with the lights low.",
  "chapters": [
   {
    "at": 0,
    "label": "Opening"
   },
   {
    "at": 133,
    "label": "Development"
   },
   {
    "at": 265,
    "label": "Climax"
   },
   {
    "at": 392,
    "label": "Finale"
   }
  ]
 },
 {
  "id": "vid-72",
  "title": "Dreaming of Cellular Automata Bloom",
  "channel": "Studio Aurora",
  "category": "space",
  "scene": "grid",
  "duration": 149,
  "views": 951860,
  "likes": 61634,
  "seed": 11461,
  "palette": [
   "#0d1b2a",
   "#415a77",
   "#e0e1dd",
   "#778da9"
  ],
  "year": 2021,
  "tags": [
   "space",
   "grid",
   "cellular"
  ],
  "description": "A canvas-generated animated film exploring cellular automata bloom. Every frame is drawn live in your browser — no video file, just mathematics, colour and motion. Best watched full-screen with the lights low.",
  "chapters": [
   {
    "at": 0,
    "label": "Opening"
   },
   {
    "at": 49,
    "label": "Development"
   },
   {
    "at": 98,
    "label": "Climax"
   },
   {
    "at": 139,
    "label": "Finale"
   }
  ]
 },
 {
  "id": "vid-73",
  "title": "A Slow Study of Gravity Well Simulation",
  "channel": "Slow Earth Studio",
  "category": "art",
  "scene": "particles",
  "duration": 390,
  "views": 857604,
  "likes": 63282,
  "seed": 11552,
  "palette": [
   "#0b1026",
   "#3a86ff",
   "#ffbe0b",
   "#fb5607"
  ],
  "year": 2024,
  "tags": [
   "art",
   "particles",
   "gravity"
  ],
  "description": "A canvas-generated animated film exploring gravity well simulation. Every frame is drawn live in your browser — no video file, just mathematics, colour and motion. Best watched full-screen with the lights low.",
  "chapters": [
   {
    "at": 0,
    "label": "Opening"
   },
   {
    "at": 129,
    "label": "Development"
   },
   {
    "at": 257,
    "label": "Climax"
   },
   {
    "at": 380,
    "label": "Finale"
   }
  ]
 },
 {
  "id": "vid-74",
  "title": "Field Notes: Double Pendulum Chaos",
  "channel": "Orbital Films",
  "category": "city",
  "scene": "orbits",
  "duration": 669,
  "views": 8404,
  "likes": 62865,
  "seed": 11643,
  "palette": [
   "#081c15",
   "#40916c",
   "#b7e4c7",
   "#fefae0"
  ],
  "year": 2025,
  "tags": [
   "city",
   "orbits",
   "double"
  ],
  "description": "A canvas-generated animated film exploring double pendulum chaos. Every frame is drawn live in your browser — no video file, just mathematics, colour and motion. Best watched full-screen with the lights low.",
  "chapters": [
   {
    "at": 0,
    "label": "Opening"
   },
   {
    "at": 221,
    "label": "Development"
   },
   {
    "at": 442,
    "label": "Climax"
   },
   {
    "at": 659,
    "label": "Finale"
   }
  ]
 },
 {
  "id": "vid-75",
  "title": "One Minute of Wave Interference Tank",
  "channel": "Canvas & Code",
  "category": "ocean",
  "scene": "waves",
  "duration": 397,
  "views": 355986,
  "likes": 86604,
  "seed": 11734,
  "palette": [
   "#1a0533",
   "#7209b7",
   "#f72585",
   "#4cc9f0"
  ],
  "year": 2020,
  "tags": [
   "ocean",
   "waves",
   "wave"
  ],
  "description": "A canvas-generated animated film exploring wave interference tank. Every frame is drawn live in your browser — no video file, just mathematics, colour and motion. Best watched full-screen with the lights low.",
  "chapters": [
   {
    "at": 0,
    "label": "Opening"
   },
   {
    "at": 131,
    "label": "Development"
   },
   {
    "at": 262,
    "label": "Climax"
   },
   {
    "at": 387,
    "label": "Finale"
   }
  ]
 },
 {
  "id": "vid-76",
  "title": "The Geometry of Laser Diffraction Art",
  "channel": "The Quiet Lens",
  "category": "abstract",
  "scene": "rain",
  "duration": 442,
  "views": 836406,
  "likes": 62676,
  "seed": 11825,
  "palette": [
   "#22223b",
   "#9a8c98",
   "#f2e9e4",
   "#c9ada7"
  ],
  "year": 2021,
  "tags": [
   "abstract",
   "rain",
   "laser"
  ],
  "description": "A canvas-generated animated film exploring laser diffraction art. Every frame is drawn live in your browser — no video file, just mathematics, colour and motion. Best watched full-screen with the lights low.",
  "chapters": [
   {
    "at": 0,
    "label": "Opening"
   },
   {
    "at": 146,
    "label": "Development"
   },
   {
    "at": 292,
    "label": "Climax"
   },
   {
    "at": 432,
    "label": "Finale"
   }
  ]
 },
 {
  "id": "vid-77",
  "title": "Chasing Ferrofluid Spikes",
  "channel": "Prism Works",
  "category": "music",
  "scene": "stars",
  "duration": 489,
  "views": 1395078,
  "likes": 11390,
  "seed": 11916,
  "palette": [
   "#03045e",
   "#0077b6",
   "#90e0ef",
   "#caf0f8"
  ],
  "year": 2026,
  "tags": [
   "music",
   "stars",
   "ferrofluid"
  ],
  "description": "A canvas-generated animated film exploring ferrofluid spikes. Every frame is drawn live in your browser — no video file, just mathematics, colour and motion. Best watched full-screen with the lights low.",
  "chapters": [
   {
    "at": 0,
    "label": "Opening"
   },
   {
    "at": 161,
    "label": "Development"
   },
   {
    "at": 323,
    "label": "Climax"
   },
   {
    "at": 479,
    "label": "Finale"
   }
  ]
 },
 {
  "id": "vid-78",
  "title": "Inside Dry Ice Waterfall",
  "channel": "Field Recorder",
  "category": "science",
  "scene": "city",
  "duration": 450,
  "views": 1943036,
  "likes": 52630,
  "seed": 12007,
  "palette": [
   "#370617",
   "#9d0208",
   "#faa307",
   "#ffba08"
  ],
  "year": 2025,
  "tags": [
   "science",
   "city",
   "dry"
  ],
  "description": "A canvas-generated animated film exploring dry ice waterfall. Every frame is drawn live in your browser — no video file, just mathematics, colour and motion. Best watched full-screen with the lights low.",
  "chapters": [
   {
    "at": 0,
    "label": "Opening"
   },
   {
    "at": 148,
    "label": "Development"
   },
   {
    "at": 297,
    "label": "Climax"
   },
   {
    "at": 440,
    "label": "Finale"
   }
  ]
 },
 {
  "id": "vid-79",
  "title": "Above Bubble Cluster Physics",
  "channel": "Night Sky Club",
  "category": "travel",
  "scene": "mountains",
  "duration": 131,
  "views": 666690,
  "likes": 22302,
  "seed": 12098,
  "palette": [
   "#14213d",
   "#fca311",
   "#e5e5e5",
   "#ffffff"
  ],
  "year": 2021,
  "tags": [
   "travel",
   "mountains",
   "bubble"
  ],
  "description": "A canvas-generated animated film exploring bubble cluster physics. Every frame is drawn live in your browser — no video file, just mathematics, colour and motion. Best watched full-screen with the lights low.",
  "chapters": [
   {
    "at": 0,
    "label": "Opening"
   },
   {
    "at": 43,
    "label": "Development"
   },
   {
    "at": 86,
    "label": "Climax"
   },
   {
    "at": 121,
    "label": "Finale"
   }
  ]
 },
 {
  "id": "vid-80",
  "title": "Below Kinetic Sculpture Garden",
  "channel": "Tidepool Media",
  "category": "shorts",
  "scene": "kaleidoscope",
  "duration": 25,
  "views": 115948,
  "likes": 19831,
  "seed": 12189,
  "palette": [
   "#0d1b2a",
   "#415a77",
   "#e0e1dd",
   "#778da9"
  ],
  "year": 2024,
  "tags": [
   "shorts",
   "kaleidoscope",
   "kinetic"
  ],
  "description": "A canvas-generated animated film exploring kinetic sculpture garden. Every frame is drawn live in your browser — no video file, just mathematics, colour and motion. Best watched full-screen with the lights low.",
  "chapters": [
   {
    "at": 0,
    "label": "Opening"
   },
   {
    "at": 8,
    "label": "Development"
   },
   {
    "at": 16,
    "label": "Climax"
   },
   {
    "at": 15,
    "label": "Finale"
   }
  ]
 },
 {
  "id": "vid-81",
  "title": "Watching Aurora Over Frozen Lakes",
  "channel": "Generative Garden",
  "category": "nature",
  "scene": "spiral",
  "duration": 521,
  "views": 613499,
  "likes": 80180,
  "seed": 12280,
  "palette": [
   "#0b1026",
   "#3a86ff",
   "#ffbe0b",
   "#fb5607"
  ],
  "year": 2026,
  "tags": [
   "nature",
   "spiral",
   "aurora"
  ],
  "description": "A canvas-generated animated film exploring aurora over frozen lakes. Every frame is drawn live in your browser — no video file, just mathematics, colour and motion. Best watched full-screen with the lights low.",
  "chapters": [
   {
    "at": 0,
    "label": "Opening"
   },
   {
    "at": 172,
    "label": "Development"
   },
   {
    "at": 344,
    "label": "Climax"
   },
   {
    "at": 511,
    "label": "Finale"
   }
  ]
 },
 {
  "id": "vid-82",
  "title": "Listening to Coral Reef At Dawn",
  "channel": "Micro Worlds",
  "category": "space",
  "scene": "aurora",
  "duration": 655,
  "views": 1989997,
  "likes": 86169,
  "seed": 12371,
  "palette": [
   "#081c15",
   "#40916c",
   "#b7e4c7",
   "#fefae0"
  ],
  "year": 2022,
  "tags": [
   "space",
   "aurora",
   "coral"
  ],
  "description": "A canvas-generated animated film exploring coral reef at dawn. Every frame is drawn live in your browser — no video file, just mathematics, colour and motion. Best watched full-screen with the lights low.",
  "chapters": [
   {
    "at": 0,
    "label": "Opening"
   },
   {
    "at": 216,
    "label": "Development"
   },
   {
    "at": 432,
    "label": "Climax"
   },
   {
    "at": 645,
    "label": "Finale"
   }
  ]
 },
 {
  "id": "vid-83",
  "title": "Mapping City Rain At Midnight",
  "channel": "Atlas Moving Pictures",
  "category": "art",
  "scene": "fireflies",
  "duration": 204,
  "views": 2301647,
  "likes": 71884,
  "seed": 12462,
  "palette": [
   "#1a0533",
   "#7209b7",
   "#f72585",
   "#4cc9f0"
  ],
  "year": 2021,
  "tags": [
   "art",
   "fireflies",
   "city"
  ],
  "description": "A canvas-generated animated film exploring city rain at midnight. Every frame is drawn live in your browser — no video file, just mathematics, colour and motion. Best watched full-screen with the lights low.",
  "chapters": [
   {
    "at": 0,
    "label": "Opening"
   },
   {
    "at": 67,
    "label": "Development"
   },
   {
    "at": 135,
    "label": "Climax"
   },
   {
    "at": 194,
    "label": "Finale"
   }
  ]
 },
 {
  "id": "vid-84",
  "title": "Dreaming of Orbital Ballet Of Moons",
  "channel": "Studio Aurora",
  "category": "city",
  "scene": "grid",
  "duration": 66,
  "views": 60139,
  "likes": 85174,
  "seed": 12553,
  "palette": [
   "#22223b",
   "#9a8c98",
   "#f2e9e4",
   "#c9ada7"
  ],
  "year": 2020,
  "tags": [
   "city",
   "grid",
   "orbital"
  ],
  "description": "A canvas-generated animated film exploring orbital ballet of moons. Every frame is drawn live in your browser — no video file, just mathematics, colour and motion. Best watched full-screen with the lights low.",
  "chapters": [
   {
    "at": 0,
    "label": "Opening"
   },
   {
    "at": 22,
    "label": "Development"
   },
   {
    "at": 44,
    "label": "Climax"
   },
   {
    "at": 56,
    "label": "Finale"
   }
  ]
 },
 {
  "id": "vid-85",
  "title": "A Slow Study of Desert Dunes In Wind",
  "channel": "Slow Earth Studio",
  "category": "ocean",
  "scene": "particles",
  "duration": 584,
  "views": 584459,
  "likes": 56880,
  "seed": 12644,
  "palette": [
   "#03045e",
   "#0077b6",
   "#90e0ef",
   "#caf0f8"
  ],
  "year": 2026,
  "tags": [
   "ocean",
   "particles",
   "desert"
  ],
  "description": "A canvas-generated animated film exploring desert dunes in wind. Every frame is drawn live in your browser — no video file, just mathematics, colour and motion. Best watched full-screen with the lights low.",
  "chapters": [
   {
    "at": 0,
    "label": "Opening"
   },
   {
    "at": 193,
    "label": "Development"
   },
   {
    "at": 385,
    "label": "Climax"
   },
   {
    "at": 574,
    "label": "Finale"
   }
  ]
 },
 {
  "id": "vid-86",
  "title": "Field Notes: Forest Canopy After Rain",
  "channel": "Orbital Films",
  "category": "abstract",
  "scene": "orbits",
  "duration": 244,
  "views": 885575,
  "likes": 3689,
  "seed": 12735,
  "palette": [
   "#370617",
   "#9d0208",
   "#faa307",
   "#ffba08"
  ],
  "year": 2022,
  "tags": [
   "abstract",
   "orbits",
   "forest"
  ],
  "description": "A canvas-generated animated film exploring forest canopy after rain. Every frame is drawn live in your browser — no video file, just mathematics, colour and motion. Best watched full-screen with the lights low.",
  "chapters": [
   {
    "at": 0,
    "label": "Opening"
   },
   {
    "at": 81,
    "label": "Development"
   },
   {
    "at": 161,
    "label": "Climax"
   },
   {
    "at": 234,
    "label": "Finale"
   }
  ]
 },
 {
  "id": "vid-87",
  "title": "One Minute of Neon Grid Horizon",
  "channel": "Canvas & Code",
  "category": "music",
  "scene": "waves",
  "duration": 262,
  "views": 1229191,
  "likes": 65708,
  "seed": 12826,
  "palette": [
   "#14213d",
   "#fca311",
   "#e5e5e5",
   "#ffffff"
  ],
  "year": 2021,
  "tags": [
   "music",
   "waves",
   "neon"
  ],
  "description": "A canvas-generated animated film exploring neon grid horizon. Every frame is drawn live in your browser — no video file, just mathematics, colour and motion. Best watched full-screen with the lights low.",
  "chapters": [
   {
    "at": 0,
    "label": "Opening"
   },
   {
    "at": 86,
    "label": "Development"
   },
   {
    "at": 173,
    "label": "Climax"
   },
   {
    "at": 252,
    "label": "Finale"
   }
  ]
 },
 {
  "id": "vid-88",
  "title": "The Geometry of Paper Cranes In Flight",
  "channel": "The Quiet Lens",
  "category": "science",
  "scene": "rain",
  "duration": 645,
  "views": 1367698,
  "likes": 34015,
  "seed": 12917,
  "palette": [
   "#0d1b2a",
   "#415a77",
   "#e0e1dd",
   "#778da9"
  ],
  "year": 2024,
  "tags": [
   "science",
   "rain",
   "paper"
  ],
  "description": "A canvas-generated animated film exploring paper cranes in flight. Every frame is drawn live in your browser — no video file, just mathematics, colour and motion. Best watched full-screen with the lights low.",
  "chapters": [
   {
    "at": 0,
    "label": "Opening"
   },
   {
    "at": 213,
    "label": "Development"
   },
   {
    "at": 426,
    "label": "Climax"
   },
   {
    "at": 635,
    "label": "Finale"
   }
  ]
 },
 {
  "id": "vid-89",
  "title": "Chasing Tidal Pools Close Up",
  "channel": "Prism Works",
  "category": "travel",
  "scene": "stars",
  "duration": 474,
  "views": 550162,
  "likes": 8002,
  "seed": 13008,
  "palette": [
   "#0b1026",
   "#3a86ff",
   "#ffbe0b",
   "#fb5607"
  ],
  "year": 2025,
  "tags": [
   "travel",
   "stars",
   "tidal"
  ],
  "description": "A canvas-generated animated film exploring tidal pools close up. Every frame is drawn live in your browser — no video file, just mathematics, colour and motion. Best watched full-screen with the lights low.",
  "chapters": [
   {
    "at": 0,
    "label": "Opening"
   },
   {
    "at": 156,
    "label": "Development"
   },
   {
    "at": 313,
    "label": "Climax"
   },
   {
    "at": 464,
    "label": "Finale"
   }
  ]
 },
 {
  "id": "vid-90",
  "title": "Inside Volcano Island Sunrise",
  "channel": "Field Recorder",
  "category": "shorts",
  "scene": "city",
  "duration": 25,
  "views": 1484277,
  "likes": 60072,
  "seed": 13099,
  "palette": [
   "#081c15",
   "#40916c",
   "#b7e4c7",
   "#fefae0"
  ],
  "year": 2025,
  "tags": [
   "shorts",
   "city",
   "volcano"
  ],
  "description": "A canvas-generated animated film exploring volcano island sunrise. Every frame is drawn live in your browser — no video file, just mathematics, colour and motion. Best watched full-screen with the lights low.",
  "chapters": [
   {
    "at": 0,
    "label": "Opening"
   },
   {
    "at": 8,
    "label": "Development"
   },
   {
    "at": 16,
    "label": "Climax"
   },
   {
    "at": 15,
    "label": "Finale"
   }
  ]
 },
 {
  "id": "vid-91",
  "title": "Above Glacier Calving Slowly",
  "channel": "Night Sky Club",
  "category": "nature",
  "scene": "mountains",
  "duration": 642,
  "views": 2167852,
  "likes": 55152,
  "seed": 13190,
  "palette": [
   "#1a0533",
   "#7209b7",
   "#f72585",
   "#4cc9f0"
  ],
  "year": 2026,
  "tags": [
   "nature",
   "mountains",
   "glacier"
  ],
  "description": "A canvas-generated animated film exploring glacier calving slowly. Every frame is drawn live in your browser — no video file, just mathematics, colour and motion. Best watched full-screen with the lights low.",
  "chapters": [
   {
    "at": 0,
    "label": "Opening"
   },
   {
    "at": 212,
    "label": "Development"
   },
   {
    "at": 424,
    "label": "Climax"
   },
   {
    "at": 632,
    "label": "Finale"
   }
  ]
 },
 {
  "id": "vid-92",
  "title": "Below Firefly Meadow",
  "channel": "Tidepool Media",
  "category": "space",
  "scene": "kaleidoscope",
  "duration": 558,
  "views": 548860,
  "likes": 69727,
  "seed": 13281,
  "palette": [
   "#22223b",
   "#9a8c98",
   "#f2e9e4",
   "#c9ada7"
  ],
  "year": 2021,
  "tags": [
   "space",
   "kaleidoscope",
   "firefly"
  ],
  "description": "A canvas-generated animated film exploring firefly meadow. Every frame is drawn live in your browser — no video file, just mathematics, colour and motion. Best watched full-screen with the lights low.",
  "chapters": [
   {
    "at": 0,
    "label": "Opening"
   },
   {
    "at": 184,
    "label": "Development"
   },
   {
    "at": 368,
    "label": "Climax"
   },
   {
    "at": 548,
    "label": "Finale"
   }
  ]
 },
 {
  "id": "vid-93",
  "title": "Watching Monsoon Clouds Building",
  "channel": "Generative Garden",
  "category": "art",
  "scene": "spiral",
  "duration": 581,
  "views": 2141789,
  "likes": 2471,
  "seed": 13372,
  "palette": [
   "#03045e",
   "#0077b6",
   "#90e0ef",
   "#caf0f8"
  ],
  "year": 2026,
  "tags": [
   "art",
   "spiral",
   "monsoon"
  ],
  "description": "A canvas-generated animated film exploring monsoon clouds building. Every frame is drawn live in your browser — no video file, just mathematics, colour and motion. Best watched full-screen with the lights low.",
  "chapters": [
   {
    "at": 0,
    "label": "Opening"
   },
   {
    "at": 192,
    "label": "Development"
   },
   {
    "at": 383,
    "label": "Climax"
   },
   {
    "at": 571,
    "label": "Finale"
   }
  ]
 },
 {
  "id": "vid-94",
  "title": "Listening to Harbour Fog Rolling In",
  "channel": "Micro Worlds",
  "category": "city",
  "scene": "aurora",
  "duration": 495,
  "views": 768410,
  "likes": 79784,
  "seed": 13463,
  "palette": [
   "#370617",
   "#9d0208",
   "#faa307",
   "#ffba08"
  ],
  "year": 2020,
  "tags": [
   "city",
   "aurora",
   "harbour"
  ],
  "description": "A canvas-generated animated film exploring harbour fog rolling in. Every frame is drawn live in your browser — no video file, just mathematics, colour and motion. Best watched full-screen with the lights low.",
  "chapters": [
   {
    "at": 0,
    "label": "Opening"
   },
   {
    "at": 163,
    "label": "Development"
   },
   {
    "at": 327,
    "label": "Climax"
   },
   {
    "at": 485,
    "label": "Finale"
   }
  ]
 },
 {
  "id": "vid-95",
  "title": "Mapping Snowfall In Pine Forest",
  "channel": "Atlas Moving Pictures",
  "category": "ocean",
  "scene": "fireflies",
  "duration": 198,
  "views": 723274,
  "likes": 18574,
  "seed": 13554,
  "palette": [
   "#14213d",
   "#fca311",
   "#e5e5e5",
   "#ffffff"
  ],
  "year": 2023,
  "tags": [
   "ocean",
   "fireflies",
   "snowfall"
  ],
  "description": "A canvas-generated animated film exploring snowfall in pine forest. Every frame is drawn live in your browser — no video file, just mathematics, colour and motion. Best watched full-screen with the lights low.",
  "chapters": [
   {
    "at": 0,
    "label": "Opening"
   },
   {
    "at": 65,
    "label": "Development"
   },
   {
    "at": 131,
    "label": "Climax"
   },
   {
    "at": 188,
    "label": "Finale"
   }
  ]
 },
 {
  "id": "vid-96",
  "title": "Dreaming of River Delta From Above",
  "channel": "Studio Aurora",
  "category": "abstract",
  "scene": "grid",
  "duration": 678,
  "views": 505128,
  "likes": 72958,
  "seed": 13645,
  "palette": [
   "#0d1b2a",
   "#415a77",
   "#e0e1dd",
   "#778da9"
  ],
  "year": 2020,
  "tags": [
   "abstract",
   "grid",
   "river"
  ],
  "description": "A canvas-generated animated film exploring river delta from above. Every frame is drawn live in your browser — no video file, just mathematics, colour and motion. Best watched full-screen with the lights low.",
  "chapters": [
   {
    "at": 0,
    "label": "Opening"
   },
   {
    "at": 224,
    "label": "Development"
   },
   {
    "at": 447,
    "label": "Climax"
   },
   {
    "at": 668,
    "label": "Finale"
   }
  ]
 },
 {
  "id": "vid-97",
  "title": "A Slow Study of Canyon Shadows Moving",
  "channel": "Slow Earth Studio",
  "category": "music",
  "scene": "particles",
  "duration": 378,
  "views": 2174512,
  "likes": 69583,
  "seed": 13736,
  "palette": [
   "#0b1026",
   "#3a86ff",
   "#ffbe0b",
   "#fb5607"
  ],
  "year": 2024,
  "tags": [
   "music",
   "particles",
   "canyon"
  ],
  "description": "A canvas-generated animated film exploring canyon shadows moving. Every frame is drawn live in your browser — no video file, just mathematics, colour and motion. Best watched full-screen with the lights low.",
  "chapters": [
   {
    "at": 0,
    "label": "Opening"
   },
   {
    "at": 125,
    "label": "Development"
   },
   {
    "at": 249,
    "label": "Climax"
   },
   {
    "at": 368,
    "label": "Finale"
   }
  ]
 },
 {
  "id": "vid-98",
  "title": "Field Notes: Star Trails Over Observatory",
  "channel": "Orbital Films",
  "category": "science",
  "scene": "orbits",
  "duration": 539,
  "views": 445455,
  "likes": 73459,
  "seed": 13827,
  "palette": [
   "#081c15",
   "#40916c",
   "#b7e4c7",
   "#fefae0"
  ],
  "year": 2020,
  "tags": [
   "science",
   "orbits",
   "star"
  ],
  "description": "A canvas-generated animated film exploring star trails over observatory. Every frame is drawn live in your browser — no video file, just mathematics, colour and motion. Best watched full-screen with the lights low.",
  "chapters": [
   {
    "at": 0,
    "label": "Opening"
   },
   {
    "at": 178,
    "label": "Development"
   },
   {
    "at": 356,
    "label": "Climax"
   },
   {
    "at": 529,
    "label": "Finale"
   }
  ]
 },
 {
  "id": "vid-99",
  "title": "One Minute of Bioluminescent Bay",
  "channel": "Canvas & Code",
  "category": "travel",
  "scene": "waves",
  "duration": 299,
  "views": 802796,
  "likes": 36316,
  "seed": 13918,
  "palette": [
   "#1a0533",
   "#7209b7",
   "#f72585",
   "#4cc9f0"
  ],
  "year": 2020,
  "tags": [
   "travel",
   "waves",
   "bioluminescent"
  ],
  "description": "A canvas-generated animated film exploring bioluminescent bay. Every frame is drawn live in your browser — no video file, just mathematics, colour and motion. Best watched full-screen with the lights low.",
  "chapters": [
   {
    "at": 0,
    "label": "Opening"
   },
   {
    "at": 99,
    "label": "Development"
   },
   {
    "at": 197,
    "label": "Climax"
   },
   {
    "at": 289,
    "label": "Finale"
   }
  ]
 },
 {
  "id": "vid-100",
  "title": "The Geometry of Autumn Leaves Spiralling",
  "channel": "The Quiet Lens",
  "category": "shorts",
  "scene": "rain",
  "duration": 25,
  "views": 410373,
  "likes": 66567,
  "seed": 14009,
  "palette": [
   "#22223b",
   "#9a8c98",
   "#f2e9e4",
   "#c9ada7"
  ],
  "year": 2023,
  "tags": [
   "shorts",
   "rain",
   "autumn"
  ],
  "description": "A canvas-generated animated film exploring autumn leaves spiralling. Every frame is drawn live in your browser — no video file, just mathematics, colour and motion. Best watched full-screen with the lights low.",
  "chapters": [
   {
    "at": 0,
    "label": "Opening"
   },
   {
    "at": 8,
    "label": "Development"
   },
   {
    "at": 16,
    "label": "Climax"
   },
   {
    "at": 15,
    "label": "Finale"
   }
  ]
 },
 {
  "id": "vid-101",
  "title": "Chasing Ice Crystals Growing",
  "channel": "Prism Works",
  "category": "nature",
  "scene": "stars",
  "duration": 620,
  "views": 117277,
  "likes": 8325,
  "seed": 14100,
  "palette": [
   "#03045e",
   "#0077b6",
   "#90e0ef",
   "#caf0f8"
  ],
  "year": 2023,
  "tags": [
   "nature",
   "stars",
   "ice"
  ],
  "description": "A canvas-generated animated film exploring ice crystals growing. Every frame is drawn live in your browser — no video file, just mathematics, colour and motion. Best watched full-screen with the lights low.",
  "chapters": [
   {
    "at": 0,
    "label": "Opening"
   },
   {
    "at": 205,
    "label": "Development"
   },
   {
    "at": 409,
    "label": "Climax"
   },
   {
    "at": 610,
    "label": "Finale"
   }
  ]
 },
 {
  "id": "vid-102",
  "title": "Inside Plasma Arcs Dancing",
  "channel": "Field Recorder",
  "category": "space",
  "scene": "city",
  "duration": 378,
  "views": 2120843,
  "likes": 79467,
  "seed": 14191,
  "palette": [
   "#370617",
   "#9d0208",
   "#faa307",
   "#ffba08"
  ],
  "year": 2024,
  "tags": [
   "space",
   "city",
   "plasma"
  ],
  "description": "A canvas-generated animated film exploring plasma arcs dancing. Every frame is drawn live in your browser — no video file, just mathematics, colour and motion. Best watched full-screen with the lights low.",
  "chapters": [
   {
    "at": 0,
    "label": "Opening"
   },
   {
    "at": 125,
    "label": "Development"
   },
   {
    "at": 249,
    "label": "Climax"
   },
   {
    "at": 368,
    "label": "Finale"
   }
  ]
 },
 {
  "id": "vid-103",
  "title": "Above Pendulum Wave Patterns",
  "channel": "Night Sky Club",
  "category": "art",
  "scene": "mountains",
  "duration": 249,
  "views": 1163000,
  "likes": 59309,
  "seed": 14282,
  "palette": [
   "#14213d",
   "#fca311",
   "#e5e5e5",
   "#ffffff"
  ],
  "year": 2024,
  "tags": [
   "art",
   "mountains",
   "pendulum"
  ],
  "description": "A canvas-generated animated film exploring pendulum wave patterns. Every frame is drawn live in your browser — no video file, just mathematics, colour and motion. Best watched full-screen with the lights low.",
  "chapters": [
   {
    "at": 0,
    "label": "Opening"
   },
   {
    "at": 82,
    "label": "Development"
   },
   {
    "at": 164,
    "label": "Climax"
   },
   {
    "at": 239,
    "label": "Finale"
   }
  ]
 },
 {
  "id": "vid-104",
  "title": "Below Soap Film Colours",
  "channel": "Tidepool Media",
  "category": "city",
  "scene": "kaleidoscope",
  "duration": 591,
  "views": 2005429,
  "likes": 66572,
  "seed": 14373,
  "palette": [
   "#0d1b2a",
   "#415a77",
   "#e0e1dd",
   "#778da9"
  ],
  "year": 2021,
  "tags": [
   "city",
   "kaleidoscope",
   "soap"
  ],
  "description": "A canvas-generated animated film exploring soap film colours. Every frame is drawn live in your browser — no video file, just mathematics, colour and motion. Best watched full-screen with the lights low.",
  "chapters": [
   {
    "at": 0,
    "label": "Opening"
   },
   {
    "at": 195,
    "label": "Development"
   },
   {
    "at": 390,
    "label": "Climax"
   },
   {
    "at": 581,
    "label": "Finale"
   }
  ]
 },
 {
  "id": "vid-105",
  "title": "Watching Ink In Water Clouds",
  "channel": "Generative Garden",
  "category": "ocean",
  "scene": "spiral",
  "duration": 580,
  "views": 1089208,
  "likes": 73356,
  "seed": 14464,
  "palette": [
   "#0b1026",
   "#3a86ff",
   "#ffbe0b",
   "#fb5607"
  ],
  "year": 2021,
  "tags": [
   "ocean",
   "spiral",
   "ink"
  ],
  "description": "A canvas-generated animated film exploring ink in water clouds. Every frame is drawn live in your browser — no video file, just mathematics, colour and motion. Best watched full-screen with the lights low.",
  "chapters": [
   {
    "at": 0,
    "label": "Opening"
   },
   {
    "at": 191,
    "label": "Development"
   },
   {
    "at": 383,
    "label": "Climax"
   },
   {
    "at": 570,
    "label": "Finale"
   }
  ]
 },
 {
  "id": "vid-106",
  "title": "Listening to Smoke Ribbon Choreography",
  "channel": "Micro Worlds",
  "category": "abstract",
  "scene": "aurora",
  "duration": 503,
  "views": 575583,
  "likes": 54629,
  "seed": 14555,
  "palette": [
   "#081c15",
   "#40916c",
   "#b7e4c7",
   "#fefae0"
  ],
  "year": 2020,
  "tags": [
   "abstract",
   "aurora",
   "smoke"
  ],
  "description": "A canvas-generated animated film exploring smoke ribbon choreography. Every frame is drawn live in your browser — no video file, just mathematics, colour and motion. Best watched full-screen with the lights low.",
  "chapters": [
   {
    "at": 0,
    "label": "Opening"
   },
   {
    "at": 166,
    "label": "Development"
   },
   {
    "at": 332,
    "label": "Climax"
   },
   {
    "at": 493,
    "label": "Finale"
   }
  ]
 },
 {
  "id": "vid-107",
  "title": "Mapping Light Through Stained Glass",
  "channel": "Atlas Moving Pictures",
  "category": "music",
  "scene": "fireflies",
  "duration": 446,
  "views": 1854777,
  "likes": 41436,
  "seed": 14646,
  "palette": [
   "#1a0533",
   "#7209b7",
   "#f72585",
   "#4cc9f0"
  ],
  "year": 2020,
  "tags": [
   "music",
   "fireflies",
   "light"
  ],
  "description": "A canvas-generated animated film exploring light through stained glass. Every frame is drawn live in your browser — no video file, just mathematics, colour and motion. Best watched full-screen with the lights low.",
  "chapters": [
   {
    "at": 0,
    "label": "Opening"
   },
   {
    "at": 147,
    "label": "Development"
   },
   {
    "at": 294,
    "label": "Climax"
   },
   {
    "at": 436,
    "label": "Finale"
   }
  ]
 },
 {
  "id": "vid-108",
  "title": "Dreaming of Prism Rainbows Shifting",
  "channel": "Studio Aurora",
  "category": "science",
  "scene": "grid",
  "duration": 291,
  "views": 1796982,
  "likes": 9604,
  "seed": 14737,
  "palette": [
   "#22223b",
   "#9a8c98",
   "#f2e9e4",
   "#c9ada7"
  ],
  "year": 2021,
  "tags": [
   "science",
   "grid",
   "prism"
  ],
  "description": "A canvas-generated animated film exploring prism rainbows shifting. Every frame is drawn live in your browser — no video file, just mathematics, colour and motion. Best watched full-screen with the lights low.",
  "chapters": [
   {
    "at": 0,
    "label": "Opening"
   },
   {
    "at": 96,
    "label": "Development"
   },
   {
    "at": 192,
    "label": "Climax"
   },
   {
    "at": 281,
    "label": "Finale"
   }
  ]
 },
 {
  "id": "vid-109",
  "title": "A Slow Study of Magnetic Field Lines",
  "channel": "Slow Earth Studio",
  "category": "travel",
  "scene": "particles",
  "duration": 355,
  "views": 513572,
  "likes": 20263,
  "seed": 14828,
  "palette": [
   "#03045e",
   "#0077b6",
   "#90e0ef",
   "#caf0f8"
  ],
  "year": 2025,
  "tags": [
   "travel",
   "particles",
   "magnetic"
  ],
  "description": "A canvas-generated animated film exploring magnetic field lines. Every frame is drawn live in your browser — no video file, just mathematics, colour and motion. Best watched full-screen with the lights low.",
  "chapters": [
   {
    "at": 0,
    "label": "Opening"
   },
   {
    "at": 117,
    "label": "Development"
   },
   {
    "at": 234,
    "label": "Climax"
   },
   {
    "at": 345,
    "label": "Finale"
   }
  ]
 },
 {
  "id": "vid-110",
  "title": "Field Notes: Sound Waves In Sand",
  "channel": "Orbital Films",
  "category": "shorts",
  "scene": "orbits",
  "duration": 25,
  "views": 1536284,
  "likes": 18760,
  "seed": 14919,
  "palette": [
   "#370617",
   "#9d0208",
   "#faa307",
   "#ffba08"
  ],
  "year": 2022,
  "tags": [
   "shorts",
   "orbits",
   "sound"
  ],
  "description": "A canvas-generated animated film exploring sound waves in sand. Every frame is drawn live in your browser — no video file, just mathematics, colour and motion. Best watched full-screen with the lights low.",
  "chapters": [
   {
    "at": 0,
    "label": "Opening"
   },
   {
    "at": 8,
    "label": "Development"
   },
   {
    "at": 16,
    "label": "Climax"
   },
   {
    "at": 15,
    "label": "Finale"
   }
  ]
 },
 {
  "id": "vid-111",
  "title": "One Minute of Fractal Coastline Zoom",
  "channel": "Canvas & Code",
  "category": "nature",
  "scene": "waves",
  "duration": 185,
  "views": 1962226,
  "likes": 28801,
  "seed": 15010,
  "palette": [
   "#14213d",
   "#fca311",
   "#e5e5e5",
   "#ffffff"
  ],
  "year": 2025,
  "tags": [
   "nature",
   "waves",
   "fractal"
  ],
  "description": "A canvas-generated animated film exploring fractal coastline zoom. Every frame is drawn live in your browser — no video file, just mathematics, colour and motion. Best watched full-screen with the lights low.",
  "chapters": [
   {
    "at": 0,
    "label": "Opening"
   },
   {
    "at": 61,
    "label": "Development"
   },
   {
    "at": 122,
    "label": "Climax"
   },
   {
    "at": 175,
    "label": "Finale"
   }
  ]
 },
 {
  "id": "vid-112",
  "title": "The Geometry of Cellular Automata Bloom",
  "channel": "The Quiet Lens",
  "category": "space",
  "scene": "rain",
  "duration": 141,
  "views": 1670810,
  "likes": 63886,
  "seed": 15101,
  "palette": [
   "#0d1b2a",
   "#415a77",
   "#e0e1dd",
   "#778da9"
  ],
  "year": 2021,
  "tags": [
   "space",
   "rain",
   "cellular"
  ],
  "description": "A canvas-generated animated film exploring cellular automata bloom. Every frame is drawn live in your browser — no video file, just mathematics, colour and motion. Best watched full-screen with the lights low.",
  "chapters": [
   {
    "at": 0,
    "label": "Opening"
   },
   {
    "at": 47,
    "label": "Development"
   },
   {
    "at": 93,
    "label": "Climax"
   },
   {
    "at": 131,
    "label": "Finale"
   }
  ]
 },
 {
  "id": "vid-113",
  "title": "Chasing Gravity Well Simulation",
  "channel": "Prism Works",
  "category": "art",
  "scene": "stars",
  "duration": 274,
  "views": 677637,
  "likes": 56580,
  "seed": 15192,
  "palette": [
   "#0b1026",
   "#3a86ff",
   "#ffbe0b",
   "#fb5607"
  ],
  "year": 2024,
  "tags": [
   "art",
   "stars",
   "gravity"
  ],
  "description": "A canvas-generated animated film exploring gravity well simulation. Every frame is drawn live in your browser — no video file, just mathematics, colour and motion. Best watched full-screen with the lights low.",
  "chapters": [
   {
    "at": 0,
    "label": "Opening"
   },
   {
    "at": 90,
    "label": "Development"
   },
   {
    "at": 181,
    "label": "Climax"
   },
   {
    "at": 264,
    "label": "Finale"
   }
  ]
 },
 {
  "id": "vid-114",
  "title": "Inside Double Pendulum Chaos",
  "channel": "Field Recorder",
  "category": "city",
  "scene": "city",
  "duration": 458,
  "views": 1422756,
  "likes": 55237,
  "seed": 15283,
  "palette": [
   "#081c15",
   "#40916c",
   "#b7e4c7",
   "#fefae0"
  ],
  "year": 2021,
  "tags": [
   "city",
   "city",
   "double"
  ],
  "description": "A canvas-generated animated film exploring double pendulum chaos. Every frame is drawn live in your browser — no video file, just mathematics, colour and motion. Best watched full-screen with the lights low.",
  "chapters": [
   {
    "at": 0,
    "label": "Opening"
   },
   {
    "at": 151,
    "label": "Development"
   },
   {
    "at": 302,
    "label": "Climax"
   },
   {
    "at": 448,
    "label": "Finale"
   }
  ]
 },
 {
  "id": "vid-115",
  "title": "Above Wave Interference Tank",
  "channel": "Night Sky Club",
  "category": "ocean",
  "scene": "mountains",
  "duration": 410,
  "views": 1336393,
  "likes": 12104,
  "seed": 15374,
  "palette": [
   "#1a0533",
   "#7209b7",
   "#f72585",
   "#4cc9f0"
  ],
  "year": 2025,
  "tags": [
   "ocean",
   "mountains",
   "wave"
  ],
  "description": "A canvas-generated animated film exploring wave interference tank. Every frame is drawn live in your browser — no video file, just mathematics, colour and motion. Best watched full-screen with the lights low.",
  "chapters": [
   {
    "at": 0,
    "label": "Opening"
   },
   {
    "at": 135,
    "label": "Development"
   },
   {
    "at": 271,
    "label": "Climax"
   },
   {
    "at": 400,
    "label": "Finale"
   }
  ]
 },
 {
  "id": "vid-116",
  "title": "Below Laser Diffraction Art",
  "channel": "Tidepool Media",
  "category": "abstract",
  "scene": "kaleidoscope",
  "duration": 419,
  "views": 82117,
  "likes": 44319,
  "seed": 15465,
  "palette": [
   "#22223b",
   "#9a8c98",
   "#f2e9e4",
   "#c9ada7"
  ],
  "year": 2024,
  "tags": [
   "abstract",
   "kaleidoscope",
   "laser"
  ],
  "description": "A canvas-generated animated film exploring laser diffraction art. Every frame is drawn live in your browser — no video file, just mathematics, colour and motion. Best watched full-screen with the lights low.",
  "chapters": [
   {
    "at": 0,
    "label": "Opening"
   },
   {
    "at": 138,
    "label": "Development"
   },
   {
    "at": 277,
    "label": "Climax"
   },
   {
    "at": 409,
    "label": "Finale"
   }
  ]
 },
 {
  "id": "vid-117",
  "title": "Watching Ferrofluid Spikes",
  "channel": "Generative Garden",
  "category": "music",
  "scene": "spiral",
  "duration": 514,
  "views": 1847815,
  "likes": 2390,
  "seed": 15556,
  "palette": [
   "#03045e",
   "#0077b6",
   "#90e0ef",
   "#caf0f8"
  ],
  "year": 2023,
  "tags": [
   "music",
   "spiral",
   "ferrofluid"
  ],
  "description": "A canvas-generated animated film exploring ferrofluid spikes. Every frame is drawn live in your browser — no video file, just mathematics, colour and motion. Best watched full-screen with the lights low.",
  "chapters": [
   {
    "at": 0,
    "label": "Opening"
   },
   {
    "at": 170,
    "label": "Development"
   },
   {
    "at": 339,
    "label": "Climax"
   },
   {
    "at": 504,
    "label": "Finale"
   }
  ]
 },
 {
  "id": "vid-118",
  "title": "Listening to Dry Ice Waterfall",
  "channel": "Micro Worlds",
  "category": "science",
  "scene": "aurora",
  "duration": 384,
  "views": 2170674,
  "likes": 81799,
  "seed": 15647,
  "palette": [
   "#370617",
   "#9d0208",
   "#faa307",
   "#ffba08"
  ],
  "year": 2022,
  "tags": [
   "science",
   "aurora",
   "dry"
  ],
  "description": "A canvas-generated animated film exploring dry ice waterfall. Every frame is drawn live in your browser — no video file, just mathematics, colour and motion. Best watched full-screen with the lights low.",
  "chapters": [
   {
    "at": 0,
    "label": "Opening"
   },
   {
    "at": 127,
    "label": "Development"
   },
   {
    "at": 253,
    "label": "Climax"
   },
   {
    "at": 374,
    "label": "Finale"
   }
  ]
 },
 {
  "id": "vid-119",
  "title": "Mapping Bubble Cluster Physics",
  "channel": "Atlas Moving Pictures",
  "category": "travel",
  "scene": "fireflies",
  "duration": 569,
  "views": 270055,
  "likes": 14811,
  "seed": 15738,
  "palette": [
   "#14213d",
   "#fca311",
   "#e5e5e5",
   "#ffffff"
  ],
  "year": 2026,
  "tags": [
   "travel",
   "fireflies",
   "bubble"
  ],
  "description": "A canvas-generated animated film exploring bubble cluster physics. Every frame is drawn live in your browser — no video file, just mathematics, colour and motion. Best watched full-screen with the lights low.",
  "chapters": [
   {
    "at": 0,
    "label": "Opening"
   },
   {
    "at": 188,
    "label": "Development"
   },
   {
    "at": 376,
    "label": "Climax"
   },
   {
    "at": 559,
    "label": "Finale"
   }
  ]
 },
 {
  "id": "vid-120",
  "title": "Dreaming of Kinetic Sculpture Garden",
  "channel": "Studio Aurora",
  "category": "shorts",
  "scene": "grid",
  "duration": 25,
  "views": 959024,
  "likes": 13753,
  "seed": 15829,
  "palette": [
   "#0d1b2a",
   "#415a77",
   "#e0e1dd",
   "#778da9"
  ],
  "year": 2020,
  "tags": [
   "shorts",
   "grid",
   "kinetic"
  ],
  "description": "A canvas-generated animated film exploring kinetic sculpture garden. Every frame is drawn live in your browser — no video file, just mathematics, colour and motion. Best watched full-screen with the lights low.",
  "chapters": [
   {
    "at": 0,
    "label": "Opening"
   },
   {
    "at": 8,
    "label": "Development"
   },
   {
    "at": 16,
    "label": "Climax"
   },
   {
    "at": 15,
    "label": "Finale"
   }
  ]
 },
 {
  "id": "vid-121",
  "title": "A Slow Study of Aurora Over Frozen Lakes — Part 4",
  "channel": "Slow Earth Studio",
  "category": "nature",
  "scene": "particles",
  "duration": 316,
  "views": 1140917,
  "likes": 5208,
  "seed": 15920,
  "palette": [
   "#0b1026",
   "#3a86ff",
   "#ffbe0b",
   "#fb5607"
  ],
  "year": 2026,
  "tags": [
   "nature",
   "particles",
   "aurora"
  ],
  "description": "A canvas-generated animated film exploring aurora over frozen lakes. Every frame is drawn live in your browser — no video file, just mathematics, colour and motion. Best watched full-screen with the lights low.",
  "chapters": [
   {
    "at": 0,
    "label": "Opening"
   },
   {
    "at": 104,
    "label": "Development"
   },
   {
    "at": 209,
    "label": "Climax"
   },
   {
    "at": 306,
    "label": "Finale"
   }
  ]
 },
 {
  "id": "vid-122",
  "title": "Field Notes: Coral Reef At Dawn — Part 4",
  "channel": "Orbital Films",
  "category": "space",
  "scene": "orbits",
  "duration": 230,
  "views": 1134733,
  "likes": 17001,
  "seed": 16011,
  "palette": [
   "#081c15",
   "#40916c",
   "#b7e4c7",
   "#fefae0"
  ],
  "year": 2026,
  "tags": [
   "space",
   "orbits",
   "coral"
  ],
  "description": "A canvas-generated animated film exploring coral reef at dawn. Every frame is drawn live in your browser — no video file, just mathematics, colour and motion. Best watched full-screen with the lights low.",
  "chapters": [
   {
    "at": 0,
    "label": "Opening"
   },
   {
    "at": 76,
    "label": "Development"
   },
   {
    "at": 152,
    "label": "Climax"
   },
   {
    "at": 220,
    "label": "Finale"
   }
  ]
 },
 {
  "id": "vid-123",
  "title": "One Minute of City Rain At Midnight — Part 4",
  "channel": "Canvas & Code",
  "category": "art",
  "scene": "waves",
  "duration": 477,
  "views": 1085084,
  "likes": 53228,
  "seed": 16102,
  "palette": [
   "#1a0533",
   "#7209b7",
   "#f72585",
   "#4cc9f0"
  ],
  "year": 2021,
  "tags": [
   "art",
   "waves",
   "city"
  ],
  "description": "A canvas-generated animated film exploring city rain at midnight. Every frame is drawn live in your browser — no video file, just mathematics, colour and motion. Best watched full-screen with the lights low.",
  "chapters": [
   {
    "at": 0,
    "label": "Opening"
   },
   {
    "at": 157,
    "label": "Development"
   },
   {
    "at": 315,
    "label": "Climax"
   },
   {
    "at": 467,
    "label": "Finale"
   }
  ]
 },
 {
  "id": "vid-124",
  "title": "The Geometry of Orbital Ballet Of Moons — Part 4",
  "channel": "The Quiet Lens",
  "category": "city",
  "scene": "rain",
  "duration": 594,
  "views": 2159554,
  "likes": 74809,
  "seed": 16193,
  "palette": [
   "#22223b",
   "#9a8c98",
   "#f2e9e4",
   "#c9ada7"
  ],
  "year": 2023,
  "tags": [
   "city",
   "rain",
   "orbital"
  ],
  "description": "A canvas-generated animated film exploring orbital ballet of moons. Every frame is drawn live in your browser — no video file, just mathematics, colour and motion. Best watched full-screen with the lights low.",
  "chapters": [
   {
    "at": 0,
    "label": "Opening"
   },
   {
    "at": 196,
    "label": "Development"
   },
   {
    "at": 392,
    "label": "Climax"
   },
   {
    "at": 584,
    "label": "Finale"
   }
  ]
 },
 {
  "id": "vid-125",
  "title": "Chasing Desert Dunes In Wind — Part 4",
  "channel": "Prism Works",
  "category": "ocean",
  "scene": "stars",
  "duration": 379,
  "views": 375631,
  "likes": 36597,
  "seed": 16284,
  "palette": [
   "#03045e",
   "#0077b6",
   "#90e0ef",
   "#caf0f8"
  ],
  "year": 2020,
  "tags": [
   "ocean",
   "stars",
   "desert"
  ],
  "description": "A canvas-generated animated film exploring desert dunes in wind. Every frame is drawn live in your browser — no video file, just mathematics, colour and motion. Best watched full-screen with the lights low.",
  "chapters": [
   {
    "at": 0,
    "label": "Opening"
   },
   {
    "at": 125,
    "label": "Development"
   },
   {
    "at": 250,
    "label": "Climax"
   },
   {
    "at": 369,
    "label": "Finale"
   }
  ]
 },
 {
  "id": "vid-126",
  "title": "Inside Forest Canopy After Rain — Part 4",
  "channel": "Field Recorder",
  "category": "abstract",
  "scene": "city",
  "duration": 232,
  "views": 1784308,
  "likes": 9511,
  "seed": 16375,
  "palette": [
   "#370617",
   "#9d0208",
   "#faa307",
   "#ffba08"
  ],
  "year": 2022,
  "tags": [
   "abstract",
   "city",
   "forest"
  ],
  "description": "A canvas-generated animated film exploring forest canopy after rain. Every frame is drawn live in your browser — no video file, just mathematics, colour and motion. Best watched full-screen with the lights low.",
  "chapters": [
   {
    "at": 0,
    "label": "Opening"
   },
   {
    "at": 77,
    "label": "Development"
   },
   {
    "at": 153,
    "label": "Climax"
   },
   {
    "at": 222,
    "label": "Finale"
   }
  ]
 },
 {
  "id": "vid-127",
  "title": "Above Neon Grid Horizon — Part 4",
  "channel": "Night Sky Club",
  "category": "music",
  "scene": "mountains",
  "duration": 62,
  "views": 371872,
  "likes": 34171,
  "seed": 16466,
  "palette": [
   "#14213d",
   "#fca311",
   "#e5e5e5",
   "#ffffff"
  ],
  "year": 2020,
  "tags": [
   "music",
   "mountains",
   "neon"
  ],
  "description": "A canvas-generated animated film exploring neon grid horizon. Every frame is drawn live in your browser — no video file, just mathematics, colour and motion. Best watched full-screen with the lights low.",
  "chapters": [
   {
    "at": 0,
    "label": "Opening"
   },
   {
    "at": 20,
    "label": "Development"
   },
   {
    "at": 41,
    "label": "Climax"
   },
   {
    "at": 52,
    "label": "Finale"
   }
  ]
 },
 {
  "id": "vid-128",
  "title": "Below Paper Cranes In Flight — Part 4",
  "channel": "Tidepool Media",
  "category": "science",
  "scene": "kaleidoscope",
  "duration": 667,
  "views": 933246,
  "likes": 8752,
  "seed": 16557,
  "palette": [
   "#0d1b2a",
   "#415a77",
   "#e0e1dd",
   "#778da9"
  ],
  "year": 2022,
  "tags": [
   "science",
   "kaleidoscope",
   "paper"
  ],
  "description": "A canvas-generated animated film exploring paper cranes in flight. Every frame is drawn live in your browser — no video file, just mathematics, colour and motion. Best watched full-screen with the lights low.",
  "chapters": [
   {
    "at": 0,
    "label": "Opening"
   },
   {
    "at": 220,
    "label": "Development"
   },
   {
    "at": 440,
    "label": "Climax"
   },
   {
    "at": 657,
    "label": "Finale"
   }
  ]
 },
 {
  "id": "vid-129",
  "title": "Watching Tidal Pools Close Up — Part 4",
  "channel": "Generative Garden",
  "category": "travel",
  "scene": "spiral",
  "duration": 169,
  "views": 1903664,
  "likes": 1533,
  "seed": 16648,
  "palette": [
   "#0b1026",
   "#3a86ff",
   "#ffbe0b",
   "#fb5607"
  ],
  "year": 2022,
  "tags": [
   "travel",
   "spiral",
   "tidal"
  ],
  "description": "A canvas-generated animated film exploring tidal pools close up. Every frame is drawn live in your browser — no video file, just mathematics, colour and motion. Best watched full-screen with the lights low.",
  "chapters": [
   {
    "at": 0,
    "label": "Opening"
   },
   {
    "at": 56,
    "label": "Development"
   },
   {
    "at": 112,
    "label": "Climax"
   },
   {
    "at": 159,
    "label": "Finale"
   }
  ]
 },
 {
  "id": "vid-130",
  "title": "Listening to Volcano Island Sunrise — Part 4",
  "channel": "Micro Worlds",
  "category": "shorts",
  "scene": "aurora",
  "duration": 25,
  "views": 2320119,
  "likes": 54776,
  "seed": 16739,
  "palette": [
   "#081c15",
   "#40916c",
   "#b7e4c7",
   "#fefae0"
  ],
  "year": 2022,
  "tags": [
   "shorts",
   "aurora",
   "volcano"
  ],
  "description": "A canvas-generated animated film exploring volcano island sunrise. Every frame is drawn live in your browser — no video file, just mathematics, colour and motion. Best watched full-screen with the lights low.",
  "chapters": [
   {
    "at": 0,
    "label": "Opening"
   },
   {
    "at": 8,
    "label": "Development"
   },
   {
    "at": 16,
    "label": "Climax"
   },
   {
    "at": 15,
    "label": "Finale"
   }
  ]
 },
 {
  "id": "vid-131",
  "title": "Mapping Glacier Calving Slowly — Part 4",
  "channel": "Atlas Moving Pictures",
  "category": "nature",
  "scene": "fireflies",
  "duration": 681,
  "views": 542408,
  "likes": 5683,
  "seed": 16830,
  "palette": [
   "#1a0533",
   "#7209b7",
   "#f72585",
   "#4cc9f0"
  ],
  "year": 2024,
  "tags": [
   "nature",
   "fireflies",
   "glacier"
  ],
  "description": "A canvas-generated animated film exploring glacier calving slowly. Every frame is drawn live in your browser — no video file, just mathematics, colour and motion. Best watched full-screen with the lights low.",
  "chapters": [
   {
    "at": 0,
    "label": "Opening"
   },
   {
    "at": 225,
    "label": "Development"
   },
   {
    "at": 449,
    "label": "Climax"
   },
   {
    "at": 671,
    "label": "Finale"
   }
  ]
 },
 {
  "id": "vid-132",
  "title": "Dreaming of Firefly Meadow — Part 4",
  "channel": "Studio Aurora",
  "category": "space",
  "scene": "grid",
  "duration": 289,
  "views": 459472,
  "likes": 21181,
  "seed": 16921,
  "palette": [
   "#22223b",
   "#9a8c98",
   "#f2e9e4",
   "#c9ada7"
  ],
  "year": 2022,
  "tags": [
   "space",
   "grid",
   "firefly"
  ],
  "description": "A canvas-generated animated film exploring firefly meadow. Every frame is drawn live in your browser — no video file, just mathematics, colour and motion. Best watched full-screen with the lights low.",
  "chapters": [
   {
    "at": 0,
    "label": "Opening"
   },
   {
    "at": 95,
    "label": "Development"
   },
   {
    "at": 191,
    "label": "Climax"
   },
   {
    "at": 279,
    "label": "Finale"
   }
  ]
 },
 {
  "id": "vid-133",
  "title": "A Slow Study of Monsoon Clouds Building — Part 4",
  "channel": "Slow Earth Studio",
  "category": "art",
  "scene": "particles",
  "duration": 96,
  "views": 760181,
  "likes": 26466,
  "seed": 17012,
  "palette": [
   "#03045e",
   "#0077b6",
   "#90e0ef",
   "#caf0f8"
  ],
  "year": 2022,
  "tags": [
   "art",
   "particles",
   "monsoon"
  ],
  "description": "A canvas-generated animated film exploring monsoon clouds building. Every frame is drawn live in your browser — no video file, just mathematics, colour and motion. Best watched full-screen with the lights low.",
  "chapters": [
   {
    "at": 0,
    "label": "Opening"
   },
   {
    "at": 32,
    "label": "Development"
   },
   {
    "at": 63,
    "label": "Climax"
   },
   {
    "at": 86,
    "label": "Finale"
   }
  ]
 },
 {
  "id": "vid-134",
  "title": "Field Notes: Harbour Fog Rolling In — Part 4",
  "channel": "Orbital Films",
  "category": "city",
  "scene": "orbits",
  "duration": 688,
  "views": 1279685,
  "likes": 69630,
  "seed": 17103,
  "palette": [
   "#370617",
   "#9d0208",
   "#faa307",
   "#ffba08"
  ],
  "year": 2026,
  "tags": [
   "city",
   "orbits",
   "harbour"
  ],
  "description": "A canvas-generated animated film exploring harbour fog rolling in. Every frame is drawn live in your browser — no video file, just mathematics, colour and motion. Best watched full-screen with the lights low.",
  "chapters": [
   {
    "at": 0,
    "label": "Opening"
   },
   {
    "at": 227,
    "label": "Development"
   },
   {
    "at": 454,
    "label": "Climax"
   },
   {
    "at": 678,
    "label": "Finale"
   }
  ]
 },
 {
  "id": "vid-135",
  "title": "One Minute of Snowfall In Pine Forest — Part 4",
  "channel": "Canvas & Code",
  "category": "ocean",
  "scene": "waves",
  "duration": 255,
  "views": 1216583,
  "likes": 58437,
  "seed": 17194,
  "palette": [
   "#14213d",
   "#fca311",
   "#e5e5e5",
   "#ffffff"
  ],
  "year": 2024,
  "tags": [
   "ocean",
   "waves",
   "snowfall"
  ],
  "description": "A canvas-generated animated film exploring snowfall in pine forest. Every frame is drawn live in your browser — no video file, just mathematics, colour and motion. Best watched full-screen with the lights low.",
  "chapters": [
   {
    "at": 0,
    "label": "Opening"
   },
   {
    "at": 84,
    "label": "Development"
   },
   {
    "at": 168,
    "label": "Climax"
   },
   {
    "at": 245,
    "label": "Finale"
   }
  ]
 },
 {
  "id": "vid-136",
  "title": "The Geometry of River Delta From Above — Part 4",
  "channel": "The Quiet Lens",
  "category": "abstract",
  "scene": "rain",
  "duration": 227,
  "views": 1135053,
  "likes": 45502,
  "seed": 17285,
  "palette": [
   "#0d1b2a",
   "#415a77",
   "#e0e1dd",
   "#778da9"
  ],
  "year": 2026,
  "tags": [
   "abstract",
   "rain",
   "river"
  ],
  "description": "A canvas-generated animated film exploring river delta from above. Every frame is drawn live in your browser — no video file, just mathematics, colour and motion. Best watched full-screen with the lights low.",
  "chapters": [
   {
    "at": 0,
    "label": "Opening"
   },
   {
    "at": 75,
    "label": "Development"
   },
   {
    "at": 150,
    "label": "Climax"
   },
   {
    "at": 217,
    "label": "Finale"
   }
  ]
 },
 {
  "id": "vid-137",
  "title": "Chasing Canyon Shadows Moving — Part 4",
  "channel": "Prism Works",
  "category": "music",
  "scene": "stars",
  "duration": 63,
  "views": 1050858,
  "likes": 4863,
  "seed": 17376,
  "palette": [
   "#0b1026",
   "#3a86ff",
   "#ffbe0b",
   "#fb5607"
  ],
  "year": 2020,
  "tags": [
   "music",
   "stars",
   "canyon"
  ],
  "description": "A canvas-generated animated film exploring canyon shadows moving. Every frame is drawn live in your browser — no video file, just mathematics, colour and motion. Best watched full-screen with the lights low.",
  "chapters": [
   {
    "at": 0,
    "label": "Opening"
   },
   {
    "at": 21,
    "label": "Development"
   },
   {
    "at": 42,
    "label": "Climax"
   },
   {
    "at": 53,
    "label": "Finale"
   }
  ]
 },
 {
  "id": "vid-138",
  "title": "Inside Star Trails Over Observatory — Part 4",
  "channel": "Field Recorder",
  "category": "science",
  "scene": "city",
  "duration": 63,
  "views": 2121266,
  "likes": 72247,
  "seed": 17467,
  "palette": [
   "#081c15",
   "#40916c",
   "#b7e4c7",
   "#fefae0"
  ],
  "year": 2021,
  "tags": [
   "science",
   "city",
   "star"
  ],
  "description": "A canvas-generated animated film exploring star trails over observatory. Every frame is drawn live in your browser — no video file, just mathematics, colour and motion. Best watched full-screen with the lights low.",
  "chapters": [
   {
    "at": 0,
    "label": "Opening"
   },
   {
    "at": 21,
    "label": "Development"
   },
   {
    "at": 42,
    "label": "Climax"
   },
   {
    "at": 53,
    "label": "Finale"
   }
  ]
 },
 {
  "id": "vid-139",
  "title": "Above Bioluminescent Bay — Part 4",
  "channel": "Night Sky Club",
  "category": "travel",
  "scene": "mountains",
  "duration": 571,
  "views": 1991690,
  "likes": 32221,
  "seed": 17558,
  "palette": [
   "#1a0533",
   "#7209b7",
   "#f72585",
   "#4cc9f0"
  ],
  "year": 2023,
  "tags": [
   "travel",
   "mountains",
   "bioluminescent"
  ],
  "description": "A canvas-generated animated film exploring bioluminescent bay. Every frame is drawn live in your browser — no video file, just mathematics, colour and motion. Best watched full-screen with the lights low.",
  "chapters": [
   {
    "at": 0,
    "label": "Opening"
   },
   {
    "at": 188,
    "label": "Development"
   },
   {
    "at": 377,
    "label": "Climax"
   },
   {
    "at": 561,
    "label": "Finale"
   }
  ]
 },
 {
  "id": "vid-140",
  "title": "Below Autumn Leaves Spiralling — Part 4",
  "channel": "Tidepool Media",
  "category": "shorts",
  "scene": "kaleidoscope",
  "duration": 25,
  "views": 446176,
  "likes": 86307,
  "seed": 17649,
  "palette": [
   "#22223b",
   "#9a8c98",
   "#f2e9e4",
   "#c9ada7"
  ],
  "year": 2026,
  "tags": [
   "shorts",
   "kaleidoscope",
   "autumn"
  ],
  "description": "A canvas-generated animated film exploring autumn leaves spiralling. Every frame is drawn live in your browser — no video file, just mathematics, colour and motion. Best watched full-screen with the lights low.",
  "chapters": [
   {
    "at": 0,
    "label": "Opening"
   },
   {
    "at": 8,
    "label": "Development"
   },
   {
    "at": 16,
    "label": "Climax"
   },
   {
    "at": 15,
    "label": "Finale"
   }
  ]
 },
 {
  "id": "vid-141",
  "title": "Watching Ice Crystals Growing — Part 4",
  "channel": "Generative Garden",
  "category": "nature",
  "scene": "spiral",
  "duration": 710,
  "views": 1813084,
  "likes": 86070,
  "seed": 17740,
  "palette": [
   "#03045e",
   "#0077b6",
   "#90e0ef",
   "#caf0f8"
  ],
  "year": 2023,
  "tags": [
   "nature",
   "spiral",
   "ice"
  ],
  "description": "A canvas-generated animated film exploring ice crystals growing. Every frame is drawn live in your browser — no video file, just mathematics, colour and motion. Best watched full-screen with the lights low.",
  "chapters": [
   {
    "at": 0,
    "label": "Opening"
   },
   {
    "at": 234,
    "label": "Development"
   },
   {
    "at": 469,
    "label": "Climax"
   },
   {
    "at": 700,
    "label": "Finale"
   }
  ]
 },
 {
  "id": "vid-142",
  "title": "Listening to Plasma Arcs Dancing — Part 4",
  "channel": "Micro Worlds",
  "category": "space",
  "scene": "aurora",
  "duration": 604,
  "views": 1649122,
  "likes": 66432,
  "seed": 17831,
  "palette": [
   "#370617",
   "#9d0208",
   "#faa307",
   "#ffba08"
  ],
  "year": 2022,
  "tags": [
   "space",
   "aurora",
   "plasma"
  ],
  "description": "A canvas-generated animated film exploring plasma arcs dancing. Every frame is drawn live in your browser — no video file, just mathematics, colour and motion. Best watched full-screen with the lights low.",
  "chapters": [
   {
    "at": 0,
    "label": "Opening"
   },
   {
    "at": 199,
    "label": "Development"
   },
   {
    "at": 399,
    "label": "Climax"
   },
   {
    "at": 594,
    "label": "Finale"
   }
  ]
 },
 {
  "id": "vid-143",
  "title": "Mapping Pendulum Wave Patterns — Part 4",
  "channel": "Atlas Moving Pictures",
  "category": "art",
  "scene": "fireflies",
  "duration": 265,
  "views": 963270,
  "likes": 44938,
  "seed": 17922,
  "palette": [
   "#14213d",
   "#fca311",
   "#e5e5e5",
   "#ffffff"
  ],
  "year": 2021,
  "tags": [
   "art",
   "fireflies",
   "pendulum"
  ],
  "description": "A canvas-generated animated film exploring pendulum wave patterns. Every frame is drawn live in your browser — no video file, just mathematics, colour and motion. Best watched full-screen with the lights low.",
  "chapters": [
   {
    "at": 0,
    "label": "Opening"
   },
   {
    "at": 87,
    "label": "Development"
   },
   {
    "at": 175,
    "label": "Climax"
   },
   {
    "at": 255,
    "label": "Finale"
   }
  ]
 },
 {
  "id": "vid-144",
  "title": "Dreaming of Soap Film Colours — Part 4",
  "channel": "Studio Aurora",
  "category": "city",
  "scene": "grid",
  "duration": 696,
  "views": 586423,
  "likes": 53064,
  "seed": 18013,
  "palette": [
   "#0d1b2a",
   "#415a77",
   "#e0e1dd",
   "#778da9"
  ],
  "year": 2022,
  "tags": [
   "city",
   "grid",
   "soap"
  ],
  "description": "A canvas-generated animated film exploring soap film colours. Every frame is drawn live in your browser — no video file, just mathematics, colour and motion. Best watched full-screen with the lights low.",
  "chapters": [
   {
    "at": 0,
    "label": "Opening"
   },
   {
    "at": 230,
    "label": "Development"
   },
   {
    "at": 459,
    "label": "Climax"
   },
   {
    "at": 686,
    "label": "Finale"
   }
  ]
 },
 {
  "id": "vid-145",
  "title": "A Slow Study of Ink In Water Clouds — Part 4",
  "channel": "Slow Earth Studio",
  "category": "ocean",
  "scene": "particles",
  "duration": 100,
  "views": 544898,
  "likes": 1888,
  "seed": 18104,
  "palette": [
   "#0b1026",
   "#3a86ff",
   "#ffbe0b",
   "#fb5607"
  ],
  "year": 2020,
  "tags": [
   "ocean",
   "particles",
   "ink"
  ],
  "description": "A canvas-generated animated film exploring ink in water clouds. Every frame is drawn live in your browser — no video file, just mathematics, colour and motion. Best watched full-screen with the lights low.",
  "chapters": [
   {
    "at": 0,
    "label": "Opening"
   },
   {
    "at": 33,
    "label": "Development"
   },
   {
    "at": 66,
    "label": "Climax"
   },
   {
    "at": 90,
    "label": "Finale"
   }
  ]
 },
 {
  "id": "vid-146",
  "title": "Field Notes: Smoke Ribbon Choreography — Part 4",
  "channel": "Orbital Films",
  "category": "abstract",
  "scene": "orbits",
  "duration": 685,
  "views": 1072438,
  "likes": 56478,
  "seed": 18195,
  "palette": [
   "#081c15",
   "#40916c",
   "#b7e4c7",
   "#fefae0"
  ],
  "year": 2021,
  "tags": [
   "abstract",
   "orbits",
   "smoke"
  ],
  "description": "A canvas-generated animated film exploring smoke ribbon choreography. Every frame is drawn live in your browser — no video file, just mathematics, colour and motion. Best watched full-screen with the lights low.",
  "chapters": [
   {
    "at": 0,
    "label": "Opening"
   },
   {
    "at": 226,
    "label": "Development"
   },
   {
    "at": 452,
    "label": "Climax"
   },
   {
    "at": 675,
    "label": "Finale"
   }
  ]
 },
 {
  "id": "vid-147",
  "title": "One Minute of Light Through Stained Glass — Part 4",
  "channel": "Canvas & Code",
  "category": "music",
  "scene": "waves",
  "duration": 101,
  "views": 354755,
  "likes": 87212,
  "seed": 18286,
  "palette": [
   "#1a0533",
   "#7209b7",
   "#f72585",
   "#4cc9f0"
  ],
  "year": 2026,
  "tags": [
   "music",
   "waves",
   "light"
  ],
  "description": "A canvas-generated animated film exploring light through stained glass. Every frame is drawn live in your browser — no video file, just mathematics, colour and motion. Best watched full-screen with the lights low.",
  "chapters": [
   {
    "at": 0,
    "label": "Opening"
   },
   {
    "at": 33,
    "label": "Development"
   },
   {
    "at": 67,
    "label": "Climax"
   },
   {
    "at": 91,
    "label": "Finale"
   }
  ]
 },
 {
  "id": "vid-148",
  "title": "The Geometry of Prism Rainbows Shifting — Part 4",
  "channel": "The Quiet Lens",
  "category": "science",
  "scene": "rain",
  "duration": 435,
  "views": 2122478,
  "likes": 87909,
  "seed": 18377,
  "palette": [
   "#22223b",
   "#9a8c98",
   "#f2e9e4",
   "#c9ada7"
  ],
  "year": 2022,
  "tags": [
   "science",
   "rain",
   "prism"
  ],
  "description": "A canvas-generated animated film exploring prism rainbows shifting. Every frame is drawn live in your browser — no video file, just mathematics, colour and motion. Best watched full-screen with the lights low.",
  "chapters": [
   {
    "at": 0,
    "label": "Opening"
   },
   {
    "at": 144,
    "label": "Development"
   },
   {
    "at": 287,
    "label": "Climax"
   },
   {
    "at": 425,
    "label": "Finale"
   }
  ]
 },
 {
  "id": "vid-149",
  "title": "Chasing Magnetic Field Lines — Part 4",
  "channel": "Prism Works",
  "category": "travel",
  "scene": "stars",
  "duration": 658,
  "views": 1016314,
  "likes": 38431,
  "seed": 18468,
  "palette": [
   "#03045e",
   "#0077b6",
   "#90e0ef",
   "#caf0f8"
  ],
  "year": 2020,
  "tags": [
   "travel",
   "stars",
   "magnetic"
  ],
  "description": "A canvas-generated animated film exploring magnetic field lines. Every frame is drawn live in your browser — no video file, just mathematics, colour and motion. Best watched full-screen with the lights low.",
  "chapters": [
   {
    "at": 0,
    "label": "Opening"
   },
   {
    "at": 217,
    "label": "Development"
   },
   {
    "at": 434,
    "label": "Climax"
   },
   {
    "at": 648,
    "label": "Finale"
   }
  ]
 },
 {
  "id": "vid-150",
  "title": "Inside Sound Waves In Sand — Part 4",
  "channel": "Field Recorder",
  "category": "shorts",
  "scene": "city",
  "duration": 25,
  "views": 1927485,
  "likes": 24314,
  "seed": 18559,
  "palette": [
   "#370617",
   "#9d0208",
   "#faa307",
   "#ffba08"
  ],
  "year": 2021,
  "tags": [
   "shorts",
   "city",
   "sound"
  ],
  "description": "A canvas-generated animated film exploring sound waves in sand. Every frame is drawn live in your browser — no video file, just mathematics, colour and motion. Best watched full-screen with the lights low.",
  "chapters": [
   {
    "at": 0,
    "label": "Opening"
   },
   {
    "at": 8,
    "label": "Development"
   },
   {
    "at": 16,
    "label": "Climax"
   },
   {
    "at": 15,
    "label": "Finale"
   }
  ]
 },
 {
  "id": "vid-151",
  "title": "Above Fractal Coastline Zoom — Part 4",
  "channel": "Night Sky Club",
  "category": "nature",
  "scene": "mountains",
  "duration": 320,
  "views": 1870323,
  "likes": 494,
  "seed": 18650,
  "palette": [
   "#14213d",
   "#fca311",
   "#e5e5e5",
   "#ffffff"
  ],
  "year": 2022,
  "tags": [
   "nature",
   "mountains",
   "fractal"
  ],
  "description": "A canvas-generated animated film exploring fractal coastline zoom. Every frame is drawn live in your browser — no video file, just mathematics, colour and motion. Best watched full-screen with the lights low.",
  "chapters": [
   {
    "at": 0,
    "label": "Opening"
   },
   {
    "at": 106,
    "label": "Development"
   },
   {
    "at": 211,
    "label": "Climax"
   },
   {
    "at": 310,
    "label": "Finale"
   }
  ]
 },
 {
  "id": "vid-152",
  "title": "Below Cellular Automata Bloom — Part 4",
  "channel": "Tidepool Media",
  "category": "space",
  "scene": "kaleidoscope",
  "duration": 417,
  "views": 1380016,
  "likes": 71726,
  "seed": 18741,
  "palette": [
   "#0d1b2a",
   "#415a77",
   "#e0e1dd",
   "#778da9"
  ],
  "year": 2022,
  "tags": [
   "space",
   "kaleidoscope",
   "cellular"
  ],
  "description": "A canvas-generated animated film exploring cellular automata bloom. Every frame is drawn live in your browser — no video file, just mathematics, colour and motion. Best watched full-screen with the lights low.",
  "chapters": [
   {
    "at": 0,
    "label": "Opening"
   },
   {
    "at": 138,
    "label": "Development"
   },
   {
    "at": 275,
    "label": "Climax"
   },
   {
    "at": 407,
    "label": "Finale"
   }
  ]
 },
 {
  "id": "vid-153",
  "title": "Watching Gravity Well Simulation — Part 4",
  "channel": "Generative Garden",
  "category": "art",
  "scene": "spiral",
  "duration": 295,
  "views": 144880,
  "likes": 40593,
  "seed": 18832,
  "palette": [
   "#0b1026",
   "#3a86ff",
   "#ffbe0b",
   "#fb5607"
  ],
  "year": 2021,
  "tags": [
   "art",
   "spiral",
   "gravity"
  ],
  "description": "A canvas-generated animated film exploring gravity well simulation. Every frame is drawn live in your browser — no video file, just mathematics, colour and motion. Best watched full-screen with the lights low.",
  "chapters": [
   {
    "at": 0,
    "label": "Opening"
   },
   {
    "at": 97,
    "label": "Development"
   },
   {
    "at": 195,
    "label": "Climax"
   },
   {
    "at": 285,
    "label": "Finale"
   }
  ]
 },
 {
  "id": "vid-154",
  "title": "Listening to Double Pendulum Chaos — Part 4",
  "channel": "Micro Worlds",
  "category": "city",
  "scene": "aurora",
  "duration": 410,
  "views": 767781,
  "likes": 160,
  "seed": 18923,
  "palette": [
   "#081c15",
   "#40916c",
   "#b7e4c7",
   "#fefae0"
  ],
  "year": 2022,
  "tags": [
   "city",
   "aurora",
   "double"
  ],
  "description": "A canvas-generated animated film exploring double pendulum chaos. Every frame is drawn live in your browser — no video file, just mathematics, colour and motion. Best watched full-screen with the lights low.",
  "chapters": [
   {
    "at": 0,
    "label": "Opening"
   },
   {
    "at": 135,
    "label": "Development"
   },
   {
    "at": 271,
    "label": "Climax"
   },
   {
    "at": 400,
    "label": "Finale"
   }
  ]
 },
 {
  "id": "vid-155",
  "title": "Mapping Wave Interference Tank — Part 4",
  "channel": "Atlas Moving Pictures",
  "category": "ocean",
  "scene": "fireflies",
  "duration": 435,
  "views": 352262,
  "likes": 62232,
  "seed": 19014,
  "palette": [
   "#1a0533",
   "#7209b7",
   "#f72585",
   "#4cc9f0"
  ],
  "year": 2022,
  "tags": [
   "ocean",
   "fireflies",
   "wave"
  ],
  "description": "A canvas-generated animated film exploring wave interference tank. Every frame is drawn live in your browser — no video file, just mathematics, colour and motion. Best watched full-screen with the lights low.",
  "chapters": [
   {
    "at": 0,
    "label": "Opening"
   },
   {
    "at": 144,
    "label": "Development"
   },
   {
    "at": 287,
    "label": "Climax"
   },
   {
    "at": 425,
    "label": "Finale"
   }
  ]
 },
 {
  "id": "vid-156",
  "title": "Dreaming of Laser Diffraction Art — Part 4",
  "channel": "Studio Aurora",
  "category": "abstract",
  "scene": "grid",
  "duration": 559,
  "views": 843371,
  "likes": 32549,
  "seed": 19105,
  "palette": [
   "#22223b",
   "#9a8c98",
   "#f2e9e4",
   "#c9ada7"
  ],
  "year": 2024,
  "tags": [
   "abstract",
   "grid",
   "laser"
  ],
  "description": "A canvas-generated animated film exploring laser diffraction art. Every frame is drawn live in your browser — no video file, just mathematics, colour and motion. Best watched full-screen with the lights low.",
  "chapters": [
   {
    "at": 0,
    "label": "Opening"
   },
   {
    "at": 184,
    "label": "Development"
   },
   {
    "at": 369,
    "label": "Climax"
   },
   {
    "at": 549,
    "label": "Finale"
   }
  ]
 },
 {
  "id": "vid-157",
  "title": "A Slow Study of Ferrofluid Spikes — Part 4",
  "channel": "Slow Earth Studio",
  "category": "music",
  "scene": "particles",
  "duration": 50,
  "views": 381459,
  "likes": 34645,
  "seed": 19196,
  "palette": [
   "#03045e",
   "#0077b6",
   "#90e0ef",
   "#caf0f8"
  ],
  "year": 2026,
  "tags": [
   "music",
   "particles",
   "ferrofluid"
  ],
  "description": "A canvas-generated animated film exploring ferrofluid spikes. Every frame is drawn live in your browser — no video file, just mathematics, colour and motion. Best watched full-screen with the lights low.",
  "chapters": [
   {
    "at": 0,
    "label": "Opening"
   },
   {
    "at": 16,
    "label": "Development"
   },
   {
    "at": 33,
    "label": "Climax"
   },
   {
    "at": 40,
    "label": "Finale"
   }
  ]
 },
 {
  "id": "vid-158",
  "title": "Field Notes: Dry Ice Waterfall — Part 4",
  "channel": "Orbital Films",
  "category": "science",
  "scene": "orbits",
  "duration": 136,
  "views": 603814,
  "likes": 52384,
  "seed": 19287,
  "palette": [
   "#370617",
   "#9d0208",
   "#faa307",
   "#ffba08"
  ],
  "year": 2024,
  "tags": [
   "science",
   "orbits",
   "dry"
  ],
  "description": "A canvas-generated animated film exploring dry ice waterfall. Every frame is drawn live in your browser — no video file, just mathematics, colour and motion. Best watched full-screen with the lights low.",
  "chapters": [
   {
    "at": 0,
    "label": "Opening"
   },
   {
    "at": 45,
    "label": "Development"
   },
   {
    "at": 90,
    "label": "Climax"
   },
   {
    "at": 126,
    "label": "Finale"
   }
  ]
 },
 {
  "id": "vid-159",
  "title": "One Minute of Bubble Cluster Physics — Part 4",
  "channel": "Canvas & Code",
  "category": "travel",
  "scene": "waves",
  "duration": 87,
  "views": 1652866,
  "likes": 2968,
  "seed": 19378,
  "palette": [
   "#14213d",
   "#fca311",
   "#e5e5e5",
   "#ffffff"
  ],
  "year": 2022,
  "tags": [
   "travel",
   "waves",
   "bubble"
  ],
  "description": "A canvas-generated animated film exploring bubble cluster physics. Every frame is drawn live in your browser — no video file, just mathematics, colour and motion. Best watched full-screen with the lights low.",
  "chapters": [
   {
    "at": 0,
    "label": "Opening"
   },
   {
    "at": 29,
    "label": "Development"
   },
   {
    "at": 57,
    "label": "Climax"
   },
   {
    "at": 77,
    "label": "Finale"
   }
  ]
 },
 {
  "id": "vid-160",
  "title": "The Geometry of Kinetic Sculpture Garden — Part 4",
  "channel": "The Quiet Lens",
  "category": "shorts",
  "scene": "rain",
  "duration": 25,
  "views": 1276494,
  "likes": 82552,
  "seed": 19469,
  "palette": [
   "#0d1b2a",
   "#415a77",
   "#e0e1dd",
   "#778da9"
  ],
  "year": 2021,
  "tags": [
   "shorts",
   "rain",
   "kinetic"
  ],
  "description": "A canvas-generated animated film exploring kinetic sculpture garden. Every frame is drawn live in your browser — no video file, just mathematics, colour and motion. Best watched full-screen with the lights low.",
  "chapters": [
   {
    "at": 0,
    "label": "Opening"
   },
   {
    "at": 8,
    "label": "Development"
   },
   {
    "at": 16,
    "label": "Climax"
   },
   {
    "at": 15,
    "label": "Finale"
   }
  ]
 },
 {
  "id": "vid-161",
  "title": "Chasing Aurora Over Frozen Lakes — Part 5",
  "channel": "Prism Works",
  "category": "nature",
  "scene": "stars",
  "duration": 131,
  "views": 2219981,
  "likes": 20369,
  "seed": 19560,
  "palette": [
   "#0b1026",
   "#3a86ff",
   "#ffbe0b",
   "#fb5607"
  ],
  "year": 2025,
  "tags": [
   "nature",
   "stars",
   "aurora"
  ],
  "description": "A canvas-generated animated film exploring aurora over frozen lakes. Every frame is drawn live in your browser — no video file, just mathematics, colour and motion. Best watched full-screen with the lights low.",
  "chapters": [
   {
    "at": 0,
    "label": "Opening"
   },
   {
    "at": 43,
    "label": "Development"
   },
   {
    "at": 86,
    "label": "Climax"
   },
   {
    "at": 121,
    "label": "Finale"
   }
  ]
 },
 {
  "id": "vid-162",
  "title": "Inside Coral Reef At Dawn — Part 5",
  "channel": "Field Recorder",
  "category": "space",
  "scene": "city",
  "duration": 655,
  "views": 1634150,
  "likes": 42767,
  "seed": 19651,
  "palette": [
   "#081c15",
   "#40916c",
   "#b7e4c7",
   "#fefae0"
  ],
  "year": 2025,
  "tags": [
   "space",
   "city",
   "coral"
  ],
  "description": "A canvas-generated animated film exploring coral reef at dawn. Every frame is drawn live in your browser — no video file, just mathematics, colour and motion. Best watched full-screen with the lights low.",
  "chapters": [
   {
    "at": 0,
    "label": "Opening"
   },
   {
    "at": 216,
    "label": "Development"
   },
   {
    "at": 432,
    "label": "Climax"
   },
   {
    "at": 645,
    "label": "Finale"
   }
  ]
 },
 {
  "id": "vid-163",
  "title": "Above City Rain At Midnight — Part 5",
  "channel": "Night Sky Club",
  "category": "art",
  "scene": "mountains",
  "duration": 551,
  "views": 627293,
  "likes": 37267,
  "seed": 19742,
  "palette": [
   "#1a0533",
   "#7209b7",
   "#f72585",
   "#4cc9f0"
  ],
  "year": 2025,
  "tags": [
   "art",
   "mountains",
   "city"
  ],
  "description": "A canvas-generated animated film exploring city rain at midnight. Every frame is drawn live in your browser — no video file, just mathematics, colour and motion. Best watched full-screen with the lights low.",
  "chapters": [
   {
    "at": 0,
    "label": "Opening"
   },
   {
    "at": 182,
    "label": "Development"
   },
   {
    "at": 364,
    "label": "Climax"
   },
   {
    "at": 541,
    "label": "Finale"
   }
  ]
 },
 {
  "id": "vid-164",
  "title": "Below Orbital Ballet Of Moons — Part 5",
  "channel": "Tidepool Media",
  "category": "city",
  "scene": "kaleidoscope",
  "duration": 678,
  "views": 607534,
  "likes": 5759,
  "seed": 19833,
  "palette": [
   "#22223b",
   "#9a8c98",
   "#f2e9e4",
   "#c9ada7"
  ],
  "year": 2026,
  "tags": [
   "city",
   "kaleidoscope",
   "orbital"
  ],
  "description": "A canvas-generated animated film exploring orbital ballet of moons. Every frame is drawn live in your browser — no video file, just mathematics, colour and motion. Best watched full-screen with the lights low.",
  "chapters": [
   {
    "at": 0,
    "label": "Opening"
   },
   {
    "at": 224,
    "label": "Development"
   },
   {
    "at": 447,
    "label": "Climax"
   },
   {
    "at": 668,
    "label": "Finale"
   }
  ]
 },
 {
  "id": "vid-165",
  "title": "Watching Desert Dunes In Wind — Part 5",
  "channel": "Generative Garden",
  "category": "ocean",
  "scene": "spiral",
  "duration": 570,
  "views": 1800782,
  "likes": 66282,
  "seed": 19924,
  "palette": [
   "#03045e",
   "#0077b6",
   "#90e0ef",
   "#caf0f8"
  ],
  "year": 2021,
  "tags": [
   "ocean",
   "spiral",
   "desert"
  ],
  "description": "A canvas-generated animated film exploring desert dunes in wind. Every frame is drawn live in your browser — no video file, just mathematics, colour and motion. Best watched full-screen with the lights low.",
  "chapters": [
   {
    "at": 0,
    "label": "Opening"
   },
   {
    "at": 188,
    "label": "Development"
   },
   {
    "at": 376,
    "label": "Climax"
   },
   {
    "at": 560,
    "label": "Finale"
   }
  ]
 },
 {
  "id": "vid-166",
  "title": "Listening to Forest Canopy After Rain — Part 5",
  "channel": "Micro Worlds",
  "category": "abstract",
  "scene": "aurora",
  "duration": 581,
  "views": 2115885,
  "likes": 74531,
  "seed": 20015,
  "palette": [
   "#370617",
   "#9d0208",
   "#faa307",
   "#ffba08"
  ],
  "year": 2026,
  "tags": [
   "abstract",
   "aurora",
   "forest"
  ],
  "description": "A canvas-generated animated film exploring forest canopy after rain. Every frame is drawn live in your browser — no video file, just mathematics, colour and motion. Best watched full-screen with the lights low.",
  "chapters": [
   {
    "at": 0,
    "label": "Opening"
   },
   {
    "at": 192,
    "label": "Development"
   },
   {
    "at": 383,
    "label": "Climax"
   },
   {
    "at": 571,
    "label": "Finale"
   }
  ]
 },
 {
  "id": "vid-167",
  "title": "Mapping Neon Grid Horizon — Part 5",
  "channel": "Atlas Moving Pictures",
  "category": "music",
  "scene": "fireflies",
  "duration": 61,
  "views": 964841,
  "likes": 11173,
  "seed": 20106,
  "palette": [
   "#14213d",
   "#fca311",
   "#e5e5e5",
   "#ffffff"
  ],
  "year": 2020,
  "tags": [
   "music",
   "fireflies",
   "neon"
  ],
  "description": "A canvas-generated animated film exploring neon grid horizon. Every frame is drawn live in your browser — no video file, just mathematics, colour and motion. Best watched full-screen with the lights low.",
  "chapters": [
   {
    "at": 0,
    "label": "Opening"
   },
   {
    "at": 20,
    "label": "Development"
   },
   {
    "at": 40,
    "label": "Climax"
   },
   {
    "at": 51,
    "label": "Finale"
   }
  ]
 },
 {
  "id": "vid-168",
  "title": "Dreaming of Paper Cranes In Flight — Part 5",
  "channel": "Studio Aurora",
  "category": "science",
  "scene": "grid",
  "duration": 87,
  "views": 558633,
  "likes": 83528,
  "seed": 20197,
  "palette": [
   "#0d1b2a",
   "#415a77",
   "#e0e1dd",
   "#778da9"
  ],
  "year": 2022,
  "tags": [
   "science",
   "grid",
   "paper"
  ],
  "description": "A canvas-generated animated film exploring paper cranes in flight. Every frame is drawn live in your browser — no video file, just mathematics, colour and motion. Best watched full-screen with the lights low.",
  "chapters": [
   {
    "at": 0,
    "label": "Opening"
   },
   {
    "at": 29,
    "label": "Development"
   },
   {
    "at": 57,
    "label": "Climax"
   },
   {
    "at": 77,
    "label": "Finale"
   }
  ]
 },
 {
  "id": "vid-169",
  "title": "A Slow Study of Tidal Pools Close Up — Part 5",
  "channel": "Slow Earth Studio",
  "category": "travel",
  "scene": "particles",
  "duration": 152,
  "views": 1580051,
  "likes": 59184,
  "seed": 20288,
  "palette": [
   "#0b1026",
   "#3a86ff",
   "#ffbe0b",
   "#fb5607"
  ],
  "year": 2024,
  "tags": [
   "travel",
   "particles",
   "tidal"
  ],
  "description": "A canvas-generated animated film exploring tidal pools close up. Every frame is drawn live in your browser — no video file, just mathematics, colour and motion. Best watched full-screen with the lights low.",
  "chapters": [
   {
    "at": 0,
    "label": "Opening"
   },
   {
    "at": 50,
    "label": "Development"
   },
   {
    "at": 100,
    "label": "Climax"
   },
   {
    "at": 142,
    "label": "Finale"
   }
  ]
 },
 {
  "id": "vid-170",
  "title": "Field Notes: Volcano Island Sunrise — Part 5",
  "channel": "Orbital Films",
  "category": "shorts",
  "scene": "orbits",
  "duration": 25,
  "views": 213388,
  "likes": 82302,
  "seed": 20379,
  "palette": [
   "#081c15",
   "#40916c",
   "#b7e4c7",
   "#fefae0"
  ],
  "year": 2020,
  "tags": [
   "shorts",
   "orbits",
   "volcano"
  ],
  "description": "A canvas-generated animated film exploring volcano island sunrise. Every frame is drawn live in your browser — no video file, just mathematics, colour and motion. Best watched full-screen with the lights low.",
  "chapters": [
   {
    "at": 0,
    "label": "Opening"
   },
   {
    "at": 8,
    "label": "Development"
   },
   {
    "at": 16,
    "label": "Climax"
   },
   {
    "at": 15,
    "label": "Finale"
   }
  ]
 },
 {
  "id": "vid-171",
  "title": "One Minute of Glacier Calving Slowly — Part 5",
  "channel": "Canvas & Code",
  "category": "nature",
  "scene": "waves",
  "duration": 686,
  "views": 2229437,
  "likes": 89236,
  "seed": 20470,
  "palette": [
   "#1a0533",
   "#7209b7",
   "#f72585",
   "#4cc9f0"
  ],
  "year": 2021,
  "tags": [
   "nature",
   "waves",
   "glacier"
  ],
  "description": "A canvas-generated animated film exploring glacier calving slowly. Every frame is drawn live in your browser — no video file, just mathematics, colour and motion. Best watched full-screen with the lights low.",
  "chapters": [
   {
    "at": 0,
    "label": "Opening"
   },
   {
    "at": 226,
    "label": "Development"
   },
   {
    "at": 453,
    "label": "Climax"
   },
   {
    "at": 676,
    "label": "Finale"
   }
  ]
 },
 {
  "id": "vid-172",
  "title": "The Geometry of Firefly Meadow — Part 5",
  "channel": "The Quiet Lens",
  "category": "space",
  "scene": "rain",
  "duration": 546,
  "views": 1106827,
  "likes": 454,
  "seed": 20561,
  "palette": [
   "#22223b",
   "#9a8c98",
   "#f2e9e4",
   "#c9ada7"
  ],
  "year": 2023,
  "tags": [
   "space",
   "rain",
   "firefly"
  ],
  "description": "A canvas-generated animated film exploring firefly meadow. Every frame is drawn live in your browser — no video file, just mathematics, colour and motion. Best watched full-screen with the lights low.",
  "chapters": [
   {
    "at": 0,
    "label": "Opening"
   },
   {
    "at": 180,
    "label": "Development"
   },
   {
    "at": 360,
    "label": "Climax"
   },
   {
    "at": 536,
    "label": "Finale"
   }
  ]
 },
 {
  "id": "vid-173",
  "title": "Chasing Monsoon Clouds Building — Part 5",
  "channel": "Prism Works",
  "category": "art",
  "scene": "stars",
  "duration": 116,
  "views": 2110013,
  "likes": 70169,
  "seed": 20652,
  "palette": [
   "#03045e",
   "#0077b6",
   "#90e0ef",
   "#caf0f8"
  ],
  "year": 2020,
  "tags": [
   "art",
   "stars",
   "monsoon"
  ],
  "description": "A canvas-generated animated film exploring monsoon clouds building. Every frame is drawn live in your browser — no video file, just mathematics, colour and motion. Best watched full-screen with the lights low.",
  "chapters": [
   {
    "at": 0,
    "label": "Opening"
   },
   {
    "at": 38,
    "label": "Development"
   },
   {
    "at": 77,
    "label": "Climax"
   },
   {
    "at": 106,
    "label": "Finale"
   }
  ]
 },
 {
  "id": "vid-174",
  "title": "Inside Harbour Fog Rolling In — Part 5",
  "channel": "Field Recorder",
  "category": "city",
  "scene": "city",
  "duration": 720,
  "views": 2206562,
  "likes": 8677,
  "seed": 20743,
  "palette": [
   "#370617",
   "#9d0208",
   "#faa307",
   "#ffba08"
  ],
  "year": 2025,
  "tags": [
   "city",
   "city",
   "harbour"
  ],
  "description": "A canvas-generated animated film exploring harbour fog rolling in. Every frame is drawn live in your browser — no video file, just mathematics, colour and motion. Best watched full-screen with the lights low.",
  "chapters": [
   {
    "at": 0,
    "label": "Opening"
   },
   {
    "at": 238,
    "label": "Development"
   },
   {
    "at": 475,
    "label": "Climax"
   },
   {
    "at": 710,
    "label": "Finale"
   }
  ]
 },
 {
  "id": "vid-175",
  "title": "Above Snowfall In Pine Forest — Part 5",
  "channel": "Night Sky Club",
  "category": "ocean",
  "scene": "mountains",
  "duration": 530,
  "views": 1058176,
  "likes": 9778,
  "seed": 20834,
  "palette": [
   "#14213d",
   "#fca311",
   "#e5e5e5",
   "#ffffff"
  ],
  "year": 2026,
  "tags": [
   "ocean",
   "mountains",
   "snowfall"
  ],
  "description": "A canvas-generated animated film exploring snowfall in pine forest. Every frame is drawn live in your browser — no video file, just mathematics, colour and motion. Best watched full-screen with the lights low.",
  "chapters": [
   {
    "at": 0,
    "label": "Opening"
   },
   {
    "at": 175,
    "label": "Development"
   },
   {
    "at": 350,
    "label": "Climax"
   },
   {
    "at": 520,
    "label": "Finale"
   }
  ]
 },
 {
  "id": "vid-176",
  "title": "Below River Delta From Above — Part 5",
  "channel": "Tidepool Media",
  "category": "abstract",
  "scene": "kaleidoscope",
  "duration": 316,
  "views": 985162,
  "likes": 26918,
  "seed": 20925,
  "palette": [
   "#0d1b2a",
   "#415a77",
   "#e0e1dd",
   "#778da9"
  ],
  "year": 2021,
  "tags": [
   "abstract",
   "kaleidoscope",
   "river"
  ],
  "description": "A canvas-generated animated film exploring river delta from above. Every frame is drawn live in your browser — no video file, just mathematics, colour and motion. Best watched full-screen with the lights low.",
  "chapters": [
   {
    "at": 0,
    "label": "Opening"
   },
   {
    "at": 104,
    "label": "Development"
   },
   {
    "at": 209,
    "label": "Climax"
   },
   {
    "at": 306,
    "label": "Finale"
   }
  ]
 },
 {
  "id": "vid-177",
  "title": "Watching Canyon Shadows Moving — Part 5",
  "channel": "Generative Garden",
  "category": "music",
  "scene": "spiral",
  "duration": 710,
  "views": 1931206,
  "likes": 64762,
  "seed": 21016,
  "palette": [
   "#0b1026",
   "#3a86ff",
   "#ffbe0b",
   "#fb5607"
  ],
  "year": 2026,
  "tags": [
   "music",
   "spiral",
   "canyon"
  ],
  "description": "A canvas-generated animated film exploring canyon shadows moving. Every frame is drawn live in your browser — no video file, just mathematics, colour and motion. Best watched full-screen with the lights low.",
  "chapters": [
   {
    "at": 0,
    "label": "Opening"
   },
   {
    "at": 234,
    "label": "Development"
   },
   {
    "at": 469,
    "label": "Climax"
   },
   {
    "at": 700,
    "label": "Finale"
   }
  ]
 },
 {
  "id": "vid-178",
  "title": "Listening to Star Trails Over Observatory — Part 5",
  "channel": "Micro Worlds",
  "category": "science",
  "scene": "aurora",
  "duration": 436,
  "views": 322270,
  "likes": 62804,
  "seed": 21107,
  "palette": [
   "#081c15",
   "#40916c",
   "#b7e4c7",
   "#fefae0"
  ],
  "year": 2025,
  "tags": [
   "science",
   "aurora",
   "star"
  ],
  "description": "A canvas-generated animated film exploring star trails over observatory. Every frame is drawn live in your browser — no video file, just mathematics, colour and motion. Best watched full-screen with the lights low.",
  "chapters": [
   {
    "at": 0,
    "label": "Opening"
   },
   {
    "at": 144,
    "label": "Development"
   },
   {
    "at": 288,
    "label": "Climax"
   },
   {
    "at": 426,
    "label": "Finale"
   }
  ]
 },
 {
  "id": "vid-179",
  "title": "Mapping Bioluminescent Bay — Part 5",
  "channel": "Atlas Moving Pictures",
  "category": "travel",
  "scene": "fireflies",
  "duration": 339,
  "views": 196473,
  "likes": 80888,
  "seed": 21198,
  "palette": [
   "#1a0533",
   "#7209b7",
   "#f72585",
   "#4cc9f0"
  ],
  "year": 2025,
  "tags": [
   "travel",
   "fireflies",
   "bioluminescent"
  ],
  "description": "A canvas-generated animated film exploring bioluminescent bay. Every frame is drawn live in your browser — no video file, just mathematics, colour and motion. Best watched full-screen with the lights low.",
  "chapters": [
   {
    "at": 0,
    "label": "Opening"
   },
   {
    "at": 112,
    "label": "Development"
   },
   {
    "at": 224,
    "label": "Climax"
   },
   {
    "at": 329,
    "label": "Finale"
   }
  ]
 },
 {
  "id": "vid-180",
  "title": "Dreaming of Autumn Leaves Spiralling — Part 5",
  "channel": "Studio Aurora",
  "category": "shorts",
  "scene": "grid",
  "duration": 25,
  "views": 832089,
  "likes": 10174,
  "seed": 21289,
  "palette": [
   "#22223b",
   "#9a8c98",
   "#f2e9e4",
   "#c9ada7"
  ],
  "year": 2024,
  "tags": [
   "shorts",
   "grid",
   "autumn"
  ],
  "description": "A canvas-generated animated film exploring autumn leaves spiralling. Every frame is drawn live in your browser — no video file, just mathematics, colour and motion. Best watched full-screen with the lights low.",
  "chapters": [
   {
    "at": 0,
    "label": "Opening"
   },
   {
    "at": 8,
    "label": "Development"
   },
   {
    "at": 16,
    "label": "Climax"
   },
   {
    "at": 15,
    "label": "Finale"
   }
  ]
 },
 {
  "id": "vid-181",
  "title": "A Slow Study of Ice Crystals Growing — Part 5",
  "channel": "Slow Earth Studio",
  "category": "nature",
  "scene": "particles",
  "duration": 195,
  "views": 1391956,
  "likes": 33304,
  "seed": 21380,
  "palette": [
   "#03045e",
   "#0077b6",
   "#90e0ef",
   "#caf0f8"
  ],
  "year": 2025,
  "tags": [
   "nature",
   "particles",
   "ice"
  ],
  "description": "A canvas-generated animated film exploring ice crystals growing. Every frame is drawn live in your browser — no video file, just mathematics, colour and motion. Best watched full-screen with the lights low.",
  "chapters": [
   {
    "at": 0,
    "label": "Opening"
   },
   {
    "at": 64,
    "label": "Development"
   },
   {
    "at": 129,
    "label": "Climax"
   },
   {
    "at": 185,
    "label": "Finale"
   }
  ]
 },
 {
  "id": "vid-182",
  "title": "Field Notes: Plasma Arcs Dancing — Part 5",
  "channel": "Orbital Films",
  "category": "space",
  "scene": "orbits",
  "duration": 356,
  "views": 2381765,
  "likes": 17510,
  "seed": 21471,
  "palette": [
   "#370617",
   "#9d0208",
   "#faa307",
   "#ffba08"
  ],
  "year": 2020,
  "tags": [
   "space",
   "orbits",
   "plasma"
  ],
  "description": "A canvas-generated animated film exploring plasma arcs dancing. Every frame is drawn live in your browser — no video file, just mathematics, colour and motion. Best watched full-screen with the lights low.",
  "chapters": [
   {
    "at": 0,
    "label": "Opening"
   },
   {
    "at": 117,
    "label": "Development"
   },
   {
    "at": 235,
    "label": "Climax"
   },
   {
    "at": 346,
    "label": "Finale"
   }
  ]
 },
 {
  "id": "vid-183",
  "title": "One Minute of Pendulum Wave Patterns — Part 5",
  "channel": "Canvas & Code",
  "category": "art",
  "scene": "waves",
  "duration": 538,
  "views": 254830,
  "likes": 63694,
  "seed": 21562,
  "palette": [
   "#14213d",
   "#fca311",
   "#e5e5e5",
   "#ffffff"
  ],
  "year": 2022,
  "tags": [
   "art",
   "waves",
   "pendulum"
  ],
  "description": "A canvas-generated animated film exploring pendulum wave patterns. Every frame is drawn live in your browser — no video file, just mathematics, colour and motion. Best watched full-screen with the lights low.",
  "chapters": [
   {
    "at": 0,
    "label": "Opening"
   },
   {
    "at": 178,
    "label": "Development"
   },
   {
    "at": 355,
    "label": "Climax"
   },
   {
    "at": 528,
    "label": "Finale"
   }
  ]
 },
 {
  "id": "vid-184",
  "title": "The Geometry of Soap Film Colours — Part 5",
  "channel": "The Quiet Lens",
  "category": "city",
  "scene": "rain",
  "duration": 146,
  "views": 913472,
  "likes": 88586,
  "seed": 21653,
  "palette": [
   "#0d1b2a",
   "#415a77",
   "#e0e1dd",
   "#778da9"
  ],
  "year": 2023,
  "tags": [
   "city",
   "rain",
   "soap"
  ],
  "description": "A canvas-generated animated film exploring soap film colours. Every frame is drawn live in your browser — no video file, just mathematics, colour and motion. Best watched full-screen with the lights low.",
  "chapters": [
   {
    "at": 0,
    "label": "Opening"
   },
   {
    "at": 48,
    "label": "Development"
   },
   {
    "at": 96,
    "label": "Climax"
   },
   {
    "at": 136,
    "label": "Finale"
   }
  ]
 },
 {
  "id": "vid-185",
  "title": "Chasing Ink In Water Clouds — Part 5",
  "channel": "Prism Works",
  "category": "ocean",
  "scene": "stars",
  "duration": 342,
  "views": 2166907,
  "likes": 37446,
  "seed": 21744,
  "palette": [
   "#0b1026",
   "#3a86ff",
   "#ffbe0b",
   "#fb5607"
  ],
  "year": 2023,
  "tags": [
   "ocean",
   "stars",
   "ink"
  ],
  "description": "A canvas-generated animated film exploring ink in water clouds. Every frame is drawn live in your browser — no video file, just mathematics, colour and motion. Best watched full-screen with the lights low.",
  "chapters": [
   {
    "at": 0,
    "label": "Opening"
   },
   {
    "at": 113,
    "label": "Development"
   },
   {
    "at": 226,
    "label": "Climax"
   },
   {
    "at": 332,
    "label": "Finale"
   }
  ]
 },
 {
  "id": "vid-186",
  "title": "Inside Smoke Ribbon Choreography — Part 5",
  "channel": "Field Recorder",
  "category": "abstract",
  "scene": "city",
  "duration": 522,
  "views": 1956368,
  "likes": 15552,
  "seed": 21835,
  "palette": [
   "#081c15",
   "#40916c",
   "#b7e4c7",
   "#fefae0"
  ],
  "year": 2024,
  "tags": [
   "abstract",
   "city",
   "smoke"
  ],
  "description": "A canvas-generated animated film exploring smoke ribbon choreography. Every frame is drawn live in your browser — no video file, just mathematics, colour and motion. Best watched full-screen with the lights low.",
  "chapters": [
   {
    "at": 0,
    "label": "Opening"
   },
   {
    "at": 172,
    "label": "Development"
   },
   {
    "at": 345,
    "label": "Climax"
   },
   {
    "at": 512,
    "label": "Finale"
   }
  ]
 },
 {
  "id": "vid-187",
  "title": "Above Light Through Stained Glass — Part 5",
  "channel": "Night Sky Club",
  "category": "music",
  "scene": "mountains",
  "duration": 249,
  "views": 1307658,
  "likes": 11273,
  "seed": 21926,
  "palette": [
   "#1a0533",
   "#7209b7",
   "#f72585",
   "#4cc9f0"
  ],
  "year": 2023,
  "tags": [
   "music",
   "mountains",
   "light"
  ],
  "description": "A canvas-generated animated film exploring light through stained glass. Every frame is drawn live in your browser — no video file, just mathematics, colour and motion. Best watched full-screen with the lights low.",
  "chapters": [
   {
    "at": 0,
    "label": "Opening"
   },
   {
    "at": 82,
    "label": "Development"
   },
   {
    "at": 164,
    "label": "Climax"
   },
   {
    "at": 239,
    "label": "Finale"
   }
  ]
 },
 {
  "id": "vid-188",
  "title": "Below Prism Rainbows Shifting — Part 5",
  "channel": "Tidepool Media",
  "category": "science",
  "scene": "kaleidoscope",
  "duration": 62,
  "views": 1215023,
  "likes": 60178,
  "seed": 22017,
  "palette": [
   "#22223b",
   "#9a8c98",
   "#f2e9e4",
   "#c9ada7"
  ],
  "year": 2020,
  "tags": [
   "science",
   "kaleidoscope",
   "prism"
  ],
  "description": "A canvas-generated animated film exploring prism rainbows shifting. Every frame is drawn live in your browser — no video file, just mathematics, colour and motion. Best watched full-screen with the lights low.",
  "chapters": [
   {
    "at": 0,
    "label": "Opening"
   },
   {
    "at": 20,
    "label": "Development"
   },
   {
    "at": 41,
    "label": "Climax"
   },
   {
    "at": 52,
    "label": "Finale"
   }
  ]
 },
 {
  "id": "vid-189",
  "title": "Watching Magnetic Field Lines — Part 5",
  "channel": "Generative Garden",
  "category": "travel",
  "scene": "spiral",
  "duration": 563,
  "views": 1885533,
  "likes": 35233,
  "seed": 22108,
  "palette": [
   "#03045e",
   "#0077b6",
   "#90e0ef",
   "#caf0f8"
  ],
  "year": 2023,
  "tags": [
   "travel",
   "spiral",
   "magnetic"
  ],
  "description": "A canvas-generated animated film exploring magnetic field lines. Every frame is drawn live in your browser — no video file, just mathematics, colour and motion. Best watched full-screen with the lights low.",
  "chapters": [
   {
    "at": 0,
    "label": "Opening"
   },
   {
    "at": 186,
    "label": "Development"
   },
   {
    "at": 372,
    "label": "Climax"
   },
   {
    "at": 553,
    "label": "Finale"
   }
  ]
 },
 {
  "id": "vid-190",
  "title": "Listening to Sound Waves In Sand — Part 5",
  "channel": "Micro Worlds",
  "category": "shorts",
  "scene": "aurora",
  "duration": 25,
  "views": 880521,
  "likes": 27638,
  "seed": 22199,
  "palette": [
   "#370617",
   "#9d0208",
   "#faa307",
   "#ffba08"
  ],
  "year": 2020,
  "tags": [
   "shorts",
   "aurora",
   "sound"
  ],
  "description": "A canvas-generated animated film exploring sound waves in sand. Every frame is drawn live in your browser — no video file, just mathematics, colour and motion. Best watched full-screen with the lights low.",
  "chapters": [
   {
    "at": 0,
    "label": "Opening"
   },
   {
    "at": 8,
    "label": "Development"
   },
   {
    "at": 16,
    "label": "Climax"
   },
   {
    "at": 15,
    "label": "Finale"
   }
  ]
 },
 {
  "id": "vid-191",
  "title": "Mapping Fractal Coastline Zoom — Part 5",
  "channel": "Atlas Moving Pictures",
  "category": "nature",
  "scene": "fireflies",
  "duration": 640,
  "views": 379158,
  "likes": 18598,
  "seed": 22290,
  "palette": [
   "#14213d",
   "#fca311",
   "#e5e5e5",
   "#ffffff"
  ],
  "year": 2025,
  "tags": [
   "nature",
   "fireflies",
   "fractal"
  ],
  "description": "A canvas-generated animated film exploring fractal coastline zoom. Every frame is drawn live in your browser — no video file, just mathematics, colour and motion. Best watched full-screen with the lights low.",
  "chapters": [
   {
    "at": 0,
    "label": "Opening"
   },
   {
    "at": 211,
    "label": "Development"
   },
   {
    "at": 422,
    "label": "Climax"
   },
   {
    "at": 630,
    "label": "Finale"
   }
  ]
 },
 {
  "id": "vid-192",
  "title": "Dreaming of Cellular Automata Bloom — Part 5",
  "channel": "Studio Aurora",
  "category": "space",
  "scene": "grid",
  "duration": 581,
  "views": 1098506,
  "likes": 47147,
  "seed": 22381,
  "palette": [
   "#0d1b2a",
   "#415a77",
   "#e0e1dd",
   "#778da9"
  ],
  "year": 2021,
  "tags": [
   "space",
   "grid",
   "cellular"
  ],
  "description": "A canvas-generated animated film exploring cellular automata bloom. Every frame is drawn live in your browser — no video file, just mathematics, colour and motion. Best watched full-screen with the lights low.",
  "chapters": [
   {
    "at": 0,
    "label": "Opening"
   },
   {
    "at": 192,
    "label": "Development"
   },
   {
    "at": 383,
    "label": "Climax"
   },
   {
    "at": 571,
    "label": "Finale"
   }
  ]
 },
 {
  "id": "vid-193",
  "title": "A Slow Study of Gravity Well Simulation — Part 5",
  "channel": "Slow Earth Studio",
  "category": "art",
  "scene": "particles",
  "duration": 662,
  "views": 2134228,
  "likes": 36663,
  "seed": 22472,
  "palette": [
   "#0b1026",
   "#3a86ff",
   "#ffbe0b",
   "#fb5607"
  ],
  "year": 2020,
  "tags": [
   "art",
   "particles",
   "gravity"
  ],
  "description": "A canvas-generated animated film exploring gravity well simulation. Every frame is drawn live in your browser — no video file, just mathematics, colour and motion. Best watched full-screen with the lights low.",
  "chapters": [
   {
    "at": 0,
    "label": "Opening"
   },
   {
    "at": 218,
    "label": "Development"
   },
   {
    "at": 437,
    "label": "Climax"
   },
   {
    "at": 652,
    "label": "Finale"
   }
  ]
 },
 {
  "id": "vid-194",
  "title": "Field Notes: Double Pendulum Chaos — Part 5",
  "channel": "Orbital Films",
  "category": "city",
  "scene": "orbits",
  "duration": 418,
  "views": 970893,
  "likes": 65279,
  "seed": 22563,
  "palette": [
   "#081c15",
   "#40916c",
   "#b7e4c7",
   "#fefae0"
  ],
  "year": 2023,
  "tags": [
   "city",
   "orbits",
   "double"
  ],
  "description": "A canvas-generated animated film exploring double pendulum chaos. Every frame is drawn live in your browser — no video file, just mathematics, colour and motion. Best watched full-screen with the lights low.",
  "chapters": [
   {
    "at": 0,
    "label": "Opening"
   },
   {
    "at": 138,
    "label": "Development"
   },
   {
    "at": 276,
    "label": "Climax"
   },
   {
    "at": 408,
    "label": "Finale"
   }
  ]
 },
 {
  "id": "vid-195",
  "title": "One Minute of Wave Interference Tank — Part 5",
  "channel": "Canvas & Code",
  "category": "ocean",
  "scene": "waves",
  "duration": 448,
  "views": 104563,
  "likes": 20869,
  "seed": 22654,
  "palette": [
   "#1a0533",
   "#7209b7",
   "#f72585",
   "#4cc9f0"
  ],
  "year": 2020,
  "tags": [
   "ocean",
   "waves",
   "wave"
  ],
  "description": "A canvas-generated animated film exploring wave interference tank. Every frame is drawn live in your browser — no video file, just mathematics, colour and motion. Best watched full-screen with the lights low.",
  "chapters": [
   {
    "at": 0,
    "label": "Opening"
   },
   {
    "at": 148,
    "label": "Development"
   },
   {
    "at": 296,
    "label": "Climax"
   },
   {
    "at": 438,
    "label": "Finale"
   }
  ]
 },
 {
  "id": "vid-196",
  "title": "The Geometry of Laser Diffraction Art — Part 5",
  "channel": "The Quiet Lens",
  "category": "abstract",
  "scene": "rain",
  "duration": 548,
  "views": 1891025,
  "likes": 53159,
  "seed": 22745,
  "palette": [
   "#22223b",
   "#9a8c98",
   "#f2e9e4",
   "#c9ada7"
  ],
  "year": 2022,
  "tags": [
   "abstract",
   "rain",
   "laser"
  ],
  "description": "A canvas-generated animated film exploring laser diffraction art. Every frame is drawn live in your browser — no video file, just mathematics, colour and motion. Best watched full-screen with the lights low.",
  "chapters": [
   {
    "at": 0,
    "label": "Opening"
   },
   {
    "at": 181,
    "label": "Development"
   },
   {
    "at": 362,
    "label": "Climax"
   },
   {
    "at": 538,
    "label": "Finale"
   }
  ]
 }
];
function seeded(seed){var s=seed>>>0||1;return function(){s=(s*1664525+1013904223)>>>0;return s/4294967296;};}
function formatTime(sec){sec=Math.max(0,Math.floor(sec||0));var h=Math.floor(sec/3600),m=Math.floor(sec%3600/60),s=sec%60;
  return(h?h+':'+String(m).padStart(2,'0'):m)+':'+String(s).padStart(2,'0');}
function formatViews(n){if(n>=1e6)return(n/1e6).toFixed(1).replace(/\.0$/,'')+'M';if(n>=1e3)return(n/1e3).toFixed(1).replace(/\.0$/,'')+'K';return String(n);}
function videoById(id){for(var i=0;i<VIDEOS.length;i++)if(VIDEOS[i].id===id)return VIDEOS[i];return null;}
function categoryById(id){for(var i=0;i<CATEGORIES.length;i++)if(CATEGORIES[i].id===id)return CATEGORIES[i];return CATEGORIES[0];}
function searchVideos(q,cat){q=String(q||'').toLowerCase();
  return VIDEOS.filter(function(v){return(!cat||cat==='all'||v.category===cat)&&
   (!q||(v.title+' '+v.channel+' '+v.tags.join(' ')+' '+v.description).toLowerCase().indexOf(q)>=0);});}
function sortVideos(list,mode){var a=list.slice();
  if(mode==='views')a.sort(function(x,y){return y.views-x.views;});
  else if(mode==='likes')a.sort(function(x,y){return y.likes-x.likes;});
  else if(mode==='short')a.sort(function(x,y){return x.duration-y.duration;});
  else if(mode==='long')a.sort(function(x,y){return y.duration-x.duration;});
  else if(mode==='title')a.sort(function(x,y){return x.title.localeCompare(y.title);});
  else a.sort(function(x,y){return y.year-x.year||y.views-x.views;});return a;}
function categoryCounts(){var c={};VIDEOS.forEach(function(v){c[v.category]=(c[v.category]||0)+1;});return c;}
function recommendations(video,n){if(!video)return sortVideos(VIDEOS,'views').slice(0,n||8);
  return VIDEOS.filter(function(v){return v.id!==video.id;}).map(function(v){var s=0;
    if(v.category===video.category)s+=5;if(v.scene===video.scene)s+=3;if(v.channel===video.channel)s+=3;
    v.tags.forEach(function(t){if(video.tags.indexOf(t)>=0)s+=1;});
    s+=Math.min(3,v.views/800000);return{v:v,s:s};})
   .sort(function(a,b){return b.s-a.s;}).slice(0,n||8).map(function(x){return x.v;});}
function chapterAt(video,sec){var cur=video.chapters[0];video.chapters.forEach(function(c){if(sec>=c.at)cur=c;});return cur;}
function progressPct(sec,dur){return dur?Math.max(0,Math.min(100,sec/dur*100)):0;}
function toggleInList(list,id){var i=list.indexOf(id);if(i>=0)list.splice(i,1);else list.push(id);return list;}
function watchStats(history){var sec=0,byCat={};history.forEach(function(x){var v=videoById(x.id);if(v){sec+=x.seconds||0;byCat[v.category]=(byCat[v.category]||0)+1;}});
  return{count:history.length,seconds:sec,byCategory:byCat};}
/* Pure scene model: returns drawable shapes for time t (seconds), unit space 0..1 */
function sceneShapes(video,t){var rnd=seeded(video.seed),shapes=[],pal=video.palette,scene=video.scene,i;
  function col(k){return pal[1+(k%(pal.length-1))];}
  if(scene==='particles'||scene==='fireflies'){for(i=0;i<90;i++){var x0=rnd(),y0=rnd(),sp=0.01+rnd()*0.05,ph=rnd()*6.28;
    shapes.push({type:'circle',x:(x0+t*sp)%1,y:y0+Math.sin(t*0.7+ph)*0.04,r:0.004+rnd()*0.012,color:col(i),
      alpha:scene==='fireflies'?0.35+0.65*Math.abs(Math.sin(t*1.3+ph)):0.85});}}
  else if(scene==='orbits'||scene==='stars'){shapes.push({type:'circle',x:0.5,y:0.5,r:0.05,color:pal[2],alpha:1});
    for(i=0;i<7;i++){var rad=0.09+i*0.055,ang=t*(0.5-i*0.05)+rnd()*6.28;
      shapes.push({type:'ring',x:0.5,y:0.5,r:rad,color:col(i),alpha:0.25});
      shapes.push({type:'circle',x:0.5+Math.cos(ang)*rad,y:0.5+Math.sin(ang)*rad*0.62,r:0.012+rnd()*0.014,color:col(i+1),alpha:1});}
    for(i=0;i<70;i++)shapes.push({type:'circle',x:rnd(),y:rnd(),r:0.0025,color:'#ffffff',alpha:0.3+0.7*Math.abs(Math.sin(t*2+i))});}
  else if(scene==='waves'){for(i=0;i<9;i++){var pts=[];for(var x=0;x<=40;x++){pts.push([x/40,0.25+i*0.07+Math.sin(x*0.35+t*(1+i*0.13)+i)*0.035]);}
    shapes.push({type:'polyline',points:pts,color:col(i),alpha:0.75,width:2.5});}}
  else if(scene==='rain'){for(i=0;i<130;i++){var rx=rnd(),ry=(rnd()+t*(0.35+rnd()*0.4))%1;
    shapes.push({type:'line',x1:rx,y1:ry,x2:rx-0.012,y2:ry+0.045,color:col(i),alpha:0.55,width:1.4});}}
  else if(scene==='city'){for(i=0;i<26;i++){var bw=0.03+rnd()*0.035,bh=0.22+rnd()*0.5,bx=i/26;
    shapes.push({type:'rect',x:bx,y:1-bh,w:bw,h:bh,color:pal[0],alpha:0.92});
    for(var wy=0;wy<7;wy++)for(var wx=0;wx<3;wx++){var lit=seeded(video.seed+i*31+wy*7+wx)();
      if(lit>0.45)shapes.push({type:'rect',x:bx+0.006+wx*bw/3,y:1-bh+0.03+wy*bh/8,w:0.007,h:0.014,
        color:pal[2],alpha:0.35+0.65*Math.abs(Math.sin(t*0.4+i+wy))});}}
    shapes.push({type:'circle',x:0.82,y:0.16,r:0.045,color:'#f5f3ce',alpha:1});}
  else if(scene==='mountains'){for(i=0;i<5;i++){var pts2=[[0,1]];var base=0.45+i*0.11;
      for(var x2=0;x2<=20;x2++){var hgt=Math.abs(Math.sin(x2*0.7+i*2.1+video.seed%7))*0.22*(1-i*0.12);
        pts2.push([x2/20,base-hgt+Math.sin(t*0.05+i)*0.004]);}
      pts2.push([1,1]);shapes.push({type:'polygon',points:pts2,color:col(i),alpha:0.35+i*0.15});}
    shapes.push({type:'circle',x:0.2+0.6*((t*0.004)%1),y:0.24-Math.sin(((t*0.004)%1)*3.14)*0.1,r:0.04,color:pal[2],alpha:1});}
  else if(scene==='kaleidoscope'){for(i=0;i<12;i++){var a=i/12*6.283+t*0.25;
      for(var k=0;k<5;k++){var rr=0.08+k*0.075;
        shapes.push({type:'circle',x:0.5+Math.cos(a+k*0.35)*rr,y:0.5+Math.sin(a+k*0.35)*rr,
          r:0.02+0.014*Math.sin(t*2+k),color:col(i+k),alpha:0.8});}}}
  else if(scene==='spiral'){for(i=0;i<220;i++){var th=i*0.16+t*0.6,rr2=0.012+i*0.0021;
      shapes.push({type:'circle',x:0.5+Math.cos(th)*rr2,y:0.5+Math.sin(th)*rr2*0.78,
        r:0.004+0.006*(i/220),color:col(Math.floor(i/28)),alpha:0.9});}}
  else if(scene==='aurora'){for(i=0;i<6;i++){var pts3=[];for(var x3=0;x3<=40;x3++){
        pts3.push([x3/40,0.18+i*0.055+Math.sin(x3*0.28+t*0.8+i*1.3)*0.06+Math.sin(x3*0.09-t*0.4)*0.03]);}
      shapes.push({type:'polyline',points:pts3,color:col(i),alpha:0.5,width:14-i*1.6});}
    for(i=0;i<80;i++)shapes.push({type:'circle',x:rnd(),y:rnd()*0.8,r:0.0022,color:'#fff',alpha:0.8});}
  else if(scene==='grid'){for(i=0;i<=14;i++){var gx=i/14;
      shapes.push({type:'line',x1:0.5+(gx-0.5)*0.25,y1:0.55,x2:gx,y2:1,color:col(1),alpha:0.7,width:1.6});}
    for(i=0;i<10;i++){var gy=0.55+Math.pow(((i/10)+(t*0.06)%0.1),1.6)*0.55;
      shapes.push({type:'line',x1:0,y1:gy,x2:1,y2:gy,color:col(2),alpha:0.7,width:1.6});}
    shapes.push({type:'circle',x:0.5,y:0.42,r:0.13,color:pal[2],alpha:0.95});}
  else{for(i=0;i<60;i++)shapes.push({type:'circle',x:rnd(),y:rnd(),r:0.01+rnd()*0.03,color:col(i),alpha:0.6});}
  return shapes;}
function drawScene(g,video,t,w,h){var grad=g.createLinearGradient(0,0,0,h);
  grad.addColorStop(0,video.palette[0]);grad.addColorStop(1,video.palette[1]);
  g.fillStyle=grad;g.fillRect(0,0,w,h);
  sceneShapes(video,t).forEach(function(s){g.globalAlpha=s.alpha==null?1:s.alpha;
    if(s.type==='circle'){g.fillStyle=s.color;g.beginPath();g.arc(s.x*w,s.y*h,Math.max(1,s.r*Math.min(w,h)),0,6.283);g.fill();}
    else if(s.type==='ring'){g.strokeStyle=s.color;g.lineWidth=1.2;g.beginPath();
      g.ellipse(s.x*w,s.y*h,s.r*w,s.r*h*0.62,0,0,6.283);g.stroke();}
    else if(s.type==='rect'){g.fillStyle=s.color;g.fillRect(s.x*w,s.y*h,s.w*w,s.h*h);}
    else if(s.type==='line'){g.strokeStyle=s.color;g.lineWidth=s.width||1.5;g.beginPath();
      g.moveTo(s.x1*w,s.y1*h);g.lineTo(s.x2*w,s.y2*h);g.stroke();}
    else if(s.type==='polyline'||s.type==='polygon'){g.beginPath();
      s.points.forEach(function(p,i){if(i===0)g.moveTo(p[0]*w,p[1]*h);else g.lineTo(p[0]*w,p[1]*h);});
      if(s.type==='polygon'){g.closePath();g.fillStyle=s.color;g.fill();}
      else{g.strokeStyle=s.color;g.lineWidth=s.width||2;g.lineJoin='round';g.stroke();}}});
  g.globalAlpha=1;}
var Module={CATEGORIES:CATEGORIES,VIDEOS:VIDEOS,seeded:seeded,formatTime:formatTime,formatViews:formatViews,videoById:videoById,
 categoryById:categoryById,searchVideos:searchVideos,sortVideos:sortVideos,categoryCounts:categoryCounts,recommendations:recommendations,
 chapterAt:chapterAt,progressPct:progressPct,toggleInList:toggleInList,watchStats:watchStats,sceneShapes:sceneShapes,drawScene:drawScene};
/* ---------- UI ---------- */
function h(tag,cls,text){var e=document.createElement(tag);if(cls)e.className=cls;if(text!=null)e.textContent=text;return e;}
function btn(label,cls,fn){var b=h('button','appsb-btn '+(cls||''),label);b.type='button';b.addEventListener('click',fn);return b;}
function open(el,ctx){ctx=ctx||{};var storage=ctx.storage||null;
  function get(k,d){try{return storage?storage.get(k,d):d;}catch(e){return d;}}
  function set(k,v){try{if(storage)storage.set(k,v);}catch(e){}}
  var liked=get('videos-liked',[]),saved=get('videos-saved',[]),history=get('videos-history',[]),resume=get('videos-resume',{});
  var cat='all',query='',sortMode='views',view='home',current=null,playing=false,pos=0,speed=1,raf=null,lastTs=0,queue=[];
  el.innerHTML='';var root=h('div','appsb-root appsb-videos');el.appendChild(root);
  var side=h('aside','appsb-side'),main=h('section','appsb-main');root.appendChild(side);root.appendChild(main);
  function thumb(v,w,hgt){var c=h('canvas','appsb-thumb');c.width=w||320;c.height=hgt||180;
    drawScene(c.getContext('2d'),v,(v.seed%40)+3,c.width,c.height);return c;}
  function card(v){var cardEl=h('div','appsb-video-card');cardEl.appendChild(thumb(v));
    var dur=h('span','appsb-duration',formatTime(v.duration));cardEl.appendChild(dur);
    cardEl.appendChild(h('div','appsb-card-title',v.title));
    cardEl.appendChild(h('div','appsb-muted appsb-small',v.channel+' · '+formatViews(v.views)+' views · '+v.year));
    cardEl.addEventListener('click',function(){play(v);});return cardEl;}
  function renderSide(){side.innerHTML='';side.appendChild(h('h2','appsb-h','🎬 Videos'));
    [['home','🏠 Home'],['shorts','⚡ Shorts'],['saved','🔖 Saved'],['liked','♥ Liked'],['history','🕘 History']].forEach(function(v){
      side.appendChild(btn(v[1],'appsb-nav'+(view===v[0]?' appsb-active':''),function(){view=v[0];render();}));});
    side.appendChild(h('h3','appsb-sub','Categories'));var counts=categoryCounts();
    [{id:'all',name:'All',color:'#888'}].concat(CATEGORIES).forEach(function(c){
      var b=btn('','appsb-folder'+(cat===c.id?' appsb-active':''),function(){cat=c.id;view='home';render();});
      var dot=h('span','appsb-dot');dot.style.background=c.color;b.appendChild(dot);
      b.appendChild(h('span','',c.name));b.appendChild(h('span','appsb-count',String(c.id==='all'?VIDEOS.length:counts[c.id]||0)));
      side.appendChild(b);});
    side.appendChild(h('div','appsb-muted appsb-small',VIDEOS.length+' canvas-generated films · zero video files'));}
  function renderMain(){main.innerHTML='';
    if(current)renderPlayer();
    if(view==='home'){var bar=h('div','appsb-toolbar');
      var search=h('input','appsb-search');search.placeholder='Search films, channels, tags…';search.value=query;
      search.addEventListener('input',function(){query=search.value;renderMain();
        var s=main.querySelector('.appsb-search');if(s){s.focus();s.setSelectionRange(s.value.length,s.value.length);}});
      bar.appendChild(search);
      var ssel=h('select','appsb-select');['views','likes','newest','short','long','title'].forEach(function(m){
        var o=h('option','',m);o.value=m;if(m===sortMode)o.selected=true;ssel.appendChild(o);});
      ssel.addEventListener('change',function(){sortMode=ssel.value;renderMain();});bar.appendChild(ssel);
      main.appendChild(bar);
      var list=sortVideos(searchVideos(query,cat),sortMode);
      main.appendChild(h('div','appsb-muted appsb-small',list.length+' films'));
      var grid=h('div','appsb-video-grid');list.slice(0,60).forEach(function(v){grid.appendChild(card(v));});
      main.appendChild(grid);
      if(list.length>60)main.appendChild(h('p','appsb-muted','Showing 60 — search or pick a category for more.'));}
    else if(view==='shorts'){main.appendChild(h('h3','appsb-sub','⚡ Shorts — tap to play'));
      var grid2=h('div','appsb-shorts-grid');
      VIDEOS.filter(function(v){return v.category==='shorts'||v.duration<=60;}).slice(0,40).forEach(function(v){
        var c=h('div','appsb-short-card');c.appendChild(thumb(v,180,320));
        c.appendChild(h('div','appsb-small',v.title));c.appendChild(h('div','appsb-muted appsb-small',formatViews(v.views)+' views'));
        c.addEventListener('click',function(){play(v);});grid2.appendChild(c);});
      main.appendChild(grid2);}
    else{var ids=view==='saved'?saved:view==='liked'?liked:history.map(function(x){return x.id;});
      main.appendChild(h('h3','appsb-sub',view==='saved'?'🔖 Saved':view==='liked'?'♥ Liked':'🕘 Watch history'));
      var vids=ids.map(videoById).filter(Boolean);
      if(view==='history'){var st=watchStats(history);
        main.appendChild(h('p','appsb-muted',st.count+' watches · '+formatTime(st.seconds)+' watched'));
        main.appendChild(btn('Clear history','appsb-danger',function(){history=[];set('videos-history',history);render();}));}
      if(!vids.length)main.appendChild(h('p','appsb-muted','Nothing here yet.'));
      var grid3=h('div','appsb-video-grid');vids.forEach(function(v){grid3.appendChild(card(v));});main.appendChild(grid3);}
    if(current)startLoop();}
  function renderPlayer(){var v=current;var wrap=h('div','appsb-player');
    var canvas=h('canvas','appsb-screen');canvas.width=960;canvas.height=540;wrap.appendChild(canvas);
    canvas.addEventListener('click',function(){playing=!playing;lastTs=0;renderMain();});
    var prog=h('div','appsb-progress');var fill=h('div','appsb-progress-fill');
    fill.style.width=progressPct(pos,v.duration)+'%';prog.appendChild(fill);
    prog.addEventListener('click',function(e){var r=prog.getBoundingClientRect();
      pos=v.duration*Math.max(0,Math.min(1,(e.clientX-r.left)/r.width));drawFrame();updateLabels();});
    wrap.appendChild(prog);
    var controls=h('div','appsb-controls');
    controls.appendChild(btn(playing?'⏸ Pause':'▶ Play','appsb-primary',function(){playing=!playing;lastTs=0;renderMain();}));
    controls.appendChild(btn('⏪ 10s','',function(){pos=Math.max(0,pos-10);drawFrame();updateLabels();}));
    controls.appendChild(btn('10s ⏩','',function(){pos=Math.min(v.duration,pos+10);drawFrame();updateLabels();}));
    [0.5,1,1.5,2].forEach(function(s){controls.appendChild(btn(s+'×','appsb-small-btn'+(speed===s?' appsb-active':''),function(){speed=s;renderMain();}));});
    controls.appendChild(h('span','appsb-time appsb-muted',formatTime(pos)+' / '+formatTime(v.duration)));
    controls.appendChild(btn('⛶ Fullscreen','',function(){if(canvas.requestFullscreen)canvas.requestFullscreen();}));
    controls.appendChild(btn('✕ Close','',function(){stopAndSave();current=null;playing=false;render();}));
    wrap.appendChild(controls);
    wrap.appendChild(h('h3','appsb-player-title',v.title));
    wrap.appendChild(h('div','appsb-muted',v.channel+' · '+formatViews(v.views)+' views · '+categoryById(v.category).name+' · scene: '+v.scene));
    var actions=h('div','appsb-toolbar');
    actions.appendChild(btn((liked.indexOf(v.id)>=0?'♥ Liked':'♡ Like')+' ('+formatViews(v.likes+(liked.indexOf(v.id)>=0?1:0))+')','',function(){
      toggleInList(liked,v.id);set('videos-liked',liked);renderMain();}));
    actions.appendChild(btn(saved.indexOf(v.id)>=0?'🔖 Saved':'🔖 Save','',function(){toggleInList(saved,v.id);set('videos-saved',saved);renderMain();}));
    actions.appendChild(btn('⏭ Queue next','',function(){queue.push(v);if(ctx.notify)ctx.notify('Videos','Queued: '+v.title);}));
    wrap.appendChild(actions);
    wrap.appendChild(h('p','appsb-desc',v.description));
    var chap=h('div','appsb-chapters');chap.appendChild(h('span','appsb-muted appsb-small','Chapters: '));
    v.chapters.forEach(function(c){chap.appendChild(btn(formatTime(c.at)+' '+c.label,'appsb-small-btn',function(){pos=c.at;drawFrame();updateLabels();}));});
    wrap.appendChild(chap);
    main.appendChild(wrap);
    main.appendChild(h('h3','appsb-sub','Up next'));
    var grid=h('div','appsb-video-grid');
    recommendations(v,8).forEach(function(r){grid.appendChild(card(r));});main.appendChild(grid);
    function drawFrame(){var c=main.querySelector('.appsb-screen');if(c)drawScene(c.getContext('2d'),v,pos,c.width,c.height);}
    function updateLabels(){var f=main.querySelector('.appsb-progress-fill');if(f)f.style.width=progressPct(pos,v.duration)+'%';
      var t=main.querySelector('.appsb-time');if(t)t.textContent=formatTime(pos)+' / '+formatTime(v.duration)+' · '+chapterAt(v,pos).label;}
    wrap._drawFrame=drawFrame;wrap._updateLabels=updateLabels;drawFrame();}
  function stopAndSave(){if(current){resume[current.id]=Math.floor(pos);set('videos-resume',resume);}}
  function play(v){stopAndSave();current=v;pos=resume[v.id]&&resume[v.id]<v.duration-5?resume[v.id]:0;playing=true;lastTs=0;
    history.unshift({id:v.id,at:new Date().toISOString(),seconds:0});history=history.slice(0,100);set('videos-history',history);
    render();}
  function startLoop(){if(raf)cancelAnimationFrame(raf);
    function frame(ts){var canvas=main.querySelector('.appsb-screen');
      if(!canvas||!current)return;
      if(playing){if(lastTs)pos+=(ts-lastTs)/1000*speed;lastTs=ts;
        if(pos>=current.duration){if(queue.length){play(queue.shift());return;}
          var nxt=recommendations(current,1)[0];pos=0;playing=false;stopAndSave();
          if(ctx.notify)ctx.notify('Videos','Finished “'+current.title+'”');renderMain();return;}
        if(history[0]&&history[0].id===current.id)history[0].seconds=Math.floor(pos);
        drawScene(canvas.getContext('2d'),current,pos,canvas.width,canvas.height);
        var f=main.querySelector('.appsb-progress-fill');if(f)f.style.width=progressPct(pos,current.duration)+'%';
        var t=main.querySelector('.appsb-time');if(t)t.textContent=formatTime(pos)+' / '+formatTime(current.duration)+' · '+chapterAt(current,pos).label;
      }else lastTs=0;
      raf=requestAnimationFrame(frame);}
    raf=requestAnimationFrame(frame);}
  function render(){renderSide();renderMain();}
  render();
  return{destroy:function(){stopAndSave();set('videos-history',history);if(raf)cancelAnimationFrame(raf);el.innerHTML='';}};}
Module.open=open;
if(typeof WBP!=='undefined'){WBP.Videos=Module;WBP.registerApp({id:'videos',name:'Videos',icon:'🎬',category:'Entertainment',open:open});}
})();
